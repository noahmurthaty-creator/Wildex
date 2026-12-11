const PUPIL = { fill: '#000', fillOpacity: 0.45 } as const;

export default function GroupIcon({ group, className = '' }: { group: string; className?: string }) {
  const common = { viewBox: '0 0 48 48', className, 'aria-hidden': true } as const;
  switch (group) {
    case 'reptiles': // snake
      return (
        <svg {...common}>
          <path d="M10 40c-4 0-6-3-6-6s3-6 7-6h16c4 0 6-2 6-4s-2-4-6-4H16" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="12" cy="18" rx="7" ry="5" fill="currentColor" />
          <circle cx="10" cy="16.5" r="1.4" {...PUPIL} />
          <path d="M5 18H1.5M3 18l-1.5-1.5M3 18l-1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'amphibians': // frog
      return (
        <svg {...common}>
          <ellipse cx="24" cy="30" rx="15" ry="10" fill="currentColor" />
          <circle cx="14.500" cy="19" r="5.500" fill="currentColor" />
          <circle cx="33.500" cy="19" r="5.500" fill="currentColor" />
          <circle cx="14.500" cy="19" r="2.200" {...PUPIL} />
          <circle cx="33.500" cy="19" r="2.200" {...PUPIL} />
          <ellipse cx="9" cy="40" rx="7" ry="3" fill="currentColor" />
          <ellipse cx="39" cy="40" rx="7" ry="3" fill="currentColor" />
          <path d="M17 31q7 4 14 0" stroke="#000" strokeOpacity="0.35" strokeWidth="1.600" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'mammals': // cat-like face
      return (
        <svg {...common}>
          <path d="M9 6l11 9-10 8zM39 6L28 15l10 8z" fill="currentColor" />
          <ellipse cx="24" cy="28" rx="16" ry="14" fill="currentColor" />
          <ellipse cx="17.500" cy="26" rx="2.200" ry="3" {...PUPIL} />
          <ellipse cx="30.500" cy="26" rx="2.200" ry="3" {...PUPIL} />
          <path d="M21.500 32h5l-2.500 3z" {...PUPIL} />
          <path d="M24 35q-3 3-6 1M24 35q3 3 6 1" stroke="#000" strokeOpacity="0.4" strokeWidth="1.300" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'birds': // perched bird
      return (
        <svg {...common}>
          <path d="M14 26L3 20l2 12z" fill="currentColor" />
          <ellipse cx="22" cy="28" rx="13" ry="9" fill="currentColor" />
          <circle cx="32" cy="17" r="7" fill="currentColor" />
          <path d="M38 15.500L46 18l-8 3z" fill="currentColor" />
          <circle cx="34" cy="15.500" r="1.500" {...PUPIL} />
          <path d="M16 27q6 6 12-2" stroke="#000" strokeOpacity="0.35" strokeWidth="1.600" fill="none" strokeLinecap="round" />
          <path d="M20 37v6M25 37v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg {...common}>
          <ellipse cx="21" cy="24" rx="15" ry="9" fill="currentColor" />
          <path d="M33 24l13-10v20z" fill="currentColor" />
          <path d="M14 16l7-8 7 8z" fill="currentColor" />
          <circle cx="12" cy="22" r="1.800" {...PUPIL} />
          <path d="M20 17q4 7 0 14" stroke="#000" strokeOpacity="0.3" strokeWidth="1.500" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'arthropods': // spider
      return (
        <svg {...common}>
          <g stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M18 25L8 19l-4 5M18 29L5 29l-3 6M19 33L9 40l-2 6M19 22L11 12" />
            <path d="M30 25l10-6 4 5M30 29l13 0 3 6M29 33l10 7 2 6M29 22l8-10" />
          </g>
          <ellipse cx="24" cy="30" rx="8" ry="9" fill="currentColor" />
          <circle cx="24" cy="18" r="5" fill="currentColor" />
          <circle cx="22" cy="17" r="1.100" {...PUPIL} />
          <circle cx="26" cy="17" r="1.100" {...PUPIL} />
        </svg>
      );
    case 'crustaceans': // crab
      return (
        <svg {...common}>
          <g stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" fill="none">
            <path d="M14 30L5 33l-2 6M15 34L8 40l-1 5M34 30l9 3 2 6M33 34l7 6 1 5M16 24L9 17M32 24l7-7" />
            <path d="M20 22l-2-6M28 22l2-6" />
          </g>
          <ellipse cx="24" cy="30" rx="13" ry="9" fill="currentColor" />
          <path d="M3 10l6-3 4 5-3 5-7-3z" fill="currentColor" />
          <path d="M45 10l-6-3-4 5 3 5 7-3z" fill="currentColor" />
          <circle cx="17.500" cy="14.500" r="2" fill="currentColor" />
          <circle cx="30.500" cy="14.500" r="2" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M10 38c0-16 10-26 30-28 0 18-10 28-30 28z" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}
