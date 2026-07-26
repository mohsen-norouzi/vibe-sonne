import { useEffect, useRef, useState } from 'react'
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

  useEffect(() => {
    setMusicPlaying(playing)
  }, [playing])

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
      <button
        type="button"
        onClick={enter}
        className="intro-gate fixed inset-0 z-[100] flex cursor-pointer items-center justify-center border-0"
        aria-label="Enter site"
      >
        <span className="intro-gate-glow" aria-hidden />
        <span className="pointer-events-none relative z-10 flex flex-col items-center gap-5">
          <span className="intro-gate-brand">
            <img
              src="/img/signature.png"
              alt="Vibe Sonne"
              className="h-auto w-[160px]"
            />
          </span>
          <span className="flex h-14 items-end gap-[3px]" style={BAR_STYLE}>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="music-bar music-bar-on w-[2px] bg-ink"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </span>
          <span className="intro-gate-cta text-[10px] font-light tracking-[0.32em] text-ink/60">
            CLICK TO ENTER
          </span>
        </span>
      </button>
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
