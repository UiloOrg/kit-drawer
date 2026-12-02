import type {
  Props as UDrawerProps,
  Emits as UDrawerEmits,
  Slots as UDrawerSlots,
} from './UDrawer.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDrawer?: UiloComponentDefault<UDrawerProps, UDrawerEmits, UDrawerSlots>;
  }
}
