import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react'

type Props = { src: string; alt: string; pointer: { x: MotionValue<number>; y: MotionValue<number> } }

/** The cartoon of Angel in the hero frame. It floats and leans a little toward the mouse. */
export default function Mascot({ src, alt, pointer }: Props) {
  const reduced = useReducedMotion() ?? false
  const x = useTransform(pointer.x, (v) => v * 6)

  return (
    <div className="relative h-full w-full overflow-hidden bg-sky">
      <div aria-hidden className="absolute left-[7%] top-[13%] aspect-square w-[86%] rounded-full bg-powder" />
      {/* Sized so the figure fills the frame and its cut-off waist stays below the bottom edge. */}
      <motion.div className="absolute -left-[21.4%] -top-[4.2%] w-[138.3%]" style={{ x }}>
        <motion.img
          src={src}
          alt={alt}
          width={1200}
          height={1500}
          className="block h-auto w-full max-w-none"
          animate={reduced ? undefined : { y: ['0%', '-1%', '0%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
