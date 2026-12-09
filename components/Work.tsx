import Image from 'next/image'
import { ArrowUpRight, SectionHead, wrap } from './ui'

function OpsVisual() {
  const bars = [35, 58, 44, 72, 50, 84, 63, 92, 70]
  return (
    <div className="flex h-full items-end gap-2 px-6 pb-6 pt-16">
      {bars.map((h, i) => (
        <div key={i} className="relative h-full flex-1">
          <div className={`anim-grow absolute inset-x-0 bottom-0 ${i === 7 ? 'bg-accent' : 'bg-zinc-300'}`} style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }} />
        </div>
      ))}
    </div>
  )
}

function SeatVisual() {
  const taken = new Set([2, 3, 9, 14, 15, 21, 26, 27, 33, 38])
  const picked = new Set([18, 19])
  return (
    <div className="flex h-full flex-col justify-end px-6 pb-6 pt-14">
      <div className="mx-auto mb-3 h-1 w-2/3 bg-zinc-300" />
      <div className="mx-auto grid w-full max-w-[200px] grid-cols-[repeat(3,1fr)_8px_repeat(3,1fr)] gap-1.5">
        {Array.from({ length: 42 }, (_, i) => {
          if (i % 7 === 3) return <span key={i} />
          const s = picked.has(i) ? 'bg-accent' : taken.has(i) ? 'bg-zinc-300' : 'bg-white'
          return <span key={i} className={`h-3 ${s}`} />
        })}
      </div>
    </div>
  )
}

function PrimusVisual() {
  const pins = [
    [22, 38], [48, 26], [70, 44], [34, 66], [62, 72], [82, 30],
  ]
  return (
    <div className="relative h-full overflow-hidden">
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(#e4e4e2_1px,transparent_1px),linear-gradient(90deg,#e4e4e2_1px,transparent_1px)] [background-size:28px_28px]" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 58 C20 50 30 64 50 54 S80 40 100 48" fill="none" stroke="#d4d4d0" strokeWidth="3" />
        <path d="M44 0 C40 30 58 50 52 100" fill="none" stroke="#d4d4d0" strokeWidth="2" />
        <path d="M34 66 L48 26" fill="none" stroke="#2b45e8" strokeWidth="0.8" strokeDasharray="2 2" />
      </svg>
      {pins.map(([x, y], i) => (
        <span key={i} className={`absolute size-3 -translate-x-1/2 -translate-y-1/2 ${i === 0 || i === 3 ? 'bg-accent' : 'bg-zinc-950'}`} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
      <div className="absolute bottom-4 right-4 bg-white px-3 py-2 text-[11px] shadow-[0_10px_24px_-12px_rgba(24,24,27,.3)]">
        <p className="font-semibold">Appointment, 10:30</p>
        <p className="text-zinc-500">Verifier on the way</p>
      </div>
    </div>
  )
}

type Project = {
  title: string
  tag: string
  body: string
  stack: string
  shot?: string
  sketch?: React.ReactNode
  link?: string
}

const LIVE: Project[] = [
  {
    title: 'Akrivis',
    tag: 'Payroll and HR',
    body: 'Payroll for Ghanaian employers: tax engine, maker-checker approvals, audit trail and bank files, with eight roles.',
    stack: 'Next.js, TypeScript, 150+ tests',
    shot: '/work/akrivis.jpg',
    link: 'https://akrivisweb.netlify.app',
  },
  {
    title: 'Autheo Video KYC',
    tag: 'Dashboard',
    body: 'The Autheo dashboard, where teams run and review identity checks over live video.',
    stack: 'Next.js, Redux Toolkit, Socket.IO',
    shot: '/work/autheo-dashboard.jpg',
    link: 'https://autheo.agregartech.com',
  },
  {
    title: 'Transaction Monitor',
    tag: 'Dashboard',
    body: 'An AML console for mobile money: alerts, cases, STR and CTR reports, rules and ML model monitoring.',
    stack: 'Next.js, RTK Query, ApexCharts',
    shot: '/work/transaction-monitor.jpg',
  },
  {
    title: 'EmpVerify',
    tag: 'Dashboard, frontend lead',
    body: 'Employment verification with SLA clocks, bulk checks and a dashboard for every role.',
    stack: 'React, RTK Query, 300+ endpoints',
    shot: '/work/empverify-dashboard.jpg',
    link: 'https://portal.empverify.com',
  },
  {
    title: 'Geofy',
    tag: 'Dashboard',
    body: 'Address and identity verification cases: candidates give consent and send photos, staff track agents, reports and audit logs.',
    stack: 'Next.js, Redux Toolkit, Mapbox GL',
    shot: '/work/geofy-dashboard.jpg',
    link: 'https://geofy.agregartech.com',
  },
  {
    title: 'Primus',
    tag: 'Dashboard',
    body: 'Field verification: assigning verifiers, appointments, a live map, records and audit logs.',
    stack: 'Nuxt 3, Pinia, ApexCharts',
    sketch: <PrimusVisual />,
  },
  {
    title: 'Ghana Card KYC',
    tag: 'Identity check',
    body: "Finds the card and checks liveness in the browser, on the user's own device.",
    stack: 'YOLOv8, ONNX Runtime Web, MediaPipe',
    shot: '/work/kyc.jpg',
    link: 'https://centralkyc.netlify.app',
  },
  {
    title: 'Verification Ops',
    tag: 'Dashboard',
    body: 'Request volume, turnaround and backlog for a verification team.',
    stack: 'Nuxt 3, Pinia, ECharts',
    sketch: <OpsVisual />,
  },
  {
    title: 'Agregar Technologies',
    tag: 'Company website',
    body: 'The company website, 33 routes, with content the team edits themselves.',
    stack: 'Next.js, Sanity',
    shot: '/work/agregar.jpg',
    link: 'https://agregartech.com',
  },
  {
    title: 'Autheo',
    tag: 'Product website',
    body: 'The website for an AI identity, address and asset verification platform, with a request-a-demo form.',
    stack: 'Next.js, Framer Motion',
    shot: '/work/autheo-site.jpg',
  },
  {
    title: 'Qore',
    tag: 'Product website',
    body: 'The website for an API covering KYC, KYB, AML screening and business registry data across Africa.',
    stack: 'Next.js, Framer Motion',
    shot: '/work/qore.jpg',
  },
  {
    title: 'Geofy',
    tag: 'Product website',
    body: 'The website for address and asset verification, with a request-a-demo form.',
    stack: 'Next.js, Framer Motion',
    shot: '/work/geofy.jpg',
  },
  {
    title: 'EmpVerify',
    tag: 'Product website',
    body: 'The website for EmpVerify background checks and workforce screening.',
    stack: 'Next.js, Framer Motion',
    shot: '/work/empverify-site.jpg',
  },
]

const PERSONAL: Project[] = [
  {
    title: 'Ilvane',
    tag: '3D, scroll',
    body: 'A concept watch brand. The watch is built in 3D and turns, comes apart and glows in the dark as you scroll.',
    stack: 'Next.js, Three.js, React Three Fiber',
    shot: '/work/ilvane.jpg',
    link: 'https://ilvane.netlify.app',
  },
  {
    title: 'Red Saturday',
    tag: '3D, scroll',
    body: 'An unofficial Manchester United fan concept in five chapters: match day, club history, the stadium, a season and the squad. Each one is told in 3D as you scroll. Checked with axe.',
    stack: 'Next.js, Three.js, React Three Fiber',
    shot: '/work/red-saturday.jpg',
    link: 'https://github.com/knoy00/reds',
  },
  {
    title: 'Knolens',
    tag: 'Online store',
    body: 'A camera store I first built while learning, rebuilt with a shop, cart, checkout and order history.',
    stack: 'Next.js, Tailwind CSS',
    shot: '/work/knolens.jpg',
    link: 'https://knolens.netlify.app',
  },
  {
    title: 'Knolens Admin',
    tag: 'Dashboard',
    body: 'The admin side of the Knolens store: revenue, orders, stock and customers, with sortable tables, a chart and notifications. Checked with axe.',
    stack: 'Next.js, TypeScript, Tailwind CSS',
    shot: '/work/knolens-admin.jpg',
    link: 'https://knolens-admin.netlify.app',
  },
  {
    title: 'Varlo',
    tag: 'Product page',
    body: 'A concept smart controller for split air conditioners, with a thermostat dial you can drag.',
    stack: 'Next.js, Tailwind CSS',
    shot: '/work/varlo.jpg',
    link: 'https://varlo.netlify.app',
  },
  {
    title: 'Kasa',
    tag: 'App landing page',
    body: 'A concept app for learning Twi in short daily lessons with native speakers.',
    stack: 'Next.js, Tailwind CSS',
    shot: '/work/kasa.jpg',
    link: 'https://kasaweb.netlify.app',
  },
  {
    title: 'SeatFlow',
    tag: 'Mobile, in progress',
    body: 'A mobile app I am building now. More here once it ships.',
    stack: 'React Native, Expo',
    sketch: <SeatVisual />,
  },
]

function ProjectCard({ p, delay }: { p: Project; delay: number }) {
  const Box = p.link ? 'a' : 'div'
  return (
    <article data-reveal style={{ transitionDelay: `${delay}ms` }} className="group">
      <Box
        {...(p.link ? { href: p.link, target: '_blank', rel: 'noreferrer', tabIndex: -1, 'aria-hidden': true } : {})}
        className="relative block aspect-[4/3] overflow-hidden bg-mist transition-colors duration-500 group-hover:bg-[#ececea]"
      >
        {p.shot ? (
          <div className="absolute inset-0 flex items-center justify-center pt-8">
            <div className="w-[86%] shadow-[0_18px_40px_-18px_rgba(24,24,27,.35)] transition duration-700 ease-out group-hover:-translate-y-1.5">
              <div className="flex h-3.5 items-center gap-1 bg-white px-2">
                <i className="size-1.5 bg-zinc-200" />
                <i className="size-1.5 bg-zinc-200" />
                <i className="size-1.5 bg-zinc-200" />
              </div>
              <Image src={p.shot} alt={`The ${p.title} home page`} width={1200} height={650} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 85vw" className="block h-auto w-full" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0">{p.sketch}</div>
        )}
        <span className="absolute left-3 top-3 z-10 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700">{p.tag}</span>
        {p.link && (
          <span className="absolute right-3 top-3 z-10 grid size-8 place-items-center bg-zinc-950 text-white transition group-hover:bg-accent">
            <ArrowUpRight className="size-3.5" />
          </span>
        )}
      </Box>
      <h4 className="mt-4 text-lg font-semibold tracking-tight">
        {p.link ? (
          <a href={p.link} target="_blank" rel="noreferrer" className="transition hover:text-accent">
            {p.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          p.title
        )}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{p.body}</p>
      <p className="mt-2 text-[13px] text-zinc-500">{p.stack}</p>
    </article>
  )
}

function Group({ title, note, projects }: { title: string; note: string; projects: Project[] }) {
  return (
    <div className="mt-14 md:mt-16">
      <div data-reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h3>
        <p className="text-sm text-zinc-500">{note}</p>
      </div>
      <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <ProjectCard key={`${p.title}-${p.tag}`} p={p} delay={(i % 4) * 80} />
        ))}
      </div>
    </div>
  )
}

export function Work() {
  return (
    <section id="work" className={`${wrap} scroll-mt-20 py-20 md:py-28`}>
      <SectionHead
        title={
          <>
            Products people use to move <span className="text-accent">money</span> and check identities.
          </>
        }
        body="Products that are live, and the projects I build on my own time to try new ideas."
      />
      <Group title="Live products" note="Shipped and in production" projects={LIVE} />
      <Group title="Personal projects" note="Concepts and experiments" projects={PERSONAL} />
    </section>
  )
}
