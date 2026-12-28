'use client';

import { useState } from 'react';
import { VALUES } from './content';
import Pic from './Pic';
import { Plus } from './ui';

/** Six values: all open on computers, tap-to-open on phones. */
export default function Values() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="values">
      {VALUES.map((v, i) => (
        <div key={v.title} data-open={open === i}>
          <Pic name={v.pic} />
          <h3>
            <span className="wide-only">{v.title}</span>
            <button type="button" className="phone-only" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {v.title}
              <Plus />
            </button>
          </h3>
          <p>{v.text}</p>
        </div>
      ))}
    </div>
  );
}
