// Placeholder partner marks drawn as simple SVG. Replace with real logo files.
const Mark = ({ children }) => (
  <svg className="plogo__mark" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
)

const burst = (n, r1, r2, w = 2) =>
  Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2
    return (
      <line
        key={i}
        x1={16 + Math.cos(a) * r1}
        y1={16 + Math.sin(a) * r1}
        x2={16 + Math.cos(a) * r2}
        y2={16 + Math.sin(a) * r2}
        stroke="currentColor"
        strokeWidth={w}
        strokeLinecap="round"
      />
    )
  })

export const partners = [
  {
    name: 'Imagine AI',
    weight: 700,
    mark: (
      <Mark>
        <path d="M16 3 L20 12 L29 16 L20 20 L16 29 L12 20 L3 16 L12 12 Z" />
      </Mark>
    ),
  },
  {
    name: 'Astra',
    weight: 400,
    mark: (
      <Mark>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="8" width="26" height="16" rx="8" />
          <rect x="8" y="12" width="16" height="8" rx="4" />
        </g>
      </Mark>
    ),
  },
  { name: 'Atlas', weight: 400, mark: <Mark>{burst(12, 5, 12)}</Mark> },
  {
    name: 'Audlabs',
    weight: 400,
    mark: (
      <Mark>
        {[
          [6, 16], [12, 10], [12, 22], [18, 16], [24, 10], [24, 22], [30, 16],
        ].map(([x, y], i) => (
          <circle key={i} cx={x - 2} cy={y} r="2.4" />
        ))}
      </Mark>
    ),
  },
  {
    name: 'Queue',
    weight: 400,
    mark: (
      <Mark>
        <circle cx="9" cy="9" r="5" />
        <circle cx="23" cy="9" r="3.2" />
        <circle cx="9" cy="23" r="3.2" />
        <circle cx="23" cy="23" r="5" />
      </Mark>
    ),
  },
  {
    name: 'Layer',
    weight: 400,
    serif: true,
    mark: (
      <Mark>
        <path d="M4 11 L22 5 L30 8 L12 14 Z" />
        <path d="M2 20 L20 14 L28 17 L10 23 Z" />
      </Mark>
    ),
  },
  {
    name: 'bolt',
    weight: 700,
    mark: (
      <Mark>
        <circle cx="16" cy="16" r="13" />
        <path d="M17 7 L10 18 H15 L14 25 L22 13 H17 Z" fill="#f4f4f4" />
      </Mark>
    ),
  },
  { name: 'Graphite', weight: 400, mark: <Mark>{burst(16, 4, 13, 1.8)}</Mark> },
  {
    name: 'base',
    weight: 700,
    mark: (
      <Mark>
        <circle cx="16" cy="16" r="13" />
        <g fill="#f4f4f4">
          <circle cx="16" cy="10.5" r="3.2" />
          <circle cx="16" cy="21.5" r="3.2" />
          <circle cx="10.5" cy="16" r="3.2" />
          <circle cx="21.5" cy="16" r="3.2" />
        </g>
      </Mark>
    ),
  },
]

export function PartnerLogo({ p }) {
  return (
    <span
      className="plogo"
      style={{ fontWeight: p.weight, fontFamily: p.serif ? 'Georgia, serif' : undefined }}
    >
      {p.mark}
      <span>{p.name}</span>
    </span>
  )
}

function Row({ items, dir }) {
  return (
    <div className={`mq mq--${dir}`}>
      {[0, 1].map((n) => (
        <div className="mq__group" key={n} aria-hidden={n === 1 ? 'true' : undefined}>
          {items.map((p) => (
            <PartnerLogo key={p.name} p={p} />
          ))}
        </div>
      ))}
    </div>
  )
}

// Top row drifts left, bottom row drifts right, both clipped inside the guides.
export function LogoMarquees() {
  return (
    <div className="mqs" role="group" aria-label="Trusted by">
      <Row items={partners.slice(0, 4)} dir="left" />
      <Row items={partners.slice(4)} dir="right" />
    </div>
  )
}
