import type { Metadata } from 'next'
import { Offers } from '@/components/home/Offers'
import { SkyHero } from '@/components/home/SkyHero'
import { LiveWork, UpcomingWork } from '@/components/home/Work'
import { SiteFooter } from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: { absolute: 'Zennith Creatives: websites and software, built in Mombasa' },
}

export default function Home() {
  return (
    <>
      <main>
        <SkyHero />
        <LiveWork />
        <UpcomingWork />
        <Offers />
      </main>
      <SiteFooter />
    </>
  )
}
