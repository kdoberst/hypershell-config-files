import {
  Alert,
  CodeBlock,
  CodeBlockAction,
  CodeBlockCode,
  ClipboardCopyButton,
  ClipboardCopy,
  List,
  ListItem,
  Content,
  ContentVariants,
} from "@patternfly/react-core";
import { ExternalLinkButton } from "@patternfly/react-component-groups";
import { CameraIcon, CloudIcon } from "@patternfly/react-icons";
import type { ReactNode } from "react";
import { useId, useState } from "react";

import type { EnvVar, StepBlock } from "../../data/tutorial";

export function CopyableCode({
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
  const isSingleLine = !code.includes("\n");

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
      {isSingleLine ? (
        <ClipboardCopy
          clickTip="Copied"
          copyAriaLabel={`Copy ${title}`}
          hoverTip="Copy"
          isBlock
          isCode
          isReadOnly
          textAriaLabel={title}
        >
          {code}
        </ClipboardCopy>
      ) : (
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
      )}
    </section>
  );
}

function InlineCopy({ label, text }: { label: string; text: string }) {
  return (
    <ClipboardCopy
      clickTip="Copied"
      copyAriaLabel={`Copy ${label}`}
      hoverTip="Copy"
      isCode
      variant="inline-compact"
    >
      {text}
    </ClipboardCopy>
  );
}

export function EnvVarTable({
  title,
  vars,
  description,
}: {
  title: string;
  vars: readonly EnvVar[];
  description?: string;
}) {
  return (
    <section aria-label={title} className="tutorial-command">
      <h3>{title}</h3>
      {description ? <p>{renderBoldText(description)}</p> : null}
      <table className="tutorial-env-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {vars.map((envVar) => (
            <tr key={envVar.name}>
              <td>
                <InlineCopy label={`${envVar.name} name`} text={envVar.name} />
              </td>
              <td>
                <InlineCopy
                  label={`${envVar.name} value`}
                  text={envVar.value}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function TerminalOutput({
  output,
  title = "Expected terminal output",
}: {
  output: string;
  title?: string;
}) {
  return (
    <section aria-label={title} className="tutorial-command">
      <h3>{title}</h3>
      <CodeBlock>
        <CodeBlockCode>{output}</CodeBlockCode>
      </CodeBlock>
    </section>
  );
}

function renderBoldText(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={part}>{part.slice(2, -2)}</strong>
      ) : (
        part
      ),
    );
}

export function StepBlockContent({ block }: { block: StepBlock }) {
  if (block.kind === "paragraph") {
    return (
      <Content component={ContentVariants.p}>
        {renderBoldText(block.text)}
      </Content>
    );
  }

  if (block.kind === "callout") {
    return (
      <Alert
        className="tutorial-callout"
        customIcon={block.variant === "warning" ? undefined : <CloudIcon />}
        isInline={block.variant !== "warning"}
        title={block.title}
        variant={block.variant ?? "info"}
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

  if (block.kind === "terminalOutput") {
    return (
      <section>
        <TerminalOutput output={block.output} title={block.title} />
        {block.note ? <p>{block.note}</p> : null}
      </section>
    );
  }

  if (block.kind === "envVars") {
    return (
      <EnvVarTable
        description={block.description}
        title={block.title}
        vars={block.vars}
      />
    );
  }

  if (block.kind === "screenshot") {
    return (
      <div className="tutorial-screenshots">
        <figure className="tutorial-screenshot">
          <img alt={block.caption} loading="lazy" src={block.src} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      </div>
    );
  }

  if (block.kind === "bullets") {
    return (
      <List>
        {block.items.map((item, index) => (
          <ListItem key={`${item}-${String(index)}`}>
            {renderBoldText(item)}
          </ListItem>
        ))}
      </List>
    );
  }

  if (block.kind === "linkedBullets") {
    return (
      <List>
        {block.items.map((item, index) => (
          <ListItem key={`${item.text}-${String(index)}`}>
            {item.href ? (
              <ExternalLinkButton href={item.href} isInline variant="link">
                {item.text}
              </ExternalLinkButton>
            ) : (
              renderBoldText(item.text)
            )}
            {item.detail ? ` ${item.detail}` : null}
            {item.children?.length ? (
              <List>
                {item.children.map((child, childIndex) => (
                  <ListItem
                    key={`${child.href ?? child.text}-${String(childIndex)}`}
                  >
                    {child.href ? (
                      <ExternalLinkButton
                        href={child.href}
                        isInline
                        variant="link"
                      >
                        {child.text}
                      </ExternalLinkButton>
                    ) : (
                      renderBoldText(child.text)
                    )}
                    {child.detail ? ` ${child.detail}` : null}
                  </ListItem>
                ))}
              </List>
            ) : null}
          </ListItem>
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

export function ScreenshotPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="tutorial-screenshot-placeholder">
      <CameraIcon aria-hidden="true" />
      <figcaption>{caption}</figcaption>
      <small>Screenshot to be added</small>
    </figure>
  );
}
