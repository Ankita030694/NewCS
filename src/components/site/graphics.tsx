// The infographics of the new design. Colours are the brand navy, blue and sun-yellow.
import { PicShape, type PicName } from './Pic';
import { SETTLED, YEARS } from './content';

const NAVY = '#0C2756';
const BLUE = '#0A58CC';
const YELLOW = '#FFC92E';
const LINE = '#B9D3F2';
const SOFT = '#CFE4FB';

const WORRY_PICS: [PicName, PicName][] = [
  ['ring', 'help'],
  ['threat', 'file'],
  ['door', 'notice'],
];

/** A worry on the left, a shield in the middle, our answer on the right. */
export function Worries({ items }: { items: { worry: string; title: string; text: string }[] }) {
  return (
    <div className="worries">
      {items.map((w, i) => (
        <div key={w.worry}>
          <svg viewBox="0 0 300 104" aria-hidden="true">
            <PicShape name={WORRY_PICS[i][0]} x={2} y={4} disc="#F9DDD8" />
            <path d="M104 52h26" stroke="#C4301C" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
            <path d="M168 52h24M184 44l9 8-9 8" stroke={BLUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <PicShape name="shield" x={126} y={28} size={48} />
            <PicShape name={WORRY_PICS[i][1]} x={202} y={4} disc={SOFT} />
          </svg>
          <span className="worry">{w.worry}</span>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
        </div>
      ))}
    </div>
  );
}

function CoinRow({ paid }: { paid: boolean }) {
  const stroke = paid ? NAVY : '#8FA8CB';
  return (
    <svg viewBox="0 0 400 76" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${38 + i * 81} 38)`} stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle r="34" fill={paid ? YELLOW : '#FFFFFF'} strokeDasharray={paid ? undefined : '4 6'} />
          <path d="M-7-9h15M-7-2h15M-7-9h5c9 0 9 14 0 14h-5L6 15" fill="none" />
        </g>
      ))}
    </svg>
  );
}

/** Ten coins: five you pay, five waived. */
export function Coins() {
  return (
    <div className="coins">
      <p className="money">
        If you owe <strong className="big">₹10,00,000</strong>
      </p>
      <div>
        <CoinRow paid />
        <p className="money">
          50% waiver, you pay <strong>₹5,00,000</strong>
        </p>
      </div>
      <div>
        <CoinRow paid={false} />
        <p className="money">
          Waived <strong>₹5,00,000</strong>
        </p>
      </div>
      <p className="small">One coin is ₹1,00,000. An example, not an offer. Each lender decides its own terms.</p>
    </div>
  );
}

/** What was owed against what was paid, per bank. */
export function SettledBars() {
  return (
    <div className="bars">
      {SETTLED.map((s) => (
        <div key={s.bank}>
          <p className="money">
            <strong>{s.bank}</strong> <span>owed {s.owed}</span>
          </p>
          <div className="bar">
            <div aria-hidden="true" style={{ width: `${s.percent}%` }} />
            <p style={{ paddingLeft: `calc(${s.percent}% + 14px)` }}>
              paid <strong>{s.paid}</strong>
            </p>
          </div>
        </div>
      ))}
      <p className="small">The full bar is what was owed; the yellow part is what was paid. Figures are from the banks&apos; own settlement letters.</p>
    </div>
  );
}

/** 45 days, with the first-offer window from day 30 to day 45 in yellow. */
export function Days() {
  return (
    <svg viewBox="0 0 450 104" role="img" aria-label="45 days, with day 30 to day 45 marked">
      {Array.from({ length: 45 }, (_, i) => {
        const x = (i % 15) * 30 + 2;
        const y = Math.floor(i / 15) * 34 + 2;
        return (
          <g key={i}>
            <rect x={x} y={y} width="25" height="28" rx="7" fill={i + 1 >= 30 ? YELLOW : SOFT} />
            {[1, 30, 45].includes(i + 1) && (
              <text x={x + 12.5} y={y + 19} textAnchor="middle" fontSize="14" fontWeight="700" fill={NAVY}>
                {i + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** A credit score that dips for a while and then climbs. */
export function ScoreCurve() {
  const curve = 'M14 84C70 84 92 88 118 120S168 158 200 150C270 132 330 84 430 72';
  return (
    <>
      <svg viewBox="0 40 450 150" aria-hidden="true">
        <path d="M0 189h450" stroke={LINE} strokeWidth="3" />
        <path d={`${curve}V188H14z`} fill={SOFT} opacity=".55" />
        <path d={curve} fill="none" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
        <circle cx="168" cy="152" r="11" fill="#fff" stroke={NAVY} strokeWidth="4" />
        <circle cx="426" cy="72" r="17" fill={YELLOW} stroke={NAVY} strokeWidth="4" />
      </svg>
      <p className="curve-labels">
        <span>Lower for a short time</span> <span>Rebuild your score</span>
      </p>
      <p className="small">A simple picture, not a prediction.</p>
    </>
  );
}

/** CredSettle standing between the client and the lender. */
export function Between() {
  return (
    <svg className="between" viewBox="0 0 420 300" role="img" aria-label="CredSettle stands between you and your lender">
      <circle cx="210" cy="132" r="130" fill="#EFF6FD" />
      <circle cx="210" cy="132" r="92" fill="#FBF1C4" />
      <PicShape name="person" x={4} y={84} disc="#DCEDFF" />
      <PicShape name="bank" x={320} y={84} disc="#DCEDFF" />
      <path
        d="M106 132h36M278 132h36M306 123l9 9-9 9M114 123l-9 9 9 9"
        fill="none"
        stroke={BLUE}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <PicShape name="shield" x={142} y={64} size={136} />
      <g fontSize="20" fontWeight="600" fill={NAVY} textAnchor="middle">
        <text x="52" y="212">You</text>
        <text x="210" y="238">CredSettle</text>
        <text x="362" y="212">Your lender</text>
      </g>
    </svg>
  );
}

const SUNS = [
  [32, 214, 14],
  [240, 190, 20],
  [448, 160, 27],
  [656, 118, 35],
  [864, 66, 46],
];

/** The years as a rising sun: across on computers, a growing dot per year on phones. */
export function Sunrise() {
  return (
    <div className="sunrise">
      <svg viewBox="0 0 1040 250" aria-hidden="true">
        <path d="M0 246h1040" stroke={LINE} strokeWidth="3" />
        <path d="M30 214C240 196 420 170 860 66" fill="none" stroke={BLUE} strokeWidth="4" strokeDasharray="1 11" strokeLinecap="round" />
        {SUNS.map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r * 1.42} fill="#FBF1C4" />
            <circle cx={x} cy={y} r={r} fill={YELLOW} />
          </g>
        ))}
      </svg>
      <ol>
        {YEARS.map((y, i) => (
          <li key={y.year}>
            <strong>{y.year}</strong>
            <span className="sun-dot" aria-hidden="true">
              <span style={{ width: 16 + i * 6, height: 16 + i * 6 }} />
            </span>
            <div>
              <h3>{y.title}</h3>
              <p>{y.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Opening hours as a week of bars. The table under it says the same in words. */
export function Week() {
  return (
    <div className="week" aria-hidden="true">
      <div className="week-times">
        <span>10 AM</span>
        <span>7 PM</span>
      </div>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
        <div key={d} className={`week-day${d === 'Sun' ? ' shut' : ''}`}>
          <div />
          <span>{d}</span>
        </div>
      ))}
    </div>
  );
}

/** The phone that went quiet: one calm message and a sunrise. */
export function QuietPhone({ children }: { children: React.ReactNode }) {
  return (
    <div className="quiet" aria-hidden="true">
      <div>
        <span className="quiet-ear" />
        <div className="quiet-note">{children}</div>
        <svg viewBox="0 0 300 300">
          <circle cx="150" cy="150" r="148" fill="#EFF6FD" />
          <circle cx="150" cy="150" r="104" fill="#FBF1C4" />
          <circle cx="150" cy="150" r="60" fill={YELLOW} />
        </svg>
      </div>
    </div>
  );
}

