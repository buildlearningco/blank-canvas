import { useState } from "react";

import { Source } from "./shared";

const VIEWS = {
  said: {
    share: 97,
    label: "What people said",
    line: "of their preventer doses, by their own account.",
  },
  recorded: {
    share: 75,
    label: "What a monitor recorded",
    line: "of their preventer doses, by an electronic monitor.",
  },
} as const;

export function Problem() {
  const [view, setView] = useState<keyof typeof VIEWS>("said");
  const { share, line } = VIEWS[view];

  return (
    <section id="problem" className="problem">
      <div className="wrap problem-grid">
        <div>
          <h2>Did I take it this morning?</h2>
          <p className="lead">
            About <Source id="asthma-children">one in five children in Singapore</Source> has
            asthma. Many take a preventer every day, even when they feel fine. A missed dose feels
            like nothing, so it is easy to believe you took it.
          </p>
          <p>
            A reliever is the other inhaler, for when symptoms start. Needing it more often can be
            an early warning, but only if someone is counting.
          </p>
        </div>

        <figure className="recall">
          <div className="switch" role="group" aria-label="Choose what the rings show">
            {(Object.keys(VIEWS) as (keyof typeof VIEWS)[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={view === key}
                onClick={() => setView(key)}
              >
                {VIEWS[key].label}
              </button>
            ))}
          </div>
          <div className="rings" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => (
              <i
                key={i}
                data-on={i < share}
                style={{ transitionDelay: `${Math.max(0, 97 - i) * 14}ms` }}
              />
            ))}
          </div>
          <figcaption>
            <p className="recall-line" aria-live="polite">
              <strong>{share}%</strong> {line}
            </p>
            <p className="note">
              Each ring is one percentage point. Middle values for 100 US adults with uncontrolled
              asthma over 14 days. <Source id="self-report">Mosnaim et al., 2022</Source>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
