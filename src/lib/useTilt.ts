import type { PointerEvent } from 'react'
import { useReducedMotion, useSpring } from 'motion/react'

/** Tilts an element a few degrees toward the mouse. */
export function useTilt(max = 6) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 })

  return {
    style: { rotateX, rotateY, transformPerspective: 900 },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (reduced || e.pointerType !== 'mouse') return
      const box = e.currentTarget.getBoundingClientRect()
      rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * max)
      rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -2 * max)
    },
    onPointerLeave() {
      rotateX.set(0)
      rotateY.set(0)
    },
  }
}
