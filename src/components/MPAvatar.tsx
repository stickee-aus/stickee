'use client'

import { useState } from 'react'
import { getMpPortrait } from '@/lib/mp-portraits'

interface MPAvatarProps {
  id: string
  name: string
  partyColor: string
  size?: number
}

function getInitials(name: string) {
  return name.split(' ').filter(Boolean).map(part => part[0]).join('').slice(0, 2).toUpperCase()
}

export function MPAvatar({ id, name, size = 64 }: MPAvatarProps) {
  const portrait = getMpPortrait(id)
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(portrait?.url) && !failed

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-[var(--radius)] border border-border bg-[var(--paper)]"
      style={{ width: size, height: size }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center font-heading font-semibold text-[var(--ink)]"
        style={{ backgroundColor: 'var(--paper-raised)', fontSize: Math.max(11, Math.round(size * 0.32)) }}
        aria-hidden={showPhoto}
      >
        {getInitials(name)}
      </div>
      {showPhoto && portrait && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={portrait.url}
          alt={`Portrait of ${name}`}
          width={size}
          height={size}
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
