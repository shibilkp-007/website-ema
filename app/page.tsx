'use client'
import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from './context/LanguageContext'

// ── Scroll-reveal pillar row ──────────────────────────────────────────────────
function useReveal() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); obs.disconnect() } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, revealed }
}

interface PillarContent { title: string; tagline: string; desc: string; detail: string }
interface PillarData { icon: string; color: string; en: PillarContent; ml: PillarContent }

function PillarRow({
  index, pillar, content, flip, isOpen, lang, onToggle,
}: {
  index: number
  pillar: PillarData
  content: PillarContent
  flip: boolean
  isOpen: boolean
  lang: string
  onToggle: () => void
}) {
  const row = useReveal()
  const text = useReveal()

  // Extract solid accent from gradient for left border
  const accent = pillar.color.match(/from-\[([^\]]+)\]/)?.[1] ?? '#666'

  return (
    <div
      ref={row.ref}
      className={`blur-reveal${row.revealed ? ' revealed' : ''} w-full border-b border-black/5`}
      style={{ borderLeft: `6px solid ${accent}` }}
    >
      <div className={`max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 flex flex-col ${flip ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16`}>

        {/* Colour panel — icon + number */}
        <div
          className={`shrink-0 w-full md:w-56 flex flex-row md:flex-col items-center justify-center gap-5 py-8 px-6 rounded-2xl bg-gradient-to-br ${pillar.color} shadow-lg`}
        >
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-white" style={{ fontSize: '2.25rem' }}>{pillar.icon}</span>
          </div>
          <span
            className="font-display font-bold text-white/30 select-none leading-none"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Text content */}
        <div
          ref={text.ref}
          className={`blur-reveal delay-2${text.revealed ? ' revealed' : ''} flex-1 flex flex-col gap-4`}
        >
          <p className="font-label text-label-sm uppercase tracking-widest" style={{ color: accent }}>
            {content.tagline}
          </p>
          <h3
            className="font-display font-bold text-light-on-surface leading-tight"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            {content.title}
          </h3>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            {content.desc}
          </p>

          {/* Expandable detail */}
          {isOpen && (
            <div className="flex flex-col gap-3 mt-1">
              {content.detail.split('\n\n').map((para, j) => (
                <p key={j} className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-2xl">
                  {para}
                </p>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onToggle}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-label text-label-lg text-white cursor-pointer transition-all duration-200 hover:opacity-90 hover:scale-105 w-fit shadow-md"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}
          >
            {isOpen
              ? (lang === 'ml' ? 'ചുരുക്കുക' : 'Show less')
              : (lang === 'ml' ? 'കൂടുതൽ അറിയുക' : 'Learn more')}
            <span
              className="material-symbols-outlined text-base transition-transform duration-200"
              style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
            >
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const { t, lang } = useLanguage()

  const [expandedPillar, setExpandedPillar] = useState<number | null>(null)

  // ROYGBIV: Red, Orange, Yellow, Green, Blue, Indigo, Violet
  const pillars = [
    {
      icon: 'celebration',
      color: 'from-[#FF0000] to-[#DC2626]',      // Red
      en: {
        title: 'Global Network',
        tagline: 'Celebrate. Create. Connect.',
        desc: 'There Is a World Within EMA.',
        detail: 'Manjerians are spread across the world, carrying with them diverse experiences, knowledge, skills and opportunities. EMA aims to bring together people originating from Manjeri and its 18 neighbouring Panchayats through a connected global network.\n\nBy building relationships across countries and communities, we create a platform where people can find one another, share experiences, extend support and discover opportunities. Wherever our people live, they remain connected to their hometown and to each other.',
      },
      ml: {
        title: 'ആഗോള ശൃംഖല',
        tagline: 'ആഘോഷിക്കാം. സൃഷ്ടിക്കാം. ബന്ധിക്കാം.',
        desc: 'കല, കായികം, സാംസ്കാരിക പരിപാടികൾ, ക്രിയാത്മക ആവിഷ്കാരം വഴി പൈതൃകം കാത്തുസൂക്ഷിക്കുക.',
        detail: 'മഞ്ചേരിയിലെയും സമീപത്തെ 18 പഞ്ചായത്തുകളിലെയും നിരവധി പേർ ഇന്ന് ലോകത്തിന്റെ വിവിധ ഭാഗങ്ങളിൽ ജീവിക്കുന്നു. അവരുടെ അനുഭവങ്ങളും അറിവും കഴിവുകളും അവസരങ്ങളും പരസ്പരം പങ്കുവെക്കാൻ കഴിയുന്ന ഒരു ആഗോള ശൃംഖല സൃഷ്ടിക്കുകയാണ് ഇമയുടെ ലക്ഷ്യം.\n\nവിവിധ രാജ്യങ്ങളിലുള്ള നാട്ടുകാരെ പരസ്പരം കണ്ടെത്താനും പരിചയപ്പെടാനും അനുഭവങ്ങൾ പങ്കുവെക്കാനും ആവശ്യമായ സമയങ്ങളിൽ കൈത്താങ്ങാകാനും ഈ ശൃംഖല സഹായിക്കും. ലോകത്തിന്റെ ഏത് കോണിലായിരുന്നാലും നമ്മുടെ നാടുമായും നാട്ടുകാരുമായുമുള്ള ബന്ധം നിലനിർത്തുക എന്നതാണ് ഇതിന്റെ ലക്ഷ്യം.',
      },
    },
    {
      icon: 'school',
      color: 'from-[#FF7F00] to-[#EA580C]',      // Orange
      en: {
        title: 'Roots & Belonging',
        tagline: 'Know Your Roots. Celebrate Your Identity.',
        desc: 'The world offers endless possibilities, but our roots give us a sense of identity and belonging. EMA seeks to keep the next generation connected to their hometown, heritage, language, culture, traditions and community, wherever they grow up or live.',
        detail: 'We believe young people should have the freedom to explore the world and pursue their ambitions without losing their connection to where they come from. Through cultural interactions, family and community engagement, shared memories and intergenerational connections, we aim to build a lasting bond between generations and their roots.',
      },
      ml: {
        title: 'വേരുകളും ആത്മബോധവും',
        tagline: 'വേരുകളറിയുക. സ്വത്വം ആഘോഷിക്കുക.',
        desc: 'ലോകം അനന്തമായ അവസരങ്ങൾ തുറന്നുതരുമ്പോഴും നമ്മുടെ വേരുകളാണ് നമുക്ക് സ്വത്വവും സ്വന്തമെന്ന ബോധവും നൽകുന്നത്. എവിടെ വളർന്നാലും എവിടെ ജീവിച്ചാലും പുതുതലമുറയ്ക്ക് സ്വന്തം നാടിനോടും പൈതൃകത്തോടും ഭാഷയോടും സംസ്കാരത്തോടും സമൂഹത്തോടുമുള്ള ബന്ധം നിലനിർത്താൻ ഇമ അവസരമൊരുക്കുന്നു.',
        detail: 'ലോകത്തിന്റെ വിശാലമായ സാധ്യതകൾ തേടാനും സ്വന്തം സ്വപ്നങ്ങൾ സാക്ഷാത്കരിക്കാനും പുതുതലമുറയ്ക്ക് കഴിയണം. അതോടൊപ്പം അവർ എവിടെനിന്നാണ് വരുന്നതെന്നും അവരുടെ വേരുകൾ എവിടെയാണെന്നും മറന്നുപോകാതിരിക്കണം. സാംസ്കാരിക കൂട്ടായ്മകളിലൂടെയും കുടുംബ-സാമൂഹ്യ ബന്ധങ്ങളിലൂടെയും തലമുറകൾ തമ്മിലുള്ള ആശയവിനിമയത്തിലൂടെയും ഈ ബന്ധം ശക്തിപ്പെടുത്തുകയാണ് ഞങ്ങളുടെ ലക്ഷ്യം.',
      },
    },
    {
      icon: 'rocket_launch',
      color: 'from-[#FFD700] to-[#EAB308]',      // Yellow
      en: {
        title: 'Community Care & Development',
        tagline: 'A Community That Cares.',
        desc: 'A strong community is built on compassion, responsibility and collective action. EMA continues its commitment to humanitarian assistance, medical support, educational aid, disaster relief and help for people facing difficult circumstances.',
        detail: 'Beyond immediate assistance, we aim to encourage women\'s empowerment, community welfare, social development and initiatives that improve the quality of life in our region. Our purpose is not simply to help people in need, but to build a community where people support one another and everyone has an opportunity to move forward.',
      },
      ml: {
        title: 'സാമൂഹ്യ പരിചരണവും വികസനവും',
        tagline: 'കരുതലുള്ള ഒരു കൂട്ടായ്മ. കരുത്തുറ്റ ഒരു സമൂഹം.',
        desc: 'കരുതലും ഉത്തരവാദിത്വവും കൂട്ടായ പ്രവർത്തനവുമാണ് കരുത്തുറ്റ ഒരു സമൂഹത്തിന്റെ അടിസ്ഥാനം. വൈദ്യസഹായം, വിദ്യാഭ്യാസ പിന്തുണ, ദുരന്തനിവാരണം, മാനുഷിക സേവനം, പ്രയാസമനുഭവിക്കുന്നവർക്കുള്ള കൈത്താങ്ങ് എന്നിവയിലൂടെ ഇമ അതിന്റെ സാമൂഹിക പ്രതിബദ്ധത തുടരുന്നു.',
        detail: 'അടിയന്തര സഹായങ്ങൾക്കപ്പുറം വനിതാ ശാക്തീകരണം, സാമൂഹ്യ ക്ഷേമം, ജനങ്ങളുടെ ജീവിതനിലവാരം മെച്ചപ്പെടുത്തുന്ന വികസന പ്രവർത്തനങ്ങൾ എന്നിവയ്ക്കും ഇമ പ്രാധാന്യം നൽകുന്നു. സഹായം ആവശ്യമുള്ളവരെ ചേർത്തുപിടിക്കുന്നതിനൊപ്പം പരസ്പരം പിന്തുണച്ച് എല്ലാവർക്കും മുന്നേറാൻ കഴിയുന്ന ഒരു സമൂഹം കെട്ടിപ്പടുക്കുകയാണ് നമ്മുടെ ലക്ഷ്യം.',
      },
    },
    {
      icon: 'storefront',
      color: 'from-[#008000] to-[#059669]',      // Green
      en: {
        title: 'Business & Professional Connect',
        tagline: 'Connecting People. Exploring Possibilities.',
        desc: 'EMA aims to connect local entrepreneurs, business owners and professionals with the knowledge, networks and opportunities available across the world. By bringing together people with different expertise and experiences, we seek to encourage business collaborations, market exploration, investment possibilities and professional partnerships.',
        detail: 'We want local businesses to think beyond geographical boundaries and connect with global markets. At the same time, we aim to create meaningful opportunities for expatriate entrepreneurs and professionals to contribute their knowledge, experience and resources towards the growth of our region.',
      },
      ml: {
        title: 'ബിസിനസ് & പ്രൊഫഷണൽ കണക്ട്',
        tagline: 'ബന്ധങ്ങൾ വളർത്താം. സാധ്യതകൾ കണ്ടെത്താം.',
        desc: 'മഞ്ചേരിയിലെയും സമീപ പ്രദേശങ്ങളിലെയും സംരംഭകരെയും വ്യാപാരികളെയും വിവിധ മേഖലകളിലെ പ്രൊഫഷണലുകളെയും ലോകത്തിന്റെ വിവിധ ഭാഗങ്ങളിലുള്ള അറിവും അനുഭവവും അവസരങ്ങളുമായി ബന്ധിപ്പിക്കുകയാണ് ഇമയുടെ ലക്ഷ്യം. വ്യത്യസ്ത മേഖലകളിൽ കഴിവും പരിചയവുമുള്ളവരെ ഒരുമിപ്പിച്ച് ബിസിനസ് സഹകരണങ്ങൾക്കും പുതിയ വിപണികൾ കണ്ടെത്തുന്നതിനും നിക്ഷേപ സാധ്യതകൾക്കും പ്രൊഫഷണൽ പങ്കാളിത്തങ്ങൾക്കും വഴിയൊരുക്കുന്നു.',
        detail: 'പ്രാദേശിക സംരംഭങ്ങൾ ഭൂമിശാസ്ത്രപരമായ അതിരുകൾക്കപ്പുറം ചിന്തിക്കുകയും ആഗോള വിപണികളിലേക്ക് കടന്നുചെല്ലുകയും വേണം. അതോടൊപ്പം പ്രവാസികളായ സംരംഭകർക്കും പ്രൊഫഷണലുകൾക്കും അവരുടെ അറിവും അനുഭവവും വിഭവങ്ങളും നാടിന്റെ വളർച്ചയ്ക്കായി പ്രയോജനപ്പെടുത്താനുള്ള അവസരങ്ങളും സൃഷ്ടിക്കുകയാണ് ഞങ്ങളുടെ ലക്ഷ്യം.',
      },
    },
    {
      icon: 'public',
      color: 'from-[#0000FF] to-[#1A56DB]',      // Blue
      en: {
        title: 'Youth Connect',
        tagline: 'Engage. Inspire. Empower.',
        desc: 'Young people need more than advice; they need meaningful engagement, positive friendships, opportunities and a sense of belonging. EMA aims to create an active platform where young people can discover their talents, participate in arts and sports, express themselves and become responsible members of society.',
        detail: 'Through talent hunts, awareness programmes, mentoring, community activities and sustained initiatives against drug abuse and other harmful influences, we seek to guide young people towards positive choices. Our approach is to engage and empower rather than simply warn or discourage.',
      },
      ml: {
        title: 'യൂത്ത് കണക്ട്',
        tagline: 'ചേർത്തുനിർത്താം. പ്രചോദിപ്പിക്കാം. കരുത്തരാക്കാം.',
        desc: 'യുവതലമുറയ്ക്ക് ഉപദേശങ്ങൾ മാത്രം മതിയാകില്ല. അർത്ഥവത്തായ ഇടപെടലുകളും നല്ല സൗഹൃദങ്ങളും അവസരങ്ങളും സമൂഹത്തിൽ തങ്ങൾക്കും സ്ഥാനമുണ്ടെന്ന ബോധവുമാണ് വേണ്ടത്. അവരുടെ കഴിവുകൾ കണ്ടെത്താനും കലാ-കായിക പ്രവർത്തനങ്ങളിൽ പങ്കാളികളാകാനും ആശയങ്ങൾ പ്രകടിപ്പിക്കാനും ഉത്തരവാദിത്വമുള്ള സാമൂഹിക വ്യക്തിത്വങ്ങളായി വളരാനും കഴിയുന്ന വേദിയൊരുക്കുകയാണ് ഇമയുടെ ലക്ഷ്യം.',
        detail: 'ടാലന്റ് ഹണ്ടുകൾ, ബോധവത്കരണ പരിപാടികൾ, മെന്ററിംഗ്, സാമൂഹ്യ പ്രവർത്തനങ്ങൾ, ലഹരിക്കും മറ്റ് ദുഷ്പ്രവണതകൾക്കുമെതിരായ തുടർച്ചയായ ഇടപെടലുകൾ എന്നിവയിലൂടെ യുവതലമുറയ്ക്ക് ശരിയായ ദിശാബോധം നൽകാൻ ഞങ്ങൾ ശ്രമിക്കുന്നു. വിലക്കുകളിലൂടെയല്ല, ക്രിയാത്മകമായ ഇടപെടലുകളിലൂടെയും അവസരങ്ങളിലൂടെയും അവരെ ചേർത്തുനിർത്തി ശാക്തീകരിക്കുകയാണ് ഞങ്ങളുടെ സമീപനം.',
      },
    },
    {
      icon: 'favorite',
      color: 'from-[#4B0082] to-[#6A1FA0]',      // Indigo
      en: {
        title: 'Career Connect',
        tagline: 'Guidance Today. Opportunities Tomorrow.',
        desc: 'Every young person deserves access to the right guidance and opportunities to build a successful future. EMA aims to connect students and job seekers with experienced members and professionals in India and overseas who can share practical knowledge, career insights and valuable guidance.',
        detail: 'Through career mentoring, skill development programmes, soft skills training, leadership development, communication and interview preparation, we seek to equip individuals to face a competitive world with confidence. Our global network can become a bridge between local talent and opportunities across the world.',
      },
      ml: {
        title: 'കരിയർ കണക്ട്',
        tagline: 'ഇന്ന് മാർഗദർശനം. നാളെ പുതിയ അവസരങ്ങൾ.',
        desc: 'വിജയകരമായ ഒരു ഭാവി കെട്ടിപ്പടുക്കാൻ ഓരോ വിദ്യാർത്ഥിക്കും ഉദ്യോഗാർത്ഥിക്കും ശരിയായ മാർഗനിർദേശവും അവസരങ്ങളും ലഭിക്കണം. ഇന്ത്യയിലും വിദേശത്തുമുള്ള പരിചയസമ്പന്നരായ അംഗങ്ങളെയും പ്രൊഫഷണലുകളെയും വിദ്യാർഥികളുമായും ജോലി അന്വേഷിക്കുന്നവരുമായും ബന്ധിപ്പിച്ച് പ്രായോഗിക അറിവും തൊഴിൽമേഖലയിലെ അനുഭവങ്ങളും മാർഗനിർദേശങ്ങളും പങ്കുവെക്കുകയാണ് ഇമയുടെ ലക്ഷ്യം.',
        detail: 'കരിയർ മെന്ററിംഗ്, നൈപുണ്യ വികസന പരിപാടികൾ, സോഫ്റ്റ് സ്കിൽ പരിശീലനം, നേതൃത്വ വികസനം, ആശയവിനിമയ പരിശീലനം, അഭിമുഖങ്ങൾ നേരിടാനുള്ള തയ്യാറെടുപ്പ് തുടങ്ങിയവയിലൂടെ ആത്മവിശ്വാസത്തോടെ മത്സരാധിഷ്ഠിത ലോകത്തെ അഭിമുഖീകരിക്കാൻ വ്യക്തികളെ പ്രാപ്തരാക്കുന്നു. പ്രാദേശിക പ്രതിഭകളെയും ലോകമെമ്പാടുമുള്ള അവസരങ്ങളെയും ബന്ധിപ്പിക്കുന്ന പാലമായി നമ്മുടെ ആഗോള ശൃംഖല മാറട്ടെ.',
      },
    },
    {
      icon: 'groups',
      color: 'from-[#8B00FF] to-[#6A00D4]',      // Violet
      en: {
        title: 'EMA Global Connect',
        tagline: 'Beyond Borders, Together.',
        desc: 'A global network becomes meaningful when people stay connected, interact and share what they know. EMA Global Connect is a regular engagement platform that brings together people from Manjeri and its 18 neighbouring Panchayats living across the world through online meetings, discussions and interactive sessions.',
        detail: 'From conversations with public leaders, distinguished personalities, artists, professionals and entrepreneurs to expert talks, career guidance, presentations and experience-sharing, these sessions will create opportunities to learn, contribute and collaborate. It is a platform where ideas travel across borders, knowledge is shared and relationships grow stronger.',
      },
      ml: {
        title: 'ഇമ ഗ്ലോബൽ കണക്ട്',
        tagline: 'അതിരുകൾക്കപ്പുറം, ഒരുമിച്ച്.',
        desc: 'ആളുകൾ പരസ്പരം ബന്ധപ്പെടുകയും ആശയവിനിമയം നടത്തുകയും അറിവും അനുഭവങ്ങളും പങ്കുവെക്കുകയും ചെയ്യുമ്പോഴാണ് ഒരു ആഗോള ശൃംഖല യഥാർത്ഥ അർത്ഥത്തിൽ സജീവമാകുന്നത്. മഞ്ചേരിയിലെയും സമീപത്തെ 18 പഞ്ചായത്തുകളിലെയും ലോകത്തിന്റെ വിവിധ ഭാഗങ്ങളിൽ കഴിയുന്ന നാട്ടുകാരെ ഓൺലൈൻ മീറ്റിംഗുകളിലൂടെയും ചർച്ചകളിലൂടെയും സംവേദനാത്മക പരിപാടികളിലൂടെയും ഒരുമിപ്പിക്കുന്ന വേദിയാണ് ഇമ ഗ്ലോബൽ കണക്ട്.',
        detail: 'ജനപ്രതിനിധികൾ, പ്രമുഖ വ്യക്തിത്വങ്ങൾ, കലാകാരന്മാർ, പ്രൊഫഷണലുകൾ, സംരംഭകർ എന്നിവരുമായുള്ള സംവാദങ്ങൾ, വിദഗ്ദ്ധരുടെ പ്രഭാഷണങ്ങൾ, കരിയർ മാർഗനിർദേശങ്ങൾ, അവതരണങ്ങൾ, അനുഭവപങ്കുവെക്കലുകൾ തുടങ്ങിയവയിലൂടെ അറിവും അവസരങ്ങളും കൈമാറാനുള്ള വേദിയാകും ഇത്. അതിരുകൾക്കപ്പുറം ആശയങ്ങൾ സഞ്ചരിക്കുകയും അറിവുകൾ പങ്കുവെക്കപ്പെടുകയും ബന്ധങ്ങൾ കൂടുതൽ ശക്തമാകുകയും ചെയ്യുന്ന ഒരു ആഗോള കൂട്ടായ്മ.',
      },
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
                {lang === 'ml' ? 'ഒരു സ്നേഹക്കൂട്ടായ്മ' : 'A Community Beyond Borders'}
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface">
                {lang === 'ml'
                  ? <>ഒരു സ്നേഹക്കൂട്ടായ്മയ്ക്കപ്പുറം,<br /><span className="text-light-primary">ഞങ്ങൾക്ക് ലോകത്തോളം പ്രതീക്ഷയുണ്ട്.</span></>
                  : <>Beyond a Community of Bonds,<br /><span className="text-light-primary">Our Hopes Reach the World.</span></>}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {lang === 'ml'
                  ? 'മതസൗഹാർദ്ദവും സാഹോദര്യവും വിളിച്ചോതുന്ന ഏറനാടിന്റെ സിരാകേന്ദ്രമായ മഞ്ചേരി പട്ടണത്തെയും അതിനെ ആശ്രയിക്കുന്ന 18 പഞ്ചായത്തുകളിലെ ജനങ്ങളെയും ജാതി, മത, രാഷ്ട്രീയ, പ്രായ വ്യത്യാസങ്ങൾക്കതീതമായി ആഗോളതലത്തിൽ ഒരു സ്നേഹക്കൂട്ടായ്മയിലൂടെ ബന്ധിപ്പിക്കുക എന്ന മഹത്തായ ലക്ഷ്യത്തോടെ കഴിഞ്ഞ 23 വർഷമായി പ്രവർത്തിച്ചുവരുന്ന സംഘടനയാണ് ഇമ മഞ്ചേരി ഗ്ലോബൽ.'
                  : 'For the past 23 years, EMA Manjeri Global has been working towards a noble vision: bringing together the people of Manjeri, the heart of Eranad, known for its communal harmony and brotherhood, and the 18 neighbouring Panchayats that depend on the town, irrespective of caste, religion, political affiliation, age or other differences, through a global community built on friendship and togetherness.'}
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

        {/* ── 7 COLOURS OF EMA ── */}
        <section className="w-full">
          {/* Section header */}
          <div className="bg-light-surface-container-low py-section-md">
            <div className="max-w-7xl mx-auto px-page-margin text-center flex flex-col items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm uppercase tracking-widest">
                {lang === 'ml' ? 'സ്പെക്ട്രൽ ബ്രില്യൻസ്' : 'Spectral Brilliance'}
              </span>
              <h2 className="font-display font-bold text-light-on-surface"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.15' }}>
                {lang === 'ml' ? 'ഇമയുടെ ഏഴ് വർണങ്ങൾ' : '7 Colours of EMA'}
              </h2>
              <p className="font-label text-label-lg text-light-primary font-semibold">
                {lang === 'ml' ? 'ഏഴ് മേഖലകൾ. ഒരു കാഴ്ചപ്പാട്. ഒരു കൂട്ടായ്മ.' : 'Seven Dimensions. One Vision. One Community.'}
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl mt-1">
                {lang === 'ml'
                  ? 'കണ്ണിന് സംരക്ഷണമേകുന്ന കൺപോളയാണ് ഇമ. ഏഴ് വർണങ്ങൾ ചേർന്ന് ഒരു സ്പെക്ട്രം രൂപപ്പെടുന്നതുപോലെ, ഏഴ് മേഖലകളിലൂടെ മഞ്ചേരിയെ ബന്ധിതവും ശാക്തീകരിക്കപ്പെട്ടതും പുരോഗമനപരവുമായ ഒരു സമൂഹമാക്കി വളർത്തുകയാണ് നമ്മുടെ ലക്ഷ്യം.'
                  : 'Inspired by the meaning of ഇമ (eyelid), EMA stands for protecting, nurturing and broadening the vision of our community. Like seven colours forming one spectrum, our seven pillars bring together different dimensions of community life towards one shared vision.'}
              </p>
            </div>
          </div>

          {/* Inject scroll-reveal keyframes once */}
          <style>{`
            @keyframes blurReveal {
              from { filter: blur(14px); opacity: 0; transform: translateY(28px); }
              to   { filter: blur(0px);  opacity: 1; transform: translateY(0); }
            }
            .blur-reveal {
              opacity: 0;
              filter: blur(14px);
              transform: translateY(28px);
            }
            .blur-reveal.revealed {
              animation: blurReveal 0.85s cubic-bezier(0.22,1,0.36,1) forwards;
            }
            .blur-reveal.revealed.delay-1 { animation-delay: 0.1s; }
            .blur-reveal.revealed.delay-2 { animation-delay: 0.2s; }
            .blur-reveal.revealed.delay-3 { animation-delay: 0.32s; }
          `}</style>

          {/* Full-width rows */}
          {pillars.map((p, i) => {
            const content = lang === 'ml' ? p.ml : p.en
            const isOpen = expandedPillar === i
            const flip = i % 2 === 1   // alternate icon side

            return (
              <PillarRow
                key={i}
                index={i}
                pillar={p}
                content={content}
                flip={flip}
                isOpen={isOpen}
                lang={lang}
                onToggle={() => setExpandedPillar(isOpen ? null : i)}
              />
            )
          })}
        </section>

        {/* ── OUR LEGACY ── */}
        <section className="max-w-7xl mx-auto px-page-margin py-section-md">
          <div className="text-center mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-light-on-surface">
              {lang === 'ml' ? 'സേവനത്തിന്റെ പാരമ്പര്യം' : 'Our Legacy of Service'}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-2xl mx-auto">
              {lang === 'ml'
                ? 'ആഘോഷങ്ങളിലൂടെയും ഒത്തുചേരലുകളിലൂടെയും മാത്രമല്ല, മാനുഷിക കരുതലിലും സാമൂഹിക ഉത്തരവാദിത്വത്തിലും അധിഷ്ഠിതമായ പ്രവർത്തനങ്ങളിലൂടെയാണ് ഇമയുടെ വ്യക്തിത്വം രൂപപ്പെട്ടത്.'
                : "EMA's identity has been shaped not only by celebrations and gatherings, but by activities rooted in humanitarian concern and social responsibility."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {(lang === 'ml' ? [
              { icon: 'local_hospital', title: 'മാനുഷിക സേവനങ്ങൾ', desc: 'പെയിൻ ആൻഡ് പാലിയേറ്റീവ് പരിചരണ കേന്ദ്രങ്ങൾക്ക് നാല് ബൊലേറോ വാഹനങ്ങൾ സംഭാവന ചെയ്തു. സുനാമി, പ്രളയ ദുരിതാശ്വാസ പ്രവർത്തനങ്ങളിൽ പങ്കാളികളായി. ആവശ്യക്കാർക്ക് അടിയന്തര വൈദ്യസഹായവും സാമ്പത്തിക പിന്തുണയും നൽകി.', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: 'medication', title: 'ആരോഗ്യപരിരക്ഷാ പിന്തുണ', desc: 'ആശുപത്രികൾക്ക് ആവശ്യമായ ഉപകരണങ്ങളും മറ്റ് അവശ്യസാധനങ്ങളും നൽകി. മരുന്നുകളും ചികിത്സയും ലഭ്യമാക്കാൻ ബുദ്ധിമുട്ടനുഭവിക്കുന്നവർക്ക് സഹായം എത്തിച്ചു.', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: 'school', title: 'വിദ്യാഭ്യാസ പിന്തുണ', desc: 'പ്രതിഭാധനരായ വിദ്യാർത്ഥികളെ ആദരിച്ചു. അർഹരായ കുട്ടികൾക്ക് പഠനോപകരണ കിറ്റുകൾ വിതരണം ചെയ്യുകയും വിദ്യാഭ്യാസത്തിന് ആവശ്യമായ പിന്തുണ നൽകുകയും ചെയ്തു.', color: 'text-green-500', bg: 'bg-green-50' },
              { icon: 'celebration', title: 'കലാ-സാംസ്കാരിക പ്രവർത്തനങ്ങൾ', desc: 'ദുബായിലും മഞ്ചേരിയിലും നിരവധി സ്റ്റേജ് ഷോകൾ സംഘടിപ്പിച്ചു. മത-രാഷ്ട്രീയ വ്യത്യാസങ്ങൾക്കതീതമായി ഓണം, ഈദ്, ക്രിസ്മസ് ആഘോഷങ്ങൾ സംഘടിപ്പിച്ച് എല്ലാവരെയും ഒരുമിപ്പിച്ചു.', color: 'text-amber-500', bg: 'bg-amber-50' },
            ] : [
              { icon: 'local_hospital', title: 'Humanitarian Assistance', desc: 'Donated vehicles to palliative care, tsunami & flood relief, and emergency aid to affected communities.', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: 'medication', title: 'Healthcare Support', desc: 'Supported hospitals with essential supplies and helped people access medicines and medical treatment.', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: 'school', title: 'Educational Support', desc: 'Honoured talented students, distributed educational kits and supported children in need.', color: 'text-green-500', bg: 'bg-green-50' },
              { icon: 'celebration', title: 'Cultural Activities', desc: 'Organised stage shows, Onam, Eid & Christmas celebrations — inclusively, without divisions.', color: 'text-amber-500', bg: 'bg-amber-50' },
            ]).map((item) => (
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
