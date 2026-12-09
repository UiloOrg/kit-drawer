import { useInputMode, useMobileMode } from '@uilo/kit-config';
import { computed } from 'vue';

import type { MobileMode } from '@uilo/kit-config';

/** 移动面板模式：跟随输入能力、强制浮层或强制底部抽屉。 */
export type MobileDrawerMode = MobileMode;

/**
 * `useMobileDrawer` 参数。
 * @en Options for `useMobileDrawer`.
 */
export interface UseMobileDrawerOptions {
  /**
   * 当前面板是否打开。
   * @en Whether the panel is open.
   */
  open?: () => boolean;
  /**
   * 面板模式；未传时读取 `componentsDefault.UPicker.props.mobileMode`，再回退 `auto`。
   * @en Panel mode; falls back to `componentsDefault.UPicker.props.mobileMode`, then `auto`.
   */
  mode?: () => MobileDrawerMode | undefined;
}

/**
 * 统一移动面板判定。
 * 只负责 surface 选择；抽屉默认值与全局配置由 `UDrawerMobile` 承担。
 * @en Resolve the mobile panel surface. The drawer defaults and global config live in `UDrawerMobile`.
 */
export const useMobileDrawer = (options: UseMobileDrawerOptions = {}) => {
  const inputMode = useInputMode();
  const open = options.open ?? (() => false);
  const mode = useMobileMode(options.mode);

  const isSheet = computed(
    () => mode.value === 'sheet' || (mode.value === 'auto' && inputMode.value.coarsePointer),
  );
  const sheetOpen = computed(() => isSheet.value && open());
  const popoverOpen = computed(() => !isSheet.value && open());

  return { isSheet, sheetOpen, popoverOpen };
};
