<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">查看详情</UButton>
  <UDrawer v-model:open="open" title="应用详情" label="应用详情" size="sm">
    <dl class="drawer-detail">
      <div>
        <dt>版本</dt>
        <dd>0.1.0</dd>
      </div>
      <div>
        <dt>安装位置</dt>
        <dd>当前用户目录</dd>
      </div>
    </dl>
    <template #footer>
      <UButton size="sm" @click="open = false">关闭</UButton>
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
