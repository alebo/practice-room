import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const demo = JSON.parse(readFileSync(new URL('../fixtures/sentence-parts/quiz.json', import.meta.url)));

async function openQuestion(page, id) {
  const question = demo.questions.find(q => q.id === id);
  await page.route('**/questions.js*', route => route.fulfill({
    contentType: 'text/javascript',
    body: `export const quiz = ${JSON.stringify({ ...demo, questions: [question] })};`
  }));
  await page.goto('/');
}

test('skip empty and partially assigned sentences and retry after reload', async ({page}) => {
  await openQuestion(page, 'subject-clause');
  await page.getByRole('button', {name:'Weiß ich nicht', exact:true}).click();
  await expect(page.locator('.feedback')).toContainText('0 von 3');
  await expect(page.locator('.question-nav button')).toHaveAttribute('data-status', 'unanswered');
  await page.reload();
  await page.locator('#next').click();
  await page.locator('#retry-missed').click();
  await page.locator('.pair').nth(1).click();
  await page.locator('#sentence button').nth(4).click();
  await page.locator('#skip').click();
  await page.reload();
  await expect(page.locator('.feedback')).toContainText('1 von 3');
  await expect(page.locator('.question-nav button')).toHaveAttribute('data-status', 'partial');
  await page.locator('#next').click();
  await expect(page.locator('#report-text')).toHaveValue(/Zuordnung 1: \[\]/);
});

test('drag across a clause, correct a pair, and grade the whole sentence', async ({ page }) => {
  await openQuestion(page, 'subject-clause');
  const words = page.locator('#sentence button');
  const rows = page.locator('.pair');
  const check = page.locator('#check');
  await words.first().dragTo(words.nth(3));
  await expect(rows.first()).toContainText('Dass du heute kommst');
  await page.reload();
  await expect(rows.first()).toContainText('Dass du heute kommst');
  await rows.nth(1).click();
  await words.last().click();
  await expect(check).toBeDisabled();
  await rows.nth(2).click();
  await words.last().click();
  await rows.nth(1).click();
  await words.nth(4).click();
  await check.click();
  await expect(page.locator('.feedback')).toHaveText('3 von 3 Zuordnungen richtig.');
  await expect(words).toHaveCount(0);
  await page.reload();
  await expect(page.locator('#sentence span').first()).toHaveText('Dass');
  await page.locator('#next').click();
  await expect(page.locator('.result-card .score-row')).toHaveCount(1);
  await expect(page.locator('.result-card')).not.toContainText(/MCQ|Lücken|freie Antworten/);
  await expect(page.locator('#report-text')).toHaveValue(/Zuordnungen: 3 von 3 richtig \(100 %\)/);
  await expect(page.locator('#report-text')).not.toHaveValue(/MCQ|0 von 0|Keine Fragen/);
  await expect(page.locator('.result-card .sentence-score')).toContainText('3 / 3');
  await expect(page.locator('#report-text')).toHaveValue(/Subjektsatz: Dass du heute kommst/);
});

test('drop chunks into rows and reveal corrections only after checking', async ({ page }) => {
  await openQuestion(page, 'object-clause');
  await page.locator('#sentence').evaluate(el => el.scrollIntoView({ block: 'center' }));
  const chunks = page.locator('.chunk');
  const rows = page.locator('.pair');
  for (let i = 0; i < 3; i++) {
    await chunks.nth(i).dragTo(rows.nth([2, 0, 1][i]));
    await expect(page.locator('#score')).toContainText(`${i + 1} von 3`);
  }
  await expect(page.getByText(/Lösung:/)).toHaveCount(0);
  await page.locator('#check').click();
  await expect(page.locator('.feedback')).toHaveText('0 von 3 Zuordnungen richtig.');
  await expect(rows.first()).toContainText('Lösung: wo der Schlüssel liegt');
  await page.locator('#next').click();
  await page.locator('#retry-missed').click();
  await expect(page.locator('#check')).toBeDisabled();
  for (const [i, chunk] of [2, 0, 1].entries()) {
    await rows.nth(i).click();
    await chunks.nth(chunk).click();
  }
  await page.locator('#check').click();
  await page.locator('#next').click();
  await expect(page.locator('.retry-result')).toContainText('3 / 3');
  await expect(page.locator('.result-card .sentence-score')).toContainText('0 / 3');
  await expect(page.locator('#report-text')).toHaveValue(/Wiederholung 1:/);
});

test('tap endpoints and combine a split predicate on mobile', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 740 } });
  await openQuestion(page, 'split-verb');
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
  await expect(page.locator('.feedback')).toHaveText('3 von 3 Zuordnungen richtig.');
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(360);
  await page.close();
});
