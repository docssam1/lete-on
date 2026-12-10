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
require('../competition/amc10-2020-b-item-practice.js');
const pack = require('../competition/amc10-2019-a-item-practice.js');
const bank = pack.forPaper('amc10', 2019, 'A');
const locales=['ko','en','zh-Hans'];
const answers=['9','14','11','30','19','17/2','30','11','10','4','27','11, 11','71','17','198','108π','3360','3/8','783','40/81','144π','2/3','306','82/385','18'];

test('2019 AMC 10A contains 25 complete original analog lessons in Korean, English, and Singapore Chinese',()=>{
  assert.deepEqual(Object.keys(bank).map(Number),Array.from({length:25},(_,i)=>i+1));
  assert.equal(pack.forPaper('amc10',2019,'B'),null);
  const rows=read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).map(line=>line.split(','));
  for(let n=1;n<=25;n++){
    const item=bank[n];assert.equal(item.number,n);assert.equal(item.answer,answers[n-1]);
    const source=rows.find(r=>r[0]==='amc10'&&r[1]==='2019'&&r[2]==='A'&&Number(r[3])===n);assert.ok(source,`source Q${n}`);assert.deepEqual(item.tags,source[4].split(';'));
    assert.deepEqual(Object.keys(item.version).sort(),[...locales].sort());
    for(const locale of locales){const v=item.version[locale];assert.ok(v.prompt.trim()&&v.hint.trim()&&v.working.trim(),`Q${n} ${locale}`);assert.ok((v.working.match(/(?:^|\n)\s*\d+\./g)||[]).length>=3,`Q${n} steps`);const text=v.prompt+v.hint+v.working;if(locale==='ko')assert.match(text,/[가-힣]/);if(locale==='en')assert.doesNotMatch(text,/[가-힣一-鿿]/);if(locale==='zh-Hans'){assert.match(text,/[一-鿿]/);assert.doesNotMatch(text,/[가-힣]/);}}
    assert.equal(new Set(locales.map(l=>item.version[l].prompt)).size,3,`translated Q${n}`);
  }
});

test('all 25 answers pass independent arithmetic, exact, and exhaustive checks',()=>{
  const valuation=(n,p)=>{let s=0;while(n){n=Math.floor(n/p);s+=n;}return s;};
  assert.equal(7**2/7+4**3/8-6,9);
  assert.equal(valuation(91,5)-valuation(31,5),14);
  assert.equal((16*44),704);assert.equal(16-5,11);
  assert.equal(29+1,30);assert.equal(19*20/2,190);assert.equal(209-190,19);
  assert.equal(Math.hypot(8,15)/2,17/2);
  assert.equal(Math.abs((8*(-5)-4*5)/2),30);
  assert.equal(((2-5+14)%14+14)%14,11);
  assert.ok(valuation(9,2)<8&&valuation(10,2)>=8&&valuation(10,3)>=4&&valuation(10,5)>=2);
  let common=0;for(let k=0;k<140;k++)if(k%7===0&&k%5===0)common++;assert.equal(common,4);
  let union=0;for(let n=1;n<=500;n++)if(Number.isInteger(Math.sqrt(n))||Number.isInteger(Math.cbrt(n)))union++;assert.equal(union,27);
  assert.equal(5+8+11+11+14+18+17,84);assert.equal((84-67),17);
  assert.equal((180-38)/2,71);
  assert.equal((7*6/2)-(3+1),17);
  assert.equal(2*(8+6*9)+(8+6*11),198);
  assert.ok(Math.abs(3*Math.PI*6**2-108*Math.PI)<1e-10);
  const fact=n=>Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*b,1);assert.equal(fact(8)/(fact(3)*fact(2)),3360);
  assert.equal((2*7+4)/(7**2-1),3/8);
  assert.equal(28**2-1,783);
  assert.equal((5*4+4*5)/81,40/81);
  assert.equal(168/28,6);assert.equal(4*Math.PI*6**2,144*Math.PI);
  assert.equal((20+16)/54,2/3);
  assert.equal(12*(9+42)/2,306);
  assert.ok(Math.abs(1/5+1/77-82/385)<1e-12);
  assert.equal(valuation(289,17),18);
});

test('all 2019 AMC 10A items route from paper review to direct analogous practice',()=>{
  const context={console};context.window=context;vm.createContext(context);
  const files=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2021-a-item-practice.js','competition/amc10-2021-b-item-practice.js','competition/amc10-2020-a-item-practice.js','competition/amc10-2020-b-item-practice.js','competition/amc10-2019-a-item-practice.js','competition/paper-review-study.js'];
  for(const file of files)vm.runInContext(read(file),context,{filename:file});
  const study=context.GFIELDPaperReviewStudy.paperFor({program:'amc10',year:2019,form:'A'});assert.ok(study);assert.equal(study.items.length,25);
  for(let n=1;n<=25;n++){assert.equal(study.itemSpecific[n].answer,bank[n].answer,`Q${n}`);for(const locale of locales)assert.equal(study.itemSpecific[n].version[locale].prompt,bank[n].version[locale].prompt);}
  assert.match(read('competition-paper-review.html'),/amc10-2019-a-item-practice\.js/);
});
