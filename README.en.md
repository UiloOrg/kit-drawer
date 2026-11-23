# UDrawer Drawer

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Side panel for details and secondary tasks with direction, size and keyboard dismissal.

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
    <p>Version 0.1.0, installed in the current user directory.</p>
    <template #footer>
      <UButton size="sm" @click="open = false">Close</UButton>
    </template>
  </UDrawer>
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Drawer content
- `SubComponentsDemo.en-US.vue`: Inner popup config

## API

### Props

| Prop               | Type            | Default           | Description                                              |
| ------------------ | --------------- | ----------------- | -------------------------------------------------------- |
| `open`             | `boolean`       | `—`               | Whether the drawer is open.                              |
| `appendTo?`        | `OverlayTarget` | `—`               | Mount target; defaults to the global overlay container.  |
| `title?`           | `string`        | `—`               | Drawer title.                                            |
| `label?`           | `string`        | `—`               | Accessible name when no title is provided.               |
| `side?`            | `'left'         | 'right'`          | `'right'`                                                | Side the drawer slides in from.                  |
| `size?`            | `'sm'           | 'md'              | 'lg'`                                                    | `'md'`                                           | Panel width. |
| `closeOnBackdrop?` | `boolean`       | `true`            | Close when the backdrop is clicked.                      |
| `closeOnEscape?`   | `boolean`       | `true`            | Close on Escape.                                         |
| `closable?`        | `boolean`       | `true`            | Show the close button in the header.                     |
| `lockScroll?`      | `boolean`       | `true`            | Lock page scroll while open.                             |
| `trapFocus?`       | `boolean`       | `true`            | Trap focus inside the drawer.                            |
| `beforeClose?`     | `() => boolean  | Promise<boolean>` | `—`                                                      | Intercept closing; return false to keep it open. |
| `inline?`          | `boolean`       | `false`           | Render inline in the document flow for docs or previews. |
| `subComponents?`   | `SubComponents` | `—`               | —                                                        |

### Events

| Event         | Payload           | Description                         |
| ------------- | ----------------- | ----------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.        |
| `close`       | `[]`              | Emitted when the drawer closes.     |
| `closed`      | `[]`              | Emitted after the leave transition. |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `header`  | —       | Custom header.  |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |

### Type definitions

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

#### `EventHandlers`

内部组件事件处理器映射。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
