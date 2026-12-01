import {
  Masthead,
  MastheadBrand,
  MastheadLogo,
  MastheadMain,
  MastheadToggle,
  Nav,
  NavGroup,
  NavItem,
  Page,
  PageSidebar,
  PageSidebarBody,
  PageToggleButton,
  SkipToContent,
} from "@patternfly/react-core";
import { type ReactNode, useCallback, useEffect, useState } from "react";

import { tutorials } from "../data/tutorials";
import type { Tutorial, TutorialStep } from "../data/tutorial";
import {
  LandingPage,
  TutorialOverview,
  TutorialStepPage,
} from "./components/TutorialPages";
import "./tutorial.css";

type Route =
  | { page: "landing" }
  | { page: "overview"; tutorial: Tutorial }
  | { page: "step"; tutorial: Tutorial; number: number };

export function parseHashRoute(hash: string): Route {
  const match = /^#\/([a-z0-9-]+)(?:\/step\/(\d+))?$/.exec(hash);

  if (match) {
    const tutorial = tutorials.find((candidate) => candidate.slug === match[1]);
    const number = match[2] ? Number(match[2]) : undefined;
    const step = tutorial?.steps.find(
      (candidate) => candidate.number === number,
    );

    if (tutorial && number === undefined) {
      return { page: "overview", tutorial };
    }

    if (tutorial && step) {
      return { page: "step", tutorial, number: step.number };
    }
  }

  const legacyMatch = /^#\/step\/(\d+)$/.exec(hash);
  const legacyNumber = legacyMatch ? Number(legacyMatch[1]) : undefined;
  const legacyStep = tutorials[0]?.steps.find(
    (candidate) => candidate.number === legacyNumber,
  );

  if (legacyStep && tutorials[0]) {
    return {
      page: "step",
      tutorial: tutorials[0],
      number: legacyStep.number,
    };
  }

  return { page: "landing" };
}

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseHashRoute(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return route;
}

function PageContent({
  currentStep,
  onSelect,
  route,
}: {
  currentStep: TutorialStep | undefined;
  onSelect: (tutorial: Tutorial, number: number) => void;
  route: Route;
}) {
  let content: ReactNode;

  if (route.page === "step" && currentStep) {
    content = (
      <TutorialStepPage
        tutorial={route.tutorial}
        step={currentStep}
        onSelect={onSelect}
      />
    );
  } else if (route.page === "overview") {
    content = (
      <TutorialOverview
        tutorial={route.tutorial}
        onStart={() => {
          onSelect(route.tutorial, 1);
        }}
      />
    );
  } else {
    content = <LandingPage tutorials={tutorials} />;
  }

  return <main className="tutorial-main">{content}</main>;
}

export function TutorialApp() {
  const route = useHashRoute();
  const currentStep =
    route.page === "step"
      ? route.tutorial.steps.find((step) => step.number === route.number)
      : undefined;

  const goToStep = useCallback((tutorial: Tutorial, number: number) => {
    window.location.hash = `#/${tutorial.slug}/step/${String(number)}`;
  }, []);

  const masthead = (
    <Masthead>
      <MastheadMain>
        <MastheadToggle>
          <PageToggleButton
            aria-label="Toggle tutorial navigation"
            isHamburgerButton
          />
        </MastheadToggle>
        <MastheadBrand>
          <MastheadLogo href="#/">HyperShell Tutorials</MastheadLogo>
        </MastheadBrand>
      </MastheadMain>
    </Masthead>
  );

  const sidebar = (
    <PageSidebar>
      <PageSidebarBody>
        <Nav aria-label="Tutorials">
          <NavGroup title="Choose a tutorial">
            <NavItem isActive={route.page === "landing"} key="landing">
              <a href="#/">Tutorial picker</a>
            </NavItem>
          </NavGroup>
          {route.page === "landing" ? null : (
            <NavGroup title={route.tutorial.edition}>
              <NavItem isActive={route.page === "overview"} key="overview">
                <a href={`#/${route.tutorial.slug}`}>Overview</a>
              </NavItem>
              {route.tutorial.steps.map((step) => (
                <NavItem
                  isActive={
                    route.page === "step" && currentStep?.number === step.number
                  }
                  key={step.number}
                >
                  <a
                    href={`#/${route.tutorial.slug}/step/${String(step.number)}`}
                  >
                    {step.number}. {step.title}
                  </a>
                </NavItem>
              ))}
            </NavGroup>
          )}
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  );

  return (
    <Page
      defaultManagedSidebarIsOpen
      isContentFilled
      isManagedSidebar
      mainContainerId="main-content"
      masthead={masthead}
      sidebar={sidebar}
      skipToContent={
        <SkipToContent href="#main-content">Skip to content</SkipToContent>
      }
    >
      <PageContent
        currentStep={currentStep}
        onSelect={goToStep}
        route={route}
      />
    </Page>
  );
}
