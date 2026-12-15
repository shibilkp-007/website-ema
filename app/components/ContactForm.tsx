'use client'
import { useLanguage } from '../context/LanguageContext'

export default function ContactForm() {
  const { t } = useLanguage()

  return (
    <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label className="font-label text-label-lg text-light-on-surface">{t('form_name')}</label>
          <input
            type="text"
            required
            placeholder={t('form_name_ph')}
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label className="font-label text-label-lg text-light-on-surface">{t('form_email')}</label>
          <input
            type="email"
            required
            placeholder={t('form_email_ph')}
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
          />
        </div>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">{t('form_subject')}</label>
        <select className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none">
          <option value="">{t('form_subject_ph')}</option>
          <option value="membership">{t('form_opt_membership')}</option>
          <option value="welfare">{t('form_opt_welfare')}</option>
          <option value="event">{t('form_opt_event')}</option>
          <option value="donation">{t('form_opt_donation')}</option>
          <option value="general">{t('form_opt_general')}</option>
        </select>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">{t('form_phone')}</label>
        <input
          type="tel"
          placeholder={t('form_phone_ph')}
          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
        />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label className="font-label text-label-lg text-light-on-surface">{t('form_message')}</label>
        <textarea
          required
          rows={5}
          placeholder={t('form_message_ph')}
          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/90 px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none resize-none"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity shadow-md"
      >
        <span className="material-symbols-outlined">send</span>
        {t('form_submit')}
      </button>
    </form>
  )
}
