<script setup>
import { ref } from 'vue';
import AppSidebar from './components/AppSidebar.vue';

const search = ref('');
</script>

<template>
  <div
    class="jh-shell flex min-h-screen"
    :style="{ background: 'var(--jh-bg)', color: 'var(--jh-text)' }"
  >
    <AppSidebar v-model:search="search" />
    <main class="min-h-screen min-w-0 flex-1 overflow-auto">
      <router-view />
    </main>
  </div>
</template>
