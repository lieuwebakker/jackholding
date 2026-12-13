<script setup>
import { settingsStore, toggleDark, setFontSize } from '../settingsStore.js';

function onFontInput(event) {
  setFontSize(event.target.value);
}
</script>

<template>
  <header
    class="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-slate-300 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/80"
  >
    <div class="flex min-w-0 items-center gap-2">
      <span class="font-semibold tracking-wide text-slate-900 dark:text-slate-100">JackHolding</span>
      <span class="text-slate-500 dark:text-slate-400">Roster</span>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <label class="flex items-center gap-2 text-slate-600 dark:text-slate-300">
        <span>Font</span>
        <input
          type="range"
          min="10"
          max="22"
          step="1"
          :value="settingsStore.fontSize"
          class="w-28 accent-blue-600"
          @input="onFontInput"
        />
        <span class="tabular-nums text-slate-800 dark:text-slate-200">{{ settingsStore.fontSize }}</span>
      </label>

      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        :aria-pressed="settingsStore.dark"
        @click="toggleDark"
      >
        <i :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'" aria-hidden="true" />
        <span>{{ settingsStore.dark ? 'Light' : 'Dark' }}</span>
      </button>
    </div>
  </header>
</template>
