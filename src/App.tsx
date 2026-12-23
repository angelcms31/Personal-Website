import { MotionConfig, useReducedMotion } from 'motion/react'
import Header from './components/Header'
import Nav from './components/Nav'
import PreviewStubs from './components/PreviewStubs'
import WhatIDo from './components/WhatIDo'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll(!useReducedMotion())

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <Header />
      <main>
        <WhatIDo />
        <PreviewStubs />
      </main>
    </MotionConfig>
  )
}
