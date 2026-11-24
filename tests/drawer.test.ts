import { UiloConfigProvider } from '@uilo/kit-config';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UDrawer from '../src/UDrawer.vue';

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

  it('关闭时不渲染', () => {
    const wrapper = mount(UDrawer, { ...options, props: { open: false, title: '标题' } });
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);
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
