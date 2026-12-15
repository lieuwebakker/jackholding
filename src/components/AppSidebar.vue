<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { settingsStore, toggleDark, setFontSize } from '../settingsStore.js';
import { shellStore, toggleSidebarCollapsed } from '../shellStore.js';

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

const collapsed = computed(() => shellStore.collapsed);
const activePath = computed(() => route.path);
const activeHash = computed(() => (route.hash || '').replace(/^#/, ''));

function isActive(item) {
  if (item.to === '/') return activePath.value === '/';
  if (activePath.value !== item.to && !activePath.value.startsWith(`${item.to}/`)) {
    return false;
  }
  // Hash items (Preferences / Seed data) only when that hash matches
  if (item.hash) return activeHash.value === item.hash;
  // Product route (Roster): active only without a management hash
  return !activeHash.value;
}

function go(item) {
  router.push({ path: item.to, hash: item.hash ? `#${item.hash}` : '' });
}

function onFontInput(event) {
  setFontSize(event.target.value);
}

const fontRangePct = computed(() => {
  const min = 10;
  const max = 16;
  const n = Number(settingsStore.fontSize);
  return `${Math.round(((n - min) / (max - min)) * 100)}%`;
});
</script>

<template>
  <aside
    class="jh-shell relative flex h-screen shrink-0 flex-col border-r transition-[width] duration-200 ease-out"
    :class="collapsed ? 'w-[64px]' : 'w-[240px]'"
    :style="{
      background: 'var(--jh-sidebar)',
      borderColor: 'var(--jh-border)',
      color: 'var(--jh-text)',
    }"
  >
    <div class="flex items-center gap-1.5 px-2.5 pt-3" :class="collapsed ? 'justify-center px-2' : ''">
      <label v-if="!collapsed" class="relative block min-w-0 flex-1">
        <i
          class="fas fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[12px]"
          :style="{ color: 'var(--jh-label)' }"
        />
        <input
          v-model="search"
          type="search"
          placeholder="Search"
          class="w-full rounded-xl border-0 py-2.5 pl-9 pr-3 outline-none ring-1 focus:ring-2"
          :style="{
            background: 'var(--jh-surface-2)',
            color: 'var(--jh-text)',
            fontWeight: 400,
            '--tw-ring-color': 'var(--jh-border)',
          }"
        />
      </label>
      <button
        type="button"
        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors"
        :style="{ color: 'var(--jh-label)' }"
        :title="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-expanded="!collapsed"
        @click="toggleSidebarCollapsed"
      >
        <i :class="collapsed ? 'fas fa-angles-right' : 'fas fa-angles-left'" class="text-[11px]" />
      </button>
    </div>

    <nav class="mt-4 flex-1 space-y-4 overflow-y-auto px-2 pb-3">
      <div v-for="group in navGroups" :key="group.id">
        <p
          v-if="group.label && !collapsed"
          class="jh-nav-label mb-1.5 px-3"
        >
          {{ group.label }}
        </p>
        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.id">
            <button
              type="button"
              class="jh-nav-item flex w-full items-center rounded-xl text-left transition-colors"
              :class="[
                collapsed ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-3 py-2',
                isActive(item) ? 'is-active' : '',
              ]"
              :title="collapsed ? item.label : undefined"
              :style="{ color: isActive(item) ? 'var(--jh-text)' : 'var(--jh-muted)' }"
              @click="go(item)"
            >
              <i
                :class="[item.icon, 'w-4 text-center text-[12px]']"
                :style="{ color: isActive(item) ? 'var(--jh-text)' : 'var(--jh-label)' }"
                aria-hidden="true"
              />
              <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </div>

      <div v-if="!collapsed">
        <p class="jh-nav-label mb-1.5 px-3">Customizations</p>
        <div
          class="space-y-2 rounded-xl px-3 py-2.5"
          :style="{ background: 'var(--jh-surface-2)' }"
        >
          <label class="flex items-center justify-between gap-2" :style="{ color: 'var(--jh-muted)' }">
            <span class="inline-flex items-center gap-2">
              <i class="fas fa-text-height w-4 text-center text-[12px]" :style="{ color: 'var(--jh-label)' }" aria-hidden="true" />
              Font
            </span>
            <span class="tabular-nums" :style="{ color: 'var(--jh-text)' }">{{ settingsStore.fontSize }}</span>
          </label>
          <input
            type="range"
            min="10"
            max="16"
            step="1"
            :value="settingsStore.fontSize"
            class="jh-font-range"
            :style="{ '--jh-font-pct': fontRangePct }"
            @input="onFontInput"
          />
          <button
            type="button"
            class="jh-nav-item flex w-full items-center gap-2.5 rounded-lg py-1 text-left transition-colors"
            :style="{ color: 'var(--jh-muted)' }"
            :aria-pressed="settingsStore.dark"
            @click="toggleDark"
          >
            <i
              :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'"
              class="w-4 text-center text-[12px]"
              :style="{ color: 'var(--jh-label)' }"
              aria-hidden="true"
            />
            <span>{{ settingsStore.dark ? 'Light mode' : 'Dark mode' }}</span>
          </button>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-1">
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl"
          :style="{ color: 'var(--jh-label)' }"
          :title="settingsStore.dark ? 'Light mode' : 'Dark mode'"
          @click="toggleDark"
        >
          <i :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'" class="text-[12px]" />
        </button>
      </div>
    </nav>

    <div class="mt-auto space-y-2 border-t p-2.5" :style="{ borderColor: 'var(--jh-border)' }">
      <button
        v-if="!collapsed"
        type="button"
        class="w-full rounded-xl px-3 py-2.5 text-center transition-colors"
        :style="{ background: 'var(--jh-active)', color: 'var(--jh-text)', fontWeight: 500 }"
      >
        Invite teammates
      </button>
      <button
        type="button"
        class="jh-nav-item flex w-full items-center rounded-xl text-left transition-colors"
        :class="collapsed ? 'justify-center py-2.5' : 'gap-2.5 px-3 py-2'"
        :style="{ color: 'var(--jh-muted)' }"
        :title="collapsed ? 'My settings' : undefined"
      >
        <i class="fas fa-gear w-4 text-center text-[12px]" :style="{ color: 'var(--jh-label)' }" aria-hidden="true" />
        <span v-if="!collapsed">My settings</span>
      </button>
      <div
        class="flex items-center rounded-xl"
        :class="collapsed ? 'justify-center py-1' : 'gap-2.5 px-2 py-1.5'"
      >
        <div
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px]"
          :style="{ background: 'var(--jh-surface-2)', color: 'var(--jh-text)', fontWeight: 500 }"
          title="JackHolding"
        >
          JH
        </div>
        <div v-if="!collapsed" class="min-w-0">
          <p class="truncate" :style="{ color: 'var(--jh-text)', fontWeight: 500 }">JackHolding</p>
          <p class="truncate text-[12px]" :style="{ color: 'var(--jh-label)', fontWeight: 400 }">Roster instance</p>
        </div>
      </div>
    </div>
  </aside>
</template>
