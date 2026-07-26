function IconIntuition() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="size-8" aria-hidden>
      <path
        d="M20 6c6 4 10 9 10 15 0 6-4 10-10 10S10 27 10 21c0-6 4-11 10-15Z"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M20 12c3.5 2.5 5.5 5.5 5.5 9s-2 5.5-5.5 5.5S14.5 25 14.5 21s2-6.5 5.5-9Z"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M20 18c1.5 1 2.2 2.2 2.2 3.5S21.5 25 20 25s-2.2-1.2-2.2-3.5S18.5 19 20 18Z"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  )
}

function IconShape() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="size-8" aria-hidden>
      <path
        d="M12 28c2-8 6-14 12-18"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M18 22c3-1 6 .5 7 3.5"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <circle cx="26" cy="12" r="3.2" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M10 30c2.5-1 5-1 8 .5"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconEssence() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="size-8" aria-hidden>
      <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M20 9c2.5 4 4 7.5 4 11s-1.5 7-4 11c-2.5-4-4-7.5-4-11s1.5-7 4-11Z"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path d="M10 20h20" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M12 15c5 1.5 11 1.5 16 0M12 25c5-1.5 11-1.5 16 0"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  )
}

const STEPS = [
  { label: 'INTUITION', Icon: IconIntuition },
  { label: 'SHAPE', Icon: IconShape },
  { label: 'ESSENCE', Icon: IconEssence },
]

export default function Process() {
  return (
    <div className="process-block">
      <p className="mb-4 text-[9px] font-light tracking-[0.32em] text-muted">
        THE PROCESS
      </p>
      <div className="flex items-start gap-7">
        {STEPS.map(({ label, Icon }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <span className="text-ink-soft">
              <Icon />
            </span>
            <span className="text-[8px] font-light tracking-[0.24em] text-muted">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
