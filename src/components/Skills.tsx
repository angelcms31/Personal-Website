import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { skills } from '../content'
import { EASE, reveal } from '../lib/reveal'
import { Rich } from './Accent'

/** The CV button, or a plain note while the PDF is not in the project yet. */
function CvButton() {
  const [missing, setMissing] = useState(false)
  useEffect(() => {
    fetch(skills.cv.href, { method: 'HEAD' })
      .then((res) => setMissing(!res.ok || !res.headers.get('content-type')?.includes('pdf')))
      .catch(() => {}) // offline: keep the link
  }, [])

  if (missing) {
    return <p className="btn mt-10 self-start px-6 py-3.5 text-lg ring-2 ring-inset ring-white/60">{skills.cv.missing}</p>
  }
  return (
    <a href={skills.cv.href} download className="btn mt-10 self-start bg-yellow px-6 py-3.5 text-lg text-ink hover:bg-[#ffdc69]">
      {skills.cv.label}
    </a>
  )
}

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="wrap grid gap-6 pb-20 sm:pb-28 lg:grid-cols-[1.25fr_1fr]">
      <motion.div {...reveal()} className="rounded-card bg-mist p-6 sm:p-10">
        <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          <Rich text={skills.toolsTitle} />
        </h2>
        {skills.groups.map((group) => (
          <div key={group.name} className="mt-8">
            <h3 className="font-semibold">{group.name}</h3>
            <motion.ul
              className="mt-3 flex flex-wrap gap-2.5"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ staggerChildren: 0.06 }}
            >
              {group.tools.map((tool) => (
                <motion.li
                  key={tool}
                  className="rounded-btn bg-white px-4 py-2 font-medium"
                  variants={{ hidden: { opacity: 0, scale: 0.7 }, shown: { opacity: 1, scale: 1 } }}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  {tool}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </motion.div>

      <motion.div {...reveal(0.09)} className="flex flex-col overflow-hidden rounded-card bg-blue p-6 text-white sm:p-10">
        <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          <Rich text={skills.awardsTitle} />
        </h2>
        <motion.ul className="mb-auto mt-8" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.09, delayChildren: 0.15 }}>
          {skills.awards.map((award) => (
            <motion.li
              key={award.title}
              className="border-t border-white/30 py-5"
              variants={{ hidden: { opacity: 0, x: 60 }, shown: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{award.title}</h3>
              <p className="mt-1 text-mist">{award.detail}</p>
            </motion.li>
          ))}
        </motion.ul>
        <CvButton />
      </motion.div>
    </section>
  )
}
