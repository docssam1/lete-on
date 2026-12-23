'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2021-a-item-practice.js'),bank=pack.forPaper('amc10',2021,'A');
const locales=['ko','en','zh-Hans'];
test('2021 AMC 10A has 25 complete original practice lessons in all locales',()=>{assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc10',2021,'B'),null);assert.equal(pack.forPaper('amc12',2021,'A'),null);const expected=['41','21','732','375','24','1.5','2','5','81','960','12','702','384','14','34','52','5','13','119','1800','12','32','9','10','168'];for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.equal(q.answer,expected[n-1]);assert.match(q.answer,/^\d+(\.\d+)?$/);assert.ok(q.tags.length);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3,`Q${n} ${l}`);assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(','));for(let n=1;n<=25;n++){const r=rows.find(x=>x[0]==='amc10'&&x[1]==='2021'&&x[2]==='A'&&Number(x[3])===n);assert.ok(r);assert.deepEqual(bank[n].tags,r[4].split(';'));}assert.equal(new Set(Object.values(bank).map(q=>q.version.en.prompt)).size,25);assert.match(read('competition-paper-review.html'),/amc10-2021-a-item-practice\.js\?v=20261210-1/);});
test('2021 AMC 10A original items route to their direct authored practice lessons',()=>{const c={console};c.window=c;vm.createContext(c);const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc10-2025-a-item-practice.js','competition/amc10-2025-b-item-practice.js','competition/amc10-2024-a-item-practice.js','competition/amc10-2024-b-item-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc10-2022-a-item-practice.js','competition/amc10-2022-b-item-practice.js','competition/amc10-2021-a-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2019-i-item-practice.js','competition/aime-2019-ii-item-practice.js','competition/aime-2020-i-item-practice.js','competition/aime-2020-ii-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];for(const f of scripts)vm.runInContext(read(f),c,{filename:f});const paper={program:'amc10',year:2021,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct',`Q${n}`);assert.equal(matched.bank[n].number,n);assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}assert.ok(c.GFIELDAMCOriginalPaperLibrary.printRoute('amc10',2021,'A'));assert.ok(c.GFIELDAMCOriginalPaperLibrary.solutionsRoute('amc10',2021,'A'));});
test('independent arithmetic, geometry, and exhaustive checks reproduce all practice answers',()=>{
 // Q1: order of operations.
 assert.equal(52-3*(8-5)**2+4*(7-3),41);
 // Q2: 3k+12=7k, so the initial blue amount is 7k.
 assert.equal(12/4*7,21);
 // Q3: x=3 gives digits 7,3,2 and reversal difference 495.
 assert.equal(732-237,495);
 // Q4: arithmetic-series sum.
 assert.equal(15*(4+46)/2,375);
 // Q5: replacing x changes the sum by 40.
 assert.equal((3*24-8)-24,40);
 // Q6: closing speed 140 km/h.
 assert.equal(210/(64+76),1.5);
 // Q7: exactly one truth statement only when key is in blue box 2.
 const truthCount=box=>[box!==1,box===1,box!==2].filter(Boolean).length;assert.deepEqual([1,2,3].filter(x=>truthCount(x)===1),[2]);
 // Q8: repeating decimal 1/3; first four geometric terms total 5.
 assert.equal((1+2+4+8)/3,5);
 // Q9: AM-GM, equality at a=b=9.
 assert.equal((18/2)**2,81);
 // Q10: telescoping leaves 31^2-1^2.
 assert.equal(31**2-1**2,960);
 // Q11: check the least base b >= 10 for divisibility by 7.
 const bases=Array.from({length:30},(_,i)=>i+10).filter(b=>(b*b+3*b+2)%7===0);assert.equal(bases[0],12);
 // Q12: height scale 1/3, so original height is 27 and residual volume coefficient is 729-27.
 assert.equal(9**2*27/3-3**2*9/3,702);
 // Q13: pyramid height 8 from the 6-8-10 right triangle.
 assert.equal(12**2*8/3,384);
 // Q14: 3*sum(root^2)-(sum roots)^2 from Vieta.
 assert.equal(3*(5**2-2*6)-5**2,14);
 // Q15: enumerate unordered pairs and their intercept -ab.
 let q15=0;for(let a=-10;a<=10;a++)if(a)for(let b=a+1;b<=10;b++)if(b&&a*b>0&&a*b%6===0)q15++;assert.equal(q15,34);
 // Q16: largest four distinct triangular numbers below 24, with 10 included.
 assert.equal(21+15+10+6,52);
 // Q17: diagonal AC is 20, and the diagonals are divided in the base ratio 3:1.
 assert.equal(Math.sqrt(16**2+12**2)/4,5);
 // Q18: f(360)=3f(2)+2f(3)+f(5).
 assert.equal(3*2+2*3+1,13);
 // Q19: trapezoid bases 10 and 24, height 7.
 assert.equal((10+24)*7/2,119);
 // Q20: among 7! rows, A before B occurs half; subtract 6! adjacent AB blocks.
 assert.equal(7*720/2-720,1800);
 // Q21: equilateral ACE has side 4sqrt(3); area coefficient is 12.
 assert.equal(4**2*3/4,12);
 // Q22: two integers sum to 48 with product 512 are 16 and 32.
 assert.equal(16+32,48);assert.equal(16*32,512);
 // Q23: ballot paths with 4 right, 2 left, never below zero.
 let q23=0;for(let mask=0;mask<64;mask++){let p=0,min=0,r=0;for(let i=0;i<6;i++){if(mask>>i&1){p++;r++;}else p--;min=Math.min(min,p);}if(r===4&&p===2&&min>=0)q23++;}assert.equal(q23,9);
 // Q24: rectangle dimensions 6 by 8.
 assert.equal(Math.sqrt(6**2+8**2),10);
 // Q25: enumerate all six-letter arrangements under the three restrictions.
 const a=['A','B','C','D','E','F'];let q25=0;function perm(k){if(k===a.length){const p=a.join('');if(p.indexOf('E')===0||p.indexOf('E')===5||p.indexOf('C')>p.indexOf('D')||Math.abs(p.indexOf('A')-p.indexOf('B'))===1)return;q25++;return;}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];perm(k+1);[a[k],a[i]]=[a[i],a[k]];}}perm(0);assert.equal(q25,168);
});
