import { createShare, parseShareURL } from '../../app/privatebin.js';
import { gzipSync } from 'node:zlib';
import { isFRQ, isMultiPart, partReportLines, passageLines } from '../../app/quiz.js';
import { feedbackItems, feedbackLimit, grades } from '../../app/feedback.js';
import { slug, testId } from './content.mjs';

export function generateFeedback(attempt, review) {
  const { quiz, answers } = attempt;
  const bank = new Map(quiz.questions.map(q => [q.id, q]));
  const questions = Object.keys(answers).map(id => {
    const q = bank.get(id);
    const response = answers[id];
    const grade = review.questions[id];
    if (!q || !grade) throw new Error('Missing question or review: ' + id);
    const entry = { id, feedback: grade.feedback ?? '' };
    if (isFRQ(q)) {
      entry.answer = response.text;
      entry.assessment = grade.assessment;
    } else if (isMultiPart(q)) {
      entry.answer = response.responses;
      if (response.retries?.length) entry.retries = response.retries.map(({round, responses}) => ({round, responses}));
    } else {
      entry.answer = response.selected;
    }
    return entry;
  });
  const data = { schemaVersion: 1, quizId: quiz.id, version: quiz.version, questions };
  const items = feedbackItems(quiz, data);
  const json = JSON.stringify(data);
  if (Buffer.byteLength(json) > feedbackLimit) throw new Error('Feedback exceeds 1 MiB.');
  const url = new URL(`https://alebo.github.io/practice-room/tests/${testId(attempt.test)}/${slug(attempt.set)}/`);
  url.hash = 'feedback=' + gzipSync(json).toString('base64url');

  const lines = [quiz.title.replace(/[\r\n]+/g, ' '), 'Feedback in der App öffnen:', url.href, ''];
  if (quiz.passage) lines.push(...passageLines(quiz.passage), '');
  items.forEach(({q, answer, retries, status, feedback}, index) => {
    lines.push(`${index + 1}. ${q.prompt}`);
    if (q.passage) lines.push(...passageLines(q.passage));
    if (q.image) lines.push('Bildbeschreibung: ' + q.image.alt);
    if (q.mermaid) lines.push('Diagrammbeschreibung: ' + q.diagramDescription);
    if (isFRQ(q)) lines.push('Deine Antwort:', answer.trim() ? answer : 'Nicht beantwortet');
    else if (isMultiPart(q)) lines.push(...partReportLines(q, answer, retries));
    else {
      const labels = ids => ids.map(id => q.options.find(o => o.id === id).text).join('; ');
      lines.push('Deine Auswahl: ' + (labels(answer) || 'Nicht beantwortet'), 'Richtig: ' + labels(q.correct));
    }
    lines.push('Bewertung: ' + grades[status].label);
    if (q.explanation) lines.push(q.explanation);
    if (feedback) lines.push(feedback);
    lines.push('');
  });
  return { json, text: lines.join('\n'), url };
}

export async function addPrivateBinLink({url, text}) {
  // Share only the compressed feedback, keeping the key in the app fragment.
  const share = await createShare(url.hash);
  const { id, key } = parseShareURL(share.url);
  const short = new URL(url);
  short.hash = `feedback=pb.${id}.${key}`;
  const expiry = new Date(share.expiresAt).toISOString().slice(0, 16).replace('T', ' ');
  const header = `Kurzlink zur App (PrivateBin · gültig bis ${expiry} UTC):\n${short.href}\n\n`;
  return text.replace('\n', '\n' + header);
}
