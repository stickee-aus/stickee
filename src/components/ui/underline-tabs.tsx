'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export interface UnderlineTabItem {
  id: string
  label: string
}

export interface UnderlineTabsProps {
  items: UnderlineTabItem[]
  value: string
  onChange: (id: string) => void
  className?: string
}

/**
 * The one shared filter/tab pattern in the app. Underline only — never a
 * pill/segmented control with a sliding shadowed thumb.
 */
export function UnderlineTabs({ items, value, onChange, className }: UnderlineTabsProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const list = listRef.current
    const active = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!list || !active) return
    setIndicator({ left: active.offsetLeft, width: active.offsetWidth })
  }, [value, items])

  return (
    <div ref={listRef} role="tablist" className={cn('relative flex items-center gap-6 border-b border-border', className)}>
      {items.map(item => {
        const active = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'transition-calm relative pb-3 text-sm font-medium',
              active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {item.label}
          </button>
        )
      })}
      <span
        aria-hidden="true"
        className="absolute bottom-0 h-0.5 bg-[var(--civic-accent)] transition-[left,width] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ left: indicator.left, width: indicator.width }}
      />
    </div>
  )
}
