/**
 * Qualifying rules for the Meta ad landing page (/check-eligibility).
 * Owner decisions, 2026-12-02: credit cards and bank/NBFC personal loans only, total debt ₹3 lakh or more,
 * monthly income of ₹25,000 or more from a job or business. The form was cut to these three questions plus
 * name and mobile; work type, state and missed EMIs are asked on the call.
 * The server re-checks every answer with these same rules; the browser result is only for display.
 */

export type Option = { value: string; label: string; hint?: string };

export const LOAN_TYPES: Option[] = [
  { value: 'credit_card', label: 'Credit card' },
  { value: 'bank_pl', label: 'Bank personal loan' },
  { value: 'nbfc_pl', label: 'NBFC personal loan', hint: 'Bajaj, Tata Capital, Aditya Birla and similar' },
  { value: 'app_loan', label: 'Loan app or payday loan', hint: 'KreditBee, mPokket, Navi and similar' },
  { value: 'secured', label: 'Home, car, gold or business loan' },
];

export const DEBT_BRACKETS: Option[] = [
  { value: 'under_3l', label: 'Under ₹3 lakh' },
  { value: '3_5l', label: '₹3 lakh - ₹5 lakh' },
  { value: '5_10l', label: '₹5 lakh - ₹10 lakh' },
  { value: '10_20l', label: '₹10 lakh - ₹20 lakh' },
  { value: 'above_20l', label: 'Above ₹20 lakh' },
];

export const INCOME_BRACKETS: Option[] = [
  { value: 'not_working', label: 'Not working right now' },
  { value: 'under_25k', label: 'Under ₹25,000' },
  { value: '25_50k', label: '₹25,000 - ₹50,000' },
  { value: '50_75k', label: '₹50,000 - ₹75,000' },
  { value: 'above_75k', label: 'Above ₹75,000' },
];

export type EligibilityAnswers = {
  loanTypes: string[];
  debtBracket: string;
  incomeBracket: string;
};

/** Why a lead did not qualify, in the order the checks run. */
export type NotQualifiedReason = 'loan_type' | 'debt' | 'not_working' | 'income';

const QUALIFYING_LOANS = new Set(['credit_card', 'bank_pl', 'nbfc_pl']);
const QUALIFYING_DEBT = new Set(['3_5l', '5_10l', '10_20l', 'above_20l']);
const QUALIFYING_INCOME = new Set(['25_50k', '50_75k', 'above_75k']);

const valuesOf = (options: Option[]) => new Set(options.map((o) => o.value));

/** True when every answer is one of the offered options (guards the API against made-up values). */
export function answersAreValid(a: EligibilityAnswers): boolean {
  const loans = valuesOf(LOAN_TYPES);
  return (
    Array.isArray(a.loanTypes) &&
    a.loanTypes.length > 0 &&
    a.loanTypes.every((v) => loans.has(v)) &&
    valuesOf(DEBT_BRACKETS).has(a.debtBracket) &&
    valuesOf(INCOME_BRACKETS).has(a.incomeBracket)
  );
}

export function checkEligibility(a: EligibilityAnswers): { qualified: boolean; reason: NotQualifiedReason | null } {
  if (!a.loanTypes.some((v) => QUALIFYING_LOANS.has(v))) return { qualified: false, reason: 'loan_type' };
  if (!QUALIFYING_DEBT.has(a.debtBracket)) return { qualified: false, reason: 'debt' };
  if (a.incomeBracket === 'not_working') return { qualified: false, reason: 'not_working' };
  if (!QUALIFYING_INCOME.has(a.incomeBracket)) return { qualified: false, reason: 'income' };
  return { qualified: true, reason: null };
}

export const labelOf = (options: Option[], value: string) => options.find((o) => o.value === value)?.label ?? value;
