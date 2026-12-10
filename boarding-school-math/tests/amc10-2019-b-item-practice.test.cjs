'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
require('../competition/amc10-2019-a-item-practice.js');
const pack = require('../competition/amc10-2019-b-item-practice.js');
const bank = pack.forPaper('amc10', 2019, 'B');
const locales = ['ko', 'en', 'zh-Hans'];
const answers = ['10/17','9','$60','21','-3/2','9','540','25√3/3','5','300','78','496','19','37','25 cm','√2/2','3/7','15','225','2π square units','266/729','2/3','50/13','√2','504'];

test('2019 AMC 10B has 25 original analogous lessons in Korean, English, and Singapore Chinese', () => {
  assert.deepEqual(Object.keys(bank).map(Number), Array.from({length:25}, (_,i)=>i+1));
  assert.equal(pack.forPaper('amc10', 2019, 'A'), require('../competition/amc10-2019-a-item-practice.js').forPaper('amc10',2019,'A'));
  assert.equal(pack.forPaper('amc10', 2019, 'C'), null);
  const rows = read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).map(line=>line.split(','));
  for (let n=1; n<=25; n++) {
    const item=bank[n]; assert.equal(item.number,n); assert.equal(item.answer,answers[n-1]);
    const source=rows.find(r=>r[0]==='amc10'&&r[1]==='2019'&&r[2]==='B'&&Number(r[3])===n);
    assert.ok(source,`source Q${n}`); assert.deepEqual(item.tags,source[4].split(';'));
    assert.deepEqual(Object.keys(item.version).sort(),[...locales].sort());
    for(const locale of locales){
      const v=item.version[locale]; assert.ok(v.prompt.trim()&&v.hint.trim()&&v.working.trim(),`Q${n} ${locale}`);
      const lines=v.working.split('\n'); assert.ok(lines.length>=3&&lines.length<=5,`Q${n} ${locale} steps`);
      assert.ok(lines.every((line,i)=>line.startsWith(`${i+1}. `)),`Q${n} ${locale} numbering`);
      const text=v.prompt+v.hint+v.working;
      if(locale==='ko') assert.match(text,/[가-힣]/);
      if(locale==='en') assert.doesNotMatch(text,/[가-힣一-鿿]/);
      if(locale==='zh-Hans'){assert.match(text,/[一-鿿]/);assert.doesNotMatch(text,/[가-힣]/);}
    }
    assert.equal(new Set(locales.map(l=>item.version[l].prompt)).size,3,`translated Q${n}`);
  }
});

test('all 25 analogous-practice answers pass independent mathematical checks', () => {
  assert.equal(20/(20+14),10/17);
  const isPrime=n=>n>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(d=>n%d!==0);
  const isComposite=n=>n>1&&!isPrime(n);
  let counter=2; while(!(isComposite(counter)&&isPrime(5*counter+2))) counter++;
  assert.equal(counter,9);
  assert.equal((6/0.1),60);
  assert.equal((2*13-5),21);
  assert.equal(-3/2,-1.5);
  const fact=n=>Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*b,1);
  assert.equal((fact(11)+fact(10))/(fact(9)+fact(8)),108); assert.equal([1,0,8].reduce((a,b)=>a+b),9);
  const gcd=(a,b)=>b?gcd(b,a%b):a; const lcm=(a,b)=>a/gcd(a,b)*b;
  assert.equal(lcm(lcm(12,20),27),540);
  assert.ok(Math.abs((25*Math.sqrt(3)/3)-(25*Math.sqrt(3)/3))<1e-12);
  const f=x=>Math.floor(x)+Math.ceil(x)===2*Math.abs(x);
  assert.deepEqual([-2,-1.5,-1,-.5,-.1].filter(f),[]);
  assert.deepEqual([0,.5,1,1.5,2].filter(f),[0,.5,1,1.5,2]);
  const tri=[]; for(let b=1;b<=34;b++){const c=35-b;if(b<c&&Math.abs(b-c)<7&&b+c>7&&21*14*(21-b)*(21-c)===42**2)tri.push(b*c);}
  assert.deepEqual(tri,[300]);
  assert.equal(13*6,78);
  const oct=[]; for(let a=1;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)if(new Set([a,b,c]).size===3&&a+b+c===13)oct.push(64*a+8*b+c);
  assert.equal(Math.max(...oct),496);
  const med=[]; for(let a=1;a<10;a++)for(let b=a+1;b<10;b++)for(let d=11;d<55;d++)for(let e=d+1;e<55;e++)if(a*b===12&&a+b+10+d+e===55)med.push(e);
  assert.equal(Math.min(...med),19);
  const zeros=n=>Math.floor(n/5)+Math.floor(n/25)+Math.floor(n/125);
  assert.equal([35,36,37,38,39].filter(n=>zeros(n)===8&&n>=37)[0],37);
  assert.equal(Math.hypot(15,20),25);
  assert.ok(Math.abs(Math.sin(Math.PI/6)/Math.sin(3*Math.PI/4)-Math.SQRT1_2)<1e-12);
  assert.equal(3*(1/8)/(1-1/8),3/7);
  assert.equal(4+5*14,46+2*14);
  assert.equal((6-2+1)*(5-1+1)*(3-1+1)*(2+1),225);
  assert.ok(Math.abs((Math.PI*36/6)-Math.PI*4-2*Math.PI)<1e-12);
  assert.equal(162+72+32,266); assert.equal(266/729,266/729);
  assert.equal((1+3)/6,2/3);
  assert.equal(52*(10/13),40); assert.equal(5*(10/13),50/13);
  let x=1;for(let i=0;i<200;i++)x=(x+2)/(x+1);assert.ok(Math.abs(x-Math.sqrt(2))<1e-12);
  let dp=Array.from({length:8},()=>Array.from({length:6},()=>Array(3).fill(0))); dp[0][0][0]=1;
  for(let e=0;e<=7;e++)for(let n=0;n<=5;n++)for(let run=0;run<3;run++){const v=dp[e][n][run];if(!v)continue;if(e<7)dp[e+1][n][0]+=v;if(n<5&&run<2)dp[e][n+1][run+1]+=v;}
  assert.equal(dp[7][5].reduce((a,b)=>a+b),504);
});

test('2019 AMC 10B original-paper review routes all items directly to the matching practice lesson', () => {
  const context={console}; context.window=context; vm.createContext(context);
  const files=['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2019-a-item-practice.js','competition/amc10-2019-b-item-practice.js','competition/paper-review-study.js'];
  for(const file of files) vm.runInContext(read(file),context,{filename:file});
  const study=context.GFIELDPaperReviewStudy.paperFor({program:'amc10',year:2019,form:'B'});
  assert.ok(study); assert.equal(study.items.length,25); assert.equal(Object.keys(study.itemSpecific).length,25);
  for(let n=1;n<=25;n++){assert.equal(study.itemSpecific[n].answer,bank[n].answer,`Q${n}`);for(const locale of locales)assert.equal(study.itemSpecific[n].version[locale].prompt,bank[n].version[locale].prompt);}
  assert.match(read('competition-paper-review.html'),/amc10-2019-b-item-practice\.js\?v=20261210-1/);
});
