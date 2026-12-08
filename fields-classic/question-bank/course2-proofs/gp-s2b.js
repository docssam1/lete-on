// 지오메트리 Plus STEP 2 보충 판서 4편 — 작도란 · 삼각형이 하나로 정해지는 조건 · 작도할 수 없는 각 · 삼각형의 합동 조건과 대응 순서
// 컴퍼스는 길이를 재어 옮기고, 모든 점은 원·직선의 교점으로 계산한다. 말한 관계는 mustC로 확인한다. 설명은 새로 쓴 것이다.
import { C, P, add, sub, mul, lerp, mid, clamp, phase, polar, dist, dirDeg, rot, fold, angleAt } from "../proof-board.js";
import { U_C, mustC, near, angD, circInt, nm as nmRaw, hit, swing as swingRaw, gauge as gaugeRaw, ruleSeg, tipAt, relNote, pnote } from "./gp-kit.js";

const pick = (list, seed) => list[seed % list.length];
// 장면이 막 시작하는 순간(앞 장면이 끝난 그림)에는 컴퍼스를 보이지 않는다
const swing = (f, k, t0, t1, o) => { if (k > t0 + 1e-6) swingRaw(f, k, t0, t1, o); };
const gauge = (f, k, t0, t1, c, r, deg) => { if (k > t0 + 1e-6) gaugeRaw(f, k, t0, t1, c, r, deg); };
const nm = (f, p, text, deg, d = 22, o = {}) => nmRaw(f, p, text, deg, d, { size: 26, ...o });
const pt = (f, p, text, deg, o = {}) => {
  const { op = 1, color = C.ink, d = 24, r = 4.5 } = o;
  f.dot(p, { r, fill: color, opacity: op });
  if (text) nm(f, p, text, deg, d, { color, opacity: op });
};
// 장면 t0~t1 동안 보이는 정도(0~1). t0가 0이면 처음부터 보인다
const win = (k, t0, t1, fade = 0.2) => (t0 <= 0 ? 1 : clamp((k - t0) / fade)) * (1 - clamp((k - t1) / fade));
// 앞 장면의 그림을 옅게(그리는 도구의 opacity를 모두 o배로)
function dim(f, o) {
  if (o >= 1) return f;
  return new Proxy(f, {
    get(t, key) {
      const v = t[key];
      if (typeof v !== "function" || key === "raw" || key === "svg") return v;
      return (...args) => {
        const last = args[args.length - 1];
        const isOpts = last && typeof last === "object" && !Array.isArray(last) && typeof last.x !== "number";
        if (isOpts) args[args.length - 1] = { ...last, opacity: (last.opacity ?? 1) * o };
        else args.push({ opacity: o });
        v.apply(t, args);
        return f;
      };
    }
  });
}
// 장면 묶음(무대)마다 그리고, 앞 무대는 다음 무대로 넘어갈 때 사라진다: [[처음 장면, 끝 장면(포함 안 함), 그리는 함수], …]
function stages(f, k, p, list) {
  for (const [s0, s1, fn] of list) {
    const o = (s0 === 0 ? 1 : phase(k, s0, 0.2, 0.55)) * (1 - phase(k, s1, 0, 0.25));
    if (o > 0.001) fn(dim(f, o), Math.min(k, s1), p);
  }
}
const sceneOf = (k, n) => Math.min(Math.floor(k + 1e-9), n - 1);
const round1 = (v) => Math.round(v);

// ═══════ 1. 작도란 ═══════
// 눈금 없는 자(눈금 표시가 없는 판)
function plainRule(f, k, t0, t1, a, b, o = {}) {
  if (k < t0) return;
  const t = clamp((k - t0) / (t1 - t0));
  if (k <= t1) {
    const d = sub(b, a), l = Math.max(dist(a, b), 1), u = P(d.x / l, d.y / l), nrm = P(u.y, -u.x), mg = 26, w = 26;
    const op = clamp(t * 5) * (1 - clamp((t - 0.85) / 0.15)), p0 = sub(a, mul(u, mg)), p1 = add(b, mul(u, mg));
    f.poly([add(p0, mul(nrm, 3)), add(p1, mul(nrm, 3)), add(p1, mul(nrm, 3 + w)), add(p0, mul(nrm, 3 + w))], { fill: "#f6e7b0", fillOpacity: 0.78, stroke: "#c9ad5c", w: 1.5, opacity: op });
  }
  const g = k > t1 ? 1 : clamp((t - 0.15) / 0.6);
  if (g > 0) f.seg(a, b, { stroke: o.stroke || C.ink, w: o.w || 3, grow: g });
}
const constructIntro = {
  id: "construct-intro",
  unit: U_C,
  title: "작도란 — 눈금 없는 자와 컴퍼스로 그리기",
  vary: "다른 길이로",
  morph: true,
  params(seed) { return { L: pick([170, 200, 140, 185], seed), gt: pick([0, -8, 6, -4], seed), rd: pick([0, 10, -8, 5], seed) }; },
  scenes: [
    { say: "작도는 눈금 없는 자와 컴퍼스만으로 도형을 그리는 방법이에요. 먼저 자부터 볼게요. 눈금 없는 자는 두 점을 곧게 잇는 데만 써요. 점 ㄱ과 점 ㄴ을 곧게 이은 선이 선분 ㄱㄴ이에요. 이 선을 양쪽으로 끝없이 늘이면 직선 ㄱㄴ이 돼요.", line: "자로 두 점을 이어 [[seg:ㄱㄴ]], 양쪽으로 늘이면 [[line:ㄱㄴ]]", why: "눈금 없는 자는 곧은 선을 긋는 데만 써요", ms: 5800 },
    { say: "컴퍼스는 호를 긋고 길이를 그대로 옮기는 데만 써요. 호는 원의 한 부분이에요. 바늘을 점 ㄱ에, 연필 끝을 점 ㄴ에 맞추면 벌어진 간격이 선분 ㄱㄴ의 길이예요. 간격을 그대로 두고 바늘을 점 ㄷ에 꽂아 돌리면 호가 그려져요.", line: "컴퍼스 간격 = [[seg:ㄱㄴ]]의 길이 → ㄷ을 중심으로 호", why: "간격을 바꾸지 않아서 길이가 그대로 옮겨져요", ms: 5800 },
    { say: "이 호 위에 점 ㄹ, ㅁ, ㅂ을 찍어 볼게요. 점 ㄷ에서 세 점까지 그은 선분은 모두 컴퍼스를 벌린 간격과 같아요. 호 위의 모든 점은 중심 ㄷ에서 거리가 같고, 그 거리가 선분 ㄱㄴ의 길이예요.", line: "[[seg:ㄷㄹ]] = [[seg:ㄷㅁ]] = [[seg:ㄷㅂ]] = [[seg:ㄱㄴ]]", why: "호 위의 모든 점은 중심 ㄷ에서 거리(반지름)가 같아요", ms: 5000 },
    { say: "그럼 자의 눈금으로 길이를 읽거나 각도기로 각도를 재는 것도 작도일까요? 아니에요. 작도에서는 눈금을 읽지도, 각도기를 쓰지도 않아요. 자는 점을 잇는 데만, 컴퍼스는 길이를 옮기고 호를 긋는 데만 써요. 이 도구와 방법만으로 그리는 것이 작도예요.", line: "눈금 읽기와 각도기는 작도가 아니에요", why: "작도는 자로 잇기, 컴퍼스로 길이 옮기기와 호 긋기만 써요", ms: 5800 }
  ],
  draw(f, k, p) {
    const { L, gt, rd } = p, A = P(70, 112), B = polar(A, L, gt), D = P(110, 292);
    const E1 = polar(D, L, rd + 24), E2 = polar(D, L, rd), E3 = polar(D, L, rd - 24);
    mustC(near(dist(A, B), L, 0.01) && [E1, E2, E3].every((q) => near(dist(D, q), dist(A, B), 0.01)), "호 위의 점은 중심에서 같은 거리");
    const geom = (g, kk) => {
      const u = P((B.x - A.x) / L, (B.y - A.y) / L);
      // 1. 자: 두 점을 잇기, 양쪽으로 늘이기
      const s0 = phase(kk, 0, 0, 0.2);
      plainRule(g, kk, 0.2, 0.6, A, B, { stroke: kk >= 1 ? C.orange : C.ink, w: kk >= 1 ? 4.4 : 3 });
      if (kk >= 1) g.seg(A, B, { stroke: C.orange, w: 4.4 });
      const ex = phase(kk, 0, 0.62, 0.95) * (1 - 0.6 * phase(kk, 1, 0, 0.3));
      const Ls = sub(A, mul(u, 56)), Le = add(B, mul(u, 64));
      if (ex > 0) {
        g.seg(A, Ls, { stroke: C.soft, w: 2.4, dash: "7 5", grow: ex }); g.seg(B, Le, { stroke: C.soft, w: 2.4, dash: "7 5", grow: ex });
        if (ex > 0.95) { tipAt(g, A, Ls, C.soft, clamp((ex - 0.95) * 20)); tipAt(g, B, Le, C.soft, clamp((ex - 0.95) * 20)); }
      }
      pt(g, A, "ㄱ", 135 + gt, { op: s0 }); pt(g, B, "ㄴ", gt + 45, { op: clamp(s0 * 2 - 0.4) });
      if (kk > 0.9 && kk < 1.2) pnote(g, 410, "자 = 두 점을 곧게 잇기", { color: C.ink, opacity: phase(kk, 0, 0.9, 1) * (1 - phase(kk, 1, 0, 0.15)) });
      // 2. 컴퍼스: 길이 재어 옮기기
      const s1 = phase(kk, 1, 0, 0.2);
      pt(g, D, "ㄷ", 225, { op: s1 });
      gauge(g, kk, 1.2, 1.45, A, L, gt);
      swing(g, kk, 1.45, 2, { c: D, r: L, from: rd - 30, to: rd + 30, color: C.orange, start: { c: A, r: L, deg: gt, fixed: true } });
      if (kk > 1.95 && kk < 2.2) pnote(g, 410, "컴퍼스 = 길이 옮기기 · 호 긋기", { color: C.ink, opacity: phase(kk, 1, 0.9, 1) * (1 - phase(kk, 2, 0, 0.15)) });
      // 3. 호 위의 점은 중심에서 같은 거리
      [[E1, "ㄹ", rd + 8, 0], [E2, "ㅁ", rd, 1], [E3, "ㅂ", rd - 8, 2]].forEach(([E, name, d, i]) => {
        const e = phase(kk, 2, i * 0.18, i * 0.18 + 0.3);
        if (e <= 0) return;
        g.seg(D, E, { stroke: C.soft, w: 1.8, dash: "5 4", grow: e });
        g.ticks(D, E, { n: 1, color: C.orange, opacity: e });
        pt(g, E, name, d, { op: e, color: C.orange, d: 30, r: 4 });
      });
      if (kk > 2) g.ticks(A, B, { n: 1, color: C.orange, opacity: phase(kk, 2, 0.5, 0.8) });
      if (kk > 2.5) relNote(g, 420, [["seg", "ㄷㄹ"], ["t", "="], ["seg", "ㄷㅁ"], ["t", "="], ["seg", "ㄷㅂ"], ["t", "="], ["seg", "ㄱㄴ"]], { color: C.orange, opacity: phase(kk, 2, 0.6, 1) });
    };
    // 4. 작도가 아닌 것(앞 장면은 옅어졌다 사라진다)
    geom(dim(f, 1 - phase(k, 3, 0, 0.28)), Math.min(k, 3));
    if (k > 3) {
      const s = phase(k, 3, 0.15, 0.5), x = phase(k, 3, 0.5, 0.8), cx = P(472, 236), R = 78;
      const col = C.red;
      pnote(f, 104, "이런 것은 작도에서 쓰지 않아요", { color: col, opacity: s });
      // 눈금 있는 자
      f.ruler(P(66, 196), P(266, 196), { opacity: s, margin: 0, width: 42 });
      f.seg(P(86, 134), P(246, 212), { stroke: col, w: 5.5, grow: x, opacity: clamp(x * 8) }); f.seg(P(246, 134), P(86, 212), { stroke: col, w: 5.5, grow: x, opacity: clamp(x * 8) });
      f.label(P(166, 250), "눈금 읽기", { size: 24, color: C.ink, font: "plain", weight: 800, opacity: s });
      // 각도기
      const arc = []; for (let a = 0; a <= 180; a += 6) arc.push(polar(cx, R, a));
      f.poly(arc, { fill: "#eef3ff", stroke: C.soft, w: 2, opacity: s });
      for (let a = 10; a < 180; a += 10) f.seg(polar(cx, R - (a % 30 === 0 ? 14 : 7), a), polar(cx, R, a), { stroke: C.soft, w: 1.5, opacity: s });
      f.dot(cx, { r: 3.5, fill: C.soft, opacity: s });
      f.seg(P(416, 142), P(528, 232), { stroke: col, w: 5.5, grow: x, opacity: clamp(x * 8) }); f.seg(P(528, 142), P(416, 232), { stroke: col, w: 5.5, grow: x, opacity: clamp(x * 8) });
      f.label(P(472, 276), "각도기", { size: 24, color: C.ink, font: "plain", weight: 800, opacity: s });
      pnote(f, 366, "자는 점을 잇기만, 컴퍼스는 길이 옮기기와 호 긋기만", { color: C.green, opacity: phase(k, 3, 0.7, 1) });
    }
  }
};

// ═══════ 2. 삼각형이 하나로 정해지는 조건 ═══════
const SSS_SEEDS = [[130, 150, 190], [150, 120, 170], [120, 120, 160], [160, 130, 160]];
const SSA_SEEDS = [[38, 190, 140], [50, 170, 140], [35, 200, 150], [45, 180, 150]];
const BAR_X = 60, BAR_Y = { a: 36, b: 66, c: 96 }, BAR_COL = { a: C.orange, b: C.blue, c: C.green }, BAR_TICK = { a: 3, b: 2, c: 1 };
const triOf = (p) => {
  const { a, b, c } = p, y0 = 240, A = P(345 - c / 2, y0), B = P(A.x + c, y0), q = circInt(A, b, B, a);
  const up = q[0].y < q[1].y;
  const D = up ? q[0] : q[1], Dl = up ? q[1] : q[0];
  mustC(near(dist(A, B), c, 0.01) && near(dist(A, D), b, 0.01) && near(dist(B, D), a, 0.01) && near(dist(A, Dl), b, 0.01) && near(dist(B, Dl), a, 0.01), "세 변");
  mustC(near(dist(fold(D, A, B, 1), Dl), 0, 0.05) && D.y < y0 && Dl.y > y0, "ㄷ과 ㄹ은 ㄱㄴ을 사이에 두고 마주 보는 점");
  return { A, B, D, Dl };
};
const bar = (f, name, len, op, g = 1) => {
  if (op <= 0) return;
  const y = BAR_Y[name], col = BAR_COL[name];
  f.seg(P(BAR_X, y), P(BAR_X + len, y), { stroke: col, w: 4.6, grow: g, opacity: op });
  f.label(P(BAR_X - 22, y), name, { size: 24, color: col, font: "plain", weight: 800, opacity: op * clamp(g * 3) });
  if (g > 0.95) f.ticks(P(BAR_X, y), P(BAR_X + len, y), { n: BAR_TICK[name], color: col, opacity: op, len: 8 });
};
// 주어진 각 그림(꼭짓점에서 두 반직선)
const angleIcon = (f, V, ang, col, name, op) => {
  if (op <= 0) return;
  f.seg(V, polar(V, 62, 0), { stroke: C.ink, w: 3, opacity: op }); f.seg(V, polar(V, 62, ang), { stroke: C.ink, w: 3, opacity: op });
  f.wedge(V, 0, ang, { r: 26, color: col, fillOpacity: 0.3, opacity: op });
  f.label(polar(V, 44, ang / 2), name, { size: 22, color: col, font: "plain", weight: 800, opacity: op });
};
// 무대 A: 세 변 · 두 변과 끼인각 · 한 변과 양 끝 각 (장면 0~4)
function stageA(f, k, p) {
  const { a, b, c } = p, { A, B, D, Dl } = triOf(p), dA = dirDeg(A, D), dB = dirDeg(B, D), alpha = angleAt(A, B, D), beta = angleAt(B, A, D);
  const bs = (name) => P(BAR_X, BAR_Y[name]);
  const s0 = phase(k, 0, 0, 0.45);
  // 막대(주어진 길이)
  bar(f, "a", a, win(k, 0, 3), s0); bar(f, "b", b, win(k, 0, 4), s0); bar(f, "c", c, win(k, 0, 5), s0);
  // 주어진 각
  angleIcon(f, P(70, 190), alpha, C.red, "α", win(k, 3, 5)); angleIcon(f, P(190, 190), beta, C.blue, "β", win(k, 4, 5));
  // 밑변 ㄱㄴ(= c)과 이름
  f.seg(A, B, { stroke: C.green, w: 4.4, grow: phase(k, 0, 0.45, 0.8) });
  f.ticks(A, B, { n: 1, color: C.green, opacity: phase(k, 0, 0.8, 1) });
  pt(f, A, "ㄱ", 225, { op: phase(k, 0, 0.7, 1) }); pt(f, B, "ㄴ", 315, { op: phase(k, 0, 0.78, 1) });
  // ── 무리 1: 세 변(SSS) ──
  const o1 = 1 - phase(k, 3, 0, 0.25);
  if (o1 > 0.001) {
    const g = dim(f, o1), kk = Math.min(k, 3);
    swing(g, kk, 1, 1.4, { c: A, r: b, from: dA - 24, to: dA + 24, color: C.blue, start: { c: bs("b"), r: b, deg: 0 } });
    swing(g, kk, 1.4, 1.85, { c: B, r: a, from: dB + 24, to: dB - 24, color: C.orange, start: { c: bs("a"), r: a, deg: 0 } });
    const e = hit(kk, 1.4, 1.85, 0.5, true);
    if (kk > 1.4) pt(g, D, "ㄷ", 90, { op: e, color: C.red, d: 26 });
    const sg = clamp((kk - 1.86) * 7);
    if (sg > 0) {
      g.seg(A, D, { stroke: C.blue, w: 4, grow: sg }); g.seg(B, D, { stroke: C.orange, w: 4, grow: sg });
      g.ticks(A, D, { n: 2, color: C.blue, opacity: sg }); g.ticks(B, D, { n: 3, color: C.orange, opacity: sg });
    }
    if (kk > 2) {
      const lo = phase(kk, 2, 0, 0.4), dl = phase(kk, 2, 0.35, 0.6), fl = phase(kk, 2, 0.55, 0.95);
      g.arcPath(A, b, -dA - 24, -dA + 24, { stroke: C.blue, w: 2.4, draw: lo, opacity: 0.9 }); g.arcPath(B, a, -dB - 24, -dB + 24, { stroke: C.orange, w: 2.4, draw: lo, opacity: 0.9 });
      g.seg(A, Dl, { stroke: C.soft, w: 2, dash: "6 4", grow: dl }); g.seg(B, Dl, { stroke: C.soft, w: 2, dash: "6 4", grow: dl });
      pt(g, Dl, "ㄹ", 270, { op: dl, color: C.purple, d: 26 });
      if (fl > 0 && fl < 1) g.poly([A, B, fold(D, A, B, fl)], { fill: C.orangeSoft, stroke: C.orange, w: 2.4, fillOpacity: 0.55 });
      if (fl >= 1) g.poly([A, B, Dl], { fill: C.orangeSoft, stroke: C.orange, w: 2.4, fillOpacity: 0.55 });
      pnote(g, 414, "세 변이 같으면 삼각형은 하나 (SSS)", { color: C.red, opacity: phase(kk, 2, 0.85, 1) });
    }
  }
  // ── 무리 2: 두 변과 끼인각(SAS) ──
  const o2 = (k <= 3 ? 0 : 1) * (1 - phase(k, 4, 0, 0.25));
  if (o2 > 0.001) {
    const g = dim(f, o2), kk = Math.min(k, 4);
    plainRay(g, kk, 3.1, 3.4, A, polar(A, b + 55, dA), C.red);
    g.wedge(A, 0, alpha, { r: 36, color: C.red, fillOpacity: 0.3, opacity: phase(kk, 3, 0.35, 0.5) });
    g.label(polar(A, 62, alpha / 2), "α", { size: 22, color: C.red, font: "plain", weight: 800, opacity: phase(kk, 3, 0.4, 0.55) });
    swing(g, kk, 3.45, 3.85, { c: A, r: b, from: dA - 22, to: dA + 22, color: C.blue, start: { c: bs("b"), r: b, deg: 0 } });
    if (kk > 3.45) pt(g, D, "ㄷ", 270, { op: hit(kk, 3.45, 3.85, 0.5, true), color: C.red, d: 30 });
    ruleSeg(g, kk, 3.86, 4, B, D, { stroke: C.ink, w: 3.4 });
    const fin = phase(kk, 3, 0.9, 1);
    if (fin > 0) {
      g.poly([A, B, D], { fill: C.greenSoft, stroke: "none", fillOpacity: 0.55 * fin, opacity: fin });
      g.seg(A, D, { stroke: C.blue, w: 4 }); g.seg(A, B, { stroke: C.green, w: 4.4 }); g.seg(B, D, { stroke: C.ink, w: 3.4 });
      g.ticks(A, D, { n: 2, color: C.blue, opacity: fin });
      pnote(g, 414, "두 변과 끼인각이 같으면 삼각형은 하나 (SAS)", { color: C.red, opacity: phase(kk, 3, 0.92, 1) });
    }
  }
  // ── 무리 3: 한 변과 양 끝 각(ASA) ──
  if (k > 4) {
    const g = dim(f, phase(k, 4, 0, 0.1) * 1), kk = k;
    const E1 = polar(A, b + 26, dA), E2 = polar(B, a + 26, dB);
    plainRay(g, kk, 4.1, 4.4, A, E1, C.red); plainRay(g, kk, 4.4, 4.7, B, E2, C.blue);
    g.wedge(A, 0, alpha, { r: 36, color: C.red, fillOpacity: 0.3, opacity: phase(kk, 4, 0.3, 0.45) });
    g.wedge(B, 180 - beta, beta, { r: 36, color: C.blue, fillOpacity: 0.3, opacity: phase(kk, 4, 0.6, 0.75) });
    g.label(polar(A, 62, alpha / 2), "α", { size: 22, color: C.red, font: "plain", weight: 800, opacity: phase(kk, 4, 0.35, 0.5) });
    g.label(polar(B, 62, 180 - beta / 2), "β", { size: 22, color: C.blue, font: "plain", weight: 800, opacity: phase(kk, 4, 0.65, 0.8) });
    if (kk > 4.7) pt(g, D, "ㄷ", 270, { op: phase(kk, 4, 0.72, 0.8), color: C.red, d: 30 });
    const fin = phase(kk, 4, 0.82, 1);
    if (fin > 0) g.poly([A, B, D], { fill: C.greenSoft, stroke: "none", fillOpacity: 0.55 * fin, opacity: fin });
    if (fin > 0) { g.seg(A, B, { stroke: C.green, w: 4.4 }); g.seg(A, D, { stroke: C.red, w: 3.6, opacity: fin }); g.seg(B, D, { stroke: C.blue, w: 3.6, opacity: fin }); }
    pnote(g, 414, "한 변과 양 끝 각이 같으면 삼각형은 하나 (ASA)", { color: C.red, opacity: phase(kk, 4, 0.9, 1) });
  }
}
// 자를 대고 반직선 긋기(끝에 화살촉)
function plainRay(f, k, t0, t1, a, b, color) {
  ruleSeg(f, k, t0, t1, a, b, { stroke: color, w: 3 });
  if (k > t1 - 0.05) tipAt(f, a, b, color, clamp((k - t1 + 0.05) * 14));
}
// 무대 B: 세 각이 같아도 크기가 다른 삼각형(AAA, 장면 5)
function stageB(f, k, p) {
  const { c } = p, { A, D } = triOf(p), v = sub(D, A), S = [1, 0.68, 0.46], gap = 46, W = c * (S[0] + S[1] + S[2]) + gap * 2, y0 = 318;
  let x = (640 - W) / 2;
  const tris = S.map((s) => { const Ai = P(x, y0), Bi = P(x + c * s, y0), Di = add(Ai, mul(v, s)); x += c * s + gap; return { s, Ai, Bi, Di }; });
  const t0 = tris[0], al = angleAt(t0.Ai, t0.Bi, t0.Di), be = angleAt(t0.Bi, t0.Ai, t0.Di), ga = angleAt(t0.Di, t0.Ai, t0.Bi);
  for (const t of tris) mustC(near(angleAt(t.Ai, t.Bi, t.Di), al, 0.05) && near(angleAt(t.Bi, t.Ai, t.Di), be, 0.05) && near(angleAt(t.Di, t.Ai, t.Bi), ga, 0.05), "세 각이 같아요");
  mustC(near(al + be + ga, 180, 0.05) && dist(tris[0].Ai, tris[0].Bi) > dist(tris[1].Ai, tris[1].Bi) && dist(tris[1].Ai, tris[1].Bi) > dist(tris[2].Ai, tris[2].Bi), "크기가 달라요");
  tris.forEach((t, i) => {
    const g = phase(k, 5, 0.04 + i * 0.2, 0.3 + i * 0.2), w = phase(k, 5, 0.55 + i * 0.08, 0.7 + i * 0.08), r = [34, 28, 22][i];
    f.poly([t.Ai, t.Bi, t.Di], { fill: C.greenSoft, fillOpacity: 0.5, stroke: C.ink, w: 3.2, draw: g, opacity: clamp(g * 4) });
    f.wedge(t.Ai, 0, al, { r, color: C.red, fillOpacity: 0.32, opacity: w });
    f.wedge(t.Bi, 180 - be, be, { r, color: C.blue, fillOpacity: 0.32, opacity: w });
    f.arc(t.Di, t.Ai, t.Bi, { r, color: C.green, fillOpacity: 0.32, opacity: w });
  });
  const t = tris[0], w2 = phase(k, 5, 0.65, 0.85);
  f.label(polar(t.Ai, 60, al / 2), "α", { size: 22, color: C.red, font: "plain", weight: 800, opacity: w2 });
  f.label(polar(t.Bi, 58, 180 - be / 2), "β", { size: 22, color: C.blue, font: "plain", weight: 800, opacity: w2 });
  const dg = dirDeg(t.Di, t.Ai) + angD(dirDeg(t.Di, t.Bi) - dirDeg(t.Di, t.Ai)) / 2;
  f.label(polar(t.Di, 46, dg), "γ", { size: 22, color: C.green, font: "plain", weight: 800, opacity: w2 });
  f.label(P(320, 76), "세 각이 같아도 크기가 달라요", { size: 26, color: C.ink, font: "plain", weight: 800, opacity: phase(k, 5, 0.7, 0.95) });
  pnote(f, 400, "세 각만 같으면 삼각형이 하나로 정해지지 않아요 (AAA)", { color: C.red, opacity: phase(k, 5, 0.85, 1) });
}
// 무대 C: 두 변과 끼인각이 아닌 각(SSA, 장면 6~7)
function stageC(f, k, p) {
  const { al, sb, sa } = p, y0 = 328, A = P(130, y0), D = polar(A, sb, al), h = y0 - D.y, d = Math.sqrt(sa * sa - h * h);
  mustC(sa > h + 1 && sa < sb - 1, "호가 밑변과 두 점에서 만나요");
  const foot = P(D.x, y0), N = P(foot.x - d, y0), M = P(foot.x + d, y0);
  mustC(near(dist(D, N), sa, 0.01) && near(dist(D, M), sa, 0.01) && N.x > A.x + 1 && near(angleAt(A, M, D), al, 0.05) && near(angleAt(A, N, D), al, 0.05), "두 점 모두 조건에 맞아요");
  const dN = dirDeg(D, N), dM = dirDeg(D, M), from = dN - 14, to = dM + 14, sp = to - from;
  const bsa = P(BAR_X, BAR_Y.a), bsb = P(BAR_X, BAR_Y.b);
  bar(f, "a", sa, 1, phase(k, 6, 0, 0.3)); bar(f, "b", sb, 1, phase(k, 6, 0.05, 0.35));
  // 밑변(반직선)과 각 α, 변 ㄱㄷ(= b)
  const s = phase(k, 6, 0.25, 0.55);
  f.seg(A, P(M.x + 62, y0), { stroke: C.ink, w: 2.8, grow: s }); if (s > 0.95) tipAt(f, A, P(M.x + 62, y0), C.ink, clamp((s - 0.95) * 20));
  f.seg(A, D, { stroke: C.blue, w: 4.4, grow: phase(k, 6, 0.35, 0.62) }); f.ticks(A, D, { n: 2, color: C.blue, opacity: phase(k, 6, 0.6, 0.7) });
  f.wedge(A, 0, al, { r: 40, color: C.red, fillOpacity: 0.3, opacity: phase(k, 6, 0.45, 0.6) });
  f.label(polar(A, 26, al / 2), "α", { size: 20, color: C.red, font: "plain", weight: 800, opacity: phase(k, 6, 0.5, 0.65) });
  pt(f, A, "ㄱ", 225, { op: phase(k, 6, 0.3, 0.45) }); pt(f, D, "ㄷ", 90, { op: phase(k, 6, 0.55, 0.65) });
  // ㄷ에서 변 a만큼 호 → 밑변과 두 점
  gauge(f, k, 6.62, 6.74, D, sa, dN);
  swing(f, k, 6.74, 7, { c: D, r: sa, from, to, color: C.orange, start: { c: D, r: sa, deg: dN, fixed: true } });
  const e1 = hit(k, 6.74, 7, (dN - from) / sp, true), e2 = hit(k, 6.74, 7, (dM - from) / sp, true);
  if (k > 6.74) { pt(f, N, "ㄴ", 215, { op: e1, color: C.orange, d: 26 }); pt(f, M, "ㅁ", 325, { op: e2, color: C.orange, d: 26 }); }
  // 장면 7: 삼각형이 둘
  const q = phase(k, 7, 0.05, 0.45), q2 = phase(k, 7, 0.4, 0.8);
  if (q > 0) f.poly([A, M, D], { fill: C.orangeSoft, fillOpacity: 0.5 * q, stroke: C.orange, w: 3, opacity: q });
  if (q2 > 0) f.poly([A, N, D], { fill: C.blueSoft, fillOpacity: 0.7 * q2, stroke: C.blue, w: 3, opacity: q2 });
  if (k > 7.05) { f.seg(A, D, { stroke: C.blue, w: 4.4 }); f.ticks(D, N, { n: 3, color: C.orange, opacity: q2 }); f.ticks(D, M, { n: 3, color: C.orange, opacity: q }); }
  if (k > 7.05) { f.wedge(A, 0, al, { r: 40, color: C.red, fillOpacity: 0.3 }); f.label(polar(A, 26, al / 2), "α", { size: 20, color: C.red, font: "plain", weight: 800 }); }
  pnote(f, 400, "같은 값인데 삼각형이 두 가지 (SSA)", { color: C.red, opacity: phase(k, 7, 0.75, 1) });
}
// 무대 D: 정리(장면 8)
function stageD(f, k) {
  const rows = [["세 변", "SSS", true, "하나로 정해져요"], ["두 변과 끼인각", "SAS", true, "하나로 정해져요"], ["한 변과 양 끝 각", "ASA", true, "하나로 정해져요"], ["세 각", "AAA", false, "크기가 여러 가지예요"], ["두 변과 끼인각이 아닌 각", "SSA", false, "두 가지가 나올 수 있어요"]];
  rows.forEach(([name, tag, ok, note], i) => {
    const e = phase(k, 8, 0.05 + i * 0.13, 0.25 + i * 0.13), y = 116 + i * 62, col = ok ? C.green : C.red;
    if (e <= 0) return;
    if (ok) f.circle(P(70, y), 17, { stroke: col, w: 4, opacity: e });
    else { f.seg(P(54, y - 16), P(86, y + 16), { stroke: col, w: 5, opacity: e }); f.seg(P(86, y - 16), P(54, y + 16), { stroke: col, w: 5, opacity: e }); }
    f.label(P(112, y), tag, { size: 24, color: col, font: "plain", weight: 800, anchor: "start", opacity: e });
    f.label(P(190, y), name, { size: 23, color: C.ink, font: "plain", weight: 800, anchor: "start", opacity: e });
    f.label(P(190, y + 28), note, { size: 19, color: col, font: "plain", weight: 700, anchor: "start", opacity: e });
  });
}
const determineTriangle = {
  id: "determine-triangle",
  unit: U_C,
  title: "삼각형이 하나로 정해지는 조건 — SSS·SAS·ASA",
  vary: "다른 삼각형으로",
  morph: true,
  params(seed) { const [a, b, c] = pick(SSS_SEEDS, seed), [al, sb, sa] = pick(SSA_SEEDS, seed); return { a, b, c, al, sb, sa }; },
  scenes: [
    { say: "삼각형은 변 세 개와 각 세 개를 가지고 있어요. 이 중 어떤 값을 알아야 삼각형이 하나로 정해질까요? 먼저 세 변의 길이 a, b, c가 주어졌어요. 변 c와 같은 길이로 밑변 ㄱㄴ을 그려요.", line: "삼각형이 하나로 정해지려면 어떤 값을 알아야 할까?", ms: 4800 },
    { say: "컴퍼스로 변 b의 길이를 재어 ㄱ을 중심으로 호를 그어요. 이번에는 변 a의 길이를 재어 ㄴ을 중심으로 호를 그어요. 두 호가 만나는 점이 ㄷ이에요. 점 ㄱ, ㄴ, ㄷ을 이으면 삼각형이 돼요.", line: "ㄱ에서 b만큼, ㄴ에서 a만큼 호 → 교점 ㄷ", why: "ㄷ은 두 호 위에 있어서 [[seg:ㄱㄷ]] = b, [[seg:ㄴㄷ]] = a", ms: 6400 },
    { say: "두 호는 선분 ㄱㄴ의 아래쪽에서도 한 번 더 만나요. 아래쪽 교점을 ㄹ이라고 해요. 그런데 선분 ㄱㄴ으로 접으면 삼각형 ㄱㄴㄷ이 삼각형 ㄱㄴㄹ에 꼭 겹쳐요. 같은 모양이라서, 세 변의 길이만 정해지면 삼각형은 하나뿐이에요. 변이 셋이라서 SSS라고 불러요.", line: "세 변의 길이가 정해지면 삼각형은 하나 (SSS)", why: "ㄷ과 ㄹ은 ㄱ, ㄴ에서 같은 거리라서 [[seg:ㄱㄴ]]으로 접으면 겹쳐요", ms: 6000 },
    { say: "이번에는 두 변 b, c와 두 변 사이에 낀 각 α를 알아요. 두 변 사이에 낀 각을 끼인각이라고 해요. 밑변 ㄱㄴ을 c로 그리고, ㄱ에서 각 α만큼 벌어진 반직선을 그어요. 컴퍼스로 b만큼 호를 그으면 점 ㄷ이 정해져요. 변, 각, 변 차례라서 SAS예요.", line: "두 변과 끼인각 → 삼각형은 하나 (SAS)", why: "반직선과 호는 한 점에서만 만나요", ms: 6400 },
    { say: "이번에는 한 변 c와 그 양 끝의 두 각 α, β를 알아요. 밑변 ㄱㄴ을 c로 그리고, ㄱ에서 α만큼, ㄴ에서 β만큼 벌어진 반직선을 각각 그어요. 두 반직선이 만나는 점이 ㄷ이에요. 각, 변, 각 차례라서 ASA예요.", line: "한 변과 양 끝 각 → 삼각형은 하나 (ASA)", why: "방향이 다른 두 반직선은 한 점에서만 만나요", ms: 6400 },
    { say: "세 각만 알면 어떨까요? 세 각이 같아도 크기가 다른 삼각형을 얼마든지 그릴 수 있어요. 모양은 같고 크기만 다른 도형을 서로 닮았다고 해요. 각이 셋이라서 AAA예요.", line: "세 각만 같으면 크기가 다른 삼각형이 여러 개 (AAA)", why: "각은 변의 길이를 정해 주지 않아요", ms: 5600 },
    { say: "마지막으로 두 변 a, b와 각 α를 알 때예요. 그런데 이 각 α는 두 변 사이에 낀 각이 아니에요. ㄱ에서 변 b를 그리고, ㄷ을 중심으로 변 a만큼 호를 그어 밑변과 만나는 점을 찾아요. 호가 밑변과 두 점에서 만나요.", line: "ㄷ에서 a만큼 호 → 밑변과 두 점 ㄴ, ㅁ에서 만난다", why: "ㄷ에서 거리가 a인 점이 밑변 위에 두 개 있어요", ms: 6800 },
    { say: "삼각형 ㄱㄴㄷ과 삼각형 ㄱㅁㄷ은 모두 변 b, 변 a, 각 α를 가지고 있어요. 그런데 두 삼각형은 서로 달라요. 끼인각이 아닌 각을 알 때는 삼각형이 두 가지가 나올 수 있어요. 이것을 SSA라고 불러요.", line: "두 변과 끼인각이 아닌 각 → 삼각형이 두 가지 (SSA)", why: "ㄴ과 ㅁ은 모두 ㄷ에서 거리가 a예요", ms: 5600 },
    { say: "정리해 볼게요. 세 변, 두 변과 끼인각, 한 변과 양 끝 각 중 하나를 알면 삼각형이 하나로 정해져요. 세 각이나 끼인각이 아닌 각만 알면 하나로 정해지지 않아요.", line: "SSS · SAS · ASA 중 하나가 같으면 삼각형이 하나로 정해져요", why: "AAA와 SSA는 모양이 여러 가지가 될 수 있어요", ms: 5600 }
  ],
  draw(f, k, p) {
    stages(f, k, p, [[0, 5, stageA], [5, 6, stageB], [6, 8, stageC], [8, 9, stageD]]);
  }
};

// ═══════ 3. 작도할 수 없는 각 ═══════
// 각 그림 한 칸: 꼭짓점에서 두 반직선과 부채꼴, 아래에 크기
const chip = (f, cx, cy, deg, col, o = {}) => {
  const { op = 1, len = 44, label = `${deg}°`, size = 21 } = o;
  if (op <= 0) return;
  const V = P(cx - len / 2, cy + 16);
  f.seg(V, polar(V, len, 0), { stroke: C.ink, w: 2.8, opacity: op }); f.seg(V, polar(V, len, deg), { stroke: C.ink, w: 2.8, opacity: op });
  f.wedge(V, 0, deg, { r: len * 0.5, color: col, fillOpacity: 0.32, opacity: op });
  f.label(P(cx, cy + 42), label, { size, color: col, font: "plain", weight: 800, opacity: op });
};
const arrow = (f, from, to, col, text, op, side = 1) => {
  if (op <= 0) return;
  f.seg(from, to, { stroke: col, w: 2.6, grow: op, opacity: 1 });
  if (op > 0.9) tipAt(f, from, to, col, clamp((op - 0.9) * 10));
  const m = mid(from, to), d = dist(from, to), nx = -(to.y - from.y) / d, ny = (to.x - from.x) / d;
  if (text) f.label(P(m.x + nx * 18 * side, m.y + ny * 18 * side), text, { size: 19, color: col, font: "plain", weight: 800, opacity: op });
};
const G1_SEEDS = [23, 16, 25, 14], ROT_SEEDS = [0, 10, -8, 16];
const impossibleAngles = {
  id: "impossible-angles",
  unit: U_C,
  title: "작도할 수 없는 각 — 20°는 왜 안 될까",
  vary: "다른 눈대중으로",
  morph: false,   // 눈대중 값이 서서히 변하면 정확히 20°를 지나 그림이 맞아 버리므로 섞지 않고 바로 바꾼다
  params(seed) { return { g1: pick(G1_SEEDS, seed), rt: pick(ROT_SEEDS, seed) }; },
  scenes: [
    { say: "컴퍼스와 눈금 없는 자로 만들 수 있는 각을 하나씩 쌓아 봐요. 정삼각형을 그리면 60°가 나오고, 수직인 선을 그으면 90°가 나와요. 이 두 각이 출발점이에요.", line: "60°와 90°는 작도할 수 있어요", why: "60°는 정삼각형의 한 각, 90°는 수직인 두 선이 이루는 각이에요", ms: 4800 },
    { say: "각의 이등분선을 작도하면 각을 똑같이 둘로 나눌 수 있어요. 60°를 반으로 나누면 30°, 90°를 반으로 나누면 45°예요.", line: "60°를 반으로 → 30°, 90°를 반으로 → 45°", why: "각의 이등분선은 각을 똑같이 둘로 나눠요", ms: 4600 },
    { say: "각을 더할 수도 있어요. 컴퍼스로 각을 옮겨 이어 붙이면 되니까요. 60°에 60°를 더하면 120°, 30°에 45°를 더하면 75°예요.", line: "60° + 60° = 120°, 30° + 45° = 75°", why: "같은 크기의 각을 옮겨 이어 붙이면 두 각의 합이 돼요", ms: 4800 },
    { say: "한 번 더 반으로 나누면 30°는 15°, 45°는 22.5°가 돼요. 45°에서 30°를 빼도 15°가 나와요. 이렇게 반으로 나누고, 더하고, 빼면 15°의 배수인 각을 만들 수 있어요.", line: "30°를 반으로 → 15°, 45°를 반으로 → 22.5°", why: "이등분은 몇 번이든 되풀이할 수 있어요", ms: 5000 },
    { say: "그럼 60°를 똑같이 셋으로 나누는 삼등분은 어떨까요? 눈대중으로 점 ㄷ을 찍고, 컴퍼스를 선분 ㄱㄷ만큼 벌려 호 위에 두 번 더 옮겨 봐요. 세 번째 점이 점 ㄴ에 딱 맞아야 삼등분이에요. 그런데 어긋나요.", line: "눈대중으로 찍은 점으로 세 번 옮기면 ㄴ에서 어긋나요", why: "처음 간격이 정확히 20°가 아니라서 세 번 옮겨도 60°가 되지 않아요", ms: 7000 },
    { say: "정확히 20°가 되는 점을 컴퍼스와 눈금 없는 자로 찾는 방법은 없어요. 각을 마음대로 삼등분하는 것은 눈금 없는 자와 컴퍼스로는 할 수 없다는 것이 19세기에 증명되었어요. 그래서 60°의 삼등분인 20°는 작도할 수 없어요.", line: "20°는 눈금 없는 자와 컴퍼스로 작도할 수 없어요", why: "각의 삼등분은 눈금 없는 자와 컴퍼스로 할 수 없다고 19세기에 증명되었어요", ms: 6400 },
    { say: "정리해 볼게요. 60°와 90°에서 시작해 반으로 나누고, 더하고, 빼서 15°의 배수인 각을 만들 수 있어요. 하지만 20°는 어떻게 해도 만들 수 없어요.", line: "15°의 배수인 각은 작도할 수 있고, 20°는 작도할 수 없어요", why: "20°는 반으로 나누기·더하기·빼기로 나오지 않고, 삼등분은 작도로 할 수 없어요", ms: 5000 }
  ],
  draw(f, k, p) {
    mustC(near(60 / 2, 30) && near(90 / 2, 45) && near(60 + 60, 120) && near(30 + 45, 75) && near(30 / 2, 15) && near(45 / 2, 22.5) && near(45 - 30, 15), "각 쌓기");
    stages(f, k, p, [[0, 4, ladder], [4, 6, trisect], [6, 7, summary]]);
  }
};
// 무대 1: 만들 수 있는 각을 쌓기(장면 0~3)
function ladder(f, k) {
  const T0 = 74, T1 = 208, T2 = 342;
  const pos = { 60: [190, T0], 90: [470, T0], 30: [86, T1], 120: [270, T1], 45: [440, T1], 15: [86, T2], 75: [270, T2], 22.5: [440, T2] };
  const COL = { 60: C.green, 90: C.green, 30: C.blue, 45: C.blue, 120: C.orange, 75: C.orange, 15: C.teal, 22.5: C.teal };
  // 칸이 나타나는 때: [장면, 그 장면 안의 시작]
  const when = { 60: [0, 0.05], 90: [0, 0.2], 30: [1, 0.35], 45: [1, 0.5], 120: [2, 0.3], 75: [2, 0.5], 15: [3, 0.3], 22.5: [3, 0.5] };
  for (const deg of Object.keys(pos)) { const [i, a] = when[deg], [x, y] = pos[deg]; chip(f, x, y, Number(deg), COL[deg], { op: phase(k, i, a, a + 0.3), len: 56, size: 24 }); }
  const ar = (from, to, i, a, col, text, side, dx0 = 0, dx1 = 0) => {
    const [x0, y0] = pos[from], [x1, y1] = pos[to], top = y1 + 16 - 56 * Math.sin(to * Math.PI / 180);
    arrow(f, P(x0 + dx0, y0 + 62), P(x1 + dx1, top - 10), col, text, phase(k, i, a, a + 0.3), side);
  };
  ar(60, 30, 1, 0, C.blue, "÷ 2", -1); ar(90, 45, 1, 0.15, C.blue, "÷ 2", 1);
  ar(60, 120, 2, 0, C.orange, "+ 60°", 1); ar(30, 75, 2, 0.2, C.orange, "+", -1, 10, -16); ar(45, 75, 2, 0.3, C.orange, "+", 1, -10, 16);
  ar(30, 15, 3, 0, C.teal, "÷ 2", -1); ar(45, 22.5, 3, 0.15, C.teal, "÷ 2", 1);
  f.label(P(190, 28), "정삼각형의 한 각", { size: 20, color: C.green, font: "plain", weight: 700, opacity: phase(k, 0, 0.1, 0.5) });
  f.label(P(470, 28), "수직인 두 선", { size: 20, color: C.green, font: "plain", weight: 700, opacity: phase(k, 0, 0.25, 0.65) });
  if (k >= 3) pnote(f, 416, "45° − 30° = 15° 로도 만들 수 있어요", { color: C.teal, opacity: phase(k, 3, 0.6, 1) });
}
// 무대 2: 눈대중 삼등분과 20°(장면 4~5)
function trisect(f, k, p) {
  const { g1, rt } = p, O = P(150, 352), R = 215;
  const X = polar(O, R, rt), Y = polar(O, R, rt + 60), M1 = polar(O, R, rt + g1), M2 = polar(O, R, rt + 2 * g1), M3 = polar(O, R, rt + 3 * g1), ch = dist(X, M1);
  mustC(near(dist(M1, M2), ch, 0.01) && near(dist(M2, M3), ch, 0.01) && near(angleAt(O, X, Y), 60, 0.05) && Math.abs(3 * g1 - 60) > 2, "같은 간격을 세 번 옮겨도 ㄴ에 안 맞아요");
  // 장면 5에서는 눈대중 그림이 옅어진다
  const tryG = dim(f, 1 - 0.8 * phase(k, 5, 0, 0.3)), kk = k;
  const s = phase(kk, 4, 0, 0.16);
  tryG.seg(O, X, { stroke: C.ink, w: 3, grow: s }); tryG.seg(O, Y, { stroke: C.ink, w: 3, grow: s });
  tryG.arcPath(O, R, rt, rt + 60, { stroke: C.soft, w: 2.4, draw: s });
  tryG.wedge(O, rt, 60, { r: 46, color: C.green, fillOpacity: 0.25, opacity: s });
  tryG.label(polar(O, 76, rt + 30), "60°", { size: 21, color: C.green, font: "plain", weight: 800, opacity: s * (1 - phase(kk, 5, 0, 0.2)) });
  pt(tryG, O, "ㅇ", rt + 235, { op: s, d: 24 }); pt(tryG, X, "ㄱ", rt - 25, { op: s, d: 26 }); pt(tryG, Y, "ㄴ", rt + 60 + (3 * g1 > 60 ? -50 : 50), { op: s, d: 28 });
  if (kk > 4.16) {
    pt(tryG, M1, "ㄷ", rt + g1 + 28, { op: phase(kk, 4, 0.16, 0.26), color: C.red, d: 26 });
    gauge(tryG, kk, 4.28, 4.4, X, ch, dirDeg(X, M1));
    const d2 = dirDeg(M1, M2), d3 = dirDeg(M2, M3);
    swing(tryG, kk, 4.4, 4.6, { c: M1, r: ch, from: d2 - 18, to: d2 + 18, color: C.red, w: 2.6, start: { c: X, r: ch, deg: dirDeg(X, M1), fixed: true } });
    swing(tryG, kk, 4.6, 4.8, { c: M2, r: ch, from: d3 - 18, to: d3 + 18, color: C.red, w: 2.6, start: { c: M1, r: ch, deg: d2 + 18, fixed: true } });
    if (kk > 4.4) pt(tryG, M2, "", 0, { op: hit(kk, 4.4, 4.6, 0.5, true), color: C.red, r: 5 });
    if (kk > 4.6) pt(tryG, M3, "", 0, { op: hit(kk, 4.6, 4.8, 0.5, true), color: C.red, r: 5 });
    // 어긋난 만큼
    const lo = Math.min(60, 3 * g1), hi = Math.max(60, 3 * g1), gp = phase(kk, 4, 0.82, 1);
    if (gp > 0) {
      tryG.arcPath(O, R + 16, rt + lo, rt + hi, { stroke: C.purple, w: 5, draw: gp });
      const mp = polar(O, R + 56, rt + (lo + hi) / 2 + (3 * g1 > 60 ? 4 : -4));
      tryG.label(mp, "어긋나요", { size: 22, color: C.purple, font: "plain", weight: 800, opacity: gp });
    }
  }
  // 장면 5: 20°씩 삼등분하는 선(작도할 수 없는 선)
  if (kk > 5) {
    const e = phase(kk, 5, 0.2, 0.55), e2 = phase(kk, 5, 0.5, 0.8);
    const cols = [C.teal, C.blue, C.orange];
    for (let i = 0; i < 3; i += 1) f.wedge(O, rt + 20 * i, 20, { r: R * 0.78, color: cols[i], fillOpacity: 0.2, w: 1.4, opacity: e });
    for (const a of [20, 40]) f.seg(O, polar(O, R + 6, rt + a), { stroke: C.purple, w: 3, dash: "9 6", grow: e, opacity: clamp(e * 8) });
    for (let i = 0; i < 3; i += 1) f.label(polar(O, R * 0.62, rt + 20 * i + 10), "20°", { size: 21, color: cols[i], font: "plain", weight: 800, opacity: e2 });
    f.label(P(520, 150), "이 두 선은", { size: 23, color: C.ink, font: "plain", weight: 800, opacity: e2 });
    f.label(P(520, 184), "자와 컴퍼스로", { size: 23, color: C.ink, font: "plain", weight: 800, opacity: e2 });
    f.label(P(520, 218), "그을 수 없어요", { size: 23, color: C.red, font: "plain", weight: 800, opacity: e2 });
    f.seg(P(440, 242), P(600, 242), { stroke: C.soft, w: 1.5, opacity: e2 });
    f.label(P(520, 270), "19세기에 증명되었어요", { size: 19, color: C.purple, font: "plain", weight: 700, opacity: phase(kk, 5, 0.7, 0.95) });
  }
}
// 무대 3: 정리(장면 6)
function summary(f, k) {
  const row = [15, 30, 45, 60, 75, 90, 105], e = phase(k, 6, 0, 0.45), COL = { 15: C.teal, 30: C.blue, 45: C.blue, 60: C.green, 75: C.orange, 90: C.green, 105: C.orange };
  f.label(P(320, 100), "작도할 수 있는 각", { size: 26, color: C.green, font: "plain", weight: 800, opacity: e });
  row.forEach((d, i) => chip(f, 76 + i * 81, 176, d, COL[d], { op: clamp(e * 3 - i * 0.25), len: 48, size: 21 }));
  f.label(P(320, 270), "15°의 배수인 각, …", { size: 23, color: C.green, font: "plain", weight: 700, opacity: phase(k, 6, 0.3, 0.6) });
  const e2 = phase(k, 6, 0.55, 0.9), x = phase(k, 6, 0.75, 1);
  f.label(P(320, 326), "작도할 수 없는 각", { size: 26, color: C.red, font: "plain", weight: 800, opacity: e2 });
  const V = P(130, 398);
  f.seg(V, polar(V, 70, 0), { stroke: C.soft, w: 2.8, dash: "7 5", opacity: e2 }); f.seg(V, polar(V, 70, 20), { stroke: C.soft, w: 2.8, dash: "7 5", opacity: e2 });
  f.wedge(V, 0, 20, { r: 42, color: C.red, fillOpacity: 0.22, opacity: e2 });
  f.label(P(246, 384), "20°", { size: 27, color: C.red, font: "plain", weight: 800, opacity: e2 });
  f.seg(P(290, 364), P(334, 404), { stroke: C.red, w: 5.5, grow: x, opacity: clamp(x * 8) }); f.seg(P(334, 364), P(290, 404), { stroke: C.red, w: 5.5, grow: x, opacity: clamp(x * 8) });
  f.label(P(372, 384), "60°를 삼등분한 각", { size: 22, color: C.ink, font: "plain", weight: 800, anchor: "start", opacity: phase(k, 6, 0.8, 1) });
}

// ═══════ 4. 삼각형의 합동 조건과 대응 순서 ═══════
const CONG_COL = [C.red, C.blue, C.green];   // ㄱ·ㄹ, ㄴ·ㅁ, ㄷ·ㅂ
const congruence = {
  id: "congruence-conditions",
  unit: U_C,
  title: "삼각형의 합동 조건과 대응 순서",
  vary: "다른 삼각형으로",
  morph: true,
  height: 470,
  params(seed) { return { c: pick([190, 175, 200, 175], seed), b: pick([125, 140, 110, 125], seed), th: pick([58, 74, 66, 58], seed), psi: pick([-30, 28, -22, 38], seed) }; },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ이 있어요. 삼각형 ㄹㅁㅂ을 옮겨서 삼각형 ㄱㄴㄷ에 겹쳐 볼게요. 꼭 맞게 겹쳐지면 두 삼각형은 합동이에요. 합동은 모양과 크기가 똑같아서 완전히 겹치는 것을 말해요.", line: "삼각형 ㄹㅁㅂ을 옮겨 포개면 꼭 맞아요: △ㄱㄴㄷ ≡ △ㄹㅁㅂ", why: "합동인 도형은 옮겨서 완전히 겹칠 수 있어요", ms: 6000 },
    { say: "삼각형을 모두 옮겨 보지 않아도 합동인지 알 수 있어요. 세 변의 길이가 각각 같으면 합동이에요. 변이 셋이라서 SSS 합동이라고 해요.", line: "세 변이 각각 같으면 합동 (SSS)", why: "세 변이 정해지면 삼각형은 하나뿐이라서 겹쳐져요", ms: 6200 },
    { say: "두 변의 길이와 그 사이에 낀 각이 각각 같아도 합동이에요. 변, 각, 변 차례라서 SAS 합동이에요.", line: "두 변과 끼인각이 각각 같으면 합동 (SAS)", why: "두 변과 끼인각이 정해지면 삼각형은 하나뿐이에요", ms: 6200 },
    { say: "한 변의 길이와 그 양 끝의 각이 각각 같아도 합동이에요. 각, 변, 각 차례라서 ASA 합동이에요.", line: "한 변과 양 끝 각이 각각 같으면 합동 (ASA)", why: "한 변과 양 끝 각이 정해지면 삼각형은 하나뿐이에요", ms: 6200 },
    { say: "합동인 삼각형을 기호로 쓸 때는 포개지는 꼭짓점을 같은 차례로 써야 해요. 삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ에서는 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㅂ이 서로 포개져요. 이렇게 포개지는 꼭짓점을 대응하는 꼭짓점이라고 해요.", line: "△ㄱㄴㄷ ≡ △ㄹㅁㅂ: ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㅂ이 대응", why: "같은 차례로 쓰면 첫째끼리, 둘째끼리, 셋째끼리 대응해요", ms: 6400 },
    { say: "대응하는 꼭짓점이 정해지면 대응하는 변과 각도 정해져요. 변 ㄱㄴ과 변 ㄹㅁ, 변 ㄴㄷ과 변 ㅁㅂ, 변 ㄷㄱ과 변 ㅂㄹ이 대응변이에요. 각 ㄱ과 각 ㄹ, 각 ㄴ과 각 ㅁ, 각 ㄷ과 각 ㅂ이 대응각이에요. 합동인 삼각형에서는 대응변의 길이와 대응각의 크기가 각각 같아요.", line: "대응변의 길이와 대응각의 크기는 각각 같다", why: "겹치면 대응변과 대응각이 꼭 맞아요", ms: 7400 },
    { say: "순서를 바꾸면 대응이 달라져서 틀려요. 삼각형 ㄱㄴㄷ과 삼각형 ㄹㅂㅁ이 합동이라고 쓰면, ㄴ과 ㅂ이 대응한다는 뜻이 돼요. 그런데 각 ㄴ과 각 ㅂ은 크기가 달라요. 합동을 쓸 때는 대응하는 꼭짓점의 차례를 맞춰 써야 해요.", line: "△ㄱㄴㄷ ≡ △ㄹㅂㅁ은 틀려요: ∠ㄴ과 ∠ㅂ이 달라요", why: "ㄴ과 ㅂ은 포개지는 꼭짓점이 아니에요", ms: 6800 }
  ],
  draw(f, k, p) {
    const { c, b, th, psi } = p, A = P(100, 330), B = polar(A, c, 0), D = polar(A, b, th), T = P(300, -70);
    // 복사본(ㄹㅁㅂ): ㄱㄴㄷ을 ㄱ 둘레로 돌린 뒤 옮긴 것
    const move = (V) => add(rot(V, A, psi), T);
    const A2 = move(A), B2 = move(B), D2 = move(D), a = dist(B, D);
    mustC(near(dist(A2, B2), c, 0.01) && near(dist(A2, D2), b, 0.01) && near(dist(B2, D2), a, 0.01) && near(angleAt(A2, B2, D2), th, 0.05), "두 삼각형은 합동");
    mustC(Math.abs(a - c) > 0.5 && Math.abs(a - b) > 0.5 && Math.abs(b - c) > 0.5, "세 변의 길이가 달라요(대응을 구별하려고)");
    const ang = [angleAt(A, B, D), angleAt(B, A, D), angleAt(D, A, B)];
    mustC(near(ang[0] + ang[1] + ang[2], 180, 0.05) && Math.abs(ang[1] - ang[2]) > 0.5, "∠ㄴ과 ∠ㄷ이 달라요");
    const seg = (x, a0, a1) => { const u = clamp((x - a0) / (a1 - a0)); return u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; };
    // 복사본이 포개진 정도 tm(0 = 떨어짐, 1 = 포개짐): 장면 0에서 한 번 포개 보고, 장면 1~3은 돌아갔다가 다시 포개고, 장면 4부터는 떨어진 채
    const tm = k < 1 ? seg(k, 0.45, 0.95)
      : k < 4 ? (k - Math.floor(k) < 0.5 ? 1 - seg(k, Math.floor(k), Math.floor(k) + 0.2) : seg(k, Math.floor(k) + 0.5, Math.floor(k) + 0.92))
        : 1 - seg(k, 4, 4.2);
    // 복사본 꼭짓점(포개지는 길 위): 복사본의 자리 → 원래 꼭짓점 자리
    const at = (V) => add(rot(sub(V, add(A, T)), P(0, 0), -psi * tm), add(A, mul(T, 1 - tm)));
    const Vo = [A, B, D], Vc = [A2, B2, D2].map(at), Vorig = [A, B, D];
    mustC(tm < 0.999 || Vc.every((q, i) => dist(q, Vorig[i]) < 0.05), "포개지면 대응하는 꼭짓점이 꼭 맞아요");
    const cen = (tri) => P((tri[0].x + tri[1].x + tri[2].x) / 3, (tri[0].y + tri[1].y + tri[2].y) / 3);
    const names1 = ["ㄱ", "ㄴ", "ㄷ"], names2 = ["ㄹ", "ㅁ", "ㅂ"], s0 = phase(k, 0, 0, 0.35), copyFade = 1 - clamp((tm - 0.7) / 0.3);
    const sceneMark = (i) => (k < i ? 0 : phase(k, i, 0.2, 0.5) * (1 - phase(k, i + 1, 0, 0.2)));
    const SIDES = [[0, 1, 1], [1, 2, 2], [2, 0, 3]];
    const tickAll = (list, op) => list.forEach(([x, y, n]) => { f.ticks(Vo[x], Vo[y], { n, color: C.ink, opacity: op }); f.ticks(Vc[x], Vc[y], { n, color: C.ink, opacity: op * copyFade }); });
    const wedgeAll = (list, op, cols = CONG_COL) => list.forEach((v) => {
      const q = [(v + 1) % 3, (v + 2) % 3];
      f.arc(Vo[v], Vo[q[0]], Vo[q[1]], { r: 30, color: cols[v], fillOpacity: 0.3, opacity: op });
      f.arc(Vc[v], Vc[q[0]], Vc[q[1]], { r: 30, color: cols[v], fillOpacity: 0.3, opacity: op * copyFade });
    });
    // 삼각형
    f.poly(Vo, { fill: C.greenSoft, fillOpacity: 0.5, stroke: C.ink, w: 3.2, draw: clamp(s0 * 1.3), opacity: clamp(s0 * 4) });
    f.poly(Vc, { fill: C.orangeSoft, fillOpacity: 0.5, stroke: C.orange, w: 3, draw: clamp(s0 * 1.3), opacity: clamp(s0 * 4) });
    // 합동 조건마다 같다고 확인하는 부분
    tickAll(SIDES, sceneMark(1));
    tickAll([[0, 1, 1], [2, 0, 2]], sceneMark(2)); wedgeAll([0], sceneMark(2), [C.red, C.blue, C.green]);
    tickAll([[0, 1, 1]], sceneMark(3)); wedgeAll([0, 1], sceneMark(3));
    // 장면 4~5: 대응하는 꼭짓점·변·각
    const m5 = sceneMark(5);
    tickAll(SIDES, m5); wedgeAll([0, 1, 2], m5);
    const dotOp = k < 4 ? 0 : phase(k, 4, 0.2, 0.55) * (1 - phase(k, 6, 0, 0.2));
    for (let v = 0; v < 3; v += 1) { f.dot(Vo[v], { r: 6.5, fill: CONG_COL[v], opacity: dotOp }); f.dot(Vc[v], { r: 6.5, fill: CONG_COL[v], opacity: dotOp * copyFade }); }
    // 이름: 삼각형 바깥쪽(포개지면 복사본 이름은 한 겹 더 바깥으로)
    const ov = clamp((tm - 0.55) / 0.3), colored = k >= 4 && k < 6.2;
    for (let v = 0; v < 3; v += 1) {
      nm(f, Vo[v], names1[v], dirDeg(cen(Vo), Vo[v]), 24, { color: colored ? CONG_COL[v] : C.ink, opacity: clamp(s0 * 3 - v * 0.2) });
      nm(f, Vc[v], names2[v], dirDeg(cen(Vc), Vc[v]), 24 + 36 * ov, { color: colored ? CONG_COL[v] : C.orange, opacity: clamp(s0 * 3 - 0.3 - v * 0.2) });
    }
    // 아래·위 글
    const sc = sceneOf(k, 7);
    if (sc === 0) pnote(f, 442, "꼭 맞게 겹쳐져요 → 합동", { color: C.red, opacity: phase(k, 0, 0.9, 1) });
    if (sc === 1) pnote(f, 442, "세 변이 각각 같으면 합동 (SSS)", { color: C.red, opacity: phase(k, 1, 0.85, 1) });
    if (sc === 2) pnote(f, 442, "변 · 각 · 변이 각각 같으면 합동 (SAS)", { color: C.red, opacity: phase(k, 2, 0.85, 1) });
    if (sc === 3) pnote(f, 442, "각 · 변 · 각이 각각 같으면 합동 (ASA)", { color: C.red, opacity: phase(k, 3, 0.85, 1) });
    if (sc === 4) {
      f.label(P(40, 92), "△ㄱㄴㄷ ≡ △ㄹㅁㅂ", { size: 25, color: C.ink, font: "plain", weight: 800, anchor: "start", opacity: phase(k, 4, 0.3, 0.6) });
      [["ㄱ ↔ ㄹ", 0, 170], ["ㄴ ↔ ㅁ", 1, 320], ["ㄷ ↔ ㅂ", 2, 470]].forEach(([text, v, x]) => f.label(P(x, 440), text, { size: 26, color: CONG_COL[v], font: "plain", weight: 800, opacity: phase(k, 4, 0.55 + v * 0.12, 0.75 + v * 0.12) }));
    }
    if (sc === 5) {
      relNote(f, 414, [["seg", "ㄱㄴ"], ["t", "="], ["seg", "ㄹㅁ"], ["t", ","], ["seg", "ㄴㄷ"], ["t", "="], ["seg", "ㅁㅂ"], ["t", ","], ["seg", "ㄷㄱ"], ["t", "="], ["seg", "ㅂㄹ"]], { size: 20, color: C.ink, opacity: phase(k, 5, 0.5, 0.8) });
      pnote(f, 446, "∠ㄱ = ∠ㄹ , ∠ㄴ = ∠ㅁ , ∠ㄷ = ∠ㅂ", { color: C.ink, opacity: phase(k, 5, 0.7, 1) });
    }
    if (sc === 6) {
      const w = phase(k, 6, 0.1, 0.4), w2 = phase(k, 6, 0.4, 0.8);
      f.label(P(40, 92), "△ㄱㄴㄷ ≡ △ㄹㅂㅁ", { size: 25, color: C.red, font: "plain", weight: 800, anchor: "start", opacity: w });
      f.arc(Vo[1], Vo[2], Vo[0], { r: 34, color: C.blue, fillOpacity: 0.32, opacity: w2 });
      f.arc(Vc[2], Vc[0], Vc[1], { r: 34, color: C.green, fillOpacity: 0.32, opacity: w2 });
      f.label(P(190, 408), `∠ㄴ = ${round1(ang[1])}°`, { size: 25, color: C.blue, font: "plain", weight: 800, opacity: w2 });
      f.label(P(470, 408), `∠ㅂ = ${round1(ang[2])}°`, { size: 25, color: C.green, font: "plain", weight: 800, opacity: w2 });
      f.label(P(330, 408), "≠", { size: 30, color: C.red, font: "plain", weight: 800, opacity: w2 });
      pnote(f, 446, "ㄴ과 ㅂ은 포개지는 꼭짓점이 아니에요", { color: C.red, opacity: phase(k, 6, 0.75, 1) });
    }
  }
};

export const S2B = [constructIntro, determineTriangle, impossibleAngles, congruence];
