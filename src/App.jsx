import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useControls } from 'leva'
import Header from './components/Header'
import HeroVisual from './components/HeroVisual'
import CircularStamp from './components/CircularStamp'
import Process from './components/Process'

const SECTIONS = ['01', '02', '03', '04', '05']

export default function App() {
  const rootRef = useRef(null)

  const quote = useControls('Quote', {
    x: { value: 0, min: -300, max: 300, step: 1 },
    y: { value: 0, min: -300, max: 300, step: 1 },
    scale: { value: 1, min: 0.5, max: 2, step: 0.01 },
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.header-anim', {
        y: -12,
        opacity: 0,
        duration: 0.75,
        clearProps: 'transform,opacity',
      })
        .from(
          '.hero-label, .hero-title span, .hero-copy, .hero-cta',
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.35',
        )
        .from(
          '.arch-frame',
          {
            y: 28,
            opacity: 0,
            scale: 0.98,
            duration: 1,
            clearProps: 'transform,opacity',
          },
          '-=0.65',
        )
        // .from(
        //   '.shell-img, .branch-img, .plaster-img',
        //   {
        //     y: 18,
        //     opacity: 0,
        //     duration: 0.85,
        //     stagger: 0.08,
        //     clearProps: 'transform,opacity',
        //   },
        //   '-=0.55',
        // )
        .from(
          '.stamp-block, .scroll-block, .side-nav',
          {
            y: 14,
            opacity: 0,
            duration: 0.7,
            stagger: 0.04,
            clearProps: 'transform,opacity',
          },
          '-=0.6',
        )
        .from(
          '.quote-block, .process-block, .hero-visual',
          {
            opacity: 0,
            duration: 0.7,
            clearProps: 'opacity',
          },
          '-=0.55',
        )

      // gsap.to('.shell-img', {
      //   y: '+=7',
      //   duration: 4.8,
      //   yoyo: true,
      //   repeat: -1,
      //   ease: 'sine.inOut',
      //   delay: 2,
      // })

      // gsap.to('.branch-img', {
      //   rotate: '+=1.8',
      //   duration: 5.8,
      //   yoyo: true,
      //   repeat: -1,
      //   ease: 'sine.inOut',
      //   delay: 2.2,
      // })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      className="relative min-h-svh overflow-hidden bg-sand text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 18% 15%, rgba(166,124,82,0.07), transparent 42%), radial-gradient(ellipse at 78% 78%, rgba(26,26,26,0.035), transparent 38%)',
        }}
      />

      <div className="header-anim relative z-50">
        <Header />
      </div>

      {/* Desktop composition canvas */}
      <main className="relative mx-auto hidden h-[calc(100svh-72px)] max-w-[1500px] lg:block">
        {/* Left copy */}
        <section className="absolute top-[18%] left-[5%] z-20 w-[340px] xl:left-[6.5%]">
          <p className="hero-label mb-5 flex items-center gap-2.5 text-[9px] font-light tracking-[0.32em] text-muted">
            <img
              src="/img/ball.png"
              alt=""
              className="size-[9px]"
            />
            SCANDINAVIAN ARTIST &amp; SCULPTOR
          </p>

          <h1 className="hero-title font-serif text-[4.35rem] leading-[0.92] font-medium tracking-[-0.02em] text-ink xl:text-[4.75rem]">
            <span className="block">SCULPTING</span>
            <span className="block">STILLNESS.</span>
            <span className="mt-1 block italic font-normal">SHAPING SOUL.</span>
          </h1>

          <p className="hero-copy mt-7 max-w-[270px] text-[12.5px] leading-[1.72] font-light tracking-[0.015em] text-ink-soft">
            Exploring the quiet dialogue between material, form and emotion.
            Each piece is a reflection of balance, intuition and inner
            landscape.
          </p>

          <a
            href="#works"
            className="hero-cta group mt-10 inline-flex items-center gap-4 text-[10px] font-light tracking-[0.3em] text-ink"
          >
            EXPLORE WORKS
            <span className="relative flex h-px w-[6.5rem] items-center bg-ink/35 transition-all duration-500 group-hover:w-36 group-hover:bg-ink">
              <span className="absolute -right-px size-[5px] rotate-45 border-t border-r border-ink/60 group-hover:border-ink" />
            </span>
          </a>
        </section>

        {/* Center visual */}
        <section className="absolute top-[6%] left-1/2 z-10 w-[400px] -translate-x-1/2 xl:w-[440px]">
          <HeroVisual />
        </section>

        {/* Quote */}
        <blockquote
          className="quote-block absolute top-[12%] right-[9%] z-20 w-[230px] text-left xl:right-[11%]"
          style={{
            transform: `translate(${quote.x}px, ${quote.y}px) scale(${quote.scale})`,
            transformOrigin: 'top right',
          }}
        >
          <span className="mb-1.5 block font-serif text-[38px] leading-none text-bronze">
            “
          </span>
          <p className="text-[14px] leading-[1.62] font-light tracking-[0.01em] text-ink">
            I shape what I feel,
            <br />
            to reveal what words
            <br />
            cannot hold.
          </p>
          <footer className="mt-5">
            <img
              src="/img/signature.png"
              alt="Vibe Sonne"
              style={{ width: 150 }}
            />
          </footer>
        </blockquote>

        {/* Stamp */}
        <div className="stamp-block absolute top-[42%] right-[14%] z-20 xl:right-[16%]">
          <CircularStamp />
        </div>

        {/* Process */}
        <div className="absolute right-[7%] bottom-[11%] z-20 xl:right-[9%]">
          <Process />
        </div>

        {/* Side numbers */}
        <nav
          className="side-nav absolute top-1/2 right-6 z-30 flex -translate-y-1/2 flex-col items-center gap-3.5 xl:right-10"
          aria-label="Section index"
        >
          {SECTIONS.map((n, i) => (
            <button
              key={n}
              type="button"
              className={`relative text-[10px] tracking-[0.14em] transition-colors ${
                i === 0 ? 'text-ink' : 'text-muted/65 hover:text-ink'
              }`}
            >
              {i === 0 && (
                <span className="absolute -top-2.5 left-1/2 h-px w-3.5 -translate-x-1/2 bg-ink" />
              )}
              {n}
            </button>
          ))}
        </nav>

        {/* Bottom left scroll */}
        <div className="scroll-block absolute bottom-[8%] left-[5%] z-30 flex items-center gap-4 xl:left-[6.5%]">
          <div className="vs-badge flex size-11 items-center justify-center rounded-full border border-line">
            <span className="text-[10px] font-light tracking-[0.2em]">
              V<span className="mx-[3px] text-muted">/</span>S
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-px w-20 bg-line xl:w-28" />
            <span className="text-[9px] font-light tracking-[0.3em] text-muted">
              SCROLL TO DISCOVER
            </span>
            <svg
              className="h-3 w-28 text-line"
              viewBox="0 0 120 12"
              fill="none"
              aria-hidden
            >
              <path
                d="M0 6 C18 6, 24 2.5, 38 6 S58 10.5, 74 6 S96 2, 120 6"
                stroke="currentColor"
                strokeWidth="0.75"
              />
            </svg>
          </div>
        </div>
      </main>

      {/* Mobile / tablet fallback */}
      <main className="relative mx-auto flex max-w-3xl flex-col px-6 pb-28 pt-8 lg:hidden">
        <p className="hero-label mb-5 flex items-center gap-2.5 text-[9px] font-light tracking-[0.3em] text-muted">
          <img
            src="/img/ball.png"
            alt=""
            className="size-[9px]"
          />
          SCANDINAVIAN ARTIST &amp; SCULPTOR
        </p>

        <h1 className="hero-title font-serif text-[2.85rem] leading-[0.94] font-medium tracking-[-0.015em] sm:text-[3.5rem]">
          <span className="block">SCULPTING</span>
          <span className="block">STILLNESS.</span>
          <span className="mt-1 block italic font-normal">SHAPING SOUL.</span>
        </h1>

        <p className="hero-copy mt-6 max-w-sm text-[13px] leading-[1.7] font-light text-ink-soft">
          Exploring the quiet dialogue between material, form and emotion. Each
          piece is a reflection of balance, intuition and inner landscape.
        </p>

        <a
          href="#works"
          className="hero-cta group mt-8 inline-flex items-center gap-4 text-[10px] font-light tracking-[0.28em]"
        >
          EXPLORE WORKS
          <span className="relative flex h-px w-20 items-center bg-ink/40">
            <span className="absolute -right-px size-[5px] rotate-45 border-t border-r border-ink/70" />
          </span>
        </a>

        <div className="relative my-10 flex justify-center">
          <HeroVisual />
        </div>

        <blockquote className="quote-block max-w-[230px] text-left">
          <span className="mb-1.5 block font-serif text-[38px] leading-none text-bronze">
            “
          </span>
          <p className="text-[14px] leading-[1.62] font-light tracking-[0.01em] text-ink">
            I shape what I feel,
            <br />
            to reveal what words
            <br />
            cannot hold.
          </p>
          <footer className="mt-5">
            <img
              src="/img/signature.png"
              alt="Vibe Sonne"
              style={{ width: 150 }}
            />
          </footer>
        </blockquote>

        <div className="stamp-block mt-8">
          <CircularStamp />
        </div>

        <div className="mt-12">
          <Process />
        </div>
      </main>

      <footer className="fixed right-6 bottom-5 left-6 z-40 flex items-center gap-4 bg-gradient-to-t from-sand via-sand to-transparent pt-8 lg:hidden">
        <div className="flex size-10 items-center justify-center rounded-full border border-line">
          <span className="text-[9px] tracking-[0.18em]">
            V<span className="mx-0.5 text-muted">/</span>S
          </span>
        </div>
        <span className="text-[9px] font-light tracking-[0.28em] text-muted">
          SCROLL TO DISCOVER
        </span>
      </footer>
    </div>
  )
}
