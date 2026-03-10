import type { Metadata } from 'next'
import { Cormorant_Garamond, Cinzel, Lato } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import ProgressBar from '@/components/layout/ProgressBar'
import CustomCursor from '@/components/layout/CustomCursor'
import OceanCanvas from '@/components/canvas/OceanCanvas'
import ParticleField from '@/components/canvas/ParticleField'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cinzel',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bahtera Menuju Surga',
  description: 'Blueprint pernikahan — visi, misi, dan tujuan bersama menuju satu pelabuhan yang sama.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${cinzel.variable} ${lato.variable}`}>
      <body>
        <SmoothScrollProvider />
        <OceanCanvas />
        <ParticleField />
        <CustomCursor />
        <ProgressBar />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
