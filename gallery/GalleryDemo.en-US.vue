<script setup lang="ts">
import { UDrawer } from '@uilo/kit-drawer';
</script>

<template>
  <div class="gallery-demo">
    <UDrawer inline :open="true" side="right">
      <template #header><span class="gallery-demo__title">Drawer</span></template>
      <span class="gallery-demo__text">Drawer content</span>
    </UDrawer>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  width: calc(200 * var(--uilo-unit));
  height: var(--uilo-size-96);
  padding: var(--uilo-space-2);
  overflow: hidden;
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo::before {
  position: absolute;
  inset: 0;
  content: '';
  background-color: color-mix(in oklch, var(--uilo-color-text-primary) 16%, transparent);
}

.gallery-demo :deep(.u-popup) {
  position: relative;
  z-index: 1;
  width: var(--uilo-size-132);
  height: 100%;
}

.gallery-demo :deep(.u-popup__panel) {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--uilo-radius-md);
  box-shadow: var(--uilo-shadow-lg);
}

.gallery-demo :deep(.u-drawer__header) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.gallery-demo :deep(.u-drawer__body) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.gallery-demo__title {
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.gallery-demo__text {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
