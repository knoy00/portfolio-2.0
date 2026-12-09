import { site } from './site'
import { PrimaryLink, TextLink, wrap } from './ui'

const rows = [
  ['EMP-014', '8,400.00', '462.00', '1,284.30', '6,653.70'],
  ['EMP-027', '5,250.00', '288.75', '642.10', '4,319.15'],
  ['EMP-031', '12,900.00', '709.50', '2,598.40', '9,592.10'],
  ['EMP-046', '3,600.00', '198.00', '219.70', '3,182.30'],
  ['EMP-052', '7,100.00', '390.50', '1,001.90', '5,707.60'],
]

function Panel({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`bg-white shadow-[0_24px_60px_-24px_rgba(24,24,27,.28)] ${className}`}>{children}</div>
}

export function Hero() {
  return (
    <section id="top" className={`${wrap} pb-8 pt-10 md:pt-14`}>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          I build the screens where <span className="text-accent">numbers</span> have to be right.
        </h1>
        <div className="lg:pb-3">
          <p className="text-[17px] leading-relaxed text-zinc-600">
            I&apos;m {site.name}, a frontend developer in Ghana. I build dashboards, tables and reports for payroll, identity
            verification and compliance products. Open to frontend roles, remote.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <PrimaryLink href="#work">See the work</PrimaryLink>
            <TextLink href={`mailto:${site.email}`}>Email me</TextLink>
          </div>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden bg-mist md:mt-14">
        <div className="anim-kenburns relative mx-auto flex min-h-[420px] items-center justify-center px-4 py-12 md:min-h-[560px] md:py-16">
          <Panel className="relative z-10 w-full max-w-[680px]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 md:px-5">
              <span className="text-sm font-semibold">Payroll run, December</span>
              <span className="bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">Awaiting approval</span>
            </div>
            <table className="w-full text-left font-mono text-[11.5px] md:text-xs">
              <thead className="bg-mist text-zinc-500">
                <tr>
                  {['Staff', 'Gross', 'SSNIT', 'PAYE', 'Net'].map((h, i) => (
                    <th key={h} className={`px-4 py-2.5 font-normal md:px-5 ${i ? 'text-right' : ''} ${i === 2 || i === 3 ? 'max-sm:hidden' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={r[0]} className={ri === 2 ? 'bg-accent/[0.06]' : ri % 2 ? 'bg-zinc-50/70' : ''}>
                    {r.map((c, i) => (
                      <td key={i} className={`whitespace-nowrap px-4 py-2.5 md:px-5 ${i ? 'text-right tabular-nums' : ''} ${i === 4 ? 'font-semibold text-zinc-900' : 'text-zinc-600'} ${i === 2 || i === 3 ? 'max-sm:hidden' : ''}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between bg-zinc-950 px-5 py-3 text-xs text-white/60">
              <span>Demo data, GH₵</span>
              <span className="font-mono text-white">Total net 29,454.85</span>
            </div>
          </Panel>

          <div className="absolute left-[4%] top-[12%] z-20 hidden w-56 lg:block">
            <Panel className="anim-floaty p-5">
              <p className="text-xs text-zinc-500">Verifications this week</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">1,284</p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-700">+12.4% on last week</p>
              <svg viewBox="0 0 200 50" className="mt-3 h-12 w-full" aria-hidden>
                <defs>
                  <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#2b45e8" stopOpacity=".22" />
                    <stop offset="1" stopColor="#2b45e8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 40 L25 34 L50 37 L75 25 L100 28 L125 18 L150 21 L175 9 L200 12 L200 50 L0 50Z" fill="url(#spark)" />
                <path d="M0 40 L25 34 L50 37 L75 25 L100 28 L125 18 L150 21 L175 9 L200 12" fill="none" stroke="#2b45e8" strokeWidth="2" />
              </svg>
            </Panel>
          </div>

          <div className="absolute bottom-[12%] right-[4%] z-20 hidden w-60 lg:block">
            <Panel className="anim-floaty p-5 [animation-delay:-3s]">
              <p className="text-xs text-zinc-500">Approvals</p>
              <div className="mt-3 space-y-3">
                {[
                  ['HR', 'HR officer', 'Prepared'],
                  ['FM', 'Finance manager', 'Approved'],
                ].map(([i, who, what]) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center bg-mist text-[11px] font-semibold">{i}</span>
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold leading-tight">{who}</p>
                      <p className="text-[11px] text-zinc-500">{what}</p>
                    </div>
                    <span className="grid size-5 place-items-center bg-accent text-[10px] font-bold text-white">✓</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-1 bg-mist">
                <div className="h-full w-full bg-accent" />
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  )
}
