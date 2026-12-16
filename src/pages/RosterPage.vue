<script setup>
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { RosterWrapper } from 'panadero-roster';
import { settingsStore } from '../settingsStore.js';
import { applyRosterPanel } from '../rosterNav.js';

const route = useRoute();

function syncPanelFromRoute() {
  const panel = route.query.panel;
  if (panel) applyRosterPanel(String(panel));
}

onMounted(syncPanelFromRoute);
watch(() => route.query.panel, syncPanelFromRoute);
</script>

<template>
  <div class="min-h-[640px] w-full min-w-0 px-2 pb-3 pt-2 md:px-3">
    <RosterWrapper
      :settings="settingsStore"
      :set="settingsStore"
    />
  </div>
</template>
