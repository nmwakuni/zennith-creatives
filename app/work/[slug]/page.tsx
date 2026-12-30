import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CastPicture } from '@/components/site/CastPicture'
import { PageTop } from '@/components/site/PageTop'
import { SiteFooter } from '@/components/site/SiteFooter'
import styles from '@/components/site/sky.module.css'
import { caseStudies } from '@/data/work'
import { cn } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

const findStudy = (slug: string) =>
  caseStudies.find((study) => study.project.slug === slug)

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.project.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const study = findStudy((await params).slug)
  return study
    ? { title: study.project.name, description: study.intro }
    : {}
}

export default async function CaseStudyPage({ params }: PageProps) {
  const study = findStudy((await params).slug)
  if (!study) notFound()

  const { project, intro, parts } = study
  const other = caseStudies.find((s) => s !== study)

  return (
    <>
      <main>
        <PageTop title={project.name} className="pb-0 lg:pb-0">
          <div className="mt-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-10">
            <p className="max-w-[46ch] text-xl leading-snug sm:text-2xl sm:leading-snug">
              {intro}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(styles.button, 'text-xl font-medium')}
            >
              Visit {project.domain}
            </a>
          </div>
          {/* The screenshots stand on the edge of the sky. */}
          <div className="mt-20 grid grid-cols-[1fr_24%] items-end gap-3 [--height:6px] sm:gap-6 lg:mt-28 lg:grid-cols-[1fr_21%] lg:gap-10 lg:[--height:9px]">
            <CastPicture
              picture={project.picture}
              sizes="(min-width: 1024px) 74vw, 72vw"
              priority
            />
            <CastPicture
              picture={project.phonePicture}
              sizes="(min-width: 1024px) 20vw, 24vw"
              priority
            />
          </div>
        </PageTop>

        <div className="grid gap-y-28 overflow-hidden px-5 py-28 sm:px-10 lg:gap-y-44 lg:px-14 lg:py-44">
          {parts.map((part) => {
            const isPhone =
              part.picture && part.picture.height > part.picture.width
            return (
              <section
                key={part.title}
                className={cn(
                  'grid items-center gap-x-20 gap-y-12',
                  isPhone && 'lg:grid-cols-[1fr_320px] lg:pr-[8vw]',
                  part.picture && !isPhone && 'lg:grid-cols-[4fr_7fr]',
                  !part.picture && 'gap-y-4 lg:grid-cols-2'
                )}
              >
                {part.picture ? (
                  <>
                    <div>
                      <PartTitle>{part.title}</PartTitle>
                      <PartText className="mt-6">{part.text}</PartText>
                    </div>
                    <CastPicture
                      picture={part.picture}
                      sizes={
                        isPhone ? '320px' : '(min-width: 1024px) 60vw, 100vw'
                      }
                      outlined
                      className={cn(
                        '[--height:8px]',
                        isPhone && 'mx-auto w-[min(320px,75vw)]'
                      )}
                    />
                  </>
                ) : (
                  <>
                    <PartTitle>{part.title}</PartTitle>
                    <PartText>{part.text}</PartText>
                  </>
                )}
              </section>
            )
          })}

          {other && (
            <p className="text-xl">
              Next:{' '}
              <Link
                href={`/work/${other.project.slug}`}
                className="font-medium underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                {other.project.name}
              </Link>
            </p>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function PartTitle({ children }: { children: string }) {
  return (
    <h2 className="max-w-[16ch] text-balance font-display text-[clamp(1.9rem,3.4vw,3.2rem)] leading-[1.05] [word-spacing:-0.1em]">
      {children}
    </h2>
  )
}

function PartText({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <p className={cn('max-w-[46ch] text-xl leading-relaxed', className)}>
      {children}
    </p>
  )
}
