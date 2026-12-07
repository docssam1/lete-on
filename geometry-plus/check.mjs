// 과정표의 영상 id가 실제 논증에 있는지 본다: node geometry-plus/check.mjs
import { STAGES } from "./course.js";
const have = new Set();
for (const b of ["g1", "g2", "g3", "g4", "g5", "c3", "c4g", "gp"]) { const { PROOFS } = await import(`../fields-classic/question-bank/course2-proofs/${b}.js`); for (const p of PROOFS) have.add(`${b}/${p.id}`); }
const used = new Set(); let bad = 0;
for (const s of STAGES) for (const i of s.items) if (i.film) { if (!have.has(i.film)) { bad += 1; console.log("없는 영상:", s.id, i.film); } if (used.has(i.film)) { bad += 1; console.log("두 번 쓴 영상:", i.film); } used.add(i.film); }
console.log(bad ? `실패 ${bad}` : `GEOMETRY_PLUS_OK · 영상 ${used.size}편`); process.exit(bad ? 1 : 0);
