import type { Metadata } from 'next'
import Link from 'next/link'
import { CvPages } from '@/components/home/Work'
import { CastPicture } from '@/components/site/CastPicture'
import { PageTop } from '@/components/site/PageTop'
import { SiteFooter } from '@/components/site/SiteFooter'
import { cvcraft, workByTrade, type Project } from '@/data/work'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Two safari booking sites and a hospital system that are in use today, and five more projects for safari companies, schools, hosts and job seekers.',
}

const link =
  'inline-block py-1 font-medium underline decoration-2 underline-offset-4 hover:decoration-4'

export default function WorkPage() {
  return (
    <>
      <main>
        <PageTop title="What we’ve built, and what’s next.">
          <p className="mt-12 max-w-[44ch] text-xl leading-snug sm:text-2xl sm:leading-snug">
            Three of these are in use today. The other five are still being
            built.
          </p>
        </PageTop>

        <div className="overflow-hidden px-5 py-24 sm:px-10 lg:px-14 lg:py-36">
          {workByTrade.map(({ trade, projects }) => (
            <section
              key={trade}
              className="mt-28 grid gap-x-16 gap-y-10 first:mt-0 lg:mt-40 lg:grid-cols-[4fr_8fr]"
            >
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.9rem)] leading-[1.05] [word-spacing:-0.1em] lg:sticky lg:top-12 lg:self-start">
                {trade}
              </h2>
              <ul className="grid gap-y-20 lg:gap-y-28">
                {projects.map((project) => (
                  <li key={project.name}>
                    <ProjectEntry project={project} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article>
      {project.picture && (
        <CastPicture
          picture={project.picture}
          sizes="(min-width: 1024px) 62vw, 100vw"
          outlined={!project.url}
          className="mb-9 [--height:7px]"
        />
      )}
      {project === cvcraft && <CvPages className="mb-9 max-w-xl" />}
      <h3 className="text-2xl font-bold sm:text-3xl">{project.name}</h3>
      <p className="mt-2 max-w-[52ch] text-lg leading-relaxed">
        {project.summary}
      </p>
      {project.url ? (
        <p className="mt-2 flex flex-wrap gap-x-8 text-lg">
          <Link href={`/work/${project.slug}`} className={link}>
            How {project.name} works
          </Link>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            {project.domain}
          </a>
        </p>
      ) : (
        <p className="mt-2 text-lg text-[#596080]">
          {project.inUse ?? 'Still being built'}
        </p>
      )}
    </article>
  )
}
