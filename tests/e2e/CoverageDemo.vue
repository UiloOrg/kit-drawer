<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import { UDrawer, type DrawerExpose, type DrawerSubComponents } from '@uilo/kit-drawer';

import DrawerEarlyProbe from './DrawerEarlyProbe.vue';

interface EarlyProbeState {
  rootEmpty: boolean;
  popupEmpty: boolean;
  called: boolean;
}

const drawerOpen = ref(false);
const drawerRef = ref<DrawerExpose | null>(null);
const exposeLog = ref('未读取');
const earlyUpdates = ref(0);
const earlyProbe = ref<EarlyProbeState>({ rootEmpty: false, popupEmpty: false, called: false });
const mainSubComponents: DrawerSubComponents = {
  popup: { props: { panelClass: 'coverage-drawer-main-panel' } },
};

const earlyLog = computed(() => {
  const probe = earlyProbe.value;
  return [
    `早关闭=${earlyUpdates.value}`,
    `rootEmpty=${probe.rootEmpty}`,
    `popupEmpty=${probe.popupEmpty}`,
    `called=${probe.called}`,
  ].join('｜');
});

const readExpose = (): void => {
  const current = drawerRef.value;
  if (!current) {
    exposeLog.value = '未挂载';
    return;
  }
  const root = current.root;
  const popup = current.subComponents.popup;
  exposeLog.value = `root=${root ? 'set' : 'none'}｜popup=${popup ? 'set' : 'none'}`;
};

const onEarlyUpdate = (): void => {
  earlyUpdates.value += 1;
};

const onEarlyProbe = (payload: EarlyProbeState): void => {
  earlyProbe.value = payload;
};

onMounted(readExpose);
</script>

<template>
  <section id="coverage-drawer">
    <section id="coverage-drawer-main">
      <button id="coverage-drawer-open" type="button" @click="drawerOpen = true">打开抽屉</button>
      <button id="coverage-drawer-read-outside" type="button" @click="readExpose">
        读取暴露对象
      </button>
      <p id="coverage-drawer-expose-log">{{ exposeLog }}</p>
      <UDrawer
        ref="drawerRef"
        v-model:open="drawerOpen"
        title="覆盖率抽屉"
        size="sm"
        :sub-components="mainSubComponents"
      >
        <p class="coverage-drawer-note">读取根节点与内部弹层。</p>
        <template #footer>
          <button id="coverage-drawer-read-inside" type="button" @click="readExpose">
            读取暴露对象
          </button>
          <button
            id="coverage-drawer-request-close"
            type="button"
            @click="drawerRef?.requestClose()"
          >
            请求关闭
          </button>
        </template>
      </UDrawer>
    </section>
    <section id="coverage-drawer-early">
      <UDrawer :open="true" inline title="早期关闭" size="sm" @update:open="onEarlyUpdate">
        <DrawerEarlyProbe @probe="onEarlyProbe" />
        <p class="coverage-drawer-note">挂载期间调用 requestClose。</p>
      </UDrawer>
      <p id="coverage-drawer-early-log">{{ earlyLog }}</p>
    </section>
  </section>
</template>
