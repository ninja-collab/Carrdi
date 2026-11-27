import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND } from '../brand.js'
import { OPEN_EVENT } from '../lib/cardModalStore.js'
import CardFace from './CardFace.jsx'
import EnvelopeScene from './reveal/EnvelopeScene.jsx'
import { ensureAudio, setMuted } from './reveal/audio.js'
import { submitForm } from '../lib/submit.js'

const ease = [0.22, 1, 0.36, 1]

const options = [
  { id: 'blue', env: 'blue', label: 'Cobalt Blue', dot: 'linear-gradient(135deg,#2f66e6,#8fb0ff)' },
  { id: 'black', env: 'charcoal', label: 'Charcoal', dot: 'linear-gradient(135deg,#5a5b60,#202124)' },
  { id: 'white', env: 'white', label: 'White', dot: 'linear-gradient(135deg,#ffffff,#d9d6ce)' },
]

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

export default function CardModal() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('form') // form | sending | reveal
  const [variant, setVariant] = useState('blue')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [fail, setFail] = useState(false)
  const [done, setDone] = useState(false)
  const [runId, setRunId] = useState(0)
  const [muted, setMute] = useState(false)
  const nameRef = useRef(null)
  const lastFocus = useRef(null)

  const openWith = (v) => {
    lastFocus.current = document.activeElement
    ensureAudio()
    setVariant(v)
    setView('form')
    setName('')
    setEmail('')
    setErrors({})
    setFail(false)
    setDone(false)
    setOpen(true)
  }

  useEffect(() => {
    const onOpen = (e) => openWith((e.detail && e.detail.variant) || 'blue')
    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = e.target.closest && e.target.closest('a[href="#get-card"]')
      if (!a) return
      e.preventDefault()
      openWith('blue')
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const f = setTimeout(() => nameRef.current && nameRef.current.focus(), 350)
    return () => {
      clearTimeout(f)
      document.documentElement.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      lastFocus.current && lastFocus.current.focus && lastFocus.current.focus()
    }
  }, [open])

  const toggleMute = () =>
    setMute((m) => {
      setMuted(!m)
      return !m
    })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (view !== 'form') return
    const next = {}
    if (name.trim().length < 2) next.name = 'Add the name you want on your card.'
    if (!emailOk(email)) next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) return
    ensureAudio() // inside the click, so the envelope sounds can play
    setFail(false)
    setView('sending')
    try {
      await submitForm('card-request', { name: name.trim(), email: email.trim(), card: variant })
      setDone(false)
      setRunId((n) => n + 1)
      setView('reveal')
    } catch {
      setFail(true)
      setView('form')
    }
  }

  const opt = options.find((o) => o.id === variant) || options[0]
  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="cm"
          role="dialog"
          aria-modal="true"
          aria-label="Create your card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          <div className="cm__bg" onClick={() => setOpen(false)} />
          <motion.div
            className="cm__dialog"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className="cm__top">
              <h2>{view === 'reveal' ? 'Card created' : 'Create your card'}</h2>
              <div className="cm__tools">
                <button type="button" className="cm__icon" onClick={toggleMute} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
                  {muted ? (
                    <Icon>
                      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
                      <path d="m16 9.5 5 5M21 9.5l-5 5" />
                    </Icon>
                  ) : (
                    <Icon>
                      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
                      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
                    </Icon>
                  )}
                </button>
                <button type="button" className="cm__icon" onClick={() => setOpen(false)} aria-label="Close">
                  <Icon>
                    <path d="M6 6l12 12M18 6 6 18" />
                  </Icon>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {view !== 'reveal' ? (
                <motion.form
                  key="form"
                  className="cm__form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <div className={`cm__preview cm__preview--${variant}`}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={variant}
                        className="cm__card"
                        initial={{ opacity: 0, scale: 0.92, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.4, ease }}
                      >
                        <CardFace variant={variant} holder={name} />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" className="sub__trap" aria-hidden="true" />

                  <div className="cm__field">
                    <label htmlFor="cm-name">Name on card</label>
                    <input
                      id="cm-name"
                      ref={nameRef}
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      maxLength={22}
                      value={name}
                      aria-invalid={!!errors.name}
                      onChange={(e) => {
                        setName(e.target.value.replace(/[^\p{L}\s'.-]/gu, '').slice(0, 22))
                        if (errors.name) setErrors((x) => ({ ...x, name: undefined }))
                      }}
                    />
                    {errors.name && <p className="cm__err">{errors.name}</p>}
                  </div>

                  <div className="cm__field">
                    <label htmlFor="cm-email">Email address</label>
                    <input
                      id="cm-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      aria-invalid={!!errors.email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((x) => ({ ...x, email: undefined }))
                      }}
                    />
                    {errors.email && <p className="cm__err">{errors.email}</p>}
                  </div>

                  <div className="cm__field">
                    <span className="cm__label" id="cm-colour">
                      Card colour
                    </span>
                    <div className="cm__opts" role="radiogroup" aria-labelledby="cm-colour">
                      {options.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          role="radio"
                          aria-checked={variant === o.id}
                          className={`cm__opt ${variant === o.id ? 'is-on' : ''}`}
                          onClick={() => setVariant(o.id)}
                        >
                          <i style={{ background: o.dot }} />
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <motion.button type="submit" className="cm__submit" whileTap={{ scale: 0.98 }} disabled={view === 'sending'}>
                    {view === 'sending' ? 'Creating your card…' : 'Create card'}
                  </motion.button>
                  <p className={`cm__note ${fail ? 'is-error' : ''}`} role="status" aria-live="polite">
                    {fail ? 'Something went wrong. Please try again.' : 'Free to start. We only use your email to send you your card.'}
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="reveal"
                  className="cm__reveal"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <div className="cm__env">
                    <EnvelopeScene
                      variant={opt.env}
                      label={`${opt.label} ${BRAND} card`}
                      active
                      runId={runId}
                      startDelay={0.5}
                      holder={name.trim()}
                      onReplay={() => {
                        setDone(false)
                        setRunId((n) => n + 1)
                      }}
                      onDone={() => setDone(true)}
                    />
                  </div>
                  <motion.div className="cm__sent" animate={{ opacity: done ? 1 : 0, y: done ? 0 : 10 }} transition={{ duration: 0.6, ease }} aria-live="polite">
                    <p className="cm__sent-title">Your virtual card has been sent to your email.</p>
                    <p className="cm__sent-addr">{email.trim()}</p>
                    <button type="button" className="cm__submit cm__submit--ghost" onClick={() => setOpen(false)} tabIndex={done ? 0 : -1}>
                      Done
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
