'use client'

import { useCallback, useEffect, useState } from 'react'
import { OBJECTIVES, readCompletedObjectives, writeCompletedObjectives } from '@/lib/objectives'
import { creditPlayPoints } from '@/lib/play-wallet'

export function useObjectives() {
  const [completed, setCompleted] = useState<string[]>([])

  const refresh = useCallback(() => {
    setCompleted(readCompletedObjectives())
  }, [])

  useEffect(() => {
    refresh()
    window.addEventListener('stickee:objectives', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('stickee:objectives', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [refresh])

  const complete = useCallback((id: string) => {
    const objective = OBJECTIVES.find(item => item.id === id)
    if (!objective) return false
    const current = readCompletedObjectives()
    if (current.includes(id)) return false
    const next = [...current, id]
    writeCompletedObjectives(next)
    creditPlayPoints(objective.points)
    setCompleted(next)
    return true
  }, [])

  return {
    completed,
    complete,
    total: OBJECTIVES.length,
    done: completed.length,
    pointsAvailable: OBJECTIVES.filter(item => !completed.includes(item.id)).reduce((sum, item) => sum + item.points, 0),
  }
}
