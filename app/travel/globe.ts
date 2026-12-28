import { position, radians } from "../../components/About/Journey/flight";
import land from "../../components/About/Journey/land.json";
import regions from "./countries.json";
import { places, type Place, type Country } from "./places";

type Point = ReturnType<typeof position>;
type View = { lat: number; lon: number };
const circle = Math.PI * 2;
export function camera({ lat, lon }: View) {
  const c = Math.cos(lon * radians),
    s = Math.sin(lon * radians),
    u = Math.cos(lat * radians),
    v = Math.sin(lat * radians);
  return (p: Point) => {
    const depth = p.x * s + p.z * c;
    return {
      x: p.x * c - p.z * s,
      y: depth * v - p.y * u,
      z: depth * u + p.y * v,
    };
  };
}

// Intersect the sampled parallels with Natural Earth country boundaries once.
// The same samples drive both the coloured dots and pointer selection.
function sample() {
  const points: { p: Point; code?: Country }[] = [];
  land.forEach((edges, row) => {
    const lat = row - 89.5;
    const spans: { from: number; to: number; code: Country }[] = [];
    for (const { code } of places) {
      for (const ring of regions[code]) {
        const hits: number[] = [];
        for (let i = 1; i < ring.length; i++) {
          const [x, y] = ring[i - 1],
            [x1, y1] = ring[i];
          if (y > lat !== y1 > lat)
            hits.push(x + ((x1 - x) * (lat - y)) / (y1 - y));
        }
        hits.sort((a, b) => a - b);
        for (let i = 0; i < hits.length; i += 2)
          spans.push({ from: hits[i], to: hits[i + 1], code });
      }
    }
    const step = 1 / Math.cos(lat * radians);
    for (let i = 0; i < edges.length; i += 2) {
      for (
        let lon = Math.ceil(edges[i] / step) * step;
        lon < edges[i + 1];
        lon += step
      ) {
        points.push({
          p: position(lat, lon),
          code: spans.find(({ from, to }) => from <= lon && lon <= to)?.code,
        });
      }
    }
  });
  return points;
}
let terrain: ReturnType<typeof sample> | undefined;
export function paint(
  ctx: CanvasRenderingContext2D,
  size: number,
  view: View,
  selected: Place,
  progress: number
) {
  const r = size * 0.44,
    mid = size / 2,
    project = camera(view);
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(mid, mid);
  function disc(
    x: number,
    y: number,
    radius: number,
    fill: string | CanvasGradient
  ) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, circle);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  const sea = ctx.createRadialGradient(-r * 0.36, -r * 0.45, 0, 0, 0, r);
  sea.addColorStop(0, "#22616b");
  sea.addColorStop(0.85, "#0a3440");
  sea.addColorStop(0.98, "#104653");
  sea.addColorStop(1, "#77cfc3");
  ctx.shadowColor = "#529d9b66";
  ctx.shadowBlur = r * 0.1;
  disc(0, 0, r, sea);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#b9efe122";
  ctx.lineWidth = 1;
  ctx.beginPath();
  function line(p: Point, first: boolean) {
    const { x, y, z } = project(p);
    if (z < 0 || first) ctx.moveTo(x * r, y * r);
    else ctx.lineTo(x * r, y * r);
  }
  for (let a = -180; a < 180; a += 20) {
    for (let b = -90; b <= 90; b += 2) line(position(b, a), b === -90);
  }
  for (let a = -75; a <= 75; a += 15) {
    for (let b = -180; b <= 180; b += 2) line(position(a, b), b === -180);
  }
  ctx.stroke();
  const targets: { x: number; y: number; code: Country; hit: number }[] = [];
  terrain ??= sample();
  const country = selected.regional ? undefined : selected.code;
  const paths = [new Path2D(), new Path2D(), new Path2D()];
  for (const { p, code } of terrain) {
    const { x, y, z } = project(p);
    if (z <= 0) continue;
    const path = paths[!code ? 0 : code === country ? 2 : 1],
      radius = r * (code ? 0.008 : 0.006) * Math.sqrt(z);
    path.moveTo(x * r + radius, y * r);
    path.arc(x * r, y * r, radius, 0, circle);
    if (code) targets.push({ x: x * r, y: y * r, code, hit: 4 });
  }
  paths.forEach((path, i) => {
    ctx.fillStyle = ["#679991", "#f3dfb2", "#ff8854"][i];
    ctx.fill(path);
  });
  // An illustrative route from Galway (from San Francisco when returning home).
  const origin =
    country === "IRL"
      ? { lat: 37.77, lon: -122.42 }
      : places.find((p) => p.code === "IRL")!;
  const a = position(origin.lat, origin.lon),
    b = position(selected.lat, selected.lon);
  const angle = Math.acos(a.x * b.x + a.y * b.y + a.z * b.z);
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const t = i * 0.01 * progress;
    const scale = (1 + 0.09 * Math.sin(t * Math.PI)) / Math.sin(angle);
    const k = Math.sin((1 - t) * angle) * scale,
      j = Math.sin(t * angle) * scale;
    line(
      { x: k * a.x + j * b.x, y: k * a.y + j * b.y, z: k * a.z + j * b.z },
      i === 0
    );
  }
  ctx.strokeStyle = "#ffb481";
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 5]);
  ctx.stroke();
  for (const place of places) {
    const marker = place.code === country ? selected : place;
    const { x, y, z } = project(position(marker.lat, marker.lon));
    if (z <= 0) continue;
    const active = place.code === country;
    if (active) disc(x * r, y * r, 15, "#ff874777");
    disc(x * r, y * r, active ? 8 : 5, "#fff8e6");
    disc(x * r, y * r, active ? 5 : 3, active ? "#ee612b" : "#1c4341");
    targets.push({ x: x * r, y: y * r, code: place.code, hit: 13 });
  }
  if (selected.regional) {
    const { x, y, z } = project(b);
    if (z > 0) {
      disc(x * r, y * r, 15, "#ff874777");
      disc(x * r, y * r, 7, "#ff8854");
    }
  }
  ctx.restore();
  return (x: number, y: number) => {
    let closest: Country | undefined,
      best = Infinity;
    for (const p of targets) {
      const distance = Math.hypot(p.x - x, p.y - y);
      if (distance <= p.hit && distance < best) {
        closest = p.code;
        best = distance;
      }
    }
    return places.find((p) => p.code === closest);
  };
}
