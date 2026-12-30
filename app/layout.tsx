import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Crimson_Text, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { Nav } from '@/components/site/nav'
import { PetalField } from '@/components/botanical/petal-field'
import './global.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
})
const crimson = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-crimson',
})
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'Chau Tien — Software, Problem-Solving & Design',
  description:
    'Portfolio of Chau Tien, Computer Science student at the University of South Carolina. Apps and websites including an award-winning developer tool and a live nonprofit inventory platform.',
  applicationName: 'Chau Tien',
  openGraph: {
    type: 'website',
    title: 'Chau Tien — Software, Problem-Solving & Design',
    description:
      'Portfolio of Chau Tien, Computer Science student at the University of South Carolina. Apps and websites including an award-winning developer tool and a live nonprofit inventory platform.',
    siteName: 'Chau Tien',
  },
  twitter: {
    card: 'summary',
    title: 'Chau Tien — Software, Problem-Solving & Design',
    description:
      'Portfolio of Chau Tien, Computer Science student at the University of South Carolina. Apps and websites including an award-winning developer tool and a live nonprofit inventory platform.',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAF8F5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${crimson.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Nav />
        <PetalField />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
