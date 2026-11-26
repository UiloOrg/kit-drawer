<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const modalOpen = ref(false);
const guardOpen = ref(false);
const focusOpen = ref(false);
const allowClose = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Non-modal drawer</h3>
      <UButton @click="modalOpen = true">Open drawer</UButton>
      <UDrawer
        v-model:open="modalOpen"
        title="Non-modal"
        size="sm"
        :modal="false"
        :lock-scroll="false"
        :close-on-backdrop="false"
      >
        <p class="demo-note">No mask and no scroll lock, so the page stays interactive.</p>
        <UButton size="sm" @click="modalOpen = false">Close</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Guarded close</h3>
      <UButton @click="guardOpen = true">Open drawer</UButton>
      <UDrawer
        ref="drawer"
        v-model:open="guardOpen"
        title="Guarded close"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">
          While blocked, the mask, Escape and the close button all keep the drawer open.
        </p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          Allow closing: {{ allowClose ? 'yes' : 'no' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="drawer?.requestClose()">Request close</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Explicit mount and focus</h3>
      <UButton @click="focusOpen = true">Open drawer</UButton>
      <UDrawer
        v-model:open="focusOpen"
        title="Mount and focus"
        size="sm"
        append-to="body"
        :lock-scroll="true"
        :trap-focus="true"
        :close-on-backdrop="true"
        :close-on-escape="true"
      >
        <p class="demo-note">Mounted on body with scroll lock and focus trapped inside.</p>
      </UDrawer>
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

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
