<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore, toggleDark, setFontSize } from '../settingsStore.js';
import { shellStore, toggleSidebarCollapsed } from '../shellStore.js';
import { instanceConfig, createInstanceNav } from '../instanceConfig.js';
import { applyRosterPanel, applyRosterTab } from '../rosterNav.js';

const route = useRoute();
const router = useRouter();
const { scalingStyles } = useScaling();

const navGroups = createInstanceNav(instanceConfig);
const search = defineModel('search', { type: String, default: '' });

const collapsed = computed(() => shellStore.collapsed);
const activePath = computed(() => route.path);
const activePanel = computed(() => String(route.query.panel || ''));
const activeTab = computed(() => String(route.query.tab || ''));

/** Scaled icons — iets groter dan body (iconSizeLarge = base+2). */
const navIconStyle = computed(() => {
  const s = scalingStyles?.value ?? scalingStyles;
  return s?.iconSizeLarge || s?.iconSize || { fontSize: `${Math.max(14, Number(settingsStore.fontSize) + 2)}px` };
});

function isActive(item) {
  if (item.to === '/') return activePath.value === '/';
  if (activePath.value !== item.to && !activePath.value.startsWith(`${item.to}/`)) {
    return false;
  }
  if (item.panel) return activePanel.value === item.panel;
  if (item.tab) {
    if (activePanel.value) return false;
    return !activeTab.value || activeTab.value === item.tab;
  }
  return !activePanel.value && !activeTab.value;
}

function go(item) {
  if (item.panel) {
    applyRosterPanel(item.panel);
    router.push({ path: item.to, query: { panel: item.panel } });
    return;
  }
  if (item.tab) {
    applyRosterTab(item.tab);
    router.push({ path: item.to, query: { tab: item.tab } });
    return;
  }
  router.push({ path: item.to, query: {} });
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
    class="jh-shell sticky top-0 z-20 flex h-screen shrink-0 flex-col self-start overflow-hidden border-r transition-[width] duration-200 ease-out"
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
          class="fas fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
          :style="[{ color: 'var(--jh-label)' }, navIconStyle]"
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
        <i
          :class="collapsed ? 'fas fa-angles-right' : 'fas fa-angles-left'"
          :style="navIconStyle"
        />
      </button>
    </div>

    <nav class="mt-4 flex-1 space-y-4 overflow-y-auto px-2 pb-3">
      <div v-for="group in navGroups" :key="group.id">
        <p v-if="group.label && !collapsed" class="jh-nav-label mb-1.5 px-3">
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
                :class="[item.icon, 'w-5 shrink-0 text-center']"
                :style="[
                  navIconStyle,
                  { color: isActive(item) ? 'var(--jh-text)' : 'var(--jh-label)' },
                ]"
                aria-hidden="true"
              />
              <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>

    <div class="mt-auto space-y-2 border-t p-2.5 pb-9" :style="{ borderColor: 'var(--jh-border)' }">
      <div v-if="!collapsed">
        <p class="jh-nav-label mb-1.5 px-1">Settings</p>
        <div
          class="space-y-2 rounded-xl px-3 py-2.5"
          :style="{ background: 'var(--jh-surface-2)' }"
        >
          <label class="flex items-center justify-between gap-2" :style="{ color: 'var(--jh-muted)' }">
            <span class="inline-flex items-center gap-2">
              <i
                class="fas fa-text-height w-5 shrink-0 text-center"
                :style="[{ color: 'var(--jh-label)' }, navIconStyle]"
                aria-hidden="true"
              />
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
              class="w-5 shrink-0 text-center"
              :style="[{ color: 'var(--jh-label)' }, navIconStyle]"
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
          <i :class="settingsStore.dark ? 'fas fa-sun' : 'fas fa-moon'" :style="navIconStyle" />
        </button>
      </div>

      <div
        class="flex items-center rounded-xl"
        :class="collapsed ? 'justify-center py-1' : 'gap-2.5 px-2 py-1.5'"
      >
        <div
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px]"
          :style="{ background: 'var(--jh-surface-2)', color: 'var(--jh-text)', fontWeight: 500 }"
          :title="instanceConfig.name"
        >
          {{ instanceConfig.initials }}
        </div>
        <div v-if="!collapsed" class="min-w-0">
          <p class="truncate" :style="{ color: 'var(--jh-text)', fontWeight: 500 }">
            {{ instanceConfig.name }}
          </p>
          <p class="truncate text-[12px]" :style="{ color: 'var(--jh-label)', fontWeight: 400 }">
            {{ instanceConfig.productSubtitle }}
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>
