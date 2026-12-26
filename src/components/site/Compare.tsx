import type { ReactNode } from "react";

import { Source } from "./shared";

const COLUMNS = [
  "Clip-on sensors",
  "Logging apps",
  "Aerythm app and sticker",
  "Aerythm Cap (our targets)",
];

const ROWS: { label: string; cells: ReactNode[] }[] = [
  {
    label: "Who makes the record",
    cells: ["The sensor", "You, by hand", "You, one tap and a button", "The cap"],
  },
  {
    label: "Which inhalers",
    cells: [
      <>
        One model per sensor. <Source id="hailie">Hailie</Source>
      </>,
      "Any",
      "Any",
      "One press-down shape first, then more",
    ],
  },
  {
    label: "Cost",
    cells: [
      <>
        FindAir ONE was listed at <Source id="price">€59 to €89 in 2019</Source>
      </>,
      "Free ones exist",
      "App free, sticker costs cents to make",
      "SGD 40, not yet costed in full",
    ],
  },
  {
    label: "Evidence",
    cells: [
      "Published trials",
      "Depends on what you enter",
      "A small pilot, still running",
      "No test results yet",
    ],
  },
];

export function Compare() {
  return (
    <section className="compare">
      <div className="wrap">
        <div className="compare-head">
          <h2>Reminders from a sensor helped children take more doses.</h2>
          <figure className="trial">
            <dl>
              <div>
                <dt>Sensor with reminders</dt>
                <dd style={{ "--share": "84%" } as React.CSSProperties}>84%</dd>
              </div>
              <div>
                <dt>Sensor, reminders off</dt>
                <dd style={{ "--share": "30%" } as React.CSSProperties}>30%</dd>
              </div>
            </dl>
            <figcaption className="note">
              Preventer doses taken by 220 children in New Zealand, middle values over six months.
              Another team’s device, not ours. <Source id="reminders">Chan et al., 2015</Source>
            </figcaption>
          </figure>
        </div>

        <div className="table-scroll" tabIndex={0} role="region" aria-label="Comparison table">
          <table>
            <caption>How Aerythm compares</caption>
            <thead>
              <tr>
                <td />
                {COLUMNS.map((name, i) => (
                  <th key={name} scope="col" data-ours={i > 1}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((cell, i) => (
                    <td key={COLUMNS[i]} data-ours={i > 1}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-end">
          Clip-on sensors already work well for the people who can get one. We want the same
          automatic record at a price a family can pay without thinking twice.
        </p>
      </div>
    </section>
  );
}
