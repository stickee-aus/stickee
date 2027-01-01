export function OddsSparkline({ values, label }: { values: number[]; label: string }) {
  if (values.length < 2) {
    return <span className="text-xs text-muted-foreground">Not enough history yet</span>
  }

  const width = 88
  const height = 28
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = Math.max(1, max - min)
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width
    const y = height - ((value - min) / span) * (height - 4) - 2
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${label} odds over recent snapshots`}
      className="text-[var(--civic-accent)]"
    >
      <polyline fill="none" stroke="currentColor" strokeWidth="1.5" points={points} />
    </svg>
  )
}
