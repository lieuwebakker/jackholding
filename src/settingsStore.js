import { reactive } from 'vue';
import { useFrameworkSettings } from 'panadero-shared-styling';

/**
 * Thin host settings — same shape RosterWrapper expects via :settings / :set
 * and inject('settingsStore'). Not Pinia; chrome-only (dark + fontSize).
 *
 * fontSize must also update useFrameworkSettings — useScaling reads that SSOT,
 * not settingsStore.fontSize alone.
 *
 * Default 12 — denser Native/timeline; shell chrome uses fixed --jh-chrome.
 *
 * Do not wipe or remount-reset roster module memory; roster owns
 * getSettingsKey('roster','demo') and folder persistence.
 */
export const settingsStore = reactive({
  dark: true,
  fontSize: 12,
  compactLayout: false,
  autoSave: true,
  animate: false,
});

export function applyHtmlDarkClass() {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', !!settingsStore.dark);
}

export function toggleDark() {
  settingsStore.dark = !settingsStore.dark;
  applyHtmlDarkClass();
}

export function setFontSize(px) {
  const n = Number(px);
  if (!Number.isFinite(n)) return;
  const size = Math.min(18, Math.max(10, Math.round(n)));
  settingsStore.fontSize = size;
  // Keep scaling composable in sync (checkboxSize, pads, fonts)
  useFrameworkSettings().setFontSize(size);
}

/** Align panadero-shared-styling SSOT with host default on boot. */
export function syncFrameworkFontSize() {
  useFrameworkSettings().setFontSize(settingsStore.fontSize);
}
