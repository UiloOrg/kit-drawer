<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const open = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const closed = ref(false);
</script>

<template>
  <div class="drawer-sub">
    <UButton @click="open = true">Open drawer</UButton>
    <UDrawer
      ref="drawer"
      v-model:open="open"
      title="Inner popup config"
      :sub-components="{
        popup: {
          props: { panelClass: 'drawer-sub-panel' },
          events: { closed: () => (closed = true) },
        },
      }"
    >
      <template #footer>
        <UButton @click="drawer?.subComponents.popup?.requestClose()">Request close</UButton>
      </template>
    </UDrawer>
    <p v-if="closed" class="drawer-sub__hint">Inner closed event fired</p>
  </div>
</template>

<style scoped>
.drawer-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.drawer-sub__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
