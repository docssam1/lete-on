/* 질문하기: 사진(또는 글)으로 문제은행 문항 찾기.
   사진은 브라우저 안에서 잘라 압축한 뒤, 설정된 읽기 서버(photo-api)에만 보낸다. 저장하지 않는다.
   읽기 서버가 설정되지 않았거나 실패하면 "문제 글 직접 입력"으로 같은 검색을 쓴다. */
(function (root) {
  'use strict';
  const CFG = root.ADVISOR_PHOTO || { endpoint: '', anonKey: '' };
  const $ = id => document.getElementById(id);
  let dlg, state = { bitmap: null, sel: null, scale: 1 };

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'photo-sheet';
    dlg.innerHTML = `
      <div class="ps-head"><b>사진으로 문제 찾기</b><button type="button" class="ps-x" id="psClose">닫기</button></div>
      <div class="ps-body">
        <div class="ps-pick">
          <label class="ps-btn ps-btn-main">사진 찍기 · 앨범에서 고르기<input id="psFile" type="file" accept="image/*" hidden></label>
          <p class="ps-tip">문제 하나만 보이게 찍어 주세요. 이름이나 필기는 가리거나 잘라내세요.<br>사진은 저장되지 않고, 문제 글자만 읽어요.</p>
        </div>
        <div class="ps-crop" hidden>
          <canvas id="psCanvas" aria-label="사진에서 문제 부분 고르기"></canvas>
          <p class="ps-tip">문제 부분을 드래그해서 골라 주세요.</p>
          <div class="ps-row"><button type="button" class="ps-btn" id="psRetake">다시 고르기</button><button type="button" class="ps-btn ps-btn-main" id="psFind">이 부분으로 문제 찾기</button></div>
        </div>
        <div class="ps-text">
          <label for="psTyped">사진이 안 읽히면 문제 글을 직접 입력해 보세요</label>
          <textarea id="psTyped" rows="3" placeholder="예) 다음 그림에서 각 ㉠의 각도를 구하세요."></textarea>
          <button type="button" class="ps-btn" id="psTypedFind">글로 찾기</button>
        </div>
        <p class="ps-status" id="psStatus" role="status" aria-live="polite"></p>
        <div class="ps-result" id="psResult"></div>
      </div>`;
    document.body.append(dlg);
    $('psClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    $('psFile').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) loadFile(f); e.target.value = ''; });
    $('psRetake').addEventListener('click', () => { $('psFile').click(); });
    $('psFind').addEventListener('click', readPhoto);
    $('psTypedFind').addEventListener('click', () => { const t = $('psTyped').value.trim(); if (t) search(t); else status('문제 글을 먼저 입력해 주세요.'); });
    bindCrop();
  }

  const status = msg => { $('psStatus').textContent = msg || ''; };

  async function loadFile(file) {
    status(''); $('psResult').replaceChildren();
    try {
      state.bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch { status('사진을 열 수 없어요. 다른 사진으로 다시 해 주세요.'); return; }
    document.querySelector('.ps-pick').hidden = true; document.querySelector('.ps-crop').hidden = false;
    const canvas = $('psCanvas'), maxW = Math.min(560, dlg.clientWidth - 40 || 520);
    state.scale = Math.min(1, maxW / state.bitmap.width);
    canvas.width = Math.round(state.bitmap.width * state.scale); canvas.height = Math.round(state.bitmap.height * state.scale);
    state.sel = { x: 0, y: 0, w: canvas.width, h: canvas.height };
    draw();
  }

  function draw() {
    const c = $('psCanvas'), g = c.getContext('2d'), s = state.sel;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(state.bitmap, 0, 0, c.width, c.height);
    g.fillStyle = 'rgba(15,23,42,.45)';
    g.fillRect(0, 0, c.width, s.y); g.fillRect(0, s.y + s.h, c.width, c.height - s.y - s.h);
    g.fillRect(0, s.y, s.x, s.h); g.fillRect(s.x + s.w, s.y, c.width - s.x - s.w, s.h);
    g.strokeStyle = '#2456c4'; g.lineWidth = 3; g.strokeRect(s.x + 1.5, s.y + 1.5, s.w - 3, s.h - 3);
  }

  function bindCrop() {
    const c = $('psCanvas'); let start = null;
    const pos = e => { const r = c.getBoundingClientRect(); return { x: Math.max(0, Math.min(c.width, (e.clientX - r.left) * c.width / r.width)), y: Math.max(0, Math.min(c.height, (e.clientY - r.top) * c.height / r.height)) }; };
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', e => { start = pos(e); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', e => {
      if (!start) return; const p = pos(e);
      state.sel = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.max(8, Math.abs(p.x - start.x)), h: Math.max(8, Math.abs(p.y - start.y)) };
      draw();
    });
    const end = () => { start = null; };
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
    if (!CFG.endpoint) { status('사진 읽기는 아직 연결 전이에요. 아래 칸에 문제 글을 직접 입력해 찾아보세요.'); return; }
    status('사진에서 문제를 읽는 중…'); $('psFind').disabled = true;
    try {
      const res = await fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.anonKey || '', Authorization: `Bearer ${CFG.anonKey || ''}` }, body: JSON.stringify({ image: cropData() }) });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) { status('오늘 사진 질문 횟수를 모두 썼어요. 글로 찾거나 내일 다시 해 주세요.'); return; }
      if (!res.ok || typeof data.text !== 'string') throw new Error(data.error || String(res.status));
      if (!data.text.trim()) { status('사진에서 문제를 읽지 못했어요. 문제 부분만 다시 골라 보세요.'); return; }
      $('psTyped').value = data.text.trim();
      search(data.text);
    } catch { status('사진을 읽지 못했어요. 문제 글을 직접 입력해 찾아보세요.'); }
    finally { $('psFind').disabled = false; }
  }

  async function search(text) {
    status('문제은행에서 찾는 중…'); $('psResult').replaceChildren();
    const app = root.AdvisorApp;
    if (!app) { status('문제은행이 아직 준비되지 않았어요.'); return; }
    let found = [];
    try { found = await app.find(text); } catch { status('문제은행을 불러오지 못했어요. 잠시 뒤 다시 해 주세요.'); return; }
    if (!found.length) { status('문제은행에서 같은 문제를 찾지 못했어요. 문제 글을 조금 더 자세히 입력해 보세요.'); return; }
    status('비슷한 문제를 찾았어요. 맞는 문제를 눌러 주세요.');
    const list = document.createElement('div'); list.className = 'ps-list';
    found.forEach(f => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ps-item';
      b.innerHTML = '<b></b><span></span><i></i>';
      b.querySelector('b').textContent = f.title; b.querySelector('span').textContent = f.where; b.querySelector('i').textContent = `${Math.round(f.score * 100)}% 일치`;
      b.addEventListener('click', () => { dlg.close(); app.open(f.id, f.book); });
      list.append(b);
    });
    $('psResult').append(list);
  }

  function open() {
    if (!dlg) build();
    document.querySelector('.ps-pick').hidden = false; document.querySelector('.ps-crop').hidden = true;
    status(''); $('psResult').replaceChildren(); state.bitmap = null;
    dlg.showModal();
  }

  document.addEventListener('click', e => { if (e.target.closest('[data-ask-photo]')) open(); });
  root.AdvisorPhoto = { open };
})(window);
