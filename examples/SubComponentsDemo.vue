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
    <UButton @click="open = true">打开抽屉</UButton>
    <UDrawer
      ref="drawer"
      v-model:open="open"
      title="内部弹层配置"
      :sub-components="{
        popup: {
          props: { panelClass: 'drawer-sub-panel' },
          events: { closed: () => (closed = true) },
        },
      }"
    >
      <template #footer>
        <UButton @click="drawer?.subComponents.popup?.requestClose()">请求关闭</UButton>
      </template>
    </UDrawer>
    <p v-if="closed" class="drawer-sub__hint">内部 closed 事件已触发</p>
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
