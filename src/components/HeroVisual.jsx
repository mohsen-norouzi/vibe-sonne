export default function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto w-full max-w-[440px]">
      <img
        src="/img/art-1.png"
        alt="Vibe Sonne"
        className="arch-image relative z-10 h-auto w-full"
      />

      {/*
      <div className="pointer-events-none absolute top-[2%] left-1/2 aspect-square w-[115%] -translate-x-1/2 rounded-full border border-line-soft" />
      <div className="pointer-events-none absolute top-[12%] left-[10%] aspect-square w-[80%] rounded-full border border-line-soft/50" />
      <div className="absolute top-[24%] left-[4%] z-[1] grid grid-cols-3 gap-x-2.5 gap-y-2.5 opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-[2.5px] rounded-full bg-muted" />
        ))}
      </div>
      <div className="arch-frame absolute inset-x-[16%] top-[4%] bottom-[18%] z-10 overflow-hidden rounded-t-full border border-line/70 bg-[#d9d2c8]">
        <img src="/img/art-1.png" alt="" className="h-full w-full object-cover grayscale" />
      </div>
      */}
    </div>
  )
}
