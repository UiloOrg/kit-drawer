<script setup lang="ts">
import { useId } from '@uilo/kit-use-id';
import { useComponentSize } from '@uilo/kit-config';
import { resolveOverlayContainer } from '@uilo/kit-overlay';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './drawer.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  label: '',
  side: 'right',
  closeOnBackdrop: true,
  closeOnEscape: true,
});
const emit = defineEmits<Emits>();
const to = computed(() => resolveOverlayContainer('drawer', props.appendTo));
const size = useComponentSize(props, ['sm', 'md', 'lg']);
defineSlots<Slots>();

const titleId = useId('u-drawer-title');
const panel = ref<HTMLElement | null>(null);
let restoreTarget: HTMLElement | null = null;

const close = (): void => {
  emit('update:open', false);
  emit('close');
};

const onBackdrop = (): void => {
  if (props.closeOnBackdrop) close();
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'Escape' || !props.closeOnEscape) return;
  event.stopPropagation();
  close();
};

watch(
  () => props.open,
  async (open) => {
    if (typeof document === 'undefined') return;
    if (open) {
      restoreTarget = document.activeElement as HTMLElement | null;
      document.addEventListener('keydown', onKeydown);
      await nextTick();
      panel.value?.focus();
    } else {
      document.removeEventListener('keydown', onKeydown);
      restoreTarget?.focus?.();
      restoreTarget = null;
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport :to="to">
    <Transition :name="`u-drawer-${side}`">
      <div v-if="open" class="u-drawer" :class="`u-drawer--${side}`" @mousedown.self="onBackdrop">
        <section
          ref="panel"
          class="u-drawer__panel"
          :class="`u-drawer__panel--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          :aria-label="title ? undefined : label || undefined"
          tabindex="-1"
        >
          <header v-if="title || $slots.header" class="u-drawer__header">
            <slot name="header">
              <h2 :id="titleId" class="u-drawer__title">{{ title }}</h2>
            </slot>
          </header>
          <div class="u-drawer__body"><slot /></div>
          <footer v-if="$slots.footer" class="u-drawer__footer"><slot name="footer" /></footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.u-drawer {
  position: fixed;
  z-index: var(--uilo-z-modal, 1000);
  inset: 0;
  display: flex;
  background: var(--uilo-color-bg-overlay);
}

.u-drawer--right {
  justify-content: flex-end;
}

.u-drawer--left {
  justify-content: flex-start;
}

.u-drawer__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  height: 100%;
  max-width: 100vw;
  padding: var(--uilo-space-6);
  overflow-y: auto;
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-lg);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  outline: none;
}

.u-drawer--right .u-drawer__panel {
  border-left: 1px solid var(--uilo-color-border-default);
}

.u-drawer--left .u-drawer__panel {
  border-right: 1px solid var(--uilo-color-border-default);
}

.u-drawer__panel--sm {
  width: 320px;
}

.u-drawer__panel--md {
  width: 420px;
}

.u-drawer__panel--lg {
  width: 560px;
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

.u-drawer-right-enter-active,
.u-drawer-right-leave-active,
.u-drawer-left-enter-active,
.u-drawer-left-leave-active {
  transition: opacity 0.18s ease;
}

.u-drawer-right-enter-active .u-drawer__panel,
.u-drawer-right-leave-active .u-drawer__panel,
.u-drawer-left-enter-active .u-drawer__panel,
.u-drawer-left-leave-active .u-drawer__panel {
  transition: transform 0.18s ease;
}

.u-drawer-right-enter-from,
.u-drawer-right-leave-to,
.u-drawer-left-enter-from,
.u-drawer-left-leave-to {
  opacity: 0;
}

.u-drawer-right-enter-from .u-drawer__panel,
.u-drawer-right-leave-to .u-drawer__panel {
  transform: translateX(100%);
}

.u-drawer-left-enter-from .u-drawer__panel,
.u-drawer-left-leave-to .u-drawer__panel {
  transform: translateX(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .u-drawer-right-enter-active,
  .u-drawer-right-leave-active,
  .u-drawer-left-enter-active,
  .u-drawer-left-leave-active,
  .u-drawer-right-enter-active .u-drawer__panel,
  .u-drawer-right-leave-active .u-drawer__panel,
  .u-drawer-left-enter-active .u-drawer__panel,
  .u-drawer-left-leave-active .u-drawer__panel {
    transition: none;
  }
}

@media (max-width: 480px) {
  .u-drawer__panel {
    width: 100% !important;
    padding: var(--uilo-space-4);
  }
}
</style>
