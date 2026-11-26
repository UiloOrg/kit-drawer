<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';

/** 内部弹层配置。 */
export interface DrawerPopupPart {
  /** 弹层 props。 */
  props?: Partial<PopupProps>;
  /** 弹层事件。 */
  events?: EventHandlers<PopupEmits>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部弹层。 */
  popup?: DrawerPopupPart;
}

/** 抽屉方向。 */
export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

/** 抽屉尺寸档位。 */
export type DrawerSizePreset = 'sm' | 'md' | 'lg';

/** 抽屉属性。 */
export interface Props {
  /** 是否打开。 */
  open: boolean;
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 标题。 */
  title?: string;
  /** 无标题时的无障碍名称。 */
  label?: string;
  /**
   * 出现方向。
   * @default 'right'
   */
  side?: DrawerSide;
  /**
   * 面板尺寸：档位或任意 CSS 长度，数字按像素处理；左右方向控制宽度，上下方向控制高度。未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   */
  size?: DrawerSizePreset | number | string;
  /**
   * 是否渲染遮罩。
   * @default true
   */
  modal?: boolean;
  /**
   * 是否显示头部（标题、自定义头部与关闭按钮）。
   * @default true
   */
  withHeader?: boolean;
  /**
   * 点击遮罩关闭。
   * @default true
   */
  closeOnBackdrop?: boolean;
  /**
   * 按 Esc 关闭。
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * 是否显示关闭按钮。
   * @default true
   */
  closable?: boolean;
  /**
   * 打开时锁定页面滚动。
   * @default true
   */
  lockScroll?: boolean;
  /**
   * 焦点限制在抽屉内。
   * @default true
   */
  trapFocus?: boolean;
  /**
   * 关闭前拦截；返回 false 阻止关闭。
   */
  beforeClose?: () => boolean | Promise<boolean>;
  /**
   * 根层 z-index；默认使用模态层。
   */
  zIndex?: number | string;
  /**
   * 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   */
  inline?: boolean;
  /** 内部组件配置。 */
  subComponents?: SubComponents;
}

/** 抽屉事件。 */
export interface Emits {
  /** 请求切换打开状态。 */
  'update:open': [open: boolean];
  /** 开始打开。 */
  open: [];
  /** 入场动画结束。 */
  opened: [];
  /** 请求关闭。 */
  close: [];
  /** 离场动画结束。 */
  closed: [];
}

/** 抽屉插槽。 */
export interface Slots {
  /** 头部自定义内容。 */
  header: () => unknown;
  /** 主体内容。 */
  default: () => unknown;
  /** 底部操作。 */
  footer: () => unknown;
}

/** 抽屉暴露。 */
export interface Expose {
  /** 弹层根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: { popup: PopupExpose | null };
  /** 请求关闭。 */
  requestClose: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, ref, watch } from 'vue';

import type { EventHandlers } from '@uilo/kit-sub-components';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  label: '',
  side: 'right',
  modal: true,
  withHeader: true,
  closeOnBackdrop: true,
  closeOnEscape: true,
  closable: true,
  lockScroll: true,
  trapFocus: true,
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();

const PRESETS: DrawerSizePreset[] = ['sm', 'md', 'lg'];
const WIDTH = { sm: '320px', md: '420px', lg: '560px' } as const;
const HEIGHT = { sm: '240px', md: '320px', lg: '400px' } as const;

const isPreset = (value: unknown): value is DrawerSizePreset =>
  typeof value === 'string' && (PRESETS as string[]).includes(value);

const configSize = useComponentSize(props as unknown as { size?: string }, PRESETS);
const preset = computed(() => (isPreset(props.size) ? props.size : configSize.value));
const vertical = computed(() => props.side === 'top' || props.side === 'bottom');
const resolveDimension = (): string => {
  if (typeof props.size === 'number') return `${props.size}px`;
  if (typeof props.size === 'string' && !isPreset(props.size)) return props.size;
  return vertical.value ? HEIGHT[preset.value] : WIDTH[preset.value];
};
const dimension = computed(resolveDimension);

const titleId = useId('u-drawer-title');
const hasTitle = computed(() => Boolean(props.title) && props.withHeader);
const popupRef = ref<PopupExpose | null>(null);

const buildOwnProps = (): PopupProps => ({
  open: props.open,
  appendTo: props.appendTo,
  position: props.side,
  width: vertical.value ? undefined : dimension.value,
  height: vertical.value ? dimension.value : undefined,
  mask: props.modal,
  flush: true,
  zIndex: props.zIndex,
  closeOnBackdrop: props.closeOnBackdrop,
  closeOnEscape: props.closeOnEscape,
  lockScroll: props.lockScroll,
  trapFocus: props.trapFocus,
  beforeClose: props.beforeClose,
  inline: props.inline,
  label: props.label,
  labelledby: hasTitle.value ? titleId : undefined,
});

const popupProps = computed<PopupProps>(() => {
  const inner = props.subComponents?.popup;
  const { panelClass, ...rest } = inner?.props ?? {};
  const merged = mergeSubProps(rest, buildOwnProps());
  const drawerPanel = [
    'u-drawer u-drawer__panel',
    `u-drawer__panel--${props.side}`,
    `u-drawer__panel--${preset.value}`,
    panelClass,
  ]
    .filter(Boolean)
    .join(' ');
  return { ...merged, panelClass: drawerPanel };
});

const popupEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popup?.events, {
    'update:open': (open: boolean) => emit('update:open', open),
    opened: () => emit('opened'),
    close: () => emit('close'),
    closed: () => emit('closed'),
  }),
);

watch(
  () => props.open,
  (open) => {
    if (open) emit('open');
  },
  { immediate: true },
);

const requestClose = (): void => {
  if (popupRef.value) popupRef.value.requestClose();
  else emit('update:open', false);
};

defineExpose({
  get root(): HTMLElement | null {
    return popupRef.value?.root ?? null;
  },
  get subComponents() {
    return { popup: popupRef.value };
  },
  requestClose,
});
</script>

<template>
  <UPopup ref="popupRef" v-bind="popupProps" v-on="popupEvents">
    <header v-if="withHeader && (title || $slots.header || closable)" class="u-drawer__header">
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

.u-drawer__panel--top {
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.u-drawer__panel--bottom {
  border-top: 1px solid var(--uilo-color-border-default);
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
