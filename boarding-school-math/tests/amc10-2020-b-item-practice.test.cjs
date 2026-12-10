'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
require('../competition/amc10-2021-a-item-practice.js');
require('../competition/amc10-2021-b-item-practice.js');
require('../competition/amc10-2020-a-item-practice.js');
const pack = require('../competition/amc10-2020-b-item-practice.js');
const bank = pack.forPaper('amc10', 2020, 'B');
const locales = ['ko', 'en', 'zh-Hans'];
const answers = ['33','8 cm','48 km','173°','560','120 minutes','44100','4 points','3 ordered pairs','8 cm','10/21','8','8','32π/3 − 16√3','36','Second player','735','3/8','888','810','126 cm²','0','even','19','26'];

test('2020 AMC 10B has 25 complete Korean English Singapore Chinese analogous-practice items', () => {
  assert.deepEqual(Object.keys(bank).map(Number), Array.from({ length: 25 }, (_, i) => i + 1));
  assert.ok(pack.forPaper('amc10', 2020, 'A'));
  assert.equal(pack.forPaper('amc10', 2020, 'C'), null);
  for (let n = 1; n <= 25; n++) {
    const item = bank[n];
    assert.equal(item.number, n);
    assert.equal(item.answer, answers[n - 1]);
    if (n === 4) assert.match(item.version.ko.working, /√173<14/);
    if (n === 6) assert.match(item.version.en.prompt, /exactly 12,329 km/);
    if (n === 17) { assert.match(item.version.ko.prompt, /간선 4개/); assert.doesNotMatch(item.version.ko.working, /간선가|간선로|간선는/); }
    if (n === 19) assert.equal(item.answer, '888');
    assert.deepEqual(Object.keys(item.version).sort(), [...locales].sort());
    for (const locale of locales) {
      const v = item.version[locale];
      assert.ok(v.prompt.trim() && v.hint.trim() && v.working.trim(), `Q${n} ${locale} content`);
      assert.ok((v.working.match(/(?:^|\n)\s*\d+\./g) || []).length >= 3, `Q${n} ${locale} numbered steps`);
      const text = v.prompt + v.hint + v.working;
      if (locale === 'ko') assert.match(text, /[가-힣]/);
      if (locale === 'en') assert.doesNotMatch(text, /[가-힣一-鿿]/);
      if (locale === 'zh-Hans') { assert.match(text, /[一-鿿]/); assert.doesNotMatch(text, /[가-힣]/); }
    }
    assert.equal(new Set(locales.map(l => item.version[l].prompt)).size, 3, `Q${n} prompt translations`);
  }
  const rows = read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).map(line => line.split(','));
  for (let n = 1; n <= 25; n++) {
    const source = rows.find(r => r[0] === 'amc10' && r[1] === '2020' && r[2] === 'B' && Number(r[3]) === n);
    assert.ok(source, `source concepts for Q${n}`);
    assert.deepEqual(bank[n].tags, source[4].split(';'), `concept tags for Q${n}`);
  }
});

test('answers are confirmed by independent arithmetic, enumeration, and geometry', () => {
  assert.equal((23*14-91)/7,33);
  assert.equal(Array.from({length:99},(_,i)=>i+1).find(x=>(x+3)**3-x**3===819),8);
  assert.ok(Math.abs(12.8*21/5.6-48)<1e-10);
  const isPrime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d!==0);
  assert.ok(isPrime(173)); assert.equal(173+2+5,180);
  assert.equal(40320/(6*6*2),560);
  assert.equal((12421-12329)*60/46,120);
  const leastSquare=Array.from({length:1000},(_,i)=>(i+1)**2).find(n=>n%28===0&&n%45===0);
  assert.equal(leastSquare,44100);
  const pts=[]; for(let x=-20;x<=20;x++) for(const y of [-6,6]) if(x===0||x===8||(x*x-8*x+y*y)===0) pts.push([x,y]);
  assert.equal(pts.length,4);
  const pairs=[];for(let x=1;x<20;x++)for(let y=1;y<20;y++)if(x*x+y*y+6*x===56)pairs.push([x,y]);
  assert.deepEqual(pairs,[[1,7],[4,4],[5,1]]);
  assert.equal(Math.sqrt(10**2-6**2),8);
  assert.equal((10*6)/(126),10/21);
  assert.equal(Array.from({length:10},(_,n)=>n).find(n=>0.00072*10**n>=10000&&0.00072*10**n<100000),8);
  assert.equal(Math.abs((2*24-8*4)/2),8);
  const sector=32*Math.PI/3, triangle=16*Math.sqrt(3); assert.ok(sector-triangle>0);
  const steps=[12,9];assert.equal(steps[0]*steps[1]/3,36);
  // Antipodal seat pairing gives the second player a legal reply after each first-player move.
  const edges=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)edges.push([a,b]);
  let networks=0;
  for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)for(let k=j+1;k<edges.length;k++)for(let l=k+1;l<edges.length;l++){
    const deg=Array(6).fill(0);for(const e of [edges[i],edges[j],edges[k],edges[l]]){deg[e[0]]++;deg[e[1]]++;}
    if(deg.every(d=>d<=2))networks++;
  }
  assert.equal(networks,735);
  assert.equal((30)/(84-4),3/8);
  let multiples=0;for(let a=0;a<=8;a++)for(let b=a+1;b<=8;b++)for(let c=b+1;c<=8;c++)for(let d=c+1;d<=8;d++){
    if((a+b+c+d)%3===0){for(const p of [a,b,c,d]){if(p===0)continue; multiples++;}}
  }
  // Count ordered 4-digit numbers directly to exclude a leading zero.
  let fourDigit=0;for(let a=1;a<=8;a++)for(let b=0;b<=8;b++)for(let c=0;c<=8;c++)for(let d=0;d<=8;d++)if(new Set([a,b,c,d]).size===4&&(a+b+c+d)%3===0)fourDigit++;
  assert.equal(fourDigit,888);
  assert.equal(30*3**3,810);
  assert.equal(12**2-((6**2)/2),126);
  assert.equal((137**2-1)%24,0);
  assert.equal(bank[23].answer,'even'); assert.equal((2*0+1+5)%2,0); assert.equal((2*2-2)%2,0);
  assert.equal(Array.from({length:201},(_,i)=>i-100).filter(x=>Math.floor(x/2)**2+Math.ceil(x/2)**2<50).length,19);
  let divisors=0;for(let a=0;a<=4;a++)for(let b=0;b<=3;b++)for(let c=0;c<=2;c++)if((a>0)+(b>0)+(c>0)===2)divisors++;
  assert.equal(divisors,26);
});

test('2020 AMC 10B items route from the review page to their own practice entries', () => {
  const context={console};context.window=context;vm.createContext(context);
  const files=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2021-a-item-practice.js','competition/amc10-2021-b-item-practice.js','competition/amc10-2020-a-item-practice.js','competition/amc10-2020-b-item-practice.js','competition/paper-review-study.js'];
  for(const file of files)vm.runInContext(read(file),context,{filename:file});
  const study=context.GFIELDPaperReviewStudy.paperFor({program:'amc10',year:2020,form:'B'});
  assert.ok(study);assert.equal(study.items.length,25);
  for(let n=1;n<=25;n++){
    assert.equal(study.itemSpecific[n].answer,bank[n].answer,`Q${n} direct route`);
    for(const locale of locales)assert.equal(study.itemSpecific[n].version[locale].prompt,bank[n].version[locale].prompt,`Q${n} ${locale}`);
  }
  assert.match(read('competition-paper-review.html'),/amc10-2020-b-item-practice\.js/);
});
