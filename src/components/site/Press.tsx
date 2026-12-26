import { useCallback, useEffect, useRef, useState } from "react";

import {
  PRESS_ON,
  PressDetector,
  readingAt,
  REST_GAP_MM,
  STROKE_MM,
  type Detection,
} from "@/lib/cap-model";

import { useCapStage } from "./stage";
import { clockTime, usePress } from "./usePress";

type Entry = { id: number; kind: Detection; at: string };

const WINDOW_MS = 4000;

function drawTrace(canvas: HTMLCanvasElement, points: [number, number][], now: number) {
  const scale = Math.min(2, devicePixelRatio);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== Math.round(width * scale)) {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
  }
  const g = canvas.getContext("2d")!;
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.clearRect(0, 0, width, height);

  const y = (reading: number) => height - 8 - reading * (height - 20);
  g.strokeStyle = "rgba(28,18,48,.55)";
  g.setLineDash([5, 5]);
  g.beginPath();
  g.moveTo(0, y(PRESS_ON));
  g.lineTo(width, y(PRESS_ON));
  g.stroke();
  g.setLineDash([]);

  g.strokeStyle = "#6431cf";
  g.lineWidth = 3;
  g.lineJoin = "round";
  g.beginPath();
  points.forEach(([time, reading], i) => {
    const x = width - 4 - ((now - time) / WINDOW_MS) * width;
    if (i) g.lineTo(x, y(reading));
    else g.moveTo(x, y(reading));
  });
  g.stroke();
}

export function Press() {
  const stage = useCapStage();
  const section = useRef<HTMLElement>(null);
  const trace = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const gapLine = useRef<SVGLineElement>(null);
  const gapLabel = useRef<HTMLSpanElement>(null);
  const travel = useRef(0);
  const [entries, setEntries] = useState<Entry[]>([]);

  const move = useCallback(
    (value: number) => {
      travel.current = value;
      stage.setTravel(value);
      if (slider.current) slider.current.value = String(Math.round(value * 100));
    },
    [stage],
  );
  const pressTo = usePress(move);

  const tap = (depth: number) => {
    pressTo(depth);
    window.setTimeout(() => pressTo(0), 650);
  };

  // Keep the distance line attached to the sensor and the magnet.
  useEffect(
    () =>
      stage.onFrame(({ scene, top }) => {
        if (!section.current || !gapLine.current || !gapLabel.current) return;
        const offset = top - section.current.getBoundingClientRect().top;
        const chip = scene.project("sensor", [0, -0.6, 0]);
        const magnet = scene.project("magnet", [0, 1.5, 0]);
        const line = gapLine.current;
        line.setAttribute("x1", String(chip.x));
        line.setAttribute("x2", String(magnet.x));
        line.setAttribute("y1", String(chip.y + offset));
        line.setAttribute("y2", String(magnet.y + offset));
        const middle = (chip.y + magnet.y) / 2 + offset;
        gapLabel.current.style.transform = `translate(${chip.x + 14}px, ${middle}px) translateY(-50%)`;
        const gap = REST_GAP_MM - STROKE_MM * travel.current;
        gapLabel.current.textContent = `${gap.toFixed(1)} mm`;
      }),
    [stage],
  );

  // Sample the simulated sensor while the section is on screen.
  useEffect(() => {
    const detector = new PressDetector();
    let points: [number, number][] = [];
    let frame = 0;
    let count = 0;

    const sample = (now: number) => {
      const reading = readingAt(travel.current);
      points.push([now, reading]);
      points = points.filter(([time]) => now - time < WINDOW_MS + 100);
      if (trace.current) drawTrace(trace.current, points, now);
      const found = detector.update(reading, now);
      if (found) {
        const entry = { id: ++count, kind: found, at: clockTime(new Date()) };
        setEntries((old) => [entry, ...old].slice(0, 3));
      }
      frame = requestAnimationFrame(sample);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(sample);
    });
    watch.observe(section.current!);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
    };
  }, []);

  const release = () => pressTo(0);

  return (
    <section id="press" className="press" data-stage="press" ref={section}>
      {stage.status === "ready" && (
        <div className="gap" aria-hidden="true">
          <svg>
            <line ref={gapLine} />
          </svg>
          <span ref={gapLabel} />
        </div>
      )}

      <div className="press-copy">
        <h2>
          The press <br />
          makes the record.
        </h2>
        <p>
          A small magnet sits in a post on the inhaler. A sensor sits in the cap. Push down and the
          two move closer, and the cap saves the time.
        </p>
      </div>

      <div className="press-panel" data-stage-solid>
        <button
          type="button"
          className="button hold"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pressTo(1);
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(event) => {
            if (event.key !== " " && event.key !== "Enter") return;
            event.preventDefault();
            if (!event.repeat) pressTo(1);
          }}
          onKeyUp={release}
          onBlur={release}
          onContextMenu={(event) => event.preventDefault()}
        >
          Press and hold
        </button>
        <button type="button" className="button quiet" onClick={() => tap(0.5)}>
          Try a half press
        </button>
        <label className="depth">
          Or move the cap yourself
          <input
            ref={slider}
            type="range"
            min="0"
            max="100"
            defaultValue="0"
            aria-valuetext="How far the cap is pressed"
            onChange={(event) => move(Number(event.target.value) / 100)}
          />
        </label>

        <div className="trace">
          <span>Sensor reading</span>
          <canvas ref={trace} aria-hidden="true" />
          <span className="trace-key">Counts as a press above the dashed line</span>
        </div>

        <ol className="press-log" aria-live="polite">
          {entries.length === 0 && <li>Nothing recorded yet.</li>}
          {entries.map((entry) => (
            <li key={entry.id} data-kind={entry.kind}>
              {entry.kind === "recorded" ? (
                <>
                  <strong>{entry.at}</strong> Press recorded
                </>
              ) : (
                "Too shallow or too quick. Not recorded."
              )}
            </li>
          ))}
        </ol>
        <p className="note">
          Simulation, not sensor data. It uses the distances in our model, a calculated magnetic
          field and the rules in our cap code.
        </p>
      </div>

      <p className="press-limit">
        <strong>What it can’t tell:</strong> whether you breathed in, or whether the medicine
        reached your lungs. It records a press.
      </p>
    </section>
  );
}
