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
      <h3 class="demo-item__title">非模态抽屉</h3>
      <UButton @click="modalOpen = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="modalOpen"
        title="非模态"
        size="sm"
        :modal="false"
        :lock-scroll="false"
        :close-on-backdrop="false"
      >
        <p class="demo-note">无遮罩、不锁定页面滚动，可与页面同时操作。</p>
        <UButton size="sm" @click="modalOpen = false">关闭</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭拦截</h3>
      <UButton @click="guardOpen = true">打开抽屉</UButton>
      <UDrawer
        ref="drawer"
        v-model:open="guardOpen"
        title="关闭拦截"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">未允许时，遮罩、Esc 与关闭按钮都会调用 beforeClose 并保持打开。</p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          允许关闭：{{ allowClose ? '是' : '否' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="drawer?.requestClose()">请求关闭</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">显式挂载与焦点</h3>
      <UButton @click="focusOpen = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="focusOpen"
        title="挂载与焦点"
        size="sm"
        append-to="body"
        :lock-scroll="true"
        :trap-focus="true"
        :close-on-backdrop="true"
        :close-on-escape="true"
      >
        <p class="demo-note">挂载到 body，锁定页面滚动并把焦点限制在抽屉内。</p>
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
