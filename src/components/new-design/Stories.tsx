'use client';

import { useState } from 'react';
import { STORIES } from './content';

export default function Stories() {
  const [shown, setShown] = useState(0);
  return (
    <>
      <div aria-live="polite">
        {STORIES.map((s, i) => (
          <figure key={s.name} className="story" hidden={i !== shown}>
            <blockquote>“{s.quote}”</blockquote>
            <figcaption>
              <strong>{s.name}</strong>
              <br />
              {s.service}
            </figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="btn-line" onClick={() => setShown((shown + 1) % STORIES.length)}>
        Read another story
      </button>
    </>
  );
}
