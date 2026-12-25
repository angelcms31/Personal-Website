import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { contact, hero } from '../content'
import { EASE, reveal } from '../lib/reveal'
import { Rich } from './Accent'
import { CursorTag } from './HeroScene'

// Words, with an accent phrase like <i>in mind?</i> kept in one piece.
const words = contact.title.match(/<i>.*?<\/i>|\S+/g) ?? []

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  // The link still opens the mail app; copying is an extra for people without one.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <footer id="contact" className="overflow-hidden rounded-t-header bg-blue text-white">
      <div className="wrap pb-8 pt-16 sm:pt-20">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <div>
            <motion.h2
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.045em]"
              initial="down"
              whileInView="up"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ staggerChildren: 0.09 }}
            >
              {words.map((word, i) => (
                <span key={i}>
                  {i > 0 && ' '}
                  <span className="-mx-[0.06em] -my-[0.18em] inline-block overflow-hidden px-[0.06em] py-[0.18em] align-bottom">
                    <motion.span
                      className="inline-block"
                      variants={{ down: { y: '125%' }, up: { y: '0%' } }}
                      transition={{ duration: 0.8, ease: EASE }}
                    >
                      <Rich text={word} />
                    </motion.span>
                  </span>
                </span>
              ))}
            </motion.h2>
            <motion.p {...reveal(0.2)} className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mist">
              {contact.sub}
            </motion.p>
          </div>

          <motion.div {...reveal(0.28)} className="relative mt-8 inline-block shrink-0 lg:mt-0">
            <a
              href={`mailto:${contact.email}`}
              onClick={copy}
              className="btn bg-yellow px-6 py-4 text-lg text-ink hover:bg-[#ffdc69] sm:px-7 sm:text-xl"
            >
              {contact.email}
            </a>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-[56%] top-[80%] z-10 w-[30px]"
              style={{ '--u': '1px' } as CSSProperties}
              initial="away"
              whileInView="here"
              viewport={{ once: true }}
            >
              {/* Moves inside a still parent, so it is noticed even when it starts off screen. */}
              <motion.div
                variants={{ away: { opacity: 0, x: 220, y: 90 }, here: { opacity: 1, x: 0, y: 0 } }}
                transition={{ duration: 1, delay: 0.7, ease: 'easeInOut' }}
              >
                <CursorTag label={hero.cursor} />
              </motion.div>
            </motion.div>
            <div role="status" className="absolute left-0 top-full mt-3">
              <AnimatePresence>
                {copied && (
                  <motion.p
                    className="rounded-btn bg-ink px-4 py-2 font-medium text-white shadow-soft"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {contact.copied}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <ul className="mt-20 flex flex-col gap-2 border-t border-white/30 pt-7 text-mist sm:flex-row sm:justify-between">
          {contact.footer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
