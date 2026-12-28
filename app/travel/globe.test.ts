import { expect, it } from "vitest";
import { camera } from "./globe";
import { position } from "../../components/About/Journey/flight";
import { places, fromHash, memoryKey, memories, timelineIndex } from "./places";
import regions from "./countries.json";

it("centres every selectable country and hides its antipode", () => {
  expect(places.map((p) => p.code).sort()).toEqual(Object.keys(regions).sort());
  for (const p of places) {
    const project = camera(p);
    const a = project(position(p.lat, p.lon));
    expect(a.x).toBeCloseTo(0);
    expect(a.y).toBeCloseTo(0);
    expect(a.z).toBeCloseTo(1);
    expect(project(position(-p.lat, p.lon + 180)).z).toBeCloseTo(-1);
  }
});

it("keeps country hashes unique and usable for journal links", () => {
  expect(new Set(places.map((p) => p.code)).size).toBe(places.length);
  for (const p of places) {
    expect(p.src ? p.alt : p.caption).toBeTruthy();
    expect(p.code).toMatch(/^[A-Z]{3}$/);
  }
});

it("deep-links to each memory in date order without losing country links", () => {
  for (const [i, m] of memories.entries()) {
    expect(fromHash("#" + memoryKey(m))).toBe(m.place);
    expect(m.year).toBeGreaterThanOrEqual(memories[i - 1]?.year ?? 2016);
    expect(m.place.src ? m.place.alt : m.place.caption).toBeTruthy();
  }
  for (const p of places) expect(fromHash("#" + p.code)).toBe(p);
  expect(fromHash("#unknown")).toBe(places[0]);
});

it("matches the timeline to the selected location even when several memories share a country", () => {
  expect(memories[timelineIndex(fromHash("#usa"))].title).toBe("Yosemite");
  expect(memories[timelineIndex(fromHash("#irl"))].year).toBe(2026);
  expect(fromHash("#2016-europe").regional).toBe(true);
});

it("links to a photo story only for its own album", () => {
  for (const p of [...places, ...memories.map((m) => m.place)]) {
    if (p.story) {
      expect(["salkantay", "yosemite", "bolivia"]).toContain(p.story);
      expect(p.albums.map(([, slug]) => slug)).toContain(p.story);
    }
  }
  expect(fromHash("#2021-usa").story).toBeUndefined();
  expect(fromHash("#2023-usa").story).toBe("yosemite");
});
