import React from "react"
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat"
});

export const metadata: Metadata = {
  title: 'ResidencesPros - Find Your Best Residence',
  description: 'Private real estate platform for off-market homes. No agents. No commissions. Find exclusive off-market, direct owner sales, rent-to-own, and investor deals.',
  keywords: ['real estate', 'off-market homes', 'private listings', 'no commission', 'rent to own', 'investor deals'],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
