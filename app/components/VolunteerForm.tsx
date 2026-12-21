'use client'
import { useState } from 'react'

export default function VolunteerForm() {
  const [name, setName]       = useState('')
  const [place, setPlace]     = useState('')
  const [mobile, setMobile]   = useState('')
  const [agreed, setAgreed]   = useState(false)
  const [status, setStatus]   = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [open, setOpen]       = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!agreed) return
    setStatus('loading')

    try {
      const res = await fetch('/api/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, place, mobile }),
      })
      if (res.ok) {
        setStatus('success')
        setName(''); setPlace(''); setMobile(''); setAgreed(false)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-4xl">check_circle</span>
        </div>
        <p className="font-display font-bold text-white text-xl">Thank you, {name}!</p>
        <p className="font-body text-white/80 text-center max-w-sm">
          Your interest has been recorded. The EMA team will get in touch with you soon.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-light-primary font-label text-label-lg hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer"
        >
          <span className="material-symbols-outlined">volunteer_activism</span>
          Yes, I&apos;m Interested
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full flex flex-col gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
        >
          <p className="font-label text-label-lg text-white font-semibold text-center mb-1">
            Volunteer Registration
          </p>

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name *"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="w-full rounded-xl px-4 py-3 bg-white/90 text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 outline-none focus:ring-2 focus:ring-white/60"
          />

          {/* Place */}
          <input
            type="text"
            placeholder="Your Place *"
            value={place}
            onChange={e => setPlace(e.target.value)}
            required
            className="w-full rounded-xl px-4 py-3 bg-white/90 text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 outline-none focus:ring-2 focus:ring-white/60"
          />

          {/* Mobile */}
          <input
            type="tel"
            placeholder="Mobile Number *"
            value={mobile}
            onChange={e => setMobile(e.target.value)}
            required
            className="w-full rounded-xl px-4 py-3 bg-white/90 text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 outline-none focus:ring-2 focus:ring-white/60"
          />

          {/* Agreement checkbox */}
          <label className="flex items-start gap-3 cursor-pointer mt-1">
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              required
              className="mt-1 w-4 h-4 accent-white shrink-0 cursor-pointer"
            />
            <span className="font-body text-sm text-white/85 leading-snug">
              I agree to volunteer with EMA Manjeri Global and confirm that the details I have provided are correct.
            </span>
          </label>

          {status === 'error' && (
            <p className="text-red-300 font-body text-sm text-center">
              Something went wrong. Please try again or contact us directly.
            </p>
          )}

          {/* Buttons */}
          <div className="flex gap-3 mt-1">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex-1 py-3 rounded-xl border border-white/40 text-white font-label text-label-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!agreed || status === 'loading'}
              className="flex-1 py-3 rounded-xl bg-white text-light-primary font-label text-label-lg font-semibold hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === 'loading' ? 'Sending...' : 'Submit'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
