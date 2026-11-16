<script setup lang="ts">
import { UDrawer } from '@uilo/kit-drawer';
</script>

<template>
  <UDrawer inline :open="false" title="应用详情" label="应用详情">
    <p class="gallery-note">版本、来源与安装位置。</p>
  </UDrawer>
</template>

<style scoped>
.gallery-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
