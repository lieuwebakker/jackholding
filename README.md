# JackHolding — roster host

Standalone **Vite + Vue 3** host. Shell: left sidebar + main (Overview / Roster). Roster content is `<RosterWrapper />` from panadero-roster.

Sibling of i3v2-bots (not inside it):

```text
wwwdevelop/sites/
  i3v2-bots/     ← packages
  jackholding/   ← this host
```

## Local test (Mac) — default

Cloud agents push to GitHub. From your **jackholding** folder (sibling of `i3v2-bots`):

```bash
npm run local
```

→ pulls `.local-branch` (host) + `.local-packages-branch` (`../i3v2-bots`) → http://localhost:5174/

Details: [`docs/LOCAL.md`](docs/LOCAL.md).

## Dev without pull

```bash
npm install
npm run dev
```

Bring-up deps: `file:../i3v2-bots/packages/...` (Node 22+; Chrome/Edge for folder sync).  
Ship pins: `package.ship.json`.

## Docs

- `docs/LOCAL.md` — pull + test flow
- `docs/FASE0.md`
- `docs/PERSIST.md`
