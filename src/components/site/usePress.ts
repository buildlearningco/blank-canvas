import { useCallback, useEffect, useRef } from "react";

/** Moves a value towards 0 or 1 the way a spring-loaded canister does, one frame at a time. */
export function usePress(onMove: (travel: number, now: number) => void) {
  const goal = useRef(0);
  const travel = useRef(0);
  const frame = useRef(0);
  const last = useRef(0);
  const report = useRef(onMove);
  report.current = onMove;

  const step = useCallback((now: number) => {
    const seconds = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const gap = goal.current - travel.current;
    const speed = gap > 0 ? 3.4 : 5.2; // shares of a full press per second
    travel.current =
      Math.abs(gap) <= speed * seconds
        ? goal.current
        : travel.current + Math.sign(gap) * speed * seconds;
    report.current(travel.current, now);
    frame.current = travel.current === goal.current ? 0 : requestAnimationFrame(step);
  }, []);

  const pressTo = useCallback(
    (value: number) => {
      goal.current = value;
      if (frame.current) return;
      last.current = performance.now();
      frame.current = requestAnimationFrame(step);
    },
    [step],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return pressTo;
}

export const clockTime = (date: Date) =>
  date.toLocaleTimeString("en-SG", { hour: "numeric", minute: "2-digit", hour12: true });
