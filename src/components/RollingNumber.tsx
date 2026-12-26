'use client'

import { useEffect, useRef, useState } from 'react'

export function RollingNumber({ value, suffix = '' }: { value: number | null; suffix?: string }) {
  const previous = useRef(value)
  const [direction, setDirection] = useState<'up' | 'down' | null>(null)

  useEffect(() => {
    if (value === null || previous.current === null || previous.current === value) {
      previous.current = value
      return
    }
    setDirection(value > previous.current ? 'up' : 'down')
    previous.current = value
    const timer = window.setTimeout(() => setDirection(null), 220)
    return () => window.clearTimeout(timer)
  }, [value])

  return (
    <span className="tabular-nums inline-flex min-w-16 justify-end overflow-hidden">
      <span
        key={value ?? 'empty'}
        className={direction === 'up' ? 'roll-up' : direction === 'down' ? 'roll-down' : undefined}
      >
        {value === null ? '—' : `${value}${suffix}`}
      </span>
    </span>
  )
}
