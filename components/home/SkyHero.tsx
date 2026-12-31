'use client'

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { CastText } from '@/components/site/CastText'
import { SiteHeader } from '@/components/site/SiteHeader'
import styles from '@/components/site/sky.module.css'
import { STUDIO } from '@/lib/constants'
import { skyAt } from '@/lib/sun'
import { cn } from '@/lib/utils'

const MINUTE = 60_000
const DAY = 1440
const offset = STUDIO.utcOffsetMinutes

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 5000)
  return () => clearInterval(timer)
}
const currentMinute = () => Math.floor(Date.now() / MINUTE)
const noMinuteYet = () => null

const sunAt = (minute: number) =>
  skyAt(minute * MINUTE, STUDIO.latitude, STUDIO.longitude)

const paint = (vars: Record<string, string>) => {
  for (const [name, value] of Object.entries(vars)) {
    document.documentElement.style.setProperty(name, value)
  }
}

const clock = (minuteOfDay: number) =>
  `${String(Math.floor(minuteOfDay / 60)).padStart(2, '0')}:${String(minuteOfDay % 60).padStart(2, '0')}`

function describe(time: string, altitude: number, azimuth: number, live: boolean) {
  const when = live ? `It’s ${time} in ${STUDIO.city}` : `At ${time} in ${STUDIO.city}`
  if (altitude <= 0) {
    return live
      ? `${when} and the sun is down. Drag to bring it back.`
      : `${when} the sun is down.`
  }
  if (!live) {
    const side = azimuth < 180 ? 'east' : 'west'
    return altitude > 60
      ? `${when} the sun is almost overhead, so the shadow all but disappears.`
      : `${when} the sun is ${Math.round(altitude)}° up, towards the ${side}.`
  }
  return `${when}. The shadow falls where the sun puts it. Drag to change the time.`
}

export function SkyHero() {
  const now = useSyncExternalStore(subscribe, currentMinute, noMinuteYet)
  const [chosen, setChosen] = useState<number | null>(null)
  const slider = useRef<HTMLInputElement>(null)

  const midnight =
    now === null ? null : Math.floor((now + offset) / DAY) * DAY - offset
  const nowOfDay = now === null || midnight === null ? null : now - midnight
  const minuteOfDay = chosen ?? nowOfDay

  const sky = useMemo(
    () =>
      midnight === null || minuteOfDay === null
        ? null
        : sunAt(midnight + minuteOfDay),
    [midnight, minuteOfDay]
  )

  const daylight = useMemo(() => {
    if (midnight === null) return { rise: 390, set: 1115 }
    const up = Array.from({ length: DAY / 5 }, (_, i) => i * 5).filter(
      (m) => sunAt(midnight + m).altitude > 0
    )
    return { rise: up[0], set: up[up.length - 1] }
  }, [midnight])

  useEffect(() => {
    if (sky) paint(sky.vars)
  }, [sky])

  // The other pages have no slider, so leave them with the sky as it is now.
  useEffect(() => () => paint(sunAt(currentMinute()).vars), [])

  const time = minuteOfDay === null ? null : clock(minuteOfDay)

  return (
    <section
      className={cn(
        styles.sky,
        'flex min-h-svh flex-col px-5 pb-10 pt-6 sm:px-10 lg:px-14'
      )}
    >
      <SiteHeader />

      <div className="my-auto py-14">
        <CastText
          as="h1"
          grow
          className="font-display text-[clamp(2.9rem,8.3vw,10.5rem)] leading-[0.98] [word-spacing:-0.12em]"
        >
          We build for safaris, schools and hospitals.
        </CastText>
      </div>

      <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-24">
        <p className="max-w-[36ch] text-balance text-xl leading-snug sm:text-2xl sm:leading-snug">
          Websites and software, designed and built in Mombasa. Two safari
          companies and a hospital run on what we made, and five more projects
          are on the way.
        </p>

        <div className="w-full max-w-md lg:justify-self-end">
          <input
            ref={slider}
            type="range"
            min={0}
            max={DAY - 1}
            value={minuteOfDay ?? 750}
            onChange={(e) => setChosen(Number(e.target.value))}
            aria-label={`Time of day in ${STUDIO.city}`}
            aria-valuetext={time ?? undefined}
            className={styles.day}
            style={
              {
                '--rise': `${(daylight.rise / DAY) * 100}%`,
                '--set': `${(daylight.set / DAY) * 100}%`,
              } as React.CSSProperties
            }
          />
          <div className="mt-2 flex min-h-[3.2em] items-start justify-between gap-6 text-base leading-snug">
            <p className="max-w-[44ch]">
              {sky && time
                ? describe(time, sky.altitude, sky.azimuth, chosen === null)
                : null}
            </p>
            {chosen !== null && (
              <button
                type="button"
                onClick={() => {
                  setChosen(null)
                  // This button is about to go, so keep the keyboard's place.
                  slider.current?.focus()
                }}
                className="shrink-0 font-medium underline underline-offset-4"
              >
                Back to now
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
