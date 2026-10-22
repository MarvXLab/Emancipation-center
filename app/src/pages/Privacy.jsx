import ScrollReveal from '../components/ScrollReveal'

const sections = [
  {
    title: '1. Information We Collect',
    body: `We collect information you provide directly to us when you create an account, make a purchase, book an appointment, or contact us. This includes your name, email address, phone number, and payment information. We also automatically collect certain information when you visit the Site, including your IP address, browser type, pages visited, and the date and time of your visit.`,
  },
  {
    title: '2. How We Use Your Information',
    body: `We use the information we collect to process your orders and appointments, send you confirmations and updates, respond to your enquiries, improve our website and services, send you ministry updates and announcements (with your consent), and comply with legal obligations. We do not sell, trade, or rent your personal information to third parties.`,
  },
  {
    title: '3. Information Sharing',
    body: `We may share your information with trusted third-party service providers who assist us in operating the Site and conducting our services — such as payment processors and email service providers. These parties are contractually obligated to keep your information confidential and use it only for the purposes for which it was disclosed. We may also disclose your information where required by law or to protect the rights and safety of our community.`,
  },
  {
    title: '4. Payment Information',
    body: `All payment transactions are processed through our secure payment provider. We do not store your full card details on our servers. Payment data is encrypted using industry-standard SSL technology. Our payment processor complies with PCI DSS standards.`,
  },
  {
    title: '5. Cookies',
    body: `We use cookies and similar tracking technologies to enhance your experience on the Site. Cookies help us remember your preferences, understand how you use the Site, and improve our services. You can control cookie settings through your browser. For more details, please see our Cookie Policy.`,
  },
  {
    title: '6. Data Retention',
    body: `We retain your personal information for as long as necessary to fulfil the purposes outlined in this policy, unless a longer retention period is required by law. Account information is retained for the duration of your account and for a reasonable period thereafter. You may request deletion of your account and associated data at any time.`,
  },
  {
    title: '7. Your Rights',
    body: `You have the right to access the personal information we hold about you, request correction of inaccurate data, request deletion of your data, withdraw consent for marketing communications at any time, and lodge a complaint with the relevant data protection authority. To exercise any of these rights, please contact us at info@cacemancipation.org.`,
  },
  {
    title: '8. Children\'s Privacy',
    body: `Our Site is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected such information, please contact us immediately and we will take steps to delete it.`,
  },
  {
    title: '9. Security',
    body: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '10. Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date. We encourage you to review this policy periodically to stay informed about how we protect your information.`,
  },
  {
    title: '11. Contact Us',
    body: `If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at info@cacemancipation.org or write to us at CAC Emancipation Center, Lagos, Nigeria.`,
  },
]

export default function Privacy() {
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
            <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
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
                CAC Emancipation Center is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our website and services.
              </p>
            </div>
          </ScrollReveal>

          {sections.map((s, i) => (
            <ScrollReveal key={s.title} animation="fade-up" delay={i * 40}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-gold/20 transition-colors duration-200">
                <h2 className="text-gray-900 font-bold text-base mb-3">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  )
}
