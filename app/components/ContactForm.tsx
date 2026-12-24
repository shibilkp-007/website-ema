'use client'

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScjQEc7VDJV2260RqVoRiGIiH0L8LBGPZZw-_QxeWrr0C2T7Q/viewform?usp=header'

export default function ContactForm() {
  return (
    <div className="flex flex-col gap-6">
      {/* Embedded Google Form */}
      <div className="w-full rounded-2xl overflow-hidden border border-light-outline-variant/40 shadow-md"
        style={{ minHeight: '600px' }}>
        <iframe
          src={FORM_URL}
          width="100%"
          height="600"
          frameBorder="0"
          marginHeight={0}
          marginWidth={0}
          title="EMA Contact Form"
          className="w-full"
          style={{ minHeight: '600px' }}
        >
          Loading…
        </iframe>
      </div>

      {/* Fallback open-in-new-tab link */}
      <p className="font-body text-body-sm text-light-on-surface-variant text-center">
        Having trouble viewing the form?{' '}
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-light-primary hover:underline font-semibold"
        >
          Open in a new tab →
        </a>
      </p>
    </div>
  )
}
