<script setup>
import { computed } from 'vue';
import { useScaling } from 'panadero-shared-styling';
import { settingsStore } from '../settingsStore.js';
/** Dense = inline rows for Instance card (replaces thin status bar). */
const props = defineProps({
  dense: { type: Boolean, default: false },
  /** Live rows from useOverviewDashboard → unitReadiness. */
  rows: { type: Array, default: () => [] },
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

const list = computed(() => (Array.isArray(props.rows) ? props.rows : []));

const statusDot = {
  strong: 'bg-emerald-500',
  ok: 'bg-sky-500',
  thin: 'bg-amber-500',
  empty: 'bg-slate-400',
};

const barH = computed(() => (props.dense ? '4px' : '8px'));

/** Dense 2-col: drop "Site " prefix to save width. */
function shortName(name) {
  return String(name || '').replace(/^Site\s+/i, '');
}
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
        Unit readiness
      </h2>
      <p class="mt-0.5" :style="[{ color: 'var(--jh-muted)' }, labelStyle]">
        Home persons · mark = 2× slot target · fleet scale
      </p>
    </template>

    <p
      v-if="!list.length"
      :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
    >
      No units yet.
    </p>

    <div
      v-else
      :class="dense
        ? 'grid grid-cols-2 gap-x-3 gap-y-1.5'
        : 'mt-3 space-y-2.5'"
    >
      <div
        v-for="row in list"
        :key="row.id"
        class="min-w-0"
        :class="dense ? 'flex items-center gap-1.5' : ''"
      >
        <div
          class="flex items-center justify-between gap-1.5"
          :class="dense ? 'w-[4.75rem] shrink-0' : 'mb-1'"
        >
          <div class="flex min-w-0 items-center gap-1">
            <span
              class="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
              :class="statusDot[row.status] || statusDot.empty"
              aria-hidden="true"
            />
            <span
              class="truncate font-medium"
              :style="[{ color: 'var(--jh-text)' }, labelStyle]"
              :title="row.name"
            >
              {{ dense ? shortName(row.name) : row.name }}
            </span>
          </div>
          <span
            v-if="!dense"
            class="shrink-0 tabular-nums"
            :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
          >
            {{ row.home }} / {{ row.target }}
          </span>
        </div>

        <div
          class="relative min-w-0 flex-1 overflow-hidden rounded"
          :style="{
            height: barH,
            background: 'var(--jh-surface-2)',
          }"
        >
          <div
            class="h-full rounded bg-emerald-500/80"
            :style="{ width: `${row.homePct || 0}%` }"
            :title="`Home ${row.home}`"
          />
          <div
            class="pointer-events-none absolute top-0 bottom-0 w-0.5"
            :style="{
              left: `calc(${row.targetPct || 0}% - 1px)`,
              background: 'var(--jh-text)',
              opacity: 0.75,
            }"
            :title="`2× target ${row.target}`"
          />
        </div>

        <span
          v-if="dense"
          class="w-9 shrink-0 text-right tabular-nums"
          :style="[{ color: 'var(--jh-muted)' }, labelStyle]"
        >
          {{ row.home }}/{{ row.target }}
        </span>
      </div>

      <div
        v-if="!dense"
        class="flex flex-wrap gap-3 pt-0.5"
        :style="labelStyle"
      >
        <span class="inline-flex items-center gap-1.5" :style="{ color: 'var(--jh-muted)' }">
          <span class="inline-block h-2 w-3 rounded bg-emerald-500/80" /> Home
        </span>
        <span class="inline-flex items-center gap-1.5" :style="{ color: 'var(--jh-muted)' }">
          <span
            class="inline-block h-2 w-0.5"
            :style="{ background: 'var(--jh-text)', opacity: 0.75 }"
          /> 2× target
        </span>
      </div>
    </div>
  </section>
</template>
