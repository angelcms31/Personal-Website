import { motion, useReducedMotion } from 'motion/react'
import { whatIDo } from '../content'
import { useTilt } from '../lib/useTilt'
import { Rich } from './Accent'

type Card = (typeof whatIDo.cards)[number]

const tones = {
  blue: 'bg-blue text-white',
  powder: 'bg-powder text-text',
  navy: 'bg-navy text-white',
  mist: 'bg-mist text-text',
}

/** Where each file lands on the desk, and how it is turned while falling. */
const drops = [
  { offset: 'lg:mt-0', rotate: -7 },
  { offset: 'lg:mt-14', rotate: 6 },
  { offset: 'lg:mt-5', rotate: -5 },
  { offset: 'lg:mt-20', rotate: 8 },
]

const icons: Record<Card['icon'], string[]> = {
  web: ['M5 9h38v30H5z', 'M5 17h38', 'M12 33v-6', 'M20 33V23', 'M28 33v-8', 'M36 33V22'],
  mobile: ['M15 4h18a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z', 'M21 38h6', 'M18 13h12', 'M18 20h12', 'M18 27h7'],
  design: ['M8 38C10 20 22 9 40 9', 'M4 34h8v8H4z', 'M36 5h8v8h-8z', 'M8 12h20', 'M20 12a3 3 0 1 0 .01 0'],
  video: ['M5 10h38v28H5z', 'M5 17h38', 'M13 10l-3 7', 'M23 10l-3 7', 'M33 10l-3 7', 'M20 22.5v10l9-5z'],
}

function DrawnIcon({ name }: { name: Card['icon'] }) {
  const reduced = useReducedMotion()
  return (
    <svg aria-hidden viewBox="0 0 48 48" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {icons[name].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          variants={
            reduced
              ? undefined
              : {
                  up: { pathLength: 0, opacity: 0 },
                  landed: {
                    pathLength: 1,
                    opacity: 1,
                    transition: {
                      pathLength: { duration: 0.7, delay: 0.45 + i * 0.09, ease: 'easeInOut' },
                      opacity: { duration: 0.01, delay: 0.45 + i * 0.09 },
                    },
                  },
                }
          }
        />
      ))}
    </svg>
  )
}

function Folder({ card, index }: { card: Card; index: number }) {
  const tilt = useTilt(6)
  const { offset, rotate } = drops[index]
  return (
    <motion.li
      className={offset}
      initial="up"
      whileInView="landed"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        up: { opacity: 0, y: -90, rotate },
        landed: {
          opacity: 1,
          y: 0,
          rotate: 0,
          transition: { type: 'spring', stiffness: 170, damping: 17, delay: index * 0.09, opacity: { duration: 0.25, delay: index * 0.09 } },
        },
      }}
    >
      <motion.article {...tilt} className="group relative h-full pt-7">
        {/* Taller than it looks: the rest hides behind the card, so it can lift. */}
        <div
          aria-hidden
          className={`absolute left-0 top-0 h-20 w-[46%] rounded-t-[16px] transition-transform duration-300 ease-out group-hover:-translate-y-2.5 motion-reduce:transform-none ${tones[card.tone]}`}
        />
        <div className={`relative flex h-full min-h-[250px] flex-col rounded-card rounded-tl-none p-6 lg:min-h-[310px] ${tones[card.tone]}`}>
          <DrawnIcon name={card.icon} />
          <h3 className="mt-auto pt-8 text-2xl font-semibold tracking-[-0.035em]">{card.title}</h3>
          <p className="mt-2.5 leading-relaxed">{card.text}</p>
        </div>
      </motion.article>
    </motion.li>
  )
}

export default function WhatIDo() {
  return (
    <section id="do" className="wrap py-20 sm:py-28">
      <motion.h2
        className="h2 max-w-[15em]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Rich text={whatIDo.title} />
      </motion.h2>
      <ul className="mt-14 grid items-start gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {whatIDo.cards.map((card, i) => (
          <Folder key={card.title} card={card} index={i} />
        ))}
      </ul>
    </section>
  )
}
