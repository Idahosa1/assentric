// Drawn for the empty dashboard, in the app's blues. Decorative only.
export function EmptyIllustration() {
  return (
    <svg className="dash-empty__art" width="220" height="168" viewBox="0 0 220 168" fill="none" aria-hidden="true">
      <defs>
        <pattern id="stripe" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#4cb1ff" />
          <rect width="1.6" height="5" fill="#8bccff" />
        </pattern>
      </defs>
      <ellipse cx="110" cy="92" rx="96" ry="70" fill="#eff8ff" />
      <ellipse cx="110" cy="154" rx="62" ry="6" fill="#dbefff" />

      {/* Main card with an empty chart */}
      <g transform="rotate(-4 98 88)">
        <rect x="46" y="40" width="112" height="92" rx="12" fill="#fff" stroke="#e4e4e4" />
        <rect x="58" y="52" width="40" height="6" rx="3" fill="#ededed" />
        <rect x="58" y="62" width="24" height="4" rx="2" fill="#f1f1f1" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={60 + i * 18} y="78" width="10" height="44" rx="5" fill="#eff8ff" stroke="#dbefff" />
            <rect x={60 + i * 18} y={122 - [14, 26, 8, 34, 20][i]} width="10" height={[14, 26, 8, 34, 20][i]} rx="5" fill={i === 3 ? "url(#stripe)" : "#dbefff"} />
          </g>
        ))}
      </g>

      {/* Small floating score card */}
      <g transform="rotate(6 160 46)">
        <rect x="130" y="22" width="62" height="44" rx="10" fill="#fff" stroke="#e4e4e4" />
        <circle cx="146" cy="38" r="7" fill="#dbefff" />
        <path d="M143 38.4l2.2 2.2 4-4.4" stroke="#4cb1ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="157" y="33" width="26" height="4" rx="2" fill="#ededed" />
        <rect x="157" y="40" width="16" height="4" rx="2" fill="#f1f1f1" />
        <rect x="140" y="53" width="42" height="5" rx="2.5" fill="#eff8ff" />
        <rect x="140" y="53" width="14" height="5" rx="2.5" fill="#66bcff" />
      </g>

      {/* Sparkles */}
      <path d="M36 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#66bcff" />
      <path d="M186 104l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#a5d8ff" />
      <circle cx="30" cy="112" r="3" fill="#dbefff" />
      <circle cx="198" cy="80" r="2.5" fill="#dbefff" />
    </svg>
  );
}
