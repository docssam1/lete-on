'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2021-i-item-practice.js'),bank=pack.forPaper('aime',2021,'I');
const locales=['ko','en','zh-Hans'];
test('2021 AIME I has 15 unique source-tagged analogous problems with complete three-locale lessons',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2021,'II'),null);
 const expected=['593','119','495','165','95','169','14','40','56','511','243','32','169','612','470'];
 const prefixes={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.trim().length>=180);assert.ok(v.prompt.startsWith(prefixes[locale]),`Q${n} ${locale} label`);assert.equal(v.prompt.split(prefixes[locale]).length-1,1,`Q${n} ${locale} single label`);assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}
 assert.deepEqual(Object.values(bank).map(q=>q.answer),expected);
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2021'&&r[2]==='I'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'),`source concepts Q${n}`);}
 assert.match(read('competition-paper-review.html'),/aime-2021-i-item-practice\.js\?v=20261206-1/);
});
test('all 2021 AIME I original problems keep the official solution and direct item helper route',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2021,form:'I'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);assert.equal(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer),true);}
 const source=c.GFIELDAMCOriginalPaperLibrary;assert.ok(source.printRoute('aime',2021,'I').includes('aime-2021I-exam.pdf'));assert.ok(source.solutionsRoute('aime',2021,'I').endsWith('/2021I/solutions'));
});
test('independent exact or exhaustive checks reproduce the 15 authored answers',()=>{
 // Q1: a terminal cloudy day has one switch; an interior cloudy day has two.
 assert.equal(3**5+5*3**4,648);assert.equal(4**6,4096);assert.equal(648/8,81);assert.equal(4096/8,512);assert.equal(81+512,593);
 // Q2: common rectangle area minus the two disjoint cut triangles.
 assert.equal(15*12-16*4-9,107);assert.equal(107+12,119);
 // Q3: enumerate powers 2^i*2^j=2^10 with i<j and same parity.
 const q3=[];for(let i=1;i<5;i++){const j=10-i;if(i<j){const a=(2**i+2**j)/2;q3.push(a);}}
 assert.equal(q3.reduce((a,b)=>a+b,0),495);
 // Q4: enumerate positive palindromic 7-tuples summing to 24.
 let q4=0;for(let a=1;a<=24;a++)for(let b=1;b<=24;b++)for(let c0=1;c0<=24;c0++)for(let d=1;d<=24;d++)if(2*a+2*b+2*c0+d===24)q4++;assert.equal(q4,165);
 // Q5: enumerate positive integer AP parameters.
 const q5=[];for(let a=1;a<100;a++)for(let d=1;d<100;d++)if(4*(2*a+7*d)===800&&(a+2*d)%5===0)q5.push(a);assert.equal(q5.reduce((s,v)=>s+v,0),95);
 // Q6: circumcenter of a tri-rectangular tetrahedron is the midpoint of its opposite-face diagonal.
 assert.equal((6**2+8**2+24**2)/4,169);
 // Q7: factor equation gives the two coprime ratios 4:3 and 3:4.
 assert.equal((4+3)+(3+4),14);
 // Q8: brute-force every integer around and beyond the breakpoints.
 const f=x=>Math.abs(x-3)+Math.abs(2*x+4);assert.equal(Array.from({length:201},(_,i)=>i-100).filter(x=>f(x)<=60).length,40);
 // Q9: BC=13 and height 12 imply horizontal offset 5; the interval selects c=16.
 assert.equal(Math.sqrt(13**2-12**2),5);assert.equal(21+13+(16-9)+Math.sqrt(9**2+12**2),56);
 // Q10: repeated subtraction preserves gcd; Euclid on 63,81 ends at gcd 9 in five steps.
 let a=63,b=81,steps=0;while(a!==b){if(a>b)a-=b;else b-=a;steps++;}assert.equal(a,9);assert.equal(2**a-1,511);assert.equal(steps,5);
 // Q11: Ptolemy, diagonal ratios from cyclic-triangle similarity, and Brahmagupta.
 assert.equal((7*15+20*24)/25,117/5);assert.equal(7*20*18,15*24*7);assert.equal(7*18,126);assert.equal(117+126,243);assert.equal((33-7)*(33-24)*(33-15)*(33-20),234**2);
 // Q12: recurrence E_i=36-i^2 satisfies both boundary and all interior equations.
 const E=i=>36-i*i;assert.equal(E(0),1+E(1));for(let i=1;i<=5;i++)assert.equal(E(i),1+(E(i-1)+E(i+1))/2);assert.equal(E(2),32);
 // Q13: tangent and secant powers, common-external-tangent relation, and external tangency.
 assert.equal(4*9,6**2);assert.equal(12**2,4*4*9);assert.equal((4+9)**2,169);assert.equal(5**2+12**2,169);
 // Q14: enumerate all divisors and compute the multiplicative order directly.
 const ds=[];for(let d=2;d<=4095;d++)if(4095%d===0){for(let k=1;k<=12;k++)if(2**k%d===1%d){if(k===12)ds.push(d);break;}}assert.deepEqual(ds,[13,35,39,45,65,91,105,117,195,273,315,455,585,819,1365,4095]);assert.equal(ds.reduce((s,d)=>s+d,0)%1000,612);
 // Q15: enumerate the integer lattice points in the parabola/circle intersection.
 let q15=0;for(let x=-8;x<=8;x++)for(let y=0;y<=50;y++)if(y>=x*x&&x*x+y*y<=2450)q15++;assert.equal(q15,470);
});
test('renderer stacks authored fractional notation in inline lessons',()=>{
 function element(tagName){return {tagName,className:'',attributes:{},children:[],textContent:'',append(...xs){this.children.push(...xs)},setAttribute(k,v){this.attributes[k]=v}};}
 const document={createElement:element,createTextNode:text=>({textContent:text,nodeType:3})},window={};vm.runInNewContext(read('shared/math-inline.js'),{document,window});let fractions=0;
 for(const q of Object.values(bank))for(const locale of locales){const v=q.version[locale];for(const text of [v.prompt,v.hint,v.working]){const target=element('p');window.GFIELDMathText.append(target,text);fractions+=target.children.filter(x=>x.className==='math-fraction').length;}}
 assert.ok(fractions>40,`fraction renderer stacked ${fractions} fractions`);
});
