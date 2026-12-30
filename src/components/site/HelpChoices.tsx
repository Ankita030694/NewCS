'use client';

import { Fragment, useState, type MouseEvent } from 'react';
import AskButton from './AskButton';
import { HARASSMENT, HOME_CARD_TEXT, HOME_LOAN_TEXT, HOME_WORRIES, SERVICES } from './content';
import { Coins, ScoreCurve, SettledBars, Worries } from './graphics';
import Pic, { type PicName } from './Pic';
import { FIRST_QUESTION } from './site';
import { Plus } from './ui';
import useIsPhone from './useIsPhone';

const DOORS: { pic: PicName; title: string; text: string }[] = [
  { pic: 'ring', title: 'Stop harassment, legally', text: 'Fast legal protection under RBI rules.' },
  { pic: 'wallet', title: 'Personal loan settlement', text: 'Clear unpaid loans with one lower, one-time payment.' },
  { pic: 'card', title: 'Credit card settlement', text: 'Cut the interest and clear your card balance.' },
  { pic: 'bag', title: 'Business loan settlement', text: 'Settle dues and help your business recover.' },
  { pic: 'car', title: 'Car loan settlement', text: 'Pay a lower amount and protect your vehicle.' },
  { pic: 'app', title: 'App loan settlement', text: 'Stop threats from loan apps and close the loan.' },
  { pic: 'bank', title: 'NBFC loan settlement', text: 'Settle dues with finance companies, legally.' },
  { pic: 'gauge', title: 'Rebuild & boost your credit score', text: 'Fix report errors and keep your score high.' },
];

/** The rest of the list on Services, in the same order as DOORS. `issue` is the form answer each one picks. */
const MORE = SERVICES.slice(2);
const MORE_ISSUES = [1, 1, 2, 1, FIRST_QUESTION];

/** Big choices, one per service: a tap opens the explanation, another tap hides it. Computers start with the first one open. */
export default function HelpChoices() {
  const isPhone = useIsPhone();
  const [picked, setPicked] = useState<number | null | 'start'>('start');
  const open = picked === 'start' ? (isPhone ? null : 0) : picked;
  // Until the first tap, CSS keeps the first box closed on phones, so nothing jumps while the page loads
  const isStart = (i: number) => (picked === 'start' && i === 0) || undefined;

  const toggle = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget;
    const opening = open !== i;
    setPicked(opening ? i : null);
    requestAnimationFrame(() => {
      // A long explanation closing above can push the tapped box off the screen
      box.scrollIntoView({ block: 'nearest' });
      if (isPhone || !opening) return;
      // On computers it opens under all the boxes, so bring its first lines into view and keep the box on screen
      const top = box.nextElementSibling!.getBoundingClientRect().top;
      const down = Math.min(top - window.innerHeight * 0.45, box.getBoundingClientRect().top - 16);
      if (down > 0) window.scrollBy({ top: down, behavior: 'smooth' });
    });
  };

  const panels = [
    <div key="stop" className="panel panel-stop">
      <h3>{HARASSMENT.title}</h3>
      <p className="lead">{HARASSMENT.intro}</p>
      <Worries items={HOME_WORRIES} />
      <p className="panel-close">{HARASSMENT.close}</p>
      <AskButton issue={0}>Get legal help with harassment</AskButton>
    </div>,
    <div key="loan" className="panel panel-two">
      <div className="panel-text">
        <h3>Personal Loan Settlement</h3>
        <p className="lead">{HOME_LOAN_TEXT}</p>
      </div>
      <Coins />
      <AskButton issue={1}>Check your eligibility</AskButton>
    </div>,
    <div key="card" className="panel panel-two">
      <div className="panel-text">
        <h3>Credit Card Settlement</h3>
        <p className="lead">{HOME_CARD_TEXT}</p>
      </div>
      <div className="panel-side">
        <h4>Loan Settlement Success Stories: Real Results, Real Proof</h4>
        <SettledBars />
      </div>
      <AskButton issue={1}>Check your eligibility</AskButton>
    </div>,
    ...MORE.map((s, i) => (
      <div key={s.title} className="panel panel-two panel-more">
        <div className="panel-text">
          <h3>{s.title}</h3>
          <p className="lead">{s.text}</p>
        </div>
        {s.points.length > 0 ? (
          <div className="panel-points">
            <Pic name={s.pic} />
            <ul className="ticks">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="panel-side">
            <ScoreCurve />
          </div>
        )}
        <AskButton issue={MORE_ISSUES[i]}>Check your eligibility</AskButton>
      </div>
    )),
  ];

  return (
    <div className="doors" role="group" aria-label="Choose a service">
      {DOORS.map((d, i) => (
        <Fragment key={d.title}>
          <button type="button" className="door" aria-expanded={open === i} aria-controls={`help-${i}`} data-start={isStart(i)} onClick={(e) => toggle(i, e)}>
            <Pic name={d.pic} />
            <span>
              <strong>{d.title}</strong>
              {d.text}
            </span>
            <Plus />
          </button>
          <div id={`help-${i}`} className="door-panel" data-start={isStart(i)} hidden={open !== i}>
            {panels[i]}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
