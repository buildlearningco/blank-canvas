import { useState } from "react";

import { psiDays } from "@/content/psi";

import { Source } from "./shared";

const TOP = 240;
const PEAK = psiDays.indexOf(Math.max(...psiDays));
const UNHEALTHY = psiDays.filter((value) => value > 100).length;

function dateOf(index: number) {
  return new Date(Date.UTC(2026, 8, 1 + index)).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

function band(value: number) {
  if (value > 200) return "Very unhealthy";
  if (value > 100) return "Unhealthy";
  if (value > 50) return "Moderate";
  return "Good";
}

export function Air() {
  const [day, setDay] = useState(PEAK);
  const value = psiDays[day] ?? 0;

  return (
    <section className="air">
      <div className="wrap">
        <div className="air-head">
          <h2>
            Unhealthy air on {UNHEALTHY} of {psiDays.length} days
          </h2>
          <p>
            That was Singapore’s September and October in 2026. The{" "}
            <Source id="moh">Ministry of Health</Source> said daily polyclinic visits for
            haze-related conditions rose from about 4,000 to 5,000 over that period. So Aerythm
            shows the official air reading next to your doses.
          </p>
        </div>

        <figure className="psi">
          <p className="psi-now" aria-live="polite">
            <strong>{value}</strong>
            <span>
              {dateOf(day)}
              <br />
              {band(value)}
            </span>
          </p>
          <div className="psi-chart">
            <p className="psi-key">Above the dashed line, the air is unhealthy.</p>
            <div
              className="psi-bars"
              aria-hidden="true"
              onPointerMove={(event) => {
                const box = event.currentTarget.getBoundingClientRect();
                const index = Math.floor(((event.clientX - box.left) / box.width) * psiDays.length);
                setDay(Math.min(psiDays.length - 1, Math.max(0, index)));
              }}
            >
              <span className="psi-line" style={{ bottom: `${(100 / TOP) * 100}%` }}>
                100
              </span>
              {psiDays.map((reading, i) => (
                <i
                  key={i}
                  data-band={band(reading)}
                  data-on={i === day}
                  style={{ height: `${(reading / TOP) * 100}%` }}
                />
              ))}
            </div>
            <input
              type="range"
              min="0"
              max={psiDays.length - 1}
              value={day}
              onChange={(event) => setDay(Number(event.target.value))}
              aria-label="Choose a day"
              aria-valuetext={`${dateOf(day)}: ${value}, ${band(value)}`}
            />
            <div className="psi-months" aria-hidden="true">
              <span>1 Sep</span>
              <span style={{ left: `${(30 / 61) * 100}%` }}>1 Oct</span>
              <span>31 Oct</span>
            </div>
          </div>
          <figcaption className="note">
            Highest 24-hour PSI (Pollutant Standards Index) of any region each day.{" "}
            <Source id="psi">NEA, via data.gov.sg</Source>. This shows the air, not anyone’s asthma.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
