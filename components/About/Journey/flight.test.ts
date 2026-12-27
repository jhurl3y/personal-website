import { describe, expect, it } from "vitest";
import { distance, position, route, timeline } from "./flight";

describe("The Galway to San Francisco flight", () => {
  it("uses the shortest arc between the two city centres", () => {
    expect(route(0)).toEqual(position(53.27, -9.05));
    expect(route(1)).toEqual(position(37.77, -122.42));
    expect(distance).toBeGreaterThan(8000);
    expect(distance).toBeLessThan(8050);
    for (let i = 0; i < 100; i++) {
      const p = route(i / 100);
      expect(Math.hypot(p.x, p.y, p.z)).toBeCloseTo(1, 8);
    }
  });

  it("lands on the same scenes going backwards and keeps both city captions out of the night sky", () => {
    const start = timeline(0);
    const mid = timeline(0.5);
    expect(start).toMatchObject({ galway: 1, night: 0, bay: 0, flight: 0 });
    expect(mid).toMatchObject({ galway: 0, night: 1, bay: 0, flight: 0.5 });
    expect(timeline(1)).toMatchObject({
      galway: 0,
      night: 0,
      bay: 1,
      flight: 1,
    });
    expect(timeline(0.5)).toEqual(mid);
    expect(timeline(0)).toEqual(start);
    for (let i = 0; i <= 100; i++) {
      const scene = timeline(i / 100);
      if (scene.night === 1) expect(scene.galway + scene.bay).toEqual(0);
      for (const value of Object.values(scene)) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
  });
});
