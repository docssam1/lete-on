"use strict";

// Integration regression for PR #1613's 22 excluded nine-variant types.
// No DOM, network, credentials or student storage is used by this audit.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const DIR = __dirname;
const files = ["a", "b", "c"].map(group => `source-difficulty-job15-completion-${group}.js`);
const targetIds = [
  "20-source-faithful-similar", "25-inequality-similar", "3-shaded-similar", "35-midpoint-similar",
  "44-train-similar", "46-correction-similar", "47-sum-difference-similar", "48-area-change-similar",
  "49-perimeter-similar", "50-matrix-similar", "51-transport-similar", "52-fifths-similar",
  "53-students-similar", "55-candy-similar", "56-marbles-similar", "57-equal-fractions-similar",
  "58-growth-similar", "59-segment-similar", "6-distance-similar", "60-perimeter-change-similar",
  "61-unit-fraction-similar", "62-coprime-fractions-similar"
].map(suffix => `5-2-u2-practice-${suffix}`);
const scripts = [...fs.readFileSync(path.join(DIR,"index.html"),"utf8")
  .matchAll(/<script[^>]+src="\.\/([^"?]+)(?:\?[^"\s]*)?"/g)].map(m=>m[1]);
for (const file of files) {
  assert.equal(scripts.filter(f=>f===file).length,1,`${file}: script must load exactly once`);
  assert(scripts.indexOf(file) < scripts.indexOf("source-difficulty-pools.js"));
}
function load(includeCompletion) {
  const context = { console: {log(){},warn(){},error(){}},setTimeout(){},clearTimeout(){} };
  context.window=context; context.globalThis=context;
  vm.createContext(context);
  for (const file of scripts) {
    if (["app.js","bank-access.js"].includes(file) || file.includes("auth")) continue;
    if (!includeCompletion && files.includes(file)) continue;
    vm.runInContext(fs.readFileSync(path.join(DIR,file),"utf8"),context,{filename:file});
  }
  return context;
}
function types(context) {
  return context.HSE_CURRICULUM.semesters.flatMap(s=>s.units.flatMap(u=>u.subunits.flatMap(g=>g.types)));
}
function stable(value) { return JSON.stringify(value); }
function digest(value) { return crypto.createHash("sha256").update(stable(value)).digest("hex"); }
function signature(html) {
  // Ignore provenance/index/style, but keep visible SVG geometry and label text.
  return html.replace(/\s(?:data-[\w-]+|class|style|aria-label|role)="[^"]*"/g,"")
    .replace(/\s+/g," ").trim();
}
const baseline=load(false), current=load(true);
const beforeTypes=types(baseline), afterTypes=types(current);
assert.equal(stable(baseline.HSE_CURRICULUM),stable(current.HSE_CURRICULUM),"Catalog, IDs or counts changed");
const beforePools=baseline.HSE_DIFFICULTY_POOLS, afterPools=current.HSE_DIFFICULTY_POOLS;
const added=Object.keys(afterPools).filter(id=>!beforePools[id]).sort();
assert.deepEqual(added,targetIds.slice().sort(),"Only the 22 pending entries may be added");
for (const [id,pool] of Object.entries(beforePools)) assert.equal(stable(pool),stable(afterPools[id]),`${id}: completed pool changed`);

const report = {
  baseCommit: execFileSync("git",["rev-parse","HEAD"],{cwd:DIR,encoding:"utf8"}).trim(),
  targets:[], addedTypes:added.length, existingPoolTypesPreserved:Object.keys(beforePools).length,
  newQuestions:0, generatedChecks:0, normalChecks:0, normalDigestBefore:"", normalDigestAfter:"",
  duplicateQuestions:0, outOfRangeChecks:0, unchangedCatalog:true, failures:[]
};
const allNewSignatures=new Set();
for (const id of targetIds) {
  const before=beforeTypes.find(t=>t.id===id), after=afterTypes.find(t=>t.id===id);
  assert(before && after,id);
  assert.equal(after.generationMode,"fixed-verified-pool");
  assert.equal(after.verifiedVariantCount,9);
  assert.equal(before.reviewLocked,false);
  assert.equal(after.reviewLocked,false);
  const normalQuestions=Array.from({length:9},(_,i)=>baseline.HSE_GENERATORS.generate(before,2,0,29,i));
  const seen=new Set(normalQuestions.map(q=>signature(q.prompt)));
  for (const [difficulty,level] of [[-1,"easy"],[1,"hard"]]) {
    assert.equal(baseline.HSE_DIFFICULTY_POOL_API.poolFor(before,difficulty),null,`${id}: already completed before this change`);
    const pool=current.HSE_DIFFICULTY_POOL_API.poolFor(after,difficulty);
    assert.equal(pool.length,9,`${id}/${level}`);
    assert.equal(new Set(pool.map(q=>q.answer)).size,9,`${id}/${level}: repeated answer`);
    for (let index=0;index<9;index++) {
      const item=pool[index], key=signature(item.prompt);
      assert(!seen.has(key),`${id}/${level}/${index}: repeated prompt or normal question`);
      assert(!allNewSignatures.has(key),`${id}/${level}/${index}: duplicate across new types`);
      seen.add(key); allNewSignatures.add(key);
      assert(!/undefined|NaN|Infinity/.test(item.prompt+item.solution+item.answer));
      assert(!/\b[xyz]\s*=|1\/n|÷\s*\d+\/\d+/.test(item.solution),`${id}: use elementary equal-parts explanations`);
      assert(item.prompt.includes(`data-pool-index="${index}"`));
      for (const seed of [1,29,20261202]) {
        const q=current.HSE_GENERATORS.generate(after,2,difficulty,seed,index);
        assert(q,`${id}/${level}/${index}: missing runtime question`);
        assert.equal(q.difficultyPool,level);
        assert.equal(q.verifiedPoolIndex,index);
        assert.equal(q.verifiedVariantCount,9);
        assert.equal(q.answer,item.answer);
        assert.equal(q.prompt,item.prompt);
        assert.equal(q.solution,item.solution);
        assert.equal(q.sourceExact,false);
        report.generatedChecks++;
      }
      report.newQuestions++;
    }
    for (const index of [-1,9,10,1.5,NaN]) {
      assert.equal(current.HSE_GENERATORS.generate(after,2,difficulty,29,index),null,`${id}: invalid variant must not wrap`);
      report.outOfRangeChecks++;
    }
  }
  report.targets.push({id,normal:9,easy:9,hard:9});
}

// All normal 5-2 unit2 source types and their live copy types are compared,
// including the 48 types already completed in job15 and later-completed pools.
const normalBefore=[], normalAfter=[];
const unitTypes=beforeTypes.filter(t=>t.id.startsWith("5-2-u2-") || String(t.copyOfTypeId||"").startsWith("5-2-u2-"));
for (const before of unitTypes) {
  if (before.reviewLocked || !baseline.HSE_GENERATORS.generatorKey(before)) continue;
  const after=afterTypes.find(t=>t.id===before.id);
  const count=before.generationMode==="fixed-verified-pool" ? Number(before.verifiedVariantCount)||1 : 1;
  for (const seed of [1,29,20261202]) for (let index=0;index<count;index++) {
    const a=baseline.HSE_GENERATORS.generate(before,2,0,seed,index);
    const b=current.HSE_GENERATORS.generate(after,2,0,seed,index);
    assert.equal(stable(a),stable(b),`${before.id}/normal/${seed}/${index}: existing result changed`);
    normalBefore.push([before.id,seed,index,a]); normalAfter.push([after.id,seed,index,b]);
    report.normalChecks++;
  }
}
report.normalDigestBefore=digest(normalBefore);
report.normalDigestAfter=digest(normalAfter);
assert.equal(report.normalDigestBefore,report.normalDigestAfter);
assert.equal(report.newQuestions,396);
const changedTracked=execFileSync("git",["diff","--name-only","HEAD"],{cwd:DIR,encoding:"utf8"}).trim().split("\n").filter(Boolean);
assert(changedTracked.every(file=>/hselementary\/question-bank\/(?:HANDOVER\.md|index\.html|source-difficulty-job15-completion[^/]*)$/.test(file)),
  `Unrelated or student-record file changed: ${changedTracked.join(", ")}`);
report.changedTracked=changedTracked;
const outputArg=process.argv.indexOf("--output");
if(outputArg>=0){const output=path.resolve(process.argv[outputArg+1]);fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+"\n");}
console.log(JSON.stringify({...report,targets:report.targets.length},null,2));
