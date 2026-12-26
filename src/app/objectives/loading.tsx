import { Skeleton } from '@/components/ui/skeleton'

export default function ObjectivesLoading() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-8">
      <Skeleton className="h-8 w-36" />
      <div className="mt-4 flex justify-between border-b border-border pb-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-16" />
      </div>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="flex items-center justify-between gap-3 border-b border-border py-3">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full max-w-sm" />
          </div>
          <Skeleton className="h-4 w-10" />
        </div>
      ))}
    </div>
  )
}
