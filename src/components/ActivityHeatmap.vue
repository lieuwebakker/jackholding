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

/** Fixed cell geometry — sized to fit a 2-col (of 4) card width. */
const CELL_PX = 8;
const GAP_PX = 2;
const WEEK_GAP_PX = 2;
const CELL_RADIUS = '2px';

const counts = computed(() => (
  activityCountsForUser(selectedUserId.value, selectedChannel.value)
));

const weeks = computed(() => buildHeatmapWeeks(counts.value));
const months = computed(() => monthLabelsForWeeks(weeks.value));
const stats = computed(() => activityStats(counts.value));

const selectedUser = computed(() => (
  users.find((u) => u.id === selectedUserId.value) || null
));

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
          class="inline-flex overflow-hidden rounded-lg p-0.5"
          :style="{ background: 'var(--jh-surface-2)' }"
          role="group"
          aria-label="Channel filter"
        >
          <button
            v-for="ch in channels"
            :key="ch"
            type="button"
            class="rounded-md px-2.5 py-1 capitalize transition-colors"
            :style="[
              labelStyle,
              selectedChannel === ch
                ? {
                    background: 'var(--jh-surface)',
                    color: 'var(--jh-text)',
                    fontWeight: 500,
                    boxShadow: '0 0 0 1px var(--jh-border)',
                  }
                : { color: 'var(--jh-muted)' },
            ]"
            @click="selectedChannel = ch"
          >
            {{ ch }}
          </button>
        </div>
      </div>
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

    <div class="mt-3 flex flex-wrap items-center gap-2" :style="labelStyle">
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
