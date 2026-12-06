// Single-line pen strokes for expressions on the worked diagrams.
(() => {
  'use strict';

  // Coordinates use a 10-unit writing height. A pipe separates lifts of the pen.
  const glyphs = {
    '0': '5.1,1.6 3.5,.7 2.1,1.2 1,2.9 .6,5.5 .9,8 2.2,9.5 4,9.7 5.5,8.5 6.1,6.1 6.1,3.4 5.1,1.6',
    '1': '1,3 4,1 3.7,10',
    '2': '0.6,2.9 1.3,1.5 2.6,.7 4.4,.7 5.6,1.7 5.7,3.1 4.8,4.7 1,9.6 6.3,9.5',
    '3': '.6,1.9 2.2,.8 4.4,.7 5.5,1.6 5.1,3.2 3.7,4.5 2.7,4.8 4.4,4.9 5.7,5.9 6,7.5 5,9.1 3.5,9.7 1.8,9.5 .6,8.6',
    '4': '4.2,.7 .7,6.2 6.4,6.1|4.7,3.2 4.5,9.8',
    '5': '6,.85 1.5,1 1.1,4.8 3.3,4.4 5.1,5.1 5.9,6.6 5.6,8.4 4.3,9.6 2.2,9.6 .65,8.8',
    '6': '5.9,1.3 4.4,.9 3.1,1.4 1.8,3 .9,5.7 .8,7.4 1.5,9 2.9,9.7 4.7,9.6 6,8.5 6.2,6.8 5.3,5.5 3.6,5 2.1,5.5 .9,6.6',
    '7': '.65,1.1 6.15,.9 4.5,4.1 3.15,6.7 2.35,9.6',
    '8': '3.35,4.9 1.9,4 .95,2.65 1.6,1.2 3.3,.75 5.1,1.05 5.8,2.55 5.1,3.95 3.35,4.9 1.65,5.9 .85,7.45 1.45,9 3.35,9.7 5.3,9.25 6.05,7.7 5.4,6.1 3.35,4.9',
    '9': '5.9,4.9 4.5,5.7 2.9,5.7 1.5,5 1,3.7 1.2,2.2 2.5,1 4.3,.8 5.7,1.8 6.2,3.5 6,6.1 5.3,8 4.2,9.6',
    'π': '.1,4 1.6,2.9 7.2,3.1|2,3.5 1.7,7.2 .7,9.5|5.2,3.5 5,7.2 5.3,9.1 6.4,9.5 7.1,8.9',
    'r': '1.2,3.9 1,9.7|1.2,6.5 2.4,4.8 3.9,4 5.1,4.4',
    'n': '1.3,4 1.1,9.5|1.3,7.4 2.7,4.7 4.1,4 5.4,4.8 5.9,6.1 5.8,9.6',
    'a': '5.4,5.1 4,4.2 2.5,4.4 1.4,5.7 .8,7.6 1.4,9.1 2.8,9.4 4.1,8.6 5.1,6.1|5.4,4.8 5,8.3 5.6,9.6 6.8,9.2',
    'b': '1.8,.7 1.2,9.2|1.4,6.2 3.2,4.2 4.9,4.3 6,5.5 5.7,7.4 4.6,8.9 2.7,9.4 1.3,8.9',
    's': '6,4.8 4.8,4 3,4.1 1.6,5.1 2,6.35 4.8,7.1 5.2,8.2 4.3,9.35 2.4,9.6 1,8.8',
    'x': '1.1,4.25 5.75,9.5|5.8,4.05 1.2,9.7',
    'y': '1,4.2 1.7,7.6 3,8.3 4.5,7.2 5.4,4.3|5.4,4.3 4.4,9.2 3.4,11 2,12.1 .8,11.8',
    '(': '4.6,.3 2.9,2.6 2.1,5.3 2.4,8.3 4.1,10.4',
    ')': '2,.3 3.7,2.6 4.5,5.3 4.2,8.3 2.5,10.4',
    '√': '.3,5.2 1.9,4.9 3.2,9.5 5.6,.1 15.2,.1',
    'A': '.4,9.7 3.5,.8 7,9.6|1.7,6.5 5.8,6.3',
    'P': '1,9.8 1.2,1.3 4,.8 5.8,1.5 6.5,3.2 5.6,4.8 3.8,5.4 1.2,5.3',
    'C': '6.2,1.7 4.5,.8 2.5,1.3 1,3.2 .8,6.2 1.5,8.5 3.2,9.7 5.1,9.6 6.4,8.3',
    'F': '1.2,9.6 1.5,1 6.5,1|1.4,5.2 5,5',
    'I': '1.4,1.2 5.5,1.1|3.6,1.2 3.4,9.6|1.3,9.7 5.7,9.6',
    'O': '4.8,1 2.8,1.2 1.3,2.9 .9,5.7 1.6,8.5 3.3,9.6 5.2,9.3 6.5,7.5 6.8,4.9 6.1,2.1 4.8,1',
    ',': '3.1,8.8 2.6,10.8 1.6,12',
    '.': '2.4,9.15 2.55,9.35',
    '°': '1.1,.8 2.2,.2 3.6,.7 4,1.9 3.5,3.1 2.2,3.6 1.1,2.9 .8,1.8 1.1,.8',
    ':': '2.4,3.2 2.5,3.35|2.4,7 2.5,7.15',
    '→': '.4,5 8.7,5|5.8,2.2 8.7,5 5.8,7.8',
    '+': '.6,5 6.5,4.8|3.4,2.1 3.3,8.1',
    '−': '.5,5 6.3,4.9',
    '<': '6.1,1.8 1.1,5.2 6.2,8.7',
    '≤': '6.1,.9 1.1,3.9 6.2,6.9|1.1,9.4 6.2,9.3',
    '>': '1.1,1.8 6.1,5.2 1,8.7',
    '✓': '.6,5.6 2.6,8.6 7.2,1.1',
    '✗': '1.1,1.5 6.4,9|6.4,1.4 1.2,9.2',
    '=': '.5,3.8 6.5,3.7|.6,6.5 6.5,6.4',
    '×': '1.2,2.7 5.8,7.7|5.8,2.8 1.3,7.8',
    '÷': '.6,5 6.4,4.9|3.5,2.2 3.6,2.35|3.4,7.8 3.5,7.95'
  };
  const strokes = Object.fromEntries(Object.entries(glyphs).map(([symbol,pattern])=>[
    symbol,pattern.split('|').map(stroke=>stroke.split(' ').map(point=>point.split(',').map(Number)))
  ]));
  const escape = value => window.GFIELDProcessInk.esc(value);
  const superscriptSymbols = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
  const normalSymbols = '0123456789+−';
  const advance = symbol => symbol===' ' ? 3.3 : symbol===','||symbol===':'||symbol==='.' ? 4 : symbol==='°' ? 5 : symbol==='→' ? 10 : superscriptSymbols.includes(symbol) ? 5 : 8;
  const widthOf = value => Array.from(value).reduce((width,symbol)=>width+advance(symbol),0);
  const fractionWidth = ([top,bottom]) => Math.max(widthOf(top),widthOf(bottom))+4;

  function write(x, axis, expression, progress, {size=22,color='#006963'}={}) {
    if(progress<=0)return '';
    const scale = size/15;
    const units = expression.reduce((width,part)=>width+(Array.isArray(part)?fractionWidth(part):widthOf(part)),0);
    const text = expression.map(part=>Array.isArray(part)?part.join('/'):part).join('');
    const paths = [];
    let cursor = -units/2;

    function letters(value,left,top,ratio=1) {
      for (const symbol of value) {
        const superscript = superscriptSymbols.indexOf(symbol);
        const small = superscript >= 0;
        const factor = ratio * (small ? .62 : 1);
        for (const points of strokes[small?normalSymbols[superscript]:symbol] ?? []) {
          paths.push(points.map(([px,py])=>[left+px*factor,top+(small?-3:0)+py*factor]));
        }
        left+=advance(symbol)*ratio;
      }
    }
    for (const part of expression) {
      if (Array.isArray(part)) {
        const [top,bottom]=part;
        const width=fractionWidth(part);
        letters(top,cursor+(width-widthOf(top)*.84)/2,-11,.84);
        paths.push([[cursor+.8,0],[cursor+width-.8,-.18]]);
        letters(bottom,cursor+(width-widthOf(bottom)*.84)/2,2.5,.84);
        cursor+=width;
      } else {
        letters(part,cursor,-5);
        cursor+=widthOf(part);
      }
    }
    let length = 0;
    const lengths = paths.map(points=>{
      const distance=points.slice(1).reduce((total,[ax,ay],index)=>{
        const [bx,by]=points[index];
        return total+Math.hypot(ax-bx,ay-by);
      },0);
      length+=distance;
      return distance;
    });
    const complete = progress>=1;
    let remaining = Math.min(1,progress)*length;
    let marks = '';
    const coordinate = value=>Math.round(value*100)/100;
    for (const [index,points] of paths.entries()) {
      if(!complete && remaining<=0)break;
      const extent=complete ? 1 : Math.min(1,remaining/lengths[index]);
      if(extent>0){
        const d=points.map(([px,py],i)=> (i===0?'M':'L')+coordinate(x+px*scale)+' '+coordinate(axis+py*scale)).join(' ');
        marks+='<path d="'+d+'" pathLength="1"'+(extent<1?' stroke-dasharray="1" stroke-dashoffset="'+(1-extent)+'"':'')+'/>';
      }
      remaining-=lengths[index];
    }
    return '<g class="sb-handwritten-math" fill="none" stroke="'+escape(color)+'" stroke-width="'+(1.35*scale)+
      '" stroke-linecap="round" stroke-linejoin="round"><title>'+escape(text)+'</title>'+marks+'</g>';
  }
  window.GFIELDHandwriting=Object.freeze({write});
})();
