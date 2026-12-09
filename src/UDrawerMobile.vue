<script lang="ts">
import type {
  Emits as DrawerEmits,
  Expose as DrawerExpose,
  Props as DrawerProps,
  Slots as DrawerSlots,
} from './UDrawer.vue';

/**
 * 移动抽屉属性：固定从底部出现，其余与 UDrawer 一致。
 * @en Mobile drawer props: always anchored to the bottom, otherwise the same as UDrawer.
 */
export type MobileDrawerProps = Omit<DrawerProps, 'side'> & {
  side?: 'bottom';
};
/** 移动抽屉事件。 */
export type MobileDrawerEmits = DrawerEmits;

/** 移动抽屉插槽。 */
export type MobileDrawerSlots = DrawerSlots;

/** 移动抽屉暴露。 */
export type MobileDrawerExpose = DrawerExpose;
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, ref, useAttrs } from 'vue';

import UDrawer from './UDrawer.vue';

const rawProps = withDefaults(defineProps<MobileDrawerProps>(), {
  title: '',
  label: '',
  side: 'bottom',
  size: 'auto',
  modal: true,
  withHeader: true,
  closeOnBackdrop: true,
  closeOnEscape: true,
  closable: false,
  lockScroll: true,
  trapFocus: true,
  inline: false,
  bodyClass: '',
  padded: false,
  subComponents: () => ({}),
});

const emit = defineEmits<MobileDrawerEmits>();

defineOptions({ inheritAttrs: false });

const props = useComponentProps('UDrawerMobile', rawProps);
defineSlots<MobileDrawerSlots>();
const attrs = useAttrs();
const drawerProps = computed(() => ({ ...props, ...attrs, side: 'bottom' as const }));

const drawerRef = ref<InstanceType<typeof UDrawer> | null>(null);

defineExpose({
  get root(): HTMLElement | null {
    return drawerRef.value?.root ?? null;
  },
  get subComponents() {
    return drawerRef.value?.subComponents ?? { popup: null };
  },
  requestClose: (): void => drawerRef.value?.requestClose(),
});
</script>

<template>
  <UDrawer
    ref="drawerRef"
    v-bind="drawerProps"
    @update:open="emit('update:open', $event)"
    @open="emit('open')"
    @opened="emit('opened')"
    @close="emit('close')"
    @closed="emit('closed')"
  >
    <template v-if="$slots.header" #header><slot name="header" /></template>
    <slot />
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </UDrawer>
</template>
