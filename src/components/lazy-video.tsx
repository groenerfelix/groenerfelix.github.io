import type { CSSProperties, VideoHTMLAttributes } from "react"

import { cn, getVideoPoster, useReducedMotion } from "@/lib/utils"

type LazyVideoProps = {
  src: string
  poster?: string
  alt: string
  className?: string
  style?: CSSProperties
  /** When true, autoplay muted loop if motion is allowed */
  autoPlayPreferred?: boolean
  width?: number
  height?: number
}

function getWebmSource(src: string) {
  if (!src.endsWith(".mp4")) {
    return undefined
  }

  return `${src.slice(0, -4)}.webm`
}

export function LazyVideo({
  src,
  poster = getVideoPoster(src),
  alt,
  className,
  style,
  autoPlayPreferred = true,
  width = 1280,
  height = 720,
}: LazyVideoProps) {
  const reducedMotion = useReducedMotion()
  const shouldAutoPlay = autoPlayPreferred && !reducedMotion
  const webm = getWebmSource(src)

  const lazyAttrs = {
    loading: "lazy",
  } as VideoHTMLAttributes<HTMLVideoElement>

  return (
    <video
      aria-label={alt}
      autoPlay={shouldAutoPlay}
      className={cn("aspect-video w-full object-cover object-top", className)}
      height={height}
      loop={shouldAutoPlay}
      muted
      playsInline
      poster={poster}
      preload="none"
      style={style}
      width={width}
      {...lazyAttrs}
    >
      {webm ? <source src={webm} type="video/webm" /> : null}
      <source src={src} type="video/mp4" />
    </video>
  )
}
