import { motion } from 'framer-motion'
import Logo from './Logo.jsx'

// Pill + title + lead, shared by Pricing and Testimonials.
export default function SectionHead({ pill, title, lead, rise }) {
  return (
    <header className="shead">
      <motion.span className="pill" variants={rise}>
        <span className="pill__badge">
          <Logo size={16} />
        </span>
        {pill}
      </motion.span>
      <motion.h2 className="shead__title" variants={rise}>
        {title}
      </motion.h2>
      <motion.p className="shead__lead" variants={rise}>
        {lead}
      </motion.p>
    </header>
  )
}
