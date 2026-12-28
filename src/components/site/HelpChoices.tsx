'use client';

import { Fragment, useState, type MouseEvent } from 'react';
import AskButton from './AskButton';
import { HARASSMENT, HOME_CARD_TEXT, HOME_LOAN_TEXT, HOME_WORRIES } from './content';
import { Coins, SettledBars, Worries } from './graphics';
import Pic, { type PicName } from './Pic';
import { Plus } from './ui';
import useIsPhone from './useIsPhone';

const DOORS: { pic: PicName; title: string; text: string }[] = [
  { pic: 'ring', title: 'Stop harassment, legally', text: 'Fast legal protection under RBI rules.' },
  { pic: 'wallet', title: 'Loan settlement', text: 'Clear unpaid loans with one lower, one-time payment.' },
  { pic: 'card', title: 'Credit card settlement', text: 'Cut the interest and clear your card balance.' },
];

/** Three big choices: a tap opens the explanation, another tap hides it. Computers start with the first one open. */
export default function HelpChoices() {
  const isPhone = useIsPhone();
  const [picked, setPicked] = useState<number | null | 'start'>('start');
  const open = picked === 'start' ? (isPhone ? null : 0) : picked;
  // Until the first tap, CSS keeps the first box closed on phones, so nothing jumps while the page loads
  const isStart = (i: number) => (picked === 'start' && i === 0) || undefined;

  const toggle = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget;
    setPicked(open === i ? null : i);
    // A long explanation closing above can push the tapped box off the screen
    requestAnimationFrame(() => box.scrollIntoView({ block: 'nearest' }));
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
