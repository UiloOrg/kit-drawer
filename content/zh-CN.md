## 移动端

移动端选择类面板统一使用 `UDrawerMobile`。它基于 `UDrawer`，固定从底部出现，默认高度随内容自适应，最大不超出视口，并保留遮罩、滚动锁、焦点陷阱与安全区。默认不显示右上关闭按钮、内容无内边距；需要时显式传 `closable` 与 `padded`。移动端效果直接使用文档站的响应式预览查看，不单独提供示例。

### 默认配置

`UDrawerMobile` 使用独立命名空间，不影响 `UDrawer`：

```ts
createUiloConfig({
  componentsDefault: {
    UDrawerMobile: {
      props: {
        size: 'min(85dvh, 720px)',
        closable: true,
      },
    },
  },
});
```

`componentsDefault.UDrawer` 只作用于 `UDrawer`，不会改变 `UDrawerMobile`。

### 面板模式

选择类组件通过 `useMobileDrawer` 解析 `mobileMode`：

- `auto`：粗指针使用移动抽屉，其余使用锚定浮层。
- `popover`：强制锚定浮层。
- `sheet`：强制移动抽屉。

### 统一切换配置

所有选择类组件共享 `componentsDefault.UPicker.props.mobileMode`，组件显式 `mobileMode` 优先：

```ts
createUiloConfig({
  componentsDefault: {
    UPicker: { props: { mobileMode: 'sheet' } },
  },
});
```

### 底部操作

移动面板底部统一使用 `UDrawerActions`，只传文案、确认显隐与禁用，不自写按钮：

```html
<UDrawerMobile v-bind="drawerProps">
  <PanelContent />
  <template #footer>
    <UDrawerActions
      show-confirm
      :confirm-disabled="!canConfirm"
      @cancel="close"
      @confirm="confirm"
    />
  </template>
</UDrawerMobile>
```
