import type { Tutorial } from "./tutorial";
import uiHypershellHome from "../screenshots/ui-hypershell-home.png";
import uiCreateGateway from "../screenshots/ui-create-gateway.png";
import uiGatewayInstallProgress from "../screenshots/ui-gatewayinstall-progress.png";
import uiCreateSandbox from "../screenshots/ui-create-sandbox.png";
import uiCreateTemplate from "../screenshots/ui-create-template.png";
import uiDownloadFile from "../screenshots/ui-download-file.png";
import uiFileUploadedList from "../screenshots/ui-file-uploaded-list.png";
import uiProviderList from "../screenshots/ui-provider-list.png";
import uiRunSkill from "../screenshots/ui-run-skill.png";
import uiSandboxStop from "../screenshots/ui-sandbox-stop.png";
import uiSandboxList from "../screenshots/ui-sandbox-list.png";
import uiTemplateList from "../screenshots/ui-template-list.png";
import uiTemplateMenu from "../screenshots/ui-template-menu.png";
import uiUploadFiles from "../screenshots/ui-upload-files.png";
import uiUploadProfile from "../screenshots/ui-upload-profile.png";

export const simpleUiTutorial: Tutorial = {
  slug: "ui",
  edition: "UI tutorial",
  eyebrow: "A Beginner’s Guide to HyperShell",
  heading: "Running Prompts in the Cloud",
  intro:
    "HyperShell gives long-running prompts a secure, disposable place to run in the cloud. In this browser-based walkthrough, you will set up a gateway, connect GitHub and Jira, and run a work-summary skill without installing the HyperShell CLI.",
  badges: [
    { text: "UI", color: "blue", icon: "screen" },
    { text: "Start here", color: "teal" },
  ],
  beforeYouBegin:
    "Use a modern browser and keep your EnMaaS key, GitHub personal access token, and Jira API token available in a safe place. This tutorial assumes you are a Red Hat employee with access to Red Hat’s Jira instance.",
  outcomes: [
    "A reusable HyperShell gateway and workspace",
    "Profiles and providers for EnMaaS, GitHub, and Jira",
    "A reusable sandbox template for fast future runs",
    "A running agent sandbox and its work-summary.md result",
  ],
  previewTitle: "HyperShell console",
  preview: `1. Create your gateway
2. Import connection profiles
3. Create a reusable template
4. Run the skill remotely

✓ work-summary.md ready to download`,
  steps: [
    {
      number: 1,
      slug: "gather-prerequisites",
      title: "Gather your prerequisites",
      summary: "Collect the access you need before you open HyperShell.",
      why: "Your sandbox will connect to outside systems on your behalf. Gathering the keys first keeps the rest of the tutorial calm and predictable.",
      blocks: [
        {
          kind: "paragraph",
          text: "In this tutorial, your sandbox will access several systems. Please download the following:",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "EnMaaS key",
              href: "https://source.redhat.com/departments/products_and_global_engineering/workload_management/enmaas",
              detail: "for the AI model",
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
              text: "Download each YAML profile to your computer",
              children: [
                {
                  text: "EnMaaS profile",
                  href: "https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/profiles/enmaas.yaml",
                },
                {
                  text: "GitHub profile",
                  href: "https://raw.githubusercontent.com/ai-openshell/openshell/refs/heads/main/providers/github.yaml",
                },
                {
                  text: "Jira profile",
                  href: "https://raw.githubusercontent.com/kdoberst/hypershell-config-files/refs/heads/main/profiles/jira.yaml",
                },
              ],
            },
          ],
        },
      ],
      expectedResult: "You have the three access tokens ready in a safe place.",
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
      slug: "create-your-gateway",
      title: "Create your gateway",
      summary: "Create the reusable home base for your workspaces.",
      why: "A gateway owns your workspaces, profiles, providers, templates, and sandboxes. Creating it first gives everything else a stable place to live.",
      blocks: [
        {
          kind: "paragraph",
          text: "From the HyperShell home page, create the gateway that will own everything you make in this tutorial.",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "Navigate to HyperShell.",
              href: "https://hypershell.app",
            },
            { text: "Click on the **Create a gateway** button." },
            {
              text: "Enter a name you will recognize later, such as tutorial-gateway.",
            },
            {
              text: "Keep the default cloud and settings selected. They are recommended for general-purpose workloads.",
            },
            { text: "Click on the **Provision gateway** button." },
            { text: "Wait for provisioning to finish." },
          ],
        },
      ],
      expectedResult:
        "HyperShell shows your new gateway, and Open gateway console is available.",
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
      slug: "import-profiles",
      title: "Import profiles",
      summary: "Add connection blueprints for EnMaaS, GitHub, and Jira.",
      why: "Profiles define which external systems a sandbox can reach. They are generic and never contain your secret tokens.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create 3 profiles that help future sandboxes know how to connect to outside systems.",
        },
        {
          kind: "bullets",
          items: [
            "Click on the **Open gateway console** button to open the OpenShell console.",
            "Click on the **default** workspace.",
            "Go to the **Profiles** tab.",
            "Click the **Import from files** button.",
            "Select all three YAML files you downloaded in the first step.",
            "Click **Import 3 profiles**.",
          ],
        },
      ],
      expectedResult:
        "The Profiles tab shows the EnMaaS, GitHub, and Jira profiles.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The Profiles tab shows the EnMaaS, GitHub, and Jira profiles.",
        },
        {
          kind: "screenshot",
          src: uiProviderList,
          caption: "Provider list showing the three secure providers",
        },
      ],
      screenshots: [
        {
          src: uiUploadProfile,
          caption: "Profiles list showing all three imported profiles",
        },
      ],
    },
    {
      number: 4,
      slug: "create-providers",
      title: "Create providers",
      summary: "Store your three access tokens as secure providers.",
      why: "Providers keep credentials out of profiles and prompts while making them available to the sandbox.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create 3 providers that will hold secrets the sandbox will need.",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "Click on the **Profiles** tab.",
            },
            {
              text: "Click on the **Add provider** button.",
              children: [
                { text: "Set the name to **enmaas**." },
                { text: "For type, choose **EnMaaS for Claude**." },
                { text: "For **api_key**, paste your EnMaaS key." },
              ],
            },
            {
              text: "Click on the **Add provider** button.",
              children: [
                { text: "Set the name to **github**." },
                { text: "For type, choose **GitHub**." },
                { text: "For **api_token**, paste your GitHub token." },
                { text: "Keep the stored name as **GITHUB_TOKEN**." },
              ],
            },
            {
              text: "Click on the **Add provider** button.",
              children: [
                { text: "Set the name to **jira**." },
                { text: "For type, choose **Jira Cloud**." },
                { text: "For **api_token**, paste your Jira token." },
              ],
            },
          ],
        },
      ],
      expectedResult:
        "The Providers tab shows enmaas, github, and jira without exposing their token values.",
      screenshots: [
        {
          src: uiProviderList,
          caption: "Provider list showing the three secure providers",
        },
      ],
    },
    {
      number: 5,
      slug: "create-sandbox-template",
      title: "Create a sandbox template",
      summary: "Save a reusable setup for future sandboxes.",
      why: "A template keeps your image, environment settings, and provider attachments ready so your next sandbox starts faster.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a reusable template that gives future sandboxes the same image and environment settings.",
        },
        {
          kind: "paragraph",
          text: "The image is the container image that defines the software installed in every sandbox created from this template. The runtime image below includes the HyperShell agent and its dependencies.",
        },
        {
          kind: "code",
          title: "Runtime image",
          code: "quay.io/redhat-services-prod/hcm-eng-prod-tenant/hypershell-main/hypershell-agent-runtime-main",
        },
        {
          kind: "paragraph",
          text: "Environment variables are settings injected into the sandbox when it starts. They tell the agent which model to use and where to reach EnMaaS and Jira; your secret tokens remain in the attached providers.",
        },
        {
          kind: "code",
          title: "Environment variables",
          code: "JIRA_EMAIL=<you>@redhat.com,\nANTHROPIC_BASE_URL=https://api.enmaas.devshift.net,\nCLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1,\nANTHROPIC_DEFAULT_MODEL=rits/zai-org/glm-5-3,\nJIRA_SITE_URL=https://redhat.atlassian.net,\nJIRA_BASE_URL=https://redhat.atlassian.net,\nCLAUDE_CODE_SIMPLE=1",
        },
        {
          kind: "bullets",
          items: [
            "Go to the **Template** tab and click **Create template**.",
            "Give the template a friendly name.",
            "In the **Image** field, paste the runtime image above.",
            "In the **Environment variables** field, paste the comma-separated values above, replacing <you> with your Red Hat email address.",
            "Click **Create**.",
          ],
        },
      ],
      expectedResult:
        "The template appears in the Template tab with the runtime image and environment settings.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The template appears in the Template tab with the runtime image and environment settings.",
        },
        {
          kind: "screenshot",
          src: uiTemplateList,
          caption: "Template list showing the reusable sandbox template",
        },
      ],
      screenshots: [
        {
          src: uiCreateTemplate,
          caption: "Template form with runtime image and environment values",
        },
      ],
    },
    {
      number: 6,
      slug: "create-sandbox",
      title: "Spin up your sandbox",
      summary: "Start an isolated workspace from your template.",
      why: "The sandbox is where the agent runs. It starts with your selected providers and locked-down network access.",
      blocks: [
        {
          kind: "paragraph",
          text: "Create a sandbox from your template so the agent has an isolated place to run.",
        },
        {
          kind: "bullets",
          items: [
            "From the **Templates** tab, open the vertical **three-dot** menu for your template.",
            "Choose **Create sandbox**.",
            "Keep **Security policy** set to **Locked down**.",
            "Select the **enmaas**, **github**, and **jira** providers.",
            "Click **Create**.",
          ],
        },
      ],
      expectedResult:
        "The sandbox appears in the Sandboxes list and reaches a running or ready state.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "Wait until your sandbox reaches a ready status before continuing.",
        },
        {
          kind: "screenshot",
          src: uiSandboxList,
          caption: "Sandbox list showing the sandbox in ready status",
        },
      ],
      screenshots: [
        {
          src: uiTemplateMenu,
          caption: "Template menu with the Create sandbox action",
        },
        {
          src: uiCreateSandbox,
          caption: "New sandbox created from the reusable template",
        },
      ],
    },
    {
      number: 7,
      slug: "upload-skill",
      title: "Upload the skill",
      summary: "Put the self-contained work-summary skill in the sandbox.",
      why: "The skill fetches GitHub and Jira items and writes the result to a predictable path inside the sandbox.",
      blocks: [
        {
          kind: "paragraph",
          text: "Upload the self-contained work-summary skill into the sandbox so the agent can use it later.",
        },
        {
          kind: "code",
          title: "Destination directory",
          code: "/sandbox/.claude/skills",
        },
        {
          kind: "linkedBullets",
          items: [
            {
              text: "Download and expand the work-summary skill archive",
              href: "https://github.com/kdoberst/hypershell-config-files/blob/main/sample-skills/work-summary.zip",
              detail:
                "so SKILL.md and jira_api.py are in a work-summary directory.",
            },
            { text: "Open your **sandbox** and go to the **Files** tab." },
            {
              text: "Change the destination directory to the path above.",
            },
            {
              text: "Click the **Select folder** button and navigate to the work-summary directory.",
            },
            { text: "Verify that there are now two files to upload." },
            { text: "Click on the **Upload 2 files** button." },
          ],
        },
      ],
      expectedResult:
        "The Files tab shows work-summary under /sandbox/.claude/skills.",
      beforeYouContinue: [
        {
          kind: "paragraph",
          text: "The Files tab shows work-summary under /sandbox/.claude/skills.",
        },
        {
          kind: "screenshot",
          src: uiFileUploadedList,
          caption: "File list showing the uploaded work-summary skill files",
        },
      ],
      screenshots: [
        {
          src: uiUploadFiles,
          caption: "Uploaded work-summary skill files",
        },
      ],
    },
    {
      number: 8,
      slug: "run-skill",
      title: "Run your skill",
      summary: "Start Claude in the sandbox and run the prompt.",
      why: "The model and skill execute inside the hosted sandbox, so your laptop remains free while the work runs.",
      blocks: [
        {
          kind: "paragraph",
          text: "Start Claude in the sandbox, confirm it can reach the model, and ask it to run the work-summary skill.",
        },
        {
          kind: "code",
          title: "Start Claude",
          code: "claude",
        },
        {
          kind: "code",
          title: "Test the agent",
          code: "hello",
        },
        {
          kind: "code",
          title: "Run the skill",
          code: "Run the work-summary skill.",
        },
        {
          kind: "bullets",
          items: [
            "Go to the sandbox **Terminal** tab.",
            "Type the **Start Claude** command above and press **Enter**.",
            "If Claude asks whether to use the API key, press **Enter** to select **No (recommended)**.",
            "Type the **Test the agent** command above and confirm the agent replies with the expected model name.",
            "Type the **Run the skill** command above.",
          ],
        },
        {
          kind: "callout",
          title: "Not running on your machine",
          text: "Now that the prompt is running, you can close the browser tab or walk away. It continues running in the hosted HyperShell sandbox.",
        },
      ],
      expectedResult:
        "Claude starts successfully and begins running the work-summary skill.",
      screenshots: [
        {
          src: uiRunSkill,
          caption: "Sandbox terminal running the work-summary skill",
        },
      ],
    },
    {
      number: 9,
      slug: "download-result",
      title: "Download your result",
      summary: "Bring the generated summary back to your computer.",
      why: "Sandboxes are disposable, so copy the result out before cleanup.",
      blocks: [
        {
          kind: "paragraph",
          text: "Download the generated work-summary.md file before the disposable sandbox is removed.",
        },
        {
          kind: "code",
          title: "Result file path",
          code: "/sandbox/output/work-summary.md",
        },
        {
          kind: "bullets",
          items: [
            "Open your **sandbox** and go to the **Files** tab.",
            "Scroll to **Download a file or a directory**.",
            "Paste the result file path above into the file path field.",
            "Click **Download**.",
          ],
        },
      ],
      expectedResult:
        "Your computer downloads work-summary.md, and opening it shows your summarized GitHub and Jira work.",
      verification: {
        title: "Expected Markdown result",
        output:
          "# Work Summary\n\n## GitHub pull requests\n| PR | Repository | Status | Updated | Notes |\n|---|---|---|---|---|\n\n## GitHub issues\n| Issue | Repository | Labels | Updated |\n|---|---|---|---|\n\n## Jira items\n| Issue | Summary | Status | Priority | Updated |\n|---|---|---|---|---|",
        note: "Your rows and dates will differ. Open work-summary.md to review your summarized work.",
      },
      screenshots: [
        {
          src: uiDownloadFile,
          caption: "File download field pointing to work-summary.md",
        },
      ],
    },
    {
      number: 10,
      slug: "clean-up",
      title: "Clean up",
      summary: "Delete the disposable sandbox and keep the reusable pieces.",
      why: "Sandboxes are intended to run a single prompt or script and then be deleted. Keeping the gateway, profiles, providers, and template makes your next run faster.",
      blocks: [
        {
          kind: "paragraph",
          text: "Delete the sandbox you used for this tutorial while keeping the reusable gateway, profiles, providers, and template.",
        },
        {
          kind: "bullets",
          items: [
            "Go to the **Sandboxes** tab.",
            "Find the sandbox you used to run the work-summary skill.",
            "Click **Delete**.",
            "Confirm the deletion if HyperShell asks you to confirm.",
          ],
        },
      ],
      expectedResult:
        "The sandbox list no longer includes the sandbox you deleted. The gateway, profiles, providers, and template remain available for future runs.",
      screenshots: [
        {
          src: uiSandboxStop,
          caption: "Sandbox list with the Delete action",
        },
      ],
    },
  ],
};
