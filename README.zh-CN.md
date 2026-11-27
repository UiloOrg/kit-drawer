# UDrawer 抽屉

[English](https://github.com/UiloOrg/kit-drawer/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

从四边滑出的面板，支持自定义尺寸、非模态、头部显隐、关闭拦截与完整开合事件；移动端动作面板可用底部抽屉加可点击列表实现。

- 分类：浮层
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-drawer](https://github.com/UiloOrg/kit-drawer)
- 文档：[uilo.dev/zh-CN/components/drawer](https://uilo.dev/zh-CN/components/drawer)

## 安装

```bash
pnpm add @uilo/kit-drawer
```

## 使用

```ts
import { UDrawer } from '@uilo/kit-drawer';
```

## 示例

### 基础用法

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

### 四个方向

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerSide } from '@uilo/kit-drawer';

const open = ref(false);
const side = ref<DrawerSide>('right');
const labels: Record<DrawerSide, string> = {
  left: '左侧',
  right: '右侧',
  top: '上方',
  bottom: '下方',
};

const openFrom = (value: DrawerSide): void => {
  side.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="(label, value) in labels" :key="value" @click="openFrom(value)">
      {{ label }}
    </UButton>
    <UDrawer v-model:open="open" :side="side" :title="`${labels[side]}抽屉`" size="sm">
      <p class="demo-note">从{{ labels[side] }}滑出，按方向自动调整宽度或高度。</p>
    </UDrawer>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 尺寸档位与自定义

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

type SizeValue = 'sm' | 'md' | 'lg' | number | string;

const open = ref(false);
const size = ref<SizeValue>('md');
const options: { label: string; value: SizeValue }[] = [
  { label: 'sm', value: 'sm' },
  { label: 'md', value: 'md' },
  { label: 'lg', value: 'lg' },
  { label: '480px', value: 480 },
  { label: '40%', value: '40%' },
];

const openWith = (value: SizeValue): void => {
  size.value = value;
  open.value = true;
};
</script>

<template>
  <div class="example-stack">
    <UButton v-for="option in options" :key="String(option.value)" @click="openWith(option.value)">
      {{ option.label }}
    </UButton>
    <UDrawer v-model:open="open" :size="size" :title="`尺寸：${String(size)}`" side="right">
      <p class="demo-note">左右方向控制宽度，上下方向控制高度；支持档位、像素与百分比。</p>
    </UDrawer>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 模态与关闭控制

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const modalOpen = ref(false);
const guardOpen = ref(false);
const focusOpen = ref(false);
const allowClose = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const beforeClose = (): boolean => allowClose.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">非模态抽屉</h3>
      <UButton @click="modalOpen = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="modalOpen"
        title="非模态"
        size="sm"
        :modal="false"
        :lock-scroll="false"
        :close-on-backdrop="false"
      >
        <p class="demo-note">无遮罩、不锁定页面滚动，可与页面同时操作。</p>
        <UButton size="sm" @click="modalOpen = false">关闭</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭拦截</h3>
      <UButton @click="guardOpen = true">打开抽屉</UButton>
      <UDrawer
        ref="drawer"
        v-model:open="guardOpen"
        title="关闭拦截"
        size="sm"
        :before-close="beforeClose"
      >
        <p class="demo-note">未允许时，遮罩、Esc 与关闭按钮都会调用 beforeClose 并保持打开。</p>
        <UButton size="sm" variant="secondary" @click="allowClose = !allowClose">
          允许关闭：{{ allowClose ? '是' : '否' }}
        </UButton>
        <template #footer>
          <UButton size="sm" @click="drawer?.requestClose()">请求关闭</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">显式挂载与焦点</h3>
      <UButton @click="focusOpen = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="focusOpen"
        title="挂载与焦点"
        size="sm"
        append-to="body"
        :lock-scroll="true"
        :trap-focus="true"
        :close-on-backdrop="true"
        :close-on-escape="true"
      >
        <p class="demo-note">挂载到 body，锁定页面滚动并把焦点限制在抽屉内。</p>
      </UDrawer>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 自定义头部与内联

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const bare = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义头部与底部</h3>
      <UButton @click="open = true">打开抽屉</UButton>
      <UDrawer v-model:open="open" :closable="false" label="发布设置抽屉" size="sm">
        <template #header>
          <div class="custom-head">
            <strong>发布设置</strong>
            <span>应用 #1024</span>
          </div>
        </template>
        <p class="demo-note">头部与底部完全由插槽决定，关闭按钮已关闭。</p>
        <template #footer>
          <UButton variant="secondary" size="sm" @click="open = false">取消</UButton>
          <UButton size="sm" @click="open = false">保存</UButton>
        </template>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">隐藏头部</h3>
      <UButton @click="bare = true">打开抽屉</UButton>
      <UDrawer
        v-model:open="bare"
        :with-header="false"
        label="无头部抽屉"
        :z-index="3200"
        size="sm"
      >
        <p class="demo-note">无头部时用 label 提供可访问名称，关闭按钮由内容自行提供。</p>
        <UButton size="sm" @click="bare = false">关闭</UButton>
      </UDrawer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">内联预览</h3>
      <div class="inline-frame">
        <UDrawer inline title="内联抽屉" size="sm">
          <p class="demo-note">内联渲染在文档流中，不产生遮罩与层级。</p>
        </UDrawer>
      </div>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-head {
  display: grid;
  gap: var(--uilo-space-1);
}

.custom-head span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.inline-frame {
  width: 260px;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 打开与关闭事件

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const events = ref<string[]>([]);

const record = (name: string): void => {
  events.value = [...events.value, name];
};
</script>

<template>
  <div class="event-demo">
    <UButton @click="open = true">打开抽屉</UButton>
    <UDrawer
      v-model:open="open"
      title="事件日志"
      size="sm"
      @open="record('open')"
      @opened="record('opened')"
      @close="record('close')"
      @closed="record('closed')"
    >
      <p class="demo-note">打开与关闭过程依次触发 open → opened、close → closed。</p>
      <template #footer>
        <UButton size="sm" @click="open = false">关闭</UButton>
      </template>
    </UDrawer>
    <div class="event-demo__log">
      <span v-for="(name, index) in events" :key="`${name}-${index}`" class="event-demo__item">
        {{ name }}
      </span>
      <UButton v-if="events.length" size="sm" variant="ghost" @click="events = []">清空</UButton>
    </div>
  </div>
</template>

<style scoped>
.event-demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.event-demo__log {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
  align-items: center;
}

.event-demo__item {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### 移动端动作面板

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer } from '@uilo/kit-drawer';

const open = ref(false);
const selected = ref('');
const actions = [
  { key: 'camera', label: '拍照' },
  { key: 'album', label: '从相册选择' },
  { key: 'file', label: '浏览文件' },
];

const pick = (label: string): void => {
  selected.value = label;
  open.value = false;
};
</script>

<template>
  <div class="action-demo">
    <UButton @click="open = true">选择上传方式</UButton>
    <span v-if="selected" class="action-demo__result">已选择：{{ selected }}</span>
    <UDrawer
      v-model:open="open"
      side="bottom"
      size="auto"
      :with-header="false"
      :closable="false"
      label="上传图片"
    >
      <div class="action-panel">
        <p class="action-panel__title">上传图片</p>
        <UButton
          v-for="action in actions"
          :key="action.key"
          variant="ghost"
          class="action-panel__item"
          @click="pick(action.label)"
        >
          {{ action.label }}
        </UButton>
        <UButton variant="secondary" class="action-panel__cancel" @click="open = false">
          取消
        </UButton>
      </div>
    </UDrawer>
  </div>
</template>

<style scoped>
.action-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.action-demo__result {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.action-panel {
  display: grid;
  gap: var(--uilo-space-2);
}

.action-panel__title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.action-panel__item {
  justify-content: center;
}

.action-panel__cancel {
  margin-top: var(--uilo-space-2);
}
</style>
```

### 内部弹层配置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDrawer, type DrawerExpose } from '@uilo/kit-drawer';

const open = ref(false);
const drawer = ref<DrawerExpose | null>(null);
const closed = ref(false);
</script>

<template>
  <div class="drawer-sub">
    <UButton @click="open = true">打开抽屉</UButton>
    <UDrawer
      ref="drawer"
      v-model:open="open"
      title="内部弹层配置"
      :sub-components="{
        popup: {
          props: { panelClass: 'drawer-sub-panel' },
          events: { closed: () => (closed = true) },
        },
      }"
    >
      <template #footer>
        <UButton @click="drawer?.subComponents.popup?.requestClose()">请求关闭</UButton>
      </template>
    </UDrawer>
    <p v-if="closed" class="drawer-sub__hint">内部 closed 事件已触发</p>
  </div>
</template>

<style scoped>
.drawer-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.drawer-sub__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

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
