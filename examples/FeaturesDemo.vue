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
      <h3 class="demo-item__title">禁用遮罩关闭</h3>
      <UButton variant="primary" @click="open = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="open"
        append-to="body"
        side="right"
        title="高级设置"
        :closable="true"
        :close-on-backdrop="false"
        :close-on-escape="true"
        :lock-scroll="true"
        :trap-focus="true"
        :before-close="beforeClose"
      >
        <dl class="drawer-settings">
          <div>
            <dt>通知</dt>
            <dd>已开启</dd>
          </div>
          <div>
            <dt>自动更新</dt>
            <dd>仅稳定版</dd>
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
