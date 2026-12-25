'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search, FileText, User, Landmark, X, HeartHandshake,
} from 'lucide-react'
import { dashboardRows } from '@/lib/mock-market-data'
import { MPs } from '@/lib/mock-data'
import { PRIMARY_NAV, MORE_NAV } from '@/lib/navigation'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CommandItem {
  id: string
  label: string
  sublabel?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  group: string
  keywords?: string
}

// ─── Static nav items ─────────────────────────────────────────────────────────

const PRIMARY_NAV_ITEMS: CommandItem[] = PRIMARY_NAV.map(item => ({
  id: `nav-${item.id}`,
  label: item.label,
  href: item.href,
  icon: item.icon,
  group: 'Navigation',
}))

const MORE_NAV_ITEMS: CommandItem[] = MORE_NAV.map(item => ({
  id: `more-${item.href}`,
  label: item.label,
  href: item.href,
  icon: item.href === '/parliament' ? Landmark : item.href === '/donate' ? HeartHandshake : FileText,
  group: 'More',
}))

const NAV_ITEMS: CommandItem[] = [...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS]

// ─── Build searchable items ────────────────────────────────────────────────────

function buildItems(): CommandItem[] {
  const bills: CommandItem[] = dashboardRows.map(row => ({
    id: `bill-${row.id}`,
    label: row.title,
    sublabel: row.status,
    href: `/issue/${row.id}`,
    icon: FileText,
    group: 'Bills',
  }))

  // All MPs (not just 30)
  const mps: CommandItem[] = MPs.map(mp => ({
    id: `mp-${mp.id}`,
    label: mp.name,
    sublabel: `${mp.electorate} · ${mp.party}`,
    href: `/mp/${mp.id}`,
    icon: User,
    group: 'MPs',
    keywords: `${mp.party} ${mp.electorate}`.toLowerCase(),
  }))

  return [...NAV_ITEMS, ...bills, ...mps]
}

const ALL_ITEMS = buildItems()

// ─── CommandPalette ────────────────────────────────────────────────────────────

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // Open on Cmd+K / Ctrl+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(v => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  const filtered = useMemo(() => {
    if (!query.trim()) return ALL_ITEMS.slice(0, 10)
    const q = query.toLowerCase()
    return ALL_ITEMS.filter(
      item =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q)
    ).slice(0, 14)
  }, [query])

  const navigate = useCallback((href: string) => {
    router.push(href)
    setOpen(false)
  }, [router])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(i => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(i => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      const item = filtered[activeIndex]
      if (item) navigate(item.href)
    }
  }

  // Group items for display
  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {}
    for (const item of filtered) {
      if (!groups[item.group]) groups[item.group] = []
      groups[item.group].push(item)
    }
    return Object.entries(groups)
  }, [filtered])

  if (!open) return null

  // Running index across groups for activeIndex tracking
  let runningIndex = 0

  return (
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center pt-[15vh] px-4"
      onClick={() => setOpen(false)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />

      {/* Panel */}
      <div
        className="relative w-full max-w-lg rounded-2xl border border-border/60 bg-card shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => { setQuery(e.target.value); setActiveIndex(0) }}
            onKeyDown={onKeyDown}
            placeholder="Search issues, representatives, pages…"
            aria-label="Search"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          {query && (
            <button
              onClick={() => { setQuery(''); inputRef.current?.focus() }}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="text-muted-foreground hover:text-foreground transition-colors ml-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-[360px] overflow-y-auto py-1.5" role="listbox">
          {filtered.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-muted-foreground">No results found</p>
          ) : (
            grouped.map(([group, items]) => (
              <div key={group}>
                <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                  {group}
                </p>
                {items.map(item => {
                  const idx = runningIndex++
                  const isActive = idx === activeIndex
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      role="option"
                      aria-selected={isActive}
                      onClick={() => navigate(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-primary/10 text-foreground' : 'text-foreground/80 hover:bg-muted/40'
                      }`}
                    >
                      <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-primary/20' : 'bg-muted/40'
                      }`}>
                        <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{item.label}</p>
                        {item.sublabel && (
                          <p className="text-xs text-muted-foreground truncate">{item.sublabel}</p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center gap-4 border-t border-border/40 px-4 py-2">
          <span className="text-[10px] text-muted-foreground/60">
            <kbd className="rounded bg-muted px-1 py-0.5 text-[9px] font-mono">↑↓</kbd> navigate
          </span>
          <span className="text-[10px] text-muted-foreground/60">
            <kbd className="rounded bg-muted px-1 py-0.5 text-[9px] font-mono">↵</kbd> open
          </span>
          <span className="text-[10px] text-muted-foreground/60">
            <kbd className="rounded bg-muted px-1 py-0.5 text-[9px] font-mono">esc</kbd> close
          </span>
          <span className="ml-auto font-mono text-[10px] text-muted-foreground/40">
            {ALL_ITEMS.length} items indexed
          </span>
        </div>
      </div>
    </div>
  )
}
