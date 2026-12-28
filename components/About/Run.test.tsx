import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Run from "./Run";

it("moves the marker and updates pace and elevation for each sample split", () => {
  const { container } = render(<Run />);
  const slider = screen.getByRole("slider", { name: "Kilometre split" });
  for (const [km, pace, height] of [
    [1, "5:11", 7],
    [3, "5:22", 20],
    [5, "4:54", 5],
  ] as const) {
    fireEvent.change(slider, { target: { value: String(km) } });
    expect(slider).toHaveAttribute(
      "aria-valuetext",
      `Kilometre ${km}, ${pace} per kilometre, elevation ${height} metres`
    );
    expect(container.querySelector('circle[r="9"]')).toHaveStyle({
      offsetDistance: km * 20 + "%",
    });
  }
});
