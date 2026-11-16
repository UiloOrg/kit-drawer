<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { useId } from '@uilo/kit-use-id';
import { computed } from 'vue';

import type { Emits, Props, Slots } from './drawer.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  label: '',
  side: 'right',
  size: 'md',
  closeOnBackdrop: true,
  closeOnEscape: true,
  closable: true,
  lockScroll: true,
  trapFocus: true,
  inline: false,
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();

const WIDTH = { sm: '320px', md: '420px', lg: '560px' } as const;
const width = computed(() => WIDTH[props.size ?? 'md']);
const titleId = useId('u-drawer-title');

const requestClose = (): void => {
  emit('update:open', false);
};
</script>

<template>
  <UPopup
    :open="open"
    :append-to="appendTo"
    :position="side ?? 'right'"
    :width="width"
    :close-on-backdrop="closeOnBackdrop ?? true"
    :close-on-escape="closeOnEscape ?? true"
    :lock-scroll="lockScroll ?? true"
    :trap-focus="trapFocus ?? true"
    :before-close="beforeClose"
    :inline="inline ?? false"
    :label="label"
    :labelledby="title ? titleId : undefined"
    :panel-class="`u-drawer u-drawer__panel u-drawer__panel--${size ?? 'md'}`"
    @update:open="emit('update:open', $event)"
    @close="emit('close')"
    @closed="emit('closed')"
  >
    <header v-if="title || $slots.header || closable" class="u-drawer__header">
      <slot name="header">
        <h2 :id="titleId" class="u-drawer__title">{{ title }}</h2>
      </slot>
      <button
        v-if="closable"
        type="button"
        class="u-drawer__close"
        :aria-label="locale.common.close"
        @click="requestClose"
      >
        ×
      </button>
    </header>
    <div class="u-drawer__body"><slot /></div>
    <footer v-if="$slots.footer" class="u-drawer__footer"><slot name="footer" /></footer>
  </UPopup>
</template>

<style scoped>
.u-drawer__panel {
  gap: var(--uilo-space-4);
  max-width: 100vw;
  padding: var(--uilo-space-6);
}

.u-drawer__panel--right {
  border-left: 1px solid var(--uilo-color-border-default);
}

.u-drawer__panel--left {
  border-right: 1px solid var(--uilo-color-border-default);
}

.u-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
}

.u-drawer__title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-drawer__close {
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-18);
  line-height: var(--uilo-line-height-none);
}

.u-drawer__close:hover {
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
}

.u-drawer__close:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-drawer__body {
  flex: 1;
  min-width: 0;
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-drawer__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
}

@media (width <= 480px) {
  .u-drawer__panel {
    padding: var(--uilo-space-4);
  }
}
</style>
