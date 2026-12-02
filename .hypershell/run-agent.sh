#!/usr/bin/env bash
set -euo pipefail

: "${OPENSHELL_OIDC_CLIENT_SECRET:?Set OPENSHELL_OIDC_CLIENT_SECRET}"



# Variables - Change to fit your needs
gateway="github-actions"
workspace="default"
repo="openshift-online/hypershell"
sandbox="gh-$(date +%Y%m%d%H%M%S)"


# Add the gateway to the openshell CLI 
openshell gateway add \
  --name "$gateway" \
  --oidc-issuer "$OIDC_ISSUER" \
  --oidc-client-id "$OPENSHELL_OIDC_CLIENT_ID" \
  --oidc-audience "$OIDC_AUDIENCE" \
  "$GATEWAY_URL"

# Delete the sandbox when the script exits
cleanup() {
  openshell -g "$gateway" \
    --workspace "$workspace" \
    sandbox delete "$sandbox" || true
}
trap cleanup EXIT

# Create the sandbox
openshell -g "$gateway" \
  --workspace "$workspace" \
  sandbox create \
  --name "$sandbox" \
  --image quay.io/redhat-services-prod/hcm-eng-prod-tenant/hypershell-main/hypershell-agent-runtime-main \
  --env ANTHROPIC_BASE_URL=https://api.enmaas.devshift.net \
  --env ANTHROPIC_DEFAULT_MODEL=rits/zai-org/glm-5-3 \
  --env CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1 \
  --env CLAUDE_CODE_SIMPLE=1 \
  --provider "enmaas-claude" \
  --provider "github" \
  --no-auto-providers \
  --detach \
  -- sleep infinity

# Clone the repository inside the sandbox
openshell -g "$gateway" \
  --workspace "$workspace" \
  sandbox exec -n "$sandbox" \
  -- bash -lc 'mkdir -p /sandbox/output && cd /sandbox && gh repo clone '"$repo"' repo'

# Prompt Claude in the sandbox 
openshell -g "$gateway" \
  --workspace "$workspace" \
  sandbox exec -n "$sandbox" \
  -- bash -lc 'cd /sandbox/repo && claude -p "Write a concise summary of this repository. Focus on what it does, how it is organized, and how someone might get started." > /sandbox/output/result.md'


# Download the output from the sandbox so it is stored by the GitHub Actions runner
mkdir -p ./output

openshell -g "$gateway" \
  --workspace "$workspace" \
  sandbox download "$sandbox" \
  "/sandbox/output" \
  "./output"
