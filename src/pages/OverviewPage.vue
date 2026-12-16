<script setup>
import { useRouter } from 'vue-router';
import { instanceConfig } from '../instanceConfig.js';

const router = useRouter();

const products = [
  {
    id: 'roster',
    title: 'Roster',
    description: 'Role ↔ Crew ↔ Unit planning — Native timeline, seeds, Preferences.',
    icon: 'fas fa-calendar-days',
    to: '/roster',
  },
  {
    id: 'features',
    title: 'Features board',
    description: 'Module info, data layer, workflow and tickets inside Roster.',
    icon: 'fas fa-circle-info',
    to: '/roster',
  },
  {
    id: 'native',
    title: 'Native timeline',
    description: 'Vue timeline lanes and bars — same chrome as Features roster.',
    icon: 'fas fa-table-columns',
    to: '/roster',
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'KPIs for units, roles, persons and planned hours.',
    icon: 'fas fa-gauge',
    to: '/roster',
  },
  {
    id: 'persist',
    title: 'Browser / folder',
    description: 'localStorage keys + optional Chrome/Edge folder sync.',
    icon: 'fas fa-hard-drive',
    to: '/roster',
  },
  {
    id: 'packages',
    title: 'Packages',
    description: 'panadero-roster + shared styling / components / datatable.',
    icon: 'fas fa-cubes',
    to: '/roster',
  },
];

function open(to) {
  router.push(to);
}
</script>

<template>
  <div class="mx-auto w-full max-w-5xl px-5 py-6 md:px-7 md:py-8">
    <h1 class="text-[22px] font-semibold tracking-tight" :style="{ color: 'var(--jh-text)' }">
      Welcome to {{ instanceConfig.name }}
    </h1>
    <p class="mt-1.5 max-w-xl text-[13px] leading-snug" :style="{ color: 'var(--jh-muted)' }">
      Standalone roster instance — thin Vite host around panadero-roster. No Laravel shell.
    </p>

    <div class="mt-6 grid gap-3 md:grid-cols-2">
      <section
        class="rounded-xl border p-4"
        :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
      >
        <p class="text-[12px]" :style="{ color: 'var(--jh-muted)' }">Instance</p>
        <p class="mt-1.5 text-[18px] font-semibold tracking-tight" :style="{ color: 'var(--jh-text)' }">
          {{ instanceConfig.name }}
        </p>
        <p class="mt-0.5 text-[12px]" :style="{ color: 'var(--jh-muted)' }">
          Product host · sibling of i3v2-bots
        </p>
        <div
          class="mt-3 h-1.5 overflow-hidden rounded-full"
          :style="{ background: 'var(--jh-surface-2)' }"
        >
          <div class="h-full w-[72%] rounded-full bg-blue-500" />
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-lg bg-blue-600 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-blue-500"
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
        <p class="text-[12px]" :style="{ color: 'var(--jh-muted)' }">Stack</p>
        <p class="mt-1.5 text-[18px] font-semibold tracking-tight" :style="{ color: 'var(--jh-text)' }">
          panadero-roster
        </p>
        <p class="mt-0.5 text-[12px]" :style="{ color: 'var(--jh-muted)' }">
          v0.5.103 · memory + localStorage · optional folder
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <a
            href="https://github.com/lieuwebakker/jackholding"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors"
            :style="{ borderColor: 'var(--jh-border)', color: 'var(--jh-text)' }"
          >
            Host repo
          </a>
          <button
            type="button"
            class="rounded-lg border px-3 py-1.5 text-[12px] font-medium"
            :style="{ borderColor: 'var(--jh-border)', color: 'var(--jh-text)' }"
            @click="open('/roster')"
          >
            Preferences
          </button>
        </div>
      </section>
    </div>

    <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="card in products"
        :key="card.id"
        type="button"
        class="group rounded-xl border p-4 text-left transition-colors"
        :style="{ borderColor: 'var(--jh-border)', background: 'var(--jh-surface)' }"
        @click="open(card.to)"
      >
        <div class="flex items-start justify-between gap-2">
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[13px]"
            :style="{ background: 'var(--jh-surface-2)', color: 'var(--jh-text)' }"
          >
            <i :class="card.icon" aria-hidden="true" />
          </span>
          <i
            class="fas fa-arrow-up-right-from-square text-[11px] opacity-0 transition-opacity group-hover:opacity-70"
            :style="{ color: 'var(--jh-muted)' }"
            aria-hidden="true"
          />
        </div>
        <h2 class="mt-3 text-[13px] font-semibold tracking-tight" :style="{ color: 'var(--jh-text)' }">
          {{ card.title }}
        </h2>
        <p class="mt-1 text-[12px] leading-snug" :style="{ color: 'var(--jh-muted)' }">
          {{ card.description }}
        </p>
      </button>
    </div>
  </div>
</template>
