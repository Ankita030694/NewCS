'use client';

import { faLock, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { useState } from 'react';
import { useGoogleReCaptcha } from '@/components/ReCaptchaProvider';
import { normalizePhoneNumber } from '@/components/InteractiveLeadFunnel';
import { STATES } from './content';
import Field from './Field';
import { emailProblem, phoneProblem, sendLead } from './lead';

const EMPTY = { name: '', number: '', email: '', state: '', message: '' };

export default function ContactForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const type = (key: keyof typeof EMPTY, value: string) => {
    setForm((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: '', form: '' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const found: Record<string, string> = {
      name: form.name.trim() ? '' : 'Please enter your name',
      number: phoneProblem(form.number),
      email: emailProblem(form.email),
      state: form.state ? '' : 'Please select your state',
    };
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setSending(true);
    try {
      await sendLead('contact', form, async () => (executeRecaptcha ? executeRecaptcha('contact_form_submit') : ''));
      window.location.href = '/thank-you';
    } catch (err) {
      setErrors({ form: (err as Error).message });
      setSending(false);
    }
  };

  return (
    <div id="assess" data-clarity-mask="true" className="form-card contact-form">
      <h2>Contact Our Experts Now</h2>
      <p>Submit the details below to get a call back from our team.</p>
      <p className="no-loans">
        <span className="star">*</span> We do not provide Loans. We only help in Loan Settlement.
      </p>
      <form onSubmit={submit} noValidate>
        <Field id="contact-name" label="Name" required error={errors.name}>
          <input type="text" autoComplete="name" placeholder=" " value={form.name} onChange={(e) => type('name', e.target.value)} />
        </Field>
        <Field id="contact-number" label="Number" required error={errors.number}>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder=" "
            value={form.number}
            onChange={(e) => type('number', normalizePhoneNumber(e.target.value))}
          />
        </Field>
        <Field id="contact-email" label="Email ID" required error={errors.email}>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder=" "
            value={form.email}
            onChange={(e) => type('email', e.target.value)}
          />
        </Field>
        <Field id="contact-state" label="State" required error={errors.state}>
          <select value={form.state} onChange={(e) => type('state', e.target.value)}>
            <option value="" aria-label="Select State" />
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="contact-message" label="Message (optional)">
          <textarea rows={2} placeholder=" " value={form.message} onChange={(e) => type('message', e.target.value)} />
        </Field>
        {errors.form && (
          <p className="error" role="alert">
            {errors.form}
          </p>
        )}
        <button type="submit" className="btn wide" disabled={sending}>
          {sending ? 'Submitting...' : 'SUBMIT'} <FontAwesomeIcon icon={faPaperPlane} />
        </button>
        <p className="small">
          <FontAwesomeIcon icon={faLock} /> By clicking submit, you agree to share these details with us for the purpose of contacting you regarding our services. Please read our{' '}
          <Link href="/privacy-policy" className="legal">Privacy Policy</Link> for more details.
        </p>
        <p className="powered">
          Powered by <img src="/images/site/payu.png" alt="PayU" width={58} height={32} />
        </p>
      </form>
    </div>
  );
}
