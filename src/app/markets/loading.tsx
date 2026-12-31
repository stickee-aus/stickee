import { Skeleton } from '@/components/ui/skeleton'

export default function MarketsLoading() {
  return (
    <div className="mx-auto max-w-5xl px-(--layout-gutter) py-10">
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-3 h-10 w-40" />
      <Skeleton className="mt-3 h-4 w-72" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="border-b border-border py-4">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-2 h-5 w-full max-w-xl" />
            <Skeleton className="mt-2 h-4 w-40" />
          </div>
        ))}
      </div>
    </div>
  )
}
