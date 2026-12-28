import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import styles from "./projects.module.css";
import Projects from "./index";

it("switches the laptop in either scroll direction and opens the hardware diagram", () => {
  const { container } = render(<Projects />);
  expect(
    screen.queryByRole("button", { name: /watch match/i })
  ).not.toBeInTheDocument();
  const items = screen.getAllByRole("article");
  expect(items.map((item) => item.id)).toEqual(["jitsu", "rover", "fitness"]);
  const preview = container.querySelector("." + styles.stage)!;
  const rects = items.map((item) => vi.spyOn(item, "getBoundingClientRect"));
  for (const active of [0, 1, 2, 1, 0]) {
    rects.forEach((rect, i) =>
      rect.mockReturnValue({
        bottom: i >= active ? window.innerHeight : 0,
      } as DOMRect)
    );
    fireEvent.scroll(window);
    expect(preview.querySelectorAll("img")).toHaveLength(active === 1 ? 2 : 0);
    expect(preview.textContent?.includes("Half guard")).toBe(active === 0);
    expect(preview.textContent?.includes("Sample week")).toBe(active === 2);
    if (active === 1) {
      fireEvent.click(within(items[1]).getByText("See inside"));
      expect(preview).toHaveTextContent("Raspberry Pi");
      fireEvent.click(within(items[1]).getByText("Show photos"));
    }
  }
});

it("opens the archive from a direct link and lets readers reveal the typeset CV", () => {
  window.history.replaceState(null, "", "#archive");
  try {
    render(<Projects />);
    const toggle = screen.getByRole("button", { name: /Project archive/ });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("link", { name: /View on GitHub/ })
    ).toHaveAttribute("href", "https://github.com/jhurl3y/CV");
    const slider = screen.getByRole("slider", { name: /LaTeX/ });
    fireEvent.change(slider, { target: { value: "100" } });
    expect(slider).toHaveAttribute("aria-valuetext", "100 percent source");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(slider).not.toBeVisible();
  } finally {
    window.history.replaceState(null, "", "/");
  }
});
