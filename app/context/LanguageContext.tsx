'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'en' | 'ml'

interface LanguageContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  function t(key: string): string {
    const dict = lang === 'ml' ? ml : en
    return (dict as Record<string, string>)[key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// ─── Only body/paragraph content is translated ───────────────────────────────
// Nav labels, headings, buttons, badges, stat labels, form labels → hardcoded English in components

const en: Record<string, string> = {
  // ── Home page ──
  hero_body: 'EMA Manjeri Global unites expatriates from Manjeri across 18 international chapters — delivering free medicine, emergency medical aid, and community welfare back home.',
  welcome_body: 'We are a registered charitable trust connecting the Manjeri diaspora worldwide. Through our 18 global chapters, we fund free medicine programs, emergency medical relief, educational scholarships, and housing assistance for underprivileged families back home in Manjeri, Kerala.',
  cta_body: 'Are you from Manjeri? Connect with thousands of Manjerians worldwide and contribute to community welfare.',
  card_medicine_desc: 'Monthly free medicine distribution for underprivileged families in Manjeri region through our welfare fund.',
  card_emergency_desc: 'Rapid financial assistance for community members facing critical medical emergencies, wherever they are.',
  card_education_desc: 'Supporting deserving students from Manjeri with scholarships to pursue higher education.',

  // ── About page ──
  about_hero_body: 'EMA Manjeri Global Trust connects Manjerians across 18 international chapters, running year-round welfare, medical relief, and educational programs.',
  about_intro_body: 'EMA Manjeri Global Trust is an association and charitable trust linking people from Manjeri, Kerala who live outside Kerala or abroad, while running year-round social welfare and medical relief initiatives.',
  about_trust_sub: 'Registered Charitable Trust · Kerala, India',
  mission_desc: "To unite Manjeri's global diaspora and channel their collective strength into meaningful charitable, educational, and welfare activities that uplift the community back home and abroad.",
  vision_desc: 'A world where every person from Manjeri, regardless of where they live, has a support network and can contribute to the prosperity and well-being of their hometown.',
  timeline_2003_desc: 'EMA Manjeri Global Trust established in Manjeri, Kerala with a vision to connect the diaspora.',
  timeline_2007_desc: 'UAE chapter launched — the first international branch of EMA Manjeri Global.',
  timeline_2010_desc: 'Monthly free medicine distribution started, serving hundreds of underprivileged families.',
  timeline_2015_desc: 'Chapters established across Europe and North America, reaching 10+ countries.',
  timeline_2020_desc: 'Mobilized ₹50 lakhs in emergency relief aid for community members affected by the pandemic.',
  timeline_2024_desc: 'Operating 18 active chapters across 15+ countries with 15,000+ expected members.',

  // ── Charity & Welfare page ──
  charity_body: 'EMA Manjeri Global Trust runs year-round welfare programs providing free medicine, emergency medical aid, educational scholarships, and housing assistance to underprivileged families in Manjeri.',
  prog_medicine_desc: 'Monthly free medicine distribution for underprivileged families in Manjeri region. Covers chronic disease medications, pediatric medicines, and essential drugs.',
  prog_emergency_desc: 'Rapid financial assistance for community members facing critical medical emergencies. Applications processed within 48 hours.',
  prog_edu_desc: 'Annual scholarships for meritorious students from underprivileged families to pursue higher education in India and abroad.',
  prog_housing_desc: 'Support for home construction and renovation for economically weaker families in Manjeri, particularly widows and disabled persons.',

  // ── Programs & Events page ──
  events_body: 'From annual global pravasi meets in Manjeri to chapter-led blood donation camps and student scholarships—filter upcoming events below.',
  event1_desc: 'The flagship annual gathering of Manjerians from across the globe. Cultural programs, welfare awards, and community deliberations.',
  event2_desc: 'Free medical check-ups, blood tests, and consultations. Supported by volunteer doctors from UAE and Kerala.',
  event3_desc: 'Annual scholarship awards for 50+ meritorious students from underprivileged families.',
  event4_desc: 'Organized by the UAE chapter in collaboration with Dubai Health Authority. Open to all Manjerians.',
  event5_desc: 'All GCC chapter presidents and coordinators gather for strategic planning and welfare fund review.',
  event6_desc: 'Guidance sessions for school leavers on higher education, overseas employment, and vocational training.',

  // ── Members Directory page ──
  members_body: 'Find Manjerian chapter coordinators and community members across the GCC, Europe, North America, and India.',

  // ── Leadership page ──
  leadership_body: 'Meet the elected office bearers guiding EMA Manjeri Global across all chapters and committees worldwide.',

  // ── Contact page ──
  contact_body: 'Reach out to EMA Manjeri Global Trust for membership inquiries, welfare applications, event RSVPs, or general questions.',
  contact_office_val: 'EMA Manjeri Global Trust\nManjeri, Malappuram\nKerala 676121, India',
  contact_hours_val: 'Mon–Fri: 9:00 AM – 6:00 PM IST',

  // ── Footer ──
  footer_desc: 'Uniting Manjerians worldwide through community, charity, and culture since 2003.',
}

const ml: Record<string, string> = {
  // ── Home page ──
  hero_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ 18 അന്തർദ്ദേശീയ ചാപ്റ്ററുകളിലൂടെ മഞ്ചേരിക്കാരെ ഒന്നിപ്പിക്കുന്നു — സൗജന്യ മരുന്ന്, അടിയന്തര വൈദ്യസഹായം, സമൂഹ ക്ഷേമം എന്നിവ നൽകുന്നു.',
  welcome_body: 'ഞങ്ങൾ ലോകമെങ്ങുമുള്ള മഞ്ചേരി പ്രവാസ സമൂഹത്തെ ബന്ധിപ്പിക്കുന്ന ഒരു രജിസ്റ്റർ ചെയ്ത ചാരിറ്റബിൾ ട്രസ്റ്റ് ആണ്. 18 ആഗോള ചാപ്റ്ററുകളിലൂടെ, സൗജന്യ മരുന്ന് പരിപാടികൾ, അടിയന്തര വൈദ്യ സഹായം, വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾ, ഭവന സഹായം എന്നിവ ഞങ്ങൾ നൽകുന്നു.',
  cta_body: 'നിങ്ങൾ മഞ്ചേരിക്കാരനാണോ? ലോകമെങ്ങുമുള്ള ആയിരക്കണക്കിന് മഞ്ചേരിക്കാരുമായി ബന്ധപ്പെടുകയും സമൂഹ ക്ഷേമത്തിന് സംഭാവന ചെയ്യുകയും ചെയ്യുക.',
  card_medicine_desc: 'ക്ഷേമ ഫണ്ടിലൂടെ മഞ്ചേരി മേഖലയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് മാസംതോറും സൗജന്യ മരുന്ന് വിതരണം.',
  card_emergency_desc: 'ഗുരുതരമായ വൈദ്യ അടിയന്തരാവസ്ഥ നേരിടുന്ന സമൂഹ അംഗങ്ങൾക്ക് ദ്രുത സാമ്പത്തിക സഹായം.',
  card_education_desc: 'ഉന്നത വിദ്യാഭ്യാസം നേടാൻ മഞ്ചേരിയിൽ നിന്നുള്ള അർഹരായ വിദ്യാർഥികൾക്ക് സ്കോളർഷിപ്പ് നൽകുന്നു.',

  // ── About page ──
  about_hero_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് 18 അന്തർദ്ദേശീയ ചാപ്റ്ററുകളിലൂടെ മഞ്ചേരിക്കാരെ ബന്ധിപ്പിക്കുന്നു, വർഷം മുഴുവൻ ക്ഷേമ, വൈദ്യ, വിദ്യാഭ്യാസ പരിപാടികൾ നടത്തുന്നു.',
  about_intro_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് കേരളത്തിനു പുറത്ത് ജീവിക്കുന്ന മഞ്ചേരി സ്വദേശികളെ ബന്ധിപ്പിക്കുന്ന ഒരു അസോസിയേഷനും ചാരിറ്റബിൾ ട്രസ്റ്റുമാണ്, വർഷം മുഴുവൻ സാമൂഹ്യ ക്ഷേമ, വൈദ്യ ദുരിതാശ്വാസ പ്രവർത്തനങ്ങൾ നടത്തുന്നു.',
  about_trust_sub: 'രജിസ്റ്റേഡ് ചാരിറ്റബിൾ ട്രസ്റ്റ് · കേരളം, ഇന്ത്യ',
  mission_desc: 'മഞ്ചേരിയുടെ ആഗോള പ്രവാസ സമൂഹത്തെ ഒന്നിപ്പിക്കുകയും അവരുടെ കൂട്ടായ ശക്തിയെ അർഥവത്തായ ചാരിറ്റബിൾ, വിദ്യാഭ്യാസ, ക്ഷേമ പ്രവർത്തനങ്ങൾക്കായി ഉപയോഗിക്കുകയും ചെയ്യുക.',
  vision_desc: 'മഞ്ചേരിയിൽ നിന്നുള്ള ഓരോ വ്യക്തിക്കും, അവർ എവിടെ ജീവിച്ചാലും, ഒരു പ്രതിഭ ശൃംഖലയും തങ്ങളുടെ നഗരത്തിന്റെ അഭിവൃദ്ധിക്ക് സംഭാവന ചെയ്യാനുള്ള അവസരവും ഉള്ള ഒരു ലോകം.',
  timeline_2003_desc: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് മഞ്ചേരി, കേരളത്തിൽ പ്രവാസ സമൂഹത്തെ ബന്ധിപ്പിക്കുക എന്ന ദർശനത്തോടെ സ്ഥാപിതം.',
  timeline_2007_desc: 'UAE ചാപ്റ്റർ ആരംഭിച്ചു — EMA മഞ്ചേരി ഗ്ലോബലിന്റെ ആദ്യ അന്തർദ്ദേശീയ ശാഖ.',
  timeline_2010_desc: 'ദരിദ്ര കുടുംബങ്ങൾക്ക് സേവനം നൽകി മാസംതോറുമുള്ള സൗജന്യ മരുന്ന് വിതരണം ആരംഭിച്ചു.',
  timeline_2015_desc: 'യൂറോപ്പിലും വടക്കേ അമേരിക്കയിലും ചാപ്റ്ററുകൾ സ്ഥാപിച്ച് 10+ രാജ്യങ്ങളിൽ എത്തി.',
  timeline_2020_desc: 'മഹാമാരി ബാധിച്ച സമൂഹ അംഗങ്ങൾക്ക് ₹50 ലക്ഷം അടിയന്തര ദുരിതാശ്വാസ സഹായം.',
  timeline_2024_desc: '15+ രാജ്യങ്ങളിൽ 18 സജീവ ചാപ്റ്ററുകൾ, 15,000+ പ്രതീക്ഷിത അംഗങ്ങൾ.',

  // ── Charity & Welfare page ──
  charity_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് മഞ്ചേരിയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് സൗജന്യ മരുന്ന്, അടിയന്തര വൈദ്യ സഹായം, വിദ്യാഭ്യാസ സ്കോളർഷിപ്പ്, ഭവന സഹായം എന്നിവ നൽകുന്ന വർഷം മുഴുവൻ ക്ഷേമ പരിപാടികൾ നടത്തുന്നു.',
  prog_medicine_desc: 'മഞ്ചേരി മേഖലയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് മാസംതോറും സൗജന്യ മരുന്ന് വിതരണം. വിട്ടുമാറാ രോഗ മരുന്നുകൾ, ശിശു മരുന്നുകൾ, അവശ്യ ഔഷധങ്ങൾ ഉൾപ്പെടുന്നു.',
  prog_emergency_desc: 'ഗുരുതരമായ വൈദ്യ അടിയന്തരാവസ്ഥ നേരിടുന്ന സമൂഹ അംഗങ്ങൾക്ക് 48 മണിക്കൂറിനുള്ളിൽ സഹായം.',
  prog_edu_desc: 'ഇന്ത്യയിലും വിദേശത്തും ഉന്നത വിദ്യാഭ്യാസം നേടാൻ ദരിദ്ര കുടുംബങ്ങളിൽ നിന്നുള്ള മിടുക്കരായ വിദ്യാർഥികൾക്ക് വാർഷിക സ്കോളർഷിപ്പ്.',
  prog_housing_desc: 'മഞ്ചേരിയിലെ സാമ്പത്തികമായി ദുർബലമായ കുടുംബങ്ങൾക്ക്, പ്രത്യേകിച്ച് വിധവകൾക്കും ഭിന്നശേഷിക്കാർക്കും, വീട് നിർമ്മാണ, നവീകരണ സഹായം.',

  // ── Programs & Events page ──
  events_body: 'മഞ്ചേരിയിലെ വാർഷിക ആഗോള പ്രവാസി മീറ്റ് മുതൽ ചാപ്റ്റർ നേതൃത്വത്തിലുള്ള രക്തദാന ക്യാമ്പുകൾ, വിദ്യാർഥി സ്കോളർഷിപ്പ് വരെ — താഴെ ആഗോള ഇവന്റുകൾ ഫിൽറ്റർ ചെയ്യുക.',
  event1_desc: 'ലോകമെങ്ങുമുള്ള മഞ്ചേരിക്കാരുടെ പ്രധാന വാർഷിക സമ്മേളനം. സാംസ്കാരിക പരിപാടികൾ, ക്ഷേമ അവാർഡുകൾ, സമൂഹ ചർച്ചകൾ.',
  event2_desc: 'സൗജന്യ മെഡിക്കൽ ചെക്കപ്പ്, രക്ത പരിശോധന, കൺസൾട്ടേഷൻ. UAE, കേരളം എന്നിവിടങ്ങളിൽ നിന്നുള്ള സന്നദ്ധ ഡോക്ടർമാരുടെ പിന്തുണ.',
  event3_desc: 'ദരിദ്ര കുടുംബങ്ങളിൽ നിന്നുള്ള 50+ മിടുക്കരായ വിദ്യാർഥികൾക്ക് വാർഷിക സ്കോളർഷിപ്പ് അവാർഡ്.',
  event4_desc: 'Dubai Health Authority-യുമായി സഹകരിച്ച് UAE ചാപ്റ്റർ സംഘടിപ്പിക്കുന്നു. എല്ലാ മഞ്ചേരിക്കാർക്കും തുറന്നിരിക്കുന്നു.',
  event5_desc: 'GCC ചാപ്റ്റർ പ്രസിഡന്റുമാരും കോർഡിനേറ്ററുമാരും തന്ത്രപരമായ ആസൂത്രണത്തിനും ക്ഷേമ ഫണ്ട് അവലോകനത്തിനുമായി ഒരുമിക്കുന്നു.',
  event6_desc: 'ഉന്നത വിദ്യാഭ്യാസം, വിദേശ തൊഴിൽ, തൊഴിൽ പരിശീലനം എന്നിവയിൽ സ്കൂൾ വിദ്യാർഥികൾക്ക് മാർഗ്ഗദർശന ക്ലാസ്സ്.',

  // ── Members Directory page ──
  members_body: 'GCC, യൂറോപ്പ്, വടക്കേ അമേരിക്ക, ഇന്ത്യ എന്നിവിടങ്ങളിലായി മഞ്ചേരി ചാപ്റ്റർ കോർഡിനേറ്ററുമാരെ കണ്ടെത്തുക.',

  // ── Leadership page ──
  leadership_body: 'ലോകമെങ്ങുമുള്ള എല്ലാ ചാപ്റ്ററുകളും കമ്മിറ്റികളും നയിക്കുന്ന EMA മഞ്ചേരി ഗ്ലോബലിന്റെ തെരഞ്ഞെടുക്കപ്പെട്ട ഓഫീസ് ബെയററുകളെ കണ്ടുമുട്ടുക.',

  // ── Contact page ──
  contact_body: 'അംഗത്വ അന്വേഷണം, ക്ഷേമ അപേക്ഷകൾ, ഇവന്റ് RSVP, അല്ലെങ്കിൽ പൊതു ചോദ്യങ്ങൾ എന്നിവയ്ക്ക് EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റുമായി ബന്ധപ്പെടുക.',
  contact_office_val: 'EMA Manjeri Global Trust\nManjeri, Malappuram\nKerala 676121, India',
  contact_hours_val: 'Mon–Fri: 9:00 AM – 6:00 PM IST',

  // ── Footer ──
  footer_desc: '2003 മുതൽ സമൂഹം, ചാരിറ്റി, സംസ്കാരം എന്നിവയിലൂടെ ലോകമെങ്ങുമുള്ള മഞ്ചേരിക്കാരെ ഒന്നിപ്പിക്കുന്നു.',
}
