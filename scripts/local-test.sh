#!/usr/bin/env bash
# JackHolding — Mac local test flow.
# Cloud agents push to GitHub; this pulls the host branch AND the sibling
# i3v2-bots packages branch (file: peers), then starts Vite.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BRANCH_FILE="$ROOT/.local-branch"
PACKAGES_BRANCH_FILE="$ROOT/.local-packages-branch"
REMOTE="${REMOTE:-origin}"
I3_DIR="$(cd "$ROOT/../i3v2-bots" 2>/dev/null && pwd || true)"

usage() {
  cat <<'EOF'
Usage:
  npm run local                 # pull host + packages branches, then vite
  npm run local -- <host-branch>
  ./scripts/local-test.sh [--no-dev] [host-branch]

Files (agent keeps these in sync):
  .local-branch            jackholding git branch
  .local-packages-branch   sibling ../i3v2-bots branch (panadero-roster peers)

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

if [[ -z "$I3_DIR" || ! -d "$I3_DIR/packages/panadero-roster" ]]; then
  echo "Expected sibling packages at: $ROOT/../i3v2-bots/packages/" >&2
  echo "From jackholding:  ls ../i3v2-bots/packages/panadero-roster" >&2
  exit 1
fi

if [[ -n "$BRANCH_ARG" ]]; then
  BRANCH="$BRANCH_ARG"
  printf '%s\n' "$BRANCH" >"$BRANCH_FILE"
elif [[ -f "$BRANCH_FILE" ]]; then
  BRANCH="$(tr -d '[:space:]' <"$BRANCH_FILE")"
else
  echo "No host branch set. Pass one once:" >&2
  echo "  npm run local -- cursor/your-branch-5cea" >&2
  exit 1
fi

if [[ -z "$BRANCH" ]]; then
  echo ".local-branch is empty." >&2
  exit 1
fi

PACKAGES_BRANCH=""
if [[ -f "$PACKAGES_BRANCH_FILE" ]]; then
  PACKAGES_BRANCH="$(tr -d '[:space:]' <"$PACKAGES_BRANCH_FILE")"
fi

checkout_branch() {
  local dir="$1"
  local branch="$2"
  local label="$3"
  (
    cd "$dir"
    echo "→ [$label] fetch $REMOTE"
    git fetch "$REMOTE" --prune

    # Dirty tree blocks checkout — stash so local test can proceed
    if ! git diff --quiet || ! git diff --cached --quiet || [[ -n "$(git ls-files --others --exclude-standard)" ]]; then
      local stamp
      stamp="$(date -u +%Y%m%dT%H%M%SZ)"
      echo "→ [$label] stash local changes (jackholding-local-test-$stamp)"
      git stash push -u -m "jackholding-local-test-$stamp" || true
    fi

    echo "→ [$label] checkout $branch"
    if git show-ref --verify --quiet "refs/heads/$branch"; then
      git checkout "$branch"
      git pull --ff-only "$REMOTE" "$branch"
    elif git show-ref --verify --quiet "refs/remotes/$REMOTE/$branch"; then
      git checkout -B "$branch" "$REMOTE/$branch"
    else
      if git ls-remote --exit-code --heads "$REMOTE" "$branch" >/dev/null 2>&1; then
        git fetch "$REMOTE" "$branch"
        git checkout -B "$branch" "$REMOTE/$branch"
      else
        echo "[$label] Branch not found on $REMOTE: $branch" >&2
        echo "  cwd: $dir" >&2
        echo "  try:  cd $dir && git fetch origin && git branch -r | grep $branch" >&2
        exit 1
      fi
    fi
  )
}

checkout_branch "$ROOT" "$BRANCH" "jackholding"

if [[ -n "$PACKAGES_BRANCH" ]]; then
  checkout_branch "$I3_DIR" "$PACKAGES_BRANCH" "i3v2-bots"
else
  echo "→ [i3v2-bots] skip (no .local-packages-branch)"
fi

if [[ ! -d node_modules ]] || [[ package.json -nt node_modules ]] || [[ package-lock.json -nt node_modules ]]; then
  echo "→ npm install"
  npm install
else
  echo "→ npm install (skip — node_modules up to date)"
fi

printf '%s\n' "$BRANCH" >"$BRANCH_FILE"

echo ""
echo "Host:     $BRANCH"
if [[ -n "$PACKAGES_BRANCH" ]]; then
  echo "Packages: $PACKAGES_BRANCH  ($I3_DIR)"
fi
echo "URL:      http://localhost:5174/  (Overview)  ·  /roster"
echo ""

if [[ "$NO_DEV" -eq 1 ]]; then
  echo "Ready. Run: npm run dev"
  exit 0
fi

exec npm run dev
