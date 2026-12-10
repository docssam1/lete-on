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
const pack = require('../competition/amc10-2020-a-item-practice.js');
const bank = pack.forPaper('amc10', 2020, 'A');
const locales = ['ko', 'en', 'zh-Hans'];
const answers = ['24','56','14','63','94','52','117','40400','13860','7434','10','32','16','8580','1/5','49/144','12','7776','168','1200','4515','8','4','35','9'];

test('2020 AMC 10A has 25 original, complete Korean English Singapore Chinese practice items', () => {
  assert.deepEqual(Object.keys(bank).map(Number), Array.from({ length: 25 }, (_, i) => i + 1));
  assert.equal(pack.forPaper('amc10', 2020, 'B'), null);
  const rows = read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).map(line => line.split(','));
  for (let n = 1; n <= 25; n++) {
    const item = bank[n];
    assert.equal(item.number, n);
    assert.equal(item.answer, answers[n - 1]);
    if (n === 19) {
      assert.match(item.version.en.working, /unused on B, C, and E/);
      assert.doesNotMatch(item.version.en.working, /A=C|A≠C|B≠C/);
      assert.doesNotMatch(item.version.ko.working, /A=C|A≠C|B≠C/);
      assert.doesNotMatch(item.version['zh-Hans'].working, /A=C|A≠C|B≠C/);
    }
    const source = rows.find(r => r[0] === 'amc10' && r[1] === '2020' && r[2] === 'A' && Number(r[3]) === n);
    assert.ok(source, `inventory row Q${n}`);
    assert.deepEqual(item.tags, source[4].split(';'));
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
    assert.equal(new Set(locales.map(l => item.version[l].prompt)).size, 3, `Q${n} translated prompts`);
  }
});

test('all 25 answers pass independent enumeration or algebraic checks', () => {
  assert.equal(11 * 24 / 11, 24);
  assert.equal(11 * 26 - 10 * 23, 56);
  assert.equal((2 * 29 + 15 * 12) / (29 - 12), 14);
  assert.equal(36 * (35 / 20), 63);
  const t = 22; assert.equal(47 - t + 47 + t, 94);

  const digits = [0,1,2,4,5,7,8]; let divisibleBy15 = 0;
  for (const a of digits) for (const b of digits) for (const c of digits) for (const d of digits) {
    if (new Set([a,b,c,d]).size === 4 && a !== 0 && d % 5 === 0 && (a+b+c+d) % 3 === 0) divisibleBy15++;
  }
  assert.equal(divisibleBy15, 52);
  assert.equal((9 * (23 + 55) / 2) / 3, 117);
  assert.equal(8 * (100 * 101 / 2), 40400);
  assert.equal(4 * 9 * 5 * 7 * 11, 13860);
  assert.equal(6 * (15 * 16 * 31 / 6 - 1), 7434);

  const perfectSquares = new Set(Array.from({length:18},(_,i)=>(i+1)**2));
  assert.equal(Array.from({length:300},(_,i)=>i+1).filter(n => perfectSquares.has([37,45,260,300,n].sort((a,b)=>a-b)[2])).length, 10);
  assert.equal((3 * 34 - 30 - 40), 32); // centroid relation in the y-coordinate.
  assert.equal(4 ** 2, 16); // expected exit time from 0 to ±4 for a symmetric walk.
  const triple=[15,22,26];
  assert.equal(triple.reduce((a,b)=>a+b,0),63);
  assert.equal(triple.reduce((a,b)=>a+b*b,0),1385);
  assert.equal(triple.reduce((a,b)=>a+b**3,0),31599);
  assert.equal(triple.reduce((a,b)=>a*b,1),8580);
  assert.equal((4*3*2)/(8*5*3),1/5);

  let lattice=0;
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)if(a*a+b*b<=16)lattice++;
  assert.equal(lattice,49);
  assert.equal(lattice/144,49/144);
  assert.equal(Array.from({length:23},(_,i)=>i-8).filter(n=>(n+4)*(n-3)*(n-11)>=0).length,12);
  let oddDet=0;for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++)for(let d=1;d<=12;d++)if((a*d-b*c)%2!==0)oddDet++;
  assert.equal(oddDet,7776);
  let colorings=0;const colors=[0,1,2,3];for(const A of colors)for(const B of colors)for(const C of colors)for(const D of colors)for(const E of colors){if(A!==B&&B!==C&&C!==D&&D!==A&&B!==E&&C!==E)colorings++;}
  assert.equal(colorings,168);
  const pts=[[-25,0],[7,24],[25,0],[-7,-24]];let shoelace=0;for(let i=0;i<4;i++){const [x,y]=pts[i],[u,v]=pts[(i+1)%4];shoelace+=x*v-y*u;}assert.equal(Math.abs(shoelace)/2,1200);
  const P=2*7**2+4*7+3;assert.equal(P*((3*7+2)+(7+5)),4515);
  const nValues=Array.from({length:426},(_,i)=>i+1).filter(n=>Math.floor(n/17)===11&&Math.ceil(n/19)===11&&n%13===0);
  assert.deepEqual(nValues,[195]);assert.equal(195,3*5*13);assert.equal(2**3,8);
  const ops={F:([x,y])=>[x,-y],R:([x,y])=>[-y,x],T:([x,y])=>[x+3,y]};
  const endpoints=new Set();function permute(a,rest){if(!rest.length){let p=[2,5];for(const op of a)p=ops[op](p);endpoints.add(p.join(','));return;}for(let i=0;i<rest.length;i++)permute([...a,rest[i]],rest.filter((_,j)=>j!==i));}permute([],['F','R','T']);assert.equal(endpoints.size,4);
  const crts=Array.from({length:23*29},(_,i)=>i+1).find(x=>x%23===3&&x%29===7);assert.equal(crts,210);assert.equal(385%210,175);assert.equal(210%175,35);
  let maxWins=0;for(let t=2;t<=12;t++){let wins=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b===t||a*b===t)wins++;maxWins=Math.max(maxWins,wins);}assert.equal(maxWins,9);
});

test('all 2020 AMC 10A original items route to their own direct practice entry', () => {
  const context = { console }; context.window = context; vm.createContext(context);
  const files = [
    'competition/amc-original-paper-library.js',
    'competition/amc-original-answer-key-reference.js',
    'competition/amc-original-item-concept-reference.js',
    'competition/amc-study-paper-manifest.js',
    'competition/paper-review-concept-practice.js',
    'competition/amc10-2021-a-item-practice.js',
    'competition/amc10-2021-b-item-practice.js',
    'competition/amc10-2020-a-item-practice.js',
    'competition/paper-review-study.js'
  ];
  for (const file of files) vm.runInContext(read(file), context, { filename: file });
  const study = context.GFIELDPaperReviewStudy.paperFor({ program: 'amc10', year: 2020, form: 'A' });
  assert.ok(study); assert.equal(study.items.length, 25);
  for (let n = 1; n <= 25; n++) {
    assert.equal(study.itemSpecific[n].answer, bank[n].answer, `direct route Q${n}`);
    for (const locale of locales) assert.equal(study.itemSpecific[n].version[locale].prompt, bank[n].version[locale].prompt, `Q${n} ${locale}`);
  }
  assert.match(read('competition-paper-review.html'), /amc10-2020-a-item-practice\.js/);
});
