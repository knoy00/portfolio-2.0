export function ArrowRight({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function PrimaryLink({ href, children, external = false, light = false }: { href: string; children: React.ReactNode; external?: boolean; light?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group inline-flex items-center gap-3 py-2 pl-6 pr-2 text-sm font-semibold transition ${
        light ? 'bg-white text-zinc-950 hover:bg-zinc-100' : 'bg-zinc-950 text-white hover:bg-accent'
      }`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      <span className={`grid size-8 place-items-center transition group-hover:translate-x-0.5 ${light ? 'bg-zinc-950 text-white group-hover:bg-accent' : 'bg-white text-zinc-950'}`}>
        <ArrowRight />
      </span>
    </a>
  )
}

export function TextLink({ href, children, external = false, light = false }: { href: string; children: React.ReactNode; external?: boolean; light?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`text-sm font-semibold underline underline-offset-4 transition ${
        light ? 'decoration-white/30 hover:decoration-white' : 'decoration-zinc-300 hover:decoration-zinc-950'
      }`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export function SectionHead({ title, body, aside }: { title: React.ReactNode; body?: string; aside?: React.ReactNode }) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight md:text-[42px] md:leading-[1.1]">{title}</h2>
        {body && <p className="mt-3 max-w-xl text-zinc-500">{body}</p>}
      </div>
      {aside}
    </div>
  )
}

export const wrap = 'mx-auto max-w-[1440px] px-5 md:px-8'
