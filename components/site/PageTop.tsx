import { cn } from '@/lib/utils'
import { CastText } from './CastText'
import { SiteHeader } from './SiteHeader'
import styles from './sky.module.css'

interface PageTopProps {
  title: string
  titleId?: string
  titleClassName?: string
  className?: string
  children?: React.ReactNode
}

/** The sky at the top of every page but the home page, with the page's title. */
export function PageTop({
  title,
  titleId,
  titleClassName,
  className,
  children,
}: PageTopProps) {
  return (
    <section
      className={cn(
        styles.sky,
        'px-5 pb-20 pt-6 sm:px-10 lg:px-14 lg:pb-28',
        className
      )}
    >
      <SiteHeader />
      <CastText
        as="h1"
        id={titleId}
        grow
        className={cn(
          'mt-24 max-w-[15ch] text-balance font-display text-[clamp(2.6rem,7vw,8rem)] leading-[1.08] [word-spacing:-0.12em] lg:mt-32',
          titleClassName
        )}
      >
        {title}
      </CastText>
      {children}
    </section>
  )
}
