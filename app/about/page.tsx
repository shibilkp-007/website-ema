'use client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '../context/LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()

  const timeline = [
    { year: '~2002', title: 'The Beginning', descKey: 'timeline_2003_desc' },
    { year: '2017', title: 'Trust Formation', descKey: 'timeline_2007_desc' },
    { year: '2025', title: 'Arts & Sports Club Registered', descKey: 'timeline_2010_desc' },
    { year: 'Today', title: 'A Global Movement', descKey: 'timeline_2024_desc' },
  ]

  const regions = [
    { region: 'Gulf Countries (GCC)', countries: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain', icon: 'public', color: 'bg-blue-500' },
    { region: 'Europe', countries: 'UK, Ireland, Germany, France, Italy, Netherlands, Switzerland & more', icon: 'map', color: 'bg-pink-500' },
    { region: 'Asia & Pacific', countries: 'Malaysia, Singapore, Maldives, Australia, Japan, South Korea & more', icon: 'language', color: 'bg-green-500' },
    { region: 'North America', countries: 'United States of America, Canada', icon: 'explore', color: 'bg-amber-500' },
    { region: 'Africa', countries: 'South Africa, Kenya, Tanzania, Uganda, Nigeria, Ghana & more', icon: 'terrain', color: 'bg-orange-500' },
    { region: 'Other Regions', countries: 'Russia, Israel, Turkey, other Middle Eastern & world countries', icon: 'hub', color: 'bg-violet-500' },
  ]

  const legacy = [
    {
      title: 'Humanitarian Assistance',
      icon: 'local_hospital',
      color: 'text-rose-500',
      bg: 'bg-rose-50',
      items: [
        'Donated four Bolero vehicles to pain and palliative care units',
        'Tsunami disaster relief — 1.5 tonnes of clothing sent from Dubai, contributed to CM Distress Relief Fund',
        'Kerala flood relief — assistance worth several lakhs including food and essential supplies',
      ],
    },
    {
      title: 'Healthcare Support',
      icon: 'medication',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      items: [
        'Provided bed linen and essential supplies to hospitals',
        'Helped people access medicines and medical treatment despite financial difficulties',
      ],
    },
    {
      title: 'Educational Support',
      icon: 'school',
      color: 'text-green-500',
      bg: 'bg-green-50',
      items: [
        'Honoured talented students and distributed educational kits',
        'Supported the studies of children in need',
        'Based on the belief that encouragement can make a significant difference in a person\'s life',
      ],
    },
    {
      title: 'Expatriate Welfare',
      icon: 'flight',
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      items: [
        'Extended support to people who lost jobs, faced accidents or unexpected crises',
        'Rehabilitation initiatives and community support to help people rebuild their lives',
      ],
    },
    {
      title: 'Cultural Activities',
      icon: 'celebration',
      color: 'text-violet-500',
      bg: 'bg-violet-50',
      items: [
        'Numerous stage shows, cultural programmes and celebrations in Dubai and Manjeri',
        'Large public events with well-known artists and celebrities',
        'Onam, Eid and Christmas celebrated inclusively, without political or religious divisions',
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* ── HERO ── */}
        <section className="relative w-full overflow-hidden" style={{ minHeight: '520px' }}>
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2240 35%, #0a3352 65%, #072a44 100%)' }} />
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-light-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-prism-magenta/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-page-margin flex flex-col justify-end pb-20"
            style={{ minHeight: '520px' }}>
            <div className="flex flex-col gap-4 max-w-2xl">
              <span className="font-label text-label-lg text-white/50 uppercase tracking-widest">
                Founded ~2002 · Manjeri, Kerala
              </span>
              <h1 className="font-display font-bold text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}>
                Our Community<br />
                Is{' '}
                <span style={{ color: '#38bdf8' }}>Global.</span>
              </h1>
              <p className="font-body text-body-lg text-white/70 max-w-lg">{t('about_hero_body')}</p>
              <p className="font-label text-label-lg text-[#38bdf8] font-semibold">
                Manjeri is our base. The wider region is our community. The world is our network.
              </p>
              <div className="flex flex-wrap gap-4 mt-2">
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm bg-white text-light-primary font-label text-label-lg hover:bg-light-primary hover:text-white transition-all duration-300 uppercase tracking-wide">
                  Get In Touch
                </Link>
                <Link href="/programs-events"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm border border-white/40 text-white font-label text-label-lg hover:bg-white/10 transition-all duration-300 uppercase tracking-wide">
                  Our Programs
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 50L480 20C720 10 960 10 1440 20V50H0Z" fill="#F6F9FF"/>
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
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                More Than an Organisation.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {t('about_intro_body')}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                EMA's new vision is to unite people from Manjeri living around the world, create new opportunities for the younger generation, support local enterprises, encourage arts, sports and cultural activities, and contribute to the development of Manjeri and its surrounding areas.
              </p>
              <div className="bg-light-primary-container/40 rounded-xl p-4 border-l-4 border-light-primary">
                <p className="font-body text-body-md text-light-on-surface italic">
                  "The proposed website should not be designed merely as an organisational introduction page. It should become an active digital community platform where people can find one another, connect, share knowledge, create opportunities and participate in the growth of the community."
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: 'linear-gradient(135deg, #e8f4fd 0%, #dbeeff 60%, #f0e8ff 100%)' }}>
                <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full bg-light-primary/10 blur-2xl" />
                <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-10 px-6 text-center">
                  <div className="w-36 h-36 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                    <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club" width={144} height={144} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Established in 2003 · Formally Founded in 2017 · Registered in 2025</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 w-full border-t border-light-outline-variant/30 pt-4">
                    <div className="text-center">
                      <div className="font-display font-bold text-xl text-light-primary">2003</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">Club Started</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display font-bold text-xl text-light-primary">2017</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">Officially Founded</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display font-bold text-xl text-light-primary">2025</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">Officially Registered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── JOURNEY TIMELINE ── */}
        <section className="py-section-md"
          style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2240 60%, #0a3352 100%)' }}>
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="text-center mb-gutter-xl">
              <h2 className="font-display text-headline-lg text-white">Our Journey</h2>
              <p className="font-body text-body-lg text-white/60 mt-2">From an Expatriate Group to a Global Movement</p>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-white/20 hidden md:block" />
              <div className="flex flex-col gap-10">
                {timeline.map((event, i) => (
                  <div key={event.year}
                    className={`relative flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className="md:w-5/12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-2 hover:bg-white/15 transition-colors">
                      <span className="font-mono text-mono-sm text-[#38bdf8]">{event.year}</span>
                      <h3 className="font-headline text-title-md text-white">{event.title}</h3>
                      <p className="font-body text-body-md text-white/60">{t(event.descKey)}</p>
                    </div>
                    <div className="hidden md:flex md:w-2/12 justify-center">
                      <div className="w-5 h-5 rounded-full bg-[#38bdf8] border-4 border-white/20 shadow-lg shadow-sky-500/50 z-10" />
                    </div>
                    <div className="md:w-5/12" />
                  </div>
                ))}
              </div>
            </div>
            {/* Evolution bullets */}
            <div className="mt-12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-3xl mx-auto">
              <p className="font-headline text-title-md text-white mb-4">This journey represents a significant evolution:</p>
              <ul className="flex flex-col gap-3">
                {[
                  'From bringing expatriates together to serving the wider community.',
                  'From supporting people abroad to creating opportunities at home.',
                  'From maintaining relationships to building a global community for future generations.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#38bdf8] text-title-md mt-0.5 shrink-0">arrow_forward</span>
                    <span className="font-body text-body-md text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── LEGAL STRUCTURE ── */}
        <section className="bg-light-surface-container-low py-section-md">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="text-center mb-gutter-xl">
              <h2 className="font-display text-headline-lg text-light-on-surface">Our Legal Identity</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
                Two distinct institutions, one shared purpose.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {[
                {
                  year: '2017',
                  name: 'EMA Manjeri Global Trust',
                  badge: 'Charitable Trust',
                  desc: 'Formed in 2017 to provide a formal framework for the organisation\'s activities and ensure transparency, legal accountability and public trust.',
                  gradient: 'from-blue-500 to-blue-700',
                  icon: 'balance',
                },
                {
                  year: '2025',
                  name: 'Manjeri Global Arts & Sports Club',
                  badge: 'Registered Society · MPM/CA/497/2025',
                  desc: 'Registered in 2025 under the Societies Registration Act. Intended to increase young people\'s participation in arts, sports and social activities.',
                  gradient: 'from-amber-500 to-orange-600',
                  icon: 'sports_soccer',
                },
              ].map((entity) => (
                <div key={entity.name} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`bg-gradient-to-br ${entity.gradient} p-6 flex items-center gap-4`}>
                    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-white text-2xl">{entity.icon}</span>
                    </div>
                    <div>
                      <p className="font-label text-label-sm text-white/70">Est. {entity.year}</p>
                      <h3 className="font-display font-bold text-title-lg text-white leading-tight">{entity.name}</h3>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-3">
                    <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                      {entity.badge}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant">{entity.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center font-body text-body-md text-light-on-surface-variant mt-6 max-w-2xl mx-auto">
              The legal identity and responsibilities of the trust and the club are presented separately and clearly. This information is based on respective registration documents and governing constitution.
            </p>
          </div>
        </section>

        {/* ── LEGACY OF SERVICE ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="text-center mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-light-on-surface">Our Legacy — Service, Cooperation &amp; Social Responsibility</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-2xl mx-auto">
              Over the years, EMA has led several charitable and social initiatives that demonstrate the strength of a connected community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {legacy.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow-md p-gutter-lg flex flex-col gap-gutter-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-title-lg ${item.color}`}>{item.icon}</span>
                </div>
                <h3 className="font-headline text-title-md text-light-on-surface">{item.title}</h3>
                <ul className="flex flex-col gap-2">
                  {item.items.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-light-primary text-sm mt-0.5 shrink-0">check_circle</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── MISSION & VISION ── */}
        <section className="bg-light-surface-container-low py-section-md">
          <div className="max-w-7xl mx-auto px-page-margin">
            <h2 className="font-display text-headline-lg text-light-on-surface text-center mb-gutter-xl">
              Our Purpose
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {[
                { icon: 'target', title: 'Our Mission', descKey: 'mission_desc', gradient: 'from-blue-500 to-blue-700' },
                { icon: 'visibility', title: 'Our Vision', descKey: 'vision_desc', gradient: 'from-purple-500 to-indigo-700' },
              ].map((item) => (
                <div key={item.title}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className={`bg-gradient-to-br ${item.gradient} flex items-center gap-4 p-6`}>
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-white text-title-lg">{item.icon}</span>
                    </div>
                    <h3 className="font-display font-bold text-title-lg text-white">{item.title}</h3>
                  </div>
                  <div className="p-gutter-lg">
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">{t(item.descKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GLOBAL PRESENCE ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="text-center mb-gutter-lg">
            <h2 className="font-display text-headline-lg text-light-on-surface">EMA Around the World</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
              Six global regions. Thousands of people. One shared identity.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {regions.map((r) => (
              <div key={r.region}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 p-gutter-lg">
                <div className={`w-12 h-12 rounded-xl ${r.color} flex items-center justify-center shrink-0 shadow-md`}>
                  <span className="material-symbols-outlined text-white text-title-md">{r.icon}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-light-on-surface">{r.region}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{r.countries}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl mx-auto">
              This is the proposed list of countries for the first phase. It will be expanded as more people from Manjeri are identified and connected worldwide.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
