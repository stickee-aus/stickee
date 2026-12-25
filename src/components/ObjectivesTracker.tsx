'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { recordIssueVisit } from '@/lib/objectives'
import { useObjectives } from '@/hooks/useObjectives'

export function ObjectivesTracker() {
  const pathname = usePathname()
  const { complete } = useObjectives()

  useEffect(() => {
    if (pathname === '/elections') complete('election-info')
    if (pathname === '/campaigns') complete('draft-message')
    if (pathname.startsWith('/mp/')) complete('check-mp-vote')
    const issueMatch = pathname.match(/^\/issue\/([^/]+)/)
    if (issueMatch) {
      complete('check-mp-vote')
      if (recordIssueVisit(issueMatch[1]) >= 2) complete('explore-issues')
    }
  }, [pathname, complete])

  return null
}
