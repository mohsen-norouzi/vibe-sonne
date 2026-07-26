import { useEffect, useRef } from 'react'
import { useControls } from 'leva'
import Ball from './Ball'
import { subscribeMusicPlaying } from '../musicSync'

const ART_SRC = '/img/art-1.png'

const MODES = ['mono', 'negative', 'monoNeg', 'silver', 'warm', 'cold']

export default function HeroVisual() {
  const imgRef = useRef(null)
  const cfgRef = useRef(null)
  const musicOnRef = useRef(false)

  const color = useControls('Art color', {
    enabled: true,
    holdSec: { value: 2.38, min: 1, max: 10, step: 0.01, label: 'hold (sec)' },
    mono: true,
    negative: true,
    monoNeg: true,
    silver: true,
    warm: true,
    cold: true,
  })

  cfgRef.current = color

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    let killed = false
    let timer
    let current = null

    const clearMode = () => {
      img.classList.remove(...MODES.map((m) => `art-mode-${m}`))
      current = null
    }

    const applyMode = (mode) => {
      clearMode()
      img.classList.add(`art-mode-${mode}`)
      current = mode
    }

    const pickMode = (cfg) => {
      const pool = MODES.filter((m) => cfg[m])
      if (!pool.length) return 'mono'
      const others = pool.filter((m) => m !== current)
      const list = others.length ? others : pool
      return list[Math.floor(Math.random() * list.length)]
    }

    const stopLoop = () => {
      window.clearTimeout(timer)
      clearMode()
    }

    const tick = () => {
      if (killed) return
      const cfg = cfgRef.current

      if (!musicOnRef.current || !cfg?.enabled) {
        clearMode()
        return
      }

      applyMode(pickMode(cfg))
      timer = window.setTimeout(tick, cfg.holdSec * 1000)
    }

    const startLoop = () => {
      window.clearTimeout(timer)
      tick()
    }

    const unsub = subscribeMusicPlaying((on) => {
      musicOnRef.current = on
      if (on) startLoop()
      else stopLoop()
    })

    return () => {
      killed = true
      unsub()
      window.clearTimeout(timer)
      clearMode()
    }
  }, [])

  return (
    <div
      className="hero-visual relative mx-auto w-full max-w-[440px]"
      style={{
        transform: 'translate(70px, 0px) scale(1.2)',
      }}
    >
      <img
        ref={imgRef}
        src={ART_SRC}
        alt="Vibe Sonne"
        className="arch-image relative z-10 h-auto w-full"
      />

      <div
        className="pointer-events-none absolute inset-y-[1%] left-1/2 z-30 w-8"
        style={{
          transform: 'translate(calc(-50% + -245px), -10px) scale(1)',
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
