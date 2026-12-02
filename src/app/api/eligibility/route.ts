import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import {
  DEBT_BRACKETS,
  EMPLOYMENT,
  EMPLOYMENT_CRM_LABEL,
  INCOME_BRACKETS,
  LOAN_TYPES,
  MISSED_EMI,
  answersAreValid,
  checkEligibility,
  labelOf,
  type EligibilityAnswers,
} from '@/lib/eligibility';
import { sendCapiEvent } from '@/lib/metaCapi';

/**
 * Saves a lead from the Meta ad landing page (/check-eligibility) into the same `Form` collection as every
 * other CredSettle form, so the CRM's minute sync picks it up unchanged. Extra fields describe the
 * qualifying answers. The server decides `qualified`; the browser's answer is never trusted.
 * A low reCAPTCHA score does not drop the lead (in-app browsers often score low); it marks it `suspect`
 * and no Lead event is sent to Meta for it.
 */

const recentSubmissions = new Map<string, number>();

const VALID_MOBILE = /^[6-9]\d{9}$/;
const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function readCookie(header: string | null, name: string): string {
  if (!header) return '';
  const match = header.split(';').map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

async function verifyCaptcha(token: string): Promise<number | null> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!token || !secret) return null;
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }).toString(),
    });
    const data = await res.json();
    return data.success ? Number(data.score ?? 0) : 0;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  let phone = '';
  try {
    const body = await request.json();

    const name = str(body.name, 80);
    phone = str(body.phone, 20).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    const email = str(body.email, 120).toLowerCase();
    const state = str(body.state, 60);
    const answers: EligibilityAnswers = {
      loanTypes: Array.isArray(body.loanTypes) ? body.loanTypes.map((v: unknown) => str(v, 30)).slice(0, 5) : [],
      debtBracket: str(body.debtBracket, 30),
      employment: str(body.employment, 30),
      incomeBracket: str(body.incomeBracket, 30),
      missedEmi: str(body.missedEmi, 10),
    };

    if (!name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    if (!VALID_MOBILE.test(phone)) return NextResponse.json({ error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    if (email && !VALID_EMAIL.test(email)) return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 });
    if (!state) return NextResponse.json({ error: 'Please choose your state.' }, { status: 400 });
    if (!answersAreValid(answers)) return NextResponse.json({ error: 'Please answer every question.' }, { status: 400 });

    const now = Date.now();
    for (const [key, at] of recentSubmissions) if (now - at > 30000) recentSubmissions.delete(key);
    const last = recentSubmissions.get(phone);
    if (last && now - last < 15000) {
      return NextResponse.json({ error: 'Your details are already being sent. Please wait a moment.' }, { status: 429 });
    }
    recentSubmissions.set(phone, now);

    const captchaScore = await verifyCaptcha(str(body.captchaToken, 4000));
    const suspect = captchaScore === null || captchaScore < 0.3;

    const { qualified, reason } = checkEligibility(answers);

    const utmParams: Record<string, string> = {};
    if (body.utmParams && typeof body.utmParams === 'object') {
      for (const [k, v] of Object.entries(body.utmParams as Record<string, unknown>).slice(0, 20)) {
        if (typeof v === 'string') utmParams[k.slice(0, 40)] = v.slice(0, 300);
      }
    }

    const cookieHeader = request.headers.get('cookie');
    const fbp = str(body.fbp, 200) || readCookie(cookieHeader, '_fbp');
    let fbc = str(body.fbc, 400) || readCookie(cookieHeader, '_fbc');
    if (!fbc && utmParams.fbclid) fbc = `fb.1.${now}.${utmParams.fbclid}`;

    const eventId = str(body.eventId, 80) || `elig_${phone}_${now}`;
    const submissionUrl = str(body.submissionUrl, 1500);

    const loanLabels = answers.loanTypes.map((v) => labelOf(LOAN_TYPES, v)).join(', ');
    const debtLabel = labelOf(DEBT_BRACKETS, answers.debtBracket);
    const workLabel = labelOf(EMPLOYMENT, answers.employment);
    const incomeLabel = labelOf(INCOME_BRACKETS, answers.incomeBracket);
    const missedLabel = answers.missedEmi === 'yes' ? 'Yes' : 'No';
    const summary =
      `[Eligibility Check - ${qualified ? 'Qualified' : 'Not qualified'}] Loans: ${loanLabels} | Total debt: ${debtLabel}` +
      ` | Work: ${workLabel} | Income: ${incomeLabel} | Missed EMI: ${missedLabel}`;

    const today = new Date(now).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Kolkata' }).replace(/\//g, '-');

    const formData = {
      // Fields every CredSettle form writes (the CRM sync reads these)
      name,
      number: phone,
      email,
      city: state,
      state,
      created: now,
      date: today,
      queries: summary,
      message: summary,
      canPay: debtLabel,
      creditCardDues: '',
      personalLoanDues: '',
      employmentStatus: EMPLOYMENT_CRM_LABEL[answers.employment] ?? '',
      monthlyIncome: incomeLabel,
      harassment: '',
      submissionUrl,
      utmParams,
      // Eligibility page only
      leadForm: 'eligibility_check',
      qualified,
      notQualifiedReason: reason,
      loanTypes: answers.loanTypes,
      debtBracket: answers.debtBracket,
      employment: answers.employment,
      incomeBracket: answers.incomeBracket,
      missedEmi: answers.missedEmi,
      fbc,
      fbp,
      eventId,
      captchaScore,
      suspect,
    };

    const docRef = await adminDb.collection('Form').add(formData);

    const capi = await sendCapiEvent({
      eventName: qualified && !suspect ? 'Lead' : 'Contact',
      eventId,
      eventSourceUrl: submissionUrl || 'https://www.credsettle.com/check-eligibility',
      phone10: phone,
      email,
      state,
      fbc,
      fbp,
      clientIp: (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || undefined,
      userAgent: request.headers.get('user-agent') || undefined,
    });
    await docRef.update({ capiSent: capi.sent, capiError: capi.error ?? null }).catch(() => undefined);

    return NextResponse.json({ success: true, qualified, reason, eventId, suspect });
  } catch (error) {
    if (phone) recentSubmissions.delete(phone);
    console.error('[eligibility] save failed', error);
    return NextResponse.json({ error: 'Something went wrong while sending your details. Please try again.' }, { status: 500 });
  }
}
