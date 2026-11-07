import type { OverlayTarget } from '@uilo/kit-overlay';

/** 抽屉属性。
 * @en Drawer props. */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 是否打开。
   * @en Whether the drawer is open. */
  open: boolean;
  /** 标题。
   * @en Drawer title. */
  title?: string;
  /** 无标题时的无障碍名称。
   * @en Accessible name when no title is provided. */
  label?: string;
  /**
   * 出现方向。
   * @default 'right'
   * @en Side the drawer slides in from.
   */
  side?: 'left' | 'right';
  /**
   * 尺寸。
   * @default 'md'
   * @en Panel width.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 点击遮罩关闭。
   * @default true
   * @en Close when the backdrop is clicked.
   */
  closeOnBackdrop?: boolean;
  /**
   * 按 Esc 关闭。
   * @default true
   * @en Close on Escape.
   */
  closeOnEscape?: boolean;
}

/** 抽屉事件。
 * @en Drawer events. */
export interface Emits {
  /** 请求切换打开状态。
   * @en Requested open state change. */
  'update:open': [open: boolean];
  /** 关闭。
   * @en Emitted when the drawer closes. */
  close: [];
}

/** 抽屉插槽。
 * @en Drawer slots. */
export interface Slots {
  /** 头部自定义内容。
   * @en Custom header. */
  header: () => unknown;
  /** 主体内容。
   * @en Body content. */
  default: () => unknown;
  /** 底部操作。
   * @en Footer actions. */
  footer: () => unknown;
}
