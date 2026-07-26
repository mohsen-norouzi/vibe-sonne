const STEPS = [
  { label: 'INTUITION', src: '/img/process-1-nbg.png' },
  { label: 'SHAPE', src: '/img/process-2-nbg.png' },
  { label: 'ESSENCE', src: '/img/process-3-nbg.png' },
]

export default function Process() {
  return (
    <div
      className="process-block relative min-w-[280px]"
      style={{ transform: 'translate(33px, 19px)' }}
    >
      <img
        src="/img/brush.png"
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 max-w-none mix-blend-multiply"
        style={{
          width: '194%',
          transform:
            'translate(calc(-50% + -58px), calc(-50% + 18px)) rotate(-22deg)',
        }}
      />

      <div className="relative z-10 bg-sand px-4 pt-4 pb-5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)]">
        <div className="mb-5 flex items-center">
          <p className="shrink-0 pr-3 text-[9px] font-light tracking-[0.32em] text-ink">
            THE PROCESS
          </p>
          <div className="relative h-px flex-1 bg-ink/30">
            <span
              className="absolute top-0 right-0 h-32 w-px"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(26,26,26,0.3), transparent)',
              }}
            />
          </div>
        </div>

        <div className="flex items-start justify-between gap-5 pr-3">
          {STEPS.map(({ label, src }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <img src={src} alt="" className="h-16 w-auto" />
              <span className="text-[8px] font-light tracking-[0.24em] text-muted">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
