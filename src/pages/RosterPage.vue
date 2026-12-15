<script setup>
import { RosterWrapper } from 'panadero-roster';
import { settingsStore } from '../settingsStore.js';
</script>

<template>
  <div class="min-h-[640px] w-full min-w-0 px-2 pb-3 pt-2 md:px-3">
    <RosterWrapper
      :settings="settingsStore"
      :set="settingsStore"
    />
  </div>
</template>
