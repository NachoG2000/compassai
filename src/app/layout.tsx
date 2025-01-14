import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from "@vercel/analytics/react"
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Compass AI | Test Vocacional Profesional',
    template: '%s | Compass AI'
  },
  description: 'Descubre tu vocación profesional con inteligencia artificial. Test vocacional gratuito que te ayuda a encontrar tu carrera ideal.',
  keywords: ['test vocacional', 'orientación vocacional', 'carreras universitarias', 'compass ai', 'test profesional', 'elegir carrera'],
  authors: [{ name: 'Compass AI' }],
  creator: 'Compass AI',
  publisher: 'Compass AI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://compasscarreras.com'),
  openGraph: {
    title: 'Compass AI | Test Vocacional Profesional',
    description: 'Descubre tu vocación profesional con inteligencia artificial. Test vocacional gratuito que te ayuda a encontrar tu carrera ideal.',
    url: 'https://compasscarreras.com',
    siteName: 'Compass AI',
    images: [
      {
        url: '/icon.png',
        width: 1200,
        height: 630,
        alt: 'Compass AI - Test Vocacional Profesional'
      }
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compass AI | Test Vocacional Profesional',
    description: 'Descubre tu vocación profesional con inteligencia artificial',
    images: ['/icon.png'],
  },
  icons: {
    icon: '/imagewobg.ico',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  manifest: '/manifest.json'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/icon.png" />
        <link rel="shortcut icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/icon.png" />
      </head>
      <body className={inter.className}>
        <main className="flex-1">
          {children}
        </main>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
