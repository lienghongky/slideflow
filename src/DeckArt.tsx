import type { CSSProperties } from "react";

export const vesselUrl = `${import.meta.env.BASE_URL}fishing-vessel.webp`;

export function cue(delay: number, duration?: number): CSSProperties {
  return {
    "--delay": `${delay}ms`,
    ...(duration === undefined ? {} : { "--duration": `${duration}ms` }),
  } as CSSProperties;
}

export function Brand() {
  return (
    <span className="brand">
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <path d="M31.6 10.5a14.8 14.8 0 1 0 0 21M27.8 15.2a8.5 8.5 0 1 0 0 11.8M33 14v14" />
      </svg>
      SUNCOM
    </span>
  );
}

const iconPaths = {
  software: "M3 5h18v13H3zM8 21h8m-4-3v3M9 9l-2 2 2 2m6-4 2 2-2 2",
  camera: "M3 6h13v12H3zM16 10l5-3v10l-5-3M6 9h3",
  radar: "M4 17a10 10 0 1 1 13 3M7 15a6 6 0 1 1 8 2m-3-5 7-7M12 12h.01",
  data: "M4 7c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3zm0 0v10c0 2 3.6 3 8 3s8-1 8-3V7M4 12c0 2 3.6 3 8 3s8-1 8-3",
  research: "M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M7 15h10",
  network: "M12 3l8 4.5v9L12 21l-8-4.5v-9zm0 0v9m-8-4.5 8 4.5 8-4.5M12 12v9",
  document: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6",
  hardware: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  people:
    "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm3 12v-2a6 6 0 0 0-12 0v2M3 17a4 4 0 0 1 3-4m15 4a4 4 0 0 0-3-4",
  left: "m14 6-6 6 6 6",
  right: "m10 6 6 6-6 6",
  play: "m9 5 11 7-11 7z",
  pause: "M9 6v12m6-12v12",
  fullscreen: "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4",
  minimize: "M4 8h4V4m12 4h-4V4M8 20v-4H4m12 4v-4h4",
  close: "m6 6 12 12M6 18 18 6",
} as const;

export function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function WorldMap() {
  return (
    <svg className="world-map" viewBox="0 0 560 235" aria-hidden="true">
      <g className="map-land">
        <path d="M23 53l25-17 31 3 16-10 30 5 22-6 26 14 15 19-16 13-11 21-18 5-16 19-15-3 5 18 19 12-4 8-24-12-10-20-18-6-9-20-20-6-4-12-24-9zM157 143l25 2 10 12 20 6 7 18-15 18-9 13-16 13-7-14 3-17-12-14-11-21zM178 31l25-13 26 4 7 18-11 19-24 4-9-12z" />
        <path d="M250 70l21-14 12-21 20-7 11 9-14 23-3 13 24-9 18-20 25-4 17 8 23-16 50-2 21 8 41-4 25 19-17 5-12 16-21-3-15 12-2 19-16 14-13 2-3 24-14 7-10-13-12-4-9-20-19-5-12 15-14-7-12-22-23-6-10 13-17-3-8-12-15 4-12-9zM274 99l24 3 17 13 13 22-5 18-14 20-15 28-13-5-4-23-11-16-9-31zM321 183l8-8 3 10-5 15-6-3zM448 156l18 6 14-4 12 12-25 1-23-9zM473 190l25-13 22 5 6 21-13 11-18-7-22 3-11-12zM532 213l12-9 6 7-14 12z" />
      </g>
      <g className="map-routes">
        <path
          className="draw-stroke"
          style={cue(0)}
          pathLength="1"
          d="M441 91Q353 12 289 80M441 91Q276 -39 116 91M441 91Q491 111 505 194"
        />
        <circle className="reveal" style={cue(1600)} cx="289" cy="80" r="4" />
        <circle className="reveal" style={cue(1750)} cx="116" cy="91" r="4" />
        <circle className="reveal" style={cue(1900)} cx="505" cy="194" r="4" />
        <circle cx="441" cy="91" r="6" />
        <circle cx="441" cy="91" r="14" className="map-origin" />
      </g>
    </svg>
  );
}

export function PlatformArt({ expanded = false }: { expanded?: boolean }) {
  const nodes = expanded
    ? [
        [61, 79],
        [299, 62],
        [360, 149],
        [82, 222],
        [310, 227],
      ]
    : [
        [77, 85],
        [283, 75],
        [335, 182],
      ];
  return (
    <svg viewBox="0 0 420 280" className="platform-art" aria-hidden="true">
      <g className="platform-routes">
        {nodes.map(([x, y], i) => (
          <path
            key={i}
            className="draw-stroke"
            style={cue(1000 + i * 140)}
            pathLength="1"
            d={`M210 148L${x} ${y}`}
          />
        ))}
      </g>
      <g className="platform-block">
        <path d="M122 151l88-48 88 48-88 49z" className="platform-bottom" />
        <path d="M122 137l88-48 88 48v14l-88 49-88-49z" className="platform-side" />
        <path d="M122 137l88-48 88 48-88 49z" className="platform-top" />
        <path d="M175 137l35-19 35 19-35 19z" className="platform-center" />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="hardware-block reveal" style={cue(1600 + i * 145)}>
            <path d="M-27 0 0-15 27 0v12L0 27l-27-15z" />
            <path d="M-27 0 0 15 27 0M0 15v12" />
          </g>
        </g>
      ))}
    </svg>
  );
}
