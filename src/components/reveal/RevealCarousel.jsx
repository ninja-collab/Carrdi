import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import EnvelopeScene from './EnvelopeScene.jsx'

const GAP = 28

export const envelopes = [
  { key: 'blue', label: 'Cobalt Blue' },
  { key: 'charcoal', label: 'Charcoal' },
  { key: 'white', label: 'White' },
]

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === 'left' ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} />
  </svg>
)

function Slide({ i, x, dims, active, onSelect, children }) {
  const dist = (v) => {
    if (!dims.w) return 0
    const centre = v + i * (dims.w + GAP) + dims.w / 2
    return Math.min(1, Math.abs(centre - dims.wc / 2) / (dims.w + GAP))
  }
  const scale = useTransform(x, (v) => 1 - 0.1 * dist(v))
  const opacity = useTransform(x, (v) => 1 - 0.55 * dist(v))
  const filter = useTransform(x, (v) => `blur(${(2 * dist(v)).toFixed(2)}px)`)

  return (
    <motion.div
      className="rvslide"
      style={{ scale, opacity, filter }}
      onClickCapture={(e) => {
        if (!active) {
          e.stopPropagation()
          onSelect(i)
        }
      }}
    >
      {children}
    </motion.div>
  )
}

export default function RevealCarousel({ open = true, startDelay = 0.55 }) {
  const [index, setIndex] = useState(0)
  const [runId, setRunId] = useState(0)
  const [dims, setDims] = useState({ wc: 0, w: 0 })
  const wrapRef = useRef(null)
  const firstRef = useRef(null)
  const x = useMotionValue(0)
  const placed = useRef(false)

  useLayoutEffect(() => {
    const measure = () => {
      if (!wrapRef.current || !firstRef.current) return
      setDims({ wc: wrapRef.current.clientWidth, w: firstRef.current.offsetWidth })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrapRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!dims.w) return
    const target = dims.wc / 2 - dims.w / 2 - index * (dims.w + GAP)
    if (!placed.current) {
      x.set(target)
      placed.current = true
      return
    }
    const c = animate(x, target, { type: 'spring', stiffness: 150, damping: 24, mass: 0.9 })
    return () => c.stop()
  }, [index, dims, x])

  const go = useCallback((n) => setIndex((i) => Math.min(envelopes.length - 1, Math.max(0, i + n))), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  return (
    <div className="rvc">
      <div className="rvc__view" ref={wrapRef}>
        <motion.div className="rvc__track" style={{ x }}>
          {envelopes.map((e, i) => (
            <div key={e.key} ref={i === 0 ? firstRef : undefined} className="rvc__cell">
              <Slide i={i} x={x} dims={dims} active={i === index} onSelect={setIndex}>
                <EnvelopeScene
                  variant={e.key}
                  label={e.label}
                  active={open && i === index}
                  runId={runId}
                  startDelay={startDelay}
                  onReplay={() => setRunId((n) => n + 1)}
                />
              </Slide>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="rvc__nav">
        <button type="button" className="rvc__arrow" aria-label="Previous card colour" disabled={index === 0} onClick={() => go(-1)}>
          <Chevron dir="left" />
        </button>
        <button type="button" className="rvc__arrow" aria-label="Next card colour" disabled={index === envelopes.length - 1} onClick={() => go(1)}>
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  )
}
