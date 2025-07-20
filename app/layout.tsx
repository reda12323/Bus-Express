import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BusExpresse',
  description: 'Created with BusExpreese',
  generator: 'BusExpresse',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
