type Vec3 = readonly [number, number, number];
type Point = { x: number; y: number; depth: number };
type Color = readonly [number, number, number];
type Detail = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
type Surface = {
  vertices: Vec3[];
  normal: Vec3;
  color: Color;
  edge: string;
  lift: number;
  layer: number;
  detail?: { draw: Detail; plane: [Vec3, Vec3, Vec3]; width: number; height: number };
};

export type ProductPose = {
  x: number; y: number; size: number; yaw: number; pitch: number; spread: number; opacity: number;
};
export type ProductReveal = { line: number; trace: number; solid: number };

const surfaces: Surface[] = [];
let nextLayer = 0;
const silver: Color = [81, 104, 120];
const steel: Color = [54, 72, 88];
const midnight: Color = [25, 46, 63];
const glass: Color = [27, 58, 76];
const pale = "#b1cbd7";
const cyan = "#74e5ff";
const amber = "#f5bc80";
const edge = "#a8e3f67a";

function block({
  x = 0, y, z = 0, w, h, d, color, corner = 0.1, top, front, side, lift = 0,
}: {
  x?: number; y: number; z?: number; w: number; h: number; d: number; color: Color;
  corner?: number; top?: Detail; front?: Detail; side?: Detail; lift?: number;
}) {
  const left = x - w / 2, right = x + w / 2;
  const near = z + d / 2, far = z - d / 2;
  const bottom = y - h / 2, upper = y + h / 2;
  const outline = [
    [left + corner, near], [right - corner, near], [right, near - corner], [right, far + corner],
    [right - corner, far], [left + corner, far], [left, far + corner], [left, near - corner],
  ];
  const ring = (height: number): Vec3[] => outline.map(([x, z]) => [x, height, z]);
  const low = ring(bottom), high = ring(upper);
  const layer = lift ? 5 : nextLayer++;
  const add = (vertices: Vec3[], normal: Vec3, detail?: Surface["detail"]) => {
    surfaces.push({ vertices, normal, color, edge, lift, layer, detail });
  };
  const plane = (draw: Detail, a: Vec3, b: Vec3, c: Vec3, width: number, height: number) => ({
    draw, plane: [a, b, c] as [Vec3, Vec3, Vec3], width: width * 58, height: height * 58,
  });
  add(high, [0, 1, 0], top && plane(top, [left, upper, far], [right, upper, far], [left, upper, near], w, d));
  add(low, [0, -1, 0]);
  for (let i = 0; i < outline.length; i++) {
    const next = (i + 1) % outline.length;
    const dx = high[next][0] - high[i][0], dz = high[next][2] - high[i][2];
    const length = Math.hypot(dx, dz);
    let detail: Surface["detail"];
    if (i === 0 && front) detail = plane(front, [left, upper, near], [right, upper, near], [left, bottom, near], w, h);
    if (i === 2 && side) detail = plane(side, [right, upper, near], [right, upper, far], [right, bottom, near], d, h);
    if (i === 6 && side) detail = plane(side, [left, upper, far], [left, upper, near], [left, bottom, far], d, h);
    add([high[i], high[next], low[next], low[i]], [-dz / length, 0, dx / length], detail);
  }
}

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, stroke?: string, radius = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); }
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size = 7, color = pale) {
  ctx.fillStyle = color;
  ctx.font = `600 ${size}px ui-monospace, monospace`;
  ctx.fillText(value, x, y);
}

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, r = 2) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
}

const baseGrid: Detail = (ctx, w, h) => {
  ctx.strokeStyle = "#73b9d227";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let x = 13; x < w - 10; x += 13) { ctx.moveTo(x, 12); ctx.lineTo(x, h - 12); }
  for (let y = 13; y < h - 10; y += 13) { ctx.moveTo(12, y); ctx.lineTo(w - 12, y); }
  ctx.stroke();
};

const baseFront: Detail = (ctx, w, h) => {
  rect(ctx, w * 0.67, h * 0.42, w * 0.2, 2.8, "#66e7ff");
  rect(ctx, w * 0.67, h * 0.29, w * 0.2, 5.2, "#60e9ff52");
  dot(ctx, w * 0.61, h * 0.54, amber, 1.4);
  dot(ctx, w * 0.59, h * 0.54, cyan, 1.4);
};

const ports: Detail = (ctx, w, h) => {
  const entries = [
    [0.12, "PWR", "#a3d4ca"], [0.31, "GPS", "#e9bb80"], [0.47, "USB", cyan],
    [0.66, "LAN 1", "#a0c0ce"], [0.82, "LAN 2", "#a0c0ce"],
  ] as const;
  rect(ctx, 14, 9, w - 28, h * 0.8, "#142331", "#8299ac45", 3);
  for (const [ratio, label, color] of entries) {
    const x = w * ratio, y = h * 0.42;
    rect(ctx, x - 12, y - 6, 25, 15, "#0b1320", "#a4b9c5", 1.4);
    rect(ctx, x - 8, y - 2, 16, 7, "#24394a", color, 0.6);
    text(ctx, label, x - 10, y + 20, 5.4);
  }
  for (const x of [21, w - 21]) for (const y of [15, h - 12]) dot(ctx, x, y, "#b6c9ce", 1.4);
};

const vents: Detail = (ctx, w, h) => {
  rect(ctx, 16, 11, w - 32, h * 0.63, "#101b25", "#8fa3ac50", 3);
  for (let x = 25; x < w - 24; x += 7) {
    rect(ctx, x, 17, 2.8, h * 0.41, "#081019", "#444f5b");
  }
  for (const x of [12, w - 12]) for (const y of [9, h - 9]) dot(ctx, x, y, "#aab9bf", 1.7);
};

function plot(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, ink: string) {
  ctx.beginPath();
  for (let i = 0; i <= 16; i++) {
    const yy = y + h * (0.68 - 0.02 * i + 0.18 * Math.sin(i * 1.05) + 0.075 * Math.cos(i * 2.6));
    if (i === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x + i * w / 16, yy);
  }
  ctx.strokeStyle = ink; ctx.lineWidth = 1.15; ctx.stroke();
}

function camera(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, ink: string, label: string) {
  rect(ctx, x, y, w, h, "#0b2633", ink, 2);
  ctx.save();
  ctx.beginPath(); ctx.rect(x + 2, y + 2, w - 4, h - 4); ctx.clip();
  ctx.strokeStyle = ink; ctx.lineWidth = 0.8;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(x + w * 0.55, y + h * 0.28); ctx.lineTo(x + w * i / 3 - w * 0.2, y + h); ctx.stroke();
  }
  for (const step of [0.4, 0.63, 0.85]) {
    ctx.beginPath(); ctx.moveTo(x, y + h * step); ctx.lineTo(x + w, y + h * step); ctx.stroke();
  }
  ctx.restore();
  rect(ctx, x + 2, y + 2, w * 0.43, 9, "#142434");
  text(ctx, label, x + 4, y + 9, 5.3, "#edfaff");
};

const dashboard: Detail = (ctx, w, h) => {
  rect(ctx, 6, 6, w - 12, h - 12, "#071620", "#9bd7ed9c", 4);
  dot(ctx, 16, 17, cyan);
  text(ctx, "EM  /  VESSEL MONITORING", 25, 20, 8, "#e4f7fd");
  const cardWidth = (w - 81) / 2;
  camera(ctx, 13, 30, cardWidth, h * 0.49, "#72dbea9e", "CAM 01");
  camera(ctx, 21 + cardWidth, 30, cardWidth, h * 0.49, "#e9bd8d80", "CAM 02");
  const sidebar = w - 48;
  text(ctx, "GPS", sidebar + 5, 41, 6, cyan);
  for (const r of [6, 11, 15]) {
    ctx.beginPath(); ctx.arc(sidebar + 17, 65, r, 0, Math.PI * 2); ctx.strokeStyle = "#60c5dc88"; ctx.stroke();
  }
  dot(ctx, sidebar + 17, 65, amber, 2);
  text(ctx, "STORAGE", sidebar, 94, 5.5);
  rect(ctx, sidebar, 101, 29, 3, "#326d80");
  rect(ctx, sidebar, 101, 20, 3, "#abd7bc");
  const graphY = h * 0.73;
  rect(ctx, 13, graphY, w - 26, h * 0.18, "#0d2635", "#3b8095");
  plot(ctx, 20, graphY + 2, w - 40, h * 0.13, cyan);
};

block({ y: -0.84, w: 6.75, h: 0.24, d: 4.6, corner: 0.32, color: midnight, top: baseGrid, front: baseFront });
block({ y: -0.68, w: 5.97, h: 0.1, d: 3.87, corner: 0.14, color: silver });
block({ y: -0.02, w: 5.67, h: 1.26, d: 3.64, corner: 0.065, color: steel, front: ports, side: vents });
block({ y: 0.64, w: 5.74, h: 0.12, d: 3.72, corner: 0.09, color: silver, top(ctx, w, h) {
  text(ctx, "SUNCOM", 22, h - 15, 9, "#def4ff");
  text(ctx, "ELECTRONIC MONITORING", w - 128, h - 15, 6, "#d6f0f9");
  for (const x of [12, w - 12]) for (const y of [11, h - 11]) dot(ctx, x, y, "#d0e5ef", 2);
} });
block({ y: 0.74, w: 4.58, h: 0.1, z: -0.11, d: 2.75, corner: 0.13, color: glass, top: dashboard });

const tiles = [
  { label: "CAM 01", ink: cyan, x: -1.7, z: -1.55 },
  { label: "CAM 02", ink: amber, x: -0.56, z: -1.63 },
  { label: "CAM 03", ink: "#b8bfff", x: 0.58, z: -1.71 },
  { label: "CAM 04", ink: "#83e7bf", x: 1.72, z: -1.79 },
];
tiles.forEach(({ label, ink, x, z }, i) => {
  block({ x, y: 1.27 + i * 0.12, z, w: 0.99, h: 0.08, d: 0.63, corner: 0.075, color: glass, lift: 0.32 + i * 0.14,
    top: (ctx, w, h) => camera(ctx, 3, 3, w - 6, h - 6, ink, label),
  });
});
block({ x: -1.59, y: 1.06, z: 0.74, w: 1.36, h: 0.08, d: 0.73, corner: 0.09, color: glass, lift: 0.45,
  top(ctx, w, h) {
    rect(ctx, 3, 3, w - 6, h - 6, "#0a2431", "#79d9ef", 3);
    text(ctx, "EM  /  GPS", 9, 13, 6.4, cyan);
    plot(ctx, 9, 18, w - 18, 16, "#8befd2");
  },
});

function path(ctx: CanvasRenderingContext2D, points: Point[]) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
  ctx.closePath();
}

function traceEdges(ctx: CanvasRenderingContext2D, points: Point[], amount: number) {
  const segments = points.map((point, i) => {
    const end = points[(i + 1) % points.length];
    return Math.hypot(end.x - point.x, end.y - point.y);
  });
  let remaining = segments.reduce((sum, length) => sum + length, 0) * amount;
  ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y);
  for (let i = 0; i < points.length && remaining > 0; i++) {
    const from = points[i], to = points[(i + 1) % points.length];
    const fraction = Math.min(remaining / segments[i], 1);
    ctx.lineTo(from.x + (to.x - from.x) * fraction, from.y + (to.y - from.y) * fraction);
    remaining -= segments[i];
  }
  ctx.stroke();
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function paintProduct(ctx: CanvasRenderingContext2D, width: number, height: number, pose: ProductPose, reveal: ProductReveal) {
  ctx.clearRect(0, 0, width, height);
  if (pose.opacity < 0.005) return;

  const cosY = Math.cos(pose.yaw), sinY = Math.sin(pose.yaw);
  const cosP = Math.cos(pose.pitch), sinP = Math.sin(pose.pitch);
  const camera: Vec3 = [sinY * cosP, sinP, cosY * cosP];
  const centerX = width * pose.x, centerY = height * pose.y;
  const scale = width * pose.size / 7.6;
  const project = ([x, y, z]: Vec3, lift = 0): Point => {
    const worldY = y + lift * pose.spread;
    const across = cosY * x - sinY * z;
    const forward = sinY * x + cosY * z;
    const depth = cosP * forward + sinP * worldY;
    const screenY = cosP * worldY - sinP * forward;
    const perspective = 16 / (16 - depth);
    return { x: centerX + across * scale * perspective, y: centerY - screenY * scale * perspective, depth };
  };

  ctx.save();
  if (reveal.solid > 0) {
    ctx.save();
    const floor = project([0, -1.12, 0]);
    ctx.translate(floor.x, floor.y + scale * 0.67);
    ctx.scale(1, 0.30);
    const halo = ctx.createRadialGradient(0, 0, scale * 0.16, 0, 0, scale * 4.4);
    halo.addColorStop(0, "#56d9f53d");
    halo.addColorStop(0.53, "#143e5480");
    halo.addColorStop(1, "#04101c00");
    ctx.fillStyle = halo;
    ctx.globalAlpha = pose.opacity * reveal.solid;
    ctx.fillRect(-scale * 4.4, -scale * 4.4, scale * 8.8, scale * 8.8);
    ctx.restore();
  }

  const visible = surfaces.filter(({ normal }) => (
    normal[0] * camera[0] + normal[1] * camera[1] + normal[2] * camera[2] > 0.025
  )).map((face) => {
    const points = face.vertices.map((point) => project(point, face.lift));
    return { face, points, depth: points.reduce((sum, point) => sum + point.depth, 0) / points.length };
  // Resolve the layered plates before sorting faces and floating tiles by depth.
  }).sort((a, b) => a.face.layer - b.face.layer || a.depth - b.depth);

  if (reveal.line > 0 && reveal.solid < 0.99) {
    const anchor = project([-3.25, -0.72, 2.15]);
    const endX = anchor.x - scale * 1.35 * (1 - reveal.line);
    const startX = anchor.x - scale * 1.5;
    ctx.globalAlpha = pose.opacity * (1 - reveal.solid);
    ctx.strokeStyle = cyan;
    ctx.lineWidth = Math.max(0.6, width * 0.0008);
    ctx.shadowColor = cyan; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(startX, anchor.y); ctx.lineTo(endX, anchor.y); ctx.stroke();
    dot(ctx, endX, anchor.y, "#e8fcff", Math.min(2.8, width * 0.002));
    ctx.shadowBlur = 0;
  }

  visible.forEach(({ face, points, depth }, index) => {
    const light = Math.max(0, 0.84 * face.normal[1] - 0.48 * face.normal[0] + 0.27 * face.normal[2]);
    if (reveal.solid > 0) {
      ctx.globalAlpha = pose.opacity * reveal.solid;
      path(ctx, points);
      const gradient = ctx.createLinearGradient(centerX - scale * 2, centerY - scale * 2, centerX + scale * 3, centerY + scale * 3);
      const shade = (factor: number, tint: number) => `rgb(${face.color.map((value, i) => Math.round(value * factor + tint * (i + 2))).join(" ")})`;
      gradient.addColorStop(0, shade(0.92 + light * 0.67, 2.8));
      gradient.addColorStop(1, shade(0.52 + light * 0.55, 0));
      ctx.fillStyle = gradient; ctx.fill();
      ctx.strokeStyle = face.edge; ctx.lineWidth = Math.max(0.45, width * 0.00055); ctx.stroke();
      if (face.detail) {
        const { plane, width: w, height: h, draw } = face.detail;
        const [a, b, c] = plane.map((point) => project(point, face.lift));
        ctx.save();
        ctx.clip();
        ctx.transform((b.x - a.x) / w, (b.y - a.y) / w, (c.x - a.x) / h, (c.y - a.y) / h, a.x, a.y);
        draw(ctx, w, h);
        ctx.restore();
      }
    }
    const portion = clamp((reveal.trace - 0.7 * index / visible.length) / 0.30);
    if (portion > 0 && reveal.solid < 0.99) {
      ctx.globalAlpha = pose.opacity * (1 - reveal.solid) * (depth > -1 ? 0.86 : 0.59);
      ctx.strokeStyle = face.lift > 0 ? amber : cyan;
      ctx.lineWidth = Math.max(0.65, width * 0.00068);
      traceEdges(ctx, points, portion);
    }
  });
  ctx.restore();
}
