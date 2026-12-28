import type { ReactElement } from 'react';
import { cloneElement } from 'react';

/** A labelled field with its own error line, linked for screen readers. */
export default function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: ReactElement<Record<string, unknown>> }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {required && (
          <span className="star" aria-hidden="true">
            *{' '}
          </span>
        )}
        {label}
      </label>
      {cloneElement(children, { id, 'aria-required': required || undefined, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-error` : undefined })}
      {error && (
        <p id={`${id}-error`} className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
