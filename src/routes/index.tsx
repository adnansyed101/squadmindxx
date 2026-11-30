import { createFileRoute } from '@tanstack/react-router'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { HallBuild } from '@/components/sections/hall-build'
import { Work } from '@/components/sections/work'
import { Clients } from '@/components/sections/clients'
import { Roi } from '@/components/sections/roi'
import { Contact } from '@/components/sections/contact'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'SquadMind Global — Ordinary to Extraordinary' }] }),
  component: Home,
})

function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <HallBuild />
        <Work />
        <Clients />
        <Roi />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
