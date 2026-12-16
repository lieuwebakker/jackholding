<!--
  EntityCard — Manage Data tile (inventory-sized).
  Used by roster Dashboard / Data Layer. Marks slot for readiness icons.
-->
<script setup>
import { computed } from 'vue';
import { useScaling } from 'panadero-shared-styling';

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, default: 'fas fa-table' },
  iconText: { type: String, default: 'text-blue-600 dark:text-blue-400' },
  /** Kept for callers; background on the trailing icon is no longer shown. */
  iconBg: { type: String, default: '' },
  rows: { type: Array, default: () => [] },
  tableName: { type: String, default: '' },
  isActive: { type: Boolean, default: false },
});

defineEmits(['click']);

const { scalingStyles } = useScaling();

const toneClass = {
  green: 'font-medium text-green-600 dark:text-green-400',
  yellow: 'font-medium text-yellow-600 dark:text-yellow-400',
  muted: 'font-medium text-gray-500 dark:text-gray-400',
  red: 'font-medium text-red-600 dark:text-red-400',
  blue: 'font-medium text-blue-600 dark:text-blue-400',
};

const cardClass = computed(() => {
  const base =
    'w-full cursor-pointer rounded-lg border bg-white p-4 text-left shadow-md '
    + 'transition-all duration-200 hover:shadow-lg dark:bg-gray-800';
  const border = props.isActive
    ? 'border-blue-600 ring-2 ring-blue-200 dark:border-blue-500 dark:ring-blue-900'
    : 'border-gray-200 dark:border-gray-700';
  return `${base} ${border}`;
});

function rowValueClass(tone) {
  return toneClass[tone] || toneClass.muted;
}
</script>

<template>
  <button
    type="button"
    :class="cardClass"
    :data-table-name="tableName || undefined"
    @click="$emit('click')"
  >
    <!-- items-start: trailing icon lines up with the label row (not mid value) -->
    <div class="mb-2 flex items-start justify-between gap-2">
      <div class="min-w-0 flex-1">
        <div class="flex items-center">
          <p
            class="mb-0.5 font-medium text-gray-600 dark:text-gray-400"
            :style="scalingStyles.smallFontSize"
          >
            {{ label }}
          </p>
          <div class="ml-2 flex items-center gap-0.5" :style="scalingStyles.iconSizeTiny">
            <slot name="marks" />
          </div>
        </div>
        <p
          class="font-bold text-gray-900 dark:text-white"
          :style="scalingStyles.titleFontSize"
        >
          {{ value }}
        </p>
      </div>
      <div class="flex shrink-0 items-center justify-center pt-0.5">
        <i :class="[icon, iconText]" :style="scalingStyles.iconSize" aria-hidden="true" />
      </div>
    </div>

    <div
      v-if="rows.length"
      class="space-y-1 border-t border-gray-200 pt-2 dark:border-gray-700"
    >
      <div
        v-for="(row, idx) in rows"
        :key="`${row.label}-${idx}`"
        class="flex items-center justify-between"
      >
        <span class="text-gray-600 dark:text-gray-400" :style="scalingStyles.smallFontSize">
          {{ row.label }}:
        </span>
        <span :class="rowValueClass(row.tone)" :style="scalingStyles.smallFontSize">
          {{ row.value }}
        </span>
      </div>
    </div>
  </button>
</template>
