import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Navbar } from '@/components/Navbar'
import { BottomNav } from '@/components/BottomNav'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ToastProvider } from '@/components/ui/toast'
import { CommandPalette } from '@/components/CommandPalette'
import { CookieBanner } from '@/components/CookieBanner'
import { SiteFooter } from '@/components/SiteFooter'
import { ObjectivesTracker } from '@/components/ObjectivesTracker'

// Inter is the app's sans-serif face, self-hosted so the production build does not fetch Google Fonts.
const inter = localFont({
  src: [
    { path: '../fonts/inter-latin.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
})

const ibmPlexMono = localFont({
  src: [
    { path: '../fonts/ibm-plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Stickee — Where decisions stick',
  description: 'See who represents you, follow sourced issues, and check election basics. Stickee does not tell you who to vote for.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <ToastProvider>
            <TooltipProvider>
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <Navbar />
              <CommandPalette />
              <main id="main-content" tabIndex={-1} className="flex-1 pb-[calc(11rem+var(--cookie-banner-space,0px))] md:pb-[calc(6rem+var(--cookie-banner-space,0px))] focus:outline-none">{children}</main>
              <SiteFooter />
              <BottomNav />
              <CookieBanner />
              <ObjectivesTracker />
            </TooltipProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
