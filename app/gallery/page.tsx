'use client'
import { useState, useCallback, useEffect } from 'react'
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
  const [lightbox, setLightbox] = useState<number | null>(null)

  const open = useCallback((i: number) => {
    setLightbox(i)
    document.body.style.overflow = 'hidden'
  }, [])

  const close = useCallback(() => {
    setLightbox(null)
    document.body.style.overflow = ''
  }, [])

  const prev = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length))
  }, [])

  const next = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i + 1) % images.length))
  }, [])

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, close, prev, next])

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Decorative blobs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-prism-amber/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-prism-blue/15 blur-3xl" />
      </div>

      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
            Memories · Moments · Milestones
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-gutter-sm">
            Gallery
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-sm">
            A glimpse into our community events, programs, and cherished moments shared by EMA Manjeri Global members around the world.
          </p>
        </section>

        {/* ── Masonry-style responsive grid ── */}
        <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-3 space-y-3">
            {images.map((img, i) => (
              <div
                key={img.src}
                className="break-inside-avoid rounded-xl overflow-hidden cursor-zoom-in shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out"
                onClick={() => open(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto block object-cover"
                  style={{ display: 'block' }}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.92)' }}
          onClick={close}
        >
          {/* Close button */}
          <button
            onClick={close}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Counter */}
          <span className="absolute top-4 left-1/2 -translate-x-1/2 font-label text-label-sm text-white/70 bg-black/40 px-3 py-1 rounded-full select-none">
            {lightbox + 1} / {images.length}
          </span>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous image"
            className="absolute left-3 md:left-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl w-full mx-16 md:mx-24 max-h-[88vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-w-full max-h-[88vh] rounded-xl shadow-2xl object-contain"
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next image"
            className="absolute right-3 md:right-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
