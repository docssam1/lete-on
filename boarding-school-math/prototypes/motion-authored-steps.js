// Handwritten worked-solution board for authored steps that have no bespoke figure. Local authored text only:
// it writes the currently revealed step exactly as authored and never infers equations or geometry.
// A long step is shown in parts of at most ROWS_PER_PAGE written rows, so the board keeps one legible size
// (its view box never grows taller than the standard 275 units) instead of shrinking the whole step to fit.
(() => {
  'use strict';
  const labels = ['풀이 판서', 'Worked solution', '解题板书'];
  const stepLabels = ['단계', 'Step', '步骤'];
  const partLabels = ['부분', 'Part', '部分'];
  const ROWS_PER_PAGE = 5;
  const wide = ch => { const c = ch.codePointAt(0); return (c >= 0x1100 && c <= 0x11ff) || (c >= 0x3000 && c <= 0x9fff) || (c >= 0xac00 && c <= 0xd7af) || (c >= 0xff00 && c <= 0xffef); };
  // Conservative pen-unit widths, including the core writer's typeset fallback glyphs.
  const units = ch => wide(ch) ? 14 : ch === ' ' ? 3.3 : 11;
  function rowsFor(text) {
    const rows = [];
    let row = '', width = 0;
    // Prefer word boundaries, but split long formulae/CJK runs without discarding any symbols.
    for (const token of text.split(/(\s+)/u).filter(Boolean)) {
      const length = Array.from(token).reduce((n, ch) => n + units(ch), 0);
      if (row && width + length > 264) { rows.push(row); row = ''; width = 0; }
      for (const ch of token) {
        if (row && width + units(ch) > 264) { rows.push(row); row = ''; width = 0; }
        row += ch; width += units(ch);
      }
    }
    if (row) rows.push(row);
    return rows;
  }
  // Exact number of parts a step needs; the tutor uses it to decide whether to show part controls.
  const pagesFor = text => Math.max(1, Math.ceil(rowsFor(text).length / ROWS_PER_PAGE));
  function create(steps, stage, page = 0) {
    if (!Array.isArray(steps) || !steps.length || !steps.every(s => typeof s === 'string' && s.trim())) return null;
    if (!Number.isInteger(stage) || stage < 0 || stage > steps.length) return null;
    const writer = window.GFIELDInk2023;
    const ink = window.GFIELDProcessInk;
    if (!writer || !ink || !window.GFIELDHandwriting) return null;
    // Do not extract/rewrite algebra or consult answer/result/title/check. Copy ONLY the current
    // authored step, so even unsupported math glyphs survive through the core's typeset fallback.
    // With no explicit equation, the same board writes the current reasoning rather than inventing one.
    const source = stage ? steps[stage - 1] : '';
    const allRows = rowsFor(source), pages = stage ? Math.ceil(allRows.length / ROWS_PER_PAGE) : 0;
    if (!Number.isInteger(page) || page < 0 || page > Math.max(0, pages - 1)) return null;
    const rows = allRows.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE), height = Math.max(275, 91 + rows.length * 34);
    const render = (requested, progress, locale) => {
      if (!stage || requested !== stage) return '';
      const li = locale === 1 || locale === 2 ? locale : 0;
      const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 1;
      const esc = ink.esc;
      // The whole step is highlighted at once, together with its sentence in the explanation pane
      // (same teal outline + light teal fill the bespoke boards use); only the pen strokes animate.
      const part = pages > 1 ? ' · ' + partLabels[li] + ' ' + (page + 1) + '/' + pages : '';
      let body = '<g class="tutor-authored-ink" data-ink-step="' + stage + '" data-ink-page="' + page + '" aria-current="step">' +
        '<desc data-authored-step="' + stage + '">' + esc(source) + '</desc>' +
        ink.text(20, 26, labels[li] + ' · ' + stepLabels[li] + ' ' + stage + ' / ' + steps.length + part, {anchor:'start', size:17, color:ink.C.muted}) +
        ink.rect(14, 40, 472, height - 54, {fill:ink.C.light, stroke:ink.C.teal, width:1.5, rx:8}) +
        ink.line(22, 53, 22, height - 27, {color:ink.C.teal, width:4});
      const weight = rows.reduce((sum, row) => sum + Array.from(row).length, 0);
      let before = 0;
      for (const [i, row] of rows.entries()) {
        const count = Array.from(row).length;
        const q = Math.max(0, Math.min(1, (p * weight - before) / count));
        body += writer.write(255, 53 + i * 34, [row], q, {size:25, color:ink.C.teal});
        before += count;
      }
      return body + '</g>';
    };
    render.viewBox = '0 0 500 ' + height;
    render.stepCount = steps.length;
    return {render, kind:'authored-equations', labels, pages: Math.max(1, pages), page};
  }
  function registries(p){
    if(p.program==='amc8'&&!p.form)return [window['GFIELDProcess'+p.year],window['GFIELDProcessCues'+p.year]];
    const s=p.program.toUpperCase()+p.form+p.year;return [window['GFIELDProcess'+s],window['GFIELDProcessCues'+s]];
  }
  // Match the drawing and its cues to the same authored stages before showing them together.
  function specificFor(paper, no, stepCount, locale){
    const none={scene:null,registered:false};
    const [reg,cues]=registries(paper),render=reg?.[no];
    if(typeof render!=='function')return none;
    const cue=typeof cues?.[no]==='function'?cues[no]:null;
    const miss={scene:null,registered:true};
    if(!(stepCount>0))return miss;
    // Renderers that declare stepCount (ink boards) are validated against the authored steps even without cues.
    if(render.stepCount!==undefined&&render.stepCount!==stepCount)return miss;
    if(cue){
      let count=0;for(let k=1;k<=8;k++){try{if(!cue(k,0,0))break;count=k;}catch{break;}}
      if(count!==stepCount)return miss;
    }
    for(let k=1;k<=stepCount;k++){
      try{
        const out=render(k,1,locale);
        if(typeof out!=='string'||!/<(?:g|path|line|rect|circle|polygon|polyline|text)\b/.test(out)||/\b(?:NaN|undefined)\b/.test(out))return miss;
      }catch{return miss;}
    }
    return {scene:{render,cue},registered:true};
  }
  window.GFIELDAuthoredStepBoard = Object.freeze({create, pagesFor, specificFor, ROWS_PER_PAGE});
})();
