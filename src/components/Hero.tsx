import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, animate } from 'motion/react'
import { hero } from '../content'
import StageDust from './StageDust'

const EASE = [0.2, 0.8, 0.2, 1] as const
const LETTER_START = 0.25
const LETTER_STEP = 0.03
const LETTER_TIME = 0.6
const MAX_TILT = 4

const letterCount = (hero.title.line1 + hero.title.line2 + hero.title.accent).replace(/ /g, '').length
const SWEEP_AT = LETTER_START + letterCount * LETTER_STEP + LETTER_TIME * 0.6

type Phase = { ready: boolean; reduced: boolean }

/** Letters rise out of a mask. Words stay unbroken. */
function Letters({ text, from, ready, reduced }: Phase & { text: string; from: number }) {
  let index = from
  return text.split(' ').map((word, w) => (
    <span key={w} className="inline-block whitespace-nowrap">
      {w > 0 && <span>&nbsp;</span>}
      {[...word].map((char) => {
        const i = index++
        return (
          <motion.span
            key={i}
            className="inline-block"
            initial={reduced ? false : { y: '115%' }}
            animate={{ y: ready ? '0%' : '115%' }}
            transition={{ duration: LETTER_TIME, delay: LETTER_START + i * LETTER_STEP, ease: EASE }}
          >
            {char}
          </motion.span>
        )
      })}
    </span>
  ))
}

/** A bright copy of the word seen through a soft slit. The slit slides one way
    and the copy slides back, so only transforms are animated. */
function Sweep({ text, ready }: { text: string; ready: boolean }) {
  const slit = useMotionValue(-100)
  const x = useTransform(slit, (v) => `${v}%`)
  const counter = useTransform(slit, (v) => `${-v}%`)

  useEffect(() => {
    if (!ready) return
    const controls = animate(slit, 100, { delay: SWEEP_AT, duration: 0.75, ease: 'easeInOut' })
    return () => controls.stop()
  }, [ready, slit])

  return (
    <motion.span className="sweep-slit absolute inset-0 overflow-hidden" style={{ x }}>
      <motion.span className="sweep-copy absolute inset-0" style={{ x: counter }}>
        {text}
      </motion.span>
    </motion.span>
  )
}

function Stage({ ready, reduced, fromLoader }: Phase & { fromLoader: boolean }) {
  const pointer = useMotionValue(0)
  const tilt = useSpring(pointer, { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover)').matches) return
    const move = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth - 0.5) * 2 * MAX_TILT)
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointer, reduced])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[104px] top-0 flex items-end justify-center">
      <motion.div
        className="absolute bottom-0 h-full w-[150vw] origin-bottom sm:w-[min(112vw,1500px)]"
        style={{ rotate: tilt }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0 }}
          animate={ready ? { opacity: reduced ? 1 : [0, 0.5, 0.15, 0.8, 0.55, 1] } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.3 }}
        >
          <div className="cone absolute inset-0">
            <div className="cone-shape absolute inset-0" />
          </div>
          {!reduced && <StageDust className="absolute inset-0 h-full w-full" />}
        </motion.div>
      </motion.div>

      {ready && (
        <motion.div
          layoutId={reduced ? undefined : 'light-bar'}
          className="relative h-1 w-[78vw] max-w-[940px] bg-white shadow-bar"
          style={{ borderRadius: 4 }}
          initial={reduced || fromLoader ? false : { scaleX: 0, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { scaleX: 1, opacity: [1, 0.35, 1, 0.55, 1] }}
          transition={{
            layout: { duration: 0.6, ease: EASE },
            scaleX: { duration: 0.6, ease: EASE },
            opacity: { duration: 0.7, times: [0, 0.45, 0.6, 0.75, 1] },
          }}
        />
      )}
    </div>
  )
}

export default function Hero({ ready, fromLoader }: { ready: boolean; fromLoader: boolean }) {
  const reduced = useReducedMotion() ?? false
  const { line1, line2, accent } = hero.title
  const line2From = line1.replace(/ /g, '').length
  const accentFrom = line2From + line2.replace(/ /g, '').length

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 18 },
    transition: { duration: reduced ? 0.3 : 0.6, delay: reduced ? 0 : delay, ease: EASE },
  })

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col items-center overflow-hidden px-4 pb-[104px] pt-[72px] text-center"
    >
      <div className="absolute inset-0 -z-10">
        <Stage ready={ready} reduced={reduced} fromLoader={fromLoader} />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-[min(3rem,3svh)]">
        <motion.p {...rise(0.1)} className="font-arcade text-[8px] leading-relaxed text-pale sm:text-[10px]">
          {hero.eyebrow}
        </motion.p>

        <motion.p
          {...rise(0.18)}
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-glow/60 bg-deep/80 px-4 py-2 text-xs text-white sm:text-sm"
        >
          <span className="relative h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-ice motion-safe:animate-ping2" />
            <span className="absolute inset-0 rounded-full bg-ice" />
          </span>
          {hero.live}
        </motion.p>

        <h1 className="hero-title mt-[min(2rem,3svh)] font-display font-bold">
          <span className="sr-only">{`${line1} ${line2} ${accent}`}</span>
          <span aria-hidden className="title-mask block">
            <Letters text={line1} from={0} ready={ready} reduced={reduced} />
          </span>
          <span aria-hidden className="title-mask block">
            <Letters text={line2} from={line2From} ready={ready} reduced={reduced} />
            &nbsp;
            <span className="relative inline-block text-pale">
              <Letters text={accent} from={accentFrom} ready={ready} reduced={reduced} />
              {!reduced && <Sweep text={accent} ready={ready} />}
            </span>
          </span>
        </h1>

        <motion.p {...rise(0.95)} className="mt-[min(1.5rem,2.5svh)] max-w-[38rem] text-base leading-relaxed text-pale sm:text-lg">
          {hero.sub}
        </motion.p>

        <motion.div {...rise(1.05)} className="mt-[min(2.25rem,3.5svh)] flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={hero.primary.href}
            className="btn w-full max-w-[17rem] border-glow bg-deep px-8 py-3.5 text-white hover:shadow-glow sm:w-auto"
          >
            {hero.primary.label}
          </a>
          <a
            href={hero.secondary.href}
            className="btn w-full max-w-[17rem] border-pale/70 px-8 py-3.5 text-white hover:bg-white/10 sm:w-auto"
          >
            {hero.secondary.label}
          </a>
        </motion.div>
      </div>

      <motion.a
        {...rise(1.35)}
        href="#about"
        className="absolute bottom-6 flex flex-col items-center gap-2 px-4 py-2 font-arcade text-[9px] text-pale hover:text-white"
      >
        {hero.scroll}
        <svg
          aria-hidden
          viewBox="0 0 20 12"
          className="h-3 w-5 motion-safe:animate-bob"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M2 2l8 8 8-8" />
        </svg>
      </motion.a>
    </section>
  )
}
