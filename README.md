# JackHolding — roster host

Standalone **Vite + Vue 3** host. Shell: left sidebar + main (Overview / Roster). Roster content is `<RosterWrapper />` from panadero-roster.

Sibling of i3v2-bots (not inside it):

```text
wwwdevelop/sites/
  i3v2-bots/     ← packages
  jackholding/   ← this host
```

## Run

```bash
cd wwwdevelop/sites/jackholding
npm install
npm run dev
```

→ http://localhost:5174/ (Overview) · `/roster` for the module

Bring-up deps: `file:../i3v2-bots/packages/...` (Node 22+; Chrome/Edge for folder sync).  
Ship pins: `package.ship.json`.

## Docs

- `docs/FASE0.md`
- `docs/PERSIST.md`
