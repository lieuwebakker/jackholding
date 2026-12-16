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

const counts = computed(() => (
  activityCountsForUser(selectedUserId.value, selectedChannel.value)
));

const weeks = computed(() => buildHeatmapWeeks(counts.value));
const months = computed(() => monthLabelsForWeeks(weeks.value));
const stats = computed(() => activityStats(counts.value));

const selectedUser = computed(() => (
  users.find((u) => u.id === selectedUserId.value) || null
));

/** Month label under each week column (only when month changes). */
const monthLabelByWeek = computed(() => {
  const out = weeks.value.map(() => '');
  months.value.forEach((m) => {
    if (m.index >= 0 && m.index < out.length) out[m.index] = m.label;
  });
  return out;
});

/** Row labels for Sun→Sat columns (GitHub-style: Mon / Wed / Fri). */
const weekdayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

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

    <!--
      GitHub-style: fixed 10px cells × 7 weekdays. Columns spaced to fill width;
      cell size is NOT tied to Framework fontSize.
    -->
    <div class="mt-4 w-full min-w-0">
      <div class="mb-1 flex w-full" :style="labelStyle">
        <span class="w-6 shrink-0" aria-hidden="true" />
        <div class="flex min-w-0 flex-1 justify-between">
          <span
            v-for="(label, wi) in monthLabelByWeek"
            :key="`m-${wi}`"
            class="w-[10px] truncate text-center"
            :style="{ color: 'var(--jh-muted)', visibility: label ? 'visible' : 'hidden' }"
          >
            {{ label || '·' }}
          </span>
        </div>
      </div>

      <div class="flex w-full items-start">
        <div
          class="mr-1 flex w-5 shrink-0 flex-col gap-[2px]"
          :style="[labelStyle, { color: 'var(--jh-muted)' }]"
          aria-hidden="true"
        >
          <span
            v-for="(lbl, i) in weekdayLabels"
            :key="`wd-${i}`"
            class="flex h-[10px] items-center leading-none"
          >
            {{ lbl }}
          </span>
        </div>

        <div class="flex min-w-0 flex-1 justify-between">
          <div
            v-for="(week, wi) in weeks"
            :key="`w-${wi}`"
            class="flex flex-col gap-[2px]"
          >
            <div
              v-for="day in week"
              :key="day.key"
              class="h-[10px] w-[10px] rounded-[2px]"
              :title="cellTitle(day)"
              :style="{
                background: LEVEL[day.level] || LEVEL[0],
                boxShadow: day.level === 0 ? 'inset 0 0 0 1px var(--jh-border)' : 'none',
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
        class="inline-block rounded-[2px]"
        :style="{ width: '10px', height: '10px', background: c }"
      />
      <span :style="{ color: 'var(--jh-muted)' }">More</span>
      <span class="ml-auto max-w-xl" :style="{ color: 'var(--jh-label, var(--jh-muted))' }">
        Seed in repo · runtime via localStorage
      </span>
    </div>
  </section>
</template>
