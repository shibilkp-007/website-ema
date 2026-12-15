'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'

const members = [
  { name: 'Abdul Rasheed K.', title: 'Civil Engineer', city: 'Karuvambram', location: 'Dubai, UAE', chapter: 'UAE Chapter', search: 'abdul rasheed dubai uae engineering' },
  { name: 'Fathima Noushad', title: 'Healthcare Professional', city: 'Manjeri', location: 'London, UK', chapter: 'UK Chapter', search: 'fathima noushad london uk healthcare' },
  { name: 'Mohammed Ashraf', title: 'Business Owner', city: 'Puthukode', location: 'Riyadh, KSA', chapter: 'Saudi Chapter', search: 'mohammed ashraf riyadh saudi business' },
  { name: 'Sidheeque P.T.', title: 'IT Professional', city: 'Manjeri', location: 'Toronto, Canada', chapter: 'North America Chapter', search: 'sidheeque pt toronto canada it' },
  { name: 'Shahida Faris', title: 'Teacher', city: 'Melmuri', location: 'Doha, Qatar', chapter: 'Qatar Chapter', search: 'shahida faris doha qatar teacher' },
  { name: 'Noufal K.M.', title: 'Electrical Engineer', city: 'Vettathur', location: 'Abu Dhabi, UAE', chapter: 'UAE Chapter', search: 'noufal km abu dhabi uae electrical' },
  { name: 'Rashida Beevi', title: 'Community Volunteer', city: 'Manjeri', location: 'Manjeri, Kerala', chapter: 'Manjeri Chapter', search: 'rashida beevi manjeri kerala volunteer' },
  { name: 'Aboobacker P.', title: 'Accountant', city: 'Mangattiri', location: 'Kuala Lumpur, Malaysia', chapter: 'Malaysia Chapter', search: 'aboobacker p kuala lumpur malaysia accountant' },
  { name: 'Muhammed Haneef', title: 'Nurse', city: 'Karuvambram', location: 'Frankfurt, Germany', chapter: 'Europe Chapter', search: 'muhammed haneef frankfurt germany nurse' },
  { name: 'Zainab K.T.', title: 'Social Worker', city: 'Manjeri', location: 'New York, USA', chapter: 'USA Chapter', search: 'zainab kt new york usa social worker' },
  { name: 'Abdul Latheef P.', title: 'Businessman', city: 'Puthukode', location: 'Kuwait City', chapter: 'Kuwait Chapter', search: 'abdul latheef p kuwait businessman' },
  { name: 'Shaheen Babu', title: 'Software Developer', city: 'Vettathur', location: 'Bangalore, India', chapter: 'India Chapter', search: 'shaheen babu bangalore india software' },
]

export default function MembersDirectoryPage() {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? members.filter(m =>
        m.search.includes(query.toLowerCase()) ||
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.location.toLowerCase().includes(query.toLowerCase())
      )
    : members

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-prism-blue/15 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-prism-violet/10 blur-3xl"></div>
      </div>
      <Navbar />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-mono-sm">
                OPEN ACCESS · NO LOGIN REQUIRED
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                Global Members Directory
              </h1>
              {/* ← translated body only */}
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {t('members_body')}
              </p>
            </div>
            <div className="w-full md:w-80">
              <label className="font-label text-label-lg text-light-on-surface block mb-gutter-xs">Search Members</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-light-on-surface-variant pointer-events-none">search</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Name, city, or chapter..."
                  className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest/90 pl-10 pr-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-page-margin pb-section-md">
          {filtered.length === 0 ? (
            <div className="text-center py-section-md">
              <span className="material-symbols-outlined text-5xl text-light-on-surface-variant">search_off</span>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-gutter-md">No members found for &ldquo;{query}&rdquo;</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {filtered.map((member) => (
                <article key={member.name} className="tilt-3d rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg shadow-md flex flex-col justify-between gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <h2 className="font-headline text-title-lg text-light-on-surface">{member.name}</h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">{member.title} · {member.city}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-light-primary-container flex items-center justify-center shrink-0">
                      <span className="font-display font-bold text-light-primary text-title-md">{member.name[0]}</span>
                    </div>
                  </header>
                  <footer className="flex items-center gap-gutter-sm flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                      <span className="material-symbols-outlined text-xs">location_on</span>
                      {member.location}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                      {member.chapter}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
