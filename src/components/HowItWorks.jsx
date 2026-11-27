import { motion, useReducedMotion } from 'framer-motion'
import { BRAND } from '../brand.js'
import Logo from './Logo.jsx'

const ease = [0.22, 1, 0.36, 1]

const icon = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...icon}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="9.6" r="3.1" />
    <path d="M5.8 18.4c1.5-2.4 3.6-3.5 6.2-3.5s4.7 1.1 6.2 3.5" />
  </svg>
)

const CardIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...icon}>
    <rect x="2.8" y="5" width="18.4" height="14" rx="3.6" />
    <path d="M6.4 14.9h2M11 14.9h2.4" />
  </svg>
)

const SpendIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...icon}>
    <path d="M12 8V2.8M9.6 5.1 12 2.7l2.4 2.4" />
    <path d="M3.2 11V9.4a2.2 2.2 0 0 1 2.2-2.2h1.5M20.8 11V9.4a2.2 2.2 0 0 0-2.2-2.2h-1.5" />
    <path d="M3.2 14.6v2a2.2 2.2 0 0 0 2.2 2.2h13.2a2.2 2.2 0 0 0 2.2-2.2v-2" />
    <circle cx="12" cy="13" r="2.6" />
  </svg>
)

const steps = [
  {
    Icon: UserIcon,
    title: 'Sign Up',
    body: `Create your ${BRAND} account in under two minutes. Enter your details, verify your identity, and you're in. No credit checks, no complicated forms.`,
  },
  {
    Icon: CardIcon,
    title: 'Get Your Card',
    body: "Choose your card tier and we'll deliver it straight to your door. Can't wait? Your virtual card is ready to use the moment you sign up.",
  },
  {
    Icon: SpendIcon,
    title: 'Spend Anywhere',
    body: `Tap, swipe, or pay online in any currency, in any country. ${BRAND} handles the conversion automatically so you never have to think about it.`,
  },
]

export default function HowItWorks() {
  const reduce = useReducedMotion()

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 22, filter: 'blur(6px)' },
    show: reduce
      ? { opacity: 1, transition: { duration: 0.4 } }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }

  const pop = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } },
  }

  const draw = {
    hidden: { scaleY: 0, opacity: 0 },
    show: { scaleY: 1, opacity: 1, transition: { duration: 0.9, ease } },
  }

  return (
    <section className="hiw" id="how-it-works">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />
      <i className="hiw__line hiw__line--top" aria-hidden="true" />
      <i className="hiw__line hiw__line--bottom" aria-hidden="true" />

      <motion.div
        className="hiw__inner"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.11 } } }}
      >
        <motion.span className="pill" variants={rise}>
          <span className="pill__badge">
            <Logo size={16} />
          </span>
          How to get {BRAND}
        </motion.span>

        <motion.h2 className="hiw__title" variants={rise}>
          Up and Running in Minutes.
        </motion.h2>

        <motion.p className="hiw__sub" variants={rise}>
          <span>No paperwork. No branch visits. No waiting.</span>
          <span>Just three simple steps between you and a card that works everywhere.</span>
        </motion.p>

        <motion.ol
          className="hiw__steps"
          variants={{ show: { transition: { staggerChildren: 0.16, delayChildren: 0.05 } } }}
        >
          {steps.map(({ Icon, title, body }, i) => (
            <motion.li
              className="step"
              key={title}
              variants={{ show: { transition: { staggerChildren: 0.09 } } }}
            >
              {i > 0 && <motion.i className="step__rule" variants={draw} aria-hidden="true" />}
              <motion.span className="step__icon" variants={pop}>
                <Icon />
              </motion.span>
              <motion.h3 variants={rise}>{title}</motion.h3>
              <motion.p variants={rise}>{body}</motion.p>
            </motion.li>
          ))}
        </motion.ol>

        <motion.a
          className="btn btn--glow hiw__cta"
          href="#get-card"
          variants={rise}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Get Your Card
        </motion.a>
      </motion.div>
    </section>
  )
}
