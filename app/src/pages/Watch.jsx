import { useSearchParams, useNavigate } from 'react-router-dom'

export default function Watch() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const embedUrl = params.get('v')
  const title    = params.get('title') || 'Video'

  if (!embedUrl) {
    navigate('/live', { replace: true })
    return null
  }

  return (
    <main className="min-h-screen bg-[#0B0C1A] pt-14 px-4 pb-10">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors text-sm mb-5 mt-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <h1 className="text-white font-bold text-lg mb-4">{title}</h1>

        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-[#1E2040]">
          <iframe
            src={`${embedUrl}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </main>
  )
}
