export const isFRQ = question => question.type === 'frq';
export const isCloze = question => question.type === 'cloze';
export const isSentence = q => q.type === 'sentence-parts';
export const isMultiPart = q => isCloze(q) || isSentence(q);
export const sentenceHeading = 'SATZGLIEDER-ANTWORTEN';

function validateSentence(q) {
  const validText = value => typeof value === 'string' && value.trim() && !/[\r\n]/.test(value);
  if ((q.mode !== undefined && !['free', 'chunks'].includes(q.mode)) ||
      !Array.isArray(q.labels) || !q.labels.length || !q.labels.every(validText) ||
      new Set(q.labels.map(label => label.trim())).size !== q.labels.length ||
      !Array.isArray(q.chunks) || !q.chunks.every(chunk => Array.isArray(chunk) && chunk.length === 2 &&
        validText(chunk[0]) && (chunk[1] === null || (Number.isInteger(chunk[1]) && chunk[1] >= 0 && chunk[1] < q.labels.length))) ||
      !q.labels.every((_, i) => q.chunks.some(([, row]) => row === i))) {
    throw new Error('Ungültige Satzglieder: ' + q.id);
  }
}

// Word positions distinguish repeated words and preserve discontinuous selections.
export function sentenceParts(q) {
  const words = [];
  const solutions = q.labels.map(() => []);
  const groups = q.chunks.map(([phrase, row]) => phrase.trim().split(/\s+/).map(word => {
    const id = words.length;
    words.push(word);
    if (row !== null) solutions[row].push(id);
    return id;
  }));
  return { words, groups, solutions };
}

export function phrase(words, ids) {
  return ids.map((id, i) => {
    const gap = i && id !== ids[i - 1] + 1;
    return (gap ? '… ' : '') + words[id].replace(/[,.!?;:]+$/, '');
  }).join(' ');
}

export function validResponses(q, responses, checked = true) {
  if (isCloze(q)) return validClozeResponses(q, responses);
  const { words, groups } = sentenceParts(q);
  return Array.isArray(responses) && responses.length === q.labels.length &&
    responses.every(ids => Array.isArray(ids) && (!checked || ids.length > 0) &&
      ids.every((id, i) => Number.isInteger(id) && id >= 0 && id < words.length && (!i || id > ids[i - 1])) &&
      (q.mode !== 'chunks' || groups.every(group => group.every(id => ids.includes(id) === ids.includes(group[0])))));
}

export function partResults(q, responses = []) {
  if (isCloze(q)) return blankResults(q, responses);
  return sentenceParts(q).solutions.map((ids, i) => {
    if (!responses[i]?.length) return 'unanswered';
    return ids.join() === responses[i].join() ? 'correct' : 'incorrect';
  });
}

const questionTypes = ['mcq', 'cloze', 'sentence-parts', 'frq'];
const questionType = question => question.type || 'mcq';
export const clozeParts = question => question.sentence.split('{{blank}}');
const normalizeBlank = value => value.normalize('NFC').trim().replace(/\s+/g, ' ');
export const validClozeResponses = (question, responses) =>
  Array.isArray(responses) && responses.length === question.blanks.length &&
  responses.every(value => typeof value === 'string' && !/[\r\n]/.test(value));
export function blankResults(question, responses = []) {
  return question.blanks.map((accepted, index) => {
    const value = normalizeBlank(responses[index] ?? '');
    if (!value) return 'unanswered';
    return accepted.some(answer => normalizeBlank(answer) === value) ? 'correct' : 'incorrect';
  });
}
export const partLabels = { correct: 'Richtig', incorrect: 'Falsch', unanswered: 'Nicht beantwortet' };
export const clozeReportHeading = 'LÜCKENTEXT-ANTWORTEN';
export const frqReportHeading = 'FREIE ANTWORTEN – nicht bewertet; externe Prüfung erforderlich';
export function partMissCounts(original, retries) {
  const attempts = [original, ...retries];
  return original.map((_, index) => attempts.filter(statuses => statuses[index] !== 'correct').length);
}
export function partReportLines(question, responses, retries = []) {
  const parts = isSentence(question) ? sentenceParts(question) : null;
  const responseLines = (values, statuses) => statuses.map((status, i) => {
    if (!parts) return `Lücke ${i + 1}: ${JSON.stringify(values[i])} · ${partLabels[status]} · Lösungen: ${question.blanks[i].join(' / ')}`;
    const { words, solutions } = parts;
    return `Zuordnung ${i + 1}: ${JSON.stringify(values[i])} · ${question.labels[i]}: ${phrase(words, values[i])} · ${partLabels[status]} · Lösung: ${phrase(words, solutions[i])}`;
  });
  const original = partResults(question, responses);
  const retryStatuses = retries.map(retry => partResults(question, retry.responses));
  const repeats = partMissCounts(original, retryStatuses).flatMap((misses, index) =>
    misses > 1 ? [`${parts ? 'Zuordnung' : 'Lücke'} ${index + 1} (${misses}/${retries.length + 1} Versuche)`] : []);
  return [parts ? parts.words.join(' ') : question.sentence.replaceAll('{{blank}}', '___'), ...responseLines(responses, original),
    ...retries.flatMap((retry, index) => [`Wiederholung ${retry.round}:`, ...responseLines(retry.responses, retryStatuses[index])]),
    ...(repeats.length ? [`Wiederholt falsch oder leer: ${repeats.join(', ')}`] : [])];
}

export function partRetryRounds(quiz, attempt) {
  if (attempt.mode !== 'missed') return [];
  const submitted = quiz.questions.filter(q => isMultiPart(q) && attempt.answers[q.id]?.checked);
  // Keep the existing storage key so older attempts retain their retry history.
  const history = attempt.clozeRetryHistory ?? [];
  if (!submitted.length) return history;
  return [...history, Object.fromEntries(submitted.map(q => [q.id, attempt.answers[q.id].responses]))];
}

export function questionRetries(rounds, questionId) {
  return rounds.flatMap((answers, index) => Object.hasOwn(answers, questionId)
    ? [{ round: index + 1, responses: answers[questionId] }]
    : []);
}
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function isCorrect(question, selected) {
  return questionType(question) === 'mcq' && selected.length === question.correct.length && new Set(selected).size === selected.length && selected.every(id => question.correct.includes(id));
}
export function createAttempt(quiz, ids = quiz.questions.map(q => q.id), mode = 'all') {
  const questions = ids.map(id => quiz.questions.find(q => q.id === id));
  const orderGroup = items => quiz.shuffleQuestions === false ? items : shuffle(items);
  return { version: quiz.version, mode,
    order: questionTypes.flatMap(type => orderGroup(questions.filter(q => questionType(q) === type))).map(q => q.id),
    optionOrder: Object.fromEntries(quiz.questions.filter(q => questionType(q) === 'mcq').map(q => [q.id, shuffle(q.options.map(o => o.id))])),
    answers: {}, index: 0, done: false };
}
const validPassage = passage => passage === undefined || (
  Boolean(passage) && typeof passage === 'object' && !Array.isArray(passage) &&
  (passage.title === undefined || (typeof passage.title === 'string' && Boolean(passage.title.trim()))) &&
  typeof passage.text === 'string' && Boolean(passage.text.trim())
);
export const passageLines = passage => passage ? [...(passage.title ? [passage.title] : []), passage.text] : [];
export function validateQuiz(quiz) {
  const ids = new Set();
  if (!validPassage(quiz.passage)) throw new Error('Ungültiger Lesetext.');
  if (quiz.shuffleQuestions !== undefined && typeof quiz.shuffleQuestions !== 'boolean') throw new Error('Ungültige Fragenreihenfolge.');
  if (!quiz.questions.length) throw new Error('Der Test enthält keine Fragen.');
  for (const q of quiz.questions) {
    if (!q.id || ids.has(q.id) || !q.prompt || !questionTypes.includes(questionType(q))) throw new Error('Ungültige Frage: ' + q.id);
    if (!validPassage(q.passage)) throw new Error('Ungültiger Lesetext: ' + q.id);
    if (isSentence(q)) {
      validateSentence(q);
    } else if (isCloze(q)) {
      if (typeof q.sentence !== 'string' || !Array.isArray(q.blanks) || !q.blanks.length ||
          clozeParts(q).length !== q.blanks.length + 1 ||
          q.blanks.some(accepted => !Array.isArray(accepted) || !accepted.length ||
            accepted.some(value => typeof value !== 'string' || !normalizeBlank(value) || /[\r\n]/.test(value)))) {
        throw new Error('Ungültiger Lückentext: ' + q.id);
      }
    } else if (!isFRQ(q)) {
      const opts = new Set(q.options.map(o => o.id));
      if (opts.size !== q.options.length || !q.correct.length || new Set(q.correct).size !== q.correct.length || q.correct.some(id => !opts.has(id))) throw new Error('Ungültige Frage: ' + q.id);
    }
    ids.add(q.id);
  }
}
export function validAttempt(quiz, state, allowOriginal = true) {
  if (!state || state.version !== quiz.version || !['all','missed'].includes(state.mode) || !Array.isArray(state.order) || !state.order.length || new Set(state.order).size !== state.order.length || !Number.isInteger(state.index) || state.index < 0 || state.index >= state.order.length || typeof state.done !== 'boolean' || !state.answers || !state.optionOrder) return false;
  if (state.mode === 'all' && state.order.length !== quiz.questions.length) return false;
  if (state.original && (!allowOriginal || state.mode !== 'missed' || state.original.mode !== 'all' || !state.original.done || !validAttempt(quiz, state.original, false))) return false;
  if (state.mode === 'missed' && !state.original) return false;
  if (state.clozeRetryHistory !== undefined && (state.mode !== 'missed' || !Array.isArray(state.clozeRetryHistory) ||
      !state.clozeRetryHistory.every(round => round && typeof round === 'object' && !Array.isArray(round) &&
        Object.keys(round).length > 0 && Object.entries(round).every(([id, responses]) => {
          const q = quiz.questions.find(q => q.id === id);
          return q && isMultiPart(q) && validResponses(q, responses);
        })))) return false;
  if (Object.keys(state.answers).some(id => !state.order.includes(id))) return false;
  const furthest = state.furthestIndex ?? state.index;
  if (!Number.isInteger(furthest) || furthest < state.index || furthest >= state.order.length) return false;
  let previousType = 0;
  return state.order.every((id, i) => {
    const q = quiz.questions.find(q => q.id === id);
    if (!q || (state.mode === 'missed' && isFRQ(q))) return false;
    const type = questionTypes.indexOf(questionType(q));
    if (type < previousType) return false;
    previousType = type;
    const a = state.answers[id];
    if (isFRQ(q)) {
      if (a && (typeof a.text !== 'string' || typeof a.checked !== 'boolean')) return false;
    } else if (isMultiPart(q)) {
      if (a && (!validResponses(q, a.responses, a.checked) || typeof a.checked !== 'boolean')) return false;
    } else {
      const order = state.optionOrder[id];
      if (!Array.isArray(order) || order.length !== q.options.length || new Set(order).size !== order.length || order.some(o => !q.options.some(x => x.id === o))) return false;
      if (a && (!Array.isArray(a.selected) || new Set(a.selected).size !== a.selected.length || a.selected.some(o => !order.includes(o)) || typeof a.checked !== 'boolean' || (q.correct.length === 1 && a.selected.length > 1))) return false;
    }
    if ((i < furthest || state.done) && !a?.checked) return false;
    if (i > furthest && a) return false;
    return true;
  });
}
export function mcqSummary(quiz, attempt) {
  const ids = attempt.order.filter(id => questionType(quiz.questions.find(q => q.id === id)) === 'mcq');
  const wrong = ids.filter(id => !isCorrect(quiz.questions.find(q => q.id === id), attempt.answers[id]?.selected || []));
  return { total: ids.length, correct: ids.length - wrong.length, wrong };
}
export const clozeSummary = (quiz, attempt) => partSummary(quiz, attempt, isCloze);
export const sentenceSummary = (quiz, attempt) => partSummary(quiz, attempt, isSentence);
function partSummary(quiz, attempt, matches) {
  const questions = attempt.order.map(id => quiz.questions.find(q => q.id === id)).filter(matches);
  const results = questions.map(q => ({ id: q.id, statuses: partResults(q, attempt.answers[q.id]?.responses) }));
  const statuses = results.flatMap(result => result.statuses);
  return {
    total: statuses.length,
    correct: statuses.filter(status => status === 'correct').length,
    wrong: results.filter(result => result.statuses.some(status => status !== 'correct')).map(result => result.id)
  };
}
export function gradedSummaries(quiz, attempt) {
  return [
    { type: 'mcq', label: 'MCQ', ...mcqSummary(quiz, attempt) },
    { type: 'cloze', label: 'Lücken', ...clozeSummary(quiz, attempt) },
    { type: 'sentence-parts', label: 'Zuordnungen', ...sentenceSummary(quiz, attempt) }
  ].filter(score => score.total > 0).map(score => ({
    ...score, percent: Math.round(score.correct / score.total * 100)
  }));
}

export function buildReport(quiz, attempt, url) {
  const full = attempt.original || attempt;
  const scores = gradedSummaries(quiz, full);
  const rounds = partRetryRounds(quiz, attempt);
  const lines = [quiz.label, `Test: ${quiz.title}`, `Testversion: ${quiz.version}`, `Link: ${url}`, ...(quiz.passage ? ['', 'TEXTGRUNDLAGE', ...passageLines(quiz.passage)] : []), ''];
  if (scores.length) {
    lines.push('Ergebnis · ursprünglicher Versuch');
    for (const score of scores) {
      lines.push(`${score.label}: ${score.correct} von ${score.total} richtig (${score.percent} %)`);
    }
    lines.push('');
  }
  for (const type of questionTypes) {
    const ids = full.order.filter(id => questionType(quiz.questions.find(q => q.id === id)) === type);
    if (!ids.length) continue;
    lines.push({ mcq: 'MULTIPLE-CHOICE-ANTWORTEN', cloze: clozeReportHeading, 'sentence-parts': sentenceHeading, frq: frqReportHeading }[type], '');
    ids.forEach((id, index) => {
      const q = quiz.questions.find(q => q.id === id), a = full.answers[id];
      lines.push(`${index + 1}. ${q.prompt}`);
      if (q.passage) lines.push('Textgrundlage:', ...passageLines(q.passage));
      if (q.image) lines.push(`Bildbeschreibung: ${q.image.alt}`);
      if (q.mermaid) lines.push(`Diagrammbeschreibung: ${q.diagramDescription || 'Siehe Testlink.'}`);
      if (isFRQ(q)) lines.push('Antwort:', a?.text.trim() ? a.text : 'Nicht beantwortet');
      else if (isMultiPart(q)) lines.push(...partReportLines(q, a.responses, questionRetries(rounds, id)));
      else {
        const labels = ids => ids.map(oid => q.options.find(o => o.id === oid).text).join('; ');
        lines.push(`Ergebnis: ${!a.selected.length ? 'Nicht beantwortet' : isCorrect(q, a.selected) ? 'Richtig' : 'Falsch'}`, `Gewählt: ${labels(a.selected)}`, `Richtig: ${labels(q.correct)}`);
      }
      lines.push('');
    });
  }
  return lines.join('\n').trimEnd();
}
