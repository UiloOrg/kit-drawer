import { UiloConfigProvider } from '@uilo/kit-config';
import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { useMobileDrawer } from '../src/mobile';
import UDrawer from '../src/UDrawer.vue';
import UDrawerActions from '../src/UDrawerActions.vue';
import UDrawerMobile from '../src/UDrawerMobile.vue';

const options = { global: { stubs: { teleport: true } } };

describe('UDrawer body', () => {
  it('支持自定义类名与关闭默认内边距', () => {
    const wrapper = mount(UDrawer, {
      ...options,
      props: { open: true, bodyClass: 'app-drawer-body', padded: false },
    });
    const body = wrapper.find('.u-drawer__body');
    expect(body.classes()).toContain('app-drawer-body');
    expect(body.classes()).toContain('u-drawer__body--flush');
  });

  it('默认保留内边距', () => {
    const wrapper = mount(UDrawer, { ...options, props: { open: true } });
    expect(wrapper.find('.u-drawer__body').classes()).not.toContain('u-drawer__body--flush');
  });
});

describe('UDrawerMobile', () => {
  it('默认从底部出现并使用移动尺寸', () => {
    const wrapper = mount(UDrawerMobile, {
      ...options,
      props: { open: true, title: '标题' },
    });
    expect(wrapper.find('.u-popup').classes()).toContain('u-popup--bottom');
    expect(wrapper.find('.u-popup__panel').attributes('style')).toContain('height: auto');
    expect(wrapper.find('.u-drawer__body').classes()).toContain('u-drawer__body--flush');
    expect(wrapper.find('.u-drawer__close').exists()).toBe(false);
  });

  it('可显式恢复关闭按钮与内边距', () => {
    const wrapper = mount(UDrawerMobile, {
      ...options,
      props: { open: true, title: '标题', closable: true, padded: true },
    });
    expect(wrapper.find('.u-drawer__close').exists()).toBe(true);
    expect(wrapper.find('.u-drawer__body').classes()).not.toContain('u-drawer__body--flush');
  });

  it('读取 componentsDefault.UDrawerMobile', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: {
        config: { componentsDefault: { UDrawerMobile: { props: { size: 'sm' } } } },
      },
      slots: { default: () => h(UDrawerMobile, { open: true }) },
    });
    expect(wrapper.find('.u-drawer__panel--sm').exists()).toBe(true);
  });

  it('UDrawer 配置不影响 UDrawerMobile', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: {
        config: { componentsDefault: { UDrawer: { props: { size: 'lg' } } } },
      },
      slots: { default: () => h(UDrawerMobile, { open: true }) },
    });
    expect(wrapper.find('.u-drawer__panel--lg').exists()).toBe(false);
    expect(wrapper.find('.u-popup__panel').attributes('style')).toContain('height: auto');
  });

  it('UDrawerMobile 配置不影响 UDrawer', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: {
        config: { componentsDefault: { UDrawerMobile: { props: { size: 'sm' } } } },
      },
      slots: { default: () => h(UDrawer, { open: true }) },
    });
    expect(wrapper.find('.u-drawer__panel--sm').exists()).toBe(false);
    expect(wrapper.find('.u-drawer__panel--md').exists()).toBe(true);
  });

  it('转发打开状态与暴露实例', async () => {
    const wrapper = mount(UDrawerMobile, { ...options, props: { open: true } });
    wrapper.findComponent(UDrawer).vm.$emit('update:open', false);
    expect(wrapper.emitted('update:open')).toEqual([[false]]);
    const exposed = wrapper.vm as unknown as { subComponents: { popup: unknown } };
    expect(exposed.subComponents.popup).toBeTruthy();
  });

  it('暴露根元素并在移除后返回 null', () => {
    const wrapper = mount(UDrawerMobile, {
      ...options,
      props: { open: true, title: '标题' },
    });
    const exposed = wrapper.vm as unknown as { root: HTMLElement | null };
    expect(exposed.root).toBe(wrapper.find('.u-popup').element);
    wrapper.unmount();
    expect(exposed.root).toBeNull();
  });
});

describe('useMobileDrawer 模式配置', () => {
  const SheetReader = defineComponent({
    props: { mode: { type: String, default: undefined } },
    setup(props) {
      const { isSheet } = useMobileDrawer({
        open: () => true,
        mode: () => props.mode as 'auto' | 'popover' | 'sheet' | undefined,
      });
      return () => h('div', String(isSheet.value));
    },
  });

  it('读取 componentsDefault.UPicker 统一模式', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: { config: { componentsDefault: { UPicker: { props: { mobileMode: 'sheet' } } } } },
      slots: { default: () => h(SheetReader) },
    });
    expect(wrapper.text()).toBe('true');
  });

  it('组件显式模式优先于 UPicker', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: { config: { componentsDefault: { UPicker: { props: { mobileMode: 'sheet' } } } } },
      slots: { default: () => h(SheetReader, { mode: 'popover' }) },
    });
    expect(wrapper.text()).toBe('false');
  });
});

describe('UDrawerActions', () => {
  it('默认只渲染取消按钮', () => {
    const wrapper = mount(UDrawerActions, options);
    expect(wrapper.findAll('button')).toHaveLength(1);
    expect(wrapper.find('[data-uilo-drawer-action="cancel"]').text()).toBe('取消');
  });

  it('显示确认按钮并支持禁用', () => {
    const wrapper = mount(UDrawerActions, {
      ...options,
      props: { showConfirm: true, confirmDisabled: true },
    });
    const confirm = wrapper.find('[data-uilo-drawer-action="confirm"]');
    expect(confirm.exists()).toBe(true);
    expect(confirm.attributes('disabled')).toBeDefined();
  });

  it('点击发出 cancel 与 confirm 事件', async () => {
    const wrapper = mount(UDrawerActions, { ...options, props: { showConfirm: true } });
    await wrapper.find('[data-uilo-drawer-action="cancel"]').trigger('click');
    await wrapper.find('[data-uilo-drawer-action="confirm"]').trigger('click');
    expect(wrapper.emitted('cancel')).toHaveLength(1);
    expect(wrapper.emitted('confirm')).toHaveLength(1);
  });

  it('文案可通过 props 覆盖', () => {
    const wrapper = mount(UDrawerActions, {
      ...options,
      props: { showConfirm: true, cancelText: '返回', confirmText: '完成' },
    });
    expect(wrapper.text()).toContain('返回');
    expect(wrapper.text()).toContain('完成');
  });

  it('读取 componentsDefault.UDrawerActions', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: {
        config: {
          componentsDefault: { UDrawerActions: { props: { cancelText: '返回' } } },
        },
      },
      slots: { default: () => h(UDrawerActions) },
    });
    expect(wrapper.find('[data-uilo-drawer-action="cancel"]').text()).toBe('返回');
  });
});
