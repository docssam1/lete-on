// 예시 보고서 — 자연관찰 연습 세트마다 「잘 쓴 보고서」 한 벌(원장 2026-10-25: 보고서 예시에 관찰그림이 그려져 있어야 한다).
// 관찰그림은 data/pencil-svg.js로 그린 연필 그림이고, 화면에서는 손에 든 연필이 선을 하나씩 그려 간다(observe-sample.js).
// 글은 대회 최우수 보고서의 「쓰는 방식」(관찰한 사실 → 손으로 확인한 것 → 추정, 본 것과 생각한 것을 나눔)을 따랐고 문장은 전부 새로 썼다.
// 아이에게 보여 주는 목적: 베끼기가 아니라 「그림엔 무엇을 표시하고, 글엔 무엇을 쓰는가」. 그래서 이름은 번호로 두고 추정에는 「~로 추정된다」를 붙였다.
import { pencilSvg, shapes as S } from './pencil-svg.js';
import { STROKES } from './sketch-strokes.js';
import { PLACES as LP } from '../scenes/specimens-litter.js';
import { PLACES as BP } from '../scenes/specimens-beach.js';
import { PLACES as DP } from '../scenes/specimens-dragonfly.js';
import { MEAS as SM } from '../scenes/specimens-stems.js';
import { TRAITS as VT, FLEX_NAME } from '../scenes/specimens-vines.js';
import { ROCKS as RK, HARD_NAME, WATER_NAME } from '../scenes/specimens-rocks.js';
import { TRAITS as SD, BLOW_NAME } from '../scenes/specimens-seeds.js';

// 관찰그림 = 연필 스케치(원장 2026-10-25: 「스케치 느낌이 나야지」 — 도형으로 그린 그림을 거절).
// 스케치 원본은 3D 표본 렌더(곤충은 실사 사진) → tools/sketch/build.py. 이름표·확대 원·자는 그 위에 연필 SVG로 더한다.
// fig(제목, 스케치 이름, [x, y, 너비, 높이], (d, P, dr) => [조각…]) — P(px, py)는 스케치 픽셀 → 그림 좌표(이름표가 가리킬 자리).
const fig = (title, key, [bx, by, bw, bh], more, seed = 3) => pencilSvg(400, 300, (d) => {
  const k = STROKES[key], dw = Math.min(bw, (bh * k.w) / k.h), x = bx + (bw - dw) / 2, y = by + (bh - (dw * k.h) / k.w) / 2;
  const dr = d.drawing(key, +x.toFixed(1), +y.toFixed(1), +dw.toFixed(1));
  return [d.text(14, 22, title, { size: 14 }), ...more(d, (px, py) => dr.at(px, py), dr)];
}, { seed });

// ── 곤충 ──
// 곤충 세 장은 실사 사진(assets/observe/*-1.jpg, CC0)에서 그렸다 — 3D 모형보다 실제 생김새에 가깝다.
const cricket = () => fig('① 비스듬히 위에서 본 모습', 'cricket', [10, 34, 250, 260], (d, P, dr) => [
  d.label(...P(400, 125), 240, 48, '더듬이: 몸보다 길다', { size: 12 }), d.label(...P(595, 150), 290, 90, '겹눈', { size: 12 }),
  d.label(...P(420, 250), 290, 130, '앞날개 2장이 포개짐', { size: 12 }), d.label(...P(240, 245), 290, 170, '뒷다리 넓적다리: 굵다', { size: 12 }),
  d.label(...P(345, 430), 290, 208, '뒷다리 가시', { size: 12 }), d.label(...P(215, 430), 24, 266, '꼬리털 2개', { size: 12 }),
  d.loupe(dr, 'cricket', 350, 252, 28, ...P(420, 235), 2.4), d.text(350, 294, '앞날개 확대: 맥 무늬', { size: 10.5, anchor: 'middle', dim: true }),
  d.ruler(134, 274, 122, 2),
], 11);
const longhead = () => fig('② 옆에서 본 모습', 'longhead', [10, 34, 380, 230], (d, P, dr) => [
  d.label(...P(45, 48), 150, 42, '납작하고 짧은 더듬이', { size: 12 }), d.label(...P(88, 175), 150, 76, '뾰족한 머리', { size: 12 }),
  d.label(...P(780, 345), 245, 112, '뒷다리: 몸길이만큼 길다', { size: 12 }), d.label(...P(650, 478), 286, 240, '날개 2장이 나란히', { size: 12 }),
  d.loupe(dr, 'longhead', 52, 238, 32, ...P(80, 150), 2.2), d.text(52, 290, '머리 확대', { size: 10.5, anchor: 'middle', dim: true }),
  d.ruler(120, 276, 166, 4),
], 12);
const stripe = () => fig('③ 옆에서 본 모습', 'stripe', [10, 34, 380, 230], (d, P, dr) => [
  d.label(...P(722, 110), 330, 50, '더듬이: 몸길이의 반쯤', { anchor: 'end', size: 12 }), d.label(...P(640, 190), 362, 112, '겹눈', { size: 12 }),
  d.label(...P(450, 232), 180, 74, '등에 밝은 줄(머리→날개 끝)', { anchor: 'end', size: 11.5 }), d.label(...P(70, 318), 14, 104, '앞날개가 배 끝까지', { size: 11.5 }),
  d.loupe(dr, 'stripe', 342, 262, 30, ...P(300, 350), 2.2), d.text(306, 292, '넓적다리 확대: 깃 무늬', { size: 10.5, anchor: 'end', dim: true }),
  d.ruler(20, 272, 200, 2),
], 13);
const insectFn = () => pencilSvg(400, 220, (d) => [
  d.text(14, 22, '날개와 다리가 하는 일', { size: 14 }),
  // 왼쪽: 귀뚜라미 앞날개 두 장 비비기
  d.line(`M40 120 C60 100, 120 96, 150 110 L140 134 C110 128, 70 130, 44 140 Z`), d.line(`M56 112 C80 96, 140 92, 170 104 L160 128 C130 122, 90 124, 60 134 Z`, { w: 1 }),
  d.sketch(`M70 116 L150 108 M72 124 L148 116`), d.arrow(96, 150, 128, 150), d.arrow(128, 164, 96, 164),
  d.text(104, 196, '① 앞날개 두 장을 비빈다 → 소리', { size: 12, anchor: 'middle' }),
  // 오른쪽: 뒷다리 접힘 → 펴짐
  d.line(`M250 150 C262 130, 282 114, 300 112 C296 124, 282 140, 268 152 Z`), d.hatch(`M250 150 C262 130, 282 114, 300 112 C296 124, 282 140, 268 152 Z`, 1), d.line(`M300 112 C292 128, 282 142, 274 156`, { w: 1.3 }),
  d.sketch(`M310 150 C330 134, 352 126, 372 128 C368 138, 352 150, 336 160 Z`), d.sketch(`M372 128 C380 144, 386 160, 390 180`, 1.2),
  d.arrow(306, 140, 340, 128), d.text(320, 196, '② 접힌 뒷다리를 펴서 뛴다', { size: 12, anchor: 'middle' }),
], { seed: 14 });

// ── 잎 ──
const leafStem = (d, x, y0, y1, nodes, r = 5) => [d.line(`M${x - r} ${y0} L${x - r * 0.8} ${y1} M${x + r} ${y0} L${x + r * 0.8} ${y1}`), ...nodes.map((y) => d.line(`M${x - r} ${y} C${x - r * 0.5} ${y - 3}, ${x + r * 0.5} ${y - 3}, ${x + r} ${y}`, { w: 0.9 }))].join('');
// 잎 그림: 왼쪽 = 줄기째 전체(잎차례), 오른쪽 = 잎 하나를 확대 원으로. 이름표는 오른쪽에 모은다.
const leafAltEntire = () => fig('① 어긋나기 · 타원형 잎', 'leaf-alt-entire', [14, 30, 170, 262], (d, P, dr) => [
  d.label(...P(440, 664), 200, 48, '마디: 잎 1장', { size: 12 }), d.label(...P(440, 860), 200, 78, '위아래 잎이 번갈아 남', { size: 12 }),
  d.label(...P(737, 151), 200, 108, '가장자리가 밋밋하다', { size: 12 }), d.label(...P(490, 1432), 150, 290, '잎자루', { size: 12 }),
  d.loupe(dr, 'leaf-alt-entire', 305, 196, 58, ...P(205, 445), 2.3), d.text(305, 272, '잎 확대: 주맥에서 곁맥이 나란히', { size: 10.5, anchor: 'middle', dim: true }),
], 21);
const leafOppSerrate = () => fig('② 마주나기 · 톱니 잎', 'leaf-opp-serrate', [14, 30, 170, 262], (d, P, dr) => [
  d.label(...P(358, 696), 200, 48, '마디: 잎 2장이 마주', { size: 12 }), d.label(...P(262, 530), 200, 78, '위 마디는 십자로 어긋남', { size: 12 }),
  d.label(...P(684, 787), 200, 108, '가장자리 톱니', { size: 12 }),
  d.loupe(dr, 'leaf-opp-serrate', 305, 196, 58, ...P(684, 787), 2.6), d.text(305, 272, '톱니 확대: 끝으로 갈수록 작아짐', { size: 10.5, anchor: 'middle', dim: true }),
], 22);
const leafWhorl = () => fig('③ 돌려나기 · 좁은 잎', 'leaf-whorl', [14, 30, 170, 262], (d, P) => [
  d.label(...P(239, 711), 200, 48, '마디마다 빙 둘러 남', { size: 12 }), d.label(...P(337, 787), 200, 78, '잎맥 하나(주맥만)', { size: 12 }),
  d.label(...P(239, 1560), 200, 108, '줄기: 가늘고 네모짐', { size: 12 }),
  d.magnifier(305, 196, 58, [...Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return d.line(`M305 196 C${305 + Math.cos(a - 0.25) * 26} ${196 + Math.sin(a - 0.25) * 26}, ${305 + Math.cos(a) * 48} ${196 + Math.sin(a) * 48}, ${305 + Math.cos(a + 0.25) * 26} ${196 + Math.sin(a + 0.25) * 26} Z`); }), d.line('M305 196 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0')].join(''), [...P(239, 711), 7]),
  d.text(305, 272, '위에서 본 한 마디: 잎 6장', { size: 10.5, anchor: 'middle', dim: true }),
], 23);
const leafRosette = () => fig('④ 뭉쳐나기 · 깊게 갈라진 잎', 'leaf-rosette', [14, 30, 240, 262], (d, P, dr) => [
  d.label(...P(640, 150), 262, 44, '가장자리가 깊게 갈라짐', { size: 11.5 }), d.label(...P(820, 420), 262, 74, '잎이 땅에서 사방으로', { size: 11.5 }),
  d.label(...P(600, 330), 262, 104, '주맥', { size: 12 }),
  d.loupe(dr, 'leaf-rosette', 322, 178, 40, ...P(700, 250), 2), d.text(322, 234, '잎 가장자리 확대', { size: 10.5, anchor: 'middle', dim: true }),
  d.label(...P(470, 610), 262, 266, '줄기가 거의 없다(마디 1개)', { size: 11.5 }),
], 24);
const leafPalmate = () => fig('⑤ 어긋나기 · 손바닥 모양 잎', 'leaf-palmate', [14, 30, 180, 262], (d, P, dr) => [
  d.label(...P(320, 925), 220, 48, '마디마다 1장, 번갈아', { size: 12 }), d.label(...P(845, 1060), 220, 78, '갈라진 끝 5개', { size: 12 }),
  d.label(...P(560, 1245), 220, 108, '잎맥이 한 점에서 부챗살로', { size: 11.5 }),
  d.loupe(dr, 'leaf-palmate', 312, 196, 56, ...P(600, 1190), 2), d.text(312, 268, '잎 확대: 잎자루 끝에서 퍼지는 잎맥', { size: 10.5, anchor: 'middle', dim: true }),
  d.label(...P(440, 1305), 160, 290, '잎자루: 길다', { size: 12 }),
], 25);
const leafCompound = () => fig('⑥ 어긋나기 · 겹잎(깃 모양)', 'leaf-compound', [14, 30, 220, 262], (d, P, dr) => [
  d.label(...P(700, 225), 244, 46, '잎 한 장 = 잎줄기 + 작은잎', { size: 11.5 }), d.label(...P(405, 478), 244, 76, '마디에 잎줄기 1개', { size: 12 }),
  d.label(...P(820, 60), 244, 106, '작은잎이 짝으로 + 끝 1장', { size: 11.5 }),
  d.loupe(dr, 'leaf-compound', 320, 198, 56, ...P(640, 285), 2), d.text(320, 270, '잎줄기 확대: 작은잎이 마주 붙음', { size: 10.5, anchor: 'middle', dim: true }),
], 26);

// ── 물에 사는 식물 ──
const waterLily = () => fig('① 옆에서 본 모습', 'water-lily', [10, 34, 250, 250], (d, P) => [
  d.waterline(83, 8, 262), d.line('M8 240 L262 240', { w: 1, dash: '5 4' }), d.text(12, 254, '[바닥 흙]', { size: 11 }),
  d.label(...P(790, 76), 268, 50, '잎이 물 위에 뜬다', { size: 12 }), d.label(...P(560, 330), 268, 80, '잎자루: 길고 휨', { size: 12 }),
  d.label(...P(300, 600), 268, 266, '뿌리줄기(흙 속)', { size: 12 }),
  d.magnifier(322, 168, 36, [d.line(S.ellipse(322, 168, 26, 26)), d.line(`${S.ellipse(322, 168, 5, 5)} ${S.ellipse(307, 157, 4, 4)} ${S.ellipse(337, 157, 4, 4)} ${S.ellipse(307, 179, 4, 4)} ${S.ellipse(337, 179, 4, 4)} ${S.ellipse(322, 148, 3, 3)} ${S.ellipse(322, 188, 3, 3)}`, { w: 0.9 }), d.hatch('M296 168 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 Z M317 168 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z', 1)].join(''), [...P(560, 330), 6]),
  d.text(322, 218, '잎자루 단면: 구멍 7개', { size: 10.5, anchor: 'middle', dim: true }),
], 31);
const waterDuck = () => fig('② 옆에서 본 모습 (8배로 키움)', 'water-duck', [10, 36, 380, 170], (d, P, dr) => [
  d.waterline(64, 8, 392),
  d.label(...P(450, 40), 150, 232, '잎 3~4장이 한 포기', { anchor: 'end', size: 12 }), d.label(...P(640, 240), 300, 232, '뿌리: 잎마다 한 가닥', { size: 12 }),
  d.label(...P(845, 330), 300, 262, '흙에 닿지 않는다', { size: 12 }),
  d.loupe(dr, 'water-duck', 196, 262, 30, ...P(497, 355), 2.4), d.text(196, 300, '뿌리 끝: 작은 주머니', { size: 10.5, anchor: 'middle', dim: true }),
], 32);
const waterHya = () => fig('③ 옆에서 본 모습', 'water-hya', [10, 34, 200, 262], (d, P) => [
  d.waterline(152, 8, 212),
  d.label(...P(780, 150), 225, 52, '잎: 둥글고 반들반들', { size: 12 }), d.label(...P(560, 470), 225, 100, '잎자루가 공처럼 부풂', { size: 12 }),
  d.label(...P(450, 900), 225, 266, '뿌리: 흙에 닿지 않고 물속에', { size: 11.5 }),
  d.magnifier(318, 178, 38, [d.line('M290 154 C302 148, 334 148, 346 154 L346 202 C334 208, 302 208, 290 202 Z'), d.line(Array.from({ length: 30 }, (_, k) => S.ellipse(294 + (k % 6) * 9.5, 158 + Math.floor(k / 6) * 9.5, 3, 2.5)).join(' '), { w: 0.6 })].join(''), [...P(520, 470), 8]),
  d.text(318, 232, '부푼 잎자루 속: 스펀지처럼 구멍', { size: 10.5, anchor: 'middle', dim: true }),
], 33);
const waterHyd = () => fig('④ 옆에서 본 모습 (4배로 키움)', 'water-hyd', [10, 34, 230, 250], (d, P, dr) => [
  d.waterline(36, 8, 392), d.line('M8 286 L240 286', { w: 1, dash: '5 4' }), d.text(12, 298, '[바닥 흙]', { size: 11 }),
  d.label(...P(410, 520), 252, 64, '줄기: 가늘고 부드러움', { size: 12 }), d.label(...P(405, 300), 252, 94, '마디마다 잎이 돌려남', { size: 12 }),
  d.label(...P(445, 150), 252, 124, '잎: 얇고 좁다(뒤로 젖혀짐)', { size: 11.5 }),
  d.loupe(dr, 'water-hyd', 322, 208, 50, ...P(405, 300), 2.5), d.text(322, 272, '한 마디 확대: 잎이 빙 둘러', { size: 10.5, anchor: 'middle', dim: true }),
], 34);

// ── 예시 보고서 글 ──

// ── 비슷한 잎 재서 구분하기(중등) ──
const oval = (cx, cy, rx, ry, deg) => { const a = (deg * Math.PI) / 180, x1 = cx + rx * Math.cos(a), y1 = cy + rx * Math.sin(a), x2 = cx - rx * Math.cos(a), y2 = cy - rx * Math.sin(a); return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${rx} ${ry} ${deg} 1 0 ${x2.toFixed(1)} ${y2.toFixed(1)} A${rx} ${ry} ${deg} 1 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`; };
// 재기 선: 양 끝에 짧은 가로 눈금
const dim = (d, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, tx = Math.cos(a) * 5, ty = Math.sin(a) * 5; return d.line(`M${x1} ${y1} L${x2} ${y2} M${x1 - tx} ${y1 - ty} L${x1 + tx} ${y1 + ty} M${x2 - tx} ${y2 - ty} L${x2 + tx} ${y2 + ty}`, { w: 0.9, dark: 0.7 }); };
// 겹잎 두 장: 잎 전체 스케치 + 가운데 작은잎을 확대 원으로 보고 그 아래에 잰 값. leaflet = [중심 x, y, 길이](스케치 픽셀)
const pinnate = (title, key, leaflet, vals, rulerCm, labels, seed) => fig(title, key, [150, 28, 100, 264], (d, P, dr) => {
  const [lx, ly, len] = leaflet, z = 2.5, Lw = len * dr.s * z, Ww = (Lw * +vals[1]) / +vals[0], cx = 330, cy = 140;
  return [
    d.loupe(dr, key, cx, cy, 50, ...P(lx, ly), z), d.text(cx, cy - 58, '가운데 작은잎(확대)', { size: 11, anchor: 'middle', dim: true }),
    dim(d, +(cx - Lw / 2).toFixed(1), cy + 62, +(cx + Lw / 2).toFixed(1), cy + 62), dim(d, cx + 58, +(cy - Ww / 2).toFixed(1), cx + 58, +(cy + Ww / 2).toFixed(1)),
    d.text(cx, cy + 82, `길이 ${vals[0]} cm · 폭 ${vals[1]} cm`, { size: 11, anchor: 'middle' }),
    d.ruler(262, 270, +((len * dr.s * rulerCm) / +vals[0]).toFixed(1), rulerCm), ...labels(d, P),
  ];
}, seed);
const lkRobinia = () => pinnate('① 겹잎 한 장(잎2)', 'lk-robinia', [425, 847, 250], ['3.6', '2.1'], 5, (d, P) => [
  d.label(...P(70, 700), 14, 60, '작은잎 15장(끝 1장 포함)', { size: 11 }), d.label(...P(290, 1600), 14, 262, '잎줄기 — 전체가 잎 한 장', { size: 11 }),
  d.label(...P(150, 1190), 14, 200, '가장자리 밋밋함', { size: 11 }),
], 11);
const lkWisteria = () => pinnate('② 겹잎 한 장(잎2)', 'lk-wisteria', [447, 829, 210], ['5.4', '2.0'], 5, (d, P) => [
  d.label(...P(330, 60), 14, 60, '작은잎 끝이 뾰족', { size: 11 }), d.label(...P(330, 1600), 14, 262, '잎줄기 — 잎 한 장', { size: 11 }),
  d.label(...P(150, 1000), 14, 170, '작은잎 17장', { size: 11 }),
], 12);
// 홑잎 두 장: rows = [잎끝 y, 가장 넓은 y, 잎밑 y, 그 줄의 왼 x, 오른 x](스케치 픽셀). 재기 선은 스케치에서 잰 자리에 긋는다
const simpleKey = (title, key, [tipY, wideY, baseY, wx1, wx2], vals, magAt, magTitle, seed) => fig(title, key, [130, 32, 140, 252], (d, P, dr) => {
  const [lx, wy] = P(wx1, wideY), [rx] = P(wx2, wideY), [, ty] = P(0, tipY), [, by] = P(0, baseY), cx = (lx + rx) / 2;
  return [
    dim(d, +(lx - 12).toFixed(1), by, +(lx - 12).toFixed(1), ty), d.text(+(lx - 18).toFixed(1), +(ty + (by - ty) * 0.45).toFixed(1), `길이 ${vals[0]} cm`, { size: 11, anchor: 'end' }),
    dim(d, lx, wy, rx, wy), d.text(+cx.toFixed(1), +(wy - 8).toFixed(1), `최대 폭 ${vals[1]} cm`, { size: 11, anchor: 'middle' }),
    dim(d, +(rx + 12).toFixed(1), by, +(rx + 12).toFixed(1), wy), d.text(+(rx + 18).toFixed(1), +(wy + (by - wy) * 0.55).toFixed(1), `잎밑→최대 폭 ${vals[2]} cm`, { size: 11 }),
    d.loupe(dr, key, 342, 66, 36, ...P(...magAt), 3.2), d.text(342, 116, magTitle, { size: 11, anchor: 'middle', dim: true }),
    d.ruler(14, 270, +((((baseY - tipY) * dr.s) / +vals[0]) * 5).toFixed(1), 5),
  ];
}, seed);
const lkCherry = () => simpleKey('③ 잎3 — 잎끝 쪽이 넓다', 'lk-cherry', [39, 570, 1440, 41, 832], ['8.8', '5.0', '5.5'], [775, 860], '겹톱니 확대', 13);
const lkZelkova = () => simpleKey('④ 잎3 — 잎밑 쪽이 넓다', 'lk-zelkova', [39, 859, 1360, 42, 608], ['6.4', '2.7', '2.6'], [540, 570], '굵은 톱니 확대', 14);
// 점 그래프: 가로 = 잎 길이, 세로 = 길이÷폭. 길이는 겹치지만 비율은 둘로 갈린다
const lkPlot = () => pencilSvg(400, 300, (d) => {
  const X = (cm) => 60 + (cm - 3) * 31, Y = (r) => 250 - (r - 1.5) * 200;
  const c3 = [[5.6, 1.72], [7.3, 1.8], [8.8, 1.76], [10.2, 1.68], [11.9, 1.78]], c4 = [[3.8, 2.28], [5.1, 2.2], [6.4, 2.35], [7.6, 2.25], [8.9, 2.31]];
  return [
    d.text(14, 22, '③·④ 잎 10장: 길이와 길이÷폭', { size: 14 }),
    d.hatch(`M${X(5.6)} 40 L${X(8.9)} 40 L${X(8.9)} 250 L${X(5.6)} 250 Z`, 1), d.text((X(5.6) + X(8.9)) / 2, 52, '길이는 겹친다', { size: 11, anchor: 'middle' }),
    d.line(`M60 250 L385 250 M60 250 L60 34`, { w: 1.2 }), d.line(`M60 ${Y(2)} L385 ${Y(2)}`, { w: 0.9, dash: '6 4' }), d.text(384, Y(2) - 6, '경계 2.0', { size: 11, anchor: 'end' }),
    ...[4, 6, 8, 10, 12].map((v) => d.text(X(v), 266, String(v), { size: 10, anchor: 'middle' })), ...[1.5, 2, 2.5].map((v) => d.text(52, Y(v) + 4, String(v), { size: 10, anchor: 'end' })),
    d.text(222, 288, '잎 길이(cm)', { size: 11, anchor: 'middle' }), d.text(14, 40, '길이÷폭', { size: 11 }),
    ...c3.map(([l, r]) => d.line(S.ellipse(X(l), Y(r), 5, 5), { w: 1.1 })),
    ...c4.map(([l, r]) => d.line(`M${X(l)} ${Y(r) - 6} L${X(l) + 6} ${Y(r) + 5} L${X(l) - 6} ${Y(r) + 5} Z`, { w: 1.1 })),
    d.label(X(10.2), Y(1.68), 300, 178, '○ ③ 1.68~1.80', { size: 11 }), d.label(X(8.9), Y(2.31), 300, 90, '△ ④ 2.20~2.35', { size: 11 }),
  ];
}, { seed: 14 });

// ── 강낭콩 자람(초등) ──
// 강낭콩 세 화분: 스케치 + 왼쪽에 세운 자(흙 표면 = 0). soil·top = 스케치에서 줄기가 흙에 들어가는 y와 줄기 끝 [x, y]
const vruler = (d, x, y0, cm, px) => [d.line(`M${x} ${y0} L${x} ${(y0 - cm * px).toFixed(1)}` + Array.from({ length: cm + 1 }, (_, i) => ` M${x} ${(y0 - i * px).toFixed(1)} L${x + (i % 5 ? 4 : 8)} ${(y0 - i * px).toFixed(1)}`).join(''), { w: 0.9 }), ...Array.from({ length: Math.floor(cm / 5) + 1 }, (_, i) => d.text(x + 11, +(y0 - i * 5 * px + 4).toFixed(1), String(i * 5), { size: 9 }))];
const bean = (title, key, H, soil, [tx0, ty0], box, labels, seed) => fig(title, key, box, (d, P, dr) => {
  const [, y0] = P(0, soil), [tx, ty] = P(tx0, ty0), rx = +(dr.x - 26).toFixed(1);
  return [...vruler(d, rx, y0, H, (y0 - ty) / H), d.line(`M${rx} ${ty} L${tx - 4} ${ty}`, { w: 0.7, dash: '3 3' }), d.text(rx - 6, ty + 4, `키 ${H} cm`, { size: 11, anchor: 'end' }), ...labels(d, P)];
}, seed);
const beanSun = () => bean('① 21일 · 창가 · 물 매일', 'bean-sun', 21, 1275, [570, 30], [110, 30, 200, 262], (d, P) => [
  d.label(...P(560, 70), 300, 44, '줄기 끝이 창문 쪽으로', { size: 12 }), d.label(...P(700, 330), 320, 100, '세겹잎', { size: 12 }),
  d.label(...P(740, 690), 320, 160, '첫 마디 홑잎 2장', { size: 12 }), d.label(...P(520, 990), 300, 222, '떡잎: 작고 누레짐', { size: 12 }),
], 21);
const beanShade = () => bean('② 21일 · 그늘 · 물 매일', 'bean-shade', 27, 1630, [720, 40], [110, 30, 200, 262], (d, P) => [
  d.label(...P(610, 520), 300, 70, '줄기가 가늘고 길다', { size: 12 }), d.label(...P(700, 800), 300, 150, '잎이 작고 연함', { size: 12 }),
  d.label(...P(450, 1370), 300, 236, '떡잎 쭈글쭈글', { size: 12 }),
], 22);
const beanDry = () => bean('③ 21일 · 창가 · 물 사흘에 한 번', 'bean-dry', 14, 945, [520, 25], [110, 40, 200, 250], (d, P) => [
  d.label(...P(525, 40), 300, 40, '키가 작다', { size: 12 }), d.label(...P(880, 330), 320, 112, '본잎 3장뿐', { size: 12 }),
  d.label(...P(440, 615), 300, 210, '떡잎 누레짐', { size: 12 }),
], 23);

// ── 곰팡이 관찰일기(초등) ──
const fuzz = (d, cx, cy, r, seed = 1) => { let s = seed; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; let p = ''; for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI * 2, rr = r * (0.88 + rnd() * 0.2); p += `${i ? ' L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 0.9).toFixed(1)}`; } return d.line(p + ' Z', { w: 0.8, dark: 0.7 }); };
const dots = (d, cx, cy, r, n, seed = 3) => { let s = seed, p = ''; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 0; i < n; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * r; p += S.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, 1.6, 1.6) + ' '; } return d.tone(p, 0.85); };
const moldBread = () => pencilSvg(400, 300, (d) => [
  d.text(14, 22, '① 식빵 6일 · 위에서 본 모습', { size: 14 }),
  d.line('M40 60 L250 60 L250 270 L40 270 Z', { w: 1.4 }), d.line('M48 68 L242 68 L242 262 L48 262 Z', { w: 0.8, dark: 0.5 }),
  fuzz(d, 104, 117, 50, 2), fuzz(d, 186, 196, 40, 5), fuzz(d, 172, 104, 26, 7), dots(d, 104, 117, 42, 40, 3), dots(d, 186, 196, 32, 24, 9),
  d.label(150, 117, 300, 160, '흰 솜털이 동그랗게', { size: 12 }), d.label(110, 120, 300, 190, '까만 점(가운데에 많음)', { size: 12 }), d.label(250, 268, 300, 252, '빵 가장자리(10 cm)', { size: 12 }),
  d.magnifier(330, 74, 44, [d.line('M296 104 L298 70 M314 108 L313 60 M332 110 L334 72 M350 108 L349 64', { w: 0.8 }), d.tone(S.ellipse(298, 66, 6, 6) + S.ellipse(313, 56, 6, 6) + S.ellipse(334, 68, 6, 6) + S.ellipse(349, 60, 6, 6), 0.85), d.sketch('M288 110 C310 104, 340 112, 372 106', 0.8)].join(''), [104, 117, 8]),
  d.text(330, 132, '돋보기: 솜털 끝에 까만 공', { size: 11, anchor: 'middle', dim: true }), d.ruler(40, 276, 105, 5),
], { seed: 31 });
const moldOrange = () => pencilSvg(400, 300, (d) => [
  d.text(14, 22, '② 귤 6일 · 옆에서 본 모습', { size: 14 }),
  d.line(S.ellipse(150, 170, 100, 88), { w: 1.4 }), d.line('M150 82 L152 74', { w: 1.2 }),
  fuzz(d, 120, 140, 52, 4), d.hatch(S.ellipse(120, 140, 36, 30), 2), fuzz(d, 205, 200, 30, 8), d.hatch(S.ellipse(205, 200, 18, 15), 2),
  d.label(120, 140, 290, 60, '가운데: 청록 가루(진한 빗금)', { size: 12 }), d.label(160, 112, 290, 100, '테두리: 흰 솜털', { size: 12 }), d.label(220, 220, 300, 264, '껍질이 물러짐', { size: 12 }),
  d.magnifier(330, 178, 44, [d.line('M330 220 L330 186 M330 186 L316 170 M330 186 L330 166 M330 186 L344 170', { w: 0.8 }), d.line(S.ellipse(316, 164, 3, 3) + S.ellipse(316, 156, 3, 3) + S.ellipse(316, 148, 3, 3) + S.ellipse(330, 160, 3, 3) + S.ellipse(330, 152, 3, 3) + S.ellipse(330, 144, 3, 3) + S.ellipse(344, 164, 3, 3) + S.ellipse(344, 156, 3, 3) + S.ellipse(344, 148, 3, 3), { w: 0.7 })].join(''), [120, 140, 8]),
  d.text(330, 238, '현미경: 붓 모양 포자 사슬', { size: 11, anchor: 'middle', dim: true }), d.ruler(40, 276, 103, 6),
], { seed: 32 });
const moldRice = () => pencilSvg(400, 300, (d) => [
  d.text(14, 22, '③ 밥 6일 · 옆에서 본 모습', { size: 14 }),
  d.line('M40 236 C40 150, 260 150, 260 236 Z', { w: 1.3 }), d.line('M28 236 L272 236 L258 252 L42 252 Z', { w: 1.2 }),
  ...[[80, 214], [110, 196], [150, 186], [190, 196], [222, 214], [96, 228], [140, 222], [184, 224], [130, 204], [170, 206]].map(([x, y]) => d.sketch(oval(x, y, 7, 3, 20), 0.7)),
  fuzz(d, 120, 196, 40, 6), d.hatch(S.ellipse(120, 196, 24, 18), 1), fuzz(d, 196, 206, 30, 9), d.hatch(S.ellipse(196, 206, 16, 12), 1),
  d.label(120, 196, 290, 158, '가운데: 노란 연두 가루', { size: 12 }), d.label(152, 178, 290, 184, '테두리: 흰 솜털', { size: 12 }), d.label(90, 228, 300, 270, '밥알이 물러짐', { size: 12 }),
  d.magnifier(330, 72, 44, [d.line('M330 116 L330 82', { w: 0.9 }), d.line(S.ellipse(330, 74, 9, 9), { w: 0.9 }), d.line(Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.05 + i / 6 * 0.9); return `M${(330 + Math.cos(a) * 10).toFixed(1)} ${(74 + Math.sin(a) * 10).toFixed(1)} L${(330 + Math.cos(a) * 30).toFixed(1)} ${(74 + Math.sin(a) * 30).toFixed(1)}`; }).join(' '), { w: 0.7, dash: '2 3' })].join(''), [120, 196, 8]),
  d.text(330, 130, '현미경: 둥근 머리 + 포자 사슬', { size: 11, anchor: 'middle', dim: true }), d.ruler(40, 276, 100, 5),
], { seed: 33 });

// ── 숲 바닥: 낙엽 쌓인 곳과 맨땅(초등) ── 3D 표본을 위·비스듬히에서 렌더한 스케치(tools/sketch, litter-*)
const lWood = () => fig('① 위에서 본 모습', 'litter-woodlouse', [10, 40, 380, 200], (d, P, dr) => [
  d.label(...P(820, 90), 300, 50, '더듬이: 길고 마디가 있다', { size: 12 }), d.label(...P(625, 150), 330, 112, '눈', { size: 12 }),
  d.label(...P(400, 60), 120, 46, '등판 7장이 겹침', { anchor: 'end', size: 12 }), d.label(...P(40, 100), 16, 250, '꼬리 돌기 2개', { size: 12 }),
  d.label(...P(330, 300), 260, 250, '다리 7쌍(뒤집어 셈)', { size: 12 }), d.ruler(20, 266, +((620 * dr.s) / 1.2).toFixed(1), 1), d.text(250, 280, '← 1 cm(그림은 실제보다 크게)', { size: 10.5, dim: true }),
], 41);
const lMill = () => fig('② 비스듬히 위에서 본 모습', 'litter-millipede', [10, 34, 380, 230], (d, P, dr) => [
  d.label(...P(870, 350), 330, 286, '짧은 더듬이', { size: 12 }), d.label(...P(820, 330), 250, 256, '둥근 머리', { anchor: 'end', size: 12 }),
  d.label(...P(560, 300), 280, 170, '마디마다 노란 띠', { size: 12 }), d.label(...P(260, 230), 40, 230, '한 마디에 다리 2쌍', { size: 12 }),
  d.loupe(dr, 'litter-millipede', 330, 70, 34, ...P(330, 250), 2.6), d.text(330, 120, '아래쪽 확대: 마디마다 다리 2쌍', { size: 10.5, anchor: 'middle', dim: true }),
], 42);
const lCenti = () => fig('③ 위에서 본 모습', 'litter-centipede', [10, 40, 380, 210], (d, P, dr) => [
  d.label(...P(800, 300), 300, 280, '긴 더듬이', { size: 12 }), d.label(...P(735, 245), 220, 280, '머리 아래 독턱(만지지 않음)', { anchor: 'end', size: 11.5 }),
  d.label(...P(450, 110), 300, 60, '한 마디에 다리 1쌍 — 옆으로 길다', { size: 11.5 }), d.label(...P(40, 30), 16, 48, '마지막 다리는 뒤로', { size: 12 }),
  d.label(...P(560, 200), 330, 150, '납작하다', { size: 12 }),
], 43);
const lWorm = () => fig('④ 위에서 본 모습', 'litter-worm', [10, 50, 380, 160], (d, P, dr) => [
  d.label(...P(880, 205), 330, 260, '머리 쪽(가늘고 뾰족)', { size: 12 }), d.label(...P(660, 270), 200, 268, '두꺼운 띠(환대)', { anchor: 'end', size: 12 }),
  d.label(...P(330, 50), 210, 46, '고리 모양 마디가 아주 많다', { size: 12 }), d.label(...P(40, 160), 16, 250, '꼬리 쪽', { size: 12 }),
  d.loupe(dr, 'litter-worm', 330, 120, 28, ...P(330, 40), 2.4), d.ruler(30, 284, +(((960 * dr.s) / 10) * 5).toFixed(1), 5),
], 44);
// 흙 단면 비교 — 두 장소의 낙엽층·검은 흙 두께(표본 모듈 PLACES의 값과 같다)
const lProfile = () => pencilSvg(400, 260, (d) => {
  const px = 14, top = 54, col = (x, P, name) => {
    const out = [d.text(x + 60, 40, name, { size: 13, anchor: 'middle' }), d.line(`M${x} ${top} L${x + 120} ${top} L${x + 120} ${top + 12 * px} L${x} ${top + 12 * px} Z`, { w: 1.2 })];
    let y = top;
    if (P.litter) { out.push(d.hatch(`M${x} ${y} L${x + 120} ${y} L${x + 120} ${y + P.litter * px} L${x} ${y + P.litter * px} Z`, 1), d.label(x + 120, y + (P.litter * px) / 2, x + 150, y + 8, `낙엽층 ${P.litter} cm`, { size: 11 })); y += P.litter * px; }
    if (P.humus) { out.push(d.hatch(`M${x} ${y} L${x + 120} ${y} L${x + 120} ${y + P.humus * px} L${x} ${y + P.humus * px} Z`, 2), d.label(x + 120, y + (P.humus * px) / 2, x + 150, y + 34, `검은 흙 ${P.humus} cm`, { size: 11 })); y += P.humus * px; }
    if (!P.litter) out.push(d.line(`M${x} ${top + 2} L${x + 120} ${top + 2}`, { w: 2.2 }), d.label(x + 60, top + 3, x + 150, top + 40, '낙엽 없음 · 표면이 굳음', { size: 11 }));
    return out;
  };
  return [d.text(14, 22, '흙 단면(같은 자로 잼)', { size: 14 }), ...col(20, LP.A, '장소 A'), ...col(210, LP.B, '장소 B'), d.text(200, 252, '꼬챙이: A 9 cm · B 2 cm 들어감 / 흙 속 5 cm 온도: A 15℃ · B 21℃', { size: 10.5, anchor: 'middle', dim: true })];
}, { seed: 45 });

// ── 해변: 파도 닿는 젖은 모래와 마른 모래(초등) ── 3D 표본을 위에서 렌더한 스케치(tools/sketch, beach-*)
// 자: 스케치에서 껍데기 긴 쪽 픽셀 수 ÷ 표본 길이(cm) = 1 cm의 픽셀 수
const bClam = () => fig('① 위에서 본 모습', 'beach-clam', [10, 38, 380, 220], (d, P, dr) => [
  d.label(...P(490, 30), 300, 46, '꼭지(여기서부터 자람)', { size: 12 }), d.label(...P(700, 330), 300, 112, '굵은 줄 4개(가장자리와 나란히)', { size: 11.5 }),
  d.label(...P(250, 300), 14, 66, '가는 세로 줄 → 격자', { size: 11.5 }), d.label(...P(150, 560), 14, 262, '아래에 한 장 더(모두 2장)', { size: 12 }),
  d.ruler(230, 270, +((860 * dr.s) / 4 * 2).toFixed(1), 2),
], 61);
const bScallop = () => fig('② 위에서 본 모습', 'beach-scallop', [10, 34, 270, 262], (d, P, dr) => [
  d.label(...P(810, 130), 290, 52, '꼭지 양옆의 귀 2개', { size: 12 }), d.label(...P(520, 520), 290, 120, '부채살처럼 퍼진 골 20개', { size: 11.5 }),
  d.label(...P(600, 760), 290, 176, '가장자리와 나란한 줄', { size: 11.5 }), d.label(...P(480, 885), 290, 226, '가장자리가 물결 모양', { size: 11.5 }),
  d.ruler(292, 270, +((860 * dr.s) / 6 * 2).toFixed(1), 2),
], 62);
const bOyster = () => fig('③ 위에서 본 모습', 'beach-oyster', [10, 44, 380, 200], (d, P, dr) => [
  d.label(...P(640, 150), 110, 50, '얇은 층 5겹이 기왓장처럼', { size: 12 }), d.label(...P(840, 260), 300, 74, '꼭지 쪽(옛 층)', { size: 12 }),
  d.label(...P(150, 420), 14, 262, '가장 큰 층 · 가장자리가 날카로움', { size: 11.5 }), d.label(...P(560, 560), 262, 262, '모양이 들쭉날쭉', { size: 11.5 }),
  d.ruler(150, 282, +((880 * dr.s) / 7 * 2).toFixed(1), 2),
], 63);
const bSnail = () => fig('④ 위에서 본 모습(옆으로 누움)', 'beach-snail', [110, 32, 190, 262], (d, P, dr) => [
  d.label(...P(860, 700), 306, 214, '꼭지: 뾰족', { size: 12 }), d.label(...P(740, 520), 306, 120, '꼭지 → 입구로 한 바퀴씩 굵어짐(5바퀴)', { anchor: 'start', size: 11 }),
  d.label(...P(300, 450), 14, 62, '마지막 바퀴가 가장 큼', { size: 12 }), d.label(...P(90, 580), 14, 196, '입구는 모래 쪽(뒤집어 봄)', { size: 11.5 }),
  d.ruler(14, 282, +((820 * dr.s) / 2.5).toFixed(1), 1),
], 64);
// 안쪽 비교 — 「뒤집어 안쪽 보기」로 본 근육 자국(①은 2개, ②·③은 1개)
const bInside = () => pencilSvg(400, 230, (d) => [
  d.text(14, 22, '안쪽 — 동그란 근육 자국', { size: 14 }),
  d.line(S.ellipse(75, 120, 58, 44)), d.line(S.ellipse(38, 112, 10, 8), { w: 1 }), d.hatch(S.ellipse(38, 112, 10, 8), 1), d.line(S.ellipse(112, 112, 11, 9), { w: 1 }), d.hatch(S.ellipse(112, 112, 11, 9), 1),
  d.text(75, 190, '① 자국 2개(양쪽 끝)', { size: 12, anchor: 'middle' }),
  d.line('M200 72 L170 92 C150 120, 150 160, 200 172 C250 160, 250 120, 230 92 Z'), d.line('M200 72 L176 66 L182 84 M200 72 L224 66 L218 84', { w: 1 }), d.line(S.ellipse(200, 130, 16, 14), { w: 1 }), d.hatch(S.ellipse(200, 130, 16, 14), 1),
  d.text(200, 190, '② 가운데 큰 자국 1개', { size: 12, anchor: 'middle' }),
  d.line('M300 80 C330 70, 372 84, 382 110 C392 138, 370 168, 336 172 C306 176, 286 150, 290 124 C292 104, 284 88, 300 80 Z'), d.line(S.ellipse(350, 128, 12, 10), { w: 1 }), d.hatch(S.ellipse(350, 128, 12, 10), 2),
  d.text(336, 190, '③ 보랏빛 자국 1개', { size: 12, anchor: 'middle' }),
  d.text(200, 220, '자국 = 껍데기를 닫는 근육이 붙었던 자리', { size: 10.5, anchor: 'middle', dim: true }),
], { seed: 65 });
// 모래알 비교 — 1 mm 모눈 위에 돋보기로 본 크기(표본 모듈 PLACES.grain과 같다)
const bSand = () => pencilSvg(400, 230, (d) => {
  const grid = (x0, P, name) => { const c = 14, out = [d.text(x0 + 70, 40, name, { size: 13, anchor: 'middle' })]; let g = ''; for (let i = 0; i <= 10; i++) g += ` M${x0 + i * c} 52 L${x0 + i * c} ${52 + 10 * c} M${x0} ${52 + i * c} L${x0 + 10 * c} ${52 + i * c}`; out.push(d.sketch(g, 0.6));
    for (let k = 0; k < 9; k++) { const cx = x0 + 18 + (k % 3) * 46, cy = 70 + Math.floor(k / 3) * 40, r = (P.grain * c) / 2; out.push(d.line(S.ellipse(cx, cy, r, r * 0.85), { w: 1 })); }
    return out; };
  return [d.text(14, 22, '모래알(돋보기 · 한 칸 1 mm)', { size: 14 }), ...grid(30, BP.A, '장소 A 젖은 모래'), ...grid(230, BP.B, '장소 B 마른 모래'), d.text(200, 222, `A 한 알 ${BP.A.grain} mm쯤 · B 한 알 ${BP.B.grain} mm쯤`, { size: 11, anchor: 'middle', dim: true })];
}, { seed: 66 });

// ── 연못의 잠자리: 물속 유충과 물가의 허물·잠자리(초등) ── 3D 표본을 위에서 렌더한 스케치(tools/sketch, dfly-*)
// 자: 스케치의 몸길이 픽셀 ÷ 표본 길이(cm) = 1 cm의 픽셀 수(유충 760/2.5, 실잠자리 유충 770/2.2, 허물 675/2.5, 잠자리 850/4.5)
const dLarva = () => fig('① 위에서 본 모습', 'dfly-larva', [10, 50, 380, 170], (d, P, dr) => [
  d.label(...P(40, 118), 14, 40, '꼬리 끝 짧은 가시 5개', { size: 11.5 }), d.label(...P(470, 150), 230, 40, '등 위 날개싹 2쌍', { size: 12 }),
  d.label(...P(250, 250), 14, 240, '배 10마디 · 넓적하다', { size: 11.5 }), d.label(...P(600, 365), 14, 258, '다리 3쌍 — 모두 가슴에', { size: 11.5 }),
  d.label(...P(820, 212), 392, 240, '머리 아래 접힌 아랫입술', { anchor: 'end', size: 11.5 }), d.label(...P(750, 330), 392, 258, '머리 양옆 큰 겹눈', { anchor: 'end', size: 11.5 }),
  d.ruler(14, 276, +((760 * dr.s) / 2.5 * 2).toFixed(1), 2),
], 71);
const dDamsel = () => fig('② 위에서 본 모습', 'dfly-damsel', [10, 50, 380, 170], (d, P, dr) => [
  d.label(...P(60, 60), 14, 40, '꼬리 끝 잎 같은 것 3장(맥이 보임)', { size: 11.5 }), d.label(...P(330, 145), 14, 240, '배 10마디 · 가늘고 길다', { size: 11.5 }),
  d.label(...P(560, 170), 270, 40, '등 위 날개싹', { size: 12 }), d.label(...P(860, 170), 392, 240, '더듬이: ①보다 길다', { anchor: 'end', size: 11.5 }),
  d.label(...P(620, 370), 14, 258, '다리 3쌍', { size: 12 }), d.label(...P(735, 280), 392, 258, '눈이 머리 양옆으로 튀어나옴', { anchor: 'end', size: 11 }),
  d.ruler(14, 276, +((770 * dr.s) / 2.2 * 2).toFixed(1), 2),
], 72);
const dExuvia = () => fig('③ 위에서 본 모습(갈대 토막째)', 'dfly-exuvia', [10, 50, 380, 170], (d, P, dr) => [
  d.label(...P(560, 160), 250, 40, '등 가슴이 세로로 갈라짐', { size: 11.5 }), d.label(...P(540, 192), 392, 58, '흰 실 같은 것 4가닥', { anchor: 'end', size: 11.5 }),
  d.label(...P(60, 105), 14, 40, '갈대 줄기', { size: 12 }), d.label(...P(300, 150), 140, 244, '속이 비어 빛이 비침', { size: 11.5 }),
  d.label(...P(520, 330), 392, 262, '다리 끝이 줄기를 꽉 잡은 채 굳음', { anchor: 'end', size: 11 }), d.label(...P(150, 112), 14, 244, '꼬리 끝 가시', { size: 11.5 }),
  d.ruler(14, 278, +((675 * dr.s) / 2.5 * 2).toFixed(1), 2),
], 73);
const dAdult = () => fig('④ 위에서 본 모습', 'dfly-adult', [100, 32, 200, 250], (d, P, dr) => [
  d.label(...P(800, 120), 392, 44, '앞날개: 가늘다', { anchor: 'end', size: 11.5 }), d.label(...P(560, 880), 14, 214, '뒷날개: 밑동이 넓다', { size: 11.5 }),
  d.label(...P(840, 60), 392, 74, '날개 끝 가까이 검은 점', { anchor: 'end', size: 11 }), d.label(...P(820, 560), 392, 160, '큰 겹눈 2개(머리 대부분)', { anchor: 'end', size: 11 }),
  d.label(...P(300, 520), 14, 120, '배 10마디 · 가늘고 길다', { size: 11.5 }), d.label(...P(740, 690), 392, 214, '다리 3쌍 — 앞으로 모임', { anchor: 'end', size: 11 }),
  d.label(...P(660, 990), 392, 250, '그물 같은 맥 · 날개 4장', { anchor: 'end', size: 11 }),
  d.ruler(14, 278, +((850 * dr.s) / 4.5 * 3).toFixed(1), 3),
], 74);
// 유충과 허물 견주기 — 같은 자리를 세어 나란히(표본 모형의 수와 같다: 다리 6 · 날개싹 2쌍 · 배 10마디 · 꼬리 끝 가시 5)
const dCompare = () => pencilSvg(400, 230, (d) => {
  const rows = [['다리', '6개(가슴)', '6개(가슴)'], ['등 위 날개싹', '2쌍', '2쌍(자리)'], ['배 마디', '10', '10'], ['꼬리 끝 가시', '5개', '5개'], ['길이', '2.5 cm', '2.5 cm'], ['속', '차 있음', '비어 있음'], ['있던 곳', '물속(A)', '갈대(B)']];
  const out = [d.text(14, 22, '①과 ③ 나란히 세어 보기', { size: 14 }), d.text(170, 44, '① 유충', { size: 12.5, anchor: 'middle' }), d.text(300, 44, '③ 허물', { size: 12.5, anchor: 'middle' }), d.line('M20 52 L380 52', { w: 1.1 }), d.line('M110 32 L110 206 M235 32 L235 206', { w: 0.8 })];
  rows.forEach(([k, a, b], i) => { const y = 70 + i * 22; out.push(d.text(24, y, k, { size: 11.5 }), d.text(170, y, a, { size: 11.5, anchor: 'middle' }), d.text(300, y, b, { size: 11.5, anchor: 'middle' })); if (i === 4) out.push(d.line('M20 186 L380 186', { w: 0.6 })); });
  out.push(d.text(200, 224, '위 다섯 줄은 같고, 아래 두 줄만 다르다', { size: 10.5, anchor: 'middle', dim: true }));
  return out;
}, { seed: 75 });

// ── 나무와 풀의 줄기: 겉면(3D 표본을 옆에서 렌더한 스케치, stem-*) + 자른 면(연필 SVG, MEAS 값으로 그림) ──
// 자: 스케치 폭 = 토막 길이(MEAS.len cm). 나무 자른 면은 겉면 그림과 같은 비율, 풀 자른 면은 5배로 키움.
const ringPath = (cx, cy, r) => S.ellipse(cx, cy, +r.toFixed(1), +r.toFixed(1));
const treeX = (d, cx, cy, R, M, seed) => {
  const mm = R / (M.d * 5), wood = R - M.barkMm * mm, out = [];
  let rad = M.pith * mm; const edges = M.rings.map((w) => (rad += w * mm));
  out.push(d.line(ringPath(cx, cy, R), { w: 1.4 }), d.line(ringPath(cx, cy, wood), { w: 1.1 }));
  if (M.barkMm >= 2) { let p = ''; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2 + seed; p += `M${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R).toFixed(1)} L${(cx + Math.cos(a) * (R - M.barkMm * mm * 0.75)).toFixed(1)} ${(cy + Math.sin(a) * (R - M.barkMm * mm * 0.75)).toFixed(1)} `; } out.push(d.line(p, { w: 0.8, dark: 0.7 })); }
  edges.slice(0, -1).forEach((e) => out.push(d.line(ringPath(cx, cy, e), { w: 0.8, dark: 0.75 })));
  out.push(d.tone(ringPath(cx, cy, M.pith * mm), 0.6));
  return { out, mm, wood, edges };
};
// 이름표 자리: 왼쪽 글은 오른쪽 끝(anchor end)에서, 아래 글은 글 머리에서 지시선이 닿게 둔다 — 선이 글자를 긋지 않게.
const sideFig = (title, key, M, H, body, seed) => fig(title, key, [10, 30, 380, H], (d, P, dr) => body(d, P, dr, (dr.s * STROKES[key].w) / M.len), seed);
const xTitle = (d, y, t) => d.text(14, y, t, { size: 12.5 });
const stBark = () => sideFig('① 겉면(옆에서) · 자른 면', 'stem-bark', SM.bark, 92, (d, P, dr, pxcm) => {
  const cx = 300, cy = 228, R = (SM.bark.d / 2) * pxcm, x = treeX(d, cx, cy, R, SM.bark, 0.2), at = (rr, deg) => [+(cx + Math.cos((deg * Math.PI) / 180) * rr).toFixed(1), +(cy - Math.sin((deg * Math.PI) / 180) * rr).toFixed(1)];
  const crack = 0.2 + (10 / 18) * Math.PI * 2;
  return [d.label(...P(250, 80), 120, 140, '두꺼운 껍질 · 길게 갈라짐', { size: 11 }), d.label(...P(663, 147), 262, 158, '끈끈한 노란 방울', { size: 11 }), d.ruler(14, 134, +(pxcm * 2).toFixed(1), 2),
    ...x.out, xTitle(d, 184, '자른 면(같은 비율)'),
    d.label(+(cx + Math.cos(crack) * (R - 2)).toFixed(1), +(cy + Math.sin(crack) * (R - 2)).toFixed(1), 232, 200, '껍질의 곧은 금', { anchor: 'end', size: 11 }),
    d.label(...at(R - x.mm * 1.5, 175), 232, 222, `껍질 약 ${SM.bark.barkMm} mm`, { anchor: 'end', size: 11.5 }),
    d.label(...at(x.edges[2], 200), 232, 246, `둥근 줄 ${SM.bark.rings.length}개 · 간격이 고름`, { anchor: 'end', size: 11 }),
    d.label(cx, cy, 232, 270, '가운데 작은 심', { anchor: 'end', size: 11.5 })];
}, 81);
const stSmooth = () => sideFig('② 겉면(옆에서) · 자른 면', 'stem-smooth', SM.smooth, 92, (d, P, dr, pxcm) => {
  const cx = 300, cy = 228, R = (SM.smooth.d / 2) * pxcm, x = treeX(d, cx, cy, R, SM.smooth, 0), at = (rr, deg) => [+(cx + Math.cos((deg * Math.PI) / 180) * rr).toFixed(1), +(cy - Math.sin((deg * Math.PI) / 180) * rr).toFixed(1)];
  return [d.label(...P(200, 90), 110, 140, '매끈하고 붉은 밤색', { size: 11.5 }), d.label(...P(640, 150), 268, 158, '둘레 방향 짧은 점무늬', { size: 11 }), d.ruler(14, 134, +(pxcm * 2).toFixed(1), 2),
    ...x.out, xTitle(d, 184, '자른 면(같은 비율)'),
    d.label(...at(R - x.mm * 0.5, 160), 236, 204, `껍질이 아주 얇다(약 ${SM.smooth.barkMm} mm)`, { anchor: 'end', size: 11 }),
    d.label(...at((x.edges[0] + x.edges[1]) / 2, 180), 236, 228, '안쪽 줄 사이가 넓다', { anchor: 'end', size: 11 }),
    d.label(...at((x.edges[3] + x.edges[4]) / 2, 215), 236, 252, '바깥쪽 줄 사이는 좁다', { anchor: 'end', size: 11 }),
    d.label(cx, cy, 236, 276, `가운데 심 · 둥근 줄 ${SM.smooth.rings.length}개`, { anchor: 'end', size: 11 })];
}, 82);
const stSquare = () => sideFig('③ 겉면(옆에서) · 자른 면(5배)', 'stem-square', SM.square, 50, (d, P, dr, pxcm) => {
  const cx = 300, cy = 220, h = (SM.square.d / 2) * pxcm * 5, r = h * 0.3, q = (k) => `M${cx - k + r} ${cy - k} L${cx + k - r} ${cy - k} Q${cx + k} ${cy - k} ${cx + k} ${cy - k + r} L${cx + k} ${cy + k - r} Q${cx + k} ${cy + k} ${cx + k - r} ${cy + k} L${cx - k + r} ${cy + k} Q${cx - k} ${cy + k} ${cx - k} ${cy + k - r} L${cx - k} ${cy - k + r} Q${cx - k} ${cy - k} ${cx - k + r} ${cy - k} Z`;
  let dots = ''; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) dots += S.ellipse(cx + a * h * 0.74, cy + b * h * 0.74, 5, 5) + ' ';
  for (let i = 0; i < 4; i++) for (let k = 1; k < 4; k++) { const t = -1 + k / 2, pt = [[t, -1], [1, t], [t, 1], [-1, t]][i]; dots += S.ellipse(cx + pt[0] * h * 0.8, cy + pt[1] * h * 0.8, 2.2, 2.2) + ' '; }
  return [d.label(...P(150, 40), 60, 104, '모서리마다 굵은 줄', { size: 11.5 }), d.label(...P(420, 8), 185, 104, '잔털이 많다', { size: 11.5 }), d.ruler(296, 96, +(pxcm * 2).toFixed(1), 2),
    d.line(q(h), { w: 1.4 }), d.line(q(h * 0.84), { w: 0.8, dark: 0.6 }), d.tone(dots, 0.8), xTitle(d, 150, '자른 면(5배로 키움)'),
    d.label(cx - h * 0.74, cy - h * 0.74, 226, 182, '모서리 4곳에 굵은 점', { anchor: 'end', size: 11 }), d.label(cx - h * 0.8, cy, 226, 210, '가장자리에 작은 점', { anchor: 'end', size: 11 }),
    d.label(cx - 6, cy + 14, 226, 240, '속이 하얗게 차 있다', { anchor: 'end', size: 11.5 }), d.text(226, 274, '둥근 줄(나이테) 없음', { anchor: 'end', size: 11 })];
}, 83);
const stHollow = () => sideFig('④ 겉면(옆에서) · 자른 면(5배)', 'stem-hollow', SM.hollow, 44, (d, P, dr, pxcm) => {
  const cx = 300, cy = 220, R = (SM.hollow.d / 2) * pxcm * 5, ri = R * 0.72, mid = (R + ri) / 2;
  let dots = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; dots += S.ellipse(cx + Math.cos(a) * mid, cy + Math.sin(a) * mid, 2.2, 2.2) + ' '; }
  const dot = (k) => [+(cx + Math.cos((k / 16) * Math.PI * 2) * mid).toFixed(1), +(cy + Math.sin((k / 16) * Math.PI * 2) * mid).toFixed(1)];
  return [d.label(...P(270, 30), 110, 100, '줄기를 감싼 잎', { size: 11.5 }), d.label(...P(440, 44), 205, 100, '볼록한 마디', { size: 11.5 }), d.ruler(296, 92, +(pxcm * 2).toFixed(1), 2),
    d.line(ringPath(cx, cy, R), { w: 1.4 }), d.line(ringPath(cx, cy, ri), { w: 1.1 }), d.tone(dots, 0.8), xTitle(d, 150, '자른 면(5배로 키움)'),
    d.label(...dot(10), 236, 186, '벽에 작은 점이 고리 모양으로', { anchor: 'end', size: 10.5 }), d.label(cx - 12, cy, 236, 216, '속이 비었다(빨대처럼)', { anchor: 'end', size: 11.5 }),
    d.label(...dot(7), 236, 246, '벽이 얇다', { anchor: 'end', size: 11.5 }), d.text(236, 274, '둥근 줄(나이테) 없음', { anchor: 'end', size: 11 })];
}, 84);
// 견주기 표 — 값은 MEAS에서
const cmpTable = (title, cols, rows, foot, seed) => pencilSvg(400, 230, (d) => {
  const out = [d.text(14, 22, title, { size: 14 }), d.text(195, 44, cols[0], { size: 12.5, anchor: 'middle' }), d.text(315, 44, cols[1], { size: 12.5, anchor: 'middle' }), d.line('M20 52 L380 52', { w: 1.1 }), d.line('M130 32 L130 206 M258 32 L258 206', { w: 0.8 })];
  rows.forEach(([k, a, b], i) => { const y = 70 + i * 22; out.push(d.text(24, y, k, { size: 11.5 }), d.text(195, y, a, { size: 11, anchor: 'middle' }), d.text(315, y, b, { size: 11, anchor: 'middle' })); });
  out.push(d.text(200, 224, foot, { size: 10.5, anchor: 'middle', dim: true }));
  return out;
}, { seed });
const stTrees = () => cmpTable('①과 ② 나란히(나무끼리)', ['① 거친 껍질', '② 매끈한 껍질'], [['굵기(지름)', `${SM.bark.d} cm`, `${SM.smooth.d} cm`], ['껍질 두께', `약 ${SM.bark.barkMm} mm`, `약 ${SM.smooth.barkMm} mm`], ['둥근 줄', `${SM.bark.rings.length}개`, `${SM.smooth.rings.length}개`], ['줄 간격', '고르다', '안쪽 넓고 바깥 좁다'], ['껍질 벗기기', '두꺼운 조각으로', '얇게 말리며'], ['구부리기', '거의 안 휨', '거의 안 휨'], ['가운데', '심이 있다', '심이 있다']], '둘 다 둥근 줄과 심이 있고 단단하다', 85);
const stHerbs = () => cmpTable('③과 ④ 나란히(풀끼리)', ['③ 네모난 줄기', '④ 마디 줄기'], [['굵기(지름)', `${SM.square.d} cm`, `${SM.hollow.d} cm`], ['자른 면 모양', '네모', '둥근 고리'], ['속', '하얗게 차 있다', '비어 있다'], ['겉', '잔털 · 모서리 줄', '매끈 · 마디와 감싼 잎'], ['둥근 줄', '없다', '없다'], ['구부리기', '잘 휨 · 모서리가 꺾임', '아주 잘 휨 · 다시 펴짐'], ['누르기', '초록 물이 나옴', '납작해짐(마디는 단단)']], '둘 다 초록이고 둥근 줄이 없으며 잘 휜다', 86);

// ── 덩굴식물 5종: 3D 표본을 비스듬히 옆에서 렌더한 스케치(vine-*) + 붙잡는 부분 확대 원 ──
// 그림은 왼쪽 세로 칸, 이름표는 오른쪽(지시선이 글 머리로 들어오게 anchor start).
const vineFig = (title, key, labels, mag, seed) => fig(title, key, [8, 30, 168, 264], (d, P, dr) => {
  const out = labels.map(([px, py, y, t]) => d.label(...P(px, py), 188, y, t, { size: 11 }));
  if (mag) { const [px, py, cap] = mag, [fx, fy] = P(px, py); out.push(d.loupe(dr, key, 318, 236, 50, fx, fy, 3.2), d.text(318, 298, cap, { size: 10.5, anchor: 'middle' })); }
  return out;
}, seed);
const vTwine = () => vineFig('① 비스듬히 옆에서 본 모습', 'vine-twine', [[590, 310, 48, '줄기 끝이 둘레를 더듬듯 휨'], [650, 640, 74, '심장 모양 잎(홑잎, 약 5 cm)'], [720, 820, 100, '나팔 모양 꽃 · 보라'], [470, 1050, 126, '줄기가 막대를 빙빙 감음'], [500, 1300, 152, '가는 줄기 · 잔털']], [480, 1110, '감은 줄기(3배) — 덩굴손 없음'], 91);
const vTendril = () => vineFig('② 비스듬히 옆에서 본 모습', 'vine-tendril', [[470, 420, 48, '용수철 모양 덩굴손'], [620, 580, 74, '덩굴손 끝이 그물을 감음'], [420, 760, 100, '노란 별 모양 꽃(5갈래)'], [460, 860, 126, '손바닥 모양 잎 · 꺼칠'], [390, 1080, 152, '굵은 줄기 · 거친 털']], [470, 430, '덩굴손(3배) — 가운데가 용수철'], 92);
const vPad = () => vineFig('③ 비스듬히 옆에서 본 모습', 'vine-pad', [[640, 250, 48, '돌담(벽돌)에 붙어 오름'], [380, 520, 74, '세 갈래 잎 · 반짝임'], [450, 400, 100, '덩굴손이 여러 갈래'], [380, 1050, 126, '아래쪽 줄기는 갈색 · 단단']], [450, 405, '덩굴손 끝 동그란 빨판(3배)'], 93);
const vHook = () => vineFig('④ 비스듬히 옆에서 본 모습', 'vine-hook', [[420, 300, 48, '막대를 감음 — ①과 반대 방향'], [560, 800, 74, '깊게 5갈래 · 톱니 잎'], [700, 1080, 100, '잎이 꺼칠 · 털'], [420, 960, 126, '줄기에 잔가시']], [420, 1000, '아래로 굽은 잔가시(3배)'], 94);
const vLeaftip = () => vineFig('⑤ 비스듬히 옆에서 본 모습', 'vine-leaftip', [[450, 650, 48, '흰 나비 모양 꽃'], [200, 790, 74, '작은 잎 2쌍(겹잎)'], [620, 1000, 100, '잎 끝 덩굴손이 끈을 감음'], [480, 1490, 126, '잎자루 밑 큰 턱잎'], [450, 1620, 152, '매끈한 청록색 줄기']], [610, 1000, '겹잎 끝의 덩굴손(3배)'], 95);
const vOrder = ['twine', 'tendril', 'pad', 'hook', 'leaftip'];
const vCompare = () => cmpTable('물방울과 휘는 정도', ['물방울', '휘는 정도'], vOrder.map((id, i) => [`${'①②③④⑤'[i]} ${{ twine: '막대 감기', tendril: '덩굴손', pad: '빨판', hook: '잔가시', leaftip: '잎 끝 덩굴손' }[id]}`, VT[id].water === 'bead' ? '맺혀 굴러떨어짐' : '퍼져서 젖음', FLEX_NAME[VT[id].flex]]), '반짝이거나 매끈한 잎(③⑤)만 물방울이 맺혔다', 96);
// 생활에 쓰기 — ②의 용수철 덩굴손 + ③의 빨판으로 만든 「창에 붙이는 늘어나는 지지대」(예시 아이 생각, 그림은 연필 도형)
const vInvent = () => pencilSvg(400, 260, (d) => {
  let coil = 'M152 96'; for (let i = 1; i <= 22; i++) { const x = 152 + i * 7.5, y = 96 + (i % 2 ? -9 : 9); coil += ` Q${x - 3.7} ${y} ${x} 96`; }
  return [d.text(14, 22, '창에 붙이는 늘어나는 지지대', { size: 14 }),
    d.line('M40 40 L40 230 M40 40 L132 40 L132 230', { w: 1.6 }), d.sketch('M50 50 L122 50 L122 220 L50 220 Z'), d.text(86, 246, '유리창', { size: 11, anchor: 'middle' }),
    d.line(S.ellipse(140, 96, 10, 14), { w: 1.4 }), d.tone(S.ellipse(140, 96, 10, 14), 0.18), d.line(coil, { w: 1.1 }),
    d.line('M311 232 L299 192 L361 192 L349 232 Z', { w: 1.4 }), d.line('M330 192 C328 160, 333 128, 330 88', { w: 1.3 }),
    d.line('M330 150 C346 140, 362 144, 368 154 C352 160, 340 160, 330 150', { w: 0.9 }), d.line('M330 124 C314 114, 298 118, 292 128 C308 134, 320 134, 330 124', { w: 0.9 }),
    d.line('M318 96 C334 86, 346 100, 334 108 C322 113, 316 101, 327 93', { w: 1.3 }),
    d.label(140, 84, 150, 54, '③처럼 빨판으로 유리에 붙인다', { size: 11 }), d.label(206, 104, 146, 172, '②처럼 늘었다 줄었다 하는 줄', { size: 11 }),
    d.label(338, 104, 300, 70, '줄기를 감는 고리', { size: 11 }), d.text(330, 252, '어린 모종 화분', { size: 11, anchor: 'middle' })];
}, { seed: 97 });

// ── 공원의 돌 5종: 3D 표본을 비스듬히 위에서 렌더한 스케치(rock-*) + 돋보기로 본 알갱이(연필로 손으로 그림) ──
// 스케치는 윤곽만 남아 알갱이가 잘 안 보이므로, 오른쪽 아래 확대 원에 알갱이를 따로 그린다(아이 보고서도 그렇게 그린다).
const rkRand = (seed) => { let t = seed * 9301 + 49297; return () => ((t = (t * 9301 + 49297) % 233280) / 233280); };
const blob = (r, x, y, s, k = 6) => { let p = ''; for (let i = 0; i < k; i++) { const a = (i / k) * Math.PI * 2 + r() * 0.6, rr = s * (0.65 + r() * 0.45); p += `${i ? ' L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr * 0.85).toFixed(1)}`; } return p + ' Z'; };
// 확대 원 안 그림(가운데 cx, cy · 반지름 R) — 돌마다 본 것만: 맞물린 세 가지 알갱이 · 구멍 · 둥근 자갈 · 모래알 · 얇은 층
const GRAIN = {
  granite: (d, cx, cy, R) => { const r = rkRand(7), out = []; let i = 0; for (let gy = -R; gy < R; gy += 15) for (let gx = -R + (gy / 15 % 2 ? 7 : 0); gx < R; gx += 15) { const x = cx + gx + (r() - 0.5) * 5, y = cy + gy + (r() - 0.5) * 5; if (Math.hypot(x - cx, y - cy) > R + 4) continue; const k = i++ % 3, path = blob(r, x, y, k ? 7.5 : 5); out.push(k === 0 ? d.hatch(path, 2) : k === 1 ? d.tone(path, 0.16) : '', d.line(path, { w: 0.8, dark: 0.7 })); } return out; },
  basalt: (d, cx, cy, R) => { const r = rkRand(8), out = [d.tone(S.ellipse(cx, cy, R, R), 0.22)]; for (let i = 0; i < 60; i++) { const a = r() * 6.3, q = Math.sqrt(r()) * R; out.push(d.line(`M${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q).toFixed(1)} l0.6 0.4`, { w: 1, dark: 0.5 })); } [[-16, -14, 9], [14, -6, 12], [-6, 16, 7], [20, 20, 6], [-24, 6, 5]].forEach(([x, y, s]) => { const e = S.ellipse(cx + x, cy + y, s, s * 0.7); out.push(d.tone(e, 0.55), d.line(e, { w: 1.1 })); }); return out; },
  conglo: (d, cx, cy, R) => { const r = rkRand(9), out = []; for (let i = 0; i < 90; i++) { const a = r() * 6.3, q = Math.sqrt(r()) * R; out.push(d.line(S.ellipse(+(cx + Math.cos(a) * q).toFixed(1), +(cy + Math.sin(a) * q).toFixed(1), 0.9, 0.8), { w: 0.6, dark: 0.55 })); } [[-14, -12, 14, 10, 0.1], [16, -8, 11, 9, 0.3], [-4, 18, 13, 8, 0], [22, 18, 7, 6, 0.2]].forEach(([x, y, a, b, t]) => { const e = S.ellipse(cx + x, cy + y, a, b); out.push(t ? d.tone(e, t) : '', d.line(e, { w: 1.2 })); }); return out; },
  sand: (d, cx, cy, R) => { const r = rkRand(10), out = []; for (let i = 0; i < 150; i++) { const a = r() * 6.3, q = Math.sqrt(r()) * R; out.push(d.line(S.ellipse(+(cx + Math.cos(a) * q).toFixed(1), +(cy + Math.sin(a) * q).toFixed(1), 2.2, 1.8), { w: 0.6, dark: 0.6 })); } out.push(d.sketch(`M${cx - R} ${cy - 10} L${cx + R} ${cy - 13} M${cx - R} ${cy + 16} L${cx + R} ${cy + 13}`, 1.4)); return out; },
  mud: (d, cx, cy, R) => { const out = [d.tone(S.ellipse(cx, cy, R, R), 0.12)]; for (let y = -R + 8; y < R; y += 9) out.push(d.line(`M${cx - R} ${cy + y} C${cx - R / 3} ${cy + y - 1.5}, ${cx + R / 3} ${cy + y + 1.5}, ${cx + R} ${cy + y}`, { w: 0.7, dark: 0.55 })); return out; },
};
// labels = [[px, py, 글 x, 글 y, 글, anchor?]] (스케치 픽셀 → 이름표), mag = [px, py, 확대 원 아래 글]
// labels = [[px, py, 글]] (스케치 픽셀) — 오른쪽 한 줄로, 가리키는 자리가 위인 것부터(지시선이 서로 덜 엇갈리게). mag = [px, py, 확대 원 아래 글]
const rockFig = (title, id, labels, mag, seed) => fig(title, `rock-${id}`, [12, 34, 226, 150], (d, P, dr) => {
  const w = STROKES[`rock-${id}`].w * dr.s, cx = 328, cy = 236, R = 46, [fx, fy] = P(mag[0], mag[1]);
  return [...[...labels].sort((a, b) => a[1] - b[1]).map(([px, py, t], i) => d.label(...P(px, py), 252, 46 + i * 25, t, { size: 11 })),
    dim(d, dr.x, 204, +(dr.x + w).toFixed(1), 204), d.text(+(dr.x + w / 2).toFixed(1), 222, `가장 긴 곳 약 ${RK[id].cm} cm`, { size: 11, anchor: 'middle' }),
    d.magnifier(cx, cy, R, GRAIN[id](d, cx, cy, R).join(''), [fx, fy, 7]), d.text(cx, 296, mag[2], { size: 10.5, anchor: 'middle' })];
}, seed);
const rGranite = () => rockFig('① 비스듬히 위에서 본 모습', 'granite', [[480, 60, '밝은 회색 바탕'], [600, 280, '검은 점이 고루 박힘'], [700, 380, '분홍 알갱이 · 반짝임'], [790, 470, '모가 난 깨진 면'], [560, 560, '못으로 긁어도 자국만']], [420, 330, '알갱이 3가지가 맞물림(5배)'], 101);
const rBasalt = () => rockFig('② 비스듬히 위에서 본 모습', 'basalt', [[600, 60, '검은색 · 알갱이 안 보임'], [790, 390, '구멍 둘레가 매끈'], [595, 195, '작은 구멍이 많다'], [700, 520, '못으로 긁어도 자국만']], [540, 270, '구멍(5배) · 속이 비었다'], 102);
const rConglo = () => rockFig('③ 비스듬히 위에서 본 모습', 'conglo', [[470, 40, '둥근 자갈이 박힘'], [650, 340, '자갈 색이 여러 가지'], [720, 440, '자갈 사이는 모래'], [560, 600, '긁으면 모래가 떨어짐']], [560, 520, '자갈(5배) · 모서리가 둥글다'], 103);
const rSand = () => rockFig('④ 비스듬히 위에서 본 모습', 'sand', [[400, 80, '누런 갈색'], [600, 250, '모래알이 보인다'], [860, 330, '옆면에 줄무늬(층)'], [650, 480, '물이 금방 스며 얼룩']], [450, 250, '모래알(5배) · 크기가 고르다'], 104);
const rMud = () => rockFig('⑤ 비스듬히 위에서 본 모습', 'mud', [[400, 40, '짙은 회색 · 매끈'], [600, 200, '알갱이가 안 보인다'], [860, 260, '옆면에 얇은 층'], [600, 390, '못으로 쉽게 긁혀 가루가 남']], [450, 220, '매끈한 면(5배) · 얇은 층만'], 105);
const rOrder = ['granite', 'basalt', 'conglo', 'sand', 'mud'];
// 보고서 글의 「확인한 것」(지난 일로) — 모형 값(HARD_NAME·WATER_NAME)과 같은 뜻
const HARD_DID = ['', '쉽게 긁혀 가루가 남았다', '바탕이 긁혀 알갱이가 떨어졌다', '긁히지 않고 못 자국만 남았다'];
const WATER_DID = { stay: '그대로 맺혀 있었다', slow: '천천히 스며들었다', fast: '금방 스며 어두운 얼룩이 졌다' };
// 다섯 돌 견주기 표(알갱이 · 긁기 · 물)
const GRAIN_SHORT = { granite: '크다 · 맞물림', basalt: '안 보임 · 구멍', conglo: '자갈 + 모래', sand: '모래알', mud: '안 보임' };
const rCompare = () => pencilSvg(400, 230, (d) => {
  const X = [24, 150, 262, 350], out = [d.text(14, 22, '다섯 돌 나란히', { size: 14 }), d.line('M20 52 L386 52', { w: 1.1 }), d.line('M112 32 L112 192 M206 32 L206 192 M312 32 L312 192', { w: 0.8 })];
  ['알갱이', '쇠못 긁기', '물 한 방울'].forEach((t, i) => out.push(d.text(X[i + 1], 44, t, { size: 12, anchor: 'middle' })));
  rOrder.forEach((id, i) => { const y = 72 + i * 26, R0 = RK[id]; out.push(d.text(X[0], y, `${'①②③④⑤'[i]} ${R0.color.split(' · ')[0]}`, { size: 11 }), d.text(X[1] + 9, y, GRAIN_SHORT[id], { size: 10.5, anchor: 'middle' }), d.text(X[2], y, ['', '쉽게 긁힘', '바탕이 긁힘', '자국만'][R0.hard], { size: 10.5, anchor: 'middle' }), d.text(X[3], y, { stay: '맺혀 있음', slow: '천천히 스밈', fast: '금방 스밈' }[R0.water], { size: 10.5, anchor: 'middle' })); });
  out.push(d.text(200, 218, '알갱이 사이가 성긴 ③④는 물이 금방 스몄다', { size: 10.5, anchor: 'middle', dim: true }));
  return out;
}, { seed: 106 });
// 옆에서 본 층 — ④ 모래알 층(두껍다)과 ⑤ 얇은 층
const rLayers = () => pencilSvg(400, 220, (d) => {
  const side = (x, w, h, n, label, mm) => { const top = 150 - h, out = [d.line(`M${x} 150 L${x + w} 150 L${x + w - 8} ${top + 6} C${x + w * 0.6} ${top - 4}, ${x + w * 0.3} ${top + 2}, ${x + 10} ${top + 4} Z`, { w: 1.4 })]; for (let i = 1; i < n; i++) { const y = 150 - (h * i) / n; out.push(d.line(`M${x + 3} ${y.toFixed(1)} C${x + w * 0.35} ${(y - 1.5).toFixed(1)}, ${x + w * 0.65} ${(y + 1.5).toFixed(1)}, ${x + w - 4} ${y.toFixed(1)}`, { w: 0.8, dark: 0.6 })); } out.push(d.text(x + w / 2, 176, label, { size: 11.5, anchor: 'middle' }), d.text(x + w / 2, 196, mm, { size: 10.5, anchor: 'middle', dim: true })); return out; };
  return [d.text(14, 22, '옆에서 본 층(④와 ⑤)', { size: 14 }), ...side(30, 160, 72, 5, '④ 층 5개 · 두께가 고르지 않다', '한 층 약 3~5 mm'), ...side(222, 150, 44, 11, '⑤ 층이 아주 얇다', '한 층 약 1 mm'), d.label(110, 96, 140, 52, '층마다 모래알 크기가 조금 다르다', { size: 10.5 }), d.label(296, 122, 250, 72, '손톱으로 얇게 떨어짐', { size: 10.5 })];
}, { seed: 107 });

// ── 씨앗 5종: 3D 표본 스케치(seed-*) + 퍼지는 데 쓰는 부분을 연필로 크게 그린 확대 원 ──
// labels = [[px, py, 글]] — 오른쪽 한 줄로(가리키는 자리가 위인 것부터). mag = [px, py, 확대 원 아래 글, 그리는 함수(d, cx, cy, R)]
const seedFig = (title, key, box, lx, labels, mag, foot, seed) => fig(title, key, box, (d, P, dr) => {
  const w = STROKES[key].w * dr.s, cx = 328, cy = 236, R = 46, [fx, fy] = P(mag[0], mag[1]), wide = box[2] > 200;
  return [...[...labels].sort((a, b) => a[1] - b[1]).map(([px, py, t], i) => d.label(...P(px, py), lx, 46 + i * 25, t, { size: 11 })),
    ...(wide ? [dim(d, dr.x, 204, +(dr.x + w).toFixed(1), 204), d.text(+(dr.x + w / 2).toFixed(1), 222, foot[0], { size: 11, anchor: 'middle' }), d.text(14, 252, foot[1], { size: 11 })] : []),
    d.magnifier(cx, cy, R, mag[3](d, cx, cy, R).join(''), [fx, fy, 7]), d.text(cx, 296, mag[2], { size: 10.5, anchor: 'middle' })];
}, seed);
const fan = (d, x, y, n, len, a0, a1) => { let p = ''; for (let i = 0; i < n; i++) { const a = a0 + (i / (n - 1)) * (a1 - a0); p += `M${x} ${y} L${(x + Math.cos(a) * len).toFixed(1)} ${(y + Math.sin(a) * len).toFixed(1)} `; } return d.line(p, { w: 0.6, dark: 0.6 }); };
const sWing = () => seedFig('① 위에서 본 모습', 'seed-wing', [12, 40, 226, 150], 252, [[100, 60, '씨: 단단하고 볼록'], [600, 80, '얇은 날개 · 줄무늬'], [860, 120, '날개 끝은 둥글다'], [450, 215, '아래 가장자리가 두껍다']], [120, 100, '씨와 날개가 붙은 곳(5배)', (d, cx, cy) => [d.line(S.ellipse(cx - 18, cy + 4, 22, 16), { w: 1.3 }), d.tone(S.ellipse(cx - 18, cy + 4, 22, 16), 0.2), d.line(`M${cx + 2} ${cy - 8} C${cx + 20} ${cy - 20}, ${cx + 40} ${cy - 22}, ${cx + 50} ${cy - 24} M${cx + 2} ${cy + 16} L${cx + 50} ${cy + 10}`, { w: 1.1 }), fan(d, cx + 2, cy + 8, 7, 50, -0.45, 0.05)]], [`가장 긴 곳 약 ${SD.wing.cm} cm`, `떨어질 때: 빙글빙글 돌며 · 2 m에서 약 ${SD.wing.fall}초`], 111);
const sPara = () => seedFig('② 옆에서 본 모습', 'seed-para', [12, 34, 226, 150], 252, [[200, 130, '흰 솜털 60가닥쯤'], [330, 40, '우산처럼 둥글게 펼쳐짐'], [620, 345, '솜털이 한 점에 모임'], [720, 380, '가는 자루'], [850, 450, '씨: 가늘고 갈색']], [620, 345, '솜털이 모인 곳(5배)', (d, cx, cy) => [fan(d, cx + 20, cy + 14, 13, 58, Math.PI * 1.05, Math.PI * 1.75), d.line(`M${cx + 20} ${cy + 14} L${cx + 46} ${cy + 26}`, { w: 1.4 }), d.line(S.ellipse(cx + 20, cy + 14, 3, 3), { w: 1.2 })]], [`가장 긴 곳 약 ${SD.para.cm} cm`, `떨어질 때: 흔들흔들 · 2 m에서 약 ${SD.para.fall}초`], 112);
const sHook = () => seedFig('③ 옆에서 본 모습', 'seed-hook', [12, 34, 226, 150], 252, [[180, 110, '끝이 굽은 갈고리 가시'], [450, 330, '럭비공 모양 · 누런 갈색'], [860, 290, '양 끝에 굵은 뿔 2개'], [400, 545, '가시가 빽빽']], [180, 110, '갈고리 가시 하나(5배)', (d, cx, cy) => [d.line(`M${cx - 10} ${cy + 40} C${cx - 8} ${cy + 10}, ${cx - 6} ${cy - 18}, ${cx + 2} ${cy - 30} C${cx + 10} ${cy - 40}, ${cx + 24} ${cy - 36}, ${cx + 22} ${cy - 22}`, { w: 2.2 }), d.line(`M${cx - 40} ${cy + 40} Q${cx} ${cy + 34} ${cx + 40} ${cy + 40}`, { w: 1 }), d.tone(`M${cx - 40} ${cy + 40} Q${cx} ${cy + 34} ${cx + 40} ${cy + 40} L${cx + 40} ${cy + 48} L${cx - 40} ${cy + 48} Z`, 0.2)]], [`가장 긴 곳 약 ${SD.hook.cm} cm`, '털옷에 대었다 떼니 가시가 걸려 함께 들려 옴'], 113);
const sPod = () => seedFig('④ 옆에서 본 모습', 'seed-pod', [12, 40, 226, 150], 252, [[480, 40, '잔털 · 초록'], [60, 90, '꼭지'], [520, 205, '세로 줄 5개(껍질 조각)'], [880, 212, '끝이 뾰족']], [500, 250, '가로로 자른 면(5배) · 씨', (d, cx, cy, R) => { const out = [d.line(S.ellipse(cx, cy, 34, 34), { w: 1.3 })]; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; out.push(d.line(`M${cx} ${cy} L${(cx + Math.cos(a) * 34).toFixed(1)} ${(cy + Math.sin(a) * 34).toFixed(1)}`, { w: 0.9 })); const b = a + Math.PI / 5; out.push(d.hatch(S.ellipse(+(cx + Math.cos(b) * 16).toFixed(1), +(cy + Math.sin(b) * 16).toFixed(1), 7, 7), 2), d.line(S.ellipse(+(cx + Math.cos(b) * 16).toFixed(1), +(cy + Math.sin(b) * 16).toFixed(1), 7, 7), { w: 0.9 })); } return out; }], [`가장 긴 곳 약 ${SD.pod.cm} cm`, `건드리면 터져 씨가 약 ${SD.pod.burst} cm까지 튐`], 114);
const sBerry = () => seedFig('⑤ 옆에서 본 모습', 'seed-berry', [10, 30, 130, 262], 156, [[345, 150, '가는 꼭지'], [150, 640, '빨갛고 윤기 남'], [620, 860, `지름 약 ${SD.berry.cm} cm · 말랑`], [330, 1140, '아래에 꽃받침 자국']], [380, 820, '반으로 가른 면(5배)', (d, cx, cy) => [d.line(S.ellipse(cx, cy, 34, 40), { w: 1.4 }), d.tone(S.ellipse(cx, cy, 34, 40), 0.1), d.hatch(S.ellipse(cx, cy, 12, 24), 2), d.line(S.ellipse(cx, cy, 12, 24), { w: 1.2 })]], ['', ''], 115);
const sOrder = ['wing', 'para', 'hook', 'pod', 'berry'];
// 떨어지는 시간 막대그래프(세 번 잰 평균, 2 m)
const sFall = () => pencilSvg(400, 230, (d) => {
  const x0 = 70, W = 260, max = 8, out = [d.text(14, 22, '2 m에서 떨어지는 시간(세 번 잰 평균)', { size: 13.5 }), d.line(`M${x0} 36 L${x0} 192 L${x0 + W + 10} 192`, { w: 1.1 })];
  for (let s = 0; s <= max; s += 2) out.push(d.line(`M${x0 + (s / max) * W} 192 L${x0 + (s / max) * W} 197`, { w: 0.8 }), d.text(x0 + (s / max) * W, 210, `${s}초`, { size: 10, anchor: 'middle' }));
  sOrder.forEach((id, i) => { const y = 46 + i * 29, bw = (SD[id].fall / max) * W, bar = `M${x0} ${y} L${(x0 + bw).toFixed(1)} ${y} L${(x0 + bw).toFixed(1)} ${y + 18} L${x0} ${y + 18} Z`; out.push(d.text(14, y + 14, '①②③④⑤'[i], { size: 12 }), d.line(bar, { w: 1 }), d.hatch(bar, 1), d.text(+(x0 + bw + 6).toFixed(1), y + 14, `${SD[id].fall}초`, { size: 10.5 })); });
  return out;
}, { seed: 116 });

// ⑤~⑧(제25회 중학교 문제지는 8종) — 3D 표본 렌더 스케치(water-mars·cerat·alisma·typha)
const waterMars = () => fig('⑤ 옆에서 본 모습', 'water-mars', [10, 34, 380, 230], (d, P, dr) => [
  d.label(...P(460, 40), 300, 44, '작은잎 4장이 십자로', { size: 12 }), d.label(...P(330, 300), 40, 128, '잎자루: 가늘고 길게 휨', { size: 12 }),
  d.label(...P(380, 520), 40, 268, '흙 속 뿌리줄기', { size: 12 }), d.label(...P(450, 560), 300, 284, '마디마다 뿌리', { size: 12 }),
  d.loupe(dr, 'water-mars', 352, 196, 34, ...P(640, 178), 2.2), d.text(352, 246, '작은잎 확대: 부채꼴', { size: 10.5, anchor: 'middle', dim: true }),
], 51);
const waterCerat = () => fig('⑥ 옆에서 본 모습', 'water-cerat', [10, 34, 290, 250], (d, P, dr) => [
  d.label(...P(500, 40), 300, 40, '줄기 끝: 잎이 빽빽', { size: 12 }), d.label(...P(110, 330), 14, 290, '마디마다 잎 9장쯤 돌려남', { size: 11.5 }),
  d.label(...P(830, 470), 230, 290, '뿌리가 없다', { size: 12 }),
  d.loupe(dr, 'water-cerat', 346, 120, 36, ...P(110, 520), 3), d.text(346, 172, '잎 확대: Y자로 갈라짐', { size: 10.5, anchor: 'middle', dim: true }),
], 52);
const waterAlisma = () => fig('⑦ 옆에서 본 모습', 'water-alisma', [70, 30, 150, 265], (d, P, dr) => [
  d.label(...P(560, 450), 250, 120, '질경이 모양 잎(물 밖)', { size: 12 }), d.label(...P(470, 80), 250, 44, '꽃잎 3장인 흰 꽃', { size: 12 }),
  d.label(...P(400, 300), 14, 268, '꽃대: 가지 3개씩 돌려남', { size: 11.5 }), d.label(...P(330, 900), 14, 230, '긴 잎자루', { size: 12 }), d.label(...P(390, 1690), 250, 286, '흙 속 뿌리', { size: 12 }),
  d.loupe(dr, 'water-alisma', 330, 196, 34, ...P(560, 420), 2.6), d.text(330, 246, '잎맥: 휘며 나란히', { size: 10.5, anchor: 'middle', dim: true }),
], 53);
const waterTypha = () => fig('⑧ 옆에서 본 모습', 'water-typha', [80, 30, 140, 265], (d, P) => [
  d.label(...P(300, 470), 250, 90, '갈색 소시지 모양 이삭', { size: 12 }), d.label(...P(296, 250), 250, 50, '가는 노란 이삭', { size: 12 }),
  d.label(...P(487, 760), 250, 150, '칼 모양 긴 잎 · 나란히맥', { size: 12 }), d.label(...P(292, 1600), 250, 280, '흙 속 뿌리줄기', { size: 12 }),
  d.text(14, 250, '사람 키만큼 큼', { size: 11, dim: true }),
], 54);
export const SAMPLES = {
  'observe-insects': {
    who: { name: '김예시', grade: '4학년 2반', date: '2026-05-16' },
    target: '장소 A: 학교 뒤뜰 큰 나무 아래 — 햇빛이 거의 안 들고, 마른 갈색 풀이 많음\n장소 B: 운동장 옆 풀밭 — 햇빛이 잘 들고, 짧은 연두색 풀\n대상: 메뚜기 무리 곤충 ①②③ (이름을 몰라 번호로 씀)',
    table: [['①', '갈색, 더듬이가 몸보다 긺', '1', '0'], ['②', '연두색, 몸이 길고 머리가 뾰족', '0', '2'], ['③', '연두·갈색, 등에 밝은 줄', '0', '1']],
    obs: [
      { label: '①', draw: cricket, text: '[본 것] 몸은 갈색이고 납작하다. 더듬이가 몸보다 길다(몸 2.2 cm, 더듬이 약 3 cm). 앞날개 두 장이 등 위에 포개져 있고 배를 반쯤 덮는다. 뒷다리 넓적다리가 굵고 종아리에 가시가 있다. 꼬리 끝에 털 같은 것이 2개 있다.\n[확인한 것] 접시에서 뒤로 뛰었다. 뒤집어 보니 배 쪽은 색이 연했다.\n[추정] 갈색 몸은 장소 A의 마른 풀 색과 비슷해서 숨기 좋을 것으로 추정된다.' },
      { label: '②', draw: longhead, text: '[본 것] 몸이 길고 가늘며 연두색이다(약 7 cm). 머리가 앞으로 뾰족하다. 더듬이는 짧고 납작하다. 뒷다리가 몸길이만큼 길다. 날개 두 장은 포개지지 않고 나란히 놓여 배를 다 덮는다.\n[확인한 것] 뒷다리를 손으로 살짝 펴니 몸보다 길게 펴졌다. 비벼도 소리는 안 났다.\n[추정] 연두색 몸과 긴 다리는 장소 B의 긴 풀 사이에 숨고 멀리 뛰는 데 좋을 것으로 추정된다.' },
      { label: '③', draw: stripe, text: '[본 것] 몸은 연두색과 갈색이 섞였고, 등에 밝은 줄이 머리에서 날개 끝까지 이어진다(몸 3 cm). 더듬이는 몸길이의 반쯤이다. 뒷다리 넓적다리가 굵고 깃 무늬가 있다. 앞날개가 배 끝까지 덮는다.\n[확인한 것] 날개를 펴니 뒷날개가 부채처럼 펴졌다. 뒷다리를 날개에 비비니 작게 거친 소리가 났다.\n[추정] 밝은 줄은 풀 줄기 사이에서 몸 윤곽을 흐리게 할 것으로 추정된다.' },
    ],
    env: '[눈으로 봤을 때] A: 큰 나무가 하늘을 가려 어둡고, 풀이 갈색이며 성글다. 떨어진 잎이 많다. B: 하늘이 트여 밝고, 풀이 연두색이며 짧고 빽빽하다.\n[햇빛] 방법: 같은 흰 종이를 땅에 놓고 밝기를 봄. A는 종이가 회색빛으로 어두웠고, B는 눈이 부실 만큼 밝았다.\n[바람] 방법: 풀 끝이 흔들리는지 10초 봄. 두 곳 다 거의 흔들리지 않았다 → 바람은 거의 없음.\n[흙의 물기] 방법: 흙을 3초 쥐었다 폄. A는 손에 흙이 많이 남고 뭉쳤다 → 물기가 많다. B는 조금 남고 바슬바슬했다 → 물기가 적다. 아마 햇빛이 안 들어 물이 덜 마르기 때문인 것 같다.',
    tree: { items: ['①', '②', '③'], q: '더듬이가 몸보다 긴가?', yes: { items: ['①'] }, no: { items: ['②', '③'], q: '머리가 앞으로 뾰족한가?', yes: { items: ['②'] }, no: { items: ['③'] } } },
    classify: '기준 1은 더듬이 길이로 정했다. 눈으로 바로 비교할 수 있고, 누가 봐도 같게 나뉘기 때문이다. 기준 2는 머리 모양이다. 몸 색은 같은 곤충도 조금씩 달라서 기준으로 쓰지 않았다.',
    venn: { la: '① 귀뚜라미형', lb: '② 방아깨비형', a: '더듬이가 몸보다 길다 · 갈색 · 앞날개가 포개져 있다 · 꼬리털이 있다 · 그늘(A)에 있었다', both: '다리 6개, 몸이 머리·가슴·배로 나뉜다 · 뒷다리가 굵고 길어 뛴다 · 날개가 있다', b: '더듬이가 짧고 납작하다 · 연두색 · 날개가 나란히 놓인다 · 머리가 뾰족하다 · 양지(B)에 있었다' },
    adaptDraw: insectFn,
    adapt: '[날개] ①은 앞날개 두 장을 비벼 소리를 냈다(날개 확대 그림의 타원 무늬가 비비는 자리로 추정된다). ③은 뒷날개가 부채처럼 펴져 날 수 있을 것 같다. ②는 날개가 길어 날 때 쓰는 것으로 추정된다.\n[다리] 세 곤충 모두 뒷다리 넓적다리가 굵다. 뒷다리를 접었다 펴서 뛰는 데 쓰는 것으로 추정된다. ②는 다리가 가장 길어 가장 멀리 뛸 것 같다.\n[살아가는 데 유리한 점] ①의 갈색 몸은 그늘의 마른 풀 색과, ②③의 연두색 몸은 양지의 풀 색과 비슷하다. 사는 곳 색과 비슷하면 새에게 덜 들킬 것으로 추정된다.',
    next: '① 귀뚜라미형을 밝은 곳에 두면 그늘로 돌아갈까? (같은 통에 밝은 쪽·어두운 쪽을 만들어 10분 뒤 어디 있는지 세어 본다)\n② 뒷다리 길이와 뛰는 거리는 관계가 있을까? (세 곤충을 같은 자리에서 뛰게 해 자로 잰다)',
  },
  'observe-leaves': {
    who: { name: '이예시', grade: '5학년 1반', date: '2026-06-03' },
    target: '장소: 학교 화단과 뒤뜰 (맑음, 오전 10시)\n대상: 여섯 식물의 잎 ①~⑥ (이름은 몰라서 번호로 씀)',
    table: [['①', '1장', '어긋나기', '타원형, 밋밋함', '4.8'], ['②', '2장', '마주나기', '달걀형, 톱니', '5.2'], ['③', '6장', '돌려나기', '좁고 긺, 밋밋함', '5.0'], ['④', '11장', '뭉쳐나기', '깊게 갈라짐', '0.5'], ['⑤', '1장', '어긋나기', '손바닥 모양, 5갈래', '6.8'], ['⑥', '1장(작은 잎 11)', '어긋나기', '겹잎, 작은 잎 타원형', '6.2']],
    obs: [
      { label: '①', draw: leafAltEntire, text: '[본 것] 한 마디에 잎이 1장씩 붙고, 위 마디의 잎은 반대쪽에 난다(어긋나기). 잎은 타원형이고 가장자리가 밋밋하다. 주맥에서 곁맥이 6쌍쯤 나온다. 앞면은 진한 초록으로 반들거리고 뒷면은 연한 초록이다.\n[잰 것] 마디 사이 4.8 cm(5번 재어 평균), 잎 길이 11 cm.\n[확인한 것] 잎을 만지면 앞면이 매끈하고 뒷면 잎맥이 손에 걸린다.\n[추정] 위아래 잎이 번갈아 나서 위에서 보면 서로 가리지 않는다. 햇빛을 골고루 받으려는 것으로 추정된다.' },
      { label: '②', draw: leafOppSerrate, text: '[본 것] 한 마디에 잎 2장이 마주 나고, 바로 위 마디의 2장은 십자로 어긋나 있다. 가장자리에 톱니가 있는데 잎끝으로 갈수록 톱니가 작아진다. 잎자루가 짧다.\n[잰 것] 마디 사이 5.2 cm, 잎 길이 6 cm, 톱니는 한쪽에 14개.\n[확인한 것] 톱니를 손끝으로 쓸면 거칠게 걸린다. 톱니 하나하나에 곁맥 끝이 닿아 있다.\n[추정] 톱니 끝에 잎맥이 닿아 있어 잎에 맺힌 물이 그리로 빠지는 것으로 추정된다.' },
      { label: '③', draw: leafWhorl, text: '[본 것] 한 마디에 좁고 긴 잎 6장이 빙 둘러 난다(돌려나기). 잎맥은 가운데 주맥 하나만 보인다. 줄기는 가늘고 만지면 네모진 느낌이다.\n[잰 것] 마디 사이 5.0 cm, 잎 길이 3 cm, 잎 폭 0.4 cm.\n[추정] 잎이 좁고 여러 장이라 바람에 덜 찢어지고, 위아래 마디가 조금씩 돌아 있어 서로 덜 가릴 것으로 추정된다.' },
      { label: '④', draw: leafRosette, text: '[본 것] 줄기가 거의 없고 잎 11장이 땅에서 사방으로 펼쳐진다(뭉쳐나기). 잎 가장자리가 깊게 갈라져 톱니처럼 뾰족하다. 잎 뒷면에 털이 조금 있다.\n[잰 것] 마디는 1개로 보이고 마디 사이는 0.5 cm도 안 된다. 가장 긴 잎 12 cm.\n[추정] 땅에 붙어 펼쳐지면 밟혀도 덜 꺾이고 바람도 덜 받을 것으로 추정된다. 대신 서로 조금씩 겹친다.' },
      { label: '⑤', draw: leafPalmate, text: '[본 것] 한 마디에 큰 잎 1장씩 어긋나기. 잎은 손바닥처럼 5갈래로 갈라지고, 잎맥 5개가 잎자루 끝 한 점에서 부챗살로 나간다. 잎자루가 길다(7 cm).\n[잰 것] 마디 사이 6.8 cm, 잎 폭 14 cm.\n[확인한 것] 잎자루를 잡고 흔드니 잎이 크게 펄럭였다. 큰 잎 한 장이 햇빛은 많이 받지만 바람은 많이 받을 것으로 추정된다.' },
      { label: '⑥', draw: leafCompound, text: '[본 것] 한 마디에 잎줄기 1개가 어긋나기로 붙고, 잎줄기 양쪽에 작은 잎이 5쌍 + 끝에 1장(모두 11장) 달린다. 작은 잎은 타원형이고 밋밋하다.\n[확인한 것] 떨어진 잎을 보니 작은 잎이 아니라 잎줄기째 떨어져 있었다 → 잎 한 장은 잎줄기 전체다(겹잎).\n[잰 것] 마디 사이 6.2 cm, 잎줄기 길이 14 cm, 작은 잎 3 cm.\n[추정] 작은 잎 사이 틈으로 바람이 빠져 덜 찢어질 것으로 추정된다.' },
    ],
    tree: { items: ['①', '②', '③', '④', '⑤', '⑥'], q: '한 마디에 잎이 1장인가?', yes: { items: ['①', '⑤', '⑥'], q: '잎이 작은 잎 여러 장으로 되어 있는가?', yes: { items: ['⑥'] }, no: { items: ['①', '⑤'], q: '잎이 손바닥처럼 갈라졌는가?', yes: { items: ['⑤'] }, no: { items: ['①'] } } }, no: { items: ['②', '③', '④'], q: '한 마디에 잎이 2장인가?', yes: { items: ['②'] }, no: { items: ['③', '④'], q: '줄기가 길게 보이는가?', yes: { items: ['③'] }, no: { items: ['④'] } } } },
    classify: '기준 1은 「한 마디에 잎이 1장인가」로 정했다. 마디를 세기만 하면 누가 해도 같게 나뉘기 때문이다. 잎 색이나 크기는 같은 나무에서도 달라서 기준으로 쓰지 않았다. 끝까지 하나씩 남을 때까지 4개 기준을 썼다.',
    venn: { la: '① 전형적인 잎', lb: '⑥ 겹잎', a: '잎몸이 한 장으로 이어짐 · 잎자루가 바로 줄기에 붙음 · 곁맥이 주맥에서 나옴', both: '잎자루·잎몸·잎맥이 있다 · 어긋나기 · 초록색이고 앞뒤 색이 다르다', b: '작은 잎 11장이 잎줄기에 붙음 · 떨어질 때 잎줄기째 떨어짐 · 작은 잎마다 주맥이 따로 있음' },
    adapt: '[잎차례] 어긋나기(①⑤⑥)·마주나기(②)·돌려나기(③)는 방법은 달라도 위에서 보면 잎이 서로 거의 가리지 않았다. 햇빛을 골고루 받는 데 유리할 것으로 추정된다. 뭉쳐나기(④)는 조금 겹치지만 밟히거나 바람이 불어도 덜 상한다.\n[잎 모양] 넓은 잎(⑤)은 햇빛을 많이 받지만 바람에 펄럭였고, 좁은 잎(③)과 겹잎(⑥)은 바람이 빠져나가 덜 흔들렸다. 톱니(②)는 톱니 끝마다 곁맥이 닿아 있어 물이 빠지는 자리로 추정된다.',
    next: '잎차례가 다른 두 식물을 같은 화분에 두고 한 달 뒤 잎이 얼마나 자랐는지 비교해 보고 싶다. 바꿀 것은 잎차례(식물 종류), 잴 것은 잎 수와 길이, 같게 할 것은 물·햇빛·흙이다.',
  },
  'observe-water': {
    who: { name: '박예시', grade: '중1', date: '2026-06-20' },
    target: '장소: 학교 생태 연못 B 구역 (맑음, 오후 2시, 수온 22℃)\n대상: 직접 고른 물에 사는 식물 8종 — ① 둥근 잎이 뜬 것 ② 작은 잎이 떠다니는 것 ③ 잎자루가 부푼 것 ④ 물속에 잠긴 것 ⑤ 잎이 넷으로 갈라져 뜬 것 ⑥ 잎이 Y자로 갈라져 잠긴 것 ⑦ 질경이 모양 잎이 물 밖에 선 것 ⑧ 칼 모양 잎이 곧게 선 것',
    table: [['① 잎 지름', '18', '20', '17'], ['③ 잎자루 굵기(cm)', '2.1', '2.4', '2.2'], ['④ 마디 사이(cm)', '1.1', '1.3', '1.2']],
    obs: [
      { label: '①', draw: waterLily, text: '[관찰한 사실] 잎은 둥글고 한쪽이 V자로 갈라져 있으며 갈라진 곳에서 잎자루가 나온다. 잎맥은 가운데에서 부챗살처럼 뻗는다. 앞면은 반들거리고 뒷면은 자줏빛이다. 잎자루는 길고 물속으로 휘어 내려가 흙 속 뿌리줄기에 닿는다.\n[확인한 것] 물을 뿌리니 방울이 굴러 떨어졌다. 잎자루를 잘라 보니 단면에 구멍이 7개 있었다. 잎을 눌렀다 놓으면 바로 떠올랐다.\n[추정] 잎자루 속 구멍은 공기가 드나드는 통로로, 잎이 뜨고 물속 뿌리줄기로 공기를 보내는 데 쓰이는 것으로 추정된다.' },
      { label: '②', draw: waterDuck, text: '[관찰한 사실] 잎 3~4장이 한 포기로 붙어 물 위에 떠 있고, 잎마다 뿌리가 한 가닥씩 물속으로 늘어진다. 뿌리는 흙에 닿지 않는다. 잎맥 3줄이 나란하다. 아주 작아 8배로 키워 그렸다.\n[확인한 것] 물속으로 눌렀다 놓으니 1초 안에 떠올랐다. 뿌리 끝에 작은 주머니가 있었다.\n[추정] 뿌리가 흙에 안 닿으니 바람과 물살에 떠다니며 퍼질 것으로 추정된다.' },
      { label: '③', draw: waterHya, text: '[관찰한 사실] 잎자루가 공처럼 부풀어 있고(굵기 평균 2.2 cm) 그 위에 둥글고 반들거리는 잎이 달린다. 뿌리는 검보라색 실 같은 것이 여러 가닥 물속에 늘어지고 흙에 닿지 않는다.\n[확인한 것] 부푼 잎자루를 누르니 스펀지처럼 들어갔다 나왔다. 잘라 보니 속이 작은 구멍투성이였다. 포기째 눌렀다 놓으면 바로 떠올랐다.\n[추정] 구멍 속 공기 덕에 떠 있고, 늘어진 뿌리는 뒤집히지 않게 균형을 잡는 것으로 추정된다.' },
      { label: '④', draw: waterHyd, text: '[관찰한 사실] 줄기가 가늘고 물속에 잠겨 있다. 마디마다 좁고 얇은 잎 4장이 돌려나고 뒤로 젖혀진다. 잎 가장자리에 아주 작은 톱니가 있다(확대). 마디 사이 평균 1.2 cm.\n[확인한 것] 물 밖으로 꺼내니 줄기가 서지 못하고 늘어졌다. 물살을 일으키니 줄기가 꺾이지 않고 휘었다.\n[추정] 물이 몸을 받쳐 주니 줄기가 단단할 필요가 없고, 얇은 잎은 물속에서 공기와 빛을 바로 받는 데 유리할 것으로 추정된다.' },
      { label: '⑤', draw: waterMars, text: '[관찰한 사실] 잎자루 끝에 부채꼴 작은잎 4장이 십자로 붙어 잎 한 장을 이룬다. 물 위에 뜬 잎은 잎자루가 가늘고 길게 휘어 있고, 물 밖으로 선 잎은 잎자루가 조금 더 굵다. 흙 속에 뿌리줄기가 옆으로 뻗고 마디마다 잎자루와 뿌리가 난다.\n[확인한 것] 잎에 물을 떨어뜨리니 방울이 맺혀 굴러떨어졌다. 잎자루 단면에 작은 구멍이 고리 모양으로 있었다.\n[추정] 잎자루 속 빈 곳이 공기를 뿌리줄기로 보내 진흙 속에서도 살 수 있게 하는 것으로 추정된다.' },
      { label: '⑥', draw: waterCerat, text: '[관찰한 사실] 물속에 완전히 잠겨 있고 뿌리가 보이지 않는다. 마디마다 가는 잎이 9장쯤 돌려나고, 잎은 한 번 Y자로 갈라진다. 줄기 끝 쪽은 마디 사이가 짧아 잎이 빽빽하다.\n[확인한 것] 줄기를 조금 구부리니 똑 부러졌고, 부러진 조각도 물속에 그대로 떠 있었다.\n[추정] 잘게 갈라진 잎은 물살을 덜 받고 물에 닿는 면이 넓어 물속에서 살기 좋을 것으로 추정된다. 부러진 조각이 새 포기로 자라는지는 더 확인해야 한다.' },
      { label: '⑦', draw: waterAlisma, text: '[관찰한 사실] 흙에 뿌리를 내리고, 긴 잎자루 끝에 질경이 모양 잎이 물 밖으로 선다. 잎맥은 잎밑에서 잎끝으로 둥글게 휘며 나란히 뻗는다. 물속에는 리본처럼 가는 어린 잎이 있다. 꽃대 마디마다 가지가 3개씩 돌려나고 끝에 꽃잎 3장인 흰 꽃이 핀다.\n[확인한 것] 잎자루를 잘라 보니 단면에 작은 구멍이 아주 많았다.\n[추정] 물 밖의 잎은 햇빛을 받고, 잎자루의 빈 곳으로 공기가 물속 뿌리까지 가는 것으로 추정된다.' },
      { label: '⑧', draw: waterTypha, text: '[관찰한 사실] 칼처럼 가늘고 긴 잎이 흙 속 뿌리줄기에서 곧게 서고, 사람 키만큼 크다. 잎맥이 나란하다. 꽃대 위에 갈색 소시지 모양 이삭이 있고 그 위에 가는 노란 이삭이 있다.\n[확인한 것] 잎을 세로로 찢으니 잎맥을 따라 쭉 갈라졌고 가로로는 잘 찢어지지 않았다. 잎 단면에 칸막이로 나뉜 빈 방이 줄지어 있었다.\n[추정] 칸칸이 나뉜 빈 방이 잎을 가볍고 튼튼하게 하고, 공기를 뿌리로 보내는 것으로 추정된다.' },
    ],
    tree: { items: ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'], q: '잎이 물 위에 뜨거나 물 밖으로 나와 있는가?', yes: { items: ['①', '②', '③', '⑤', '⑦', '⑧'], q: '뿌리가 흙에 닿는가?', yes: { items: ['①', '⑤', '⑦', '⑧'], q: '잎이 물 위에 떠 있는가?', yes: { items: ['①', '⑤'], q: '잎이 넷으로 갈라졌는가?', yes: { items: ['⑤'] }, no: { items: ['①'] } }, no: { items: ['⑦', '⑧'], q: '잎이 칼처럼 가늘고 긴가?', yes: { items: ['⑧'] }, no: { items: ['⑦'] } } }, no: { items: ['②', '③'], q: '잎자루가 부풀어 있는가?', yes: { items: ['③'] }, no: { items: ['②'] } } }, no: { items: ['④', '⑥'], q: '잎이 Y자로 갈라지는가?', yes: { items: ['⑥'] }, no: { items: ['④'] } } },
    classify: '첫 기준은 「잎이 물 위에 뜨거나 물 밖으로 나와 있는가」로 정했다. 관찰만으로 확실히 나뉘고, 물속에 잠긴 ④·⑥이 따로 모인다. 다음은 뿌리가 흙에 닿는지, 잎이 떠 있는지, 잎 모양 순서로 나눴다. 기준 순서를 바꿔 「뿌리가 흙에 닿는가」를 먼저 쓰면 ②③과 ⑥이 한 무리가 되어(모두 뿌리가 흙에 없음) 결과가 달라진다. 기준에 따라 무리가 달라진다는 것을 알았다.',
    venn: { la: '① 둥근 잎이 뜬 것', lb: '③ 잎자루가 부푼 것', a: '뿌리줄기가 흙 속에 있다 · 잎자루가 길고 속에 구멍 7개 · 잎 뒷면이 자줏빛 · V자 홈', both: '잎이 둥글고 반들거려 물이 굴러 떨어진다 · 잎이 물 위에 떠 있다 · 속에 공기가 드나드는 빈 곳이 있다', b: '뿌리가 흙에 안 닿고 물속에 늘어짐 · 잎자루가 공처럼 부풀어 스펀지 같다 · 포기째 떠다닌다' },
    adapt: '[①] 잎자루 속 구멍(통기 조직)이 공기를 흙 속 뿌리줄기까지 보내, 공기가 적은 진흙에서도 썩지 않고 살 수 있을 것으로 추정된다. 반들거리는 잎 표면은 비가 와도 잎이 물에 잠기지 않게 한다.\n[③] 부푼 잎자루의 스펀지 구조가 부력을 만들어 뿌리 없이도 떠 있고, 물이 불어도 함께 떠올라 잠기지 않을 것으로 추정된다. 늘어진 뿌리는 바람에 뒤집히는 것을 막는 균형추로 보인다.\n[근거] ①③ 모두 「눌렀다 놓으면 바로 떠오름」「단면에 구멍」을 직접 확인했다.',
    next: '③의 부푼 잎자루를 잘라 내면 포기가 가라앉을까? 잎자루 수를 5개·3개·1개로 바꾸고(바꿀 것) 떠 있는 높이를 잰다(잴 것). 같은 크기의 포기를 쓰고 같은 물을 쓴다(같게 할 것).',
  },
  'observe-leafkey': {
    who: { name: '최예시', grade: '중2', date: '2026-05-28' },
    target: '장소: 학교 뒤뜰과 화단에서 주운 잎 (맑음, 오전 10시)\n대상: 비슷해 보이는 잎 4종 ①~④ (이름은 몰라서 번호로 씀) — ①② 작은잎 여러 장이 달린 잎 각 3장, ③④ 톱니 있는 홑잎 각 5장',
    tableAfter: 0,
    titles: { table: '측정 기록(잎마다)', tableAsk: '잎1~잎5는 같은 종의 다른 잎. 평균 열은 저절로 계산됐다.', classify: '검색표(분류 나무)', classifyAsk: '숫자 경계가 들어간 기준으로 둘씩 나눴다.', venn: '닮은 두 종(③·④) 비교' },
    table: [['① 작은잎 수', '13', '15', '11', '', ''], ['① 작은잎 길이÷폭', '1.68', '1.75', '1.62', '', ''], ['② 작은잎 수', '15', '17', '13', '', ''], ['② 작은잎 길이÷폭', '2.60', '2.75', '2.50', '', ''], ['③ 길이(cm)', '5.6', '7.3', '8.8', '10.2', '11.9'], ['③ 길이÷폭', '1.72', '1.80', '1.76', '1.68', '1.78'], ['③ 톱니(한쪽)', '32', '38', '32', '38', '32'], ['④ 길이(cm)', '3.8', '5.1', '6.4', '7.6', '8.9'], ['④ 길이÷폭', '2.28', '2.20', '2.35', '2.25', '2.31'], ['④ 톱니(한쪽)', '12', '15', '12', '15', '12']],
    obs: [
      { label: '①', draw: lkRobinia, text: '[관찰한 사실] 잎줄기 하나에 작은잎이 마주 7쌍 + 끝 1장(15장) 달려 있다. 작은잎은 둥근 타원형이고 가장자리가 밋밋하다. 잎줄기째 떨어져 있었다.\n[잰 것] 가운데 작은잎 길이 3.6 cm, 최대 폭 2.1 cm → 길이÷폭 1.75. 잎 3장의 작은잎 수 13·15·11장.\n[추정] 작은잎 수는 잎마다 2장씩 달라 ②와 겹칠 수 있다. 구분에는 작은잎 길이÷폭이 더 믿을 만할 것으로 추정된다.' },
      { label: '②', draw: lkWisteria, text: '[관찰한 사실] ①처럼 잎줄기 하나에 작은잎이 마주 달린 겹잎이다(17장). 작은잎은 ①보다 길쭉하고 끝이 뾰족하며, 가장 넓은 곳이 가운데보다 잎밑 쪽이다.\n[잰 것] 가운데 작은잎 길이 5.4 cm, 최대 폭 2.0 cm → 길이÷폭 2.75. 작은잎 수 15·17·13장.\n[추정] 작은잎 수(13~17)는 ①(11~15)과 겹치지만 길이÷폭(2.50~2.75)은 ①(1.62~1.75)과 겹치지 않을 것으로 추정되어 이것을 기준으로 삼았다.' },
      { label: '③', draw: lkCherry, text: '[관찰한 사실] 잎몸이 한 장인 홑잎이고 가장자리에 큰 톱니마다 작은 톱니가 붙은 겹톱니가 있다. 가장 넓은 곳이 잎끝 쪽에 있다. 같은 나무의 잎인데 크기가 5.6~11.9 cm로 두 배 넘게 달랐다.\n[잰 것] 잎3: 길이 8.8 cm, 최대 폭 5.0 cm, 잎밑→최대 폭 5.5 cm → 길이÷폭 1.76, 잎밑→최대 폭÷길이 0.63. 톱니(큰 것만) 32개.\n[추정] 잎이 자라면서 길이와 폭이 같이 커지므로 길이÷폭은 크기와 상관없이 비슷할 것으로 추정된다.' },
      { label: '④', draw: lkZelkova, text: '[관찰한 사실] ③처럼 톱니 있는 홑잎이지만 톱니가 굵고 하나씩이며, ③보다 길쭉하고 가장 넓은 곳이 잎밑 쪽이다. 곁맥이 더 많고 나란하다(12~13쌍).\n[잰 것] 잎3: 길이 6.4 cm, 최대 폭 2.7 cm, 잎밑→최대 폭 2.6 cm → 길이÷폭 2.35, 잎밑→최대 폭÷길이 0.41. 톱니 12개.\n[추정] 길이로는 ③과 5.6~8.9 cm에서 겹치지만, 길이÷폭은 2.20~2.35로 ③(1.68~1.80)과 떨어져 있어 구분 기준이 될 것으로 추정된다.' },
    ],
    extra: [
      { title: '가설과 측정 계획', ask: '눈으로 본 차이 → 숫자로 나타낼 형질 → 잴 방법', text: '[가설 1] ①②는 겹잎이고 ③④는 홑잎이다 → 잎몸 수를 센다.\n[가설 2] ②의 작은잎은 ①보다 길쭉할 것이다 → 가운데 작은잎의 길이÷폭.\n[가설 3] ③은 ④보다 통통하고 가장 넓은 곳이 잎끝 쪽일 것이다 → 길이÷폭, 잎밑→최대 폭÷길이.\n[측정 방법] 종마다 3~5장을 모눈종이에 놓고 자로 0.1 cm까지 잰다. 길이는 잎자루가 붙는 곳~잎끝, 최대 폭은 가운데 맥에 수직으로 가장 넓은 곳. 겹잎은 가운데 쌍의 작은잎을 잰다.' },
      { title: '값 바꾸기와 가설 검증', ask: '길이 하나로 안 되는 까닭 → 비율로 바꾼 값 → 가설 지지 여부', draw: lkPlot, text: '[길이만 쓰면] ③(5.6~11.9 cm)과 ④(3.8~8.9 cm)의 길이는 5.6~8.9 cm에서 겹친다. 같은 종도 어린 잎과 다 자란 잎의 크기가 크게 다르기 때문이다(연속 변이).\n[비율로 바꾸면] 길이÷폭은 ③ 1.68~1.80(평균 1.7), ④ 2.20~2.35(평균 2.3)로 겹치지 않는다. 그래프에서 점이 위아래 두 무리로 갈린다. ①(1.6~1.8)과 ②(2.5~2.8)도 겹치지 않는다.\n[검증] 가설 2·3은 지지되었다. 다만 한 나무에서만 주웠으므로, 다른 나무의 잎도 같은 범위에 드는지는 더 재 봐야 한다.' },
    ],
    tree: { items: ['①', '②', '③', '④'], q: '잎몸이 작은잎 여러 장으로 나뉘는가?', yes: { items: ['①', '②'], q: '가운데 작은잎의 길이÷폭이 2.2 이상인가?', yes: { items: ['②'] }, no: { items: ['①'] } }, no: { items: ['③', '④'], q: '잎의 길이÷폭이 2.0 이상인가?', yes: { items: ['④'] }, no: { items: ['③'] } } },
    classify: '첫 기준은 누가 봐도 같게 나뉘는 「겹잎인가」로 했다. 두 번째부터는 잰 값의 범위가 겹치지 않는 비율을 쓰고, 경계는 두 종의 범위 사이(①1.75와 ②2.50 사이 → 2.2, ③1.80과 ④2.20 사이 → 2.0)로 정했다. 작은잎 수와 잎 길이는 종끼리 겹쳐서 쓰지 않았다.',
    venn: { la: '③ 잎끝 쪽이 넓은 잎', lb: '④ 잎밑 쪽이 넓은 잎', a: '길이÷폭 1.68~1.80(통통) · 가장 넓은 곳이 잎끝 쪽(0.63) · 겹톱니 30개 넘음 · 곁맥 8~9쌍', both: '홑잎 · 가장자리에 톱니 · 깃꼴 잎맥 · 같은 종도 길이가 두 배까지 다름', b: '길이÷폭 2.20~2.35(길쭉) · 가장 넓은 곳이 잎밑 쪽(0.41) · 톱니가 굵고 12~15개 · 곁맥 11~13쌍' },
    next: '길이÷폭이 같은 종 안에서 정말 크기와 상관없는지 확인하고 싶다. ③의 잎 20장을 재어 길이(가로)와 길이÷폭(세로) 그래프를 그리고, 점들이 가로로 평평하게 놓이는지 본다. 바꿀 것: 잎 크기(어린 잎~다 자란 잎), 잴 것: 길이·폭, 같게 할 것: 같은 나무·같은 날·같은 자.',
  },
  'observe-litter': {
    who: { name: '윤예시', grade: '5학년 1반', date: '2026-05-10' },
    target: '장소 A: 학교 뒷산 참나무 숲 아래 — 낙엽이 쌓여 있고 그늘짐\n장소 B: 같은 숲 산책로 옆 — 사람이 밟아 다져진 맨땅, 햇빛이 듦\n대상: 30 cm 네모 틀 안의 흙과 흙 속 동물 ①~④ (이름을 몰라 번호로 씀)\n날씨: 맑음, 오전 10시 · 두 장소를 30분 안에 잼',
    table: [['①', '납작한 회색 타원형, 다리 많음', String(LP.A.count[0]), String(LP.B.count[0])], ['②', '길고 둥근 검은 갈색, 다리 아주 많음', String(LP.A.count[1]), String(LP.B.count[1])], ['③', '납작한 붉은 갈색, 다리가 옆으로 김', String(LP.A.count[2]), String(LP.B.count[2])], ['④', '다리 없는 분홍 갈색 원통', String(LP.A.count[3]), String(LP.B.count[3])]],
    obs: [
      { label: '①', draw: lWood, text: '[본 것] 몸길이 1.2 cm. 납작한 타원형이고 회색에 검은 얼룩이 있다. 등판 7장이 기왓장처럼 겹쳐 있고, 꼬리 쪽에 작은 마디와 짧은 돌기 2개가 있다. 더듬이가 길다.\n[확인한 것] 붓으로 뒤집어 다리를 세니 14개(7쌍)였다. 건드리니 몸을 말지 않고 낙엽 밑으로 빨리 달아났다.\n[추정] 납작한 몸은 낙엽 사이 좁은 틈으로 들어가기 좋을 것으로 추정된다.' },
      { label: '②', draw: lMill, text: '[본 것] 몸길이 약 4 cm. 둥근 원통 모양이고 검은 갈색으로 반짝인다. 마디마다 노란 갈색 띠가 있고, 짧은 다리가 아주 많다.\n[확인한 것] 돋보기로 마디 하나를 보니 다리가 2쌍씩 붙어 있었다. 건드리니 머리를 안쪽으로 하여 몸을 돌돌 말았다.\n[추정] 단단한 등을 바깥으로 말아 머리와 다리를 지키는 것으로 추정된다.' },
      { label: '③', draw: lCenti, text: '[본 것] 몸길이 약 5 cm. 납작하고 붉은 갈색이며, 노란 다리가 옆으로 길게 뻗는다. 마지막 다리 한 쌍은 뒤로 길다. 머리 아래에 갈고리 같은 것이 있다.\n[확인한 것] 맨손으로 만지지 않고 통 위에서 보았다. 한 마디에 다리가 1쌍씩, 모두 21쌍이었다. 통을 기울이자 아주 빠르게 달아났다.\n[추정] 긴 다리와 빠르기, 머리 아래 갈고리는 다른 작은 동물을 잡는 데 쓰는 것으로 추정된다.' },
      { label: '④', draw: lWorm, text: '[본 것] 몸길이 약 10 cm. 다리가 없고 고리 모양 마디가 아주 많다. 머리 쪽에서 4분의 1쯤 되는 곳에 두껍고 색이 연한 띠가 있다.\n[확인한 것] 젖은 손바닥에 올리니 차갑고 축축했다. 몸을 늘였다 줄였다 하며 기어갔다.\n[추정] 피부가 마르면 안 되어서 물기가 많은 장소 A에 산 것으로 추정된다.' },
    ],
    env: `[낙엽층] 방법: 모종삽으로 흙을 곧게 떠서 옆면을 자로 잼. A는 낙엽층 ${LP.A.litter} cm, 그 아래 검은 흙(부엽토) ${LP.A.humus} cm. B는 낙엽이 없고 표면이 딱딱하게 굳어 있었다.\n[물기] 방법: 흙을 3초 쥐었다 폄. A는 흙이 뭉치고 손에 많이 남았다 → 축축하다. B는 조금 남고 부슬부슬했다 → 말랐다.\n[온도] 방법: 흙 속 5 cm에 온도계를 꽂고 1분 뒤 읽음. A ${LP.A.temp}℃, B ${LP.B.temp}℃.\n[단단함] 방법: 같은 꼬챙이를 같은 힘으로 누름. A는 ${LP.A.poke} cm, B는 ${LP.B.poke} cm 들어갔다 → A의 흙이 훨씬 부드럽다.\n[추정] 낙엽이 햇빛을 가리고 흙의 물이 마르는 것을 막아 A의 흙이 축축하고 서늘한 것 같다. B는 사람이 밟아 흙이 다져진 것 같다.`,
    extra: [{ title: '흙 단면 비교', text: '두 장소를 같은 자, 같은 깊이로 쟀다. 낙엽층 아래 검은 흙은 A에만 있었다.', draw: lProfile }],
    tree: { items: ['①', '②', '③', '④'], q: '다리가 있는가?', yes: { items: ['①', '②', '③'], q: '다리가 7쌍(14개)보다 많은가?', yes: { items: ['②', '③'], q: '한 마디에 다리가 2쌍인가?', yes: { items: ['②'] }, no: { items: ['③'] } }, no: { items: ['①'] } }, no: { items: ['④'] } },
    classify: '첫 기준은 다리가 있는지로 정했다. 맨눈으로 바로 보이고 누가 봐도 같게 나뉘기 때문이다. 다음은 다리 수, 마지막은 한 마디에 붙은 다리 쌍 수로 나눴다. 몸 색은 같은 종류도 조금씩 달라서 기준으로 쓰지 않았다.',
    venn: { la: '② 노래기형', lb: '③ 지네형', a: '몸이 둥근 원통 · 한 마디에 다리 2쌍 · 다리가 짧다 · 느리다 · 건드리면 몸을 만다', both: '몸이 길고 마디가 많다 · 다리가 아주 많다 · 더듬이가 있다 · 낙엽 쌓인 곳(A)에서만 찾았다', b: '몸이 납작 · 한 마디에 다리 1쌍 · 다리가 옆으로 길다 · 빠르다 · 머리 아래 갈고리' },
    adapt: '[생김새와 하는 일] ①은 납작해 낙엽 틈에 들어가기 좋고, ②는 몸을 말아 단단한 등으로 몸을 지킨다. ③은 다리가 길어 빠르고 머리 아래 갈고리로 먹이를 잡는 것 같다. ④는 다리가 없지만 몸을 늘였다 줄였다 해 흙 속을 파고든다.\n[사는 곳] 네 동물 모두 A(그늘지고 축축하고 부드러운 흙)에서 훨씬 많이 찾았다. ①·②는 썩은 낙엽을 먹는다고 알려져 있어, 낙엽이 먹이이자 숨을 곳이 되는 것으로 추정된다.\n[낙엽이 하는 일] 낙엽이 흙을 덮어 물기와 온도를 지키고, 동물이 낙엽을 먹고 부수어 검은 흙(부엽토)이 되는 것으로 추정된다.',
    next: '[숲을 가꾸고 지키기 위해 할 수 있는 일] ① 숲의 낙엽을 긁어 가거나 태우지 않는다 — A처럼 낙엽이 흙을 축축하고 부드럽게 지키고, 그 아래에 동물이 많이 산다. ② 산책로 밖으로 다니지 않는다 — B처럼 밟힌 흙은 단단하고 말라 동물을 거의 찾지 못했다. ③ 관찰한 동물과 걷어 낸 낙엽은 제자리에 돌려놓고, 쓰레기를 두고 오지 않는다.\n[더 알아보고 싶은 것] 낙엽을 걷어 낸 자리에 한 달 뒤 동물이 다시 올까? 같은 숲에 틀 두 개 — 낙엽을 걷은 곳과 그대로 둔 곳(바꿀 것), 한 달 뒤 동물 수(잴 것), 같은 넓이·같은 시각·같은 방법(같게 할 것).',
  },
  'observe-beach': {
    who: { name: '한예시', grade: '5학년 2반', date: '2026-07-18' },
    target: '장소 A: 바닷가 공원 앞 백사장 — 파도가 닿는 젖은 모래\n장소 B: 같은 백사장 위쪽 — 파도가 안 닿는 마른 모래(해초 줄 근처)\n대상: 50 cm 네모 틀 안의 모래와 조개껍데기 ①~④ (이름을 몰라 번호로 씀)\n날씨: 맑음, 오후 2시 · 썰물 때 · 두 장소를 30분 안에 잼 · 물가는 선생님과 함께',
    table: [['①', '두 장, 둥근 모양, 격자 무늬', String(BP.A.count[0]), String(BP.B.count[0])], ['②', '부채 모양, 굵은 골, 귀 2개', String(BP.A.count[1]), String(BP.B.count[1])], ['③', '들쭉날쭉, 층이 겹침, 날카로움', String(BP.A.count[2]), String(BP.B.count[2])], ['④', '한 장, 돌돌 감긴 원뿔', String(BP.A.count[3]), String(BP.B.count[3])]],
    obs: [
      { label: '①', draw: bClam, text: '[본 것] 길이 약 4 cm. 둥근 껍데기 두 장이 한쪽에서 이어져 있다. 겉에 가는 세로 줄과 가로 줄이 겹쳐 격자 무늬가 있고, 가장자리와 나란한 굵은 줄이 4개 있다. 갈색 지그재그 무늬.\n[확인한 것] 두 장을 벌려 보니 이어진 곳에 검은 띠가 있었다. 안쪽은 매끈한 연보라색이고 양쪽 끝에 동그란 자국이 하나씩, 2개 있었다.\n[추정] 굵은 줄은 껍데기가 자라다 쉬어 간 자리로 추정된다. 줄이 4개이니 여러 번 쉬며 자랐을 것 같다.' },
      { label: '②', draw: bScallop, text: '[본 것] 길이 약 6 cm. 부채 모양 한 장이다. 꼭지에서 굵은 골이 부채살처럼 퍼지는데 세어 보니 20개였다. 꼭지 양옆에 귀처럼 삐죽한 것이 2개 있다. 붉은 주황색에 옅은 띠.\n[확인한 것] 손끝으로 쓸어 보니 골이 오돌토돌 걸렸다. 안쪽 가운데에 큰 동그란 자국이 하나 있었다.\n[추정] 골이 있어 얇아도 잘 휘지 않을 것으로 추정된다(골판지처럼).' },
      { label: '③', draw: bOyster, text: '[본 것] 길이 약 7 cm. 모양이 들쭉날쭉하고 일정하지 않다. 회색 얇은 층이 5겹쯤 기왓장처럼 겹쳐 있고 가장자리가 물결처럼 일어나 있다.\n[확인한 것] 장갑을 끼고 쓸어 보니 거칠고 가장자리가 칼처럼 날카로웠다. 안쪽은 하얗고 매끈하며 보랏빛 자국이 하나 있었다.\n[추정] 모양이 제각각인 것은 바위 같은 곳에 붙어 그 모양을 따라 자랐기 때문인 것으로 추정된다.' },
      { label: '④', draw: bSnail, text: '[본 것] 길이 약 2.5 cm. 한 장이 돌돌 감긴 원뿔 모양이다. 꼭지는 뾰족하고 입구 쪽으로 갈수록 한 바퀴가 굵어진다. 꼭지에서 입구까지 5바퀴. 갈색에 줄무늬.\n[확인한 것] 뒤집어 보니 입구가 동그랗고 안이 비어 있었다(움직이는 것은 없었다).\n[추정] 몸이 자라면서 입구 쪽에 껍데기를 덧붙여 가서 바퀴가 점점 굵어지는 것으로 추정된다.' },
    ],
    env: `[모래알] 방법: 1 mm 모눈종이에 모래를 얇게 뿌리고 돋보기로 봄. A는 한 알이 ${BP.A.grain} mm쯤으로 굵고, B는 ${BP.B.grain} mm쯤으로 곱다.\n[물기] 방법: 모래를 3초 쥐었다 폄. A는 덩어리로 뭉쳐 손가락 자국이 남았다 → 젖었다. B는 손가락 사이로 다 흘러내렸다 → 말랐다.\n[온도] 방법: 모래 속 5 cm에 온도계를 꽂고 1분 뒤 읽음. A ${BP.A.temp}℃, B ${BP.B.temp}℃.\n[단단함] 방법: 같은 꼬챙이를 같은 힘으로 누름. A는 ${BP.A.poke} cm, B는 ${BP.B.poke} cm 들어갔다 → A의 모래가 훨씬 단단하다.\n[추정] A는 바닷물이 계속 적셔 차갑고, 물이 모래알 사이를 채워 단단한 것 같다. B는 햇빛에 데워지고 말라서 모래알이 따로 놀아 무른 것 같다. 바람이 고운 모래를 위쪽으로 날려 B가 더 고운 것 같다.`,
    extra: [{ title: '안쪽 비교', text: '「뒤집어 안쪽 보기」로 본 동그란 자국. ①만 2개였다.', draw: bInside }, { title: '모래알 비교', text: '같은 모눈, 같은 돋보기로 두 장소의 모래를 보았다.', draw: bSand }],
    tree: { items: ['①', '②', '③', '④'], q: '껍데기가 나선으로 감겨 있는가?', yes: { items: ['④'] }, no: { items: ['①', '②', '③'], q: '꼭지 양옆에 귀가 있는가?', yes: { items: ['②'] }, no: { items: ['①', '③'], q: '모양이 일정하고 겉이 매끈한가?', yes: { items: ['①'] }, no: { items: ['③'] } } } },
    classify: '첫 기준은 나선으로 감겼는지로 정했다. 누가 봐도 같게 나뉘기 때문이다. 다음은 귀가 있는지, 마지막은 모양이 일정한지로 나눴다. 색은 같은 종류도 조금씩 달라서 기준으로 쓰지 않았다.',
    venn: { la: '① 바지락형', lb: '② 가리비형', a: '둥근 모양 · 가는 격자 줄 · 귀가 없다 · 안쪽 자국 2개 · 젖은 모래(A)에 많음', both: '껍데기 2장이 짝을 이룸 · 꼭지에서 자라 가장자리와 나란한 줄이 있다 · 안쪽이 매끈하다', b: '부채 모양 · 굵은 골 20개 · 꼭지 양옆에 귀 · 안쪽 자국 1개(크다) · 마른 모래(B)에 많음' },
    adapt: '[생김새와 하는 일] ①은 두 장을 꼭 닫아 모래 속에서 몸을 지키는 것 같다. ②는 골이 있어 얇아도 튼튼하고, 가벼워서 헤엄치기 좋을 것 같다. ③은 한쪽이 바위에 붙어 자라서 모양이 제각각이고, 날카로운 층이 몸을 지키는 것 같다. ④는 한 장이 감겨 있어 몸을 껍데기 안으로 쏙 넣을 수 있을 것 같다.\n[있던 곳] ①은 A(젖은 모래)에 훨씬 많았고, ②·③은 B(위쪽 마른 모래)에 더 많았다. 가볍고 납작한 껍데기는 밀물 때 파도에 실려 위쪽까지 밀려 올라가고, 무거운 ①은 모래 속에 살던 곳 가까이 남은 것으로 추정된다.',
    next: '[바다와 해변을 지키기 위해 할 수 있는 일] ① 살아 있는 조개·고둥은 그 자리에 돌려놓는다 — 껍데기 속 동물이 모래와 물을 깨끗하게 하는 것으로 알려져 있다. ② 해변에 쓰레기를 두고 오지 않는다 — B의 해초 줄에는 껍데기와 함께 플라스틱 조각도 밀려와 있었다. ③ 관찰한 껍데기는 몇 개만 보고 제자리에 둔다.\n[더 알아보고 싶은 것] 밀물 때 껍데기가 얼마나 위로 밀려 올라갈까? 같은 해변에 무게가 다른 껍데기 세 종류를 물가에 같은 수만큼 놓고(바꿀 것: 껍데기 종류), 다음 썰물 때 물가에서 옮겨 간 거리를 잰다(잴 것), 같은 장소·같은 날·같은 수(같게 할 것).',
  },
  'observe-dragonfly': {
    who: { name: '한예시', grade: '5학년 2반', date: '2026-06-20' },
    target: '장소 A: 공원 연못 가장자리 물속 — 수초가 많고 물이 얕다(무릎 아래)\n장소 B: 같은 연못 물가의 갈대 줄기 — 물 위 1 m까지\n대상: 유충·허물·어른벌레 ①~④ (이름을 몰라 번호로 씀)\n날씨: 맑음, 오전 11시 · 두 장소를 30분 안에 봄 · 물가는 선생님과 함께',
    table: [['①', '흙빛, 넓적한 배, 꼬리 끝 가시', String(DP.A.count[0]), String(DP.B.count[0])], ['②', '가는 몸, 꼬리 끝 잎 3장', String(DP.A.count[1]), String(DP.B.count[1])], ['③', '①과 닮은 빈 껍질, 등이 갈라짐', String(DP.A.count[2]), String(DP.B.count[2])], ['④', '날개 4장, 빨간 배', String(DP.A.count[3]), String(DP.B.count[3])]],
    titles: { tableAsk: '장소 A는 뜰채로 세 번 떠서, 장소 B는 갈대 20줄기를 물 위 1 m까지 살펴서 센 수.' },
    obs: [
      { label: '①', draw: dLarva, text: '[본 것] 길이 약 2.5 cm. 흙빛이고 배가 넓적하다. 다리 6개가 모두 가슴에 붙어 있다. 등 위에 작은 판(싹) 같은 것이 2쌍 겹쳐 누워 있다. 배는 10마디. 꼬리 끝에 짧은 가시가 5개 모여 있다. 머리 양옆에 큰 눈, 더듬이는 짧다.\n[확인한 것] 핀셋으로 살짝 건드리니 머리 아래에 접혀 있던 넓적한 것이 앞으로 쭉 펴졌다가 다시 접혔다. 빨대로 뒤를 툭 치니 배 끝에서 물이 나오며 앞으로 쏙 나갔다. 아가미는 보이지 않았다.\n[추정] 펴지는 아랫입술로 먹이를 잡는 것 같다. 배 끝으로 물을 들이고 내보내며 숨을 쉬고 헤엄도 치는 것으로 추정된다.' },
      { label: '②', draw: dDamsel, text: '[본 것] 길이 약 2.2 cm(꼬리 끝 잎까지). 몸이 가늘고 연두색이다. 더듬이가 ①보다 길다. 꼬리 끝에 잎 같은 것이 3장 붙어 있고 잎맥 같은 줄이 보인다. 다리 6개, 등 위에 날개싹, 배 10마디.\n[확인한 것] 컵에 두니 몸을 좌우로 흔들며 헤엄쳤고, 꼬리 끝 잎 세 장이 노처럼 물을 밀었다. 건드리니 ①처럼 머리 아래에서 아랫입술이 나왔다.\n[추정] 꼬리 끝 잎은 헤엄칠 때 물을 밀고, 숨 쉬는 데에도 쓰이는 것 같다.' },
      { label: '③', draw: dExuvia, text: '[본 것] 길이 약 2.5 cm. 갈대 줄기에 머리를 위로 하고 붙어 있었다(물 위 약 30 cm). 옅은 갈색이고 반투명하다. 모양이 ①과 똑같다 — 다리 6개, 등 위 날개싹 자리 2쌍, 배 10마디, 꼬리 끝 가시 5개. 등 가슴 한가운데가 세로로 갈라져 있고, 그 틈에서 흰 실 같은 것이 4가닥 나와 있다.\n[확인한 것] 빛에 비추니 속이 비어 환하게 비쳤다. 다리 끝이 줄기를 꽉 잡은 채 굳어 있어서 살짝 당겨도 잘 떨어지지 않았다.\n[추정] 안에 있던 것이 등을 가르고 빠져나간 빈 껍질로 추정된다.' },
      { label: '④', draw: dAdult, text: '[본 것] 길이 약 4.5 cm. 날개가 4장 — 앞날개 2장은 가늘고 뒷날개 2장은 밑동이 넓다. 날개는 투명하고 그물 같은 맥이 있으며 끝 가까이 검은 점이 있다. 큰 겹눈 2개가 머리 대부분을 차지하고 위에서 맞닿는다. 배는 가늘고 빨가며, 칠해서 세어 보니 10마디. 다리 6개가 가슴에서 앞으로 모여 있다.\n[확인한 것] 날 때 앞날개와 뒷날개가 따로 움직였다. 갈대에 앉을 때 날개를 접지 않고 옆으로 폈다.\n[추정] 큰 눈으로 사방을 보며 날면서 먹이를 찾는 것 같다.' },
    ],
    extra: [{ title: '가설 세우기 — ③은 어디서 왔을까?', text: `[같은 점] ①과 ③은 다리 수·날개싹 수·배 마디 수·꼬리 끝 가시 수·길이가 모두 같았다.\n[다른 점] ③은 속이 비었고, 등이 갈라졌고, 물이 아니라 물 위 갈대에 붙어 있었다.\n[또 본 것] ④도 다리 6개·배 10마디이고, 날개 2쌍은 ①의 날개싹 2쌍과 수가 같다. ④는 ③이 있던 갈대 근처에서만 보였다.\n[가설] ③은 ①이 물 밖 갈대로 기어 올라와 등을 가르고 ④가 빠져나간 껍질일 것이다.`, draw: dCompare }],
    env: `[온도] 방법: 같은 시각(오전 11시)에 온도계를 A는 물속 10 cm에, B는 갈대 사이 그늘진 공기에 1분 두었다가 읽음. A ${DP.A.temp}℃, B ${DP.B.temp}℃.\n[찾은 곳] ①·②는 물속(A)에서만, ③·④는 갈대(B)에서만 나왔다. ③은 모두 물 위 갈대 줄기에 붙어 있었고 물속에는 없었다.\n[추정] ①·②는 물속에서 살고, 다 자라면 물 밖 갈대로 올라오는 것 같다. 물속은 공기보다 시원해서 한낮에도 덜 더울 것 같다.`,
    tree: { items: ['①', '②', '③', '④'], q: '날개가 있는가?', yes: { items: ['④'] }, no: { items: ['①', '②', '③'], q: '속이 비어 빛이 비치는가?', yes: { items: ['③'] }, no: { items: ['①', '②'], q: '꼬리 끝에 잎 같은 것이 있는가?', yes: { items: ['②'] }, no: { items: ['①'] } } } },
    classify: '첫 기준은 날개가 있는지로 정했다. 누가 봐도 같게 나뉘기 때문이다. 다음은 속이 비었는지(빛에 비춰 봄), 마지막은 꼬리 끝 모양으로 나눴다. 색은 같은 종류도 조금씩 달라서 기준으로 쓰지 않았다.',
    venn: { la: '① 유충', lb: '④ 잠자리', a: '물속에 산다 · 등 위 날개싹 2쌍 · 아랫입술이 앞으로 펴진다 · 배가 넓적하다 · 꼬리 끝 가시 5개', both: '다리 6개가 모두 가슴에 · 배 10마디 · 머리 양옆에 큰 눈 · 머리·가슴·배로 나뉜다', b: '갈대 근처를 난다 · 날개 4장 · 배가 가늘고 길다 · 빨갛다 · ①보다 훨씬 길다(4.5 cm)' },
    adapt: '[아랫입술(①·②)] 접혀 있다가 쭉 펴져서, 가만히 있다가도 가까이 온 먹이를 멀리서 잡을 수 있을 것 같다.\n[배 끝(①) · 꼬리 끝 잎(②)] ①은 배 끝으로 물을 내뿜어 쏙 달아나고, ②는 잎 세 장으로 물을 밀며 헤엄친다. 둘 다 물속에서 숨 쉬고 움직이기에 좋을 것 같다.\n[날개와 눈(④)] 날개 4장이 따로 움직여 방향을 잘 바꿀 것 같고, 큰 눈으로 사방을 볼 수 있어 날면서 먹이를 찾기에 좋을 것 같다.\n[사는 곳] 같은 잠자리라도 어릴 때는 물속, 다 자라서는 물 위 하늘에 사는 것으로 추정된다. 그래서 연못과 물가 풀이 함께 있어야 할 것 같다.',
    next: '[가설을 확인할 방법] 날개싹이 긴 유충 몇 마리를 연못 물과 함께 수조에 넣고, 물 밖으로 나온 갈대 막대를 꽂아 둔다(볼 것: 날마다 같은 시각에 유충이 막대에 올라왔는지, 등이 갈라지는지, 남은 껍질이 ③과 같은 모양인지). 물·온도·먹이는 연못과 같게 한다(같게 할 것). 다 보고 나면 연못에 돌려보낸다.\n[더 알아보고 싶은 것] ④는 ③보다 훨씬 긴데, 껍질에서 나온 뒤 몸이 어떻게 길어질까? 나온 직후부터 1시간마다 배 길이를 잰다.',
  },
  'observe-stems': {
    who: { name: '윤예시', grade: '5학년 1반', date: '2026-09-19' },
    target: '장소 A: 공원 산책로 옆, 가지치기한 나뭇가지를 쌓아 둔 곳 — 선생님이 미리 토막 냄\n장소 B: 같은 공원 화단 가장자리 풀밭 — 꺾어도 되는 풀만\n대상: 나무 줄기 ①② · 풀 줄기 ③④ (이름을 몰라 번호로 씀)\n날씨: 흐림, 오후 2시 · 흰 쟁반 위에서 돋보기로 봄',
    table: [['①', SM.bark.kind, `${SM.bark.d} cm`, '원 · 껍질 두꺼움', '차 있음(가운데 심)', `${SM.bark.rings.length}개 · 고름`], ['②', SM.smooth.kind, `${SM.smooth.d} cm`, '원 · 껍질 얇음', '차 있음(가운데 심)', `${SM.smooth.rings.length}개 · 안쪽이 넓음`], ['③', SM.square.kind, `${SM.square.d} cm`, '네모', '하얗게 차 있음', '없음'], ['④', SM.hollow.kind, `${SM.hollow.d} cm`, '둥근 고리', '비어 있음(마디는 막힘)', '없음']],
    titles: { tableAsk: '굵기는 자른 면을 자에 대고 가장 넓은 곳을 잼. 둥근 줄은 돋보기로 안쪽부터 셈.' },
    obs: [
      { label: '①', draw: stBark, text: `[본 것] 길이 ${SM.bark.len} cm, 굵기 ${SM.bark.d} cm인 토막. 짙은 갈색 껍질이 줄기 길이 방향으로 깊게 갈라져 두꺼운 판처럼 보인다. 겉에 노랗고 끈끈한 방울이 몇 개 맺혀 있다.\n[자른 면] 바깥에 두꺼운 껍질(약 ${SM.bark.barkMm} mm), 그 안은 연한 노란 나무, 가운데에 작은 심. 둥근 줄이 ${SM.bark.rings.length}개 있고 간격이 거의 같다. 자른 면에도 노란 방울이 배어 나왔다.\n[확인한 것] 두 손으로 구부려도 거의 휘지 않았다. 껍질은 두꺼운 조각으로 쉽게 들렸고 안쪽이 축축했다.\n[추정] 둥근 줄이 한 해에 하나씩 생긴다면 이 가지는 ${SM.bark.rings.length}년쯤 자란 것 같다. 간격이 고르니 해마다 비슷하게 굵어진 것 같다.` },
      { label: '②', draw: stSmooth, text: `[본 것] 길이 ${SM.smooth.len} cm, 굵기 ${SM.smooth.d} cm. 껍질이 매끈하고 붉은 밤색이며 윤이 난다. 둘레 방향(가로)으로 짧은 점 줄무늬가 흩어져 있다.\n[자른 면] 껍질이 아주 얇다(약 ${SM.smooth.barkMm} mm). 가운데 심이 있고 둥근 줄이 ${SM.smooth.rings.length}개 — 안쪽 줄 사이는 넓고 바깥으로 갈수록 좁다.\n[확인한 것] ①처럼 단단해서 거의 휘지 않았다. 껍질은 얇게 둘레 방향으로 말리며 벗겨졌고 바로 밑이 초록빛이었다.\n[추정] 어릴 때는 빨리 굵어지다가 나중에는 천천히 굵어진 것 같다.` },
      { label: '③', draw: stSquare, text: `[본 것] 길이 ${SM.square.len} cm, 굵기 ${SM.square.d} cm. 줄기를 돌려 보니 모서리가 4개인 네모 줄기다. 모서리마다 굵은 줄이 길게 있고 잔털이 많다.\n[자른 면] 네모 모양. 겉은 초록이고 속은 하얗게 차 있다. 모서리 4곳에 굵은 점, 가장자리를 따라 작은 점이 있다. 둥근 줄은 없다.\n[확인한 것] 나무 가지보다 훨씬 잘 휘고, 많이 구부리니 모서리 쪽이 꺾였다. 꾹 누르니 초록 물이 배어 나왔다.\n[추정] 줄기에 물이 많아 부드럽고, 모서리의 굵은 줄이 줄기를 버티게 하는 것 같다.` },
      { label: '④', draw: stHollow, text: `[본 것] 길이 ${SM.hollow.len} cm, 굵기 ${SM.hollow.d} cm. 둥글고 매끈한 연두색 줄기에 볼록한 마디가 있고, 마디 아래쪽은 잎이 줄기를 감싸고 있다.\n[자른 면] 둥근 고리 모양. 벽이 얇고 속이 비었다(빨대처럼). 벽에 작은 점이 고리 모양으로 늘어서 있다. 둥근 줄은 없다.\n[확인한 것] 아주 잘 휘고 놓으면 다시 곧게 펴졌다. 마디 사이를 누르면 납작해졌지만 마디는 단단해서 잘 눌리지 않았다.\n[추정] 속이 비어 가볍고, 마디가 중간중간 막혀 있어 꺾이지 않고 버티는 것 같다.` },
    ],
    extra: [
      { title: '나무끼리 견주기 — ①과 ②', text: '[같은 점] 둘 다 자른 면이 원이고 둥근 줄과 가운데 심이 있다. 둘 다 단단해서 거의 휘지 않았다.\n[다른 점] ①은 껍질이 두껍고 세로로 갈라졌으며 둥근 줄 간격이 고르다. ②는 껍질이 얇고 매끈하며 안쪽 줄 사이가 넓고 바깥이 좁다.', draw: stTrees },
      { title: '풀끼리 견주기 — ③과 ④', text: '[같은 점] 둘 다 초록이고 둥근 줄이 없으며 나무 가지보다 훨씬 잘 휜다.\n[다른 점] ③은 자른 면이 네모이고 속이 차 있으며 잔털이 있다. ④는 자른 면이 둥근 고리이고 속이 비었으며 마디가 있다.', draw: stHerbs },
    ],
    tree: { items: ['①', '②', '③', '④'], q: '자른 면에 둥근 줄(나이테)이 있는가?', yes: { items: ['①', '②'], q: '껍질이 두꺼운 조각으로 일어나는가?', yes: { items: ['①'] }, no: { items: ['②'] } }, no: { items: ['③', '④'], q: '자른 면의 속이 비어 있는가?', yes: { items: ['④'] }, no: { items: ['③'] } } },
    classify: '첫 기준은 자른 면에 둥근 줄이 있는지로 정했다. 돋보기로 보면 누구나 같게 나눌 수 있고, 나무와 풀이 바로 갈린다. 나무는 껍질이 두꺼운 조각으로 일어나는지, 풀은 속이 비었는지로 나눴다. 색은 같은 줄기도 마른 정도에 따라 달라서 기준으로 쓰지 않았다.',
    venn: { la: '나무 줄기(①②)', lb: '풀 줄기(③④)', a: '자른 면에 둥근 줄(나이테) · 껍질이 있다 · 가운데 심 · 단단해 거의 안 휨 · 더 굵다(2 cm 넘음)', both: '자른 면이 둥글거나 각이 진 한 덩어리 · 겉과 속이 다르게 생김 · 위로 곧게 뻗는다 · 자른 면에서 물기가 배어 나옴', b: '둥근 줄 없음 · 초록 겉 · 잘 휜다 · 가늘다(1 cm 안 됨) · 속이 하얗게 차거나 비어 있다' },
    adapt: '[껍질(①②)] 두꺼운 껍질은 안쪽 나무를 감싸 다치거나 마르지 않게 하는 것 같다. ①처럼 껍질이 갈라져도 판이 겹쳐 있어 속이 드러나지 않는다.\n[둥근 줄(①②)] 나무 줄기는 해마다 바깥에 새 층이 더해져 굵어지는 것 같다. 그래서 여러 해 동안 단단하게 서 있을 수 있다.\n[빈 속과 마디(④)] 속이 비어 가볍고, 마디가 막고 있어 바람에 휘어도 부러지지 않고 다시 펴지는 것 같다.\n[모서리 줄(③)] 네모 줄기 모서리의 굵은 줄이 기둥처럼 줄기를 받쳐 주는 것 같다.',
    next: `[둥근 줄 간격은 무엇에 따라 달라질까?] ②는 안쪽 간격이 넓고 바깥이 좁았다. 가지치기한 같은 나무의 가지 5개를 골라(같게 할 것: 나무 종류·자른 높이) 해가 잘 드는 쪽과 그늘진 쪽의 가지로 나누고(바꿀 것), 자른 면의 둥근 줄 간격을 자로 잰다(잴 것).\n[더 알아보고 싶은 것] ④의 마디는 왜 속이 막혀 있을까? 마디가 있는 토막과 없는 토막에 같은 무게를 매달아 얼마나 휘는지 견준다.`,
  },
  'observe-vines': {
    who: { name: '서예시', grade: '6학년 3반', date: '2026-08-29' },
    target: '장소 A: 공원 울타리 아래 — 막대·그물·끈을 세워 둔 곳(①②④⑤)\n장소 B: 같은 공원 돌담(③)\n대상: 덩굴식물 ①~⑤ (이름을 몰라 번호로 씀) · 뽑거나 꺾지 않고 그 자리에서 봄\n날씨: 맑음, 오전 10시 · 잔가시가 있는 ④는 장갑을 끼고 만짐',
    table: vOrder.map((id, i) => ['①②③④⑤'[i], VT[id].climb.replace(/\(.*\)/, '').replace(' + ', ' · '), VT[id].leaf, VT[id].flower, VT[id].water === 'bead' ? '맺힘' : '퍼짐', FLEX_NAME[VT[id].flex].slice(2)]),
    titles: { tableAsk: '물방울은 스포이트로 잎 한가운데에 한 방울. 휘는 정도는 떨어져 있던 줄기 토막을 눈금판에 대고 ①~④로.' },
    obs: [
      { label: '①', draw: vTwine, text: `[본 것] 줄기가 대나무 막대를 3바퀴쯤 감고 올라갔다. 위에서 내려다보니 줄기 끝으로 갈수록 시계 반대 방향으로 감겼다. 덩굴손은 없다. 잎은 심장 모양 홑잎(약 5 cm)이고 잎자루가 길다. 꽃은 나팔 모양이고 보라색이다. 줄기는 가늘고 잔털이 있다.\n[확인한 것] 살짝 당겨도 감은 줄기가 막대에서 빠지지 않았다. 물방울은 잎에 퍼졌고 잎이 젖었다. 떨어진 줄기 토막은 ${FLEX_NAME[VT.twine.flex]}.\n[추정] 줄기 끝이 둘레를 더듬듯 돌다가 막대에 닿으면 감고 올라가는 것 같다.` },
      { label: '②', draw: vTendril, text: `[본 것] 굵은 줄기가 그물 앞으로 비스듬히 올라갔다. 잎이 붙은 마디마다 가는 덩굴손이 나왔고, 덩굴손 끝은 그물 줄을 2~3바퀴 감았다. 덩굴손 가운데는 용수철처럼 꼬여 있다. 잎은 손바닥 모양으로 얕게 갈라졌고 꺼칠하다. 꽃은 노란 별 모양(5갈래).\n[확인한 것] 당기니 용수철 부분이 늘어났다가 놓으니 다시 줄어들었다. 물방울은 털 많은 잎에 퍼졌다. 줄기 토막은 ${FLEX_NAME[VT.tendril.flex]}.\n[추정] 바람에 흔들려도 용수철이 늘었다 줄어들어 덩굴손이 끊어지지 않을 것 같다.` },
      { label: '③', draw: vPad, text: `[본 것] 감을 것이 없는 돌담에 줄기가 납작하게 붙어 올라갔다. 덩굴손이 여러 갈래로 갈라지고, 갈래 끝마다 동그란 빨판이 벽에 붙어 있다. 잎은 세 갈래이고 겉이 반짝인다. 꽃은 보지 못했다. 아래쪽 줄기는 갈색이고 단단하다.\n[확인한 것] 살짝 당겨도 빨판이 떨어지지 않았다. 물방울이 동그랗게 맺혔다가 굴러떨어졌다. 줄기 토막은 ${FLEX_NAME[VT.pad.flex]}.\n[추정] 빨판으로 붙기 때문에 막대나 그물이 없어도 벽을 타고 오를 수 있는 것 같다.` },
      { label: '④', draw: vHook, text: `[본 것] ①처럼 줄기로 막대를 감았는데, 위에서 내려다보니 시계 방향으로 감겨 ①과 반대였다. 줄기에 아래쪽으로 굽은 잔가시가 많다. 잎은 손바닥 모양으로 깊게 5갈래이고 가장자리에 톱니가 있으며 꺼칠하다. 꽃은 보지 못했다.\n[확인한 것] 당기니 잔가시가 막대에 걸려 막대까지 흔들렸다(장갑을 낌). 물방울은 퍼졌다. 줄기 토막은 ${FLEX_NAME[VT.hook.flex]}.\n[추정] 잔가시가 아래로 굽어 있어서 위로 감아 오를 때 아래로 미끄러지지 않게 잡아 주는 것 같다.` },
      { label: '⑤', draw: vLeaftip, text: `[본 것] 줄기가 가늘고 매끈하며 청록색이다. 잎은 작은 잎 2쌍이 달린 겹잎이고, 겹잎 끝이 가는 덩굴손으로 바뀌어 끈을 감았다. 잎자루 밑에 큰 턱잎이 2장씩 있다. 꽃은 흰 나비 모양이다.\n[확인한 것] 당기니 덩굴손이 조금 늘어났다가 다시 감겼다. 물방울이 동그랗게 맺혔다가 굴러떨어져 잎이 거의 젖지 않았다. 줄기 토막은 ${FLEX_NAME[VT.leaftip.flex]}.\n[추정] 줄기가 가늘어도 잎 끝 덩굴손이 끈을 붙잡아 쓰러지지 않는 것 같다.` },
    ],
    extra: [
      { title: '물방울과 휘는 정도 견주기', text: '[물방울] 반짝이거나 매끈한 잎(③·⑤)은 물방울이 맺혀 굴러떨어졌고, 털이 많아 꺼칠한 잎(①·②·④)은 퍼져서 젖었다.\n[휘는 정도] 가장 잘 휜 것은 가는 줄기의 ⑤, 가장 단단한 것은 아래쪽이 나무 같은 ③이었다.', draw: vCompare },
      { title: '생활에 쓰기 — ②와 ③을 골라', text: '[고른 특징] ②의 덩굴손은 가운데가 용수철이라 늘었다 줄어든다. ③의 빨판은 감을 것이 없는 매끈한 벽에도 붙는다.\n[만든 물건] 창에 붙이는 늘어나는 지지대 — 빨판을 유리창에 붙이고, 용수철 줄 끝의 고리로 어린 모종의 줄기를 감는다.\n[좋은 점] 바람이나 물 줄 때 모종이 흔들려도 줄이 늘었다 줄어들어 줄기가 꺾이지 않는다. 벽에 못을 박지 않아도 된다.', draw: vInvent },
    ],
    tree: { items: ['①', '②', '③', '④', '⑤'], q: '덩굴손이 있는가?', yes: { items: ['②', '③', '⑤'], q: '덩굴손 끝에 빨판이 있는가?', yes: { items: ['③'] }, no: { items: ['②', '⑤'], q: '덩굴손이 잎 끝에서 나오는가?', yes: { items: ['⑤'] }, no: { items: ['②'] } } }, no: { items: ['①', '④'], q: '줄기에 아래로 굽은 잔가시가 있는가?', yes: { items: ['④'] }, no: { items: ['①'] } } },
    classify: '첫 기준은 덩굴손이 있는지로 정했다. 붙잡고 오르는 방법이 크게 「줄기로 감기」와 「덩굴손으로 붙잡기」로 나뉘기 때문이다. 덩굴손은 끝 모양(빨판)과 나오는 자리(잎 끝)로, 감는 줄기는 잔가시로 나눴다. 꽃은 ③·④에서 보지 못해 기준으로 쓰지 않았다.',
    venn: { la: '② 덩굴손이 감기는 덩굴', lb: '⑤ 잎 끝이 덩굴손인 덩굴', a: '덩굴손이 잎이 붙은 마디 옆에서 나온다 · 손바닥 모양 잎 · 털이 많아 꺼칠 · 물방울이 퍼진다 · 노란 꽃 · 조금 휜다', both: '덩굴손이 용수철처럼 꼬인다 · 끝으로 그물·끈을 감는다 · 당기면 늘었다 줄어든다', b: '덩굴손이 겹잎 끝에서 나온다 · 작은 잎 2쌍과 큰 턱잎 · 매끈한 청록색 · 물방울이 맺혀 굴러떨어진다 · 흰 꽃 · 아주 잘 휜다' },
    adapt: '[감는 줄기(①·④)] 막대처럼 가는 것을 빙빙 감아 올라가 해가 드는 위쪽으로 잎을 펼 수 있을 것 같다. ④는 아래로 굽은 잔가시가 걸려 미끄러지지 않는다.\n[덩굴손(②·⑤)] 용수철 모양이라 바람에 흔들려도 늘었다 줄어들어 붙잡은 곳을 놓치지 않을 것 같다.\n[빨판(③)] 감을 것이 없는 돌담에서도 붙어 오를 수 있어, 벽이 많은 곳에서 살기에 좋을 것 같다.\n[물방울] ③·⑤처럼 물방울이 굴러떨어지는 잎은 비가 와도 덜 젖어 잎이 무거워지지 않을 것 같다.',
    next: '[덩굴손은 무엇에 닿으면 감기기 시작할까?] 같은 덩굴에서 아직 곧은 덩굴손 6개를 골라, 가는 막대·끈·유리 막대에 각각 두 개씩 살짝 닿게 하고(바꿀 것), 10분마다 감긴 바퀴 수를 센다(잴 것). 같은 시각·같은 덩굴·같은 높이의 덩굴손으로 한다(같게 할 것).\n[더 알아보고 싶은 것] ①과 ④는 감는 방향이 반대였다. 막대를 굵은 것으로 바꾸거나 거꾸로 감아 주면 방향이 바뀔까?',
  },
  'observe-rocks': {
    who: { name: '유예시', grade: '5학년 4반', date: '2026-09-12' },
    target: '장소: 공원 암석원 — 여러 곳에서 가져온 조경석을 모아 둔 화단\n대상: 화단 가장자리에 떨어져 있던 돌 조각 ①~⑤ (이름을 몰라 번호로 씀) · 큰 조경석은 그 자리에서만 보고 깨뜨리지 않음\n날씨: 흐림, 오후 2시 · 준비물: 돋보기, 쇠못, 스포이트, 자',
    table: rOrder.map((id, i) => ['①②③④⑤'[i], RK[id].color, RK[id].grain, HARD_NAME[RK[id].hard], WATER_NAME[RK[id].water], RK[id].layers ? '층이 있다' : RK[id].holes ? '작은 구멍이 많다' : '없다']),
    titles: { tableAsk: '쇠못은 같은 힘으로 한 번 긋고, 물은 스포이트로 평평한 곳에 한 방울. 손바닥에 묻은 가루도 함께 봤다.' },
    obs: [
      { label: '①', draw: rGranite, text: `[본 것] 밝은 회색 바탕에 검은 점이 고루 박혀 있고, 분홍빛 알갱이도 섞여 있다. 알갱이가 1~5 mm로 커서 맨눈으로도 보이고, 돋보기로 보니 세 가지 알갱이가 빈틈없이 맞물려 있었다. 비스듬히 비추면 반짝였다. 가장 긴 곳은 약 ${RK.granite.cm} cm이다.\n[확인한 것] 쇠못으로 그으니 ${HARD_DID[RK.granite.hard]}. 물 한 방울은 ${WATER_DID[RK.granite.water]}.\n[추정] 알갱이가 크고 맞물려 있어 단단한 것 같다. 교과서에서 본 화강암과 닮았다(이름은 추정).` },
      { label: '②', draw: rBasalt, text: `[본 것] 검은색이고 알갱이가 너무 작아 돋보기로도 잘 안 보인다. 겉에 작은 구멍이 많은데 크기가 제각각(1~6 mm)이고, 구멍 둘레는 매끈하다. 한쪽은 깨진 평평한 면이다. 가장 긴 곳은 약 ${RK.basalt.cm} cm이다.\n[확인한 것] 쇠못으로 그으니 ${HARD_DID[RK.basalt.hard]}. 물 한 방울은 구멍이 없는 곳에서 ${WATER_DID[RK.basalt.water]}.\n[추정] 구멍은 돌이 굳을 때 속에 있던 공기가 빠져나간 자리일 것 같다. 교과서의 현무암과 닮았다(이름은 추정).` },
      { label: '③', draw: rConglo, text: `[본 것] 회갈색 모래 바탕에 둥근 자갈(5~20 mm)이 박혀 있다. 자갈은 흰색·회색·붉은색 등 여러 가지이고, 모서리가 모두 둥글다. 가장 긴 곳은 약 ${RK.conglo.cm} cm이다.\n[확인한 것] 쇠못으로 그으니 ${HARD_DID[RK.conglo.hard]}. 자갈은 긁히지 않았다. 물 한 방울은 ${WATER_DID[RK.conglo.water]}.\n[추정] 자갈이 둥근 것은 물에 오래 굴러 닳았기 때문인 것 같다. 교과서의 역암과 닮았다(이름은 추정).` },
      { label: '④', draw: rSand, text: `[본 것] 누런 갈색이고 모래알(약 0.5 mm)이 맨눈으로 보인다. 돋보기로 보니 모래알 크기가 고르다. 옆면에 줄무늬가 있어 층이 5개쯤 보인다. 납작한 모양이고 가장 긴 곳은 약 ${RK.sand.cm} cm이다.\n[확인한 것] 쇠못으로 그으니 ${HARD_DID[RK.sand.hard]}. 손으로 문지르니 모래알이 조금 묻어났다. 물 한 방울은 ${WATER_DID[RK.sand.water]}.\n[추정] 모래가 물에 실려 와 차례로 쌓여 굳은 것 같다. 교과서의 사암과 닮았다(이름은 추정).` },
      { label: '⑤', draw: rMud, text: `[본 것] 짙은 회색이고 알갱이가 안 보이며 매끈하다. 옆면에 아주 얇은 층(약 1 mm)이 겹겹이 있다. 아주 납작하고 가장 긴 곳은 약 ${RK.mud.cm} cm이다.\n[확인한 것] 쇠못으로 그으니 ${HARD_DID[RK.mud.hard]}. 손톱으로 모서리를 밀자 층을 따라 얇게 떨어졌다. 물 한 방울은 ${WATER_DID[RK.mud.water]}.\n[추정] 아주 고운 진흙이 조용한 물 밑에 천천히 쌓여 굳은 것 같다. 교과서의 이암과 닮았다(이름은 추정).` },
    ],
    extra: [
      { title: '다섯 돌 견주기', text: '[긁기] 알갱이가 맞물린 ①과 구멍이 있는 ②는 긁히지 않았고, 알갱이가 안 보이는 ⑤가 가장 쉽게 긁혔다.\n[물] 모래알·자갈 사이가 성긴 ③④는 물이 금방 스몄고, ①②는 물방울이 그대로 맺혀 있었다.\n[알아낸 것] 알갱이 크기만으로는 단단함을 알 수 없다(알갱이가 안 보이는 ②는 단단했고 ⑤는 무르다).', draw: rCompare },
      { title: '층 견주기 — ④와 ⑤를 옆에서', text: '[본 것] ④는 층이 5개쯤이고 두께가 3~5 mm로 고르지 않다. ⑤는 층이 1 mm쯤으로 아주 얇고 고르다.\n[추정] 굵은 모래는 물살이 셀 때, 고운 진흙은 물이 잔잔할 때 쌓였을 것 같다.', draw: rLayers },
    ],
    tree: { items: ['①', '②', '③', '④', '⑤'], q: '알갱이가 맨눈으로 보이는가?', yes: { items: ['①', '③', '④'], q: '자갈만큼 큰 알갱이가 있는가?', yes: { items: ['③'] }, no: { items: ['①', '④'], q: '알갱이가 맞물려 반짝이는가?', yes: { items: ['①'] }, no: { items: ['④'] } } }, no: { items: ['②', '⑤'], q: '작은 구멍이 많은가?', yes: { items: ['②'] }, no: { items: ['⑤'] } } },
    classify: '첫 기준은 알갱이가 맨눈으로 보이는지로 정했다. 돋보기 없이도 누구나 같게 나눌 수 있기 때문이다. 보이는 돌은 알갱이 크기(자갈)와 반짝임으로, 안 보이는 돌은 구멍으로 나눴다. 색은 젖으면 달라 보여서 기준으로 쓰지 않았다.',
    venn: { la: '① 맞물린 알갱이 돌', lb: '② 구멍 많은 돌', a: '밝은 회색 · 검은 점과 분홍 알갱이 · 알갱이가 크다(1~5 mm) · 반짝인다 · 구멍이 없다', both: '쇠못으로 긁히지 않는다 · 물방울이 그대로 맺힌다 · 층이 없다 · 깨진 면이 모가 나 있다', b: '검은색 · 알갱이가 안 보인다 · 작은 구멍이 많다 · 반짝이지 않는다 · 조금 더 가볍다' },
    adapt: '[둥근 자갈(③)] 모서리가 닳아 둥근 것은 물에 실려 오래 굴렀다는 뜻 같다. 그래서 ③은 물가에서 생긴 돌로 추정된다.\n[층(④⑤)] 알갱이가 차례로 쌓여야 층이 생긴다. ④⑤도 물속에 쌓인 것이 굳어 생긴 것으로 추정된다.\n[맞물린 알갱이·구멍(①②)] 쌓인 흔적(층·둥근 자갈)이 없고 알갱이가 맞물리거나 구멍이 있다. 뜨거운 물질이 식어 굳은 돌로 추정된다. 구멍이 있는 ②는 공기가 빠져나갈 만큼 빨리 식은 것 같다.\n[주의] 여기서 본 것은 조경석 조각이라, 이 돌이 처음 어디서 생겼는지는 알 수 없다.',
    next: '[돌에 물이 얼마나 스며들까?] ①·③·④·⑤를 비슷한 크기로 골라(같게 할 것: 크기·말린 시간·물 온도) 물에 10분 담근 뒤(바꿀 것: 돌의 종류) 담그기 전과 뒤의 무게를 저울로 잰다(잴 것). 늘어난 무게가 많을수록 물이 많이 스민 것이다.\n[더 알아보고 싶은 것] ③의 자갈은 원래 어떤 돌이었을까? 자갈마다 색과 알갱이를 ①·②와 견줘 본다.',
  },
  'observe-seeds': {
    who: { name: '문예시', grade: '4학년 1반', date: '2026-10-17' },
    target: '장소: 공원 큰 나무 아래와 풀밭 가장자리(가을)\n대상: 땅에 떨어진 씨·열매 ①~⑤ (이름을 몰라 번호로 씀) · 나무와 풀은 꺾지 않고 떨어진 것만 주움\n날씨: 맑고 바람 약함, 오전 11시 · 떨어뜨리기는 바람이 없는 복도에서',
    table: sOrder.map((id, i) => ['①②③④⑤'[i], SD[id].look, `약 ${SD[id].fall}초`, BLOW_NAME(SD[id].blow), SD[id].cloth ? '붙는다' : '안 붙는다', SD[id].way]),
    titles: { tableAsk: '떨어지는 시간은 2 m 높이에서 손을 펴서 놓고 세 번 잰 평균. 불었을 때는 책상 위에서 한 번 세게 분 거리.' },
    obs: [
      { label: '①', draw: sWing, text: `[본 것] 볼록하고 단단한 씨 하나에 얇은 날개가 한쪽으로 붙어 있다. 날개에는 씨 쪽에서 끝으로 퍼지는 줄무늬가 있고, 아래 가장자리가 두껍다. 가장 긴 곳은 약 ${SD.wing.cm} cm이다.\n[확인한 것] 2 m에서 떨어뜨리니 씨 쪽이 아래로 오면서 날개가 빙글빙글 돌며 천천히 내려왔다(약 ${SD.wing.fall}초). 입으로 부니 ${BLOW_NAME(SD.wing.blow)}. 털옷에는 붙지 않았다.\n[추정] 날개가 돌면서 바람을 받아 천천히 떨어지니, 그동안 바람에 실려 나무에서 멀리 갈 것 같다.` },
      { label: '②', draw: sPara, text: `[본 것] 가늘고 갈색인 씨 위에 가는 자루가 있고, 자루 끝 한 점에서 흰 솜털 60가닥쯤이 우산처럼 둥글게 펼쳐져 있다. 가장 긴 곳은 약 ${SD.para.cm} cm이다.\n[확인한 것] 2 m에서 떨어뜨리니 솜털을 위로 펴고 흔들흔들 내려왔다(약 ${SD.para.fall}초 — 다섯 가지 중 가장 오래). 살짝만 불어도 떠올라 ${BLOW_NAME(SD.para.blow)}. 털옷에는 붙지 않았다.\n[추정] 솜털 우산이 낙하산처럼 바람을 받아 오래 떠 있어서, 다섯 가지 중 가장 멀리 퍼질 것 같다.` },
      { label: '③', draw: sHook, text: `[본 것] 럭비공 모양의 누런 갈색 열매에 끝이 굽은 갈고리 가시가 빽빽하다. 양 끝에는 굵은 뿔이 2개 있다. 가장 긴 곳은 약 ${SD.hook.cm} cm이다.\n[확인한 것] 털옷 조각에 대었다 떼니 굽은 가시 끝이 털실에 걸려 열매가 함께 들려 왔다. 2 m에서는 곧게 툭 떨어졌고(약 ${SD.hook.fall}초), 불어도 ${BLOW_NAME(SD.hook.blow)}.\n[추정] 지나가는 동물의 털이나 사람 옷에 붙어서 멀리 옮겨질 것 같다.` },
      { label: '④', draw: sPod, text: `[본 것] 잔털이 난 초록 꼬투리이고 세로 줄이 5개 있다. 한쪽에 꼭지, 반대쪽 끝은 뾰족하다. 가장 긴 곳은 약 ${SD.pod.cm} cm이다.\n[확인한 것] 살짝 건드리자마자 껍질 5조각이 안쪽으로 돌돌 말리며 터지고 둥근 씨 5개가 튀어 나갔다. 가장 먼 씨는 약 ${SD.pod.burst} cm 떨어진 곳에 있었다. 2 m에서는 곧게 떨어졌고(약 ${SD.pod.fall}초), 털옷에는 붙지 않았다.\n[추정] 껍질이 말리는 힘으로 씨를 튕겨 엄마 식물에서 조금 떨어진 곳에 퍼뜨리는 것 같다.` },
      { label: '⑤', draw: sBerry, text: `[본 것] 빨갛고 윤기 나는 둥근 열매(지름 약 ${SD.berry.cm} cm)이고 가는 꼭지가 있다. 누르면 말랑하다.\n[확인한 것] 반으로 가르니 주황빛 말랑한 살 가운데에 길쭉하고 단단한 씨가 1개 있었다. 2 m에서는 곧게 떨어졌고(약 ${SD.berry.fall}초), 불어도 ${BLOW_NAME(SD.berry.blow)}. 털옷에는 붙지 않았다.\n[추정] 눈에 띄는 빨간 열매를 새가 먹고, 단단한 씨는 소화되지 않고 다른 곳에 떨어질 것 같다(직접 보지는 못함).` },
    ],
    extra: [
      { title: '떨어지는 시간 견주기', text: `[잰 것] 바람을 받는 부분이 있는 ①(약 ${SD.wing.fall}초)과 ②(약 ${SD.para.fall}초)는 오래 떠 있었고, ③④⑤는 1초도 안 걸려 곧게 떨어졌다.\n[알아낸 것] 오래 떠 있는 씨일수록 입으로 불었을 때도 멀리 갔다. 오래 떠 있으면 그동안 바람에 실려 더 멀리 갈 수 있다.`, draw: sFall },
    ],
    tree: { items: ['①', '②', '③', '④', '⑤'], q: '바람을 받는 부분(날개·솜털)이 있는가?', yes: { items: ['①', '②'], q: '솜털이 우산처럼 펼쳐져 있는가?', yes: { items: ['②'] }, no: { items: ['①'] } }, no: { items: ['③', '④', '⑤'], q: '털옷에 걸리는 갈고리 가시가 있는가?', yes: { items: ['③'] }, no: { items: ['④', '⑤'], q: '말랑한 열매 살이 있는가?', yes: { items: ['⑤'] }, no: { items: ['④'] } } } },
    classify: '첫 기준은 바람을 받는 부분(날개·솜털)이 있는지로 정했다. 떨어뜨리기에서 이 둘만 오래 떠 있어 바람으로 퍼지는 씨와 아닌 씨가 바로 갈렸다. 나머지는 털옷에 붙는지, 말랑한 살이 있는지로 나눴다. 크기와 색은 퍼지는 방법과 이어지지 않아 기준으로 쓰지 않았다.',
    venn: { la: '① 날개 달린 씨', lb: '② 솜털 우산 씨', a: '날개가 한쪽에 하나 · 빙글빙글 돌며 떨어짐 · 씨가 볼록하고 단단 · 불면 미끄러짐', both: '바람으로 퍼진다 · 1초보다 오래 떠 있다 · 씨 하나에 바람 받는 부분 하나 · 털옷에 안 붙는다', b: '솜털 60가닥쯤이 우산처럼 · 흔들흔들 떨어짐 · 가장 오래 떠 있음 · 살짝만 불어도 날아감' },
    adapt: '[날개(①)·솜털(②)] 넓고 가벼운 부분이 바람을 받아 오래 떠 있게 한다. 그동안 바람에 실려 엄마 나무에서 멀리 갈 것 같다.\n[갈고리 가시(③)] 털옷에 걸린 것처럼 동물 털에 붙어, 동물이 움직이는 만큼 멀리 갈 것 같다.\n[꼬투리(④)] 껍질이 말리며 터지는 힘으로 씨를 튕겨 낸다. 바람이나 동물이 없어도 스스로 퍼진다.\n[열매 살(⑤)] 빨갛고 말랑한 살은 동물을 부르고, 단단한 씨는 먹혀도 살아남을 것 같다(추정).\n[정리] 다섯 가지 모두 씨가 엄마 식물 바로 밑에 떨어지지 않게 하는 생김새를 가졌다 — 바로 밑이면 햇빛과 물을 엄마 식물과 나눠야 해서 불리할 것 같다.',
    next: '[날개가 작아지면 떨어지는 시간이 어떻게 달라질까?] ①과 같은 씨 4개의 날개를 그대로 · 3/4 · 1/2 · 모두 떼어(바꿀 것) 2 m에서 떨어뜨려 바닥에 닿는 시간을 세 번씩 잰다(잴 것). 높이·놓는 방법·바람 없는 곳은 같게 한다(같게 할 것).\n[더 알아보고 싶은 것] ⑤의 씨를 새가 정말 먹을까? 열매를 새 모이대에 올려 두고 하루 동안 몇 개가 없어지는지 센다.',
  },
  'observe-grow': {
    who: { name: '정예시', grade: '4학년 3반', date: '2026-04-29' },
    target: '장소: 4학년 3반 교실 창가(①③)와 그늘진 복도(②)\n대상: 4월 1일에 같은 흙·같은 깊이(2 cm)로 심은 강낭콩 세 화분 ①②③',
    titles: { table: '자람 기록표(키, cm)', tableAsk: '흙 표면에서 줄기 끝까지 곧게 잰 높이. 표 아래는 이 표로 그린 꺾은선 그래프.', env: '세 화분 비교', envAsk: '바꾼 것 하나 → 결과 → 아마 ~때문', venn: '두 화분(①·②)의 같은 점과 다른 점', adapt: '떡잎·본잎·뿌리가 하는 일' },
    chart: true,
    table: [['① 창가·물 매일', '1.5', '6', '10', '14', '21', '27'], ['② 그늘·물 매일', '2', '9', '15', '21', '27', '31'], ['③ 창가·물 적게', '1', '5', '8', '10', '14', '17']],
    obs: [
      { label: '①', draw: beanSun, text: '[본 것] 21일째 키 21 cm, 본잎 5장(첫 마디 홑잎 2장 + 세겹잎 3장). 줄기 끝이 창문 쪽으로 기울었다. 떡잎은 작고 누레졌다.\n[잰 것] 줄기 굵기 4 mm(줄기 아래쪽). 7일째부터 사흘마다 약 4 cm씩 자랐다.\n[추정] 빛이 오는 쪽으로 자라 잎이 햇빛을 더 받는 것 같다.' },
      { label: '②', draw: beanShade, text: '[본 것] 21일째 키 27 cm로 셋 중 가장 크지만 줄기가 가늘고(2 mm) 잎이 3장뿐이며 작고 연한 연두색이다. 줄기가 힘이 없어 보인다.\n[잰 것] 7일째에 이미 9 cm로 ①(6 cm)보다 컸다.\n[추정] 빛이 모자라서 빛을 찾아 줄기만 길게 자란 것 같다(키가 크다고 잘 자란 것은 아닌 것 같다).' },
      { label: '③', draw: beanDry, text: '[본 것] 21일째 키 14 cm, 본잎 3장. 물 주기 전날에는 잎이 아래로 처졌다가 물을 주고 반나절 뒤 다시 펴졌다.\n[잰 것] 줄기 굵기 3 mm. 10일 이후 자라는 빠르기가 ①의 절반쯤이다.\n[추정] 물이 모자라면 잎이 처지고 덜 자라는 것 같다. 흙 속 뿌리는 물을 찾아 더 깊이 내려갔을 것 같다.' },
    ],
    env: '[바꾼 것] ①과 ②는 빛만(창가/그늘), ①과 ③은 물만(매일/사흘에 한 번) 다르다. 흙·화분·심은 날·물 양(50 mL)은 같게 했다.\n[결과] 그래프에서 ②는 7일째부터 가장 위에 있지만 잎 수와 줄기 굵기는 가장 작다. ③은 10일째부터 ①과 선이 벌어져 28일째 10 cm 차이가 났다.\n[아마] ②는 빛이 약해서 줄기만 웃자란 것 같고, ③은 물이 모자라서 덜 자란 것 같다.',
    venn: { la: '① 창가', lb: '② 그늘', a: '줄기가 굵다(4 mm) · 잎이 5장, 진한 초록 · 줄기 끝이 창문 쪽', both: '같은 날 심음 · 물 매일 50 mL · 떡잎이 먼저 나오고 나중에 시든다 · 첫 마디 잎은 홑잎 2장', b: '키가 더 크다(27 cm) · 줄기가 가늘다(2 mm) · 잎이 3장, 작고 연함' },
    adapt: '[떡잎] 본잎이 커질수록 떡잎이 쭈그러들었다. 떡잎 속 양분을 쓰면서 처음 자라는 것 같다.\n[본잎] 본잎이 많고 넓은 ①이 줄기도 굵었다. 본잎이 빛을 받아 양분을 만드는 것 같다.\n[뿌리] 흙 속을 보니 ③의 원뿌리가 가장 길었다. 물이 적으면 뿌리가 물을 찾아 깊이 뻗는 것 같다.',
    next: '물 양만 바꾸면 얼마나 달라질까? 화분 네 개에 물을 하루 20·50·80·110 mL씩(바꿀 것) 주고 28일 동안 키와 잎 수를 잰다(잴 것). 빛·흙·화분·심은 날은 같게 한다(같게 할 것).',
  },
  'observe-mold': {
    who: { name: '한예시', grade: '5학년 2반', date: '2026-06-12' },
    target: '장소: 과학실 창고 선반(따뜻하고 그늘짐, 약 25℃)\n대상: 6월 4일에 물을 조금 뿌려 뚜껑 닫은 통에 넣은 ①식빵 ②귤 ③밥',
    titles: { table: '곰팡이 관찰일기(덮은 넓이, %)', tableAsk: '모눈종이를 통 아래에 깔고 위에서 센 값. 표 아래는 꺾은선 그래프.', classify: '곰팡이 나누기(분류 나무)', venn: '두 곰팡이(②·③)의 같은 점과 다른 점', adapt: '균사와 포자가 하는 일' },
    chart: true,
    table: [['① 식빵', '0', '0', '5', '35', '78'], ['② 귤', '0', '0', '3', '24', '61'], ['③ 밥', '0', '0', '17', '61', '91']],
    obs: [
      { label: '①', draw: moldBread, text: '[본 것] 4일째 흰 솜 같은 것이 동그랗게 났고, 6일째 그 위에 까만 점이 생겼다. 까만 점은 무리 가운데에 많고 테두리에는 없다.\n[확인한 것] 돋보기로 보니 솜털 끝마다 까만 공이 하나씩 달려 있었다. 선생님 현미경 표본에서도 실 끝에 둥근 주머니가 보였다.\n[추정] 가운데가 먼저 자라 까만 점(포자)을 만들고, 테두리의 흰 솜털은 새로 퍼지는 부분으로 추정된다.' },
      { label: '②', draw: moldOrange, text: '[본 것] 4일째 껍질에 흰 점이 생겼고, 6일째 가운데가 청록색 가루로 변했다. 테두리는 계속 하얗다. 무리가 있는 곳의 껍질이 물러졌다.\n[확인한 것] 현미경 표본에서 실 끝이 붓처럼 갈라지고 그 끝에 작은 알갱이가 줄줄이 달려 있었다.\n[추정] 청록 가루는 줄줄이 달린 포자이고, 껍질이 물러진 것은 곰팡이가 귤을 양분으로 쓰기 때문인 것 같다.' },
      { label: '③', draw: moldRice, text: '[본 것] 2일째 밥알 사이에 흰 실이 조금 보였고, 4일째부터 가운데가 노란 연두색 가루가 되었다. 셋 중 가장 먼저, 가장 넓게 퍼졌다(8일째 91%).\n[확인한 것] 현미경 표본에서 실 끝이 둥글게 부풀고 그 둘레에 알갱이 사슬이 사방으로 달려 있었다.\n[추정] 밥은 물기가 많고 부드러워 곰팡이가 가장 빨리 자란 것 같다.' },
    ],
    tree: { items: ['①', '②', '③'], q: '포자가 까만 점으로 보이는가?', yes: { items: ['①'] }, no: { items: ['②', '③'], q: '가루가 청록색인가?', yes: { items: ['②'] }, no: { items: ['③'] } } },
    classify: '맨눈으로도 확실히 다른 「포자의 색」을 기준으로 했다. 무리의 크기는 날마다 바뀌어서 기준으로 쓰지 않았다. 현미경 모양(둥근 주머니·붓·둥근 머리)으로 나눠도 같은 세 무리가 되었다.',
    venn: { la: '② 귤 곰팡이', lb: '③ 밥 곰팡이', a: '청록색 가루 · 포자가 붓 모양으로 달림 · 4일째 처음 보임', both: '가운데는 색 가루, 테두리는 흰 솜털 · 실(균사) 끝에 포자 사슬 · 음식이 물러짐', b: '노란 연두색 가루 · 둥근 머리 둘레에 포자 · 2일째 처음 보이고 가장 빨리 퍼짐' },
    adapt: '[균사(흰 솜털)] 음식 속과 겉으로 실처럼 뻗어 퍼진다. 균사가 지나간 곳이 물러진 것을 보면 음식에서 양분을 빨아들이는 것으로 추정된다.\n[포자(점·가루)] 아주 작고 많아서 공기를 타고 날아가 다른 음식에서 새로 자랄 것으로 추정된다. 그래서 뚜껑을 열면 안 된다.',
    next: '온도만 바꾸면 곰팡이가 피는 날이 달라질까? 같은 식빵을 냉장고(4℃)·교실(25℃)·따뜻한 곳(30℃)에 두고(바꿀 것) 처음 보인 날과 덮은 넓이를 잰다(잴 것). 빵 크기·물 양·통은 같게 한다(같게 할 것).',
  },
};
export const sampleFor = (id) => SAMPLES[id] || null;
