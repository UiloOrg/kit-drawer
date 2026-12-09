<script lang="ts">
/** 移动抽屉底部操作属性。 */
export interface Props {
  /**
   * 取消按钮文案；默认取当前语言包。
   * @default ''
   */
  cancelText?: string;
  /**
   * 确认按钮文案；默认取当前语言包。
   * @default ''
   */
  confirmText?: string;
  /**
   * 是否显示确认按钮。
   * @default false
   */
  showConfirm?: boolean;
  /**
   * 确认按钮是否禁用。
   * @default false
   */
  confirmDisabled?: boolean;
  /**
   * 取消按钮是否禁用。
   * @default false
   */
  cancelDisabled?: boolean;
}

/** 移动抽屉底部操作事件。 */
export interface Emits {
  /** 点击取消。 */
  cancel: [];
  /** 点击确认。 */
  confirm: [];
}
</script>

<script setup lang="ts">
import { useComponentProps, useUiloLocale } from '@uilo/kit-config';

const rawProps = withDefaults(defineProps<Props>(), {
  cancelText: '',
  confirmText: '',
  showConfirm: false,
  confirmDisabled: false,
  cancelDisabled: false,
});

const emit = defineEmits<Emits>();
const props = useComponentProps('UDrawerActions', rawProps);
const { locale } = useUiloLocale();
</script>

<template>
  <div class="u-drawer-actions">
    <button
      type="button"
      class="u-drawer-actions__button u-drawer-actions__button--cancel"
      data-uilo-drawer-action="cancel"
      :disabled="props.cancelDisabled"
      @click="emit('cancel')"
    >
      {{ props.cancelText || locale.common.cancel }}
    </button>
    <button
      v-if="props.showConfirm"
      type="button"
      class="u-drawer-actions__button u-drawer-actions__button--confirm"
      data-uilo-drawer-action="confirm"
      :disabled="props.confirmDisabled"
      @click="emit('confirm')"
    >
      {{ props.confirmText || locale.common.confirm }}
    </button>
  </div>
</template>

<style scoped>
.u-drawer-actions {
  display: flex;
  gap: var(--uilo-space-2);
}

.u-drawer-actions__button {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
  cursor: pointer;
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-drawer-actions__button--confirm {
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-drawer-actions__button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-drawer-actions__button:focus-visible {
  outline: var(--uilo-border-width-medium) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

@media (hover: hover) and (pointer: fine) {
  .u-drawer-actions__button--cancel:not(:disabled):hover {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }

  .u-drawer-actions__button--confirm:not(:disabled):hover {
    background: var(--uilo-color-action-primary-hover);
  }
}

@media (pointer: coarse) {
  .u-drawer-actions__button {
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-drawer-actions__button) {
  font-size: var(--uilo-font-size-16);
}
</style>
