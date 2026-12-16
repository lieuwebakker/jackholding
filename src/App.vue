<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import AppSidebar from './components/AppSidebar.vue';
import AppFooterBar from './components/AppFooterBar.vue';
import { usePlatformStatusLifecycle } from './platformStatus.js';
import { applyRosterRouteQuery } from './rosterNav.js';

const search = ref('');
const route = useRoute();
usePlatformStatusLifecycle();

watch(
  () => route.query,
  (query) => {
    if (route.path.startsWith('/roster')) applyRosterRouteQuery(query);
  },
  { immediate: true, deep: true }
);
</script>

<template>
  <div
    class="jh-shell flex h-screen overflow-hidden pb-7"
    :style="{ background: 'var(--jh-bg)', color: 'var(--jh-text)' }"
  >
    <AppSidebar v-model:search="search" />
    <main class="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
      <router-view />
    </main>
    <AppFooterBar />
  </div>
</template>
