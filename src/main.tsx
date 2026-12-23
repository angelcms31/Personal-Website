import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

/** Wait briefly for the fonts, so text does not jump when they arrive. */
const fonts = Promise.all([
  document.fonts.load('400 1em Onest'),
  document.fonts.load('600 1em Onest'),
  document.fonts.load('italic 400 1em "Instrument Serif"'),
]).catch(() => {})
const timeout = new Promise((resolve) => setTimeout(resolve, 1000))

Promise.race([fonts, timeout]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
