import { describe, expect, it } from "vitest";

import { PressDetector, readingAt } from "@/lib/cap-model";

function run(travelAt: (ms: number) => number, durationMs: number) {
  const detector = new PressDetector();
  const found: string[] = [];
  for (let ms = 0; ms <= durationMs; ms += 5) {
    const result = detector.update(readingAt(travelAt(ms)), ms);
    if (result) found.push(result);
  }
  return found;
}

describe("press demonstration", () => {
  it("reads 0 at rest and 1 at a full press", () => {
    expect(readingAt(0)).toBeCloseTo(0);
    expect(readingAt(1)).toBeCloseTo(1);
  });

  it("records one full press once", () => {
    expect(run((ms) => (ms > 100 && ms < 600 ? 1 : 0), 1000)).toEqual(["recorded"]);
  });

  it("ignores a half press", () => {
    expect(run((ms) => (ms > 100 && ms < 600 ? 0.5 : 0), 1000)).toEqual(["too-shallow"]);
  });

  it("ignores a knock shorter than 40 ms", () => {
    expect(run((ms) => (ms > 100 && ms < 120 ? 1 : 0), 500)).toEqual(["too-shallow"]);
  });

  it("stays silent when nothing moves", () => {
    expect(run(() => 0, 1000)).toEqual([]);
  });
});
