'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** How far the letters stand off the page, as a share of their size. */
const HEIGHT = 0.3
/** The longest shadow lib/sun.ts gives, per unit of height. */
const MAX_REACH = 5
const GROW_MS = 1100

interface CastTextProps {
  as: 'h1' | 'h2'
  children: string
  id?: string
  className?: string
  /** Let the shadow grow out from under the letters when the page opens. */
  grow?: boolean
}

/**
 * A heading that throws a solid shadow in the direction set by the --sx, --sy
 * and --shade properties on <html>.
 *
 * The shadow is drawn on a canvas because the CSS-only version, a chain of
 * drop-shadow filters, takes seconds per frame on devices without a fast GPU.
 */
export function CastText({
  as: Heading,
  children,
  id,
  className,
  grow = false,
}: CastTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const heading = canvas?.parentElement
    const context = canvas?.getContext('2d')
    const letters = document.createElement('canvas')
    const pen = letters.getContext('2d')
    if (!canvas || !heading || !context || !pen) return

    const root = document.documentElement
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let growth = grow && !still ? 0 : 1
    let grewFrom: number | null = null
    let height = 0
    let scale = 1
    let isVisible = false
    let isReady = false
    let frame = 0

    // Copies the heading's letters, word by word, from where the browser put them.
    const trace = () => {
      const box = heading.getBoundingClientRect()
      // A hidden heading has no size, and an empty canvas can't be drawn from.
      if (!box.width) return
      const style = getComputedStyle(heading)
      const size = parseFloat(style.fontSize)
      height = size * HEIGHT
      scale = Math.min(window.devicePixelRatio || 1, 2)
      const pad = Math.ceil(height * MAX_REACH)
      const width = box.width + pad * 2
      const tall = box.height + pad * 2

      for (const target of [letters, canvas]) {
        target.width = Math.ceil(width * scale)
        target.height = Math.ceil(tall * scale)
      }
      Object.assign(canvas.style, {
        left: `${-pad}px`,
        top: `${-pad}px`,
        width: `${canvas.width / scale}px`,
        height: `${canvas.height / scale}px`,
      })

      pen.scale(scale, scale)
      pen.font = `${style.fontWeight} ${size}px ${style.fontFamily}`
      const range = document.createRange()
      // Read from the page, not from the props: a browser's translate feature
      // replaces the text and wraps it in elements of its own.
      const texts = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
      while (texts.nextNode()) {
        const text = texts.currentNode as Text
        for (const word of text.data.matchAll(/\S+/g)) {
          range.setStart(text, word.index)
          range.setEnd(text, word.index + word[0].length)
          const place = range.getBoundingClientRect()
          const { fontBoundingBoxAscent: ascent } = pen.measureText(word[0])
          pen.fillText(
            word[0],
            place.left - box.left + pad,
            place.top - box.top + pad + ascent
          )
        }
      }
    }

    const draw = () => {
      const sky = getComputedStyle(root)
      const reach = height * scale * growth
      const x = Number(sky.getPropertyValue('--sx')) * reach
      const y = Number(sky.getPropertyValue('--sy')) * reach

      context.globalCompositeOperation = 'source-over'
      context.clearRect(0, 0, canvas.width, canvas.height)
      const length = Math.hypot(x, y)
      if (length < 0.5) return

      // Each pass copies everything drawn so far, so the shadow doubles in
      // length and a few passes fill it in without gaps.
      context.drawImage(letters, 0, 0)
      const passes = Math.ceil(Math.log2(length + 1))
      const step = 1 / (2 ** passes - 1)
      for (let i = 0; i < passes; i++) {
        context.drawImage(canvas, x * step * 2 ** i, y * step * 2 ** i)
      }
      context.globalCompositeOperation = 'source-in'
      context.fillStyle = sky.getPropertyValue('--shade')
      context.fillRect(0, 0, canvas.width, canvas.height)
    }

    const tick = (time: number) => {
      frame = 0
      if (growth < 1) {
        grewFrom ??= time
        const t = Math.min((time - grewFrom) / GROW_MS, 1)
        growth = 1 - (1 - t) ** 4
      }
      draw()
      if (growth < 1) schedule()
    }
    const schedule = () => {
      if (isReady && isVisible && !frame) frame = requestAnimationFrame(tick)
    }

    const retrace = () => {
      if (!isReady) return
      trace()
      schedule()
    }
    const resized = new ResizeObserver(retrace)
    const reworded = new MutationObserver(retrace)
    const seen = new IntersectionObserver((entries) => {
      // A fast scroll can report several changes at once. The last one counts.
      isVisible = entries[entries.length - 1].isIntersecting
      schedule()
    })
    const skyChanged = new MutationObserver(schedule)

    let isGone = false
    document.fonts.ready.then(() => {
      if (isGone) return
      isReady = true
      retrace()
    })
    resized.observe(heading)
    reworded.observe(heading, {
      childList: true,
      characterData: true,
      subtree: true,
    })
    seen.observe(heading)
    skyChanged.observe(root, { attributes: true, attributeFilter: ['style'] })

    return () => {
      isGone = true
      cancelAnimationFrame(frame)
      resized.disconnect()
      reworded.disconnect()
      seen.disconnect()
      skyChanged.disconnect()
    }
  }, [grow])

  return (
    <Heading id={id} className={cn('relative isolate', className)}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 max-w-none"
      />
    </Heading>
  )
}
