import { useControls } from 'leva'
import Ball from './Ball'

export default function HeroVisual() {
  const main = useControls('Main image', {
    x: { value: 0, min: -300, max: 300, step: 1 },
    y: { value: 0, min: -300, max: 300, step: 1 },
    scale: { value: 1, min: 0.4, max: 2, step: 0.01 },
  })

  const ball = useControls('Ball & line', {
    x: { value: 0, min: -300, max: 300, step: 1 },
    y: { value: 0, min: -300, max: 300, step: 1 },
    scale: { value: 1, min: 0.4, max: 2.5, step: 0.01 },
  })

  return (
    <div
      className="hero-visual relative mx-auto w-full max-w-[440px]"
      style={{
        transform: `translate(${main.x}px, ${main.y}px) scale(${main.scale})`,
      }}
    >
      <img
        src="/img/art-1.png"
        alt="Vibe Sonne"
        className="arch-image relative z-10 h-auto w-full"
      />

      <div
        className="pointer-events-none absolute inset-y-[1%] left-1/2 z-30 w-8"
        style={{
          transform: `translate(calc(-50% + ${ball.x}px), ${ball.y}px) scale(${ball.scale})`,
        }}
      >
        <span
          className="absolute top-0 left-1/2 h-[12%] w-px -translate-x-1/2"
          style={{
            background:
              'linear-gradient(to top, rgba(26,26,26,0.45), transparent)',
          }}
        />
        <Ball className="absolute top-[10%] left-1/2 size-[20px] -translate-x-1/2 drop-shadow-sm" />
        <span
          className="absolute top-[14%] bottom-[25%] left-1/2 w-px -translate-x-1/2"
          style={{
            background:
              'linear-gradient(to bottom, rgba(26,26,26,0.4) 0%, rgba(26,26,26,0.25) 40%, transparent 100%)',
          }}
        />
        <span className="absolute top-[48%] left-1/2 size-[4px] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    </div>
  )
}
