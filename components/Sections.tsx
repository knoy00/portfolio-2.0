import { HeaderShell, MobileMenu } from './Client'
import { DataTable } from './DataTable'
import { site } from './site'
import { ArrowRight, PrimaryLink, SectionHead, TextLink, wrap } from './ui'

export function Nav() {
  return (
    <HeaderShell>
      <nav className={`${wrap} flex h-16 items-center justify-between gap-6 md:h-[72px]`}>
        <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap text-[15px] font-bold tracking-tight">
          <span className="grid size-7 place-items-center bg-zinc-950 text-[11px] font-bold text-white">KY</span>
          {site.name}
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
          <a href="#work" className="transition hover:text-zinc-950">Work</a>
          <a href="#craft" className="transition hover:text-zinc-950">Craft</a>
          <a href="#process" className="transition hover:text-zinc-950">Process</a>
        </div>
        <MobileMenu />
        <a href="#contact" className="bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent">
          Contact
        </a>
      </nav>
    </HeaderShell>
  )
}

const TOOLS: [string, string[]][] = [
  ['Web', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue', 'Nuxt 3']],
  ['Data and state', ['Redux Toolkit', 'RTK Query', 'Pinia', 'ECharts', 'Node.js']],
  ['Mobile', ['React Native', 'Expo']],
  ['Vision and content', ['ONNX Runtime Web', 'MediaPipe', 'Sanity']],
]

export function Tools() {
  return (
    <section aria-label="Tools I use" className={`${wrap} py-10 md:py-14`}>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map(([group, items], i) => (
          <div key={group} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
            <h2 className="text-sm font-semibold">{group}</h2>
            <p className="mt-2 leading-relaxed text-zinc-500">{items.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Numbers() {
  const n = [
    ['300+', 'API endpoints wired into one typed data layer'],
    ['250+', 'routes shipped across role dashboards'],
    ['150+', 'tests on the Akrivis payroll platform'],
    ['48', 'test files behind an in-browser ID scanner'],
  ]
  return (
    <section className="bg-zinc-950 text-white">
      <div className={`${wrap} py-20 md:py-28`}>
        <h2 data-reveal className="max-w-2xl text-3xl font-semibold tracking-tight md:text-[42px] md:leading-[1.1]">
          Big products, tested where it counts.
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-16 lg:grid-cols-4">
          {n.map(([v, l], i) => (
            <div key={v} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <p className="text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
                {v.replace('+', '')}
                {v.endsWith('+') && <span className="text-[#8c9bff]">+</span>}
              </p>
              <p className="mt-3 max-w-[220px] text-sm leading-relaxed text-white/55">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Craft() {
  const points = [
    ['Sortable headers say their state', 'Screen readers hear "sorted ascending", not just an arrow.'],
    ['Changes are announced', 'Filter the queue and the new row count is read out.'],
    ['Keyboard first', 'Every control is a real button with a visible focus ring.'],
    ['Colour is never the only signal', 'Each status has an icon and a word, so it reads in greyscale.'],
  ]
  return (
    <section id="craft" className={`${wrap} scroll-mt-20 py-20 md:py-28`}>
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div data-reveal>
          <h2 className="text-3xl font-semibold tracking-tight md:text-[42px] md:leading-[1.1]">
            Dense data, still <span className="text-accent">easy</span> to use.
          </h2>
          <p className="mt-4 max-w-md text-zinc-500">
            This table is live. Press Tab to reach it, then sort and filter with the keyboard. It is the kind of screen I build
            most.
          </p>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {points.map(([t, d]) => (
              <li key={t}>
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-500">{d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal style={{ transitionDelay: '120ms' }} className="bg-mist p-4 md:p-10">
          <DataTable />
          <p className="mt-4 text-center text-xs text-zinc-500">Sample data. No real people or companies.</p>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  const steps = [
    ['Read the rules first', 'For payroll that meant tax bands, SSNIT tiers and who may approve what, before I drew a single screen.', '§'],
    ['Shape the data', 'A typed API layer, cached queries and one source of truth for each screen.', '{ }'],
    ['Build for busy people', 'Fast tables, clear empty and error states, keyboard paths, nothing hidden behind a hover.', '⌘'],
    ['Prove it', 'Tests on anything that moves money or checks an identity, and decisions written down as ADRs.', '✓'],
  ]
  return (
    <section id="process" className={`${wrap} scroll-mt-20 pb-20 md:pb-28`}>
      <SectionHead title="How a screen gets right." body="The same four habits on every product, whatever the stack." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 lg:grid-cols-4">
        {steps.map(([t, d, g], i) => (
          <div key={t} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className="group flex flex-col bg-mist p-7 transition-colors duration-500 hover:bg-zinc-950 hover:text-white">
            <span className="grid size-12 place-items-center bg-white font-mono text-sm font-semibold text-zinc-950 transition group-hover:bg-accent group-hover:text-white">{g}</span>
            <h3 className="mt-16 text-xl font-semibold tracking-tight">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500 transition group-hover:text-white/60">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <>
      <section id="contact" className="scroll-mt-16 bg-zinc-950 text-white">
        <div className={`${wrap} grid gap-10 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16`}>
          <h2 data-reveal className="text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Got a screen full of numbers that need to be <span className="text-[#8c9bff]">right</span>?
          </h2>
          <div data-reveal style={{ transitionDelay: '100ms' }} className="lg:pb-3">
            <p className="text-[17px] leading-relaxed text-white/60">Tell me about the product and the people who use it.</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <PrimaryLink href={`mailto:${site.email}`} light>
                Email me
              </PrimaryLink>
              <TextLink href={site.cv} external light>
                Download CV
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-mist">
        <div className={`${wrap} pt-14`}>
          <div className="flex flex-wrap items-center justify-between gap-6 text-sm">
            <span className="text-zinc-600">© 2026 {site.name}</span>
            <div className="flex gap-7 font-semibold">
              <a href={site.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 transition hover:text-accent">
                GitHub<span className="sr-only"> (opens in a new tab)</span> <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 transition hover:text-accent">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span> <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </a>
              <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-1.5 transition hover:text-accent">
                Email <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
          <p aria-hidden className="mt-10 select-none whitespace-nowrap text-center text-[19vw] font-bold leading-[0.74] tracking-[-0.06em] text-zinc-200 xl:text-[270px]">
            YEBOAH
          </p>
        </div>
      </footer>
    </>
  )
}
