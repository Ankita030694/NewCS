// Sends a lead to the same /api/contact endpoint, with the same fields, as the forms on the other pages.

import { clarityLead } from '@/lib/clarity';

export const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function phoneProblem(number: string): string {
  if (!number) return 'Mobile number is required';
  if (number.length !== 10) return 'Please enter a valid 10-digit mobile number';
  if (!/^[6-9]/.test(number)) return 'Mobile number should start with 6, 7, 8, or 9';
  return '';
}

export function emailProblem(email: string): string {
  if (!email.trim()) return 'Email address is required';
  return EMAIL_RE.test(email.trim()) ? '' : 'Please enter a valid email address';
}

function today(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
}

function read(storage: 'localStorage' | 'sessionStorage', key: string): string {
  try {
    return window[storage].getItem(key) || '';
  } catch {
    return '';
  }
}

interface Lead {
  name: string;
  number: string;
  email: string;
  state: string;
  message: string;
  harassment?: string;
}

const TRY_AGAIN = 'We could not send your details. Please try again, or chat with us on WhatsApp.';

/** Resolves once the lead is saved; throws an Error whose message can be shown to the visitor. */
export async function sendLead(source: 'funnel' | 'contact', lead: Lead, getCaptcha: () => Promise<string>): Promise<void> {
  let captchaToken = '';
  try {
    captchaToken = await getCaptcha();
  } catch (err) {
    console.warn('reCAPTCHA error:', err);
  }

  const date = today();
  const name = lead.name.trim();
  const email = lead.email.trim().toLowerCase();
  const onContactPage = window.location.pathname === '/contact';
  const submissionUrl =
    (onContactPage && (read('sessionStorage', 'credsettle:last_seo_url') || read('sessionStorage', 'credsettle:entry_url'))) ||
    window.location.href;

  let response: Response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        number: lead.number,
        phone: lead.number,
        email,
        state: lead.state,
        city: lead.state,
        message: lead.message,
        queries: lead.message,
        employmentStatus: '',
        monthlyIncome: '',
        harassment: lead.harassment || '',
        creditCardDues: '',
        personalLoanDues: '',
        canPay: '',
        created: Date.now(),
        date,
        captchaToken,
        submissionUrl,
        utmParams: Object.fromEntries(
          new URLSearchParams(window.location.search || read('sessionStorage', 'credsettle:entry_utm'))
        ),
      }),
    });
  } catch {
    throw new Error(TRY_AGAIN);
  }

  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    // 429 is the server's own plain message ("already submitted today"); others are technical
    throw new Error(response.status === 429 && result.error ? result.error : TRY_AGAIN);
  }

  clarityLead(source);

  try {
    localStorage.setItem('credsettle:user_email', email);
    localStorage.setItem('credsettle:user_phone', lead.number);
    localStorage.setItem('credsettle:last_submission_date', date);
  } catch {
    // Storage can be blocked; the lead is already saved
  }
}
