'use client'

import Link from 'next/link'
import { PostcodeForm } from '@/components/PostcodeForm'

export function ElectionsReady() {
  return (
    <div className="mt-4 grid gap-3">
      <article className="border border-border bg-card p-4">
        <h3 className="font-semibold text-foreground">Check your enrolment</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Enrolment is compulsory if you are an Australian citizen aged 18 or over. Stickee cannot check the electoral roll.
        </p>
        <a
          href="https://check.aec.gov.au/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm underline hover:text-foreground"
        >
          AEC enrolment check
        </a>
      </article>

      <article className="border border-border bg-card p-4">
        <h3 className="font-semibold text-foreground">Update your address</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          If you have moved, update your enrolled address with the AEC so you are on the roll for the right electorate.
        </p>
        <a
          href="https://www.aec.gov.au/enrol/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm underline hover:text-foreground"
        >
          AEC enrolment
        </a>
      </article>

      <article className="border border-border bg-card p-4">
        <h3 className="font-semibold text-foreground">Find your electorate</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Look up your federal electorate here. Stickee uses the March 2025 federal boundaries.
        </p>
        <div className="mt-3">
          <PostcodeForm />
        </div>
      </article>

      <article className="border border-border bg-card p-4">
        <h3 className="font-semibold text-foreground">Vote early or by post</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          If you cannot vote on election day, the AEC provides early voting and postal voting. Eligibility rules apply, and applications open only after an election is called.
        </p>
        <a
          href="https://www.aec.gov.au/Voting/How_to_vote/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm underline hover:text-foreground"
        >
          AEC how to vote
        </a>
      </article>

      <p className="text-sm text-muted-foreground">
        After you know your electorate, see{' '}
        <Link href="/reps" className="underline hover:text-foreground">Your reps</Link>
        {' '}or open{' '}
        <Link href="/markets" className="underline hover:text-foreground">Markets</Link>
        {' '}for free-points forecasts. Stickee does not tell you who to vote for.
      </p>
    </div>
  )
}
