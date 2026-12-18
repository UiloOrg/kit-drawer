import { UiloConfigProvider } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UDrawer } from '../src';

const options = { global: { stubs: { teleport: true } } };

describe('UDrawer', () => {
  it('打开时渲染标题、方向与尺寸', () => {
    const wrapper = mount(UDrawer, {
      ...options,
      props: { open: true, title: '应用详情', side: 'left', size: 'lg' },
      slots: { default: '内容', footer: '操作' },
    });
    expect(wrapper.find('[role="dialog"]').classes()).toContain('u-drawer__panel--lg');
    expect(wrapper.find('.u-popup').classes()).toContain('u-popup--left');
    expect(wrapper.find('.u-drawer__title').text()).toBe('应用详情');
    expect(wrapper.find('.u-drawer__footer').text()).toBe('操作');
  });

  it('遮罩与 Esc 请求关闭', async () => {
    const wrapper = mount(UDrawer, { ...options, props: { open: true, title: '标题' } });
    await wrapper.find('.u-mask').trigger('click');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:open')).toEqual([[false], [false]]);
  });

  it('上下方向使用高度与预设尺寸', () => {
    const top = mount(UDrawer, { ...options, props: { open: true, side: 'top', size: 'lg' } });
    expect(top.find('.u-popup').classes()).toContain('u-popup--top');
    expect(top.find('.u-popup').classes()).toContain('is-flush');
    expect(top.find('.u-drawer__panel').classes()).toContain('u-drawer__panel--top');
    expect(top.find('.u-popup__panel').attributes('style')).toContain(
      'height: var(--uilo-drawer-height-lg)',
    );

    const bottom = mount(UDrawer, {
      ...options,
      props: { open: true, side: 'bottom', size: 280 },
    });
    expect(bottom.find('.u-popup').classes()).toContain('u-popup--bottom');
    expect(bottom.find('.u-popup__panel').attributes('style')).toContain(
      'height: calc(280 * var(--uilo-unit))',
    );
  });

  it('自定义尺寸支持像素与百分比', () => {
    const numeric = mount(UDrawer, { ...options, props: { open: true, size: 480 } });
    expect(numeric.find('.u-popup__panel').attributes('style')).toContain(
      'width: calc(480 * var(--uilo-unit))',
    );

    const percent = mount(UDrawer, { ...options, props: { open: true, size: '40%' } });
    expect(percent.find('.u-popup__panel').attributes('style')).toContain('width: 40%');
  });

  it('withHeader、closable 与 modal 可关闭对应区域', () => {
    const hiddenHeader = mount(UDrawer, {
      ...options,
      props: { open: true, title: '标题', withHeader: false },
    });
    expect(hiddenHeader.find('.u-drawer__header').exists()).toBe(false);

    const noClose = mount(UDrawer, {
      ...options,
      props: { open: true, title: '标题', closable: false },
    });
    expect(noClose.find('.u-drawer__close').exists()).toBe(false);

    const noMask = mount(UDrawer, { ...options, props: { open: true, modal: false } });
    expect(noMask.find('.u-mask').exists()).toBe(false);
  });

  it('转发 open/opened 事件并透传 zIndex', async () => {
    const wrapper = mount(UDrawer, {
      ...options,
      props: { open: true, zIndex: 3100 },
    });
    expect(wrapper.emitted('open')).toEqual([[]]);
    wrapper.findComponent(UPopup).vm.$emit('opened');
    expect(wrapper.emitted('opened')).toEqual([[]]);
    expect(wrapper.find('.u-popup').attributes('style')).toContain('z-index: 3100');
  });

  it('关闭时不渲染', () => {
    const wrapper = mount(UDrawer, { ...options, props: { open: false, title: '标题' } });
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);
  });

  it('关闭按钮请求关闭，暴露根元素并在移除后回退为外部事件', async () => {
    const wrapper = mount(UDrawer, { ...options, props: { open: true, title: '标题' } });
    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      requestClose: () => void;
    };
    expect(exposed.root).toBe(wrapper.find('.u-popup').element);
    await wrapper.find('.u-drawer__close').trigger('click');
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
    wrapper.unmount();
    expect(exposed.root).toBeNull();
    expect(() => exposed.requestClose()).not.toThrow();
  });
});

describe('inline 预览', () => {
  it('内联渲染在文档流中而非 body', () => {
    const wrapper = mount(UDrawer, { props: { inline: true, open: false, title: '标题' } });
    expect(wrapper.find('.u-popup.is-inline').exists()).toBe(true);
    expect(document.body.querySelector('.u-drawer')).toBeNull();
    wrapper.unmount();
  });
});

describe('UDrawer subComponents API', () => {
  it('配置内部 popup 并暴露实例', () => {
    const wrapper = mount(UDrawer, {
      global: { stubs: { teleport: true } },
      props: {
        open: true,
        title: '标题',
        subComponents: { popup: { props: { panelClass: 'custom-drawer-panel' } } },
      },
    });
    const panel = wrapper.find('.u-popup__panel').element as HTMLElement;
    expect(panel.classList.contains('custom-drawer-panel')).toBe(true);
    const exposed = wrapper.vm as unknown as {
      subComponents: { popup: { requestClose: () => void } | null };
    };
    expect(exposed.subComponents.popup).toBeTruthy();
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      ...options,
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UDrawer, { open: true }) },
    });
    expect(wrapper.find('.u-drawer__panel--lg').exists()).toBe(true);
  });
});
