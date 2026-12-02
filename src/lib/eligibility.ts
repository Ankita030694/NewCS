/**
 * Qualifying rules for the Meta ad landing page (/check-eligibility).
 * Owner decisions, 2026-12-02: credit cards and bank/NBFC personal loans only, total debt ₹3 lakh or more,
 * salaried or self-employed, monthly income ₹25,000 or more. "Missed EMI" is recorded, never used to reject.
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

export const EMPLOYMENT: Option[] = [
  { value: 'salaried', label: 'Salaried' },
  { value: 'self_employed', label: 'Self-employed or business' },
  { value: 'not_working', label: 'Not working right now' },
];

export const INCOME_BRACKETS: Option[] = [
  { value: 'under_25k', label: 'Under ₹25,000' },
  { value: '25_50k', label: '₹25,000 - ₹50,000' },
  { value: '50_75k', label: '₹50,000 - ₹75,000' },
  { value: 'above_75k', label: 'Above ₹75,000' },
];

export const MISSED_EMI: Option[] = [
  { value: 'yes', label: 'Yes, I have missed payments' },
  { value: 'no', label: 'No, I am still paying' },
];

export type EligibilityAnswers = {
  loanTypes: string[];
  debtBracket: string;
  employment: string;
  incomeBracket: string;
  missedEmi: string;
};

/** Why a lead did not qualify, in the order the checks run. */
export type NotQualifiedReason = 'loan_type' | 'debt' | 'employment' | 'income';

const QUALIFYING_LOANS = new Set(['credit_card', 'bank_pl', 'nbfc_pl']);
const QUALIFYING_DEBT = new Set(['3_5l', '5_10l', '10_20l', 'above_20l']);
const QUALIFYING_EMPLOYMENT = new Set(['salaried', 'self_employed']);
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
    valuesOf(EMPLOYMENT).has(a.employment) &&
    valuesOf(INCOME_BRACKETS).has(a.incomeBracket) &&
    valuesOf(MISSED_EMI).has(a.missedEmi)
  );
}

export function checkEligibility(a: EligibilityAnswers): { qualified: boolean; reason: NotQualifiedReason | null } {
  if (!a.loanTypes.some((v) => QUALIFYING_LOANS.has(v))) return { qualified: false, reason: 'loan_type' };
  if (!QUALIFYING_DEBT.has(a.debtBracket)) return { qualified: false, reason: 'debt' };
  if (!QUALIFYING_EMPLOYMENT.has(a.employment)) return { qualified: false, reason: 'employment' };
  if (!QUALIFYING_INCOME.has(a.incomeBracket)) return { qualified: false, reason: 'income' };
  return { qualified: true, reason: null };
}

export const labelOf = (options: Option[], value: string) => options.find((o) => o.value === value)?.label ?? value;

/** Employment wording already used by the site's other forms, so CRM filters and scoring read it the same way. */
export const EMPLOYMENT_CRM_LABEL: Record<string, string> = {
  salaried: 'Working as salaried employee',
  self_employed: 'Self employed',
  not_working: 'Not employed',
};
