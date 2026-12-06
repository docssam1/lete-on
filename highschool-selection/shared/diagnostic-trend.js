(() => {
  'use strict';

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  }[char]));

  function render(points, total, cutoff) {
    if (!Array.isArray(points) || points.length < 2 || !Number.isSafeInteger(total) || total <= 0 ||
        points.some(point => !Number.isSafeInteger(point?.score) || point.score < 0 || point.score > total)) return '';

    const left=35, right=348, top=21, bottom=125;
    const plotY=value=>Math.round((bottom-(bottom-top)*value/total)*10)/10;
    const positions=points.map(({label,score},index)=>({
      label,score,x:Math.round((left+(right-left)*index/(points.length-1))*10)/10,y:plotY(score),
    }));
    const hasCutoff=Number.isSafeInteger(cutoff) && cutoff>0 && cutoff<=total;
    const guides=[...new Set([0,Math.floor(total/2),total])].map(score=>`
      <line class="trend-grid" x1="${left}" y1="${plotY(score)}" x2="${right}" y2="${plotY(score)}"/>
      <text class="trend-tick" x="${left-8}" y="${plotY(score)+4}" text-anchor="end">${score}</text>`).join('');
    const cutoffY=hasCutoff?plotY(cutoff):null;
    const line=hasCutoff?`<line class="trend-cut" x1="${left}" y1="${cutoffY}" x2="${right}" y2="${cutoffY}"/>`:'';
    const scores=positions.map(({label,score})=>`${label} ${score}/${total}문항`).join(', ');
    const step=Math.ceil(points.length/6);
    const labels=positions.map(({label,x},index)=>{
      if(index!==0 && index!==points.length-1 && (index%step!==0 || points.length-1-index<step)) return '';
      return `<text class="trend-tick" x="${x}" y="148" text-anchor="${index===0?'start':index===points.length-1?'end':'middle'}">${escape(label)}</text>`;
    }).join('');
    const dots=positions.map(({x,y,score},index)=>{
      const below=(cutoffY!==null&&y>=cutoffY&&y-cutoffY<22&&y<108);
      const number=positions.length<=6?`<text class="trend-value" x="${x}" y="${below?y+16:y-9}" text-anchor="${index===0?'start':index===positions.length-1?'end':'middle'}">${score}</text>`:'';
      return `<circle class="trend-point" cx="${x}" cy="${y}" r="4" data-score="${score}"/>${number}`;
    }).join('');
    return `<figure class="score-trend" aria-label="회차별 맞힌 문항 수">
      <figcaption><strong>회차별 점수 변화</strong>${hasCutoff?`<span class="score-cut-key">합격선 ${cutoff}/${total}</span>`:''}</figcaption>
      <svg viewBox="0 0 360 158" role="img" aria-label="${escape(scores+(hasCutoff?`, 합격선 ${cutoff}/${total}문항`:''))}">
        ${guides}${line}<polyline class="trend-score" points="${positions.map(({x,y})=>`${x},${y}`).join(' ')}"/>${dots}${labels}
      </svg>
    </figure>`;
  }

  const chart={render};
  if(typeof module==='object'&&module.exports)module.exports=chart;
  else globalThis.HIGHSELECT_SCORE_TREND=chart;
})();
