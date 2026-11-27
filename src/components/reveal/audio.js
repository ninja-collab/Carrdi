// Synthesised sound for the reveal. No audio files: everything is built with
// the Web Audio API, so it runs straight in the browser.

let ctx = null
let master = null
let reverb = null
let noiseBuf = null
let muted = false

const MASTER_LEVEL = 0.9

function makeNoise(c, seconds) {
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  return buf
}

function makeImpulse(c, seconds, decay) {
  const len = Math.floor(c.sampleRate * seconds)
  const buf = c.createBuffer(2, len, c.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
  }
  return buf
}

// Call this inside a click handler the first time, so browsers allow sound.
export function ensureAudio() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.ratio.value = 3
    comp.attack.value = 0.003
    comp.release.value = 0.25
    master = ctx.createGain()
    master.gain.value = muted ? 0 : MASTER_LEVEL
    master.connect(comp)
    comp.connect(ctx.destination)

    reverb = ctx.createConvolver()
    reverb.buffer = makeImpulse(ctx, 1.9, 2.6)
    const wet = ctx.createGain()
    wet.gain.value = 0.22
    reverb.connect(wet)
    wet.connect(master)

    noiseBuf = makeNoise(ctx, 2)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

export function setMuted(next) {
  muted = next
  if (ctx && master) master.gain.setTargetAtTime(next ? 0 : MASTER_LEVEL, ctx.currentTime, 0.02)
}

// Plays the two cues on the same clock as the 8 second animation:
// 1.5s paper rustle (flap opens), 3s card slide. Returns a cancel function.
export function playReveal() {
  const c = ensureAudio()
  if (!c || c.state !== 'running') return () => {}

  const run = c.createGain()
  run.connect(master)
  run.connect(reverb)
  const nodes = []
  const t0 = c.currentTime + 0.04

  const noise = (loop) => {
    const s = c.createBufferSource()
    s.buffer = noiseBuf
    s.loop = !!loop
    nodes.push(s)
    return s
  }

  const burst = (at, dur, type, freq, q, gain, atk, rel) => {
    const s = noise(false)
    const f = c.createBiquadFilter()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    const g = c.createGain()
    g.gain.setValueAtTime(0, at)
    g.gain.linearRampToValueAtTime(gain, at + atk)
    g.gain.exponentialRampToValueAtTime(0.0001, at + atk + rel)
    s.connect(f)
    f.connect(g)
    g.connect(run)
    s.start(at, Math.random() * 1.5, dur + rel + 0.05)
  }

  // 1.5s: flap lifts, soft thump then paper crackle
  const rustleAt = t0 + 1.5
  burst(rustleAt, 0.12, 'lowpass', 420, 0.7, 0.22, 0.006, 0.1)
  for (let i = 0; i < 15; i++) {
    const dt = 0.03 + Math.random() * 0.95
    burst(
      rustleAt + dt,
      0.07 + Math.random() * 0.08,
      'bandpass',
      2200 + Math.random() * 3800,
      0.9 + Math.random(),
      0.04 + Math.random() * 0.09,
      0.003,
      0.05 + Math.random() * 0.06
    )
  }

  // 3s: smooth slide, shaped like the card's ease in and out
  const slideAt = t0 + 3
  const slideLen = 2.5
  const curve = (peak, power) =>
    Float32Array.from({ length: 64 }, (_, i) => {
      const x = i / 63
      return Math.pow(Math.sin(Math.PI * Math.pow(x, 0.8)), power) * peak
    })
  {
    const s = noise(true)
    const bp = c.createBiquadFilter()
    bp.type = 'bandpass'
    bp.Q.value = 1.1
    bp.frequency.setValueAtTime(600, slideAt)
    bp.frequency.exponentialRampToValueAtTime(2400, slideAt + 1.4)
    bp.frequency.exponentialRampToValueAtTime(1500, slideAt + slideLen)
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 3800
    const g = c.createGain()
    g.gain.value = 0
    g.gain.setValueCurveAtTime(curve(0.07, 1.6), slideAt, slideLen)
    s.connect(bp)
    bp.connect(lp)
    lp.connect(g)
    g.connect(run)
    s.start(slideAt, Math.random())
    s.stop(slideAt + slideLen + 0.1)

    const s2 = noise(true)
    const lp2 = c.createBiquadFilter()
    lp2.type = 'lowpass'
    lp2.frequency.value = 700
    const g2 = c.createGain()
    g2.gain.value = 0
    g2.gain.setValueCurveAtTime(curve(0.035, 1.2), slideAt, slideLen)
    s2.connect(lp2)
    lp2.connect(g2)
    g2.connect(run)
    s2.start(slideAt, Math.random())
    s2.stop(slideAt + slideLen + 0.1)
  }

  return () => {
    const now = c.currentTime
    run.gain.cancelScheduledValues(now)
    run.gain.setTargetAtTime(0, now, 0.02)
    setTimeout(() => {
      nodes.forEach((n) => {
        try {
          n.stop()
        } catch (e) {
          /* already stopped */
        }
      })
      run.disconnect()
    }, 220)
  }
}
