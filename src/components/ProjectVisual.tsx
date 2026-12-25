import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import type { ProjectId } from '../content'
import { useTicker } from '../lib/useTicker'

/* Sample illustrations, all drawn on a 480 x 360 board. */

const svgProps = { viewBox: '0 0 480 360', className: 'block h-full w-full font-sans' }

// ---------- Dental: before/after slider ----------

const toothColors = ['#7db0fc', '#ffd23f', '#bcd6ff', '#3f74f0']

const teeth = Array.from({ length: 28 }, (_, i) => {
  const upper = i < 14
  const t = ((i % 14) - 6.5) / 6.5 // -1 at the left end, 1 at the right end
  const width = 19 + Math.abs(t) * 7
  return {
    x: 240 + t * 182,
    y: (upper ? 176 : 184) - t * t * 44,
    turn: t * (upper ? 16 : -16),
    flip: upper ? -1 : 1,
    width,
    color: toothColors[(i * 3 + (upper ? 0 : 1)) % toothColors.length],
  }
})

function Teeth({ segmented }: { segmented: boolean }) {
  return (
    <svg {...svgProps} aria-hidden>
      <rect width="480" height="360" fill={segmented ? '#0a1f66' : '#0b0f1a'} />
      <path
        d="M22 92C60 210 60 300 240 316S420 210 458 92C420 40 330 34 240 40S60 40 22 92z"
        fill={segmented ? '#12309a' : '#39404f'}
        opacity="0.55"
      />
      {teeth.map((tooth, i) => {
        const w = tooth.width
        return (
          <g key={i} transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.turn}) scale(1 ${tooth.flip})`}>
            <path
              d={`M${-w / 2} 6Q${-w / 2} 0 ${-w / 4} 1Q0 5 ${w / 4} 1Q${w / 2} 0 ${w / 2} 6L${w / 2.3} 30Q${w / 3} 66 ${w / 6} 68Q0 44 ${-w / 6} 68Q${-w / 3} 66 ${-w / 2.3} 30z`}
              fill={segmented ? tooth.color : '#d5dae3'}
              fillOpacity={segmented ? 0.92 : 0.62}
              stroke={segmented ? '#ffffff' : '#f3f5f9'}
              strokeOpacity={segmented ? 1 : 0.5}
              strokeWidth={segmented ? 1.6 : 1}
            />
          </g>
        )
      })}
    </svg>
  )
}

function Dental() {
  const [split, setSplit] = useState(50)
  return (
    <div className="relative h-full w-full select-none">
      <Teeth segmented={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
        <Teeth segmented />
      </div>
      <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-sm font-medium text-ink">Original</span>
      <span className="absolute right-3 top-3 rounded-md bg-yellow px-2.5 py-1 text-sm font-medium text-ink">Segmented</span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Compare the original and segmented dental image"
        aria-valuetext={`${split}% original`}
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-yellow"
        style={{ left: `${split}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-soft">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#1d4ed8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  )
}

// ---------- NBI queue: now serving ----------

const ticket = (n: number) => String(24 + (n % 60)).padStart(3, '0')

function Queue() {
  const ref = useRef<SVGSVGElement>(null)
  const now = useTicker(ref, 3200)
  const clip = useId()
  const spring = { type: 'spring', stiffness: 220, damping: 26 } as const
  return (
    <svg ref={ref} {...svgProps} role="img" aria-label="Sample queue screen with the number now serving and the waiting list">
      <defs>
        <clipPath id={`${clip}now`}>
          <rect x="24" y="110" width="248" height="130" />
        </clipPath>
        <clipPath id={`${clip}list`}>
          <rect x="296" y="70" width="184" height="290" />
        </clipPath>
      </defs>
      <rect width="480" height="360" fill="#ffffff" />
      <rect width="296" height="360" fill="#1d4ed8" />
      <text x="32" y="88" fill="#e4eefe" fontSize="22" fontWeight="500">
        Now serving
      </text>
      <g clipPath={`url(#${clip}now)`}>
        <AnimatePresence initial={false}>
          <motion.text
            key={now}
            x="28"
            y="216"
            fill="#ffffff"
            fontSize="120"
            fontWeight="700"
            letterSpacing="-4"
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -110, opacity: 0 }}
            transition={spring}
          >
            {ticket(now)}
          </motion.text>
        </AnimatePresence>
      </g>
      <rect x="32" y="266" width="150" height="42" rx="10" fill="#ffd23f" />
      <text x="107" y="293" textAnchor="middle" fill="#071645" fontSize="18" fontWeight="600">
        Counter 1
      </text>
      <text x="320" y="52" fill="#3c4c80" fontSize="18" fontWeight="500">
        Waiting
      </text>
      <g clipPath={`url(#${clip}list)`}>
        <AnimatePresence initial={false}>
          {[1, 2, 3, 4].map((place) => (
            <motion.g
              key={now + place}
              initial={{ y: 4 * 70, opacity: 0 }}
              animate={{ y: (place - 1) * 70, opacity: 1 }}
              exit={{ y: -70, opacity: 0 }}
              transition={spring}
            >
              <rect x="316" y="74" width="144" height="56" rx="12" fill="#e4eefe" />
              <text x="334" y="111" fill="#0a1a4f" fontSize="26" fontWeight="600">
                {ticket(now + place)}
              </text>
            </motion.g>
          ))}
        </AnimatePresence>
      </g>
    </svg>
  )
}

// ---------- SELAE: boarding pass ----------

const QR = 17
const inFinder = (x: number, y: number) => (x < 6 && y < 6) || (x > QR - 7 && y < 6) || (x < 6 && y > QR - 7)
const qrDots = Array.from({ length: QR * QR }, (_, i) => [i % QR, Math.floor(i / QR)]).filter(
  ([x, y]) => !inFinder(x, y) && (x * 7 + y * 13 + x * y * 5) % 11 < 5,
)

function QrCode() {
  return (
    <g fill="#071645">
      {qrDots.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />
      ))}
      {[[0, 0], [QR - 5, 0], [0, QR - 5]].map(([x, y]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <path d="M0 0h5v5H0zM1 1v3h3V1z" fillRule="evenodd" />
          <rect x="1.7" y="1.7" width="1.6" height="1.6" />
        </g>
      ))}
    </g>
  )
}

function Selae() {
  const ref = useRef<SVGSVGElement>(null)
  const count = 128 + useTicker(ref, 1900)
  return (
    <svg ref={ref} {...svgProps} role="img" aria-label="Sample event pass with a QR code being scanned and a checked-in counter">
      <rect width="480" height="360" fill="#e4eefe" />
      <path
        d="M44 40h392a20 20 0 0 1 20 20v128a14 14 0 0 0 0 28v84a20 20 0 0 1-20 20H44a20 20 0 0 1-20-20v-84a14 14 0 0 0 0-28V60a20 20 0 0 1 20-20z"
        fill="#ffffff"
      />
      <path d="M44 40h392a20 20 0 0 1 20 20v28H24V60a20 20 0 0 1 20-20z" fill="#1d4ed8" />
      <text x="46" y="72" fill="#ffffff" fontSize="19" fontWeight="600">
        Event pass
      </text>
      <text x="434" y="72" textAnchor="end" fill="#e4eefe" fontSize="16">
        Student org
      </text>
      <text x="46" y="132" fill="#3c4c80" fontSize="17">
        Checked in
      </text>
      <motion.text
        key={count}
        x="44"
        y="196"
        fill="#0a1a4f"
        fontSize="66"
        fontWeight="700"
        letterSpacing="-2"
        initial={{ y: 12, opacity: 0.2 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {count}
      </motion.text>
      <rect x="46" y="252" width="138" height="40" rx="10" fill="#ffd23f" />
      <text x="115" y="278" textAnchor="middle" fill="#071645" fontSize="17" fontWeight="600">
        ID verified
      </text>
      <path d="M244 104v200" stroke="#bcd6ff" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
      <g transform="translate(284 132) scale(8)">
        <QrCode />
      </g>
      <g className="scan-line">
        <rect x="272" y="110" width="160" height="24" fill="#3f74f0" opacity="0.18" />
        <rect x="272" y="132" width="160" height="4" rx="2" fill="#1d4ed8" />
      </g>
    </svg>
  )
}

// ---------- Comfy&Co: delivery fee ----------

const products = [
  { name: 'Armchair', price: '₱4,200', fee: '₱350', art: 'M22 44V26a10 10 0 0 1 10-10h36a10 10 0 0 1 10 10v18M14 44a8 8 0 0 1 16 0v10h40V44a8 8 0 0 1 16 0v26H14zM22 70v12M78 70v12' },
  { name: 'Floor lamp', price: '₱1,850', fee: '₱180', art: 'M34 14h32l10 28H24zM50 42v40M34 84h32' },
  { name: 'Dining table', price: '₱7,900', fee: '₱620', art: 'M10 34h80v9H10zM20 43l-5 41M80 43l5 41M50 43v18' },
]

function Comfy() {
  const [picked, setPicked] = useState(0)
  return (
    <svg {...svgProps} role="group" aria-label="Sample furniture store. Choose a product to see its delivery fee.">
      <rect width="480" height="360" fill="#ffffff" />
      <text x="26" y="50" fill="#0a1a4f" fontSize="25" fontWeight="600" letterSpacing="-0.6">
        Comfy&amp;Co
      </text>
      <path d="M424 36h6l4 18h16l4-13h-21" fill="none" stroke="#0a1a4f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {products.map((product, i) => {
        const active = i === picked
        const pick = () => setPicked(i)
        return (
          <g
            key={product.name}
            role="button"
            tabIndex={0}
            aria-pressed={active}
            aria-label={`${product.name}, ${product.price}, delivery ${product.fee}`}
            transform={`translate(${24 + i * 147} 80)`}
            className="group cursor-pointer outline-none"
            style={{ boxShadow: 'none' }}
            onPointerEnter={pick}
            onFocus={pick}
            onClick={pick}
          >
            <rect width="138" height="188" rx="16" className="transition-colors" fill={active ? '#bcd6ff' : '#e4eefe'} />
            <rect
              x="-3"
              y="-3"
              width="144"
              height="194"
              rx="19"
              fill="none"
              stroke="#0a1f66"
              strokeWidth="3"
              className="opacity-0 group-focus-visible:opacity-100"
            />
            <path transform="translate(19 14)" d={product.art} fill="none" stroke="#1d4ed8" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="14" y="144" fill="#0a1a4f" fontSize="17" fontWeight="600" letterSpacing="-0.4">
              {product.name}
            </text>
            <text x="14" y="168" fill="#3c4c80" fontSize="16">
              {product.price}
            </text>
          </g>
        )
      })}
      <text x="26" y="323" fill="#3c4c80" fontSize="18">
        Delivery fee for this order
      </text>
      <rect x="340" y="292" width="116" height="48" rx="12" fill="#ffd23f" />
      <motion.text
        key={picked}
        x="398"
        y="324"
        textAnchor="middle"
        fill="#071645"
        fontSize="23"
        fontWeight="700"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {products[picked].fee}
      </motion.text>
    </svg>
  )
}

// ---------- Palmingo: hand tracking ----------

// The 21 hand points: wrist, then thumb, index, middle, ring and little finger.
const points = [
  [186, 312],
  [138, 282], [104, 244], [80, 208], [58, 178],
  [146, 188], [134, 134], [127, 98], [121, 64],
  [184, 180], [184, 118], [184, 78], [184, 42],
  [220, 188], [230, 132], [236, 95], [241, 62],
  [250, 208], [271, 168], [284, 142], [296, 116],
]
const bones = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
]
const BONE_STEP = 0.08

function Palmingo() {
  const ref = useRef<SVGSVGElement>(null)
  const reduced = useReducedMotion()
  const seen = useInView(ref, { once: true, amount: 0.5 })
  const on = seen || Boolean(reduced)
  const done = bones.length * BONE_STEP + 0.35
  return (
    <svg ref={ref} {...svgProps} role="img" aria-label="Sample hand tracking: the points of an open hand connect, and the caption says Hello">
      <rect width="480" height="360" fill="#e4eefe" />
      <g stroke="#bcd6ff" strokeLinecap="round" strokeLinejoin="round" fill="#bcd6ff">
        <path d="M186 318L150 282 146 190 184 182 220 190 250 210 226 296z" strokeWidth="34" />
        {[1, 5, 9, 13, 17].map((start) => (
          <polyline key={start} points={points.slice(start, start + 4).join(' ')} fill="none" strokeWidth="32" />
        ))}
      </g>
      {bones.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke="#1d4ed8"
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={on ? { pathLength: 1, opacity: 1 } : undefined}
          transition={reduced ? { duration: 0 } : { duration: 0.22, delay: 0.3 + i * BONE_STEP, opacity: { duration: 0.01, delay: 0.3 + i * BONE_STEP } }}
        />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill="#ffd23f" stroke="#071645" strokeWidth="2.4" />
      ))}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={on ? { opacity: 1, scale: 1 } : undefined}
        transition={{ type: 'spring', stiffness: 380, damping: 18, delay: reduced ? 0 : done }}
        style={{ transformOrigin: '386px 262px' }}
      >
        <rect x="318" y="226" width="138" height="70" rx="18" fill="#071645" />
        <text x="387" y="271" textAnchor="middle" fill="#ffffff" fontSize="31" fontWeight="600" letterSpacing="-0.8">
          Hello
        </text>
      </motion.g>
    </svg>
  )
}

const visuals = { dental: Dental, queue: Queue, selae: Selae, comfy: Comfy, palmingo: Palmingo }

export default function ProjectVisual({ id }: { id: ProjectId }) {
  const Visual = visuals[id]
  return <Visual />
}
