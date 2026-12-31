import Image from 'next/image'
import Link from 'next/link'
import { CastPicture } from '@/components/site/CastPicture'
import styles from '@/components/site/sky.module.css'
import { brixa, cvcraft, liveSites, upcomingWork } from '@/data/work'
import { cn } from '@/lib/utils'

const sectionTitle =
  'max-w-[16ch] text-balance font-display text-[clamp(2.1rem,4.6vw,4.5rem)] leading-[1.02] [word-spacing:-0.1em]'
const projectName =
  'font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight [word-spacing:-0.1em]'
const link =
  'inline-block py-1 font-medium underline decoration-2 underline-offset-4 hover:decoration-4'

export function LiveWork() {
  return (
    <section className="overflow-hidden px-5 pb-16 pt-24 sm:px-10 lg:px-14 lg:pt-36">
      <h2 className={sectionTitle}>
        Two safari companies and a hospital run on these.
      </h2>

      {liveSites.map((project) => (
        <article key={project.name} className="mt-16 lg:mt-28">
          <div className="grid grid-cols-[1fr_24%] items-end gap-3 [--height:6px] sm:gap-6 lg:grid-cols-[1fr_21%] lg:gap-10 lg:[--height:9px]">
            <CastPicture
              picture={project.picture}
              sizes="(min-width: 1024px) 74vw, 72vw"
            />
            <CastPicture
              picture={project.phonePicture}
              sizes="(min-width: 1024px) 20vw, 24vw"
            />
          </div>
          <div className="mt-8 grid gap-x-10 gap-y-3 lg:mt-12 lg:grid-cols-2">
            <h3 className={projectName}>{project.name}</h3>
            <div className="max-w-[46ch] text-lg leading-relaxed">
              <p>{project.summary}</p>
              <p className="mt-2 flex flex-wrap gap-x-8">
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
            </div>
          </div>
        </article>
      ))}

      <article className="mt-16 lg:mt-28">
        {brixa.picture && (
          <CastPicture
            picture={brixa.picture}
            sizes="(min-width: 1024px) 74vw, 100vw"
            outlined
            className="[--height:6px] lg:mr-[calc(21%+2.5rem)] lg:[--height:9px]"
          />
        )}
        <div className="mt-8 grid gap-x-10 gap-y-3 lg:mt-12 lg:grid-cols-2">
          <h3 className={projectName}>{brixa.name}</h3>
          <p className="max-w-[46ch] text-lg leading-relaxed">
            {brixa.summary}
          </p>
        </div>
      </article>
    </section>
  )
}

export function UpcomingWork() {
  return (
    <section className="overflow-hidden px-5 py-24 sm:px-10 lg:px-14 lg:py-36">
      <h2 className={sectionTitle}>Five more on the way.</h2>

      <article className="mt-16 grid items-end gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-24">
        <CvPages className="justify-center px-2 sm:justify-start" />
        <div>
          <h3 className={projectName}>{cvcraft.name}</h3>
          <p className="mt-2 max-w-[46ch] text-lg leading-relaxed">
            {cvcraft.summary}
          </p>
        </div>
      </article>

      <ul className="mt-20 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:mt-28">
        {upcomingWork.map((project) => (
          <li key={project.name}>
            <h3 className={projectName}>{project.name}</h3>
            <p className="mt-2 max-w-[46ch] text-lg leading-relaxed">
              {project.summary}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Three CVs made with CVCraft, overlapping like papers on a desk. */
export function CvPages({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-end [--height:6px]', className)}>
      {['executive-bold', 'classic-professional', 'creative-modern'].map(
        (template, i) => (
          <div
            key={template}
            className={cn(
              styles.cast,
              'w-[40%]',
              i > 0 && '-ml-[10%]',
              i === 1 && 'mb-6'
            )}
          >
            <Image
              src={`/work/cvcraft-${template}.webp`}
              alt={i === 0 ? 'Three CV layouts made with CVCraft' : ''}
              width={800}
              height={1131}
              sizes="(min-width: 1024px) 18vw, 40vw"
              className="h-auto w-full border border-[#c3cede]"
            />
          </div>
        )
      )}
    </div>
  )
}
