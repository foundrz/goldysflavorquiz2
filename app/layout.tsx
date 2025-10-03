import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Goldy\'s Flower - Cannabis Strain Quiz',
  description: 'Discover your perfect cannabis strain with our proprietary Strain Match™ system. Find your flavor identity rooted in real Emerald Triangle terroir.',
  keywords: 'cannabis, strain, quiz, THCa, Emerald Triangle, sun-grown, Goldy\'s Flower',
  authors: [{ name: 'Goldy\'s Flower' }],
  creator: 'Goldy\'s Flower',
  publisher: 'Goldy\'s Flower',
  robots: 'index, follow',
  openGraph: {
    title: 'Goldy\'s Flower - Cannabis Strain Quiz',
    description: 'Discover your perfect cannabis strain with our proprietary Strain Match™ system.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Goldy\'s Flower - Cannabis Strain Quiz',
    description: 'Discover your perfect cannabis strain with our proprietary Strain Match™ system.',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
