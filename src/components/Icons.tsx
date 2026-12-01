const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  arrowUpRight: "M7 17 17 7M8 7h9v9",
  phone: "M6.6 3.5 9.3 4l1.2 4-2 1.6a13 13 0 0 0 5.9 5.9l1.6-2 4 1.2.5 2.7a2 2 0 0 1-2 2.1A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2.1-2Z",
  mail: "M3.5 6.5h17v11h-17zM4 7l8 6 8-6",
  pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 8h16M4 16h16",
  plus: "M12 5v14M5 12h14",
  check: "m5 12.5 4.5 4.5L19 7.5",
  play: "M8 5.5v13l11-6.5z",
  chevron: "m6 9 6 6 6-6",
  chevronLeft: "m15 6-6 6 6 6",
  chevronRight: "m9 6 6 6-6 6",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  whatsapp: "M3.6 20.4 5 16.3a8.4 8.4 0 1 1 3 3ZM9.2 8.3c-.3 3.4 3 6.8 6.5 6.6l.9-1.5-2-1.1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2.1Z",
  telegram: "M21 4.2 2.8 11.3l5.7 2 2 6.3 3.3-3.8 5 3.7ZM8.5 13.3 18 7.2",
  instagram: "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 7h.01",
  facebook: "M14 21v-8h3l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8H18V3.1A24 24 0 0 0 15.3 3C12.7 3 11 4.6 11 7.4v2.1H8V13h3v8",
  shield: "M12 3 19 6v5c0 5-3.5 8.6-7 10-3.5-1.4-7-5-7-10V6Zm-3 9 2 2 4-4",
  bolt: "M13 3 5 13.5h6L10 21l8-10.5h-6Z",
  drop: "M12 3.5s6 6.4 6 10.7a6 6 0 0 1-12 0c0-4.3 6-10.7 6-10.7Z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.8 5.8a1.5 1.5 0 0 0 2 2l5.8-5.8a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.2-.6-.6-2.2Z",
  toilet: "M6 3.5h6.5V10H6ZM4 10h15a6 6 0 0 1-6 6H9.5l.8 4.5H6.2L7 15.6A5 5 0 0 1 4 11Z",
  shower: "M5 20.5V8a4 4 0 0 1 8 0M9.5 8h7l-1.6 3h-3.8ZM11 14.5v1M13 15.5v1M15 14.5v1M12 18.5v1M14 18.5v1",
  filter: "M8 3.5h8v3.5H8ZM7 7h10v9.5a3.5 3.5 0 0 1-3.5 3.5h-3A3.5 3.5 0 0 1 7 16.5ZM10 11h4M10 14h4",
  sound: "M4 9.5h3.5L12 5v14l-4.5-4.5H4ZM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11",
  mute: "M4 9.5h3.5L12 5v14l-4.5-4.5H4ZM16.5 9.5l5 5m0-5-5 5",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
