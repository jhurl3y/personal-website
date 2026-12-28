import { expect, it } from "vitest";
import { localTime } from "./clock";
it("uses the time zone rules during the weeks DST differs", () => {
  const now = new Date("2026-03-19T17:08:00Z");
  expect(localTime("Europe/Dublin", now)).toEqual({
    time: "17:08",
    light: "dusk",
  });
  expect(localTime("America/Los_Angeles", now)).toEqual({
    time: "10:08",
    light: "day",
  });
  expect(localTime("Europe/Dublin", new Date("2026-06-01T23:05:00Z"))).toEqual({
    time: "00:05",
    light: "night",
  });
});
