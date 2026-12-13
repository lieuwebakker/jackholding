# JackHolding — roster host

Standalone **Vite + Vue 3** host. Main UI: only `<RosterWrapper />` from panadero-roster.

**Not** part of the i3v2-bots runtime. Lives next to it:

```
wwwdevelop/sites/
  i3v2-bots/          ← packages (roster, styling, …)
  jackholding/        ← this host
```

## Quick start (Mac)

```bash
cd /Users/lib/Dropbox/wwwdevelop/sites
# clone this repo into jackholding/ (merge with existing docs if present)
cd jackholding
npm install
npm run dev
```

Open **http://localhost:5174/**

Requires sibling `../i3v2-bots/packages/...` (bring-up `file:` links). Node 22+. Chrome/Edge for folder sync.

## Package pins

| Mode | Deps |
|---|---|
| Bring-up | `file:../i3v2-bots/packages/...` in `package.json` |
| Ship | tags in `package.ship.json` (roster `v0.5.103`, styling `v1.1.10`, components `v1.2.17`, datatable `v1.2.0`) |

## Scripts

```bash
npm run dev
npm run build
npm run preview
```

## Parity vs `localhost:8000/features/roster`

- [ ] Tabs: Features, Dashboard, Unit, Native, Options
- [ ] Preferences ERP\|Trading; default **ERP**
- [ ] Dark + fontSize host chrome
- [ ] Seeds via Preferences
- [ ] localStorage / folder persist (module-owned)

## Docs

- `docs/FASE0.md` — location + pins + chrome
- `docs/PERSIST.md` — storage ownership
