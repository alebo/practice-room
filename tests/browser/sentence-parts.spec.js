import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/sentence-parts/');
});

test('drag across a clause, correct a pair, and grade the whole sentence', async ({ page }) => {
  const words = page.locator('#sentence button');
  const rows = page.locator('.pair');
  const check = page.locator('#check');
  await words.first().dragTo(words.nth(3));
  await expect(rows.first()).toContainText('Dass du heute kommst');
  await rows.nth(1).click();
  await words.last().click();
  await expect(check).toBeDisabled();
  await rows.nth(2).click();
  await words.last().click();
  await rows.nth(1).click();
  await words.nth(4).click();
  await check.click();
  await expect(page.locator('#score')).toHaveText('3 von 3 richtig');
  await expect(words.first()).toBeDisabled();
});

test('drop chunks into rows and reveal corrections only after checking', async ({ page }) => {
  await page.locator('#chunks').click();
  const chunks = page.locator('.chunk');
  const rows = page.locator('.pair');
  for (let i = 0; i < 3; i++) await chunks.nth(i).dragTo(rows.nth(2 - i));
  await expect(page.getByText(/Lösung:/)).toHaveCount(0);
  await page.locator('#check').click();
  await expect(page.locator('#score')).toHaveText('1 von 3 richtig');
  await expect(rows.first()).toContainText('Lösung: Dass du heute kommst');
});

test('tap endpoints and combine a split predicate on mobile', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 740 } });
  await page.goto('/sentence-parts/');
  await page.locator('#next').tap();
  await page.locator('#next').tap();
  const words = page.locator('#sentence button');
  const rows = page.locator('.pair');
  await words.nth(3).tap();
  await words.nth(3).tap();
  await page.getByText('+ Teil').tap();
  await words.last().tap();
  await words.last().tap();
  await expect(rows.first()).toContainText('ruft … an');
  await rows.nth(1).tap();
  await words.nth(4).tap();
  await words.nth(6).tap();
  await rows.last().tap();
  await words.first().tap();
  await words.nth(2).tap();
  await page.locator('#check').tap();
  await expect(page.locator('#score')).toHaveText('3 von 3 richtig');
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(360);
  await page.close();
});
