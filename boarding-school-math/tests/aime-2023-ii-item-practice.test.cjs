'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2023-ii-item-practice.js'),bank=pack.forPaper('aime',2023,'II');
const locales=['ko','en','zh-Hans'];
const sourceTags=[['arithmetic-sequence','linear-equation'],['palindrome','number-base','systematic-listing'],['angle-chasing','law-of-sines','trigonometry'],['system-of-equations','factoring','symmetry-algebra'],['fraction','greatest-common-divisor','casework'],['geometric-probability','independent-events','casework'],['arrangements-with-restrictions','multiplication-principle','casework'],['roots-of-unity','polynomial','complex-number'],['power-of-a-point','radical-axis','trapezoid'],['modular-arithmetic','multiset-permutations','factor-counting'],['subsets','graph-theory','casework'],['coordinate-geometry','power-of-a-point','vector'],['trigonometric-identity','recursion','units-digit'],['cube-geometry','volume','coordinate-geometry','calculus'],['modular-arithmetic','number-base','multiplicative-order']];
test('2023 AIME II has 15 original analogous practice items in three locales',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2023,'I'),null);
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.deepEqual(q.tags,sourceTags[n-1],`Q${n} source concept tags`);assert.match(q.answer,/^\d{1,3}$/);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}}
 for(const locale of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,15);
 assert.deepEqual(Object.values(bank).map(q=>q.answer),['180','868','160','156','97','35','352','3','39','12','12','25','167','208','600']);
 assert.match(bank[9].version.ko.working,/근축/);assert.match(bank[9].version.en.working,/radical axis/);assert.match(bank[9].version['zh-Hans'].working,/根轴/);
});
test('2023 AIME II items route into the question helper ahead of concept fallbacks',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2023,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);const solutions=c.GFIELDPaperReviewStudy.solutionPackFor(paper);assert.equal(solutions.items.length,15);assert.ok(solutions.items.every(x=>x.versions.ko&&x.versions.en&&x.versions['zh-Hans']));
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study),selected=Object.assign({},matched.bank,study.itemSpecific);for(let n=1;n<=15;n++){assert.equal(selected[n].answer,bank[n].answer,`authored item Q${n} must take precedence over concept fallback`);assert.equal(selected[n].version.ko.prompt,bank[n].version.ko.prompt);assert.equal(study.itemSpecific[n].answer,bank[n].answer);}
});
