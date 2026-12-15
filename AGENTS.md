# JackHolding — agent notes

## Local testing (user Mac)

Cloud / VM work does **not** update the user’s Mac. Always ship a pullable branch.

After every push the user should test:

1. Write the branch name to `.local-branch` (committed with the change).
2. Tell the user only: `cd wwwdevelop/sites/jackholding && npm run local`
3. Do **not** claim the Mac is updated; do **not** ask them to run cloud/`agent $` terminals for UI checks.

Script: `scripts/local-test.sh` · docs: `docs/LOCAL.md`.

## Host shape

- Sidebar shell + routes `/` (Overview) and `/roster` (`RosterWrapper`).
- Peers via `file:../i3v2-bots/packages/...`.
- Host chrome settings: `src/settingsStore.js` (not Pinia).
