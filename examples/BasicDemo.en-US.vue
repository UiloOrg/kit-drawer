<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">View details</UButton>
  <UDrawer v-model:open="open" title="App details" label="App details" size="sm">
    <dl class="drawer-detail">
      <div>
        <dt>Version</dt>
        <dd>0.1.0</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Current user directory</dd>
      </div>
    </dl>
    <template #footer>
      <UButton size="sm" @click="open = false">Close</UButton>
    </template>
  </UDrawer>
</template>

<style scoped>
.drawer-detail {
  display: grid;
  gap: var(--uilo-space-3);
  margin: 0;
}

.drawer-detail div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.drawer-detail dt {
  color: var(--uilo-color-text-muted);
}

.drawer-detail dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
