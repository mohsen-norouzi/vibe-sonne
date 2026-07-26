export default function CircularStamp({ className = '' }) {
  const text = 'VIBE · SONNE · EMOTION · FORM · STILLNESS · '
  const chars = text.split('')

  return (
    <div className={`relative size-[92px] ${className}`}>
      <svg viewBox="0 0 100 100" className="animate-spin-slow size-full">
        <defs>
          <path
            id="stamp-circle"
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-ink text-[7.2px] tracking-[0.32em]" style={{ fontFamily: 'Jost, sans-serif' }}>
          <textPath href="#stamp-circle" startOffset="0%">
            {chars.map((c, i) => (
              <tspan key={`${c}-${i}`}>{c}</tspan>
            ))}
          </textPath>
        </text>
      </svg>
      <span className="absolute top-1/2 left-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />
    </div>
  )
}
