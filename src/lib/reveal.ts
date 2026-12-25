/** Shared "rise in once" reveal for headings and text. */
export const EASE = [0.2, 0.8, 0.2, 1] as const

export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: EASE },
})
