import { motion, useReducedMotion } from 'framer-motion'
import { tiers } from '../data/tiers.js'
import SectionHead from './SectionHead.jsx'

const ease = [0.22, 1, 0.36, 1]

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <rect className="check__box" width="16" height="16" rx="4.5" />
    <motion.path
      className="check__tick"
      d="M4.4 8.3 l2.3 2.3 l4.9-5"
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.35, ease } } }}
    />
  </svg>
)

const Flame = () => (
  <svg className="flame" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8.6 1.2c.3 2-.5 3-1.5 4C6 6.3 5 7.4 5 9.3A3.4 3.4 0 0 0 8.4 12.8 3.6 3.6 0 0 0 12 9.2c0-1.6-.8-2.7-1.6-3.6.1 1-.2 1.8-.9 2.3.3-2.8-.2-5.4-.9-6.7z" fill="currentColor" />
  </svg>
)

function Tier({ t, reduce }) {
  const card = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease, staggerChildren: 0.07, delayChildren: 0.45 },
    },
  }
  const row = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
  }

  const body = (
    <div className={`tier ${t.popular ? 'tier--dark' : ''}`}>
      <h3>
        <span>{t.tier}</span>
        <span>{t.name}</span>
      </h3>
      <p className="tier__blurb">{t.blurb}</p>
      <p className="tier__price">{t.price}</p>
      <p className="tier__note">One time payment</p>
      <motion.a
        className={`btn btn--glow tier__cta ${t.popular ? 'tier__cta--light' : ''}`}
        href="#get-card"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {t.cta}
      </motion.a>
      <h4>{t.featuresTitle}</h4>
      <ul className="tier__list">
        {t.features.map((f) => (
          <motion.li key={f} variants={row}>
            <span className="check">
              <Check />
            </span>
            {f}
          </motion.li>
        ))}
      </ul>
    </div>
  )

  return (
    <motion.li className={t.popular ? 'tierwrap tierwrap--pop' : 'tierwrap'} variants={card}>
      {t.popular ? (
        <>
          <span className="tierwrap__tag">
            <Flame /> Most popular
          </span>
          {body}
        </>
      ) : (
        body
      )}
    </motion.li>
  )
}

export default function Pricing() {
  const reduce = useReducedMotion()
  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(6px)' },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }

  return (
    <section className="pricing" id="pricing">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />

      <motion.div
        className="pricing__inner"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <SectionHead
          pill="Pricing"
          title="One Payment. Yours Forever."
          lead="No subscriptions. No monthly charges. Pay once and your Carrdi card is yours for life."
          rise={rise}
        />
        <motion.ul
          className="tiers"
          variants={{ show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }}
        >
          {tiers.map((t) => (
            <Tier key={t.id} t={t} reduce={reduce} />
          ))}
        </motion.ul>
      </motion.div>
    </section>
  )
}
