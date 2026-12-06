// One drawing surface and clock. Renders geometry at time t, so replay and seeking never depend on a previous frame.
(() => {
  'use strict';
  const words={
    name:['풀이 애니메이션','Animated solution','解题动画'],play:['재생','Play','播放'],pause:['일시정지','Pause','暂停'],
    restart:['처음부터','Replay step','重播本步'],seek:['재생 위치','Playback position','播放进度'],finish:['끝으로','End','到结尾']
  };
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let state=null,raf=0,latest=null;
  const node=(tag,cl)=>Object.assign(document.createElement(tag),{className:cl});
  function clear(){cancelAnimationFrame(raf);raf=0;latest=null;state=null;}
  function pause(){if(!state)return;state.playing=false;cancelAnimationFrame(raf);raf=0;latest?.paint();}
  function mount(host,{key,lang,stage,render,cue,label,onFrame,durationMs=5500,drawNew=false}){
    cancelAnimationFrame(raf);raf=0;
    if(state?.key!==key){
      const playing=drawNew&&!reduced.matches&&!document.hidden;
      state={key,t:playing?0:1,playing,quick:playing,frameMs:playing?850:durationMs};
    }
    const st=state,word=k=>words[k][lang],stageBox=node('div','sb-visual'),controls=node('div','sb-motion-controls');
    host.classList.add('sb-motion');host.dataset.stage=String(stage);host.setAttribute('role','group');host.setAttribute('aria-label',word('name'));
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox',/^0 0 \d+ \d+$/.test(render.viewBox||'')?render.viewBox:'0 0 500 300');svg.setAttribute('role','img');svg.setAttribute('aria-label',label||word('name'));
    stageBox.append(svg);
    const note=node('figcaption','sb-motion-cue');note.lang=['ko','en','zh-Hans'][lang];
    const play=node('button','sb-motion-play'),restart=node('button','sb-motion-replay'),finish=node('button','sb-motion-finish');
    const slider=node('input','sb-motion-range');
    play.type=restart.type=finish.type='button';
    const replayIcon=node('span','sb-motion-replay-icon'),replayText=node('span','sb-motion-replay-text');
    replayIcon.textContent='↺';replayIcon.setAttribute('aria-hidden','true');replayText.textContent=word('restart');
    restart.append(replayIcon,replayText);restart.setAttribute('aria-label',word('restart'));restart.title=word('restart');
    finish.textContent=word('finish');
    slider.type='range';slider.min='0';slider.max='100';slider.step='1';slider.setAttribute('aria-label',word('seek'));
    controls.append(play,slider,restart,finish);host.append(stageBox,note,controls);
    let prior=null,last=0,base=0,origin=0;
    function paint(){
      if(state!==st||latest?.host!==host)return;
      if(st.t!==prior){svg.innerHTML=render(stage,st.t,lang);onFrame?.(st.t);prior=st.t;}
      const explanation=cue?.(stage,st.t,lang)||'';
      if(note.dataset.caption!==explanation){note.dataset.caption=explanation;note.replaceChildren();if(window.GFIELDMathText)window.GFIELDMathText.append(note,explanation,{preserveLanguage:true});else note.textContent=explanation;
        if(lang!==0)for(const fraction of note.querySelectorAll('.math-fraction')){const [a,b]=Array.from(fraction.children,child=>child.textContent);fraction.setAttribute('aria-label',lang===1?a+' over '+b:b+'分之'+a);}}
      note.hidden=!explanation||st.t===1||st.quick;
      const value=Math.round(st.t*100);slider.value=String(value);slider.setAttribute('aria-valuetext',value+'%');
      const text=word(st.playing?'pause':'play');if(play.getAttribute('aria-label')!==text){play.textContent=(st.playing?'Ⅱ ':'▶ ')+text;play.setAttribute('aria-label',text);}
      host.dataset.playing=String(st.playing);
    }
    function loop(now){
      if(state!==st||latest?.host!==host||!st.playing)return;
      if(!host.isConnected||document.hidden){pause();return;}
      if(!last||now-last>=38){last=now;st.t=Math.min(1,base+(now-origin)/st.frameMs);if(st.t>=1)st.playing=false;paint();}
      if(st.playing)raf=requestAnimationFrame(loop);
    }
    function start(reset=false,frameMs=durationMs){
      cancelAnimationFrame(raf);if(reset||st.t>=1)st.t=0;
      st.playing=true;st.frameMs=frameMs;base=st.t;origin=performance.now();last=0;paint();raf=requestAnimationFrame(loop);
    }
    play.addEventListener('click',()=>{if(st.playing){pause();return;}st.quick=false;start();});
    restart.addEventListener('click',()=>{st.quick=false;start(true);});
    function seek(position){st.quick=false;st.t=position;pause();}
    slider.addEventListener('input',()=>seek(Number(slider.value)/100));
    finish.addEventListener('click',()=>seek(1));
    latest={host,paint};if(st.playing)start(false,st.frameMs);else paint();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  reduced.addEventListener('change',e=>{if(e.matches)pause();});
  window.GFIELDProcessPlayer={mount,clear,pause};
})();
