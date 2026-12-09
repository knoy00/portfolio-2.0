import { Reveal } from '@/components/Client'
import { Hero } from '@/components/Hero'
import { Contact, Craft, Nav, Numbers, Process, Tools } from '@/components/Sections'
import { Work } from '@/components/Work'

export default function Home() {
  return (
    <>
      <Reveal />
      <Nav />
      <main className="overflow-x-clip">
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
