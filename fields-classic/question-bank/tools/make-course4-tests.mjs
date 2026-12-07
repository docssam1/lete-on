// 4과정 권별 테스트 25문항을 각 권의 생성기로 한 번 뽑아 course4-test-originals/<권>.js(문제 글만)로 쓴다.
// 정답·풀이는 git에 쓰지 않는다 — 두 번째 인자 폴더에 권마다 JSON으로 내보내, 비공개 표 fields_unit_test_answer_keys에 넣는다.
//   node tools/make-course4-tests.mjs <정답을 내보낼 폴더>
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), qb = path.join(here, "..");
const load = (n) => import(pathToFileURL(path.join(qb, n)).href);
const out = process.argv[2]; if (!out) throw new Error("정답 폴더를 주세요");
mkdirSync(out, { recursive: true });
const { COURSE4_CURRICULUM } = await load("source-data.js");
const gens = {}, rows = {};
for (const k of ["g1", "g2", "g3", "g4", "a1", "a2", "a3", "a4"]) {
  const m = await load(`course4-${k}-generators.js`);
  const G = m[`COURSE4_${k.toUpperCase()}_GENERATORS`], R = m[`COURSE4_${k.toUpperCase()}_TYPE_ROWS`];
  for (const [id, , , , name] of R) gens[id] = G[name];
}
const quota = [7, 6, 6, 6];
for (const book of COURSE4_CURRICULUM) {
  const key = book.id.slice(-2), qs = [], ans = {}, seen = new Set(); let n = 1;
  book.units.forEach((unit, ui) => {
    const ids = unit.typeIds, want = quota[ui] ?? 6;
    for (let i = 0, tries = 0; i < want && tries < 400; tries += 1) {
      const id = ids[(i + tries) % ids.length], g = gens[id]; if (!g) continue;
      const p = g({ difficulty: i % 2 ? 3 : 2 });
      if (seen.has(p.prompt)) continue; seen.add(p.prompt);
      qs.push({ number: n, prompt: p.prompt, html: p.html || "" });
      ans[n] = { text: String(p.answer), brief: String(p.solution || "").slice(0, 380) };
      n += 1; i += 1;
    }
  });
  const body = `// 4과정 ${key.toUpperCase()} 「${book.title}」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).\n// 정답은 여기 두지 않는다(비공개 자리에만).\nexport const perPage = 4;\nexport const meta = { course: "4과정", book: ${JSON.stringify(key.toUpperCase())}, title: ${JSON.stringify(book.title)} };\nexport const questions = [\n${qs.map((q) => `  { number: ${q.number}, mathPrompt: true, prompt: ${JSON.stringify(q.prompt)}, figure: ${q.html ? `() => ${JSON.stringify(q.html)}` : "() => \"\""}, answer: { label: "답", unit: "" } }`).join(",\n")}\n];\n`;
  writeFileSync(path.join(qb, "course4-test-originals", `${key}.js`), body);
  writeFileSync(path.join(out, `${key}.json`), JSON.stringify({ answers: ans }));
  console.log(key, qs.length);
}
