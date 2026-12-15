'use client'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from './context/LanguageContext'

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* ── HERO ── */}
        <section className="relative w-full overflow-hidden"
          style={{ minHeight: '520px', background: 'linear-gradient(135deg, #003a52 0%, #005f7a 40%, #006290 70%, #0a4a7c 100%)' }}>

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-light-primary/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-prism-magenta/10 blur-3xl" />
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-page-margin flex flex-col items-center justify-center text-center py-20 gap-8"
            style={{ minHeight: '520px' }}>

            {/* Logo with glow */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-40 h-40 rounded-full bg-white/20 blur-2xl" />
              <div className="absolute w-28 h-28 rounded-full border border-white/20 animate-ping"
                style={{ animationDuration: '3s' }} />
              <div className="relative w-28 h-28 rounded-2xl bg-white shadow-2xl flex items-center justify-center overflow-hidden">
                <Image
                  src="/ema-arts-sports-logo.jpeg"
                  alt="EMA Manjeri Global Arts & Sports Club"
                  width={112}
                  height={112}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-3 max-w-3xl">
              <p className="font-label text-label-lg text-white/70 uppercase tracking-widest">
                {t('hero_est')}
              </p>
              <h1 className="font-display font-bold text-white leading-tight"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                {t('hero_heading1')}<br />
                <span className="text-[#7dd3fc]">{t('hero_heading2')}</span>
              </h1>
              <p className="font-body text-body-lg text-white/75 max-w-xl mx-auto">
                {t('hero_body')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/charity-welfare"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                <span className="material-symbols-outlined text-title-lg">volunteer_activism</span>
                {t('hero_cta_charity')}
              </Link>
              <Link href="/members-directory"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/50 text-white font-label text-label-lg hover:bg-white/10 hover:border-white transition-all duration-300">
                <span className="material-symbols-outlined text-title-lg">groups</span>
                {t('hero_cta_team')}
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center gap-6 mt-2">
              {[
                { value: '18+', label: t('stat_chapters') },
                { value: '15,000+', label: t('stat_members') },
                { value: '20+', label: t('stat_years') },
                { value: '₹1Cr+', label: t('stat_aid') },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-0.5">
                  <span className="font-display font-bold text-white text-2xl">{s.value}</span>
                  <span className="font-label text-label-sm text-white/60">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wave bottom */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F6F9FF"/>
            </svg>
          </div>
        </section>

        {/* ── WELCOME SECTION ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <h2 className="font-display text-headline-lg text-light-on-surface">
                {t('welcome_heading')} <span className="text-light-primary">EMA Manjeri Global</span>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {t('welcome_body')}
              </p>
              <div className="flex flex-wrap gap-gutter-md mt-2">
                <Link href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-white font-label text-label-lg hover:opacity-90 transition-opacity shadow-md">
                  {t('welcome_learn')}
                  <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                </Link>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors">
                  {t('welcome_touch')}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: 'linear-gradient(135deg, #e8f4fd 0%, #dbeeff 60%, #f0e8ff 100%)', minHeight: '260px' }}>
                <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full bg-light-primary/10 blur-2xl" />
                <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-10 px-6 text-center">
                  <div className="w-28 h-28 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                    <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club" width={112} height={112} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global</p>
                    <p className="font-body text-body-md text-light-primary font-semibold">{t('trust_label')}</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-primary shadow-sm">{t('welcome_badge1')}</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-on-surface-variant shadow-sm">{t('welcome_badge2')}</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-on-surface-variant shadow-sm">{t('welcome_badge3')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT WE DO ── */}
        <section className="bg-light-surface-container-low py-section-md">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="text-center mb-gutter-xl">
              <h2 className="font-display text-headline-lg text-light-on-surface">{t('wedo_heading')}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2">{t('wedo_sub')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {[
                { titleKey: 'card_medicine_title', descKey: 'card_medicine_desc', icon: 'medication', href: '/charity-welfare', gradient: 'from-blue-500 to-blue-600' },
                { titleKey: 'card_emergency_title', descKey: 'card_emergency_desc', icon: 'emergency', href: '/charity-welfare', gradient: 'from-pink-500 to-rose-600' },
                { titleKey: 'card_education_title', descKey: 'card_education_desc', icon: 'school', href: '/programs-events', gradient: 'from-green-500 to-emerald-600' },
              ].map((card) => (
                <div key={card.titleKey}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className={`bg-gradient-to-br ${card.gradient} flex items-center justify-center p-6`}>
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white" style={{ fontSize: '2rem' }}>{card.icon}</span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{t(card.titleKey)}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant flex-1">{t(card.descKey)}</p>
                    <Link href={card.href}
                      className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline mt-2">
                      {t('learn_more')}
                      <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-lg">
          <div className="rounded-2xl p-gutter-xl text-center flex flex-col items-center gap-gutter-lg shadow-xl"
            style={{ background: 'linear-gradient(135deg, #006290 0%, #004f74 100%)' }}>
            <h2 className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
              {t('cta_heading')}
            </h2>
            <p className="font-body text-body-lg text-white/80 max-w-prose">{t('cta_body')}</p>
            <div className="flex flex-wrap gap-gutter-md justify-center">
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="material-symbols-outlined">person_add</span>
                {t('cta_involved')}
              </Link>
              <Link href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/40 text-white font-label text-label-lg hover:bg-white/10 hover:border-white transition-all duration-300">
                {t('cta_learn')}
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
