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
    class="jh-shell relative flex h-screen shrink-0 flex-col border-r transition-[width] duration-200 ease-out"
    :class="collapsed ? 'w-[64px]' : 'w-[232px]'"
    :style="{
      background: 'var(--jh-sidebar)',
      borderColor: 'var(--jh-border)',
      color: 'var(--jh-text)',
    }"
  >
    <div class="flex items-center gap-1 px-2 pt-2.5" :class="collapsed ? 'justify-center' : 'px-2.5'">
      <label v-if="!collapsed" class="relative block min-w-0 flex-1">
        <i
          class="fas fa-magnifying-glass pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px]"
          :style="{ color: 'var(--jh-muted)' }"
        />
        <input
          v-model="search"
          type="search"
          placeholder="Search"
          class="w-full rounded-lg border-0 py-1.5 pl-8 pr-2 outline-none ring-1 focus:ring-2"
          :style="{
            background: 'var(--jh-surface-2)',
            color: 'var(--jh-text)',
            '--tw-ring-color': 'var(--jh-border)',
          }"
        />
      </label>
      <button
        type="button"
        class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors"
        :style="{ color: 'var(--jh-muted)' }"
        :title="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-expanded="!collapsed"
        @click="toggleSidebarCollapsed"
      >
        <i :class="collapsed ? 'fas fa-angles-right' : 'fas fa-angles-left'" class="text-[11px]" />
      </button>
    </div>

    <nav class="mt-3 flex-1 space-y-3.5 overflow-y-auto px-1.5 pb-3">
      <div v-for="group in navGroups" :key="group.id">
        <p
          v-if="group.label && !collapsed"
          class="mb-1 px-2.5 text-[10px] font-medium uppercase tracking-[0.06em]"
          :style="{ color: 'var(--jh-muted)' }"
        >
          {{ group.label }}
        </p>
        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.id">
            <button
              type="button"
              class="flex w-full items-center rounded-lg text-left transition-colors"
              :class="collapsed ? 'justify-center px-0 py-2' : 'gap-2 px-2.5 py-1.5'"
              :title="collapsed ? item.label : undefined"
              :style="
                isActive(item)
                  ? { background: 'var(--jh-active)', color: 'var(--jh-text)' }
                  : { color: 'var(--jh-muted)' }
              "
              @click="go(item)"
            >
              <i :class="[item.icon, 'w-3.5 text-center text-[12px] opacity-90']" aria-hidden="true" />
              <span v-if="!collapsed" class="truncate font-medium tracking-tight">{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </div>

      <div v-if="!collapsed">
        <p
          class="mb-1 px-2.5 text-[10px] font-medium uppercase tracking-[0.06em]"
          :style="{ color: 'var(--jh-muted)' }"
        >
          Customizations
        </p>
        <div
          class="space-y-1.5 rounded-lg px-2.5 py-2"
          :style="{ background: 'var(--jh-surface-2)' }"
        >
          <label class="flex items-center justify-between gap-2" :style="{ color: 'var(--jh-muted)' }">
            <span class="inline-flex items-center gap-2">
              <i class="fas fa-text-height w-3.5 text-center text-[11px] opacity-80" aria-hidden="true" />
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
            class="w-full accent-blue-500"
            @input="onFontInput"
          />
          <button
            type="button"
            class="flex w-full items-center gap-2 rounded-md px-0.5 py-1 text-left transition-colors"
            :style="{ color: 'var(--jh-muted)' }"
            :aria-pressed="settingsStore.dark"
            @click="toggleDark"
          >
            <i
              :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'"
              class="w-3.5 text-center text-[11px]"
              aria-hidden="true"
            />
            <span>{{ settingsStore.dark ? 'Light mode' : 'Dark mode' }}</span>
          </button>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-1">
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg"
          :style="{ color: 'var(--jh-muted)' }"
          :title="settingsStore.dark ? 'Light mode' : 'Dark mode'"
          @click="toggleDark"
        >
          <i :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'" class="text-[12px]" />
        </button>
      </div>
    </nav>

    <div class="mt-auto space-y-1.5 border-t p-2" :style="{ borderColor: 'var(--jh-border)' }">
      <button
        v-if="!collapsed"
        type="button"
        class="w-full rounded-lg px-2.5 py-1.5 text-center font-medium transition-colors"
        :style="{ background: 'var(--jh-active)', color: 'var(--jh-text)' }"
      >
        Invite teammates
      </button>
      <button
        type="button"
        class="flex w-full items-center rounded-lg text-left transition-colors"
        :class="collapsed ? 'justify-center py-2' : 'gap-2 px-2.5 py-1.5'"
        :style="{ color: 'var(--jh-muted)' }"
        :title="collapsed ? 'My settings' : undefined"
      >
        <i class="fas fa-gear w-3.5 text-center text-[12px]" aria-hidden="true" />
        <span v-if="!collapsed">My settings</span>
      </button>
      <div
        class="flex items-center rounded-lg"
        :class="collapsed ? 'justify-center py-1' : 'gap-2 px-1.5 py-1'"
      >
        <div
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
          :style="{ background: 'var(--jh-surface-2)', color: 'var(--jh-text)' }"
          title="JackHolding"
        >
          JH
        </div>
        <div v-if="!collapsed" class="min-w-0">
          <p class="truncate font-medium tracking-tight" :style="{ color: 'var(--jh-text)' }">JackHolding</p>
          <p class="truncate text-[10px]" :style="{ color: 'var(--jh-muted)' }">Roster instance</p>
        </div>
      </div>
    </div>
  </aside>
</template>
