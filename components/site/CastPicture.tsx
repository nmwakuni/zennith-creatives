import Image from 'next/image'
import type { Picture } from '@/data/work'
import { cn } from '@/lib/utils'
import styles from './sky.module.css'

interface CastPictureProps {
  picture: Picture
  sizes: string
  /** Screenshots with a white edge need an outline to be seen on white. */
  outlined?: boolean
  priority?: boolean
  className?: string
}

/** A screenshot standing off the page. Set how far with [--height:…]. */
export function CastPicture({
  picture,
  sizes,
  outlined = false,
  priority = false,
  className,
}: CastPictureProps) {
  return (
    <div className={cn(styles.cast, className)}>
      <Image
        {...picture}
        alt={picture.alt}
        sizes={sizes}
        preload={priority}
        className={cn('h-auto w-full', outlined && 'border border-[#c3cede]')}
      />
    </div>
  )
}
