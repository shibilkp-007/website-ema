'use client'

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label className="font-label text-label-lg text-light-on-surface">Full Name *</label>
          <input
            type="text"
            required
            placeholder="Your full name"
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label className="font-label text-label-lg text-light-on-surface">Email *</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
          />
        </div>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">Subject</label>
        <select className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none">
          <option value="">Select a topic...</option>
          <option value="medical">Medical</option>
          <option value="education">Education</option>
          <option value="higher-study">Higher Study</option>
          <option value="pain-palliative">Pain &amp; Palliative</option>
          <option value="ex-pravasi">Ex Pravasi</option>
          <option value="others">Others</option>
        </select>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">Phone (optional)</label>
        <input
          type="tel"
          placeholder="+91 or international number"
          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
        />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">Message *</label>
        <textarea
          required
          rows={5}
          placeholder="Write your message here..."
          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none resize-none"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity shadow-md"
      >
        <span className="material-symbols-outlined">send</span>
        Send Message
      </button>
    </form>
  )
}
