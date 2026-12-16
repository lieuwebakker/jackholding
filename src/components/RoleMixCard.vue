<script setup>
import { computed } from 'vue';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';
const props = defineProps({
  /** Live rows from useOverviewDashboard → roleDistribution. */
  distribution: { type: Array, default: () => [] },
});

const { scalingStyles } = useScaling();
const styles = computed(() => scalingStyles?.value ?? scalingStyles ?? {});

const labelStyle = computed(() => (
  styles.value?.smallFontSize
  || { fontSize: `${Math.max(10, Number(settingsStore.fontSize) - 2)}px` }
));
const titleStyle = computed(() => (
  styles.value?.subtitleFontSize
  || { fontSize: `${Math.max(12, Number(settingsStore.fontSize) + 1)}px` }
));

const list = computed(() => (
  Array.isArray(props.distribution) ? props.distribution : []
));

const total = computed(() => (
  list.value.reduce((n, row) => n + (Number(row.count) || 0), 0)
));
</script>

<template>
  <section
    class="min-w-0 rounded-xl border p-4"
    :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
  >
    <h2
      class="font-semibold tracking-tight"
      :style="[{ color: 'var(--jh-text)' }, titleStyle]"
    >
      Role mix
    </h2>
    <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
      Primary role · {{ total }} total
    </p>

    <div class="mt-3 space-y-3">
      <p
        v-if="!list.length"
        :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
      >
        No persons with roles yet.
      </p>
      <div
        v-else
        class="flex h-3 overflow-hidden rounded-lg"
        :style="{ background: 'var(--jh-surface-2)' }"
      >
        <div
          v-for="item in list"
          :key="item.name"
          class="h-full"
          :style="{
            width: `${Math.max(item.percentage, item.count ? 0.5 : 0)}%`,
            backgroundColor: item.color,
          }"
          :title="`${item.name}: ${item.count} (${Math.round(item.percentage)}%)`"
        />
      </div>

      <div v-if="list.length" class="space-y-1.5">
        <div
          v-for="item in list"
          :key="`leg-${item.name}`"
          class="flex items-center justify-between gap-2"
        >
          <div class="flex min-w-0 items-center gap-2">
            <span
              class="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              :style="{ backgroundColor: item.color }"
            />
            <span
              class="truncate"
              :style="[{ color: 'var(--jh-text)' }, labelStyle]"
            >
              {{ item.name }}
            </span>
          </div>
          <span
            class="shrink-0 tabular-nums"
            :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
          >
            {{ item.count }} · {{ Math.round(item.percentage) }}%
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
