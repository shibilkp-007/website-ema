'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/programs-events', label: 'Programs & Events' },
  { href: '/members-directory', label: 'Members Directory' },
  { href: '/leadership-team', label: 'Leadership Team' },
  { href: '/charity-welfare', label: 'Charity & Welfare' },
  { href: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, setLang } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant/50">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md">
          <div className="w-14 h-14 rounded-lg bg-white shadow-sm flex items-center justify-center overflow-hidden shrink-0">
            <Image
              src="/ema-arts-sports-logo.jpeg"
              alt="EMA Manjeri Global Arts & Sports Club Logo"
              width={56}
              height={56}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <span className="font-display font-bold text-title-lg text-light-on-surface hidden sm:block">EMA Manjeri Global</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 rounded-full font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right side: Language switcher + Mobile menu */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
            aria-label="Switch language"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors font-label text-label-sm text-light-on-surface"
          >
            <span className="text-base leading-none">{lang === 'en' ? '🇮🇳' : '🇬🇧'}</span>
            <span className="font-semibold tracking-wide">{lang === 'en' ? 'മലയാളം' : 'English'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md text-light-on-surface"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <nav className="lg:hidden bg-light-surface-container-lowest border-t border-light-outline-variant/50 px-page-margin py-gutter-md flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 rounded-full font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      )}
    </header>
  )
}
