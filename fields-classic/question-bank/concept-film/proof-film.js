// 그림 논증 영상: proof-film.html?book=g1&id=triangle-sum
// 논증(그림·장면·주장·이유)은 course2-proofs/<권>.js 그대로 — 그림은 진행값 k의 순수 함수라 시간 t로 바로 그린다.
// 영상이 더하는 것: 3D 종이 위 원근으로 붙인 그림 · 카메라는 그리는 동안 고정 · 장면마다 쌓이는 「따져 보기」 카드 ·
// 수학사·꿀팁 카드 · 「다른 모양으로」 저절로 보기 · 정리 카드 · 독쌤 목소리(대사 id fcf-<권>-<논증>-…)
import { figure, mixParams } from "../proof-board.js?v=20261208g";
import { THREE, createStage, aimCamera, blendShot } from "./film-engine.js?v=20261128u";
import { createFigure3D } from "./figure3d.js?v=20261128y";
import { symHtml, symPlain } from "../geo-notation.js?v=20261208c";
import { $, makeOverlay, startFilm, clamp, seg, ease, easeOut, lerp } from "./film-kit.js?v=20261208c";
import { buildProofFilm, PROOF_BOOKS, PROOF_TAGS, CUSTOM_FILMS } from "./proof-film-script.js?v=20261208p";

const q = new URLSearchParams(location.search);
const book = PROOF_TAGS[q.get("book")] ? q.get("book") : "g1";
const { PROOFS } = await import(`../course2-proofs/${book}.js?v=${PROOF_TAGS[book]}`);
const proof = PROOFS.find((p) => p.id === q.get("id")) || PROOFS[0];
if (CUSTOM_FILMS[`${book}/${proof.id}`]) location.replace(`./${CUSTOM_FILMS[`${book}/${proof.id}`]}.html${location.search.includes("capture") ? "?capture=1" : ""}`);
const F = buildProofFilm(book, proof);
const W = proof.width || 640, H = proof.height || 440;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
document.title = `${proof.title} · 개념 영상`;
if (book === "gp") $("kick2").textContent = "그림으로 확인해요";
$("kick").textContent = `${book === "gp" ? "지오메트리 Plus" : book === "c4g" ? "4과정" : book === "c3" || book === "c3a" ? "3과정" : `2과정 ${book.toUpperCase()}`} · ${String(proof.unit).split("·")[0].trim()}`;
$("titleText").textContent = symPlain(proof.title);

// ── 겹치는 카드(시각은 시간표에서) ──
const seg0 = (kind) => F.segs.find((s) => s.kind === kind);
let html = "";
const hs = seg0("history");
if (hs) html += `<aside class="film-card film-history" data-show="${hs.t0},${hs.t1}"><div class="film-card-kicker">${esc(hs.card.kicker)}</div><div class="film-card-title">${esc(hs.card.title)}</div><div class="film-prop"><span>${esc(hs.card.body)}</span></div></aside>`;
const ts = seg0("tip");
if (ts) html += `<aside class="film-card pf-tip" data-show="${ts.t0},${ts.t1}"><div class="film-card-kicker">강의 꿀팁</div><div class="pf-tip-text">${esc(ts.tip)}</div></aside>`;
const os = seg0("outro");
html += `<aside class="film-card film-outro pf-outro" data-show="${os.t0},${os.t1 + 2}"><div class="film-card-kicker">오늘 따져 본 것</div><ol>${F.lines.map((x, i) => `<li data-in="${(os.t0 + 1.0 + i * 0.35).toFixed(2)}">${symHtml(esc(x.line))}</li>`).join("")}</ol></aside>`;
$("cards").innerHTML = html;
const ledger = $("ledger");
const scenes = F.segs.filter((s) => s.kind === "scene");
ledger.innerHTML = scenes.filter((s) => s.line).map((s, j) => `<li data-i="${s.i}"><span class="n">${j + 1}</span><span class="l">${symHtml(esc(s.line))}</span>${s.why ? `<span class="w"><b>이유</b>${symHtml(esc(s.why))}</span>` : ""}</li>`).join("");
const ledgerItems = [...ledger.children].map((el) => ({ el, i: Number(el.dataset.i), s: scenes.find((s) => s.i === Number(el.dataset.i)) }));

// ── 무대: 종이 크기 = 그림 비율(가로 16cm) ──
const FW = 16, FH = (FW * H) / W;
const S = createStage({ look: "studio" });
// 그림은 3D 물건으로(아크릴 판·보석 유리 각·옻칠 관·금 구슬, figure3d.js) — 두 벌은 「다른 모양으로」 겹쳐 바꿀 때
const figs = [createFigure3D(S.scene, { W, H, FW, FH, stage: S.stage }), createFigure3D(S.scene, { W, H, FW, FH, stage: S.stage })];
const sheets = [0, 1];
// 지나가는 빛: 6초마다 왼쪽 위에서 오른쪽 아래로 도는 빛 — 판·유리의 코팅에 반짝임이 미끄러진다
const sweep = new THREE.DirectionalLight(0xffffff, 1.4); S.scene.add(sweep, sweep.target);

// 그림을 둘 화면 칸(창 모양마다): 세로 = 제목 아래 · 따져 보기 위, 가로 = 왼쪽 60%
function figBox() {
  const w = innerWidth, h = innerHeight, land = document.body.classList.contains("is-landscape");
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
  if (land) return { x0: 96 * u, x1: w * 0.58, y0: 170 * u, y1: h - 250 * u };
  const top = 350 * u, bottom = h - Math.max(560 * u, h * 0.4);
  return { x0: 92 * u, x1: w - 92 * u, y0: top, y1: Math.max(top + 200 * u, bottom) }; // 양옆에 종이 끝·그늘·책상이 보이게
}
// 그림이 실제로 차지하는 칸(모든 장면 · 다른 모양 넷을 다 그려 보고 모은 테두리, 그림 좌표) — 빈 캔버스까지 맞추면 그림이 작아진다
const N = proof.scenes.length;
const BOX = (() => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const put = (x, y) => { if (!Number.isFinite(x) || !Number.isFinite(y)) return; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  for (let seed = 0; seed < 4; seed += 1) for (let k = 0; k <= N + 1e-6; k += 0.25) {
    const f = figure(); proof.draw(f, Math.min(k, N), proof.params(seed)); const svg = f.svg();
    for (const m of svg.matchAll(/points="([^"]+)"/g)) for (const q of m[1].trim().split(/\s+/)) { const [x, y] = q.split(",").map(Number); put(x, y); }
    for (const m of svg.matchAll(/\b(?:x1|x2|cx|x)="([\d.-]+)" (?:y1|y2|cy|y)="([\d.-]+)"/g)) put(Number(m[1]), Number(m[2]));
    for (const m of svg.matchAll(/x2="([\d.-]+)" y2="([\d.-]+)"/g)) put(Number(m[1]), Number(m[2]));
    for (const m of svg.matchAll(/d="M([\d.-]+) ([\d.-]+)/g)) put(Number(m[1]), Number(m[2]));
    // 글자는 폭까지(오른쪽 끝 식이 화면 밖으로 잘리지 않게)
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const x = Number((m[1].match(/\sx="([\d.-]+)"/) || [])[1]), y = Number((m[1].match(/\sy="([\d.-]+)"/) || [])[1]), fs = Number((m[1].match(/font-size(?:="|:)([\d.]+)/) || [])[1] || 18);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const w = [...m[2]].reduce((t, ch) => t + (/[\x20-\x7e]/.test(ch) ? 0.58 : 1) * fs, 0) * 1.05, an = (m[1].match(/text-anchor="(\w+)"/) || [])[1] || "middle";
      const xa = an === "start" ? x : an === "end" ? x - w : x - w / 2;
      put(xa, y - fs * 0.6); put(xa + w, y + fs * 0.6);
    }
  }
  if (!Number.isFinite(x0)) return { x0: 0, y0: 0, x1: W, y1: H };
  const pad = 22;
  return { x0: Math.max(-40, x0 - pad), y0: Math.max(-40, y0 - pad), x1: Math.min(W + 40, x1 + pad), y1: Math.min(H + 40, y1 + pad) };
})();
const BW = ((BOX.x1 - BOX.x0) / W) * FW, BH = ((BOX.y1 - BOX.y0) / H) * FH;
const BCX = ((BOX.x0 + BOX.x1) / 2 / W - 0.5) * FW, BCZ = ((BOX.y0 + BOX.y1) / 2 / H - 0.5) * FH;
// 칸에 맞는 카메라(위에서 살짝 비스듬히 · pitch 76°)
function boardShot() {
  const b = figBox(), A = S.camera.aspect, th = 2 * Math.tan(THREE.MathUtils.degToRad(S.camera.fov) / 2);
  const fw = (b.x1 - b.x0) / innerWidth, fh = (b.y1 - b.y0) / innerHeight, cx = (b.x0 + b.x1) / 2 / innerWidth, cy = (b.y0 + b.y1) / 2 / innerHeight;
  const d = Math.max(BW / (fw * th * A), BH / (fh * th)) * 1.04, vh = th * d, vw = vh * A;
  return { target: { x: BCX + (0.5 - cx) * vw, z: BCZ + (0.5 - cy) * vh }, dist: d, pitch: 76, yaw: 0, fit: false };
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
const drawn = [{ key: "" }, { key: "" }];
function paint(_, slot, k, seed, opacity, to, u = 0) {
  const key = `${k.toFixed(3)}|${seed}|${opacity.toFixed(2)}|${to}|${u.toFixed(3)}`;
  if (drawn[slot].key === key) return;
  drawn[slot].key = key;
  const p = to == null ? proof.params(seed) : mixParams(proof.params(seed), proof.params(to), u);
  figs[slot].build((f) => proof.draw(f, k, p), opacity);
}
// 두 모양을 섞을 수 있으면 과정을 보이며 바꾸고(morph), 아니면 겹쳐 바꾼다
const canMorph = (a, b) => !!proof.morph && !!mixParams(proof.params(a), proof.params(b), 0);
// 장면 하나를 다 그리면 꼭짓점(작은 점 · 없으면 첫 다각형 꼭짓점)마다 별이 반짝인다
const glintPts = new Map();
function pointsOf(k, seed) {
  const id = `${k}|${seed}`;
  if (glintPts.has(id)) return glintPts.get(id);
  const f = figure(); proof.draw(f, k, proof.params(seed));
  const svg = f.svg(), pts = [];
  for (const m of svg.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill=/g)) if (Number(m[3]) <= 7) pts.push({ x: Number(m[1]), y: Number(m[2]) });
  if (!pts.length) { const m = svg.match(/<polygon points="([^"]+)"/); if (m) for (const q of m[1].trim().split(/\s+/)) { const [x, y] = q.split(",").map(Number); pts.push({ x, y }); } }
  const pick = pts.length <= 3 ? pts : [0, Math.floor(pts.length / 2), pts.length - 1].map((i) => pts[i]);
  const out = pick.map((p) => ({ x: (p.x / W - 0.5) * FW, z: (p.y / H - 0.5) * FH }));
  glintPts.set(id, out);
  return out;
}
function glintsAt(t) {
  const fire = (id, t0, k, seed) => pointsOf(k, seed).forEach((p, j) => S.labels.glint(`g-${id}-${j}`, { x: p.x, y: 0.05, z: p.z }, seg(t, t0 + j * 0.16, t0 + j * 0.16 + 1.15), { size: 0.8 + 0.25 * ((j + 1) % 2) }));
  for (const sc of scenes) { const t0 = sc.t0 + 0.3 + sc.anim; if (t > t0 - 0.1 && t < t0 + 1.8) fire(`s${sc.i}`, t0, sc.i + 1, 0); }
  const vs = seg0("vary");
  if (vs) { const per = (vs.t1 - vs.t0) / 3; for (let j = 0; j < 3; j += 1) { const t0 = vs.t0 + j * per + 0.6; if (t > t0 - 0.1 && t < t0 + 1.8) fire(`v${j}`, t0, N, j + 1); } }
}
function figureAt(t) {
  const sc = scenes.find((s) => t >= s.t0 && t < s.t1);
  let k = 0;
  if (sc) k = sc.i + clamp((t - sc.t0 - 0.3) / sc.anim);
  else if (scenes.length && t >= scenes[scenes.length - 1].t1) k = N;
  const vs = seg0("vary");
  if (vs && t >= vs.t0 && t < vs.t1 + 0.6) { // 다른 모양으로: 3가지를 차례로 겹쳐 바꾼다
    const per = (vs.t1 - vs.t0) / 3, j = clamp(Math.floor((t - vs.t0) / per), 0, 2), fade = ease(seg(t - vs.t0 - j * per, 0, 0.6));
    if (t < vs.t1) {
      if (canMorph(j, j + 1)) { const u = ease(seg(t - vs.t0 - j * per, 0, Math.min(1.8, per * 0.6))); paint(sheets[0], 0, N, j, 1, j + 1, u); paint(sheets[1], 1, N, 0, 0); }
      else { paint(sheets[0], 0, N, j + 1, fade); paint(sheets[1], 1, N, j, 1 - fade); }
    } else {
      const back = ease(seg(t, vs.t1, vs.t1 + 0.9));
      if (canMorph(3, 0)) { paint(sheets[0], 0, N, 3, 1, 0, back); paint(sheets[1], 1, N, 0, 0); }
      else { paint(sheets[0], 0, N, 0, back); paint(sheets[1], 1, N, 3, 1 - back); }
    } // 끝나면 처음 모양으로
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
  for (const fg of figs) fg.place(S.camera);
  const tl = project(BCX - BW / 2, BCZ - BH / 2), tr = project(BCX + BW / 2, BCZ - BH / 2);
  const pill = $("vary"), cx = (tl[0] + tr[0]) / 2, head = $("head");
  let top = Math.max(tl[1], tr[1]) - 54;
  // 제목이 두 줄로 길어져 알약과 가로로 겹치면 제목 아래로 내린다(「직각삼각형에서 왜 c × c = …」)
  const half = (pill.offsetWidth || 320) / 2;
  if (head && cx + half > head.offsetLeft && cx - half < head.offsetLeft + head.offsetWidth) top = Math.max(top, head.offsetTop + head.offsetHeight + 10);
  pill.style.left = `${cx}px`; pill.style.top = `${top}px`;
}

// ── 따져 보기 칸: 그림 아래(세로) · 오른쪽(가로), 자막 위까지 ──
function placeLedger() {
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
  const land = document.body.classList.contains("is-landscape"), b = figBox(), sub = $("subText").getBoundingClientRect();
  const bottom = innerHeight - (sub.height > 0 ? sub.top - 14 : innerHeight - 200 * u);
  if (land) Object.assign(ledger.style, { left: `${innerWidth * 0.62}px`, right: `${70 * u}px`, top: `${120 * u}px`, bottom: `${Math.max(bottom, 210 * u)}px` });
  else {
    const figBottom = Math.max(project(BCX - BW / 2, BCZ + BH / 2)[1], project(BCX + BW / 2, BCZ + BH / 2)[1]);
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
  figureAt(t);
  // 빛줄기: 6초마다 판 위를 비스듬히 훑는 빛 — 코팅에 반짝임이 미끄러진다
  const sw = (t % 6) / 6, ang = -2.4 + 2.2 * sw;
  sweep.position.set(Math.cos(ang) * 30, 26, Math.sin(ang) * 30); sweep.intensity = 1.4 * Math.sin(Math.PI * sw) ** 2;
  S.renderer.render(S.scene, S.camera);
  placeSheets();
  S.labels.beginFrame(); glintsAt(t); S.labels.endFrame();
  overlay.update(t);
  placeLedger();
  ledgerAt(t, overlay.cardVis);
}
startFilm({ cues: F.cues, duration: F.duration, render });
