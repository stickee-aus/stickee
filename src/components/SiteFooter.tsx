import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-(--layout-gutter) py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          Stickee is independent and does not tell you who to vote for.{' '}
          <Link href="/about" className="underline hover:text-foreground">
            How we stay neutral
          </Link>
        </p>
        <p>
          Electorate boundaries © Commonwealth of Australia (Australian Electoral Commission).
        </p>
      </div>
    </footer>
  )
}
