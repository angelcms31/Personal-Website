import { useRef, useState, useSyncExternalStore, type FocusEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { work, type Project } from '../content'
import { reveal } from '../lib/reveal'
import { useTilt } from '../lib/useTilt'
import { Rich } from './Accent'
import ProjectDialog from './ProjectDialog'
import ProjectVisual from './ProjectVisual'

/** On big screens the panels are a deck: each one stays pinned under the nav
    while the next slides over it. Elsewhere they are a plain stack. */
const DECK_QUERY = '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'
const DECK_TOP = 88 // px, just below the nav
const PANEL_HEIGHT = 460 // px
const deckMedia = window.matchMedia(DECK_QUERY)

function useDeck() {
  return useSyncExternalStore(
    (notify) => {
      deckMedia.addEventListener('change', notify)
      return () => deckMedia.removeEventListener('change', notify)
    },
    () => deckMedia.matches,
  )
}

const tones = {
  mist: { panel: 'bg-mist text-text', button: 'bg-blue text-white hover:bg-blueDeep' },
  powder: { panel: 'bg-powder text-text', button: 'bg-blue text-white hover:bg-blueDeep' },
  sky: { panel: 'bg-sky text-ink', button: 'bg-ink text-white hover:bg-navy' },
  blue: { panel: 'bg-blue text-white', button: 'bg-yellow text-ink hover:bg-[#ffdc69]' },
  navy: { panel: 'bg-navy text-white', button: 'bg-yellow text-ink hover:bg-[#ffdc69]' },
}

type PanelProps = {
  project: Project
  index: number
  deck: boolean
  progress: MotionValue<number>
  onOpen: () => void
}

function Panel({ project, index, deck, progress, onOpen }: PanelProps) {
  const tilt = useTilt(5)
  const tone = tones[project.tone]
  const steps = work.projects.length - 1
  const last = index === steps

  // The next panel covers this one between these two points of the deck's scroll.
  const range = [index / steps, (index + 1) / steps]
  const scale = useTransform(progress, range, [1, 0.96])
  const dim = useTransform(progress, range, [0, 0.35])
  const covers = deck && !last

  // A pinned panel can be hidden behind later ones, so bring it back on Tab.
  const showOnFocus = (e: FocusEvent<HTMLLIElement>) => {
    const list = e.currentTarget.parentElement
    if (!deck || !list || !e.target.matches(':focus-visible')) return
    const top = list.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top - DECK_TOP + index * PANEL_HEIGHT })
  }

  return (
    <li
      className={deck ? 'sticky' : `relative ${index ? '-mt-9' : ''}`}
      style={deck ? { top: DECK_TOP, height: PANEL_HEIGHT } : undefined}
      onFocus={showOnFocus}
    >
      <motion.article
        // Runs 36px under the next panel, so its round corners show this color.
        className={`relative flex origin-top items-center overflow-hidden rounded-t-panel ${covers ? 'h-[calc(100%+36px)] pb-9' : 'h-full'} ${tone.panel}`}
        style={{ scale: covers ? scale : 1 }}
      >
        <div className={`wrap grid items-center gap-8 md:grid-cols-2 lg:gap-16 ${deck ? '' : `pt-10 ${last ? 'pb-10' : 'pb-[76px]'}`}`}>
          <motion.div {...reveal()}>
            <h3 className="text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-[-0.045em]">
              <Rich text={project.title} />
            </h3>
            <p className="mt-4 max-w-[30rem] text-lg leading-relaxed">{project.text}</p>
            <p className="mt-3 font-medium">{project.tech}</p>
            <button type="button" onClick={onOpen} className={`btn mt-6 px-5 py-3 ${tone.button}`}>
              {work.view}
              <span className="sr-only">: {project.title.replace(/<\/?i>/g, '')}</span>
            </button>
          </motion.div>
          <motion.div {...reveal(0.09)}>
            <motion.div
              {...tilt}
              className="mx-auto aspect-[4/3] md:mr-0 w-full max-w-[480px] overflow-hidden rounded-card bg-white shadow-soft"
            >
              <ProjectVisual id={project.id} />
            </motion.div>
          </motion.div>
        </div>
        {covers && <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-ink" style={{ opacity: dim }} />}
      </motion.article>
    </li>
  )
}

export default function Work() {
  const deck = useDeck()
  const listRef = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${DECK_TOP}px`, `end ${DECK_TOP + PANEL_HEIGHT}px`] })
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="work">
      <div className="wrap flex flex-col gap-5 pb-14 lg:flex-row lg:items-end lg:justify-between">
        <motion.h2 {...reveal()} className="h2">
          <Rich text={work.title} />
        </motion.h2>
        <motion.p {...reveal(0.09)} className="max-w-[24rem] text-lg leading-relaxed text-muted">
          {work.note}
        </motion.p>
      </div>

      <ul ref={listRef} className="relative">
        {work.projects.map((project, i) => (
          <Panel key={project.id} project={project} index={i} deck={deck} progress={scrollYProgress} onOpen={() => setOpen(project)} />
        ))}
      </ul>

      <div className="relative bg-navy text-white">
        <ul className="wrap grid gap-8 pb-16 md:grid-cols-3 md:pb-20">
          {work.more.map((item, i) => (
            <motion.li key={item.title} {...reveal(i * 0.08)} className="border-t border-white/30 pt-6">
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-powder">{item.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open && <ProjectDialog key={open.id} project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}
