'use client'

import { useState, useEffect, useRef, type ReactNode } from 'react'

/**
 * Mounts its children only once they scroll near the viewport.
 * Until then it renders a cheap, fixed-height placeholder — so the page
 * does not pay the render / effect / animation cost of every section up front.
 * SSR-safe: server and first client render both show the placeholder, then it
 * flips after mount (no hydration mismatch).
 */
export function Defer({
  children,
  minHeight = 600,
  rootMargin = '700px',
  className,
}: {
  children: ReactNode
  minHeight?: number
  rootMargin?: string
  className?: string
}) {
  const [show, setShow] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (show) return
    const el = ref.current
    if (!el) return
    // If IntersectionObserver is unavailable, just render.
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [show, rootMargin])

  return (
    <div ref={ref} className={className} style={show ? undefined : { minHeight }}>
      {show ? children : null}
    </div>
  )
}
