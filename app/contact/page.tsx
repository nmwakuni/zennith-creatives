import type { Metadata } from 'next'
import { MessageForm } from '@/components/contact/MessageForm'
import { CastText } from '@/components/site/CastText'
import { FooterLine } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import styles from '@/components/site/sky.module.css'
import { SITE_CONFIG, STUDIO } from '@/lib/constants'
import { emailUrl, whatsappUrl } from '@/lib/contact'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Tell us what you need built. WhatsApp ${SITE_CONFIG.whatsappDisplay} or email ${SITE_CONFIG.email}.`,
}

const link =
  'break-words font-medium underline decoration-2 underline-offset-[6px] hover:decoration-4'

export default function ContactPage() {
  return (
    <div
      className={cn(
        styles.sky,
        'flex min-h-svh flex-col px-5 pb-8 pt-6 sm:px-10 lg:px-14'
      )}
    >
      <SiteHeader />
      <main className="mb-24 mt-24 lg:mt-32">
        <CastText
          as="h1"
          id="contact-title"
          grow
          className="max-w-[15ch] text-balance font-display text-[clamp(2.6rem,7vw,8rem)] leading-[1.08] [word-spacing:-0.12em]"
        >
          What do you need built?
        </CastText>
        <div className="mt-16 grid gap-x-20 gap-y-20 lg:grid-cols-[7fr_4fr]">
          <MessageForm labelledBy="contact-title" />
          <div className="text-xl leading-relaxed">
            <p className="max-w-[34ch]">
              Or skip the box. We’re in {STUDIO.city}, and you can reach us
              directly.
            </p>
            <p className="mt-6">
              WhatsApp
              <br />
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </p>
            <p className="mt-6">
              Email
              <br />
              <a href={emailUrl()} className={link}>
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </div>
      </main>
      <footer className="mt-auto">
        <FooterLine />
      </footer>
    </div>
  )
}
