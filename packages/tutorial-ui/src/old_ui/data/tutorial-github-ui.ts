import type { Tutorial } from "./tutorial";
import uiActionGetArtifact from "../screenshots/ui-action-get-artifact.png";
import uiAddGhSecrets from "../screenshots/ui-add-gh-secrets.png";
import uiAddMember from "../screenshots/ui-add-member.png";
import uiCreateGateway from "../screenshots/ui-create-gateway.png";
import uiCreateServiceAccount from "../screenshots/ui-create-service-account.png";
import uiCreateTemplateGhActions from "../screenshots/ui-create-template-gh-actions.png";
import uiGatewayInstallProgress from "../screenshots/ui-gatewayinstall-progress.png";
import uiHypershellHome from "../screenshots/ui-hypershell-home.png";
import uiServiceAccountOidc from "../screenshots/ui-service-account-oidc.png";
import uiServiceAccountSecret from "../screenshots/ui-service-account-secret.png";
import uiStartAction from "../screenshots/ui-start-action.png";
import uiUploadProfileGhActions from "../screenshots/ui-upload-profile-gh-actions.png";

export const githubUiTutorial: Tutorial = {
  slug: "github-ui",
  edition: "GitHub Actions UI tutorial",
  eyebrow: "A Beginner’s Guide to HyperShell",
  heading: "Running a Prompt from GitHub Actions",
  intro:
    "Use GitHub Actions to create a HyperShell sandbox, run a prompt against your repository, download the result, and clean the sandbox up automatically. Most setup happens in the HyperShell UI; your repository only needs an automation script and a workflow.",
  badges: [
    { text: "UI", color: "blue", icon: "screen" },
    { text: "GitHub", color: "purple", icon: "github" },
  ],
  beforeYouBegin:
    "Use a GitHub repository where you can add Actions secrets. Keep your EnMaaS key and GitHub personal access token available in a safe place.",
  outcomes: [
    "A reusable HyperShell gateway and workspace",
    "A service account for GitHub Actions",
    "EnMaaS and GitHub providers",
    "A reusable sandbox template",
    "A GitHub Actions workflow that runs and cleans up a sandbox",
  ],
  previewTitle: "GitHub Actions",
  preview: `on:
  workflow_dispatch:

jobs:
  run-agent:
    runs-on: ubuntu-latest

✓ Fresh HyperShell sandbox
✓ Prompt completed
✓ Sandbox deleted`,
  steps: [
    {
      number: 1,
      slug: "gather-prerequisites",
      title: "Gather your prerequisites",
      summary: "Collect repository access and the credentials you will store.",
      why: "HyperShell providers keep model and repository credentials out of your GitHub repository.",
      blocks: [
        {
          kind: "paragraph",
          text: "Gather the credentials you will store and choose the GitHub repository that will run the workflow.",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "EnMaaS key",
              href: "https://source.redhat.com/departments/products_and_global_engineering/workload_management/enmaas",
            },
            {
              text: "GitHub personal access token",
              href: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens",
            },
            {
              text: "GitHub",
              href: "https://github.com",
              detail: "choose a repository where you can add Actions secrets",
            },
          ],
        },
      ],
      expectedResult: "You have the credentials and repository access ready.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "Navigate to HyperShell in your browser:",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "HyperShell app",
              href: "https://hypershell.app",
            },
          ],
        },
        {
          kind: "screenshot",
          src: uiHypershellHome,
          caption: "HyperShell home page",
        },
      ],
    },
    {
      number: 2,
      slug: "create-gateway",
      title: "Create your gateway",
      summary: "Create the home base for automation resources.",
      why: "The gateway owns the workspace, service account, providers, template, and sandboxes used by the workflow.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create the gateway that will own your GitHub automation resources.",
        },
        {
          kind: "code",
          title: "Gateway name",
          code: "github-automation",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "Navigate to HyperShell.",
              href: "https://hypershell.app",
            },
            { text: "Click **Create a Gateway**." },
            { text: "Paste the gateway name above." },
            { text: "Leave the default settings unchanged." },
            { text: "Click **Provision gateway**." },
          ],
        },
      ],
      expectedResult: "HyperShell shows your new gateway.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "Wait for all of the provision steps to complete.",
        },
        {
          kind: "screenshot",
          src: uiGatewayInstallProgress,
          caption: "Gateway installation progress",
        },
      ],
      screenshots: [
        {
          src: uiCreateGateway,
          caption: "HyperShell gateway creation form",
        },
      ],
    },
    {
      number: 3,
      slug: "create-service-account",
      title: "Create a service account",
      summary: "Give GitHub Actions its own HyperShell identity.",
      why: "A service account avoids using your personal login for automation.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a dedicated service account for GitHub Actions and save its connection values.",
        },
        {
          kind: "code",
          title: "Service account name",
          code: "github-actions",
        },
        {
          kind: "bullets",
          items: [
            "Open your **gateway**.",
            "Go to **Service accounts**.",
            "Click **Create service account**.",
            "Paste the service account name above.",
            "Click **Create**.",
          ],
        },
        {
          kind: "screenshot",
          src: uiCreateServiceAccount,
          caption: "Service account creation form",
        },
        {
          kind: "paragraph",
          text: "Do not close the **Set up** modal yet. The values GitHub Actions needs are shown only while it is open.",
        },
        {
          kind: "paragraph",
          text: "Expand **Use with the OpenShell CLI** and save all six values below.",
        },
        {
          kind: "bullets",
          items: [
            "Service account subject",
            "Gateway URL",
            "OIDC issuer",
            "OIDC client ID",
            "OIDC audience",
            "OIDC client secret",
          ],
        },
      ],
      expectedResult:
        "You have all six service-account values saved in a safe place.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "Confirm that you saved these exact values:",
        },
        {
          kind: "bullets",
          items: [
            "Service account subject",
            "Gateway URL",
            "OIDC issuer",
            "OIDC client ID",
            "OIDC audience",
            "OIDC client secret",
          ],
        },
        {
          kind: "screenshot",
          src: uiServiceAccountSecret,
          caption: "Service account client ID and client secret",
        },
        {
          kind: "screenshot",
          src: uiServiceAccountOidc,
          caption: "Service account OIDC and gateway connection values",
        },
        {
          kind: "callout",
          title: "Protect the client secret",
          text: "Treat the service account client secret like a password. Do not put it in your repository.",
          variant: "warning",
        },
      ],
    },
    {
      number: 4,
      slug: "add-service-account-to-workspace",
      title: "Add the service account to your workspace",
      summary: "Give the automation identity workspace access.",
      why: "The service account must be a workspace member before it can create sandboxes.",
      blocks: [
        {
          kind: "paragraph",
          text: "Add the service account to the workspace so GitHub Actions can create sandboxes.",
        },
        {
          kind: "bullets",
          items: [
            "Open your **gateway** and select the **default** workspace.",
            "Go to the **Members** tab.",
            "Click **Add member**.",
            "Paste the service account subject.",
            "Choose the **User** role and click **Add**.",
          ],
        },
      ],
      expectedResult: "The service account appears as a workspace member.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The service account appears as a workspace member.",
        },
        {
          kind: "screenshot",
          src: uiAddMember,
          caption: "Workspace member list with the service account",
        },
      ],
    },
    {
      number: 5,
      slug: "import-profiles",
      title: "Import profiles",
      summary: "Add EnMaaS and GitHub connection blueprints.",
      why: "Profiles define the network access the sandbox needs without storing secrets.",
      blocks: [
        {
          kind: "paragraph",
          text: "Import the EnMaaS and GitHub profiles into your workspace.",
        },
        {
          kind: "code",
          title: "Profile locations",
          code: "https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/profiles/enmaas.yaml\nhttps://raw.githubusercontent.com/ai-openshell/openshell/refs/heads/main/providers/github.yaml",
        },
        {
          kind: "bullets",
          items: [
            "Open the **gateway console** and select the **default** workspace.",
            "Go to the **Profiles** tab.",
            "Click **Import from files**.",
            "Import both YAML files.",
          ],
        },
      ],
      expectedResult: "The Profiles tab shows EnMaaS and GitHub.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The Profiles tab shows EnMaaS and GitHub.",
        },
        {
          kind: "screenshot",
          src: uiUploadProfileGhActions,
          caption: "Imported EnMaaS and GitHub profiles",
        },
      ],
    },
    {
      number: 6,
      slug: "create-providers",
      title: "Create providers",
      summary: "Store the EnMaaS key and GitHub token securely.",
      why: "Providers let the sandbox use credentials without exposing them to GitHub Actions.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create providers that securely hold your EnMaaS and GitHub credentials.",
        },
        {
          kind: "code",
          title: "Provider names",
          code: "enmaas\ngithub",
        },
        {
          kind: "bullets",
          items: [
            "Create an EnMaaS provider named **enmaas** and paste the key into **api_key**.",
            "Create a GitHub provider named **github**, paste the token into **api_token**, and keep the stored name as **GITHUB_TOKEN**.",
          ],
        },
      ],
      expectedResult: "The Providers tab shows enmaas and github.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The Providers tab shows enmaas and github.",
        },
        {
          kind: "screenshot",
          src: uiUploadProfileGhActions,
          caption: "EnMaaS and GitHub providers",
        },
      ],
    },
    {
      number: 7,
      slug: "create-template",
      title: "Create a sandbox template",
      summary: "Save the runtime image and environment for automation runs.",
      why: "The template lets every workflow run start from the same tested setup.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a reusable sandbox template for GitHub automation runs.",
        },
        {
          kind: "code",
          title: "Template name",
          code: "github-agent",
        },
        {
          kind: "bullets",
          items: [
            "Go to the **Templates** tab and click **Create template**.",
            "Name it **github-agent**.",
            "Set the image to the HyperShell agent runtime image below.",
            "Add the environment values below.",
            "Click **Create**.",
          ],
        },
        {
          kind: "code",
          title: "Runtime image",
          code: "quay.io/redhat-services-prod/hcm-eng-prod-tenant/hypershell-main/hypershell-agent-runtime-main",
        },
        {
          kind: "code",
          title: "Environment variables",
          code: "ANTHROPIC_BASE_URL=https://api.enmaas.devshift.net\nANTHROPIC_DEFAULT_MODEL=rits/zai-org/glm-5-3\nCLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1\nCLAUDE_CODE_SIMPLE=1",
        },
      ],
      expectedResult: "The github-agent template appears in the Templates tab.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The github-agent template appears in the Templates tab.",
        },
        {
          kind: "screenshot",
          src: uiCreateTemplateGhActions,
          caption: "GitHub automation sandbox template",
        },
      ],
    },
    {
      number: 8,
      slug: "add-automation-script",
      title: "Add the automation script",
      summary: "Put the sandbox lifecycle script in your repository.",
      why: "The script authenticates, creates a sandbox, runs the prompt, downloads the result, and deletes the sandbox.",
      blocks: [
        {
          kind: "paragraph",
          text: "Save the sample run-agent.sh script as .hypershell/run-agent.sh in your repository, then modify its prompt and repository handling as needed.",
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
      screenshotCaption: "Repository file list showing run-agent.sh",
    },
    {
      number: 9,
      slug: "add-workflow",
      title: "Add the GitHub Actions workflow",
      summary: "Create the manually triggered HyperShell agent workflow.",
      why: "The workflow connects GitHub Actions to HyperShell and uploads the generated result.",
      blocks: [
        {
          kind: "paragraph",
          text: "Save the sample workflow as .github/workflows/hypershell-agent.yml in your repository.",
        },
        {
          kind: "code",
          title: "Workflow path",
          code: ".github/workflows/hypershell-agent.yml",
        },
        {
          kind: "paragraph",
          text: "The workflow runs only when manually triggered. After the basic flow works, you can add a schedule.",
        },
      ],
      expectedResult:
        "The HyperShell agent workflow appears in the Actions tab.",
      screenshotCaption: "Repository workflow file",
    },
    {
      number: 10,
      slug: "add-actions-secrets",
      title: "Add your GitHub Actions secrets",
      summary: "Store only the service-account connection values.",
      why: "GitHub Actions needs the service-account credentials, while HyperShell providers keep the model and repository tokens.",
      blocks: [
        {
          kind: "paragraph",
          text: "Add the five service-account connection values as GitHub Actions secrets.",
        },
        {
          kind: "code",
          title: "GitHub Actions secret names",
          code: "OPENSHELL_OIDC_CLIENT_ID\nOPENSHELL_OIDC_CLIENT_SECRET\nOIDC_ISSUER\nOIDC_AUDIENCE\nGATEWAY_URL",
        },
        {
          kind: "bullets",
          items: [
            "In your GitHub repository, go to **Settings**.",
            "Go to **Secrets and variables** and choose **Actions**.",
            "Click **New repository secret**.",
            "Add each secret name above with its service-account value.",
          ],
        },
      ],
      expectedResult:
        "All five repository secrets are configured for GitHub Actions.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "All five repository secrets are configured for GitHub Actions.",
        },
        {
          kind: "screenshot",
          src: uiAddGhSecrets,
          caption: "GitHub Actions secrets list",
        },
      ],
    },
    {
      number: 11,
      slug: "run-workflow",
      title: "Run your workflow",
      summary: "Start the HyperShell agent from GitHub Actions.",
      why: "GitHub Actions creates a fresh sandbox for the run and deletes it when the prompt finishes.",
      blocks: [
        {
          kind: "paragraph",
          text: "Start the HyperShell agent workflow and watch the run begin.",
        },
        {
          kind: "bullets",
          items: [
            "Go to your repository’s **Actions** tab.",
            "Select **HyperShell agent**.",
            "Click **Run workflow**.",
            "Choose the branch with your script and workflow.",
            "Click **Run workflow** again.",
          ],
        },
        {
          kind: "callout",
          title: "Not running on your machine",
          text: "Once the workflow starts, GitHub Actions and HyperShell handle the run. You can close the browser tab and check the result later.",
        },
      ],
      expectedResult:
        "The workflow run starts, creates a sandbox, runs the prompt, and deletes the sandbox afterward.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The workflow run starts, creates a sandbox, runs the prompt, and deletes the sandbox afterward.",
        },
        {
          kind: "screenshot",
          src: uiStartAction,
          caption: "Starting the GitHub Actions workflow",
        },
      ],
    },
    {
      number: 12,
      slug: "retrieve-result",
      title: "Retrieve your result",
      summary: "Download the generated artifact.",
      why: "The result is uploaded as an Actions artifact so it remains available after the disposable sandbox is deleted.",
      blocks: [
        {
          kind: "paragraph",
          text: "Download the generated artifact and open the result file.",
        },
        {
          kind: "code",
          title: "Artifact and result names",
          code: "agent-output\nresult.md",
        },
        {
          kind: "bullets",
          items: [
            "Open the completed **workflow run**.",
            "Scroll to **Artifacts**.",
            "Download **agent-output**.",
            "Open **result.md**.",
          ],
        },
      ],
      expectedResult:
        "The artifact downloads and result.md contains the generated output.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The artifact downloads and result.md contains the generated output.",
        },
        {
          kind: "screenshot",
          src: uiActionGetArtifact,
          caption: "Downloading the GitHub Actions artifact",
        },
      ],
    },
  ],
};
