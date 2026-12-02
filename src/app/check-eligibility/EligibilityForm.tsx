'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { useGoogleReCaptcha } from '@/components/ReCaptchaProvider';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import {
  DEBT_BRACKETS,
  EMPLOYMENT,
  INCOME_BRACKETS,
  LOAN_TYPES,
  MISSED_EMI,
  type NotQualifiedReason,
  type Option,
} from '@/lib/eligibility';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
  'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal',
];

type Step = 0 | 1 | 2 | 3 | 4 | 5;
type Result = { qualified: boolean; reason: NotQualifiedReason | null };

const QUESTIONS: { title: string; help: string }[] = [
  { title: 'What kind of loans do you have?', help: 'Choose all that apply.' },
  { title: 'How much do you owe in total?', help: 'Add up all your cards and loans, including interest and charges.' },
  { title: 'What do you do for work?', help: 'Your plan is paid as a monthly fee, so we ask about income.' },
  { title: 'What is your monthly income?', help: 'Take-home pay, after deductions.' },
  { title: 'Have you missed any EMI or card payment?', help: 'Either answer is fine. It helps us plan the call.' },
  { title: 'Where should our legal team call you?', help: 'We only use this to discuss your case.' },
];

function readCookie(name: string): string {
  const match = document.cookie.split(';').map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

/** "within 15 minutes" during 10 AM-8 PM IST, otherwise the next morning. */
function callTimeText(): string {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const mins = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  if (mins >= 600 && mins < 1200) return 'within 15 minutes';
  return mins >= 1200 ? 'tomorrow between 10 AM and 10:30 AM' : 'between 10 AM and 10:30 AM today';
}

const NOT_QUALIFIED_COPY: Record<NotQualifiedReason, { title: string; body: string }> = {
  loan_type: {
    title: 'Our settlement plans cover credit cards and personal loans',
    body: 'Loan app, payday and secured loans (home, car, gold or business) are outside the plans this page offers. The guides below explain your rights with recovery agents.',
  },
  debt: {
    title: 'Our plans are built for dues of ₹3 lakh or more',
    body: 'Below that, a settlement plan usually costs more than it saves. Talking to your lender about a restructured EMI is often the better first step.',
  },
  employment: {
    title: 'A settlement plan needs a steady monthly income',
    body: 'The plan is paid as a monthly fee while we negotiate with your lenders. When you are working again, take this check again.',
  },
  income: {
    title: 'A settlement plan needs ₹25,000 or more a month',
    body: 'The plan is paid as a monthly fee while we negotiate with your lenders, and below this income the fee becomes hard to keep up.',
  },
};

function OptionButton({ option, selected, onClick, multi }: { option: Option; selected: boolean; onClick: () => void; multi?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BA8] ${
        selected ? 'border-[#1D5BA8] bg-[#E3EEFB]' : 'border-[#DCE6F2] bg-white hover:border-[#9DB8DA]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${multi ? 'rounded-md' : 'rounded-full'} ${
          selected ? 'border-[#1D5BA8] bg-[#1D5BA8] text-white' : 'border-[#9DB8DA] bg-white'
        }`}
      >
        {selected ? <span className="text-[11px] leading-none">✓</span> : null}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-medium text-[#0C2756]">{option.label}</span>
        {option.hint ? <span className="text-xs text-[#6B7C93]">{option.hint}</span> : null}
      </span>
    </button>
  );
}

export default function EligibilityForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [step, setStep] = useState<Step>(0);
  const [loanTypes, setLoanTypes] = useState<string[]>([]);
  const [debtBracket, setDebtBracket] = useState('');
  const [employment, setEmployment] = useState('');
  const [incomeBracket, setIncomeBracket] = useState('');
  const [missedEmi, setMissedEmi] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const startedRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step > 0 || result) cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step, result]);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    track('eligibility_start');
  };

  const choose = (setter: (v: string) => void, next: Step) => (value: string) => {
    markStarted();
    setter(value);
    window.setTimeout(() => setStep(next), 180);
  };

  const toggleLoan = (value: string) => {
    markStarted();
    setLoanTypes((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  const validateContact = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.';
    if (!state) next.state = 'Please choose your state.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please check your email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validateContact()) return;
    setSubmitting(true);

    let captchaToken = '';
    try {
      if (executeRecaptcha) captchaToken = await executeRecaptcha('eligibility_submit');
    } catch {
      captchaToken = '';
    }

    const eventId = `elig_${phone}_${Date.now()}`;
    const search = window.location.search || sessionStorage.getItem('credsettle:entry_utm') || '';

    try {
      const res = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          email: email.trim(),
          state,
          loanTypes,
          debtBracket,
          employment,
          incomeBracket,
          missedEmi,
          captchaToken,
          eventId,
          fbc: readCookie('_fbc'),
          fbp: readCookie('_fbp'),
          submissionUrl: window.location.href,
          utmParams: Object.fromEntries(new URLSearchParams(search)),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');

      const sendLead = data.qualified && !data.suspect;
      window.fbq?.('track', sendLead ? 'Lead' : 'Contact', {}, { eventID: data.eventId || eventId });
      track('eligibility_submit', { qualified: Boolean(data.qualified) });
      try {
        localStorage.setItem('credsettle:user_phone', phone);
        if (email.trim()) localStorage.setItem('credsettle:user_email', email.trim().toLowerCase());
      } catch {
        /* storage can be blocked in in-app browsers */
      }
      setResult({ qualified: Boolean(data.qualified), reason: data.reason ?? null });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div ref={cardRef} className="min-w-0 scroll-mt-4 rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-[0_8px_24px_rgba(12,39,86,0.06)] md:p-7">
        {result.qualified ? (
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-full bg-[#E2F3EA] px-3 py-1 text-xs font-semibold text-[#1C7C4E]">You qualify</span>
            <h2 className="text-2xl font-semibold leading-snug">Your free case review is booked</h2>
            <p className="text-[15px] leading-relaxed text-[#33475F]">
              Our legal team will call you on <b className="text-[#0C2756]">+91 {phone}</b> {callTimeText()}. Please keep your
              phone nearby and answer calls from unknown numbers today.
            </p>
            <ol className="flex flex-col gap-2 rounded-xl bg-[#F4F8FC] p-4 text-[14px] text-[#33475F]">
              <li><b className="text-[#0C2756]">On the call:</b> we go through your cards, loans and any notices.</li>
              <li><b className="text-[#0C2756]">Keep ready:</b> your credit report (CIBIL) if you have it, and recent lender messages.</li>
              <li><b className="text-[#0C2756]">Then:</b> you get a settlement plan with a fixed monthly fee before you pay anything.</li>
            </ol>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I just checked my eligibility on CredSettle and qualified.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[#0C9A5A] px-5 py-3.5 text-[15px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C9A5A] focus-visible:ring-offset-2"
            >
              Message us on WhatsApp
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-full bg-[#FBF0DC] px-3 py-1 text-xs font-semibold text-[#9A5F0D]">Not a match for this plan</span>
            <h2 className="text-2xl font-semibold leading-snug">{NOT_QUALIFIED_COPY[result.reason ?? 'debt'].title}</h2>
            <p className="text-[15px] leading-relaxed text-[#33475F]">{NOT_QUALIFIED_COPY[result.reason ?? 'debt'].body}</p>
            <p className="text-[14px] text-[#4A5D78]">We have saved your details. If another plan fits your case, our team may contact you.</p>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#4A5D78]">Free guides</span>
              <a href="/rbi-rules-for-recovery-agents" className="rounded-xl border border-[#DCE6F2] px-4 py-3 text-[14px] font-medium hover:border-[#9DB8DA]">RBI rules recovery agents must follow</a>
              <a href="/stop-recovery-agent-harassment" className="rounded-xl border border-[#DCE6F2] px-4 py-3 text-[14px] font-medium hover:border-[#9DB8DA]">How to stop recovery agent harassment</a>
              {result.reason === 'loan_type' ? (
                <a href="/7-day-loan-app-harassment-morphed-photos" className="rounded-xl border border-[#DCE6F2] px-4 py-3 text-[14px] font-medium hover:border-[#9DB8DA]">Loan app harassment and morphed photos</a>
              ) : null}
            </div>
          </div>
        )}
      </div>
    );
  }

  const progress = Math.round(((step + 1) / QUESTIONS.length) * 100);
  const q = QUESTIONS[step];

  return (
    <div ref={cardRef} className="min-w-0 scroll-mt-4 rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-[0_8px_24px_rgba(12,39,86,0.06)] md:p-7">
      <div className="mb-5 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-medium text-[#4A5D78]">
          <span>Step {step + 1} of {QUESTIONS.length}</span>
          {step > 0 ? (
            <button type="button" onClick={() => setStep((s) => (s - 1) as Step)} className="rounded px-1 text-[#1D5BA8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BA8]">
              ← Back
            </button>
          ) : null}
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8EEF6]" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-[#1D5BA8] transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-1 flex flex-col gap-1">
          <span className="text-xl font-semibold leading-snug text-[#0C2756]">{q.title}</span>
          <span className="text-[13px] text-[#6B7C93]">{q.help}</span>
        </legend>

        {step === 0 ? (
          <>
            {LOAN_TYPES.map((o) => (
              <OptionButton key={o.value} option={o} multi selected={loanTypes.includes(o.value)} onClick={() => toggleLoan(o.value)} />
            ))}
            <button
              type="button"
              disabled={loanTypes.length === 0}
              onClick={() => setStep(1)}
              className="mt-2 rounded-xl bg-[#0C2756] px-5 py-3.5 text-[15px] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BA8] focus-visible:ring-offset-2"
            >
              Next
            </button>
          </>
        ) : null}

        {step === 1 ? DEBT_BRACKETS.map((o) => <OptionButton key={o.value} option={o} selected={debtBracket === o.value} onClick={() => choose(setDebtBracket, 2)(o.value)} />) : null}
        {step === 2 ? EMPLOYMENT.map((o) => <OptionButton key={o.value} option={o} selected={employment === o.value} onClick={() => choose(setEmployment, 3)(o.value)} />) : null}
        {step === 3 ? INCOME_BRACKETS.map((o) => <OptionButton key={o.value} option={o} selected={incomeBracket === o.value} onClick={() => choose(setIncomeBracket, 4)(o.value)} />) : null}
        {step === 4 ? MISSED_EMI.map((o) => <OptionButton key={o.value} option={o} selected={missedEmi === o.value} onClick={() => choose(setMissedEmi, 5)(o.value)} />) : null}

        {step === 5 ? (
          <form onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-4">
            <label htmlFor="elig-name" className="flex flex-col gap-1.5 text-[13px] font-medium text-[#33475F]">
              Full name
              <input id="elig-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-[#DCE6F2] px-4 py-3 text-[15px] text-[#0C2756] focus:border-[#1D5BA8] focus:outline-none focus:ring-2 focus:ring-[#E3EEFB]" />
              {errors.name ? <span className="text-xs text-[#B23A31]">{errors.name}</span> : null}
            </label>
            <label htmlFor="elig-phone" className="flex flex-col gap-1.5 text-[13px] font-medium text-[#33475F]">
              Mobile number
              <span className="flex items-stretch overflow-hidden rounded-xl border border-[#DCE6F2] focus-within:border-[#1D5BA8] focus-within:ring-2 focus-within:ring-[#E3EEFB]">
                <span className="flex items-center bg-[#F4F8FC] px-3 text-[15px] text-[#4A5D78]">+91</span>
                <input id="elig-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').replace(/^0/, '').slice(0, 10))}
                  className="min-w-0 flex-1 px-3 py-3 text-[15px] text-[#0C2756] focus:outline-none" />
              </span>
              {errors.phone ? <span className="text-xs text-[#B23A31]">{errors.phone}</span> : null}
            </label>
            <label htmlFor="elig-state" className="flex flex-col gap-1.5 text-[13px] font-medium text-[#33475F]">
              State
              <select id="elig-state" name="state" value={state} onChange={(e) => setState(e.target.value)}
                className="w-full min-w-0 rounded-xl border border-[#DCE6F2] bg-white px-3 py-3 text-[15px] text-[#0C2756] focus:border-[#1D5BA8] focus:outline-none focus:ring-2 focus:ring-[#E3EEFB]">
                <option value="">Choose your state</option>
                {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.state ? <span className="text-xs text-[#B23A31]">{errors.state}</span> : null}
            </label>
            <label htmlFor="elig-email" className="flex flex-col gap-1.5 text-[13px] font-medium text-[#33475F]">
              <span>Email <span className="font-normal text-[#6B7C93]">(optional)</span></span>
              <input id="elig-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-[#DCE6F2] px-4 py-3 text-[15px] text-[#0C2756] focus:border-[#1D5BA8] focus:outline-none focus:ring-2 focus:ring-[#E3EEFB]" />
              {errors.email ? <span className="text-xs text-[#B23A31]">{errors.email}</span> : null}
            </label>
            {errors.form ? <p role="alert" className="rounded-xl bg-[#FAE6E3] px-4 py-3 text-[14px] text-[#B23A31]">{errors.form}</p> : null}
            <button type="submit" disabled={submitting}
              className="rounded-xl bg-[#0C2756] px-5 py-3.5 text-[15px] font-semibold text-white transition-opacity disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BA8] focus-visible:ring-offset-2">
              {submitting ? 'Checking…' : 'See my result'}
            </button>
            <p className="text-[12px] leading-relaxed text-[#6B7C93]">
              By continuing you agree that CredSettle may call you and message you on WhatsApp about your case. See our{' '}
              <a href="/privacy-policy" className="underline">privacy policy</a>.
            </p>
          </form>
        ) : null}
      </fieldset>
    </div>
  );
}
