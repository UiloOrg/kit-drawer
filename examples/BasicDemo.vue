<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">查看详情</UButton>
  <UDrawer v-model:open="open" title="应用详情" label="应用详情" size="sm">
    <p>版本 0.1.0，已安装于当前用户目录。</p>
    <template #footer>
      <UButton size="sm" @click="open = false">关闭</UButton>
    </template>
  </UDrawer>
</template>
