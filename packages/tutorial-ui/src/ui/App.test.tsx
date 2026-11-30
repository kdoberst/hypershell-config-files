import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { TutorialApp } from "./App";

const writeText = vi.fn<() => Promise<void>>();

function setHashRoute(hash: string) {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

beforeEach(() => {
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  window.location.hash = "";
});

test("renders the overview by default", () => {
  render(<TutorialApp />);

  expect(
    screen.getByText(
      "A Beginner’s Guide to HyperShell: Running Prompts from the CLI",
    ),
  ).not.toBeNull();
});

test("opens a step directly and shows progress context", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/step/5");
  });

  expect(screen.getByText("Step 5 of 12")).not.toBeNull();
  expect(
    screen.getByRole("heading", { level: 1, name: "Import profiles" }),
  ).not.toBeNull();
  expect(screen.getByRole("button", { name: "6" })).not.toBeNull();
});

test("copies a step command", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/step/2");
  });
  fireEvent.click(
    screen.getByRole("button", { name: "Copy Log in to HyperShell" }),
  );

  expect(writeText).toHaveBeenCalledWith(
    "hsctl login --url https://api.hyp2.infra.hypershell.app/",
  );
});
