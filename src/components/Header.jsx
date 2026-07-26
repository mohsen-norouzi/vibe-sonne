const NAV = ['WORKS', 'ABOUT', 'PROCESS', 'JOURNAL', 'CONTACT']

export default function Header() {
  return (
    <header className="relative z-50 flex items-center justify-between px-8 pt-7 lg:px-12 lg:pt-8">
      <a
        href="/"
        className="header-brand font-serif text-[16px] font-medium tracking-[0.2em] text-ink"
      >
        VIBE.SONNE
      </a>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
        {NAV.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="header-nav-item text-[10px] font-light tracking-[0.28em] text-ink-soft transition-colors hover:text-ink"
          >
            {item}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="header-menu group flex items-center gap-3 text-[10px] font-light tracking-[0.28em] text-ink"
        aria-label="Open menu"
      >
        <span>MENU</span>
        <span className="flex w-5 flex-col items-end gap-[3.5px]">
          <span className="h-px w-full bg-ink transition-all group-hover:w-4" />
          <span className="h-px w-3.5 bg-ink transition-all group-hover:w-full" />
          <span className="h-px w-full bg-ink transition-all group-hover:w-3" />
        </span>
      </button>
    </header>
  )
}
