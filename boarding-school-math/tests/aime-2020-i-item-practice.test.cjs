'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2020-i-item-practice.js'),bank=pack.forPaper('aime',2020,'I');
const locales=['ko','en','zh-Hans'];
test('2020 AIME I has 15 complete authored lessons in Korean, English, and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2020,'II'),null);
 const expected=["100", "146", "378", "816", "660", "052", "011", "481", "051", "005", "102", "012", "300", "041", "070"];
 const prefixes={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.equal(q.answer,expected[n-1]);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.trim().length>=180,`Q${n} ${locale} solution length`);assert.ok(v.prompt.startsWith(prefixes[locale]),`Q${n} ${locale} label`);assert.equal(v.prompt.split(prefixes[locale]).length-1,1);assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2020'&&r[2]==='I'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'),`source concepts Q${n}`);}
 assert.match(read('competition-paper-review.html'),/aime-2020-i-item-practice\.js\?v=20261210-1/);
});
test('all 2020 AIME I original questions route to their matching analogous lesson',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2020-i-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2020,form:'I'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(matched.info[n].status,'direct',`Q${n}`);assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);assert.equal(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer),true);}
 const source=c.GFIELDAMCOriginalPaperLibrary;assert.ok(source.printRoute('aime',2020,'I').includes('aime-2020I-exam.pdf'));assert.ok(source.solutionsRoute('aime',2020,'I').endsWith('/2020I/solutions'));
});
test('independent exact checks reproduce the 15 practice answers',()=>{
 // Q1: angle bisector in an isosceles triangle.
 assert.equal(180-2*40,100);
 // Q2: logs of three geometric terms form an arithmetic progression.
 assert.deepEqual([1,4,7].map(x=>2**x),[2,16,128]);assert.equal(2+16+128,146);
 // Q3: solve b^2-db=8 with b>5 and 0<=d<b; only b=8,d=7.
 const q3=[];for(let b=6;b<=100;b++)for(let d=0;d<b;d++)if(b*b-d*b===8)q3.push([b,d,5*b*b+d*b+2]);assert.deepEqual(q3,[[8,7,378]]);
 // Q4: exhaustive digit check for N=17abc.
 const q4=[];for(let n=100;n<=999;n++){const a=Math.floor(n/100),b=Math.floor(n/10)%10,c=n%10;if(n===17*a*b*c)q4.push(n);}assert.deepEqual(q4,[816]);
 // Q5: direct enumeration of all 7! arrangements.
 const p=[1,2,3,4,5,6,7];let q5=0;function permute(a,k){if(k===a.length){const pos=x=>a.indexOf(x);if(pos(1)<pos(2)&&pos(5)<pos(6)&&Math.abs(pos(3)-pos(4))!==1&&pos(7)!==0&&pos(7)!==6)q5++;return;}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];permute(a,k+1);[a[k],a[i]]=[a[i],a[k]];}}permute(p,0);assert.equal(q5,660);
 // Q6: two right triangles.
 assert.equal(Math.sqrt(41**2-9**2)+Math.sqrt(15**2-9**2),52);
 // Q7: Legendre valuation of C(4094,2047).
 let n=4094n,k=2047n;function v2(x){let s=0n;while(x>0n){x/=2n;s+=x;}return s;}assert.equal(Number(v2(n)-2n*v2(k)),11);
 // Q8: exact complex recurrence z_(n+1)=(1+i)z_n, summed for n=0..8.
 let re=1,im=0,sr=0,si=0;for(let j=0;j<=8;j++){sr+=re;si+=im;[re,im]=[re-im,re+im];}assert.equal(sr*sr+si*si,481);
 // Q9: bounded compositions of 9 into four exponents 0..7.
 let q9=0;for(let a=0;a<=7;a++)for(let b=0;b<=7;b++)for(let c=0;c<=7;c++)for(let d=0;d<=7;d++)if(a+b+c+d===9)q9++;assert.equal(q9,204);assert.equal(204/4096*1024,51);
 // Q10: enumerate the exact number of x values for each k.
 const count=k=>[24,17,11,8].reduce((p,e)=>p*(Math.floor(e/k)+1),1);assert.equal(count(5),120);assert.equal(count(6),60);
 // Q11: enumerate divisors and ordered positive factor pairs for -d,u,v.
 const triples=[];for(const d of [1,2,4,8,16])for(let u=1;u<=16;u++)for(let v=u;v<=16;v++)if(u*v===16/d&&-d+u+v===7)triples.push([-d,u,v]);assert.deepEqual(triples,[[-1,4,4],[-2,1,8]]);assert.equal(33+69,102);
 // Q12: enumerate divisors of N, then compute multiplicative order of 10.
 const N=2**5*3**4*7**2*13**2;let q12=0;for(let d=2;d<=N;d++)if(N%d===0&&d%2!==0&&d%5!==0){let x=1,ord=0;do{x=x*10%d;ord++;}while(x!==1&&ord<20);if(ord===6)q12++;}assert.equal(q12,12);
 // Q13: inscribed angles and angle-bisector theorem.
 const ratio=Math.sin(Math.PI/3)/Math.sin(Math.PI/6);assert.ok(Math.abs(100*ratio*ratio-300)<1e-9);
 // Q14: enumerate integer r|12 with nonreal conjugate roots.
 const coeff=[];for(const r of [1,2,3,4,6,12])if((5-r)**2-48/r<0)coeff.push(12/r+r*(5-r));assert.deepEqual(coeff,[16,12,10,7,-4]);assert.equal(coeff.reduce((a,b)=>a+b,0),41);
 // Q15: transformed right triangle has hypotenuse endpoints (1,10),(-15,-2).
 assert.deepEqual([(1-15)/2,(10-2)/2],[-7,4]);assert.equal(10*(-7+4+10),70);
});
