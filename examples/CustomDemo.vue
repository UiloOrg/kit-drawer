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
      <h3 class="demo-item__title">自定义头部与底部</h3>
      <UButton @click="open = true">打开抽屉</UButton>
      <UDrawer v-model:open="open" :closable="false" label="发布设置抽屉" size="sm">
        <template #header>
          <div class="custom-head">
            <strong>发布设置</strong>
            <span>应用 #1024</span>
          </div>
        </template>
        <p class="demo-note">头部与底部完全由插槽决定，关闭按钮已关闭。</p>
        <template #footer>
          <UButton variant="secondary" size="sm" @click="open = false">取消</UButton>
          <UButton size="sm" @click="open = false">保存</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏头部</h3>
      <UButton @click="bare = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="bare"
        :with-header="false"
        label="无头部抽屉"
        :z-index="3200"
        size="sm"
      >
        <p class="demo-note">无头部时用 label 提供可访问名称，关闭按钮由内容自行提供。</p>
        <UButton size="sm" @click="bare = false">关闭</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">内联预览</h3>
      <div class="inline-frame">
        <UDrawer inline title="内联抽屉" size="sm">
          <p class="demo-note">内联渲染在文档流中，不产生遮罩与层级。</p>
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
