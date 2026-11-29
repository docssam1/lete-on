// 3과정 생성기 검사: node fields-classic/question-bank/tools/check-course3.mjs
// ① 권마다 생성기를 난이도 1~3으로 여러 번 돌려 오류·NaN·빈 답이 없는지
// ② 셈이 들어간 유형은 답을 다른 길(시뮬레이션·좌표)로 다시 구해 맞는지
// ③ 교재 번호표(source-data.js COURSE3_CURRICULUM)의 유형이 모두 있는지 · 빈 번호·겹친 번호가 없는지
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const BOOKS = [["g1", "COURSE3_G1_GENERATORS"], ["g2", "COURSE3_G2_GENERATORS"], ["g3", "COURSE3_G3_GENERATORS"], ["g4", "COURSE3_G4_GENERATORS"], ["a1", "COURSE3_A1_GENERATORS"], ["a2", "COURSE3_A2_GENERATORS"], ["a3", "COURSE3_A3_GENERATORS"], ["a4", "COURSE3_A4_GENERATORS"]];
const N = Number(process.env.N || 150);
let failures = 0;
const fail = (msg) => { failures += 1; console.log("FAIL", msg); };

// ── 다시 셈하기 ──
const clockAngle = (minutes) => { const h = Math.floor(minutes / 60) % 12, t = minutes % 60; let v = ((30 * h - 5.5 * t) % 360 + 360) % 360; return Math.min(v, 360 - v); };
const parseMixed = (s) => { const m = String(s).trim().match(/^(\d+)(?:\s+(\d+)\/(\d+))?$|^(\d+)\/(\d+)$/); if (!m) return NaN; return m[1] !== undefined ? +m[1] + (m[2] ? m[2] / m[3] : 0) : m[4] / m[5]; };
const VERIFY = {
  clockTime(r) {
    const m = r.answer.match(/^(\d+)시 (.+)분$/); if (!m) return "답 꼴";
    const ang = r.meta.ang, v = clockAngle(+m[1] * 60 + parseMixed(m[2]));
    return Math.abs(v - ang) < 1e-6 ? null : `각 ${v} ≠ ${ang}`;
  },
  clockSpan(r) {
    // 1/11분 걸음으로 걸으며 상대각(0.5°씩)이 정한 각이 되는 때를 센다
    const ang = { "clock-span-0": 0, "clock-span-180": 180, "clock-span-90": 90 }[r.meta.family];
    const { h1, h2 } = r.meta; let n = 0;
    for (let k = h1 * 60 * 11; k <= h2 * 60 * 11; k += 1) { const rel = (k * 0.5) % 360, small = Math.min(rel, 360 - rel); if (small === ang) n += 1; }
    return `${n}번` === r.answer ? null : `셈 ${n}번 ≠ ${r.answer}`;
  },
  walk(r) {
    const { p, q } = r.meta, C = parseInt(r.answer, 10), H = C / 2;
    // 지름 양 끝에서 마주 보고 같은 빠르기의 비(첫 만남에서 정함)로 걷는다
    const v1 = p, v2 = H - p; // 첫 만남까지 같은 시간
    const t2 = 3 * H / (v1 + v2), d1 = v1 * t2;   // 두 번째 만남: 합이 3H
    return Math.abs(d1 - (H + q)) < 1e-9 ? null : `둘째 만남 ${d1} ≠ ${H + q}`;
  },
  clockAt(r) {
    const { h, m, s } = r.meta, v = clockAngle(h * 60 + m + (s || 0) / 60);
    return r.answer === `${Math.round(v * 1000) / 1000}°` ? null : `${v}° ≠ ${r.answer}`;
  }
};
// G3: 면·꼭짓점·모서리를 함께 답하는 문제는 오일러의 공식으로, 직육면체 최단거리는 세 전개를 다시 셈
VERIFY.euler = (r) => { const m = String(r.answer).match(/면 (\d+)개, 꼭짓점 (\d+)개, 모서리 (\d+)개/); if (!m) return null; return +m[2] - +m[3] + +m[1] === 2 ? null : `오일러 ${m[2]} − ${m[3]} + ${m[1]} ≠ 2`; };
VERIFY.pathBox = (r) => {
  const { a, b, c } = r.meta, m = Math.min((a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a);
  const ans = String(r.answer).replace("cm", ""), [, k = "", n = "1"] = ans.match(/^(\d*)√(\d+)$/) || [null, ans, "1"];
  return Math.abs((+(k || 1)) ** 2 * +n - m) < 1e-9 ? null : `최단 ${m} ≠ ${r.answer}`;
};
// G4: 선분의 비·넓이는 좌표(실수)로 다시 셈 — 생성기는 분수(Q)와 지렛대로 구한다
const fmeet = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]); const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]; return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]; };
const fd = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ratioVal = (txt) => { const m = String(txt).match(/^(\d+) : (\d+)$/); return m ? +m[1] / +m[2] : NaN; };
const numVal = (txt) => { const m = String(txt).match(/^(\d+)(?:\s+(\d+)\/(\d+))?(?:\/(\d+))?/); if (!m) return NaN; if (m[4]) return +m[1] / +m[4]; return +m[1] + (m[2] ? +m[2] / +m[3] : 0); };
VERIFY.lever = (r) => {
  const { m, n, p, r: rr } = r.meta, A = [0, 3], B = [0, 0], C = [5, 0];
  const D = [B[0] + (C[0] - B[0]) * m / (m + n), 0], E = [A[0] + (C[0] - A[0]) * p / (p + rr), A[1] + (C[1] - A[1]) * p / (p + rr)], O = fmeet(A, D, B, E);
  const want = /AO$/.test(r.meta.family) ? fd(A, O) / fd(O, D) : fd(B, O) / fd(O, E);
  return Math.abs(ratioVal(r.answer) - want) < 1e-9 ? null : `비 ${want} ≠ ${r.answer}`;
};
VERIFY.menelaus = (r) => {
  const { a, b, c, d } = r.meta, A = [1, 4], B = [0, 0], C = [6, 0], E = [A[0] + (B[0] - A[0]) * a / (a + b), A[1] + (B[1] - A[1]) * a / (a + b)], F = [A[0] + (C[0] - A[0]) * c / (c + d), A[1] + (C[1] - A[1]) * c / (c + d)];
  const D = fmeet(E, F, B, C), L = +r.prompt.match(/BC = (\d+)cm/)[1], scale = L / 6, which = /CD의 길이/.test(r.prompt) ? fd(C, D) : fd(B, D);
  return Math.abs(which * scale - numVal(r.answer)) < 1e-9 ? null : `메넬라우스 ${which * scale} ≠ ${r.answer}`;
};
VERIFY.cevianMeet = (r) => {
  const { m, n, p, r: rr } = r.meta, A = [0, 3], B = [0, 0], C = [5, 0], S0 = 7.5;
  const E = [A[0] + (B[0] - A[0]) * m / (m + n), A[1] + (B[1] - A[1]) * m / (m + n)], D = [A[0] + (C[0] - A[0]) * p / (p + rr), A[1] + (C[1] - A[1]) * p / (p + rr)], Pp = fmeet(B, D, C, E);
  const S = +r.prompt.match(/넓이가 (\d+)㎠/)[1], want = S * (Pp[1] * 5 / 2) / S0;
  return Math.abs(want - numVal(r.answer)) < 1e-9 ? null : `넓이 ${want} ≠ ${r.answer}`;
};
const verifierOf = (family) => /^lever-(cevian|median)/.test(family) ? VERIFY.lever : family === "lever-menelaus" ? VERIFY.menelaus : family === "cevian-meet" ? VERIFY.cevianMeet : family === "path-box" ? VERIFY.pathBox : /^(poly-table|trunc-|reg-dual-count|poly-diag)/.test(family) ? VERIFY.euler : family.startsWith("clock-time-") ? VERIFY.clockTime : family.startsWith("clock-span") ? VERIFY.clockSpan : family === "walk-meet" ? VERIFY.walk : /^clock-(plain|seconds)$/.test(family) ? VERIFY.clockAt : null;

for (const [book, name] of BOOKS) {
  const mod = await import(path.join(root, `course3-${book}-generators.js`));
  const gens = mod[name];
  for (const [gen, fn] of Object.entries(gens)) {
    const families = new Set();
    for (let i = 0; i < N; i += 1) for (const difficulty of [1, 2, 3]) {
      let r;
      try { r = fn({ difficulty }); } catch (e) { fail(`${book} ${gen} 오류 ${e.message}`); break; }
      if (!r?.prompt || !r.answer) { fail(`${book} ${gen} 빈 문제`); continue; }
      const all = r.prompt + r.answer + r.solution + (r.visual?.html || "");
      if (/NaN|undefined|Infinity/.test(all)) { fail(`${book} ${gen} NaN: ${r.prompt.slice(0, 80)} | ${r.answer}`); continue; }
      if (/\d\/\d/.test(r.prompt.replace(/<[^>]+>/g, "")) && false) fail(`${book} ${gen} 빗금 분수`);
      families.add(r.meta.family);
      const check = verifierOf(r.meta.family);
      const bad = check && check(r);
      if (bad) { fail(`${book} ${gen} ${r.meta.family}: ${bad} | ${r.prompt.slice(0, 90)}`); }
    }
    console.log(`ok ${book} ${gen} (${families.size}가지)`);
  }
}

// ── 교재 번호표 ──
const data = await import(path.join(root, "source-data.js"));
const books = data.COURSE3_CURRICULUM || [];
for (const bk of books) {
  for (const unit of bk.units) {
    const seen = new Map();
    for (const id of unit.typeIds || []) if (!data.typeById(id)) fail(`${bk.id} ${unit.label}: 없는 유형 ${id}`);
    const refs = unit.typeStudyRefs || {};
    for (const [typeId, stages] of Object.entries(refs)) for (const [stage, groups] of Object.entries(stages)) for (const g of groups) for (const n of g.numbers || []) {
      const key = `${stage}/${g.group ?? g.section}/${n}`;
      if (seen.has(key)) fail(`${bk.id} ${unit.label}: ${key} 겹침(${seen.get(key)}, ${typeId})`);
      seen.set(key, typeId);
    }
    // 빈 번호: 묶음마다 1~끝 번호가 모두 어느 유형에 이어졌는지
    const stageOf = { activity: "concept", check: "type", practice: "practice", advanced: "advanced" };
    for (const [stage, ranges] of Object.entries(unit.studyRefs || {})) for (const r of ranges) for (let n = r.from; n <= r.to; n += 1) {
      const sec = Object.keys(stageOf).find((k) => stageOf[k] === stage);
      if (!seen.has(`${stage}/${r.group}/${n}`)) fail(`${bk.id} ${unit.label}: ${sec} ${r.group}-${n} 빈 번호`);
    }
    for (const key of seen.keys()) {
      const [stage, group, n] = key.split("/"); const r = (unit.studyRefs?.[stage] || []).find((x) => String(x.group) === group);
      if (!r || +n > r.to) fail(`${bk.id} ${unit.label}: ${key}는 교재 범위 밖`);
    }
  }
  console.log(`ok ${bk.id} 번호표 ${bk.units.length}단원`);
}
if (failures) { console.log(`\n${failures}개 실패`); process.exit(1); }
console.log("\nCOURSE3_OK");
