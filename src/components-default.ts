import type {
  Props as UDrawerProps,
  Emits as UDrawerEmits,
  Slots as UDrawerSlots,
} from './UDrawer.vue';
import type {
  Props as DrawerActionsProps,
  Emits as DrawerActionsEmits,
} from './UDrawerActions.vue';
import type { MobileDrawerEmits, MobileDrawerProps, MobileDrawerSlots } from './UDrawerMobile.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDrawerActions?: UiloComponentDefault<DrawerActionsProps, DrawerActionsEmits, object>;
    UDrawer?: UiloComponentDefault<UDrawerProps, UDrawerEmits, UDrawerSlots>;
    UDrawerMobile?: UiloComponentDefault<MobileDrawerProps, MobileDrawerEmits, MobileDrawerSlots>;
  }
}
