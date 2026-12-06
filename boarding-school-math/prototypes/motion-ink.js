// Geometry and type shared by the locally authored solution diagrams. All coordinates are SVG units.
(() => {
  'use strict';
  const C={ink:'#223849',teal:'#006963',light:'#d9eeea',muted:'#526475',blue:'#325e93',gold:'#a34c16',line:'#c7d3da',paper:'#fff'};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const tag=(n,a,body='')=>'<'+n+' '+Object.entries(a).filter(([,v])=>v!=null).map(([k,v])=>k+'="'+esc(v)+'"').join(' ')+'>'+body+'</'+n+'>';
  const text=(x,y,v,o={})=>tag('text',{x,y,fill:o.color||C.ink,'font-size':o.size??18,'font-weight':o.weight??600,'text-anchor':o.anchor||'middle'},esc(v));
  const line=(x1,y1,x2,y2,o={})=>tag('line',{x1,y1,x2,y2,stroke:o.color||C.ink,'stroke-width':o.width??2,'stroke-dasharray':o.dash,'stroke-linecap':'round'});
  const rect=(x,y,w,h,o={})=>tag('rect',{x,y,width:w,height:h,rx:o.rx??0,fill:o.fill||C.paper,stroke:o.stroke||'none','stroke-width':o.width??1.5});
  const dot=(x,y,r,o={})=>tag('circle',{cx:x,cy:y,r,fill:o.fill||C.teal,stroke:o.stroke||'none','stroke-width':o.width??1.5});
  const frac=(x,y,n,d,o={})=>{const size=o.size??18, w=(Math.max(String(n).length,String(d).length)*.62+.55)*size;
    return text(x,y-4,n,{...o,size})+line(x-w/2,y,x+w/2,y,{color:o.color||C.ink,width:1.6})+text(x,y+size,d,{...o,size});};
  window.GFIELDProcessInk=Object.freeze({C,text,line,rect,dot,frac,esc,mix:(a,b,t)=>a+(b-a)*t,part:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),group:(body,attrs='')=>'<g '+attrs+'>'+body+'</g>'});
})();
