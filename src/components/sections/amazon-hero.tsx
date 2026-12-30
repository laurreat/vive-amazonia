/**
 * Ilustración editorial propia (río + canopy amazónico) porque el ZIP no incluye
 * fotografías institucionales. Reemplazar por fotografía oficial real cuando la
 * Fundación la entregue — ver PRODUCT.md "Pendiente".
 */
export function AmazonHeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 810"
      role="img"
      aria-label="Ilustración editorial del río y la selva amazónica"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b5a3c" />
          <stop offset="55%" stopColor="#06392b" />
          <stop offset="100%" stopColor="#04231a" />
        </linearGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f28c00" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a4a33" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="1440" height="810" fill="url(#sky)" />
      <circle cx="1060" cy="150" r="72" fill="#f6c453" opacity="0.9" />
      <circle cx="1060" cy="150" r="118" fill="#f6c453" opacity="0.18" />
      <path
        d="M0 470 C180 400 320 520 520 470 C760 410 900 540 1120 480 C1260 445 1360 470 1440 440 L1440 560 C1200 600 980 520 760 570 C520 625 300 540 0 590 Z"
        fill="#085041"
      />
      <path
        d="M0 560 C240 500 420 610 680 555 C920 505 1080 600 1440 530 L1440 810 L0 810 Z"
        fill="url(#river)"
      />
      <g fill="#04231a">
        <ellipse cx="180" cy="520" rx="230" ry="64" />
        <ellipse cx="560" cy="495" rx="280" ry="72" />
        <ellipse cx="980" cy="525" rx="300" ry="70" />
        <ellipse cx="1300" cy="500" rx="210" ry="58" />
      </g>
      <g stroke="#f6c453" strokeWidth="3" opacity="0.5" fill="none" strokeLinecap="round">
        <path d="M520 660 q120 -18 230 0" />
        <path d="M760 700 q110 -14 210 0" />
        <path d="M180 720 q100 -12 190 0" />
      </g>
      <g fill="#04231a">
        <path d="M640 648 l26 -34 l26 34 z" />
        <rect x="664" y="640" width="4" height="22" />
      </g>
    </svg>
  );
}
