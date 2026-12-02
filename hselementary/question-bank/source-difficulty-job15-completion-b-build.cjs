"use strict";

// Reuses the existing, independently reviewed similar-question builders without
// changing their normal pools. Only build-time cases are replaced in an isolated VM.
// Run from any directory: node source-difficulty-job15-completion-b-build.cjs
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const ROOT = __dirname;
const OUTPUT = path.join(ROOT, "source-difficulty-job15-completion-b.js");
const PREFIX = "5-2-u2-practice-";
const modules = {
  46: "source-5-2-u2-p80-q46-similar.js",
  47: "source-5-2-u2-p80-q47-similar.js",
  48: "source-5-2-u2-p80-q48-similar.js",
  49: "source-5-2-u2-p81-q49-similar.js",
  50: "source-5-2-u2-p81-q50-similar.js",
  51: "source-5-2-u2-p81-q51-similar.js",
  52: "source-5-2-u2-p81-q52-similar.js"
};
const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
const F = (n,d=1) => { const g=gcd(n,d); return [n/g,d/g]; };
const add = (a,b) => F(a[0]*b[1]+b[0]*a[1], a[1]*b[1]);
const sub = (a,b) => F(a[0]*b[1]-b[0]*a[1], a[1]*b[1]);
const mul = (a,b) => F(a[0]*b[0], a[1]*b[1]);
const text = f => f[1]===1 ? String(f[0]) : `${f[0]}/${f[1]}`;
const mixed = f => {
  const whole=Math.floor(f[0]/f[1]), rest=f[0]%f[1];
  return rest ? `${whole ? `${whole} ` : ""}${rest}/${f[1]}` : String(whole);
};

function load(number, replacementCases) {
  let code = fs.readFileSync(path.join(ROOT, modules[number]), "utf8");
  if (replacementCases) {
    assert.match(code, /^const cases=.*$/m, "Expected one explicit source case declaration");
    code = code.replace(/^const cases=.*$/m,
      `const cases=Object.freeze(${JSON.stringify(replacementCases)}.map(Object.freeze));`);
    // The source cases never used 8, 10 or 11. Match the spoken Korean final
    // digit for the new multipliers, without editing the normal source module.
    if (number===46) code=code.replace('(k===3||k===6||k===7)', '[0,1,3,6,7,8].includes(k%10)');
  }
  const context = { module:{exports:{}} };
  context.window = context;
  vm.runInNewContext(code, context, {filename:modules[number],timeout:2000});
  return context.module.exports;
}

const cases = {
  46: {
    easy:[[1,2,2,1,4],[1,3,2,1,6],[2,3,2,1,6],[1,4,3,1,4],[3,4,2,1,4],[1,5,3,1,5],[2,5,3,1,5],[5,6,3,1,6],[3,5,4,1,5]],
    hard:[[17,12,8,5,12],[23,15,7,7,15],[29,18,9,5,18],[31,20,8,3,10],[37,24,7,5,12],[41,30,11,7,15],[43,28,9,3,14],[47,36,10,5,18],[53,40,12,3,8]]
  },
  47: {
    easy:[[1,2,1,3],[2,3,1,3],[3,4,1,4],[3,4,1,2],[2,5,1,5],[3,5,1,5],[3,5,2,5],[5,6,1,6],[5,6,1,3]],
    hard:[[7,12,5,18],[11,15,7,20],[9,14,5,21],[13,16,7,24],[11,18,7,30],[13,20,11,28],[17,24,5,16],[19,30,11,20],[13,21,11,18]]
  },
  48: {
    easy:[[1,3],[2,3],[3,4],[3,5],[4,5],[1,7],[3,7],[1,8],[1,9]],
    hard:[[5,12],[7,12],[5,14],[7,16],[9,20],[11,20],[7,15],[11,18],[13,24]]
  },
  49: {
    easy:[[1,2,1,2],[1,3,1,2],[2,3,1,2],[1,2,1,3],[2,3,1,3],[1,4,1,3],[1,2,2,3],[2,3,2,3],[3,4,1,2]],
    hard:[[13,7,3,5],[17,9,4,7],[19,11,5,8],[23,12,7,9],[29,15,5,7],[31,18,7,11],[37,20,8,13],[41,21,9,14],[43,24,7,12]]
  },
  51: {
    easy:[[1,4,1,4,3],[1,4,1,4,5],[1,4,1,4,7],[1,3,1,4,3],[1,3,1,4,5],[1,3,1,4,7],[1,4,1,3,3],[1,4,1,3,5],[1,4,1,3,7]],
    // The last value is calculated below so that the final distance is natural.
    hard:[[2,7,1,4,6],[3,8,1,5,7],[2,9,2,7,12],[3,10,2,7,7],[3,11,1,4,8],[2,11,2,5,4],[3,13,2,7,2],[4,15,2,7,3],[2,13,3,8,5]].map(([bn,bd,tn,td,m])=>{
      const bus=F(bn,bd),taxi=mul(sub(F(1),bus),F(tn,td));
      const remain=sub(sub(sub(F(1),bus),taxi),add(mul(bus,F(1,2)),taxi));
      assert(remain[0]>0); return [bn,bd,tn,td,remain[0]*m];
    })
  },
  52: {
    // Equal left/right divisions make the corner-area reasoning shorter.
    easy:[[1,1,1,1],[1,2,1,2],[2,1,2,3],[2,2,2,4],[3,2,3,5],[3,3,3,6],[4,2,4,7],[4,3,4,8],[2,4,2,9]],
    // Unequal left/right divisions require all three corner areas separately.
    hard:[[1,1,2,13],[1,3,2,14],[1,4,3,15],[2,1,3,16],[2,4,1,17],[3,1,4,18],[3,4,1,19],[4,2,1,20],[4,4,2,21]]
  }
};

function transportSolution(api, tuple) {
  const [bn,bd,tn,td,left]=tuple;
  const bus=F(bn,bd), rate=F(tn,td),taxi=mul(sub(F(1),bus),rate);
  const subway=add(mul(bus,F(1,2)),taxi);
  const remain=sub(sub(sub(F(1),bus),taxi),subway);
  const unit=left/remain[0],total=unit*remain[1];
  assert(Number.isInteger(unit) && Number.isInteger(total));
  return `<div data-source-answer="${api.source}"><p>전체 거리를 1로 보면, 택시로 간 거리는 (1−${text(bus)})×${text(rate)}=${text(taxi)}입니다. 지하철로 간 거리는 ${text(bus)}×1/2+${text(taxi)}=${text(subway)}입니다.</p><p>남은 거리는 전체의 1−${text(bus)}−${text(taxi)}−${text(subway)}=${text(remain)}입니다. 전체를 똑같이 ${remain[1]}부분으로 나눈 것 중 ${remain[0]}부분이 ${left}km입니다.</p><p>한 부분은 ${left}÷${remain[0]}=${unit}(km)이므로, 전체 거리는 ${unit}×${remain[1]}=<strong>${total}km</strong>입니다.</p></div>`;
}

function fifthsSolution(api, tuple) {
  const [l,m,p,scale]=tuple;
  const a=l*p,b=(5-l)*m,c=(5-p)*(5-m),shaded=25-a-b-c;
  const area=shaded*scale,total=25*scale;
  return `<div data-source-answer="${api.source}"><p>밑변의 길이가 같으면 삼각형의 넓이는 높이에 따라, 높이가 같으면 밑변의 길이에 따라 달라집니다. 전체 넓이를 1로 보면 색칠하지 않은 세 삼각형의 넓이는 각각 ${l}/5×${p}/5=${a}/25, ${5-l}/5×${m}/5=${b}/25, ${5-p}/5×${5-m}/5=${c}/25입니다.</p><p>색칠한 부분은 전체의 1−(${a}/25+${b}/25+${c}/25)=${shaded}/25입니다. 전체를 넓이가 같은 25부분으로 나누면 ${shaded}부분이 ${area}cm²입니다.</p><p>한 부분의 넓이는 ${area}÷${shaded}=${scale}(cm²)이므로 전체 넓이는 ${scale}×25=<strong>${total}cm²</strong>입니다.</p></div>`;
}

// Keep the source's two-square operation and visual renderer. The original
// one-parameter sequence cannot supply nine easier new questions, so use new
// rational inputs to the same two-square layout.
function matrices(api, level) {
  const blanks = level==="easy"
    ? [[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,5],[3,4],[3,5]]
    : [[3,14],[5,18],[7,20],[5,16],[7,24],[11,30],[9,28],[11,36],[13,40]];
  return blanks.map(([n,d],i)=>{
    const blank=F(n,d),p=level==="easy"?2+i%3:7+i;
    const firstA=F(p+1,p),firstD=F(2*p,p+1);
    const coefficient=level==="easy"?2:3+i%3;
    const known=mul(firstA,firstD);
    const secondA=level==="easy"?F(1,2):F(5,6);
    const secondD=F(level==="easy"?4+2*(i%3):7+i);
    const secondB=level==="easy"?F(1,2):F(3,4);
    const secondC=level==="easy"?F(1):F(4+i,9);
    const second=sub(mul(secondA,secondD),mul(secondB,secondC));
    const first=sub(known,mul(F(coefficient),blank));
    const target=add(first,second),gap=sub(known,first);
    assert(first[0]>=0 && target[0]>0);
    const matrix=api.matrix;
    const prompt=`<div data-source-item-id="${api.source}" data-pool-index="${i}"><p>${matrix('㉮','㉯','㉰','㉱')}=㉮×㉱−㉯×㉰와 같이 약속할 때, □ 안에 알맞은 기약분수를 구하여라.</p><p class="u2p81-expression">${matrix(mixed(firstA),'□',String(coefficient),mixed(firstD))} + ${matrix(mixed(secondA),mixed(secondB),mixed(secondC),mixed(secondD))} = ${mixed(target)}</p></div>`;
    const solution=`<div data-source-answer="${api.source}"><p>둘째 약속 계산은 ${mixed(secondA)}×${mixed(secondD)}−${mixed(secondB)}×${mixed(secondC)}=${mixed(second)}입니다.</p><p>두 약속 계산의 합이 ${mixed(target)}이므로 첫째 약속 계산의 값은 ${mixed(target)}−${mixed(second)}=${mixed(first)}입니다.</p><p>첫째 칸에서 이미 아는 두 수의 곱은 ${mixed(firstA)}×${mixed(firstD)}=${mixed(known)}입니다. 여기에서 뺀 수는 ${mixed(known)}−${mixed(first)}=${mixed(gap)}이고, 이는 □를 ${coefficient}배 한 값입니다.</p><p>따라서 □는 ${mixed(gap)}÷${coefficient}=<strong>${text(blank)}</strong>입니다.</p></div>`;
    return {prompt,answer:text(blank),solution,answerVisual:""};
  });
}

function normalizedPrompt(prompt) {
  return prompt.replace(/\sdata-(?:source-item-id|pool-index)="[^"]*"/g,"")
    .replace(/\s+/g," ").trim();
}

function generate() {
  const result={};
  for (const number of Object.keys(modules).map(Number)) {
    const original=load(number), entry={};
    const normal=new Set(original.cases.map((_,i)=>normalizedPrompt(original.build(i).prompt)));
    const seen=new Set();
    for (const level of ["easy","hard"]) {
      if (number===50) entry[level]=matrices(original,level);
      else {
        const api=load(number,cases[number][level]);
        entry[level]=cases[number][level].map((tuple,i)=>{
          const q=api.build(i);
          let solution=q.solution;
          if(number===51) solution=transportSolution(api,tuple);
          if(number===52) solution=fifthsSolution(api,tuple);
          return {prompt:q.prompt,answer:String(q.answer),solution,answerVisual:""};
        });
      }
      assert.equal(entry[level].length,9);
      assert.equal(new Set(entry[level].map(q=>q.answer)).size,9,`${original.source}/${level}: repeated answer`);
      for (const item of entry[level]) {
        const key=normalizedPrompt(item.prompt);
        assert(!normal.has(key),`${original.source}/${level}: repeats normal question`);
        assert(!seen.has(key),`${original.source}/${level}: repeats new question`);
        assert(!/NaN|undefined|Infinity/.test(JSON.stringify(item)));
        seen.add(key);
      }
    }
    result[original.source]=entry;
  }
  assert.equal(Object.keys(result).length,7);
  return result;
}

const data=generate();
const output=`// Generated by source-difficulty-job15-completion-b-build.cjs.\n// PR #1613: seven missing fixed pools, each easy 9 / hard 9.\n// Original normal builders, curriculum, student identifiers and selection rules are unchanged.\n(function(root){\n  "use strict";\n  Object.assign(root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {}, ${JSON.stringify(data,null,2)});\n})(typeof window!=="undefined"?window:globalThis);\n`;
if (process.argv.includes("--check")) {
  assert.equal(fs.readFileSync(OUTPUT,"utf8"),output,"Regenerate completion-b data");
} else fs.writeFileSync(OUTPUT,output);
console.log(JSON.stringify({types:7,items:126,normalUnchanged:true,reproducible:true,output:path.basename(OUTPUT)}));
