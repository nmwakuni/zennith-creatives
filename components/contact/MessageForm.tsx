'use client'

import { useState } from 'react'
import styles from '@/components/site/sky.module.css'
import { emailUrl, whatsappUrl } from '@/lib/contact'
import { cn } from '@/lib/utils'

/**
 * Hands the message to WhatsApp or the visitor's email app, so there is no
 * server to run and nothing is sent until they press send there.
 */
export function MessageForm({ labelledBy }: { labelledBy: string }) {
  const [message, setMessage] = useState('')
  const text = message.trim()

  return (
    <div>
      <div className={cn(styles.cast, '[--height:9px]')}>
        <textarea
          aria-labelledby={labelledBy}
          aria-describedby="message-help"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="For example: we run a guest house in Watamu, and we want people to book a room and pay on our own site."
          className="block w-full resize-y bg-white p-6 text-xl leading-relaxed text-[#0e1230] placeholder:text-[#596080] sm:p-8 sm:text-2xl sm:leading-relaxed"
        />
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 text-xl font-medium">
        <a
          href={whatsappUrl(text)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          Continue in WhatsApp
        </a>
        <a
          href={emailUrl(text)}
          className="underline decoration-2 underline-offset-[6px] hover:decoration-4"
        >
          Continue by email
        </a>
      </div>
      <p id="message-help" className="mt-6 max-w-[52ch] text-lg">
        Your message opens in the app you choose. It isn’t sent until you press
        send there.
      </p>
    </div>
  )
}
