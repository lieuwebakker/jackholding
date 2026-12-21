<script setup>
import { computed } from 'vue';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';

const props = defineProps({
  /** Live rows from useOverviewDashboard → roleDistribution. */
  distribution: { type: Array, default: () => [] },
  /** Dense = embed in Instance card (no outer chrome). */
  dense: { type: Boolean, default: false },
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
    class="min-w-0"
    :class="dense ? '' : 'rounded-xl border p-4'"
    :style="dense
      ? undefined
      : { borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
  >
    <template v-if="!dense">
      <h2
        class="font-semibold tracking-tight"
        :style="[{ color: 'var(--jh-text)' }, titleStyle]"
      >
        Role mix
      </h2>
      <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
        Primary role · {{ total }} total
      </p>
    </template>

    <div :class="dense ? 'space-y-2' : 'mt-3 space-y-3'">
      <p
        v-if="!list.length"
        :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
      >
        No persons with roles yet.
      </p>
      <template v-else>
        <div
          class="flex overflow-hidden rounded-lg"
          :class="dense ? 'h-2' : 'h-3'"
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

        <div
          :class="dense
            ? 'grid grid-cols-2 gap-x-3 gap-y-1'
            : 'space-y-1.5'"
        >
          <div
            v-for="item in list"
            :key="`leg-${item.name}`"
            class="flex items-center justify-between gap-2"
          >
            <div class="flex min-w-0 items-center gap-1.5">
              <span
                class="inline-block shrink-0 rounded-full"
                :class="dense ? 'h-2 w-2' : 'h-2.5 w-2.5'"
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
      </template>
    </div>
  </section>
</template>
