export default function Logo() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-sm" role="img" aria-label="Samgyupbob Unlimited Logo">
      <circle cx="60" cy="60" r="57" fill="#FFFDF9" stroke="#2A1D17" strokeWidth="3.5" />
      <circle cx="60" cy="60" r="51" fill="none" stroke="#D4B483" strokeWidth="2" strokeDasharray="4 3" />
      <g stroke="#EDE4D3" strokeWidth="2.5" strokeLinecap="round">
        <line x1="34" y1="45" x2="86" y2="45" />
        <line x1="28" y1="53" x2="92" y2="53" />
        <line x1="28" y1="67" x2="92" y2="67" />
        <line x1="34" y1="75" x2="86" y2="75" />
      </g>
      <text x="60" y="25" textAnchor="middle" fill="#C84B31" className="font-kr" fontWeight="900" fontSize="13" letterSpacing="1.5">
        {"\uC0BC\uACB9\uC0B4"}
      </text>
      <rect x="13" y="48" width="94" height="24" rx="12" fill="#2A1D17" />
      <text x="60" y="64" textAnchor="middle" fill="#FFFDF9" className="font-display" fontWeight="900" fontSize="11.5" letterSpacing="0.6">
        SAMGYUPBOB
      </text>
      <path d="M35 83 C32 83 30 86 32 89 C33 90 37 90 38 89 C40 86 38 83 35 83 Z" fill="#D4B483" />
      <path d="M35 81 L35 83" stroke="#2A1D17" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="80" y="83" width="10" height="6" rx="2" fill="#C84B31" transform="rotate(-12 85 86)" />
      <line x1="81" y1="85" x2="89" y2="84" stroke="#FFFDF9" strokeWidth="1.2" />
      <text x="60" y="101" textAnchor="middle" fill="#2A1D17" className="font-display" fontWeight="800" fontSize="9.5" letterSpacing="1.8">
        UNLIMITED
      </text>
    </svg>
  );
}
