// One verified source per grade band. Keep original PDF bytes in memory only.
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

export function createReader(year, form) {
  const print = window.GFIELDKangarooPaperPractice.editionFor(year, form);
  const metadata = print || papers2025[form];
  let file, pdf, regions;
  async function useFile(candidate) {
    if (!candidate || candidate.size > (metadata.bytes || 8 * 1024 * 1024)) throw Error('paper');
    const data = await candidate.arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    if (Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('') !== metadata.hash)
      throw Error('paper');
    const lib = await import('../vendor/pdfjs/pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = new URL(
      '../vendor/pdfjs/pdf.worker.min.mjs',
      import.meta.url,
    ).href;
    lib.GlobalWorkerOptions.rendererSrc = new URL(
      '../vendor/pdfjs/pdf.renderer.min.mjs',
      import.meta.url,
    ).href;
    if (!print) regions = await metadata.lessons();
    const task = lib.getDocument({
      data,
      isEvalSupported: false,
      standardFontDataUrl: new URL('../vendor/pdfjs/standard_fonts/', import.meta.url).href,
    });
    pdf = await task.promise;
    file = candidate;
  }
  async function draw(node, n, T) {
    if (!node.isConnected) return;
    node.replaceChildren();
    if (pdf) {
      const { page, crop } = print ? print.items[n - 1].source : regions[n];
      const [x, y, w, h] = crop,
        scale = 2.5;
      const current = await pdf.getPage(page);
      const viewport = current.getViewport({ scale, offsetX: -x * scale, offsetY: -y * scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(w * scale);
      canvas.height = Math.ceil(h * scale);
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', T(n + '번 원문', 'Question ' + n, '第 ' + n + ' 题原文'));
      await current.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      const pan = document.createElement('div');
      pan.className = 'question-pan';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'question-zoom';
      toggle.setAttribute('aria-label', T('원문 확대', 'Enlarge question', '放大原题'));
      toggle.setAttribute('aria-pressed', 'false');
      toggle.onclick = () => {
        const zoom = toggle.getAttribute('aria-pressed') !== 'true';
        toggle.setAttribute('aria-pressed', String(zoom));
        pan.scrollLeft = 0;
      };
      toggle.append(canvas);
      pan.append(toggle);
      node.replaceChildren(pan);
      return;
    }
    const btn = document.createElement('button');
    btn.className = 'secondary';
    btn.textContent = T('시험지 PDF 불러오기', 'Load paper PDF', '载入试卷 PDF');
    const note = document.createElement('p');
    note.setAttribute('role', 'status');
    note.textContent = T(
      '원본 PDF를 한 번 불러오면 문항별로 볼 수 있어요.',
      'Load the original PDF once to view individual questions.',
      '载入一次原卷 PDF，即可逐题查看。',
    );
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf,.pdf';
    input.hidden = true;
    btn.onclick = () => input.click();
    input.onchange = async () => {
      if (!input.files.length) return;
      btn.disabled = true;
      try {
        await useFile(input.files[0]);
        await draw(node, n, T);
      } catch (e) {
        input.value = '';
        btn.disabled = false;
        note.textContent =
          e.message === 'paper'
            ? T(
                '시험지의 연도와 학년을 확인하세요.',
                'Check the paper year and grade.',
                '请核对试卷年份与年级。',
              )
            : T('PDF를 열지 못했어요.', 'Cannot open PDF.', '无法打开 PDF。');
      }
    };
    node.append(note, btn, input);
  }
  return { draw, fileFor: (hash) => (hash === metadata.hash ? file : null) };
}
