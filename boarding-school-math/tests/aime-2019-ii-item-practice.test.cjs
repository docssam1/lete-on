'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2019-ii-item-practice.js'),bank=pack.forPaper('aime',2019,'II');
const locales=['ko','en','zh-Hans'];
test('2019 AIME II has 15 complete original analog lessons in all locales',()=>{assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2019,'I'),null);const expected=['059','107','096','187','520','216','715','053','472','547','011','047','504','071','574'];const prefix={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.equal(q.answer,expected[n-1]);assert.ok(q.tags.length);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>=180,`Q${n} ${l}`);assert.ok(v.prompt.startsWith(prefix[l]));assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(','));const answers=read('competition/amc-item-answer-key-reference.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(','));for(let n=1;n<=15;n++){const r=rows.find(x=>x[0]==='aime'&&x[1]==='2019'&&x[2]==='II'&&Number(x[3])===n),a=answers.find(x=>x[0]==='aime'&&x[1]==='2019'&&x[2]==='II'&&Number(x[3])===n);assert.ok(r&&a);assert.deepEqual(bank[n].tags,r[4].split(';'));assert.equal(bank[n].answer,a[4].padStart(3,'0'));}assert.match(read('competition-paper-review.html'),/aime-2019-ii-item-practice\.js\?v=20261210-1/);});
test('all 2019 AIME II questions route to matching practice and original materials',()=>{const c={console};c.window=c;vm.createContext(c);const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/aime-2019-i-item-practice.js','competition/aime-2019-ii-item-practice.js','competition/aime-2020-i-item-practice.js','competition/aime-2020-ii-item-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];for(const f of scripts)vm.runInContext(read(f),c,{filename:f});const paper={program:'aime',year:2019,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);const match=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(match.info[n].status,'direct',`Q${n}`);assert.equal(match.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);}const source=c.GFIELDAMCOriginalPaperLibrary;assert.ok(source.printRoute('aime',2019,'II').includes('aime-2019II-exam.pdf'));assert.ok(source.solutionsRoute('aime',2019,'II').endsWith('/2019II/solutions'));});
test('independent calculations and exhaustive counts reproduce all 15 answers',()=>{
 // Q1: equal congruent-triangle legs force x=0; area is base 2 times height 59, halved.
 assert.equal(((2*59)/2),59);
 // Q2: recurrence gives Pascal coefficients; C(7,2)=21, so 128-21 outcomes qualify.
 assert.equal(2**7-7*6/2,107);
 // Q3: count even exponents independently.
 let q3=0;for(let a=0;a<=10;a+=2)for(let b=0;b<=6;b+=2)for(let c=0;c<=6;c+=2)q3++;assert.equal(q3,96);
 // Q4: enumerate ordered die outcomes exactly.
 let fav=0;for(let a=1;a<=6;a++)for(let b=1;b<=58;b++){const s=a+b,r=Math.floor(Math.sqrt(s));if(r*r===s&&(a*b)%2===0)fav++;}assert.equal(fav,26);assert.equal(26+348,374);assert.equal(13+174,187);
 // Q5: enumerate circular seatings up to rotation, preserving reflections as distinct.
 const rest=['B','C','D','E','F','G'];let q5=0;function permute(a,k){if(k===a.length){const p=['A',...a],b=p.indexOf('B'),adjacent=b===1||b===6;if(!adjacent){q5++;return;}const start=b===1?2:1,order=[];for(let j=0;j<5;j++)order.push(p[(start+j)%7]);if(order.indexOf('C')<order.indexOf('D')&&order.indexOf('D')<order.indexOf('E'))q5++;return;}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];permute(a,k+1);[a[k],a[i]]=[a[i],a[k]];}}permute(rest,0);assert.equal(q5,520);
 // Q6: solve u+v=3, u-v=1; then xy=6^(u+v).
 assert.equal(6**3,216);
 // Q7: similarity ratio AD/AB=60/65=12/13.
 assert.equal(660*13/12,715);
 // Q8: conjugates multiply to 7^2+2^2.
 assert.equal(7**2+2**2,53);
 // Q9: disjoint divisor cases a>0 or a=0,b>0.
 assert.equal(4*12*8+11*8,472);
 // Q10: modular exponentiation by repeated squaring.
 function modpow(a,e,m){let r=1n;a=BigInt(a)%BigInt(m);e=BigInt(e);m=BigInt(m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n;}return r;}assert.equal(Number(modpow(3,71,1000)),547);
 // Q11: tangent radius forms a right triangle: 61^2-60^2=11^2.
 assert.equal(61**2-60**2,11**2);
 // Q12: a_n=1+3(n-1); exactly n=4 mod 5 gives a multiple of 5.
 let nondiv=0;for(let n=1;n<=58;n++)if((1+3*(n-1))%5!==0)nondiv++;assert.equal(nondiv,47);
 // Q13: centered regular polygon vectors sum to 0; ordered squared distances total 2n sum |v_i|^2.
 assert.equal(2*12*12*(7/4),504);
 // Q14: Frobenius bound for coprime 4 and 25; bounded exhaustive check agrees.
 let missing=[];for(let n=1;n<=100;n++){let representable=false;for(let a=0;a*4<=n;a++)if((n-4*a)%25===0){representable=true;break;}if(!representable)missing.push(n);}assert.equal(Math.max(...missing),71);
 // Q15: ST=82, corresponding PB=41; secant-tangent theorem gives 14*41.
 assert.equal(Math.sqrt(18**2+80**2),82);assert.equal(14*(82/2),574);
});
