import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BRAND } from '../brand.js'
import { footerGroups } from '../data/footer.js'
import { submitForm } from '../lib/submit.js'
import cardsImg from '../assets/cards.webp'
import footWhite from '../assets/foot-white.webp'
import footBlue from '../assets/foot-blue.webp'
import footBlack from '../assets/foot-black.webp'

const ease = [0.22, 1, 0.36, 1]

const socials = [
  {
    label: 'X',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'Facebook',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  { label: 'Instagram', custom: true },
  {
    label: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z',
  },
]

function Social({ s }) {
  return (
    <a className="social" href="#" aria-label={s.label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {s.custom ? (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5.2" />
            <circle cx="12" cy="12" r="4.1" />
            <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
          </g>
        ) : (
          <path d={s.path} fill="currentColor" />
        )}
      </svg>
    </a>
  )
}

function Subscribe() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | sending | done | error

  const onSubmit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      await submitForm('newsletter', { email })
      setState('done')
      setEmail('')
    } catch {
      setState('error')
    }
  }

  return (
    <form className="sub" onSubmit={onSubmit} noValidate={false}>
      <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" className="sub__trap" aria-hidden="true" />
      <label className="sr-only" htmlFor="sub-email">
        Email address
      </label>
      <input
        id="sub-email"
        className="sub__input"
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          if (state !== 'sending') setState('idle')
        }}
      />
      <motion.button className="btn sub__btn" type="submit" whileTap={{ scale: 0.97 }} disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : state === 'done' ? 'Subscribed' : 'Subscribe'}
      </motion.button>
      <p className="sub__msg" role="status" aria-live="polite">
        {state === 'done' && 'You are on the list. We will be in touch.'}
        {state === 'error' && 'Something went wrong. Please try again.'}
      </p>
    </form>
  )
}

export default function Closing() {
  const reduce = useReducedMotion()

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 22, filter: 'blur(6px)' },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }

  const bannerIn = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1, ease, staggerChildren: 0.1, delayChildren: 0.25 },
    },
  }

  const artIn = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: 90, rotate: 6 },
    show: { opacity: 1, x: 0, rotate: 0, transition: { type: 'spring', stiffness: 70, damping: 16, delay: 0.35 } },
  }

  const footCard = (i) => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: '70%' },
    show: { opacity: 1, y: '0%', transition: { type: 'spring', stiffness: 90, damping: 15, delay: 0.15 + i * 0.14 } },
  })

  return (
    <section className="end" id="join">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />

      <div className="end__inner">
        <motion.div
          className="cta"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={bannerIn}
        >
          <div className="cta__glare" aria-hidden="true" />
          <div className="cta__copy">
            <motion.h2 variants={rise}>
              Your Card Is
              <br />
              Waiting For You.
            </motion.h2>
            <motion.p variants={rise}>
              Join 200,000 cardholders already spending smarter. Get your {BRAND} card today. Free to start, ready
              in minutes.
            </motion.p>
            <motion.div className="cta__btns" variants={rise}>
              <motion.a className="btn btn--white" href="#get-card" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                Get Your Card
              </motion.a>
              <motion.a className="btn btn--white" href="#how-it-works" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                How It Works
              </motion.a>
            </motion.div>
          </div>
          <motion.div className="cta__art" variants={artIn} aria-hidden="true">
            <img src={cardsImg} width="954" height="719" alt="" draggable="false" loading="lazy" />
          </motion.div>
        </motion.div>
      </div>

      <i className="end__rule end__rule--a" aria-hidden="true" />
      <div className="end__strip" />
      <i className="end__rule" aria-hidden="true" />

      <motion.footer
        className="foot"
        id="contact"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <div className="foot__inner">
          <motion.div className="foot__brand" variants={rise}>
            <p className="foot__logo">{BRAND}</p>
            <p className="foot__tag">
              Spend without Limits,
              <br />
              Without Borders
            </p>
            <div className="socials">
              {socials.map((s) => (
                <Social key={s.label} s={s} />
              ))}
            </div>
            <Subscribe />
          </motion.div>

          <motion.nav className="flinks" aria-label="Footer" variants={rise}>
            {footerGroups.map((group, i) => (
              <ul key={i}>
                {group.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            ))}
          </motion.nav>
        </div>

        <div className="foot__art" aria-hidden="true">
          {[
            { src: footWhite, cls: 'white' },
            { src: footBlue, cls: 'blue' },
            { src: footBlack, cls: 'black' },
          ].map((c, i) => (
            <motion.img
              key={c.cls}
              className={`fcardimg fcardimg--${c.cls}`}
              src={c.src}
              alt=""
              draggable="false"
              loading="lazy"
              variants={footCard(i)}
              whileHover={reduce ? undefined : { y: '-5%', rotate: i === 1 ? 1.5 : -1.5 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            />
          ))}
        </div>
      </motion.footer>

      <i className="end__rule end__rule--c" aria-hidden="true" />
      <div className="end__strip" />
    </section>
  )
}
