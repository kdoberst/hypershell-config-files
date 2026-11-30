export type StepBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "bullets"; items: readonly string[] }
  | { kind: "code"; title: string; code: string; description?: string }
  | {
      kind: "callout";
      title: string;
      text: string;
      details?: readonly StepBlock[];
    };

export interface TutorialStep {
  readonly number: number;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly why: string;
  readonly blocks: readonly StepBlock[];
  readonly expectedResult: string;
  readonly screenshotCaption: string;
}

export const tutorialTitle =
  "A Beginner’s Guide to HyperShell: Running Prompts from the CLI";

export const tutorialIntro = `HyperShell gives long-running prompts a secure, disposable place to run in the cloud—away from your laptop, local credentials, and open terminal windows. In this command-line walkthrough, you will build that safe place and use it to summarize open GitHub pull requests, GitHub issues, and Jira items.`;

export const tutorialSteps: readonly TutorialStep[] = [
  {
    number: 1,
    slug: "gather-prerequisites",
    title: "Gather your prerequisites",
    summary: "Collect the access you need before you create anything.",
    why: "Your sandbox will connect to outside systems on your behalf. Getting the access ready now keeps the rest of the tutorial calm and predictable.",
    blocks: [
      {
        kind: "bullets",
        items: [
          "EnMaaS key, for the Claude model",
          "GitHub personal access token, for pull requests and issues",
          "Jira API token, for Jira items",
        ],
      },
      {
        kind: "bullets",
        items: [
          "HyperShell CLI (hsctl)",
          "OpenShell CLI",
          "jq, if you want the gateway ID command to be copy-and-paste ready",
        ],
      },
    ],
    expectedResult:
      "You can open a terminal and run hsctl --help and openshell --help successfully, and you have the three access tokens ready in a safe place.",
    screenshotCaption: "Both CLI help commands succeeding in a clean terminal",
  },
  {
    number: 2,
    slug: "log-in-to-hypershell",
    title: "Log in to HyperShell",
    summary: "Connect hsctl to the HyperShell control plane.",
    why: "hsctl is the tool that creates your gateway. It needs to authenticate to the control plane, not to a gateway or the web app.",
    blocks: [
      {
        kind: "code",
        title: "Log in to HyperShell",
        code: "hsctl login --url https://api.hyp2.infra.hypershell.app/",
      },
    ],
    expectedResult:
      "A browser opens, the login succeeds, and hsctl says your credentials were saved locally.",
    screenshotCaption: "Successful hsctl login message",
  },
  {
    number: 3,
    slug: "create-your-gateway",
    title: "Create your gateway",
    summary: "Create a reusable home base for your workspaces and sandboxes.",
    why: "A gateway owns your workspaces, profiles, providers, templates, and sandboxes. Creating it now gives everything else a stable place to live.",
    blocks: [
      {
        kind: "code",
        title: "Set friendly names",
        code: "GATEWAY_NAME=simple-cli\nWORKSPACE=default",
      },
      {
        kind: "code",
        title: "Create the gateway on public IBM Cloud",
        code: 'hsctl create gateway \\\n  --name "$GATEWAY_NAME" \\\n  --placement-selector network/public \\\n  --placement-selector provider/ibm',
      },
      {
        kind: "code",
        title: "Capture the gateway ID with jq",
        code: 'GATEWAY_ID="$(hsctl list gateways -o json | jq -r --arg name "$GATEWAY_NAME" \'.items[] | select(.name == $name) | .id\')"',
      },
      {
        kind: "paragraph",
        text: "If you would rather not install jq, run hsctl list gateways, copy your gateway ID, and set GATEWAY_ID manually.",
      },
      { kind: "code", title: "Confirm the ID", code: 'echo "$GATEWAY_ID"' },
    ],
    expectedResult:
      "The final echo command prints a non-empty gateway ID. Keep your terminal open because the next steps use GATEWAY_NAME, WORKSPACE, and GATEWAY_ID.",
    screenshotCaption: "Gateway list showing simple-cli and its ID",
  },
  {
    number: 4,
    slug: "connect-openshell",
    title: "Connect OpenShell to your gateway",
    summary: "Point the OpenShell CLI at the new gateway.",
    why: "openshell manages profiles, providers, templates, and sandboxes. It talks to the gateway itself, while hsctl talks to the HyperShell control plane.",
    blocks: [
      {
        kind: "code",
        title: "Ask HyperShell for the exact connection command",
        code: 'hsctl get gateway "$GATEWAY_ID" --show-connection',
      },
      {
        kind: "paragraph",
        text: "Copy the openshell gateway add ... command from step 1 of that output and run it in your terminal.",
      },
      {
        kind: "code",
        title: "Log in to the gateway",
        code: 'openshell gateway login "$GATEWAY_NAME"',
      },
    ],
    expectedResult:
      "The gateway add command finishes without an error and openshell gateway login succeeds.",
    screenshotCaption:
      "Connection output followed by a successful gateway login",
  },
  {
    number: 5,
    slug: "import-profiles",
    title: "Import profiles",
    summary: "Add the reusable network and tool blueprints.",
    why: "Profiles define which external systems a sandbox can reach and which binaries are allowed to reach them. These three profiles provide everything the sample skill needs.",
    blocks: [
      {
        kind: "code",
        title: "Import the EnMaaS profile",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile import \\\n  --url https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/profiles/enmaas.yaml',
      },
      {
        kind: "code",
        title: "Import the GitHub profile",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile import \\\n  --url https://raw.githubusercontent.com/ai-openshell/openshell/refs/heads/main/providers/github.yaml',
      },
      {
        kind: "code",
        title: "Import the Jira profile",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile import \\\n  --url https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/profiles/jira.yaml',
      },
      {
        kind: "code",
        title: "Confirm all three profiles",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile list',
      },
    ],
    expectedResult:
      "The profile list includes the EnMaaS, GitHub, and Jira profiles.",
    screenshotCaption: "Profile list showing enmaas, github, and jira",
  },
  {
    number: 6,
    slug: "create-providers",
    title: "Create providers",
    summary: "Store credentials securely for reuse.",
    why: "If profiles are blueprints, providers are secure vaults. A provider stores the real credential a profile references, so you can reuse it without putting secrets in commands or files.",
    blocks: [
      {
        kind: "code",
        title: "Export your tokens as environment variables",
        code: 'export ANTHROPIC_API_KEY="<your-enmaas-key>"\nexport GITHUB_TOKEN="<your-github-token>"\nexport JIRA_API_TOKEN="<your-jira-token>"',
      },
      {
        kind: "code",
        title: "Create the EnMaaS provider",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" provider create \\\n  --name enmaas-claude \\\n  --type enmaas-claude \\\n  --credential ANTHROPIC_API_KEY',
      },
      {
        kind: "code",
        title: "Create the GitHub provider",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" provider create \\\n  --name github \\\n  --type github \\\n  --credential GITHUB_TOKEN',
      },
      {
        kind: "code",
        title: "Create the Jira provider",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" provider create \\\n  --name jira \\\n  --type jira \\\n  --credential JIRA_API_TOKEN',
      },
    ],
    expectedResult:
      "All three provider create commands complete successfully. The providers stay in your workspace for future sandboxes.",
    screenshotCaption:
      "Successful provider creation output for all three providers",
  },
  {
    number: 7,
    slug: "create-template",
    title: "Create a sandbox template",
    summary: "Save the image and environment you want each run to use.",
    why: "The template keeps your model, Jira site, and runtime settings consistent. After this step, future runs can reuse the same setup.",
    blocks: [
      {
        kind: "code",
        title: "Set the template name and your email",
        code: "TEMPLATE_NAME=simple-agent\nJIRA_EMAIL=<you>@redhat.com",
      },
      {
        kind: "code",
        title: "Create the template",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox template create "$TEMPLATE_NAME" \\\n  --image quay.io/redhat-services-prod/hcm-eng-prod-tenant/hypershell-main/hypershell-agent-runtime-main \\\n  --env ANTHROPIC_BASE_URL=https://api.enmaas.devshift.net \\\n  --env ANTHROPIC_DEFAULT_MODEL=rits/zai-org/glm-5-3 \\\n  --env CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1 \\\n  --env CLAUDE_CODE_SIMPLE=1 \\\n  --env JIRA_SITE_URL=https://redhat.atlassian.net \\\n  --env JIRA_BASE_URL=https://redhat.atlassian.net \\\n  --env JIRA_EMAIL=$JIRA_EMAIL',
      },
      {
        kind: "paragraph",
        text: "The Jira API token and email are supplied by the Jira provider, so do not put the token in the template.",
      },
    ],
    expectedResult:
      "The template create command succeeds and simple-agent is available in your workspace.",
    screenshotCaption: "Template list or creation output showing simple-agent",
  },
  {
    number: 8,
    slug: "create-sandbox",
    title: "Spin up your sandbox",
    summary: "Start the disposable environment that runs the agent.",
    why: "The sandbox starts from your template and attaches the three providers. Their profiles automatically contribute the network rules the sandbox needs.",
    blocks: [
      {
        kind: "code",
        title: "Set a short sandbox name",
        code: 'SANDBOX_NAME="hs-$(date +%m%d%H%M%S)"',
      },
      {
        kind: "code",
        title: "Create the sandbox",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox create \\\n  --name "$SANDBOX_NAME" \\\n  --template "$TEMPLATE_NAME" \\\n  --provider enmaas-claude \\\n  --provider github \\\n  --provider jira \\\n  --no-auto-providers \\\n  --detach \\\n  -- sleep infinity',
      },
    ],
    expectedResult:
      "The sandbox is created and reaches a running or ready state. Save the sandbox name; you will use it in the next three steps.",
    screenshotCaption: "Sandbox list showing the new hs-* sandbox",
  },
  {
    number: 9,
    slug: "upload-skill",
    title: "Upload the skill",
    summary: "Put the self-contained work-summary skill in the sandbox.",
    why: "The skill fetches GitHub and Jira items and writes the summary file. Uploading it into the sandbox keeps your local directory untouched.",
    blocks: [
      {
        kind: "paragraph",
        text: "Download and expand the sample skill from the hypershell-config-files repository. You should end up with a local directory named work-summary.",
      },
      {
        kind: "code",
        title: "Skill source",
        code: "https://github.com/kdoberst/hypershell-config-files/tree/main/sample-skills",
      },
      {
        kind: "code",
        title: "Upload the skill into the sandbox",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox upload \\\n  "$SANDBOX_NAME" \\\n  ./work-summary \\\n  /sandbox/.claude/skills/work-summary',
      },
    ],
    expectedResult:
      "The upload command completes successfully and the work-summary skill is present in the sandbox.",
    screenshotCaption: "Terminal after a successful sandbox upload",
  },
  {
    number: 10,
    slug: "run-skill",
    title: "Run your skill",
    summary: "Send the prompt from your terminal and let the sandbox work.",
    why: "Claude runs inside the sandbox, uses the attached providers, and writes the result to a predictable location. Your laptop can stay free while the prompt runs.",
    blocks: [
      {
        kind: "code",
        title: "Run the skill",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox exec \\\n  -n "$SANDBOX_NAME" \\\n  -- bash -lc \'claude -p "Run the work-summary skill"\'',
      },
      {
        kind: "code",
        title: "Result location inside the sandbox",
        code: "/sandbox/output/work-summary.md",
      },
      {
        kind: "callout",
        title: "Not running on your machine",
        text: "Now that the prompt is running, you can close your terminal. It continues running in the hosted HyperShell sandbox.",
      },
    ],
    expectedResult:
      "The command finishes successfully and work-summary.md exists at the result path inside the sandbox.",
    screenshotCaption: "Successful sandbox exec completion",
  },
  {
    number: 11,
    slug: "download-result",
    title: "Download your result",
    summary: "Bring the generated summary back to your computer.",
    why: "Sandboxes are disposable, so copy the result out before cleanup.",
    blocks: [
      {
        kind: "callout",
        title: "Coming back in a new terminal session?",
        text: "Only complete this section if you closed your terminal after step 10. Shell variables do not survive a new terminal session, and you may need to log in to the gateway again.",
        details: [
          {
            kind: "code",
            title: "Restore your shell variables",
            code: 'GATEWAY_NAME=simple-cli\nWORKSPACE=default\nSANDBOX_NAME="your-sandbox-name"',
          },
          {
            kind: "paragraph",
            text: "Use the exact sandbox name you saved in step 8. Do not generate a new timestamped name here; it would point to a sandbox that does not exist.",
          },
          {
            kind: "code",
            title: "Log in again if needed",
            code: 'openshell gateway login "$GATEWAY_NAME"',
          },
        ],
      },
      {
        kind: "code",
        title: "Download the result",
        description:
          "The download command copies the Markdown file created by the LLM from the hosted sandbox onto your local machine.",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox download \\\n  "$SANDBOX_NAME" \\\n  /sandbox/output/work-summary.md \\\n  .',
      },
    ],
    expectedResult:
      "You can see work-summary.md in your current directory, and opening it shows your summarized GitHub and Jira work.",
    screenshotCaption: "Local directory containing work-summary.md",
  },
  {
    number: 12,
    slug: "clean-up",
    title: "Clean up",
    summary: "Delete the disposable sandbox and keep the reusable pieces.",
    why: "Sandboxes are intended to run a single prompt or script and then be deleted. Keeping the gateway, profiles, providers, and template makes your next run faster.",
    blocks: [
      {
        kind: "code",
        title: "Delete the sandbox",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox delete "$SANDBOX_NAME"',
      },
    ],
    expectedResult:
      "The sandbox is deleted. The gateway, profiles, providers, and template remain available for future runs.",
    screenshotCaption: "Sandbox list no longer showing the deleted sandbox",
  },
];
