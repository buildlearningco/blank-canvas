/**
 * The numbers behind the press demonstration. Nothing here is a measurement.
 *
 * - Distances come from the Rev B4 CAD model.
 * - The field is the textbook on-axis formula for a disc magnet.
 * - The press rules are the ones in the cap firmware (config.h).
 */
export const STROKE_MM = 3; // travel of our test rig; a real inhaler moves about 2 to 4 mm
export const REST_GAP_MM = 10.4; // sensor chip to magnet at rest
export const PRESS_ON = 0.55; // a press starts above this share of the full reading
export const PRESS_OFF = 0.35; // and ends below this share
const RELEASE_MS = 30;
const MIN_PRESS_MS = 40;

function fieldAt(gapMm: number) {
  const radius = 3;
  const height = 3;
  const far = (gapMm + height) / Math.hypot(radius, gapMm + height);
  const near = gapMm / Math.hypot(radius, gapMm);
  return far - near;
}

const rest = fieldAt(REST_GAP_MM);
const full = fieldAt(REST_GAP_MM - STROKE_MM);

/** Sensor reading as a share of a full press: 0 at rest, 1 when fully pressed. */
export function readingAt(travel: number) {
  return (fieldAt(REST_GAP_MM - STROKE_MM * travel) - rest) / (full - rest);
}

export type Detection = "recorded" | "too-shallow";

/** The same start and end rules the cap firmware uses, fed one reading at a time. */
export class PressDetector {
  private startedAt = -1;
  private belowSince = -1;
  private peak = 0;

  update(reading: number, now: number): Detection | null {
    this.peak = Math.max(this.peak, reading);

    if (this.startedAt < 0) {
      if (reading >= PRESS_ON) {
        this.startedAt = now;
        this.belowSince = -1;
      } else if (reading < 0.04) {
        const nudged = this.peak > 0.12;
        this.peak = 0;
        return nudged ? "too-shallow" : null;
      }
      return null;
    }

    if (reading >= PRESS_OFF) {
      this.belowSince = -1;
      return null;
    }
    if (this.belowSince < 0) this.belowSince = now;
    if (now - this.belowSince < RELEASE_MS) return null;

    const longEnough = this.belowSince - this.startedAt >= MIN_PRESS_MS;
    this.startedAt = -1;
    this.peak = 0;
    return longEnough ? "recorded" : "too-shallow";
  }
}
