import { ProgressStep, ProgressStepper } from "@patternfly/react-core";
import { RhUiInProgressIcon } from "@patternfly/react-icons";

import type { TutorialStep } from "../../data/tutorial";

export function StepProgress({
  steps,
  currentNumber,
  onSelect,
}: {
  steps: readonly TutorialStep[];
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
      {steps.map((step) => (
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
