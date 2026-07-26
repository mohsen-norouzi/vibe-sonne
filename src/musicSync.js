let playing = false
const listeners = new Set()

export function setMusicPlaying(next) {
  if (playing === next) return
  playing = next
  listeners.forEach((fn) => fn(playing))
}

export function subscribeMusicPlaying(fn) {
  listeners.add(fn)
  fn(playing)
  return () => listeners.delete(fn)
}
