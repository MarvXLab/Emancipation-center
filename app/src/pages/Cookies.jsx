import ScrollReveal from '../components/ScrollReveal'

const cookieTypes = [
  {
    name: 'Strictly Necessary Cookies',
    required: true,
    desc: 'These cookies are essential for the website to function properly. They enable core features such as security, account authentication, and session management. You cannot opt out of these cookies as the website cannot function without them.',
    examples: ['Session authentication token', 'CSRF protection token', 'Load balancer session'],
  },
  {
    name: 'Functional Cookies',
    required: false,
    desc: 'These cookies allow the website to remember choices you make and provide enhanced, personalised features. For example, they may remember your preferred language or the items in your shopping cart.',
    examples: ['Cart contents', 'User preferences', 'Language settings'],
  },
  {
    name: 'Analytics Cookies',
    required: false,
    desc: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve the website and your experience.',
    examples: ['Pages visited', 'Time spent on site', 'Traffic sources'],
  },
  {
    name: 'Marketing Cookies',
    required: false,
    desc: 'These cookies are used to track visitors across websites to display relevant advertisements. We do not currently use third-party advertising cookies, but we may use first-party cookies to understand which of our content resonates most with our community.',
    examples: ['Content engagement tracking', 'Ministry campaign performance'],
  },
]

export default function Cookies() {
  return (
    <main className="pt-14 min-h-screen bg-white">

      {/* Hero */}
      <section className="relative py-14 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[#0B0C1A]" />
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200&q=80)' }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <ScrollReveal animation="fade-up">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">Legal</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Cookie Policy</h1>
            <div className="w-12 h-0.5 bg-gold rounded-full mt-3" />
            <p className="text-gray-400 text-sm mt-3">Last updated: January 1, 2025</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 px-4">
        <div className="max-w-3xl mx-auto space-y-8">

          <ScrollReveal animation="fade-up">
            <div className="bg-gold/5 border border-gold/20 rounded-2xl p-5">
              <p className="text-gray-700 text-sm leading-relaxed">
                This Cookie Policy explains what cookies are, how CAC Emancipation Center uses them, and how you can manage your cookie preferences. By continuing to use our website, you consent to our use of cookies as described in this policy.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-gray-900 font-bold text-base mb-3">What Are Cookies?</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners. Cookies can be "session cookies" (deleted when you close your browser) or "persistent cookies" (stored on your device for a set period).
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up">
            <h2 className="text-gray-900 font-bold text-lg mb-4">Types of Cookies We Use</h2>
          </ScrollReveal>

          {cookieTypes.map((ct, i) => (
            <ScrollReveal key={ct.name} animation="fade-up" delay={i * 50}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-gold/20 transition-colors duration-200">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-gray-900 font-bold text-sm">{ct.name}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                    ct.required
                      ? 'bg-gold/10 text-gold border border-gold/20'
                      : 'bg-gray-100 text-gray-500 border border-gray-200'
                  }`}>
                    {ct.required ? 'Required' : 'Optional'}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{ct.desc}</p>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                  <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-2">Examples</p>
                  <ul className="space-y-1">
                    {ct.examples.map((ex) => (
                      <li key={ex} className="flex items-center gap-2 text-gray-500 text-xs">
                        <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-gray-900 font-bold text-base mb-3">How to Manage Cookies</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                You can control and manage cookies in several ways. Most browsers allow you to refuse or accept cookies, delete existing cookies, and set preferences for certain websites. Please note that disabling certain cookies may affect the functionality of our website.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { browser: 'Google Chrome', url: 'https://support.google.com/chrome/answer/95647' },
                  { browser: 'Mozilla Firefox', url: 'https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer' },
                  { browser: 'Safari', url: 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac' },
                  { browser: 'Microsoft Edge', url: 'https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09' },
                ].map((b) => (
                  <a key={b.browser} href={b.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all duration-200">
                    <span className="text-gray-900 text-xs font-semibold">{b.browser}</span>
                    <span className="ml-auto text-gold text-xs">Guide &rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-gray-900 font-bold text-base mb-3">Contact Us</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                If you have any questions about our use of cookies, please contact us at{' '}
                <a href="mailto:info@cacemancipation.org" className="text-gold hover:underline">info@cacemancipation.org</a>.
              </p>
            </div>
          </ScrollReveal>

        </div>
      </section>
    </main>
  )
}
