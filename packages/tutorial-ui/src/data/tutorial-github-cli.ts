import type { Tutorial } from "./tutorial";

export const githubCliTutorial: Tutorial = {
  slug: "github-cli",
  edition: "GitHub Actions CLI tutorial",
  eyebrow: "A Beginner’s Guide to HyperShell",
  heading: "Running a Prompt from GitHub Actions with the CLI",
  intro:
    "Use the HyperShell, OpenShell, and GitHub CLIs to create a service account, configure a reusable sandbox template, and run a prompt from GitHub Actions without opening the HyperShell UI.",
  badges: [
    { text: "CLI", color: "green", icon: "code" },
    { text: "GitHub", color: "purple", icon: "github" },
  ],
  beforeYouBegin:
    "Install hsctl, openshell, jq, and the GitHub CLI. Keep your EnMaaS key and GitHub personal access token available in a safe place.",
  outcomes: [
    "A HyperShell gateway and workspace",
    "A service account for GitHub Actions",
    "EnMaaS and GitHub providers",
    "A reusable sandbox template",
    "A GitHub Actions workflow that runs and cleans up a sandbox",
  ],
  previewTitle: "GitHub CLI",
  preview: `$ gh workflow run hypershell-agent.yml

$ gh run watch --exit-status

✓ Fresh HyperShell sandbox
✓ Prompt completed
✓ Sandbox deleted`,
  steps: [
    {
      number: 1,
      slug: "gather-prerequisites",
      title: "Gather your prerequisites",
      summary: "Install the CLIs and collect the required credentials.",
      why: "The walkthrough automates HyperShell setup and GitHub Actions entirely from the command line.",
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
              detail: "for repository access",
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
              detail: "to get gateway IDs and service-account values",
            },
            {
              text: "GitHub CLI (gh)",
              href: "https://cli.github.com/",
              detail: "to configure secrets and run the workflow",
            },
          ],
        },
      ],
      expectedResult:
        "This verify command prints out a version for the tools needed: hsctl, openshell, jq, and gh. In addition, ensure that both credentials are ready in a safe place.",
      verification: {
        command:
          "printf 'hsctl: '; hsctl version; printf 'openshell: '; openshell --version; printf 'jq: '; jq --version; printf 'gh: '; gh --version",
        output:
          "hsctl: 0.1.0\nopenshell: openshell 0.1.7\njq: jq-1.7.1-apple\ngh: gh version 2.83.1 (2026-11-17)\nhttps://github.com/cli/cli/releases/tag/v2.83.1",
        note: "Your exact versions may differ from this example. As long as the command prints one version for each tool, your setup is ready.",
      },
    },
    {
      number: 2,
      slug: "log-in-to-hypershell",
      title: "Log in to HyperShell",
      summary: "Authenticate hsctl to the control plane.",
      why: "You log in to hsctl so it can create the gateway and service account used by automation.",
      blocks: [
        {
          kind: "paragraph",
          text: "Connect hsctl to HyperShell so it can create your automation resources.",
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
      slug: "create-gateway",
      title: "Create your gateway",
      summary: "Create a gateway for GitHub automation resources.",
      why: "A gateway owns the resources for your automation. Think of a workspace as a folder inside the gateway: it can hold its own permissions, providers, templates, and sandboxes. Separating automation into a workspace gives it its own security boundary.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a gateway and set the workspace name for GitHub automation.",
        },
        {
          kind: "code",
          title: "Set your gateway and workspace names",
          description:
            "Use lowercase letters, numbers, and hyphens for both names, and begin and end each name with a letter or number. Keep the workspace name to 19 characters or fewer. The default workspace is named default and is used automatically when you do not specify a workspace.",
          code: "GATEWAY_NAME=github-cli\nWORKSPACE=default",
        },
        {
          kind: "paragraph",
          text: "If you choose a workspace other than default, you will create it in the next step after OpenShell connects to the gateway.",
        },
        {
          kind: "code",
          title: "Create the gateway",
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
        output: "NAME       ID\ngithub-cli  3MntjWCws14jg1YwVjHcZxR68cp",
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
          text: "Connect OpenShell to your gateway and create the workspace if it is not the default.",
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
            "# 1. Log in to the gateway\nopenshell gateway add \\\n  --name github-cli \\\n  --oidc-issuer https://keycloak.hyp2.infra.hypershell.app/realms/hypershell \\\n  --oidc-client-id aa11aa22aa33aa44aa55aa66aa \\\n  --oidc-audience bb11bb22bb33bb44bb55bb66bb \\\n  gw-openshell-0011223344556677.hyp2-spoke1.infra.hypershell.app:443",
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
          "NAME        ENDPOINT                                                                    TYPE    SOURCE  AUTH\n* github-cli  https://gw-openshell-0011223344556677.hyp2-spoke1.infra.hypershell.app:443  remote  user    oidc",
        note: "Your endpoint will be different from this example. The asterisk marks the active gateway.",
      },
    },
    {
      number: 5,
      slug: "create-service-account",
      title: "Create a service account",
      summary: "Create an automation identity for GitHub Actions.",
      why: "The workflow can authenticate without your personal HyperShell login.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a service account and extract the connection values GitHub Actions will need.",
        },
        {
          kind: "code",
          title: "Create the service account",
          code: 'hsctl create serviceAccount \\\n  --gateway-id "$GATEWAY_ID" \\\n  --name github-actions \\\n  --output-file service-account.json',
        },
        {
          kind: "code",
          title: "Extract the service-account values",
          code: "SERVICE_ACCOUNT_SUBJECT=\"$(jq -r '.subject' service-account.json)\"\nGATEWAY_URL=\"$(jq -r '.credential.gateway_endpoint' service-account.json)\"\nOIDC_ISSUER=\"$(jq -r '.credential.issuer' service-account.json)\"\nOIDC_CLIENT_ID=\"$(jq -r '.credential.client_id' service-account.json)\"\nOIDC_AUDIENCE=\"$(jq -r '.credential.audience' service-account.json)\"\nOPENSHELL_OIDC_CLIENT_SECRET=\"$(jq -r '.credential.client_secret' service-account.json)\"",
        },
        {
          kind: "callout",
          title: "Protect the credentials",
          text: "service-account.json contains a client secret. Treat it like a password and do not commit it.",
        },
      ],
      expectedResult:
        "service-account.json exists and all six shell variables are set.",
      verification: {
        title: "Check the service-account file",
        command:
          "jq -e '(.subject | length > 0) and (.credential.gateway_endpoint | length > 0) and (.credential.issuer | length > 0) and (.credential.client_id | length > 0) and (.credential.audience | length > 0) and (.credential.client_secret | length > 0)' service-account.json",
        output: "true",
        note: "This command checks that the required values exist without printing the client secret.",
      },
    },
    {
      number: 6,
      slug: "add-service-account-to-workspace",
      title: "Add the service account to your workspace",
      summary: "Grant the automation identity workspace access.",
      why: "The service account must be a member before it can create sandboxes.",
      blocks: [
        {
          kind: "paragraph",
          text: "Grant the service account access to your automation workspace.",
        },
        {
          kind: "code",
          title: "Add the workspace member",
          code: 'openshell -g "$GATEWAY_NAME" workspace member add \\\n  --workspace "$WORKSPACE" \\\n  --subject "$SERVICE_ACCOUNT_SUBJECT" \\\n  --role user',
        },
      ],
      expectedResult:
        "The command completes and the service account can access the workspace.",
      verification: {
        title: "View workspace members",
        command:
          'openshell -g "$GATEWAY_NAME" workspace member list --workspace "$WORKSPACE" -o json | jq -r \'.members[].principal_subject\'',
        output: "your-user-subject\noidc-subject-for-github-actions",
        note: "Your subjects will be different. Confirm that the subject stored in $SERVICE_ACCOUNT_SUBJECT appears.",
      },
    },
    {
      number: 7,
      slug: "import-profiles",
      title: "Import profiles",
      summary: "Import EnMaaS and GitHub network blueprints.",
      why: "Profiles define which external systems the sandbox can reach.",
      blocks: [
        {
          kind: "paragraph",
          text: "Import the EnMaaS and GitHub profiles that the automation sandbox needs.",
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
      ],
      expectedResult: "The profile list shows EnMaaS and GitHub.",
      verification: {
        title: "View imported profiles",
        command:
          'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" profile list --names',
        output: "enmaas-claude\ngithub",
        note: "Your list may include additional profiles. Confirm that enmaas-claude and github are present.",
      },
    },
    {
      number: 8,
      slug: "create-providers",
      title: "Create providers",
      summary: "Store the model and repository credentials in HyperShell.",
      why: "Providers keep secrets out of GitHub Actions and your repository.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create providers that securely hold your EnMaaS and GitHub credentials.",
        },
        {
          kind: "code",
          title: "Export your secrets",
          code: 'export ANTHROPIC_API_KEY="<your-enmaas-key>"\nexport GITHUB_TOKEN="<your-github-token>"',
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
          kind: "callout",
          title: "Configuration is set at sandbox creation",
          text: "Profiles and providers are sent into the sandbox when it is created. If you change a profile or provider later, create a new sandbox to use the updated configuration.",
        },
      ],
      expectedResult:
        "The provider list includes the EnMaaS and GitHub providers. They stay in your workspace for future sandboxes.",
      verification: {
        title: "View created providers",
        command:
          'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" provider list --names',
        output: "enmaas-claude\ngithub",
        note: "Your list may include additional providers. Confirm that enmaas-claude and github are present.",
      },
    },
    {
      number: 9,
      slug: "create-template",
      title: "Create a sandbox template",
      summary: "Save the runtime image and environment for automation.",
      why: "The workflow can create consistent sandboxes from the template.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a reusable template for the automation sandbox.",
        },
        {
          kind: "code",
          title: "Set the template name",
          code: "TEMPLATE_NAME=github-agent",
        },
        {
          kind: "code",
          title: "Create the template",
          code: 'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox template create "$TEMPLATE_NAME" \\\n  --image quay.io/redhat-services-prod/hcm-eng-prod-tenant/hypershell-main/hypershell-agent-runtime-main \\\n  --env ANTHROPIC_BASE_URL=https://api.enmaas.devshift.net \\\n  --env ANTHROPIC_DEFAULT_MODEL=rits/zai-org/glm-5-3 \\\n  --env CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1 \\\n  --env CLAUDE_CODE_SIMPLE=1',
        },
      ],
      expectedResult: "The github-agent template is created successfully.",
      verification: {
        title: "View sandbox templates",
        command:
          'openshell -g "$GATEWAY_NAME" --workspace "$WORKSPACE" sandbox template list --names',
        output: "github-agent",
        note: "Your list may include additional templates. Confirm that github-agent is present.",
      },
    },
    {
      number: 10,
      slug: "add-automation-script",
      title: "Add the automation script",
      summary: "Add the sandbox lifecycle script to your repository.",
      why: "The script creates a sandbox, runs the prompt, downloads the result, and cleans up.",
      blocks: [
        {
          kind: "paragraph",
          text: "The run-agent.sh script connects GitHub Actions to your gateway, creates a fresh sandbox, clones the configured repository, runs the prompt with Claude, writes /sandbox/output/result.md, downloads the output, and deletes the sandbox when it finishes.",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "View the run-agent.sh script",
              href: "https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/.hypershell/run-agent.sh",
              detail:
                "to see the full sandbox lifecycle and modify the prompt for your repository.",
            },
          ],
        },
        {
          kind: "code",
          title: "Automation script path",
          code: ".hypershell/run-agent.sh",
        },
        {
          kind: "code",
          title: "Make the script executable",
          code: "chmod +x .hypershell/run-agent.sh",
        },
      ],
      expectedResult:
        "The repository contains an executable automation script.",
      verification: {
        title: "Check the automation script",
        command:
          'test -x .hypershell/run-agent.sh && echo "run-agent.sh is executable"',
        output: "run-agent.sh is executable",
      },
    },
    {
      number: 11,
      slug: "add-workflow",
      title: "Add the GitHub Actions workflow",
      summary: "Add a manually triggered HyperShell agent workflow.",
      why: "The workflow connects GitHub Actions to HyperShell and uploads the result.",
      blocks: [
        {
          kind: "paragraph",
          text: "The workflow installs the OpenShell CLI, runs the automation script, and uploads the generated output as an artifact.",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "View the hypershell-agent.yml workflow",
              href: "https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/.github/workflows/hypershell-agent.yml",
              detail:
                "to see the trigger, environment variables, and artifact upload.",
            },
          ],
        },
        {
          kind: "code",
          title: "Workflow path",
          code: ".github/workflows/hypershell-agent.yml",
        },
      ],
      expectedResult:
        "The HyperShell agent workflow appears in GitHub Actions.",
      verification: {
        title: "Check the workflow file",
        command:
          'test -f .github/workflows/hypershell-agent.yml && echo "hypershell-agent.yml is present"',
        output: "hypershell-agent.yml is present",
        note: "Commit and push the workflow before GitHub Actions can discover it.",
      },
    },
    {
      number: 12,
      slug: "add-actions-secrets",
      title: "Add your GitHub Actions secrets",
      summary: "Configure the five service-account connection secrets.",
      why: "GitHub Actions needs the service-account values, but not the EnMaaS or GitHub provider tokens.",
      blocks: [
        {
          kind: "paragraph",
          text: "Store the five service-account connection values as GitHub Actions secrets.",
        },
        {
          kind: "code",
          title: "Set repository secrets",
          code: 'gh secret set OPENSHELL_OIDC_CLIENT_ID --body "$OIDC_CLIENT_ID"\ngh secret set OPENSHELL_OIDC_CLIENT_SECRET --body "$OPENSHELL_OIDC_CLIENT_SECRET"\ngh secret set OIDC_ISSUER --body "$OIDC_ISSUER"\ngh secret set OIDC_AUDIENCE --body "$OIDC_AUDIENCE"\ngh secret set GATEWAY_URL --body "$GATEWAY_URL"',
        },
      ],
      expectedResult: "All five GitHub Actions secrets are configured.",
      verification: {
        title: "View GitHub Actions secrets",
        command: "gh secret list --json name --jq '.[].name'",
        output:
          "OPENSHELL_OIDC_CLIENT_ID\nOPENSHELL_OIDC_CLIENT_SECRET\nOIDC_ISSUER\nOIDC_AUDIENCE\nGATEWAY_URL",
        note: "GitHub does not print secret values. This check confirms that all five names exist.",
      },
    },
    {
      number: 13,
      slug: "run-workflow",
      title: "Run your workflow",
      summary: "Trigger and watch the GitHub Actions run.",
      why: "GitHub Actions creates a fresh sandbox, runs the prompt, and deletes the sandbox afterward.",
      blocks: [
        {
          kind: "paragraph",
          text: "Trigger the workflow and wait for the HyperShell agent run to finish.",
        },
        {
          kind: "code",
          title: "Trigger the workflow",
          code: "gh workflow run hypershell-agent.yml --ref main",
        },
        {
          kind: "code",
          title: "Capture the run ID",
          code: "RUN_ID=\"$(gh run list --workflow hypershell-agent.yml --limit 1 --json databaseId --jq '.[0].databaseId')\"",
        },
        {
          kind: "code",
          title: "Watch the run",
          code: 'gh run watch "$RUN_ID" --exit-status',
        },
        {
          kind: "callout",
          title: "Not running on your machine",
          text: "Once the workflow starts, GitHub Actions and HyperShell handle the run. You can close your terminal and check the result later.",
        },
      ],
      expectedResult: "The workflow finishes successfully.",
      verification: {
        title: "View the workflow result",
        command: 'gh run view "$RUN_ID" --json status,conclusion',
        output: '{"status":"completed","conclusion":"success"}',
        note: "If the run is still in progress, status may be queued or in_progress. Wait for gh run watch to finish before checking the artifact.",
      },
    },
    {
      number: 14,
      slug: "retrieve-result",
      title: "Retrieve your result",
      summary: "Download and open the workflow artifact.",
      why: "The result remains available after the disposable sandbox is deleted.",
      blocks: [
        {
          kind: "paragraph",
          text: "Download the workflow artifact and open the generated result.",
        },
        {
          kind: "code",
          title: "Download the artifact",
          code: 'gh run download "$RUN_ID" --name agent-output --dir ./output',
        },
        {
          kind: "code",
          title: "Open the result",
          code: "open ./output/result.md",
          description: "On Linux, use xdg-open instead of open.",
        },
      ],
      expectedResult: "result.md opens and contains the generated output.",
      verification: {
        title: "Expected Markdown result",
        output:
          "# Repository Summary\n\n## What it does\nThis repository provides...\n\n## How it is organized\nThe repository is organized into...\n\n## Getting started\nTo get started, read...",
        note: "Your result depends on your repository and prompt. Open result.md and confirm that it contains a useful summary.",
      },
    },
  ],
};
