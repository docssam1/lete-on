// A live excerpt of one question, fetched from its listed source. Never persisted on this site.
(function(root){
  'use strict';
  const vendor=new URL('../vendor/pdfjs/',document.currentScript.src);
  const runs=new WeakMap(), cache=new Map();
  const words={
    ko:['영어 원문 열기','문제 그림을 불러오는 중…','이 문항은 원문에서 확인하세요.','번 영어 원문'],
    en:['Open original question','Loading the question…','Open the original to see this question.',' original question'],
    'zh-Hans':['查看英文原题','正在载入原题…','请打开英文原题查看这道题。','题英文原题']
  };
  let libPromise=null;
  function library(){
    if(!libPromise)libPromise=import(new URL('pdf.min.mjs',vendor)).then(lib=>{
      lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',vendor).href;
      lib.GlobalWorkerOptions.rendererSrc=new URL('pdf.renderer.min.mjs',vendor).href;
      return lib;
    }).catch(e=>{libPromise=null;throw e;});
    return libPromise;
  }
  function source(p,n,archive){
    if(!p||!Number.isInteger(n)||typeof p.program!=='string'||!['amc8','amc10','amc12','aime'].includes(p.program))return null;
    let row=root.GFIELDAMCStudyPapers?.paperFor(p.program,p.year,p.form||'');
    const lib=root.GFIELDAMCOriginalPaperLibrary;
    if(archive&&!row?.available&&lib?.formsFor(p.program,p.year).includes(p.form||'')){
      const pdfUrl=lib.printRoute(p.program,p.year,p.form);
      const itemCount=lib.formatFor(p.program,p.year,p.form)?.itemCount;
      const sourceUrl=lib.archiveRoute(p.program,p.year,p.form);
      if(pdfUrl&&itemCount)row={...p,pdfUrl,sourceUrl,itemCount,available:true}
    }
    if(!row||!row.available||n<1||n>(row.itemCount||(row.program==='aime'?15:25)))return null;
    const id=row.year+row.form, base='https://live.poshenloh.com/', route=base+'past-contests/'+row.program+'/'+id;
    if(row.sourceUrl!==route||row.pdfUrl!==base+'images/past-contests/pdf/'+row.program+'-'+id+'-exam.pdf')return null;
    return {row, link:route+'/problem/'+n};
  }
  async function index(row){
    const lib=await library(), layout=root.GFIELDPaperEditionLayout;
    if(!layout)throw Error('missing-map');
    const task=lib.getDocument({url:row.pdfUrl,standardFontDataUrl:new URL('standard_fonts/',vendor).href,wasmUrl:new URL('wasm/',vendor).href,isEvalSupported:false,enableXfa:false,withCredentials:false,verbosity:0});
    const timeout=setTimeout(()=>task.destroy().catch(()=>{}),20000);
    try{
      const pdf=await task.promise, permissions=await pdf.getPermissions();
      if(permissions&&!permissions.includes(4)&&!permissions.includes(2048))throw Error('restricted');
      if(pdf.numPages<1||pdf.numPages>90)throw Error('unmapped');
      const pages=[];
      for(let i=1;i<=pdf.numPages;i++){
        const page=await pdf.getPage(i),v=page.getViewport({scale:1}),tc=await page.getTextContent();
        if(v.width>2000||v.height>2000)throw Error('unmapped');
        const items=tc.items.filter(it=>typeof it.str==='string').map(it=>{
          const xy=v.convertToViewportPoint(it.transform[4],it.transform[5]),height=Math.abs(it.height||it.transform[3]||10);
          return {text:it.str,height,x:xy[0],top:xy[1]-height};
        });
        pages.push({width:v.width,height:v.height,items});
      }
      const count=row.itemCount||(row.program==='aime'?15:25);
      return {pdf,pages,regions:layout.questionMap(pages,count),sourceUrl:row.sourceUrl};
    }catch(e){await task.destroy().catch(()=>{});throw e;}finally{clearTimeout(timeout);}
  }
  function acquire(row){
    let entry=cache.get(row.pdfUrl);
    if(!entry){
      entry={inUse:0,ready:null};
      cache.set(row.pdfUrl,entry);
      entry.ready=index(row).catch(e=>{if(cache.get(row.pdfUrl)===entry)cache.delete(row.pdfUrl);throw e;});
    }else {cache.delete(row.pdfUrl);cache.set(row.pdfUrl,entry);}
    entry.inUse++; return entry;
  }
  function release(entry){
    entry.inUse--;
    if(cache.size<=2)return;
    for(const [key,old] of cache){if(old.inUse)continue;cache.delete(key);old.ready.then(({pdf})=>pdf.destroy()).catch(()=>{});if(cache.size<=2)break;}
  }
  function safeSegments(book,n){
    const {regions,pages,pdf}=book,r=regions[n-1],last=n===regions.length;
    if(!r||r.number!==n||!r.segments.length||r.segments.length>6)throw Error('unmapped');
    // The 2019 AMC 8 has a separate source note after Q25. Reject a possible
    // continuation unless that single page contains exactly this paper's link.
    if(last&&r.segments[0].page!==pdf.numPages&&
       !root.GFIELDPaperEditionLayout.endsWithSourceNote(pages.slice(r.segments[0].page),book.sourceUrl+'/solutions')){
      throw Error('last-page-uncertain');
    }
    const parts=r.segments.map(seg=>({...seg}));
    for(const seg of parts){
      const items=pages[seg.page-1].items;
      const footer=items.filter(i=>i.top>seg.top+5&&i.top<seg.bottom&&/^(?:solutions\s*:|answer\s*key\s*:|https?:\/\/\S+\/solutions\s*$)/i.test(i.text.trim()));
      if(footer.length){if(!last)throw Error('unmapped');seg.bottom=Math.min(seg.bottom,...footer.map(i=>i.top-4));}
    }
    return parts.filter(p=>p.bottom>p.top+3);
  }
  function excerptScale(row,parts,region,box){
    if(row.program!=='amc8')return 2;
    // The tutor shows one excerpt, sometimes continued across multiple pages.
    // Cap total pixels because trimming keeps an RGBA copy and a second canvas.
    const area=parts.reduce((a,p)=>a+(p.right-p.left)*(p.bottom-p.top),0);
    const longest=Math.max(...parts.map(p=>Math.max(p.right-p.left,p.bottom-p.top)));
    const target=box.clientWidth*(root.devicePixelRatio||1)/region.columnWidth;
    return Math.min(4,Math.max(2.5,target),4096/longest,Math.sqrt(3000000/area));
  }
  async function draw(book,r,seg,scale){
    const pdfPage=await book.pdf.getPage(seg.page),view=pdfPage.getViewport({scale});
    const left=Math.floor(seg.left*scale),top=Math.ceil(seg.top*scale),right=Math.ceil(seg.right*scale),bottom=Math.floor(seg.bottom*scale);
    const tmp=document.createElement('canvas');
    tmp.width=right-left;tmp.height=bottom-top;
    if(tmp.width<1||tmp.height<1)return null;
    const ctx=tmp.getContext('2d',{willReadFrequently:true});
    try{
      await pdfPage.render({canvasContext:ctx,viewport:view,transform:[1,0,0,1,-left,-top],background:'#fff'}).promise;
      const w=tmp.width,h=tmp.height,p=ctx.getImageData(0,0,w,h).data;
      let y0=h,y1=-1,x0=w,x1=-1;
      for(let y=0;y<h;y++){
        let hits=0,rowLeft=w,rowRight=-1;
        for(let x=0;x<w;x+=2){const at=(w*y+x)*4;if(p[at+3]>64&&Math.min(p[at],p[at+1],p[at+2])<235){hits++;rowLeft=Math.min(rowLeft,x);rowRight=x;}}
        if(hits>=2){y0=Math.min(y0,y);y1=y;x0=Math.min(x0,rowLeft);x1=Math.max(x1,rowRight);}
      }
      if(y1<y0)return null;
      const pad=Math.round(4*scale);
      y0=Math.max(0,y0-pad);y1=Math.min(h-1,y1+pad);
      x0=Math.max(0,Math.min(x0-pad,Math.floor(r.columnLeft*scale)-pad));
      x1=Math.min(w-1,Math.max(x1+pad,Math.ceil((r.columnLeft+r.columnWidth)*scale)+pad));
      const result=document.createElement('canvas');result.width=x1-x0+1;result.height=y1-y0+1;
      result.getContext('2d').drawImage(tmp,x0,y0,result.width,result.height,0,0,result.width,result.height);
      return result;
    }finally{tmp.width=tmp.height=0;}
  }
  async function mount(host,paper,n,lang='ko',archive=false){
    if(!host||host.nodeType!==1)return false;
    const no=(typeof n==='number'||typeof n==='string'&&/^[1-9]\d?$/.test(n))?Number(n):NaN;
    const token={};
    runs.set(host,token);host.replaceChildren();
    const prepared=root.GFIELDPaperEditions?.questionArticleFor?.(paper,no,lang);
    if(prepared){host.append(prepared);return true;}
    const m=source(paper,no,archive),copy=words[lang]||words.ko;
    if(!m)return false;
    const box=document.createElement('div'), status=document.createElement('p'), link=document.createElement('a');
    const chineseLink=lang==='zh-Hans'
      ? root.GFIELDAMCOriginalPaperLibrary.chineseStudyRoute(paper.program,paper.year,paper.form,no) : '';
    status.setAttribute('role','status');status.textContent=copy[1];
    link.textContent=(chineseLink?'查看中英双语原题':copy[0])+' ↗';
    link.href=chineseLink||m.link;link.target='_blank';link.rel='noopener noreferrer';
    box.className='sb-original-sheet';link.className='sb-original-link';host.append(status,box,link);
    const entry=acquire(m.row),live=()=>runs.get(host)===token&&box.parentNode===host&&host.isConnected;
    try{
      const book=await entry.ready,r=book.regions[no-1],parts=safeSegments(book,no);
      if(!live())return false;
      const images=[],scale=excerptScale(m.row,parts,r,box);
      for(const seg of parts){
        const rendered=await draw(book,r,seg,scale); if(!live())return false;
        if(rendered){
          rendered.style.cssText='display:block;width:100%;height:auto;background:white;';
          rendered.setAttribute('role','img');
          // Provide the available English PDF text to screen readers alongside the rasterised maths.
          const text=book.pages[seg.page-1].items.filter(i=>i.top>=seg.top&&i.top<seg.bottom&&i.text.trim()).map(i=>i.text.trim()).join(' ');
          rendered.setAttribute('aria-label',text||String(no)+copy[3]);rendered.lang='en';images.push(rendered);
        }
      }
      if(!images.length)throw Error('blank');
      box.replaceChildren(...images);status.remove();return true;
    }catch{if(live()){status.textContent=chineseLink?'请打开网页查看这道题。':copy[2];box.replaceChildren();}return false;}
    finally{release(entry);}
  }
  // Use the same validated question boundaries as the study board. Nothing is persisted.
  async function printItems(host,paper,count){
    const m=source(paper,1,true);
    if(!m)throw Error('No mapped source');
    const entry=acquire(m.row);
    try{
      const book=await entry.ready;
      if(book.regions.length!==count)throw Error('Question count mismatch');
      for(let n=1;n<=count;n++){
        if(!host.isConnected)return;
        const article=document.createElement('article'), box=document.createElement('div');
        article.className='original-item';
        box.className='excerpt';
        let ratio=0;
        for(const seg of safeSegments(book,n)){
          const rendered=await draw(book,book.regions[n-1],seg,2.5);
          if(!rendered)continue;
          ratio+=rendered.height/rendered.width;
          rendered.setAttribute('role','img');
          rendered.setAttribute('aria-label','Question '+n);
          box.append(rendered);
        }
        if(!box.childElementCount)throw Error('Empty question '+n);
        if(ratio>0.76)article.classList.add('long-item');
        const limit=ratio>0.76?1.17:0.52;
        if(ratio>limit)box.style.width=(limit*100/ratio)+'%';
        article.append(box);
        host.append(article);
      }
    }finally{release(entry);}
  }
  root.GFIELDStudyOriginalQuestion=Object.freeze({mount,printItems});
})(window);
