// One small picture set in one style: navy outline with white and sun-yellow fills, drawn in a 96 box.
import type { ReactNode } from 'react';

const PICTURES = {
  home: (
    <>
      <path d="M28 44v28h40V44" fill="#FFFFFF" />
      <path d="M21 48l27-25 27 25" fill="none" />
      <path d="M42 72V56h12v16" fill="#FFC92E" />
    </>
  ),
  ring: (
    <>
      <g transform="rotate(-12 48 48)">
      <rect x="35" y="23" width="26" height="50" rx="6" fill="#FFFFFF"/>
      <path d="M44 66h8" fill="none" />
      </g>
      <path d="M23 34c-5 8-5 20 0 28M73 34c5 8 5 20 0 28" fill="none" stroke="#C4301C" strokeWidth="4.500"/>
    </>
  ),
  help: (
    <>
      <path d="M26 54v-6a22 22 0 0 1 44 0v6" fill="none" />
      <rect x="20" y="50" width="13" height="20" rx="6" fill="#FFC92E"/>
      <rect x="63" y="50" width="13" height="20" rx="6" fill="#FFC92E"/>
      <path d="M69 70c0 6-6 8-13 8" fill="none" />
      <circle cx="53" cy="78" r="3.5" fill="#0C2756" />
    </>
  ),
  threat: (
    <>
      <path d="M24 26h48a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H46L33 75V63h-9a5 5 0 0 1-5-5V31a5 5 0 0 1 5-5z" fill="#FFFFFF" />
      <path d="M48 34v13M48 54.500v.1" fill="none" stroke="#C4301C" strokeWidth="5.500"/>
    </>
  ),
  file: (
    <>
      <rect x="27" y="19" width="42" height="56" rx="5" fill="#FFFFFF"/>
      <path d="M36 32h22M36 41h22M36 50h9" fill="none" />
      <path d="M64 48l13 4.500v10c0 9-5 13-13 16-8-3-13-7-13-16v-10z" fill="#FFC92E" />
      <path d="M58 63l4.500 4.500 8-9" fill="none" />
    </>
  ),
  door: (
    <>
      <rect x="46" y="20" width="30" height="55" rx="3" fill="#FFFFFF"/>
      <circle cx="53" cy="49" r="2.2" fill="#0C2756" />
      <circle cx="29" cy="40" r="8.5" fill="#F0A79C" />
      <path d="M16 75V65a13 13 0 0 1 26 0v10" fill="#F0A79C" />
      <path d="M12 75h70" fill="none" />
    </>
  ),
  notice: (
    <>
      <rect x="27" y="19" width="42" height="56" rx="5" fill="#FFFFFF"/>
      <path d="M36 31h24M36 40h24M36 49h10" fill="none" />
      <path d="M55 64l-4 16 9-5 9 5-4-16" fill="#0A58CC" />
      <circle cx="60" cy="59" r="10" fill="#FFC92E" />
    </>
  ),
  review: (
    <>
      <rect x="23" y="19" width="40" height="53" rx="5" fill="#FFFFFF"/>
      <path d="M32 31h22M32 40h13" fill="none" />
      <circle cx="58" cy="54" r="14" fill="#DCEDFF" />
      <path d="M68.500 64.500l10 10" fill="none" strokeWidth="6.500"/>
    </>
  ),
  talk: (
    <>
      <path d="M21 22h34a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H37L27 59v-9h-6a5 5 0 0 1-5-5V27a5 5 0 0 1 5-5z" fill="#FFFFFF" />
      <path d="M45 42h30a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5h-4v9l-10-9H45a5 5 0 0 1-5-5V47a5 5 0 0 1 5-5z" fill="#FFC92E" />
      <path d="M50 56h20" fill="none" />
    </>
  ),
  coin: (
    <>
      <circle cx="48" cy="48" r="28" fill="#FFC92E" />
      <path d="M39 35h18M39 43.500h18M39 35h6c11 0 11 17 0 17h-6l14 12" fill="none" strokeWidth="4"/>
    </>
  ),
  noc: (
    <>
      <rect x="27" y="19" width="42" height="56" rx="5" fill="#FFFFFF"/>
      <path d="M36 32h24" fill="none" />
      <path d="M37 50l8 8 15-17" fill="none" stroke="#0A58CC" strokeWidth="6"/>
    </>
  ),
  wallet: (
    <>
      <path d="M25 34l33-13v13" fill="#FFC92E" />
      <rect x="19" y="34" width="56" height="40" rx="7" fill="#FFFFFF"/>
      <rect x="56" y="47" width="23" height="14" rx="7" fill="#FFC92E"/>
    </>
  ),
  card: (
    <>
      <rect x="16" y="27" width="64" height="43" rx="7" fill="#FFFFFF"/>
      <path d="M16 40h64" fill="none" strokeWidth="8"/>
      <path d="M25 58h14" fill="none" />
      <circle cx="66" cy="57" r="5" fill="#FFC92E" />
    </>
  ),
  bag: (
    <>
      <path d="M37 36v-9h22v9" fill="none" />
      <rect x="17" y="36" width="62" height="39" rx="6" fill="#FFFFFF"/>
      <path d="M17 53h62" fill="none" />
      <rect x="43" y="47" width="10" height="12" rx="2" fill="#FFC92E"/>
    </>
  ),
  car: (
    <>
      <path d="M15 63V51l9-4 8-14h31l9 14 9 4v12z" fill="#FFC92E" />
      <path d="M33 47h30l-5.500-9h-19z" fill="#FFFFFF" />
      <circle cx="32" cy="65" r="7.5" fill="#FFFFFF" />
      <circle cx="64" cy="65" r="7.5" fill="#FFFFFF" />
    </>
  ),
  app: (
    <>
      <rect x="31" y="17" width="34" height="62" rx="8" fill="#FFFFFF"/>
      <rect x="39" y="29" width="8" height="8" rx="2" fill="#FFC92E"/>
      <rect x="51" y="29" width="8" height="8" rx="2" fill="#DCEDFF"/>
      <rect x="39" y="42" width="8" height="8" rx="2" fill="#DCEDFF"/>
      <rect x="51" y="42" width="8" height="8" rx="2" fill="#FFC92E"/>
      <path d="M44 69h8" fill="none" />
    </>
  ),
  bank: (
    <>
      <path d="M17 41l31-20 31 20z" fill="#FFC92E" />
      <path d="M27 47v18M41 47v18M55 47v18M69 47v18" fill="none" />
      <path d="M20 73h56" fill="none" strokeWidth="6"/>
    </>
  ),
  gauge: (
    <>
      <path d="M20 64a28 28 0 0 1 56 0" fill="none" stroke="#0C2756" strokeWidth="16" strokeLinecap="butt"/>
      <path d="M20 64a28 28 0 0 1 56 0" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="butt"/>
      <path d="M20 64a28 28 0 0 1 56 0" fill="none" stroke="#FFC92E" strokeWidth="10" strokeLinecap="butt" pathLength="100" strokeDasharray="68 100"/>
      <path d="M48 65l13-17" fill="none" strokeWidth="5"/>
      <circle cx="48" cy="65" r="5" fill="#0C2756" />
    </>
  ),
  person: (
    <>
      <path d="M23 77c0-31 50-31 50 0z" fill="#FFC92E" />
      <circle cx="48" cy="35" r="14" fill="#FFFFFF" />
    </>
  ),
  shield: (
    <>
      <path d="M48 16l28 9.500v21C76 64 65 75 48 81 31 75 20 64 20 46.500v-21z" fill="#0A58CC" />
      <path d="M35 48l9.500 9.500L62 39" fill="none" stroke="#FFFFFF" strokeWidth="6.500"/>
    </>
  ),
  heart: (
    <>
      <path d="M48 76S20 59 20 39a14 14 0 0 1 28-5 14 14 0 0 1 28 5c0 20-28 37-28 37z" fill="#FFC92E" />
    </>
  ),
  eye: (
    <>
      <path d="M14 48s13-21 34-21 34 21 34 21-13 21-34 21S14 48 14 48z" fill="#FFFFFF" />
      <circle cx="48" cy="48" r="11" fill="#FFC92E" />
      <circle cx="48" cy="48" r="3.5" fill="#0C2756" />
    </>
  ),
  rise: (
    <>
      <rect x="20" y="56" width="14" height="19" rx="2" fill="#FFFFFF"/>
      <rect x="41" y="43" width="14" height="32" rx="2" fill="#FFFFFF"/>
      <rect x="62" y="25" width="14" height="50" rx="2" fill="#FFC92E"/>
    </>
  ),
  send: (
    <>
      <path d="M17 47l62-26-20 56-15-22z" fill="#FFFFFF" />
      <path d="M79 21L44 55" fill="none" />
      <path d="M44 55v20l8-10" fill="#FFC92E" />
    </>
  ),
  call: (
    <>
      <g transform="translate(20 20) scale(2.350)">
      <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="#FFC92E" strokeWidth="1.500"/>
      </g>
    </>
  ),
  cal: (
    <>
      <rect x="20" y="26" width="56" height="49" rx="6" fill="#FFFFFF"/>
      <path d="M20 41h56" fill="none" />
      <path d="M34 19v13M62 19v13" fill="none" />
      <rect x="52" y="51" width="13" height="13" rx="3" fill="#FFC92E"/>
    </>
  ),
  lock: (
    <>
      <path d="M34 45V34a14 14 0 0 1 27-5" fill="none" />
      <rect x="25" y="45" width="46" height="31" rx="6" fill="#FFC92E"/>
      <circle cx="48" cy="60" r="4" fill="#0C2756" />
    </>
  ),
  safe: (
    <>
      <path d="M33 45V35a15 15 0 0 1 30 0v10" fill="none" />
      <rect x="25" y="45" width="46" height="31" rx="6" fill="#FFC92E"/>
      <circle cx="48" cy="60" r="4" fill="#0C2756" />
    </>
  ),
  gold: (
    <>
      <path d="M32 24h32l14 18-30 35L18 42z" fill="#FFC92E" />
      <path d="M18 42h60M39 42l9 35 9-35" fill="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type PicName = keyof typeof PICTURES;

/** The bare drawing, for use inside a bigger svg. */
export function PicShape({ name, x = 0, y = 0, size = 96, disc }: { name: PicName; x?: number; y?: number; size?: number; disc?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 96})`}>
      {disc && <circle cx="48" cy="48" r="48" fill={disc} />}
      <g
        transform={disc ? 'translate(2.88 2.88) scale(.94)' : undefined}
        fill="none"
        stroke="#0C2756"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PICTURES[name]}
      </g>
    </g>
  );
}

/** A picture on a round ground. Decorative: the words beside it carry the meaning. */
export default function Pic({ name, className = '', disc = '#CFE4FB' }: { name: PicName; className?: string; disc?: string }) {
  return (
    <svg className={`pic ${className}`} viewBox="0 0 96 96" aria-hidden="true">
      <PicShape name={name} disc={disc} />
    </svg>
  );
}
