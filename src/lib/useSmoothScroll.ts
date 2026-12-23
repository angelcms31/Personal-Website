import { useEffect } from 'react'
import Lenis from 'lenis'

/** Smooth wheel scrolling and anchor links. Off means native scrolling. */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true })
    return () => lenis.destroy()
  }, [enabled])
}
