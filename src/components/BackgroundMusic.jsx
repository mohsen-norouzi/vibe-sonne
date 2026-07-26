import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { setMusicPlaying } from '../musicSync'

let sharedAudio = null

function getSharedAudio() {
  if (!sharedAudio) {
    sharedAudio =
      document.getElementById('bg-music') || new Audio('/next-level.mp3')
    sharedAudio.loop = true
    sharedAudio.preload = 'auto'
    sharedAudio.volume = 0.45
    sharedAudio.setAttribute('playsinline', '')
    sharedAudio.setAttribute('webkit-playsinline', '')
  }
  return sharedAudio
}

const TARGET_VOLUME = 0.45
const FADE_MS = 1400

const BAR_STYLE = {
  '--bar-speed': '3s',
  '--bar-ease': 'steps(3, jump-none)',
  '--bar-min': '5px',
  '--bar-max': '17px',
}

function fadeVolume(audio, from, to, ms, onDone) {
  const t0 = performance.now()
  const tick = (now) => {
    const t = Math.min(1, (now - t0) / ms)
    audio.volume = from + (to - from) * t
    if (t < 1) requestAnimationFrame(tick)
    else {
      audio.volume = to
      onDone?.()
    }
  }
  requestAnimationFrame(tick)
}

export default function BackgroundMusic({ onEnter }) {
  const [entered, setEntered] = useState(false)
  const [playing, setPlaying] = useState(false)
  const wantPlayRef = useRef(true)
  const unlockedRef = useRef(false)
  const introRef = useRef(null)

  useEffect(() => {
    setMusicPlaying(playing)
  }, [playing])

  useEffect(() => {
    if (entered || !introRef.current) return

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set('.intro-item, .intro-bg', { opacity: 1 })
        return
      }

      gsap.set('.intro-item', { opacity: 0 })
      gsap.set('.intro-bg', { opacity: 0 })

      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .to('.intro-bg', { opacity: 1, duration: 1.1 })
        .to(
          '.intro-item',
          {
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
          },
          '-=0.55',
        )
    }, introRef)

    return () => ctx.revert()
  }, [entered])

  useEffect(() => {
    const audio = getSharedAudio()
    if (audio.readyState < 2) audio.load()

    const onVisibility = () => {
      if (!unlockedRef.current) return
      if (document.hidden) {
        audio.pause()
        setPlaying(false)
      } else if (wantPlayRef.current) {
        audio.play().catch(() => setPlaying(false))
      }
    }

    const onPlay = () => setPlaying(true)
    const onPause = () => {
      if (document.hidden || !wantPlayRef.current) setPlaying(false)
    }

    document.addEventListener('visibilitychange', onVisibility)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  const enter = async () => {
    const audio = getSharedAudio()
    wantPlayRef.current = true
    audio.muted = false
    audio.volume = 0
    try {
      await audio.play()
      unlockedRef.current = true
      setPlaying(true)
      fadeVolume(audio, 0, TARGET_VOLUME, FADE_MS)
    } catch (err) {
      console.warn('[music] play failed:', err?.name || err)
    }
    setEntered(true)
    onEnter?.()
  }

  const toggle = async (e) => {
    e.stopPropagation()
    const audio = getSharedAudio()

    if (!audio.paused && !audio.muted) {
      wantPlayRef.current = false
      audio.pause()
      setPlaying(false)
      return
    }

    wantPlayRef.current = true
    audio.muted = false
    audio.volume = 0
    try {
      await audio.play()
      unlockedRef.current = true
      setPlaying(true)
      fadeVolume(audio, 0, TARGET_VOLUME, FADE_MS)
    } catch (err) {
      console.warn('[music] toggle failed:', err?.name || err)
    }
  }

  if (!entered) {
    return (
      <div
        ref={introRef}
        className="intro-gate fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      >
        <img
          src="/img/intro-bg.jpg"
          alt=""
          className="intro-bg pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
        />

        <div className="relative z-10 flex w-full max-w-md flex-col items-center px-8">
          <img
            src="/img/intro-logo.png"
            alt=""
            className="intro-item h-[168px] w-auto object-contain opacity-0 sm:h-[190px]"
          />

          <h1 className="intro-item mt-10 font-serif text-[1.7rem] font-medium tracking-[0.38em] text-ink opacity-0 sm:text-[1.9rem]">
            VIBE.SONNE
          </h1>
          <span className="intro-item mt-4 h-px w-11 bg-ink/18 opacity-0" />
          <p className="intro-item mt-4 text-[9px] font-light tracking-[0.32em] text-ink/50 opacity-0">
            TEXTURES. SHAPES. ESSENCE.
          </p>

          <button
            type="button"
            onClick={enter}
            className="intro-item intro-gate-btn mt-14 inline-flex items-center gap-3 border border-ink/18 bg-transparent px-10 py-[0.85rem] text-[10px] font-light tracking-[0.4em] text-ink opacity-0 transition-colors hover:border-ink/35"
          >
            ENTER
            <span aria-hidden className="text-[13px] tracking-normal">
              →
            </span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <button
      type="button"
      data-music-toggle
      onClick={toggle}
      aria-label={playing ? 'Stop music' : 'Play music'}
      className="fixed bottom-6 left-1/2 z-50 flex h-14 -translate-x-1/2 items-end gap-[3px] px-2 lg:bottom-8"
      style={BAR_STYLE}
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`music-bar w-[2px] bg-ink ${playing ? 'music-bar-on' : ''}`}
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </button>
  )
}
