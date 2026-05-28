import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Geo Disha Digital — Intelligence-Led Growth Systems',
  description: 'Analytics-backed growth and branding partner. We design intelligence-led branding and demand systems—so visibility turns into credibility, and interest turns into outcomes.',
  generator: 'v0.app',
  keywords: ['intelligence-led growth', 'analytics-first marketing', 'branding', 'demand generation', 'conversion optimization', 'digital marketing'],
  authors: [{ name: 'Geo Disha Digital' }],
  openGraph: {
    title: 'Geo Disha Digital — Intelligence-Led Growth Systems',
    description: 'Analytics-backed growth and branding partner for organizations that demand intelligence-led systems.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Geo Disha Digital — Intelligence-Led Growth Systems',
    description: 'Analytics-backed growth and branding partner for organizations that demand intelligence-led systems.',
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={`${geist.className} antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
