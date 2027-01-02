'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useSyncExternalStore } from 'react'
import { STUDIO } from '@/lib/constants'
import { skyAt } from '@/lib/sun'

const MINUTE = 60_000

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 5000)
  return () => clearInterval(timer)
}
const currentMinute = () => Math.floor(Date.now() / MINUTE)
const noMinuteYet = () => null

/** The minute it is, counted from 1970, or null until the page is running. */
export const useMinute = () =>
  useSyncExternalStore(subscribe, currentMinute, noMinuteYet)

export const sunAt = (minute: number) =>
  skyAt(minute * MINUTE, STUDIO.latitude, STUDIO.longitude)

export const paint = (vars: Record<string, string>) => {
  for (const [name, value] of Object.entries(vars)) {
    document.documentElement.style.setProperty(name, value)
  }
}

/**
 * Keeps the page coloured for the time it is now. The home page does this for
 * itself, because its slider can choose another time.
 */
export function LiveSky() {
  const isHome = usePathname() === '/'
  const now = useMinute()

  useEffect(() => {
    if (!isHome && now !== null) paint(sunAt(now).vars)
  }, [isHome, now])

  return null
}
