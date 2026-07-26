import artist from '../assets/images/artist-work.jpg'
import shell from '../assets/images/shell.png'
import branch from '../assets/images/branch.png'
import plaster from '../assets/images/plaster.png'

export default function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto aspect-[3/4.15] w-full max-w-[440px]">
      {/* Large faint circle */}
      <div className="pointer-events-none absolute top-[2%] left-1/2 aspect-square w-[115%] -translate-x-1/2 rounded-full border border-line-soft" />

      {/* Soft secondary arc */}
      <div className="pointer-events-none absolute top-[12%] left-[10%] aspect-square w-[80%] rounded-full border border-line-soft/50" />

      {/* Dot grid — left of arch */}
      <div className="absolute top-[24%] left-[4%] z-[1] grid grid-cols-3 gap-x-2.5 gap-y-2.5 opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-[2.5px] rounded-full bg-muted" />
        ))}
      </div>

      {/* Arched portrait frame */}
      <div className="arch-frame absolute inset-x-[16%] top-[4%] bottom-[18%] z-10 overflow-hidden rounded-t-full border border-line/70 bg-[#d9d2c8] shadow-[0_28px_55px_-32px_rgba(0,0,0,0.45)]">
        <img
          src={artist}
          alt="Vibe Sonne sculpting in the studio"
          className="arch-image h-full w-full scale-105 object-cover object-[center_22%] grayscale contrast-[1.1] brightness-[0.94]"
        />
      </div>

      {/* Offset hairline arch */}
      <div className="pointer-events-none absolute inset-x-[14.5%] top-[2.5%] bottom-[17%] z-[9] rounded-t-full border border-line-soft" />

      {/* Vertical axis + bronze bead */}
      <div className="pointer-events-none absolute top-0 bottom-[16%] left-1/2 z-20 w-px -translate-x-1/2 bg-line">
        <span className="absolute top-0 left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-bronze shadow-[0_1px_3px_rgba(0,0,0,0.3)]" />
        <span className="absolute top-[54%] left-1/2 size-[3.5px] -translate-x-1/2 rounded-full bg-ink" />
      </div>

      {/* Guide lines */}
      <div className="pointer-events-none absolute top-[15%] -left-[14%] z-[5] h-px w-[40%] bg-line-soft" />
      <div className="pointer-events-none absolute top-[36%] -right-[8%] z-[5] h-px w-[30%] bg-line-soft" />
      <div className="pointer-events-none absolute top-[58%] -left-[8%] z-[5] h-px w-[24%] bg-line-soft" />

      {/* Shell — overlaps right of arch */}
      <img
        src={shell}
        alt=""
        aria-hidden
        className="shell-img pointer-events-none absolute -right-[28%] top-[28%] z-30 w-[78%] max-w-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.14)] select-none"
      />

      {/* Dried branch */}
      <img
        src={branch}
        alt=""
        aria-hidden
        className="branch-img pointer-events-none absolute -right-[6%] top-[-2%] z-40 h-[58%] w-auto origin-bottom rotate-[12deg] opacity-90 select-none"
      />

      {/* Plaster smear — anchors the base */}
      <img
        src={plaster}
        alt=""
        aria-hidden
        className="plaster-img pointer-events-none absolute -bottom-[4%] left-1/2 z-40 w-[125%] max-w-none -translate-x-1/2 select-none"
      />
    </div>
  )
}
