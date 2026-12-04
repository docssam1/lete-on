const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({window:{}}),src=path.join(__dirname,'../prototypes');
for(const file of ['motion-ink','motion-handwriting','motion-2023-first','motion-2023-geometry','motion-2023-middle','motion-2023-last'])
  vm.runInContext(fs.readFileSync(path.join(src,file+'.js'),'utf8'),ctx,{filename:file});
const pack=require('../competition/paper-solutions/amc8-2023.json'),render=ctx.window.GFIELDProcess2023,cues=ctx.window.GFIELDProcessCues2023;
const geometry=svg=>svg.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g,'');
test('every original has mathematically moving shapes and synchronized cues in all three languages',()=>{
  assert.equal(Object.keys(render).length,25);assert.deepEqual(Object.keys(render),Object.keys(cues));
  for(const item of pack.items)for(let s=1;s<=item.versions.ko.steps.length;s++)for(let l=0;l<3;l++){
    const shapes=new Set(),captions=new Set(),description='Q'+item.number+' step '+s+' locale '+l;
    for(const p of [0,.15,.35,.5,.68,.85,1]){
      const svg=render[item.number](s,p,l),cue=cues[item.number](s,p,l);
      assert.doesNotMatch(svg,/NaN|Infinity|undefined/,description);assert.match(svg,/<(?:rect|path|line|circle|polygon)\b/,description);
      shapes.add(geometry(svg));assert.ok(cue?.trim(),description);captions.add(cue);assert.doesNotMatch(cue,/undefined|NaN/);
    }
    assert.ok(shapes.size>=3,description+' changes actual geometry');
    assert.ok(captions.size>=2,description+' explains changes in the picture');
  }
});

test('the revised drawings show the key calculation from each selected MAA solution',()=>{
  const calculations = [
    [11,2,'4,800','5,000'],
    [11,3,'300,000,000','5,000','60,000'],
    [12,3,'4π − 2π = 2π','11π','36'],
    [16,1,'21 = 7 × 3'],
    [16,3,'140 − 7 = 133','140 − 6 = 134'],
    [18,2,'2025','2030','2035','12 = 3 × 4'],
    [19,3,'5 : 12'],
    [21,2,'15 − 3 = 12 = 4 + 8'],
    [23,3,'4 × 4⁵ = 4⁶','4⁹'],
    [24,3,'h² − 11² = (h − 5)²','10h = 146','= 14.6']
  ];
  for(const [question,stage,...expected] of calculations){
    const svg=render[question](stage,1,1);
    for(const value of expected)assert.ok(svg.includes(value), 'Q'+question+' stage '+stage+' should show '+value);
  }
});
