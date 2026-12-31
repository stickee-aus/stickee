import { cn } from '@/lib/utils'

export function LoadingState({
  label = 'Loading',
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-16 text-center', className)} role="status" aria-live="polite">
      <div className="h-6 w-6 animate-spin rounded-[var(--radius)] border-2 border-border border-t-[var(--civic-accent)]" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
