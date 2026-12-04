(() => {
  'use strict';

  const mobile = matchMedia('(max-width: 780px) and (pointer: coarse) and (prefers-reduced-motion: no-preference)');
  const home = document.getElementById('academy-home');
  const header = document.querySelector('.site-header');
  const pages = [...home.querySelectorAll('[data-home-turn-page]')];
  const offerColors = ['--offer-ink','--offer-muted','--offer-line','--offer-green'];
  let finger, turnUntil=0, frame=0, previous=0, previousY=window.scrollY, overlay, removal;

  function clearOverlay() {
    clearTimeout(removal);
    overlay?.remove();
    overlay=null;
  }

  function currentPage() {
    const top=header.getBoundingClientRect().bottom;
    const boundary=top+(innerHeight-top)*.56;
    let index=0;
    for(let i=1;i<pages.length;i++){
      if(pages[i].getBoundingClientRect().top>boundary)break;
      index=i;
    }
    return index;
  }

  function showTurn(source, forward) {
    const rect=source.getBoundingClientRect();
    const top=Math.max(rect.top,header.getBoundingClientRect().bottom);
    const bottom=Math.min(innerHeight,rect.bottom);
    const left=Math.max(0,rect.left),right=Math.min(innerWidth,rect.right);
    if(bottom-top<42||right-left<80)return;
    clearOverlay();
    const layer=document.createElement('div');
    layer.className='home-turn-overlay';
    layer.dataset.direction=forward?'next':'previous';
    layer.inert=true;
    layer.setAttribute('aria-hidden','true');

    const style=getComputedStyle(source),copy=source.cloneNode(true);
    copy.removeAttribute('id');
    copy.removeAttribute('data-home-turn-page');
    copy.removeAttribute('data-home-turn-snap');
    for(const node of copy.querySelectorAll('[id],[autofocus],details[name]')){
      node.removeAttribute('id');
      node.removeAttribute('autofocus');
      if(node.tagName==='DETAILS')node.removeAttribute('name');
    }
    Object.assign(copy.style,{
      inset:`${rect.top-top}px auto auto ${rect.left-left}px`,margin:'0',
      position:'absolute',width:`${rect.width}px`,color:style.color,
    });
    for(const name of offerColors)copy.style.setProperty(name,style.getPropertyValue(name));
    for(const name of ['home-turn-trail','home-turn-sheet']){
      const piece=document.createElement('div');
      piece.className=name;
      Object.assign(piece.style,{left:`${left}px`,top:`${top}px`,width:`${right-left}px`,height:`${bottom-top}px`});
      piece.append(copy.cloneNode(true));
      layer.append(piece);
    }
    document.body.append(layer);
    const calendar=source.querySelector('.calendar-grid');
    if(calendar){
      for(const grid of layer.querySelectorAll('.calendar-grid'))grid.scrollLeft=calendar.scrollLeft;
    }
    overlay=layer;
    removal=setTimeout(clearOverlay,440);
  }

  function sync() {
    turnUntil=0;
    finger=null;
    clearOverlay();
    const enabled=mobile.matches&&document.body.dataset.view==='home';
    document.documentElement.classList.toggle('home-turn-enabled',enabled);
    if(enabled){
      const offset=header.getBoundingClientRect().height+10;
      document.documentElement.style.setProperty('--home-turn-header',`${offset}px`);
      previous=currentPage();
      previousY=window.scrollY;
    }
  }

  home.addEventListener('touchstart',event=>{
    finger=mobile.matches&&event.touches.length===1?event.touches[0]:null;
    turnUntil=0;
  },{passive:true});
  home.addEventListener('touchmove',event=>{
    if(!finger||event.touches.length!==1){turnUntil=0;return;}
    const current=event.touches[0];
    const dx=Math.abs(current.clientX-finger.clientX),dy=Math.abs(current.clientY-finger.clientY);
    if(dy>8&&dy>dx*1.35)turnUntil=performance.now()+1000;
    else if(dx>8)turnUntil=0;
  },{passive:true});
  home.addEventListener('touchend',()=>{finger=null;},{passive:true});
  home.addEventListener('touchcancel',()=>{turnUntil=0;finger=null;},{passive:true});
  home.addEventListener('click',event=>{
    if(event.target.closest('[data-home-jump], .academy-choice')){turnUntil=0;clearOverlay();}
  },true);

  window.addEventListener('scroll',()=>{
    if(frame||!mobile.matches||document.body.dataset.view!=='home')return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(!mobile.matches||document.body.dataset.view!=='home')return;
      const index=currentPage(),y=window.scrollY,delta=y-previousY;
      if(Math.abs(index-previous)===1&&performance.now()<turnUntil&&Math.sign(delta)===Math.sign(index-previous)){
        showTurn(pages[previous],delta>0);
      }
      previous=index;
      previousY=y;
    });
  },{passive:true});
  window.addEventListener('hashchange',sync);
  window.addEventListener('resize',()=>{
    if(mobile.matches&&document.body.dataset.view==='home'){
      document.documentElement.style.setProperty('--home-turn-header',`${header.getBoundingClientRect().height+10}px`);
      previous=currentPage();
      previousY=window.scrollY;
    }
  },{passive:true});
  mobile.addEventListener('change',sync);
  sync();
})();
