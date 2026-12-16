<script setup>
import { platformStatus, platformServices, refreshPlatformStatus } from '../platformStatus.js';

const serviceToneClass = {
  ok: 'text-emerald-400',
  warn: 'text-amber-400',
  down: 'text-rose-400',
  muted: 'text-neutral-500',
};

const envDotClass = {
  prod: 'bg-emerald-400',
  stg: 'bg-sky-400',
  dev: 'bg-amber-400 animate-pulse',
};
</script>

<template>
  <footer
    class="pointer-events-none fixed inset-x-0 bottom-0 z-[9999] border-t border-white/10 bg-neutral-950 text-neutral-300"
    aria-label="Instance status"
  >
    <div
      class="pointer-events-auto flex min-h-7 items-center justify-between gap-3 px-3 py-1 font-mono tracking-tight"
      style="font-size: 11px; line-height: 1.25"
    >
      <div class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <span
          class="inline-flex shrink-0 items-center gap-1.5"
          :title="`Environment: ${platformStatus.envLabel}`"
        >
          <span
            class="inline-block h-2 w-2 rounded-full"
            :class="envDotClass[platformStatus.envTone] || envDotClass.dev"
            aria-hidden="true"
          />
          <span class="font-semibold text-white">{{ platformStatus.envLabel }}</span>
        </span>

        <span class="text-neutral-600" aria-hidden="true">|</span>
        <span class="truncate text-neutral-400">
          host <span class="text-neutral-200">{{ platformStatus.host }}</span>
        </span>

        <span class="text-neutral-600" aria-hidden="true">|</span>
        <span class="truncate text-neutral-400">
          instance <span class="text-neutral-200">{{ platformStatus.instance }}</span>
        </span>

        <template v-for="service in platformServices" :key="`svc-${service.key}`">
          <span class="text-neutral-600" aria-hidden="true">|</span>
          <span class="shrink-0 text-neutral-400">
            {{ service.label }}
            <span :class="serviceToneClass[service.tone] || serviceToneClass.muted">{{
              service.status
            }}</span>
          </span>
        </template>
      </div>

      <div class="flex shrink-0 items-center gap-x-2">
        <button
          type="button"
          class="text-neutral-500 transition-colors hover:text-neutral-200"
          title="Refresh status"
          @click="refreshPlatformStatus"
        >
          <i class="fas fa-rotate-right" aria-hidden="true" />
          <span class="sr-only">Refresh status</span>
        </button>

        <span class="text-neutral-600" aria-hidden="true">|</span>
        <span class="text-neutral-400">
          rol <span class="text-neutral-200">{{ platformStatus.role }}</span>
        </span>

        <span class="text-neutral-600" aria-hidden="true">|</span>
        <span class="text-neutral-200">
          <span class="text-neutral-400">{{ platformStatus.module }}</span>
          <span class="ml-1">v{{ platformStatus.version }}</span>
          <span class="ml-2 text-neutral-500">styling v{{ platformStatus.stylingVersion }}</span>
          <span class="ml-2 text-neutral-500">components v{{ platformStatus.componentsVersion }}</span>
        </span>
      </div>
    </div>
  </footer>
</template>
