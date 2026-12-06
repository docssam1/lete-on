'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2022-i-item-practice.js'),bank=pack.forPaper('aime',2022,'I');
const locales=['ko','en','zh-Hans'];
test('2022 AIME I has 15 item-specific practice problems with complete three-locale solutions',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2022,'II'),null);
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.trim().length>=200);}}
 for(const locale of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,15);
 assert.match(read('competition-paper-review.html'),/aime-2022-i-item-practice\.js\?v=20261206-1/);
 assert.deepEqual(Object.values(bank).map(q=>q.answer),['361','324','128','624','606','744','225','144','89','544','108','924','575','995','450']);
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2022'&&r[2]==='I'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'),`source concepts Q${n}`);}
});
test('2022 AIME I routes all original items to explanations and direct analogous practice',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2022,form:'I'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const solutions=c.GFIELDPaperReviewStudy.solutionPackFor(paper);assert.equal(solutions.items.length,15);assert.ok(solutions.items.every(x=>x.versions.ko&&x.versions.en&&x.versions['zh-Hans']));
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);for(const locale of locales)assert.ok(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer));}
});
test('independent arithmetic checks reproduce the nontrivial answers',()=>{
 let count=0;for(let e=0;e<5;e++)for(let d=0;d<5;d++)for(let c=0;c<5;c++)for(let b=0;b<5;b++)for(let a=0;a<5;a++){const n=e*625+d*125+c*25+b*5+a;if(n>0&&((a-b+c-d+e)%11===0))count++;}assert.equal(count,324);
 assert.equal((-(2n**100n)%1000n+1000n)%1000n,624n);
 let ap=0;for(let d=1;d<=8;d++)ap+=18-2*d;assert.equal(816-ap,744);
 const numeratorSum=[3,9,27,37,111,333,999].reduce((s,d)=>{let phi=0;for(let m=1;m<d;m++){let a=m,b=d;while(b)[a,b]=[b,a%b];if(a===1)phi++;}return s+d*phi/2;},0);assert.equal(numeratorSum%1000,575);
 const factorPairs=[];for(let d=1;d<12;d++)if(144%d===0&&d<144/d)factorPairs.push([d,144/d]);const sum=factorPairs.reduce((s,[d,e])=>s+(d+12)**2+(e+12)**2+(d+12)*(e+12),0);assert.equal(sum%1000,995);
});
