import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { LinkButton } from '@/components/LinkButton'

export function RetiredRoute({
  eyebrow,
  title,
  summary,
  description,
  href,
  actionLabel,
}: {
  eyebrow: string
  title: string
  summary: string
  description: string
  href: string
  actionLabel: string
}) {
  return (
    <PageShell width="narrow">
      <PageHeader eyebrow={eyebrow} title={title} summary={summary} />
      <div className="mt-8">
        <EmptyState
          variant="unavailable"
          title={title}
          description={description}
          action={
            <LinkButton href={href}>
              {actionLabel} <ArrowRight className="ml-1 h-4 w-4" />
            </LinkButton>
          }
        />
      </div>
    </PageShell>
  )
}
