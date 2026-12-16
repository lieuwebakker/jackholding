<script setup>
import { computed, ref } from 'vue';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';
import {
  activityMeta,
  activityCountsForUser,
  activityStats,
  buildHeatmapWeeks,
  listActivityUsers,
  monthLabelsForWeeks,
} from '../activityLog.js';

const { scalingStyles } = useScaling();
const styles = computed(() => scalingStyles?.value ?? scalingStyles ?? {});

const users = listActivityUsers();
const selectedUserId = ref(users[0]?.id || '');

const labelStyle = computed(() => (
  styles.value?.smallFontSize
  || { fontSize: `${Math.max(10, Number(settingsStore.fontSize) - 2)}px` }
));
const titleStyle = computed(() => (
  styles.value?.titleFontSize || { fontSize: `${Math.max(16, Number(settingsStore.fontSize) + 4)}px` }
));
/** Same as product card titles (Browser / folder, …). */
const cardTitleStyle = computed(() => (
  styles.value?.subtitleFontSize || { fontSize: `${Math.max(12, Number(settingsStore.fontSize) + 1)}px` }
));

/** User control: smaller type, ~25% wider box, ellipsis on long names. */
const USER_SELECT_WIDTH_PX = Math.round(112 * 1.25);
const userSelectStyle = computed(() => ({
  fontSize: `${Math.max(10, Number(settingsStore.fontSize) - 3)}px`,
  borderColor: 'var(--jh-border)',
  color: 'var(--jh-text)',
  width: `${USER_SELECT_WIDTH_PX}px`,
  maxWidth: `${USER_SELECT_WIDTH_PX}px`,
  textOverflow: 'ellipsis',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
}));

/** Fixed cell geometry — sized to fit a 2-col (of 4) card width. */
const CELL_PX = 8;
const GAP_PX = 2;
const WEEK_GAP_PX = 2;
const CELL_RADIUS = '2px';

const counts = computed(() => (
  activityCountsForUser(selectedUserId.value, 'all')
));

const weeks = computed(() => buildHeatmapWeeks(counts.value));
const months = computed(() => monthLabelsForWeeks(weeks.value));
const stats = computed(() => activityStats(counts.value));

/**
 * Lighter mid blues, same dark peak.
 * Light empty ≈ near white; dark empty ≈ near surface.
 */
const LEVEL = computed(() => (
  settingsStore.dark
    ? ['#222222', '#1e3a5f', '#2563a8', '#3b82f6', '#1a6ef0']
    : ['#f0f0f0', '#dbeafe', '#bfdbfe', '#60a5fa', '#1a6ef0']
));

function cellTitle(day) {
  const label = day.date.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  return `${label}: ${day.n} ${activityMeta.metricLabel.toLowerCase()}`;
}

function formatMonth(ym) {
  if (!ym) return '—';
  const [y, m] = String(ym).split('-').map(Number);
  const d = new Date(y, (m || 1) - 1, 1);
  return d.toLocaleDateString(undefined, { month: 'long' });
}

function formatDay(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Pixel offset for packed week columns (tight week gap). */
function weekLeftPx(index) {
  return index * (CELL_PX + WEEK_GAP_PX);
}

const gridMinWidth = computed(() => {
  const n = weeks.value.length || 53;
  return n * CELL_PX + Math.max(0, n - 1) * WEEK_GAP_PX;
});
</script>

<template>
  <section
    class="rounded-xl border p-4"
    :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
  >
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <h2
          class="font-semibold tracking-tight"
          :style="[{ color: 'var(--jh-text)' }, cardTitleStyle]"
        >
          {{ activityMeta.title }}
        </h2>
        <p class="mt-1 flex items-baseline gap-1.5">
          <span
            class="font-semibold tabular-nums tracking-tight"
            :style="[{ color: 'var(--jh-text)' }, titleStyle]"
          >
            {{ stats.total.toLocaleString() }}
          </span>
          <span :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
            {{ activityMeta.metricLabel.toLowerCase() }}
          </span>
        </p>
      </div>

      <label class="inline-flex items-center gap-1.5" :style="labelStyle">
        <span :style="{ color: 'var(--jh-muted)' }">User</span>
        <select
          v-model="selectedUserId"
          class="rounded-lg border bg-transparent px-2.5 py-1.5 outline-none"
          :style="userSelectStyle"
          :title="users.find((u) => u.id === selectedUserId)?.name || ''"
        >
          <option v-for="u in users" :key="u.id" :value="u.id">
            {{ u.name }}
          </option>
        </select>
      </label>
    </div>

    <!-- Packed weeks (small gap); fixed cell size — no font scaling. -->
    <div class="mt-4 w-full min-w-0 overflow-x-auto">
      <div class="relative" :style="{ minWidth: `${gridMinWidth}px` }">
        <div class="relative mb-1 h-4" :style="labelStyle">
          <span
            v-for="(m, i) in months"
            :key="`m-${m.label}-${i}`"
            class="absolute top-0 whitespace-nowrap capitalize"
            :style="{
              left: `${weekLeftPx(m.index)}px`,
              color: 'var(--jh-muted)',
            }"
          >
            {{ m.label }}
          </span>
        </div>

        <div class="flex" :style="{ gap: `${WEEK_GAP_PX}px` }">
          <div
            v-for="(week, wi) in weeks"
            :key="`w-${wi}`"
            class="flex flex-col"
            :style="{ gap: `${GAP_PX}px` }"
          >
            <div
              v-for="day in week"
              :key="day.key"
              :title="cellTitle(day)"
              :style="{
                width: `${CELL_PX}px`,
                height: `${CELL_PX}px`,
                borderRadius: CELL_RADIUS,
                background: LEVEL[day.level] || LEVEL[0],
              }"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      :style="labelStyle"
    >
      <div>
        <p :style="{ color: 'var(--jh-muted)' }">Most active month</p>
        <p class="font-medium capitalize" :style="{ color: 'var(--jh-text)' }">
          {{ formatMonth(stats.mostActiveMonth?.month) }}
        </p>
      </div>
      <div>
        <p :style="{ color: 'var(--jh-muted)' }">Most active day</p>
        <p class="font-medium" :style="{ color: 'var(--jh-text)' }">
          {{ formatDay(stats.mostActiveDay?.day) }}
        </p>
      </div>
      <div>
        <p :style="{ color: 'var(--jh-muted)' }">Longest streak</p>
        <p class="font-medium" :style="{ color: 'var(--jh-text)' }">
          {{ stats.longestStreak }} days
        </p>
      </div>
      <div>
        <p :style="{ color: 'var(--jh-muted)' }">Current streak</p>
        <p class="font-medium" :style="{ color: 'var(--jh-text)' }">
          {{ stats.currentStreak }} days
        </p>
      </div>
    </div>

    <div class="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2" :style="labelStyle">
      <span :style="{ color: 'var(--jh-muted)' }">Less</span>
      <span
        v-for="(c, i) in LEVEL"
        :key="`lg-${i}`"
        class="inline-block"
        :style="{
          width: `${CELL_PX}px`,
          height: `${CELL_PX}px`,
          borderRadius: CELL_RADIUS,
          background: c,
        }"
      />
      <span :style="{ color: 'var(--jh-muted)' }">More</span>
      <span class="ml-auto max-w-xl" :style="{ color: 'var(--jh-label, var(--jh-muted))' }">
        Seed in repo · runtime via localStorage
      </span>
    </div>
  </section>
</template>
