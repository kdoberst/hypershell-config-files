import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardBody,
  CardTitle,
  Flex,
  FlexItem,
  Icon,
  Label,
  LabelGroup,
  List,
  ListItem,
  Stack,
  StackItem,
  Content,
  ContentVariants,
} from "@patternfly/react-core";
import {
  CheckCircleIcon,
  CloudIcon,
  CodeIcon,
  FileCodeIcon,
  GithubIcon,
  LightbulbIcon,
  RocketIcon,
  ShieldAltIcon,
  ScreenIcon,
} from "@patternfly/react-icons";

import type {
  StepScreenshot,
  Tutorial,
  TutorialBadge,
  TutorialStep,
} from "../../data/tutorial";
import {
  CopyableCode,
  ScreenshotPlaceholder,
  StepBlockContent,
  TerminalOutput,
} from "./TutorialBlocks";
import { StepProgress } from "./TutorialProgress";

const badgeIcons = {
  code: <CodeIcon />,
  github: <GithubIcon />,
  screen: <ScreenIcon />,
};

function StepScreenshots({
  screenshots,
}: {
  screenshots?: readonly StepScreenshot[];
}) {
  if (!screenshots?.length) {
    return null;
  }

  return (
    <div className="tutorial-screenshots">
      {screenshots.map((screenshot) => (
        <figure className="tutorial-screenshot" key={screenshot.src}>
          <img alt={screenshot.caption} loading="lazy" src={screenshot.src} />
          <figcaption>{screenshot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function TutorialBadges({ badges }: { badges: readonly TutorialBadge[] }) {
  return (
    <LabelGroup aria-label="Tutorial categories">
      {badges.map((badge) => (
        <Label
          color={badge.color}
          icon={badge.icon ? badgeIcons[badge.icon] : undefined}
          key={badge.text}
        >
          {badge.text}
        </Label>
      ))}
    </LabelGroup>
  );
}

export function LandingPage({ tutorials }: { tutorials: readonly Tutorial[] }) {
  return (
    <div className="tutorial-content">
      <Card isLarge className="tutorial-hero-card">
        <CardBody>
          <div className="tutorial-hero-copy">
            <span className="tutorial-edition-badge">
              <RocketIcon aria-hidden="true" />
              HyperShell tutorials
            </span>
            <p className="tutorial-eyebrow">Choose your path</p>
            <h1>Run prompts securely in the cloud</h1>
            <p className="tutorial-intro">
              Learn HyperShell with the interface and workflow you prefer. Each
              tutorial creates secure, reusable HyperShell resources and runs
              your prompt in a hosted sandbox.
            </p>
          </div>
        </CardBody>
      </Card>
      <div className="tutorial-landing-grid">
        {tutorials.map((tutorial) => (
          <Card key={tutorial.slug}>
            <CardTitle>{tutorial.heading}</CardTitle>
            <CardBody>
              <Stack hasGutter>
                <StackItem>
                  <TutorialBadges badges={tutorial.badges} />
                </StackItem>
                <StackItem>
                  <Content component={ContentVariants.p}>
                    {tutorial.intro}
                  </Content>
                </StackItem>
                <StackItem>
                  <Button
                    component="a"
                    href={`#/${tutorial.slug}`}
                    variant="primary"
                  >
                    Open tutorial
                  </Button>
                </StackItem>
              </Stack>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TutorialOverview({
  tutorial,
  onStart,
}: {
  tutorial: Tutorial;
  onStart: () => void;
}) {
  return (
    <div className="tutorial-content">
      <Card isLarge className="tutorial-hero-card">
        <CardBody>
          <div className="tutorial-overview-grid">
            <div className="tutorial-hero-copy">
              <TutorialBadges badges={tutorial.badges} />
              <p className="tutorial-eyebrow">{tutorial.eyebrow}</p>
              <h1>{tutorial.heading}</h1>
              <p className="tutorial-intro">{tutorial.intro}</p>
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
                  <RocketIcon aria-hidden="true" />
                  Reusable setup
                </FlexItem>
              </Flex>
            </div>
            <div className="tutorial-hero-terminal" aria-hidden="true">
              <div className="tutorial-terminal-titlebar">
                <span></span>
                <span></span>
                <span></span>
                {tutorial.previewTitle}
              </div>
              <pre>
                <code>{tutorial.preview}</code>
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
                <strong>Keep your laptop free.</strong> Long or scheduled
                prompts run in a cloud sandbox instead of tying up your local
                machine.
              </ListItem>
              <ListItem>
                <strong>Run work in a safer place.</strong> Credentials and
                prompt execution live in the sandbox environment rather than in
                an ad-hoc local process.
              </ListItem>
              <ListItem>
                <strong>Make the next run easier.</strong> You will create
                reusable gateway resources and templates for future runs.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Card className="tutorial-section-card">
          <CardTitle>What you will build</CardTitle>
          <CardBody>
            <List className="tutorial-value-list">
              {tutorial.outcomes.map((outcome) => (
                <ListItem key={outcome}>{outcome}</ListItem>
              ))}
            </List>
          </CardBody>
        </Card>
      </div>
      <Card className="tutorial-section-card">
        <CardTitle>Before you begin</CardTitle>
        <CardBody>
          <p>{tutorial.beforeYouBegin}</p>
        </CardBody>
      </Card>
      <Card className="tutorial-start-card">
        <CardBody>
          <Flex
            alignItems={{ default: "alignItemsCenter" }}
            className="tutorial-start-row"
            justifyContent={{ default: "justifyContentSpaceBetween" }}
          >
            <FlexItem>
              <h2>Ready to run your prompt in HyperShell?</h2>
              <p>
                Start with {tutorial.steps.length} guided steps, then reuse your
                setup whenever you need another sandbox.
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

export function TutorialStepPage({
  tutorial,
  step,
  onSelect,
}: {
  tutorial: Tutorial;
  step: TutorialStep;
  onSelect: (tutorial: Tutorial, number: number) => void;
}) {
  const previous = tutorial.steps[step.number - 2];
  const next = tutorial.steps[step.number];
  const stepStatusLabel =
    step.number === tutorial.steps.length ? "Final step" : "Current step";

  return (
    <div className="tutorial-content">
      <Breadcrumb aria-label="Tutorial context">
        <BreadcrumbItem to="#/">Tutorials</BreadcrumbItem>
        <BreadcrumbItem to={`#/${tutorial.slug}`}>
          {tutorial.heading}
        </BreadcrumbItem>
        <BreadcrumbItem isActive>{step.title}</BreadcrumbItem>
      </Breadcrumb>
      <header className="tutorial-step-header">
        <div className="tutorial-step-header-meta">
          <span className="tutorial-step-status">
            <RocketIcon aria-hidden="true" />
            {stepStatusLabel}
          </span>
          <span className="tutorial-step-count">
            Step {step.number} of {tutorial.steps.length}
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
          onSelect(tutorial, selected.number);
        }}
        steps={tutorial.steps}
      />
      <Card isLarge className="tutorial-section-card tutorial-why-card">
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
          <StepScreenshots screenshots={step.screenshots} />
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
          {step.beforeYouContinue ? (
            step.beforeYouContinue.map((block, index) => (
              <StepBlockContent block={block} key={index} />
            ))
          ) : (
            <p>{step.expectedResult}</p>
          )}
          {step.verification ? (
            <>
              {step.verification.command ? (
                <CopyableCode
                  code={step.verification.command}
                  title={step.verification.title ?? "Verify your tools"}
                />
              ) : null}
              <TerminalOutput
                output={step.verification.output}
                title={
                  step.verification.command
                    ? undefined
                    : step.verification.title
                }
              />
              {step.verification.note ? (
                <Content component={ContentVariants.p}>
                  {step.verification.note}
                </Content>
              ) : null}
            </>
          ) : null}
          {step.screenshotCaption ? (
            <ScreenshotPlaceholder caption={step.screenshotCaption} />
          ) : null}
        </CardBody>
      </Card>
      <nav aria-label="Tutorial pagination" className="tutorial-pagination">
        <Button
          isDisabled={!previous}
          onClick={() => {
            if (previous) {
              onSelect(tutorial, previous.number);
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
              onSelect(tutorial, next.number);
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
