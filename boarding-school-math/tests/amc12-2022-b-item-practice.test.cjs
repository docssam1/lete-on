'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc12-2022-b-item-practice.js'),bank=pack.forPaper('amc12',2022,'B'),locales=['ko','en','zh-Hans'];
const answers=['49','120','6','97','-2','81','23/5','8','648/7','18750','64/21','1/12','294','7/4','180','33/16','1120','22','169/209','544','1312/81','87/128','6','3072','4/9'];
test('2022 AMC 12B has 25 original analogous exercises in Korean, English and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc12',2022,'A'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.equal(q.answer,answers[n-1]);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>70);}}
 const lines=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1);const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc12'&&r[1]==='2022'&&r[2]==='B').map(r=>[+r[3],r[4].split(';')]));for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} concepts`);
 for(let n=1;n<=25;n++)for(const field of ['prompt','hint','working']){const v=bank[n].version;assert.match(v.ko[field],/[가-힣]/);assert.doesNotMatch(v.ko[field],/[\u4e00-\u9fff]/,`Korean Q${n} ${field}`);assert.doesNotMatch(v.en[field],/[가-힣]/,`English Q${n} ${field}`);assert.match(v['zh-Hans'][field],/[\u4e00-\u9fff]/);assert.doesNotMatch(v['zh-Hans'][field],/[가-힣]/,`Chinese Q${n} ${field}`);}
});
test('2022 AMC 12B answers pass independent arithmetic, modular, probability and enumeration checks',()=>{
 assert.equal(Math.abs(3-7)+3*7,25);assert.equal(Math.abs(2+1)+2*(-1),1);assert.equal(Math.abs(25-1)+25,49);
 assert.equal(10*2*12/2,120);assert.equal((2-3)*(2-4),2);assert.equal((5-3)*(5-4),2);assert.equal([37,20,15,13,12].reduce((a,b)=>a+b),97);
 let x=-3,y=4;[x,y]=[-y,x];x+=6;y+=2;assert.equal(x*y,-2);
 assert.equal((500/6|0)-(99/6|0)+(500/15|0)-(99/15|0)-(500/30|0)+(99/30|0),81);
 assert.equal((2+3+4+7+7)/5,23/5);assert.equal(23/5,bank[7].answer==='23/5'?23/5:NaN);
 const divisors=[];for(let x=-15;x<=15;x++)for(let y=-15;y<=15;y++)if(x*x-y*y===45&&x*x+y*y<150)divisors.push([x,y]);assert.equal(divisors.length,8);
 const d=18-3*(36/7),xs=[36/7-d,36/7,36/7+d];assert.ok(Math.abs(xs.reduce((s,n)=>s+n*n,0)-648/7)<1e-10);
 assert.ok(Math.abs(5*5*10*(5*Math.sqrt(3))**2-18750)<1e-8);
 assert.equal(6*2**5/(2**6-1),64/21);
 assert.equal(6**4-3*5**4+3*4**4-3**4,108);assert.equal(108/6**4,1/12);
 const C=[15,8],D=[0,-20],poly=[[0,0],C,[21,0],D];let shoelace=0;for(let i=0;i<4;i++)shoelace+=poly[i][0]*poly[(i+1)%4][1]-poly[(i+1)%4][0]*poly[i][1];assert.equal(Math.abs(shoelace)/2,294);
 assert.equal((4/5+12/13)/(3/5+5/13),7/4);
 let multiples=[],pow=1;for(let n=1;n<=100;n++){pow=pow*3%1001;if(pow===1)multiples.push(n);}assert.deepEqual(multiples,[30,60,90]);assert.equal(multiples.reduce((a,b)=>a+b),180);
 const logRoots=[2,1/16];assert.equal(logRoots[0]+logRoots[1],33/16);
 let q17=0;for(let n=1000;n<=9999;n++){const s=String(n);if(n%4===0&&new Set(s).size===4)q17++;}assert.equal(q17,1120);
 const steps=n=>{let i=0;while(n!==1&&i<100){if(n%2===0)n/=2;else n+=(n%4===3)?1:-1;i++;}return i;};assert.equal(Array.from({length:100},(_,i)=>i+1).filter(n=>steps(n)===7).length,22);
 const u=[19,0],v=[22*169/209,22*Math.sqrt(1-(169/209)**2)];const dot=(v[0]/2-u[0])*(u[0]/2-v[0])+(v[1]/2-u[1])*(u[1]/2-v[1]);assert.ok(Math.abs(dot)<1e-8);
 const roots=[];for(let n=1;n<=273;n++)if((n*n+n+1)%273===0)roots.push(n);assert.deepEqual(roots,[16,100,172,256]);assert.equal(roots.reduce((a,b)=>a+b),544);
 const tangentCases=[[4/9,4/3],[4,-4]];for(const [r,x] of tangentCases){assert.ok(Math.abs(x*x-4*r)<1e-10);assert.ok(Math.abs((x-4)**2-16*r)<1e-10);}assert.ok(Math.abs(4**2+(4/9)**2-1312/81)<1e-12);
 assert.match(bank[22].version.ko.prompt,/네 개의 도착 시각은 모두 서로 독립/);assert.match(bank[22].version.en.prompt,/All four arrival times.*are mutually independent/);assert.match(bank[22].version['zh-Hans'].prompt,/四个到达时刻.*全部相互独立/);
 assert.equal((1-(60-15)**2/60**2),7/16);assert.equal(((1-(60-10)**2/60**2)+(1-(60-20)**2/60**2))/2,31/72);assert.equal(1-(1-7/16)*(1-31/72),87/128);
 let r23=0;for(let i=0;i<2026;i++)r23=(r23*5+Number('1234'[i%4]))%13;assert.equal(r23,6);
 assert.equal((15*2**14)/80,3072);
 const rt=3*Math.sqrt(3);const verts={A:[6,0],B:[3,rt],C:[-3,rt],D:[-6,0],E:[-3,-rt],F:[3,-rt]},mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];const quad=[mix(verts.A,verts.B,1/3),mix(verts.C,verts.D,.5),mix(verts.D,verts.E,1/3),mix(verts.F,verts.A,.5)];let ar=0;for(let i=0;i<4;i++)ar+=quad[i][0]*quad[(i+1)%4][1]-quad[(i+1)%4][0]*quad[i][1];assert.ok(Math.abs(Math.abs(ar)/2/(54*Math.sqrt(3))-4/9)<1e-12);
});
test('the answer checker accepts every authored answer and the tutor routes all 25 items',()=>{
 const c={console};c.window=c;vm.createContext(c);for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2022-a-item-practice.js','competition/amc10-2022-b-item-practice.js','competition/amc12-2022-a-item-practice.js','competition/amc12-2022-b-item-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc12-2023-a-item-practice.js','competition/amc12-2023-b-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc12',year:2022,form:'B'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);for(let n=1;n<=25;n++){assert.equal(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer),true,`Q${n} answer format`);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);}
});
test('review page registers the 2022 AMC 12B exercise pack',()=>assert.match(read('competition-paper-review.html'),/amc12-2022-b-item-practice\.js/));
