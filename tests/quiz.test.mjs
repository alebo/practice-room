import { listSets } from '../scripts/lib/content.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { quiz } from './fixtures/sample-quiz.js';
import { createAttempt, isCorrect, shuffle, validAttempt, validateQuiz, isFRQ, buildReport, mcqSummary, clozeSummary, sentenceSummary, sentenceParts } from '../app/quiz.js';
import { parseReport, summarizeEvidence } from '../scripts/lib/evidence.mjs';
import { restoreSavedAttempt, serializeAttempt } from '../app/storage.js';
test('sample content is valid', () => validateQuiz(quiz));
test('multiple answers require exact matching, with no partial or duplicate credit', () => {
  const q = quiz.questions.find(q => q.correct?.length > 1);
  assert.equal(isCorrect(q, [...q.correct].reverse()), true);
  assert.equal(isCorrect(q, q.correct.slice(1)), false);
  assert.equal(isCorrect(q, q.options.map(o=>o.id)), false);
  assert.equal(isCorrect(q, [q.correct[0], q.correct[0]]), false);
});
test('shuffling preserves input and elements', () => {
  const original = [1,2,3,4];
  assert.deepEqual(shuffle(original, () => 0), [2,3,4,1]);
  assert.deepEqual(original, [1,2,3,4]);
});
test('restores valid attempts and rejects stale, malformed or skipped progress', () => {
  const a = createAttempt(quiz);
  assert.equal(validAttempt(quiz, JSON.parse(JSON.stringify(a))), true);
  assert.equal(validAttempt(quiz, {...a,version:0}), false);
  assert.equal(validAttempt(quiz, {...a,order:['missing']}), false);
  assert.equal(validAttempt(quiz, {...a,index:2}), false);
  assert.equal(validAttempt(quiz, {...a,done:true}), false);
  assert.equal(validAttempt(quiz, {...a,optionOrder:{}}), false);
  assert.equal(validAttempt(quiz, {...a,order:[a.order[0],a.order[0]]}), false);
});
test('completed attempts and missed-only attempts restore', () => {
  const a = createAttempt(quiz);
  a.index = a.order.length - 1;
  a.done = true;
  for (const q of quiz.questions) a.answers[q.id] = isFRQ(q) ? {text:'',checked:true} : {selected:q.correct,checked:true};
  assert.equal(validAttempt(quiz,a),true);
  assert.equal(validAttempt(quiz,{...createAttempt(quiz,[quiz.questions[0].id],'missed'),original:a}),true);
});

function completed(source = quiz) {
  const a = createAttempt(source);
  a.index = a.order.length - 1; a.done = true;
  for (const q of source.questions) a.answers[q.id] = isFRQ(q) ? {text:'',checked:true} : {selected:q.correct,checked:true};
  return a;
}
test('questions are shuffled within MCQ and FRQ sections',()=>{
  const a=createAttempt(quiz);
  const types=a.order.map(id=>isFRQ(quiz.questions.find(q=>q.id===id)));
  assert.deepEqual(types,[false,false,false,false,false,true,true]);
  const invalid={...a,order:[...a.order].reverse()};
  assert.equal(validAttempt(quiz,invalid),false);
});
test('FRQs are ungraded; skipped and multilingual answers appear verbatim in report',()=>{
  const a=completed();
  const frqs=quiz.questions.filter(isFRQ);
  const answer='Erste Zeile <script> & äöü\n日本語 — druga linia';
  a.answers[frqs[0].id].text=answer;
  assert.equal(validAttempt(quiz,a),true);
  assert.deepEqual(mcqSummary(quiz,a),{total:5,correct:5,wrong:[]});
  const report=buildReport(quiz,a,'https://example.org/test/');
  for(const expected of [answer,'Nicht beantwortet','5 von 5','Gewählt:','Richtig:','Bildbeschreibung:','Diagrammbeschreibung:','https://example.org/test/','nicht bewertet']) assert.ok(report.includes(expected),expected);
  assert.ok(!report.includes('flowchart'));
  assert.ok(!report.includes('NaN'));
});
test('report uses original MCQ answers after retry and current FRQ edits',()=>{
  const original=completed();
  const q=quiz.questions.find(q=>!isFRQ(q));
  original.answers[q.id].selected=[q.options.find(o=>!q.correct.includes(o.id)).id];
  const retry={...createAttempt(quiz,[q.id],'missed'), original};
  retry.answers[q.id]={selected:q.correct,checked:true}; retry.done=true;
  assert.equal(validAttempt(quiz,retry),true);
  assert.equal(mcqSummary(quiz,retry).correct,1);
  assert.ok(buildReport(quiz,retry,'https://example.org').includes('4 von 5'));
  const frq=quiz.questions.find(isFRQ);
  retry.original.answers[frq.id].text='Überarbeitete Antwort';
  assert.ok(buildReport(quiz,retry,'https://example.org').includes('Überarbeitete Antwort'));
  assert.equal(validAttempt(quiz,{...retry,original:undefined}),false);
  assert.equal(validAttempt(quiz,{...retry,original:{...original,done:false}}),false);
});
test('FRQ-only tests have no MCQ score and restore skipped answers',()=>{
  const source={...quiz,questions:quiz.questions.filter(isFRQ)};
  validateQuiz(source);
  const a=completed(source);
  assert.equal(validAttempt(source,a),true);
  assert.equal(mcqSummary(source,a).total,0);
  const report = buildReport(source, a, 'https://example.org');
  assert.doesNotMatch(report, /NaN|0 von 0|MCQ|MULTIPLE-CHOICE|Keine Fragen|Ergebnis ·/);
  assert.match(report, /FREIE ANTWORTEN/);
  assert.equal(Object.keys(parseReport(report, source)).length, source.questions.length);
});

test('all exercise sets are valid', async () => { for (const {quiz} of await listSets()) validateQuiz(quiz); });

test('backward navigation retains later drafts without accepting skipped progress',()=>{
  const a=createAttempt(quiz);
  a.answers[a.order[0]]={selected:[],checked:true};
  a.answers[a.order[1]]={selected:[],checked:false};
  a.furthestIndex=1;
  assert.equal(validAttempt(quiz,a),true);
  a.answers[a.order[0]].checked=false;
  assert.equal(validAttempt(quiz,a),false);
  a.answers[a.order[0]].checked=true;
  a.furthestIndex=quiz.questions.length;
  assert.equal(validAttempt(quiz,a),false);
});

test('inline blanks validate, score and round-trip alongside existing question types', () => {
  const q = {
    id: 'cloze',
    type: 'cloze',
    prompt: 'Ergänze den Satz.',
    sentence: '{{blank}} fährt {{blank}} {{blank}}.',
    blanks: [['Jörg', 'Vera'], ['mit dem Zug'], ['nach Hause']]
  };
  const source = { ...quiz, questions: [q, ...quiz.questions] };
  validateQuiz(source);
  assert.throws(() => validateQuiz({ ...source, questions: [{ ...q, blanks: [['Jörg']] }] }), /Ungültiger Lückentext/);
  assert.throws(() => validateQuiz({ ...source, questions: [{ ...q, blanks: [[], ...q.blanks.slice(1)] }] }), /Ungültiger Lückentext/);
  const a = completed(source);
  assert.equal(a.order.indexOf(q.id), 5);
  assert.equal(a.optionOrder[q.id], undefined);
  a.answers[q.id] = { responses: ['  Jo\u0308rg  ', 'mit  dem Zug'], checked: true };
  assert.equal(validAttempt(source, a), false);
  a.answers[q.id].responses.push('nach hause');
  assert.equal(validAttempt(source, a), true);
  assert.deepEqual(clozeSummary(source, a), { total: 3, correct: 2, wrong: [q.id] });
  assert.equal(mcqSummary(source, a).correct, 5);

  a.answers[q.id].responses = ['Vera', '" · Falsch', ''];
  const report = buildReport(source, a, 'https://example.org');
  assert.match(report, /Lücke 3: "" · Nicht beantwortet/);
  const answers = parseReport(report, source);
  assert.deepEqual(answers[q.id], { type: 'cloze', responses: a.answers[q.id].responses, correct: false });
  const { skills } = summarizeEvidence([{ attempt: { quiz: source, answers }, review: {} }]);
  const evidence = skills.flatMap(skill => skill.evidence).find(item => item.questionId === q.id);
  assert.deepEqual(evidence.blankResults, ['correct', 'incorrect', 'unanswered']);

  const retry = { ...createAttempt(source, [q.id], 'missed'), original: a };
  retry.answers[q.id] = { responses: ['Jörg', 'mit', ''], checked: true };
  a.share = { stale: false };
  const restored = restoreSavedAttempt(source, serializeAttempt(source, retry)).state;
  assert.equal(restored.original.share.stale, true);

  const previous = retry.answers[q.id].responses;
  retry.clozeRetryHistory = [{ [q.id]: previous }];
  retry.answers[q.id] = { responses: ['Vera', 'mit dem Zug', 'nach Hause'], checked: false };
  const draftReport = buildReport(source, retry, 'https://example.org');
  assert.doesNotMatch(draftReport, /Wiederholung 2:/);
  retry.answers[q.id].checked = true;
  assert.equal(validAttempt(source, retry), true);
  const retryReport = buildReport(source, retry, 'https://example.org');
  assert.match(retryReport, /Wiederholt falsch oder leer: Lücke 2 \(2\/3 Versuche\), Lücke 3 \(2\/3 Versuche\)/);
  const imported = parseReport(retryReport, source);
  assert.deepEqual(imported[q.id], { ...answers[q.id], retries: [
    { round: 1, responses: previous },
    { round: 2, responses: retry.answers[q.id].responses }
  ] });
  assert.throws(() => parseReport(retryReport.replace('Wiederholung 2:', 'Wiederholung 1:'), source), /Invalid fill-in-the-blank/);
  assert.throws(() => parseReport(retryReport.replace('"mit" · Falsch', '"mit" · Richtig'), source), /Invalid fill-in-the-blank/);
  const summary = summarizeEvidence([{ attempt: { quiz: source, answers: imported }, review: {} }]);
  const retryEvidence = summary.skills.flatMap(skill => skill.evidence).find(item => item.questionId === q.id);
  assert.deepEqual(retryEvidence.retries.map(round => round.blankResults), [
    ['correct', 'incorrect', 'unanswered'], ['correct', 'correct', 'correct']
  ]);
});

test('shared quiz passage validates and round-trips through reports', () => {
  const withPassage = {
    ...quiz,
    passage: {
      title: 'Im Nachtzug: Rätsel um Wagen 4',
      text: '1. Erster Satz des Lesetextes.\n2. Zweiter Satz des Lesetextes.'
    }
  };
  validateQuiz(withPassage);
  assert.throws(() => validateQuiz({ ...quiz, passage: { title: 'Leer', text: '   ' } }), /Ungültiger Lesetext/);
  assert.throws(() => validateQuiz({ ...quiz, passage: 'string' }), /Ungültiger Lesetext/);
  const attempt = completed(withPassage);
  const report = buildReport(withPassage, attempt, 'https://example.org/test/');
  assert.ok(report.includes('TEXTGRUNDLAGE\nIm Nachtzug: Rätsel um Wagen 4\n1. Erster Satz des Lesetextes.'));
  const imported = parseReport(report, withPassage);
  assert.equal(Object.keys(imported).length, withPassage.questions.length);
});

test('shuffleQuestions false preserves authored question order across attempts and retries', () => {
  const fixed = { ...quiz, shuffleQuestions: false };
  validateQuiz(fixed);
  assert.throws(() => validateQuiz({ ...quiz, shuffleQuestions: 'no' }), /Ungültige Fragenreihenfolge/);
  const expectedOrder = fixed.questions.map(q => q.id);
  for (let i = 0; i < 5; i++) {
    assert.deepEqual(createAttempt(fixed).order, expectedOrder);
  }
  const missedIds = [fixed.questions[0].id, fixed.questions[3].id];
  for (let i = 0; i < 5; i++) {
    assert.deepEqual(createAttempt(fixed, missedIds, 'missed').order, missedIds);
  }
});

const split = {
  id: 'matching', type: 'sentence-parts', prompt: 'Bestimme die Satzglieder.',
  labels: ['Prädikat', 'Subjekt', 'Akkusativobjekt'],
  chunks: [['Die Frau', 1], ['ruft', 0], ['die Frau', 2], ['an.', 0]]
};

test('sentence keys cover each label and validate grouped drafts before restoring', () => {
  const source = { ...quiz, questions: [{ ...split, mode: 'chunks' }] };
  validateQuiz(source);
  for (const invalid of [{ mode: 'invalid' }, { labels: ['A', 'A', 'C'] },
    { chunks: [['A', 0], ['B', 1]] }, { chunks: [...split.chunks, ['C', 3]] }]) {
    assert.throws(() => validateQuiz({ ...quiz, questions: [{ ...split, ...invalid }] }), /Satzglieder/);
  }
  const attempt = createAttempt(source);
  const draft = { responses: [[2, 5], [], [3, 4]], checked: false };
  attempt.answers[split.id] = draft;
  assert.equal(validAttempt(source, attempt), true);
  draft.checked = true;
  assert.equal(validAttempt(source, attempt), false);
  for (const ids of [[0], [1, 0], [0, 0], [6], [-1], ['0']]) {
    draft.responses[1] = ids;
    assert.equal(validAttempt(source, attempt), false);
  }
  draft.responses[1] = [0, 1];
  assert.equal(validAttempt(source, attempt), true);
});

test('sentence matching in a mixed set preserves exact positions, original score and retries', () => {
  const cloze = { id: 'blank', type: 'cloze', prompt: 'Ergänze.', sentence: 'Sie {{blank}} an.', blanks: [['ruft']] };
  const source = { ...quiz, questions: [...quiz.questions, cloze, split] };
  validateQuiz(source);
  const attempt = completed(source);
  attempt.answers.blank = { responses: ['ruft'], checked: true };
  const responses = [[2], [0, 1], [0, 1]];
  attempt.answers.matching = { responses, checked: true };
  assert.equal(validAttempt(source, attempt), true);
  assert.equal(attempt.order.indexOf(split.id), attempt.order.indexOf(cloze.id) + 1);
  assert.deepEqual(sentenceSummary(source, attempt), { total: 3, correct: 1, wrong: [split.id] });
  assert.equal(clozeSummary(source, attempt).total, 1);
  const retry = { ...createAttempt(source, [split.id], 'missed'), original: attempt };
  const solutions = sentenceParts(split).solutions;
  retry.answers.matching = { responses: solutions, checked: true };
  assert.equal(validAttempt(source, retry), true);
  const report = buildReport(source, retry, 'https://example.org/');
  assert.match(report, /MCQ: 5 von 5 richtig .*100 %/);
  assert.match(report, /Lücken: 1 von 1 richtig .*100 %/);
  assert.match(report, /Zuordnungen: 1 von 3 richtig .*33 %/);
  assert.match(report, /ruft … an/);
  const answers = parseReport(report, source);
  assert.deepEqual(answers.matching, { type: 'sentence-parts', correct: false, responses, retries: [{ round: 1, responses: solutions }] });
  assert.throws(() => parseReport(report.replace('Zuordnung 1: [2]', 'Zuordnung 1: [99]'), source), /Invalid sentence/);
  const { skills } = summarizeEvidence([{ attempt: { quiz: source, answers }, review: {} }]);
  const evidence = skills.flatMap(skill => skill.evidence).find(item => item.questionId === split.id);
  assert.deepEqual(evidence.pairResults, ['incorrect', 'correct', 'incorrect']);
  assert.deepEqual(evidence.retries[0].pairResults, ['correct', 'correct', 'correct']);
});

test('single-type reports include only the score and answers for that type', () => {
  const cases = [
    [quiz.questions.find(q => q.options), 'MCQ', 'MULTIPLE-CHOICE-ANTWORTEN'],
    [{ id: 'one', type: 'cloze', prompt: 'Ergänze.', sentence: 'Sie {{blank}} an.', blanks: [['ruft']] },
      'Lücken', 'LÜCKENTEXT-ANTWORTEN', ['ruft']],
    [split, 'Zuordnungen', 'SATZGLIEDER-ANTWORTEN', [[2], [0, 1], [3, 4]]]
  ];
  for (const [q, label, heading, responses] of cases) {
    const source = { ...quiz, questions: [q] };
    const attempt = completed(source);
    if (responses) attempt.answers[q.id] = { responses, checked: true };
    const report = buildReport(source, attempt, 'https://example.org');
    assert.doesNotMatch(report, /0 von 0|Keine Fragen|FREIE ANTWORTEN|NaN/);
    assert.ok(report.includes(heading));
    for (const [, otherLabel, otherHeading] of cases) {
      assert.equal(report.includes(otherLabel + ': '), label === otherLabel);
      assert.equal(report.includes(otherHeading), heading === otherHeading);
    }
    if (responses) assert.doesNotMatch(report, /MCQ/);
    assert.equal(parseReport(report, source)[q.id].correct, q !== split);
  }
});
