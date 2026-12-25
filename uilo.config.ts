import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UDrawer',
      slug: 'drawer',
      siteId: 'kit',
      sitePath: 'components/drawer',
      category: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
      examplesOrder: [
        'BasicDemo',
        'DirectionDemo',
        'SizeDemo',
        'FeaturesDemo',
        'CustomDemo',
        'EventsDemo',
        'ActionPanelDemo',
        'SubComponentsDemo',
      ],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
