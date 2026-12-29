// Each chunk belongs to a row. A repeated row represents a split constituent.
const examples = [
  {
    labels: ['Subjektsatz', 'Prädikat', 'Akkusativobjekt'],
    chunks: [['Dass du heute kommst,', 0], ['freut', 1], ['mich.', 2]],
    tip: 'Wer oder was freut mich? Der ganze Nebensatz ist das Subjekt.',
  },
  {
    labels: ['Objektsatz', 'Subjekt', 'Prädikat'],
    chunks: [['Meine Schwester', 1], ['weiß,', 2], ['wo der Schlüssel liegt.', 0]],
    tip: 'Was weiß meine Schwester? Der Nebensatz gibt die Antwort.',
  },
  {
    labels: ['Prädikat', 'Akkusativobjekt', 'Subjekt'],
    chunks: [['Der neue Schüler', 2], ['ruft', 0], ['seinen besten Freund', 1], ['an.', 0]],
    tip: '„Ruft“ und „an“ bilden zusammen das Prädikat. Der Infinitiv lautet „anrufen“.',
  },
  {
    labels: ['Dativobjekt', 'Subjekt', 'Akkusativobjekt'],
    chunks: [['Nach der Pause', null], ['zeigt', null], ['Lina', 1], ['ihrer Freundin', 0], ['das Foto.', 2]],
    tip: 'Wem zeigt Lina das Foto? Ihrer Freundin. Was zeigt sie ihr? Das Foto.',
  },
];

const get = id => document.getElementById(id);
const sentence = get('sentence');
const rows = get('rows');
const check = get('check');
let index = 0;
let guided = false;
let active = 0;
let adding = false;
let anchor = null;
let drag = null;
let words, groups, solutions, answers, graded;
const current = () => examples[index];
const clean = text => text.replace(/[,.]$/, '');

function start(next) {
  index = next;
  graded = false;
  words = [];
  groups = [];
  solutions = current().labels.map(() => []);
  answers = current().labels.map(() => []);
  sentence.replaceChildren();
  for (const [phrase, row] of current().chunks) {
    const group = [];
    for (const word of phrase.split(' ')) {
      group.push(words.length);
      if (row !== null) solutions[row].push(words.length);
      words.push(word);
    }
    groups.push(group);
  }
  const units = guided ? groups : words.map((_, i) => [i]);
  units.forEach((unit, i) => {
    const button = document.createElement('button');
    button.textContent = unit.map(id => words[id]).join(' ');
    button.dataset.id = i;
    if (guided) {
      button.className = 'chunk';
      button.draggable = true;
      button.ondragstart = event => event.dataTransfer.setData('application/x-chunk', String(i));
      button.onclick = () => assign(unit);
    } else {
      button.onclick = event => {
        if (event.detail === 0 || event.pointerType === 'touch') tap(i);
      };
    }
    if (i) sentence.append(' ');
    sentence.append(button);
  });
  get('counter').textContent = `Satz ${index + 1} von ${examples.length}`;
  get('back').disabled = index === 0;
  get('next').disabled = index === examples.length - 1;
  get('free').setAttribute('aria-pressed', !guided);
  get('chunks').setAttribute('aria-pressed', guided);
  select(0);
}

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
    if (preview || anchor === word || answers[active].includes(word)) button.dataset.tone = active;
    else if (owner >= 0) button.dataset.tone = owner;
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

function phrase(ids) {
  return ids.map((id, i) => {
    const gap = i && id !== ids[i - 1] + 1;
    return (gap ? '… ' : '') + clean(words[id]);
  }).join(' ');
}

function render() {
  paint();
  const filled = answers.filter(ids => ids.length).length;
  const label = current().labels[active];
  let instruction = 'Wähle eine Zeile. Markiere Wörter mit der Maus oder klicke ein Wort an.';
  if (guided) instruction = 'Ziehe einen Baustein in die Zeile oder wähle erst die Zeile und dann den Baustein.';
  else if (matchMedia('(pointer: coarse)').matches || anchor !== null) {
    instruction = anchor === null ? 'Wähle eine Zeile. Tippe auf das erste und letzte Wort. Bei einem Wort zweimal tippen.'
      : 'Wähle das letzte Wort. Für ein einzelnes Wort erneut antippen.';
  }
  get('hint').textContent = graded ? current().tip :
    `${label}${adding ? ' ergänzen' : ''} · ${instruction}`;
  rows.replaceChildren();
  let correct = 0;
  current().labels.forEach((name, i) => {
    const answer = answers[i];
    const row = document.createElement('div');
    row.className = 'row';
    row.dataset.tone = i;
    const pair = document.createElement('button');
    pair.className = 'pair';
    pair.innerHTML = '<b></b><span></span>';
    pair.firstChild.textContent = name;
    const value = pair.lastChild;
    value.textContent = phrase(answer);
    row.append(pair);
    if (graded) {
      pair.disabled = true;
      const right = answer.join() === solutions[i].join();
      if (right) correct++;
      const result = document.createElement('small');
      result.textContent = right ? '✓ Richtig' : '✗ Lösung: ' + phrase(solutions[i]);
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
        const add = document.createElement('button');
        add.className = 'text-button';
        add.textContent = active === i && adding ? 'Abbrechen' : '+ Teil';
        add.onclick = () => select(i, !(active === i && adding));
        const clear = document.createElement('button');
        clear.className = 'text-button clear';
        clear.textContent = '×';
        clear.setAttribute('aria-label', name + ' löschen');
        clear.onclick = () => {
          answers[i] = [];
          select(i);
        };
        row.append(add, clear);
      }
      if (guided) {
        row.ondragover = event => event.preventDefault();
        row.ondrop = event => {
          event.preventDefault();
          const id = event.dataTransfer.getData('application/x-chunk');
          if (!id || !groups[id]) return;
          select(i, active === i && adding);
          assign(groups[id]);
        };
      }
    }
    rows.append(row);
  });
  get('score').textContent = graded ? `${correct} von ${answers.length} richtig` : `${filled} von ${answers.length} zugeordnet`;
  check.disabled = !graded && (filled < answers.length || adding || anchor !== null);
  check.textContent = graded ? (index === examples.length - 1 ? 'Von vorne' : 'Nächster Satz →') : 'Antworten prüfen';
}

check.onclick = () => {
  if (graded) return start((index + 1) % examples.length);
  graded = true;
  render();
};
get('free').onclick = () => {
  if (guided) { guided = false; start(index); }
};
get('chunks').onclick = () => {
  if (!guided) { guided = true; start(index); }
};
get('reset').onclick = () => start(index);
get('back').onclick = () => start(index - 1);
get('next').onclick = () => start(index + 1);
start(0);
