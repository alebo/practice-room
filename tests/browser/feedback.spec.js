import { test, expect } from '@playwright/test';
import { generateFeedback, addPrivateBinLink } from '../../scripts/lib/feedback.mjs';
import { quiz as sample } from '../fixtures/sample-quiz.js';

const quiz = { ...sample, questions: [
  sample.questions[1],
  { id:'gaps', type:'cloze', prompt:'Ergänze.', sentence:'{{blank}} und {{blank}}', blanks:[['Äpfel'], ['Birnen']] },
  { id:'parts', type:'sentence-parts', prompt:'Ordne zu.', labels:['Subjekt','Prädikat'], chunks:[['Sie',0],['liest.',1]] },
  sample.questions[5], sample.questions[6], sample.questions[0]
]};
const attempt = {
  test:'biology-grade-8-2026-11', set:'001-example', quiz,
  answers:{
    photosynthesis:{selected:['water','oxygen']},
    gaps:{responses:['Äpfel',''],retries:[{round:2,responses:['Äpfel','Birnen']}]},
    parts:{responses:[[0],[1]]},
    'frq-digestion':{text:'<img src=x>\nZeile zwei'},
    'frq-plants':{text:''},
    cell:{selected:[]}
  }
};
const review = { questions:Object.fromEntries(quiz.questions.map(q=>[q.id,{
  assessment:'partial', notes:'private verifier note', feedback:'Gut! <b>Übung</b>'
}])) };

test('generated feedback opens all answer types read-only and preserves local progress', async ({page}) => {
  const { text } = generateFeedback(attempt, review);
  const link = new URL(text.split('\n')[2]);
  await page.route('**/questions.js*', route => route.fulfill({ contentType:'text/javascript', body:'export const quiz = '+JSON.stringify(quiz) }));
  await page.goto('/');
  await page.locator('.option input').first().check();
  const saved = await page.evaluate(() => JSON.stringify(localStorage));
  await page.goto('/' + link.hash);
  const card = page.locator('.question-card');
  const verdict = card.locator('.feedback');
  const next = () => page.locator('#next').click();
  await expect(card).toHaveCount(1);
  const segments = page.locator('.question-nav button');
  await expect(segments).toHaveCount(6);
  await expect(segments.first()).toHaveAttribute('aria-current','page');
  await page.keyboard.press('ArrowLeft');
  await expect(segments.first()).toHaveAttribute('aria-current','page');
  await expect(segments.first()).toHaveAccessibleName('Frage 1 · Falsch');
  await expect(segments.nth(1)).toHaveAccessibleName('Frage 2 · Teilweise richtig');
  await expect(segments.nth(2)).toHaveAccessibleName('Frage 3 · Richtig');
  await expect(segments.nth(3)).toHaveAccessibleName('Frage 4 · Teilweise richtig');
  await expect(verdict).toContainText('Falsch');
  await expect(card.locator('.option input:checked')).toHaveCount(2);
  await expect(card.locator('.option input').first()).toBeDisabled();
  await expect(card.locator('.option.incorrect input:checked')).toHaveCount(1);
  await expect(card.locator('.option.correct')).toHaveCount(2);
  await page.keyboard.press('ArrowRight');
  await expect(verdict).toContainText('Teilweise richtig');
  await expect(card.locator('.cloze-blank input').last()).toHaveValue('');
  await expect(card.locator('.cloze-solution')).toContainText('Birnen');
  await expect(card.locator('.retry-steps button')).toHaveText(['1','2']);
  await card.getByRole('button',{name:'Versuch 2'}).click();
  await expect(card.locator('.retry-steps [aria-current="step"]')).toHaveText('2');
  await expect(card.locator('.cloze-blank input').last()).toHaveValue('Birnen');
  await expect(verdict).toContainText('2 von 2');
  await expect(verdict).toHaveClass(/positive/);
  await expect(segments.nth(1)).toHaveAccessibleName('Frage 2 · Richtig');
  await segments.last().click();
  await expect(verdict).toContainText('Nicht beantwortet');
  await page.keyboard.press('ArrowRight');
  await expect(segments.last()).toHaveAttribute('aria-current','page');
  await page.keyboard.press('ArrowLeft');
  await expect(segments.nth(4)).toHaveAttribute('aria-current','page');
  await segments.nth(1).click();
  await expect(card.locator('.retry-steps [aria-current="step"]')).toHaveText('2');
  await card.getByRole('button',{name:'Versuch 1'}).click();
  await expect(verdict).toHaveClass(/partial/);
  await next();
  await expect(card.locator('#rows .pair').first()).toBeDisabled();
  await expect(card.locator('#rows .pair').first()).toContainText('Sie');
  const words = card.locator('#sentence span');
  await words.first().dragTo(words.last(), {
    sourcePosition: { x: 1, y: 10 },
    targetPosition: { x: (await words.last().boundingBox()).width - 1, y: 10 }
  });
  expect(await page.evaluate(() => window.getSelection().toString())).toBe('Sie liest.');
  await expect(verdict).toHaveClass(/positive/);
  await next();
  await expect(card.locator('#free-answer')).toHaveJSProperty('readOnly',true);
  await expect(card.locator('#free-answer')).toHaveValue(attempt.answers[quiz.questions[3].id].text);
  await expect(verdict).toHaveClass(/partial/);
  await expect(verdict).toContainText(review.questions[quiz.questions[3].id].feedback);
  await expect(card.locator('img, b')).toHaveCount(0);
  await page.locator('#previous').click();
  await expect(card.locator('#rows')).toBeVisible();
  await next();
  await next();
  await expect(verdict).toContainText('Nicht beantwortet');
  await next();
  await expect(verdict).toContainText('Nicht beantwortet');
  await expect(segments.last()).toHaveAttribute('aria-current','page');
  await expect(page.locator('#check, #restart, #create-share, #next')).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(saved);
  await page.getByRole('link',{name:/Zur Übung/}).click();
  await expect(page.locator('.option input:checked')).toHaveCount(1);
});

test('a broken link never initializes a new attempt', async ({page}) => {
  await page.goto('/#feedback=broken');
  await expect(page.getByRole('heading',{name:'Feedback nicht verfügbar'})).toBeVisible();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test('optional encrypted link opens the same feedback and handles expiry', async ({page}) => {
  const feedback = generateFeedback(attempt, review);
  const id = '0123456789abcdef';
  let payload;
  const originalFetch = globalThis.fetch;
  let text;
  try {
    globalThis.fetch = async (url, options) => {
      expect(url).toBe('https://privatebin.net/');
      expect(options.method).toBe('POST');
      payload = JSON.parse(options.body);
      return Response.json({status:0, id});
    };
    text = await addPrivateBinLink(feedback);
  } finally {
    globalThis.fetch = originalFetch;
  }
  const [short, full] = text.split('\n').filter(line => line.startsWith('https://')).map(line => new URL(line));
  expect(full.href).toBe(feedback.url.href);
  expect(short.pathname).toBe(full.pathname);
  expect(short.hash).toMatch(/^#feedback=pb\.0123456789abcdef\.[a-zA-Z0-9]+$/);
  expect(payload.meta.expire).toBe('3day');
  expect(JSON.stringify(payload)).not.toContain(full.hash);
  expect(JSON.stringify(payload)).not.toContain(short.hash.split('.').at(-1));

  await page.route('**/questions.js*',route => route.fulfill({
    contentType:'text/javascript',body:'export const quiz = '+JSON.stringify(quiz)
  }));
  const requests = [];
  let expired = false;
  await page.route('https://privatebin.net/**',route => {
    const headers = {'access-control-allow-origin':'*','access-control-allow-headers':'x-requested-with'};
    if (route.request().method() === 'OPTIONS') return route.fulfill({status:204,headers});
    requests.push(route.request().url());
    return route.fulfill({headers,json:expired ? {status:1} : {...payload,status:0}});
  });
  await page.goto('/' + short.hash);
  await expect(page.locator('.review-text')).toHaveText(review.questions[quiz.questions[0].id].feedback);
  await page.locator('#next').click();
  await expect(page.locator('.retry-steps button')).toHaveCount(2);
  expect(requests).toEqual(['https://privatebin.net/?'+id]);
  expired = true;
  await page.reload();
  await expect(page.locator('#app')).toContainText('vollständigen Link');
  await page.goto('/' + full.hash);
  await expect(page.locator('.question-card')).toBeVisible();
  expect(requests).toHaveLength(2);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
