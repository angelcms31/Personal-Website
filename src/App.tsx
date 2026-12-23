import { useCallback, useState } from 'react'
import { LayoutGroup, useReducedMotion } from 'motion/react'
import BootLoader from './components/BootLoader'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import PreviewStubs from './components/PreviewStubs'
import { useSmoothScroll } from './lib/useSmoothScroll'

const BOOT_KEY = 'oss-booted'

function hasBooted() {
  try {
    return sessionStorage.getItem(BOOT_KEY) === '1'
  } catch {
    return false
  }
}

export default function App() {
  const reduced = useReducedMotion() ?? false
  const [skipLoader] = useState(() => reduced || hasBooted())
  const [booted, setBooted] = useState(skipLoader)

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_KEY, '1')
    } catch {
      // Storage can be blocked; the loader simply plays again next time.
    }
    setBooted(true)
  }, [])

  useSmoothScroll(!reduced && booted)

  return (
    <LayoutGroup>
      <BootLoader active={!booted} onDone={finishBoot} />
      <Cursor />
      <Navbar />
      <main>
        <Hero ready={booted} fromLoader={!skipLoader} />
        <PreviewStubs />
      </main>
    </LayoutGroup>
  )
}
