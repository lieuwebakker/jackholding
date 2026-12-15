<script setup>
import { ref } from 'vue';
import AppSidebar from './components/AppSidebar.vue';

const search = ref('');
</script>

<template>
  <div class="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0c0c0c] dark:text-slate-100">
    <AppSidebar v-model:search="search" />
    <main class="min-h-screen min-w-0 flex-1 overflow-auto">
      <router-view />
    </main>
  </div>
</template>
