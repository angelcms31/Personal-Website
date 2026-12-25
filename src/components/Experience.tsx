import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { experience } from '../content'
import { reveal } from '../lib/reveal'
import { Rich } from './Accent'

/** The line's tip stays at this height of the screen while it fills. */
const TIP = 0.65

function Row({ row, index }: { row: (typeof experience.rows)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${TIP}`, `start ${TIP - 0.01}`] })
  const [reached, setReached] = useState(false)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setReached(p > 0))
  const lit = reached || reduced

  return (
    <li ref={ref} className="relative pb-12 pl-10 last:pb-0 sm:pl-14">
      <span aria-hidden className="absolute left-0 top-1 h-5 w-5 rounded-full border-[3px] border-powder bg-white">
        <span
          className={`absolute -inset-[3px] rounded-full bg-blue ring-4 ring-powder transition duration-300 ${lit ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
        />
      </span>
      <motion.div {...reveal(index ? 0 : 0.08)}>
        <div className="grid gap-x-10 gap-y-1 transition-transform duration-300 ease-out hover:translate-x-1.5 motion-reduce:transform-none md:grid-cols-[180px_1fr]">
          <p className="font-medium text-blue">{row.date}</p>
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.035em]">{row.role}</h3>
            <p className="mt-2 max-w-[40rem] text-lg leading-relaxed text-muted">{row.text}</p>
          </div>
        </div>
      </motion.div>
    </li>
  )
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${TIP}`, `end ${TIP}`] })

  return (
    <section id="experience" className="wrap py-20 sm:py-28">
      <motion.h2 {...reveal()} className="h2">
        <Rich text={experience.title} />
      </motion.h2>
      <motion.p {...reveal(0.09)} className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
        {experience.note}
      </motion.p>
      <div className="relative mt-14">
        <div aria-hidden className="absolute bottom-0 left-[9px] top-2 w-0.5 bg-powder">
          <motion.div className="h-full w-full origin-top bg-blue" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        </div>
        <ol ref={listRef}>
          {experience.rows.map((row, i) => (
            <Row key={row.role} row={row} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}
