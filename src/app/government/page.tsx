import { RetiredRoute } from '@/components/RetiredRoute'

export default function GovernmentPage() {
  return (
    <RetiredRoute
      eyebrow="Australia · Government"
      title="Government records live with Parliament"
      summary="This address no longer opens a separate government dashboard."
      description="Stickee does not yet publish a verified list of executive decisions. For the sourced parliamentary record, open Parliament."
      href="/parliament"
      actionLabel="Go to Parliament"
    />
  )
}
