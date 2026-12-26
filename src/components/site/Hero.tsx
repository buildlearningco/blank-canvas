import { useRef, useState } from "react";

import { useCapStage } from "./stage";
import { Status } from "./shared";
import { clockTime, usePress } from "./usePress";

export function Hero() {
  const stage = useCapStage();
  const pressTo = usePress(stage.setTravel);
  const release = useRef(0);
  const [pressedAt, setPressedAt] = useState<string | null>(null);

  const press = () => {
    pressTo(1);
    clearTimeout(release.current);
    release.current = window.setTimeout(() => {
      pressTo(0);
      setPressedAt(clockTime(new Date()));
    }, 420);
  };

  return (
    <section id="top" className="hero" data-stage="hero">
      <div className="hero-copy">
        <h1>Know when you took it.</h1>
        <p>
          Aerythm keeps the time of each inhaler use. Our app and sticker do it today with one tap
          and a button. The cap you see here is designed to do it when you press.
        </p>
        <div className="actions">
          {stage.status !== "unavailable" && (
            <button type="button" className="button" onClick={press}>
              Press the cap
            </button>
          )}
          <a className="button quiet" href="#app">
            See the app
          </a>
        </div>
        <p className="hero-result" role="status">
          {pressedAt && (
            <>
              <strong>Pressed at {pressedAt}.</strong> This is a simulation.
            </>
          )}
        </p>
      </div>
      <div className="hero-slot" data-stage-slot />
      <div className="hero-foot">
        <Status state="now">App and sticker: in use, being piloted</Status>
        <Status state="building">
          Cap: in development, Rev B4 computer model on a dummy inhaler
        </Status>
      </div>
    </section>
  );
}
