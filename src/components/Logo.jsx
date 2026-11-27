// Placeholder planet mark. Swap the SVG for the exported brand logo when ready.
export default function Logo({ size = 28, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <g transform="translate(16 16) rotate(-18)">
        <ellipse rx="8.6" ry="6.6" fill="currentColor" />
        <path d="M-8 -1.2 C-3 -3.6 3 -3.6 8 -1.2" stroke="#f4f4f4" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M-7.4 2 C-3 -0.2 3 -0.2 7.4 2" stroke="#f4f4f4" strokeWidth="1.1" strokeLinecap="round" />
        <ellipse rx="14.5" ry="4.2" stroke="currentColor" strokeWidth="1.8" />
      </g>
    </svg>
  )
}
