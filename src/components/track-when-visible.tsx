import { useEffect, useRef, type ReactNode } from "react"

import { trackEvent } from "@/lib/umami"
import { cn } from "@/lib/utils"

type TrackWhenVisibleProps = {
  children: ReactNode
  className?: string
  name: string
}

export function TrackWhenVisible({
  children,
  className,
  name,
}: TrackWhenVisibleProps) {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const firedRef = useRef(false)

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || firedRef.current) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || firedRef.current) {
          return
        }

        firedRef.current = true
        trackEvent(`scrolled-to-${name}`)
        observer.disconnect()
      },
      { threshold: 0 }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [name])

  return (
    <div className={cn(className)}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full"
        ref={sentinelRef}
      />
    </div>
  )
}
