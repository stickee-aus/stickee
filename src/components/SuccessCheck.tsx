export function SuccessCheck({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-foreground">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          className="check-draw"
          d="M3.5 8.5 6.5 11.5 12.5 4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </span>
  )
}
