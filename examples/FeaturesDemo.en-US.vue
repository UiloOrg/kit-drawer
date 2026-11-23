<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="drawer-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Disable backdrop close</h3>
      <UButton variant="primary" @click="open = true">Open drawer</UButton>
      <UDrawer
        v-model:open="open"
        append-to="body"
        side="right"
        title="Advanced settings"
        :closable="true"
        :close-on-backdrop="false"
        :close-on-escape="true"
        :lock-scroll="true"
        :trap-focus="true"
        :before-close="beforeClose"
      >
        <dl class="drawer-settings">
          <div>
            <dt>Notifications</dt>
            <dd>Enabled</dd>
          </div>
          <div>
            <dt>Auto update</dt>
            <dd>Stable only</dd>
          </div>
        </dl>
      </UDrawer>
    </section>
  </div>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.drawer-settings {
  display: grid;
  gap: var(--uilo-space-3);
  margin: 0;
}

.drawer-settings div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.drawer-settings dt {
  color: var(--uilo-color-text-muted);
}

.drawer-settings dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
