'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants'

export function SiteHeader() {
  const pathname = usePathname()

  const current = (href: string) => {
    if (pathname === href) return 'page'
    return pathname.startsWith(`${href}/`) ? 'true' : undefined
  }

  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <Link href="/" className="font-display text-xl">
        {SITE_CONFIG.name}
      </Link>
      <nav
        aria-label="Main"
        className="flex flex-wrap gap-x-5 gap-y-1 text-[17px] font-medium sm:gap-x-6"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current(link.href)}
            className="decoration-2 underline-offset-[6px] hover:underline [&[aria-current]]:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
