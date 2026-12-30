import { sentenceParts, phrase, partResults } from './quiz.js?v=b2e88469cf9a';

export function bindSentence(form, q, answer, onChange) {
  const sentence = form.querySelector('#sentence');
  const rows = form.querySelector('#rows');
  const check = form.querySelector('#check');
  const guided = q.mode === 'chunks';
  const graded = Boolean(answer?.checked);
  const { words, groups, solutions } = sentenceParts(q);
  const answers = answer?.responses.slice() ?? q.labels.map(() => []);
  const statuses = graded ? partResults(q, answers) : [];
  let active = answers.findIndex(ids => !ids.length);
  if (active < 0) active = 0;
  let adding = false;
  let anchor = null;
  let drag = null;

  function makeButton() {
    const button = document.createElement('button');
    button.type = 'button';
    return button;
  }

  const units = guided ? groups : words.map((_, i) => [i]);
  units.forEach((unit, i) => {
    const button = makeButton();
    button.textContent = unit.map(id => words[id]).join(' ');
    button.dataset.id = i;
    if (guided) {
      button.className = 'chunk';
      button.draggable = true;
      button.ondragstart = event => event.dataTransfer.setData('application/x-chunk', String(i));
      button.onclick = () => assign(unit);
    } else {
      button.onclick = event => {
        if (!graded && (event.detail === 0 || event.pointerType === 'touch')) tap(i);
      };
    }
    if (i) sentence.append(' ');
    sentence.append(button);
  });

  render();

  function select(row, append = false) {
    active = row;
    adding = append;
    anchor = null;
    drag = null;
    render();
  }

  function assign(ids) {
    const selection = adding ? answers[active].concat(ids) : ids;
    answers[active] = [...new Set(selection)].sort((a, b) => a - b);
    onChange(answers);
    select(active);
  }

  function range(first, last) {
    return words.map((_, i) => i).slice(Math.min(first, last), Math.max(first, last) + 1);
  }

  function tap(i) {
    if (anchor !== null) {
      assign(range(anchor, i));
      return;
    }
    anchor = i;
    render();
  }

  function paint() {
    for (const button of sentence.children) {
      const id = Number(button.dataset.id);
      const word = guided ? groups[id][0] : id;
      const owner = answers.findIndex(answer => answer.includes(word));
      const preview = drag && word >= Math.min(drag.start, drag.end) && word <= Math.max(drag.start, drag.end);
      if (preview || anchor === word || answers[active].includes(word)) button.dataset.tone = active % 4;
      else if (owner >= 0) button.dataset.tone = owner % 4;
      else delete button.dataset.tone;
      button.disabled = graded;
      button.draggable = guided && !graded;
    }
  }

  sentence.onpointerdown = event => {
    if (guided || graded || event.pointerType === 'touch' || event.button !== 0 || !event.target.matches('button')) return;
    const start = Number(event.target.dataset.id);
    sentence.setPointerCapture(event.pointerId);
    drag = { start, end: start };
    anchor = null;
    paint();
  };
  sentence.onpointermove = event => {
    if (!drag) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (target?.parentElement === sentence) {
      drag.end = Number(target.dataset.id);
      paint();
    }
  };
  sentence.onpointerup = () => {
    if (drag) assign(range(drag.start, drag.end));
  };
  sentence.onpointercancel = () => {
    drag = null;
    paint();
  };

  function render() {
    paint();
    const filled = answers.filter(ids => ids.length).length;
    const label = q.labels[active];
    let instruction = 'Wähle eine Zeile. Markiere Wörter mit der Maus oder klicke ein Wort an.';
    if (guided) instruction = 'Ziehe einen Baustein in die Zeile oder wähle erst die Zeile und dann den Baustein.';
    else if (matchMedia('(pointer: coarse)').matches || anchor !== null) {
      instruction = anchor === null ? 'Wähle eine Zeile. Tippe auf das erste und letzte Wort. Bei einem Wort zweimal tippen.'
        : 'Wähle das letzte Wort. Für ein einzelnes Wort erneut antippen.';
    }
    form.querySelector('#hint').textContent = graded ? (q.explanation || '') :
      `${label}${adding ? ' ergänzen' : ''} · ${instruction}`;
    const focused = document.activeElement;
    const restoreFocus = rows.contains(focused);
    rows.replaceChildren();
    q.labels.forEach((name, i) => {
      const answer = answers[i];
      const row = document.createElement('div');
      row.className = 'row';
      row.dataset.tone = i % 4;
      const pair = makeButton();
      pair.className = 'pair';
      pair.innerHTML = '<b></b><span></span>';
      pair.firstChild.textContent = name;
      const value = pair.lastChild;
      value.textContent = phrase(words, answer);
      row.append(pair);
      if (graded) {
        pair.disabled = true;
        const right = statuses[i] === 'correct';
        const result = document.createElement('small');
        result.textContent = right ? '✓ Richtig' : '✗ Lösung: ' + phrase(words, solutions[i]);
        if (!right) result.className = 'wrong';
        value.append(result);
      } else {
        row.classList.toggle('active', active === i);
        pair.setAttribute('aria-pressed', active === i);
        pair.onclick = () => select(i);
        if (!answer.length) {
          value.className = 'muted';
          value.textContent = active === i ? 'Jetzt markieren' : 'Auswählen';
        } else {
          const add = makeButton();
          add.className = 'text-button';
          add.textContent = active === i && adding ? 'Abbrechen' : '+ Teil';
          add.onclick = () => select(i, !(active === i && adding));
          const clear = makeButton();
          clear.className = 'text-button clear';
          clear.textContent = '×';
          clear.setAttribute('aria-label', name + ' löschen');
          clear.onclick = () => {
            select(i);
            assign([]);
          };
          row.append(add, clear);
        }
        if (guided) {
          row.ondragover = event => event.preventDefault();
          row.ondrop = event => {
            event.preventDefault();
            const id = event.dataTransfer.getData('application/x-chunk');
            if (!/^\d+$/.test(id) || !groups[id]) return;
            select(i, active === i && adding);
            assign(groups[id]);
          };
        }
      }
      rows.append(row);
      if (restoreFocus && i === active) pair.focus({ preventScroll: true });
    });
    if (graded) return;
    form.querySelector('#score').textContent = `${filled} von ${answers.length} zugeordnet`;
    check.disabled = filled < answers.length || adding || anchor !== null;
  }
}
