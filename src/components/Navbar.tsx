'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AuthButton } from '@/components/AuthButton'
import { PRIMARY_NAV, MORE_NAV, isPrimaryNavItemActive } from '@/lib/navigation'

export function Navbar() {
  const pathname = usePathname()
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <header className="simple-nav sticky top-0 z-50">
      <div className="mx-auto flex h-(--layout-header-height) max-w-6xl items-center justify-between px-(--layout-gutter)">
        <Link href="/" className="simple-brand">
          <span className="simple-brand-mark" aria-hidden="true">S</span>
          <span>stickee</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {PRIMARY_NAV.map(item => {
            const active = isPrimaryNavItemActive(item, pathname)
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'simple-nav-link inline-flex min-h-(--control-height) items-center',
                  active ? 'is-active' : '',
                ].join(' ')}
              >
                {item.label}
              </Link>
            )
          })}
          <div className="relative">
            <button
              type="button"
              className="simple-nav-link inline-flex min-h-(--control-height) items-center"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen(open => !open)}
            >
              More
            </button>
            {moreOpen && (
              <div className="menu-from-trigger absolute right-0 mt-2 min-w-52 border border-border bg-background py-2">
                {MORE_NAV.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-foreground hover:bg-muted/40"
                    onClick={() => setMoreOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 text-muted-foreground">
          <AuthButton />
        </div>
      </div>
    </header>
  )
}
