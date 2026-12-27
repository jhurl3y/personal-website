import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HERO_IMAGES, NUMBER_OF_IMAGES } from "../../utils/constants";
import Home from "./index";

function checkPhoto(number: number) {
  const img = screen.getByRole("img");
  const photo = HERO_IMAGES.find(({ alt }) => alt === img.getAttribute("alt"));
  expect(photo).toBeDefined();
  expect(screen.getByText(photo!.location)).toBeVisible();
  expect(screen.getByRole("button", { pressed: true })).toHaveAccessibleName(
    `Show photo ${number}, ${photo!.location}`
  );
}

describe("Travel photographs", () => {
  it("keeps the photo and caption together when wrapping or jumping", async () => {
    const user = userEvent.setup();
    render(<Home />);
    checkPhoto(1);
    expect(screen.getByRole("img")).toHaveAttribute("alt", HERO_IMAGES[0].alt);
    await user.click(screen.getByRole("button", { name: "Previous photo" }));
    checkPhoto(NUMBER_OF_IMAGES + 1);
    await user.click(screen.getByRole("button", { name: "Next photo" }));
    checkPhoto(1);
    await user.click(screen.getByRole("button", { name: /Show photo 4,/ }));
    checkPhoto(4);
  });

  it("only responds to arrow keys within the gallery and accepts a swipe", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.keyboard("{ArrowRight}");
    checkPhoto(1);
    screen.getByRole("region", { name: "Travel photographs" }).focus();
    await user.keyboard("{ArrowRight}");
    checkPhoto(2);
    const photo = screen.getByRole("img");
    fireEvent.touchStart(photo, { touches: [{ clientX: 50 }] });
    fireEvent.touchEnd(photo, { changedTouches: [{ clientX: 175 }] });
    checkPhoto(1);
  });
});
