<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerSide } from '@uilo/kit-drawer';

const open = ref(false);
const side = ref<DrawerSide>('right');
const labels: Record<DrawerSide, string> = {
  left: '左侧',
  right: '右侧',
  top: '上方',
  bottom: '下方',
};

const openFrom = (value: DrawerSide): void => {
  side.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="(label, value) in labels" :key="value" @click="openFrom(value)">
      {{ label }}
    </UButton>
    <UDrawer v-model:open="open" :side="side" :title="`${labels[side]}抽屉`" size="sm">
      <p class="demo-note">从{{ labels[side] }}滑出，按方向自动调整宽度或高度。</p>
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
