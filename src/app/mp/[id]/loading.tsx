import { Skeleton } from '@/components/ui/skeleton'

export default function MPLoading() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-10 md:px-8">
      <Skeleton className="mb-6 h-4 w-28" />

      <div className="mb-4 flex items-start gap-5">
        <Skeleton className="h-16 w-16 shrink-0 rounded-md" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-5 w-24" />
        </div>
      </div>

      <Skeleton className="mb-8 h-3 w-full max-w-sm" />

      <div className="mb-6 space-y-2 border-b border-border pb-5">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>

      <div className="space-y-3">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="mt-4 h-4 w-32" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  )
}
