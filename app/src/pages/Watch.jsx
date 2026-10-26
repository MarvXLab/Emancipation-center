import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

function VideoPlayer({ embedUrl, title, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-white font-semibold text-sm truncate flex-1 mr-4">{title}</p>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors flex-shrink-0"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src={`${embedUrl}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  )
}

export default function Watch() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [sermons, setSermons] = useState([])
  const [loading, setLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const directV = params.get('v')
  const directTitle = params.get('title') || 'Video'

  useEffect(() => {
    axios.get('/api/sermons')
      .then((res) => setSermons(res.data))
      .catch(() => setSermons([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (directV && !loading) {
      setPlaying({ embedUrl: directV, title: directTitle })
      navigate('/watch', { replace: true })
    }
  }, [directV, loading])

  const handleDelete = async (id) => {
    setDeleting(id)
    try {
      await axios.delete(`/api/sermons/${id}`)
      setSermons((prev) => prev.filter((s) => s.id !== id))
    } catch { /* ignore */ } finally {
      setDeleting(null)
    }
  }

  return (
    <main className="pt-14 min-h-screen bg-[#0B0C1A]">
      {playing && (
        <VideoPlayer
          embedUrl={playing.embedUrl}
          title={playing.title}
          onClose={() => setPlaying(null)}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/live" className="text-gray-400 text-xs hover:text-gold transition-colors">
              &larr; Back to Live
            </Link>
            <h1 className="text-white font-bold text-2xl mt-2">Previous Messages</h1>
            <p className="text-gray-400 text-sm mt-1">
              {loading ? 'Loading...' : `${sermons.length} message${sermons.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : sermons.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-sm">No messages uploaded yet</p>
            <p className="text-gray-500 text-xs mt-2">Check back after the next service</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {sermons.map((s) => (
              <div
                key={s.id}
                className="group bg-[#13142A] border border-[#1E2040] rounded-2xl overflow-hidden hover:border-gold/40 transition-all duration-200"
              >
                <div
                  className="relative aspect-video overflow-hidden cursor-pointer"
                  onClick={() => setPlaying({ embedUrl: s.embedUrl, title: s.title })}
                >
                  <img
                    src={s.thumbnail}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-[#0B0C1A] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="p-3">
                  <h3
                    className="text-white font-semibold text-sm leading-tight mb-1 cursor-pointer hover:text-gold transition-colors line-clamp-2"
                    onClick={() => setPlaying({ embedUrl: s.embedUrl, title: s.title })}
                  >
                    {s.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-gray-400 text-xs">
                      {new Date(s.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                    {user?.role === 'admin' && (
                      <button
                        onClick={() => handleDelete(s.id)}
                        disabled={deleting === s.id}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                      >
                        {deleting === s.id ? 'Removing...' : 'Remove'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
