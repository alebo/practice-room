const questionURL = new URL(document.querySelector('meta[name=quiz-module]')?.content || './questions.js', document.baseURI);
const refreshToken = new URL(location.href).searchParams.get('refresh');
if (refreshToken) questionURL.searchParams.set('refresh', refreshToken);
const { quiz: publishedQuiz } = await import(questionURL.href);
let quiz = publishedQuiz;
import { restoreSavedAttempt, serializeAttempt } from './storage.js?v=84bb7f44fe75';
import { grades, multipartStatus, readFeedback } from './feedback.js?v=fb28589dee5b';
import { createShare } from './privatebin.js?v=72bbd7519ab2';
import { bindSentence } from './sentence.js?v=491d0ef1535c';
import {
  createAttempt, isCorrect, validateQuiz, isFRQ, isMultiPart, isSentence,
  clozeParts, partLabels, sentenceParts, phrase, partResults,
  gradedSummaries, partRetryRounds, questionRetries, partMissCounts, buildReport
} from './quiz.js?v=b2e88469cf9a';
const app = document.querySelector('#app');
const latestNavigation = document.querySelector('.latest-navigation');
// Browsers may restore a previous select value independently of the loaded page.
for (const select of document.querySelectorAll('#subject-select, #set-select')) {
  const syncSelection = () => {
    const selected = [...select.options].find(option => option.defaultSelected);
    if (selected) select.value = selected.value;
  };
  syncSelection();
  window.addEventListener('pageshow', syncSelection);
  select.onchange = () => { location.assign(new URL(select.value, document.baseURI).href); };
}
const key = `lernraum:${quiz.id}`;
const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state;
let reportView = false;
let shareInProgress = false;
let storageAvailable = true;
let storageReadable = true;
let recoveryRaw = null;
let mermaidPromise;
let renderNumber = 0;
const feedbackMode = location.hash.startsWith('#feedback=');
window.addEventListener('hashchange', event => {
  if ([event.oldURL, event.newURL].some(url => new URL(url).hash.startsWith('#feedback='))) location.reload();
});
if (feedbackMode) {
  latestNavigation.remove();
  document.querySelector('#restart-dialog').remove();
  document.querySelector('#storage-note').textContent = 'Nur zur Ansicht · Dein Lernstand bleibt gespeichert.';
  try {
    validateQuiz(quiz);
    const items = await readFeedback(quiz, location.hash);
    startFeedback(items);
  } catch {
    const message = location.hash.startsWith('#feedback=pb.')
      ? 'Der Kurzlink ist abgelaufen, unvollständig oder momentan nicht erreichbar. Bitte nutze den vollständigen Link aus der Feedback-Datei.'
      : 'Der Link ist unvollständig oder passt nicht zu dieser Testversion. Bitte fordere einen neuen Link an.';
    app.innerHTML = `<section class="intro"><h1>Feedback nicht verfügbar</h1><p>${message}</p><a class="secondary" href="./">Zur Übung</a></section>`;
  }
} else {
  startPractice();
}

function startPractice() {
  document.querySelector('#cancel-restart').onclick = () => document.querySelector('#restart-dialog').close();
  document.querySelector('#confirm-restart').onclick = () => {
    document.querySelector('#restart-dialog').close();
    quiz = publishedQuiz; recoveryRaw = null; storageReadable = true;
    state = createAttempt(quiz); reportView = false; save(); render(true);
  };
  try {
    validateQuiz(quiz);
    let raw = null;
    try { raw = localStorage.getItem(key); }
    catch { storageAvailable = false; storageReadable = false; }
    const restored = restoreSavedAttempt(publishedQuiz, raw);
    if (restored.mode === 'recovery') {
      recoveryRaw = restored.raw;
      renderRecovery();
    } else {
      quiz = restored.quiz;
      state = restored.state;
      save();
      render();
    }
  } catch (error) {
    app.innerHTML = '<h1>Die Übung konnte nicht geladen werden.</h1><p>Bitte versuche es später erneut.</p>';
    console.error(error);
  }
  const latestButton = document.querySelector('#load-latest');
  latestButton.onclick = async () => {
    if (!storageAvailable && !confirm('Deine Antworten konnten nicht gespeichert werden. Beim Neuladen gehen sie verloren. Trotzdem fortfahren?')) return;
    const status = document.querySelector('#latest-status');
    latestButton.disabled = true;
    status.textContent = 'Neueste Übung wird gesucht …';
    try {
      const root = new URL('./', import.meta.url);
      const manifestURL = new URL('latest-sets.json', root);
      const token = String(Date.now());
      manifestURL.searchParams.set('refresh', token);
      const response = await fetch(manifestURL, { cache: 'no-store' });
      if (!response.ok) throw new Error('Latest set unavailable');
      const sets = await response.json();
      const route = sets[latestButton.dataset.test];
      if (typeof route !== 'string' || !/^tests\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(route)) throw new Error('Invalid latest set');
      const target = new URL(route, root);
      target.searchParams.set('refresh', token);
      location.assign(target.href);
    } catch {
      status.textContent = 'Die neueste Übung konnte nicht geladen werden. Bitte versuche es erneut.';
      latestButton.disabled = false;
    }
  };
}
function save() {
  try {
    if (!storageReadable || recoveryRaw !== null) throw new Error('Saved data is protected.');
    localStorage.setItem(key, serializeAttempt(quiz, state)); storageAvailable = true;
  }
  catch { storageAvailable = false; }
  storageNote();
}
function storageNote() {
  document.querySelector('#storage-note').textContent = storageAvailable ? 'Deine Antworten bleiben gespeichert, bis du diesen Test neu startest.' : 'Speichern ist nicht verfügbar. Dieser Versuch bleibt nur bis zum Neuladen erhalten.';
}
function question(id) { return quiz.questions.find(q => q.id === id); }
function missed(scores) { return scores.flatMap(score => score.wrong); }
function fullAttempt() { return state.original || state; }
function reportText() { return buildReport(quiz, state, new URL(publishedQuiz.canonicalPath || './', location.href).href); }
function intro() {
  return `<section class="intro"><div class="eyebrow"><span class="dot"></span>${esc(quiz.label)}</div><h1>${esc(quiz.title)}</h1><p>${esc(quiz.subtitle)}</p><div class="sample-note"><span aria-hidden="true">✧</span> ${quiz.questions.length} Fragen · ohne Zeitdruck</div></section>`;
}
function render(focus = false) {
  renderNumber++;
  latestNavigation.remove();
  app.innerHTML = intro() + (quiz.version !== publishedQuiz.version ? `<aside class="retry-result"><p>Dein gespeicherter Versuch (Version ${esc(quiz.version)}) bleibt erhalten. Eine neue Testversion ist verfügbar. Du kannst deinen bisherigen Bericht weiterhin kopieren. Erst „Neu starten“ ersetzt deine Antworten.</p></aside>` : '') + (state.done || reportView ? results() : exercise());
  storageNote();
  if (!state.done && !reportView) bindExercise();
  else bindResults();
  const restart = document.querySelector('#restart');
  if (restart) restart.onclick = requestRestart;
  const restartAction = restart || document.querySelector('#retry-all');
  if (restartAction) {
    const actions = document.createElement('div');
    actions.className = 'attempt-actions';
    restartAction.before(actions);
    actions.append(restartAction, latestNavigation);
  }
  const showReport = document.querySelector('#show-report');
  if (showReport) showReport.onclick = () => { reportView = true; render(true); };
  if (focus) document.querySelector('#view-title').focus();
  renderDiagrams(renderNumber);
}
function passage(q) {
  const p = q?.passage || quiz.passage;
  if (!p) return '';
  return `<section class="passage" aria-label="Textgrundlage" lang="${esc(q?.language || quiz.language)}">${p.title ? `<p class="passage-title">${esc(p.title)}</p>` : ''}<p class="passage-text">${esc(p.text)}</p></section>`;
}
function media(q) {
  let html = '';
  if (q.image) html += `<figure><img src="${esc(q.image.src)}" alt="${esc(q.image.alt)}"></figure>`;
  if (q.mermaid) html += `<figure class="diagram" data-question="${esc(q.id)}"><div class="diagram-canvas" aria-hidden="true"></div><figcaption>${esc(q.diagramDescription || 'Diagramm zur Frage')}</figcaption></figure>`;
  return html;
}
async function renderDiagrams(generation) {
  const figures = [...document.querySelectorAll('.diagram')];
  if (!figures.length) return;
  try {
    mermaidPromise ||= import('./vendor/mermaid/mermaid.esm.min.mjs').then(({default: m}) => { m.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', themeVariables: { primaryColor: '#e9efdf', primaryTextColor: '#253e33', primaryBorderColor: '#92a886', lineColor: '#63836c', fontFamily: 'system-ui', fontSize: '16px' } }); return m; });
    const m = await mermaidPromise;
    for (const [index, figure] of figures.entries()) {
      if (generation !== renderNumber) return;
      const { svg } = await m.render(`diagram-${generation}-${index}`, question(figure.dataset.question).mermaid);
      if (figure.isConnected) {
        const canvas = figure.querySelector('.diagram-canvas');
        canvas.innerHTML = svg;
        const rendered = canvas.querySelector('svg');
        rendered.style.width = `${rendered.viewBox.baseVal.width}px`;
        rendered.style.maxWidth = 'none';
        canvas.tabIndex = 0;
        canvas.setAttribute('role', 'region');
        canvas.setAttribute('aria-label', 'Diagramm, bei Bedarf seitlich scrollen');
        canvas.removeAttribute('aria-hidden');
      }
    }
  } catch {
    for (const figure of figures) {
      const note = document.createElement('p'); note.textContent = 'Das Diagramm konnte nicht geladen werden. Die Beschreibung steht darunter.';
      figure.querySelector('.diagram-canvas').replaceChildren(note);
    }
  }
}
function startFeedback(items) {
  document.title = quiz.title + ' · Feedback';
  let index = 0;
  const selectedRounds = new Map();
  const statuses = items.map(item => item.status);

  function show(focus = false) {
    const item = items[index];
    const { q, answer, retries } = item;
    const round = selectedRounds.get(index) ?? 0;
    const responses = round ? retries[round - 1].responses : answer;
    const checkedAnswer = isFRQ(q) ? {text: answer, checked: true}
      : isMultiPart(q) ? {responses, checked: true} : {selected: answer, checked: true};
    statuses[index] = round ? multipartStatus(partResults(q, responses)) : item.status;
    renderNumber++;
    const view = {status: statuses[index], feedback: item.feedback, retries, round};
    app.innerHTML = intro() + questionCard(q, checkedAnswer, index, statuses, view);
    bindQuestionNav(target => {
      index = target;
      show(true);
    });
    const form = document.querySelector('#answer-form');
    form.onsubmit = event => event.preventDefault();
    if (isSentence(q)) bindSentence(form, q, checkedAnswer);
    form.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.round !== undefined) {
        selectedRounds.set(index, Number(button.dataset.round));
        show();
        document.querySelector('[aria-current=step]').focus();
      } else if (button.id === 'previous' || button.id === 'next') {
        index += button.id === 'next' ? 1 : -1;
        show(true);
      }
    };
    if (focus) document.querySelector('#view-title').focus();
    renderDiagrams(renderNumber);
  }
  show();
}

function retrySteps(retries, round) {
  if (!retries.length) return '';
  return `<nav class="retry-steps" aria-label="Versuche"><span>Versuch</span>${Array.from({length: retries.length + 1}, (_, index) =>
    `<button type="button" data-round="${index}" aria-label="Versuch ${index + 1}" ${index === round ? 'aria-current="step"' : ''}>${index + 1}</button>`
  ).join('')}</nav>`;
}

function exercise() {
  const { index, order, answers } = state;
  const q = question(order[index]);
  return questionCard(q, answers[q.id], index, order.map(practiceStatus));
}

function practiceStatus(id) {
  const answer = state.answers[id];
  if (!answer?.checked) return 'open';
  const q = question(id);
  if (isFRQ(q)) return answer.text.trim() ? 'unreviewed' : 'unanswered';
  if (isMultiPart(q)) return multipartStatus(partResults(q, answer.responses));
  if (!answer.selected.length) return 'unanswered';
  return isCorrect(q, answer.selected) ? 'correct' : 'incorrect';
}

function questionNav(statuses, index, furthest) {
  return `<nav class="question-nav" aria-label="Fragen">${statuses.map((status, i) => {
    const label = `Frage ${i + 1} · ${grades[status]?.label ?? 'Offen'}`;
    return `<button type="button" data-status="${status}" aria-label="${label}" title="${label}"
      ${i === index ? 'aria-current="page"' : ''} ${i > furthest ? 'disabled' : ''}></button>`;
  }).join('')}</nav>`;
}

document.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.isContentEditable || event.target.closest('input, textarea, select, dialog')) return;

  const current = app.querySelector('.question-nav [aria-current]');
  if (!current) return;
  const target = event.key === 'ArrowLeft' ? current.previousElementSibling : current.nextElementSibling;
  if (!target) return;
  // A checked practice answer can advance to the next, still locked segment.
  const button = target.disabled ? app.querySelector('#next') : target;
  if (!button) return;
  event.preventDefault();
  button.click();
});

function bindQuestionNav(navigate) {
  const buttons = document.querySelectorAll('.question-nav button:enabled');
  buttons.forEach((button, index) => {
    button.onclick = () => navigate(index);
  });
}

function questionCard(q, answer, index, statuses, view = null) {
  const total = statuses.length;
  const completed = view ? index + 1 : statuses.filter(status => status !== 'open').length;
  const title = isFRQ(q) ? 'Freie Antwort' : isSentence(q) ? 'Satzglieder' : isMultiPart(q) ? 'Lückentext' : 'MCQ';
  const topic = isFRQ(q) ? title : isMultiPart(q) ? esc(q.topic || title) : title + ' · ' + esc(q.topic || 'Übung');
  const section = view ? 'Feedback · ' + title : practiceSection(q, title);
  const last = index === total - 1;
  const previous = index > 0 ? '<button class="secondary" id="previous" type="button">← Zurück</button>' : '';
  let content;
  if (isFRQ(q)) {
    content = freeResponse(q, answer?.text || '', view);
  } else if (isMultiPart(q)) {
    content = multiPartExercise(q, answer, view);
  } else {
    const optionOrder = view ? q.options.map(o => o.id) : state.optionOrder[q.id];
    content = choices(q, answer || {selected:[],checked:false}, optionOrder, view);
  }
  const actions = questionActions(q, answer, last, view);
  const hint = !view && !isFRQ(q) && !isMultiPart(q) ? '<span class="bottom-hint">Nimm dir die Zeit, die du brauchst.</span>' : '';
  return `<section class="workspace">
    <div class="progress-row"><span>${section}</span><strong>${completed} / ${total}${view ? '' : ' abgeschlossen'}</strong></div>
    ${questionNav(statuses, index, view ? total - 1 : state.furthestIndex ?? index)}
    <article class="question-card">
      <div class="question-meta"><span>FRAGE ${String(index + 1).padStart(2,'0')} <span class="muted">/ ${String(total).padStart(2,'0')}</span></span><span class="topic">${topic}</span></div>
      ${passage(q)}
      <form id="answer-form">
        ${content}
        <div class="card-bottom">${previous || hint}${actions}</div>
      </form>
    </article>
    <div class="under-card">${view ? (last ? '' : '<a class="text-button" href="./">Zur Übung</a>') : practiceFooter(q)}</div>
  </section>`;
}

function questionActions(q, answer, last, view) {
  if (view && last) {
    return '<a class="primary" href="./">Zur Übung →</a>';
  }
  if (answer?.checked && (view || !isFRQ(q))) {
    return `<button class="primary" id="next" type="button">${last ? 'Ergebnis ansehen' : 'Nächste Frage'} <span aria-hidden="true">→</span></button>`;
  }
  if (isFRQ(q)) {
    return `<button class="primary" type="submit">${last ? 'Ergebnis ansehen' : 'Weiter'} <span aria-hidden="true">→</span></button>`;
  }
  const skip = '<button class="secondary" id="skip" type="button">Weiß ich nicht</button>';
  if (isMultiPart(q)) {
    return `${isSentence(q) ? skip : ''}<button class="primary" id="check" type="submit" ${isSentence(q) ? 'disabled' : ''}>${isSentence(q) ? 'Antworten prüfen' : 'Antwort prüfen'} <span aria-hidden="true">→</span></button>`;
  }
  return `${skip}<button class="primary" id="check" type="submit" ${answer?.selected.length ? '' : 'disabled'}>Antwort prüfen <span aria-hidden="true">→</span></button>`;
}

function practiceSection(q, title) {
  if (isFRQ(q)) return 'Teil 2 · Freie Antworten';
  if (isMultiPart(q)) return (state.mode === 'missed' ? 'Wiederholung · ' : '') + title;
  return state.mode === 'missed' ? 'MCQ-Wiederholung' : 'Teil 1 · Multiple Choice';
}

function practiceFooter(q) {
  const hint = isFRQ(q) ? '<span>Keine automatische Bewertung.</span>' : isMultiPart(q) ? '' :
    '<span><span aria-hidden="true">✓</span> Lernen ohne Druck. Fehler gehören dazu.</span>';
  return `${hint}${state.original ? '<button class="text-button" id="show-report">Gesamtbericht ansehen</button>' : ''}<button class="text-button" id="restart">Neu starten</button>`;
}

function gradedFeedback(view, detail = '') {
  const {label, style} = grades[view.status];
  const {feedback} = view;
  return `<section class="feedback ${style}" tabindex="-1"><strong>${label}</strong>${detail}${feedback ? `<p class="review-text">${esc(feedback)}</p>` : ''}</section>`;
}

function choices(q, answer, optionOrder, view) {
  const multiple = q.correct.length > 1;
  return `<fieldset ${answer.checked ? 'disabled' : ''}><legend id="view-title" tabindex="-1" lang="${esc(q.language || quiz.language)}">${esc(q.prompt)}</legend><p class="selection-hint" id="selection-hint">${multiple ? 'Mehrere Antworten sind richtig. Wähle alle passenden aus.' : 'Genau eine Antwort ist richtig.'}</p>${media(q)}<div class="options" lang="${esc(q.language || quiz.language)}">${optionOrder.map((id, i) => {
    const option = q.options.find(o => o.id === id);
    const selected = answer.selected.includes(id);
    const correct = q.correct.includes(id);
    const status = answer.checked ? correct ? 'correct' : selected ? 'incorrect' : '' : '';
    return `<label class="option ${status}"><input type="${multiple ? 'checkbox' : 'radio'}" name="answer" value="${esc(id)}" ${selected ? 'checked' : ''} aria-describedby="selection-hint"><span class="option-letter" aria-hidden="true">${String.fromCharCode(65+i)}</span><span class="option-text">${esc(option.text)}</span>${answer.checked && (correct || selected) ? `<span class="answer-tag">${correct ? '✓ Richtig' : '× Falsch'}</span>` : ''}</label>`;
  }).join('')}</div></fieldset><div id="feedback" aria-live="polite">${answer.checked ? feedback(q, answer, view) : ''}</div>`;
}
function feedback(q, answer, view) {
  if (view) return gradedFeedback(view, q.explanation ? `<p lang="${esc(q.language || quiz.language)}">${esc(q.explanation)}</p>` : '');
  const correct = isCorrect(q, answer.selected);
  return `<section class="feedback ${correct ? 'positive' : 'negative'}" tabindex="-1"><strong>${correct ? 'Richtig! Gut gemacht.' : !answer.selected.length ? 'Nicht beantwortet.' : 'Noch nicht ganz richtig.'}</strong>${!correct ? '<p>Die richtigen Antworten sind oben grün markiert.</p>' : ''}${q.explanation ? `<p lang="${esc(q.language || quiz.language)}">${esc(q.explanation)}</p>` : ''}</section>`;
}
function clozeSentence(q, answer, review = false) {
  const statuses = answer?.checked ? partResults(q, answer.responses) : [];
  return `<p class="cloze-sentence" lang="${esc(q.language || quiz.language)}">${clozeParts(q).reduce((sentence, part, i) => {
    if (!i) return esc(part);
    const status = statuses[i - 1];
    const value = answer?.responses[i - 1] ?? '';
    const input = review ? `<strong>${esc(value.trim() || '___')}</strong>` :
      `<input type="text" aria-label="Lücke ${i}" ${status ? `readonly aria-describedby="blank-status-${i}" aria-invalid="${status !== 'correct'}"` : ''} value="${esc(value)}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
    const solution = status && status !== 'correct' && !review
      ? ` <strong class="cloze-solution">Lösung: ${esc(q.blanks[i - 1].join(' / '))}</strong>`
      : '';
    const label = status ? `<small ${review ? '' : `id="blank-status-${i}"`}>${partLabels[status]}${solution}</small>` : '';
    return sentence + `<span class="cloze-blank ${status || ''}">${input}${label}</span>` + esc(part);
  }, '')}</p>`;
}
function multiPartExercise(q, answer, view) {
  const matching = isSentence(q);
  const results = answer?.checked ? partResults(q, answer.responses) : [];
  const correct = results.filter(status => status === 'correct').length;
  const score = `${correct} von ${results.length} ${matching ? 'Zuordnungen' : 'Lücken'} richtig.`;
  let verdict = '';
  if (view) {
    const explanation = !matching && q.explanation ? `<p>${esc(q.explanation)}</p>` : '';
    verdict = gradedFeedback(view, `<p>${score}</p>${explanation}`);
  } else if (answer?.checked) {
    verdict = `<p class="feedback ${correct === results.length ? 'positive' : 'negative'}" tabindex="-1">${score}</p>`;
  }
  return `<h2 id="view-title" tabindex="-1" lang="${esc(q.language || quiz.language)}">${esc(q.prompt)}</h2>
        ${media(q)}
        ${view ? retrySteps(view.retries, view.round) : ''}
        ${matching ? `<div class="sentence-match" lang="${esc(q.language || quiz.language)}">
          <div id="sentence" aria-label="Satz"></div>
          <p id="hint" class="selection-hint" aria-live="polite"></p>
          <div id="rows" class="options"></div>
          <span id="score" role="status"></span>
        </div>` : clozeSentence(q, answer)}
        ${verdict}`;
}

function freeResponse(q, text, view) {
  const hint = view ? '' : '<p id="frq-hint" class="selection-hint">Diese Antwort wird extern geprüft. Du kannst sie leer lassen und später über „Zurück“ oder am Ende bearbeiten.</p>';
  return `<h2 lang="${esc(q.language || quiz.language)}">${esc(q.topic || 'Aufgabe')}</h2>
    <p id="view-title" class="frq-prompt" tabindex="-1" lang="${esc(q.language || quiz.language)}">${esc(q.prompt)}</p>
    ${hint}${media(q)}
    <label class="response-label" for="free-answer">Deine Antwort</label>
    <textarea id="free-answer" rows="7" lang="${esc(q.language || quiz.language)}"
      ${view ? 'readonly placeholder="Nicht beantwortet"' : 'aria-describedby="frq-hint" placeholder="Schreibe deine Gedanken hier auf …"'}>${esc(text)}</textarea>
    ${view ? gradedFeedback(view) : ''}`;
}
function goToQuestion(index) {
  state.furthestIndex = Math.max(state.furthestIndex ?? state.index, index);
  state.index = index;
  save();
  render(true);
}
function advance() {
  if (state.index === state.order.length - 1) state.done = true;
  else return goToQuestion(state.index + 1);
  save(); render(true);
}
function bindExercise() {
  const q = question(state.order[state.index]);
  const form = document.querySelector('#answer-form');
  const previous = document.querySelector('#previous');
  if (previous) previous.onclick = () => goToQuestion(state.index - 1);
  bindQuestionNav(goToQuestion);
  if (isFRQ(q)) {
    const textarea = document.querySelector('#free-answer');
    textarea.oninput = () => { state.answers[q.id] = { text: textarea.value, checked: state.answers[q.id]?.checked || false }; save(); };
    form.onsubmit = event => {
      event.preventDefault();
      state.answers[q.id] = { text: textarea.value, checked: true };
      advance();
    };
    return;
  }
  const next = document.querySelector('#next');
  if (next) next.onclick = advance;
  if (isMultiPart(q)) {
    const draft = responses => {
      state.answers[q.id] = { responses, checked: false };
      save();
    };
    let responses;
    if (isSentence(q)) {
      bindSentence(form, q, state.answers[q.id], draft);
      responses = () => state.answers[q.id]?.responses ?? q.labels.map(() => []);
    } else {
      const inputs = [...form.querySelectorAll('.cloze-blank input')];
      responses = () => inputs.map(input => input.value);
      form.oninput = () => draft(responses());
    }
    const submitResponses = () => {
      if (state.answers[q.id]?.checked) return;
      state.answers[q.id] = { responses: responses(), checked: true };
      if (state.original?.share) state.original.share.stale = true;
      save(); render(); document.querySelector('.feedback').focus();
    };
    const skip = form.querySelector('#skip');
    if (skip) skip.onclick = submitResponses;
    form.onsubmit = event => {
      event.preventDefault();
      if (!form.querySelector('#check').disabled) submitResponses();
    };
    return;
  }
  form.onchange = () => {
    const selected = [...form.querySelectorAll('input:checked')].map(input => input.value);
    state.answers[q.id] = { selected, checked: false };
    save(); document.querySelector('#check').disabled = !selected.length;
  };
  form.onsubmit = event => {
    event.preventDefault();
    const answer = state.answers[q.id];
    if (!answer?.selected.length || answer.checked) return;
    answer.checked = true; save(); render(); document.querySelector('.feedback').focus();
  };
  const skip = document.querySelector('#skip');
  if (skip) skip.onclick = () => {
    state.answers[q.id] = { selected: [], checked: true };
    save(); render(); document.querySelector('.feedback').focus();
  };
}
function reviewQuestion(id, index, attempt, rounds) {
  const q = question(id), a = attempt.answers[id];
  if (isFRQ(q)) {
    return `<details class="frq-review" open><summary><span class="review-status pending" aria-label="Nicht bewertet">—</span><span lang="${esc(q.language || quiz.language)}">${index + 1}. ${esc(q.prompt)}</span><span aria-hidden="true">+</span></summary><div class="review-body">${media(q)}<p class="muted">Nicht bewertet · Prüfung durch eine andere Person</p><label class="response-label" for="edit-${esc(id)}">Deine Antwort bearbeiten</label><textarea id="edit-${esc(id)}" data-frq="${esc(id)}" rows="5" lang="${esc(q.language || quiz.language)}">${esc(a.text)}</textarea><p class="response-status" data-status="${esc(id)}">${a.text.trim() ? 'Antwort im Bericht enthalten.' : 'Nicht beantwortet'}</p></div></details>`;
  }
  if (isMultiPart(q)) {
    const parts = isSentence(q) ? sentenceParts(q) : null;
    const solutions = parts ? parts.solutions.map((ids, i) => q.labels[i] + ': ' + phrase(parts.words, ids))
      : q.blanks.map(accepted => accepted.join(' / '));
    const display = response => parts ? phrase(parts.words, response) : response.trim();
    const statuses = partResults(q, a.responses);
    const original = parts ? `<p>${esc(parts.words.join(' '))}</p><ul>${a.responses.map((ids, i) =>
      `<li>${esc(q.labels[i])} · ${esc(display(ids))} · ${partLabels[statuses[i]]}</li>`).join('')}</ul>` : clozeSentence(q, a, true);
    const correct = statuses.filter(status => status === 'correct').length;
    const retries = questionRetries(rounds, id).map(retry => ({ ...retry, statuses: partResults(q, retry.responses) }));
    const missCounts = partMissCounts(statuses, retries.map(retry => retry.statuses));
    const items = solutions.map((solution, i) => {
      const misses = missCounts[i];
      const repeated = misses > 1 ? ` <strong>· ${misses} von ${retries.length + 1} Versuchen falsch oder leer</strong>` : '';
      const history = retries.map(({round, responses, statuses}) => {
        const response = display(responses[i]);
        return `<span>Wiederholung ${round} · ${response ? `„${esc(response)}“ · ` : ''}${partLabels[statuses[i]]}</span>`;
      }).join('');
      return `<li>${esc(solution)}${repeated}${history ? `<div class="cloze-retry-history">${history}</div>` : ''}</li>`;
    }).join('');
    return `<details open><summary><span class="review-status ${correct === solutions.length ? 'success' : 'failure'}">${correct}/${solutions.length}</span><span lang="${esc(q.language || quiz.language)}">${index + 1}. ${esc(q.prompt)}</span><span aria-hidden="true">+</span></summary><div class="review-body" lang="${esc(q.language || quiz.language)}">${media(q)}${original}<p><strong>${retries.length ? 'Lösungen und Wiederholungen' : 'Lösungen'}</strong></p><ol>${items}</ol></div></details>`;
  }
  const correct = isCorrect(q, a.selected);
  return `<details><summary><span class="review-status ${correct ? 'success' : 'failure'}" aria-label="${!a.selected.length ? 'Nicht beantwortet' : correct ? 'Richtig' : 'Falsch'}">${correct ? '✓' : '×'}</span><span lang="${esc(q.language || quiz.language)}">${index+1}. ${esc(q.prompt)}</span><span aria-hidden="true">+</span></summary><div class="review-body" lang="${esc(q.language || quiz.language)}">${media(q)}${!a.selected.length ? '<p>Nicht beantwortet</p>' : ''}<ul>${attempt.optionOrder[id].map(oid => { const o=q.options.find(o=>o.id===oid); return `<li class="${q.correct.includes(oid) ? 'review-correct' : ''}">${esc(o.text)} <small>${a.selected.includes(oid) ? '· Deine Auswahl ' : ''}${q.correct.includes(oid) ? '· Richtig' : ''}</small></li>`; }).join('')}</ul>${q.explanation ? `<p>${esc(q.explanation)}</p>` : ''}</div></details>`;
}
function scoreRows(scores) {
  return scores.map(({ type, label, correct, total, percent }) => {
    const className = type === 'sentence-parts' ? 'sentence-score' : `${type}-score`;
    return `<p class="score-row ${className}"><strong>${label}</strong>
      <span class="score">${correct} / ${total}</span><span class="muted">${percent} %</span></p>`;
  }).join('');
}
function results() {
  const full = fullAttempt();
  const scores = gradedSummaries(quiz, full);
  const retryScores = state.original && state.done ? gradedSummaries(quiz, state) : [];
  const frqs = full.order.filter(id => isFRQ(question(id)));
  const rounds = partRetryRounds(quiz, state);
  const wrong = state.done ? missed(state.original ? retryScores : scores) : [];
  return `<section class="workspace"><article class="result-card"><div class="eyebrow">Gesamtbericht · ursprünglicher Versuch</div><h2 id="view-title" tabindex="-1">Deine Ergebnisse auf einen Blick.</h2>
    ${scoreRows(scores)}
    ${frqs.length ? `<p class="muted">${frqs.length} freie Antworten · nicht bewertet</p>` : ''}
    ${scores.some(score => score.type === 'mcq') ? '<p class="muted">Ein Punkt pro vollständig richtiger MCQ-Antwort.</p>' : ''}
    <div class="actions">${wrong.length ? `<button class="secondary" id="retry-missed">${wrong.length} Fehler wiederholen <span aria-hidden="true">→</span></button>` : ''}${!state.done ? '<button class="secondary" id="continue-retry">Wiederholung fortsetzen</button>' : ''}<button class="secondary" id="retry-all">Gesamten Test neu starten</button></div></article>
    ${retryScores.length ? `<aside class="retry-result"><h2>Wiederholung</h2>${scoreRows(retryScores)}<p>Die Punktzahl oben stammt aus dem ersten Versuch.</p></aside>` : ''}
    ${sharePanel()}<section class="review"><h2>Deine Antworten im Überblick</h2>${frqs.length ? '<p class="muted">Freie Antworten bleiben bearbeitbar.</p>' : ''}${quiz.passage ? passage() : ''}${full.order.map((id, i) => reviewQuestion(id, i, full, rounds)).join('')}</section></section>`;
}
function sharePanel() {
  const share = fullAttempt().share;
  const expired = share && Date.now() >= share.expiresAt;
  const usable = share && !share.stale && !expired;
  return `<section class="report-panel" id="share-panel"><h2>Ergebnis zur Prüfung teilen</h2><p class="muted">Erstelle einen Link und sende ihn an die prüfende Person. So lässt sich auch ein langer Bericht einfach weitergeben. Alternativ kannst du den vollständigen Bericht als Text kopieren.</p>${quiz.questions.some(isFRQ) ? '<p class="muted">Freie Antworten kannst du unten bearbeiten. Teile danach den aktuellen Bericht erneut.</p>' : ''}<p class="muted">Beim Erstellen eines Links wird dein Bericht vor dem Hochladen verschlüsselt und auf privatebin.net für drei Tage gespeichert. Wer den vollständigen Link hat, kann ihn lesen. Deine Antworten bleiben in diesem Browser erhalten.</p>${share ? `<label class="response-label" for="share-url">${usable ? 'Link für die prüfende Person' : 'Bisheriger Link'}</label><input class="share-url" id="share-url" type="text" readonly value="${esc(share.url)}"><p class="response-status">${share.stale ? 'Deine Antworten wurden geändert. Erstelle einen neuen Link für den aktuellen Bericht.' : expired ? 'Dieser Link ist abgelaufen. Du kannst einen neuen erstellen.' : `Gültig bis ${esc(new Date(share.expiresAt).toLocaleString('de-DE'))}.`}</p>` : ''}<div class="actions"><button class="${usable ? 'secondary' : 'primary'}" id="create-share" ${shareInProgress ? 'disabled' : ''}>${usable ? 'Link anzeigen' : share ? 'Neuen Link erstellen' : 'Link erstellen'}</button>${usable ? '<button class="primary" id="copy-share">Link kopieren</button>' : ''}<button class="secondary" id="copy-report">Als Text kopieren</button></div><p id="share-status" role="status" aria-live="polite"></p><p id="copy-status" role="status" aria-live="polite"></p><details><summary>Vollständigen Bericht ansehen oder manuell kopieren</summary><label class="response-label" for="report-text">Bericht als Text</label><textarea id="report-text" rows="14" readonly>${esc(reportText())}</textarea><button class="text-button" id="select-report">Gesamten Text markieren</button></details></section>`;
}
function bindSharing() {
  document.querySelector('#select-report').onclick = selectReport;
  document.querySelector('#copy-report').onclick = async () => {
    const text = reportText();
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      document.querySelector('#copy-status').textContent = text === reportText() ? 'Bericht kopiert. Du kannst ihn jetzt zur Prüfung senden.' : 'Der Bericht wurde inzwischen geändert. Bitte erneut kopieren.';
    } catch {
      selectReport();
      document.querySelector('#copy-status').textContent = 'Automatisches Kopieren ist nicht verfügbar. Der Bericht ist markiert: Kopiere ihn mit Strg+C, ⌘C oder dem Kopiermenü.';
    }
  };
  const create = document.querySelector('#create-share');
  const select = () => { const input = document.querySelector('#share-url'); input?.focus(); input?.select(); };
  const copy = document.querySelector('#copy-share');
  if (copy) copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(fullAttempt().share.url);
      document.querySelector('#share-status').textContent = 'Link kopiert. Sende ihn vor dem angegebenen Ablaufdatum an die prüfende Person.';
    } catch {
      select();
      document.querySelector('#share-status').textContent = 'Link markiert. Kopiere ihn mit Strg+C, ⌘C oder dem Kopiermenü.';
    }
  };
  create.onclick = async () => {
    const original = fullAttempt();
    if (original.share && !original.share.stale && Date.now() < original.share.expiresAt) { select(); return; }
    const report = reportText();
    shareInProgress = true;
    create.disabled = true;
    document.querySelector('#share-status').textContent = 'Bericht wird verschlüsselt und hochgeladen …';
    try {
      const shared = await createShare(report);
      // A reset or navigation during upload must not resurrect the old attempt.
      if (fullAttempt() !== original) return;
      original.share = {...shared,stale:report !== reportText()};
      save();
      if (state.done || reportView) {
        render();
        document.querySelector('#share-status').textContent = original.share.stale ? 'Link erstellt. Deine Antworten haben sich inzwischen geändert; erstelle einen neuen Link für den aktuellen Stand.' : 'Link erstellt. Kopiere ihn und sende ihn an die prüfende Person.';
        select();
      }
    } catch (error) {
      if (fullAttempt() === original && document.querySelector('#share-status')) document.querySelector('#share-status').textContent = error.name === 'RateLimitError' ? 'PrivateBin erlaubt momentan nur einen Upload pro Minute. Warte eine Minute und versuche es erneut. Deine Antworten bleiben gespeichert.' : 'Der Link konnte nicht erstellt werden. Deine Antworten bleiben gespeichert. Versuche es später erneut oder kopiere den Bericht als Text.';
    } finally {
      shareInProgress = false;
      const currentButton = document.querySelector('#create-share');
      if (currentButton) currentButton.disabled = false;
    }
  };
}
function bindResults() {
  bindSharing();
  document.querySelector('#retry-all').onclick = requestRestart;
  const retry = document.querySelector('#retry-missed');
  if (retry) retry.onclick = () => {
    const original = fullAttempt();
    const clozeRetryHistory = partRetryRounds(quiz, state);
    state = { ...createAttempt(quiz, missed(gradedSummaries(quiz, state)), 'missed'), original, clozeRetryHistory };
    reportView = false; save(); render(true);
  };
  const resume = document.querySelector('#continue-retry');
  if (resume) resume.onclick = () => { reportView = false; render(true); };
  for (const editor of document.querySelectorAll('[data-frq]')) editor.oninput = () => {
    fullAttempt().answers[editor.dataset.frq].text = editor.value;
    if (fullAttempt().share) {
      fullAttempt().share.stale = true;
      document.querySelector('#share-panel').outerHTML = sharePanel();
      bindSharing();
    }
    save();
    editor.parentElement.querySelector('.response-status').textContent = editor.value.trim() ? 'Antwort im Bericht enthalten.' : 'Nicht beantwortet';
    document.querySelector('#report-text').value = reportText();
    document.querySelector('#copy-status').textContent = 'Bericht aktualisiert. Bitte einen neuen Link erstellen oder den Text erneut kopieren.';
  };

}
function selectReport() {
  const text = document.querySelector('#report-text');
  text.closest('details').open = true;
  text.value = reportText(); text.focus(); text.select();
}
function renderRecovery() {
  app.innerHTML = `<section class="intro"><h1 id="view-title" tabindex="-1">Deine gespeicherten Antworten bleiben erhalten.</h1><p>Dieser ältere oder beschädigte Speicherstand lässt sich nicht automatisch öffnen. Sichere die gespeicherten Daten, bevor du den Test neu startest.</p></section><section class="report-panel"><label class="response-label" for="saved-data">Gespeicherte Daten</label><textarea id="saved-data" rows="12" readonly>${esc(recoveryRaw)}</textarea><div class="actions"><button class="primary" id="copy-saved">Gespeicherte Daten kopieren</button><button class="secondary" id="reset-saved">Neu starten</button></div><p id="recovery-status" role="status"></p></section>`;
  storageNote();
  document.querySelector('#reset-saved').onclick = requestRestart;
  document.querySelector('#copy-saved').onclick = async () => {
    const data = document.querySelector('#saved-data');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(recoveryRaw);
      document.querySelector('#recovery-status').textContent = 'Gespeicherte Daten kopiert.';
    } catch {
      data.focus(); data.select();
      document.querySelector('#recovery-status').textContent = 'Daten markiert. Kopiere sie mit Strg+C, ⌘C oder dem Kopiermenü.';
    }
  };
}
function requestRestart() { document.querySelector('#restart-dialog').showModal(); }
