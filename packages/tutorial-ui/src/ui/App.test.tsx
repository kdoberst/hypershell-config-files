import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { tutorials } from "../data/tutorials";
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
  window.history.replaceState(null, "", "#/");
});

test("renders the tutorial picker by default", () => {
  render(<TutorialApp />);

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Run prompts securely in the cloud",
    }),
  ).not.toBeNull();
  expect(screen.getAllByText("UI")).toHaveLength(2);
  expect(screen.getAllByText("CLI")).toHaveLength(2);
  expect(screen.getByText("Start here")).not.toBeNull();
  expect(screen.getAllByText("GitHub")).toHaveLength(2);
  expect(screen.getAllByRole("link", { name: "Open tutorial" })).toHaveLength(
    4,
  );
});

test("starts every non-simple tutorial task with a summary", () => {
  const nonSimpleTutorials = tutorials.filter(
    (tutorial) => tutorial.slug !== "ui",
  );

  expect(nonSimpleTutorials).toHaveLength(3);
  for (const tutorial of nonSimpleTutorials) {
    for (const step of tutorial.steps) {
      expect(step.blocks[0]?.kind).toBe("paragraph");
    }
  }
});

test("opens a step directly and shows progress context", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/cli/step/5");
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
    setHashRoute("#/cli/step/2");
  });
  const commandInput = screen.getByRole("textbox", {
    name: "Log in to HyperShell",
  });
  expect(commandInput.hasAttribute("readonly")).toBe(true);
  fireEvent.click(
    screen.getByRole("button", { name: "Copy Log in to HyperShell" }),
  );

  expect(writeText).toHaveBeenCalledWith(
    "hsctl login --url https://api.hyp2.infra.hypershell.app/",
  );
});

test("shows the download description between its heading and command", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/cli/step/11");
  });

  const heading = screen.getByRole("heading", {
    level: 3,
    name: "Download the result",
  });
  const description = screen.getByText(
    "The download command copies the Markdown file created by the LLM from the hosted sandbox onto your local machine.",
  );
  const command = screen.getByText(/sandbox download/);

  expect(heading.compareDocumentPosition(description)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(description.compareDocumentPosition(command)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
});

test("opens the UI tutorial directly", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/ui/step/1");
  });

  expect(screen.getByText("Step 1 of 10")).not.toBeNull();
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Gather your prerequisites",
    }),
  ).not.toBeNull();
  expect(screen.getByText("UI tutorial")).not.toBeNull();
  expect(screen.queryByText("CLI tutorial")).toBeNull();
});

test("renders screenshots on UI tutorial steps", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/ui/step/2");
  });

  expect(
    screen.getByRole("img", { name: "HyperShell gateway creation form" }),
  ).not.toBeNull();
  expect(screen.queryByText("Screenshot to be added")).toBeNull();

  act(() => {
    setHashRoute("#/github-ui/step/3");
  });

  expect(
    screen.getByRole("img", {
      name: "Service account client ID and client secret",
    }),
  ).not.toBeNull();
  expect(
    screen.getByRole("img", {
      name: "Service account OIDC and gateway connection values",
    }),
  ).not.toBeNull();
});

test("removes provider instructions when moving to the next UI step", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/ui/step/4");
  });

  const providerButtons = screen
    .getAllByRole("listitem")
    .filter((item) =>
      item.textContent?.startsWith("Click on the Add provider button."),
    );
  expect(providerButtons).toHaveLength(3);

  act(() => {
    setHashRoute("#/ui/step/5");
  });

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Create a sandbox template",
    }),
  ).not.toBeNull();
  expect(
    screen
      .getAllByRole("listitem")
      .filter((item) =>
        item.textContent?.startsWith("Click on the Add provider button."),
      ),
  ).toHaveLength(0);
  expect(
    screen
      .getAllByRole("listitem")
      .some((item) =>
        item.textContent?.startsWith(
          "Go to the Template tab and click Create template.",
        ),
      ),
  ).toBe(true);
});

test("describes the gateway creation task and next action", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/ui/step/2");
  });

  expect(
    screen.getByText(
      "From the HyperShell home page, create the gateway that will own everything you make in this tutorial.",
    ),
  ).not.toBeNull();
  expect(
    screen.getByText(
      "Keep the default cloud and settings selected. They are recommended for general-purpose workloads.",
    ),
  ).not.toBeNull();
  expect(
    screen.getByText("Create a gateway", { selector: "strong" }),
  ).not.toBeNull();
  expect(
    screen.getByText("Provision gateway", { selector: "strong" }),
  ).not.toBeNull();
});

test("opens the GitHub Actions tutorials directly", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/github-ui/step/1");
  });

  expect(screen.getByText("Step 1 of 12")).not.toBeNull();
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Gather your prerequisites",
    }),
  ).not.toBeNull();
  expect(screen.getByText("GitHub Actions UI tutorial")).not.toBeNull();

  act(() => {
    setHashRoute("#/github-cli/step/14");
  });

  expect(screen.getByText("Step 14 of 14")).not.toBeNull();
  expect(
    screen.getByRole("heading", { level: 1, name: "Retrieve your result" }),
  ).not.toBeNull();
  expect(screen.getByText("GitHub Actions CLI tutorial")).not.toBeNull();
});

test("shows tutorial badges on the overview", () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/ui");
  });

  expect(screen.getAllByText("UI")).not.toBeNull();
  expect(screen.getByText("Start here")).not.toBeNull();
});

test("renders the CLI prerequisites as one linked list", async () => {
  render(<TutorialApp />);

  act(() => {
    setHashRoute("#/cli/step/1");
  });

  expect(
    screen.getByText(
      "In this tutorial, you will use several tools. Please download the following:",
    ),
  ).not.toBeNull();

  const prerequisiteLinks = [
    "EnMaaS key",
    "GitHub personal access token",
    "Jira API token",
    "HyperShell CLI (hsctl)",
    "OpenShell CLI",
    "jq",
  ];

  for (const linkName of prerequisiteLinks) {
    expect(screen.getByRole("link", { name: linkName })).not.toBeNull();
  }

  const jqLink = screen.getByRole("link", { name: "jq" });
  expect(jqLink.getAttribute("target")).toBe("_blank");
  expect(jqLink.querySelector("svg")).not.toBeNull();

  const terminalOutput = screen.getByLabelText("Expected terminal output");
  await act(() => {
    fireEvent.click(
      screen.getByRole("button", { name: "Copy Verify your tools" }),
    );
    return Promise.resolve();
  });
  expect(writeText).toHaveBeenCalledWith(
    "printf 'hsctl: '; hsctl version; printf 'openshell: '; openshell --version; printf 'jq: '; jq --version",
  );
  expect(terminalOutput.textContent).toContain("hsctl: 0.1.0");
  expect(terminalOutput.textContent).toContain("openshell: openshell 0.1.7");
  expect(terminalOutput.textContent).toContain("jq: jq-1.7.1-apple");
  expect(
    screen.getByText(
      "Your exact versions may differ from this example. As long as the command prints one version for each tool, your setup is ready.",
    ),
  ).not.toBeNull();
  expect(screen.queryByText("Screenshot to be added")).toBeNull();
});
