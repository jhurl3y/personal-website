import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import Terminal from "./Terminal";

it("handles only local terminal commands and clears history", async () => {
  const user = userEvent.setup();
  render(<Terminal />);
  const dialog = document.querySelector("dialog")!;
  dialog.showModal = () => dialog.setAttribute("open", "");
  await user.click(screen.getByRole("button", { name: "Open terminal" }));
  const field = screen.getByRole("textbox");
  await user.type(field, "travel{Enter}");
  expect(screen.getByRole("link")).toHaveAttribute("href", "/travel");
  await user.type(field, "constructor{Enter}");
  expect(screen.getByText(/Unknown command/)).toBeVisible();
  await user.type(field, "clear{Enter}");
  expect(screen.queryByRole("link")).toBeNull();
});
