import { Skeleton } from '@/components/ui/skeleton'

export default function MarketsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-(--layout-gutter) py-8">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-6 w-20" />
      </div>
      <div className="mb-4 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-20" />
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-md border border-border p-4">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="h-5 w-5/6" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-1.5 w-full" />
            <Skeleton className="h-11 w-full" />
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
