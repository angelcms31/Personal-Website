import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { nav } from '../content'

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 860px)')
    const close = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <div className="fixed inset-x-0 top-3 z-50">
      <div className="wrap">
        <div className="relative">
          <div
            aria-hidden
            className={`absolute -inset-x-2 inset-y-0 rounded-[20px] bg-blue shadow-soft ring-1 ring-white/15 transition-opacity duration-300 min-[860px]:-inset-x-5 ${
              scrolled || open ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <nav aria-label="Main" className="relative flex h-16 items-center justify-between gap-4 text-white">
            <a href="#top" aria-label={nav.name} className="rounded-full">
              <img src="/favicon.svg" alt="" width={52} height={52} className="h-[52px] w-[52px]" />
            </a>
            <ul className="hidden items-center gap-8 min-[860px]:flex">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="py-2 font-medium decoration-yellow decoration-2 underline-offset-8 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-1">
              <a href={nav.cta.href} className="btn bg-white px-4 py-2.5 text-sm text-blue hover:bg-mist min-[860px]:px-5 min-[860px]:text-base">
                {nav.cta.label}
              </a>
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((o) => !o)}
                className="relative -mr-2 h-11 w-11 min-[860px]:hidden"
              >
                <span className={`absolute left-2.5 top-[17px] h-0.5 w-6 rounded bg-white transition-transform duration-200 ${open ? 'translate-y-1 rotate-45' : ''}`} />
                <span className={`absolute left-2.5 top-[25px] h-0.5 w-6 rounded bg-white transition-transform duration-200 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.ul
                id="mobile-menu"
                className="absolute -inset-x-2 top-[72px] rounded-[20px] bg-white p-3 shadow-soft min-[860px]:hidden"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {nav.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} onClick={() => setOpen(false)} className="block rounded-btn px-4 py-3 text-xl font-medium text-text hover:bg-mist">
                      {link.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
