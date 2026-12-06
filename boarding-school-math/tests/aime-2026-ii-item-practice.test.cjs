'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2026-ii-item-practice.js'),bank=pack.forPaper('aime',2026,'II');
const locales=['ko','en','zh-Hans'];
test('2026 AIME II has 15 verified, distinct, localized integer-answer practice items',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2026,'I'),null);
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);assert.ok(Number(q.answer)<=999);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}}
 for(const locale of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,15);
 assert.deepEqual(Object.values(bank).map(q=>q.answer),['184','216','25','602','21','408','43','192','40','126','780','258','23','44','424']);
});
test('AIME II solution registry covers all 15 and tutor item-specific bank takes priority',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2026,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);const solutions=c.GFIELDPaperReviewStudy.solutionPackFor(paper);assert.equal(solutions.items.length,15);assert.ok(solutions.items.every(x=>x.versions.ko&&x.versions.en&&x.versions['zh-Hans']));
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);const selected=Object.assign({},matched.bank,study.itemSpecific);for(let n=1;n<=15;n++){assert.equal(selected[n].answer,bank[n].answer,`authored item Q${n} answer must win over the concept match`);assert.equal(selected[n].version.ko.prompt,bank[n].version.ko.prompt,`authored item Q${n} prompt must win over the concept match`);assert.equal(study.itemSpecific[n].answer,bank[n].answer);}
});
