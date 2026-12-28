'use client';

import { Fragment, useState } from 'react';
import { SERVICES } from './content';
import Pic from './Pic';
import { Plus } from './ui';
import useIsPhone from './useIsPhone';
import ViewMore from './ViewMore';

/** All services: a list beside one open panel on computers, tap-to-open rows on phones. */
export default function ServicePicker() {
  const isPhone = useIsPhone();
  const [picked, setPicked] = useState(0);
  const [openRow, setOpenRow] = useState<number | null>(null);
  const shown = isPhone ? openRow : picked;

  return (
    <div className="picker">
      {SERVICES.map((s, i) => (
        <Fragment key={s.title}>
          <button
            type="button"
            className="picker-row"
            aria-expanded={shown === i}
            aria-controls={`service-${i}`}
            onClick={() => {
              setPicked(i);
              setOpenRow(openRow === i ? null : i);
            }}
          >
            <Pic name={s.pic} />
            <span>{s.title}</span>
            <Plus />
          </button>
          <div id={`service-${i}`} className="picker-panel" data-picked={picked === i} data-open={openRow === i}>
            <div className="picker-title">
              <Pic name={s.pic} />
              <h3>{s.title}</h3>
            </div>
            <p>{s.text}</p>
            {s.points.length > 0 && (
              <ul className="ticks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <ViewMore about={s.title} />
          </div>
        </Fragment>
      ))}
    </div>
  );
}
