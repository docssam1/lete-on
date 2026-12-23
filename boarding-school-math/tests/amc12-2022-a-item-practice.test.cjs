'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc12-2022-a-item-practice.js'),bank=pack.forPaper('amc12',2022,'A'),locales=['ko','en','zh-Hans'];
const answers=['47/14','7','180','120','33','8','28','2','26','108','9','7','60','98','105','1189','8','61','80','98','64/21','28','1176','1320','18'];
test('2022 AMC 12A has 25 original analogous exercises in Korean, English and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc12',2022,'B'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.equal(q.answer,answers[n-1]);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>70);}}
 const lines=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1);const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc12'&&r[1]==='2022'&&r[2]==='A').map(r=>[+r[3],r[4].split(';')]));for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} concepts`);
 for(let n=1;n<=25;n++)for(const field of ['prompt','hint','working']){const v=bank[n].version;assert.match(v.ko[field],/[가-힣]/);assert.doesNotMatch(v.ko[field],/[\u4e00-\u9fff]/,`Korean Q${n} ${field}`);assert.doesNotMatch(v.en[field],/[가-힣]/,`English Q${n} ${field}`);assert.match(v['zh-Hans'][field],/[\u4e00-\u9fff]/);assert.doesNotMatch(v['zh-Hans'][field],/[가-힣]/,`Chinese Q${n} ${field}`);}
});
test('2022 AMC 12A generated answers and constructions pass independent math checks',()=>{
 assert.ok(Math.abs((3+1/(2+1/(1+1/4)))-47/14)<1e-12);
 assert.equal(3*4-10,2);assert.equal(3*4+2*3,18);assert.equal(8-4,4);
 assert.equal(12*12*15*12/(8*18),180);assert.equal(12*360/36,120);assert.deepEqual([[18,4],[11,8],[4,12]].map(([x,y])=>4*x+7*y),[100,100,100]);assert.equal(18+11+4,33);
 let triples=0;for(let a=1;a<=9;a++)for(let b=a+1;b<=9;b++)for(let c=b+1;c<=9;c++)if(a+b+c===15)triples++;assert.equal(triples,8);
 assert.equal(2*2+3*4*2,28);
 assert.equal(32/4**2,2);
 assert.equal(26,5+6+7+8);
 let q10=0;function p10(a,l=0){if(l===a.length){if(a[0]===1)return;for(let i=1;i<a.length;i++)if(a[i]%2&&a[i-1]%2)return;q10++;return;}for(let i=l;i<a.length;i++){[a[i],a[l]]=[a[l],a[i]];p10(a,l+1);[a[i],a[l]]=[a[l],a[i]];}}p10([1,2,3,4,5,6]);assert.equal(q10,108);
 assert.equal(3**(-1)*3**3,9);assert.equal(Math.sqrt(9+4+36),7);assert.equal(10*12/2,60);
 assert.equal(8**3-3*15*8,152);assert.equal(Math.sqrt(64-60)*(64-15),98);
 assert.equal((495-15**3+3*15*71)/3,105);
 let seq=[1,8];for(let k=2;k<5;k++)seq[k]=6*seq[k-1]-seq[k-2]+2;assert.deepEqual(seq,[1,8,49,288,1681]);assert.equal(1681*1682/2,1189**2);
 assert.equal(5+2+1,8);
 let q18=0;for(let m=0;m<3**5;m++){let a=m,x=3,y=1;for(let i=0;i<5;i++){const f=a%3;a=Math.floor(a/3);if(f===0)x=-x;else if(f===1)y=-y;else [x,y]=[y,x];}if(x===1&&y===3)q18++;}assert.equal(q18,61);
 const match=n=>n<=1?1:n===2?2:match(n-1)+match(n-2);assert.equal(match(11)-match(5)**2,80);
 assert.equal(7**2+7**2,98);assert.equal(6*32/63,64/21);assert.equal(4*7,28);
 const n23=15119;assert.equal(n23%13,0);assert.equal((n23+1)%2520,0);assert.equal(13*1163,n23);for(let d=2;d*d<=1163;d++)assert.notEqual(1163%d,0);assert.equal(13+1163,1176);
 let q24=0;function perm(a,l=0){if(l===a.length){const c=a.indexOf('C');if(c===0||c===6||Math.abs(a.indexOf('A')-a.indexOf('B'))===1||a.indexOf('D')>a.indexOf('E'))return;q24++;return;}for(let i=l;i<a.length;i++){[a[i],a[l]]=[a[l],a[i]];perm(a,l+1);[a[i],a[l]]=[a[l],a[i]];}}perm('ABCDEFG'.split(''));assert.equal(q24,1320);
 let q25=0;const gcd=(a,b)=>b?gcd(b,a%b):a;for(const v of [1,3,5,15])for(let u=1;u*v<=30;u++)if(30%(u*v)===0&&gcd(u,v)===1)q25++;assert.equal(q25,18);
});
test('the answer checker accepts every authored answer and the tutor routes all 25 items',()=>{
 const c={console};c.window=c;vm.createContext(c);for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2022-a-item-practice.js','competition/amc10-2022-b-item-practice.js','competition/amc12-2022-a-item-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc12-2023-a-item-practice.js','competition/amc12-2023-b-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc12',year:2022,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);for(let n=1;n<=25;n++){assert.equal(c.GFIELDPaperReviewStudy.accepts(bank[n].answer,bank[n].answer),true,`Q${n} answer format`);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);}
});
test('review page registers the 2022 AMC 12A exercise pack',()=>assert.match(read('competition-paper-review.html'),/amc12-2022-a-item-practice\.js/));
