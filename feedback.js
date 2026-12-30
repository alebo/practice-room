import { isCorrect, isFRQ, isMultiPart, partResults, validResponses } from './quiz.js?v=f1b3bbdce727';
import { PRIVATEBIN_ORIGIN, fetchSharedReport, readBounded } from './privatebin.js?v=72bbd7519ab2';

export const feedbackLimit = 1024 * 1024;
export const grades = {
  correct: { label: 'Richtig', style: 'positive' },
  partial: { label: 'Teilweise richtig', style: 'partial' },
  incorrect: { label: 'Falsch', style: 'negative' },
  unanswered: { label: 'Nicht beantwortet', style: 'negative' },
  unreviewed: { label: 'Nicht bewertet', style: 'pending' }
};

export function multipartStatus(statuses) {
  if (statuses.every(status => status === 'unanswered')) return 'unanswered';
  if (statuses.every(status => status === 'correct')) return 'correct';
  return statuses.includes('correct') ? 'partial' : 'incorrect';
}

function assessment(q, entry) {
  const { answer, retries = [] } = entry;
  if (isFRQ(q)) {
    if (typeof answer !== 'string' || !['correct','partial','incorrect','unreviewed'].includes(entry.assessment)) {
      throw new Error('Invalid free response: ' + q.id);
    }
    return answer.trim() ? entry.assessment : 'unanswered';
  }
  if (isMultiPart(q)) {
    if (!validResponses(q, answer) || !Array.isArray(retries) ||
        retries.some(({round, responses}, i) => !Number.isSafeInteger(round) ||
          round <= (retries[i-1]?.round ?? 0) || !validResponses(q, responses))) {
      throw new Error('Invalid multipart answer: ' + q.id);
    }
    return multipartStatus(partResults(q, answer));
  }
  if (!Array.isArray(answer) || new Set(answer).size !== answer.length ||
      answer.some(id => !q.options.some(option => option.id === id))) {
    throw new Error('Invalid selection: ' + q.id);
  }
  if (!answer.length) return 'unanswered';
  return isCorrect(q, answer) ? 'correct' : 'incorrect';
}

// Resolve only against the published question bank. The link supplies no HTML, media or answer keys.
export function feedbackItems(quiz, data) {
  if (data.schemaVersion !== 1 || data.quizId !== quiz.id || data.version !== quiz.version ||
      !Array.isArray(data.questions) || data.questions.length !== quiz.questions.length) {
    throw new Error('Feedback does not match this quiz version.');
  }
  const questions = new Map(quiz.questions.map(q => [q.id, q]));
  return data.questions.map(entry => {
    const q = questions.get(entry.id);
    if (!q || typeof entry.feedback !== 'string') throw new Error('Invalid feedback question.');
    questions.delete(entry.id);
    return { q, answer: entry.answer, retries: entry.retries ?? [], feedback: entry.feedback, status: assessment(q, entry) };
  });
}

export async function readFeedback(quiz, hash) {
  const prefix = '#feedback=';
  if (!hash.startsWith(prefix)) throw new Error('Invalid feedback link.');
  const reference = hash.slice(prefix.length);
  let encoded = reference;
  if (reference.startsWith('pb.')) {
    const match = /^pb\.([a-f0-9]{16})\.([a-zA-Z0-9]{32,44})$/.exec(reference);
    if (!match) throw new Error('Invalid feedback reference.');
    const [, id, key] = match;
    const { report } = await fetchSharedReport(`${PRIVATEBIN_ORIGIN}/?${id}#${key}`);
    if (!report.startsWith(prefix)) throw new Error('Expected graded feedback.');
    encoded = report.slice(prefix.length);
  }
  if (encoded.length > feedbackLimit * 2 || !/^[\w-]+$/.test(encoded)) throw new Error('Invalid feedback link.');
  const bytes = Uint8Array.from(atob(encoded.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const json = await readBounded(stream, feedbackLimit);
  return feedbackItems(quiz, JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(json)));
}
