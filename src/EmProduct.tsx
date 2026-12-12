import { useId, useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { SlideId } from "./report";

type Pose = readonly [x: number, y: number, scale: number, tilt: number, lift: number, opacity?: number];

const poses: Record<SlideId, Pose> = {
  cover: [74, 55, 0.25, 0, 0, 0],
  em: [67, 54, 1, 0, 0],
  role: [88, 19, 0.30, -5, 5],
  development: [77, 52, 0.68, 3, -5],
  legacy: [77, 54, 0.65, -6, 16],
  evaluation: [89, 18, 0.32, 3, -9],
  challenges: [89, 18, 0.30, -4, 7],
  readiness: [88, 18, 0.32, 2, -4],
  fleet: [89, 18, 0.33, -4, 4],
  deployment: [89, 18, 0.30, 3, 11],
  growth: [88, 18, 0.30, -5, -5],
  vision: [89, 18, 0.31, 3, 5],
  strategy: [88, 18, 0.32, -4, -8],
  closing: [77, 45, 0.63, 2, -14],
};

const top = "M125 333 459 204Q479 196 499 204L758 306Q779 315 757 324L423 453Q406 460 387 452L127 352Q104 343 125 333Z";
const front = "M113 343Q114 347 127 352L387 452Q404 459 423 453L757 324Q772 319 773 315V347Q772 353 757 359L423 488Q406 495 387 487L127 387Q113 381 113 375Z";
const seam = "M405 457V493M124 371 389 474Q406 481 423 474L761 343";
const screen = "M0 0H328Q334 0 334 6V173Q334 180 328 180H6Q0 180 0 173Z";

function CameraFrame({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="99" height="55" rx="4" fill="#102738" stroke="#426b7d" />
      <path d="M7 18V8H19M80 8H92V18M92 37V47H80M19 47H7V37" fill="none" stroke="#6bb7ca" />
      <path d="M13 44 39 26 49 34 68 18 87 40M54 20a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z" fill="none" stroke="#69aab8" />
    </g>
  );
}

export default function EmProduct({ scene, run }: { scene: SlideId; run: number }) {
  const product = useRef<HTMLDivElement>(null);
  const id = useId();
  const [x, y, scale, tilt, lift, opacity = 1] = poses[scene];
  const gradient = (name: string) => `url(#${id}-${name})`;

  useLayoutEffect(() => {
    // Starting autoplay on this slide also replays its sketch reveal.
    if (scene !== "em") return;
    for (const animation of product.current?.getAnimations({ subtree: true }) ?? []) {
      if (animation instanceof CSSAnimation && animation.animationName.startsWith("em-reveal-")) {
        animation.currentTime = 0;
      }
    }
  }, [scene, run]);

  return (
    <div
      ref={product}
      aria-hidden="true"
      className="em-product"
      style={{
        "--em-x": `${x}cqw`,
        "--em-y": `${y * 0.5625}cqw`,
        "--em-scale": scale,
        "--em-tilt": `${tilt}deg`,
        "--em-lift": `${lift}px`,
        opacity,
      } as CSSProperties}
    >
      <svg viewBox="0 0 900 610" fill="none" className="em-product-art">
        <defs>
          <linearGradient id={`${id}-top`} x1="0" x2="0.8" y1="0" y2="1">
            <stop stopColor="#537c92" />
            <stop offset="0.46" stopColor="#284c61" />
            <stop offset="1" stopColor="#172c41" />
          </linearGradient>
          <linearGradient id={`${id}-front`} x1="0" x2="1" y1="0.1" y2="0.55">
            <stop stopColor="#223b52" />
            <stop offset="0.44" stopColor="#172d42" />
            <stop offset="0.45" stopColor="#254356" />
            <stop offset="1" stopColor="#14283a" />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x1="0" x2="0.8" y1="0" y2="1">
            <stop stopColor="#294e60" />
            <stop offset="1" stopColor="#152936" />
          </linearGradient>
          <radialGradient id={`${id}-floor`}>
            <stop stopColor="#438dab" stopOpacity=".32" />
            <stop offset="1" stopColor="#438dab" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="em-art-fill">
          <ellipse cx="450" cy="436" rx="385" ry="100" fill={gradient("floor")} />
          <path d="m75 390 384-148 372 139-399 160Zm65 26 383-149M207 440l385-148M278 467l386-149M350 494l382-150M425 519l382-149M151 361l365 146m-290-175 365 144M302 303l365 143m-289-173 364 143" stroke="#5c9bb4" strokeOpacity=".24" strokeLinejoin="round" />
        </g>
        <path className="em-art-signal" d="M29 475H173L238 449H343L402 426" pathLength="1" stroke="#7ee3f8" strokeWidth="1.5" strokeLinecap="round" />
        <path className="em-art-fill" d="M735 398H792l44-17h36M111 412H76l-34-13" stroke="#7ac3d3" strokeOpacity=".53" strokeWidth="1.1" />

        <g strokeLinejoin="round">
          <g className="em-art-fill">
            <path d={front} fill={gradient("front")} />
            <path d={top} fill={gradient("top")} />
            <path d="M136 340 478 207 753 315 406 451Z" fill="none" stroke="#d2f3fd" strokeOpacity=".24" />
            <path d="M433 475 510 444" stroke="#74ebfa" strokeWidth="2.6" strokeLinecap="round" />
            <path d="m645 406 79-31" stroke="#9af2ff" strokeOpacity=".29" />
            <g transform="matrix(1 .385 0 1 161 368)" stroke="#6696a9" strokeOpacity=".64">
              <path d="M0 0v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12m7-12v12" />
            </g>
            <g transform="matrix(1 -.387 0 1 545 422)" stroke="#76a6bc">
              <rect width="26" height="12" rx="2" fill="#101e30" />
              <rect x="35" width="27" height="12" rx="2" fill="#101e30" />
              <rect x="75" width="15" height="9" rx="1.4" fill="#101e30" />
              <rect x="102" width="29" height="12" rx="2" fill="#102a30" />
              <path d="M4 4H22m17 0h19m69 0h-19" stroke="#9bc7d2" strokeOpacity=".7" />
              <circle cx="158" cy="4" r="2" stroke="none" fill="#f8c48e" />
              <circle cx="167" cy="4" r="2" stroke="none" fill="#71e4ef" />
            </g>
          </g>
          <path className="em-art-line" d={front} stroke="#73aabc" strokeWidth="1.2" pathLength="1" />
          <path className="em-art-line" d={top} stroke="#a2d7e3" strokeWidth="1.5" pathLength="1" />
          <path className="em-art-line" d={seam} stroke="#74a7bb" strokeWidth=".85" pathLength="1" />
        </g>

        <g transform="matrix(1 -.385 .86 .333 175 339)">
          <g className="em-art-fill">
            <path d={screen} fill="#0a1a2a" />
            <rect x="8" y="10" width="318" height="160" rx="4" fill="#112738" stroke="#395b6a" />
            <path d="M14 38H320" stroke="#55849a" />
            <circle cx="20" cy="25" r="3" fill="#79edf2" />
            <text x="30" y="29" fill="#cbecf3" fontSize="12" letterSpacing="2">EM  /  ONBOARD</text>
            <CameraFrame x={16} y={48} />
            <CameraFrame x={124} y={48} />
            <rect x="234" y="48" width="84" height="107" rx="4" fill="#142d40" stroke="#477384" />
            <circle cx="276" cy="87" r="22" stroke="#598da0" />
            <circle cx="276" cy="87" r="15" stroke="#386477" strokeDasharray="2 3" />
            <path d="m276 70 5 19-5-4-5 4Z" fill="#83dbe7" />
            <path d="M246 125H305m-59 12h50" stroke="#52808a" strokeWidth="3" strokeLinecap="round" />
            <rect x="16" y="113" width="207" height="42" rx="4" fill="#0e2133" stroke="#456f81" />
            <path d="m24 141 21-5 11 1 30-12 14 12 13-4 18 7 20-13 13 2 15-9 15 6 20-5" stroke="#7ae5ef" strokeWidth="1.8" />
          </g>
          <path className="em-art-line em-screen-line" d={screen} stroke="#7cc0d3" strokeWidth="1.7" pathLength="1" />
        </g>

        <g className="em-art-cards">
          <g className="em-art-float">
            <path d="M245 278v32l-28 10M506 188v44m140-28v70l-30 29" stroke="#6dc5d8" strokeOpacity=".58" strokeDasharray="3 5" />
            <g transform="matrix(1 -.25 .54 .46 143 251)">
              <rect width="146" height="74" rx="8" fill={gradient("glass")} stroke="#78becd" strokeWidth="1.7" />
              <path d="M17 21H50M18 48l15-6 18 4 17-12 20 5 37-11" stroke="#9be7ef" strokeWidth="2.1" strokeLinecap="round" />
              <text x="14" y="63" fill="#d1e6ec" fontSize="11" letterSpacing="2">VESSEL STATUS</text>
            </g>
            <g transform="matrix(1 -.25 .54 .46 413 154)">
              <rect width="146" height="82" rx="8" fill={gradient("glass")} stroke="#89cadb" strokeWidth="1.8" />
              <path d="M18 33V17h19m39 0h20v16m0 8v13H76m-39 0H18V41m9 7 23-19 14 12 9-7 15 12" stroke="#9bdce8" strokeWidth="1.6" />
              <circle cx="124" cy="18" r="4" fill="#8ff1dc" />
              <text x="15" y="72" fill="#d1e6ec" fontSize="11" letterSpacing="2">CAMERA FEED</text>
            </g>
            <g transform="matrix(1 -.25 .54 .46 584 179)">
              <rect width="133" height="78" rx="8" fill={gradient("glass")} stroke="#ad967e" strokeWidth="1.7" />
              <path d="M17 19H113M17 34H92m-75 15h67" stroke="#ab9f89" strokeWidth="3" strokeLinecap="round" />
              <circle cx="111" cy="50" r="5" fill="#ffc58b" />
              <text x="15" y="65" fill="#e3e9eb" fontSize="11" letterSpacing="2">RECORDING</text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
