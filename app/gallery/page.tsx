'use client'
import { useState, useCallback, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// All available gallery images (G53 not present in public folder)
const images = [
  1,2,3,4,5,6,7,8,9,10,
  11,12,13,14,15,16,17,18,19,20,
  21,22,23,24,25,26,27,28,29,30,
  31,32,33,34,35,36,37,38,39,40,
  41,42,43,44,45,46,47,48,49,50,
  51,52,54,55,56,57,
  58,59,60,61,62,63,64,65,66,67,68,69,70,
  71,72,73,74,75,76,77,78,79,80,
  81,82,83,84,85,86,87,88,
].map((n) => ({ src: `/G${n}.jpeg`, alt: `EMA Manjeri Global — Photo ${n}` }))

export default function GalleryPage() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [lightbox, setLightbox] = useState<number | null>(null)

  // ── Update arrow state on scroll ─────────────────────────────────────────
  const updateArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    el.addEventListener('scroll', updateArrows, { passive: true })
    updateArrows()
    return () => el.removeEventListener('scroll', updateArrows)
  }, [updateArrows])

  // ── Scroll by one page ────────────────────────────────────────────────────
  const scrollBy = useCallback((dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    // scroll by roughly 4 card widths (the width of one card + gap × 4)
    const card = el.querySelector('[data-card]') as HTMLElement | null
    const cardW = card ? card.offsetWidth + 12 : el.clientWidth / 4
    el.scrollBy({ left: dir * cardW * 4, behavior: 'smooth' })
  }, [])

  // ── Lightbox ──────────────────────────────────────────────────────────────
  const openLightbox = useCallback((i: number) => {
    setLightbox(i)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeLightbox = useCallback(() => {
    setLightbox(null)
    document.body.style.overflow = ''
  }, [])

  const lbPrev = useCallback(() =>
    setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length)), [])

  const lbNext = useCallback(() =>
    setLightbox((i) => (i === null ? null : (i + 1) % images.length)), [])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') lbPrev()
      if (e.key === 'ArrowRight') lbNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, closeLightbox, lbPrev, lbNext])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #003a52 0%, #005f7a 40%, #006290 70%, #0a4a7c 100%)' }}>
      <Navbar />

      <main className="flex-1">
        {/* ── Page Header ── */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-10 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white/60 font-label text-xs tracking-widest uppercase mb-4">
            Memories · Moments · Milestones
          </span>
          <h1
            className="font-display font-bold text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Our Gallery
          </h1>
          <p className="text-white/50 mt-3 max-w-xl mx-auto text-base leading-relaxed">
            A glimpse into our community events, programs, and cherished moments shared by EMA Manjeri Global members around the world.
          </p>
        </section>

        {/* ── Carousel wrapper ── */}
        <section className="relative pb-14 select-none">

          {/* Scroll track */}
          <div
            ref={trackRef}
            className="flex gap-3 overflow-x-auto px-6 md:px-14"
            style={{
              scrollSnapType: 'x mandatory',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {/* Hide webkit scrollbar via inline pseudo — handled by global below */}
            {images.map((img, i) => (
              <div
                key={img.src}
                data-card="1"
                onClick={() => openLightbox(i)}
                className="flex-none cursor-zoom-in"
                style={{
                  scrollSnapAlign: 'start',
                  /* 4 across on md+, 2 on mobile */
                  width: 'calc((100vw - 3.5rem) / 2 - 6px)',
                }}
              >
                {/* Portrait card */}
                <div
                  className="relative rounded-3xl overflow-hidden shadow-2xl group"
                  style={{ aspectRatio: '3 / 4' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                  {/* Zoom icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-11 h-11 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        <line x1="11" y1="8" x2="11" y2="14"/>
                        <line x1="8" y1="11" x2="14" y2="11"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Prev arrow ── */}
          <button
            onClick={() => scrollBy(-1)}
            disabled={!canPrev}
            aria-label="Previous photos"
            className={`absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all duration-200
              ${!canPrev
                ? 'bg-white/10 text-white/20 cursor-not-allowed'
                : 'bg-white/90 text-gray-900 hover:bg-white hover:scale-110 cursor-pointer'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          {/* ── Next arrow ── */}
          <button
            onClick={() => scrollBy(1)}
            disabled={!canNext}
            aria-label="Next photos"
            className={`absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all duration-200
              ${!canNext
                ? 'bg-white/10 text-white/20 cursor-not-allowed'
                : 'bg-white/90 text-gray-900 hover:bg-white hover:scale-110 cursor-pointer'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>

          {/* ── Progress dots ── */}
          <div className="flex justify-center gap-1.5 mt-5">
            {Array.from({ length: Math.ceil(images.length / 4) }).map((_, di) => (
              <button
                key={di}
                aria-label={`Page ${di + 1}`}
                onClick={() => {
                  const el = trackRef.current
                  const card = el?.querySelector('[data-card]') as HTMLElement | null
                  if (!el || !card) return
                  el.scrollTo({ left: di * (card.offsetWidth + 12) * 4, behavior: 'smooth' })
                }}
                className="rounded-full transition-all duration-300 w-2 h-2 bg-white/30 hover:bg-white/60"
              />
            ))}
          </div>
        </section>
      </main>

      {/* Hide scrollbar globally for this track */}
      <style>{`
        [data-card] ~ div::-webkit-scrollbar { display: none; }
        div[style*="scrollSnapType"]::-webkit-scrollbar { display: none; }
        @media (min-width: 768px) {
          [data-card] {
            width: calc((100vw - 7rem) / 4 - 9px) !important;
          }
        }
      `}</style>

      <Footer />

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.95)' }}
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          <span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-white/50 bg-black/40 px-3 py-1 rounded-full select-none">
            {lightbox + 1} / {images.length}
          </span>

          <button
            onClick={(e) => { e.stopPropagation(); lbPrev() }}
            aria-label="Previous"
            className="absolute left-3 md:left-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          <div
            className="relative max-w-4xl w-full mx-16 md:mx-24 max-h-[88vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-w-full max-h-[88vh] rounded-2xl shadow-2xl object-contain"
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); lbNext() }}
            aria-label="Next"
            className="absolute right-3 md:right-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
