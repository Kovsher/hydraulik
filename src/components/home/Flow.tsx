"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { flow, home, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import { clamp, useScrollProgress } from "@/lib/motion";
import { Icon } from "../Icons";

const N = flow.length;

/**
 * Sticky blueprint of a flat's plumbing. Scrolling pushes water from the riser to each fixture in turn
 * (pipes → filter → basin → shower → WC → radiator → drain); the matching service is described on the left.
 * Each segment's fill is a CSS variable --s0…--s6 (0–1) driving stroke-dashoffset.
 */
export function Flow({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useScrollProgress(root, (p) => {
    const el = root.current;
    if (!el) return;
    const t = clamp(p * 1.08) * N; // a little slack at the end so the last step holds
    for (let i = 0; i < N; i++) el.style.setProperty(`--s${i}`, clamp(t - i).toFixed(3));
    el.style.setProperty("--fp", clamp(p).toFixed(3));
    setStep(Math.min(N - 1, Math.floor(t)));
  });

  const on = (i: number) => (step >= i ? " is-on" : "");

  return (
    <section className="flow" ref={root} aria-labelledby="flowTitle">
      <div className="flow-sticky">
        <div className="container flow-grid">
          <div className="flow-text">
            <p className="eyebrow">{home.flowEyebrow[lang]}</p>
            <h2 className="flow-h" id="flowTitle">
              {home.flowTitle[lang]} <span className="accent">{home.flowAccent[lang]}</span>
            </h2>
            <div className="flow-steps">
              {flow.map((f, i) => (
                <div key={f.id} className={`flow-step${i === step ? " is-on" : ""}`} aria-hidden={i !== step}>
                  <span className="mono">
                    {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                  </span>
                  <h3>{f.label[lang]}</h3>
                  <p>{f.body[lang]}</p>
                  <Link href={href(lang, `/services#${f.id}`)} className="text-link" tabIndex={i === step ? 0 : -1}>
                    {ui.allServices[lang]} <Icon name="arrow" size={16} />
                  </Link>
                </div>
              ))}
            </div>
            <div className="flow-progress" aria-hidden="true">
              {flow.map((f, i) => (
                <i key={f.id} className={i <= step ? "is-on" : undefined} />
              ))}
            </div>
          </div>

          <div className="flow-scene" aria-hidden="true">
            <svg viewBox="0 0 1000 640" fill="none">
              <defs>
                <pattern id="fgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" stroke="rgba(120,160,255,.07)" />
                </pattern>
                <linearGradient id="fwater" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#bcd6ff" />
                  <stop offset="1" stopColor="#2f6bff" />
                </linearGradient>
              </defs>
              <rect width="1000" height="640" fill="url(#fgrid)" />

              {/* walls, floor */}
              <path className="fl-wall" d="M40 40V600H980" />
              <path className="fl-dim" d="M40 620H980M40 614v12M980 614v12" />
              <text className="fl-label" x="510" y="636">≈ 6 400 mm</text>

              {/* ---- fixtures (line art; light up when reached) ---- */}
              <g className={`fl-fix${on(1)}`}>
                <rect x="186" y="164" width="48" height="112" rx="12" />
                <rect x="180" y="152" width="60" height="16" rx="4" />
                <path d="M196 196h28M196 214h28M196 232h28" />
                <text className="fl-label" x="248" y="230">RO · 5µm</text>
              </g>
              <g className={`fl-fix${on(2)}`}>
                <path d="M310 236H490" />
                <path d="M332 236q4 58 68 60q64-2 68-60" />
                <rect x="368" y="180" width="22" height="30" rx="5" />
                <path d="M390 190h30a8 8 0 0 1 8 8v14" />
                <path d="M370 176h18" />
                <text className="fl-label" x="436" y="176">G ½″</text>
              </g>
              <g className={`fl-fix${on(3)}`}>
                <path d="M520 470h150" />
                <path d="M520 470v-300" strokeDasharray="4 6" />
                <circle cx="560" cy="340" r="13" />
                <path d="M553 340h14" />
                <path d="M560 186h52v12" />
                <path d="M588 198h48l-7 10h-34z" />
                <text className="fl-label" x="650" y="204">⌀ 250</text>
              </g>
              <g className={`fl-shower${on(3)}`}>
                <path d="M598 216v70M612 220v90M626 216v76" />
              </g>
              <g className={`fl-fix${on(4)}`}>
                <rect x="706" y="186" width="92" height="266" rx="6" strokeDasharray="5 5" />
                <rect x="722" y="200" width="60" height="84" rx="6" />
                <rect x="736" y="300" width="32" height="20" rx="3" />
                <path d="M798 380h58q12 0 12 12q-8 38-48 40h-22z" />
                <text className="fl-label" x="716" y="470">TECE</text>
              </g>
              <g className={`fl-fix${on(5)}`}>
                <rect x="866" y="392" width="100" height="150" rx="8" />
                <path d="M884 406v122M902 406v122M920 406v122M938 406v122M952 406v122" />
                <text className="fl-label" x="872" y="560">75/65 °C</text>
              </g>

              {/* ---- pipes: dim base, then the water fill on top ---- */}
              {[
                "M70 590V110H940",
                "M210 110V152",
                "M380 110V180",
                "M560 110V327",
                "M752 110V200",
                "M940 110V392",
              ].map((d, i) => (
                <g key={i}>
                  <path className="fl-pipe" d={d} />
                  <path className="fl-water" d={d} pathLength={1} style={{ strokeDashoffset: `calc(1 - var(--s${i}, 0))` }} />
                </g>
              ))}
              {/* drain: collects from the WC, shower and basin and leaves at the riser */}
              {["M752 452V580H70", "M600 470V580", "M400 296V580"].map((d, i) => (
                <g key={d}>
                  <path className="fl-pipe fl-drain-base" d={d} />
                  <path className="fl-water fl-drain" d={d} pathLength={1} style={{ strokeDashoffset: `calc(1 - var(--s6, 0))`, transitionDelay: `${i * 80}ms` }} />
                </g>
              ))}

              {/* valve on the riser + flow arrow */}
              <path className={`fl-valve${on(0)}`} d="M56 470h28l-28 26h28z" />
              <text className="fl-label" x="88" y="600">DN 110</text>
              <text className="fl-label" x="92" y="100">PE-Xc 20×2</text>

              {/* numbered markers */}
              {[
                [70, 300],
                [210, 120],
                [380, 120],
                [560, 120],
                [752, 120],
                [940, 120],
                [300, 580],
              ].map(([x, y], i) => (
                <g key={i} className={`fl-node${on(i)}${i === step ? " is-now" : ""}`} transform={`translate(${x} ${y})`}>
                  <circle r="13" />
                  <text y="4">{i + 1}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
