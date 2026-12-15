'use client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '../context/LanguageContext'

export default function CharityWelfarePage() {
  const { t } = useLanguage()

  const programs = [
    {
      titleKey: 'prog_medicine_title', icon: 'medication',
      color: 'bg-prism-blue/10', iconColor: 'text-prism-blue',
      descKey: 'prog_medicine_desc',
      stats: [{ labelKey: 'prog_medicine_s1', value: '500+' }, { labelKey: 'prog_medicine_s2', value: '2010' }],
    },
    {
      titleKey: 'prog_emergency_title', icon: 'emergency',
      color: 'bg-prism-magenta/10', iconColor: 'text-prism-magenta',
      descKey: 'prog_emergency_desc',
      stats: [{ labelKey: 'prog_emergency_s1', value: '200+/yr' }, { labelKey: 'prog_emergency_s2', value: '₹50,000' }],
    },
    {
      titleKey: 'prog_edu_title', icon: 'school',
      color: 'bg-prism-green/10', iconColor: 'text-prism-green',
      descKey: 'prog_edu_desc',
      stats: [{ labelKey: 'prog_edu_s1', value: '50+' }, { labelKey: 'prog_edu_s2', value: '₹25L+' }],
    },
    {
      titleKey: 'prog_housing_title', icon: 'home_work',
      color: 'bg-prism-amber/10', iconColor: 'text-prism-amber',
      descKey: 'prog_housing_desc',
      stats: [{ labelKey: 'prog_housing_s1', value: '30+' }, { labelKey: 'prog_housing_s2', value: '100+' }],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-prism-magenta/15 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-prism-green/10 blur-3xl"></div>
      </div>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                {t('charity_badge')}
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {t('charity_h1')}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {t('charity_body')}
              </p>
              <div className="flex flex-wrap gap-gutter-md">
                <Link href="/contact" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity shadow-md">
                  <span className="material-symbols-outlined">volunteer_activism</span>
                  {t('charity_donate')}
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors">
                  {t('charity_apply')}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="tilt-3d rounded-xl bg-light-surface-container-lowest/80 border border-light-outline-variant/60 shadow-xl flex flex-col items-center justify-center gap-gutter-lg p-gutter-xl h-72">
                <div className="w-32 h-32 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                  <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club" width={128} height={128} className="object-contain w-full h-full drop-shadow-md" />
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{t('charity_trust_sub')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-md">
          <h2 className="font-display text-headline-lg text-light-on-surface mb-gutter-lg">{t('welfare_heading')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {programs.map((program) => (
              <div key={program.titleKey} className="tilt-3d rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg shadow-md flex flex-col gap-gutter-md">
                <div className={`w-12 h-12 rounded-lg ${program.color} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-headline-md ${program.iconColor}`}>{program.icon}</span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">{t(program.titleKey)}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{t(program.descKey)}</p>
                <div className="grid grid-cols-2 gap-gutter-md border-t border-light-outline-variant/40 pt-gutter-md">
                  {program.stats.map((s) => (
                    <div key={s.labelKey}>
                      <div className="font-display text-title-lg text-light-primary">{s.value}</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">{t(s.labelKey)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Impact Stats */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
          <div className="rounded-xl bg-light-primary p-gutter-xl grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center shadow-xl">
            {[
              { value: '₹1Cr+', labelKey: 'impact_aid' },
              { value: '10,000+', labelKey: 'impact_beneficiaries' },
              { value: '20+', labelKey: 'impact_years' },
              { value: '18+', labelKey: 'impact_chapters' },
            ].map((stat) => (
              <div key={stat.labelKey} className="flex flex-col gap-gutter-xs">
                <div className="font-display text-display-md-mobile text-light-on-primary">{stat.value}</div>
                <div className="font-label text-label-lg text-light-on-primary/80">{t(stat.labelKey)}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
