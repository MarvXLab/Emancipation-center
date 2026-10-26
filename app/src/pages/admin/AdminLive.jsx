import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function AdminLive() {
  const [config, setConfig]     = useState({ is_live: false, platform: 'youtube', stream_url: '', title: '' })
  const [form, setForm]         = useState({ platform: 'youtube', stream_url: '', title: 'Sunday Service' })
  const [sermons, setSermons]   = useState([])
  const [newSermon, setNewSermon] = useState({ title: '', youtube_url: '', date: '' })
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [addingSermon, setAddingSermon] = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')
  const [sermonError, setSermonError] = useState('')
  const [verse, setVerse]       = useState({ text: '', ref: '' })
  const [verseSaving, setVerseSaving] = useState(false)
  const [verseSuccess, setVerseSuccess] = useState('')

  useEffect(() => {
    axios.get('/api/live')
      .then((res) => {
        setConfig(res.data)
        setForm({ platform: res.data.platform || 'youtube', stream_url: '', title: res.data.title || 'Sunday Service' })
      })
      .catch(() => {})
      .finally(() => setLoading(false))
    axios.get('/api/sermons').then((res) => setSermons(res.data)).catch(() => {})
    axios.get('/api/settings').then((res) => {
      if (res.data) setVerse({ text: res.data.verse_text || '', ref: res.data.verse_ref || '' })
    }).catch(() => {})
  }, [])

  const saveVerse = async () => {
    if (!verse.text.trim() || !verse.ref.trim()) return
    setVerseSaving(true)
    setVerseSuccess('')
    try {
      await axios.put('/api/settings', { verse_text: verse.text.trim(), verse_ref: verse.ref.trim() })
      setVerseSuccess('Bible verse updated')
      setTimeout(() => setVerseSuccess(''), 3000)
    } catch { /* ignore */ } finally {
      setVerseSaving(false)
    }
  }

  const save = async (goLive) => {
    setError('')
    setSuccess('')
    setSaving(true)
    try {
      const res = await axios.put('/api/live', {
        is_live:    goLive,
        platform:   form.platform,
        stream_url: goLive ? form.stream_url : config.stream_url,
        title:      form.title,
      })
      setConfig(res.data)
      setSuccess(goLive ? 'Church is now LIVE' : 'Stream has been stopped')
      if (goLive) setForm((f) => ({ ...f, stream_url: '' }))
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to update live config')
    } finally {
      setSaving(false)
    }
  }

  const addSermon = async () => {
    if (!newSermon.title.trim() || !newSermon.youtube_url.trim()) {
      setSermonError('Title and YouTube URL are required')
      return
    }
    setAddingSermon(true)
    setSermonError('')
    try {
      await axios.post('/api/sermons', newSermon)
      const res = await axios.get('/api/sermons')
      setSermons(res.data)
      setNewSermon({ title: '', youtube_url: '', date: '' })
    } catch (e) {
      setSermonError(e?.response?.data?.message || 'Failed to add sermon')
    } finally {
      setAddingSermon(false)
    }
  }

  const deleteSermon = async (id) => {
    try {
      await axios.delete(`/api/sermons/${id}`)
      setSermons((prev) => prev.filter((s) => s.id !== id))
    } catch { /* ignore */ }
  }

  const platformExamples = {
    youtube:  'https://www.youtube.com/watch?v=VIDEO_ID  or  https://youtu.be/VIDEO_ID',
    facebook: 'https://www.facebook.com/CACEmancipation/videos/VIDEO_ID',
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link to="/admin" className="text-muted hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <p className="text-gold text-xs font-semibold tracking-widest uppercase">Admin</p>
            <h1 className="text-2xl font-bold text-white">Live Stream Control</h1>
          </div>
        </div>

        {/* Current status card */}
        <div className={`rounded-2xl border p-6 mb-6 flex items-center justify-between ${
          config.is_live
            ? 'bg-red-500/10 border-red-500/30'
            : 'bg-card border-border'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              config.is_live ? 'bg-red-500/20' : 'bg-[#1a2a6c]'
            }`}>
              {config.is_live ? (
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              ) : (
                <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <div>
              <p className={`font-bold text-lg ${config.is_live ? 'text-red-400' : 'text-white'}`}>
                {config.is_live ? 'LIVE NOW' : 'OFFLINE'}
              </p>
              {config.is_live && (
                <p className="text-muted text-sm mt-0.5">{config.title}</p>
              )}
              {config.updated_at && (
                <p className="text-muted text-xs mt-0.5">
                  Last updated {new Date(config.updated_at).toLocaleString()}
                </p>
              )}
            </div>
          </div>

          {config.is_live && (
            <button
              onClick={() => save(false)}
              disabled={saving}
              className="bg-red-500/20 border border-red-500/40 text-red-400 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-red-500/30 transition-colors disabled:opacity-50"
            >
              {saving ? 'Stopping...' : 'Stop Stream'}
            </button>
          )}
        </div>

        {/* Config form */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
          <h2 className="text-white font-semibold">Stream Settings</h2>

          {/* Platform selector */}
          <div>
            <label className="block text-xs text-muted mb-2 font-medium uppercase tracking-widest">Platform</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'youtube',  label: 'YouTube',  img: '/youtube.png' },
                { value: 'facebook', label: 'Facebook', img: '/facebook.png' },
              ].map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, platform: p.value }))}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${
                    form.platform === p.value
                      ? 'border-gold bg-gold/5'
                      : 'border-border hover:border-gold/40'
                  }`}
                >
                  <img src={p.img} alt={p.label} className="w-6 h-6 object-contain" />
                  <span className={`text-sm font-semibold ${form.platform === p.value ? 'text-gold' : 'text-white'}`}>
                    {p.label}
                  </span>
                  {form.platform === p.value && (
                    <svg className="w-4 h-4 text-gold ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Stream title */}
          <div>
            <label className="block text-xs text-muted mb-2 font-medium uppercase tracking-widest">
              Stream Title
            </label>
            <input
              type="text"
              maxLength={100}
              placeholder="e.g. Sunday Service, Night Vigil..."
              className="input-field w-full"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </div>

          {/* Stream URL */}
          <div>
            <label className="block text-xs text-muted mb-2 font-medium uppercase tracking-widest">
              Stream URL
            </label>
            <input
              type="url"
              placeholder={platformExamples[form.platform]}
              className="input-field w-full font-mono text-sm"
              value={form.stream_url}
              onChange={(e) => setForm((f) => ({ ...f, stream_url: e.target.value }))}
            />
            <p className="text-muted text-xs mt-2">
              Paste the full {form.platform === 'youtube' ? 'YouTube' : 'Facebook'} live video URL.
              The server will extract the video ID and build a safe embed URL automatically.
            </p>
          </div>

          {error   && <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">{error}</p>}
          {success && <p className="text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-3">{success}</p>}

          <button
            onClick={() => save(true)}
            disabled={saving || !form.stream_url.trim()}
            className="btn-gold w-full text-center disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-bg animate-pulse" />
            {saving ? 'Going Live...' : 'Go Live'}
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-2xl p-6 mt-6 space-y-4">
          <h3 className="text-white font-semibold text-sm">How to go live</h3>
          <ol className="space-y-3">
            {[
              'Start your stream on YouTube or Facebook as you normally would using your phone or OBS.',
              'Copy the live video URL from YouTube Studio or Facebook.',
              'Paste it in the Stream URL field above and click Go Live.',
              'The website will immediately show the live player to all visitors.',
              'When the service ends, click Stop Stream to return the site to offline mode.',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#1a2a6c] border border-border text-gold text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-muted text-sm leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Previous Messages Management */}
        <div className="bg-card border border-border rounded-2xl p-6 mt-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Previous Messages</h2>
            <a href="/watch" target="_blank" rel="noopener noreferrer" className="text-gold text-xs hover:underline">View public page</a>
          </div>
          <p className="text-muted text-xs">Add any YouTube video here — past live recordings, pre-recorded sermons, teaching series, anything. It will appear on the Watch page for members to view. Delete any you no longer want shown.</p>

          {/* Add sermon form */}
          <div className="space-y-3 border border-border rounded-xl p-4">
            <p className="text-white text-sm font-medium">Add New Message</p>
            <input
              type="text"
              placeholder="Message title"
              className="input-field w-full"
              value={newSermon.title}
              onChange={(e) => setNewSermon((s) => ({ ...s, title: e.target.value }))}
            />
            <input
              type="url"
              placeholder="YouTube URL (youtube.com/watch?v=... or youtu.be/...)"
              className="input-field w-full font-mono text-sm"
              value={newSermon.youtube_url}
              onChange={(e) => setNewSermon((s) => ({ ...s, youtube_url: e.target.value }))}
            />
            <input
              type="date"
              className="input-field w-full"
              value={newSermon.date}
              onChange={(e) => setNewSermon((s) => ({ ...s, date: e.target.value }))}
            />
            {sermonError && <p className="text-red-400 text-xs">{sermonError}</p>}
            <button
              onClick={addSermon}
              disabled={addingSermon}
              className="btn-gold w-full text-center disabled:opacity-50"
            >
              {addingSermon ? 'Adding...' : 'Add Message'}
            </button>
          </div>

          {/* Sermon list */}
          {sermons.length === 0 ? (
            <p className="text-muted text-sm text-center py-4">No messages added yet</p>
          ) : (
            <div className="space-y-2">
              {sermons.map((s) => (
                <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-[#0d0e1f]">
                  <img
                    src={s.thumbnail}
                    alt={s.title}
                    className="w-16 h-10 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{s.title}</p>
                    <p className="text-muted text-xs">{new Date(s.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <button
                    onClick={() => deleteSermon(s.id)}
                    className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0 p-1"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bible Verse */}
        <div className="bg-card border border-border rounded-2xl p-6 mt-6 space-y-4">
          <div>
            <h2 className="text-white font-semibold">Homepage Bible Verse</h2>
            <p className="text-muted text-xs mt-1">This verse appears in the scripture section on the home page. Update it any time.</p>
          </div>
          <div>
            <label className="block text-xs text-muted mb-2 font-medium uppercase tracking-widest">Verse Text</label>
            <textarea
              rows={3}
              maxLength={400}
              className="input-field w-full resize-none"
              placeholder="e.g. For I know the plans I have for you..."
              value={verse.text}
              onChange={(e) => setVerse((v) => ({ ...v, text: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-2 font-medium uppercase tracking-widest">Reference</label>
            <input
              type="text"
              maxLength={60}
              className="input-field w-full"
              placeholder="e.g. Jeremiah 29:11"
              value={verse.ref}
              onChange={(e) => setVerse((v) => ({ ...v, ref: e.target.value }))}
            />
          </div>
          {verseSuccess && (
            <p className="text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-3">{verseSuccess}</p>
          )}
          <button
            onClick={saveVerse}
            disabled={verseSaving || !verse.text.trim() || !verse.ref.trim()}
            className="btn-gold w-full text-center disabled:opacity-50"
          >
            {verseSaving ? 'Saving...' : 'Update Verse'}
          </button>
        </div>

      </div>
    </main>
  )
}
