import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { SlideId } from "./report";

type Pose = readonly [x: number, y: number, scale: number, pitch: number, yaw: number, lift: number, opacity?: number];

const poses: Record<SlideId, Pose> = {
  cover: [74, 55, 0.26, 3, -6, 0, 0],
  em: [67, 54, 1, 0, 0, 0],
  role: [89, 18, 0.30, 5, -11, 5],
  development: [77, 53, 0.64, 3, 8, 13],
  legacy: [77, 55, 0.62, -4, -12, -12],
  evaluation: [89, 18, 0.30, 5, 10, 14],
  challenges: [89, 18, 0.29, -5, -12, -7],
  readiness: [89, 18, 0.30, 3, 8, 5],
  fleet: [89, 18, 0.32, -5, -10, 1],
  deployment: [89, 18, 0.30, 5, 8, 8],
  growth: [89, 18, 0.30, -4, -12, 10],
  vision: [89, 18, 0.30, 4, 9, -5],
  strategy: [89, 18, 0.31, -5, -9, 14],
  closing: [77, 46, 0.60, 2, 6, 17],
};

const asset = (name: string) => `${import.meta.env.BASE_URL}em-layers/${name}`;

const cards = [
  { id: "navigation", image: "navigation.svg", x: 115, y: 212, width: 122, depth: 54, tilt: -22, lift: 0.72, accent: "#6dd7eb" },
  { id: "telemetry", image: "telemetry.svg", x: 260, y: 155, width: 230, depth: 66, tilt: -22, lift: 1.04, accent: "#b0adff" },
  { id: "camera-01", image: "camera-01.webp", x: 494, y: 83, width: 96, depth: 90, tilt: -22, lift: 1.45, accent: "#75dfd5" },
  { id: "camera-02", image: "camera-02.webp", x: 583, y: 110, width: 96, depth: 84, tilt: -22, lift: 1.26, accent: "#edc078" },
  { id: "recording", image: "recording.svg", x: 665, y: 153, width: 111, depth: 73, tilt: -22, lift: 1.02, accent: "#f79c9b" },
] as const;

type Point = readonly [x: number, y: number];

// Map the flat dashboard image onto the four corners of the enclosure's glass.
function projectDashboard([a, b, c, d]: readonly [Point, Point, Point, Point], width: number, height: number) {
  const bx = b[0] - c[0], by = b[1] - c[1];
  const dx = d[0] - c[0], dy = d[1] - c[1];
  const ex = a[0] - b[0] + c[0] - d[0], ey = a[1] - b[1] + c[1] - d[1];
  const area = bx * dy - dx * by;
  const u = (ex * dy - dx * ey) / area;
  const v = (bx * ey - ex * by) / area;
  return `matrix3d(${[
    (b[0] * (1 + u) - a[0]) / width, (b[1] * (1 + u) - a[1]) / width, 0, u / width,
    (d[0] * (1 + v) - a[0]) / height, (d[1] * (1 + v) - a[1]) / height, 0, v / height,
    0, 0, 1, 0, a[0], a[1], 0, 1,
  ].join(",")})`;
}

const projection = projectDashboard([[202, 255], [501, 154], [674, 235], [377, 345]], 480, 291);

export default function EmProduct({ scene, run }: { scene: SlideId; run: number }) {
  const product = useRef<HTMLDivElement>(null);
  const tracking = useRef<HTMLDivElement>(null);
  const [x, y, scale, pitch, yaw, lift, opacity = 1] = poses[scene];

  useLayoutEffect(() => {
    const element = product.current;
    const slide = element?.closest<HTMLElement>(".slide");
    if (!element || !slide) return;
    const fit = () => element.style.setProperty("--em-fit", String(slide.clientWidth * 0.70 / 900));
    const resize = new ResizeObserver(fit);
    fit();
    resize.observe(slide);
    return () => resize.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (scene !== "em") return;
    for (const animation of product.current?.getAnimations({ subtree: true }) ?? []) {
      if (animation instanceof CSSAnimation && animation.animationName.startsWith("em-reveal-")) {
        animation.currentTime = 0;
      }
    }
  }, [scene, run]);

  useEffect(() => {
    const element = tracking.current;
    const slide = element?.closest<HTMLElement>(".slide");
    if (scene !== "em" || !element || !slide) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function reset() {
      element?.style.removeProperty("--em-pointer-pitch");
      element?.style.removeProperty("--em-pointer-yaw");
    }

    function follow(event: PointerEvent) {
      if (reduced.matches || event.pointerType !== "mouse" || !slide || !element) return;
      const bounds = slide.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.setProperty("--em-pointer-pitch", `${vertical * -10}deg`);
      element.style.setProperty("--em-pointer-yaw", `${horizontal * 15}deg`);
    }

    slide.addEventListener("pointermove", follow, { passive: true });
    slide.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", reset);
    return () => {
      slide.removeEventListener("pointermove", follow);
      slide.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", reset);
      reset();
    };
  }, [scene]);

  return (
    <div
      ref={product}
      aria-hidden="true"
      className="em-product"
      style={{
        "--em-x": `${x}cqw`,
        "--em-y": `${y * 0.5625}cqw`,
        "--em-scale": scale,
        "--em-pitch": `${pitch}deg`,
        "--em-yaw": `${yaw}deg`,
        "--em-lift": lift,
        opacity,
      } as CSSProperties}
    >
      <div className="em-product-orbit">
        <div className="em-product-tracking" ref={tracking}>
          <img className="em-plinth" data-layer="plinth" src={asset("plinth.svg")} alt="" draggable="false" />
          <div className="em-enclosure" data-layer="enclosure">
            <img src={asset("enclosure.webp")} alt="" draggable="false" />
          </div>
          <div className="em-display" data-layer="dashboard">
            <div className="em-display-plane" style={{ transform: projection }}>
              <img src={asset("dashboard.webp")} alt="" draggable="false" />
            </div>
          </div>
          {cards.map((card, index) => (
            <div
              key={card.id}
              data-layer={card.id}
              className="em-interface"
              style={{
                "--card-x": `${card.x}px`, "--card-y": `${card.y}px`, "--card-z": `${card.depth}px`,
                "--card-width": `${card.width}px`, "--card-tilt": `${card.tilt}deg`,
                "--card-lift": card.lift, "--card-accent": card.accent,
                "--card-delay": `${1850 + 125 * index}ms`,
              } as CSSProperties}
            >
              <img className="em-interface-image" src={asset(card.image)} alt="" draggable="false" />
            </div>
          ))}
          <svg className="em-blueprint" viewBox="0 0 900 610" fill="none">
            <path className="em-blueprint-signal" pathLength="1" d="M30 468H128l64-27h90l67-27" />
            <path className="em-blueprint-line" pathLength="1" d="m122 255 397-130 244 114-387 155Zm0 0v102l254 145 387-154V239M376 394v108" />
            <path className="em-blueprint-line em-blueprint-display" pathLength="1" d="m202 255 299-101 173 81-297 110Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
