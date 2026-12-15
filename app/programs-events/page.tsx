'use client'
import { useState } from 'react'
import Image from 'next/image'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const events = [
  { id: 1, category: 'annual', title: '22nd Annual Global Pravasi Meet', date: 'December 27–28, 2025', location: 'Manjeri, Kerala', desc: 'The flagship annual gathering of Manjerians from across the globe. Cultural programs, welfare awards, and community deliberations.', icon: 'event', color: 'bg-prism-blue/10 text-prism-blue', badge: 'Global Meet' },
  { id: 2, category: 'medical', title: 'Free Health Camp – Karuvambram', date: 'November 15, 2025', location: 'Karuvambram, Manjeri', desc: 'Free medical check-ups, blood tests, and consultations. Supported by volunteer doctors from UAE and Kerala.', icon: 'medical_services', color: 'bg-prism-magenta/10 text-prism-magenta', badge: 'Health Camp' },
  { id: 3, category: 'education', title: 'Scholarship Awards Ceremony 2025', date: 'October 10, 2025', location: 'Manjeri Municipal Hall', desc: 'Annual scholarship awards for 50+ meritorious students from underprivileged families.', icon: 'school', color: 'bg-prism-green/10 text-prism-green', badge: 'Education' },
  { id: 4, category: 'medical', title: 'Blood Donation Camp – UAE Chapter', date: 'September 20, 2025', location: 'Dubai, UAE', desc: 'Organized by the UAE chapter in collaboration with Dubai Health Authority. Open to all Manjerians.', icon: 'bloodtype', color: 'bg-prism-coral/10 text-prism-coral', badge: 'Health Camp' },
  { id: 5, category: 'annual', title: 'GCC Leadership Summit', date: 'August 5, 2025', location: 'Abu Dhabi, UAE', desc: 'All GCC chapter presidents and coordinators gather for strategic planning and welfare fund review.', icon: 'groups_3', color: 'bg-prism-amber/10 text-prism-amber', badge: 'Global Meet' },
  { id: 6, category: 'education', title: 'Career Guidance Workshop', date: 'July 18, 2025', location: 'Manjeri, Kerala', desc: 'Guidance sessions for school leavers on higher education, overseas employment, and vocational training.', icon: 'work', color: 'bg-prism-violet/10 text-prism-violet', badge: 'Education' },
]

const filters = [
  { key: 'all', label: 'All Events' },
  { key: 'annual', label: 'Global Meets' },
  { key: 'medical', label: 'Health Camps' },
  { key: 'education', label: 'Education' },
]

export default function ProgramsEventsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all' ? events : events.filter(e => e.category === activeFilter)

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-prism-magenta/15 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-prism-amber/10 blur-3xl"></div>
      </div>
      <Navbar />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                Global Gatherings &amp; Camps
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Programs &amp; Community Events
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                From annual global pravasi meets in Manjeri to chapter-led blood donation camps and student scholarships—filter upcoming events below.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="tilt-3d rounded-xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md shadow-xl flex flex-col items-center justify-center gap-gutter-lg py-8">
                <div className="w-36 h-36 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                  <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club" width={144} height={144} className="object-contain w-full h-full" />
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">Programs &amp; Community Events</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-md">
          <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl" role="tablist">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors ${
                  activeFilter === f.key
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filtered.map((event) => {
              const bgColor = event.color.split(' ')[0]
              const textColor = event.color.split(' ')[1]
              return (
                <article key={event.id} className="tilt-3d rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg shadow-md flex flex-col gap-gutter-md">
                  <div className={`w-12 h-12 rounded-lg ${bgColor} flex items-center justify-center`}>
                    <span className={`material-symbols-outlined text-title-lg ${textColor}`}>{event.icon}</span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm w-fit">{event.badge}</span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">{event.title}</h2>
                    <div className="flex items-center gap-gutter-xs text-light-on-surface-variant font-label text-label-sm">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-gutter-xs text-light-on-surface-variant font-label text-label-sm">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant flex-1">{event.desc}</p>
                  <a href="/contact" className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity">
                    RSVP to Attend
                  </a>
                </article>
              )
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
