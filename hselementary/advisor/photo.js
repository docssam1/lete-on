/* 질문하기: 사진(또는 글)으로 문제은행 문항 찾기. 세 단계 화면: 1 찍기/앨범 → 2 문제 영역 고르기 → 3 비슷한 문제 결과.
   사진은 브라우저 안에서 잘라 압축한 뒤, 설정된 읽기 서버(photo-api)에만 보낸다. 저장하지 않는다.
   읽기 서버가 설정되지 않았거나 실패하면 "문제 글 직접 입력"으로 같은 검색을 쓴다. */
(function (root) {
  'use strict';
  const CFG = root.ADVISOR_PHOTO || { endpoint: '', anonKey: '' };
  const $ = id => document.getElementById(id);
  const HANDLE = 28;                                   // 모서리 손잡이 반경(px, 캔버스 기준)
  let dlg, state = { bitmap: null, sel: null, scale: 1 };

  const X_ICON = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const CAM_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 8h3l1.6-2.2h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  const IMG_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/></svg>';
  const ROT_ICON = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/></svg>';

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'photo-sheet'; dlg.dataset.step = 'pick';
    dlg.innerHTML = `
      <header class="ps-head"><button type="button" class="ps-icon" id="psClose" aria-label="닫기">${X_ICON}</button>
        <button type="button" class="ps-icon ps-retake" id="psRetake" aria-label="다른 사진 고르기" hidden>${CAM_ICON}</button>
        <span class="ps-spacer"></span>
        <button type="button" class="ps-icon" id="psRotate" aria-label="사진 돌리기" hidden>${ROT_ICON}</button></header>

      <section class="ps-step" data-for="pick">
        <p class="ps-hint">풀고 있는 문제를 찍어주세요.</p>
        <div class="ps-pickbtns">
          <label class="ps-big ps-big-main">${CAM_ICON}<span>사진 찍기</span><input id="psCamera" type="file" accept="image/*" capture="environment" hidden></label>
          <label class="ps-big">${IMG_ICON}<span>앨범에서 고르기</span><input id="psFile" type="file" accept="image/*" hidden></label>
        </div>
        <p class="ps-tip">문제 하나만 보이게 찍어 주세요. 이름이나 필기는 가리거나 잘라내세요.<br>사진은 저장되지 않고, 문제 글자만 읽어요.</p>
        <button type="button" class="ps-link" id="psToText">사진이 안 되면 문제 글을 직접 입력하기</button>
      </section>

      <section class="ps-step" data-for="crop" hidden>
        <div class="ps-stage"><canvas id="psCanvas" aria-label="사진에서 문제 부분 고르기"></canvas></div>
        <p class="ps-tip ps-center">네 모서리나 안쪽을 끌어서 문제 한 개만 감싸 주세요.</p>
        <button type="button" class="ps-ask" id="psFind">질문하기</button>
      </section>

      <section class="ps-step" data-for="text" hidden>
        <label class="ps-hint" for="psTyped">문제 글을 입력해 주세요</label>
        <textarea id="psTyped" rows="5" placeholder="예) 수직선 위에 1/7과 5/8가 대응되는 곳에 점을 찍은 뒤, 이 두 점 사이에 2개의 점을 더 찍어서 …"></textarea>
        <button type="button" class="ps-ask" id="psTypedFind">글로 찾기</button>
      </section>

      <section class="ps-step ps-results" data-for="result" hidden>
        <div class="ps-tabs" role="tablist"><span class="is-on" role="tab" aria-selected="true">풀이 검색</span></div>
        <p class="ps-count" id="psCount"></p>
        <div class="ps-list" id="psList"></div>
      </section>

      <p class="ps-status" id="psStatus" role="status" aria-live="polite"></p>`;
    document.body.append(dlg);
    $('psClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    const onFile = e => { const f = e.target.files && e.target.files[0]; if (f) loadFile(f); e.target.value = ''; };
    $('psFile').addEventListener('change', onFile); $('psCamera').addEventListener('change', onFile);
    $('psRetake').addEventListener('click', () => step('pick'));
    $('psRotate').addEventListener('click', rotate);
    $('psToText').addEventListener('click', () => step('text'));
    $('psFind').addEventListener('click', readPhoto);
    $('psTypedFind').addEventListener('click', () => { const t = $('psTyped').value.trim(); if (t) search(t); else status('문제 글을 먼저 입력해 주세요.'); });
    bindCrop();
  }

  const status = msg => { $('psStatus').textContent = msg || ''; };
  function step(name) {
    dlg.dataset.step = name;
    dlg.querySelectorAll('.ps-step').forEach(s => { s.hidden = s.dataset.for !== name; });
    $('psRetake').hidden = name === 'pick'; $('psRotate').hidden = name !== 'crop';
    status('');
  }

  async function loadFile(file) {
    status('');
    try { state.bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch { status('사진을 열 수 없어요. 다른 사진으로 다시 해 주세요.'); return; }
    step('crop'); layoutCanvas(true);
  }

  function layoutCanvas(reset) {
    const canvas = $('psCanvas'), b = state.bitmap;
    const maxW = Math.min(560, Math.max(240, dlg.clientWidth - 32)), maxH = Math.max(240, Math.min(560, window.innerHeight - 260));
    state.scale = Math.min(1, maxW / b.width, maxH / b.height);
    canvas.width = Math.round(b.width * state.scale); canvas.height = Math.round(b.height * state.scale);
    if (reset) { const px = canvas.width * .06, py = canvas.height * .06; state.sel = { x: px, y: py, w: canvas.width - 2 * px, h: canvas.height - 2 * py }; }
    draw();
  }

  /* 사진을 시계 방향으로 90도 돌린다 */
  async function rotate() {
    const b = state.bitmap, cv = document.createElement('canvas'); cv.width = b.height; cv.height = b.width;
    const g = cv.getContext('2d'); g.translate(cv.width, 0); g.rotate(Math.PI / 2); g.drawImage(b, 0, 0);
    state.bitmap = await createImageBitmap(cv); layoutCanvas(true);
  }

  function draw() {
    const c = $('psCanvas'), g = c.getContext('2d'), s = state.sel;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(state.bitmap, 0, 0, c.width, c.height);
    g.fillStyle = 'rgba(0,0,0,.58)';
    g.fillRect(0, 0, c.width, s.y); g.fillRect(0, s.y + s.h, c.width, c.height - s.y - s.h);
    g.fillRect(0, s.y, s.x, s.h); g.fillRect(s.x + s.w, s.y, c.width - s.x - s.w, s.h);
    g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    const L = Math.min(26, s.w / 3, s.h / 3), x0 = s.x, y0 = s.y, x1 = s.x + s.w, y1 = s.y + s.h;
    g.beginPath();
    g.moveTo(x0, y0 + L); g.lineTo(x0, y0); g.lineTo(x0 + L, y0);
    g.moveTo(x1 - L, y0); g.lineTo(x1, y0); g.lineTo(x1, y0 + L);
    g.moveTo(x1, y1 - L); g.lineTo(x1, y1); g.lineTo(x1 - L, y1);
    g.moveTo(x0 + L, y1); g.lineTo(x0, y1); g.lineTo(x0, y1 - L);
    g.stroke();
  }

  /* 모서리를 끌면 크기 조절, 안쪽을 끌면 이동, 바깥에서 시작하면 새로 그리기 */
  function bindCrop() {
    const c = $('psCanvas'); let mode = null, start = null, orig = null;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const pos = e => { const r = c.getBoundingClientRect(); return { x: clamp((e.clientX - r.left) * c.width / r.width, 0, c.width), y: clamp((e.clientY - r.top) * c.height / r.height, 0, c.height) }; };
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', e => {
      const p = pos(e), s = state.sel; start = p; orig = { ...s };
      const near = (x, y) => Math.hypot(p.x - x, p.y - y) <= HANDLE;
      if (near(s.x, s.y)) mode = 'nw'; else if (near(s.x + s.w, s.y)) mode = 'ne';
      else if (near(s.x, s.y + s.h)) mode = 'sw'; else if (near(s.x + s.w, s.y + s.h)) mode = 'se';
      else if (p.x > s.x && p.x < s.x + s.w && p.y > s.y && p.y < s.y + s.h) mode = 'move';
      else mode = 'new';
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', e => {
      if (!mode) return; const p = pos(e), min = 24;
      if (mode === 'new') state.sel = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.max(min, Math.abs(p.x - start.x)), h: Math.max(min, Math.abs(p.y - start.y)) };
      else if (mode === 'move') state.sel = { ...orig, x: clamp(orig.x + p.x - start.x, 0, c.width - orig.w), y: clamp(orig.y + p.y - start.y, 0, c.height - orig.h) };
      else {
        let x0 = orig.x, y0 = orig.y, x1 = orig.x + orig.w, y1 = orig.y + orig.h;
        if (mode.includes('w')) x0 = clamp(p.x, 0, x1 - min); if (mode.includes('e')) x1 = clamp(p.x, x0 + min, c.width);
        if (mode.includes('n')) y0 = clamp(p.y, 0, y1 - min); if (mode.includes('s')) y1 = clamp(p.y, y0 + min, c.height);
        state.sel = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      }
      draw();
    });
    const end = () => { mode = null; };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  }

  /* 고른 부분만 잘라 긴 변 1400px 이하 JPEG 로 줄인다 */
  function cropData() {
    const s = state.sel, k = 1 / state.scale, sw = Math.max(8, Math.round(s.w * k)), sh = Math.max(8, Math.round(s.h * k));
    const out = Math.min(1, 1400 / Math.max(sw, sh)), cv = document.createElement('canvas');
    cv.width = Math.round(sw * out); cv.height = Math.round(sh * out);
    cv.getContext('2d').drawImage(state.bitmap, Math.round(s.x * k), Math.round(s.y * k), sw, sh, 0, 0, cv.width, cv.height);
    return cv.toDataURL('image/jpeg', .85);
  }

  async function readPhoto() {
    if (!state.bitmap) return;
    if (!CFG.endpoint) { step('text'); status('사진 읽기는 아직 연결 전이에요. 문제 글을 직접 입력해 찾아보세요.'); return; }
    status('사진에서 문제를 읽는 중…'); $('psFind').disabled = true;
    try {
      const res = await fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.anonKey || '', Authorization: `Bearer ${CFG.anonKey || ''}` }, body: JSON.stringify({ image: cropData() }) });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) { status('오늘 사진 질문 횟수를 모두 썼어요. 글로 찾거나 내일 다시 해 주세요.'); return; }
      if (!res.ok || typeof data.text !== 'string') throw new Error(data.error || String(res.status));
      if (!data.text.trim()) { status('사진에서 문제를 읽지 못했어요. 문제 부분만 다시 골라 보세요.'); return; }
      $('psTyped').value = data.text.trim();
      await search(data.text);
    } catch { step('text'); status('사진을 읽지 못했어요. 문제 글을 직접 입력해 찾아보세요.'); }
    finally { $('psFind').disabled = false; }
  }

  const clip = t => { const s = String(t || '').replace(/\s+/g, ' ').trim(); return s.length > 150 ? s.slice(0, 150) + '…' : s; };

  async function search(text) {
    status('문제은행에서 찾는 중…');
    const app = root.AdvisorApp;
    if (!app) { status('문제은행이 아직 준비되지 않았어요.'); return; }
    let found = [];
    try { found = await app.find(text); } catch { status('문제은행을 불러오지 못했어요. 잠시 뒤 다시 해 주세요.'); return; }
    if (!found.length) { step('text'); status('문제은행에서 같은 문제를 찾지 못했어요. 문제 글을 조금 더 자세히 입력해 보세요.'); return; }
    step('result');
    $('psCount').textContent = `${found.length}개의 유사 문제가 검색되었어요`;
    const list = $('psList'); list.replaceChildren();
    found.forEach(f => {
      const pct = Math.round(f.score * 100), same = pct >= 80;
      const card = document.createElement('article'); card.className = 'ps-card';
      card.innerHTML = '<p class="ps-q"></p><div class="ps-meta"><span class="ps-kind"></span><i class="ps-pct"></i></div><p class="ps-where"></p><button type="button" class="ps-open">검증된 풀이 보기</button>';
      card.querySelector('.ps-q').textContent = clip(f.text) || f.title;
      card.querySelector('.ps-kind').textContent = same ? '같은 문제' : '비슷한 문제';
      card.querySelector('.ps-kind').classList.toggle('is-same', same);
      card.querySelector('.ps-pct').textContent = `유사도 ${pct}%`;
      card.querySelector('.ps-where').textContent = `${f.title} · ${f.where}`;
      card.querySelector('.ps-open').addEventListener('click', () => { dlg.close(); app.open(f.id, f.book); });
      list.append(card);
    });
  }

  function open() {
    if (!dlg) build();
    state.bitmap = null; $('psTyped').value = ''; $('psList').replaceChildren(); step('pick');
    dlg.showModal();
  }

  document.addEventListener('click', e => { if (e.target.closest('[data-ask-photo]')) open(); });
  root.AdvisorPhoto = { open };
})(window);
