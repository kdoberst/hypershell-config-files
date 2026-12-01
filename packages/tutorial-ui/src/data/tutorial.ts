export type StepBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "bullets"; items: readonly string[] }
  | { kind: "linkedBullets"; items: readonly StepLink[] }
  | { kind: "code"; title: string; code: string; description?: string }
  | { kind: "terminalOutput"; title: string; output: string; note?: string }
  | { kind: "screenshot"; src: string; caption: string }
  | {
      kind: "callout";
      title: string;
      text: string;
      variant?: "info" | "warning";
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
  readonly beforeYouContinue?: readonly StepBlock[];
  readonly verification?: StepVerification;
  readonly screenshotCaption?: string;
  readonly screenshots?: readonly StepScreenshot[];
}

export interface StepScreenshot {
  readonly src: string;
  readonly caption: string;
}

export interface StepVerification {
  readonly title?: string;
  readonly command?: string;
  readonly output: string;
  readonly note?: string;
}

export interface Tutorial {
  readonly slug: string;
  readonly edition: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly badges: readonly TutorialBadge[];
  readonly beforeYouBegin: string;
  readonly outcomes: readonly string[];
  readonly previewTitle: string;
  readonly preview: string;
  readonly steps: readonly TutorialStep[];
}

export interface StepLink {
  readonly text: string;
  readonly href?: string;
  readonly detail?: string;
  readonly children?: readonly StepLink[];
}

export interface TutorialBadge {
  readonly text: string;
  readonly color: "blue" | "teal" | "green" | "purple";
  readonly icon?: "screen" | "code" | "github";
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
        kind: "paragraph",
        text: "In this tutorial, you will use several tools. Please download the following:",
      },
      {
        kind: "linkedBullets",
        items: [
          {
            text: "EnMaaS key",
            href: "https://source.redhat.com/departments/products_and_global_engineering/workload_management/enmaas",
            detail: "for the Claude model",
          },
          {
            text: "GitHub personal access token",
            href: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens",
            detail: "for pull requests and issues",
          },
          {
            text: "Jira API token",
            href: "https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/",
            detail: "for Jira items",
          },
          {
            text: "HyperShell CLI (hsctl)",
            href: "https://github.com/openshift-online/hypershell/releases/latest",
          },
          {
            text: "OpenShell CLI",
            href: "https://docs.nvidia.com/openshell/latest/about/installation",
            detail: "or run brew install openshell on macOS",
          },
          {
            text: "jq",
            href: "https://jqlang.org/download/",
            detail: "to get gateway IDs and other values",
          },
        ],
      },
    ],
    expectedResult:
      "This verify command prints out a version for the tools needed: hsctl, openshell, and jq. In addition, ensure that you have the three access tokens ready in a safe place.",
    verification: {
      command:
        "printf 'hsctl: '; hsctl version; printf 'openshell: '; openshell --version; printf 'jq: '; jq --version",
      output: "hsctl: 0.1.0\nopenshell: openshell 0.1.7\njq: jq-1.7.1-apple",
      note: "Your exact versions may differ from this example. As long as the command prints one version for each tool, your setup is ready.",
    },
  },
  {
    number: 2,
    slug: "log-in-to-hypershell",
    title: "Log in to HyperShell",
    summary: "Connect hsctl to the HyperShell control plane.",
    why: "You log in to hsctl so it can create your gateway in the next step.",
    blocks: [
      {
        kind: "paragraph",
        text: "Connect hsctl to HyperShell so it can create resources on your behalf.",
      },
      {
        kind: "code",
        title: "Log in to HyperShell",
        code: "hsctl login --url https://api.hyp2.infra.hypershell.app/",
      },
    ],
    expectedResult:
      'A browser opens, the login succeeds, and hsctl says "Login successful. Configuration saved."',
  },
  {
    number: 3,
    slug: "create-your-gateway",
    title: "Create your gateway",
    summary: "Create the reusable home base for your workspaces and sandboxes.",
    why: "A gateway owns the resources for your work. Think of a workspace as a folder inside the gateway: it can hold its own permissions, providers, templates, and sandboxes. Separating work into workspaces gives each project its own security boundary.",
    blocks: [
      {
        kind: "paragraph",
        text: "Create the gateway and set the workspace names that the remaining commands will use.",
      },
      {
        kind: "code",
        title: "Set your gateway and workspace names",
        description:
          "Use lowercase letters, numbers, and hyphens for both names, and begin and end each name with a letter or number. Keep the workspace name to 19 characters or fewer. The default workspace is named default and is used automatically when you do not specify a workspace.",
        code: "GATEWAY_NAME=simple-cli\nWORKSPACE=default",
      },
      {
        kind: "paragraph",
        text: "If you choose a workspace other than default, you will create it in the next step after OpenShell connects to the gateway.",
      },
      {
        kind: "code",
        title: "Create the gateway on public IBM Cloud",
        code: 'hsctl create gateway \\\n  --name "$GATEWAY_NAME" \\\n  --placement-selector network/public \\\n  --placement-selector provider/ibm',
      },
      {
        kind: "code",
        title: "Capture the gateway ID with jq",
        description:
          "This saves the newly created gateway ID for use in future commands.",
        code: 'GATEWAY_ID="$(hsctl list gateways -o json | jq -r --arg name "$GATEWAY_NAME" \'.items[] | select(.name == $name) | .id\')"',
      },
    ],
    expectedResult:
      "The gateway list shows your gateway with a non-empty ID. Keep your terminal open because the next steps use GATEWAY_NAME, WORKSPACE, and GATEWAY_ID.",
    verification: {
      command: "hsctl list gateways --columns name,id",
      output: "NAME       ID\nsimple-cli  3MntjWCws14jg1YwVjHcZxR68cp",
      note: "Your gateway ID will be different from this example.",
    },
  },
  {
    number: 4,
    slug: "connect-openshell",
    title: "Connect OpenShell and create your workspace",
    summary:
      "Point the OpenShell CLI at the new gateway and create the workspace.",
    why: "Connecting your gateway to OpenShell lets the openshell CLI discover the gateway and connect to it. After that, you can use openshell to manage the resources inside the gateway.",
    blocks: [
      {
        kind: "paragraph",
        text: "Connect OpenShell to your new gateway and create your workspace if it is not the default.",
      },
      {
        kind: "code",
        title: "Get the command that connects OpenShell to your gateway",
        description:
          "This command prints a connection command that is specific to your gateway.",
        code: 'hsctl get gateway "$GATEWAY_ID" --show-connection',
      },
      {
        kind: "terminalOutput",
        title: "Example output: the command to run",
        output:
          "# 1. Log in to the gateway\nopenshell gateway add \\\n  --name simple-cli \\\n  --oidc-issuer https://keycloak.hyp2.infra.hypershell.app/realms/hypershell \\\n  --oidc-client-id aa11aa22aa33aa44aa55aa66aa \\\n  --oidc-audience bb11bb22bb33bb44bb55bb66bb \\\n  gw-openshell-0011223344556677.hyp2-spoke1.infra.hypershell.app:443",
        note: "Your gateway name, IDs, and host will be different. Copy the complete openshell gateway add command from your output.",
      },
      {
        kind: "callout",
        title: "Required: run the command in the output",
        text: "Find the section that starts with # 1. Log in to the gateway, copy the complete openshell gateway add command, and run it in your terminal. You cannot log in to the gateway until this command succeeds. The output may also include numbered provider examples; you do not need those for this tutorial.",
        variant: "warning",
      },
      {
        kind: "code",
        title: "Log in to the gateway",
        code: 'openshell gateway login "$GATEWAY_NAME"',
      },
      {
        kind: "code",
        title: "Create a non-default workspace",
        code: 'if [ "$WORKSPACE" != "default" ]; then\n  openshell -g "$GATEWAY_NAME" workspace create --name "$WORKSPACE"\nfi',
      },
    ],
    expectedResult:
      "Ensure that the gateway is available to the OpenShell CLI by listing the known gateways.",
    verification: {
      title: "View known gateways",
      command: "openshell gateway list",
      output:
        "NAME       ENDPOINT                                                                    TYPE    SOURCE  AUTH\n* simple-cli  https://gw-openshell-0011223344556677.hyp2-spoke1.infra.hypershell.app:443  remote  user    oidc",
      note: "Your endpoint will be different from this example. The asterisk marks the active gateway.",
    },
  },
  {
    number: 5,
    slug: "import-profiles",
    title: "Import profiles",
    summary: "Add the reusable network and tool blueprints.",
    why: "Profiles define which external systems a sandbox can reach and which binaries are allowed to reach them. These three profiles provide everything the sample skill needs.",
    blocks: [
      {
        kind: "paragraph",
        text: "Import the three profiles that define network and tool access for the sandbox.",
      },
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
    ],
    expectedResult:
      "The profile list includes the EnMaaS, GitHub, and Jira profiles.",
    verification: {
      title: "View imported profiles",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile list',
      output:
        "NAME             TYPE      CATEGORY        SOURCE    SCOPE\nenmaas-claude    provider  inference       imported  workspace\ngithub           provider  source_control  imported  workspace\njira             provider  other           imported  workspace",
      note: "Your list may include additional profiles. Confirm that enmaas-claude, github, and jira are present.",
    },
  },
  {
    number: 6,
    slug: "create-providers",
    title: "Create providers",
    summary: "Store credentials securely for reuse.",
    why: "If profiles are blueprints, providers are secure vaults. A provider stores the real credential a profile references, so you can reuse it without putting secrets in commands or files.",
    blocks: [
      {
        kind: "paragraph",
        text: "Create providers that hold your EnMaaS, GitHub, and Jira credentials.",
      },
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
      {
        kind: "callout",
        title: "Configuration is set at sandbox creation",
        text: "Profiles and providers are sent into the sandbox when it is created. If you change a profile or provider later, create a new sandbox to use the updated configuration.",
      },
    ],
    expectedResult:
      "The provider list includes the EnMaaS, GitHub, and Jira providers. They stay in your workspace for future sandboxes.",
    verification: {
      title: "View created providers",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" provider list --names',
      output: "enmaas-claude\ngithub\njira",
      note: "Your list may include additional providers. Confirm that enmaas-claude, github, and jira are present.",
    },
  },
  {
    number: 7,
    slug: "create-template",
    title: "Create a sandbox template",
    summary: "Save the image and environment you want each run to use.",
    why: "The template keeps your model, Jira site, and runtime settings consistent. After this step, future runs can reuse the same setup.",
    blocks: [
      {
        kind: "paragraph",
        text: "Create a reusable sandbox template with the runtime image and environment settings.",
      },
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
    verification: {
      title: "View sandbox templates",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox template list --names',
      output: "simple-agent",
      note: "Your list may include additional templates. Confirm that simple-agent is present.",
    },
  },
  {
    number: 8,
    slug: "create-sandbox",
    title: "Spin up your sandbox",
    summary: "Start the disposable environment that runs the agent.",
    why: "The sandbox starts from your template and attaches the three providers. Their profiles automatically contribute the network rules the sandbox needs.",
    blocks: [
      {
        kind: "paragraph",
        text: "Create a detached sandbox from your template and attach the three providers.",
      },
      {
        kind: "callout",
        title: "Coming back in a new terminal session?",
        text: "Only complete this section if you already finished steps 3-7 and closed your terminal. Shell variables do not survive a new terminal session, and you may need to log in to the gateway again.",
        details: [
          {
            kind: "code",
            title: "Restore your shell variables",
            code: "GATEWAY_NAME=simple-cli\nWORKSPACE=default\nTEMPLATE_NAME=simple-agent",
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
      "The sandbox list includes your new sandbox. Save the sandbox name; you will use it in the next steps.",
    verification: {
      title: "View sandboxes",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox list --names',
      output: "hs-1130141535",
      note: "Your sandbox name and list will be different. Confirm that the name stored in $SANDBOX_NAME appears.",
    },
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
        text: "The work-summary skill collects your open GitHub pull requests, open GitHub issues, and assigned Jira items. It writes a Markdown report to /sandbox/output/work-summary.md with sections for work that is to do, in progress, and needs attention.",
      },
      {
        kind: "linkedBullets",
        items: [
          {
            text: "View the work-summary skill",
            href: "https://github.com/kdoberst/hypershell-config-files/blob/main/sample-skills/work-summary/SKILL.md",
            detail:
              "to see exactly what it collects and how the report is formatted.",
          },
        ],
      },
      {
        kind: "code",
        title: "Upload the skill into the sandbox",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox upload \\\n  "$SANDBOX_NAME" \\\n  ./work-summary \\\n  /sandbox/.claude/skills/work-summary',
      },
    ],
    expectedResult:
      "The upload command completes successfully and the work-summary skill is present in the sandbox.",
    verification: {
      title: "View the uploaded files",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox exec "$SANDBOX_NAME" -- ls /sandbox/.claude/skills/work-summary',
      output: "SKILL.md\njira_api.py",
      note: "Your output may include additional files. Confirm that SKILL.md and jira_api.py are present.",
    },
  },
  {
    number: 10,
    slug: "run-skill",
    title: "Run your skill",
    summary: "Send the prompt from your terminal and let the sandbox work.",
    why: "Claude runs inside the sandbox, uses the attached providers, and writes the result to a predictable location. Your laptop can stay free while the prompt runs.",
    blocks: [
      {
        kind: "paragraph",
        text: "Run the work-summary skill inside the sandbox and wait for it to write the result.",
      },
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
      "The process list shows a claude command for the work-summary skill running inside the sandbox.",
    verification: {
      title: "View the running prompt process",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox exec "$SANDBOX_NAME" -- pgrep -af "claude.*work-summary"',
      output: '12345 claude -p "Run the work-summary skill"',
      note: "Your process ID will differ. Run this from another terminal while the prompt is still running. If no process is returned, the prompt may have already finished; continue to the next step.",
    },
  },
  {
    number: 11,
    slug: "download-result",
    title: "Download your result",
    summary: "Bring the generated summary back to your computer.",
    why: "Sandboxes are disposable, so copy the result out before cleanup.",
    blocks: [
      {
        kind: "paragraph",
        text: "Download the generated work-summary.md file to your current directory.",
      },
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
      "The downloaded work-summary.md contains your summarized GitHub and Jira work.",
    verification: {
      title: "Expected Markdown result",
      output:
        "# Work Summary\n\n## GitHub pull requests\n| PR | Repository | Status | Updated | Notes |\n|---|---|---|---|---|\n\n## GitHub issues\n| Issue | Repository | Labels | Updated |\n|---|---|---|---|\n\n## Jira items\n| Issue | Summary | Status | Priority | Updated |\n|---|---|---|---|---|",
      note: "Your rows and dates will differ. Open work-summary.md to review your summarized work.",
    },
  },
  {
    number: 12,
    slug: "clean-up",
    title: "Clean up",
    summary: "Delete the disposable sandbox and keep the reusable pieces.",
    why: "Sandboxes are intended to run a single prompt or script and then be deleted. Keeping the gateway, profiles, providers, and template makes your next run faster.",
    blocks: [
      {
        kind: "paragraph",
        text: "Delete the disposable sandbox while keeping the reusable gateway setup.",
      },
      {
        kind: "code",
        title: "Delete the sandbox",
        code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox delete "$SANDBOX_NAME"',
      },
    ],
    expectedResult:
      "The sandbox list no longer includes the sandbox you deleted. The gateway, profiles, providers, and template remain available for future runs.",
    verification: {
      title: "View remaining sandboxes",
      command:
        'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox list --names',
      output: "another-sandbox",
      note: "Your list may be empty or contain other sandboxes. Confirm that the name stored in $SANDBOX_NAME no longer appears.",
    },
  },
];

export const cliTutorial: Tutorial = {
  slug: "cli",
  edition: "CLI tutorial",
  eyebrow: "A Beginner’s Guide to HyperShell",
  heading: "Running Prompts from the CLI",
  intro: tutorialIntro,
  badges: [{ text: "CLI", color: "green", icon: "code" }],
  beforeYouBegin:
    "Keep a terminal open. Every command is copy-ready, and each page tells you what you should see before moving on. This tutorial connects to EnMaaS using Claude and assumes you are a Red Hat employee with access to Red Hat’s Jira instance.",
  outcomes: [
    "A reusable HyperShell gateway and workspace",
    "Profiles and providers for EnMaaS, GitHub, and Jira",
    "A reusable sandbox template for fast future runs",
    "A running agent sandbox and its work-summary.md result",
  ],
  previewTitle: "HyperShell CLI",
  preview: `$ hsctl create gateway \\
    --name work-summary

$ openshell sandbox create \\
    --template work-summary

✓ Prompt running in the cloud`,
  steps: tutorialSteps,
};
