'use client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'
import { useLanguage } from '../context/LanguageContext'

export default function ContactPage() {
  const { t } = useLanguage()

  const contactDetails = [
    { icon: 'location_on', labelKey: 'contact_office', valueKey: 'contact_office_val' },
    { icon: 'mail', labelKey: 'contact_email_label', value: 'info@emamanjeri.org' },
    { icon: 'phone', labelKey: 'contact_phone_label', value: '+91 483 276 XXXX' },
    { icon: 'schedule', labelKey: 'contact_hours_label', valueKey: 'contact_hours_val' },
  ]

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-prism-blue/15 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-prism-coral/10 blur-3xl"></div>
      </div>
      <Navbar />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            {/* Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {t('contact_badge')}
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  {t('contact_h1')}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {t('contact_body')}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {contactDetails.map((item) => (
                  <div key={item.labelKey} className="flex items-start gap-gutter-md rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md">
                    <div className="w-10 h-10 rounded-full bg-light-primary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-light-primary">{item.icon}</span>
                    </div>
                    <div>
                      <div className="font-label text-label-lg text-light-on-surface">{t(item.labelKey)}</div>
                      <div className="font-body text-body-md text-light-on-surface-variant whitespace-pre-line">
                        {item.valueKey ? t(item.valueKey) : item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md">
                <h3 className="font-headline text-title-md text-light-on-surface mb-gutter-sm">{t('social_media')}</h3>
                <div className="flex flex-wrap gap-gutter-sm">
                  {['Facebook', 'Instagram', 'WhatsApp', 'YouTube'].map((platform) => (
                    <span key={platform} className="px-3 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg shadow-xl">
                <h2 className="font-display text-headline-md text-light-on-surface mb-gutter-lg">{t('send_message')}</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Contacts */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
          <h2 className="font-display text-headline-md text-light-on-surface mb-gutter-lg">{t('chapter_contacts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {[
              { chapter: 'UAE Chapter', contact: 'Mohammed Shafi', email: 'uae@emamanjeri.org', phone: '+971 50 XXX XXXX' },
              { chapter: 'Saudi Arabia Chapter', contact: 'Abdul Majeed K.', email: 'ksa@emamanjeri.org', phone: '+966 55 XXX XXXX' },
              { chapter: 'Qatar Chapter', contact: 'Noushad P.K.', email: 'qatar@emamanjeri.org', phone: '+974 55 XXX XXXX' },
              { chapter: 'UK Chapter', contact: 'Rasheed Ibrahim', email: 'uk@emamanjeri.org', phone: '+44 7XXX XXX XXX' },
              { chapter: 'USA Chapter', contact: 'Faris Ahmed', email: 'usa@emamanjeri.org', phone: '+1 XXX XXX XXXX' },
              { chapter: 'Malaysia Chapter', contact: 'Salih Babu', email: 'malaysia@emamanjeri.org', phone: '+60 1X XXX XXXX' },
            ].map((c) => (
              <div key={c.chapter} className="rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-light-on-surface">{c.chapter}</h3>
                <div className="font-label text-label-lg text-light-primary">{c.contact}</div>
                <div className="flex flex-col gap-1">
                  <a href={`mailto:${c.email}`} className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">mail</span> {c.email}
                  </a>
                  <span className="font-body text-body-md text-light-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">phone</span> {c.phone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
