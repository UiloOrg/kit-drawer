# UDrawer Drawer

English | [简体中文](https://github.com/UiloOrg/kit-drawer/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Panel sliding from any edge with custom sizes, modal toggle, header control, guarded close and full open/close events; mobile action sheets are a bottom drawer with a clickable list.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-drawer](https://github.com/UiloOrg/kit-drawer)

## Install

```bash
pnpm add @uilo/kit-drawer
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">View details</UButton>
  <UDrawer v-model:open="open" title="App details" label="App details" size="sm">
    <dl class="drawer-detail">
      <div>
        <dt>Version</dt>
        <dd>0.1.0</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Current user directory</dd>
      </div>
    </dl>
    <template #footer>
      <UButton size="sm" @click="open = false">Close</UButton>
    </template>
  </UDrawer>
</template>

<style scoped>
.drawer-detail {
  display: grid;
  gap: var(--uilo-space-3);
  margin: 0;
}

.drawer-detail div {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.drawer-detail dt {
  color: var(--uilo-color-text-muted);
}

.drawer-detail dd {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `DirectionDemo.en-US.vue`: Four directions
- `SizeDemo.en-US.vue`: Sizes and custom dimensions
- `FeaturesDemo.en-US.vue`: Modal and close control
- `CustomDemo.en-US.vue`: Custom content and inline
- `EventsDemo.en-US.vue`: Open and close events
- `ActionPanelDemo.en-US.vue`: Mobile action panel
- `SubComponentsDemo.en-US.vue`: Inner popup config

## API

### Props

| Prop               | Type                                   | Default   | Description                                                                                                    |
| ------------------ | -------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------- |
| `open`             | `boolean`                              | `—`       | Whether the drawer is open.                                                                                    |
| `appendTo?`        | `OverlayTarget`                        | `—`       | Mount target; defaults to the global overlay container.                                                        |
| `title?`           | `string`                               | `—`       | Drawer title.                                                                                                  |
| `label?`           | `string`                               | `—`       | Accessible name when no title is provided.                                                                     |
| `side?`            | `DrawerSide`                           | `'right'` | Side the drawer slides in from: left, right, top or bottom.                                                    |
| `size?`            | `DrawerSizePreset \| number \| string` | `'md'`    | Panel size: preset, CSS length or number (px). Side drawers size the width, top and bottom drawers the height. |
| `modal?`           | `boolean`                              | `true`    | Render the backdrop.                                                                                           |
| `withHeader?`      | `boolean`                              | `true`    | Show the header with title, custom header slot and close button.                                               |
| `closeOnBackdrop?` | `boolean`                              | `true`    | Close when the backdrop is clicked.                                                                            |
| `closeOnEscape?`   | `boolean`                              | `true`    | Close on Escape.                                                                                               |
| `closable?`        | `boolean`                              | `true`    | Show the close button in the header.                                                                           |
| `lockScroll?`      | `boolean`                              | `true`    | Lock page scroll while open.                                                                                   |
| `trapFocus?`       | `boolean`                              | `true`    | Trap focus inside the drawer.                                                                                  |
| `beforeClose?`     | `() => boolean \| Promise<boolean>`    | `—`       | Intercept closing; return false to keep it open.                                                               |
| `zIndex?`          | `number \| string`                     | `—`       | Root z-index; defaults to the modal layer.                                                                     |
| `inline?`          | `boolean`                              | `false`   | Render inline in the document flow for docs or previews.                                                       |
| `subComponents?`   | `SubComponents`                        | `—`       | Subcomponent configuration.                                                                                    |

### Events

| Event         | Payload           | Description                         |
| ------------- | ----------------- | ----------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.        |
| `open`        | `[]`              | Emitted when opening starts.        |
| `opened`      | `[]`              | Emitted after the enter transition. |
| `close`       | `[]`              | Emitted when the drawer closes.     |
| `closed`      | `[]`              | Emitted after the leave transition. |

### Exposed API

| Method          | Type                             | Description |
| --------------- | -------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`            | —           |
| `subComponents` | `{ popup: PopupExpose \| null }` | —           |
| `requestClose`  | `() => void`                     | —           |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `header`  | —       | Custom header.  |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |

### Type definitions

#### `DrawerSide`

抽屉方向。

```ts
'left' | 'right' | 'top' | 'bottom';
```

#### `DrawerSizePreset`

抽屉尺寸档位。

```ts
'sm' | 'md' | 'lg';
```

#### `SubComponents`

内部组件配置。

| Field    | Type              | Default | Description |
| -------- | ----------------- | ------- | ----------- |
| `popup?` | `DrawerPopupPart` | `—`     | 内部弹层。  |

#### `DrawerPopupPart`

内部弹层配置。

| Field     | Type                        | Default | Description  |
| --------- | --------------------------- | ------- | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`     | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`     | 弹层事件。   |
