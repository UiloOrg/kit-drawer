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

## API

### Props

| Prop               | Type            | Default  | Description                                                       |
| ------------------ | --------------- | -------- | ----------------------------------------------------------------- |
| `appendTo?`        | `OverlayTarget` | `—`      | Mount target; defaults to the global overlay container.           |
| `inline?`          | `boolean`       | `false`  | Render inline in the document flow for docs or embedded previews. |
| `open`             | `boolean`       | `—`      | Whether the drawer is open.                                       |
| `title?`           | `string`        | `—`      | Drawer title.                                                     |
| `label?`           | `string`        | `—`      | Accessible name when no title is provided.                        |
| `side?`            | `'left'         | 'right'` | `'right'`                                                         | Side the drawer slides in from. |
| `size?`            | `'sm'           | 'md'     | 'lg'`                                                             | `'md'`                          | Panel width. |
| `closeOnBackdrop?` | `boolean`       | `true`   | Close when the backdrop is clicked.                               |
| `closeOnEscape?`   | `boolean`       | `true`   | Close on Escape.                                                  |

### Events

| Event         | Payload           | Description                     |
| ------------- | ----------------- | ------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.    |
| `close`       | `[]`              | Emitted when the drawer closes. |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `header`  | Custom header.  |
| `default` | Body content.   |
| `footer`  | Footer actions. |
