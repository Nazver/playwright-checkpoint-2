import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await model.open();
  await expect(
    page
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: 'Delete' }) })
      .filter({ hasText: 'Red Lipstick' }),
  ).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping', exact: true })).toBeVisible();
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const card = (name) =>
    page.locator('.card').filter({ has: page.getByRole('heading', { name, exact: true }) });
  const row = (name) =>
    page
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: 'Delete' }) })
      .filter({ hasText: name });

  await card('Red Lipstick').getByRole('button', { name: 'Add to cart' }).click();
  await card('Apple').getByRole('button', { name: 'Add to cart' }).click();
  await model.open();
  await expect(row('Red Lipstick')).toBeVisible();
  await expect(row('Apple')).toBeVisible();

  await model.removeProduct('Red Lipstick');
  await expect(row('Red Lipstick')).toHaveCount(0);
  await expect(row('Apple')).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const card = (name) =>
    page.locator('.card').filter({ has: page.getByRole('heading', { name, exact: true }) });
  const row = (name) =>
    page
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: 'Delete' }) })
      .filter({ hasText: name });

  await card('Red Lipstick').getByRole('button', { name: 'Add to cart' }).click();
  await card('Apple').getByRole('button', { name: 'Add to cart' }).click();
  await model.open();
  await expect(row('Red Lipstick')).toBeVisible();
  await expect(row('Apple')).toBeVisible();

  await model.clear();
  await expect(row('Red Lipstick')).toHaveCount(0);
  await expect(row('Apple')).toHaveCount(0);
  // END
});
