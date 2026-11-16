<script setup lang="ts">
import { UDrawer } from '@uilo/kit-drawer';
</script>

<template>
  <UDrawer inline :open="false" title="App details" label="App details">
    <p class="gallery-note">Version, source, and install location.</p>
  </UDrawer>
</template>

<style scoped>
.gallery-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
