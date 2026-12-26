import { createContext, useContext } from "react";

import type { CapScene, PartName } from "@/lib/cap-scene";

/** `top` is where the canvas starts on screen, just under the header. */
export type Frame = { scene: CapScene; top: number };
export type StageStatus = "loading" | "ready" | "unavailable";

type Stage = {
  status: StageStatus;
  /** Move the cap: 0 at rest, 1 fully pressed. */
  setTravel: (travel: number) => void;
  highlight: (parts: readonly PartName[] | null) => void;
  /** Runs after every drawn frame. Use it to keep labels attached to the model. */
  onFrame: (listener: (frame: Frame) => void) => () => void;
};

export const StageContext = createContext<Stage | null>(null);

export function useCapStage() {
  const stage = useContext(StageContext);
  if (!stage) throw new Error("useCapStage must be used inside <CapStage>");
  return stage;
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
