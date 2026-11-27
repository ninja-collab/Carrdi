import { motion, useReducedMotion } from 'framer-motion'
import { testimonials } from '../data/testimonials.js'
import avatar from '../assets/avatar.webp'
import SectionHead from './SectionHead.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function Testimonials() {
  const reduce = useReducedMotion()

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(6px)' },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }
  const card = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 44, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, ease } },
  }

  return (
    <section className="testi" id="testimonials">
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />

      <motion.div
        className="testi__inner"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <SectionHead
          pill="Testimonial"
          title="Real People. Real Results."
          lead="Don't take our word for it. Here's what Carrdi cardholders are saying."
          rise={rise}
        />
        <motion.ul
          className="tgrid"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}
        >
          {testimonials.map((t) => (
            <motion.li className="tcard" key={t.id} variants={card} whileHover={reduce ? undefined : { y: -4 }}>
              <blockquote>{t.quote}</blockquote>
              <div className="tcard__who">
                <img src={avatar} width="33" height="33" alt="" loading="lazy" />
                <div>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
      <i className="testi__end" aria-hidden="true" />
    </section>
  )
}
