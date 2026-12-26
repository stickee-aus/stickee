'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MoreHorizontal } from 'lucide-react'
import { PRIMARY_NAV, MORE_NAV, isPrimaryNavItemActive } from '@/lib/navigation'

export function BottomNav() {
  const pathname = usePathname()
  const [moreOpen, setMoreOpen] = useState(false)
  const moreActive = MORE_NAV.some(item => pathname === item.href || pathname.startsWith(`${item.href}/`))

  return (
    <>
      {moreOpen && (
        <div className="sheet-from-trigger md:hidden fixed inset-x-0 bottom-16 z-50 border-t border-border bg-background px-4 py-3">
          <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">More</p>
          <div className="flex flex-col">
            {MORE_NAV.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm text-foreground"
                onClick={() => setMoreOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
      <nav
        className="simple-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-50"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around px-2 py-3">
          {PRIMARY_NAV.map(item => {
            const active = isPrimaryNavItemActive(item, pathname)
            const color = active ? 'var(--ink)' : 'var(--ink-muted)'
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center gap-1 px-2 py-1 min-w-[44px] relative"
              >
                <item.icon className="h-4.5 w-4.5" style={{ color }} />
                <span className="text-[10px] font-semibold" style={{ color }}>
                  {item.label}
                </span>
              </Link>
            )
          })}
          <button
            type="button"
            className="flex flex-col items-center gap-1 px-2 py-1 min-w-[44px]"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen(open => !open)}
          >
            <MoreHorizontal className="h-4.5 w-4.5" style={{ color: moreActive ? 'var(--ink)' : 'var(--ink-muted)' }} />
            <span className="text-[10px] font-semibold" style={{ color: moreActive ? 'var(--ink)' : 'var(--ink-muted)' }}>
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  )
}
