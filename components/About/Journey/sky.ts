import { clamp, ease, position, radians, route, timeline } from "./flight";
import land from "./land.json";

type Context = CanvasRenderingContext2D;
type Point = { x: number; y: number };
const tau = 2 * Math.PI;
const paper = "#fff4d8";
const orange = "#ff9654";
const ink = "#123633";

// Natural Earth 1:110m land, sampled at one-degree intervals.
// Each row holds longitude pairs for the land along a parallel, south to north.
function continents() {
  return land.flatMap((edges, row) => {
    const lat = row - 89.5;
    const step = 1 / Math.cos(lat * radians);
    const points = [];
    for (let i = 0; i < edges.length; i += 2) {
      for (
        let lon = Math.ceil(edges[i] / step) * step;
        lon < edges[i + 1];
        lon += step
      ) {
        points.push(position(lat, lon));
      }
    }
    return points;
  });
}
let dots: ReturnType<typeof continents> | undefined;

function dot(
  ctx: Context,
  p: Point,
  r: number,
  color: string | CanvasGradient
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, tau);
  ctx.fill();
}

// A folded plane with two independently shaded wings and a hanging keel.
// Project the folds after banking around the fuselage.
function plane(
  ctx: Context,
  at: Point,
  size: number,
  pitch: number,
  bank: number
) {
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(pitch);
  ctx.scale(size, size);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 0.024;
  ctx.lineJoin = "round";
  function fold(color: string, ...vertices: number[][]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x, y, z] of vertices) {
      const depth = z * Math.cos(bank) - y * Math.sin(bank);
      ctx.lineTo(x + depth * 0.18, y * Math.cos(bank) + z * Math.sin(bank));
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  const nose = [-0.64, 0, 0],
    tail = [0.24, 0, 0],
    keel = [0.34, 0.27, 0];
  fold("#e9cb94", nose, [0.57, 0, -0.52], tail);
  fold("#e86a2b", nose, tail, keel);
  fold("#99401a", nose, keel, [0.15, 0.06, 0.12]);
  fold("#fff9e6", nose, [0.18, 0, 0.09], [0.54, 0, 0.6]);
  ctx.restore();
}

function globe(
  ctx: Context,
  w: number,
  h: number,
  t: number,
  night: number,
  font: string
) {
  const orbit = ease(night, 0.48, 1);
  const radius = Math.min(0.79 * h, 0.57 * w);
  const x = w / 2,
    y = h * 0.4 + radius;
  const lon = (-45 - 40 * t) * radians;
  const c = Math.cos(lon),
    s = Math.sin(lon);
  const project = (point: ReturnType<typeof position>, r = radius) => ({
    x: x + r * (point.x * c - point.z * s),
    y: y - r * point.y,
  });
  const pointAt = (f: number) =>
    project(route(f), radius * (1 + 0.19 * Math.sin(Math.PI * f)));
  const current = pointAt(t);
  const bearing = pointAt(t - 0.001);
  const pitch = Math.atan2(bearing.y - current.y, bearing.x - current.x);
  if (night === 0) return { current, pitch };

  ctx.save();
  ctx.globalAlpha = night;
  for (let i = 1; i <= 145; i++) {
    const sx = (w * ((i * 0.618034) % 1) + w * t * 0.04) % w;
    const sy = h * (((i * 0.3727) % 1) - 0.05 + 0.2 * (1 - night));
    ctx.globalAlpha = night * (0.23 + 0.46 * Math.cos(i + t * 4) ** 2);
    dot(ctx, { x: sx, y: sy }, i % 9 === 0 ? 1.5 : 0.8, paper);
  }

  if (!orbit) {
    ctx.restore();
    return { current, pitch };
  }
  ctx.globalAlpha = orbit;
  ctx.translate(0, (1 - orbit) * h * 0.78);
  const halo = ctx.createRadialGradient(
    x,
    y,
    radius * 0.98,
    x,
    y,
    radius * 1.16
  );
  halo.addColorStop(0, "#98fff7ab");
  halo.addColorStop(0.24, "#63cccc42");
  halo.addColorStop(1, "#86ffe700");
  dot(ctx, { x, y }, radius * 1.16, halo);
  const ocean = ctx.createRadialGradient(x, y, 0, x, y, radius);
  ocean.addColorStop(0, "#041e27");
  ocean.addColorStop(0.78, "#11454e");
  ocean.addColorStop(0.98, "#227177");
  ocean.addColorStop(1, "#98ddd0");
  dot(ctx, { x, y }, radius, ocean);
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "#b9efe138";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let lat = 15; lat < 90; lat += 15) {
    const row = y - radius * Math.sin(lat * radians);
    ctx.moveTo(x - radius, row);
    ctx.lineTo(x + radius, row);
  }
  for (let longitude = -180; longitude < 180; longitude += 15) {
    const offset = longitude * radians - lon;
    if (Math.cos(offset) < 0) continue;
    ctx.moveTo(x, y - radius);
    for (let i = 0; i <= 100; i++) {
      const a = (i / 100) * Math.PI;
      ctx.lineTo(
        x + radius * Math.sin(a) * Math.sin(offset),
        y - radius * Math.cos(a)
      );
    }
  }
  ctx.stroke();
  dots ??= continents();
  const terrain = ctx.createLinearGradient(0, y - radius, 0, y);
  terrain.addColorStop(0, "#c0dfbb");
  terrain.addColorStop(0.6, "#74b9a2");
  terrain.addColorStop(1, "#3d8176");
  ctx.fillStyle = terrain;
  ctx.beginPath();
  const d = radius * 0.0056;
  for (const p of dots) {
    const depth = p.x * s + p.z * c;
    if (depth < 0) continue;
    const py = y - radius * p.y;
    if (py > h + d) continue;
    const px = x + radius * (p.x * c - p.z * s);
    const size = d * Math.sqrt(depth);
    ctx.moveTo(px + size, py);
    ctx.arc(px, py, size, 0, tau);
  }
  ctx.fill();
  ctx.restore();
  ctx.lineCap = "round";
  const line = (end: number) => {
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const p = pointAt((end * i) / 100);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  };
  ctx.lineWidth = 1.6;
  ctx.setLineDash([3, 6]);
  ctx.strokeStyle = "#fff6dcb0";
  line(1);
  ctx.setLineDash([]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = orange;
  ctx.shadowColor = "#ff9945";
  ctx.shadowBlur = 10;
  line(t);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = ease(orbit, 0.77, 1);
  ctx.font = "600 " + (w < 600 ? 13 : 16) + "px " + font;
  ctx.textAlign = "center";
  for (const [i, name] of ["Galway", "San Francisco"].entries()) {
    const p = pointAt(i);
    dot(ctx, p, 10, "#ffc58866");
    dot(ctx, p, 6, paper);
    dot(ctx, p, 3, "#dc5824");
    ctx.strokeStyle = "#103135";
    ctx.lineWidth = 4;
    const margin = ctx.measureText(name).width / 2 + 12;
    const labelX = Math.max(margin, Math.min(w - margin, p.x));
    ctx.strokeText(name, labelX, p.y + 29);
    ctx.fillStyle = paper;
    ctx.fillText(name, labelX, p.y + 29);
  }
  ctx.restore();
  return { current, pitch };
}

function seabirds(ctx: Context, w: number, h: number, t: number) {
  ctx.save();
  ctx.strokeStyle = ink;
  const unit = Math.max(0.69, Math.min(w / 900, h / 520));
  for (let i = 0; i < 5; i++) {
    const x = w * (0.62 + Math.sin(i * 28) * 0.085 - 0.12 * t);
    const y =
      h * ((w < h ? 0.46 : 0.34) + Math.sin(i * 3.6) * 0.035 - 0.16 * t);
    const wing = (6 + i * 1.8) * unit;
    const rise = wing * (0.4 + Math.sin(i + 14 * t) * 0.4);
    ctx.lineWidth = unit * 1.4;
    ctx.beginPath();
    ctx.moveTo(x - wing, y - rise);
    ctx.quadraticCurveTo(x - 0.36 * wing, y - 0.48 * wing, x, y);
    ctx.quadraticCurveTo(x + 0.36 * wing, y - 0.48 * wing, x + wing, y - rise);
    ctx.stroke();
  }
  ctx.restore();
}

export function draw(
  ctx: Context,
  w: number,
  h: number,
  p: number,
  scene: ReturnType<typeof timeline>,
  font: string
) {
  ctx.clearRect(0, 0, w, h);
  const { night, flight } = scene;
  // The illuminated horizon falls away before the planet comes into view.
  if (night > 0 && night < 1) {
    const dusk = ctx.createLinearGradient(0, 0, 0, h);
    dusk.addColorStop(0, "#041930");
    dusk.addColorStop(0.38, "#1b5367");
    dusk.addColorStop(0.67, "#ee887b");
    dusk.addColorStop(0.83, "#ffbe64dc");
    dusk.addColorStop(1, "#e7773800");
    ctx.save();
    ctx.globalAlpha = Math.sin(night * Math.PI) * 0.97;
    ctx.fillStyle = dusk;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
  const { current, pitch } = globe(ctx, w, h, flight, night, font);
  const arriving = p > 0.5;
  const time = arriving ? 1 - p : p;
  const narrow = w < h;
  const loopHeight = Math.min(h, w * 0.58);
  const coast = {
    x: w * ((arriving ? 0.7 : 0.77) + (arriving ? 1 : -1) * time * 0.64),
    y: h * (narrow ? 0.455 : 0.165) - Math.sin(time * 10) * loopHeight * 0.075,
  };
  const mix = ease(night, 0, 1);
  const turn = Math.sin(mix * Math.PI);
  const at = {
    x:
      coast.x +
      (current.x - coast.x) * mix +
      (arriving ? 0.08 : -0.11) * w * turn,
    y: coast.y + (current.y - coast.y) * mix + h * 0.11 * turn,
  };
  if (night < 1) {
    ctx.save();
    ctx.globalAlpha = 1 - ease(night, 0, 0.62);
    if (!arriving) seabirds(ctx, w, h, time);
    ctx.globalAlpha = 1 - ease(night, 0, 0.84);
    ctx.beginPath();
    ctx.moveTo(at.x, at.y);
    ctx.bezierCurveTo(
      at.x + w * 0.13,
      at.y + loopHeight * 0.045,
      at.x + w * 0.18,
      at.y - loopHeight * 0.17,
      at.x + w * 0.1,
      at.y - loopHeight * 0.09
    );
    ctx.bezierCurveTo(
      at.x + w * 0.03,
      at.y,
      at.x + w * 0.23,
      at.y + loopHeight * 0.02,
      at.x + w * 0.45,
      at.y - loopHeight * 0.135
    );
    ctx.strokeStyle = "#15392f9c";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 6]);
    ctx.stroke();
    ctx.restore();
  }
  const size = clamp(w / 1300) * 45 + 25;
  const bank = 0.6 + 0.25 * Math.sin(16 * p) + 0.12 * Math.sin(32 * p);
  plane(
    ctx,
    at,
    size * (1 + 0.95 * turn - night * 0.42),
    pitch * mix +
      (arriving ? -0.24 : 0.15) * (1 - mix) +
      (arriving ? 1 : -1) * turn * 0.66,
    bank
  );
}
