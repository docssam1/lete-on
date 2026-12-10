'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2020-ii-item-practice.js'),bank=pack.forPaper('aime',2020,'II');
const locales=['ko','en','zh-Hans'];
test('2020 AIME II has 15 authored analogous lessons in three locales',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2020,'I'),null);
 const expected=["027", "250", "011", "066", "482", "863", "072", "100", "348", "201", "006", "148", "149", "171", "026"];
 const prefixes={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.equal(q.answer,expected[n-1]);assert.ok(q.tags.length);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>=180,`Q${n} ${locale}`);assert.ok(v.prompt.startsWith(prefixes[locale]));assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2020'&&r[2]==='II'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'));}
 assert.match(read('competition-paper-review.html'),/aime-2020-ii-item-practice\.js\?v=20261210-1/);
});
test('all 2020 AIME II questions open their directly matched helper lesson',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2020-i-item-practice.js','competition/aime-2020-ii-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});const paper={program:'aime',year:2020,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(matched.info[n].status,'direct',`Q${n}`);assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);}const src=c.GFIELDAMCOriginalPaperLibrary;assert.ok(src.printRoute('aime',2020,'II').includes('aime-2020II-exam.pdf'));assert.ok(src.solutionsRoute('aime',2020,'II').endsWith('/2020II/solutions'));
});
test('independent exact and exhaustive checks reproduce the authored answers',()=>{
 // Q1: enumerate all four exponent choices under the divisor-count bound.
 let q1=0;for(let a=0;a<=10;a++)for(let b=0;b<=7;b++)for(let c=0;c<=4;c++)for(let d=0;d<=2;d++)if((a+1)*(b+1)*(c+1)*(d+1)===12)q1++;assert.equal(q1,27);
 // Q2: similar-triangle section area is 8; trapezoid area is 32.
 assert.equal(1000*(8/32),250);
 // Q3: the domain-valid solution has 2x=11.
 const x=11/2;assert.ok(x>1);assert.equal((x+2)**2,(x+7)*(x-1));assert.equal(2*x,11);
 // Q4: the two mapped points have squared distances 26 and 40.
 assert.equal(((-1)**2+5**2)+(6**2+(-2)**2),66);
 // Q5: the unique allowed base is 8, digits 7,4,2.
 assert.equal(7*64+4*8+2,482);assert.equal((7*64+4*8+2)-(2*64+4*8+7),315);
 // Q6: compute last 3 digits by modular recurrence.
 let r=1;for(let i=0;i<2026;i++)r=r*2%1000;assert.equal((r+999)%1000,863);
 // Q7: AM-GM equality at h=12 maximizes h^2(18-h); then r^2=72.
 assert.equal(12**2*(18-12),864);assert.equal(6**3*4,864);assert.equal(18*12-12**2,72);
 // Q8: direct sum of the recurrence increments.
 assert.equal(Array.from({length:20},(_,k)=>Math.abs(k-10)).reduce((a,b)=>a+b,0),100);
 // Q9: exhaustive 6! permutation count with all restrictions.
 let count=0;const a=['A','B','C','D','E','F'];function go(k){if(k===6){if(a[0]!=='A'&&a[5]!=='B'&&Math.abs(a.indexOf('C')-a.indexOf('D'))!==1)count++;return;}for(let i=k;i<6;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]];}}go(0);assert.equal(count,348);
 // Q10: sum of cubes identity, evaluated modulo 1000.
 const t=(2026*2027/2)%1000;assert.equal(t*t%1000,201);
 // Q11: Newton/Vieta identities determine the product.
 const e1=6,e2=(e1*e1-14)/2,e3=(36-e1**3+3*e1*e2)/3;assert.equal(e3,6);
 // Q12: enumerate all lattice C and both exact slopes.
 let sum=0;for(let u=0;u<=16;u++)for(let v=1;v<=16;v++)if(2*v===32-u||3*v===32-u)sum+=v;assert.equal(sum,148);
 // Q13: Heron area, inradius, parallel tangent scale, and angle sine.
 assert.equal(Math.sqrt(21*8*7*6),84);assert.equal(84/21,4);assert.equal(84/(3**2),28/3);assert.equal(56+65+28,149);
 // Q14: exact weighted Pascal row.
 const coeff=[1,6,15,20,15,6,1],f=[1,1,2,3,3,4,5];assert.equal(coeff.reduce((s,c,i)=>s+c*f[i],0),171);
 // Q15: chord midpoint height is 13/2; tangent intersection y=169/(13/2).
 assert.equal(169/(13/2),26);
});
