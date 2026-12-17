import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('drawer：requestClose、暴露对象与挂载前关闭', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-drawer');
  await expect(scope).toBeVisible();
  await expect(page.locator('#coverage-drawer-expose-log')).toHaveText('root=none｜popup=set');
  await expect(page.locator('#coverage-drawer-early-log')).toHaveText(
    '早关闭=1｜rootEmpty=true｜popupEmpty=true｜called=true',
  );
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-drawer',
    kind: 'focus',
  });

  await page.locator('#coverage-drawer-open').click();
  const panel = page.locator('.coverage-drawer-main-panel');
  await expect(panel).toBeVisible();
  await panel.locator('#coverage-drawer-read-inside').click();
  await expect(page.locator('#coverage-drawer-expose-log')).toHaveText('root=set｜popup=set');
  await captureStep(page, testInfo, '02-open', {
    selector: '.coverage-drawer-main-panel',
    kind: 'focus',
  });

  await panel.locator('#coverage-drawer-request-close').click();
  await expect(panel).toHaveCount(0);
  await page.locator('#coverage-drawer-read-outside').click();
  await expect(page.locator('#coverage-drawer-expose-log')).toHaveText('root=none｜popup=set');
  await captureStep(page, testInfo, '03-request-closed', {
    selector: '#coverage-drawer-expose-log',
    kind: 'after',
  });

  await page.locator('#coverage-drawer-open').click();
  await expect(panel).toBeVisible();
  await panel.locator('.u-drawer__close').click();
  await expect(panel).toHaveCount(0);
  await captureStep(page, testInfo, '04-close-button', {
    selector: '#coverage-drawer-expose-log',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
