import { drawings } from "@/content/drawings";

import { Status } from "./shared";

const WEEK = [
  ["Mon", "logged"],
  ["Tue", "logged"],
  ["Wed", "missed"],
  ["Thu", "logged"],
  ["Fri", "unknown"],
  ["Sat", "unknown"],
  ["Sun", "logged"],
] as const;
const STATE = { logged: "Logged", missed: "Not detected", unknown: "Unknown" };

export function Path() {
  return (
    <section className="path">
      <div className="wrap">
        <div className="section-head">
          <h2>From the cap to the phone, with nothing to tap</h2>
          <Status state="building">Code written, not yet tested on hardware</Status>
        </div>

        <ol className="route">
          <li>
            <svg viewBox="-2 -2 54.3 37.7" className="route-cap" aria-hidden="true">
              <path d={drawings.top.cap} />
            </svg>
            <h3>The cap remembers</h3>
            <p>It holds up to 128 presses, so a day at school or a week away is safe.</p>
          </li>
          <li>
            <svg viewBox="0 0 60 38" className="route-hub" aria-hidden="true">
              <path d="M18 14h24a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4ZM20 29h6M24 9a9 9 0 0 1 12 0M20.500 5a14.500 14.500 0 0 1 19 0" />
            </svg>
            <h3>A home hub collects</h3>
            <p>A small plug-in box picks up the presses over Bluetooth when the cap is in range.</p>
          </li>
          <li>
            <svg viewBox="0 0 60 38" className="route-phone" aria-hidden="true">
              <path d="M23 1h14a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3ZM28 4h4M25 19l3.500 3.500L35 16" />
            </svg>
            <h3>The app shows it</h3>
            <p>Each press lands in the same history as a dose you log yourself.</p>
          </li>
        </ol>

        <div className="states">
          <div>
            <h3>If the cap wasn’t working, it says so.</h3>
            <p>
              A flat battery is not a missed dose. When the cap was off, Aerythm marks the dose
              unknown and leaves it out of the percentage.
            </p>
          </div>
          <figure>
            <ol className="week">
              {WEEK.map(([day, state]) => (
                <li key={day} data-state={state}>
                  <i aria-hidden="true" />
                  <span>{day}</span>
                  <b>{STATE[state]}</b>
                </li>
              ))}
            </ol>
            <figcaption className="note">Example week, not real data.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
