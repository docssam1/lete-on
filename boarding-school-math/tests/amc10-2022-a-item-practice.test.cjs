'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2022-a-item-practice.js'),bank=pack.forPaper('amc10',2022,'A'),locales=['ko','en','zh-Hans'];
test('2022 AMC 10A has 25 source-linked analogous exercises in Korean, English and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc10',2022,'B'),null);assert.equal(pack.forPaper('amc12',2022,'A'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}}
 const lines=fs.readFileSync(path.join(root,'competition/amc-item-concept-source-inventory.csv'),'utf8').trim().split(/\r?\n/).slice(1);const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};
 const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc10'&&r[1]==='2022'&&r[2]==='A').map(r=>[Number(r[3]),r[4].split(';')]));for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} source concepts`);
 for(const l of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[l].prompt)).size,25,`${l} prompts distinct`);
 for(let n=1;n<=25;n++){assert.match(bank[n].version.ko.prompt,/[가-힣]/,`Korean Q${n}`);assert.doesNotMatch(bank[n].version.en.prompt,/[가-힣]/,`English Q${n}`);assert.match(bank[n].version['zh-Hans'].prompt,/[\u4e00-\u9fff]/,`Chinese Q${n}`);}
 assert.deepEqual(Object.values(bank).map(q=>q.answer),["30","7","24","285","2","9","60","28","84","32","4","31","13","12","18","24","9","179","1","4","12","247","73","16","48"]);
 assert.match(bank[17].version.ko.working,/a\s?=\s?b.*9개/);assert.doesNotMatch(bank[17].version.ko.working,/서로 달라야/);
});
test('2022 AMC 10A Q1-Q13 keep clean wording: no LaTeX, no Chinese in Korean, no Hangul in English/Chinese, Korean spacing',()=>{
 for(let n=1;n<=13;n++)for(const l of locales)for(const k of ['prompt','hint','working']){
  const t=bank[n].version[l][k];assert.doesNotMatch(t,/\\|\$/,`Q${n} ${l} ${k} has raw LaTeX`);
  if(l==='ko'){assert.doesNotMatch(t,/[一-鿿]/,`Q${n} ko ${k} leaks Chinese`);assert.doesNotMatch(t,/[가-힣]\d/,`Q${n} ko ${k} needs a space before a number`);}
  else assert.doesNotMatch(t,/[가-힣]/,`Q${n} ${l} ${k} leaks Korean`);
 }
 for(let n=1;n<=13;n++)for(const l of locales)for(const k of ['prompt','hint','working']){const t=bank[n].version[l][k];assert.equal((t.match(/\(/g)||[]).length,(t.match(/\)/g)||[]).length,`Q${n} ${l} ${k} unbalanced parentheses`);}
});
test('2022 AMC 10A Q1-Q13 premises match the revised problems',()=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a,v=(n,l)=>bank[n].version[l];
 // Q1: readable stacked compound fraction; the nested half uses a single fraction glyph.
 const mathSource=read('shared/math-inline.js'),makeElement=tag=>({tagName:tag,className:'',children:[],attributes:{},textContent:'',append(...nodes){this.children.push(...nodes);},setAttribute(name,value){this.attributes[name]=value;}}),document={createElement:makeElement,createTextNode:text=>({textContent:text,nodeType:3})},mathWindow={};vm.runInNewContext(mathSource,{document,window:mathWindow});const rendered=makeElement('p');mathWindow.GFIELDMathText.append(rendered,v(1,'ko').prompt);const q1Fractions=rendered.children.filter(child=>child.className==='math-fraction');assert.deepEqual(q1Fractions.map(f=>f.children.map(part=>part.textContent)),[['1','3 + ½']]);assert.doesNotMatch(q1Fractions[0].children[1].textContent,/\//);
 // Q1: readable, parenthesised fraction notation and the arithmetic
 assert.match(v(1,'ko').prompt,/3 \+ 1\/\(3 \+ ½\)/);assert.match(v(1,'ko').working,/3 \+ ½ = 7\/2/);assert.match(v(1,'ko').working,/23 \+ 7 = 30/);assert.ok(Math.abs(23/7-(3+1/(3+1/2)))<1e-12);
 // Q2: distance expressed in laps then rounded, not completed laps
 assert.equal(Math.round(15000/60*8/300),7);assert.equal(Math.floor(15000/60*8/300),6);assert.equal(bank[2].answer,'7');
 assert.match(v(2,'ko').prompt,/바퀴 수로 나타내어/);assert.match(v(2,'ko').prompt,/반올림/);assert.doesNotMatch(v(2,'ko').prompt,/완주한/);
 assert.match(v(2,'en').prompt,/express the distance ridden as a number of laps/);assert.doesNotMatch(v(2,'en').prompt,/completed/);
 assert.match(v(2,'zh-Hans').prompt,/换算成圈数/);assert.doesNotMatch(v(2,'zh-Hans').prompt,/完成圈数/);
 assert.match(v(2,'ko').working,/6\.67/);
 // Q5: valid regular octagon cut from a unit square by four congruent isosceles right corner triangles
 const x=1/(2+Math.SQRT2),s=Math.SQRT2-1;assert.ok(Math.abs((1-2*x)-x*Math.SQRT2)<1e-12);assert.ok(Math.abs(x*Math.SQRT2-s)<1e-12);assert.ok(x>0&&x<0.5);assert.equal(1-(-1),2);assert.equal(bank[5].answer,'2');
 assert.match(v(5,'ko').prompt,/정팔각형/);assert.doesNotMatch(v(5,'ko').prompt+v(5,'ko').working,/정육각형/);assert.match(v(5,'ko').prompt,/합동인 직각이등변삼각형/);assert.match(v(5,'ko').prompt,/u, v는 정수/);
 assert.match(v(5,'en').prompt,/regular octagon/);assert.doesNotMatch(v(5,'en').prompt+v(5,'en').working,/hexagon/i);assert.match(v(5,'en').prompt,/integers u and v/);
 assert.match(v(5,'zh-Hans').prompt,/正八边形/);assert.doesNotMatch(v(5,'zh-Hans').prompt+v(5,'zh-Hans').working,/正六边形/);assert.match(v(5,'zh-Hans').prompt,/u、v为整数/);
 for(const l of locales)assert.match(v(5,l).working,/x√2\s?=\s?1\s?−\s?2x/);assert.match(v(5,'ko').working,/u = −1, v = 1이 하나로 정해집니다/);
 // Q6: no redundant a<0 condition next to a = -2
 for(const l of locales){assert.doesNotMatch(v(6,l).prompt,/a\s*<\s*0/);assert.match(v(6,l).prompt,/a\s?=\s?−2/);}
 assert.equal(Math.abs(-2-3-Math.sqrt((-2-2)**2)),9);
 // Q7: uniqueness via gcd x lcm = product, confirmed by search
 const sols=[];for(let n=1;n<=2000;n++){const g=gcd(n,24),l=n*24/g;if(g===12&&l===120)sols.push(n);}assert.deepEqual(sols,[60]);
 assert.match(v(7,'ko').working,/n × 24 = 12 × 120 = 1440/);assert.match(v(7,'ko').working,/n = 60 하나뿐/);assert.match(v(7,'en').working,/only possibility/);assert.match(v(7,'zh-Hans').working,/唯一/);
 // Q9: four cells of a 2x2 grid; cells sharing an edge differ, diagonal cells may match
 let colourings=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)if(a!==b&&a!==c&&b!==d&&c!==d)colourings++;assert.equal(colourings,84);
 assert.match(v(9,'ko').prompt,/2×2 격자의 네 칸/);assert.match(v(9,'ko').prompt,/변을 공유하는 두 칸은 서로 다른 색/);assert.match(v(9,'ko').prompt,/대각선으로 마주 보는 두 칸은 같은 색이어도/);
 assert.match(v(9,'en').prompt,/2×2 grid/);assert.match(v(9,'en').prompt,/share an edge/);assert.match(v(9,'zh-Hans').prompt,/2×2方格/);assert.match(v(9,'zh-Hans').prompt,/公共边/);
 // Q11: Korean hint without Chinese, and both roots really satisfy the equation
 assert.match(v(11,'ko').hint,/거듭제곱/);for(const m of [6,-2])assert.ok(Math.abs(2**(m-4)-4096**(1/m))<1e-12);
 // Q12: natural truth-teller wording in Korean
 assert.match(v(12,'ko').prompt,/정직한 학생은 언제나 사실대로 답하고/);assert.match(v(12,'ko').prompt,/거짓말쟁이는 언제나 사실과 반대로 답하며/);assert.match(v(12,'ko').prompt,/번갈아 답하는 학생은 첫 번째 질문에는 사실대로, 두 번째 질문에는 사실과 반대로/);
 assert.doesNotMatch(v(12,'ko').prompt+v(12,'ko').working,/참말/);assert.match(v(12,'ko').hint,/[가-힣]/);assert.match(v(12,'ko').working,/50 − 19 = 31명/);
 // Q13: angle bisector meets BC at D (not an altitude/perpendicular), and the lengths check out
 const A=[0,12],B=[-5,0],C=[5,0],E=[(A[0]+B[0])/2,(A[1]+B[1])/2],D=[0,0],len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 assert.equal(len(A,B),13);assert.equal(len(A,C),13);assert.equal((D[0]-E[0])*(C[1]-A[1])-(D[1]-E[1])*(C[0]-A[0]),0);assert.ok(Math.abs(len(A,E)+len(E,D)-13)<1e-12);
 assert.match(v(13,'ko').prompt,/∠A의 이등분선이 변 BC와 만나는 점을 D/);assert.match(v(13,'en').prompt,/bisector of angle A meets side BC at D/);assert.match(v(13,'zh-Hans').prompt,/∠A的平分线交边BC/);
 for(const l of locales)assert.doesNotMatch(v(13,l).prompt+v(13,l).working,/내린|수직|perpendicular|altitude|垂直|垂线/i);
 assert.match(v(13,'ko').working,/BD : DC = AB : AC = 1 : 1/);
});
test('2022 AMC 10A Q14-Q25 keep clean wording: no LaTeX or overline, no Chinese in Korean, no Hangul in English/Chinese, Korean spacing, balanced parentheses',()=>{
 for(let n=14;n<=25;n++)for(const l of locales)for(const k of ['prompt','hint','working']){
  const t=bank[n].version[l][k];assert.doesNotMatch(t,/\\|\$/,`Q${n} ${l} ${k} has raw LaTeX`);assert.doesNotMatch(t,/overline/i,`Q${n} ${l} ${k} has overline markup`);
  if(l==='ko'){assert.doesNotMatch(t,/[一-鿿]/,`Q${n} ko ${k} leaks Chinese`);assert.doesNotMatch(t,/[가-힣]\d/,`Q${n} ko ${k} needs a space before a number`);}
  else assert.doesNotMatch(t,/[가-힣]/,`Q${n} ${l} ${k} leaks Korean`);
  assert.equal((t.match(/\(/g)||[]).length,(t.match(/\)/g)||[]).length,`Q${n} ${l} ${k} unbalanced parentheses`);
 }
 for(let n=14;n<=25;n++)assert.match(bank[n].version.ko.hint,/[가-힣]/,`Q${n} Korean hint is Korean`);
});
test('2022 AMC 10A Q14-Q25 premises match the revised problems',()=>{
 const v=(n,l)=>bank[n].version[l],each=(n,k,re,msg)=>{for(const l of locales)assert.match(v(n,l)[k],re,`Q${n} ${l} ${k} ${msg||re}`);},none=(n,re)=>{for(const l of locales)for(const k of ['prompt','hint','working'])assert.doesNotMatch(v(n,l)[k],re,`Q${n} ${l} ${k} ${re}`);};
 const digitSum=x=>String(x).split('').reduce((s,d)=>s+Number(d),0);
 // Q14: 6..10 can only be larger members, so the smaller members are 1..5; count 1 x 2 x 3! and confirm by exhaustive pairing
 let pairings=0;const pair=S=>{if(!S.length){pairings++;return;}const i=S[0];for(const j of S.slice(1))if(j>=2*i)pair(S.filter(x=>x!==i&&x!==j));};pair([1,2,3,4,5,6,7,8,9,10]);
 assert.equal(pairings,12);assert.equal(1*2*(3*2*1),12);assert.equal(bank[14].answer,'12');for(let x=6;x<=10;x++)assert.ok(2*x>10);
 assert.match(v(14,'ko').prompt,/작은 수의 2배 이상/);assert.match(v(14,'en').prompt,/at least twice the smaller number/);assert.match(v(14,'zh-Hans').prompt,/至少是较小的数的2倍/);
 each(14,'working',/1\s?×\s?2\s?×\s?6\s?=\s?12/);each(14,'working',/3!\s?=\s?6/);none(14,/0,\s?0,\s?0,\s?0,\s?4/);
 assert.match(v(14,'ko').working,/6, 7, 8, 9, 10은 모두 각 쌍의 큰 수/);assert.match(v(14,'en').working,/6, 7, 8, 9, 10 are all larger members/);assert.match(v(14,'zh-Hans').working,/6、7、8、9、10都是各自那一对中较大的数/);
 // Q15: side labels, AC diameter, Ptolemy, standard Korean terms
 assert.equal(16**2+63**2,65**2);assert.equal(25**2+60**2,65**2);assert.equal(16*60+63*25,65*39);assert.equal(65+39+65**2,4329);assert.equal(digitSum(4329),18);assert.equal(bank[15].answer,'18');
 for(const l of locales){const p=v(15,l).prompt;for(const re of [/AB\s?=\s?16/,/BC\s?=\s?63/,/CD\s?=\s?60/,/DA\s?=\s?25/,/∠ABC\s?=\s?∠CDA\s?=\s?90°/,/4S\/π/])assert.match(p,re,`Q15 ${l} prompt ${re}`);}
 assert.match(v(15,'ko').prompt,/원에 내접하는 사각형/);assert.match(v(15,'ko').working,/톨레미의 정리/);assert.match(v(15,'ko').hint,/톨레미의 정리/);assert.doesNotMatch(v(15,'ko').prompt+v(15,'ko').hint+v(15,'ko').working,/프톨레마이|원주각 사각형/);
 assert.match(v(15,'ko').working,/AC는 원의 지름/);assert.match(v(15,'en').working,/AC is a diameter/);assert.match(v(15,'zh-Hans').working,/AC是圆的直径/);
 assert.match(v(15,'en').working,/Ptolemy’s theorem/);assert.match(v(15,'zh-Hans').working,/托勒密定理/);assert.match(v(15,'zh-Hans').working,/圆内接四边形/);
 assert.match(v(15,'ko').working,/∠A와 ∠C는 직각이 아닙니다/);assert.match(v(15,'en').working,/∠A and ∠C are not right angles/);assert.match(v(15,'zh-Hans').working,/∠A与∠C不是直角/);each(15,'working',/BD\s?=\s?39/);
 // Q16: a,b,c are the positive roots and the original edge lengths; every edge grows by 1
 const f16=x=>5*x**3-30*x**2+55*x-30;assert.deepEqual([1,2,3].map(f16),[0,0,0]);assert.equal(f16(-1),-120);assert.equal(-f16(-1)/5,24);assert.equal((1+1)*(2+1)*(3+1),24);assert.equal(bank[16].answer,'24');
 assert.match(v(16,'ko').prompt,/양수 a, b, c/);assert.match(v(16,'ko').prompt,/세 모서리의 길이가 각각 a, b, c/);assert.match(v(16,'ko').prompt,/1씩 늘렸을 때/);assert.doesNotMatch(v(16,'ko').prompt+v(16,'ko').hint+v(16,'ko').working,/변의 길이|변 길이/);
 assert.match(v(16,'en').prompt,/positive numbers a, b, c/);assert.match(v(16,'en').prompt,/edge lengths of the original rectangular box/);assert.match(v(16,'en').prompt,/lengthened by 1/);
 assert.match(v(16,'zh-Hans').prompt,/正数a、b、c/);assert.match(v(16,'zh-Hans').prompt,/原长方体三条棱/);assert.match(v(16,'zh-Hans').prompt,/加长1/);each(16,'working',/f\(−1\)\s?=\s?−5\s?−\s?30\s?−\s?55\s?−\s?30\s?=\s?−120/);
 // Q17: no overline LaTeX; 0.ababab... is the repeating decimal; a,b nonzero digits; 9a = 9b
 const pairs17=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)if(18*(10*a+b)===99*(a+b))pairs17.push([a,b]);assert.equal(pairs17.length,9);assert.ok(pairs17.every(([a,b])=>a===b));assert.equal(bank[17].answer,'9');
 each(17,'prompt',/0\.ababab…/);each(17,'working',/9a\s?=\s?9b/);none(17,/\\overline|overline/);
 assert.match(v(17,'ko').prompt,/순환소수/);assert.match(v(17,'ko').prompt,/0이 아닌 숫자 a, b/);assert.match(v(17,'ko').working,/순환마디/);assert.match(v(17,'en').prompt,/nonzero digits/);assert.match(v(17,'en').working,/repeating block/);assert.match(v(17,'zh-Hans').prompt,/循环小数/);assert.match(v(17,'zh-Hans').prompt,/非零数字/);assert.match(v(17,'zh-Hans').working,/循环节/);
 // Q18: new map theta -> 90 - (theta + j) mod 360; pair step lowers the angle by 1; first return after 179 steps, first even return after 720
 const mod360=x=>((x%360)+360)%360,T18=(t,j)=>mod360(90-(t+j));let ang=0;const returns18=[];
 for(let j=1;j<=800;j++){ang=T18(ang,j);const m=Math.floor(j/2);assert.equal(ang,j%2?mod360(89-m):mod360(-m),`angle after ${j} steps`);if(ang===0)returns18.push(j);}
 assert.deepEqual(returns18,[179,720]);assert.equal(returns18.find(j=>j%2===0),720);assert.equal(returns18.find(j=>j%2===1),179);assert.equal(bank[18].answer,'179');
 for(let j=1;j<=20;j++)for(const t of [0,17,200])assert.equal(T18(T18(t,j),j+1),mod360(t-1));
 each(18,'prompt',/θ ↦ 90° − \(θ \+ j°\)/);each(18,'prompt',/y\s?=\s?x/);each(18,'prompt',/360°/);each(18,'working',/89° − m°/);each(18,'working',/−m°/);each(18,'working',/\b179\b/);each(18,'working',/\b720\b/);none(18,/359|180° −/);
 assert.match(v(18,'ko').prompt,/j°만큼 반시계 방향으로 회전한 뒤 직선 y = x에 대하여 대칭이동/);assert.match(v(18,'en').prompt,/rotates the direction counterclockwise by j° and then reflects it across the line y = x/);assert.match(v(18,'zh-Hans').prompt,/先把方向逆时针旋转j°，再关于直线y = x作轴对称/);
 // Q19: standard terms and a clear congruence derivation N = 11M + 2520
 const gcd=(a,b)=>b?gcd(b,a%b):a;let L=1;for(let k=1;k<=11;k++)L=L*k/gcd(L,k);let N=0;for(let k=1;k<=11;k++)N+=L/k;let M=0;for(let k=1;k<=10;k++)M+=2520/k;
 assert.equal(L,27720);assert.equal(L,11*2520);assert.equal(N,11*M+2520);assert.equal(N%11,1);assert.equal(2520,11*229+1);assert.equal(bank[19].answer,'1');
 assert.match(v(19,'ko').prompt,/조화수/);assert.doesNotMatch(v(19,'ko').prompt+v(19,'ko').working,/하모닉/);assert.match(v(19,'en').prompt,/harmonic number/);assert.match(v(19,'zh-Hans').prompt,/调和数/);assert.doesNotMatch(v(19,'zh-Hans').prompt+v(19,'zh-Hans').working,/调和和/);
 each(19,'working',/N = 11M \+ 2520/);each(19,'working',/N ≡ 2520 \(mod 11\)/);each(19,'working',/2520 = 11 · 229 \+ 1/);
 // Q20: the arithmetic difference d = 2 is derived from all three geometric differences 4, 8, 16
 const D20=(d,G,r,n)=>d+G*r**(n-1)*(r-1),sols20=[];for(let d=-30;d<=30;d++)for(let G=1;G<=60;G++)for(let r=2;r<=12;r++)if([1,2,3].every((n,i)=>D20(d,G,r,n)===[6,10,18][i]))sols20.push([d,G,r]);
 assert.deepEqual(sols20,[[2,4,2]]);assert.deepEqual([2,3,4].map(n=>4*2**(n-1)-4*2**(n-2)),[4,8,16]);assert.equal(bank[20].answer,'4');
 each(20,'working',/d\s?=\s?6\s?−\s?4\s?=\s?10\s?−\s?8\s?=\s?18\s?−\s?16\s?=\s?2/);each(20,'working',/4[,、] ?8[,、] ?16/);each(20,'working',/6[,、] ?10[,、] ?18/);each(20,'working',/r\s?=\s?8\/4\s?=\s?2/);
 // Q21: right hexagonal prism, integer A and B
 const area21=2*6*(Math.sqrt(3)/4)*4+6*2*3;assert.ok(Math.abs(area21-(36+12*Math.sqrt(3)))<1e-9);assert.equal(bank[21].answer,'12');
 assert.match(v(21,'ko').prompt,/육각기둥/);assert.match(v(21,'ko').prompt,/정수 A, B/);assert.match(v(21,'en').prompt,/right hexagonal prism/);assert.match(v(21,'en').prompt,/integers A and B/);assert.match(v(21,'zh-Hans').prompt,/直六棱柱/);assert.match(v(21,'zh-Hans').prompt,/A、B为整数/);each(21,'working',/A\s?=\s?36/);each(21,'working',/B\s?=\s?12/);
 // Q22: bijection proof language, 9 initial segments, brute force count and subset construction
 const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])),desc=p=>p.reduce((c,x,i)=>c+(i>0&&p[i-1]>x?1:0),0);
 assert.equal(perms([1,2,3,4,5,6,7,8]).filter(p=>desc(p)===1).length,247);
 const seen22=new Set();let initial22=0;for(let mask=0;mask<256;mask++){const S=[],C=[];for(let i=1;i<=8;i++)((mask>>(i-1))&1?S:C).push(i);const w=[...S,...C],d=desc(w),isInitial=S.every((x,i)=>x===i+1);assert.ok(d<=1);assert.equal(d===0,isInitial);if(isInitial)initial22++;else{const k=w.findIndex((x,i)=>i>0&&w[i-1]>x);assert.deepEqual(w.slice(0,k),S);seen22.add(w.join(''));}}
 assert.equal(initial22,9);assert.equal(seen22.size,247);assert.equal(2**8-9,247);assert.equal(bank[22].answer,'247');
 assert.match(v(22,'ko').prompt,/서로 다른 수 1, 2, …, 8/);assert.match(v(22,'ko').prompt,/정확히 한 곳/);assert.match(v(22,'en').prompt,/distinct numbers 1, 2, …, 8/);assert.match(v(22,'en').prompt,/exactly one descent/);assert.match(v(22,'zh-Hans').prompt,/互不相同的数1、2、……、8/);assert.match(v(22,'zh-Hans').prompt,/恰有一个下降处/);
 assert.match(v(22,'ko').working,/일대일 대응/);assert.match(v(22,'en').working,/bijection/);assert.match(v(22,'zh-Hans').working,/一一对应/);each(22,'working',/256 − 9 = 247/);each(22,'working',/m = 0, 1, …, 8/);
 assert.match(v(22,'ko').working,/공집합/);assert.match(v(22,'ko').working,/전체 집합/);assert.match(v(22,'ko').working,/9개/);assert.match(v(22,'en').working,/empty set/);assert.match(v(22,'en').working,/full set/);assert.match(v(22,'zh-Hans').working,/空集/);assert.match(v(22,'zh-Hans').working,/全集/);
 assert.match(v(22,'ko').working,/내려가는 자리 앞의 수/);assert.match(v(22,'en').working,/entries before the descent/);assert.match(v(22,'zh-Hans').working,/下降处之前/);
 // Q23: specified cyclic isosceles trapezoid, symmetry and Ptolemy
 const pt={A:[0,0],B:[4,3],C:[8,3],D:[12,0]},dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 const near=(x,y)=>Math.abs(x-y)<1e-9;assert.ok(near(dist(pt.A,pt.D),12));assert.ok(near(dist(pt.B,pt.C),4));assert.ok(near(dist(pt.A,pt.B),5));assert.ok(near(dist(pt.C,pt.D),5));assert.ok(near(dist(pt.A,pt.C),dist(pt.B,pt.D)));assert.equal(pt.B[1],pt.C[1]);assert.equal(pt.A[1],pt.D[1]);assert.ok(Math.abs(dist(pt.A,pt.C)**2-73)<1e-9);assert.equal(12*4+5*5,73);
 const cy=-23/6,rr=p=>(p[0]-6)**2+(p[1]-cy)**2;for(const P of [pt.B,pt.C,pt.D])assert.ok(Math.abs(rr(P)-rr(pt.A))<1e-9);assert.equal(bank[23].answer,'73');
 assert.match(v(23,'ko').prompt,/등변사다리꼴/);assert.doesNotMatch(v(23,'ko').prompt+v(23,'ko').hint+v(23,'ko').working,/이등변사다리꼴/);assert.match(v(23,'en').prompt,/isosceles trapezoid/);assert.match(v(23,'zh-Hans').prompt,/等腰梯形/);
 each(23,'prompt',/AD ∥ BC/);each(23,'prompt',/AD = 12/);each(23,'prompt',/BC = 4/);each(23,'prompt',/AB = CD = 5/);each(23,'working',/d² = 5 · 5 \+ 4 · 12 = 25 \+ 48 = 73/);each(23,'working',/180°/);none(23,/PA|PB|PC|PD|y축|y-axis|y轴/);
 assert.match(v(23,'ko').working,/원에 내접/);assert.match(v(23,'ko').working,/톨레미의 정리/);assert.match(v(23,'en').working,/cyclic/);assert.match(v(23,'en').working,/Ptolemy/);assert.match(v(23,'zh-Hans').working,/圆内接/);assert.match(v(23,'zh-Hans').working,/托勒密定理/);
 // Q24: parking rule; spot 4 is empty in exactly 16 of 64 lists, with rotation symmetry and no fixed list
 const park=l=>{const occ=new Set();for(const p of l){let s=p;while(occ.has(s))s=s%4+1;occ.add(s);}return [1,2,3,4].find(x=>!occ.has(x));},lists24=[];for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)lists24.push([a,b,c]);
 const emptyCount=[0,0,0,0,0];for(const l of lists24)emptyCount[park(l)]++;assert.equal(lists24.length,64);assert.deepEqual(emptyCount.slice(1),[16,16,16,16]);
 const rot=(l,r)=>l.map(p=>(p-1+r)%4+1);for(const l of lists24)for(let r=1;r<4;r++){assert.notDeepEqual(rot(l,r),l);assert.equal(park(rot(l,r)),(park(l)-1+r)%4+1);}assert.equal(bank[24].answer,'16');
 assert.match(v(24,'ko').prompt,/시계 방향/);assert.match(v(24,'ko').prompt,/선호/);assert.match(v(24,'ko').prompt,/4번 공간이 비어 있는 목록/);assert.match(v(24,'en').prompt,/clockwise/);assert.match(v(24,'en').prompt,/spot 4 still empty/);assert.match(v(24,'zh-Hans').prompt,/顺时针/);assert.match(v(24,'zh-Hans').prompt,/4号车位仍空着/);
 each(24,'working',/64\/4 = 16/);assert.match(v(24,'ko').working,/항등이 아닌 회전/);assert.match(v(24,'ko').working,/일대일 대응/);assert.match(v(24,'en').working,/nonidentity rotation/);assert.match(v(24,'en').working,/one-to-one/);assert.match(v(24,'zh-Hans').working,/非恒等旋转/);assert.match(v(24,'zh-Hans').working,/一一对应/);none(24,/Burnside|버사이드|동치류|等价类|rotation classes|同一种/);
 // Q25: axis-parallel lattice rectangle with strictly interior points; (a-1)(b-1)=72 and a+b divisible by 3
 const per25=[],sums25=[];for(let u=1;u<=72;u++)if(72%u===0&&u<=72/u){const w=72/u;sums25.push(u+w+2);if((u+w+2)%3===0)per25.push(2*(u+w+2));}
 assert.deepEqual(sums25,[75,40,29,24,20,19]);assert.deepEqual(per25,[150,48]);assert.equal(Math.min(...per25),48);let inside=0;for(let x=1;x<5;x++)for(let y=1;y<19;y++)inside++;assert.equal(inside,72);assert.equal(bank[25].answer,'48');
 assert.match(v(25,'ko').prompt,/변이 좌표축에 평행한 직사각형/);assert.match(v(25,'ko').prompt,/꼭짓점이 모두 격자점/);assert.match(v(25,'ko').prompt,/정수 a, b/);assert.match(v(25,'ko').prompt,/정확히 72개/);assert.match(v(25,'ko').prompt,/3의 배수/);
 assert.match(v(25,'en').prompt,/sides parallel to the coordinate axes/);assert.match(v(25,'en').prompt,/integer side lengths a and b/);assert.match(v(25,'en').prompt,/strictly inside/);assert.match(v(25,'zh-Hans').prompt,/边平行于坐标轴/);assert.match(v(25,'zh-Hans').prompt,/整数a、b/);assert.match(v(25,'zh-Hans').prompt,/恰有72个格点/);
 each(25,'working',/\(a − 1\)\(b − 1\) = 72/);each(25,'working',/75[,、] ?40[,、] ?29[,、] ?24[,、] ?20[,、] ?19/);each(25,'working',/150/);each(25,'working',/48/);
});
test('paper study and tutor matcher route every 2022 AMC 10A question to its authored exercise',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc12-2023-a-item-practice.js','competition/amc12-2023-b-item-practice.js','competition/amc10-2022-a-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc10',year:2022,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}
});
test('review page registers the 2022 AMC 10A exercise pack',()=>assert.match(read('competition-paper-review.html'),/amc10-2022-a-item-practice\.js/));
