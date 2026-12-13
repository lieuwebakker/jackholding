<script setup>
import HostChromeBar from './components/HostChromeBar.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
    <HostChromeBar />
    <main class="w-full min-w-0 px-2 pb-4 pt-2">
      <router-view />
    </main>
  </div>
</template>
