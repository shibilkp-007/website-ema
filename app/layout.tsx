import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from './context/LanguageContext'
import PopupStopper from './components/PopupStopper'
import './globals.css'

export const metadata: Metadata = {
  title: 'EMA Manjeri Global',
  description: 'Connecting Manjerians Worldwide – EMA Manjeri Global Trust',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Spline+Sans+Mono:wght@500&family=Wix+Madefor+Display:wght@600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" rel="stylesheet" />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container overflow-x-hidden max-w-full pt-20">
        <LanguageProvider>
          <PopupStopper />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
