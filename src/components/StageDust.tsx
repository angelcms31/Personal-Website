import { useEffect, useRef } from 'react'

type Mote = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number }

/** Slow dust drifting up inside the light cone. Pauses while off screen. */
export default function StageDust({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let frame = 0
    let last = 0
    let motes: Mote[] = []

    // x runs from -1 to 1 across the cone, y from 0 (bar) to 1 (top).
    const spawn = (y = Math.random()): Mote => ({
      x: Math.random() * 2 - 1,
      y,
      r: 0.6 + Math.random() * 1.5,
      vy: 0.012 + Math.random() * 0.028,
      sway: 4 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.6,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 640 ? 36 : 80
      motes = Array.from({ length: count }, (_, i) => motes[i] ?? spawn())
    }

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#cfe0ff'
      motes.forEach((m, i) => {
        m.y += m.vy * dt
        if (m.y > 1) motes[i] = m = spawn(0)
        const half = w * (0.3 + 0.2 * m.y)
        const x = w / 2 + m.x * half + Math.sin(now / 2600 + m.phase) * m.sway
        const edge = 1 - Math.abs(m.x) ** 3
        ctx.globalAlpha = m.a * edge * Math.min(m.y * 12, 1) * (1 - m.y)
        ctx.beginPath()
        ctx.arc(x, h * (1 - m.y), m.r, 0, Math.PI * 2)
        ctx.fill()
      })
      frame = requestAnimationFrame(draw)
    }

    resize()
    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className} />
}
