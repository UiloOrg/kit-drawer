<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const bare = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom header and footer</h3>
      <UButton @click="open = true">Open drawer</UButton>
      <UDrawer v-model:open="open" :closable="false" label="Publish settings drawer" size="sm">
        <template #header>
          <div class="custom-head">
            <strong>Publish settings</strong>
            <span>App #1024</span>
          </div>
        </template>
        <p class="demo-note">
          Header and footer come entirely from slots; the close button is off.
        </p>
        <template #footer>
          <UButton variant="secondary" size="sm" @click="open = false">Cancel</UButton>
          <UButton size="sm" @click="open = false">Save</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Header hidden</h3>
      <UButton @click="bare = true">Open drawer</UButton>
      <UDrawer
        v-model:open="bare"
        :with-header="false"
        label="Drawer without header"
        :z-index="3200"
        size="sm"
      >
        <p class="demo-note">
          Use label for the accessible name and provide your own close action.
        </p>
        <UButton size="sm" @click="bare = false">Close</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline preview</h3>
      <div class="inline-frame">
        <UDrawer inline title="Inline drawer" size="sm">
          <p class="demo-note">Rendered in the document flow without mask or stacking.</p>
        </UDrawer>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.custom-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.inline-frame {
  width: calc(260 * var(--uilo-unit));
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
