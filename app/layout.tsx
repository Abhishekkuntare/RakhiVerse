import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'For my favourite person to annoy | Raksha Bandhan',
  description:
    'A little internet time capsule for my favourite sibling.',
  generator: 'Abhishek Kuntare',

  icons: {
    icon: [
      {
        url: '/logo.jpeg',
        type: 'image/png',
      },
    ],
    apple: '/logo.jpeg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f0e9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}