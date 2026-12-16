<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';
import { instanceConfig } from '../instanceConfig.js';
import ActivityHeatmap from '../components/ActivityHeatmap.vue';

const router = useRouter();
const { scalingStyles, fontSizes } = useScaling();

const styles = computed(() => scalingStyles?.value ?? scalingStyles ?? {});
const fonts = computed(() => fontSizes?.value ?? fontSizes ?? {});

/** Same scale as sidebar nav icons (iconSizeLarge = base+2). */
const iconStyle = computed(() => (
  styles.value?.iconSizeLarge
  || styles.value?.iconSize
  || { fontSize: `${Math.max(14, Number(settingsStore.fontSize) + 2)}px` }
));

const iconSmallStyle = computed(() => (
  styles.value?.iconSizeSmall
  || styles.value?.iconSizeTiny
  || { fontSize: `${Math.max(10, Number(settingsStore.fontSize) - 2)}px` }
));

const labelStyle = computed(() => (
  styles.value?.smallFontSize || { fontSize: fonts.value?.label || `${Math.max(10, Number(settingsStore.fontSize) - 2)}px` }
));

const bodyStyle = computed(() => (
  styles.value?.textFontSize || { fontSize: `${Number(settingsStore.fontSize) || 14}px` }
));

const titleStyle = computed(() => (
  styles.value?.titleFontSize || { fontSize: `${Math.max(16, Number(settingsStore.fontSize) + 4)}px` }
));

const heroStyle = computed(() => (
  styles.value?.largeFontSize
  || { fontSize: `${Math.max(16, Number(settingsStore.fontSize) + 4)}px` }
));

const subtitleStyle = computed(() => (
  styles.value?.subtitleFontSize || { fontSize: `${Math.max(12, Number(settingsStore.fontSize) + 1)}px` }
));

/** Thin track that still follows Framework font size (≈ base/5, min 2px). */
const progressTrackStyle = computed(() => {
  const base = Number(settingsStore.fontSize) || 14;
  const h = Math.max(2, Math.round(base / 5));
  return {
    height: `${h}px`,
    background: 'var(--jh-surface-2)',
  };
});

const buttonPadStyle = computed(() => (
  styles.value?.buttonPadding || styles.value?.settingsButtonPadding || {}
));

/** Regular (outline) icons — thin lines; only glyphs that exist in FA Free Regular. */
const products = [
  {
    id: 'roster',
    title: 'Roster',
    description: 'Role ↔ Crew ↔ Unit planning — Native timeline, seeds, Preferences.',
    icon: 'far fa-calendar-days',
    to: '/roster',
  },
  {
    id: 'features',
    title: 'Features board',
    description: 'Module info, data layer, workflow and tickets inside Roster.',
    icon: 'far fa-file-lines',
    to: '/roster',
  },
  {
    id: 'native',
    title: 'Native timeline',
    description: 'Vue timeline lanes and bars — same chrome as Features roster.',
    icon: 'far fa-window-maximize',
    to: '/roster',
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'KPIs for units, roles, persons and planned hours.',
    icon: 'far fa-chart-bar',
    to: '/roster',
  },
  {
    id: 'persist',
    title: 'Browser / folder',
    description: 'localStorage keys + optional Chrome/Edge folder sync.',
    icon: 'far fa-hard-drive',
    to: '/roster',
  },
  {
    id: 'packages',
    title: 'Packages',
    description: 'panadero-roster + shared styling / components / datatable.',
    icon: 'far fa-clone',
    to: '/roster',
  },
];

function open(to) {
  router.push(to);
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-5 py-6 md:px-7 md:py-8">
    <h1
      class="font-semibold tracking-tight"
      :style="[{ color: 'var(--jh-text)' }, heroStyle]"
    >
      Welcome to {{ instanceConfig.name }}
    </h1>
    <p
      class="mt-1.5 max-w-xl leading-snug"
      :style="[{ color: 'var(--jh-muted)' }, bodyStyle]"
    >
      Standalone roster instance — thin Vite host around panadero-roster. No Laravel shell.
    </p>

    <div class="mt-6 grid gap-3 md:grid-cols-2">
      <section
        class="rounded-xl border p-4"
        :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
      >
        <p :style="[{ color: 'var(--jh-muted)' }, labelStyle]">Instance</p>
        <p
          class="mt-1.5 font-semibold tracking-tight"
          :style="[{ color: 'var(--jh-text)' }, titleStyle]"
        >
          {{ instanceConfig.name }}
        </p>
        <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
          Product host · sibling of i3v2-bots
        </p>
        <div class="mt-3 overflow-hidden rounded-full" :style="progressTrackStyle">
          <div class="h-full w-[72%] rounded-full bg-blue-500" />
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-lg bg-blue-600 font-medium text-white hover:bg-blue-500"
            :style="[buttonPadStyle, bodyStyle]"
            @click="open('/roster')"
          >
            Open Roster
          </button>
        </div>
      </section>

      <section
        class="rounded-xl border p-4"
        :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
      >
        <p :style="[{ color: 'var(--jh-muted)' }, labelStyle]">Stack</p>
        <p
          class="mt-1.5 font-semibold tracking-tight"
          :style="[{ color: 'var(--jh-text)' }, titleStyle]"
        >
          panadero-roster
        </p>
        <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
          v0.5.109 · memory + localStorage · optional folder
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <a
            href="https://github.com/lieuwebakker/jackholding"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg border font-medium transition-colors"
            :style="[
              buttonPadStyle,
              bodyStyle,
              { borderColor: 'var(--jh-border)', color: 'var(--jh-text)' },
            ]"
          >
            Host repo
          </a>
          <button
            type="button"
            class="rounded-lg border font-medium"
            :style="[
              buttonPadStyle,
              bodyStyle,
              { borderColor: 'var(--jh-border)', color: 'var(--jh-text)' },
            ]"
            @click="open('/roster')"
          >
            Preferences
          </button>
        </div>
      </section>
    </div>

    <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <button
        v-for="card in products"
        :key="card.id"
        type="button"
        class="group rounded-xl border p-4 text-left transition-colors"
        :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
        @click="open(card.to)"
      >
        <div class="flex items-start justify-between gap-2">
          <i
            :class="card.icon"
            class="leading-none"
            :style="[iconStyle, { color: 'var(--jh-text)' }]"
            aria-hidden="true"
          />
          <i
            class="far fa-arrow-up-right-from-square opacity-0 transition-opacity group-hover:opacity-70"
            :style="[iconSmallStyle, { color: 'var(--jh-muted)' }]"
            aria-hidden="true"
          />
        </div>
        <h2
          class="mt-3 font-semibold tracking-tight"
          :style="[{ color: 'var(--jh-text)' }, subtitleStyle]"
        >
          {{ card.title }}
        </h2>
        <p class="mt-1 leading-snug" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
          {{ card.description }}
        </p>
      </button>
    </div>

    <div class="mt-5">
      <ActivityHeatmap />
    </div>
  </div>
</template>
