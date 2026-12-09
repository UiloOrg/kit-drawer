## Mobile

Mobile picker panels use `UDrawerMobile`. It is based on `UDrawer`, always appears from the bottom, defaults to content height and never exceeds the viewport, and keeps the mask, scroll lock, focus trap, and safe area. The close button is hidden and the body is flush by default; pass `closable` and `padded` explicitly when needed. Use the docs site responsive preview for the mobile result; no separate example is provided.

### Defaults

`UDrawerMobile` uses its own namespace and does not affect `UDrawer`:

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

`componentsDefault.UDrawer` only applies to `UDrawer` and never changes `UDrawerMobile`.

### Panel mode

Picker components resolve `mobileMode` through `useMobileDrawer`:

- `auto`: coarse pointers use the mobile drawer, others use the anchored overlay.
- `popover`: force the anchored overlay.
- `sheet`: force the mobile drawer.

### Shared mode

All picker components share `componentsDefault.UPicker.props.mobileMode`; an explicit component `mobileMode` wins:

```ts
createUiloConfig({
  componentsDefault: {
    UPicker: { props: { mobileMode: 'sheet' } },
  },
});
```

### Footer actions

Use `UDrawerActions` for every mobile picker footer. Pass text, confirm visibility, and disabled state only; do not hand-roll buttons:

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
