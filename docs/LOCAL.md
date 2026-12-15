# Local test flow (Mac)

Cloud agents **push to GitHub**. They do **not** write to your Mac.  
One command pulls the active agent branch and starts Vite.

## Every time the agent ships

```bash
cd wwwdevelop/sites/jackholding
npm run local
```

That:

1. Reads `.local-branch` (agent keeps this file in sync with the PR branch)
2. `git fetch` + checkout + fast-forward
3. `npm install` when needed
4. `npm run dev` → http://localhost:5174/

## First time / switch branch

```bash
npm run local -- cursor/jackholding-shell-template-5cea
```

## Pull only (no Vite)

```bash
./scripts/local-test.sh --no-dev
```

## Layout

```text
wwwdevelop/sites/
  i3v2-bots/      ← file: peers
  jackholding/    ← this host
```

## Agent rule

On every push that the user should test: update `.local-branch` to that branch name, commit it with the change, and tell the user:

`npm run local`
