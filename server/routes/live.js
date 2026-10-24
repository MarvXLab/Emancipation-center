import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

// Allowed stream origins — only these domains are accepted
const ALLOWED_STREAM_ORIGINS = [
  'https://www.youtube.com',
  'https://youtube.com',
  'https://www.facebook.com',
  'https://facebook.com',
  'https://fb.watch',
]

/**
 * Validates and sanitizes a stream URL.
 * Returns the sanitized URL string or throws with a descriptive message.
 */
function sanitizeStreamUrl(raw) {
  if (!raw || typeof raw !== 'string') throw new Error('Stream URL is required')

  const trimmed = raw.trim()
  if (trimmed.length > 500) throw new Error('Stream URL is too long')

  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new Error('Stream URL is not a valid URL')
  }

  // Only allow https
  if (parsed.protocol !== 'https:') {
    throw new Error('Stream URL must use HTTPS')
  }

  // Only allow known streaming domains
  const allowed = ALLOWED_STREAM_ORIGINS.some((origin) => {
    const o = new URL(origin)
    return parsed.hostname === o.hostname || parsed.hostname.endsWith('.' + o.hostname)
  })
  if (!allowed) {
    throw new Error('Stream URL must be from YouTube or Facebook')
  }

  // Block javascript: and data: in any part of the URL (belt-and-suspenders)
  const raw_lower = trimmed.toLowerCase()
  if (raw_lower.includes('javascript:') || raw_lower.includes('data:')) {
    throw new Error('Invalid stream URL')
  }

  return parsed.toString()
}

/**
 * Extracts a safe YouTube embed URL from any YouTube URL format:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/live/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID  (already embed)
 * Returns null if no video ID can be extracted.
 */
function toYouTubeEmbed(url) {
  try {
    const parsed = new URL(url)
    let videoId = null

    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1).split('/')[0]
    } else if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0]
      } else if (parsed.pathname.startsWith('/live/')) {
        videoId = parsed.pathname.split('/live/')[1]?.split('/')[0]
      } else {
        videoId = parsed.searchParams.get('v')
      }
    }

    if (!videoId || !/^[\w-]{6,20}$/.test(videoId)) return null

    // No autoplay for live — causes black screen on some browsers
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
  } catch {
    return null
  }
}

/**
 * Extracts a safe Facebook embed URL.
 * Facebook embeds use: https://www.facebook.com/plugins/video.php?href=ENCODED_URL
 */
function toFacebookEmbed(url) {
  try {
    const parsed = new URL(url)
    if (!parsed.hostname.includes('facebook.com') && !parsed.hostname.includes('fb.watch')) {
      return null
    }
    // Return the original URL — we will link out instead of embedding
    // Facebook embeds require domain allowlisting which blocks most deployments
    return parsed.toString()
  } catch {
    return null
  }
}

// GET /api/live — public, returns current live state
// Cache-Control header lets Cloudflare cache this for 15s
// so 20k concurrent users polling every 30s = ~2 requests/min to the origin
router.get('/', async (req, res) => {
  try {
    const [config] = await sql`SELECT * FROM live_config WHERE id = 1`
    if (!config) return res.json({ is_live: false, platform: 'youtube', stream_url: '', title: '', last_stream_url: '', last_stream_title: '' })
    res.set('Cache-Control', 'public, max-age=15, stale-while-revalidate=10')
    res.json({
      is_live:           config.is_live,
      platform:          config.platform,
      stream_url:        config.stream_url,
      title:             config.title,
      last_stream_url:   config.last_stream_url   || '',
      last_stream_title: config.last_stream_title || '',
      updated_at:        config.updated_at,
    })
  } catch (err) {
    console.error('Live config fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch live config' })
  }
})

// PUT /api/live — admin only, update live state
router.put('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { is_live, platform, stream_url, title } = req.body

    if (typeof is_live !== 'boolean') {
      return res.status(400).json({ message: 'is_live must be a boolean' })
    }

    const allowedPlatforms = ['youtube', 'facebook']
    if (!allowedPlatforms.includes(platform)) {
      return res.status(400).json({ message: 'Platform must be youtube or facebook' })
    }

    // Sanitize title
    const safeTitle = title
      ? String(title).replace(/<[^>]*>/g, '').trim().slice(0, 100)
      : 'Sunday Service'

    // Read current config so we can preserve last_stream when stopping
    const [config] = await sql`SELECT stream_url, title, last_stream_url, last_stream_title FROM live_config WHERE id = 1`

    // Validate and sanitize URL — required when going live
    let safeUrl = ''
    if (is_live) {
      try {
        safeUrl = sanitizeStreamUrl(stream_url)
      } catch (e) {
        return res.status(400).json({ message: e.message })
      }

      // Convert to embed URL based on platform
      if (platform === 'youtube') {
        const embed = toYouTubeEmbed(safeUrl)
        if (!embed) return res.status(400).json({ message: 'Could not extract a valid YouTube video ID from that URL' })
        safeUrl = embed
      } else if (platform === 'facebook') {
        const embed = toFacebookEmbed(safeUrl)
        if (!embed) return res.status(400).json({ message: 'Could not build a valid Facebook embed URL' })
        safeUrl = embed
      }
    }

    // When stopping the stream, save the current stream as last_stream before clearing
    let lastUrl   = config?.last_stream_url   || ''
    let lastTitle = config?.last_stream_title || ''
    if (!is_live && config?.stream_url) {
      lastUrl   = config.stream_url
      lastTitle = config.title || safeTitle
    }

    await sql`
      UPDATE live_config
      SET is_live           = ${is_live},
          platform          = ${platform},
          stream_url        = ${safeUrl},
          title             = ${safeTitle},
          last_stream_url   = ${lastUrl},
          last_stream_title = ${lastTitle},
          updated_at        = NOW()
      WHERE id = 1
    `

    res.json({ is_live, platform, stream_url: safeUrl, title: safeTitle })
  } catch (err) {
    console.error('Live config update error:', err)
    res.status(500).json({ message: 'Failed to update live config' })
  }
})

export default router
