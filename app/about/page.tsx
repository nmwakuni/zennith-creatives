import type { Metadata } from 'next'
import { PageTop } from '@/components/site/PageTop'
import { SiteFooter } from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Zennith Creatives is a software studio in Mombasa that designs and builds websites, payments and software.',
}

const rules = [
  {
    title: 'The money has to add up.',
    text: 'We record every payment attempt, including the ones that fail, so any shilling can be traced.',
  },
  {
    title: 'Nothing gets sold twice.',
    text: 'When two people want the same dates, one of them gets the booking and the other finds out straight away.',
  },
  {
    title: 'Screens speak plainly.',
    text: 'Before a nurse calls in the next patient, the screen says “Nobody with you”.',
  },
  {
    title: 'It works on a phone.',
    text: 'Our CV builder lets you write the whole thing on one.',
  },
]

export default function AboutPage() {
  return (
    <>
      <main>
        <PageTop
          title="A software studio in Mombasa."
          titleClassName="max-w-[18ch]"
        />

        <div className="px-5 py-28 text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.45] sm:px-10 lg:px-14 lg:py-44">
          <div className="grid max-w-[38em] gap-y-[1.2em]">
            <p>
              Zennith Creatives designs and builds websites and software. Two
              safari companies and a hospital run on what we made, and we’re
              building five more projects for schools, tour companies, hosts and
              job seekers.
            </p>
            <p>
              We like work where a mistake costs somebody money or time: a room
              sold twice, a payment nobody can find, a nurse hunting for the
              right button. We start with those problems and design outwards.
            </p>
            <h2 className="mt-[1.6em] text-balance font-display text-[1.5em] leading-[1.05] [word-spacing:-0.1em]">
              Four things we care about most
            </h2>
            <ul className="grid gap-y-[1.2em]">
              {rules.map((rule) => (
                <li key={rule.title}>
                  <strong className="font-bold">{rule.title}</strong>{' '}
                  {rule.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
