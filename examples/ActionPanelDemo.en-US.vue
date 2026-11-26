<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const selected = ref('');
const actions = [
  { key: 'camera', label: 'Take photo' },
  { key: 'album', label: 'Choose from library' },
  { key: 'file', label: 'Browse files' },
];

const pick = (label: string): void => {
  selected.value = label;
  open.value = false;
};
</script>

<template>
  <div class="action-demo">
    <UButton @click="open = true">Choose upload source</UButton>
    <span v-if="selected" class="action-demo__result">Selected: {{ selected }}</span>
    <UDrawer
      v-model:open="open"
      side="bottom"
      size="auto"
      :with-header="false"
      :closable="false"
      label="Upload image"
    >
      <div class="action-panel">
        <p class="action-panel__title">Upload image</p>
        <UButton
          v-for="action in actions"
          :key="action.key"
          variant="ghost"
          class="action-panel__item"
          @click="pick(action.label)"
        >
          {{ action.label }}
        </UButton>
        <UButton variant="secondary" class="action-panel__cancel" @click="open = false">
          Cancel
        </UButton>
      </div>
    </UDrawer>
  </div>
</template>

<style scoped>
.action-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.action-demo__result {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.action-panel {
  display: grid;
  gap: var(--uilo-space-2);
}

.action-panel__title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.action-panel__item {
  justify-content: center;
}

.action-panel__cancel {
  margin-top: var(--uilo-space-2);
}
</style>
