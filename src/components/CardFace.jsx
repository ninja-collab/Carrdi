import { BRAND } from '../brand.js'

const Planet = () => (
  <svg className="cf__planet" viewBox="0 0 44 28" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="gold-sphere" cx="38%" cy="32%" r="75%">
        <stop offset="0" stopColor="#fff3cd" />
        <stop offset="0.5" stopColor="#d9b865" />
        <stop offset="1" stopColor="#a7803a" />
      </radialGradient>
    </defs>
    <g transform="translate(22 14) rotate(-14)">
      <ellipse rx="9" ry="7.4" fill="url(#gold-sphere)" />
      <ellipse rx="19.5" ry="4.6" stroke="#e3c97f" strokeWidth="1.4" />
    </g>
  </svg>
)

const Chip = () => (
  <svg className="cf__chip" viewBox="0 0 40 32" aria-hidden="true">
    <defs>
      <linearGradient id="gold-chip" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3e8c8" />
        <stop offset="1" stopColor="#c6b283" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="38" height="30" rx="7" fill="url(#gold-chip)" />
    <g stroke="rgba(70,55,20,.45)" strokeWidth="1" fill="none">
      <path d="M1 11 H12 V21 H1 M39 11 H28 V21 H39" />
      <path d="M12 1 V31 M28 1 V31 M12 16 H28" />
    </g>
  </svg>
)

const Mastercard = () => (
  <span className="cf__mc" aria-hidden="true">
    <i />
    <i />
  </span>
)

// variant: 'black' | 'blue' | 'white'. Sized entirely by its container width.
// Pass `holder` (even an empty string) to show the personalised layout:
// wordmark top right, masked number, and the cardholder name as it is typed.
export default function CardFace({ variant = 'black', className = '', holder }) {
  const personal = holder !== undefined
  const text = (holder || '').trim().toUpperCase()
  const size = Math.min(4.5, 58 / (Math.max(text.length, 9) * 0.74))

  return (
    <div className={`cf cf--${variant} ${personal ? 'cf--personal' : ''} ${className}`}>
      <div className="cf__body">
        <Planet />
        <Chip />
        {personal ? (
          <>
            <span className="cf__brand">{BRAND}</span>
            <span className="cf__num" aria-hidden="true">
              {'\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022'}
            </span>
            <span className={`cf__holder ${text ? '' : 'is-empty'}`} style={{ fontSize: `${size}cqw` }}>
              {text || 'YOUR NAME'}
            </span>
          </>
        ) : (
          <span className="cf__name">{BRAND}</span>
        )}
        <Mastercard />
      </div>
    </div>
  )
}
