(() => {
  const NEW_ORIGIN='https://science.gfieldacademy.net';
  const KEYS=['popcorn-lab-charles1-week-20261013-v1','popcorn.charles01.lab.v1','popcorn.fabre09.current.v1'];
  const path=location.pathname, marker=path.indexOf('/popcorn');
  const oldRoute=marker>=0?path.slice(marker+'/popcorn'.length):'/';
  let route='/popcorn/';
  if(oldRoute.startsWith('/charles-01/current/companion')) route='/popcorn/charles-01/current/companion/'+(location.hash||'#home');
  else if(oldRoute.startsWith('/charles-01/current')) route='/popcorn/charles-01/current/'+location.search+(location.hash||'#home');
  else if(oldRoute.startsWith('/fabre-09/current/assembly.html')) route='/popcorn/fabre-09/current/assembly.html'+location.search+location.hash;
  else if(oldRoute.startsWith('/fabre-09/current/workbook.html')) route='/popcorn/fabre-09/current/workbook.html'+location.search+location.hash;
  else if(oldRoute.startsWith('/fabre-09/current')) route='/popcorn/fabre-09/current/'+location.search+location.hash;
  document.querySelector('#direct').href=NEW_ORIGIN+route;
  const status=document.querySelector('#status');
  document.querySelector('#move').addEventListener('click',()=>{
    let items=[];
    try{items=KEYS.flatMap(key=>{const value=localStorage.getItem(key);return value===null?[]:[[key,value]]})}
    catch(_){status.textContent='브라우저 저장 공간을 읽을 수 없어요. 아래 링크로 새 주소를 열어 주세요.';return}
    const target=window.open(NEW_ORIGIN+'/?transfer=1','_blank');
    if(!target){status.textContent='새 창이 차단되었어요. 팝업을 허용하거나 아래 링크로 새 주소를 열어 주세요.';return}
    let sent=false,ready=false;
    const send=()=>{if(!ready||sent||target.closed)return;try{target.postMessage({type:'science-lab-transfer-data',items,path:route},NEW_ORIGIN);sent=true;status.textContent=items.length?'새 주소로 기록을 복사했어요. 이 페이지의 원래 기록은 그대로 남아 있어요.':'옮길 기록이 없어요. 새 실험실을 열고 있어요.'}catch(_){}};
    const onMessage=event=>{if(event.origin!==NEW_ORIGIN||event.source!==target)return;if(event.data?.type==='science-lab-transfer-ready'){ready=true;send();}if(event.data?.type==='science-lab-transfer-result'){window.removeEventListener('message',onMessage);if(event.data.error)status.textContent='기록을 복사하지 못했어요. 기존 기록은 이 기기에 그대로 남아 있어요.'}};
    window.addEventListener('message',onMessage);setTimeout(()=>window.removeEventListener('message',onMessage),15000);
  });
})();
