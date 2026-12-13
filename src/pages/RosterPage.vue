<script setup>
import { RosterWrapper } from 'panadero-roster';
import { settingsStore } from '../settingsStore.js';
</script>

<template>
  <div class="min-h-[640px] w-full min-w-0">
    <RosterWrapper
      :settings="settingsStore"
      :set="settingsStore"
    />
  </div>
</template>
