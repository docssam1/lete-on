// 4과정 생성기·번호표 검사: node fields-classic/question-bank/tools/check-course4.mjs
// ① 생성기를 난이도 1~3으로 여러 번 돌려 오류·NaN·빈 답이 없는지(그림을 만든 좌표로 각·길이를 다시 재는 검산은 생성기 안에서 한다)
// ② 교재 번호표(source-data.js COURSE4_CURRICULUM)의 유형이 모두 있는지 · 빈 번호·겹친 번호·범위 밖 번호가 없는지
import { fileURLToPath } from "node:url";
import path from "node:path";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const BOOKS = [["g1", "COURSE4_G1_GENERATORS"], ["g2", "COURSE4_G2_GENERATORS"], ["g3", "COURSE4_G3_GENERATORS"], ["g4", "COURSE4_G4_GENERATORS"], ["a1", "COURSE4_A1_GENERATORS"], ["a2", "COURSE4_A2_GENERATORS"], ["a3", "COURSE4_A3_GENERATORS"], ["a4", "COURSE4_A4_GENERATORS"]];
const N = Number(process.env.N || 150);
let failures = 0;
const fail = (msg) => { failures += 1; console.log("FAIL", msg); };
for (const [book, gen] of BOOKS) {
  const mod = await import(path.join(root, `course4-${book}-generators.js`));
  const G = mod[gen];
  for (const [name, fn] of Object.entries(G)) {
    for (let d = 1; d <= 3; d += 1) for (let i = 0; i < N; i += 1) {
      try { const p = fn({ difficulty: d }); if (!p.prompt || !p.answer || !p.solution || /NaN|undefined/.test(JSON.stringify(p))) throw new Error("NaN/빈 값: " + p.prompt); } catch (e) { fail(`${book} ${name} d${d}: ${String(e.message).slice(0, 100)}`); break; }
    }
  }
  console.log(`ok ${book} ${gen} (${Object.keys(G).length}유형)`);
}

// ── 교재 번호표 ──
const data = await import(path.join(root, "source-data.js"));
const books = data.COURSE4_CURRICULUM || [];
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
console.log("\nCOURSE4_OK");
