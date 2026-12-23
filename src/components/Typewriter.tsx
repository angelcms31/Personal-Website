import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Underline } from './Accent'

const TYPE_MS = 90
const DELETE_MS = 45
const CYCLE_MS = 3000

/** Types the first word once, then moves to the next word every 3 seconds.
    The widest word reserves the space, so nothing around it moves. */
export default function Typewriter({ words }: { words: string[] }) {
  const reduced = useReducedMotion()
  const [text, setText] = useState('')
  const widest = words.reduce((a, b) => (b.length > a.length ? b : a))

  useEffect(() => {
    if (reduced) return
    let timer: ReturnType<typeof setTimeout>
    let word = 0
    let shown = 0
    let deleting = false
    let cycleStart = 0

    const step = () => {
      const now = performance.now()
      if (deleting) {
        shown--
        if (shown === 0) {
          deleting = false
          word = (word + 1) % words.length
        }
      } else {
        shown++
      }
      setText(words[word].slice(0, shown))

      if (!deleting && shown === words[word].length) {
        deleting = true
        const wait = Math.max(cycleStart + CYCLE_MS - now, 800)
        cycleStart = now + wait
        timer = setTimeout(step, wait)
      } else {
        timer = setTimeout(step, deleting ? DELETE_MS : TYPE_MS)
      }
    }
    timer = setTimeout(() => {
      cycleStart = performance.now()
      step()
    }, 600)
    return () => clearTimeout(timer)
  }, [reduced, words])

  return (
    <span className="inline-grid whitespace-nowrap font-accent text-[1.08em] font-normal italic leading-none tracking-[-0.02em]">
      <span className="invisible col-start-1 row-start-1 pr-[0.12em]">{widest}</span>
      <span className="col-start-1 row-start-1 text-left">
        <span className="relative isolate inline-block">
          {reduced ? words[0] : text || '\u200b'}
          <Underline delay={1.1} />
        </span>
        <span className="caret ml-[0.05em] inline-block h-[0.78em] w-[0.055em] translate-y-[0.08em] rounded-sm bg-yellow" />
      </span>
    </span>
  )
}
