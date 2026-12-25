import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/** Hand-drawn yellow line that draws itself once, under its parent. */
export function Underline({ delay = 0.25 }: { delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className="absolute -bottom-[0.1em] left-0 -z-10 h-[0.17em] w-full overflow-visible"
    >
      <motion.path
        d="M1.5 6.5C18 2.5 38 2 55 4.2S84 7.4 98.5 3.4"
        fill="none"
        stroke="#ffd23f"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ pathLength: { duration: 0.7, delay, ease: 'easeInOut' }, opacity: { duration: 0.01, delay } }}
      />
    </svg>
  )
}

export function Accent({ children }: { children: ReactNode }) {
  return (
    <em className="relative isolate ml-[0.04em] inline-block whitespace-nowrap font-accent text-[1.08em] font-normal italic leading-none tracking-[-0.02em]">
      {children}
      <Underline />
    </em>
  )
}

/** Turns "Selected <i>work</i>" into text with accent words. */
export function Rich({ text }: { text: string }) {
  return text
    .split(/<i>(.*?)<\/i>/)
    .map((part, i) => (i % 2 ? <Accent key={i}>{part}</Accent> : <span key={i}>{part}</span>))
}
