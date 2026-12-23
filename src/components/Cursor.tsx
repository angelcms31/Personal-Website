import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const INTERACTIVE = 'a, button, [role="tab"], [data-cursor]'

/** Glowing ring that trails the real cursor. Mouse devices only. */
export default function Cursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.5 })

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(query.matches && !reduced)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [reduced])

  useEffect(() => {
    if (!enabled) return
    let seen = false
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!seen) {
        seen = true
        sx.jump(e.clientX)
        sy.jump(e.clientY)
      }
      setVisible(true)
      setHovering(e.target instanceof Element && e.target.closest(INTERACTIVE) !== null)
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y, sx, sy])

  if (!enabled) return null

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80]" style={{ x: sx, y: sy }}>
      <motion.div
        className="-ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-ice/80 shadow-glow"
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 1.8 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />
    </motion.div>
  )
}
