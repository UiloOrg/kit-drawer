<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';

/**
 * 内部弹层配置。
 * @en Internal popup configuration.
 */
export interface DrawerPopupPart {
  /**
   * 弹层 props。
   * @en Popup props.
   */
  props?: Partial<PopupProps>;
  /**
   * 弹层事件。
   * @en Popup events.
   */
  events?: EventHandlers<PopupEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部弹层。
   * @en Internal popup.
   */
  popup?: DrawerPopupPart;
}

/**
 * 抽屉方向。
 * @en Drawer direction.
 */
export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

/**
 * 抽屉尺寸档位。
 * @en Drawer size.
 */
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
  /**
   * 主体附加类名。
   * @en Extra class name for the drawer body.
   */
  bodyClass?: string;
  /**
   * 主体是否使用默认内边距。
   * @default true
   * @en Whether the drawer body keeps default padding.
   */
  padded?: boolean;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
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
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { px } from '@uilo/kit-unit';
import { useId } from '@uilo/kit-use-id';
import { computed, ref, useSlots, watch } from 'vue';

import type { EventHandlers } from '@uilo/kit-sub-components';

const rawProps = withDefaults(defineProps<Props>(), {
  appendTo: undefined,
  size: undefined,
  beforeClose: undefined,
  zIndex: undefined,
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
  bodyClass: '',
  padded: true,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UDrawer', rawProps);
const { locale } = useUiloLocale();
const slots = useSlots();
defineSlots<Slots>();

const PRESETS: DrawerSizePreset[] = ['sm', 'md', 'lg'];
const WIDTH = {
  sm: 'var(--uilo-drawer-width-sm)',
  md: 'var(--uilo-drawer-width-md)',
  lg: 'var(--uilo-drawer-width-lg)',
} as const;
const HEIGHT = {
  sm: 'var(--uilo-drawer-height-sm)',
  md: 'var(--uilo-drawer-height-md)',
  lg: 'var(--uilo-drawer-height-lg)',
} as const;

const isPreset = (value: unknown): value is DrawerSizePreset =>
  typeof value === 'string' && (PRESETS as string[]).includes(value);

const configSize = useComponentSize(props as unknown as { size?: string }, PRESETS, 'UDrawer');
const preset = computed(() => (isPreset(props.size) ? props.size : configSize.value));
const vertical = computed(() => props.side === 'top' || props.side === 'bottom');
const resolveDimension = (): string => {
  if (typeof props.size === 'number') return px(props.size);
  if (typeof props.size === 'string' && !isPreset(props.size)) return props.size;
  return vertical.value ? HEIGHT[preset.value] : WIDTH[preset.value];
};
const dimension = computed(resolveDimension);

const titleId = useId('u-drawer-title');
const soloHeader = computed(
  () => props.withHeader && props.closable && !props.title && !slots.header,
);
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
  initialFocus: 'panel',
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
    soloHeader.value ? 'u-drawer__panel--solo' : '',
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
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </header>
    <div class="u-drawer__body" :class="[bodyClass, { 'u-drawer__body--flush': !padded }]">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="u-drawer__footer"><slot name="footer" /></footer>
  </UPopup>
</template>

<style scoped>
.u-drawer__panel {
  max-width: 100%;
  overflow: hidden;
  padding: 0;
}

.u-drawer__panel--right {
  border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-drawer__panel--left {
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-drawer__panel--top {
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-drawer__panel--bottom {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-drawer__header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4) var(--uilo-space-6);
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-drawer__title {
  margin: 0;
  font-size: var(--uilo-font-size-18);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: var(--uilo-letter-spacing-tight);
  line-height: var(--uilo-line-height-snug);
}

.u-drawer__close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-space-8), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-space-8), var(--uilo-control-height-touch-min));
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  line-height: var(--uilo-line-height-none);
  transition: background var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-drawer__close svg {
  width: var(--uilo-icon-size-16);
  height: var(--uilo-icon-size-16);
}

.u-drawer__close path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-width: 2;
}

.u-drawer__close:hover {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.u-drawer__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-4);
  min-width: 0;
  min-height: 0;
  overflow: auto;
  padding: var(--uilo-space-6);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-body);
}

.u-drawer__body--flush {
  gap: 0;
  padding: 0;
}

.u-drawer__footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-4) var(--uilo-space-6);
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  background: var(--uilo-color-bg-subtle);
}

.u-drawer__panel--solo .u-drawer__header {
  position: absolute;
  top: var(--uilo-space-3);
  right: var(--uilo-space-3);
  padding: 0;
  border: 0;
}

.u-drawer__panel--solo .u-drawer__body {
  padding-top: calc(var(--uilo-space-6) + var(--uilo-space-4));
}

@media (width <= 480px) {
  .u-drawer__panel {
    padding: var(--uilo-space-4);
  }
}

/* 手机触屏：抽屉贴安全区，底部操作不压 Home Indicator */
@media (pointer: coarse) and (width < 640px) {
  .u-drawer__footer {
    padding-bottom: max(var(--uilo-space-4), var(--uilo-safe-area-bottom));
  }
}
</style>
