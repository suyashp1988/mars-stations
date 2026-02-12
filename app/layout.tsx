import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mars Stations | Coworking Space of the Future',
  description: 'Book your desk, meeting room, or private office at Mars Stations. The premier coworking space for innovators and dreamers.',
  keywords: 'coworking, office space, hot desk, meeting room, workspace, Mars Stations',
  openGraph: {
    title: 'Mars Stations | Coworking Space of the Future',
    description: 'Book your desk, meeting room, or private office at Mars Stations.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="stars"></div>
        {children}
      </body>
    </html>
  )
}
