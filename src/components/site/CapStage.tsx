import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import type { CapScene, PartName, Pose } from "@/lib/cap-scene";

import { reducedMotion, StageContext, type Frame, type StageStatus } from "./stage";

const HERO: Pose = {
  azimuth: 142,
  elevation: 14,
  tall: 122,
  wide: 150,
  target: [6, -30, -4],
  shiftX: 0.23,
  shiftY: 0.03,
  explode: 0,
  ghost: 0,
};
const PRESS: Pose = {
  azimuth: 24,
  elevation: 5,
  tall: 96,
  wide: 150,
  target: [8, -16, 0],
  shiftX: 0.0,
  shiftY: 0,
  explode: 0,
  ghost: 1,
};
const APART: Pose = {
  azimuth: 38,
  elevation: 17,
  tall: 204,
  wide: 170,
  target: [9, 13, 0],
  shiftX: 0.17,
  shiftY: 0,
  explode: 1,
  ghost: 0,
};

/** Narrow screens: the opening model sits under the words, the other two sit above them. */
const NARROW: Record<"hero" | "press" | "apart", Partial<Pose>> = {
  hero: { shiftX: 0.02, tall: 236, wide: 92 },
  press: { shiftX: 0, shiftY: -0.24, tall: 170, wide: 66 },
  apart: { shiftX: 0, shiftY: -0.14, tall: 292, wide: 104 },
};

/** Height of the assembled model as seen in the opening view, with a little air around it. */
const HERO_TALL_MM = 124;

const GROUND = { hero: "#d9d2ee", press: "#fcefe6", apart: "#f1eef9" };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * One 3D canvas that stays in place while its child sections scroll over it.
 * Children marked data-stage="hero" | "press" | "apart" decide how the model is shown.
 */
export function CapStage({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<CapScene | null>(null);
  const redraw = useRef<() => void>(() => {});
  const listeners = useRef(new Set<(frame: Frame) => void>());
  const [status, setStatus] = useState<StageStatus>("loading");

  const setTravel = useCallback((travel: number) => {
    if (!scene.current) return;
    scene.current.travel = travel;
    redraw.current();
  }, []);
  const highlight = useCallback((parts: readonly PartName[] | null) => {
    if (!scene.current) return;
    scene.current.highlight = parts;
    redraw.current();
  }, []);
  const onFrame = useCallback((listener: (frame: Frame) => void) => {
    listeners.current.add(listener);
    redraw.current();
    return () => void listeners.current.delete(listener);
  }, []);
  const stage = useMemo(
    () => ({ status, setTravel, highlight, onFrame }),
    [status, setTravel, highlight, onFrame],
  );

  useEffect(() => {
    let cancelled = false;
    let cleanUp = () => {};

    (async () => {
      const { CapScene, mixPose } = await import("@/lib/cap-scene");
      const cap = await CapScene.load(canvas.current!, "/models/aerythm-cap-b4.glb");
      if (cancelled) return cap.dispose();
      scene.current = cap;

      const root = track.current!;
      const box = holder.current!;
      const find = (name: string) => root.querySelector<HTMLElement>(`[data-stage="${name}"]`)!;
      const heroSlot = root.querySelector<HTMLElement>("[data-stage-slot]")!;
      const pressSection = find("press");
      const apartSection = find("apart");
      let width = 0;
      let height = 0;
      let frame = 0;

      const poseNow = () => {
        const narrow = width < 900;
        const fit = (pose: Pose, name: keyof typeof NARROW) =>
          narrow ? { ...pose, ...NARROW[name] } : pose;
        const top = box.getBoundingClientRect().top;
        const pressTop = pressSection.getBoundingClientRect().top - top;
        const apartBox = apartSection.getBoundingClientRect();
        const apartTop = apartBox.top - top;

        // The problem section covers the model before the press view, so that change is never seen.
        if (pressTop > height * 0.98) {
          const pose = fit(HERO, "hero");
          if (narrow) {
            // Fit the model into the gap left between the words, whatever the phone's height.
            const slot = heroSlot.getBoundingClientRect();
            pose.shiftY = (slot.top + slot.height / 2 - top) / height - 0.5;
            pose.tall = (HERO_TALL_MM * height) / slot.height;
          }
          return { pose, ground: GROUND.hero };
        }
        const enter = clamp(1 - apartTop / (height * 0.75));
        const run = Math.max(1, apartBox.height - height);
        const open = clamp((-apartTop / run) * 6);
        const pose = mixPose(fit(PRESS, "press"), fit(APART, "apart"), enter);
        pose.explode = open * open * (3 - 2 * open);
        return { pose, ground: enter > 0.45 ? GROUND.apart : GROUND.press };
      };

      const draw = () => {
        frame = 0;
        if (!width) return;
        const { pose, ground } = poseNow();
        box.style.backgroundColor = ground;
        const again = cap.render(pose);
        const { top } = box.getBoundingClientRect();
        for (const listener of listeners.current) listener({ scene: cap, top });
        if (again) redraw.current();
      };
      redraw.current = () => {
        frame ||= requestAnimationFrame(draw);
      };

      const resize = new ResizeObserver(() => {
        width = box.clientWidth;
        height = box.clientHeight;
        cap.resize(width, height);
        draw();
      });
      resize.observe(box);

      const onScroll = () => {
        if (root.getBoundingClientRect().bottom < 0) return;
        cap.spin *= 0.94;
        redraw.current();
      };
      addEventListener("scroll", onScroll, { passive: true });

      // Drag sideways to turn the model. Vertical movement still scrolls the page.
      let grabbed: number | null = null;
      const down = (event: PointerEvent) => {
        if ((event.target as Element).closest("a, button, input, [data-stage-solid]")) return;
        grabbed = event.clientX;
      };
      const move = (event: PointerEvent) => {
        if (grabbed === null) return;
        cap.spin -= (event.clientX - grabbed) * 0.4;
        grabbed = event.clientX;
        redraw.current();
      };
      const up = () => (grabbed = null);
      root.addEventListener("pointerdown", down);
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);

      // Opening moment: the cap comes down onto the inhaler, once.
      let opening = 0;
      if (!reducedMotion() && scrollY < innerHeight / 2) {
        const began = performance.now() + 250;
        const settle = (now: number) => {
          const t = clamp((now - began) / 1100);
          cap.lift = (1 - t) ** 4;
          draw();
          if (t < 1) opening = requestAnimationFrame(settle);
        };
        cap.lift = 1;
        opening = requestAnimationFrame(settle);
      }

      setStatus("ready");
      cleanUp = () => {
        cancelAnimationFrame(frame);
        cancelAnimationFrame(opening);
        resize.disconnect();
        removeEventListener("scroll", onScroll);
        root.removeEventListener("pointerdown", down);
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        removeEventListener("pointercancel", up);
        redraw.current = () => {};
        scene.current = null;
        cap.dispose();
      };
    })().catch((error: unknown) => {
      // No WebGL, or the model did not download: the still picture stays and the page still reads.
      console.warn("The 3D model could not be shown.", error);
      if (!cancelled) setStatus("unavailable");
    });

    return () => {
      cancelled = true;
      cleanUp();
    };
  }, []);

  return (
    <StageContext.Provider value={stage}>
      <div className="stage" ref={track} data-status={status}>
        <div className="stage-track">
          <div className="stage-view" ref={holder}>
            {status === "unavailable" && (
              <img src="/images/cap-b4-still.webp" alt="" className="stage-still" />
            )}
            <canvas
              ref={canvas}
              role="img"
              aria-label="3D model of the violet Aerythm Cap on an apricot dummy inhaler"
            />
          </div>
        </div>
        {children}
      </div>
    </StageContext.Provider>
  );
}
