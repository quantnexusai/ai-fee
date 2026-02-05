import type { Metadata } from 'next'
import { Cormorant_Garamond, Karla } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth-context'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const karla = Karla({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AiFee — Support Your Favorite Creators',
  description: 'A creator donation and product sales platform. Support creators you love with donations and discover unique digital products.',
  keywords: ['creator', 'donations', 'digital products', 'support', 'artists', 'community'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${karla.variable}`}>
      <body className="grain">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
