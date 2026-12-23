import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { brand, nav } from '../content'
import SmartImage from './SmartImage'

/** The section crossing the middle of the screen is the active one. */
function useActiveSection() {
  const [active, setActive] = useState(nav.links[0].id)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const { id } of nav.links) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export default function Navbar() {
  const reduced = useReducedMotion()
  const active = useActiveSection()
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
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  const ottermart = (className: string) => (
    <a
      href={nav.ottermart.href}
      target="_blank"
      rel="noreferrer"
      className={`btn border-pale/60 text-white hover:bg-white/10 ${className}`}
    >
      {nav.ottermart.label}
    </a>
  )
  const cta = (className: string) => (
    <a
      href={nav.cta.href}
      onClick={() => setOpen(false)}
      className={`btn border-white bg-white text-night hover:shadow-glow ${className}`}
    >
      {nav.cta.label}
    </a>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-white/10 bg-night/75 backdrop-blur-lg transition-opacity duration-300 ${
          scrolled || open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" aria-label={`${brand.name}, home`} className="flex shrink-0 items-center gap-3">
          <SmartImage src={brand.logo} alt="" label="LOGO" eager className="h-10" placeholderClassName="w-12" />
          <SmartImage src={brand.wordmark} alt="" label="WORDMARK" eager className="h-7" placeholderClassName="w-24" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative block py-2 text-sm transition-colors ${
                    active === id ? 'text-white' : 'text-pale hover:text-white'
                  }`}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-glow shadow-glow"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {ottermart('px-5 py-2 text-sm')}
          {cta('px-5 py-2 text-sm')}
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="relative h-11 w-11 lg:hidden"
        >
          <span
            className={`absolute left-2.5 top-[17px] h-0.5 w-6 bg-white transition-transform duration-200 ${open ? 'translate-y-1 rotate-45' : ''}`}
          />
          <span
            className={`absolute left-2.5 top-[25px] h-0.5 w-6 bg-white transition-transform duration-200 ${open ? '-translate-y-1 -rotate-45' : ''}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="relative border-b border-white/10 bg-night px-5 pb-7 pt-2 lg:hidden"
            initial={{ opacity: 0, y: reduced ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile">
              <ul>
                {nav.links.map(({ id, label }) => (
                  <li key={id} className="border-b border-white/10">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`block py-3.5 font-display text-xl ${active === id ? 'text-white' : 'text-pale'}`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {ottermart('py-3 text-sm')}
              {cta('py-3 text-sm')}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
