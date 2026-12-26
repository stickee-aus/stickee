import { Skeleton } from '@/components/ui/skeleton'

export default function MarketsLoading() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-8">
      <Skeleton className="h-4 w-56" />
      <Skeleton className="mt-2 h-3 w-40" />
      <div className="mt-6 flex items-end justify-between">
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-6 w-16" />
      </div>
      {[1, 2, 3].map(i => (
        <div key={i} className="space-y-3 border-b border-border py-4">
          <div className="flex justify-between">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-5 w-5/6" />
          <Skeleton className="h-2 w-full" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-11 w-full" />
          <div className="grid grid-cols-2 gap-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
