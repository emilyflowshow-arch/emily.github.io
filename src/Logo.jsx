/* Emily Flow logo: gold Nunito wordmark, gold wave, Hebrew name, on black */
const GOLD = '#e3c58f'
const WAVE = '#d9b878'
const BLACK = '#141414'

export default function Logo({ className = '', boxed = true }) {
  return (
    <svg
      viewBox={boxed ? '28 26 344 148' : '40 34 320 132'}
      className={className}
      role="img"
      aria-label="אמילי פלואו Emily Flow"
    >
      {boxed && <rect x="28" y="26" width="344" height="148" rx="16" fill={BLACK} />}
      <text x="200" y="74" textAnchor="middle" direction="ltr"
        fontFamily="'Nunito', sans-serif" fontWeight="700" fontSize="39" letterSpacing="8" fill={GOLD}>
        EMILY FLOW
      </text>
      <path d="M78 104 C118 82 150 126 200 104 S282 82 322 104"
        fill="none" stroke={WAVE} strokeWidth="5.5" strokeLinecap="round" />
      <text x="200" y="156" textAnchor="middle"
        fontFamily="'Rubik', sans-serif" fontWeight="500" fontSize="26" fill={GOLD}>
        אמילי פלואו
      </text>
    </svg>
  )
}
