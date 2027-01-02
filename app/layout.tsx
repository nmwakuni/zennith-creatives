import type { Metadata } from 'next'
import { Bowlby_One, Schibsted_Grotesk } from 'next/font/google'
import './globals.css'
import { LiveSky } from '@/components/site/LiveSky'
import { SITE_CONFIG, STUDIO } from '@/lib/constants'
import { skyAt } from '@/lib/sun'
import { cn } from '@/lib/utils'

const display = Bowlby_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
})

const text = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-text',
})

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: SITE_CONFIG.name,
  },
  twitter: { card: 'summary_large_image' },
}

// Colours the page for the time in Mombasa before it is first painted.
const skyScript = `(function(){var v=(${skyAt.toString()})(Date.now(),${STUDIO.latitude},${STUDIO.longitude}).vars;for(var k in v)document.documentElement.style.setProperty(k,v[k])})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn(display.variable, text.variable)}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: skyScript }} />
        <LiveSky />
        {children}
      </body>
    </html>
  )
}
