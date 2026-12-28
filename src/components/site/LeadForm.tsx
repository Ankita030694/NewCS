'use client';

import { useEffect, useRef, useState } from 'react';
import { useGoogleReCaptcha } from '@/components/ReCaptchaProvider';
import { DEBT_BRACKETS, getNuanceForPath, normalizePhoneNumber } from '@/components/InteractiveLeadFunnel';
import Field from './Field';
import { emailProblem, phoneProblem, sendLead } from './lead';
import { ASK_EVENT, FIRST_QUESTION } from './site';

const EMPTY = { step: 1, issue: '', debt: '', name: '', number: '', email: '' };
type Answers = typeof EMPTY;

/** The three-step assessment. `like` is the live page whose questions it asks. */
export default function LeadForm({ like }: { like: '/' | '/services' }) {
  const wording = getNuanceForPath(like);
  const storageKey = `credsettle:draft:${like}`;
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [a, setA] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const question = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);

  const go = (change: Partial<Answers>) => {
    moved.current = true;
    setErrors({});
    setA((old) => ({ ...old, ...change }));
  };

  // Keep answers if the visitor reloads or comes back in the same tab
  useEffect(() => {
    try {
      let saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
      // a problem picked in the header of another page answers the first question
      const asked = sessionStorage.getItem(ASK_EVENT);
      if (asked !== null) {
        sessionStorage.removeItem(ASK_EVENT);
        saved = { ...saved, issue: getNuanceForPath(like).options1[Number(asked)], step: 2 };
        sessionStorage.setItem(storageKey, JSON.stringify(saved));
      }
      if (saved) setA({ ...EMPTY, ...saved });
    } catch {
      // Ignore storage errors
    }
  }, [storageKey, like]);

  useEffect(() => {
    if (a === EMPTY) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(a));
    } catch {
      // Ignore storage errors
    }
  }, [a, storageKey]);

  // Buttons elsewhere on the page answer the first question for the visitor, or just open it
  useEffect(() => {
    const onAsk = (e: Event) => {
      const issue = (e as CustomEvent<number>).detail;
      go(issue === FIRST_QUESTION ? { step: 1 } : { issue: wording.options1[issue], step: 2 });
    };
    window.addEventListener(ASK_EVENT, onAsk);
    return () => window.removeEventListener(ASK_EVENT, onAsk);
  }, [wording.options1]);

  // Move keyboard and screen reader focus to the new question
  useEffect(() => {
    if (moved.current) question.current?.focus({ preventScroll: true });
  }, [a.step]);

  const type = (key: 'name' | 'number' | 'email', value: string) => {
    setA((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: '', form: '' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!a.issue) return go({ step: 1 });
    if (!a.debt) return go({ step: 2 });

    const found: Record<string, string> = {
      name: a.name.trim() ? '' : 'Please enter your full name',
      number: phoneProblem(a.number),
      email: emailProblem(a.email),
    };
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) {
      document.getElementById(`lead-${first}`)?.focus();
      return;
    }

    setSending(true);
    try {
      await sendLead(
        'funnel',
        {
          name: a.name,
          number: a.number,
          email: a.email,
          state: 'India',
          message: `[Assessment Funnel - ${wording.badge}] Issue: ${a.issue} | Total Debt: ${a.debt}`,
          harassment: /harass|payday/i.test(a.issue) ? 'Yes' : '',
        },
        async () => (executeRecaptcha ? executeRecaptcha('interactive_funnel_submit') : '')
      );
      sessionStorage.removeItem(storageKey);
      window.location.href = '/thank-you';
    } catch (err) {
      setErrors({ form: (err as Error).message });
      setSending(false);
    }
  };

  const choices = (list: string[], chosen: string, pick: (t: string) => void) => (
    <div className="choices">
      {list.map((t) => (
        <button key={t} type="button" aria-pressed={chosen === t} onClick={() => pick(t)}>
          {t}
        </button>
      ))}
    </div>
  );

  return (
    <div id="assess" data-clarity-mask="true" className="form-card">
      <div className="form-top">
        <h2>{wording.title}</h2>
        <span>Step {a.step} of 3</span>
      </div>
      <div className="progress" aria-hidden="true">
        <div style={{ width: ['33%', '66%', '90%'][a.step - 1] }} />
      </div>

      {a.step === 1 && (
        <>
          <p className="small">{wording.subtitle}</p>
          <p className="question" ref={question} tabIndex={-1}>
            {wording.question1.replace(/^\d+\.\s*/, '')}
          </p>
          {choices(wording.options1, a.issue, (issue) => go({ issue, step: 2 }))}
        </>
      )}

      {a.step === 2 && (
        <>
          <p className="small">
            You chose: <strong>{a.issue}</strong>
          </p>
          <p className="question" ref={question} tabIndex={-1}>
            What is your total debt across credit cards, personal loans and app loans?
          </p>
          {choices(DEBT_BRACKETS, a.debt, (debt) => go({ debt, step: 3 }))}
          <button type="button" className="text-btn" onClick={() => go({ step: 1 })}>
            Back
          </button>
        </>
      )}

      {a.step === 3 && (
        <>
          <p className="question" ref={question} tabIndex={-1}>
            Let us help you resolve your loan issue
          </p>
          <p className="small">
            Share your contact details so our legal team can connect with you, explain your relief options, and help protect you from harassment.
          </p>
          <form onSubmit={submit} noValidate>
            <Field id="lead-name" label="Full Name" error={errors.name}>
              <input type="text" autoComplete="name" placeholder="Enter your name" value={a.name} onChange={(e) => type('name', e.target.value)} />
            </Field>
            <Field id="lead-number" label="Mobile Number (+91)" error={errors.number}>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="10-digit number"
                value={a.number}
                onChange={(e) => type('number', normalizePhoneNumber(e.target.value))}
              />
            </Field>
            <Field id="lead-email" label="Email Address" error={errors.email}>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={a.email}
                onChange={(e) => type('email', e.target.value)}
              />
            </Field>
            {errors.form && (
              <p className="error" role="alert">
                {errors.form}
              </p>
            )}
            <button type="submit" className="btn wide" disabled={sending}>
              {sending ? 'Sending...' : 'Get Your Free Consultation'}
            </button>
            <p className="small">* We do not provide loans. We only provide legal assistance in loan settlement.</p>
          </form>
          <button type="button" className="text-btn" onClick={() => go({ step: 2 })}>
            Back
          </button>
        </>
      )}
    </div>
  );
}
