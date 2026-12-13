# Persist (Fase 3)

## Ownership

Roster module owns persistence. The host **must not** reinvent storage keys or wipe in-memory roster state on remount.

| Concern | Owner | Key / mechanism |
|---|---|---|
| Module Preferences + options | `panadero-roster` | `getSettingsKey('roster','demo')` → e.g. `panadero-settings-roster-demo` |
| Demo scheduler events | `panadero-roster` | `getSettingsKey('roster','demo-events')` |
| Optional folder sync | `panadero-roster` (`useRosterModuleFolder`) | File System Access API (Chrome/Edge) |
| Host chrome (dark / fontSize) | this site (`settingsStore`) | In-memory for the session; not roster keys |

`loadUserSettings` / `saveUserSettings` are **not** injected. The module runs without them (optional injects default to `null`).

## Seeds

Basic / JackHolding seeds are activated via **module Preferences** (roster UI), not by the host.

## Host rules

1. Keep a single long-lived `settingsStore` reactive object (provide + `:settings` / `:set`).
2. Do not remount `RosterWrapper` in a way that clears module composable state unless the user navigates away intentionally.
3. Do not clear `localStorage` keys matching roster settings on boot.
