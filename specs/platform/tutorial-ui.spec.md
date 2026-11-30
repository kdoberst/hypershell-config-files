# Tutorial UI

**ID prefix:** DEV-TUT
**Status:** Active
**Applies to:** `packages/tutorial-ui`

## Purpose

The tutorial UI turns a long command-line walkthrough into a guided,
task-oriented React experience that can be published as a static GitHub Pages
site. The first tutorial is "A Beginner's Guide to HyperShell: Running Prompts
from the CLI."

The app is front-end only: it makes no API calls, stores no credentials, and
contains no server runtime.

## Requirements

### Requirement: DEV-TUT-01 -- Guided Step Navigation

The app SHALL present the tutorial overview and each numbered step as a
separate page. A user SHALL be able to reach each page directly with a stable
hash route, navigate forward and backward, and see which step is current.

#### Scenario: DEV-TUT-01.01 -- A step can be opened directly

- GIVEN the static site is published under a nested GitHub Pages path
- WHEN a user opens the route for step 3
- THEN the app SHALL show step 3 without a server rewrite

### Requirement: DEV-TUT-02 -- Progress and Orientation

Each step page SHALL show the step number, total step count, a visual
progress indicator, and a persistent navigation list of all steps. The current
step SHALL be clearly distinguished from completed and pending steps.
The current progress step SHALL use the `info` variant and an in-progress icon.
Each step page SHALL show the tutorial title in a breadcrumb so users retain
context after leaving the overview page.
The step page SHALL use a visually distinct hero header, section icons, and
separate cards for purpose, task, and expected result. Section icons SHALL use
the PatternFly `info` status color.

#### Scenario: DEV-TUT-02.01 -- Current progress is visible

- GIVEN a user is on step 5 of 12
- WHEN the step page is displayed
- THEN steps 1 through 4 SHALL appear complete
- AND step 5 SHALL appear current
- AND steps 6 through 12 SHALL appear pending

### Requirement: DEV-TUT-03 -- Task-Oriented Step Content

Each step SHALL briefly explain why the task matters, provide copy-ready
commands or actions, and describe the observable result the user should see
before continuing. Commands SHALL be represented as text; the app SHALL NOT
read, store, or transmit credentials.

#### Scenario: DEV-TUT-03.01 -- Commands can be copied

- GIVEN a step includes a command
- WHEN the user activates its copy action
- THEN the command text SHALL be copied to the clipboard

### Requirement: DEV-TUT-04 -- Screenshot Placeholders

Where a screenshot would clarify the expected result, the step SHALL display a
clearly labeled placeholder and caption. Placeholders SHALL be presentational
only and SHALL NOT commit generated screenshots.

#### Scenario: DEV-TUT-04.01 -- Missing screenshots do not block review

- GIVEN a screenshot has not yet been captured
- WHEN the user opens that step
- THEN the step SHALL show a labeled placeholder
- AND the user SHALL still be able to read the expected result

### Requirement: DEV-TUT-05 -- Static GitHub Pages Build

The production build SHALL use relative asset paths and hash routing. It SHALL
run without a backend and remain functional when served from a nested path.

#### Scenario: DEV-TUT-05.01 -- Static hosting works

- GIVEN the built `dist/` directory is served by GitHub Pages
- WHEN the user opens the app
- THEN all assets SHALL load
- AND browser reload SHALL restore the current hash route
