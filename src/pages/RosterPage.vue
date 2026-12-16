<script setup>
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { RosterWrapper } from 'panadero-roster';
import { settingsStore } from '../settingsStore.js';
import { applyRosterRouteQuery } from '../rosterNav.js';

const route = useRoute();

function syncFromRoute() {
  applyRosterRouteQuery(route.query);
}

onMounted(syncFromRoute);
watch(() => route.query, syncFromRoute, { deep: true });
</script>

<template>
  <div class="min-h-[640px] w-full min-w-0 px-2 pb-3 pt-2 md:px-3">
    <RosterWrapper
      :settings="settingsStore"
      :set="settingsStore"
    />
  </div>
</template>
