import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://subv.ai'),
  title: 'subv.ai | AI Video Subtitle Translation & Auto-Generation',
  description: 'Instantly transcribe, translate, and add accurate multi-language subtitles to your videos with subv.ai. Reach a global audience with our AI subtitle generator.',
  keywords: 'ai subtitles, video translation, auto-transcription, video localization, srt generator',
  openGraph: {
    title: 'subv.ai | AI Video Subtitle Translation & Auto-Generation',
    description: 'Instantly transcribe, translate, and add accurate multi-language subtitles to your videos with subv.ai. Reach a global audience with our AI subtitle generator.',
    url: 'https://subv.ai',
    siteName: 'subv.ai',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'subv.ai | AI Video Subtitle Translation & Auto-Generation',
    description: 'Instantly transcribe, translate, and add accurate multi-language subtitles to your videos with subv.ai. Reach a global audience with our AI subtitle generator.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
