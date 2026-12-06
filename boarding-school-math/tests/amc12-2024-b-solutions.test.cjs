const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2024-b.json');
const amc10=require('../competition/paper-solutions/amc10-2024-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const {validateSolutions}=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('AMC 12 B registers the correct paper order, three languages, and distinct source links',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'BBEDBBCCBCEDCBBACBBCCCBBA');
  assert.equal(catalog.solutionEntryFor('amc12',2024,'B').url,'./competition/paper-solutions/amc12-2024-b.json');
  const shared=[[1,1],[2,2],[3,3],[4,4],[5,5],[7,11],[9,14],[10,15],[14,18],[16,22],[18,23]];
  for(const [newNumber,oldNumber] of shared){
    const item=items[newNumber-1], other=amc10.items[oldNumber-1];
    assert.deepEqual(item.versions,other.versions);
    assert.equal(item.result,other.result);
    assert.notEqual(item.sourceUrl,other.sourceUrl);
  }
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('independently check the base, logarithm, sine mean and complex polygon',()=>{
  assert.equal(result(6),String((5n*10n**13n).toString(5).length));
  const x=Number(result(8));
  assert.ok(Math.abs(Math.log2(x)*Math.log(x)/Math.log(3)/(Math.log2(x)+Math.log(x)/Math.log(3))-2)<1e-12);
  const sum=Array.from({length:90},(_,i)=>Math.sin((i+1)*Math.PI/180)**2).reduce((a,b)=>a+b);
  const [a,b]=result(11).split('/').map(Number);
  assert.ok(Math.abs(sum/90-a/b)<1e-12);
  const im=1.5,re=Math.sqrt(4-im**2);
  const polygon=[[0,0],[re,im],[re**2-im**2,2*re*im],[re**3-3*re*im**2,3*re**2*im-im**3]];
  const signedArea=polygon.reduce((sum,[x,y],i)=>{
    const [u,v]=polygon[(i+1)%polygon.length];return sum+x*v-y*u;
  },0)/2;
  assert.ok(Math.abs(signedArea-15)<1e-10);
  assert.equal(result(12),'3/2');
  const A=[0,1],B=[Math.log2(3),2],C=[Math.log2(7),3];
  const shoelace=Math.abs(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]))/2;
  assert.ok(Math.abs(shoelace-Math.log2(3/Math.sqrt(7)))<1e-12);
});

test('enumerate the allowed polynomial coefficients and six-ball outcomes',()=>{
  let valid=0;
  for(let a=-10;a<=10;a++)for(let b=-10;b<=10;b++){
    if(a===b)continue;
    const roots=[-6,-3,-2,-1,1,2,3,6].filter(x=>x**3+a*x**2+b*x+6===0);
    if(roots.length===3)valid++;
  }
  assert.equal(valid,4);
  assert.equal(result(17),'1/'+String(21*20/valid));
  const counts=Array(7).fill(0);
  for(let code=0;code<4**6;code++){
    let red=0,striped=0,redStriped=0;
    for(let n=code,i=0;i<6;i++,n=Math.floor(n/4)){
      const type=n%4;
      red+=Number(type<2);striped+=Number(type%2===0);redStriped+=Number(type===0);
    }
    if(6*redStriped===red*striped)counts[red]++;
  }
  assert.deepEqual(counts,[64,12,210,400,210,12,64]);
  assert.equal(result(25),String(counts.reduce((a,b)=>a+b)/4));
});

test('verify the rotation, median, primitive triangle and octagonal height by coordinates',()=>{
  const degree=Math.PI/180, radius=14/Math.sqrt(3), theta=Math.atan(5*Math.sqrt(3)/11);
  const around=[0,1,2].flatMap(i=>[i*120*degree,i*120*degree+theta]).map(a=>[radius*Math.cos(a),radius*Math.sin(a)]);
  const area=around.reduce((sum,[x,y],i)=>{
    const [u,v]=around[(i+1)%6];return sum+x*v-y*u;
  },0)/2;
  assert.ok(Math.abs(area-91*Math.sqrt(3))<1e-10);
  assert.equal(result(20),String(1+41+40*42/2+Math.hypot(40,42)/2));
  assert.ok(Math.abs(Math.atan2(3,4)+Math.atan2(5,12)+Math.atan2(33,56)-Math.PI/2)<1e-12);
  assert.equal(result(21),String(33+56+Math.hypot(33,56)));
  const octRadius=1/(2*Math.sin(Math.PI/8));
  const h=Math.sqrt((1+Math.sqrt(2))/2);
  const a=[octRadius,0,-h],d=[octRadius*Math.cos(135*degree),octRadius*Math.sin(135*degree),-h];
  assert.ok(Math.abs(a.reduce((dot,x,i)=>dot+x*d[i],0))<1e-12);
});

test('enumerate triangle sides and check altitude triples with exact integer arithmetic',()=>{
  let perimeter=Infinity;
  for(let a=1;a<=15;a++)for(let b=1;b<=15;b++)for(let c=1;c<=15;c++){
    if(2*Math.max(a,b,c)>=a+b+c)continue;
    const cosA=(b*b+c*c-a*a)/(2*b*c),cosB=(a*a+c*c-b*b)/(2*a*c);
    if(cosA>0&&Math.abs(2*cosA*cosA-1-cosB)<1e-12)perimeter=Math.min(perimeter,a+b+c);
  }
  assert.equal(result(22),String(perimeter));
  const triples=[];
  for(let a=1;a<=9;a++)for(let b=a;b<=9;b++)for(let c=b;c<=9;c++){
    if(b*c>=a*c+a*b)continue;
    if((a*b*c)%(a*b+a*c+b*c)===0)triples.push([a,b,c]);
  }
  assert.deepEqual(triples,[[3,3,3],[6,6,6],[9,9,9]]);
  assert.equal(result(24),String(triples.length));
});
