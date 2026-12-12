import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { SlideId } from "./report";

type Pose = readonly [x: number, y: number, scale: number, pitch: number, yaw: number, chassis: number, screen: number, spread: number, focus?: string];

const poses: Record<SlideId, Pose> = {
  cover: [75, 57, 0.50, 3, -6, 0, 0, -22],
  em: [68, 54, 0.95, 0, 0, 0, 0, 0],
  role: [89, 18, 0.31, 5, -8, 0, 0, -11, "vessel-id"],
  development: [77, 55, 0.65, 3, 7, 19, 52, 24],
  legacy: [77, 54, 0.66, -4, -9, 0, 0, -14],
  evaluation: [89, 18, 0.30, 5, 9, 5, 20, 15, "camera-02"],
  challenges: [89, 19, 0.30, -4, -8, 12, 27, 8, "recording"],
  readiness: [89, 19, 0.30, 3, 7, 0, 2, 12, "storage"],
  fleet: [89, 19, 0.33, -4, -8, 0, 0, -10, "navigation"],
  deployment: [89, 19, 0.31, 5, 7, 12, 28, 8, "camera-01"],
  growth: [89, 19, 0.31, -4, -9, 4, 20, 15, "camera-03"],
  vision: [89, 19, 0.31, 4, 9, 0, 0, -10, "vessel-id"],
  strategy: [89, 19, 0.31, -5, -8, 9, 48, 17],
  closing: [77, 46, 0.63, 2, 5, 0, 0, -18],
};

const asset = (id: string) => `${import.meta.env.BASE_URL}em-pieces/${id}.webp`;

// These bounds register the cropped images in the same composition as the supplied artwork.
const imageBounds = {
  base: { left: 17.6, top: 158.8, width: 765.6 },
  enclosure: { left: 71.6, top: 74, width: 657.6 },
  assembled: { left: 17.6, top: 74, width: 765.6 },
};

const cards = [
  { id: "vessel-id", x: 101, y: 173, width: 156, depth: 37, fan: -1 },
  { id: "navigation", x: 126, y: 243, width: 148, depth: 53, fan: -0.85 },
  { id: "storage", x: 157, y: 313, width: 144, depth: 61, fan: -0.58 },
  { id: "recording", x: 356, y: 41, width: 149, depth: 90, fan: -0.2 },
  { id: "camera-01", x: 424, y: 94, width: 139, depth: 83, fan: 0.2 },
  { id: "camera-02", x: 484, y: 130, width: 140, depth: 75, fan: 0.48 },
  { id: "camera-03", x: 544, y: 169, width: 141, depth: 68, fan: 0.68 },
  { id: "camera-04", x: 608, y: 205, width: 142, depth: 62, fan: 0.85 },
  { id: "camera-05", x: 670, y: 243, width: 143, depth: 57, fan: 1 },
] as const;

type Point = readonly [number, number];
type Quad = readonly [Point, Point, Point, Point];

function quadMatrix([a, b, c, d]: Quad) {
  const bx = b[0] - c[0], by = b[1] - c[1];
  const dx = d[0] - c[0], dy = d[1] - c[1];
  const ex = a[0] - b[0] + c[0] - d[0], ey = a[1] - b[1] + c[1] - d[1];
  const area = bx * dy - dx * by;
  const u = (ex * dy - dx * ey) / area;
  const v = (bx * ey - ex * by) / area;
  return [
    b[0] * (1 + u) - a[0], d[0] * (1 + v) - a[0], a[0],
    b[1] * (1 + u) - a[1], d[1] * (1 + v) - a[1], a[1],
    u, v, 1,
  ];
}

function fitLid(source: Quad, target: Quad) {
  const [a, b, c, d, e, f, g, h, i] = quadMatrix(source);
  const inverse = [e*i-f*h, c*h-b*i, b*f-c*e, f*g-d*i, a*i-c*g, c*d-a*f, d*h-e*g, b*g-a*h, a*e-b*d];
  const destination = quadMatrix(target);
  const m = destination.map((_, index) => {
    const row = Math.floor(index / 3) * 3;
    const column = index % 3;
    return destination[row] * inverse[column] + destination[row+1] * inverse[column+3] + destination[row+2] * inverse[column+6];
  });
  const n = m.map(value => value / m[8]);
  return `matrix3d(${[n[0], n[3], 0, n[6], n[1], n[4], 0, n[7], 0, 0, 1, 0, n[2], n[5], 0, 1].join(",")})`;
}

const lidProjection = fitLid(
  [[1.2, 233.2], [524, 2.8], [944.4, 206.8], [421.2, 465.6]],
  [[73, 230], [438, 76], [727, 213], [362, 384]],
);

export default function EmProduct({ scene, assemble }: { scene: SlideId; assemble: boolean }) {
  const product = useRef<HTMLDivElement>(null);
  const tracking = useRef<HTMLDivElement>(null);
  const [x, y, scale, pitch, yaw, chassis, screen, spread, focus] = poses[scene];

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
      element.style.setProperty("--em-pointer-pitch", `${vertical * -9}deg`);
      element.style.setProperty("--em-pointer-yaw", `${horizontal * 13}deg`);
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
      data-assemble={assemble || undefined}
      data-docked={scene === "legacy" || scene === "closing" || undefined}
      style={{
        "--em-x": `${x}cqw`, "--em-y": `${y * 0.5625}cqw`, "--em-scale": scale,
        "--em-pitch": `${pitch}deg`, "--em-yaw": `${yaw}deg`,
        "--em-chassis-rise": chassis, "--em-display-rise": screen,
        opacity: scene === "cover" ? 0 : 1,
      } as CSSProperties}
    >
      <div className="em-product-orbit">
        <div className="em-product-tracking" ref={tracking}>
          <div className="em-part em-base" data-layer="base">
            <img src={asset("base")} style={imageBounds.base} alt="" draggable="false" />
          </div>
          <div className="em-part em-enclosure" data-layer="enclosure">
            <img src={asset("enclosure")} style={imageBounds.enclosure} alt="" draggable="false" />
          </div>
          <div className="em-part em-display" data-layer="dashboard">
            <div className="em-display-plane" style={{ transform: lidProjection }}>
              <img src={asset("display")} alt="" draggable="false" />
            </div>
          </div>
          <div className="em-assembled" data-layer="assembled">
            <img src={asset("assembled")} style={imageBounds.assembled} alt="" draggable="false" />
          </div>
          {cards.map((card, index) => {
            const selected = card.id === focus;
            return (
              <div
                key={card.id}
                data-layer={card.id}
                className="em-interface"
                style={{
                  "--card-x": `${card.x + spread * card.fan}px`,
                  "--card-y": `${card.y - spread * (1 + Math.abs(card.fan) * 0.45) - (selected ? 25 : 0)}px`,
                  "--card-z": `${card.depth + spread * 0.42 + (selected ? 31 : 0)}px`,
                  "--card-width": `${card.width}px`, "--card-scale": selected ? 1.16 : 1,
                  "--card-delay": `${1520 + 100 * index}ms`,
                } as CSSProperties}
              >
                <img className="em-interface-image" src={asset(card.id)} alt="" draggable="false" />
              </div>
            );
          })}
          <svg className="em-blueprint" viewBox="0 0 900 610" fill="none">
            <path className="em-blueprint-signal" pathLength="1" d="M0 447h108l76-32h94l58-29" />
            <path className="em-blueprint-line" pathLength="1" d="M73 230 438 76 727 213 362 384Zm0 0v109l289 160 365-157V213M362 384v115" />
            <path className="em-blueprint-line em-blueprint-display" pathLength="1" d="m133 235 305-128 180 80-310 143Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
