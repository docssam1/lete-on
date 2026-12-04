const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2022-a.json');
const other=require('../competition/paper-solutions/amc10-2022-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const {validateSolutions}=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=n=>pack.items[n-1].result;
const gcd=(a,b)=>b===0?a:gcd(b,a%b);

test('2022 AMC 12 A validates 25 questions in three languages and keeps duplicate questions on their respective paper',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(row=>row.answer).join(''),'DEBBCDDAAEEBACDDAADBEADEE');
  assert.equal(catalog.solutionEntryFor('amc12',2022,'A').url,'./competition/paper-solutions/amc12-2022-a.json');
  for(const [amc10,amc12] of [[1,1],[3,2],[7,4],[8,6],[9,7],[12,9],[16,15],[18,18],[22,19],[23,20],[24,24]]){
    assert.deepEqual(other.items[amc10-1].versions,items[amc12-1].versions);
    assert.notEqual(other.items[amc10-1].sourceUrl,items[amc12-1].sourceUrl);
  }
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('independently count distance layers, matchings and square triangular numbers',()=>{
  let points=0;
  for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++)points+=Number(Math.abs(x)+Math.abs(y)<=20);
  assert.equal(result(5),String(points));
  function match(left,choices){
    if(left===0)return 1;
    return choices.filter(n=>n>=2*left).reduce((total,n)=>total+match(left-1,choices.filter(choice=>choice!==n)),0);
  }
  assert.equal(result(10),String(match(7,[8,9,10,11,12,13,14])));
  const square=[];
  for(let n=1;n<350;n++){
    const value=n*(n+1)/2;
    if(Number.isInteger(Math.sqrt(value)))square.push(value);
  }
  assert.deepEqual(square,[1,36,1225,41616]);
  assert.equal(result(16),String([...String(square[3])].reduce((sum,d)=>sum+Number(d),0)));
});

test('recompute the tetrahedron, complex plane and trigonometric results independently',()=>{
  const c=[0,Math.sqrt(3)/2,0],d=[0,1/(2*Math.sqrt(3)),Math.sqrt(2/3)];
  const cosine=c.reduce((sum,value,i)=>sum+value*d[i],0)/(Math.hypot(...c)*Math.hypot(...d));
  assert.ok(Math.abs(cosine-1/3)<1e-12);
  assert.equal(result(12),'1/3');
  assert.equal(result(13),String(Math.round(2*Math.hypot(3,4)+Math.PI)));
  const [a,b]=[Math.log10(5),Math.log10(20)];
  assert.ok(Math.abs(a**3+b**3+Math.log10(8)*Math.log10(.25)-Number(result(14)))<1e-12);
  for(const cos of [-.5,.25,.75]){
    const x=Math.acos(cos), a=2*cos-1;
    assert.ok(Math.abs(a*(Math.sin(x)+Math.sin(2*x))-Math.sin(3*x))<1e-12);
  }
  function area(real){
    const imag=Math.sqrt(10-real**2), points=[[real,imag],[real,-imag],[real/10,-imag/10],[real/10,imag/10]];
    return Math.abs(points.reduce((sum,[x,y],i)=>{
      const [u,v]=points[(i+1)%4];return sum+x*v-u*y;
    },0))/2;
  }
  assert.ok(Math.abs(area(Math.sqrt(5))-area(-Math.sqrt(5)))<1e-12);
  for(const u of [-3,-2,-1,0,1,2,3])assert.ok(area(u)<area(Math.sqrt(5)));
  const options=[4.5,5,5.5,6,6.5];
  for(const c of [2*Math.sqrt(5),-2*Math.sqrt(5)]){
    assert.equal(result(22),String(options.reduce((near,value)=>Math.abs(c-value)<Math.abs(c-near)?value:near)));
  }
});

test('track the reduced harmonic sum and enumerate all integer tangent segments',()=>{
  let numerator=0,denominator=1,lcm=1;
  const reductions=[];
  for(let n=1;n<=22;n++){
    lcm=lcm*n/gcd(lcm,n);
    numerator=n*numerator+denominator;
    denominator*=n;
    const common=gcd(numerator,denominator);
    numerator/=common;denominator/=common;
    if(denominator<lcm)reductions.push(n);
  }
  assert.deepEqual(reductions,[6,7,8,18,19,20,21,22]);
  assert.equal(result(23),String(reductions.length));
  function lengths(r){
    const hits=[];
    // A tangent line must have (a−2r)(b−2r)=2r², so both intercepts are at most 2r+2r².
    const limit=2*r+2*r*r;
    for(let a=1;a<=limit;a++)for(let b=1;b<=limit;b++){
      const c=Math.sqrt(a*a+b*b);
      if(!Number.isInteger(c)||Math.abs(r*(a+b)-a*b)!==r*c)continue;
      const t=(r*b+a*(a-r))/(c*c);
      if(t>0&&t<1)hits.push(c);
    }
    return hits;
  }
  assert.deepEqual([1,2,3,4,5].map(r=>lengths(r).length),[2,4,6,6,6]);
  const hits=lengths(6).sort((a,b)=>a-b);
  assert.deepEqual(hits,[5,5,29,29,30,30,34,34,39,39,50,50,85,85]);
  assert.equal(result(25),String(hits.at(-1)/hits[0]));
});
