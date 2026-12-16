'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function PopupStopper() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    // Lock background scroll
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [])

  function close() {
    setVisible(false)
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
  }

  if (!visible) return null

  return (
    /* ── Full-screen backdrop ── */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome popup"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.90)' }}
      onClick={close}
    >
      {/* ── Popup card ── */}
      <div
        className="relative mx-4 rounded-2xl overflow-hidden shadow-2xl"
        style={{
          width: '100%',
          maxWidth: '480px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Popup image — scrollable if too tall on small phones */}
        <div className="overflow-y-auto">
          <Image
            src="/Mailchimp screen stopper.jpeg"
            alt="EMA Manjeri Global — Welcome"
            width={1037}
            height={1516}
            className="w-full h-auto block"
            priority
          />
        </div>

        {/* ── Close button — fixed top-right, always visible ── */}
        <button
          onClick={close}
          aria-label="Close popup"
          className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-xl hover:bg-gray-100 active:scale-95 transition-all duration-150 group"
          style={{ zIndex: 10 }}
        >
          {/* X icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#111111"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          <span className="font-label font-semibold text-xs text-gray-800 tracking-wide uppercase">
            Close
          </span>
        </button>
      </div>
    </div>
  )
}
