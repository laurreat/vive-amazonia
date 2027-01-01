export function HeroLeaves({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 220"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M28 200 C90 130 140 90 210 40 C170 120 110 170 28 200 Z" fill="currentColor" fillOpacity="0.16" strokeOpacity="0.8" />
        <path d="M52 188 C100 132 142 96 196 56" strokeOpacity="0.7" />
        <path d="M120 210 C170 150 220 120 290 92 C262 160 205 200 120 210 Z" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.5" />
        <path d="M60 70 q26 -34 62 -30 q-6 36 -34 56 q-30 16 -52 -6 q6 -14 24 -20" fill="currentColor" fillOpacity="0.14" strokeOpacity="0.65" />
        <path d="M250 30 q30 -18 56 -4 q-10 30 -40 40 q-26 4 -34 -16 q4 -14 18 -20" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
        <path d="M20 120 C70 90 120 84 180 96" strokeOpacity="0.35" strokeDasharray="1 10" />
      </g>
    </svg>
  );
}
