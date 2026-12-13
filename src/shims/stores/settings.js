/**
 * Host shim for `@/stores/settings` (Laravel Pinia store).
 * RightSettingsPanel (barrel export) only needs `.dark` for panel chrome.
 * Keeps the thin host settingsStore as SSOT — no second dark flag.
 */
import { defineStore } from 'pinia';
import { computed } from 'vue';
import {
  settingsStore as host,
  applyHtmlDarkClass,
  toggleDark,
  setFontSize,
} from '../../settingsStore.js';

export const useSettingsStore = defineStore('settings', () => {
  const dark = computed({
    get: () => host.dark,
    set: (value) => {
      host.dark = !!value;
      applyHtmlDarkClass();
    },
  });

  const fontSize = computed({
    get: () => host.fontSize,
    set: (value) => setFontSize(value),
  });

  const compactLayout = computed({
    get: () => host.compactLayout,
    set: (value) => { host.compactLayout = !!value; },
  });

  const autoSave = computed({
    get: () => host.autoSave,
    set: (value) => { host.autoSave = !!value; },
  });

  const animate = computed({
    get: () => host.animate,
    set: (value) => { host.animate = !!value; },
  });

  function darkToggle() {
    toggleDark();
  }

  return {
    dark,
    fontSize,
    compactLayout,
    autoSave,
    animate,
    darkToggle,
  };
});
