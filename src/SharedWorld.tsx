import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { vesselUrl } from "./DeckArt";
import EmProduct from "./EmProduct";
import YearCounter from "./YearCounter";
import type { SlideId } from "./report";

type Point = readonly [number, number];
type Route = readonly Point[];
type Wire = { a: Route; b: Route; c: Route; split: number };

const line = (y: number): Route => [
  [0, y],
  [200, y],
  [400, y],
  [600, y],
  [800, y],
  [1000, y],
];
const wire = (a: Route, b = a, c = a, split = 0): Wire => ({ a, b, c, split });

const routes = [
  wire([[435, 274], [470, 274], [510, 302], [551, 302], [589, 273], [640, 273]]),
  wire(
    [
      [0, 281],
      [305, 281],
      [500, 232],
      [500, 296],
      [500, 310],
      [500, 328],
    ],
    [
      [0, 281],
      [305, 281],
      [500, 232],
      [500, 291],
      [192, 291],
      [192, 328],
    ],
    [
      [0, 281],
      [305, 281],
      [500, 232],
      [500, 291],
      [808, 291],
      [808, 328],
    ],
    0.65,
  ),
  wire(
    [
      [0, 281],
      [270, 281],
      [436, 281],
      [565, 219],
      [633, 219],
      [676, 219],
    ],
    [
      [676, 219],
      [645, 219],
      [610, 245],
      [610, 306],
      [635, 331],
      [676, 331],
    ],
    [
      [676, 331],
      [639, 331],
      [610, 360],
      [610, 421],
      [635, 449],
      [676, 449],
    ],
    0.64,
  ),
  wire([
    [38, 326],
    [192, 326],
    [389, 326],
    [610, 326],
    [807, 326],
    [962, 326],
  ]),
  wire(
    [
      [38, 466],
      [176, 466],
      [360, 466],
      [525, 466],
      [735, 466],
      [962, 466],
    ],
    [
      [60, 236],
      [125, 236],
      [163, 269],
      [320, 269],
      [474, 269],
      [503, 205],
    ],
    [
      [109, 353],
      [152, 353],
      [185, 306],
      [310, 306],
      [404, 306],
      [477, 370],
    ],
    0.4,
  ),
  wire([
    [38, 268],
    [192, 268],
    [377, 268],
    [623, 268],
    [808, 268],
    [962, 268],
  ]),
  wire(
    [
      [65, 215],
      [65, 255],
      [65, 302],
      [65, 350],
      [65, 404],
      [65, 430],
    ],
    [
      [65, 430],
      [184, 430],
      [608, 430],
      [657, 400],
      [718, 400],
      [958, 400],
    ],
    line(468),
    0.28,
  ),
  wire(
    [
      [38, 426],
      [270, 426],
      [450, 426],
      [500, 455],
      [550, 426],
      [962, 426],
    ],
    [
      [38, 234],
      [38, 270],
      [38, 372],
      [38, 407],
      [38, 426],
      [270, 426],
    ],
    [
      [962, 234],
      [962, 270],
      [962, 372],
      [962, 407],
      [962, 426],
      [730, 426],
    ],
    0.44,
  ),
  wire(
    [
      [365, 383],
      [475, 383],
      [550, 353],
      [666, 353],
      [836, 353],
      [950, 284],
    ],
    [
      [475, 383],
      [475, 287],
      [590, 227],
      [733, 227],
      [882, 227],
      [950, 284],
    ],
    [
      [475, 383],
      [539, 428],
      [676, 428],
      [815, 428],
      [899, 400],
      [950, 284],
    ],
    0.52,
  ),
  wire(
    [
      [38, 204],
      [192, 204],
      [347, 204],
      [552, 204],
      [807, 204],
      [962, 204],
    ],
    [
      [135, 457],
      [186, 457],
      [244, 457],
      [394, 457],
      [729, 457],
      [947, 457],
    ],
    line(204),
    0.45,
  ),
  wire(
    [
      [38, 301],
      [122, 301],
      [210, 270],
      [361, 270],
      [420, 270],
      [481, 253],
    ],
    [
      [481, 253],
      [509, 253],
      [532, 212],
      [550, 212],
      [550, 420],
      [550, 457],
    ],
    line(468),
    0.46,
  ),
  wire(
    [
      [38, 170],
      [188, 170],
      [350, 170],
      [495, 170],
      [737, 170],
      [962, 170],
    ],
    [
      [495, 170],
      [495, 210],
      [495, 270],
      [495, 330],
      [495, 410],
      [495, 467],
    ],
    [
      [495, 390],
      [583, 390],
      [637, 365],
      [711, 343],
      [793, 343],
      [939, 343],
    ],
    0.34,
  ),
  wire(
    [
      [0, 400],
      [180, 400],
      [333, 400],
      [500, 400],
      [667, 400],
      [1000, 400],
    ],
    [
      [500, 400],
      [500, 340],
      [600, 287],
      [697, 287],
      [747, 266],
      [820, 266],
    ],
    line(400),
    0.47,
  ),
] as const;

const pathNames = ["a", "b", "c"] as const;

function Signals({ index, duration }: { index: number; duration: number }) {
  const svg = useRef<SVGSVGElement>(null);
  const current = useRef(routes[index]);
  useLayoutEffect(() => {
    const element = svg.current;
    if (!element) return;
    const paths = element.querySelectorAll("polyline");
    const start = current.current;
    const target = routes[index];
    const begin = performance.now();

    function draw(progress: number) {
      const split = start.split + (target.split - start.split) * progress;
      const interpolate = (from: number, to: number) => from + (to - from) * progress;
      const wire = (name: (typeof pathNames)[number]): Route =>
        target[name].map(([x, y], i) => [
          interpolate(start[name][i][0], x),
          interpolate(start[name][i][1], y),
        ]);
      current.current = { a: wire("a"), b: wire("b"), c: wire("c"), split };

      paths.forEach((path, i) => {
        path.setAttribute(
          "points",
          current.current[pathNames[i]].map((point) => point.join(",")).join(" "),
        );
        if (i > 0) path.style.opacity = String(split);
      });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !duration || start === target) {
      draw(1);
      return;
    }

    let handle: number;
    function tick(now: number) {
      const time = Math.min(1, (now - begin) / duration);
      draw(time * time * (3 - 2 * time));
      if (time < 1) handle = requestAnimationFrame(tick);
    }
    draw(0);
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, [index, duration]);

  return (
    <svg className="signals" ref={svg} viewBox="0 0 1000 562.5" aria-hidden="true">
      {pathNames.map((name) => (
        <polyline
          key={name}
          data-object={`!!Signal-${name}`}
          points={routes[0][name].map((point) => point.join(",")).join(" ")}
          pathLength="1"
        />
      ))}
    </svg>
  );
}

type VesselPose = readonly [x: number, y: number, width: number, opacity: number, pitch: number, yaw: number, roll: number, depth: number];

const vesselPositions: readonly VesselPose[] = [
  [74, 55, 50, 1, 0, 0, 0, 0],
  [91, 20, 13, 0.78, 14, -19, -5, -3],
  [77, 58, 44, 1, 4, -9, -2, 3],
  [78, 55, 41, 0.79, 17, 19, 5, 1],
  [89, 17.5, 14, 0.78, -8, -18, -3, -1],
  [91, 18, 13, 0.67, 14, 13, 5, -3],
  [89, 19, 14, 0.78, -10, -13, 1, 1],
  [75, 58, 28, 1, 9, -12, -4, 3],
  [88, 19, 14, 0.77, 12, 14, 2, -2],
  [92, 18, 12, 0.68, -11, -18, -3, 1],
  [86, 17.5, 13, 0.65, 14, 13, 3, -2],
  [83, 18, 13, 0.67, -8, -10, 1, 1],
  [76, 41, 28, 0, 23, -28, -8, -6],
];

const dioramaUrl = `${import.meta.env.BASE_URL}em-vessel-diorama.webp`;

function Vessel({ index }: { index: number }) {
  const [x, y, width, opacity, pitch, yaw, roll, depth] = vesselPositions[index];
  return (
    <div
      className="shared-vessel"
      style={{
        left: `${x}%`, top: `${y}%`, width: `${width}%`, opacity: index === 0 || index === 7 ? opacity : 0,
        "--pitch": `${pitch}deg`, "--yaw": `${yaw}deg`, "--roll": `${roll}deg`, "--depth": `${depth}cqw`,
      } as CSSProperties}
      data-object="!!Fishing-vessel"
      aria-hidden="true"
    >
      <img src={dioramaUrl} alt="" fetchPriority="high" />
    </div>
  );
}

function Fleet({ index }: { index: number }) {
  const active = index >= 7 && index <= 9;
  return (
    <div
      className="shared-fleet"
      aria-hidden="true"
      style={{ "--vessel-mask": `url("${vesselUrl}")` } as CSSProperties}
    >
      {Array.from({ length: 40 }, (_, i) => {
        const column = i % 8;
        const row = Math.floor(i / 8);
        const x = 43.5 + column * 6.6 + row * 0.58;
        const y = 40.5 + row * 8.9;
        const position = index === 8 ? [40 + (x - 40) * 0.97, 69 + row * 6.3] : [x, y];
        const opacity = index === 7 ? 0.9 : index === 8 ? (row < 4 ? 0.4 : 0) : 0.085;
        return (
          <div
            key={i}
            data-object={`!!Fleet-${i + 1}`}
            className={`fleet-vessel ${(column + row * 2) % 5 < 3 ? "modern-vessel" : ""}`}
            style={
              {
                left: `${active ? position[0] : 50}%`,
                top: `${active ? position[1] : 75}%`,
                width: index === 8 ? "4.5%" : "5.7%",
                opacity: active ? opacity : 0,
                "--fleet-delay": `${2550 + column * 120 + row * 65}ms`,
              } as CSSProperties
            }
          >
            <i />
          </div>
        );
      })}
    </div>
  );
}

function SharedNodes({ index }: { index: number }) {
  const nodes: Partial<Record<number, readonly Point[]>> = {
    0: [
      [500, 281],
      [500, 281],
      [500, 281],
    ],
    1: [
      [192, 328],
      [500, 328],
      [808, 328],
    ],
    2: [
      [436, 281],
      [657, 331],
      [657, 449],
    ],
    3: [
      [192, 326],
      [500, 326],
      [808, 326],
    ],
    4: [
      [176, 466],
      [503, 205],
      [477, 370],
    ],
    5: [
      [192, 268],
      [500, 268],
      [808, 268],
    ],
    6: [
      [65, 215],
      [65, 302],
      [65, 404],
    ],
    7: [
      [38, 426],
      [500, 455],
      [962, 426],
    ],
    8: [
      [475, 383],
      [666, 353],
      [950, 284],
    ],
    9: [
      [38, 204],
      [347, 204],
      [962, 204],
    ],
    10: [
      [210, 270],
      [481, 253],
      [550, 420],
    ],
    11: [
      [188, 170],
      [495, 170],
      [737, 170],
    ],
    12: [
      [192, 400],
      [500, 400],
      [808, 400],
    ],
  };
  return (
    <div className="shared-nodes" aria-hidden="true">
      {nodes[index]?.map(([x, y], i) => (
        <i
          key={i}
          data-object={`!!Node-${i + 1}`}
          style={{ left: `${x / 10}%`, top: `${y / 5.625}%` }}
        />
      ))}
    </div>
  );
}

type PanelPosition = readonly [left: number, top: number, width: number, height: number, opacity?: number];

const identityPanels: PanelPosition[] = Array.from({ length: 4 }, (_, slot) => [3.8 + slot * 23.3, 30, 22.5, 16.36]);
const heroPanels: PanelPosition[] = [[3.8, 30, 53.6, 55.2]];
const twoPanels: PanelPosition[] = [[3.8, 30, 45.5, 60], [50.7, 30, 45.5, 60]];
const fourPanels: PanelPosition[] = [
  [3.8, 30, 45.65, 29.02], [50.55, 30, 45.65, 29.02],
  [3.8, 60.98, 45.65, 29.02], [50.55, 60.98, 45.65, 29.02],
];
const panelPositions: readonly PanelPosition[][] = [
  [], identityPanels, heroPanels, heroPanels, twoPanels, fourPanels, fourPanels, [],
  twoPanels, twoPanels, twoPanels, twoPanels, [],
];

function SharedPanels({ index }: { index: number }) {
  const panels = panelPositions[index];
  return (
    <div className="shared-panels" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => {
        const panel = panels[i];
        const [x, y] = vesselPositions[index];
        const [left, top, width, height, opacity = 1] = panel ?? [x - 6 + i * 2, y + 5, 6, 7, 0];
        const tilt = panel ? (index % 2 === 0 ? 1.2 : -1.2) : 35;
        return (
          <i
            key={i}
            data-object={`!!Workflow-panel-${i + 1}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              opacity,
              "--pitch": `${tilt}deg`,
              "--yaw": `${(i % 2 === 0 ? 1 : -1) * tilt}deg`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

export default function SharedWorld({ index, scene, duration, run, assemble }: { index: number; scene: SlideId; duration: number; run: number; assemble: boolean }) {
  const worldIndex = index > 0 ? index - 1 : 0;
  const intro = scene === "em";
  const [x, y] = intro ? [72, 51] : vesselPositions[worldIndex];
  return (
    <div className="shared-world" aria-hidden="true">
      <div className="stage-light" style={{ left: `${x}%`, top: `${Math.max(5, y - 35)}%` }} />
      <Fleet index={worldIndex} />
      <Signals index={worldIndex} duration={duration} />
      <SharedNodes index={worldIndex} />
      <SharedPanels index={worldIndex} />
      <Vessel index={intro ? 1 : worldIndex} />
      <YearCounter index={intro ? 1 : worldIndex} duration={duration} run={run} />
      <EmProduct scene={scene} assemble={assemble} />
    </div>
  );
}
