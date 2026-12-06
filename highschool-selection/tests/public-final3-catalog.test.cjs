"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
require("../data/available-mocks.js");require("../data/academy-engagement.js");
const nav=require("../promo/course-navigation.js");
const snapshot=require("./fixtures/public57-final3-baseline-v1.json");
const rows=globalThis.HIGHSELECT_AVAILABLE_MOCKS,root=path.join(__dirname,"..");
const read=rel=>fs.readFileSync(path.join(root,rel),"utf8");
const additions=["dg-pre-high1-r04","dg-pre-high1-final","sm-pre-middle-common1-final","dp-11-a-entry-r01","dp-11-s-entry-r01","dp-11-a-transfer-r02","dp-11-s-transfer-r02","dp-11-a-transfer-r03","dp-11-s-transfer-r03","dp-11-a-entry-r02","dp-11-s-entry-r02","dp-11-a-entry-r03","dp-11-s-entry-r03","dp-11-a-transfer-r04","dp-11-s-transfer-r04","dp-11-a-transfer-final","dp-11-s-transfer-final"];
test("all added editions preserve the original 57 rows and their public metadata schema",()=>{
 assert.equal(snapshot.catalog.length,57);
 assert.deepEqual(rows.slice(0,57),snapshot.catalog);
 assert.deepEqual(rows.slice(57).map(x=>x.id),additions);
 assert.deepEqual(rows.map(x=>Object.keys(x).sort()),[...snapshot.catalog.map(x=>Object.keys(x).sort()),...Array(additions.length).fill(Object.keys(snapshot.catalog[0]).sort())]);
});
test("the locked prior57 snapshot records the former shared HTML cache tag",()=>{
 assert.equal(snapshot.htmlCacheTag,"dg-next3-20261126-v2-329e1630-498e5f09");
 assert.equal(snapshot.examEntryCacheTag,snapshot.htmlCacheTag);
});
test("final3 data stays public metadata only and remains within the three intended courses",()=>{
 const expected=[
  ["dg-pre-high1-r04","DG","공통수학1·공통수학2 전 범위","pre-high1"],
  ["dg-pre-high1-final","DG","공통수학1·공통수학2 전 범위","pre-high1"],
  ["sm-pre-middle-common1-final","SM","중2-2·중3-1·중3-2","common1-basic"]
 ];
 for(const [id,program,scope,course] of expected){
  const exam=rows.find(x=>x.id===id);assert.equal(exam.programId,program);assert.equal(exam.scope,scope);assert.equal(exam.mode,"released");
  assert.deepEqual(nav.selectionForExam(id),{program,course});
  assert.deepEqual(Object.keys(exam).sort(),Object.keys(snapshot.catalog[0]).sort());
  assert.equal(exam.sectionMinutes,null);assert.equal(exam.breakMinutes,0);assert.equal(exam.questionCount,30);
 }
 const releaseRows=rows.slice(0,snapshot.catalog.length+expected.length);
 assert.equal(releaseRows.reduce((n,exam)=>n+exam.questionCount,0),2250);
 assert.equal(releaseRows.reduce((n,exam)=>n+exam.pageCount+exam.answerPageCount+exam.analysisPageCount,0),2166);
});
test("the public H1 R1 scope stays historical while the current H1 course and new editions use the full range",()=>{
 assert.equal(rows.find(x=>x.id==="dg-pre-high1-r01").scope,snapshot.catalog.find(x=>x.id==="dg-pre-high1-r01").scope);
 assert.notEqual(rows.find(x=>x.id==="dg-pre-high1-r01").scope,rows.find(x=>x.id==="dg-pre-high1-r04").scope);
});
test("the promo and exam entry use matching cache tags for each shared script",()=>{
 const promo=read("promo/index.html");
 const entry=read("public/exam-entry.html");
 for(const name of ["available-mocks","course-navigation"]){
  const versionPattern=new RegExp(`${name}\\.js\\?v=([^"\\s]+)`);
  const promoVersion=promo.match(versionPattern)?.[1];
  assert.ok(promoVersion, name+" must have a version");
  assert.equal(entry.match(versionPattern)?.[1],promoVersion,name+" must use the same version on both pages");
 }
 const loginVersions=[...promo.matchAll(/login\.html\?v=([^&"'\s]+)/g)].map(([,version])=>version);
 assert.equal(loginVersions.length,4);
 assert.equal(new Set(loginVersions).size,1);
 assert.match(promo,/durationState==='practice'\?'연습시간':'시험시간'/);
 assert.match(promo,/durationState==='practice'\?'연습 범위':'입반시험 범위'/);
 assert.match(promo,/course\.id==='middle11-transfer'\?'중1-1 · 회차별 연습 범위 확인'/);
 for(const rel of ["data/available-mocks.js","promo/index.html","public/exam-entry.html"])assert.doesNotMatch(read(rel),/private-work|bank-private|storage-objects|file_uri|access_token|service_role|\/Users\//);
});
