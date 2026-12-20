import { Analytics } from '@vercel/analytics/react'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Toaster } from 'sonner'
import { CookieConsent } from '@/components/cookie-consent'
import { therapist } from '@/content/therapist'
import './globals.css'

const manrope = Manrope({ subsets: ['cyrillic', 'latin'], variable: '--font-manrope' })
const cormorant = Cormorant_Garamond({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ef',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://YOUR-DOMAIN-PLACEHOLDER.com'),
  title: 'Анна Лебедева — частный психолог',
  description: 'Индивидуальная психологическая помощь онлайн и очно в Москве. Бережная экзистенциальная терапия для взрослых.',
  openGraph: {
    title: 'Анна Лебедева — частный психолог',
    description: 'Индивидуальная психологическая помощь онлайн и очно в Москве. Бережная экзистенциальная терапия для взрослых.',
    url: '/',
    siteName: 'Психолог Анна Лебедева',
    locale: 'ru_RU',
    type: 'website',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Анна Лебедева — частный психолог',
      },
    ],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className="bg-background scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": therapist.name,
              "description": therapist.hero.description,
              "url": "https://psychologist-landing-page-nu.vercel.app",
              "telephone": therapist.contact.phone,
              "email": therapist.contact.email,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Moscow",
                "addressCountry": "RU"
              },
              "medicalSpecialty": "Psychiatric",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className={`${manrope.variable} ${cormorant.variable} font-sans antialiased`}>
        <a 
          href="#main" 
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Перейти к основному контенту
        </a>
        {children}
        <CookieConsent />
        <Toaster position="bottom-center" toastOptions={{
          style: {
            background: '#FFFCF8',
            color: '#1a1815',
            border: '1px solid rgba(0,0,0,0.1)',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }
        }} />
        <Analytics />
      </body>
    </html>
  )
}
