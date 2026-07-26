export default function Ball({ className = '', style }) {
  return (
    <img
      src="/img/ball.png"
      alt=""
      className={`pointer-events-none select-none ${className}`}
      style={style}
    />
  )
}
