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

// ─── English ────────────────────────────────────────────────────────────────
const en: Record<string, string> = {
  // Nav
  nav_home: 'Home',
  nav_about: 'About Us',
  nav_programs: 'Programs & Events',
  nav_members: 'Members Directory',
  nav_leadership: 'Leadership Team',
  nav_charity: 'Charity & Welfare',
  nav_contact: 'Contact Us',

  // Hero (home)
  hero_est: 'Est. 2003 · Manjeri, Kerala',
  hero_heading1: 'Connecting Manjerians',
  hero_heading2: 'Worldwide.',
  hero_body: 'EMA Manjeri Global unites expatriates from Manjeri across 18 international chapters — delivering free medicine, emergency medical aid, and community welfare back home.',
  hero_cta_charity: 'Explore Charity & Welfare',
  hero_cta_team: 'Team Behind',
  stat_chapters: 'Global Chapters',
  stat_members: 'Expected Members',
  stat_years: 'Years of Service',
  stat_aid: 'Aid Distributed',

  // Welcome section (home)
  welcome_heading: 'Welcome to',
  welcome_body: 'We are a registered charitable trust connecting the Manjeri diaspora worldwide. Through our 18 global chapters, we fund free medicine programs, emergency medical relief, educational scholarships, and housing assistance for underprivileged families back home in Manjeri, Kerala.',
  welcome_learn: 'Learn About Us',
  welcome_touch: 'Get in Touch',
  welcome_badge1: 'Est. 2003',
  welcome_badge2: '18+ Chapters',
  welcome_badge3: '15,000+ Members',
  trust_label: 'Global Charitable Trust',

  // What we do (home)
  wedo_heading: 'What We Do',
  wedo_sub: 'Year-round programs delivering real impact to the community',
  card_medicine_title: 'Free Medicine Program',
  card_medicine_desc: 'Monthly free medicine distribution for underprivileged families in Manjeri region through our welfare fund.',
  card_emergency_title: 'Emergency Medical Aid',
  card_emergency_desc: 'Rapid financial assistance for community members facing critical medical emergencies, wherever they are.',
  card_education_title: 'Educational Scholarships',
  card_education_desc: 'Supporting deserving students from Manjeri with scholarships to pursue higher education.',
  learn_more: 'Learn more',

  // CTA banner (home)
  cta_heading: 'Join Our Global Community',
  cta_body: 'Are you from Manjeri? Connect with thousands of Manjerians worldwide and contribute to community welfare.',
  cta_involved: 'Get Involved',
  cta_learn: 'Learn More',

  // About page
  about_hero_label: 'Founded 2003 · Manjeri, Kerala',
  about_hero_h1a: 'Our Community',
  about_hero_h1b: 'Is',
  about_hero_h1c: 'Global.',
  about_hero_body: 'EMA Manjeri Global Trust connects Manjerians across 18 international chapters, running year-round welfare, medical relief, and educational programs.',
  about_cta_touch: 'Get In Touch',
  about_cta_programs: 'Our Programs',
  about_founded_badge: 'Founded in 2003',
  about_intro_h2: 'Bridging Manjerians Across Continents for Good.',
  about_intro_body: 'EMA Manjeri Global Trust is an association and charitable trust linking people from Manjeri, Kerala who live outside Kerala or abroad, while running year-round social welfare and medical relief initiatives.',
  about_trust_sub: 'Registered Charitable Trust · Kerala, India',
  about_founded_label: 'Founded',
  about_chapters_label: 'Chapters',
  about_purpose: 'Our Purpose',
  mission_title: 'Our Mission',
  mission_desc: "To unite Manjeri's global diaspora and channel their collective strength into meaningful charitable, educational, and welfare activities that uplift the community back home and abroad.",
  vision_title: 'Our Vision',
  vision_desc: 'A world where every person from Manjeri, regardless of where they live, has a support network and can contribute to the prosperity and well-being of their hometown.',
  global_presence: 'Our Global Presence',
  members_label: 'members',
  our_journey: 'Our Journey',
  timeline_2003_title: 'Foundation',
  timeline_2003_desc: 'EMA Manjeri Global Trust established in Manjeri, Kerala with a vision to connect the diaspora.',
  timeline_2007_title: 'First GCC Chapter',
  timeline_2007_desc: 'UAE chapter launched — the first international branch of EMA Manjeri Global.',
  timeline_2010_title: 'Free Medicine Program',
  timeline_2010_desc: 'Monthly free medicine distribution started, serving hundreds of underprivileged families.',
  timeline_2015_title: 'Global Expansion',
  timeline_2015_desc: 'Chapters established across Europe and North America, reaching 10+ countries.',
  timeline_2020_title: 'COVID Relief',
  timeline_2020_desc: 'Mobilized ₹50 lakhs in emergency relief aid for community members affected by the pandemic.',
  timeline_2024_title: '18 Chapters Worldwide',
  timeline_2024_desc: 'Operating 18 active chapters across 15+ countries with 15,000+ expected members.',

  // Charity page
  charity_badge: 'Welfare & Relief Programs',
  charity_h1: 'Charity & Community Welfare',
  charity_body: 'EMA Manjeri Global Trust runs year-round welfare programs providing free medicine, emergency medical aid, educational scholarships, and housing assistance to underprivileged families in Manjeri.',
  charity_donate: 'Donate Now',
  charity_apply: 'Apply for Aid',
  charity_trust_sub: 'Charity & Welfare Trust',
  welfare_heading: 'Our Welfare Programs',
  prog_medicine_title: 'Free Medicine Program',
  prog_medicine_desc: 'Monthly free medicine distribution for underprivileged families in Manjeri region. Covers chronic disease medications, pediatric medicines, and essential drugs.',
  prog_medicine_s1: 'Families Served/Month',
  prog_medicine_s2: 'Since',
  prog_emergency_title: 'Emergency Medical Aid',
  prog_emergency_desc: 'Rapid financial assistance for community members facing critical medical emergencies. Applications processed within 48 hours.',
  prog_emergency_s1: 'Cases Supported',
  prog_emergency_s2: 'Max Aid',
  prog_edu_title: 'Educational Scholarships',
  prog_edu_desc: 'Annual scholarships for meritorious students from underprivileged families to pursue higher education in India and abroad.',
  prog_edu_s1: 'Scholarships/Year',
  prog_edu_s2: 'Total Disbursed',
  prog_housing_title: 'Housing Assistance',
  prog_housing_desc: 'Support for home construction and renovation for economically weaker families in Manjeri, particularly widows and disabled persons.',
  prog_housing_s1: 'Homes Built',
  prog_housing_s2: 'Renovations',
  impact_aid: 'Total Aid Distributed',
  impact_beneficiaries: 'Beneficiaries',
  impact_years: 'Years Active',
  impact_chapters: 'Contributing Chapters',

  // Programs & Events page
  events_badge: 'Global Gatherings & Camps',
  events_h1: 'Programs & Community Events',
  events_body: 'From annual global pravasi meets in Manjeri to chapter-led blood donation camps and student scholarships—filter upcoming events below.',
  events_sub: 'Programs & Community Events',
  filter_all: 'All Events',
  filter_annual: 'Global Meets',
  filter_medical: 'Health Camps',
  filter_education: 'Education',
  rsvp: 'RSVP to Attend',
  event1_title: '22nd Annual Global Pravasi Meet',
  event1_desc: 'The flagship annual gathering of Manjerians from across the globe. Cultural programs, welfare awards, and community deliberations.',
  event2_title: 'Free Health Camp – Karuvambram',
  event2_desc: 'Free medical check-ups, blood tests, and consultations. Supported by volunteer doctors from UAE and Kerala.',
  event3_title: 'Scholarship Awards Ceremony 2025',
  event3_desc: 'Annual scholarship awards for 50+ meritorious students from underprivileged families.',
  event4_title: 'Blood Donation Camp – UAE Chapter',
  event4_desc: 'Organized by the UAE chapter in collaboration with Dubai Health Authority. Open to all Manjerians.',
  event5_title: 'GCC Leadership Summit',
  event5_desc: 'All GCC chapter presidents and coordinators gather for strategic planning and welfare fund review.',
  event6_title: 'Career Guidance Workshop',
  event6_desc: 'Guidance sessions for school leavers on higher education, overseas employment, and vocational training.',
  badge_global: 'Global Meet',
  badge_health: 'Health Camp',
  badge_education: 'Education',

  // Members directory
  members_badge: 'OPEN ACCESS · NO LOGIN REQUIRED',
  members_h1: 'Global Members Directory',
  members_body: 'Find Manjerian chapter coordinators and community members across the GCC, Europe, North America, and India.',
  members_search_label: 'Search Members',
  members_search_placeholder: 'Name, city, or chapter...',
  members_not_found: 'No members found for',

  // Leadership page
  leadership_badge: 'Central Committee · 2025–2027',
  leadership_h1: 'Leadership & Team',
  leadership_body: 'Meet the elected office bearers guiding EMA Manjeri Global across all chapters and committees worldwide.',
  section_01: 'Section 01',
  section_02: 'Section 02',
  section_03: 'Section 03',

  // Contact page
  contact_badge: 'Get in Touch',
  contact_h1: 'Contact Us',
  contact_body: 'Reach out to EMA Manjeri Global Trust for membership inquiries, welfare applications, event RSVPs, or general questions.',
  contact_office: 'Head Office',
  contact_office_val: 'EMA Manjeri Global Trust\nManjeri, Malappuram\nKerala 676121, India',
  contact_email_label: 'Email',
  contact_phone_label: 'Phone',
  contact_hours_label: 'Office Hours',
  contact_hours_val: 'Mon–Fri: 9:00 AM – 6:00 PM IST',
  social_media: 'Social Media',
  send_message: 'Send Us a Message',
  chapter_contacts: 'Chapter Contact Points',
  form_name: 'Full Name *',
  form_name_ph: 'Your full name',
  form_email: 'Email *',
  form_email_ph: 'your@email.com',
  form_subject: 'Subject',
  form_subject_ph: 'Select a topic...',
  form_opt_membership: 'Membership Inquiry',
  form_opt_welfare: 'Welfare / Aid Application',
  form_opt_event: 'Event / RSVP',
  form_opt_donation: 'Donation',
  form_opt_general: 'General Inquiry',
  form_phone: 'Phone (optional)',
  form_phone_ph: '+91 or international number',
  form_message: 'Message *',
  form_message_ph: 'Write your message here...',
  form_submit: 'Send Message',

  // Footer
  footer_desc: 'Uniting Manjerians worldwide through community, charity, and culture since 2003.',
  footer_est: 'Est. 2003 · Manjeri, Kerala',
  footer_links: 'Quick Links',
  footer_contact: 'Contact',
  footer_rights: '© 2025 EMA Manjeri Global Trust. All rights reserved.',
}

// ─── Malayalam ───────────────────────────────────────────────────────────────
const ml: Record<string, string> = {
  // Nav
  nav_home: 'ഹോം',
  nav_about: 'ഞങ്ങളെ കുറിച്ച്',
  nav_programs: 'പരിപാടികൾ & ഇവന്റുകൾ',
  nav_members: 'അംഗ ഡയറക്ടറി',
  nav_leadership: 'നേതൃത്വ സംഘം',
  nav_charity: 'ചാരിറ്റി & ക്ഷേമം',
  nav_contact: 'ഞങ്ങളെ ബന്ധപ്പെടുക',

  // Hero (home)
  hero_est: 'സ്ഥാ. 2003 · മഞ്ചേരി, കേരളം',
  hero_heading1: 'മഞ്ചേരിക്കാരെ ബന്ധിപ്പിക്കുന്നു',
  hero_heading2: 'ലോകമെങ്ങും.',
  hero_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ 18 അന്തർദ്ദേശീയ ചാപ്റ്ററുകളിലൂടെ മഞ്ചേരിക്കാരെ ഒന്നിപ്പിക്കുന്നു — സൗജന്യ മരുന്ന്, അടിയന്തര വൈദ്യസഹായം, സമൂഹ ക്ഷേമം എന്നിവ നൽകുന്നു.',
  hero_cta_charity: 'ചാരിറ്റി & ക്ഷേമം പര്യവേക്ഷണം ചെയ്യുക',
  hero_cta_team: 'പിന്നിലെ ടീം',
  stat_chapters: 'ആഗോള ചാപ്റ്ററുകൾ',
  stat_members: 'പ്രതീക്ഷിത അംഗങ്ങൾ',
  stat_years: 'സേവനത്തിന്റെ വർഷങ്ങൾ',
  stat_aid: 'വിതരണം ചെയ്ത സഹായം',

  // Welcome section (home)
  welcome_heading: 'സ്വാഗതം',
  welcome_body: 'ഞങ്ങൾ ലോകമെങ്ങുമുള്ള മഞ്ചേരി പ്രവാസ സമൂഹത്തെ ബന്ധിപ്പിക്കുന്ന ഒരു രജിസ്റ്റർ ചെയ്ത ചാരിറ്റബിൾ ട്രസ്റ്റ് ആണ്. 18 ആഗോള ചാപ്റ്ററുകളിലൂടെ, സൗജന്യ മരുന്ന് പരിപാടികൾ, അടിയന്തര വൈദ്യ സഹായം, വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾ, ഭവന സഹായം എന്നിവ ഞങ്ങൾ നൽകുന്നു.',
  welcome_learn: 'ഞങ്ങളെ കുറിച്ച് അറിയുക',
  welcome_touch: 'ബന്ധപ്പെടുക',
  welcome_badge1: 'സ്ഥാ. 2003',
  welcome_badge2: '18+ ചാപ്റ്ററുകൾ',
  welcome_badge3: '15,000+ അംഗങ്ങൾ',
  trust_label: 'ആഗോള ചാരിറ്റബിൾ ട്രസ്റ്റ്',

  // What we do (home)
  wedo_heading: 'ഞങ്ങൾ ചെയ്യുന്നത്',
  wedo_sub: 'സമൂഹത്തിൽ യഥാർഥ സ്വാധീനം ചെലുത്തുന്ന വർഷം മുഴുവൻ പരിപാടികൾ',
  card_medicine_title: 'സൗജന്യ മരുന്ന് പരിപാടി',
  card_medicine_desc: 'ക്ഷേമ ഫണ്ടിലൂടെ മഞ്ചേരി മേഖലയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് മാസംതോറും സൗജന്യ മരുന്ന് വിതരണം.',
  card_emergency_title: 'അടിയന്തര വൈദ്യ സഹായം',
  card_emergency_desc: 'ഗുരുതരമായ വൈദ്യ അടിയന്തരാവസ്ഥ നേരിടുന്ന സമൂഹ അംഗങ്ങൾക്ക് ദ്രുത സാമ്പത്തിക സഹായം.',
  card_education_title: 'വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾ',
  card_education_desc: 'ഉന്നത വിദ്യാഭ്യാസം നേടാൻ മഞ്ചേരിയിൽ നിന്നുള്ള അർഹരായ വിദ്യാർഥികൾക്ക് സ്കോളർഷിപ്പ് നൽകുന്നു.',
  learn_more: 'കൂടുതൽ അറിയുക',

  // CTA banner (home)
  cta_heading: 'ഞങ്ങളുടെ ആഗോള സമൂഹത്തിൽ ചേരുക',
  cta_body: 'നിങ്ങൾ മഞ്ചേരിക്കാരനാണോ? ലോകമെങ്ങുമുള്ള ആയിരക്കണക്കിന് മഞ്ചേരിക്കാരുമായി ബന്ധപ്പെടുകയും സമൂഹ ക്ഷേമത്തിന് സംഭാവന ചെയ്യുകയും ചെയ്യുക.',
  cta_involved: 'പങ്കാളിയാകുക',
  cta_learn: 'കൂടുതൽ അറിയുക',

  // About page
  about_hero_label: 'സ്ഥാ. 2003 · മഞ്ചേരി, കേരളം',
  about_hero_h1a: 'ഞങ്ങളുടെ സമൂഹം',
  about_hero_h1b: 'ആണ്',
  about_hero_h1c: 'ആഗോളം.',
  about_hero_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് 18 അന്തർദ്ദേശീയ ചാപ്റ്ററുകളിലൂടെ മഞ്ചേരിക്കാരെ ബന്ധിപ്പിക്കുന്നു, വർഷം മുഴുവൻ ക്ഷേമ, വൈദ്യ, വിദ്യാഭ്യാസ പരിപാടികൾ നടത്തുന്നു.',
  about_cta_touch: 'ബന്ധപ്പെടുക',
  about_cta_programs: 'ഞങ്ങളുടെ പരിപാടികൾ',
  about_founded_badge: '2003-ൽ സ്ഥാപിതം',
  about_intro_h2: 'മഞ്ചേരിക്കാരെ ഭൂഖണ്ഡങ്ങൾ കടന്ന് ഒന്നിപ്പിക്കുന്നു.',
  about_intro_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് കേരളത്തിനു പുറത്ത് ജീവിക്കുന്ന മഞ്ചേരി സ്വദേശികളെ ബന്ധിപ്പിക്കുന്ന ഒരു അസോസിയേഷനും ചാരിറ്റബിൾ ട്രസ്റ്റുമാണ്, വർഷം മുഴുവൻ സാമൂഹ്യ ക്ഷേമ, വൈദ്യ ദുരിതാശ്വാസ പ്രവർത്തനങ്ങൾ നടത്തുന്നു.',
  about_trust_sub: 'രജിസ്റ്റേഡ് ചാരിറ്റബിൾ ട്രസ്റ്റ് · കേരളം, ഇന്ത്യ',
  about_founded_label: 'സ്ഥാപിതം',
  about_chapters_label: 'ചാപ്റ്ററുകൾ',
  about_purpose: 'ഞങ്ങളുടെ ലക്ഷ്യം',
  mission_title: 'ഞങ്ങളുടെ ദൗത്യം',
  mission_desc: 'മഞ്ചേരിയുടെ ആഗോള പ്രവാസ സമൂഹത്തെ ഒന്നിപ്പിക്കുകയും അവരുടെ കൂട്ടായ ശക്തിയെ അർഥവത്തായ ചാരിറ്റബിൾ, വിദ്യാഭ്യാസ, ക്ഷേമ പ്രവർത്തനങ്ങൾക്കായി ഉപയോഗിക്കുകയും ചെയ്യുക.',
  vision_title: 'ഞങ്ങളുടെ കാഴ്ചപ്പാട്',
  vision_desc: 'മഞ്ചേരിയിൽ നിന്നുള്ള ഓരോ വ്യക്തിക്കും, അവർ എവിടെ ജീവിച്ചാലും, ഒരു പ്രതിഭ ശൃംഖലയും തങ്ങളുടെ നഗരത്തിന്റെ അഭിവൃദ്ധിക്ക് സംഭാവന ചെയ്യാനുള്ള അവസരവും ഉള്ള ഒരു ലോകം.',
  global_presence: 'ഞങ്ങളുടെ ആഗോള സാന്നിദ്ധ്യം',
  members_label: 'അംഗങ്ങൾ',
  our_journey: 'ഞങ്ങളുടെ യാത്ര',
  timeline_2003_title: 'സ്ഥാപനം',
  timeline_2003_desc: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് മഞ്ചേരി, കേരളത്തിൽ പ്രവാസ സമൂഹത്തെ ബന്ധിപ്പിക്കുക എന്ന ദർശനത്തോടെ സ്ഥാപിതം.',
  timeline_2007_title: 'ആദ്യ GCC ചാപ്റ്റർ',
  timeline_2007_desc: 'UAE ചാപ്റ്റർ ആരംഭിച്ചു — EMA മഞ്ചേരി ഗ്ലോബലിന്റെ ആദ്യ അന്തർദ്ദേശീയ ശാഖ.',
  timeline_2010_title: 'സൗജന്യ മരുന്ന് പരിപാടി',
  timeline_2010_desc: 'ദരിദ്ര കുടുംബങ്ങൾക്ക് സേവനം നൽകി മാസംതോറുമുള്ള സൗജന്യ മരുന്ന് വിതരണം ആരംഭിച്ചു.',
  timeline_2015_title: 'ആഗോള വ്യാപനം',
  timeline_2015_desc: 'യൂറോപ്പിലും വടക്കേ അമേരിക്കയിലും ചാപ്റ്ററുകൾ സ്ഥാപിച്ച് 10+ രാജ്യങ്ങളിൽ എത്തി.',
  timeline_2020_title: 'കോവിഡ് ദുരിതാശ്വാസം',
  timeline_2020_desc: 'മഹാമാരി ബാധിച്ച സമൂഹ അംഗങ്ങൾക്ക് ₹50 ലക്ഷം അടിയന്തര ദുരിതാശ്വാസ സഹായം.',
  timeline_2024_title: 'ലോകമെങ്ങും 18 ചാപ്റ്ററുകൾ',
  timeline_2024_desc: '15+ രാജ്യങ്ങളിൽ 18 സജീവ ചാപ്റ്ററുകൾ, 15,000+ പ്രതീക്ഷിത അംഗങ്ങൾ.',

  // Charity page
  charity_badge: 'ക്ഷേമ & ദുരിതാശ്വാസ പരിപാടികൾ',
  charity_h1: 'ചാരിറ്റി & സമൂഹ ക്ഷേമം',
  charity_body: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ് മഞ്ചേരിയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് സൗജന്യ മരുന്ന്, അടിയന്തര വൈദ്യ സഹായം, വിദ്യാഭ്യാസ സ്കോളർഷിപ്പ്, ഭവന സഹായം എന്നിവ നൽകുന്ന വർഷം മുഴുവൻ ക്ഷേമ പരിപാടികൾ നടത്തുന്നു.',
  charity_donate: 'ഇപ്പോൾ സംഭാവന ചെയ്യുക',
  charity_apply: 'സഹായത്തിന് അപേക്ഷിക്കുക',
  charity_trust_sub: 'ചാരിറ്റി & ക്ഷേമ ട്രസ്റ്റ്',
  welfare_heading: 'ഞങ്ങളുടെ ക്ഷേമ പരിപാടികൾ',
  prog_medicine_title: 'സൗജന്യ മരുന്ന് പരിപാടി',
  prog_medicine_desc: 'മഞ്ചേരി മേഖലയിലെ ദരിദ്ര കുടുംബങ്ങൾക്ക് മാസംതോറും സൗജന്യ മരുന്ന് വിതരണം. വിട്ടുമാറാ രോഗ മരുന്നുകൾ, ശിശു മരുന്നുകൾ, അവശ്യ ഔഷധങ്ങൾ ഉൾപ്പെടുന്നു.',
  prog_medicine_s1: 'സേവിക്കുന്ന കുടുംബങ്ങൾ/മാസം',
  prog_medicine_s2: 'മുതൽ',
  prog_emergency_title: 'അടിയന്തര വൈദ്യ സഹായം',
  prog_emergency_desc: 'ഗുരുതരമായ വൈദ്യ അടിയന്തരാവസ്ഥ നേരിടുന്ന സമൂഹ അംഗങ്ങൾക്ക് 48 മണിക്കൂറിനുള്ളിൽ സഹായം.',
  prog_emergency_s1: 'സഹായിക്കപ്പെട്ട കേസുകൾ',
  prog_emergency_s2: 'പരമാവധി സഹായം',
  prog_edu_title: 'വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾ',
  prog_edu_desc: 'ഇന്ത്യയിലും വിദേശത്തും ഉന്നത വിദ്യാഭ്യാസം നേടാൻ ദരിദ്ര കുടുംബങ്ങളിൽ നിന്നുള്ള മിടുക്കരായ വിദ്യാർഥികൾക്ക് വാർഷിക സ്കോളർഷിപ്പ്.',
  prog_edu_s1: 'സ്കോളർഷിപ്പ്/വർഷം',
  prog_edu_s2: 'മൊത്തം വിതരണം',
  prog_housing_title: 'ഭവന സഹായം',
  prog_housing_desc: 'മഞ്ചേരിയിലെ സാമ്പത്തികമായി ദുർബലമായ കുടുംബങ്ങൾക്ക്, പ്രത്യേകിച്ച് വിധവകൾക്കും ഭിന്നശേഷിക്കാർക്കും, വീട് നിർമ്മാണ, നവീകരണ സഹായം.',
  prog_housing_s1: 'നിർമ്മിച്ച വീടുകൾ',
  prog_housing_s2: 'നവീകരണങ്ങൾ',
  impact_aid: 'മൊത്തം വിതരണം ചെയ്ത സഹായം',
  impact_beneficiaries: 'ഗുണഭോക്താക്കൾ',
  impact_years: 'സജീവ വർഷങ്ങൾ',
  impact_chapters: 'സംഭാവന ചെയ്യുന്ന ചാപ്റ്ററുകൾ',

  // Programs & Events page
  events_badge: 'ആഗോള സമ്മേളനങ്ങൾ & ക്യാമ്പുകൾ',
  events_h1: 'പരിപാടികൾ & സമൂഹ ഇവന്റുകൾ',
  events_body: 'മഞ്ചേരിയിലെ വാർഷിക ആഗോള പ്രവാസി മീറ്റ് മുതൽ ചാപ്റ്റർ നേതൃത്വത്തിലുള്ള രക്തദാന ക്യാമ്പുകൾ, വിദ്യാർഥി സ്കോളർഷിപ്പ് വരെ — താഴെ ആഗോള ഇവന്റുകൾ ഫിൽറ്റർ ചെയ്യുക.',
  events_sub: 'പരിപാടികൾ & സമൂഹ ഇവന്റുകൾ',
  filter_all: 'എല്ലാ ഇവന്റുകൾ',
  filter_annual: 'ആഗോള മീറ്റുകൾ',
  filter_medical: 'ആരോഗ്യ ക്യാമ്പുകൾ',
  filter_education: 'വിദ്യാഭ്യാസം',
  rsvp: 'പങ്കെടുക്കാൻ RSVP',
  event1_title: '22-ആം വാർഷിക ആഗോള പ്രവാസി മീറ്റ്',
  event1_desc: 'ലോകമെങ്ങുമുള്ള മഞ്ചേരിക്കാരുടെ പ്രധാന വാർഷിക സമ്മേളനം. സാംസ്കാരിക പരിപാടികൾ, ക്ഷേമ അവാർഡുകൾ, സമൂഹ ചർച്ചകൾ.',
  event2_title: 'സൗജന്യ ആരോഗ്യ ക്യാമ്പ് – കരുവമ്പ്രം',
  event2_desc: 'സൗജന്യ മെഡിക്കൽ ചെക്കപ്പ്, രക്ത പരിശോധന, കൺസൾട്ടേഷൻ. UAE, കേരളം എന്നിവിടങ്ങളിൽ നിന്നുള്ള സന്നദ്ധ ഡോക്ടർമാരുടെ പിന്തുണ.',
  event3_title: 'സ്കോളർഷിപ്പ് അവാർഡ്സ് സെറിമണി 2025',
  event3_desc: 'ദരിദ്ര കുടുംബങ്ങളിൽ നിന്നുള്ള 50+ മിടുക്കരായ വിദ്യാർഥികൾക്ക് വാർഷിക സ്കോളർഷിപ്പ് അവാർഡ്.',
  event4_title: 'രക്തദാന ക്യാമ്പ് – UAE ചാപ്റ്റർ',
  event4_desc: 'Dubai Health Authority-യുമായി സഹകരിച്ച് UAE ചാപ്റ്റർ സംഘടിപ്പിക്കുന്നു. എല്ലാ മഞ്ചേരിക്കാർക്കും തുറന്നിരിക്കുന്നു.',
  event5_title: 'GCC നേതൃത്വ ഉച്ചകോടി',
  event5_desc: 'GCC ചാപ്റ്റർ പ്രസിഡന്റുമാരും കോർഡിനേറ്ററുമാരും തന്ത്രപരമായ ആസൂത്രണത്തിനും ക്ഷേമ ഫണ്ട് അവലോകനത്തിനുമായി ഒരുമിക്കുന്നു.',
  event6_title: 'കരിയർ ഗൈഡൻസ് വർക്ക്ഷോപ്പ്',
  event6_desc: 'ഉന്നത വിദ്യാഭ്യാസം, വിദേശ തൊഴിൽ, തൊഴിൽ പരിശീലനം എന്നിവയിൽ സ്കൂൾ വിദ്യാർഥികൾക്ക് മാർഗ്ഗദർശന ക്ലാസ്സ്.',
  badge_global: 'ആഗോള മീറ്റ്',
  badge_health: 'ആരോഗ്യ ക്യാമ്പ്',
  badge_education: 'വിദ്യാഭ്യാസം',

  // Members directory
  members_badge: 'തുറന്ന ആക്സസ് · ലോഗിൻ ആവശ്യമില്ല',
  members_h1: 'ആഗോള അംഗ ഡയറക്ടറി',
  members_body: 'GCC, യൂറോപ്പ്, വടക്കേ അമേരിക്ക, ഇന്ത്യ എന്നിവിടങ്ങളിലായി മഞ്ചേരി ചാപ്റ്റർ കോർഡിനേറ്ററുമാരെ കണ്ടെത്തുക.',
  members_search_label: 'അംഗങ്ങളെ തിരയുക',
  members_search_placeholder: 'പേര്, നഗരം, അല്ലെങ്കിൽ ചാപ്റ്റർ...',
  members_not_found: 'ഫലം ലഭിച്ചില്ല',

  // Leadership page
  leadership_badge: 'സെൻട്രൽ കമ്മിറ്റി · 2025–2027',
  leadership_h1: 'നേതൃത്വ സംഘം',
  leadership_body: 'ലോകമെങ്ങുമുള്ള എല്ലാ ചാപ്റ്ററുകളും കമ്മിറ്റികളും നയിക്കുന്ന EMA മഞ്ചേരി ഗ്ലോബലിന്റെ തെരഞ്ഞെടുക്കപ്പെട്ട ഓഫീസ് ബെയററുകളെ കണ്ടുമുട്ടുക.',
  section_01: 'വിഭാഗം 01',
  section_02: 'വിഭാഗം 02',
  section_03: 'വിഭാഗം 03',

  // Contact page
  contact_badge: 'ബന്ധപ്പെടുക',
  contact_h1: 'ഞങ്ങളെ ബന്ധപ്പെടുക',
  contact_body: 'അംഗത്വ അന്വേഷണം, ക്ഷേമ അപേക്ഷകൾ, ഇവന്റ് RSVP, അല്ലെങ്കിൽ പൊതു ചോദ്യങ്ങൾ എന്നിവയ്ക്ക് EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റുമായി ബന്ധപ്പെടുക.',
  contact_office: 'ഹെഡ് ഓഫീസ്',
  contact_office_val: 'EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ്\nമഞ്ചേരി, മലപ്പുറം\nകേരളം 676121, ഇന്ത്യ',
  contact_email_label: 'ഇമെയിൽ',
  contact_phone_label: 'ഫോൺ',
  contact_hours_label: 'ഓഫീസ് സമയം',
  contact_hours_val: 'തിങ്കൾ–വെള്ളി: രാവിലെ 9:00 – വൈകിട്ട് 6:00 IST',
  social_media: 'സോഷ്യൽ മീഡിയ',
  send_message: 'ഞങ്ങൾക്ക് ഒരു സന്ദേശം അയക്കുക',
  chapter_contacts: 'ചാപ്റ്റർ ബന്ധപ്പെടൽ പോയിന്റുകൾ',
  form_name: 'പൂർണ്ണ നാമം *',
  form_name_ph: 'നിങ്ങളുടെ പൂർണ്ണ നാമം',
  form_email: 'ഇമെയിൽ *',
  form_email_ph: 'your@email.com',
  form_subject: 'വിഷയം',
  form_subject_ph: 'ഒരു വിഷയം തിരഞ്ഞെടുക്കുക...',
  form_opt_membership: 'അംഗത്വ അന്വേഷണം',
  form_opt_welfare: 'ക്ഷേമ / സഹായ അപേക്ഷ',
  form_opt_event: 'ഇവന്റ് / RSVP',
  form_opt_donation: 'സംഭാവന',
  form_opt_general: 'പൊതു അന്വേഷണം',
  form_phone: 'ഫോൺ (ഓപ്ഷണൽ)',
  form_phone_ph: '+91 അല്ലെങ്കിൽ അന്തർദ്ദേശീയ നമ്പർ',
  form_message: 'സന്ദേശം *',
  form_message_ph: 'നിങ്ങളുടെ സന്ദേശം ഇവിടെ എഴുതുക...',
  form_submit: 'സന്ദേശം അയക്കുക',

  // Footer
  footer_desc: '2003 മുതൽ സമൂഹം, ചാരിറ്റി, സംസ്കാരം എന്നിവയിലൂടെ ലോകമെങ്ങുമുള്ള മഞ്ചേരിക്കാരെ ഒന്നിപ്പിക്കുന്നു.',
  footer_est: 'സ്ഥാ. 2003 · മഞ്ചേരി, കേരളം',
  footer_links: 'ദ്രുത ലിങ്കുകൾ',
  footer_contact: 'ബന്ധപ്പെടുക',
  footer_rights: '© 2025 EMA മഞ്ചേരി ഗ്ലോബൽ ട്രസ്റ്റ്. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
}
