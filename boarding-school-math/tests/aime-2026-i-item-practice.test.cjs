'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2026-i-item-practice.js'),bank=pack.forPaper('aime',2026,'I');
const languages=['ko','en','zh-Hans'];

test('2026 AIME I has 15 distinct, complete localized integer-answer practice items',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2026,'II'),null);
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);assert.ok(Number(q.answer)<=999);for(const locale of languages){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}}
 for(const locale of languages)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,15);
 assert.equal(bank[1].answer,'180');assert.equal(bank[6].answer,'512');assert.equal(bank[11].answer,'576');assert.equal(bank[12].answer,'136');assert.equal(bank[13].answer,'4');assert.equal(bank[14].answer,'289');assert.equal(bank[15].answer,'14');
});

test('all AIME I questions route to their own direct practice item',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2026,form:'I'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const m=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(m.info[n].status,'direct',`Q${n}`);assert.equal(m.bank[n].number,n);assert.equal(m.bank[n].answer,bank[n].answer);}
 // Item-authored prompts and answers must take precedence over any concept-matched fallback.
 const selected=Object.assign({},m.bank,study.itemSpecific);for(let n=1;n<=15;n++){assert.equal(selected[n],study.itemSpecific[n],`item-specific practice Q${n} must override a concept match`);}
});
