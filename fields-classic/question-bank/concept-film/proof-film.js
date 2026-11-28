// 그림 논증 영상: proof-film.html?book=g1&id=triangle-sum
// 논증(그림·장면·주장·까닭)은 course2-proofs/<권>.js 그대로 — 그림은 진행값 k의 순수 함수라 시간 t로 바로 그린다.
// 영상이 더하는 것: 3D 종이 위 원근으로 붙인 그림 · 카메라는 그리는 동안 고정 · 장면마다 쌓이는 「따져 보기」 카드 ·
// 수학사·꿀팁 카드 · 「다른 모양으로」 저절로 보기 · 정리 카드 · 독쌤 목소리(대사 id fcf-<권>-<논증>-…)
import { figure } from "../proof-board.js?v=20261115c";
import { THREE, createStage, aimCamera, blendShot } from "./film-engine.js?v=20261128q";
import { $, makeOverlay, startFilm, clamp, seg, ease, easeOut, lerp } from "./film-kit.js?v=20261128q";
import { buildProofFilm, PROOF_BOOKS, PROOF_TAGS, CUSTOM_FILMS } from "./proof-film-script.js?v=20261128a";

const q = new URLSearchParams(location.search);
const book = PROOF_TAGS[q.get("book")] ? q.get("book") : "g1";
const { PROOFS } = await import(`../course2-proofs/${book}.js?v=${PROOF_TAGS[book]}`);
const proof = PROOFS.find((p) => p.id === q.get("id")) || PROOFS[0];
if (CUSTOM_FILMS[`${book}/${proof.id}`]) location.replace(`./${CUSTOM_FILMS[`${book}/${proof.id}`]}.html${location.search.includes("capture") ? "?capture=1" : ""}`);
const F = buildProofFilm(book, proof);
const W = proof.width || 640, H = proof.height || 440;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
document.title = `${proof.title} · 개념 영상`;
$("kick").textContent = `2과정 ${book.toUpperCase()} · ${String(proof.unit).split("·")[0].trim()}`;
$("titleText").textContent = proof.title;

// ── 겹치는 카드(시각은 시간표에서) ──
const seg0 = (kind) => F.segs.find((s) => s.kind === kind);
let html = "";
const hs = seg0("history");
if (hs) html += `<aside class="film-card film-history" data-show="${hs.t0},${hs.t1}"><div class="film-card-kicker">${esc(hs.card.kicker)}</div><div class="film-card-title">${esc(hs.card.title)}</div><div class="film-prop"><span>${esc(hs.card.body)}</span></div></aside>`;
const ts = seg0("tip");
if (ts) html += `<aside class="film-card pf-tip" data-show="${ts.t0},${ts.t1}"><div class="film-card-kicker">강의 꿀팁</div><div class="pf-tip-text">${esc(ts.tip)}</div></aside>`;
const os = seg0("outro");
html += `<aside class="film-card film-outro pf-outro" data-show="${os.t0},${os.t1 + 2}"><div class="film-card-kicker">오늘 따져 본 것</div><ol>${F.lines.map((x, i) => `<li data-in="${(os.t0 + 1.0 + i * 0.35).toFixed(2)}">${esc(x.line)}</li>`).join("")}</ol></aside>`;
$("cards").innerHTML = html;
const ledger = $("ledger");
const scenes = F.segs.filter((s) => s.kind === "scene");
ledger.innerHTML = scenes.filter((s) => s.line).map((s, j) => `<li data-i="${s.i}"><span class="n">${j + 1}</span><span class="l">${esc(s.line)}</span>${s.why ? `<span class="w"><b>까닭</b>${esc(s.why)}</span>` : ""}</li>`).join("");
const ledgerItems = [...ledger.children].map((el) => ({ el, i: Number(el.dataset.i), s: scenes.find((s) => s.i === Number(el.dataset.i)) }));

// ── 무대: 종이 크기 = 그림 비율(가로 16cm) ──
const FW = 16, FH = (FW * H) / W;
const S = createStage({ paper: { w: FW + 1.8, h: FH + 2.4 }, ppcm: 60 });
S.sheet.begin(); S.sheet.end();
const sheets = [$("figA"), $("figB")];
for (const el of sheets) { el.style.width = `${W}px`; el.style.height = `${H}px`; }

// 그림을 둘 화면 칸(창 모양마다): 세로 = 제목 아래 · 따져 보기 위, 가로 = 왼쪽 60%
function figBox() {
  const w = innerWidth, h = innerHeight, land = document.body.classList.contains("is-landscape");
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
  if (land) return { x0: 96 * u, x1: w * 0.58, y0: 170 * u, y1: h - 250 * u };
  const top = 350 * u, bottom = h - Math.max(560 * u, h * 0.4);
  return { x0: 92 * u, x1: w - 92 * u, y0: top, y1: Math.max(top + 200 * u, bottom) }; // 양옆에 종이 끝·그늘·책상이 보이게
}
// 칸에 맞는 카메라(위에서 살짝 비스듬히 · pitch 78°)
function boardShot() {
  const b = figBox(), A = S.camera.aspect, th = 2 * Math.tan(THREE.MathUtils.degToRad(S.camera.fov) / 2);
  const fw = (b.x1 - b.x0) / innerWidth, fh = (b.y1 - b.y0) / innerHeight, cx = (b.x0 + b.x1) / 2 / innerWidth, cy = (b.y0 + b.y1) / 2 / innerHeight;
  const d = Math.max(FW / (fw * th * A), FH / (fh * th)) * 1.04, vh = th * d, vw = vh * A;
  return { target: { x: (0.5 - cx) * vw, z: (0.5 - cy) * vh }, dist: d, pitch: 78, yaw: 0, fit: false };
}
const introShot = (bs) => ({ ...bs, dist: bs.dist * 0.82, pitch: 34, yaw: -26 });
function shotAt(t) {
  const bs = boardShot();
  if (t < 0.4) return introShot(bs);
  if (t < 4.6) return { ...blendShot(introShot(bs), bs, ease(seg(t, 0.4, 4.6))), fit: false };
  if (t > os.t0) return { ...blendShot(bs, { ...bs, yaw: -10, pitch: 66, dist: bs.dist * 1.04 }, ease(seg(t, os.t0, os.t1 + 2))), fit: false };
  return bs;
}

// ── 그림: 종이 위 네 귀퉁이를 화면에 비춰 원근 행렬로 붙인다 ──
const corner = new THREE.Vector3();
function project(x, z) { corner.set(x, 0.004, z).project(S.camera); return [(corner.x * 0.5 + 0.5) * innerWidth, (-corner.y * 0.5 + 0.5) * innerHeight]; }
function homography(dst) {
  const src = [[0, 0], [W, 0], [W, H], [0, H]], A = [], b = [];
  for (let i = 0; i < 4; i += 1) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  for (let c = 0; c < 8; c += 1) { // 가우스 소거
    let p = c; for (let r = c + 1; r < 8; r += 1) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < 8; r += 1) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k += 1) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; }
  }
  const h = b.map((v, i) => v / A[i][i]);
  return `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`;
}
const drawn = [{ key: "" }, { key: "" }];
function paint(el, slot, k, seed, opacity) {
  el.style.opacity = String(opacity);
  if (opacity <= 0) return;
  const key = `${k.toFixed(3)}|${seed}`;
  if (drawn[slot].key === key) return;
  drawn[slot].key = key;
  const f = figure();
  proof.draw(f, k, proof.params(seed));
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${f.svg()}</svg>`;
}
const N = proof.scenes.length;
function figureAt(t) {
  const sc = scenes.find((s) => t >= s.t0 && t < s.t1);
  let k = 0;
  if (sc) k = sc.i + clamp((t - sc.t0 - 0.3) / sc.anim);
  else if (scenes.length && t >= scenes[scenes.length - 1].t1) k = N;
  const vs = seg0("vary");
  if (vs && t >= vs.t0 && t < vs.t1 + 0.6) { // 다른 모양으로: 3가지를 차례로 겹쳐 바꾼다
    const per = (vs.t1 - vs.t0) / 3, j = clamp(Math.floor((t - vs.t0) / per), 0, 2), fade = ease(seg(t - vs.t0 - j * per, 0, 0.6));
    if (t < vs.t1) { paint(sheets[0], 0, N, j + 1, fade); paint(sheets[1], 1, N, j, 1 - fade); }
    else { const back = ease(seg(t, vs.t1, vs.t1 + 0.6)); paint(sheets[0], 0, N, 0, back); paint(sheets[1], 1, N, 3, 1 - back); } // 끝나면 처음 모양으로
    const pill = $("vary");
    pill.textContent = `${proof.vary} · ${j + 1} / 3`;
    pill.style.opacity = String(easeOut(seg(t, vs.t0, vs.t0 + 0.5)) * (1 - ease(seg(t, vs.t1 - 0.4, vs.t1))));
    return;
  }
  $("vary").style.opacity = "0";
  paint(sheets[0], 0, k, 0, 1);
  paint(sheets[1], 1, k, 0, 0);
}
function placeSheets() {
  const m = homography([project(-FW / 2, -FH / 2), project(FW / 2, -FH / 2), project(FW / 2, FH / 2), project(-FW / 2, FH / 2)]);
  for (const el of sheets) el.style.transform = m;
  const tl = project(-FW / 2, -FH / 2), tr = project(FW / 2, -FH / 2);
  const pill = $("vary"); pill.style.left = `${(tl[0] + tr[0]) / 2}px`; pill.style.top = `${Math.max(tl[1], tr[1]) - 54}px`;
}

// ── 따져 보기 칸: 그림 아래(세로) · 오른쪽(가로), 자막 위까지 ──
function placeLedger() {
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
  const land = document.body.classList.contains("is-landscape"), b = figBox(), sub = $("subText").getBoundingClientRect();
  const bottom = innerHeight - (sub.height > 0 ? sub.top - 14 : innerHeight - 200 * u);
  if (land) Object.assign(ledger.style, { left: `${innerWidth * 0.62}px`, right: `${70 * u}px`, top: `${120 * u}px`, bottom: `${Math.max(bottom, 210 * u)}px` });
  else {
    const figBottom = Math.max(project(-FW / 2, FH / 2)[1], project(FW / 2, FH / 2)[1]);
    Object.assign(ledger.style, { left: `${40 * u}px`, right: `${40 * u}px`, top: `${figBottom + 16 * u}px`, bottom: `${Math.max(bottom, 230 * u)}px` });
  }
}
function ledgerAt(t, cardVis) {
  const sc = scenes.find((s) => t >= s.t0 && t < s.t1), inScenes = scenes.length && t >= scenes[0].t0 && t < scenes[scenes.length - 1].t1 + 0.6;
  ledger.style.opacity = String(inScenes ? 1 - cardVis : 0);
  for (const it of ledgerItems) {
    const k = easeOut(seg(t, it.s.t0 + 0.5, it.s.t0 + 1.1));
    it.el.style.display = k > 0 ? "" : "none";
    it.el.style.opacity = String(k);
    it.el.style.transform = `translateX(${(1 - k) * 60}px)`;
    it.el.classList.toggle("is-now", sc && sc.i === it.i);
    const w = it.el.querySelector(".w");
    if (w) w.style.opacity = String(easeOut(seg(t, it.s.t0 + 1.3, it.s.t0 + 1.9)));
  }
  // 칸에 다 들어가는 카드만(새 것부터 거꾸로 세어) — 반쯤 잘린 카드를 두지 않는다
  let room = ledger.clientHeight;
  const gap = parseFloat(getComputedStyle(ledger).rowGap) || 0;
  for (const it of [...ledgerItems].reverse()) {
    if (it.el.style.display === "none") continue;
    const h = it.el.offsetHeight + gap;
    if (h > room) it.el.style.display = "none"; else room -= h;
  }
}

const overlay = makeOverlay(F.cues);
function render(t) {
  aimCamera(S.camera, shotAt(t));
  S.renderer.render(S.scene, S.camera);
  placeSheets();
  figureAt(t);
  overlay.update(t);
  placeLedger();
  ledgerAt(t, overlay.cardVis);
}
startFilm({ cues: F.cues, duration: F.duration, render });
