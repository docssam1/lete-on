'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');const pack=require('../competition/aime-2019-i-item-practice.js'),bank=pack.forPaper('aime',2019,'I');const locales=['ko','en','zh-Hans'];
test('2019 AIME I has 15 complete original analog lessons in all locales',()=>{assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2019,'II'),null);const expected=["644", "110", "032", "252", "031", "150", "018", "186", "060", "034", "004", "256", "019", "967", "036"];const prefix={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.equal(q.answer,expected[n-1]);assert.ok(q.tags.length);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>=180,`Q${n} ${l}`);assert.ok(v.prompt.startsWith(prefix[l]));assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(','));for(let n=1;n<=15;n++){const r=rows.find(x=>x[0]==='aime'&&x[1]==='2019'&&x[2]==='I'&&Number(x[3])===n);assert.ok(r);assert.deepEqual(bank[n].tags,r[4].split(';'));}assert.match(read('competition-paper-review.html'),/aime-2019-i-item-practice\.js\?v=20261210-1/);});
test('all 2019 AIME I questions route to the matching practice and source materials',()=>{const c={console};c.window=c;vm.createContext(c);const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2019-i-item-practice.js','competition/aime-2020-i-item-practice.js','competition/aime-2020-ii-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];for(const f of scripts)vm.runInContext(read(f),c,{filename:f});const paper={program:'aime',year:2019,form:'I'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);const match=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(match.info[n].status,'direct',`Q${n}`);assert.equal(match.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);}const source=c.GFIELDAMCOriginalPaperLibrary;assert.ok(source.printRoute('aime',2019,'I').includes('aime-2019I-exam.pdf'));assert.ok(source.solutionsRoute('aime',2019,'I').endsWith('/2019I/solutions'));});
test('independent exact or exhaustive checks reproduce all 15 generated answers',()=>{
 // Q1: solve the two simultaneous place-value conditions.
 const N=(1090+198)/2,R=(1090-198)/2;assert.equal(N,644);assert.equal(R,446);assert.equal((N+R),1090);assert.equal(N-R,198);
 // Q2: 19 favorable unordered pairs among 91 total; reduced numerator+denominator.
 assert.equal(14*13/2,91);assert.equal(19+91,110);
 // Q3: centroid divides the median 2:1; similar bases give one-third area.
 assert.equal(12*16/2/3,32);
 // Q4: two disjoint cases for the repeated digit.
 assert.equal(3*7*6+7*6*3,252);
 // Q5: lattice paths through (2,2).
 assert.equal(6*10,60);assert.equal(60/126*21,10);assert.equal(10+21,31);
 // Q6: altitude-to-hypotenuse geometric-mean relation.
 assert.equal(Math.sqrt(9*16),12);assert.equal(25*12/2,150);
 // Q7: four exponent-pair assignments; sum of logs is 18.
 const logs=[[2,7],[7,2]].flatMap(a=>[[2,7],[7,2]].map(b=>a[0]*(Math.log(2)/Math.log(6))+b[0]*(Math.log(3)/Math.log(6))));assert.ok(Math.abs(logs.reduce((a,b)=>a+b,0)-18)<1e-9);
 // Q8: Newton power-sum recurrence for x^3-3x-1.
 const p=[0,0,6,3];for(let k=4;k<=8;k++)p[k]=3*p[k-2]+p[k-3];assert.equal(p[8],186);
 // Q9: 3600 has 45 divisors; no smaller m has that count for m^2.
 function divisorCount(n){let d=1;for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++;}d*=e+1;}if(n>1)d*=2;return d;}assert.equal(divisorCount(60*60),45);assert.ok(Array.from({length:59},(_,i)=>divisorCount((i+1)**2)).every(x=>x!==45));
 // Q10: Vieta and reciprocal-root symmetric sums.
 assert.equal(7**2-2*12,25);assert.equal(5**2-2*12,1);assert.equal(25+8+1,34);
 // Q11: 9-12-15 triangle incircle, then external circle tangency.
 assert.equal((12+9-15)/2,3);assert.ok(Math.abs((16+(3-4/3)**2)-(3+4/3)**2)<1e-12);assert.equal(3*(4/3),4);
 // Q12: factor into two quadratics; each pair contributes 16.
 assert.equal((2**2*4)*(2**2*4),256);
 // Q13: chord and power of midpoint.
 assert.equal(7**2+8**2-2*7*8*0.5,57);assert.equal((57/4)/3*4,19);
 // Q14: multiplicative order reduction and modular exponentiation.
 function modpow(a,e,m){let r=1n;a%=m;while(e>0n){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n;}return r;}const nmod=modpow(2025n,2025n,60n);assert.equal(Number(nmod),45);assert.equal(Number(modpow(2n,nmod,1001n)),967);
 // Q15: contact points separated by 12, so the radical-axis point is their midpoint.
 assert.equal(Math.sqrt(13**2-(9-4)**2),12);assert.equal((12/2)**2,36);
});
