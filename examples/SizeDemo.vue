<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

type SizeValue = 'sm' | 'md' | 'lg' | number | string;

const open = ref(false);
const size = ref<SizeValue>('md');
const options: { label: string; value: SizeValue }[] = [
  { label: 'sm', value: 'sm' },
  { label: 'md', value: 'md' },
  { label: 'lg', value: 'lg' },
  { label: '480px', value: 480 },
  { label: '40%', value: '40%' },
];

const openWith = (value: SizeValue): void => {
  size.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="option in options" :key="String(option.value)" @click="openWith(option.value)">
      {{ option.label }}
    </UButton>
    <UDrawer v-model:open="open" :size="size" :title="`尺寸：${String(size)}`" side="right">
      <p class="demo-note">左右方向控制宽度，上下方向控制高度；支持档位、像素与百分比。</p>
    </UDrawer>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
