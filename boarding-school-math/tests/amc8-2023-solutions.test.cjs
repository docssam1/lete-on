const {test}=require('node:test'),assert=require('node:assert/strict'),data=require('../competition/paper-solutions/amc8-2023.json');
const keys=require('../competition/amc-original-answer-key-reference.js'), catalog=require('../competition/paper-edition-catalog.js'),layout=require('../shared/paper-edition-layout.js'),value=n=>data.items[n-1].result;
test('verified, independently authored solutions have math, checks, correct keys and exact original routes across all languages',()=>{
 assert.deepEqual(layout.validateSolutions(data,{program:'amc8',year:2023,form:''},keys).languages,['en','ko','zh-Hans']);
 assert.equal(catalog.solutionEntryFor('amc8',2023,'').url,'./competition/paper-solutions/amc8-2023.json');
 assert.equal(catalog.entryFor('amc8',2023,''),null);
 for(const x of data.items)for(const v of Object.values(x.versions)){assert(v.steps.length>=2);assert.equal(new Set(v.steps).size,v.steps.length);assert(v.check&&v.title);}
});
test('original computations agree independently for limited stamps, lily pad jumps, partitions and the final arithmetic progression',()=>{
 let stamp=-Infinity;for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=20;c++)if(5*a+10*b+25*c===710)stamp=Math.max(stamp,a+b+c);
 assert.equal(+value(14),stamp);
 let jump;for(let k=1;k<500&&!jump;k++)for(let j=0;j<=k;j++)if(5*(k-j)-3*j===2023){jump=k;break;}assert.equal(+value(18),jump);
 const groups=[];for(let i=1;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++)if(i+j+k===15)groups.push([i,j,k]);
 let cnt=0;for(let a=0;a<groups.length;a++)for(let b=a+1;b<groups.length;b++)for(let c=b+1;c<groups.length;c++)if(new Set([...groups[a],...groups[b],...groups[c]]).size===9)cnt++;assert.equal(+value(21),cnt);
 const matches=[];for(let a=1;a<=10;a++)for(let d=1;d<=25;d++){const b=a+d,z=a+14*d;if(b>=13&&b<=20&&z>=241&&z<=250)matches.push(a+13*d);}
 assert.deepEqual(matches,[224]);assert.equal(+value(25),[...String(224)].reduce((s,i)=>s+Number(i),0));
});
