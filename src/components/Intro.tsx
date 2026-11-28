import { pipePath } from "./Logo";

/**
 * First-visit curtain: water runs through the S-pipe, a drop falls, the curtain lifts.
 * Pure CSS so content never waits for JavaScript; html.no-intro hides it on repeat views.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <svg className="intro-mark" viewBox="0 0 42 44" fill="none">
        <defs>
          <linearGradient id="introG" x1="33" y1="7" x2="9" y2="37" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#d6e6ff" />
            <stop offset="0.55" stopColor="#4d86ff" />
            <stop offset="1" stopColor="#1f5eff" />
          </linearGradient>
        </defs>
        <path d={pipePath} stroke="rgba(150,190,255,.12)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="intro-flow" d={pipePath} pathLength={100} stroke="url(#introG)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="intro-fit" d="M35.5 2.5v9M6.5 32.5v9" stroke="#bcd6ff" strokeWidth="3" strokeLinecap="round" />
        <path className="intro-drop" d="M6.5 44c-1.6 0-2.6-1.1-2.6-2.5 0-1.5 2.6-4.5 2.6-4.5s2.6 3 2.6 4.5c0 1.4-1 2.5-2.6 2.5Z" fill="#8fb4ff" />
      </svg>
      <span className="intro-word">SIARHEI · HYDRAULIK</span>
    </div>
  );
}
