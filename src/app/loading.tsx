import { Skeleton } from '@/components/ui/skeleton'

export default function HomeLoading() {
  return (
    <div className="bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-(--layout-gutter) pt-(--hero-pad-top) pb-(--hero-pad-bottom)">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="mt-4 h-12 w-72" />
          <Skeleton className="mt-4 h-5 w-64" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-11 flex-1" />
            <Skeleton className="h-11 w-32" />
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-(--layout-gutter) py-10">
        <Skeleton className="h-7 w-48" />
        <div className="mt-6 space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="border-b border-border py-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-2 h-5 w-full max-w-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
