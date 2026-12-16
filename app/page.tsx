'use client'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from './context/LanguageContext'

export default function HomePage() {
  const { t, lang } = useLanguage()

  const pillars = [
    {
      icon: 'public',
      title: 'Global Network',
      desc: 'Connect with people from Manjeri living across 6 regions and 40+ countries worldwide.',
      href: '/about',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: 'favorite',
      title: 'Community Care',
      desc: 'Medical aid, educational support, disaster relief and humanitarian assistance for those in need.',
      href: '/charity-welfare',
      color: 'from-rose-500 to-pink-700',
    },
    {
      icon: 'groups',
      title: 'Roots & Belonging',
      desc: 'Keeping the next generation connected to their identity, heritage and community wherever they live.',
      href: '/about',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: 'rocket_launch',
      title: 'Youth Connect',
      desc: 'Arts, sports, mentorship and career guidance for young Manjerians across the globe.',
      href: '/programs-events',
      color: 'from-green-500 to-emerald-700',
    },
    {
      icon: 'storefront',
      title: 'Business Connect',
      desc: 'Linking local enterprises with global markets, expatriate investors and international networks.',
      href: '/contact',
      color: 'from-violet-500 to-purple-700',
    },
    {
      icon: 'school',
      title: 'Career Connect',
      desc: 'Bridging local talent with global opportunities through mentorship, guidance and professional networks.',
      href: '/contact',
      color: 'from-sky-500 to-cyan-700',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* ── HERO ── */}
        <section className="relative w-full overflow-hidden"
          style={{ minHeight: '580px', background: 'linear-gradient(135deg, #003a52 0%, #005f7a 40%, #006290 70%, #0a4a7c 100%)' }}>

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-light-primary/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-prism-magenta/10 blur-3xl" />
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-page-margin flex flex-col items-center justify-center text-center py-20 gap-8"
            style={{ minHeight: '580px' }}>

            {/* Logo */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-40 h-40 rounded-full bg-white/20 blur-2xl" />
              <div className="absolute w-28 h-28 rounded-full border border-white/20 animate-ping"
                style={{ animationDuration: '3s' }} />
              <div className="relative w-36 h-36 rounded-2xl bg-white shadow-2xl flex items-center justify-center overflow-hidden">
                <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club"
                  width={144} height={144} className="object-contain w-full h-full" priority />
              </div>
            </div>

            {/* Headline — from PDF */}
            <div className="flex flex-col gap-3 max-w-3xl">
              <p className="font-label text-label-lg text-white/70 uppercase tracking-widest">
                Est. 2003 · Manjeri, Kerala
              </p>
              <h1 className="font-display font-bold text-white leading-tight"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                {lang === 'ml' ? (
                  'ആഗോള മഞ്ചേരി പ്രവാസികൾ ഇനി ഒരു കുടക്കീഴിൽ'
                ) : (
                  <>Connecting the World.<br />
                  <span className="text-[#7dd3fc]">Empowering Manjeri.</span></>
                )}
              </h1>
              <p className="font-body text-body-lg text-white/80 max-w-2xl mx-auto italic">
                "Our Roots are in Manjeri. Our Reach is Global."
              </p>
              <p className="font-body text-body-lg text-white/75 max-w-xl mx-auto">
                {t('hero_body_p1')}
              </p>
              <p className="font-body text-body-lg text-white/90 max-w-xl mx-auto italic">
                {t('hero_body_p2')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                <span className="material-symbols-outlined text-title-lg">explore</span>
                Discover EMA
              </Link>
              <Link href="/gallery"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/50 text-white font-label text-label-lg hover:bg-white/10 hover:border-white transition-all duration-300">
                <span className="material-symbols-outlined text-title-lg">photo_library</span>
                Gallery
              </Link>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScjQEc7VDJV2260RqVoRiGIiH0L8LBGPZZw-_QxeWrr0C2T7Q/viewform?usp=header"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/50 text-white font-label text-label-lg hover:bg-white/10 hover:border-white transition-all duration-300">
                <span className="material-symbols-outlined text-title-lg">person_add</span>
                Join the Community
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-6 mt-2">
              {[
                { value: '23+', label: 'Years of Service' },
                { value: '40+', label: 'Countries' },
                { value: '15,000+', label: 'Expected Members' },
                { value: '₹1Cr+', label: 'Aid Distributed' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-0.5">
                  <span className="font-display font-bold text-white text-2xl">{s.value}</span>
                  <span className="font-label text-label-sm text-white/60">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F6F9FF"/>
            </svg>
          </div>
        </section>

        {/* ── INTRODUCTION ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                A Community Beyond Borders
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface">
                More than an Organisation —<br />
                <span className="text-light-primary">A Global Movement.</span>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {t('welcome_body')}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                EMA's new vision is to unite people from Manjeri living around the world, create new opportunities for the younger generation, support local enterprises, encourage arts, sports and cultural activities, and contribute to the development of Manjeri and its surrounding areas.
              </p>
              <div className="flex flex-wrap gap-gutter-md mt-2">
                <Link href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-white font-label text-label-lg hover:opacity-90 transition-opacity shadow-md">
                  Our Story
                  <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                </Link>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: 'linear-gradient(135deg, #e8f4fd 0%, #dbeeff 60%, #f0e8ff 100%)', minHeight: '300px' }}>
                <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full bg-light-primary/10 blur-2xl" />
                <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-10 px-6 text-center">
                  <div className="w-36 h-36 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                    <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global" width={144} height={144} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global</p>
                    <p className="font-body text-body-md text-light-primary font-semibold">A Community That Travels With You</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-primary shadow-sm">Est. 2003</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-on-surface-variant shadow-sm">40+ Countries</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/40 font-label text-label-sm text-light-on-surface-variant shadow-sm">15,000+ Members</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SIX PILLARS ── */}
        <section className="bg-light-surface-container-low py-section-md">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="text-center mb-gutter-xl">
              <h2 className="font-display text-headline-lg text-light-on-surface">Our Objectives</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-2xl mx-auto">
                Connect the world with Manjeri. Bring the world's opportunities to Manjeri.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {pillars.map((p) => (
                <Link href={p.href} key={p.title}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className={`bg-gradient-to-br ${p.color} flex items-center justify-center p-6`}>
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white" style={{ fontSize: '2rem' }}>{p.icon}</span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{p.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant flex-1">{p.desc}</p>
                    <span className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary group-hover:underline mt-2">
                      Learn more
                      <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── OUR LEGACY ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="text-center mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-light-on-surface">Our Legacy of Service</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-2xl mx-auto">
              EMA's identity has been shaped not only by celebrations and gatherings, but by activities rooted in humanitarian concern and social responsibility.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              { icon: 'local_hospital', title: 'Humanitarian Assistance', desc: 'Donated vehicles to palliative care, tsunami & flood relief, and emergency aid to affected communities.', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: 'medication', title: 'Healthcare Support', desc: 'Supported hospitals with essential supplies and helped people access medicines and medical treatment.', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: 'school', title: 'Educational Support', desc: 'Honoured talented students, distributed educational kits and supported children in need.', color: 'text-green-500', bg: 'bg-green-50' },
              { icon: 'celebration', title: 'Cultural Activities', desc: 'Organised stage shows, Onam, Eid & Christmas celebrations — inclusively, without divisions.', color: 'text-amber-500', bg: 'bg-amber-50' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow-md p-gutter-lg flex flex-col gap-gutter-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-title-lg ${item.color}`}>{item.icon}</span>
                </div>
                <h3 className="font-headline text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ROOTS & BELONGING BANNER ── */}
        <section className="py-section-md"
          style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2240 60%, #0a3352 100%)' }}>
          <div className="max-w-4xl mx-auto px-page-margin text-center flex flex-col items-center gap-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 font-label text-label-sm text-white/70">
              Roots &amp; Belonging
            </span>
            <h2 className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
              Give them the wings to conquer the world.<br />
              <span className="text-[#7dd3fc]">Give them roots that keep them grounded.</span>
            </h2>
            <p className="font-body text-body-lg text-white/75 max-w-2xl">
              Wherever a person reaches in life, they should have a community they can rely on and connect with. EMA wants to build exactly that — a community that travels with you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <Link href="/programs-events"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="material-symbols-outlined">groups</span>
                Our Programs
              </Link>

            </div>
          </div>
        </section>

        {/* ── GEOGRAPHICAL FOCUS ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                Geographical Focus
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface">
                Manjeri is Our Base.<br />The World is Our Network.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Although EMA's connections are global, its development vision is rooted in Manjeri Municipality and 18 surrounding panchayats — a region serving approximately 4.5 million people, with around 1.2 million connected to expatriate income.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose italic">
                The objective is to create a platform that connects people, institutions, traders, students and expatriate communities across this wider socio-economic region.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Manjeri & 18 Panchayats', icon: 'location_city', color: 'bg-blue-500' },
                  { label: '~4.5M Population', icon: 'people', color: 'bg-green-500' },
                  { label: '~1.2M Expatriate-Connected', icon: 'flight', color: 'bg-amber-500' },
                  { label: '40+ Countries', icon: 'public', color: 'bg-violet-500' },
                  { label: '6 Global Regions', icon: 'explore', color: 'bg-rose-500' },
                  { label: 'Growing Network', icon: 'hub', color: 'bg-cyan-500' },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center gap-2 text-center hover:shadow-lg transition-shadow">
                    <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center`}>
                      <span className="material-symbols-outlined text-white text-title-sm">{item.icon}</span>
                    </div>
                    <p className="font-label text-label-sm text-light-on-surface leading-tight">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-lg">
          <div className="rounded-2xl px-6 md:px-gutter-xl py-gutter-xl text-center flex flex-col items-center gap-gutter-lg shadow-xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #006290 0%, #004f74 100%)' }}>
            <div className="flex flex-col items-center gap-3 w-full">
              {/* Overline — English only; Malayalam heading is self-explanatory */}
              {lang !== 'ml' && (
                <span className="font-label text-label-sm text-[#7dd3fc] uppercase tracking-widest">
                  Become an EMA Volunteer
                </span>
              )}
              <h2
                className="font-display font-bold text-white w-full break-words"
                style={{ fontSize: lang === 'ml' ? 'clamp(1.4rem, 5vw, 2.25rem)' : 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: '1.25' }}
              >
                {lang === 'ml' ? 'ഇമയുടെ സന്നദ്ധപ്രവർത്തകനാകൂ' : 'Become an EMA Volunteer'}
              </h2>
            </div>
            <p className="font-body text-body-lg text-white/80 max-w-prose">{t('cta_body_p1')}</p>
            <p className="font-body text-body-lg text-white/90 max-w-prose">{t('cta_body_p2')}</p>
            <div className="flex flex-wrap gap-gutter-md justify-center">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScjQEc7VDJV2260RqVoRiGIiH0L8LBGPZZw-_QxeWrr0C2T7Q/viewform?usp=header"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="material-symbols-outlined">person_add</span>
                Join EMA
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
