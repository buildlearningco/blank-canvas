import { useEffect, useRef, useState } from "react";

import { drawings } from "@/content/drawings";

import { reducedMotion } from "./stage";
import { Status } from "./shared";

type Moment = {
  when: string;
  title: string;
  text: string;
  poster: string;
  video?: string;
  alt: string;
};

const MOMENTS: Moment[] = [
  {
    when: "After a puff",
    title: "Log it",
    text: "Touch your phone to the sticker and Aerythm opens. Press Log use and the time is saved. Pressed it by mistake? Undo.",
    poster: "/media/app-logged.webp",
    alt: "The Today screen with a message that a reliever use was logged at 12:55 pm and an Undo button",
  },
  {
    when: "Forgot this morning",
    title: "Add it later",
    text: "Pick the time you took it. The entry is marked “added later”, so nobody mistakes it for a live record.",
    poster: "/media/app-earlier.webp",
    video: "/media/app-earlier.mp4",
    alt: "Adding an earlier dose at 7:52 am on the Today screen",
  },
  {
    when: "Before football",
    title: "Check the air",
    text: "Plan an activity and see Singapore’s official air reading, the weather and a short list of things to prepare.",
    poster: "/media/app-football-plan.webp",
    video: "/media/app-football-plan.mp4",
    alt: "Planning a football session and choosing its time, length and effort",
  },
  {
    when: "At the check-up",
    title: "Show one page",
    text: "Fourteen days on one page. Every number says whether you logged it, the app worked it out, or it came from a public reading.",
    poster: "/media/app-history-doctor-summary.webp",
    video: "/media/app-history-doctor-summary.mp4",
    alt: "Opening the 14-day history, then the doctor summary",
  },
];

export function AppToday() {
  const [index, setIndex] = useState(0);
  const phone = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const moment = MOMENTS[index]!;

  // Play the chosen recording only while the phone is on screen.
  useEffect(() => {
    const player = video.current;
    if (!player || reducedMotion()) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) player.play().catch(() => (player.controls = true));
        else player.pause();
      },
      { threshold: 0.35 },
    );
    watch.observe(phone.current!);
    return () => watch.disconnect();
  }, [index]);

  return (
    <section id="app" className="app">
      <div className="wrap">
        <div className="section-head">
          <h2>The app and sticker work today.</h2>
          <Status state="now">In use, being piloted</Status>
        </div>

        <div className="app-grid">
          <ul className="moments">
            {MOMENTS.map((item, i) => (
              <li key={item.title} data-active={i === index}>
                <button type="button" aria-expanded={i === index} onClick={() => setIndex(i)}>
                  <small>{item.when}</small>
                  {item.title}
                </button>
                <p hidden={i !== index}>{item.text}</p>
              </li>
            ))}
          </ul>

          <figure className="phone">
            <div className="phone-body" ref={phone}>
              {moment.video ? (
                <video
                  key={moment.video}
                  ref={video}
                  src={moment.video}
                  poster={moment.poster}
                  aria-label={moment.alt}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onClick={(event) => {
                    const player = event.currentTarget;
                    if (player.paused) void player.play();
                    else player.pause();
                  }}
                />
              ) : (
                <img
                  src={moment.poster}
                  alt={moment.alt}
                  width="720"
                  height="1561"
                  loading="lazy"
                />
              )}
            </div>
            <figcaption>Real app, recorded on a test profile. Not pilot results.</figcaption>
          </figure>

          <div className="sticker">
            <svg viewBox="-14 -4 62 84" aria-hidden="true">
              <path className="sticker-inhaler" d={drawings.bare.inhaler} />
              <circle cx="14.6" cy="36" r="11.500" fill="var(--violet)" />
              <circle cx="14.6" cy="36" r="5.200" fill="none" stroke="#fff" strokeWidth="2.200" />
              <path
                className="sticker-waves"
                d="M31 29.500a10 10 0 0 1 0 13M35.500 26a16 16 0 0 1 0 20M40 22.500a22 22 0 0 1 0 27"
              />
            </svg>
            <h3>The sticker is a shortcut.</h3>
            <p>
              It is an NFC tag, the same short-range radio used in contactless cards. It has no
              battery and costs cents. It opens Aerythm on a recent iPhone or Android phone. You
              still press the button, and that is the step the cap is meant to remove.
            </p>
            <p>
              A parent can follow the same log, by invite. Aerythm never changes a schedule or a
              dose.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
