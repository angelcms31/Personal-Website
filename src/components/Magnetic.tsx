import type { ComponentProps, PointerEvent } from 'react'
import { motion, useReducedMotion, useSpring } from 'motion/react'

const REACH = 7 // px

/** A link that leans a few pixels toward the mouse. */
export default function Magnetic(props: ComponentProps<typeof motion.a>) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 250, damping: 18 })
  const y = useSpring(0, { stiffness: 250, damping: 18 })

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - box.left) / box.width - 0.5) * 2 * REACH)
    y.set(((e.clientY - box.top) / box.height - 0.5) * 2 * REACH)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }

  return <motion.a {...props} style={{ x, y }} onPointerMove={move} onPointerLeave={leave} />
}
