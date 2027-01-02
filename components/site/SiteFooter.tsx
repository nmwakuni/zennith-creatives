import Link from 'next/link'
import { NAV_LINKS, SITE_CONFIG, STUDIO } from '@/lib/constants'
import { emailUrl, whatsappUrl } from '@/lib/contact'
import { cn } from '@/lib/utils'
import { CastText } from './CastText'
import styles from './sky.module.css'

export function FooterLine() {
  return (
    <div className="flex flex-wrap justify-between gap-x-10 gap-y-4 text-base">
      <p>
        {SITE_CONFIG.name}, {STUDIO.city}, Kenya
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer
      className={cn(styles.sky, 'px-5 pb-8 pt-28 sm:px-10 lg:px-14 lg:pt-44')}
    >
      <CastText
        as="h2"
        className="max-w-[15ch] text-balance font-display text-[clamp(2.7rem,7.4vw,8.5rem)] leading-none [word-spacing:-0.12em]"
      >
        Tell us what you need built.
      </CastText>
      <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6 text-xl font-medium">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          WhatsApp {SITE_CONFIG.whatsappDisplay}
        </a>
        <a
          href={emailUrl()}
          className="break-all underline decoration-2 underline-offset-[6px] hover:decoration-4"
        >
          {SITE_CONFIG.email}
        </a>
      </div>
      <div className="mt-28 lg:mt-40">
        <FooterLine />
      </div>
    </footer>
  )
}
