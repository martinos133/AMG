import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "latin-ext"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin", "latin-ext"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'AMG Express Cargo | Rýchla a spoľahlivá doprava',
  description: 'Váš partner pre expresnú a bezpečnú prepravu tovaru. Rýchla a spoľahlivá doprava kamkoľvek potrebujete.',
  keywords: ['doprava', 'preprava', 'logistika', 'expresná doprava', 'AMG Express Cargo', 'Slovensko'],
  generator: 'v0.app',
  icons: {
    icon: '/favicon.jpg',
    apple: '/apple-icon.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sk">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
