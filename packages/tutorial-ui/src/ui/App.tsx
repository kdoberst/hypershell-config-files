import {
  Alert,
  Button,
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardBody,
  CardTitle,
  CodeBlock,
  CodeBlockAction,
  CodeBlockCode,
  ClipboardCopyButton,
  Flex,
  FlexItem,
  Icon,
  List,
  ListItem,
  Masthead,
  MastheadBrand,
  MastheadLogo,
  MastheadMain,
  MastheadToggle,
  Nav,
  NavItem,
  NavList,
  Page,
  PageSidebar,
  PageSidebarBody,
  PageToggleButton,
  ProgressStep,
  ProgressStepper,
  SkipToContent,
} from "@patternfly/react-core";
import {
  CameraIcon,
  CheckCircleIcon,
  CloudIcon,
  FileCodeIcon,
  LightbulbIcon,
  RhUiInProgressIcon,
  RhUiRocketIcon,
  ShieldAltIcon,
  TerminalIcon,
} from "@patternfly/react-icons";
import { type ReactNode, useCallback, useEffect, useId, useState } from "react";

import {
  tutorialIntro,
  tutorialSteps,
  tutorialTitle,
  type StepBlock,
  type TutorialStep,
} from "../data/tutorial";
import "./tutorial.css";

type Route = { page: "overview" } | { page: "step"; number: number };

export function parseHashRoute(hash: string): Route {
  const match = /^#\/step\/(\d+)$/.exec(hash);
  const number = match ? Number(match[1]) : undefined;
  const step = tutorialSteps.find((candidate) => candidate.number === number);
  return step ? { page: "step", number: step.number } : { page: "overview" };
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

function CopyableCode({
  title,
  code,
  description,
}: {
  title: string;
  code: string;
  description?: string;
}) {
  const id = useId();
  const [copyResult, setCopyResult] = useState<"copied" | "error">();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyResult("copied");
    } catch {
      setCopyResult("error");
    }
  };

  return (
    <section aria-label={title} className="tutorial-command">
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      <CodeBlock
        actions={
          <CodeBlockAction>
            <ClipboardCopyButton
              aria-label={`Copy ${title}`}
              exitDelay={copyResult === "copied" ? 1500 : 600}
              id={`${id}-copy`}
              onClick={() => {
                void handleCopy();
              }}
              onTooltipHidden={() => {
                if (copyResult === "copied") {
                  setCopyResult(undefined);
                }
              }}
              variant="plain"
            >
              {copyResult === "copied"
                ? "Copied"
                : copyResult === "error"
                  ? "Copy failed"
                  : "Copy"}
            </ClipboardCopyButton>
          </CodeBlockAction>
        }
      >
        <CodeBlockCode id={id}>{code}</CodeBlockCode>
      </CodeBlock>
    </section>
  );
}

function StepBlockContent({ block }: { block: StepBlock }) {
  if (block.kind === "paragraph") {
    return <p>{block.text}</p>;
  }

  if (block.kind === "callout") {
    return (
      <Alert
        className="tutorial-callout"
        customIcon={<CloudIcon />}
        isInline
        title={block.title}
        variant="info"
      >
        <>
          {block.text}
          {block.details?.map((detail, index) => (
            <StepBlockContent block={detail} key={index} />
          ))}
        </>
      </Alert>
    );
  }

  if (block.kind === "bullets") {
    return (
      <List>
        {block.items.map((item) => (
          <ListItem key={item}>{item}</ListItem>
        ))}
      </List>
    );
  }

  return (
    <CopyableCode
      code={block.code}
      description={block.description}
      title={block.title}
    />
  );
}

function ScreenshotPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="tutorial-screenshot-placeholder">
      <CameraIcon aria-hidden="true" />
      <figcaption>{caption}</figcaption>
      <small>Screenshot to be added</small>
    </figure>
  );
}

function StepProgress({
  currentNumber,
  onSelect,
}: {
  currentNumber: number;
  onSelect: (step: TutorialStep) => void;
}) {
  const stepVariant = (stepNumber: number) => {
    if (stepNumber < currentNumber) {
      return "success";
    }
    if (stepNumber === currentNumber) {
      return "info";
    }
    return "pending";
  };

  return (
    <ProgressStepper
      aria-label="Tutorial progress"
      className="tutorial-progress"
    >
      {tutorialSteps.map((step) => (
        <ProgressStep
          aria-label={
            step.number === currentNumber
              ? `Current step ${String(step.number)}: ${step.title}`
              : step.number < currentNumber
                ? `Completed step ${String(step.number)}: ${step.title}`
                : `Pending step ${String(step.number)}: ${step.title}`
          }
          description={step.title}
          icon={
            step.number === currentNumber ? <RhUiInProgressIcon /> : undefined
          }
          id={`tutorial-step-${String(step.number)}`}
          isCurrent={step.number === currentNumber}
          key={step.number}
          titleId={`tutorial-step-${String(step.number)}-title`}
          variant={stepVariant(step.number)}
        >
          <button
            className="tutorial-progress-button"
            onClick={() => {
              onSelect(step);
            }}
            type="button"
          >
            {step.number}
          </button>
        </ProgressStep>
      ))}
    </ProgressStepper>
  );
}

function Overview({ onStart }: { onStart: () => void }) {
  return (
    <div className="tutorial-content">
      <Card isLarge className="tutorial-hero-card">
        <CardBody>
          <div className="tutorial-overview-grid">
            <div className="tutorial-hero-copy">
              <span className="tutorial-edition-badge">
                <TerminalIcon aria-hidden="true" />
                CLI tutorial
              </span>
              <p className="tutorial-eyebrow">
                A Beginner’s Guide to HyperShell
              </p>
              <h1>Running Prompts from the CLI</h1>
              <p className="tutorial-intro">{tutorialIntro}</p>
              <p className="tutorial-edition-note">
                This is the command-line edition of the tutorial. A UI-only
                version of the same walkthrough will follow.
              </p>
              <Flex className="tutorial-hero-points">
                <FlexItem>
                  <ShieldAltIcon aria-hidden="true" />
                  Secure cloud sandbox
                </FlexItem>
                <FlexItem>
                  <CloudIcon aria-hidden="true" />
                  Runs off your laptop
                </FlexItem>
                <FlexItem>
                  <RhUiRocketIcon aria-hidden="true" />
                  Reusable sandbox template
                </FlexItem>
              </Flex>
            </div>
            <div className="tutorial-hero-terminal" aria-hidden="true">
              <div className="tutorial-terminal-titlebar">
                <span></span>
                <span></span>
                <span></span>
                HyperShell CLI
              </div>
              <pre>
                <code>{`$ hsctl create gateway \\
    --name work-summary

$ openshell sandbox create \\
    --template work-summary

✓ Prompt running in the cloud`}</code>
              </pre>
            </div>
          </div>
        </CardBody>
      </Card>
      <div className="tutorial-overview-columns">
        <Card className="tutorial-section-card">
          <CardTitle>Why HyperShell?</CardTitle>
          <CardBody>
            <List className="tutorial-value-list">
              <ListItem>
                <strong>Keep your laptop free.</strong> Long or overnight
                prompts run in a cloud sandbox instead of tying up your local
                terminal.
              </ListItem>
              <ListItem>
                <strong>Run work in a safer place.</strong> Credentials and
                prompt execution live in the sandbox environment rather than in
                an ad-hoc process on your laptop.
              </ListItem>
              <ListItem>
                <strong>Make the next run easier.</strong> You will create a
                sandbox template so future sandboxes reuse your profiles,
                provider settings, and uploaded files.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Card className="tutorial-section-card">
          <CardTitle>What you will build</CardTitle>
          <CardBody>
            <List className="tutorial-value-list">
              <ListItem>A reusable HyperShell gateway and workspace</ListItem>
              <ListItem>
                Profiles and providers for EnMaaS, GitHub, and Jira
              </ListItem>
              <ListItem>
                A reusable sandbox template for fast future runs
              </ListItem>
              <ListItem>
                A running agent sandbox and its work-summary.md result
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </div>
      <Card className="tutorial-section-card">
        <CardTitle>Before you begin</CardTitle>
        <CardBody>
          <p>
            Keep a terminal open. Every command is copy-ready, and each page
            tells you what you should see before moving on. This tutorial
            connects to EnMaaS using Claude and assumes you are a Red Hat
            employee with access to Red Hat’s Jira instance.
          </p>
        </CardBody>
      </Card>
      <Card className="tutorial-start-card">
        <CardBody>
          <Flex
            alignItems={{ default: "alignItemsCenter" }}
            justifyContent={{ default: "justifyContentSpaceBetween" }}
            className="tutorial-start-row"
          >
            <FlexItem>
              <h2>Ready to build your secure prompt workspace?</h2>
              <p>
                Start with {tutorialSteps.length} guided CLI steps, then reuse
                your template whenever you need another sandbox.
              </p>
            </FlexItem>
            <FlexItem>
              <Button onClick={onStart} variant="primary">
                Get started
              </Button>
            </FlexItem>
          </Flex>
        </CardBody>
      </Card>
    </div>
  );
}

function StepPage({
  step,
  onSelect,
}: {
  step: TutorialStep;
  onSelect: (number: number) => void;
}) {
  const previous = tutorialSteps[step.number - 2];
  const next = tutorialSteps[step.number];
  const stepStatusLabel =
    step.number === tutorialSteps.length ? "Final step" : "Current step";

  return (
    <div className="tutorial-content">
      <Breadcrumb aria-label="Tutorial context">
        <BreadcrumbItem to="#/">Overview</BreadcrumbItem>
        <BreadcrumbItem isActive>{tutorialTitle}</BreadcrumbItem>
      </Breadcrumb>
      <header className="tutorial-step-header">
        <div className="tutorial-step-header-meta">
          <span className="tutorial-step-status">
            <RhUiInProgressIcon aria-hidden="true" />
            {stepStatusLabel}
          </span>
          <span className="tutorial-step-count">
            Step {step.number} of {tutorialSteps.length}
          </span>
        </div>
        <div className="tutorial-step-title-row">
          <Icon aria-hidden="true" size="lg" status="info">
            <LightbulbIcon />
          </Icon>
          <div>
            <h1>{step.title}</h1>
            <p>{step.summary}</p>
          </div>
        </div>
      </header>
      <StepProgress
        currentNumber={step.number}
        onSelect={(selected) => {
          onSelect(selected.number);
        }}
      />
      <Card isLarge className="tutorial-section-card">
        <CardTitle>
          <Flex
            alignItems={{ default: "alignItemsCenter" }}
            spaceItems={{ default: "spaceItemsSm" }}
          >
            <FlexItem>
              <Icon aria-hidden="true" size="lg" status="info">
                <LightbulbIcon />
              </Icon>
            </FlexItem>
            <FlexItem>Why this matters</FlexItem>
          </Flex>
        </CardTitle>
        <CardBody>{step.why}</CardBody>
      </Card>
      <Card className="tutorial-section-card">
        <CardTitle>
          <Flex
            alignItems={{ default: "alignItemsCenter" }}
            spaceItems={{ default: "spaceItemsSm" }}
          >
            <FlexItem>
              <Icon aria-hidden="true" size="lg" status="info">
                <FileCodeIcon />
              </Icon>
            </FlexItem>
            <FlexItem>Your task</FlexItem>
          </Flex>
        </CardTitle>
        <CardBody>
          {step.blocks.map((block, index) => (
            <StepBlockContent block={block} key={index} />
          ))}
        </CardBody>
      </Card>
      <Card className="tutorial-section-card">
        <CardTitle>
          <Flex
            alignItems={{ default: "alignItemsCenter" }}
            spaceItems={{ default: "spaceItemsSm" }}
          >
            <FlexItem>
              <Icon aria-hidden="true" size="lg" status="info">
                <CheckCircleIcon />
              </Icon>
            </FlexItem>
            <FlexItem>Before you continue</FlexItem>
          </Flex>
        </CardTitle>
        <CardBody>
          <p>{step.expectedResult}</p>
          <ScreenshotPlaceholder caption={step.screenshotCaption} />
        </CardBody>
      </Card>
      <nav aria-label="Tutorial pagination" className="tutorial-pagination">
        <Button
          isDisabled={!previous}
          onClick={() => {
            if (previous) {
              onSelect(previous.number);
            }
          }}
          variant="secondary"
        >
          {previous ? `Back: ${previous.title}` : "Back"}
        </Button>
        <Button
          isDisabled={!next}
          onClick={() => {
            if (next) {
              onSelect(next.number);
            }
          }}
          variant="primary"
        >
          {next ? `Next: ${next.title}` : "Finish"}
        </Button>
      </nav>
    </div>
  );
}

export function TutorialApp() {
  const route = useHashRoute();
  const currentStep =
    route.page === "step"
      ? tutorialSteps.find((step) => step.number === route.number)
      : undefined;

  const goToStep = useCallback((number: number) => {
    window.location.hash = `#/step/${String(number)}`;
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
        <Nav aria-label="Tutorial steps">
          <NavList>
            <NavItem isActive={route.page === "overview"} key="overview">
              <a href="#/">Overview</a>
            </NavItem>
            {tutorialSteps.map((step) => (
              <NavItem
                isActive={currentStep?.number === step.number}
                key={step.number}
              >
                <a href={`#/step/${String(step.number)}`}>
                  {step.number}. {step.title}
                </a>
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  );

  return (
    <Page
      isContentFilled
      isManagedSidebar
      defaultManagedSidebarIsOpen
      mainContainerId="main-content"
      masthead={masthead}
      sidebar={sidebar}
      skipToContent={
        <SkipToContent href="#main-content">Skip to content</SkipToContent>
      }
    >
      <PageContent
        route={route}
        currentStep={currentStep}
        onSelect={goToStep}
      />
    </Page>
  );
}

function PageContent({
  currentStep,
  onSelect,
  route,
}: {
  currentStep: TutorialStep | undefined;
  onSelect: (number: number) => void;
  route: Route;
}) {
  let content: ReactNode;

  if (route.page === "step" && currentStep) {
    content = <StepPage step={currentStep} onSelect={onSelect} />;
  } else {
    content = (
      <Overview
        onStart={() => {
          onSelect(1);
        }}
      />
    );
  }

  return <main className="tutorial-main">{content}</main>;
}
