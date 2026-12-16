<script setup>
import { computed, ref } from 'vue';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';
import {
  activityMeta,
  activityCountsForUser,
  activityStats,
  buildHeatmapWeeks,
  listActivityChannels,
  listActivityUsers,
  monthLabelsForWeeks,
} from '../activityLog.js';

const { scalingStyles } = useScaling();
const styles = computed(() => scalingStyles?.value ?? scalingStyles ?? {});

const users = listActivityUsers();
const channels = listActivityChannels();

const selectedUserId = ref(users[0]?.id || '');
const selectedChannel = ref('all');

const labelStyle = computed(() => (
  styles.value?.smallFontSize
  || { fontSize: `${Math.max(10, Number(settingsStore.fontSize) - 2)}px` }
));
const bodyStyle = computed(() => (
  styles.value?.textFontSize || { fontSize: `${Number(settingsStore.fontSize) || 14}px` }
));
const titleStyle = computed(() => (
  styles.value?.titleFontSize || { fontSize: `${Math.max(16, Number(settingsStore.fontSize) + 4)}px` }
));

const cellPx = computed(() => {
  const base = Number(settingsStore.fontSize) || 14;
  return Math.max(8, Math.round(base * 0.75));
});

const gapPx = computed(() => Math.max(2, Math.round(cellPx.value / 4)));

const counts = computed(() => (
  activityCountsForUser(selectedUserId.value, selectedChannel.value)
));

const weeks = computed(() => buildHeatmapWeeks(counts.value));
const months = computed(() => monthLabelsForWeeks(weeks.value));
const stats = computed(() => activityStats(counts.value));

const selectedUser = computed(() => (
  users.find((u) => u.id === selectedUserId.value) || null
));

const LEVEL = [
  'var(--jh-surface-2)',
  '#bfdbfe',
  '#60a5fa',
  '#2563eb',
  '#1e3a8a',
];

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
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

function formatDay(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
</script>

<template>
  <section
    class="rounded-xl border p-4"
    :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
  >
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <p :style="[{ color: 'var(--jh-muted)' }, labelStyle]">{{ activityMeta.title }}</p>
        <p
          class="mt-1 font-semibold tabular-nums tracking-tight"
          :style="[{ color: 'var(--jh-text)' }, titleStyle]"
        >
          {{ stats.total.toLocaleString() }}
        </p>
        <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
          {{ activityMeta.metricLabel }}
          <span v-if="selectedUser"> · {{ selectedUser.name }}</span>
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <label class="inline-flex items-center gap-1.5" :style="labelStyle">
          <span :style="{ color: 'var(--jh-muted)' }">User</span>
          <select
            v-model="selectedUserId"
            class="rounded-lg border bg-transparent px-2 py-1 outline-none"
            :style="[
              bodyStyle,
              { borderColor: 'var(--jh-border)', color: 'var(--jh-text)' },
            ]"
          >
            <option v-for="u in users" :key="u.id" :value="u.id">
              {{ u.name }}
            </option>
          </select>
        </label>

        <div
          class="inline-flex overflow-hidden rounded-full border"
          :style="{ borderColor: 'var(--jh-border)' }"
          role="group"
          aria-label="Channel filter"
        >
          <button
            v-for="ch in channels"
            :key="ch"
            type="button"
            class="px-2.5 py-1 capitalize transition-colors"
            :style="[
              labelStyle,
              selectedChannel === ch
                ? { background: 'var(--jh-surface-2)', color: 'var(--jh-text)', fontWeight: 500 }
                : { color: 'var(--jh-muted)' },
            ]"
            @click="selectedChannel = ch"
          >
            {{ ch }}
          </button>
        </div>
      </div>
    </div>

    <div class="mt-4 overflow-x-auto">
      <div
        class="mb-1 grid"
        :style="{
          gridTemplateColumns: `repeat(${weeks.length}, ${cellPx}px)`,
          columnGap: `${gapPx}px`,
          minWidth: `${weeks.length * (cellPx + gapPx)}px`,
        }"
      >
        <span
          v-for="(m, i) in months"
          :key="`${m.label}-${i}`"
          :style="[
            labelStyle,
            {
              gridColumn: m.index + 1,
              color: 'var(--jh-muted)',
            },
          ]"
        >
          {{ m.label }}
        </span>
      </div>

      <div
        class="grid"
        :style="{
          gridTemplateColumns: `repeat(${weeks.length}, ${cellPx}px)`,
          columnGap: `${gapPx}px`,
          rowGap: `${gapPx}px`,
          minWidth: `${weeks.length * (cellPx + gapPx)}px`,
        }"
      >
        <template v-for="(week, wi) in weeks" :key="`w-${wi}`">
          <div
            v-for="(day, di) in week"
            :key="day.key"
            class="rounded-[3px]"
            :title="cellTitle(day)"
            :style="{
              width: `${cellPx}px`,
              height: `${cellPx}px`,
              gridColumn: wi + 1,
              gridRow: di + 1,
              background: LEVEL[day.level] || LEVEL[0],
            }"
          />
        </template>
      </div>
    </div>

    <div
      class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      :style="labelStyle"
    >
      <div>
        <p :style="{ color: 'var(--jh-muted)' }">Most active month</p>
        <p class="font-medium" :style="{ color: 'var(--jh-text)' }">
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

    <div class="mt-3 flex flex-wrap items-center gap-2" :style="labelStyle">
      <span :style="{ color: 'var(--jh-muted)' }">Less</span>
      <span
        v-for="(c, i) in LEVEL"
        :key="`lg-${i}`"
        class="inline-block rounded-[3px]"
        :style="{ width: `${cellPx}px`, height: `${cellPx}px`, background: c }"
      />
      <span :style="{ color: 'var(--jh-muted)' }">More</span>
      <span class="ml-auto max-w-xl" :style="{ color: 'var(--jh-label, var(--jh-muted))' }">
        Seed in repo · runtime via localStorage
      </span>
    </div>
  </section>
</template>
