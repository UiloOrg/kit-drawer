# UDrawer 抽屉

[English](https://github.com/UiloOrg/kit-drawer/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

从四边滑出的面板，支持自定义尺寸、非模态、头部显隐、关闭拦截与完整开合事件；移动端动作面板可用底部抽屉加可点击列表实现。

- 分类：浮层
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-drawer](https://github.com/UiloOrg/kit-drawer)

## 安装

```bash
pnpm add @uilo/kit-drawer
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">查看详情</UButton>
  <UDrawer v-model:open="open" title="应用详情" label="应用详情" size="sm">
    <dl class="drawer-detail">
      <div>
        <dt>版本</dt>
        <dd>0.1.0</dd>
      </div>
      <div>
        <dt>安装位置</dt>
        <dd>当前用户目录</dd>
      </div>
    </dl>
    <template #footer>
      <UButton size="sm" @click="open = false">关闭</UButton>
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

## 示例

- `BasicDemo.vue`：基础用法
- `DirectionDemo.vue`：四个方向
- `SizeDemo.vue`：尺寸档位与自定义
- `FeaturesDemo.vue`：模态与关闭控制
- `CustomDemo.vue`：自定义头部与内联
- `EventsDemo.vue`：打开与关闭事件
- `ActionPanelDemo.vue`：移动端动作面板
- `SubComponentsDemo.vue`：SubComponentsDemo

## API

### 属性

| 属性               | 类型                                   | 默认值    | 说明                                                                                                                     |
| ------------------ | -------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| `open`             | `boolean`                              | `—`       | 是否打开。                                                                                                               |
| `appendTo?`        | `OverlayTarget`                        | `—`       | 挂载位置；默认使用全局 overlay 容器。                                                                                    |
| `title?`           | `string`                               | `—`       | 标题。                                                                                                                   |
| `label?`           | `string`                               | `—`       | 无标题时的无障碍名称。                                                                                                   |
| `side?`            | `DrawerSide`                           | `'right'` | 出现方向。                                                                                                               |
| `size?`            | `DrawerSizePreset \| number \| string` | `'md'`    | 面板尺寸：档位或任意 CSS 长度，数字按像素处理；左右方向控制宽度，上下方向控制高度。未传入时跟随全局配置，未配置回退 md。 |
| `modal?`           | `boolean`                              | `true`    | 是否渲染遮罩。                                                                                                           |
| `withHeader?`      | `boolean`                              | `true`    | 是否显示头部（标题、自定义头部与关闭按钮）。                                                                             |
| `closeOnBackdrop?` | `boolean`                              | `true`    | 点击遮罩关闭。                                                                                                           |
| `closeOnEscape?`   | `boolean`                              | `true`    | 按 Esc 关闭。                                                                                                            |
| `closable?`        | `boolean`                              | `true`    | 是否显示关闭按钮。                                                                                                       |
| `lockScroll?`      | `boolean`                              | `true`    | 打开时锁定页面滚动。                                                                                                     |
| `trapFocus?`       | `boolean`                              | `true`    | 焦点限制在抽屉内。                                                                                                       |
| `beforeClose?`     | `() => boolean \| Promise<boolean>`    | `—`       | 关闭前拦截；返回 false 阻止关闭。                                                                                        |
| `zIndex?`          | `number \| string`                     | `—`       | 根层 z-index；默认使用模态层。                                                                                           |
| `inline?`          | `boolean`                              | `false`   | 内联渲染在文档流中，用于文档或嵌入式预览。                                                                               |
| `subComponents?`   | `SubComponents`                        | `—`       | 内部组件配置。                                                                                                           |

### 事件

| 事件          | 参数              | 说明               |
| ------------- | ----------------- | ------------------ |
| `update:open` | `[open: boolean]` | 请求切换打开状态。 |
| `open`        | `[]`              | 开始打开。         |
| `opened`      | `[]`              | 入场动画结束。     |
| `close`       | `[]`              | 请求关闭。         |
| `closed`      | `[]`              | 离场动画结束。     |

### 实例方法

| 方法            | 类型                             | 说明           |
| --------------- | -------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`            | 弹层根元素。   |
| `subComponents` | `{ popup: PopupExpose \| null }` | 内部组件实例。 |
| `requestClose`  | `() => void`                     | 请求关闭。     |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `header`  | —    | 头部自定义内容。 |
| `default` | —    | 主体内容。       |
| `footer`  | —    | 底部操作。       |

### 类型定义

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

| 字段     | 类型              | 默认值 | 说明       |
| -------- | ----------------- | ------ | ---------- |
| `popup?` | `DrawerPopupPart` | `—`    | 内部弹层。 |

#### `DrawerPopupPart`

内部弹层配置。

| 字段      | 类型                        | 默认值 | 说明         |
| --------- | --------------------------- | ------ | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`    | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`    | 弹层事件。   |
