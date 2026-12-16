'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'

// ── Types ─────────────────────────────────────────────────────────────────────
interface Member {
  name: string
  location: string   // current city / country
  hometown: string   // native place in Kerala
  phone: string
  occupation: string
}

interface Country {
  name: string
  flag: string
  members: Member[]
}

interface Chapter {
  id: string
  number: string
  title: string
  gradient: string
  countries: Country[]
}

// ── WhatsApp icon ─────────────────────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="#25D366" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const chapters: Chapter[] = [
  {
    id: 'gcc',
    number: 'Chapter 1',
    title: 'Gulf Countries (GCC)',
    gradient: 'from-[#0f4c8a] to-[#1a7abf]',
    countries: [
      {
        name: 'United Arab Emirates',
        flag: '🇦🇪',
        members: [
          { name: 'Abdul Rasheed K.', location: 'Dubai, UAE', hometown: 'Karuvambram, Manjeri', phone: '+971 50 123 4567', occupation: 'Civil Engineer' },
          { name: 'Noufal K.M.', location: 'Abu Dhabi, UAE', hometown: 'Vettathur, Manjeri', phone: '+971 55 234 5678', occupation: 'Electrical Engineer' },
          { name: 'Faisal Babu', location: 'Sharjah, UAE', hometown: 'Puthukode, Manjeri', phone: '+971 52 345 6789', occupation: 'Business Owner' },
          { name: 'Shameem K.P.', location: 'Dubai, UAE', hometown: 'Manjeri Town', phone: '+971 50 456 7890', occupation: 'Project Manager' },
        ],
      },
      {
        name: 'Saudi Arabia',
        flag: '🇸🇦',
        members: [
          { name: 'Mohammed Ashraf', location: 'Riyadh, KSA', hometown: 'Melmuri, Manjeri', phone: '+966 55 111 2222', occupation: 'Business Owner' },
          { name: 'Suresh Chundayil', location: 'Jeddah, KSA', hometown: 'Chundayil, Manjeri', phone: '+966 50 222 3333', occupation: 'IT Consultant' },
          { name: 'Faizal Avunhippurath', location: 'Dammam, KSA', hometown: 'Avunhippurath, Manjeri', phone: '+966 54 333 4444', occupation: 'Accountant' },
        ],
      },
      {
        name: 'Qatar',
        flag: '🇶🇦',
        members: [
          { name: 'Shahida Faris', location: 'Doha, Qatar', hometown: 'Mangattiri, Manjeri', phone: '+974 33 123 456', occupation: 'Teacher' },
          { name: 'Ramsi P.', location: 'Al Wakra, Qatar', hometown: 'Puthukode, Manjeri', phone: '+974 55 234 567', occupation: 'Site Supervisor' },
        ],
      },
      {
        name: 'Kuwait',
        flag: '🇰🇼',
        members: [
          { name: 'Abdul Latheef P.', location: 'Kuwait City', hometown: 'Karuvambram, Manjeri', phone: '+965 99 123 456', occupation: 'Businessman' },
          { name: 'Shabeer Pappini', location: 'Salmiya, Kuwait', hometown: 'Pappini, Manjeri', phone: '+965 60 234 567', occupation: 'Finance Manager' },
        ],
      },
      {
        name: 'Bahrain',
        flag: '🇧🇭',
        members: [
          { name: 'Rijas P.', location: 'Manama, Bahrain', hometown: 'Vettathur, Manjeri', phone: '+973 36 123 456', occupation: 'HR Manager' },
          { name: 'Ashkar M.', location: 'Muharraq, Bahrain', hometown: 'Manjeri Town', phone: '+973 37 234 567', occupation: 'Sales Executive' },
        ],
      },
      {
        name: 'Oman',
        flag: '🇴🇲',
        members: [
          { name: 'Saleem Kalathingal', location: 'Muscat, Oman', hometown: 'Kalathingal, Manjeri', phone: '+968 92 123 456', occupation: 'Engineer' },
          { name: 'Shoukath Ali', location: 'Sohar, Oman', hometown: 'Melmuri, Manjeri', phone: '+968 95 234 567', occupation: 'Logistics Coordinator' },
        ],
      },
    ],
  },
  {
    id: 'europe',
    number: 'Chapter 2',
    title: 'Europe',
    gradient: 'from-[#2d6a4f] to-[#40916c]',
    countries: [
      {
        name: 'United Kingdom',
        flag: '🇬🇧',
        members: [
          { name: 'Fathima Noushad', location: 'London, UK', hometown: 'Manjeri Town', phone: '+44 7700 900123', occupation: 'Healthcare Professional' },
          { name: 'Khalid Rahman', location: 'Birmingham, UK', hometown: 'Karuvambram, Manjeri', phone: '+44 7700 900456', occupation: 'Pharmacist' },
        ],
      },
      {
        name: 'Germany',
        flag: '🇩🇪',
        members: [
          { name: 'Muhammed Haneef', location: 'Frankfurt, Germany', hometown: 'Vettathur, Manjeri', phone: '+49 176 1234 5678', occupation: 'Nurse' },
          { name: 'Nasreen P.K.', location: 'Berlin, Germany', hometown: 'Puthukode, Manjeri', phone: '+49 177 2345 6789', occupation: 'Research Scientist' },
        ],
      },
      {
        name: 'France',
        flag: '🇫🇷',
        members: [
          { name: 'Irfan Karuvambram', location: 'Paris, France', hometown: 'Karuvambram, Manjeri', phone: '+33 6 12 34 56 78', occupation: 'Chef' },
        ],
      },
      {
        name: 'Netherlands',
        flag: '🇳🇱',
        members: [
          { name: 'Shibli N.T.', location: 'Amsterdam, Netherlands', hometown: 'Mangattiri, Manjeri', phone: '+31 6 1234 5678', occupation: 'Software Developer' },
        ],
      },
      {
        name: 'Italy',
        flag: '🇮🇹',
        members: [
          { name: 'Rasheed Vettathur', location: 'Rome, Italy', hometown: 'Vettathur, Manjeri', phone: '+39 333 123 4567', occupation: 'Restaurant Manager' },
        ],
      },
    ],
  },
  {
    id: 'asia',
    number: 'Chapter 3',
    title: 'Asia & Pacific',
    gradient: 'from-[#7b2d8b] to-[#a855c8]',
    countries: [
      {
        name: 'Malaysia',
        flag: '🇲🇾',
        members: [
          { name: 'Aboobacker P.', location: 'Kuala Lumpur, Malaysia', hometown: 'Mangattiri, Manjeri', phone: '+60 12 345 6789', occupation: 'Accountant' },
          { name: 'Fariha M.', location: 'Penang, Malaysia', hometown: 'Melmuri, Manjeri', phone: '+60 11 234 5678', occupation: 'Nurse' },
        ],
      },
      {
        name: 'Singapore',
        flag: '🇸🇬',
        members: [
          { name: 'Mujeeb Rahman', location: 'Singapore', hometown: 'Puthukode, Manjeri', phone: '+65 9123 4567', occupation: 'Financial Analyst' },
          { name: 'Hasna P.T.', location: 'Singapore', hometown: 'Karuvambram, Manjeri', phone: '+65 9234 5678', occupation: 'HR Executive' },
        ],
      },
      {
        name: 'Australia',
        flag: '🇦🇺',
        members: [
          { name: 'Bilal Mangattiri', location: 'Melbourne, Australia', hometown: 'Mangattiri, Manjeri', phone: '+61 412 345 678', occupation: 'Civil Engineer' },
          { name: 'Sana K.', location: 'Sydney, Australia', hometown: 'Manjeri Town', phone: '+61 423 456 789', occupation: 'Registered Nurse' },
        ],
      },
      {
        name: 'New Zealand',
        flag: '🇳🇿',
        members: [
          { name: 'Jishad P.', location: 'Auckland, New Zealand', hometown: 'Vettathur, Manjeri', phone: '+64 21 123 4567', occupation: 'IT Engineer' },
        ],
      },
      {
        name: 'Japan',
        flag: '🇯🇵',
        members: [
          { name: 'Hashim K.V.', location: 'Tokyo, Japan', hometown: 'Puthukode, Manjeri', phone: '+81 90 1234 5678', occupation: 'Electronics Engineer' },
        ],
      },
    ],
  },
  {
    id: 'north-america',
    number: 'Chapter 4',
    title: 'North America',
    gradient: 'from-[#b45309] to-[#d97706]',
    countries: [
      {
        name: 'United States of America',
        flag: '🇺🇸',
        members: [
          { name: 'Zainab K.T.', location: 'New York, USA', hometown: 'Manjeri Town', phone: '+1 646 123 4567', occupation: 'Social Worker' },
          { name: 'Imran Puthukode', location: 'Houston, USA', hometown: 'Puthukode, Manjeri', phone: '+1 713 234 5678', occupation: 'Petroleum Engineer' },
          { name: 'Nadiya A.', location: 'Chicago, USA', hometown: 'Karuvambram, Manjeri', phone: '+1 312 345 6789', occupation: 'Physician' },
        ],
      },
      {
        name: 'Canada',
        flag: '🇨🇦',
        members: [
          { name: 'Sidheeque P.T.', location: 'Toronto, Canada', hometown: 'Manjeri Town', phone: '+1 416 123 4567', occupation: 'IT Professional' },
          { name: 'Rahmath K.', location: 'Vancouver, Canada', hometown: 'Melmuri, Manjeri', phone: '+1 604 234 5678', occupation: 'Business Analyst' },
        ],
      },
    ],
  },
  {
    id: 'africa',
    number: 'Chapter 5',
    title: 'Africa',
    gradient: 'from-[#065f46] to-[#059669]',
    countries: [
      {
        name: 'South Africa',
        flag: '🇿🇦',
        members: [
          { name: 'Yusuf Melmuri', location: 'Cape Town, South Africa', hometown: 'Melmuri, Manjeri', phone: '+27 71 123 4567', occupation: 'Businessman' },
          { name: 'Ayesha P.', location: 'Johannesburg, South Africa', hometown: 'Mangattiri, Manjeri', phone: '+27 82 234 5678', occupation: 'Teacher' },
        ],
      },
      {
        name: 'Nigeria',
        flag: '🇳🇬',
        members: [
          { name: 'Mansoor K.P.', location: 'Lagos, Nigeria', hometown: 'Karuvambram, Manjeri', phone: '+234 803 123 4567', occupation: 'Oil & Gas Engineer' },
        ],
      },
      {
        name: 'Kenya',
        flag: '🇰🇪',
        members: [
          { name: 'Farooq A.', location: 'Nairobi, Kenya', hometown: 'Puthukode, Manjeri', phone: '+254 712 345 678', occupation: 'Trade Executive' },
        ],
      },
      {
        name: 'Tanzania',
        flag: '🇹🇿',
        members: [
          { name: 'Shafeeq M.', location: 'Dar es Salaam, Tanzania', hometown: 'Vettathur, Manjeri', phone: '+255 712 123 456', occupation: 'Entrepreneur' },
        ],
      },
    ],
  },
  {
    id: 'nrk',
    number: 'Chapter 6',
    title: 'NRK — Non-Resident Keralites (India)',
    gradient: 'from-[#7c3aed] to-[#a78bfa]',
    countries: [
      {
        name: 'Karnataka',
        flag: '🇮🇳',
        members: [
          { name: 'Shaheen Babu', location: 'Bangalore, Karnataka', hometown: 'Manjeri Town', phone: '+91 98450 23456', occupation: 'Software Developer' },
          { name: 'Faris K.T.', location: 'Mysuru, Karnataka', hometown: 'Melmuri, Manjeri', phone: '+91 97421 34567', occupation: 'Businessman' },
          { name: 'Nasreen P.', location: 'Mangalore, Karnataka', hometown: 'Karuvambram, Manjeri', phone: '+91 96321 45678', occupation: 'Teacher' },
        ],
      },
      {
        name: 'Tamil Nadu',
        flag: '🇮🇳',
        members: [
          { name: 'Mujeeb R.', location: 'Chennai, Tamil Nadu', hometown: 'Puthukode, Manjeri', phone: '+91 98401 12345', occupation: 'Civil Engineer' },
          { name: 'Sahla K.', location: 'Coimbatore, Tamil Nadu', hometown: 'Manjeri Town', phone: '+91 97890 23456', occupation: 'Nurse' },
          { name: 'Ashraf T.P.', location: 'Trichy, Tamil Nadu', hometown: 'Mangattiri, Manjeri', phone: '+91 94880 34567', occupation: 'Accountant' },
        ],
      },
      {
        name: 'Maharashtra',
        flag: '🇮🇳',
        members: [
          { name: 'Irfan Karuvambram', location: 'Mumbai, Maharashtra', hometown: 'Karuvambram, Manjeri', phone: '+91 99200 56789', occupation: 'Finance Manager' },
          { name: 'Hasna A.K.', location: 'Pune, Maharashtra', hometown: 'Vettathur, Manjeri', phone: '+91 98230 67890', occupation: 'IT Professional' },
          { name: 'Bilal M.', location: 'Nashik, Maharashtra', hometown: 'Melmuri, Manjeri', phone: '+91 70451 78901', occupation: 'Logistics Executive' },
        ],
      },
      {
        name: 'Delhi & NCR',
        flag: '🇮🇳',
        members: [
          { name: 'Khalid P.K.', location: 'New Delhi', hometown: 'Puthukode, Manjeri', phone: '+91 98111 23456', occupation: 'Government Officer' },
          { name: 'Sana M.', location: 'Gurgaon, Haryana', hometown: 'Manjeri Town', phone: '+91 99100 34567', occupation: 'HR Manager' },
          { name: 'Rasheed V.', location: 'Noida, UP', hometown: 'Karuvambram, Manjeri', phone: '+91 95820 45678', occupation: 'Software Engineer' },
        ],
      },
      {
        name: 'Telangana',
        flag: '🇮🇳',
        members: [
          { name: 'Faisal N.', location: 'Hyderabad, Telangana', hometown: 'Mangattiri, Manjeri', phone: '+91 98491 12345', occupation: 'Pharmacist' },
          { name: 'Zubair K.', location: 'Warangal, Telangana', hometown: 'Vettathur, Manjeri', phone: '+91 93921 23456', occupation: 'Medical Representative' },
        ],
      },
      {
        name: 'Goa',
        flag: '🇮🇳',
        members: [
          { name: 'Sinan P.T.', location: 'Panaji, Goa', hometown: 'Melmuri, Manjeri', phone: '+91 98230 11223', occupation: 'Hotel Manager' },
          { name: 'Rumana K.', location: 'Margao, Goa', hometown: 'Puthukode, Manjeri', phone: '+91 97631 22334', occupation: 'Tourism Executive' },
        ],
      },
      {
        name: 'Gujarat',
        flag: '🇮🇳',
        members: [
          { name: 'Nabeel A.', location: 'Ahmedabad, Gujarat', hometown: 'Manjeri Town', phone: '+91 98250 44556', occupation: 'Textile Businessman' },
          { name: 'Fathima S.', location: 'Surat, Gujarat', hometown: 'Karuvambram, Manjeri', phone: '+91 97370 55667', occupation: 'Retail Manager' },
        ],
      },
      {
        name: 'West Bengal',
        flag: '🇮🇳',
        members: [
          { name: 'Imran P.', location: 'Kolkata, West Bengal', hometown: 'Mangattiri, Manjeri', phone: '+91 98310 66778', occupation: 'Jute Export Businessman' },
          { name: 'Ayesha K.T.', location: 'Siliguri, West Bengal', hometown: 'Vettathur, Manjeri', phone: '+91 97320 77889', occupation: 'Teacher' },
        ],
      },
    ],
  },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function MembersDirectoryPage() {
  const { t } = useLanguage()
  const [openChapter, setOpenChapter] = useState<string | null>(null)

  function toggle(id: string) {
    setOpenChapter((prev) => (prev === id ? null : id))
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Decorative blobs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-prism-blue/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-prism-violet/10 blur-3xl" />
      </div>

      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
          <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
            6 Global Chapters · 40+ Countries
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-gutter-sm">
            Members Directory
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-sm">
            {t('members_body')}
          </p>
        </section>

        {/* ── Chapter Accordions ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg flex flex-col gap-4">
          {chapters.map((chapter) => {
            const isOpen = openChapter === chapter.id
            const totalMembers = chapter.countries.reduce((acc, c) => acc + c.members.length, 0)

            return (
              <div
                key={chapter.id}
                className="rounded-2xl overflow-hidden shadow-md border border-light-outline-variant/30"
              >
                {/* Chapter Button */}
                <button
                  type="button"
                  onClick={() => toggle(chapter.id)}
                  aria-expanded={isOpen}
                  className={`w-full bg-gradient-to-r ${chapter.gradient} px-6 md:px-8 py-5 flex items-center justify-between gap-4 cursor-pointer select-none`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-1 self-stretch rounded-full bg-white/50 min-h-[2.5rem]" />
                    <div className="text-left">
                      <p className="font-label text-label-sm text-white/70 uppercase tracking-widest mb-0.5">
                        {chapter.number}
                      </p>
                      <h2
                        className="font-display font-bold text-white leading-tight"
                        style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)' }}
                      >
                        {chapter.title}
                      </h2>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <span className="text-white font-label text-label-sm hidden sm:block opacity-80">
                      {isOpen ? `${totalMembers} members` : 'Expand'}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="white" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                {/* Chapter Body */}
                {isOpen && (
                  <div className="bg-light-surface-container-lowest/60 px-4 md:px-8 py-6 md:py-8 flex flex-col gap-8">
                    {chapter.countries.map((country) => (
                      <div key={country.name}>
                        {/* Country Header */}
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-3xl leading-none" role="img" aria-label={country.name}>
                            {country.flag}
                          </span>
                          <h3 className="font-headline font-bold text-title-lg text-light-on-surface">
                            {country.name}
                          </h3>
                          <span className="ml-auto font-label text-label-sm text-light-on-surface-variant bg-light-surface-container px-2.5 py-0.5 rounded-full border border-light-outline-variant/40">
                            {country.members.length} {country.members.length === 1 ? 'member' : 'members'}
                          </span>
                        </div>

                        {/* Member Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                          {country.members.map((member, i) => (
                            <article
                              key={`${member.name}-${i}`}
                              className="bg-white rounded-xl border border-light-outline-variant/30 shadow-sm p-4 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                            >
                              {/* Avatar + Name */}
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-light-primary-container flex items-center justify-center shrink-0">
                                  <span className="font-display font-bold text-light-primary text-sm select-none">
                                    {member.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()}
                                  </span>
                                </div>
                                <div className="min-w-0">
                                  <p className="font-headline font-semibold text-sm text-light-on-surface leading-snug truncate">
                                    {member.name}
                                  </p>
                                  <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                                    {member.occupation}
                                  </p>
                                </div>
                              </div>

                              <div className="border-t border-light-outline-variant/20 pt-2 flex flex-col gap-1.5">
                                {/* Current location */}
                                <div className="flex items-center gap-2 text-xs text-light-on-surface-variant">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-light-primary/70">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                                  </svg>
                                  <span className="truncate">{member.location}</span>
                                </div>
                                {/* Hometown */}
                                <div className="flex items-center gap-2 text-xs text-light-on-surface-variant">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-amber-500">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                                  </svg>
                                  <span className="truncate">{member.hometown}</span>
                                </div>
                                {/* WhatsApp */}
                                <a
                                  href={`https://wa.me/${member.phone.replace(/\D/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-xs text-[#25D366] hover:text-[#128C7E] transition-colors duration-150"
                                  aria-label={`WhatsApp ${member.name}`}
                                >
                                  <WhatsAppIcon />
                                  <span className="truncate">{member.phone}</span>
                                </a>
                              </div>
                            </article>
                          ))}
                        </div>

                        {/* Divider between countries */}
                        <div className="mt-6 border-b border-light-outline-variant/20 last:hidden" />
                      </div>
                    ))}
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
