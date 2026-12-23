import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { loader } from '../content'

// Adds up to 0.95s, which leaves room for render time inside the 1.2s budget.
const PRESS_MS = 320
const LOAD_MS = 400
const FADE_MS = 230

type Props = { active: boolean; onDone: () => void }

export default function BootLoader({ active, onDone }: Props) {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!active) return
    const press = setTimeout(() => setLoading(true), PRESS_MS)
    const done = setTimeout(onDone, PRESS_MS + LOAD_MS)
    return () => {
      clearTimeout(press)
      clearTimeout(done)
    }
  }, [active, onDone])

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            key="boot"
            aria-hidden
            className="fixed inset-0 z-[90] bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: FADE_MS / 1000 }}
          >
            <p
              className={`absolute inset-x-0 top-1/2 -translate-y-14 text-center font-arcade ${
                loading ? 'text-[10px] text-pale' : 'animate-blink text-lg text-white sm:text-2xl'
              }`}
            >
              {loading ? loader.loading : loader.press}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outside AnimatePresence so it unmounts at once and hands its box to
          the hero's light bar, which has the same layoutId. */}
      {active && loading && (
        <div aria-hidden className="fixed inset-x-0 top-1/2 z-[91] flex justify-center">
          <motion.div layoutId="light-bar" className="h-1 w-64 overflow-hidden bg-white/20" style={{ borderRadius: 4 }}>
            <motion.div
              className="h-full w-full bg-white"
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: (LOAD_MS - 60) / 1000, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      )}
    </>
  )
}
