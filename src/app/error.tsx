'use client'

import { useEffect } from 'react'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { LinkButton } from '@/components/LinkButton'
import { Button } from '@/components/ui/button'

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Stickee"
        title="This page could not be shown"
        summary="Something went wrong while loading the record."
      />
      <div className="mt-8">
        <EmptyState
          variant="load-error"
          title="Couldn’t load this"
          description={error.message || 'Try again, or return to the overview.'}
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button type="button" onClick={reset}>Try again</Button>
              <LinkButton href="/" variant="outline">Back to Home</LinkButton>
            </div>
          }
        />
        {error.digest && (
          <p className="mt-4 text-center text-xs text-muted-foreground">Error ID: {error.digest}</p>
        )}
      </div>
    </PageShell>
  )
}
