import { useEffect, useId, useRef } from 'react'
import { animate, cubicBezier, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import CardFace from '../CardFace.jsx'
import { ensureAudio, playReveal } from './audio.js'

// Everything is laid out in "stage units": 1cqw = 1% of the square stage.
const LIFT = 29 // how far the card travels up, in stage units (starts fully inside)

const lin = (v) => v
const easeFlap = cubicBezier(0.45, 0, 0.25, 1)
const easeSlide = cubicBezier(0.4, 0, 0.1, 1)
const easeGloss = cubicBezier(0.45, 0, 0.55, 1)

// Shapes drawn on a 1254 x 1254 canvas (the reference image size).
const BACK =
  'M246 456 L312 366 Q316 362 322 362 L932 362 Q938 362 942 366 L1008 456 L1012 1013 Q1012 1017 1008 1017 L245 1017 Q241 1017 241 1013 Z'
const FRONT =
  'M245 470 L252 462 L414 570 L548 572 C576 572 592 620 630 620 C668 620 684 572 712 572 L846 569 L1003 462 L1010 470 L1012 1013 Q1012 1017 1008 1017 L245 1017 Q241 1017 241 1013 Z'
// Flap shapes on a 100 x 100 box: pointing up when open, pointing down when sealed.
const FLAP_UP = 'M0 100 L0 61 L46 5 Q50 0 54 5 L100 61 L100 100 Z'
const FLAP_DOWN = 'M0 0 L0 39 L46 95 Q50 100 54 95 L100 39 L100 0 Z'
const FLAP_DOWN_EDGE = 'M0 39 L46 95 Q50 100 54 95 L100 39'
const FRONT_EDGE =
  'M252 462 L414 570 L548 572 C576 572 592 620 630 620 C668 620 684 572 712 572 L846 569 L1003 462'

const CARD_FOR = { blue: 'blue', charcoal: 'black', white: 'white' }

export default function EnvelopeScene({ variant = 'blue', label, active, runId = 0, onReplay, onDone, holder, startDelay = 0.35 }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${uid}-${n}`

  // one clock drives the whole 8 second timeline
  const t = useMotionValue(0)
  const cancelAudio = useRef(null)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    if (!active) {
      t.set(0)
      return
    }
    if (reduce) {
      t.set(8)
      const d = setTimeout(() => doneRef.current && doneRef.current(), 0)
      return () => clearTimeout(d)
    }
    t.set(0)
    let ctrl
    const timer = setTimeout(() => {
      cancelAudio.current = playReveal()
      ctrl = animate(t, 8, { duration: 8, ease: 'linear', onComplete: () => doneRef.current && doneRef.current() })
    }, startDelay * 1000)
    return () => {
      clearTimeout(timer)
      ctrl && ctrl.stop()
      cancelAudio.current && cancelAudio.current()
      cancelAudio.current = null
    }
  }, [active, runId, reduce, t, startDelay])

  // 0 to 1.5s: envelope is sealed (flap folded over the front)
  // 1.5s to 3s: flap rotates open on a real 3D hinge
  const flapRot = useTransform(t, [0, 1.5, 3, 8], [-180, -180, 38, 38], { ease: [lin, easeFlap, lin] })
  const flapShade = useTransform(flapRot, [-180, 0, 38], [0, 0, 0.35])
  // in front of the envelope while sealed, behind the card once it swings past edge on
  const flapZ = useTransform(flapRot, (v) => (v < -90 ? 7 : 3))
  // 3s to 5.5s: card slides up
  const lift = useTransform(t, [0, 3, 5.5, 8], [0, 0, 1, 1], { ease: [lin, easeSlide, lin] })
  const cardY = useTransform(lift, (v) => `${(-LIFT * v).toFixed(3)}cqw`)
  // shadow follows the card: further away = softer, lower, lighter
  const shY = useTransform(lift, (v) => `${(-LIFT * v + 1.4 + 3.6 * v).toFixed(3)}cqw`)
  const shBlur = useTransform(lift, (v) => `blur(${(0.9 + 2.1 * v).toFixed(3)}cqw)`)
  const shOp = useTransform(lift, [0, 1], [0.42, 0.2])
  // 5.5s to 8s: light glides across the card
  const glossX = useTransform(t, [0, 5.5, 8], [-110, -110, 260], { ease: [lin, easeGloss] })
  const glossXs = useTransform(glossX, (v) => `${v}%`)

  const replay = () => {
    if (!active) return
    ensureAudio()
    onReplay && onReplay()
  }

  return (
    <div
      className={`rv rv--${variant}`}
      role="button"
      tabIndex={active ? 0 : -1}
      aria-label={`${label} card in its envelope. Activate to replay.`}
      onClick={replay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          replay()
        }
      }}
    >
      <i className="rv__ground" aria-hidden="true" />
      <i className="rv__ground rv__ground--tight" aria-hidden="true" />

      {/* back wall of the envelope */}
      <svg className="rv__layer" viewBox="0 0 1254 1254" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id('back')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--back-hi)' }} />
            <stop offset="0.45" style={{ stopColor: 'var(--back-lo)' }} />
            <stop offset="1" style={{ stopColor: 'var(--back-lo)' }} />
          </linearGradient>
          <linearGradient id={id('cavity')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.35" />
            <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <filter id={id('paper')} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="4" result="n" />
            <feColorMatrix in="n" type="saturate" values="0" />
          </filter>
          <clipPath id={id('cpb')}>
            <path d={BACK} />
          </clipPath>
        </defs>
        <path d={BACK} fill={`url(#${id('back')})`} />
        <path d={BACK} fill={`url(#${id('cavity')})`} />
        <rect width="1254" height="1254" clipPath={`url(#${id('cpb')})`} filter={`url(#${id('paper')})`} style={{ mixBlendMode: 'soft-light' }} opacity="0.5" />
      </svg>

      {/* flap: sealed over the front at first, then a real 3D rotateX opens it */}
      <motion.div className="rv__flapwrap" style={{ zIndex: flapZ }} aria-hidden="true">
        <motion.div className="rv__flap" style={{ rotateX: flapRot }}>
          {/* inner face, seen once the flap is up */}
          <div className="rv__face rv__face--in">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id={id('flapin')} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" style={{ stopColor: 'var(--flap-hi)' }} />
                  <stop offset="1" style={{ stopColor: 'var(--flap-lo)' }} />
                </linearGradient>
                <linearGradient id={id('crease')} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0.8" stopColor="#000" stopOpacity="0" />
                  <stop offset="1" stopColor="#000" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path d={FLAP_UP} fill={`url(#${id('flapin')})`} />
              <path d={FLAP_UP} fill={`url(#${id('crease')})`} />
              <path d="M0 61 L46 5 Q50 0 54 5 L100 61" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
            <motion.i className="rv__flapshade" style={{ opacity: flapShade }} />
          </div>
          {/* outer face, seen while the flap lies sealed on the front */}
          <div className="rv__face rv__face--out">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id={id('flapout')} x1="0.1" y1="0" x2="0.7" y2="1">
                  <stop offset="0" style={{ stopColor: 'var(--hi)' }} />
                  <stop offset="0.5" style={{ stopColor: 'var(--mid)' }} />
                  <stop offset="1" style={{ stopColor: 'var(--lo)' }} />
                </linearGradient>
                <filter id={id('paper3')} x="0" y="0" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="3" seed="12" result="n" />
                  <feColorMatrix in="n" type="saturate" values="0" />
                </filter>
                <clipPath id={id('cpo')}>
                  <path d={FLAP_DOWN} />
                </clipPath>
              </defs>
              <path d={FLAP_DOWN} fill={`url(#${id('flapout')})`} />
              <rect width="100" height="100" clipPath={`url(#${id('cpo')})`} filter={`url(#${id('paper3')})`} style={{ mixBlendMode: 'soft-light' }} opacity="0.6" />
              <path d={FLAP_DOWN_EDGE} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </motion.div>
      </motion.div>

      {/* shadow of the card, only where it lands inside the envelope */}
      <div className="rv__shadowclip" aria-hidden="true">
        <motion.i className="rv__shadow" style={{ y: shY, filter: shBlur, opacity: shOp }} />
      </div>

      {/* the card */}
      <motion.div className="rv__card" style={{ y: cardY }}>
        <CardFace variant={CARD_FOR[variant]} holder={holder} />
        <div className="rv__glossbox" aria-hidden="true">
          <motion.i className="rv__gloss rv__gloss--wide" style={{ x: glossXs }} />
          <motion.i className="rv__gloss" style={{ x: glossXs }} />
        </div>
      </motion.div>

      {/* front pocket, in front of the card so it slides out from inside */}
      <svg className="rv__layer" viewBox="0 0 1254 1254" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id('front')} x1="0.1" y1="0" x2="0.7" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hi)' }} />
            <stop offset="0.5" style={{ stopColor: 'var(--mid)' }} />
            <stop offset="1" style={{ stopColor: 'var(--lo)' }} />
          </linearGradient>
          <radialGradient id={id('vig')} cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.22" />
          </radialGradient>
          <filter id={id('ao')} x="-5%" y="-8%" width="110%" height="116%">
            <feDropShadow dx="0" dy="-3" stdDeviation="5" floodColor="#000" floodOpacity="0.3" />
          </filter>
          <filter id={id('paper2')} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="9" result="n" />
            <feColorMatrix in="n" type="saturate" values="0" />
          </filter>
          <clipPath id={id('cpf')}>
            <path d={FRONT} />
          </clipPath>
        </defs>
        <g filter={`url(#${id('ao')})`}>
          <path d={FRONT} fill={`url(#${id('front')})`} />
        </g>
        <path d={FRONT} fill={`url(#${id('vig')})`} />
        <rect width="1254" height="1254" clipPath={`url(#${id('cpf')})`} filter={`url(#${id('paper2')})`} style={{ mixBlendMode: 'soft-light' }} opacity="0.6" />
        <path d={FRONT_EDGE} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* debossed planet mark */}
        <g transform="translate(629 802) rotate(-22)" fill="none">
          <g transform="translate(1.6 2)" stroke="rgba(255,255,255,0.2)" strokeWidth="2.4">
            <ellipse rx="52" ry="14" />
            <circle r="23" />
          </g>
          <g style={{ stroke: 'rgba(var(--emb), 0.55)' }} strokeWidth="2.6">
            <ellipse rx="52" ry="14" />
            <circle r="23" />
          </g>
        </g>
      </svg>
    </div>
  )
}
