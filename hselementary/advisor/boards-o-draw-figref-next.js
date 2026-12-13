/* Figure-reference answers for original 5-2 questions. Draw only the verified
   answerVisual delta over the original figure; never reveal a separate answer card. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, kit = root.AdvisorBoardKit;
  if (!K || !kit) return;
  const { st, R } = kit;
  const SELECT = 'path,line,polyline,polygon,rect,circle,ellipse,text';
  const round = n => Math.round(n * 10) / 10;
  const number = (node, key, fallback = 0) => {
    const value = Number(node?.getAttribute(key));
    return Number.isFinite(value) ? value : fallback;
  };
  const inline = (node, key) => {
    try {
      const computed = getComputedStyle(node).getPropertyValue(key).trim();
      if (computed) return computed;
    } catch (_) { /* fall back to the SVG's authored attributes */ }
    for (let p = node; p && p.tagName?.toLowerCase() !== 'svg'; p = p.parentElement) {
      const style = p.getAttribute('style') || '';
      const match = style.match(new RegExp(`(?:^|;)\\s*${key}\\s*:\\s*([^;]+)`, 'u'));
      if (match) return match[1].trim();
      if (p.hasAttribute(key)) return p.getAttribute(key).trim();
    }
    return '';
  };
  const transformList = (node, svg) => {
    const parts = [];
    for (let p = node; p && p !== svg; p = p.parentElement) {
      if (p.getAttribute('transform')) parts.unshift(p.getAttribute('transform'));
    }
    return parts;
  };
  const multiply = (a, b) => [
    a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]
  ];
  function matrixOf(node, svg) {
    let out = [1, 0, 0, 1, 0, 0];
    for (const raw of transformList(node, svg)) {
      for (const m of raw.matchAll(/(translate|scale|rotate)\(([^)]+)\)/gu)) {
        const v = m[2].trim().split(/[ ,]+/u).map(Number); let next = [1, 0, 0, 1, 0, 0];
        if (m[1] === 'translate') { next[4] = v[0] || 0; next[5] = v[1] || 0; }
        else if (m[1] === 'scale') { next[0] = v[0]; next[3] = v[1] ?? v[0]; }
        else {
          const a = (v[0] || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0;
          next = [c, s, -s, c, x - c * x + s * y, y - s * x - c * y];
        }
        out = multiply(out, next);
      }
    }
    return out;
  }
  const mapPoint = (matrix, x, y, map) => map(
    matrix[0] * x + matrix[2] * y + matrix[4],
    matrix[1] * x + matrix[3] * y + matrix[5]
  );
  const pathOfPoints = (points, close = false) => points.map((p, i) => `${i ? 'L' : 'M'}${round(p[0])} ${round(p[1])}`).join('') + (close ? 'Z' : '');
  function mapPath(raw, map) {
    const tokens = String(raw || '').match(/[MmLlHhVvZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/giu) || [];
    let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, out = '';
    const n = () => Number(tokens[i++]);
    while (i < tokens.length) {
      if (/^[A-Za-z]$/u.test(tokens[i])) cmd = tokens[i++];
      const upper = cmd.toUpperCase(), rel = cmd !== upper;
      if (upper === 'Z') { out += 'Z'; x = sx; y = sy; cmd = ''; continue; }
      if (upper === 'M' || upper === 'L') {
        const first = upper === 'M';
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) {
          const a = n(), b = n(); x = rel ? x + a : a; y = rel ? y + b : b;
          if (first) { sx = x; sy = y; }
          const q = map(x, y); out += `${first ? 'M' : 'L'}${round(q[0])} ${round(q[1])}`; cmd = rel ? 'l' : 'L';
        }
      } else if (upper === 'H') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const a = n(); x = rel ? x + a : a; const q = map(x, y); out += `L${round(q[0])} ${round(q[1])}`; }
      } else if (upper === 'V') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const b = n(); y = rel ? y + b : b; const q = map(x, y); out += `L${round(q[0])} ${round(q[1])}`; }
      } else return '';
    }
    return out;
  }
  function signature(node, svg) {
    const tag = node.tagName.toLowerCase();
    const geom = tag === 'path' ? node.getAttribute('d') || ''
      : tag === 'line' ? ['x1','y1','x2','y2'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'polyline' || tag === 'polygon' ? node.getAttribute('points') || ''
      : tag === 'rect' ? ['x','y','width','height','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'circle' ? ['cx','cy','r'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'ellipse' ? ['cx','cy','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : `${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}|${node.getAttribute('text-anchor') || ''}`;
    const styles = ['fill','stroke','stroke-width','stroke-dasharray','fill-opacity','stroke-opacity','stroke-linecap','stroke-linejoin']
      .map(key => inline(node, key)).join('|');
    return `${tag}|${geom}|${styles}|${transformList(node, svg).join('/')}`;
  }
  const ANSWER_SOURCE_CLASS = 'advisor-answer-visual-source';
  function answerSvg(question) {
    const host = document.createElement('div');
    host.className = ANSWER_SOURCE_CLASS;
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-10000px;top:0;width:1000px;visibility:hidden;pointer-events:none;z-index:-1;';
    host.innerHTML = String(question?.answerVisual || '');
    document.body.append(host);
    return [...host.querySelectorAll('svg')];
  }
  function clearAnswerSvgSources() {
    document.querySelectorAll(`.${ANSWER_SOURCE_CLASS}`).forEach(host => host.remove());
  }
  function matchingRows(prompt, question, cfg, answers) {
    const sources = K.svgsOf(prompt), used = new Set(), rows = [];
    for (const answer of answers) {
      const viewBox = answer.getAttribute('viewBox') || '';
      const source = sources.find(svg => !used.has(svg) && (svg.getAttribute('viewBox') || '') === viewBox);
      if (!source) return null;
      const remaining = [...answer.querySelectorAll(SELECT)], nodes = [...source.querySelectorAll(SELECT)];
      const geometry = node => {
        const tag=node.tagName.toLowerCase();
        if(tag==='text') return `${tag}|${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}|${node.getAttribute('text-anchor')||''}`;
        const geom=tag==='path'?node.getAttribute('d')||''
          :tag==='line'?['x1','y1','x2','y2'].map(k=>node.getAttribute(k)||'').join('|')
          :tag==='polyline'||tag==='polygon'?node.getAttribute('points')||''
          :tag==='rect'?['x','y','width','height','rx','ry'].map(k=>node.getAttribute(k)||'').join('|')
          :tag==='circle'?['cx','cy','r'].map(k=>node.getAttribute(k)||'').join('|')
          :['cx','cy','rx','ry'].map(k=>node.getAttribute(k)||'').join('|');
        return `${tag}|${geom}|${transformList(node,source).join('/')}`;
      };
      const textPosition=(node,svg)=>mapPoint(matrixOf(node,svg),number(node,'x'),number(node,'y'),(x,y)=>[x,y]);
      const additions=[];
      for (const node of nodes) {
        const at = remaining.findIndex(other => signature(node, source) === signature(other, answer));
        if (at >= 0) { remaining.splice(at, 1); continue; }
        const sameShape=remaining.findIndex(other=>geometry(node)===geometry(other));
        if(sameShape>=0){
          const changed=remaining.splice(sameShape,1)[0];
          if(node.tagName.toLowerCase()!=='text') additions.push(changed);
          continue;
        }
        if(node.tagName.toLowerCase()==='text'){
          const here=textPosition(node,source), label=remaining.findIndex(other=>{
            if(other.tagName.toLowerCase()!=='text'||other.textContent.trim()!==node.textContent.trim()) return false;
            const there=textPosition(other,answer), a=matrixOf(node,source), b=matrixOf(other,answer);
            return Math.hypot(here[0]-there[0],here[1]-there[1])<=2.5&&[0,1,2,3].every(i=>Math.abs(a[i]-b[i])<.01);
          });
          if(label>=0){remaining.splice(label,1);continue;}
          const sameLabel=[...source.querySelectorAll('text')].filter(x=>x.textContent.trim()===node.textContent.trim()).length===1
            &&remaining.filter(x=>x.tagName.toLowerCase()==='text'&&x.textContent.trim()===node.textContent.trim()).length===1;
          if(sameLabel){remaining.splice(remaining.findIndex(x=>x.tagName.toLowerCase()==='text'&&x.textContent.trim()===node.textContent.trim()),1);continue;}
        }
        if(cfg?.allowSourceReplacement) continue;
        return null;
      }
      additions.push(...remaining);
      if (!additions.length) return null;
      rows.push({source,answer,additions});
      used.add(source);
    }
    return rows.length ? rows : null;
  }
  function drawNode(node, svg, on, map = (x, y) => [x, y], fillOverride = '') {
    const tag = node.tagName.toLowerCase(), matrix = matrixOf(node, svg), p = (x, y) => mapPoint(matrix, x, y, map);
    const width = Math.max(1.2, parseFloat(inline(node, 'stroke-width')) || 1.6);
    const rawDash = inline(node, 'stroke-dasharray') || '';
    const dash = rawDash === 'none' ? '' : rawDash;
    const fill = inline(node, 'fill') || 'none';
    const rawOpacity = parseFloat(inline(node, 'fill-opacity'));
    const opacity = Number.isFinite(rawOpacity) ? Math.min(1, Math.max(0, rawOpacity)) : 1;
    const fillColor = fillOverride || fill;
    const out = [];
    const addPath = (d, closed = false) => {
      if (!d) return;
      if (closed && fill !== 'none' && fill !== 'transparent' && opacity > 0) out.push(K.path(on, d, fillColor, { fill: opacity, w: 0 }));
      if (inline(node, 'stroke') !== 'none') out.push(K.path(on, d, R, { fill: 0, w: width, dash: dash || undefined }));
    };
    if (tag === 'text') {
      const x = number(node, 'x', NaN), y = number(node, 'y', NaN), text = node.textContent.trim();
      if (!text || !Number.isFinite(x) || !Number.isFinite(y)) return out;
      const c = p(x, y), scale = Math.max(Math.hypot(matrix[0], matrix[1]), Math.hypot(matrix[2], matrix[3]));
      const size = (parseFloat(inline(node, 'font-size')) || number(node, 'font-size', 14)) * (scale || 1);
      const op = K.label(on, c, text, R, size);
      if (matrix.some((v, i) => Math.abs(v - [1,0,0,1,0,0][i]) > 1e-4)) op.transform = `translate(${round(c[0])} ${round(c[1])}) matrix(${matrix[0]} ${matrix[1]} ${matrix[2]} ${matrix[3]} 0 0) translate(${-round(c[0])} ${-round(c[1])})`;
      out.push(op); return out;
    }
    if (tag === 'line') {
      const a = p(number(node,'x1'), number(node,'y1')), b = p(number(node,'x2'), number(node,'y2'));
      addPath(pathOfPoints([a,b])); return out;
    }
    if (tag === 'path') { addPath(mapPath(node.getAttribute('d'), p), /Z\s*$/u.test(node.getAttribute('d') || '')); return out; }
    if (tag === 'polygon' || tag === 'polyline') {
      const values = (String(node.getAttribute('points') || '').match(/[-+]?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number);
      const pts = []; for (let i=0;i+1<values.length;i+=2) pts.push(p(values[i],values[i+1]));
      if (pts.length >= 2) addPath(pathOfPoints(pts, tag === 'polygon'), tag === 'polygon'); return out;
    }
    if (tag === 'rect') {
      const x=number(node,'x'), y=number(node,'y'), w=number(node,'width'), h=number(node,'height');
      addPath(pathOfPoints([p(x,y),p(x+w,y),p(x+w,y+h),p(x,y+h)], true), true); return out;
    }
    if (tag === 'circle' || tag === 'ellipse') {
      const cx=number(node,'cx'), cy=number(node,'cy'), rx=tag==='circle'?number(node,'r'):number(node,'rx'), ry=tag==='circle'?rx:number(node,'ry');
      const pts=Array.from({length:32},(_,i)=>{const a=2*Math.PI*i/32;return p(cx+rx*Math.cos(a),cy+ry*Math.sin(a));});
      addPath(pathOfPoints(pts,true),true); return out;
    }
    return out;
  }
  const handLines = value => {
    const out=[]; let line='';
    for (const word of String(value||'').trim().split(/\s+/u).filter(Boolean)) {
      if (line && [...line].length + [...word].length + 1 > 34) { out.push(line); line=''; }
      if ([...word].length > 34) { if (line) { out.push(line); line=''; } const chars=[...word]; while(chars.length>34) out.push(chars.splice(0,34).join('')); line=chars.join(''); }
      else line += `${line?' ':''}${word}`;
    }
    if(line) out.push(line);
    return out.filter(x=>x&&!/^[-–—]+$/u.test(x));
  };
  const solutionSteps = question => {
    const t=document.createElement('template'); t.innerHTML=String(question?.solution||'');
    const list=[...t.content.querySelectorAll('li')].map(x=>x.textContent.replace(/\s+/gu,' ').trim()).filter(Boolean);
    const lines=list.length?list:t.content.textContent.replace(/\s+/gu,' ').split(/(?<=[.!?])\s+/u).map(x=>x.trim()).filter(Boolean);
    return lines.filter(x=>x&&!/^[-–—]+$/u.test(x)).map(line=>{const step=st(line,'',[],[],''); step.work=handLines(line); return step;});
  };
  const answerSpec = (question, cfg, steps) => ({
    ask:cfg.ask, given:cfg.given||['원문 그림','원문 빈 곳'], steps,
    answerStep:{ops:[],hl:[]}, answerInPrompt:true, keepDrawingVisible:true,
    boardAnswer:typeof cfg.answerLine==='function'?cfg.answerLine(question):cfg.boardAnswer
  });
  function exactDrawing({ question, prompt }, cfg) {
    if (!question?.answerVisual) return null;
    try {
      const answers=answerSvg(question), rows=matchingRows(prompt,question,cfg,answers), steps=solutionSteps(question);
      if (!rows || !steps.length) return null;
      const sources=rows.map(row=>row.source), on=K.targets(prompt,sources);
      for (let i=0;i<rows.length;i++) {
        const row=rows[i], target=on(row.source), ops=row.additions.flatMap(node=>drawNode(node,row.answer,target,(x,y)=>[x,y],cfg.fillOverride));
        if(!ops.length) return null;
        const action=(cfg.actions||[])[i]||cfg.action;
        if(!action) return null;
        const step=st(action.say,action.write,ops,[], ''); step.work=handLines(action.write); steps.push(step);
      }
      return answerSpec(question,cfg,steps);
    } finally {
      clearAnswerSvgSources();
    }
  }
  function mappedGeometry(node, svg, dx, dy) {
    const tag=node.tagName.toLowerCase(), matrix=matrixOf(node,svg), p=(x,y)=>mapPoint(matrix,x,y,(a,b)=>[a+dx,b+dy]);
    if(tag==='text') return '';
    if(tag==='path') return mapPath(node.getAttribute('d'),p);
    if(tag==='line') return pathOfPoints([p(number(node,'x1'),number(node,'y1')),p(number(node,'x2'),number(node,'y2'))]);
    if(tag==='polyline'||tag==='polygon'){
      const values=(String(node.getAttribute('points')||'').match(/[-+]?(?:\d+\.?\d*|\.\d+)/gu)||[]).map(Number),pts=[];
      for(let i=0;i+1<values.length;i+=2)pts.push(p(values[i],values[i+1]));
      return pts.length>=2?pathOfPoints(pts,tag==='polygon'):'';
    }
    if(tag==='rect'){
      const x=number(node,'x'),y=number(node,'y'),w=number(node,'width'),h=number(node,'height');
      return pathOfPoints([p(x,y),p(x+w,y),p(x+w,y+h),p(x,y+h)],true);
    }
    if(tag==='circle'||tag==='ellipse'){
      const cx=number(node,'cx'),cy=number(node,'cy'),rx=tag==='circle'?number(node,'r'):number(node,'rx'),ry=tag==='circle'?rx:number(node,'ry');
      return pathOfPoints(Array.from({length:32},(_,i)=>{const a=2*Math.PI*i/32;return p(cx+rx*Math.cos(a),cy+ry*Math.sin(a));}),true);
    }
    return '';
  }
  function mappedDrawing({question,prompt},cfg){
    if(!question?.answerVisual)return null;
    try{
      const answers=answerSvg(question),answer=answers[cfg.answerIndex||0],source=K.svgsOf(prompt)[cfg.sourceIndex||0];
      if(!answer||!source)return null;
      const avb=(answer.getAttribute('viewBox')||'').split(/[ ,]+/u).map(Number),svb=(source.getAttribute('viewBox')||'').split(/[ ,]+/u).map(Number);
      const [dx,dy]=cfg.answerOffset||[];
      if(avb.length!==4||svb.length!==4||!Number.isFinite(dx)||!Number.isFinite(dy)||dx<0||dy<0
        ||dx+avb[2]>svb[2]+.1||Math.abs(svb[3]-avb[3])>24)return null;
      const sourceNodes=[...source.querySelectorAll(SELECT)],answerNodes=[...answer.querySelectorAll(SELECT)],additions=[];
      for(const node of answerNodes){
        const geom=mappedGeometry(node,answer,dx,dy);
        if(!geom)continue;
        if(sourceNodes.some(other=>mappedGeometry(other,source,0,0)===geom))continue;
        additions.push(node);
      }
      if(!additions.length)return null;
      const on=K.targets(prompt,[source]),ops=additions.flatMap(node=>drawNode(node,answer,on(source),(x,y)=>[x+dx,y+dy],cfg.fillOverride));
      if(!ops.length)return null;
      const steps=solutionSteps(question),action=cfg.action;
      if(!steps.length||!action)return null;
      const step=st(action.say,action.write,ops,[],'');step.work=handLines(action.write);steps.push(step);
      return answerSpec(question,cfg,steps);
    }finally{clearAnswerSvgSources();}
  }
  function cellShapeDrawing({question,prompt},cfg){
    if(!question?.answerVisual)return null;
    try{
      const answer=answerSvg(question)[cfg.answerIndex||0],source=K.svgsOf(prompt)[cfg.sourceIndex||0];
      if(!answer||!source)return null;
      const avb=(answer.getAttribute('viewBox')||'').split(/[ ,]+/u).map(Number),svb=(source.getAttribute('viewBox')||'').split(/[ ,]+/u).map(Number);
      const [dx,dy]=cfg.answerOffset||[0,0];
      if(avb.length!==4||svb.length!==4||!Number.isFinite(dx)||!Number.isFinite(dy)||dx<0||dy<0
        ||dx+avb[2]>svb[2]+.1||Math.abs(svb[3]-avb[3])>24)return null;
      if(!cfg.answerOffset&&(answer.getAttribute('viewBox')||'')!==(source.getAttribute('viewBox')||''))return null;
      const filled=[...answer.querySelectorAll('rect')].filter(node=>{
        const fill=(inline(node,'fill')||'').toLowerCase(),w=number(node,'width'),h=number(node,'height');
        return fill&&fill!=='none'&&fill!=='transparent'&&fill!=='#fff'&&fill!=='#ffffff'&&Math.abs(w-h)<.1&&w>0;
      });
      const frequencies=new Map();
      for(const node of filled){const key=`${round(number(node,'width'))}|${round(number(node,'height'))}`;frequencies.set(key,(frequencies.get(key)||0)+1);}
      const size=[...frequencies].sort((a,b)=>b[1]-a[1])[0];
      if(!size||size[1]<2)return null;
      const [cellW,cellH]=size[0].split('|').map(Number),cells=filled.filter(node=>Math.abs(number(node,'width')-cellW)<.1&&Math.abs(number(node,'height')-cellH)<.1);
      const matrix=node=>matrixOf(node,answer),mappedRect=node=>{
        const m=matrix(node),x=number(node,'x'),y=number(node,'y'),w=number(node,'width'),h=number(node,'height');
        return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([px,py])=>mapPoint(m,px,py,(a,b)=>[a+dx,b+dy]));
      };
      const edgeMap=new Map(),keyPoint=p=>`${round(p[0])},${round(p[1])}`;
      const addEdge=(a,b)=>{const ka=keyPoint(a),kb=keyPoint(b),key=ka<kb?`${ka}|${kb}`:`${kb}|${ka}`;if(edgeMap.has(key))edgeMap.delete(key);else edgeMap.set(key,[a,b]);};
      for(const node of cells){const [a,b,c,d]=mappedRect(node);addEdge(a,b);addEdge(b,c);addEdge(c,d);addEdge(d,a);}
      if(!edgeMap.size)return null;
      const on=K.targets(prompt,[source]),ops=[];
      if(cfg.fillCells){
        for(const node of cells){const pts=mappedRect(node),path=pathOfPoints(pts,true),color=inline(node,'fill')||'#d0d0d0';ops.push(K.path(on(source),path,color,{fill:.72,w:0}));}
      }
      const outline=[...edgeMap.values()].map(([a,b])=>`M${round(a[0])} ${round(a[1])}L${round(b[0])} ${round(b[1])}`).join('');
      ops.push(K.path(on(source),outline,R,{fill:0,w:2.4}));
      const steps=solutionSteps(question),action=cfg.action;
      if(!steps.length||!action)return null;
      const step=st(action.say,action.write,ops,[],'');step.work=handLines(action.write);steps.push(step);
      return answerSpec(question,cfg,steps);
    }finally{clearAnswerSvgSources();}
  }
  function padDrawing({ question, prompt }, cfg) {
    if (!question?.answerVisual) return null;
    try {
      const art=answerSvg(question)[cfg.answerIndex||0]; if(!art) return null;
      const vb=(art.getAttribute('viewBox')||'0 0 300 180').split(/[ ,]+/u).map(Number),[vx,vy,vw,vh]=vb;
      if(!(vw>0&&vh>0)) return null;
      const pad=K.pad(prompt,vw,vh); pad.style.marginTop='8px'; pad.style.marginBottom='16px';
      const on=K.targets(prompt,[pad]), ops=[...art.querySelectorAll(SELECT)].flatMap(node=>drawNode(node,art,on(pad),(x,y)=>[x-vx,y-vy],cfg.fillOverride));
      if(!ops.length) return null;
      const steps=solutionSteps(question), action=cfg.action;
      if(!action) return null;
      const step=st(action.say,action.write,ops,[],''); step.work=handLines(action.write); steps.push(step);
      return answerSpec(question,cfg,steps);
    } finally {
      clearAnswerSvgSources();
    }
  }

  function drawP53M6({ question, prompt }) {
    const source = prompt.querySelector('svg.p53m6-net');
    if (!source || !question?.answerVisual) return null;
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const answer = template.content.querySelector('svg.p53m6-net');
    if (!answer || source.getAttribute('viewBox') !== answer.getAttribute('viewBox')) return null;
    const rects = svg => [...svg.querySelectorAll('rect')].map(node => ['x','y','width','height'].map(k => node.getAttribute(k) || '').join('|'));
    const sourceRects = rects(source), answerRects = rects(answer);
    if (sourceRects.length !== 6 || answerRects.length !== 6
      || sourceRects.some((key, i) => key !== answerRects[i])) return null;
    const sourcePaths = [...source.querySelectorAll('path')].map(node => node.getAttribute('d') || '');
    const remaining = sourcePaths.slice(), added = [];
    for (const node of answer.querySelectorAll('path')) {
      const d = node.getAttribute('d') || '', at = remaining.indexOf(d);
      if (at < 0) added.push(d); else remaining.splice(at, 1);
    }
    if (remaining.length || added.length !== 1 || !answer.querySelector('.answer-lines')) return null;
    const d = added[0], parts = d.match(/M[^M]*/gu) || [];
    const vb = (source.getAttribute('viewBox') || '').split(/[ ,]+/u).map(Number);
    const inBounds = raw => {
      const tokens = String(raw).match(/[MLHV]|-?(?:\d+\.?\d*|\.\d+)/gu) || [];
      let i = 0, cmd = '', x = 0, y = 0; const points = [];
      while (i < tokens.length) {
        if (/^[A-Z]$/u.test(tokens[i])) cmd = tokens[i++];
        if (cmd === 'M' || cmd === 'L') { x = +tokens[i++]; y = +tokens[i++]; points.push([x, y]); if (cmd === 'M') cmd = 'L'; }
        else if (cmd === 'H') { x = +tokens[i++]; points.push([x, y]); }
        else if (cmd === 'V') { y = +tokens[i++]; points.push([x, y]); }
        else return false;
      }
      return points.length > 0 && points.every(([px, py]) => px >= vb[0] - .1 && px <= vb[0] + vb[2] + .1 && py >= vb[1] - .1 && py <= vb[1] + vb[3] + .1);
    };
    if (parts.length !== 6 || !/^[MLHV\d.,\s-]+$/u.test(d) || vb.length !== 4 || !inBounds(d)
      || !source.querySelector('.net-folds')) return null;
    const cfg = SPECS['5-2-u5-e3-mission-6'], steps = solutionSteps(question);
    if (!cfg?.action || !steps.length) return null;
    const on = K.targets(prompt, [source]);
    const ops = parts.map(part => K.path(on(source), part, R, { w: 2.3 }));
    if (ops.length !== 6) return null;
    const step = st(cfg.action.say, cfg.action.write, ops, [], ''); step.work = handLines(cfg.action.write); steps.push(step);
    return answerSpec(question, cfg, steps);
  }

  const SPECS = {
    '5-2s-u3-t74': { ask:'점대칭의 위치에 있는 도형', given:['처음 도형','대칭의 중심 ㅇ','원문 모눈'], action:{say:'점 ㅇ을 중심으로 반 바퀴 돌린 도형을 원래 모눈에 그려요.',write:'원문 모눈에 점대칭 도형 직접 그리기'}, boardAnswer:'점대칭 도형 그리기' },
    '5-2s-u3-t75': { ask:'점대칭도형 완성', given:['원문 도형의 일부','대칭의 중심 ㅇ','원문 모눈'], allowSourceReplacement:true, action:{say:'각 꼭짓점을 점 ㅇ의 반대쪽에 옮겨 이어요.',write:'원문 모눈에 점대칭도형 완성'}, boardAnswer:'점대칭도형 완성' },
    '5-2s-u3-t78': { ask:'넓이를 반으로 나누는 직선', given:['계단 모양 도형','원문 꼭짓점'], action:{say:'두 직사각형의 중심을 지나는 한 직선을 그어요.',write:'넓이를 반으로 나누는 직선 긋기 (예시)'}, boardAnswer:'넓이 이등분선 긋기 (예시)' },
    '5-2s-u3-t86': { ask:'넓이가 같은 두 도형으로 나누는 직선', given:['붙인 평행사변형과 직사각형','원문 도형'], action:{say:'두 도형의 중심을 지나는 직선을 그어요.',write:'넓이를 반으로 나누는 직선 긋기 (예시)'}, boardAnswer:'넓이 이등분선 긋기 (예시)' },
    '5-2s-u5-t12': { pad:true, ask:'정육면체 전개도 그리기와 둘레 구하기', given:['문제의 조건','정육면체 전개도'], action:{say:'서로 다른 전개도를 하나씩 그려요.',write:'정육면체 전개도 그리기'}, answerLine:q=>String(q.answer||'').replace(/정답\s*그림(?:\s*\([^)]*\))?/u,'전개도 그리기') },
    '5-2s-u5-t23': { ask:'정육면체 모서리와 꼭짓점을 전개도에 옮기기', given:['정육면체 겨냥도','원문 빈 전개도'], action:{say:'접었을 때 만나는 꼭짓점을 찾아 기호를 쓰고 모서리를 그어요.',write:'원문 전개도에 꼭짓점 기호와 모서리 표시'}, boardAnswer:'전개도에 꼭짓점과 모서리 그리기' },
    '5-2s-u5-t24': { ask:'정육면체에 그은 선을 전개도에 옮기기', given:['정육면체 겨냥도','원문 전개도'], action:{say:'겨냥도의 각 선분이 놓이는 면을 찾아 전개도에 그어요.',write:'원문 전개도에 빠진 선분 그리기'}, boardAnswer:'전개도에 선분 그리기' },
    '5-2s-u5-t25': { ask:'전개도를 접었을 때의 선', given:['선이 그어진 정육면체 전개도','원문 빈 겨냥도'], action:{say:'전개도의 선이 접었을 때 만나는 면을 겨냥도에 그려요.',write:'원문 겨냥도에 선 그리기'}, boardAnswer:'겨냥도에 선 그리기' },
    '5-2s-u5-t26': { ask:'물에 닿는 면을 전개도에 색칠하기', given:['기울인 정육면체의 물 표면','원문 전개도'], action:{say:'접었을 때 맞닿는 면과 가운데점을 확인해 색칠을 옮겨요.',write:'원문 전개도에 물이 닿는 부분 색칠'}, boardAnswer:'전개도에 물이 닿는 부분 색칠' },
    '5-2s-u5-t27': { ask:'직육면체의 선을 전개도에 그리기', given:['선이 그어진 겨냥도','원문 전개도'], action:{say:'각 면의 꼭짓점을 접어 맞춰 선을 전개도에 옮겨요.',write:'원문 전개도에 선분 그리기'}, boardAnswer:'전개도에 선분 그리기' },
    '5-2s-u5-t28': { ask:'전개도에 꼭짓점 기호와 선을 표시하기', given:['정육면체 겨냥도','원문 전개도'], action:{say:'접는 선을 사이에 둔 꼭짓점 기호와 선분을 표시해요.',write:'원문 전개도에 꼭짓점 기호와 선 표시'}, boardAnswer:'전개도에 기호와 선 표시' },
    '5-2s-u5-t29': { ask:'두 전개도에 선이 지난 자리 그리기', given:['정육면체 겨냥도','전개도 가와 나'], actions:[{say:'전개도 가에 선이 지난 자리를 그려요.',write:'전개도 가에 선분 표시'},{say:'전개도 나에도 선이 지난 자리를 그려요.',write:'전개도 나에 선분 표시'}], boardAnswer:'두 전개도에 선분 표시' },
    '5-2s-u5-t30': { ask:'전개도의 선을 겨냥도에 옮기기', given:['선이 그어진 전개도','원문 빈 겨냥도'], action:{say:'전개도를 접었을 때 선이 놓이는 면과 꼭짓점을 찾아요.',write:'원문 겨냥도에 선분 그리기'}, boardAnswer:'겨냥도에 선분 그리기' },
    '5-2s-u5-t31': { ask:'직육면체의 선분을 전개도에 옮기기', given:['선분이 그어진 겨냥도','원문 전개도'], action:{say:'접는 선 양쪽의 꼭짓점을 맞춰 선분을 옮겨요.',write:'원문 전개도에 선분 그리기'}, boardAnswer:'전개도에 선분 그리기' },
    '5-2s-u5-t32': { ask:'직육면체의 빠진 선분', given:['선이 한 바퀴 두른 겨냥도','원문 전개도'], action:{say:'전개도를 접어 맞닿는 면을 찾아 빠진 가운데 선분을 그려요.',write:'원문 전개도에 빠진 선분 그리기'}, boardAnswer:'전개도에 빠진 선분 그리기' },
    '5-2-u3-e7-example-7-1-original': { ask:'두 중심으로 점대칭 이동한 사각형', given:['처음 사각형','대칭의 중심 O와 ㅅ','원문 모눈'], action:{say:'먼저 O를 중심으로 옮긴 뒤, 그 도형을 ㅅ을 중심으로 다시 옮겨요.',write:'두 대칭 중심에 대한 도형 가·나 그리기'}, boardAnswer:'도형 가·나 그리기' },
    '5-2-u3-e7-example-7-3-original': { ask:'네 글자와 칸의 점대칭 모양', given:['네 칸과 글자','대칭의 중심 ㅇ','원문 모눈'], action:{say:'칸과 글자 획을 점 ㅇ을 중심으로 반 바퀴 돌려요.',write:'원문 모눈에 칸과 글자의 점대칭 모양 그리기'}, boardAnswer:'점대칭 칸과 글자 그리기' },
    '5-2-u3-e8-exploration-8-original': { ask:'계단 모양 넓이를 이등분하는 직선', given:['계단 모양 도형','원문 꼭짓점'], action:{say:'두 직사각형의 중심을 잇는 직선을 그어요.',write:'넓이를 반으로 나누는 직선 긋기 (예시)'}, boardAnswer:'넓이 이등분선 긋기 (예시)' },
    '5-2-u3-e8-mission-1-original': { ask:'두 대칭 중심으로 옮긴 삼각형', given:['처음 삼각형','대칭의 중심 ㅇ과 ㅅ','원문 모눈'], action:{say:'ㅇ을 중심으로 옮긴 뒤, ㅅ을 중심으로 다시 점대칭 이동해요.',write:'두 대칭 중심에 대한 도형 가·나 그리기'}, boardAnswer:'도형 가·나 그리기' },
    '5-2-u3-e8-mission-2-original': { ask:'붙인 두 도형의 넓이를 이등분하는 직선', given:['평행사변형과 직사각형','원문 도형'], action:{say:'각 도형의 중심을 찾아 두 중심을 지나는 직선을 그어요.',write:'넓이를 반으로 나누는 직선 긋기 (예시)'}, boardAnswer:'넓이 이등분선 긋기 (예시)' },
    '5-2-u5-e3-example-3-1': { ask:'정육면체에 그은 선분을 전개도에 옮기기', given:['선이 그어진 정육면체','원문 전개도'], action:{say:'같은 꼭짓점을 찾아 정육면체의 선을 전개도에 옮겨요.',write:'원문 전개도에 세 선분 그리기'}, boardAnswer:'전개도에 선분 그리기' },
    '5-2-u5-e3-example-3-2': { ask:'물에 닿는 면을 전개도에 색칠하기', given:['기울인 직육면체의 물 표면','원문 전개도'], action:{say:'물 표면이 닿는 면을 찾아 전개도에 옮겨 색칠해요.',write:'원문 전개도에 물이 닿는 부분 색칠'}, boardAnswer:'전개도에 물이 닿는 부분 색칠' },
    '5-2-u5-e3-example-3-3': { ask:'모서리 가운데점을 지난 선을 전개도에 옮기기', given:['가운데점을 지난 정육면체 선','원문 전개도'], action:{say:'같은 모서리의 가운데점을 찾아 이웃한 면에 선을 이어요.',write:'원문 전개도에 가운데점을 잇는 선 그리기'}, boardAnswer:'전개도에 선 그리기' },
    '5-2-u5-e3-mission-1': { ask:'직육면체의 선을 전개도에 옮기기', given:['선을 그린 직육면체','원문 전개도'], action:{say:'선이 이어지는 면을 따라 전개도의 나머지 선을 그려요.',write:'원문 전개도에 선분 그리기'}, boardAnswer:'전개도에 선분 그리기' },
    '5-2-u5-e3-mission-2': { ask:'물에 닿는 부분을 전개도에 색칠하기', given:['기울인 정육면체와 물 표면','원문 전개도'], action:{say:'가운데점을 기준으로 접히는 면을 찾아 색칠을 옮겨요.',write:'원문 전개도에 물이 닿는 부분 색칠'}, boardAnswer:'전개도에 물이 닿는 부분 색칠' },
    '5-2-u5-e3-mission-4': { ask:'정육면체의 선이 접은 면에서 이어지는 모양', given:['전개도에 그은 선','원문 정육면체의 빈 면'], action:{say:'전개도의 선을 따라 접히는 면을 찾아 정육면체에 이어 그려요.',write:'원문 정육면체에 이어지는 선 직접 그리기'}, boardAnswer:'정육면체에 이어지는 선 그리기' },
    '5-2-u5-e3-mission-5': { ask:'두 전개도의 색칠한 면에 들어갈 글자와 방향', given:['세 방향에서 본 정육면체','두 전개도의 기준 글자'], actions:[{say:'첫 번째 전개도의 색칠한 두 면에 글자를 방향에 맞춰 써요.',write:'첫 번째 전개도의 두 빈 면에 글자와 방향 표시'},{say:'두 번째 전개도의 색칠한 두 면에도 글자를 방향에 맞춰 써요.',write:'두 번째 전개도의 두 빈 면에 글자와 방향 표시'}], boardAnswer:'두 전개도에 글자와 방향 표시' },
    '5-2-u5-e3-mission-6': { ask:'고무줄이 지나간 자리', given:['정육면체의 두 고무줄','원문 전개도의 주어진 선분'], action:{say:'접었을 때 같은 모서리의 중점에서 선이 이어지도록 전개도에 그려요.',write:'원문 전개도에 두 고무줄의 경로 그리기'}, boardAnswer:'전개도에 두 고무줄 경로 그리기' },
    '6-1s-u2-t43': { ask:'각뿔의 선이 지나가는 전개도의 자리', given:['원문 각뿔의 선','원문 전개도의 빈 옆면'], action:{say:'각뿔을 펼친 면에서 선이 이어지는 자리를 찾아 빠진 면과 선을 그려요.',write:'원문 전개도에 빠진 면과 선 직접 그리기'}, fillOverride:'#d9d9d9', boardAnswer:'전개도에 면과 선 그리기' },
    '4-1s-u4-practice-1-original': { ask:'밀기 변환 도형', given:['원문 도형','원문 모눈'], action:{say:'주어진 이동을 차례로 적용해 도형을 옮겨 그려요.',write:'원문 모눈에 이동한 도형 직접 그리기'}, boardAnswer:'옮긴 도형 그리기' },
    '4-1s-u4-practice-2-original': { ask:'두 번 민 도형', given:['원문 도형','모눈 간격'], action:{say:'두 번의 밀기 방향과 칸 수를 차례로 적용해요.',write:'원문 모눈에 이동한 도형 직접 그리기'}, boardAnswer:'옮긴 도형 그리기' },
    '4-1s-u4-practice-11-original': { ask:'바른 방향으로 뒤집은 모양', given:['잘못 움직인 모양','빈 모눈'], cellsAsOutline:true, answerOffset:[196,0], action:{say:'잘못된 회전을 되돌린 뒤 바른 방향으로 뒤집어요.',write:'원문 빈 모눈에 바른 모양 직접 그리기'}, boardAnswer:'바르게 움직인 모양 그리기' },
    '4-1s-u4-practice-13-original': { ask:'바르게 뒤집은 모양', given:['잘못 뒤집은 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[196,0], fillOverride:'none', action:{say:'잘못된 뒤집기 결과를 되돌리고 바른 방향으로 옮겨요.',write:'원문 빈 모눈에 바르게 뒤집은 모양 그리기'}, boardAnswer:'바른 모양 그리기' },
    '4-1s-u4-practice-14-original': { ask:'회전 규칙의 빈 모양', given:['앞뒤 모양','원문 빈 곳'], cellsAsOutline:true, fillCells:true, action:{say:'이웃한 모양의 회전 규칙을 찾아 빈곳에 이어 그려요.',write:'원문 빈곳에 규칙에 맞는 모양 그리기'}, boardAnswer:'빈 모양 그리기' },
    '4-1s-u4-practice-15-original': { ask:'규칙을 설명하고 첫째 모양 그리기', given:['주어진 모양 변화','첫째 칸'], cellsAsOutline:true, fillCells:true, action:{say:'모양이 바뀌는 회전·뒤집기 규칙을 거꾸로 적용해요.',write:'원문 첫째 칸에 알맞은 모양 그리기'}, boardAnswer:'첫째 칸 모양 그리기' },
    '4-1s-u4-practice-17-original': { ask:'처음 모양 되찾기', given:['움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'주어진 회전의 반대 방향으로 되돌려 처음 모양을 찾아요.',write:'원문 빈 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-18-original': { ask:'회전하기 전 모양', given:['회전한 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'주어진 회전을 거꾸로 적용해 처음 모양을 그려요.',write:'원문 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-19-original': { ask:'보기의 이동을 적용한 모양', given:['보기의 이동 규칙','원문 빈 모눈'], action:{say:'보기에서 사용한 이동을 주어진 도형에 적용해요.',write:'원문 모눈에 움직인 모양 직접 그리기'}, boardAnswer:'움직인 모양 그리기' },
    '4-1s-u4-practice-20-original': { ask:'처음 도형 되찾기', given:['여러 번 움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillCells:true, action:{say:'뒤집기와 회전을 역순으로 되돌려 처음 모양을 찾아요.',write:'원문 모눈에 처음 도형 직접 그리기'}, boardAnswer:'처음 도형 그리기' },
    '4-1s-u4-practice-21-original': { ask:'반복 회전의 20번째 모양', given:['시작 모양','회전 순서','20번째 빈칸'], fillOverride:'#c0522d', action:{say:'회전 주기를 확인해 20번째 칸의 방향을 정해요.',write:'원문 20번째 칸에 모양 직접 그리기'}, boardAnswer:'20번째 모양 그리기' },
    '4-1s-u4-practice-23-original': { ask:'규칙에 따른 30번째 모양', given:['처음 다섯 모양','30번째 빈칸'], action:{say:'반복되는 모양의 순서를 찾아 30번째 자리에 옮겨요.',write:'원문 30번째 칸에 모양 직접 그리기'}, boardAnswer:'30번째 모양 그리기' },
    '4-1s-u4-practice-24-original': { ask:'회전·뒤집기를 적용한 모양', given:['주어진 도형','원문 모눈'], cellsAsOutline:true, answerOffset:[214,0], fillOverride:'none', action:{say:'회전 횟수와 뒤집기 방향을 정리해 차례로 적용해요.',write:'원문 모눈에 변환된 도형 직접 그리기'}, boardAnswer:'변환된 모양 그리기' },
    '4-1s-u4-practice-25-original': { ask:'규칙에 맞는 빈 모양', given:['앞뒤 도형','원문 빈곳'], cellsAsOutline:true, allowSourceReplacement:true, fillOverride:'none', action:{say:'주어진 이동 규칙을 비교해 빈 곳에 이어 그려요.',write:'원문 빈곳에 알맞은 모양 직접 그리기'}, boardAnswer:'빈 모양 그리기' },
    '4-1s-u4-practice-27-original': { ask:'오른쪽에 그릴 이동 결과', given:['왼쪽 도형','오른쪽 빈 모눈'], cellsAsOutline:true, answerOffset:[214,0], fillOverride:'none', action:{say:'뒤집기와 회전의 반복을 간단히 하여 결과를 그려요.',write:'원문 오른쪽 모눈에 변환 결과 직접 그리기'}, boardAnswer:'오른쪽 모양 그리기' },
    '4-1s-u4-practice-28-original': { ask:'처음 모양 되찾기', given:['움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'회전과 뒤집기를 역순으로 되돌려 처음 모양을 찾아요.',write:'원문 빈 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-29-original': { ask:'처음 모양 되찾기', given:['움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'반복된 뒤집기와 회전을 계산해 처음 상태로 되돌려요.',write:'원문 빈 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-30-original': { ask:'처음 모양 되찾기', given:['움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'회전과 뒤집기의 반복 횟수를 줄여 처음 모양을 구해요.',write:'원문 빈 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-32-original': { ask:'회전하고 뒤집은 도형', given:['주어진 도형','원문 모눈'], cellsAsOutline:true, fillOverride:'none', action:{say:'주어진 회전과 뒤집기를 차례로 적용해요.',write:'원문 모눈에 변환된 모양 직접 그리기'}, boardAnswer:'변환된 모양 그리기' },
    '4-1s-u4-practice-36-original': { ask:'처음 모양 되찾기', given:['움직인 모양','원문 빈 모눈'], cellsAsOutline:true, answerOffset:[0,0], fillOverride:'none', action:{say:'반복된 뒤집기와 회전을 간단히 하여 처음 모양을 찾아요.',write:'원문 빈 모눈에 처음 모양 직접 그리기'}, boardAnswer:'처음 모양 그리기' },
    '4-1s-u4-practice-37-original': { ask:'규칙에 따른 열째 모양', given:['앞선 모양들','열째 칸'], cellsAsOutline:true, action:{say:'반복되는 모양의 주기를 찾아 열째 칸의 방향을 정해요.',write:'원문 열째 칸에 알맞은 모양 직접 그리기'}, boardAnswer:'열째 모양 그리기' }
  };

  const IDS = Object.keys(SPECS);
  IDS.forEach(id => {
    const cfg=SPECS[id];
    ORIG[id]=context => (cfg.cellsAsOutline ? cellShapeDrawing(context,cfg) : null) || (cfg.answerOffset ? mappedDrawing(context,cfg) : cfg.pad ? padDrawing(context,cfg) : exactDrawing(context,cfg));
    if(cfg.pad) ORIG[id].textOnly=true;
  });
  ORIG['5-2-u5-e3-mission-6'] = drawP53M6;
})(window);
