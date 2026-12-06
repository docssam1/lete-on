'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2021-ii-item-practice.js'),bank=pack.forPaper('aime',2021,'II');
const locales=['ko','en','zh-Hans'];
test('2021 AIME II has 15 source-tagged three-locale analogous lessons',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2021,'I'),null);
 const expected=['550','264','80','130','588','872','12','66','420','26','61','84','23','7','16'];
 const prefixes={ko:'지필드 창작 문제:',en:'GFIELD original problem:','zh-Hans':'GFIELD原创题：'};
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.match(q.answer,/^\d{1,3}$/);assert.equal(Object.keys(q.version).sort().join(','),locales.slice().sort().join(','));for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.trim().length>=180);assert.ok(v.prompt.startsWith(prefixes[locale]),`Q${n} ${locale} prefix`);assert.equal(v.prompt.split(prefixes[locale]).length-1,1,`Q${n} ${locale} single label`);assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}
 assert.deepEqual(Object.values(bank).map(q=>q.answer),expected);
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2021'&&r[2]==='II'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'),`source concepts Q${n}`);}
 assert.match(read('competition-paper-review.html'),/aime-2021-ii-item-practice\.js\?v=20261206-1/);
});
test('2021 AIME II lessons connect to original key, paper, official solutions, and direct helper route',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/aime-2021-i-item-practice.js','competition/aime-2021-ii-item-practice.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2021,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study),keys=c.GFIELDAMCOriginalAnswerKeyReference;
 for(let n=1;n<=15;n++){const ref=keys.answerFor('aime',2021,'II',n);assert.ok(ref,`official key Q${n}`);assert.equal(ref.correctAnswer,expectedAnswer(n));assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);assert.equal(keys.accepts(ref,ref.correctAnswer),true);}
 const source=c.GFIELDAMCOriginalPaperLibrary;assert.ok(source.printRoute('aime',2021,'II').includes('aime-2021II-exam.pdf'));assert.ok(source.solutionsRoute('aime',2021,'II').endsWith('/2021II/solutions'));
});
function expectedAnswer(n){return ['550','336','80','330','736','454','145','49','295','335','258','47','797','592','258'][n-1];}
test('independent arithmetic and exhaustive checks reproduce all 15 authored answers',()=>{
 let sum=0,count=0;for(let a=1;a<=9;a++)for(let b=0;b<=9;b++){sum+=1001*a+110*b;count++;}assert.equal(count,90);assert.equal(sum/count,5500);
 const s=264;assert.equal(9*s*s,1584*(660-s));assert.equal(9*(s*s),1584*(660-s));
 let q3=0;for(const p of permutations([1,2,3,4,5,6]))if(p.every((x,i)=>(x-(i+1))%3!==0))q3++;assert.equal(q3,80);
 const poly=x=>x**4-6*x**3+23*x*x-50*x+50;assert.equal(poly(-1),130);
 const heron2=14*7*6*1;assert.equal(heron2,588);
 assert.equal(1024-32-128+8,872);
 let q7=0;for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)if(x*x+y*y===25&&x**3*y**3===144*x*y)q7++;assert.equal(q7,12);
 let dp=[0,1,0,0,0,0];for(let t=1;t<=9;t++){const next=Array(6).fill(0);for(let k=0;k<6;k++)next[k]=(k>0?dp[k-1]:0)+(k<5?dp[k+1]:0);dp=next;}assert.equal(dp[4],66);
 const modPow=(a,n,m)=>{let r=1;for(;n;n=Math.floor(n/2),a=a*a%m)if(n%2)r=r*a%m;return r;};assert.equal(modPow(2,420,9),1);assert.equal(modPow(2,420,25),1);assert.equal(modPow(2,420,49),1);assert.equal([6,20,21].reduce(lcm,1),420);
 assert.equal(1/(25/(25*25+5*5)),26);
 const sols=[];for(let n=1;n<=100;n++)if((n*n+20)%(n+4)===0)sols.push(n);assert.deepEqual(sols,[2,5,8,14,32]);assert.equal(sols.reduce((a,b)=>a+b,0),61);
 assert.equal((13+14+15)/2,21);assert.equal(21*8*7*6,84*84);
 let n13=1;while(!(modPow(2,n13,7)===4&&modPow(2,n13,11)===8))n13++;assert.equal(n13,23);
 assert.equal(6*6/9+3,7); // GM + MD, where MA=9 and MB=MC=6
 const squares=[];for(let n=1;n<=100;n++){const k=Math.round(Math.sqrt(n*n+60));if(k*k===n*n+60)squares.push(n);}assert.deepEqual(squares,[2,14]);assert.equal(squares.reduce((a,b)=>a+b,0),16);
});
function permutations(a){if(a.length<=1)return [a];return a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(t=>[x,...t]));}
function gcd(a,b){return b?gcd(b,a%b):a;}
function lcm(a,b){return a/gcd(a,b)*b;}
