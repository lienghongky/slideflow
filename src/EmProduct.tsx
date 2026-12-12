import { useLayoutEffect, useRef } from "react";
import { paintProduct } from "./emModel";
import type { ProductPose, ProductReveal } from "./emModel";
import type { SlideId } from "./report";

const poses: Record<SlideId, ProductPose> = {
  cover:      { x: 0.67, y: 0.55, size: 0.16, yaw:  0.68, pitch: 0.42, spread: 0,    opacity: 0 },
  em:         { x: 0.666, y: 0.536, size: 0.572, yaw: 0.57, pitch: 0.52, spread: 0.73, opacity: 1 },
  role:       { x: 0.884, y: 0.195, size: 0.171, yaw: -0.58, pitch: 0.53, spread: 0.4, opacity: 1 },
  development:{ x: 0.772, y: 0.53, size: 0.386, yaw: 0.69, pitch: 0.43, spread: 0.79, opacity: 1 },
  legacy:     { x: 0.768, y: 0.57, size: 0.385, yaw: -0.76, pitch: 0.26, spread: 0,  opacity: 1 },
  evaluation: { x: 0.887, y: 0.18, size: 0.174, yaw: 0.39, pitch: 0.66, spread: 1.2, opacity: 1 },
  challenges: { x: 0.893, y: 0.184, size: 0.168, yaw: -0.56, pitch: 0.42, spread: 0.23, opacity: 1 },
  readiness:  { x: 0.887, y: 0.185, size: 0.171, yaw: 0.61, pitch: 0.34, spread: 0.54, opacity: 1 },
  fleet:      { x: 0.89, y: 0.20, size: 0.19, yaw: -0.39, pitch: 0.63, spread: 0.59, opacity: 1 },
  deployment: { x: 0.89, y: 0.183, size: 0.17, yaw: 0.55, pitch: 0.34, spread: 0.1, opacity: 1 },
  growth:     { x: 0.884, y: 0.18, size: 0.166, yaw: -0.49, pitch: 0.55, spread: 0.8, opacity: 1 },
  vision:     { x: 0.894, y: 0.181, size: 0.169, yaw: 0.41, pitch: 0.60, spread: 0.42, opacity: 1 },
  strategy:   { x: 0.889, y: 0.187, size: 0.183, yaw: -0.48, pitch: 0.38, spread: 1.4, opacity: 1 },
  closing:    { x: 0.77, y: 0.448, size: 0.355, yaw: 0.56, pitch: 0.52, spread: 1.65, opacity: 1 },
};

const outlinePose: ProductPose = { ...poses.em, yaw: -0.47, pitch: 0.32, size: 0.56, spread: 0 };
const solid: ProductReveal = { line: 0, trace: 1, solid: 1 };
const introLength = 5200;
const phase = (ms: number, start: number, end: number) => Math.max(0, Math.min(1, (ms - start) / (end - start)));
const smooth = (t: number) => t * t * (3 - 2 * t);

function interpolate(from: ProductPose, to: ProductPose, t: number): ProductPose {
  const blend = (key: keyof ProductPose) => from[key] + (to[key] - from[key]) * t;
  return { x: blend("x"), y: blend("y"), size: blend("size"), yaw: blend("yaw"), pitch: blend("pitch"), spread: blend("spread"), opacity: blend("opacity") };
}

export default function EmProduct({ scene, duration, run }: { scene: SlideId; duration: number; run: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef({ pose: poses[scene], reveal: solid });

  useLayoutEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const intro = scene === "em";
    const goal = poses[scene];
    const previous = frame.current;
    let viewport = { width: 0, height: 0 };
    let request = 0;

    function paint() {
      if (!context || !viewport.width || !viewport.height) return;
      const { pose, reveal } = frame.current;
      paintProduct(context, viewport.width, viewport.height, pose, reveal);
    }

    function resize() {
      if (!element || !context) return;
      viewport = { width: element.clientWidth, height: element.clientHeight };
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(viewport.width * ratio);
      element.height = Math.round(viewport.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    }

    function start() {
      cancelAnimationFrame(request);
      const length = intro ? introLength : duration;
      if (motion.matches || !length) {
        frame.current = { pose: goal, reveal: solid };
        paint();
        return;
      }
      const begin = performance.now();
      function tick(now: number) {
        const elapsed = Math.max(0, now - begin);
        if (intro) {
          const orbit = smooth(phase(elapsed, 1600, introLength));
          frame.current = {
            pose: interpolate(outlinePose, goal, orbit),
            reveal: { line: smooth(phase(elapsed, 0, 850)), trace: smooth(phase(elapsed, 600, 2900)), solid: smooth(phase(elapsed, 2750, 4730)) },
          };
        } else {
          const progress = smooth(phase(elapsed, 0, length));
          frame.current = {
            pose: interpolate(previous.pose, goal, progress),
            reveal: {
              line: previous.reveal.line * (1 - progress),
              trace: previous.reveal.trace + (1 - previous.reveal.trace) * progress,
              solid: previous.reveal.solid + (1 - previous.reveal.solid) * progress,
            },
          };
        }
        paint();
        if (elapsed < length) request = requestAnimationFrame(tick);
      }
      tick(begin);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    start();
    motion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(request);
      motion.removeEventListener("change", start);
      observer.disconnect();
    };
  }, [scene, duration, run]);

  return <canvas className="em-product" ref={canvas} aria-hidden="true" />;
}
