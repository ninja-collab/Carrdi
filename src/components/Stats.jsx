import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const stats = [
  { to: 150, suffix: '+', label: 'Countries' },
  { to: 500, prefix: '$', suffix: 'M+', label: 'Processed' },
  { to: 200, suffix: 'K+', label: 'Users' },
  { to: 99.9, suffix: '%', label: 'Uptime', decimals: 1 },
]

function Count({ to, prefix = '', suffix = '', decimals = 0, run, reduce }) {
  const ref = useRef(null)
  const fmt = (v) => `${prefix}${v.toFixed(decimals)}${suffix}`

  useEffect(() => {
    if (!ref.current) return
    if (!run || reduce) {
      ref.current.textContent = fmt(to)
      return
    }
    ref.current.textContent = fmt(0)
    const c = animate(0, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(v)
      },
    })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, reduce, to])

  return <span ref={ref}>{fmt(to)}</span>
}

export default function Stats() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: 'blur(5px)' },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  }

  return (
    <section className="stats" id="stats" ref={ref}>
      <i className="guide guide--l" aria-hidden="true" />
      <i className="guide guide--r" aria-hidden="true" />
      <i className="hiw__line hiw__line--top" aria-hidden="true" />
      <i className="hiw__line hiw__line--bottom" aria-hidden="true" />

      <motion.div
        className="stats__box"
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      >
        <motion.div className="stats__head" variants={rise}>
          <h2>Stats</h2>
          <p>Numbers That Speak For Themselves.</p>
        </motion.div>

        <dl className="stats__list">
          {stats.map((s) => (
            <motion.div className="stat" key={s.label} variants={rise}>
              <dt>
                <Count {...s} run={inView} reduce={reduce} />
              </dt>
              <dd>{s.label}</dd>
            </motion.div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
