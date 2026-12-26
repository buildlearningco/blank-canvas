import { useEffect, useRef, useState } from "react";

import type { PartName } from "@/lib/cap-scene";

import { reducedMotion, useCapStage } from "./stage";

const PARTS: { name: string; text: string; show: PartName[] }[] = [
  {
    name: "Lid",
    text: "A ring in the lid marks where your finger goes, right over the canister.",
    show: ["lid", "screws"],
  },
  {
    name: "Controller",
    text: "A small Bluetooth board. It sleeps until the sensor wakes it, then saves the time of the press.",
    show: ["controller", "tray"],
  },
  {
    name: "Battery",
    text: "A 100 mAh rechargeable cell. Battery life is one of the things we still have to measure.",
    show: ["battery"],
  },
  {
    name: "Magnetic sensor",
    text: "It reads how close the magnet is, many times a second, without touching anything.",
    show: ["sensor"],
  },
  {
    name: "Magnet and post",
    text: "A 6 mm magnet in a post, fixed to the outside of the inhaler with foam tape.",
    show: ["magnet", "post", "tape"],
  },
  {
    name: "Your inhaler",
    text: "It stays as it is. The cap grips the canister and nothing is added to the mouthpiece.",
    show: ["actuator", "canister", "cover"],
  },
];

/** Share of the scroll used to take the cap apart before the first part is picked out. */
const OPENING = 0.16;

export function Inside() {
  const stage = useCapStage();
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const { highlight } = stage;

  useEffect(() => {
    const read = () => {
      const box = section.current!.getBoundingClientRect();
      // The view sticks once its section reaches the header, so measure how far it has slid.
      const { top, height } = view.current!.getBoundingClientRect();
      const progress = (top - box.top) / Math.max(1, box.height - height);
      const index = Math.floor(((progress - OPENING) / (1 - OPENING)) * PARTS.length);
      setActive(progress < OPENING ? -1 : Math.min(PARTS.length - 1, index));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    highlight(active < 0 ? null : PARTS[active]!.show);
  }, [active, highlight, stage.status]);

  const goTo = (index: number) => {
    const box = section.current!.getBoundingClientRect();
    const height = view.current!.offsetHeight;
    const header = innerHeight - height;
    const share = OPENING + ((index + 0.5) / PARTS.length) * (1 - OPENING);
    scrollTo({
      top: scrollY + box.top - header + share * (box.height - height),
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section id="inside" className="inside" data-stage="apart" ref={section}>
      <div className="inside-view" ref={view}>
        <div className="inside-copy">
          <h2>What is inside the cap</h2>
          <ul>
            {PARTS.map((part, index) => (
              <li key={part.name} data-active={index === active}>
                <button type="button" aria-expanded={index === active} onClick={() => goTo(index)}>
                  {part.name}
                </button>
                <p hidden={index !== active && stage.status !== "unavailable"}>{part.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
