import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo.jsx'
import { BRAND } from '../brand.js'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${BRAND} home`}>
        <Logo size={30} />
        <span>{BRAND}</span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {links.map((l) => (
          <a key={l.label} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <motion.a
        className="btn btn--sm nav__cta"
        href="#get-card"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        Get your Card
      </motion.a>

      <button
        className="nav__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={open ? 'is-open' : ''} />
        <span className={open ? 'is-open' : ''} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__sheet"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a className="btn" href="#get-card" onClick={() => setOpen(false)}>
              Get your Card
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
