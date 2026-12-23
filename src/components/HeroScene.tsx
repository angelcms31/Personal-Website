import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { hero, heroCode } from '../content'
import SmartImage from './SmartImage'

const EASE = [0.2, 0.8, 0.2, 1] as const
const CLICK_AT = 1.75 // seconds after load, when the cursor reaches the frame
const CODE_AT = 0.9
const CHAR_STEP = 0.035

const codeColor = {
  keyword: 'text-sky',
  name: 'text-white',
  key: 'text-powder',
  string: 'text-yellow',
  plain: 'text-white/80',
}

const tracks = [
  [['bg-blue', 5], ['bg-sky', 3], ['bg-yellow', 4]],
  [['bg-powder', 3], ['bg-navy', 6], ['bg-sky', 2]],
] as const

/** Mouse position from -1 to 1, smoothed. Stays at 0 on touch and reduced motion. */
function usePointer(reduced: boolean) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover)').matches) return
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, x, y])
  const spring = { stiffness: 80, damping: 20 }
  return { x: useSpring(x, spring), y: useSpring(y, spring) }
}

function useDepth(pointer: { x: MotionValue<number>; y: MotionValue<number> }, depth: number) {
  return {
    x: useTransform(pointer.x, (v) => v * depth),
    y: useTransform(pointer.y, (v) => v * depth),
  }
}

function CodeCard() {
  let index = 0
  return (
    <pre className="scene-code bg-ink shadow-soft">
      {heroCode.map((line, l) => (
        <div key={l}>
          {line.map(([text, role], t) => (
            <span key={t} className={codeColor[role]}>
              {[...text].map((char, c) => (
                <span key={c} className="code-char" style={{ animationDelay: `${CODE_AT + index++ * CHAR_STEP}s` }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </pre>
  )
}

function VideoCard() {
  return (
    <div className="scene-video bg-white shadow-soft">
      <div className="relative">
        {tracks.map((clips, t) => (
          <div key={t} className="scene-track">
            {clips.map(([color, size], c) => (
              <div key={c} className={`scene-clip ${color}`} style={{ flexGrow: size }} />
            ))}
          </div>
        ))}
        <div className="playhead absolute -inset-y-1.5 inset-x-0">
          <div className="absolute inset-y-0 left-0 w-0.5 bg-ink ring-1 ring-white">
            <div className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-full bg-ink ring-1 ring-white" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CursorTag({ label }: { label: string }) {
  return (
    <>
      <svg viewBox="0 0 24 24" className="block w-full drop-shadow-md">
        <path d="M3 2.5l17.5 7.2-7.6 2.9-3.2 7.7z" fill="#ffd23f" stroke="#071645" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="scene-tag bg-yellow font-semibold leading-none text-ink shadow-md">{label}</span>
    </>
  )
}

export default function HeroScene() {
  const reduced = useReducedMotion() ?? false
  const pointer = usePointer(reduced)
  const frameDepth = useDepth(pointer, 5)
  const codeDepth = useDepth(pointer, -12)
  const videoDepth = useDepth(pointer, 18)

  const cardIn = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  })

  return (
    <div className="scene relative mx-auto w-full max-w-[560px]">
      <div className="scene-board">
        <motion.div className="absolute inset-0" style={frameDepth}>
          <motion.div
            className="scene-frame"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            <SmartImage {...hero.portrait} eager className="h-full w-full bg-sky object-cover object-top" />
            <div aria-hidden className="absolute inset-0 border-[3px] border-white" />
            {['-left-1.5 -top-1.5', '-right-1.5 -top-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map((corner) => (
              <motion.span
                key={corner}
                aria-hidden
                className={`absolute h-3.5 w-3.5 border-2 border-blue bg-white ${corner}`}
                animate={reduced ? undefined : { scale: [1, 1.8, 1] }}
                transition={{ duration: 0.5, delay: CLICK_AT + 0.05 }}
              />
            ))}
          </motion.div>
        </motion.div>

        <motion.div aria-hidden className="absolute inset-0" style={codeDepth}>
          <motion.div className="absolute inset-0" {...cardIn(0.45)}>
            <CodeCard />
          </motion.div>
        </motion.div>

        <motion.div aria-hidden className="absolute inset-0" style={videoDepth}>
          <motion.div className="absolute inset-0" {...cardIn(0.6)}>
            <VideoCard />
          </motion.div>
        </motion.div>

        {/* Glide in, then click, then drift. One wrapper per movement. */}
        <motion.div
          aria-hidden
          className="scene-cursor"
          initial={{ opacity: 0, x: 200, y: 90 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.95, delay: CLICK_AT - 0.95, ease: 'easeInOut' }}
        >
          <motion.div
            className="origin-top-left"
            animate={reduced ? undefined : { scale: [1, 0.8, 1] }}
            transition={{ duration: 0.3, delay: CLICK_AT }}
          >
            <motion.div
              animate={reduced ? undefined : { x: [0, 14, 4, -10, 0], y: [0, 12, 26, 10, 0] }}
              transition={{ duration: 9, delay: CLICK_AT + 0.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <CursorTag label={hero.cursor} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
