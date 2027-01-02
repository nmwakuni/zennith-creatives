import { SITE_CONFIG } from '@/lib/constants'

/** Opens a WhatsApp chat with us, with the message already typed in. */
export function whatsappUrl(message = '') {
  const chat = `https://wa.me/${SITE_CONFIG.whatsapp}`
  return message ? `${chat}?text=${encodeURIComponent(message)}` : chat
}

/** Opens a new email to us, with the message already typed in. */
export function emailUrl(message = '') {
  const address = `mailto:${SITE_CONFIG.email}`
  return message ? `${address}?body=${encodeURIComponent(message)}` : address
}
