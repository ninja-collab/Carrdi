import { motion, useReducedMotion } from 'framer-motion'
import cardsImg from '../assets/cards.webp'
import Nav from './Nav.jsx'
import Logo from './Logo.jsx'
import { BRAND } from '../brand.js'
import { LogoMarquees } from './PartnerLogos.jsx'

const ease = [0.22, 1, 0.36, 1]

const lines = [['Spend', 'Without', 'Limits,'], ['Without', 'Borders']]

export default function Hero() {
  const reduce = useReducedMotion()

  const word = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: '0.5em', filter: 'blur(8px)' },
    show: reduce
      ? { opacity: 1, transition: { duration: 0.3 } }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }

  const fadeUp = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  })

  return (
    <section className="hero" id="top">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />

      <Nav />

      <div className="hero__copy">
        <motion.h1
          className="hero__title"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {lines.map((line, li) => (
            <span className="hero__line" key={li}>
              {line.map((w) => (
                <motion.span className="hero__word" variants={word} key={w}>
                  {w}
                </motion.span>
              ))}
              {li === lines.length - 1 && (
                <motion.span className="hero__badge" variants={word} aria-hidden="true">
                  <Logo size={30} />
                </motion.span>
              )}
            </span>
          ))}
        </motion.h1>

        <motion.p className="hero__sub" {...fadeUp(0.45)}>
          One card that works everywhere you go. No foreign fees, no blocked transactions, no
          stress, just seamless payments in any currency, anywhere in the world.
        </motion.p>

        <motion.div className="hero__cta" id="get-card" {...fadeUp(0.6)}>
          <motion.a className="btn" href="#get-card" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            Get Your Card
          </motion.a>
          <motion.a className="btn" href="#how-it-works" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            How It Works
          </motion.a>
        </motion.div>
      </div>

      <div className="stage">
        <i className="tick tick--a" aria-hidden="true" />
        <i className="tick tick--b" aria-hidden="true" />
        <motion.div
          className="cards"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 90, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.75 }}
        >
          <img
            src={cardsImg}
            width="954"
            height="719"
            alt={`Three ${BRAND} cards in white, black and blue`}
            fetchPriority="high"
            draggable="false"
          />
        </motion.div>
      </div>

      <div className="trust">
        <motion.h2 className="trust__title" {...fadeUp(1.1)}>
          Trusted by 200,000+ cardholders across 150+ countries
        </motion.h2>
        <motion.div className="trust__logos" {...fadeUp(1.2)}>
          <LogoMarquees />
        </motion.div>
      </div>
    </section>
  )
}
