import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UDrawer',
      slug: 'drawer',
      siteId: 'kit',
      sitePath: 'components/drawer',
      category: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
      since: '0.1.0',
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
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
