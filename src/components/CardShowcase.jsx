import { useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BRAND } from '../brand.js'
import { showcaseCards } from '../data/cards.js'
import { openCardModal } from '../lib/cardModalStore.js'
import CardFace from './CardFace.jsx'

const ease = [0.22, 1, 0.36, 1]
const N = showcaseCards.length
// scroll progress at which each card takes over, and where each one is centred
const STARTS = [0, 0.3, 0.62, 1]
const MIDS = [0.04, 0.46, 0.86]

const indexFor = (p) => (p < STARTS[1] ? 0 : p < STARTS[2] ? 1 : 2)

const Check = ({ color }) => (
  <svg className="wu__check" viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10.5 8.2 14.5 16 5.5" />
  </svg>
)

function Segment({ i, progress, active, onJump, label }) {
  const fill = useTransform(progress, [STARTS[i], STARTS[i + 1]], [0, 1], { clamp: true })
  return (
    <button type="button" className={`seg ${active ? 'is-active' : ''}`} onClick={() => onJump(i)} aria-label={`Show ${label}`} aria-current={active}>
      <motion.i className="seg__fill" style={{ scaleX: fill }} />
    </button>
  )
}

function Deck({ active, reduce }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 140, damping: 16 })
  const sry = useSpring(ry, { stiffness: 140, damping: 16 })

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  const poseFor = (rel) => {
    if (rel < 0) return { y: '-78%', scale: 1.06, rotate: -5, opacity: 0, dim: 0 }
    if (rel === 0) return { y: '0%', scale: 1, rotate: 0, opacity: 1, dim: 0 }
    if (rel === 1) return { y: '-9%', scale: 0.93, rotate: 0, opacity: 1, dim: 0.42 }
    return { y: '-17%', scale: 0.86, rotate: 0, opacity: 1, dim: 0.62 }
  }

  return (
    <div className="deck" onPointerMove={onMove} onPointerLeave={onLeave}>
      {showcaseCards.map((c, i) => (
        <motion.i
          key={c.id}
          className={`deck__glow deck__glow--${c.id}`}
          aria-hidden="true"
          animate={{ opacity: i === active ? 1 : 0 }}
          transition={{ duration: 0.7 }}
        />
      ))}
      <motion.div className="deck__tilt" style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformPerspective: 1100 }}>
        {showcaseCards.map((c, i) => {
          const rel = i - active
          const pose = poseFor(rel)
          return (
            <motion.div
              key={c.id}
              className="deck__card"
              style={{ zIndex: rel < 0 ? 40 : 30 - rel * 10 }}
              initial={false}
              animate={{ y: pose.y, scale: pose.scale, rotate: pose.rotate, opacity: pose.opacity }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 19, mass: 0.9 }}
            >
              <CardFace variant={c.variant} />
              <motion.i className="deck__dim" animate={{ opacity: pose.dim }} transition={{ duration: 0.5 }} />
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

function WriteUp({ card, index, active, reduce }) {
  const group = {
    hide: { opacity: 0, transition: { duration: 0.2 } },
    show: { opacity: 1, transition: { delay: 0.16, staggerChildren: 0.08, delayChildren: 0.16 } },
  }
  const item = {
    hide: reduce ? {} : { opacity: 0, y: 16 },
    show: reduce ? { opacity: 1 } : { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  }

  return (
    <motion.div
      className="wu"
      variants={group}
      initial={false}
      animate={active ? 'show' : 'hide'}
      style={{ pointerEvents: active ? 'auto' : 'none' }}
      aria-hidden={!active}
    >
      <motion.p className="wu__kicker" variants={item}>
        <span className="wu__dot" style={{ background: card.accent }} />
        {card.kicker}
      </motion.p>
      <motion.h3 className="wu__title" variants={item}>
        {card.name}
      </motion.h3>
      <motion.p className="wu__promise" variants={item}>
        {card.promise}
      </motion.p>

      <ul className="wu__list">
        {card.points.map((pt) => (
          <motion.li key={pt.t} variants={item}>
            <Check color={card.accent} />
            <div>
              <h4>{pt.t}</h4>
              <p>{pt.d}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <motion.div className="wu__cta" variants={item}>
        <motion.button
          type="button"
          className="btn btn--pill"
          tabIndex={active ? 0 : -1}
          onClick={() => openCardModal(card.variant)}
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Select card
        </motion.button>
        <span className="wu__note">Free to start. Ready in minutes.</span>
      </motion.div>
    </motion.div>
  )
}

export default function CardShowcase() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const n = indexFor(p)
    setActive((prev) => (prev === n ? prev : n))
  })

  const jump = (i) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const range = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + range * MIDS[i], behavior: reduce ? 'auto' : 'smooth' })
  }

  const rise = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.5 },
  }

  return (
    <section className="show" id="cards" ref={ref} aria-label="Choose your card">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />

      <div className="show__pin">
        <header className="show__head">
          <motion.h2 className="show__eyebrow" {...rise} transition={{ duration: 0.8, ease }}>
            Pick Your {BRAND} Card.
          </motion.h2>
          <motion.p className="show__lead" {...rise} transition={{ duration: 0.8, ease, delay: 0.1 }}>
            Three cards. One mission. Pick the one that fits your vibe.
          </motion.p>
        </header>

        <div className="show__grid">
          <Deck active={active} reduce={reduce} />

          <div className="show__copy">
            <div className="progress" role="group" aria-label="Card progress">
              <span className="progress__count" aria-live="polite">
                0{active + 1}
                <i> / 0{N}</i>
              </span>
              <div className="progress__segs">
                {showcaseCards.map((c, i) => (
                  <Segment key={c.id} i={i} progress={scrollYProgress} active={i === active} onJump={jump} label={c.name} />
                ))}
              </div>
            </div>

            <div className="show__stack">
              {showcaseCards.map((c, i) => (
                <WriteUp key={c.id} card={c} index={i} active={i === active} reduce={reduce} />
              ))}
            </div>
          </div>
        </div>

        <motion.div className="show__hint" aria-hidden="true" animate={{ opacity: active < N - 1 ? 1 : 0 }}>
          <span>Scroll for the next card</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9.5 12 15.5 18 9.5" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
