// Simple SVG flags. Each one fills a circle or a square, so no clip ids are needed.
const S = ({ children }) => (
  <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {children}
  </svg>
)

const star = (cx, cy, r) => {
  const pts = Array.from({ length: 10 }).map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? r * 0.4 : r
    return `${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`
  })
  return pts.join(' ')
}

const flags = {
  gh: (
    <S>
      <rect width="60" height="14" fill="#ce1126" />
      <rect y="13.3" width="60" height="13.4" fill="#fcd116" />
      <rect y="26.6" width="60" height="13.4" fill="#006b3f" />
      <polygon points={star(30, 20, 6.5)} fill="#111" />
    </S>
  ),
  br: (
    <S>
      <rect width="60" height="40" fill="#009c3b" />
      <polygon points="30,3 56,20 30,37 4,20" fill="#ffdf00" />
      <circle cx="30" cy="20" r="9.5" fill="#002776" />
      <path d="M21 18.5 Q30 15 39 21.5" stroke="#fff" strokeWidth="1.6" fill="none" />
    </S>
  ),
  ca: (
    <S>
      <rect width="60" height="40" fill="#fff" />
      <rect width="15" height="40" fill="#e8112d" />
      <rect x="45" width="15" height="40" fill="#e8112d" />
      <path
        d="M30 7 l2.6 5.2 3.2-1.4 -1.2 6.6 4.2-3.2 1.1 2.4 4.1-1.1 -2 7.2 3.2 2.1 -7.6 6.2 .9 3.4 -6.5-.9 v7 h-1.9 v-7 l-6.5 .9 .9-3.4 -7.6-6.2 3.2-2.1 -2-7.2 4.1 1.1 1.1-2.4 4.2 3.2 -1.2-6.6 3.2 1.4z"
        fill="#e8112d"
        transform="translate(0 -2) scale(1 .92) translate(0 2.4)"
      />
    </S>
  ),
  us: (
    <S>
      <rect width="60" height="40" fill="#fff" />
      {[0, 2, 4, 6].map((i) => (
        <rect key={i} y={i * 5.72} width="60" height="5.72" fill="#b22234" />
      ))}
      <rect width="26" height="21.5" fill="#3c3b6e" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}${c}`} cx={4.6 + c * 5.8} cy={4.6 + r * 6.2} r="1.1" fill="#fff" />
        ))
      )}
    </S>
  ),
  gb: (
    <S>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#c8102e" strokeWidth="2.6" />
      <rect x="25" width="10" height="40" fill="#fff" />
      <rect y="15" width="60" height="10" fill="#fff" />
      <rect x="27" width="6" height="40" fill="#c8102e" />
      <rect y="17" width="60" height="6" fill="#c8102e" />
    </S>
  ),
  fr: (
    <S>
      <rect width="20" height="40" fill="#0055a4" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#ef4135" />
    </S>
  ),
  ng: (
    <S>
      <rect width="20" height="40" fill="#008751" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#008751" />
    </S>
  ),
  it: (
    <S>
      <rect width="20" height="40" fill="#009246" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#ce2b37" />
    </S>
  ),
}

export const flagNames = {
  gh: 'Ghana',
  br: 'Brazil',
  ca: 'Canada',
  us: 'United States',
  gb: 'United Kingdom',
  fr: 'France',
  ng: 'Nigeria',
  it: 'Italy',
}

export default function Flag({ code, className = '' }) {
  return (
    <span className={`flag ${className}`} role="img" aria-label={flagNames[code]}>
      {flags[code]}
    </span>
  )
}
