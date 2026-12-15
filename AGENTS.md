# JackHolding — agent notes

## Local testing (user Mac)

Cloud / VM work does **not** update the user’s Mac. Always ship a pullable branch.

After every push the user should test:

1. Write the jackholding branch to `.local-branch`.
2. If panadero packages changed: write the i3v2-bots branch to `.local-packages-branch`.
3. Tell the user only: `npm run local` (from their jackholding folder).
4. Do **not** claim the Mac is updated; do **not** invent absolute paths like `wwwdevelop/sites/...`.

Script: `scripts/local-test.sh` · docs: `docs/LOCAL.md`.

## Host shape

- Sidebar shell + routes `/` (Overview) and `/roster` (`RosterWrapper`).
- Peers via `file:../i3v2-bots/packages/...`.
- Host chrome settings: `src/settingsStore.js` (not Pinia).
