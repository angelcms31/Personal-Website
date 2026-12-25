import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { work, type Project } from '../content'
import { EASE } from '../lib/reveal'
import { Rich } from './Accent'
import ProjectVisual from './ProjectVisual'
import SmartImage from './SmartImage'

/** "View project" window. The native <dialog> keeps focus inside and handles Esc. */
export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const opener = document.activeElement
    const page = document.documentElement
    const scrollbar = window.innerWidth - page.clientWidth
    dialog.showModal()
    page.style.overflow = 'hidden'
    page.style.paddingRight = `${scrollbar}px`
    return () => {
      page.style.overflow = ''
      page.style.paddingRight = ''
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  const links = [
    { label: 'Live site', href: project.live },
    { label: 'GitHub', href: project.github },
  ].filter((link) => link.href)

  return (
    <motion.dialog
      ref={ref}
      aria-labelledby="project-title"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink/70 p-4 backdrop:bg-transparent sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative mx-auto my-[max(0px,4svh)] max-w-[880px] overflow-hidden rounded-card bg-white text-text"
        initial={{ y: 40, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <div className="aspect-[4/3] max-h-[46svh] w-full bg-mist">
          <SmartImage
            src={project.screenshot}
            alt={`Screenshot of ${project.title.replace(/<\/?i>/g, '')}`}
            label={project.screenshot}
            className="h-full w-full object-contain"
            fallback={
              <div className="mx-auto aspect-[4/3] h-full max-w-full">
                <ProjectVisual id={project.id} />
              </div>
            }
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-btn bg-white text-ink shadow-soft hover:bg-mist"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div className="p-6 sm:p-9">
          <h3 id="project-title" className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            <Rich text={project.title} />
          </h3>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">{project.text}</p>
          <ul className="mt-5 space-y-2">
            {project.details.map((detail) => (
              <li key={detail} className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-blue" />
                {detail}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-medium">{project.tech}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="btn bg-blue px-5 py-3 text-white hover:bg-blueDeep">
                {link.label}
              </a>
            ))}
            {links.length === 0 && <p className="text-muted">{work.noLinks}</p>}
          </div>
        </div>
      </motion.div>
    </motion.dialog>
  )
}
