# Local test flow (Mac)

Cloud agents **push to GitHub**. They do **not** write to your Mac.  
One command pulls the host branch **and** the sibling `i3v2-bots` packages branch, then starts Vite.

## Every time the agent ships

From the **jackholding** folder (wherever it lives — sibling of `i3v2-bots`):

```bash
npm run local
```

That:

1. Reads `.local-branch` → checkout jackholding
2. Reads `.local-packages-branch` → checkout `../i3v2-bots` (panadero-roster peers)
3. `npm install` when needed
4. `npm run dev` → http://localhost:5174/

## First time / switch host branch

```bash
npm run local -- cursor/jackholding-shell-template-5cea
```

## Pull only (no Vite)

```bash
./scripts/local-test.sh --no-dev
```

## Layout (required)

```text
…/
  i3v2-bots/      ← file: peers  (must be ../i3v2-bots from jackholding)
  jackholding/    ← this host
```

Do **not** `cd wwwdevelop/sites/...` unless that is your real path.  
From jackholding: `ls ../i3v2-bots/packages/panadero-roster` must work.

## Agent rule

On every push the user should test:

1. Update `.local-branch` (jackholding) and/or `.local-packages-branch` (i3v2-bots).
2. Tell the user only: `npm run local` (from jackholding).
