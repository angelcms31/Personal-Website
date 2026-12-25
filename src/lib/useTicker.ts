import { useEffect, useState, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

/** Counts up every few seconds, only while the element is on screen. */
export function useTicker(ref: RefObject<Element | null>, ms: number) {
  const visible = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible || reduced) return
    const timer = setInterval(() => setCount((c) => c + 1), ms)
    return () => clearInterval(timer)
  }, [visible, reduced, ms])
  return count
}
