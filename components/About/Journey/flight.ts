export const radians = Math.PI / 180;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export function ease(value: number, from: number, to: number) {
  const x = clamp((value - from) / (to - from));
  return x * x * (3 - 2 * x);
}

export function timeline(progress: number) {
  const rise = ease(progress, 0.1, 0.32);
  const descent = ease(progress, 0.68, 0.9);
  return {
    rise,
    descent,
    night: rise - descent,
    flight: clamp((progress - 0.31) / 0.38),
    galway: 1 - ease(progress, 0.09, 0.22),
    bay: ease(progress, 0.78, 0.91),
  };
}

// Unit sphere coordinates, with the north pole on the Y axis.
export function position(lat: number, lon: number) {
  const radius = Math.cos(lat * radians);
  return {
    x: radius * Math.sin(lon * radians),
    y: Math.sin(lat * radians),
    z: radius * Math.cos(lon * radians),
  };
}

const start = position(53.27, -9.05);
const end = position(37.77, -122.42);
const angle = Math.acos(start.x * end.x + start.y * end.y + start.z * end.z);
export const distance = Math.round(6371 * angle);

// Spherical interpolation keeps the jet on the great circle as the camera moves.
export function route(t: number) {
  const a = Math.sin((1 - t) * angle) / Math.sin(angle);
  const b = Math.sin(t * angle) / Math.sin(angle);
  return {
    x: a * start.x + b * end.x,
    y: a * start.y + b * end.y,
    z: a * start.z + b * end.z,
  };
}
