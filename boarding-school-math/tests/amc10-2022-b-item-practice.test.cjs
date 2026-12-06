'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2022-b-item-practice.js'),bank=pack.forPaper('amc10',2022,'B'),locales=['ko','en','zh-Hans'];
const answers=['12','120','1125','33','38','10','203','40','879','23','57','5/8','13','14','1770','192','56','9','20','120','29','170','31/72','33','169'];
test('2022 AMC 10B has 25 item-specific exercises in Korean, English and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc10',2022,'C'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.equal(q.answer,answers[n-1]);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.length>100);assert.match(v.working,/단계|Step \d|第\d步/);}}
 const lines=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).slice(1);const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc10'&&r[1]==='2022'&&r[2]==='B').map(r=>[+r[3],r[4].split(';')]));for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} source concepts`);
 for(const l of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[l].prompt)).size,25,`${l} prompts distinct`);
 for(let n=1;n<=25;n++)for(const field of ['prompt','hint','working']){const v=bank[n].version;assert.match(v.ko[field],/[가-힣]/);assert.doesNotMatch(v.ko[field],/[一-鿿]/,`Korean Q${n} ${field}`);assert.doesNotMatch(v.en[field],/[가-힣]/,`English Q${n} ${field}`);assert.match(v['zh-Hans'][field],/[一-鿿]/);assert.doesNotMatch(v['zh-Hans'][field],/[가-힣]/,`Chinese Q${n} ${field}`);}
});
test('2022 AMC 10B generated answers pass independent arithmetic and finite-case checks',()=>{
 // Q1 absolute-value equation has roots 2 and 10.
 assert.equal(Math.abs(2-6)+3,7);assert.equal(Math.abs(10-6)+3,7);assert.equal(2+10,12);
 // Q2 rhombus diagonal halves are 5 and 12.
 assert.equal(10*2*12/2,120);
 // Q3 alternating parity patterns for a four-digit integer.
 assert.equal(5**4+4*5**3,1125);
 // Q4 arithmetic-series distance.
 assert.equal(10*(1.5+5.1)/2,33);
 // Q5 rationalized conjugate and difference of squares.
 assert.ok(Math.abs((Math.sqrt(10)+3)**2+(Math.sqrt(10)-3)**2-38)<1e-10);
 // Q6 factorization, Q7 Vieta factor pairs, Q8 inclusion-exclusion.
 assert.equal((2-3)*(2-7),5);assert.equal((8-3)*(8-7),5);assert.equal([13,24,33,40,45,48].reduce((a,b)=>a+b),203);assert.equal(25+20-5,40);
 // Q9 telescopes to 9!−1; Q10 max list can be 8,8,10,11,23.
 assert.equal((362880-1)%1000,879);assert.equal((8+8+10+11+23)/5,12);
 // Q11 liars are numbers 7–12; Q12 count all ordered die outcomes.
 assert.equal([7,8,9,10,11,12].reduce((a,b)=>a+b),57);let good=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++)if((a*b*c)%4===0)good++;assert.equal(good,135);assert.equal(`${good/216}`,'0.625');
 // Q13 factorization, Q14 max independent picks on doubling chains, Q15 arithmetic-series sum.
 assert.equal(12**3+13**3,25*157);assert.equal(3+2+2+1+1+1+1+1+1+1,14);assert.equal(30*(2+29*4)/2,1770);
 // Q16 four triangle areas; Q17 enumerate n modulo 36 across 1..100.
 assert.equal(27+75+45+45,192);let divisible=[];for(let n=1;n<=100;n++)if((n**4-n**2)%36===0)divisible.push(n);assert.equal(divisible.length,56);
 // Q18 inclusion equations give exactly two club memberships = 9.
 assert.equal(20+18+14-22-5-9,16);assert.equal(22+9+4,35);assert.equal(22+2*9+3*4,52);
 // Q19 count paths that do not return to zero, and Q20 cyclic angle chase.
 let paths=0;for(let mask=0;mask<64;mask++){let x=0,ok=true;for(let i=0;i<6;i++){x+=(mask>>i&1)?1:-1;if(x===0)ok=false;}if(ok)paths++;}assert.equal(paths,20);assert.equal((160+80)/2,120);
 // Q21 interpolation checks all values and P(3).
 const P=x=>x**3-x**2+3*x+2;assert.equal(P(1),5);assert.equal(P(-1),-3);assert.equal(P(2),12);assert.equal(P(3),29);
 // Q22 tangent circle radii are 13 and 1 after excluding a duplicate radius-7 circle.
 assert.deepEqual([13,1].map(r=>r*r).sort((a,b)=>a-b),[1,169]);assert.equal(1+169,170);
 // Q23 probability is (60·10−10²/2 + 60·20−20²/2)/60².
 assert.equal((550+1000)/3600,31/72);
 // Q24 upper bound and construction costs show attainability.
 assert.equal(3*11,33);const c={1:100,2:100,3:7,4:26,5:11},dp=[0];for(let n=1;n<=15;n++)dp[n]=Math.min(...Object.keys(c).map(k=>n>=+k?dp[n-k]+c[k]:Infinity));assert.equal(dp[3],7);assert.equal(dp[5],11);assert.equal(dp[15],33);
 // Q25 CRT: n≡6 mod 12, positive n≤2026.
 assert.equal(Array.from({length:2026},(_,i)=>i+1).filter(n=>n%3===0&&n%4===2).length,169);
});
test('paper study and tutor matcher route every 2022 AMC 10B question to the authored exercise',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2022-a-item-practice.js','competition/amc10-2022-b-item-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc12-2023-a-item-practice.js','competition/amc12-2023-b-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc10',year:2022,form:'B'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}
});
test('review page registers the 2022 AMC 10B exercise pack',()=>assert.match(read('competition-paper-review.html'),/amc10-2022-b-item-practice\.js/));
