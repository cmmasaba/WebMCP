#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — Generic Cloud Run deploy script
#
# USAGE
#   ./deploy.sh <env> [<functionName>|all]
#
#   <env>            Required. Selects the runtime env-vars file:
#                      deploy/<env>.env.yaml
#
#   <functionName>   Optional. Name of the function to deploy (must be one of
#                    the names declared in FUNCTIONS). Defaults to the first
#                    entry in FUNCTIONS.
#
#   all              Deploy every function declared in FUNCTIONS.
#
# CONFIGURATION
#   All variables below are read from .env.deploy (git-ignored) or from the
#   shell environment. Copy .env.deploy.sample → .env.deploy and fill in your
#   values. No variable is hardcoded in this script.
#
#   Required:
#     GCP_PROJECT    GCP project ID
#     SA_EMAIL       Service-account email assigned to the Cloud Run service
#     IMAGE_NAME     Docker image name (e.g. google-drive-manager)
#     FUNCTIONS      Space-separated list of "functionName:cloudRunServiceName"
#                    pairs — one entry per deployable function.
#                    Example: "handler:google-drive-manager"
#
#   Optional (defaults shown):
#     REGION         europe-west6
#     AR_REPOSITORY  $MODULE_SCOPE   Artifact Registry repository name
#     MIN_INSTANCES  0
#     MAX_INSTANCES  10
#     CONCURRENCY    80
#     MEMORY         512Mi
#     CPU            1
#     TIMEOUT        300
#
# EXAMPLES
#   ./deploy.sh test                     # deploy first function in FUNCTIONS
#   ./deploy.sh prod all                 # deploy all functions
#   ./deploy.sh test handler             # deploy one specific function
# ─────────────────────────────────────────────────────────────────────────────
set -eu
set -o pipefail

# Load a local override file if present (never committed — see .gitignore)
# shellcheck source=/dev/null
[[ -f .env.deploy ]] && source .env.deploy

# ── Configuration (set via .env.deploy or environment variables) ──────────────
GCP_PROJECT="${GCP_PROJECT:-}"
REGION="${REGION:-europe-west6}"
AR_REPOSITORY="${AR_REPOSITORY:-$MODULE_SCOPE}"
IMAGE_NAME="${IMAGE_NAME:-}"
SA_EMAIL="${SA_EMAIL:-}"
FUNCTIONS="${FUNCTIONS:-}"          # "fnName:serviceName fnName2:serviceName2 ..."
MIN_INSTANCES="${MIN_INSTANCES:-0}"
MAX_INSTANCES="${MAX_INSTANCES:-10}"
CONCURRENCY="${CONCURRENCY:-80}"
MEMORY="${MEMORY:-512Mi}"
CPU="${CPU:-1}"
TIMEOUT="${TIMEOUT:-300}"
# ─────────────────────────────────────────────────────────────────────────────

ENV="${1:-}"
TARGET="${2:-}"

# ── Validate args ─────────────────────────────────────────────────────────────
if [[ -z "$ENV" ]]; then
  echo "ERROR: first argument <env> is required (e.g. test or prod)" >&2
  exit 1
fi

# ── Validate required config ──────────────────────────────────────────────────
missing=()
[[ -z "$GCP_PROJECT" ]] && missing+=("GCP_PROJECT")
[[ -z "$SA_EMAIL" ]]    && missing+=("SA_EMAIL")
[[ -z "$IMAGE_NAME" ]]  && missing+=("IMAGE_NAME")
[[ -z "$FUNCTIONS" ]]   && missing+=("FUNCTIONS")
if [[ ${#missing[@]} -gt 0 ]]; then
  echo "ERROR: missing required variables: ${missing[*]}" >&2
  echo "       Set them in .env.deploy or export them before running this script." >&2
  exit 1
fi

# Default TARGET to the first function name in FUNCTIONS
if [[ -z "$TARGET" ]]; then
  first_pair="${FUNCTIONS%% *}"
  TARGET="${first_pair%%:*}"
fi

# ── Helpers ───────────────────────────────────────────────────────────────────

# Return the Cloud Run service name for a given function name, or "" if not found
service_for() {
  local fn="$1"
  for pair in $FUNCTIONS; do
    if [[ "${pair%%:*}" == "$fn" ]]; then
      echo "${pair##*:}"
      return
    fi
  done
}

# Validate that TARGET is either "all" or a known function name
if [[ "$TARGET" != "all" && -z "$(service_for "$TARGET")" ]]; then
  known=$(for p in $FUNCTIONS; do echo -n "${p%%:*} "; done)
  echo "ERROR: unknown target '$TARGET'. Known functions: $known all" >&2
  exit 1
fi

IMAGE_BASE="$REGION-docker.pkg.dev/$GCP_PROJECT/$AR_REPOSITORY/$IMAGE_NAME"
ENV_FILE="deploy/$ENV.env.yaml"

# ── Ensure Artifact Registry repository exists ────────────────────────────────
if ! gcloud artifacts repositories describe "$AR_REPOSITORY" \
    --location "$REGION" \
    --project "$GCP_PROJECT" \
    --format "value(name)" &>/dev/null; then
  echo "▶ Creating Artifact Registry repository: $AR_REPOSITORY"
  gcloud artifacts repositories create "$AR_REPOSITORY" \
    --repository-format docker \
    --location "$REGION" \
    --project "$GCP_PROJECT" \
    --description "Docker images for $IMAGE_NAME"
else
  echo "▶ Artifact Registry repository '$AR_REPOSITORY' already exists"
fi

# ── Build & push image ────────────────────────────────────────────────────────
IMAGE_TAG="${IMAGE_BASE}:${ENV}-$(git rev-parse --short HEAD 2>/dev/null || echo 'local')"

echo "▶ Building image: $IMAGE_TAG"
docker build -t "$IMAGE_TAG" .

echo "▶ Pushing image to Artifact Registry..."
docker push "$IMAGE_TAG"

# ── Deploy helper ─────────────────────────────────────────────────────────────
deploy_service() {
  local function_name="$1"
  local service_name="$2"

  echo ""
  echo "▶ Deploying [$function_name] → Cloud Run service: $service_name (env=$ENV)"

  # Parse the yaml env file into KEY=VALUE pairs and append FUNCTION_TARGET.
  # --env-vars-file and --set-env-vars are mutually exclusive in gcloud run deploy.
  local env_vars
  env_vars=$(grep -v '^\s*#' "$ENV_FILE" | grep -v '^\s*$' \
    | tr -d '\r' | sed 's/: /=/' | sed 's/"//g' | tr '\n' ',' | sed 's/,$//')
  env_vars="${env_vars},FUNCTION_TARGET=${function_name}"

  gcloud run deploy "$service_name" \
    --image "$IMAGE_TAG" \
    --region "$REGION" \
    --project "$GCP_PROJECT" \
    --service-account "$SA_EMAIL" \
    --set-env-vars "$env_vars" \
    --allow-unauthenticated \
    --platform managed \
    --port 8080 \
    --min-instances "$MIN_INSTANCES" \
    --max-instances "$MAX_INSTANCES" \
    --concurrency "$CONCURRENCY" \
    --memory "$MEMORY" \
    --cpu "$CPU" \
    --timeout "$TIMEOUT"

  local url
  url=$(gcloud run services describe "$service_name" \
    --region "$REGION" \
    --project "$GCP_PROJECT" \
    --format "value(status.url)")
  echo "✓ Deployed: $url"
}

# ── Deploy ────────────────────────────────────────────────────────────────────
if [[ "$TARGET" == "all" ]]; then
  for pair in $FUNCTIONS; do
    deploy_service "${pair%%:*}" "${pair##*:}"
  done
else
  deploy_service "$TARGET" "$(service_for "$TARGET")"
fi

echo ""
echo "✓ Done."
