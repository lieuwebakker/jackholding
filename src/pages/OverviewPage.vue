<script setup>
import { useRouter } from 'vue-router';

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
  <div class="mx-auto w-full max-w-6xl px-6 py-8">
    <h1 class="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
      Welcome to JackHolding
    </h1>
    <p class="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
      Standalone roster instance — thin Vite host around panadero-roster. No Laravel shell.
    </p>

    <div class="mt-8 grid gap-4 md:grid-cols-2">
      <section
        class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#1a1a1a]"
      >
        <p class="text-slate-500 dark:text-slate-400">Instance</p>
        <p class="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">JackHolding</p>
        <p class="mt-1 text-slate-600 dark:text-slate-400">Product host · sibling of i3v2-bots</p>
        <div class="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#2a2a2a]">
          <div class="h-full w-[72%] rounded-full bg-blue-500" />
        </div>
        <div class="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-xl bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500"
            @click="open('/roster')"
          >
            Open Roster
          </button>
        </div>
      </section>

      <section
        class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#1a1a1a]"
      >
        <p class="text-slate-500 dark:text-slate-400">Stack</p>
        <p class="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">panadero-roster</p>
        <p class="mt-1 text-slate-600 dark:text-slate-400">v0.5.103 · memory + localStorage · optional folder</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <a
            href="https://github.com/lieuwebakker/jackholding"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-[#222]"
          >
            Host repo
          </a>
          <button
            type="button"
            class="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-[#222]"
            @click="open('/roster')"
          >
            Preferences
          </button>
        </div>
      </section>
    </div>

    <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="card in products"
        :key="card.id"
        type="button"
        class="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#1a1a1a] dark:hover:border-slate-700 dark:hover:bg-[#1f1f1f]"
        @click="open(card.to)"
      >
        <div class="flex items-start justify-between gap-3">
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-[#2a2a2a] dark:text-slate-200"
          >
            <i :class="card.icon" aria-hidden="true" />
          </span>
          <i
            class="fas fa-arrow-up-right-from-square text-slate-400 opacity-0 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <h2 class="mt-4 font-semibold text-slate-900 dark:text-white">{{ card.title }}</h2>
        <p class="mt-1 text-slate-600 dark:text-slate-400">{{ card.description }}</p>
      </button>
    </div>
  </div>
</template>
