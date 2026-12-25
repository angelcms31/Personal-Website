import { motion } from 'motion/react'
import { hero } from '../content'
import HeroScene from './HeroScene'
import Magnetic from './Magnetic'
import Typewriter from './Typewriter'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] as const },
})

export default function Header() {
  return (
    <header id="top" className="overflow-hidden rounded-b-header bg-blue text-white">
      <div className="wrap pb-16 pt-28 lg:pb-20 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
          <div>
            <motion.h1
              {...rise(0.05)}
              className="text-[clamp(2.6rem,5.5vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.045em]"
            >
              <span className="sr-only">{`${hero.line1} ${hero.line2} ${hero.words[0]}`}</span>
              <span aria-hidden>
                {hero.line1}
                <br />
                {hero.line2} <Typewriter words={hero.words} />
              </span>
            </motion.h1>
            <motion.p {...rise(0.15)} className="mt-6 max-w-[30rem] text-lg leading-relaxed text-mist sm:text-xl">
              {hero.sub}
            </motion.p>
            <motion.div {...rise(0.25)} className="mt-9 flex flex-wrap gap-4">
              <Magnetic href={hero.primary.href} className="btn bg-yellow px-6 py-3.5 text-lg text-ink hover:bg-[#ffdc69]">
                {hero.primary.label}
              </Magnetic>
              <Magnetic
                href={hero.secondary.href}
                className="btn px-6 py-3.5 text-lg text-white ring-2 ring-inset ring-white/70 hover:bg-white/10"
              >
                {hero.secondary.label}
              </Magnetic>
            </motion.div>
          </div>
          <HeroScene />
        </div>
      </div>
    </header>
  )
}
