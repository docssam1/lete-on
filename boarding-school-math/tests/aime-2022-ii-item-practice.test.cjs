'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/aime-2022-ii-item-practice.js'),bank=pack.forPaper('aime',2022,'II');
const locales=['ko','en','zh-Hans'];
test('2022 AIME II has 15 item-specific practice problems with consistent three-locale content',()=>{
 assert.equal(Object.keys(bank).length,15);assert.equal(pack.forPaper('aime',2022,'I'),null);
 const expected=['197','137','378','70','158','663','300','137','176','819','270','26','415','12','156'];
 const prefixes={ko:'지필드 창작 문제:',en:'GFIELD original problem:', 'zh-Hans':'GFIELD原创题：'};
 for(let n=1;n<=15;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.trim().length>=180);assert.equal(v.prompt.startsWith(prefixes[locale]),n!==15,`Q${n} ${locale} prompt label`);assert.doesNotMatch(v.prompt+v.hint+v.working,/÷|\\frac/);}}
 assert.deepEqual(Object.values(bank).map(q=>q.answer),expected);
 const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
 for(let n=1;n<=15;n++){const row=rows.find(r=>r[0]==='aime'&&r[1]==='2022'&&r[2]==='II'&&Number(r[3])===n);assert.ok(row,`inventory Q${n}`);assert.deepEqual(bank[n].tags,row[4].split(';'),`source concepts Q${n}`);}
 assert.match(read('competition-paper-review.html'),/aime-2022-ii-item-practice\.js\?v=20261212-1/);
});
test('2022 AIME II original solutions and every authored item route to the question helper',()=>{
 const c={console};c.window=c;vm.createContext(c);
 const scripts=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/aime-2024-i-item-practice.js','competition/aime-2024-ii-item-practice.js','competition/aime-2023-i-item-practice.js','competition/aime-2023-ii-item-practice.js','competition/aime-2022-i-item-practice.js','competition/aime-2022-ii-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'];
 for(const f of scripts)vm.runInContext(read(f),c,{filename:f});
 const paper={program:'aime',year:2022,form:'II'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,15);
 const solutions=c.GFIELDPaperReviewStudy.solutionPackFor(paper);assert.equal(solutions.items.length,15);assert.ok(solutions.items.every(x=>x.versions.ko&&x.versions.en&&x.versions['zh-Hans']));
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=15;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].answer,bank[n].answer);assert.equal(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer),true);}
});
test('independent exact or exhaustive checks reproduce all 15 answers',()=>{
 let bestA=0,bestB=1;for(let b=2;b<=150;b++)for(let a=1;a<b;a++)if(19*a<7*b&&a*bestB>bestA*b){bestA=a;bestB=b;}assert.equal(bestA+bestB,197);assert.equal(bestA,53);assert.equal(bestB,144);
 const weights=[[1,2],[1,1],[3,2],[3,1]];let den=0,num=0;for(let mask=0;mask<16;mask++){let w=1,k=0;for(let i=0;i<4;i++){w*=weights[i][(mask>>i)&1];k+=(mask>>i)&1;}if(k>=2){den+=w;if(mask&1)num+=w;}}assert.equal(num,62);assert.equal(den,75);
 const h=8,pyr=144*h/3,top=9*2/3;assert.equal(pyr-top,378);
 const S=190*11/19,u=2*S/11,v=3*S/11,w=6*S/11;assert.equal(2*w-u-v,70);
 const prime=n=>n>=2&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(d=>n%d===0);let sum=0;for(let d=1;d<=120;d++)if(120%d===0){const e=120/d;if(d<e){const p=d+e,q=e-d;if(prime(p)&&prime(q))sum+=p+q;}}assert.equal(sum,158);
 const tri=[1,3,6,10,15,21,28,36,45,55],f=x=>tri.reduce((s,t)=>s+Math.abs(x-t),0);let mn=Math.min(...Array.from({length:100},(_,i)=>f(i-20)));assert.equal(mn,150);let xs=[];for(let x=-20;x<=100;x++)if(f(x)<=mn+50)xs.push(x);assert.equal(xs.reduce((a,b)=>a+b,0),663);
 assert.equal(192*5/3-12*5/3,300);
 assert.equal(Array.from({length:999},(_,i)=>i+2).filter(n=>((n+1)>>1)*((n)>>1)%36===0).length,137);
 let intersections=0;for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)for(let c0=b+1;c0<10;c0++)for(let d=c0+1;d<10;d++){if(![2,8].includes(c0-a)&&![2,8].includes(d-b))intersections++;}assert.equal(intersections,150);assert.equal(26+intersections,176);
 assert.equal(Array.from({length:76},(_,n)=>2**n.toString(2).replace(/0/g,'').length).reduce((a,b)=>a+b,0),819);
 const reflect=x=>[4*x/5,3*x/5];const A=[30,0],P=[30,10],Ap=reflect(30),Bp=reflect(10),B=[10,0],poly=[A,P,Ap,Bp,B];let twice=0;for(let i=0;i<poly.length;i++){const [x,y]=poly[i],[xx,yy]=poly[(i+1)%poly.length];twice+=x*yy-xx*y;}assert.equal(Math.abs(twice)/2,270);
 assert.equal(20+(9.6-3.6),26);
 let count=0;for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(let c0=0;c0<=9;c0++){const d=24-a-b-c0;if(d>=0&&d<=9)count++;}assert.equal(count,415);
 let min=Infinity;for(let a=1;a<=98;a++)for(let b=1;b<=99-a;b++){const c0=100-a-b;if(c0>=1)min=Math.min(min,Math.ceil(a/4)+Math.ceil(b/6)+Math.ceil(c0/9));}assert.equal(min,12);
 const vertices=[[5,12],[13,12],[18,0],[0,0]];
 const doubleArea=vertices.reduce((sum,[x,y],i)=>{
   const [a,b]=vertices[(i+1)%vertices.length];
   return sum+x*b-y*a;
 },0);
 assert.equal(Math.abs(doubleArea)/2,156);
 assert.equal((18-5)**2+12**2,313);
 assert.equal(313-8*18,13**2);
});
test('lesson renderer stacks the authored fractions rather than leaving division marks',()=>{
 function element(tagName){return {tagName,className:'',attributes:{},children:[],textContent:'',append(...xs){this.children.push(...xs)},setAttribute(k,v){this.attributes[k]=v}};}
 const document={createElement:element,createTextNode:text=>({textContent:text,nodeType:3})},window={};vm.runInNewContext(read('shared/math-inline.js'),{document,window});let fractions=0;
 for(const q of Object.values(bank))for(const locale of locales){const v=q.version[locale];for(const text of [v.prompt,v.hint,v.working]){const target=element('p');window.GFIELDMathText.append(target,text);fractions+=target.children.filter(x=>x.className==='math-fraction').length;}}
 assert.ok(fractions>40,`fraction renderer stacked ${fractions} fractions`);
});
