// The original hashes identify the exact editions used for the board coordinates.
export const papers2025 = {
  '3-4': {
    grade: 3,
    hash: '62f678dbc9b63386d1efee468bcc925d0896d764b10d2795985c70530885a9c8',
    async lessons() {
      await import('./kangaroo-2025-g34-board.js?v=1');
      return window.GFIELDKangaroo2025Grade34Board;
    },
  },
  '5-6': {
    grade: 5,
    hash: '625066db7206d2c5558dc6634e3c537df09c44d1da9a26150c17f1f73744bac7',
    async lessons() {
      await import('./kangaroo-2025-g56-board.js?v=1');
      return window.GFIELDKangaroo2025Grade56Board;
    },
  },
  '7-8': {
    grade: 7,
    hash: '18dcf8795cbc19c064b1d94a53266c6e02894306bad695e0b5a7621676963121',
    async lessons() {
      await import('./kangaroo-2025-g78-board.js?v=1');
      return window.GFIELDKangaroo2025Grade78Board;
    },
  },
  '9-10': {
    grade: 9,
    hash: '6471a57c14c57bf9855b9470f76be35f57efcec179dfa0e877290d0960555201',
    async lessons() {
      await import('./kangaroo-2025-g910-board.js?v=1');
      return window.GFIELDKangaroo2025Grade910Board;
    },
  },
  '11-12': {
    grade: 11,
    hash: 'c2faa3b7f6312bb8c941272f18b343bd5df053767e65703b5ddc621fbbbcdeba',
    async lessons() {
      await import('./kangaroo-2025-g1112-board.js?v=2');
      return window.GFIELDKangaroo2025Grade1112Board;
    },
  },
};

// Each bitmap uses the same PDF coordinates as its lesson. Only focus rectangles
// extending outside the question (including page turns) need their own bitmap.
function imageURL(year, form, n, suffix = '') {
  return new URL(`../assets/kangaroo/${year}-g${form.replace('-', '')}/${n}${suffix}.webp`, import.meta.url).href;
}

export function boardImage(year, form, n, step, lesson) {
  const current = lesson.steps[step];
  const [x, y, w, h] = lesson.crop;
  const region = current?.crop || lesson.crop;
  const [a, b, c, d] = region;
  if (current?.page || a < x || b < y || a + c > x + w || b + d > y + h) {
    return { src: imageURL(year, form, n, '-s' + (step + 1)), region };
  }
  return { src: imageURL(year, form, n), region: lesson.crop };
}

export async function edition(year, form) {
  if (year === 2023 && form === '7-8') return (await import('./kangaroo-2023-g78-questions.js')).default;
  if (year === 2025 && Object.hasOwn(papers2025, form))
    return (await import(`./kangaroo-2025-g${form.replace('-', '')}-questions.js`)).default;
  return [];
}

// Present the publisher's corrections only at the affected question. Never
// show the key from the post-exam scoring note during a sitting.
function erratum(year, form, n, lang, index) {
  const grade = Number(form.split('-')[0]);
  const note = window.GFIELDKangarooPaperLibrary.paperFor(grade, year)?.printEditionNote;
  if (!note || ![...note.text.ko.matchAll(/(\d+)번/g)].some(m => Number(m[1]) === n)) return '';
  if (year === 2026 && form === '9-10' && n === 4)
    return ['2026년을 포함하여 세세요.', 'Include the year 2026 in your count.', '计算时须包括2026年。'][index];
  return note.text[lang] + (note.options ? ' ' + note.options : '');
}

export function question(year, form, n, row, lang) {
  const langIndex = ['ko', 'en', 'zh-Hans'].indexOf(lang);
  const original = [imageURL(year, form, n)];
  // The choices for this question are isolated at the top of the next page.
  if (year === 2019 && form === '9-10' && n === 30) original.push(imageURL(year, form, n, '-s3'));
  const pictures = row && !row.original
    ? (row.images || []).map(part => imageURL(year, form, n, '-' + part))
    : original;
  const choices = Array.isArray(row?.choices?.[0]) ? row.choices[langIndex] : row?.choices;
  return { n, text: row?.text[langIndex], choices, pictures, original, note: erratum(year, form, n, lang, langIndex) };
}

function image(src, label) {
  const img = new Image();
  img.alt = label;
  img.src = src;
  return img;
}

function zoomable(pictures, label, T) {
  const pan = document.createElement('div');
  pan.className = 'question-pan';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'question-zoom';
  button.setAttribute('aria-label', label + ' · ' + T('확대 및 축소', 'Toggle zoom', '缩放'));
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => {
    const zoom = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(zoom));
    if (!zoom) pan.scrollLeft = 0;
  };
  for (const url of pictures) {
    const img = image(url, label);
    img.onerror = () => {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = T('문제 다시 불러오기', 'Retry question', '重新载入试题');
      retry.onclick = () => pan.replaceWith(zoomable(pictures, label, T));
      pan.replaceChildren(retry);
    };
    button.append(img);
  }
  pan.append(button);
  return pan;
}

export async function showQuestion(node, year, form, n, lang, T, math, setChoices) {
  const rows = await edition(year, form);
  if (!node.isConnected) return;
  const q = question(year, form, n, rows[n - 1], lang);
  const label = T(n + '번 기출문제', 'Question ' + n, '第' + n + '题');
  const box = document.createElement('div');
  box.className = 'source-file';
  if (q.text) {
    const stem = document.createElement('p');
    stem.innerHTML = math(q.text);
    box.append(stem);
  }
  if (q.pictures.length) box.append(zoomable(q.pictures, label, T));
  if (q.pictures !== q.original) {
    const original = document.createElement('details');
    const toggle = document.createElement('summary');
    toggle.textContent = T('원문 보기', 'Original question', '查看原题');
    original.append(toggle);
    original.addEventListener('toggle', () => {
      if (original.open && !original.querySelector('.question-pan'))
        original.append(zoomable(q.original, label, T));
    });
    box.append(original);
  }
  if (q.note) {
    const note = document.createElement('small');
    note.innerHTML = math(q.note);
    box.append(note);
  }
  node.replaceChildren(box);
  setChoices(q.choices);
}

export async function printQuestions(node, year, form, count, lang, T, math) {
  const rows = await edition(year, form);
  const pages = document.createDocumentFragment();
  const images = [];
  const total = Math.ceil(count / 2);
  for (let page = 1; page <= total; page++) {
    const section = document.createElement('section');
    section.className = 'page';
    section.innerHTML = '<div class="print-title"><b>G·MAP</b>' + year + ' Math Kangaroo · ' + form +
      '<span>' + T('이름', 'Name', '姓名') + ' ______________</span></div>' +
      '<div class="kangaroo-print"></div><div class="print-foot">GFIELD<span>' + page + ' / ' + total + '</span></div>';
    for (const n of [page * 2 - 1, page * 2]) {
      if (n > count) break;
      const q = question(year, form, n, rows[n - 1], lang);
      const item = document.createElement('article');
      item.innerHTML = '<div><b>' + String(n).padStart(2, '0') + '</b> ' + (q.text ? math(q.text) : '') + '</div>';
      for (const src of q.pictures) {
        const img = image(src, String(n));
        images.push(img);
        item.append(img);
      }
      if (q.choices && q.pictures !== q.original) {
        const options = document.createElement('div');
        options.className = 'print-opts';
        options.innerHTML = q.choices.map((v, i) => '<span>(' + 'ABCDE'[i] + ') ' + math(v) + '</span>').join('');
        item.append(options);
      }
      if (q.note) {
        const note = document.createElement('small');
        note.innerHTML = math(q.note);
        item.append(note);
      }
      section.querySelector('.kangaroo-print').append(item);
    }
    pages.append(section);
  }
  await Promise.all(images.map(img => img.decode()));
  node.replaceChildren(pages);
  await document.fonts.ready;
  window.print();
}
