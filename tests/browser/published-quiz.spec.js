import { test, expect } from '@playwright/test';
import { readJSON, listSets, loadSet, testLabel } from '../../scripts/lib/content.mjs';
const active = await readJSON(new URL('../../content/active-set.json', import.meta.url));
const {quiz: activeQuiz} = await loadSet(active.test, active.set);
const {quiz} = await loadSet('biology-grade-8-2026-11','002-nutrients-and-digestion');
const sets = await listSets();
test('German B1 blanks preserve drafts, show inline feedback and report multiple retries', async ({page}) => {
  const {quiz: german} = await loadSet('deutsch-b1-2026-11','001-fill-in-the-blanks');
  const question = german.questions.find(q => q.id === 'start-work');
  await page.route(/\/001-fill-in-the-blanks\/questions\.js\?/, route => route.fulfill({
    contentType: 'text/javascript',
    body: `export const quiz = ${JSON.stringify({...german, questions: [question]})};`
  }));
  await page.setViewportSize({width:320,height:700});
  await page.goto('/tests/deutsch-b1-2026-11/001-fill-in-the-blanks/');
  const germanSets = sets.filter(item => item.test === 'deutsch-b1-2026-11');
  await expect(page.getByRole('combobox', {name:'Übung auswählen'})).toHaveCount(germanSets.length > 1 ? 1 : 0);
  const sentence = page.locator('.cloze-sentence');
  await expect(sentence).toContainText('der Arbeit');
  const first = sentence.getByRole('textbox', {name:'Lücke 1'});
  const second = sentence.getByRole('textbox', {name:'Lücke 2'});
  const third = sentence.getByRole('textbox', {name:'Lücke 3'});
  await first.fill('  fängst  ');
  await second.fill('Mit');
  await page.reload();
  await expect(first).toHaveValue('  fängst  ');
  await expect(second).toHaveValue('Mit');
  await expect(sentence.locator('.cloze-solution')).toHaveCount(0);
  await page.getByRole('button', {name:'Antwort prüfen'}).click();
  await expect(first).toHaveAccessibleDescription('Richtig');
  await expect(second).toHaveAccessibleDescription(/Falsch.*Lösung: mit/);
  await expect(third).toHaveAccessibleDescription(/Nicht beantwortet.*Lösung: an/);
  await expect(sentence.locator('.cloze-solution')).toHaveText(['Lösung: mit', 'Lösung: an']);
  await expect(second).toHaveAttribute('aria-invalid','true');
  await expect(second).toHaveJSProperty('readOnly',true);
  await expect(page.locator('.feedback')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.reload();
  await expect(sentence.locator('.cloze-solution')).toHaveText(['Lösung: mit', 'Lösung: an']);
  await page.getByRole('button',{name:'Ergebnis ansehen'}).click();
  await expect(page.locator('.result-card .cloze-score')).toContainText('1 / 3');
  await expect(page.locator('.review-body li')).toHaveText(['fängst','mit','an']);
  await page.getByRole('button',{name:'1 Fehler wiederholen'}).click();
  await first.fill('fängst');
  await second.fill('auf');
  await third.fill('an');
  await third.press('Enter');
  await page.getByRole('button',{name:'Ergebnis ansehen'}).click();
  await expect(page.locator('.retry-result')).toContainText('2 / 3');
  await expect(page.locator('.review-body')).toContainText('2 von 2 Versuchen falsch oder leer');
  await page.getByRole('button',{name:'1 Fehler wiederholen'}).click();
  await first.fill('fängst');
  await second.fill('mit');
  await third.fill('an');
  await third.press('Enter');
  await page.getByRole('button',{name:'Ergebnis ansehen'}).click();
  await expect(page.locator('.retry-result')).toContainText('3 / 3');
  await page.reload();
  await expect(page.locator('.result-card .cloze-score')).toContainText('1 / 3');
  const review = page.locator('.review-body');
  await expect(review).toContainText('2 von 3 Versuchen falsch oder leer');
  await expect(review).toContainText('Wiederholung 1 · „auf“ · Falsch');
  await expect(review).toContainText('Wiederholung 2 · „mit“ · Richtig');
  await expect(page.locator('#report-text')).toHaveValue(/Lücke 2: "Mit" · Falsch[\s\S]*Wiederholung 1:\n[^\n]+\nLücke 2: "auf" · Falsch[\s\S]*Wiederholung 2:\n[^\n]+\nLücke 2: "mit" · Richtig/);
});

test('published set: all ten multi-answer questions, explanations and copyable results', async ({page,context}) => {
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/tests/biology-grade-8-2026-11/002-nutrients-and-digestion/');
  await expect(page.locator('h1')).toHaveText(quiz.title);
  await expect(page.locator('.intro')).not.toContainText('Beispieltest');
  const seen=new Set();
  for(let i=0;i<quiz.questions.length;i++) {
    const prompt=await page.locator('#view-title').textContent();
    const q=quiz.questions.find(q=>q.prompt===prompt);
    expect(q).toBeTruthy(); expect(q.correct.length).toBeGreaterThan(1);
    seen.add(q.id);
    await expect(page.locator('input[type=radio]')).toHaveCount(0);
    await expect(page.locator('input[type=checkbox]')).toHaveCount(q.options.length);
    for(const id of q.correct) await page.locator(`input[value="${id}"]`).check();
    await page.getByRole('button',{name:'Antwort prüfen'}).click();
    await expect(page.locator('.feedback')).toContainText(q.explanation);
    await page.getByRole('button',{name:i===quiz.questions.length-1?'Ergebnis ansehen':'Nächste Frage'}).click();
  }
  expect(seen.size).toBe(10);
  await expect(page.locator('.result-card .score')).toHaveText('10 / 10');
  await page.reload();
  await expect(page.locator('.result-card .score')).toHaveText('10 / 10');
  await expect(page.locator('[data-frq]')).toHaveCount(0);
  await page.getByRole('button',{name:'Als Text kopieren',exact:true}).click();
  await expect(page.locator('#copy-status')).toContainText('Bericht kopiert');
  const report=await page.evaluate(()=>navigator.clipboard.readText());
  expect(report).toContain(quiz.label); expect(report).toContain('10 von 10');
  for(const q of quiz.questions) expect(report).toContain(q.prompt);
  expect(errors).toEqual([]);
});

test('exercise selector opens permanent routes and preserves each set’s saved progress',async({page})=>{
  const {quiz: basics} = await loadSet('biology-grade-8-2026-11','001-basics');
  const selector = page.getByRole('combobox',{name:'Übung auswählen'});
  await page.setViewportSize({width:320,height:700});
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await expect(selector.locator('option:checked')).toHaveText(basics.title);
  const biologySets = sets.filter(item => item.test === 'biology-grade-8-2026-11');
  await expect(selector.locator('option')).toHaveText(biologySets.map(item => item.quiz.title));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const title=await page.locator('#view-title').textContent();
  await page.locator('input').first().check();
  await selector.selectOption({label:quiz.title});
  await expect(page).toHaveURL(/\/tests\/biology-grade-8-2026-11\/002-nutrients-and-digestion\/$/);
  await expect(page.locator('h1')).toHaveText(quiz.title);
  await expect(selector.locator('option:checked')).toHaveText(quiz.title);
  await expect(page.locator('input:checked')).toHaveCount(0);
  await page.goBack();
  await expect(selector.locator('option:checked')).toHaveText(basics.title);
  await expect(page.locator('#view-title')).toHaveText(title);
  await expect(page.locator('input:checked')).toHaveCount(1);
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(activeQuiz.title);
  if (sets.filter(item => item.test === active.test).length > 1) {
    await expect(selector.locator('option:checked')).toHaveText(activeQuiz.title);
  }
});

test('test selector opens latest sets and retains progress across subjects and direct links',async({page})=>{
  const latest=test=>sets.filter(s=>s.test===test).sort((a,b)=>a.set.localeCompare(b.set,'en',{numeric:true})).at(-1);
  const biology=latest('biology-grade-8-2026-11'),politics=latest('politics-grade-8-2026-11');
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  const selector=page.getByRole('combobox',{name:'Test auswählen'});
  await expect(selector.locator('option:checked')).toHaveText(testLabel(biology));
  await page.locator('input[name="answer"]').first().check();
  await selector.selectOption({label:testLabel(politics)});
  await expect(page).toHaveURL(new RegExp(`/tests/${politics.test}/${politics.set}/$`));
  const prompt=await page.locator('#view-title').textContent();
  await page.locator('input[name="answer"]').first().check();
  await selector.selectOption({label:testLabel(biology)});
  await expect(page).toHaveURL(new RegExp(`/tests/${biology.test}/${biology.set}/$`));
  await expect(page.locator('h1')).toHaveText(biology.quiz.title);
  await selector.selectOption({label:testLabel(politics)});
  await expect(page.locator('#view-title')).toHaveText(prompt);
  await expect(page.locator('input:checked')).toHaveCount(1);
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await expect(page.locator('input:checked')).toHaveCount(1);
  await page.setViewportSize({width:375,height:812});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  for (const width of [320,375,768,1280]) {
    await page.setViewportSize({width,height:812});
    const brand=await page.locator('.brand').boundingBox();
    const bounds=await selector.boundingBox();
    expect(Math.abs(brand.y+brand.height/2-bounds.y-bounds.height/2)).toBeLessThan(2);
  }
  await expect(page.locator('link[rel="stylesheet"]')).toHaveAttribute('href', /styles\.css\?v=[a-f0-9]{12}$/);
  await page.screenshot({path:'.playwright/results/subject-selector-mobile.png'});
  await page.getByRole('link',{name:'Lernraum – aktuelle Übung'}).click();
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
  await expect(selector).toBeVisible();
});

test('latest button fetches current test destination and preserves answers across refreshes', async ({page}) => {
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await page.locator('input[name="answer"]').first().check();
  const saved = await page.evaluate(() => localStorage.getItem('lernraum:biology-001-basics'));
  expect(saved).not.toBeNull();
  // Simulate a deployment newer than the already-open page's subject selector.
  await page.route('**/latest-sets.json?*', route => route.fulfill({json:{'biology-grade-8-2026-11':'tests/biology-grade-8-2026-11/002-nutrients-and-digestion/'}}));
  const manifest = page.waitForRequest('**/latest-sets.json?*');
  await page.getByRole('button',{name:'Neueste Übung laden'}).click();
  expect((await manifest).url()).toContain('refresh=');
  await expect(page).toHaveURL(/002-nutrients-and-digestion\/\?refresh=\d+$/);
  await expect(page.locator('h1')).toHaveText(quiz.title);
  await page.locator('input[name="answer"]').first().check();
  const prompt = await page.locator('#view-title').textContent();
  const questions = page.waitForRequest('**/questions.js?*refresh=*');
  await page.getByRole('button',{name:'Neueste Übung laden'}).click();
  await questions;
  await expect(page.locator('#view-title')).toHaveText(prompt);
  await expect(page.locator('input:checked')).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.getItem('lernraum:biology-001-basics'))).toBe(saved);
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await expect(page.locator('input:checked')).toHaveCount(1);
});

test('latest button handles network failure without leaving the attempt', async ({page}) => {
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await page.locator('input[name="answer"]').first().check();
  await page.route('**/latest-sets.json?*', route => route.abort());
  await page.getByRole('button',{name:'Neueste Übung laden'}).click();
  await expect(page.locator('#latest-status')).toContainText('Bitte versuche es erneut');
  await expect(page.getByRole('button',{name:'Neueste Übung laden'})).toBeEnabled();
  await expect(page.locator('input:checked')).toHaveCount(1);
  await page.setViewportSize({width:320,height:812});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('legacy test URLs retain progress and report the dated canonical URL',async({page})=>{
  await page.goto('/tests/biology-grade-8/001-basics/');
  await expect(page.locator('#view-title')).toBeVisible();
  await page.locator('input[name=answer]').first().check();
  const selected=await page.locator('input:checked').getAttribute('value');
  await page.goto('/tests/biology-grade-8-2026-11/001-basics/');
  await expect(page.locator('input:checked')).toHaveAttribute('value',selected);
  const quiz=await page.evaluate(async()=> (await import('./questions.js')).quiz);
  expect(quiz.canonicalPath).toBe('./');
  await page.goto('/tests/biology-grade-8/001-basics/');
  const legacy=await page.evaluate(async()=> (await import('./questions.js')).quiz);
  expect(legacy.id).toBe(quiz.id);
  expect(legacy.canonicalPath).toBe('../../../tests/biology-grade-8-2026-11/001-basics/');
});

test('homepage loads versioned questions and keeps its specific test selected',async({page})=>{
  // A cached pre-migration homepage module must not supply the current questions.
  await page.route('**/questions.js',route=>route.fulfill({contentType:'text/javascript',body:`export const quiz = ${JSON.stringify(quiz)};`}));
  const request=page.waitForRequest(url=>/questions\.js\?v=[a-f0-9]{12}$/.test(url.url()));
  await page.goto('/');
  await request;
  await expect(page.locator('h1')).toHaveText(activeQuiz.title);
  const {metadata}=await loadSet(active.test,active.set);
  await expect(page.locator('#subject-select option:checked')).toHaveText(testLabel({test:active.test,metadata}));
  const value=await page.locator('#subject-select').inputValue();
  await page.evaluate(()=>{
    const select=document.querySelector('#subject-select');
    select.selectedIndex=(select.selectedIndex+1)%select.options.length;
    window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
  });
  await expect(page.locator('#subject-select')).toHaveValue(value);
});
