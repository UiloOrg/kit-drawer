<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const events = ref<string[]>([]);

const record = (name: string): void => {
  events.value = [...events.value, name];
};
</script>

<template>
  <div class="event-demo">
    <UButton @click="open = true">Open drawer</UButton>
    <UDrawer
      v-model:open="open"
      title="Event log"
      size="sm"
      @open="record('open')"
      @opened="record('opened')"
      @close="record('close')"
      @closed="record('closed')"
    >
      <p class="demo-note">Opening and closing emit open → opened, then close → closed.</p>
      <template #footer>
        <UButton size="sm" @click="open = false">Close</UButton>
      </template>
    </UDrawer>
    <div class="event-demo__log">
      <span v-for="(name, index) in events" :key="`${name}-${index}`" class="event-demo__item">
        {{ name }}
      </span>
      <UButton v-if="events.length" size="sm" variant="ghost" @click="events = []">Clear</UButton>
    </div>
  </div>
</template>

<style scoped>
.event-demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.event-demo__log {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
  align-items: center;
}

.event-demo__item {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
