#!/usr/bin/env bash
# JackHolding — Mac local test flow (pull branch → npm install if needed → vite).
# Cloud agents push to GitHub; this script brings that onto your machine.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BRANCH_FILE="$ROOT/.local-branch"
REMOTE="${REMOTE:-origin}"

usage() {
  cat <<'EOF'
Usage:
  npm run local                 # pull branch from .local-branch, then vite
  npm run local -- <branch>     # pull that branch, write .local-branch, then vite
  ./scripts/local-test.sh [--no-dev] [branch]

Env:
  REMOTE=origin (default)
EOF
}

NO_DEV=0
BRANCH_ARG=""

for arg in "$@"; do
  case "$arg" in
    -h|--help) usage; exit 0 ;;
    --no-dev) NO_DEV=1 ;;
    -*)
      echo "Unknown flag: $arg" >&2
      usage
      exit 1
      ;;
    *)
      if [[ -n "$BRANCH_ARG" ]]; then
        echo "Only one branch argument allowed." >&2
        exit 1
      fi
      BRANCH_ARG="$arg"
      ;;
  esac
done

if [[ ! -d "../i3v2-bots/packages/panadero-roster" ]]; then
  echo "Expected sibling packages at ../i3v2-bots/packages/" >&2
  echo "Layout: wwwdevelop/sites/{i3v2-bots,jackholding}" >&2
  exit 1
fi

if [[ -n "$BRANCH_ARG" ]]; then
  BRANCH="$BRANCH_ARG"
  printf '%s\n' "$BRANCH" >"$BRANCH_FILE"
elif [[ -f "$BRANCH_FILE" ]]; then
  BRANCH="$(tr -d '[:space:]' <"$BRANCH_FILE")"
else
  echo "No branch set. Pass one once, or let the agent update .local-branch:" >&2
  echo "  npm run local -- cursor/your-branch-5cea" >&2
  exit 1
fi

if [[ -z "$BRANCH" ]]; then
  echo ".local-branch is empty." >&2
  exit 1
fi

echo "→ fetch $REMOTE"
git fetch "$REMOTE" --prune

echo "→ checkout $BRANCH"
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git checkout "$BRANCH"
  git pull --ff-only "$REMOTE" "$BRANCH"
elif git show-ref --verify --quiet "refs/remotes/$REMOTE/$BRANCH"; then
  git checkout -B "$BRANCH" "$REMOTE/$BRANCH"
else
  echo "Branch not found locally or on $REMOTE: $BRANCH" >&2
  exit 1
fi

if [[ ! -d node_modules ]] || [[ package.json -nt node_modules ]] || [[ package-lock.json -nt node_modules ]]; then
  echo "→ npm install"
  npm install
else
  echo "→ npm install (skip — node_modules up to date)"
fi

printf '%s\n' "$BRANCH" >"$BRANCH_FILE"

echo ""
echo "Branch:  $BRANCH"
echo "URL:     http://localhost:5174/  (Overview)  ·  /roster"
echo ""

if [[ "$NO_DEV" -eq 1 ]]; then
  echo "Ready. Run: npm run dev"
  exit 0
fi

exec npm run dev
