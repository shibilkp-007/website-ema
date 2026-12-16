'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LeaderCard from '../components/LeaderCard'
import { useLanguage } from '../context/LanguageContext'

// ── Section 1: EMA Manjeri Global Club ───────────────────────────────────────
const globalClubMembers = [
  {
    title: 'President',
    name: 'Suresh Chundayil',
    desc: 'Leads the EMA Manjeri Global Club and drives community engagement.',
    img: '/Suresh chundayil.jpeg',
  },
  {
    title: 'Vice President',
    name: 'Faizal Avunhippurath',
    desc: 'Supports the President and represents the club at key engagements.',
    img: '/Faizal Avunhippurath.jpeg',
  },
  {
    title: 'Secretary',
    name: 'Saleem Kalathingal',
    desc: 'Handles official correspondence and maintains club documentation.',
    img: '/Saleem Kalathingal.jpeg',
  },
  {
    title: 'Joint Secretary',
    name: 'Shoukath Ali',
    desc: 'Assists the Secretary in administrative coordination and communications.',
    img: '/Shoukath Ali.jpeg',
  },
  {
    title: 'Treasurer',
    name: 'Shabeer Pappini',
    desc: 'Oversees financial management and club fund disbursement.',
    img: '/shabeer-pappini.jpg.png.png',
  },
  {
    title: 'Executive Member',
    name: 'Shabeer PM',
    desc: 'Supports inter-chapter coordination and community welfare initiatives.',
    img: '/shabeer-pm.jpg.png',
  },
  {
    title: 'Executive Member',
    name: 'Shabeed CM',
    desc: 'Contributes to community activities and club operations.',
    img: '/Shabeed CM.jpeg',
  },
  {
    title: 'Executive Member',
    name: 'Musthafa K',
    desc: 'Contributes to community activities and club operations.',
    img: '/Musthafa. K.jpeg',
  },
  {
    title: 'Executive Member',
    name: 'Rijas',
    desc: 'Contributes to community activities and club operations.',
    img: '/Rijas.jpeg',
  },
]

// ── Section 2: EMA Manjeri Global Trust ──────────────────────────────────────
const trustMembers = [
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
    title: 'Vice Chairman',
    name: 'Faisal Babu',
    desc: 'Supports the Chairman in governance and represents the trust at key engagements.',
    img: '/faisal-babu.jpg.jpeg',
  },
  {
    title: 'Treasurer',
    name: 'Shabeer Pappini',
    desc: 'Oversees financial management, charity fund disbursement, and annual audit compliance.',
    img: '/shabeer-pappini.jpg.png.png',
  },
]

// ── Section 3: EMA Central Committee Dubai ───────────────────────────────────
const dubaiMembers = [
  {
    title: 'President',
    name: 'Shameem K P',
    desc: 'Leads global chapter coordination and oversees trust governance.',
    img: '/shameem-kp.jpg.jpeg',
  },
  {
    title: 'General Secretary',
    name: 'Faisal Babu',
    desc: 'Manages administrative operations, chapter communications, and member registry.',
    img: '/faisal-babu.jpg.jpeg',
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

// ── Section 4 & 5: Advisories & Patrons (empty — to be filled) ───────────────
const advisoryMembers: { title: string; name: string; desc: string; img: string }[] = []
const patronMembers: { title: string; name: string; desc: string; img: string }[] = []

// ── Section config ────────────────────────────────────────────────────────────
const sections = [
  {
    id: 'club',
    label: 'Section 01',
    title: 'EMA Manjeri Global Club',
    gradient: 'from-[#2d6a4f] to-[#40916c]',
    members: globalClubMembers,
    cols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    placeholder: null,
  },
  {
    id: 'trust',
    label: 'Section 02',
    title: 'EMA Manjeri Global Trust',
    gradient: 'from-light-primary to-[#1a56a0]',
    members: trustMembers,
    cols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    placeholder: null,
  },
  {
    id: 'dubai',
    label: 'Section 03',
    title: 'EMA Manjeri Global Central Committee Dubai',
    gradient: 'from-[#be185d] to-[#ec4899]',
    members: dubaiMembers,
    cols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    placeholder: null,
  },
  {
    id: 'advisories',
    label: 'Section 04',
    title: 'EMA Manjeri Global Advisories',
    gradient: 'from-[#7b2d8b] to-[#a855c8]',
    members: advisoryMembers,
    cols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    placeholder: 'Advisory members will be announced soon.',
  },
  {
    id: 'patrons',
    label: 'Section 05',
    title: 'EMA Manjeri Global Patrons',
    gradient: 'from-[#b45309] to-[#d97706]',
    members: patronMembers,
    cols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    placeholder: 'Patron members will be announced soon.',
  },
]

export default function LeadershipPage() {
  const { t } = useLanguage()
  // All sections collapsed by default — user expands individually
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    club: false,
    trust: false,
    dubai: false,
    advisories: false,
    patrons: false,
  })

  function toggle(id: string) {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-prism-amber/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-prism-blue/15 blur-3xl" />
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
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-sm">
            {t('leadership_body')}
          </p>
        </section>

        {/* ── Accordion Sections ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg flex flex-col gap-4">
          {sections.map((sec) => {
            const isOpen = openSections[sec.id]
            return (
              <div key={sec.id} className="rounded-2xl overflow-hidden shadow-md border border-light-outline-variant/30">

                {/* ── Accordion Button ── */}
                <button
                  type="button"
                  onClick={() => toggle(sec.id)}
                  aria-expanded={isOpen}
                  className={`w-full bg-gradient-to-r ${sec.gradient} px-8 py-5 flex items-center justify-between gap-4 cursor-pointer select-none`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-1 self-stretch rounded-full bg-white/50 min-h-[2.5rem]" />
                    <div className="text-left">
                      <p className="font-label text-label-sm text-white/70 uppercase tracking-widest mb-0.5">
                        {sec.label}
                      </p>
                      <h2
                        className="font-display font-bold text-white leading-tight"
                        style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
                      >
                        {sec.title}
                      </h2>
                    </div>
                  </div>

                  {/* Arrow icon */}
                  <div className={`flex items-center gap-2 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <span className="text-white font-label text-label-sm hidden sm:block">
                      {isOpen ? 'Collapse' : 'Expand'}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                {/* ── Accordion Body ── */}
                {isOpen && (
                  <div className="bg-light-surface-container-lowest/60 px-4 md:px-8 py-6 md:py-8">
                    {sec.members.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 gap-3">
                        <span className="material-symbols-outlined text-5xl text-light-on-surface-variant/40">group</span>
                        <p className="font-body text-body-lg text-light-on-surface-variant text-center">
                          {sec.placeholder}
                        </p>
                      </div>
                    ) : (
                      <div className={`grid ${sec.cols} gap-gutter-lg`}>
                        {sec.members.map((member, i) => (
                          <LeaderCard key={`${member.name}-${i}`} {...member} />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </section>

      </main>
      <Footer />
    </div>
  )
}
