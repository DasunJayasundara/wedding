import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nethmi & Dasun — Wedding Invitation',
  description: 'You are cordially invited to celebrate the wedding of Nethmi & Dasun on 15 January 2027.',
  robots: 'noindex, nofollow',
  openGraph: {
    title: 'Nethmi & Dasun — Wedding Invitation',
    description: 'Join us to celebrate our special day on 15 January 2027 at The Grand Walawwa, Kegalle.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Cinzel:wght@400;500;600;700&family=Great+Vibes&family=Noto+Sans+Sinhala:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: '16px',
              background: '#fdf8f0',
              color: '#2c1810',
              border: '1px solid #c9a84c',
            },
          }}
        />
      </body>
    </html>
  )
}
