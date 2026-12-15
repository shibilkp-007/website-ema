'use client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LeaderCard from '../components/LeaderCard'
import { useLanguage } from '../context/LanguageContext'


// ── Section 1: EMA Manjeri Global Trust ──────────────────────────────────────
const imaTrustMembers = [
  {
    title: 'Chairman',
    name: 'Mohamed Hussain KN',
    desc: 'Chairs the board of trustees and provides strategic direction to the trust.',
    img: '/mohamed-hussain-kn.jpg.png.png',
  },
  {
    title: 'Vice Chairman',
    name: 'Shaji Kizhakathra',
    desc: 'Supports the Chairman in governance and represents the trust at key engagements.',
    img: '/shaji-kizhakathra.jpg.png.jpeg',
  },
  {
    title: 'General Secretary',
    name: 'Faisal Babu',
    desc: 'Manages administrative operations, chapter communications, and member registry.',
    img: '/faisal-babu.jpg.jpeg',
  },
  {
    title: 'Treasurer',
    name: 'Shabeer Pappini',
    desc: 'Oversees financial management, charity fund disbursement, and annual audit compliance.',
    img: '/shabeer-pappini.jpg.png.png',
  },
]

// ── Section 2: EMA Central Committee Dubai ───────────────────────────────────
const imaDubaiMembers = [
  {
    title: 'President',
    name: 'Shameem K P',
    desc: 'Leads global chapter coordination and oversees trust governance.',
    img: '/shameem-kp.jpg.jpeg',
  },
  {
    title: 'Working President',
    name: 'Ramsi P',
    desc: 'Coordinates day-to-day operations and supports the President in chapter activities.',
    img: '/ramsi-p.jpg.png',
  },
  {
    title: 'Vice President',
    name: 'Rijas P',
    desc: 'Assists in strategic direction and represents the trust in key community engagements.',
    img: '/rijas-p.jpg.jpeg',
  },
  {
    title: 'Vice President',
    name: 'Shabeer PM',
    desc: 'Supports inter-chapter coordination and community welfare initiatives.',
    img: '/shabeer-pm.jpg.png',
  },
  {
    title: 'Joint Treasurer',
    name: 'Ashkar',
    desc: 'Assists in financial management and charity fund disbursement.',
    img: '/ashkar.jpg.jpeg',
  },
  {
    title: 'Organising Secretary',
    name: 'Sinal',
    desc: 'Plans and executes events, programs, and community gatherings globally.',
    img: '/sinal.jpg.jpeg',
  },
  {
    title: 'Secretary',
    name: 'Ramees',
    desc: 'Handles official correspondence and maintains trust documentation.',
    img: '/ramees.jpg.jpeg',
  },
  {
    title: 'Secretary',
    name: 'Sajeem',
    desc: 'Assists in administrative coordination and member communications.',
    img: '/sajeem.jpg.png',
  },
  {
    title: 'Auditor',
    name: 'Sivan',
    desc: 'Conducts independent audit of trust finances and ensures regulatory compliance.',
    img: '/Sivan.jpg.png',
  },
  {
    title: 'Arts & Sports Convener',
    name: 'Saleem',
    desc: 'Organises cultural, arts, and sports activities for the community.',
    img: '/saleem.jpg.jpeg',
  },
  {
    title: 'IT Coordinator',
    name: 'Shanil',
    desc: 'Manages digital infrastructure, website, and technology initiatives.',
    img: '/shanil.jpg.jpeg',
  },
]

export default function LeadershipPage() {
  const { t } = useLanguage()
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-prism-amber/15 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-prism-blue/15 blur-3xl"></div>
      </div>
      <Navbar />
      <main className="flex-1">

        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
          <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
            Central Committee · 2025–2027
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-gutter-sm">
            Leadership &amp; Team
          </h1>
          {/* ← translated body only */}
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-sm">
            {t('leadership_body')}
          </p>
        </section>

        {/* ── Section 1: EMA Manjeri Global Trust ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-md">
          <div className="mb-gutter-xl rounded-2xl overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-light-primary to-[#1a56a0] px-8 py-6 flex items-center gap-4">
              <div className="w-1 self-stretch rounded-full bg-white/50" />
              <div>
                <p className="font-label text-label-sm text-white/70 uppercase tracking-widest mb-1">{t('section_01')}</p>
                <h2 className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                  EMA Manjeri Global Trust
                </h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-gutter-lg">
            {imaTrustMembers.map((member) => (
              <LeaderCard key={member.name} {...member} />
            ))}
          </div>
        </section>

        {/* ── Section 2: EMA Central Committee Dubai ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-md">
          <div className="mb-gutter-xl rounded-2xl overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-[#0f4c8a] to-[#1a7abf] px-8 py-6 flex items-center gap-4">
              <div className="w-1 self-stretch rounded-full bg-white/50" />
              <div>
                <p className="font-label text-label-sm text-white/70 uppercase tracking-widest mb-1">{t('section_02')}</p>
                <h2 className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                  EMA Central Committee Dubai
                </h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-gutter-lg">
            {imaDubaiMembers.map((member) => (
              <LeaderCard key={member.name} {...member} />
            ))}
          </div>
        </section>

        {/* ── Section 3: EMA Global Club ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
          <div className="mb-gutter-xl rounded-2xl overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-[#2d6a4f] to-[#40916c] px-8 py-6 flex items-center gap-4">
              <div className="w-1 self-stretch rounded-full bg-white/50" />
              <div>
                <p className="font-label text-label-sm text-white/70 uppercase tracking-widest mb-1">{t('section_03')}</p>
                <h2 className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                  EMA Global Club
                </h2>
              </div>
            </div>
          </div>
          {/* Members will be added here */}
          <div className="h-32" />
        </section>

      </main>
      <Footer />
    </div>
  )
}
