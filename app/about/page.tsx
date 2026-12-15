import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Image from 'next/image'
import Link from 'next/link'

export const metadata = { title: 'About Us — EMA Manjeri Global' }

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* ── HERO — full-width dark overlay with logo background ── */}
        <section className="relative w-full overflow-hidden" style={{ minHeight: '520px' }}>

          {/* Dark gradient background mimicking photo overlay */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2240 35%, #0a3352 65%, #072a44 100%)' }} />



          {/* Grid dot overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '36px 36px' }} />

          {/* Colour accent blobs */}
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-light-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-prism-magenta/10 blur-3xl pointer-events-none" />

          {/* Hero text — left-aligned like the reference */}
          <div className="relative z-10 max-w-7xl mx-auto px-page-margin flex flex-col justify-end pb-20"
            style={{ minHeight: '520px' }}>

            <div className="flex flex-col gap-4 max-w-2xl">
              <span className="font-label text-label-lg text-white/50 uppercase tracking-widest">
                Founded 2003 · Manjeri, Kerala
              </span>
              <h1 className="font-display font-bold text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}>
                Our Community<br />
                Is{' '}
                <span style={{ color: '#38bdf8' }}>Global.</span>
              </h1>
              <p className="font-body text-body-lg text-white/70 max-w-lg">
                EMA Manjeri Global Trust connects Manjerians across 18 international chapters, running year-round welfare, medical relief, and educational programs.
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

          {/* Wave bottom */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 50L480 20C720 10 960 10 1440 20V50H0Z" fill="#F6F9FF"/>
            </svg>
          </div>
        </section>

        {/* ── ABOUT INTRO ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                Founded in 2003
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                Bridging Manjerians Across Continents for Good.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                EMA Manjeri Global Trust is an association and charitable trust linking people from Manjeri, Kerala who live outside Kerala or abroad, while running year-round social welfare and medical relief initiatives.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: 'linear-gradient(135deg, #e8f4fd 0%, #dbeeff 60%, #f0e8ff 100%)' }}>
                <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full bg-light-primary/10 blur-2xl" />
                <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-10 px-6 text-center">
                  <div className="w-28 h-28 rounded-xl bg-white shadow-lg flex items-center justify-center overflow-hidden">
                    <Image src="/ema-arts-sports-logo.jpeg" alt="EMA Manjeri Global Arts & Sports Club" width={112} height={112} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-title-lg text-light-on-surface">EMA Manjeri Global Trust</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">Registered Charitable Trust · Kerala, India</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full border-t border-light-outline-variant/30 pt-4">
                    <div className="text-center">
                      <div className="font-display font-bold text-2xl text-light-primary">2003</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">Founded</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display font-bold text-2xl text-light-primary">18+</div>
                      <div className="font-label text-label-sm text-light-on-surface-variant">Chapters</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
                {
                  icon: 'target',
                  title: 'Our Mission',
                  desc: "To unite Manjeri's global diaspora and channel their collective strength into meaningful charitable, educational, and welfare activities that uplift the community back home and abroad.",
                  gradient: 'from-blue-500 to-blue-700',
                },
                {
                  icon: 'visibility',
                  title: 'Our Vision',
                  desc: 'A world where every person from Manjeri, regardless of where they live, has a support network and can contribute to the prosperity and well-being of their hometown.',
                  gradient: 'from-purple-500 to-indigo-700',
                },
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
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GLOBAL PRESENCE ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <h2 className="font-display text-headline-lg text-light-on-surface mb-gutter-lg text-center">
            Our Global Presence
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {[
              { region: 'GCC Region', countries: 'UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman', icon: 'public', members: '2000+', color: 'bg-blue-500' },
              { region: 'Europe', countries: 'UK, Germany, France, Italy, Spain, Netherlands', icon: 'map', members: '800+', color: 'bg-pink-500' },
              { region: 'North America', countries: 'USA, Canada', icon: 'explore', members: '500+', color: 'bg-amber-500' },
              { region: 'Southeast Asia', countries: 'Malaysia, Singapore, Australia', icon: 'language', members: '400+', color: 'bg-green-500' },
              { region: 'India (Outside Kerala)', countries: 'Tamil Nadu, Karnataka, Delhi, Mumbai', icon: 'location_city', members: '600+', color: 'bg-violet-500' },
              { region: 'Kerala Chapters', countries: 'Manjeri, Calicut, Kochi, Trivandrum', icon: 'home', members: '700+', color: 'bg-rose-500' },
            ].map((chapter) => (
              <div key={chapter.region}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 p-gutter-lg">
                <div className={`w-12 h-12 rounded-xl ${chapter.color} flex items-center justify-center shrink-0 shadow-md`}>
                  <span className="material-symbols-outlined text-white text-title-md">{chapter.icon}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-light-on-surface">{chapter.region}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-sm">{chapter.countries}</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm w-fit mt-1">
                    {chapter.members} members
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section className="py-section-md"
          style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2240 60%, #0a3352 100%)' }}>
          <div className="max-w-7xl mx-auto px-page-margin">
            <h2 className="font-display text-headline-lg text-white text-center mb-gutter-xl">
              Our Journey
            </h2>
            <div className="relative">
              {/* Centre line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-white/20 hidden md:block" />

              <div className="flex flex-col gap-10">
                {[
                  { year: '2003', title: 'Foundation', desc: 'EMA Manjeri Global Trust established in Manjeri, Kerala with a vision to connect the diaspora.' },
                  { year: '2007', title: 'First GCC Chapter', desc: 'UAE chapter launched — the first international branch of EMA Manjeri Global.' },
                  { year: '2010', title: 'Free Medicine Program', desc: 'Monthly free medicine distribution started, serving hundreds of underprivileged families.' },
                  { year: '2015', title: 'Global Expansion', desc: 'Chapters established across Europe and North America, reaching 10+ countries.' },
                  { year: '2020', title: 'COVID Relief', desc: 'Mobilized ₹50 lakhs in emergency relief aid for community members affected by the pandemic.' },
                  { year: '2024', title: '18 Chapters Worldwide', desc: 'Operating 18 active chapters across 15+ countries with 15,000+ expected members.' },
                ].map((event, i) => (
                  <div key={event.year}
                    className={`relative flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content card */}
                    <div className="md:w-5/12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-2 hover:bg-white/15 transition-colors">
                      <span className="font-mono text-mono-sm text-[#38bdf8]">{event.year}</span>
                      <h3 className="font-headline text-title-md text-white">{event.title}</h3>
                      <p className="font-body text-body-md text-white/60">{event.desc}</p>
                    </div>
                    {/* Centre dot */}
                    <div className="hidden md:flex md:w-2/12 justify-center">
                      <div className="w-5 h-5 rounded-full bg-[#38bdf8] border-4 border-white/20 shadow-lg shadow-sky-500/50 z-10" />
                    </div>
                    {/* Spacer */}
                    <div className="md:w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
