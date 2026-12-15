<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { settingsStore, toggleDark, setFontSize } from '../settingsStore.js';

const route = useRoute();
const router = useRouter();

const navGroups = [
  {
    id: 'main',
    label: null,
    items: [{ id: 'overview', label: 'Overview', icon: 'fas fa-house', to: '/' }],
  },
  {
    id: 'products',
    label: 'Products',
    items: [{ id: 'roster', label: 'Roster', icon: 'fas fa-calendar-days', to: '/roster' }],
  },
  {
    id: 'management',
    label: 'Management',
    items: [
      { id: 'preferences', label: 'Preferences', icon: 'fas fa-sliders', to: '/roster', hash: 'preferences' },
      { id: 'seeds', label: 'Seed data', icon: 'fas fa-seedling', to: '/roster', hash: 'seeds' },
    ],
  },
];

const search = defineModel('search', { type: String, default: '' });

const activePath = computed(() => route.path);

function isActive(item) {
  if (item.to === '/') return activePath.value === '/';
  return activePath.value === item.to || activePath.value.startsWith(`${item.to}/`);
}

function go(item) {
  router.push({ path: item.to, hash: item.hash ? `#${item.hash}` : undefined });
}

function onFontInput(event) {
  setFontSize(event.target.value);
}
</script>

<template>
  <aside
    class="flex h-screen w-[260px] shrink-0 flex-col border-r border-slate-200 bg-slate-100/90 text-slate-800 dark:border-slate-800 dark:bg-[#141414] dark:text-slate-200"
  >
    <div class="px-3 pt-3">
      <label class="relative block">
        <i class="fas fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          v-model="search"
          type="search"
          placeholder="Search"
          class="w-full rounded-xl border-0 bg-white py-2.5 pl-9 pr-3 text-slate-800 outline-none ring-1 ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 dark:bg-[#1c1c1c] dark:text-slate-100 dark:ring-slate-700"
        />
      </label>
    </div>

    <nav class="mt-4 flex-1 space-y-5 overflow-y-auto px-2 pb-4">
      <div v-for="group in navGroups" :key="group.id">
        <p
          v-if="group.label"
          class="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500"
        >
          {{ group.label }}
        </p>
        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.id">
            <button
              type="button"
              class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors"
              :class="
                isActive(item)
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-[#222] dark:text-white'
                  : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#1a1a1a] dark:hover:text-slate-100'
              "
              @click="go(item)"
            >
              <i :class="[item.icon, 'w-4 text-center opacity-80']" aria-hidden="true" />
              <span class="font-medium">{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </div>

      <div>
        <p class="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide text-slate-500">
          Customizations
        </p>
        <div class="space-y-2 rounded-xl bg-white/70 px-3 py-3 dark:bg-[#1a1a1a]">
          <label class="flex items-center justify-between gap-2 text-slate-600 dark:text-slate-300">
            <span class="inline-flex items-center gap-2">
              <i class="fas fa-text-height w-4 text-center opacity-80" aria-hidden="true" />
              Font
            </span>
            <span class="tabular-nums text-slate-800 dark:text-slate-200">{{ settingsStore.fontSize }}</span>
          </label>
          <input
            type="range"
            min="10"
            max="22"
            step="1"
            :value="settingsStore.fontSize"
            class="w-full accent-blue-600"
            @input="onFontInput"
          />
          <button
            type="button"
            class="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            :aria-pressed="settingsStore.dark"
            @click="toggleDark"
          >
            <i :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'" class="w-4 text-center" aria-hidden="true" />
            <span>{{ settingsStore.dark ? 'Light mode' : 'Dark mode' }}</span>
          </button>
        </div>
      </div>
    </nav>

    <div class="mt-auto space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
      <button
        type="button"
        class="w-full rounded-xl bg-slate-900 px-3 py-2.5 text-center font-medium text-white transition-colors hover:bg-slate-800 dark:bg-[#2a2a2a] dark:hover:bg-[#333]"
      >
        Invite teammates
      </button>
      <button
        type="button"
        class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-slate-600 transition-colors hover:bg-white dark:text-slate-400 dark:hover:bg-[#1a1a1a] dark:hover:text-slate-100"
      >
        <i class="fas fa-gear w-4 text-center" aria-hidden="true" />
        <span>My settings</span>
      </button>
      <div class="flex items-center gap-3 rounded-xl px-2 py-2">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-300 text-sm font-semibold text-slate-800 dark:bg-[#333] dark:text-slate-100"
        >
          JH
        </div>
        <div class="min-w-0">
          <p class="truncate font-medium text-slate-900 dark:text-slate-100">JackHolding</p>
          <p class="truncate text-slate-500">Roster instance</p>
        </div>
      </div>
    </div>
  </aside>
</template>
