/** The mark: an S-shaped pipe with a fitting at each end — S for Siarhei, and for siphon. */
export const pipePath = "M33 7 H18 a7.5 7.5 0 0 0 0 15 h6 a7.5 7.5 0 0 1 0 15 H9";

export function LogoMark({ size = 40, id = "lm" }: { size?: number; id?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 44" fill="none" aria-hidden="true" className="logo-mark">
      <defs>
        <linearGradient id={`${id}g`} x1="33" y1="7" x2="9" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#bcd6ff" />
          <stop offset="0.55" stopColor="#4d86ff" />
          <stop offset="1" stopColor="#1f5eff" />
        </linearGradient>
      </defs>
      <path d={pipePath} stroke={`url(#${id}g)`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5 2.5v9M6.5 32.5v9" stroke="#bcd6ff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ sub }: { sub: string }) {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-text">
        <strong>SIARHEI</strong>
        <span>{sub}</span>
      </span>
    </span>
  );
}
