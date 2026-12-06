const {test}=require('node:test'), assert=require('node:assert/strict');
const bank=require('../competition/amc8-review-practice.js');
const accepts=require('../competition/paper-review-study.js').accepts;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const oddRuns=sum=>range(1,sum).filter(i=>i%2).flatMap(i=>range(i+2,sum).filter(j=>j%2&&(i+j)*((j-i)/2+1)/2===sum)).length;
function permutations(seq){return seq.length?seq.flatMap((v,i)=>permutations(seq.filter((_,j)=>j!==i)).map(t=>[v,...t])):[[]];}
function medianMinimum(){let best=9;for(const p of permutations(range(1,9))){const med=[0,3,6].map(i=>p.slice(i,i+3).sort((a,b)=>a-b)[1]);best=Math.min(best,med.sort((a,b)=>a-b)[1]);}return best;}
function sumAreas(){let total=0;function walk(x,y,area){if(x===2&&y===2){total+=area;return;}if(x<2)walk(x+1,y,area+y);if(y<2)walk(x,y+1,area);}walk(0,0,0);return total;}
const independent={
  2025:()=>[4+6/2,2*100+3*10+4,5*16/10,50-9*3,Math.abs(7-2)+Math.abs(5-1),[3,5,7,8].find(n=>(23-n)%8===0),18-7,Math.sqrt(96/6)**3,(13+19)/2,24+21-6,2*3/3,(Math.min(10,6)/2)**2,range(1,14).filter(n=>n%4===1).length,5*7-3-5-9-11,Math.max(...permutations([1,3,6,10]).map(([a,b,c,d])=>Math.abs(a-b)+Math.abs(c-d))),1+2+3+4+2*4,90/3*3/5,Math.sqrt(25),(3/3+3/6)*60,2,3,range(1,23).filter(c=>(23-c)%(c+1)===0&&23-c>=c+1).length,range(2,575).find(k=>575%k===0),range(1,24).filter(a=>(24-3*a)>0&&(24-3*a)%2===0).length,sumAreas()],
  2026:()=>[2+3-4+5+6-7+8+9-10,36+16+4,9+12+Math.hypot(9,12),100*.75*1.2,(3-90/40)*60,12*8-10*6,45*8/5,range(1,100).find(n=>36*n%100===0),Math.sqrt(4*Math.sqrt(81)),Math.max(0,4,4-3,4-3+6),2*(2+3+5)/4,Math.min(...[1,2,3,4,5].filter(b=>3-b>0&&3-b<6-b&&b!==3-b&&6-b!==b&&6-b!==3-b).map(b=>6-b)),25-4*1*4/2,(28+36)/4*3,4*2,range(10,99).filter(k=>Math.floor(k/10)%2===0&&k%10%2===0&&k%4===0).length,permutations([1,2,3,4]).filter(p=>Math.abs(p.indexOf(1)-p.indexOf(2))===1&&Math.abs(p.indexOf(3)-p.indexOf(4))===1&&p.indexOf(1)<p.indexOf(3)).length,oddRuns(24),48/4,(4+3),3,medianMinimum(),3*4,range(1,6).reduce((s,n)=>s+Math.floor(n/3),0),21-1-2-3]
};
for(const year of [2025,2026])test(year+' has an independently checked practice answer and three language versions per published solution',()=>{
 const p=bank.forPaper('amc8',year,''),orig=require('../competition/paper-solutions/amc8-'+year+'.json');
 assert.deepEqual(Object.keys(p).map(Number),orig.items.map(q=>q.number));
 const expected=independent[year]();for(const q of orig.items){const i=p[q.number];assert.equal(i.answer,expected[q.number-1],'Q'+q.number);
 for(const [lang,v] of Object.entries(i.version)){assert.ok(v.prompt&&v.hint&&v.working);assert.notEqual(v.prompt,v.hint);assert.ok(lang==='en'?/[a-z]/i.test(v.prompt):lang==='ko'?/[가-힣]/.test(v.prompt):/[\u3400-\u9fff]/.test(v.prompt));}}
});
test('no unrelated paper or form gets a practice set',()=>{for(const args of [['amc8',2017,''],['amc8',2026,'A'],['aime',2026,''],['amc10',2026,'']])assert.equal(bank.forPaper(...args),null);});

for(const year of [2018,2019,2020,2022,2023,2024,2025,2026])test(year+' provides 25 direct three-language practice items for the whole paper',()=>{
 const set=bank.forPaper('amc8',year,'');assert.ok(set);assert.deepEqual(Object.keys(set).map(Number).sort((a,b)=>a-b),Array.from({length:25},(_,i)=>i+1));
 const source=require('../competition/paper-solutions/amc8-'+year+'.json');assert.equal(source.items.length,25);
 for(const q of source.items){const item=set[q.number];assert.equal(accepts(item.answer,item.answer),true,'answer must be gradeable: q'+q.number+' '+item.answer);for(const lang of ['ko','en','zh-Hans']){const v=item?.version?.[lang];assert.ok(v?.prompt?.trim()&&v?.hint?.trim()&&v?.working?.trim(),'q'+q.number+' '+lang);assert.notEqual(v.prompt.trim(),v.working.trim());}}
});
