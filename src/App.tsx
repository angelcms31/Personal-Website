import { MotionConfig, useReducedMotion } from 'motion/react'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Header from './components/Header'
import Nav from './components/Nav'
import Skills from './components/Skills'
import WhatIDo from './components/WhatIDo'
import Work from './components/Work'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll(!useReducedMotion())

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <Header />
      <main>
        <WhatIDo />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </MotionConfig>
  )
}
