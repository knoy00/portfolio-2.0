import { Reveal } from '@/components/Client'
import { Hero } from '@/components/Hero'
import { Contact, Craft, Nav, Numbers, Process, Tools } from '@/components/Sections'
import { Work } from '@/components/Work'

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-zinc-950 px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Reveal />
      <Nav />
      <main id="main" tabIndex={-1} className="overflow-x-clip">
        <Hero />
        <Tools />
        <Work />
        <Numbers />
        <Craft />
        <Process />
        <Contact />
      </main>
    </>
  )
}
