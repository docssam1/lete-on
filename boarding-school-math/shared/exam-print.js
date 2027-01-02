// Both screen preview and browser print use these same A4 pages.
function tag(name, cls, text) {
  const el = document.createElement(name);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
}
const pad = n => String(n).padStart(2, '0');

function makePage(ctx, label) {
  const { title, T, model } = ctx;
  const sheet = tag('section', 'page');
  const header = tag('div', 'print-title');
  const name = tag('span', 'student-name', T('이름', 'Name', '姓名'));
  header.append(tag('b', '', 'G·MAP'), tag('strong', '', title), name);
  const meta = tag('div', 'sheet-meta');
  const time = model.duration ? T(model.duration + '분', model.duration + ' min', model.duration + ' 分钟') : '';
  const total = T(model.count + '문항', model.count + ' questions', '共 ' + model.count + ' 题');
  meta.append(tag('b', '', label), tag('span', '', [total, time].filter(Boolean).join('   ·   ')));
  const body = tag('div', 'sheet-body');
  const footer = tag('div', 'print-foot');
  footer.append(tag('b', '', 'GFIELD'), tag('span', 'folio'));
  sheet.append(header, meta, body, footer);
  ctx.stack.append(sheet);
  return body;
}

function key(ctx) {
  const { T, model } = ctx;
  const label = T('정답표', 'Answer key', '参考答案');
  const body = makePage(ctx, model.keyLabel ? label + ' · ' + model.keyLabel(T) : label);
  const answers = tag('div', 'keys');
  for (let n = 1; n <= model.count; n++) {
    const cell = tag('div', '', pad(n));
    cell.append(tag('b', '', model.key(n) || '–'));
    answers.append(cell);
  }
  body.append(answers);
  if (model.keyNote) body.append(tag('p', 'key-note', model.keyNote(T)));
}

function answerSheet(ctx) {
  const { T, model } = ctx;
  const label = T('답안지', 'Answer sheet', '答题纸');
  const written = model.answerFormat === 'written';
  let body;
  for (let n = 1; n <= model.count; n++) {
    if (written || n === 1 || (n - 1) % 25 === 0) {
      body = makePage(ctx, label);
      body.classList.add(written ? 'written-response' : 'short-responses');
    }
    const row = tag('div');
    row.append(tag('b', '', pad(n)));
    if (model.weights?.[n - 1]) {
      const points = model.weights[n - 1];
      row.append(tag('span', '', T(points + '점', points + ' pts', points + ' 分')));
    }
    if (!written) {
      if (n <= (model.choiceCount || 0)) {
        for (const letter of 'ABCDE') row.append(tag('i', '', letter));
      } else row.append(tag('span', 'answer-line'));
    }
    body.append(row);
  }
}

async function paper(ctx) {
  const { model, lang, T, math, stack } = ctx;
  const draft = tag('div', 'print-draft');
  stack.append(draft);
  await model.printSheet(draft, lang, T, math);
  if (!stack.isConnected) return;
  const items = Array.from(draft.querySelectorAll('article'));
  if (items.length !== model.count) throw Error('Incomplete paper');
  const label = model.printLabel?.(T) || T('문제지', 'Question paper', '试卷');
  let body, slot = 0;
  for (const [index, item] of items.entries()) {
    const full = item.classList.contains('long-item');
    if (full || !slot) {
      body = makePage(ctx, label);
      body.classList.add('kangaroo-print');
      if (full) body.classList.add('one-item');
    }
    item.dataset.question = index + 1;
    body.append(item);
    slot = full ? 0 : 1 - slot;
  }
  draft.remove();
  await document.fonts.ready;
  if (!stack.isConnected) return;
  // Fit diagrams and equations first. A tall item gets its own page, never a clipped half.
  for (const block of Array.from(stack.querySelectorAll('.kangaroo-print'))) {
    if (block.children.length < 2) block.classList.add('one-item');
    if (block.children.length !== 2 || !Array.from(block.children).some(tooTall)) continue;
    const extra = makePage(ctx, label);
    extra.classList.add('kangaroo-print', 'one-item');
    block.classList.add('one-item');
    extra.append(block.lastElementChild);
    block.parentNode.after(extra.parentNode);
  }
  if (items.some(tooTall)) throw Error('Question exceeds paper area');
}

function tooTall(el) {
  return el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2;
}

export async function build(ctx, mode) {
  if (mode === 'key') key(ctx);
  else if (mode === 'answers') answerSheet(ctx);
  else await paper(ctx);
  const pages = ctx.stack.querySelectorAll('.page');
  pages.forEach((page, i) => {
    page.querySelector('.folio').textContent = (i + 1) + ' / ' + pages.length;
  });
  return pages.length;
}
