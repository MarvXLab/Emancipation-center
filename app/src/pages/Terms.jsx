import ScrollReveal from '../components/ScrollReveal'

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing and using the CAC Emancipation Center website ("the Site"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the Site. These terms apply to all visitors, users, and others who access or use the Site.`,
  },
  {
    title: '2. Use of the Site',
    body: `You agree to use the Site only for lawful purposes and in a manner that does not infringe the rights of others. You must not use the Site to transmit any unsolicited or unauthorised advertising, to transmit any defamatory, offensive, or otherwise objectionable material, or to attempt to gain unauthorised access to any part of the Site or its related systems.`,
  },
  {
    title: '3. Accounts and Registration',
    body: `To access certain features of the Site — including the Books & Store and appointment booking — you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorised use of your account. We reserve the right to terminate accounts at our discretion.`,
  },
  {
    title: '4. Purchases and Payments',
    body: `All purchases made through the Site are subject to availability. Prices are listed in Nigerian Naira (₦) and are subject to change without notice. Payment is processed securely through our payment provider. By completing a purchase, you confirm that the payment information you provide is accurate and that you are authorised to use the payment method. All sales are final unless otherwise stated.`,
  },
  {
    title: '5. Appointments',
    body: `Appointment bookings are subject to availability and confirmation by our team. We reserve the right to reschedule or cancel appointments where necessary. We will make reasonable efforts to notify you in advance of any changes. Repeated no-shows may result in restrictions on future bookings.`,
  },
  {
    title: '6. Intellectual Property',
    body: `All content on this Site — including text, graphics, logos, images, audio clips, and software — is the property of CAC Emancipation Center or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this Site without our express written permission.`,
  },
  {
    title: '7. Third-Party Links',
    body: `The Site may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.`,
  },
  {
    title: '8. Disclaimer of Warranties',
    body: `The Site is provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied. We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. We make no warranties regarding the accuracy, completeness, or reliability of any content on the Site.`,
  },
  {
    title: '9. Limitation of Liability',
    body: `To the fullest extent permitted by law, CAC Emancipation Center shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site, even if we have been advised of the possibility of such damages.`,
  },
  {
    title: '10. Changes to These Terms',
    body: `We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the Site. Your continued use of the Site after any changes constitutes your acceptance of the new terms. We encourage you to review these terms periodically.`,
  },
  {
    title: '11. Governing Law',
    body: `These Terms and Conditions are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Nigeria.`,
  },
  {
    title: '12. Contact Us',
    body: `If you have any questions about these Terms and Conditions, please contact us at info@cacemancipation.org or visit us at our church premises in Lagos, Nigeria.`,
  },
]

export default function Terms() {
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
            <h1 className="text-3xl md:text-4xl font-bold text-white">Terms and Conditions</h1>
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
                Please read these Terms and Conditions carefully before using the CAC Emancipation Center website. These terms govern your use of our website, online store, appointment booking system, and all related services.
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
