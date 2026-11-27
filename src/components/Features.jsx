import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { BRAND } from '../brand.js'
import bellImg from '../assets/bell.webp'
import Flag from './Flags.jsx'
import CardFace from './CardFace.jsx'
import Logo from './Logo.jsx'

const ease = [0.22, 1, 0.36, 1]
const spring = { type: 'spring', stiffness: 170, damping: 22, mass: 0.9 }

/* ------------------------------------------------------------------ */
/* 1. Flags drifting past a card                                       */
/* ------------------------------------------------------------------ */

const flagRows = [
  { y: 17.5, dir: 'left', codes: ['fr', 'gb', 'gh', 'br', 'ca', 'us', 'it', 'ng'] },
  { y: 32.6, dir: 'right', codes: ['gh', 'fr', 'ng', 'us', 'ca', 'gb', 'br', 'it'] },
  { y: 47.9, dir: 'left', codes: ['gb', 'gh', 'br', 'ca', 'us', 'ng', 'fr', 'it'] },
]

function FlagsVisual({ seen, reduce }) {
  return (
    <>
      <motion.div
        className="fv__rows"
        initial={{ opacity: 0 }}
        animate={{ opacity: seen ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
      >
        {flagRows.map((row, r) => (
          <div className={`fv__row fv__row--${row.dir}`} style={{ top: `${row.y}cqw` }} key={r}>
            {[0, 1].map((g) => (
              <div className="fv__group" key={g} aria-hidden={g === 1 ? 'true' : undefined}>
                {row.codes.map((c) => (
                  <span className="fv__cell" key={c}>
                    <Flag code={c} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      <motion.div
        className="fv__card"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: '8cqw', scale: 0.9 }}
        animate={seen ? { opacity: 1, y: '0cqw', scale: 1 } : {}}
        transition={{ ...spring, delay: 0.25 }}
      >
        <CardFace variant="black" />
      </motion.div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Flag tiles travelling along an arc above a card                  */
/* ------------------------------------------------------------------ */

const tileCodes = ['it', 'us', 'ng', 'gh', 'fr', 'ca', 'br', 'gb']
const SLOT = 29 // degrees between tiles
const SPAN = SLOT * tileCodes.length // full loop

const clamp01 = (n) => Math.min(1, Math.max(0, n))

function Tile({ k, code, phase }) {
  const base = (k - 3.5) * SLOT
  const theta = useTransform(phase, (p) => ((((base + p + SPAN / 2) % SPAN) + SPAN) % SPAN) - SPAN / 2)
  const left = useTransform(theta, (a) => `${50 + 44.1 * Math.sin((a * Math.PI) / 180)}cqw`)
  const top = useTransform(theta, (a) => `${52.9 - 40.1 * Math.cos((a * Math.PI) / 180)}cqw`)
  const rotate = useTransform(theta, (a) => a * 0.55)
  const opacity = useTransform(theta, (a) => clamp01((92 - Math.abs(a)) / 16))
  const scale = useTransform(opacity, (o) => 0.7 + 0.3 * o)

  return (
    <motion.span className="tile" style={{ left, top, rotate, opacity, scale, x: '-50%', y: '-50%' }}>
      <Flag code={code} />
    </motion.span>
  )
}

function ArcVisual({ seen, reduce }) {
  const phase = useMotionValue(0)

  useEffect(() => {
    if (!seen || reduce) return
    const controls = animate(phase, SPAN, { duration: 52, ease: 'linear', repeat: Infinity })
    return () => controls.stop()
  }, [seen, reduce, phase])

  return (
    <>
      <span className="av__glow" aria-hidden="true" />
      <motion.div
        className="av__tiles"
        initial={{ opacity: 0 }}
        animate={{ opacity: seen ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        {tileCodes.map((c, k) => (
          <Tile key={c} k={k} code={c} phase={phase} />
        ))}
      </motion.div>
      <motion.div
        className="av__card"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: '14cqw' }}
        animate={seen ? { opacity: 1, y: '0cqw' } : {}}
        transition={{ ...spring, delay: 0.1 }}
      >
        <CardFace variant="blue" />
      </motion.div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Notifications dropping into a stack                              */
/* ------------------------------------------------------------------ */

const notes = [
  { top: 9.9, title: 'Groceries in Italy', date: '11-04-2026', amount: '-300.00$' },
  { top: 24.9, title: 'Groceries in Italy', date: '11-04-2026', amount: '-300.00$' },
  { top: 38.1, title: 'Groceries in Italy', date: '11-04-2026', amount: '-300.00$' },
]

function NotifyVisual({ seen, reduce }) {
  return (
    <>
      {notes.map((n, i) => (
        <motion.div
          key={i}
          className={`note note--${i + 1}`}
          style={{ top: `${n.top}cqw`, zIndex: 3 - i }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: '-12cqw', scale: 0.94 }}
          animate={seen ? { opacity: 1, y: '0cqw', scale: 1 } : {}}
          transition={{ ...spring, delay: 0.15 + i * 0.16 }}
        >
          <span className="note__icon">
            <img src={bellImg} width="165" height="151" alt="" draggable="false" />
          </span>
          <span className="note__text">
            <b>{n.title}</b>
            <i>{n.date}</i>
          </span>
          <span className="note__amount">{n.amount}</span>
        </motion.div>
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Cards rising into a stack                                        */
/* ------------------------------------------------------------------ */

const stack = [
  { variant: 'blue', width: 53, top: 23 },
  { variant: 'white', width: 57.5, top: 33.3 },
  { variant: 'black', width: 62.3, top: 44.3 },
]

function StackVisual({ seen, reduce }) {
  return (
    <>
      {stack.map((c, i) => (
        <motion.div
          key={c.variant}
          className="sv__card"
          style={{ width: `${c.width}cqw`, top: `${c.top}cqw`, zIndex: i + 1, x: '-50%' }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: '34cqw' }}
          animate={seen ? { opacity: 1, y: '0cqw' } : {}}
          transition={{ ...spring, delay: 0.1 + i * 0.14 }}
        >
          <CardFace variant={c.variant} />
        </motion.div>
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */

const items = [
  {
    key: 'countries',
    title: 'One Card, All Countries',
    body: 'Spend abroad without the sting. ' + BRAND + ' charges zero foreign transaction fees, so every purchase is exactly what it says. Nothing added, nothing hidden.',
    Visual: FlagsVisual,
  },
  {
    key: 'currency',
    title: 'Multi Currency Support',
    body: 'Pay in the local currency wherever you land. ' + BRAND + ' handles the conversion at checkout, so you never carry a second card or switch accounts.',
    Visual: ArcVisual,
  },
  {
    key: 'alerts',
    title: 'Instant Notifications',
    body: "Know the moment your card moves. Every transaction triggers a real time alert straight to your phone, so you're always the first to know.",
    Visual: NotifyVisual,
  },
  {
    key: 'expense',
    title: 'One Card. Every Expense.',
    body: 'Groceries in Lagos. Coffee in London. Hotels in Dubai. ' + BRAND + ' works everywhere life takes you, on one card.',
    Visual: StackVisual,
  },
]

function FeatureCard({ item, index, reduce }) {
  const [seen, setSeen] = useState(false)
  const { Visual } = item

  return (
    <motion.article
      className="fcard"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 56, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => setSeen(true)}
      transition={{ duration: 0.9, ease, delay: (index % 2) * 0.12 }}
    >
      <div className={`v v--${item.key}`}>
        <Visual seen={seen} reduce={reduce} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </motion.article>
  )
}

const Globe = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <radialGradient id="globe-sea" cx="35%" cy="30%" r="80%">
        <stop offset="0" stopColor="#7fc4ff" />
        <stop offset="1" stopColor="#1f6fd6" />
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="12" fill="url(#globe-sea)" />
    <path d="M9 10 q4-3 6 0 t1 5 q-3 1-4 4 q-3-1-3-5z M19 17 q4-2 6 1 q0 4-4 6 q-2-3-2-7z" fill="#5fbf6f" />
    <circle cx="25.5" cy="7" r="1.6" fill="#7fe0c0" />
  </svg>
)

export default function Features() {
  const reduce = useReducedMotion()

  const reveal = (delay = 0) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 22, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.85, ease, delay },
  })

  return (
    <section className="features" id="features">
      <div className="features__strip" aria-hidden="true">
        <i className="guide guide--l" />
        <i className="guide guide--r" />
      </div>

      <div className="features__inner">
        <header className="features__head">
          <motion.p className="features__label" {...reveal(0)}>
            Why {BRAND}?
          </motion.p>
          <h2 className="features__lead">
            <motion.span className="lead__a" {...reveal(0.1)}>
              Built for the way the world <span className="badge badge--globe"><Globe /></span> actually moves.
            </motion.span>
            <motion.span className="lead__b" {...reveal(0.22)}>
              {BRAND} gives you the tools to spend, save, and stay in control wherever you are.{' '}
              <span className="badge badge--logo">
                <Logo size={30} />
              </span>
            </motion.span>
          </h2>
        </header>

        <div className="features__grid">
          {items.map((item, i) => (
            <FeatureCard key={item.key} item={item} index={i} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
