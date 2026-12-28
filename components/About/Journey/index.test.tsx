import { render, screen, fireEvent } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import Journey from "./index";
import { draw } from "./sky";

vi.mock("./sky", () => ({ draw: vi.fn() }));

it("shows both chapters without pinning when motion is reduced", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    {} as CanvasRenderingContext2D
  );
  const { container } = render(<Journey />);
  expect(container.querySelector("[data-motion]")).toBeNull();
  expect(screen.getByRole("heading", { name: "Galway." })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "San Francisco." })
  ).toBeInTheDocument();
  fireEvent.scroll(window);
  expect(draw).not.toHaveBeenCalled();
});

it("scrubs the flight in both directions and releases the scroll listener", () => {
  const media = window.matchMedia("all");
  vi.spyOn(window, "matchMedia").mockReturnValue({ ...media, matches: true });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    setTransform: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(window, "getComputedStyle").mockReturnValue({
    top: "74px",
    fontFamily: "sans-serif",
  } as CSSStyleDeclaration);
  const { container, unmount } = render(<Journey />);
  const track = container.querySelector("[data-motion]")!;
  const stage = track.firstElementChild!;
  Object.defineProperties(stage, {
    clientWidth: { value: 390 },
    clientHeight: { value: 770 },
  });
  Object.defineProperty(track, "offsetHeight", { value: 2770 });
  const rect = vi.spyOn(track, "getBoundingClientRect");
  fireEvent.resize(window);
  const width = vi.spyOn(HTMLCanvasElement.prototype, "width", "set");
  vi.mocked(draw).mockClear();
  fireEvent.resize(window);
  expect(width).not.toHaveBeenCalled();
  expect(draw).not.toHaveBeenCalled();
  for (const progress of [0, 0.5, 1, 0.5, 0]) {
    rect.mockReturnValue({ top: 74 - progress * 2000 } as DOMRect);
    fireEvent.scroll(window);
    expect(vi.mocked(draw).mock.lastCall?.[3]).toBe(progress);
  }
  expect(container.querySelector('a[href="#interests"]')).toBeInTheDocument();
  unmount();
  vi.mocked(draw).mockClear();
  fireEvent.scroll(window);
  expect(draw).not.toHaveBeenCalled();
});
it("restores deep links below the flight after the stage height changes", () => {
  const media = window.matchMedia("all");
  vi.spyOn(window, "matchMedia").mockReturnValue({ ...media, matches: true });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    setTransform: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  const jump = vi.fn();
  window.history.replaceState(null, "", "#projects");
  try {
    render(
      <>
        <Journey />
        <div
          id="projects"
          ref={(el) => {
            if (el) el.scrollIntoView = jump;
          }}
        />
      </>
    );
    expect(jump).toHaveBeenCalledWith({ block: "start", behavior: "instant" });
  } finally {
    window.history.replaceState(null, "", "/");
  }
});
