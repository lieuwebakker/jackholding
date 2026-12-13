# JackHolding — Fase 0

## 1. Repo

| | |
|---|---|
| **Location** | `wwwdevelop/sites/jackholding` — **sibling** of `i3v2-bots`, not inside it |
| **Runtime** | Standalone **Vite + Vue 3** static app |
| **Git** | Own repo (`lieuwebakker/jackholding`); platform packages stay in i3v2-bots / Panadero-Services |

## 2. Package-pin

| Mode | Strategy |
|---|---|
| **Bring-up (Mac sibling)** | `file:../i3v2-bots/packages/...` (active in `package.json`) |
| **Ship** | GitHub tags — see `package.ship.json` / shared-packages.json |

| Package | Version | Tag |
|---|---|---|
| `panadero-roster` | 0.5.103 | `v0.5.103` |
| `panadero-shared-styling` | 1.1.10 | `v1.1.10` |
| `panadero-shared-components` | 1.2.17 | `v1.2.17` |
| `panadero-datatable` | 1.2.0 | `v1.2.0` |

## 3. Chrome

Preferences ERP \| Trading unchanged; default `erp` (= `CHROME_DEFAULT` in panadero-roster).
