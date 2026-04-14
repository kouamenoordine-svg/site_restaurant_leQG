import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display, Great_Vibes } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const greatVibes = Great_Vibes({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-great-vibes',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Le QG Restaurant & Café | Cuisine Internationale - Abidjan Zone 4',
  description: 'Le goût de l\'excellence à chaque bouchée. Restaurant international premium au Mall Z4, Marcory Zone 4, Abidjan. Sushis, Burgers, Pizzas, Cocktails. Réservez maintenant!',
  keywords: ['restaurant abidjan', 'zone 4', 'sushi abidjan', 'restaurant international', 'le qg', 'mall z4', 'cuisine japonaise', 'burger premium'],
  authors: [{ name: 'Le QG Restaurant & Café' }],
  openGraph: {
    title: 'Le QG Restaurant & Café | Abidjan Zone 4',
    description: 'Le goût de l\'excellence à chaque bouchée. Cuisine internationale premium au cœur de Zone 4.',
    type: 'website',
    locale: 'fr_CI',
    siteName: 'Le QG Restaurant & Café',
  },
}

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${playfair.variable} ${greatVibes.variable}`}>
      <body className="font-sans antialiased bg-[#0D0D0D] text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
