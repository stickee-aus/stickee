import type { Metadata } from 'next'
import { Inter, IBM_Plex_Mono } from 'next/font/google'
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

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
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
