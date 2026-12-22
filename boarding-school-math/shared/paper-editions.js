(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('paper-book'),layout=window.GFIELDPaperEditionLayout,reader=window.GFIELDPaperBookReader;
 if(!host||!layout||!reader)return;
 const stylesheet=new URL('paper-editions.css?v=20261211-6',document.currentScript.src).href;
 const packs=new Map(),solutionPacks=new Map();let solutionLanguage=null;let sourceKey='',mode='original',language='en',lastEditedLanguage=null,kind='questions',density=2,token=0,cache=null,printFrame=null,resizeTimer,busy=false,actualSize=false;
 const copies={ko:{zoom:'크게 보기',editionLabel:'시험지 형식',densityLabel:'쪽당 문항 수',kindLabel:'문제지와 해설지',original:'원본형',edited:'편집형',originalTitle:'원본 시험지',editedTitle:'편집형 시험지',two:'쪽당 최대 2문항',three:'쪽당 최대 3문항',questions:'문제지',solutions:'해설지',pending:'해설 · 준비 중',print:'편집형 인쇄',loading:'문항과 그림을 준비하고 있어요.',ready:'문항 번호와 내용은 원본 그대로입니다. 풀이 공간을 포함해 인쇄할 수 있어요.',mapError:'이 시험지는 문항 영역을 정확히 구분할 수 없습니다. 원본형으로 풀어 주세요.',tooTall:'이 문항은 풀이 공간과 함께 한 쪽에 들어가지 않습니다. 원본형으로 인쇄해 주세요.',printReady:'인쇄 창에서 A4, 배율 100%로 확인하세요.',printError:'인쇄를 준비하지 못했어요. 다시 시도해 주세요.',importTitle:'번역·해설 원고 불러오기',importDescription:'선택한 연도·회차의 원고를 이 화면에서만 사용합니다. 서버에 전송하거나 기기에 영구 저장하지 않습니다.',file:'원고 파일 (JSON)',imported:'원고를 불러왔어요. 시험지 언어를 선택하세요.',importError:'원고의 연도·회차·문항 수·정답·언어별 내용을 확인해 주세요.',local:'불러온 원고',printWait:'인쇄할 시험지를 준비하고 있어요.'},en:{zoom:'Read at full size',editionLabel:'Paper edition',densityLabel:'Questions per page',kindLabel:'Questions and solutions',original:'Original',edited:'Worksheet',originalTitle:'Original paper',editedTitle:'Worksheet edition',two:'Up to 2 questions per page',three:'Up to 3 questions per page',questions:'Question paper',solutions:'Worked solutions',pending:'Solutions · Coming soon',print:'Print worksheet',loading:'Preparing questions and diagrams.',ready:'Original question numbers and content are retained, with room for written work.',mapError:'Question boundaries cannot be identified reliably. Please use the original paper.',tooTall:'This question and its working space do not fit on one page. Please print the original paper.',printReady:'Check A4 and 100% scale in the print dialog.',printError:'Could not prepare printing. Please try again.',importTitle:'Import translated questions and solutions',importDescription:'Use a manuscript for this exact year and form in this page only. It is not uploaded or permanently stored.',file:'Manuscript file (JSON)',imported:'Manuscript loaded. Choose the paper language.',importError:'Check the year, form, question count, answers and complete language versions.',local:'Imported manuscript',printWait:'Preparing the worksheet for printing.'},'zh-Hans':{zoom:'放大阅读',editionLabel:'试卷版本',densityLabel:'每页题数',kindLabel:'试题与解答',original:'原卷版',edited:'练习版',originalTitle:'原版试卷',editedTitle:'练习版试卷',two:'每页最多2题',three:'每页最多3题',questions:'试题',solutions:'详细解答',pending:'解答 · 准备中',print:'打印练习版',loading:'正在准备题目与图形。',ready:'保留原题题号与内容，并留出解题空间。',mapError:'无法准确识别题目范围。请使用原卷版。',tooTall:'这道题和解题空间无法放在同一页。请打印原卷版。',printReady:'请在打印窗口中选择A4纸张和100%缩放。',printError:'无法准备打印，请重试。',importTitle:'导入翻译稿与解答',importDescription:'仅在此页面使用与年份、卷别一致的文稿，不会上传或永久保存。',file:'文稿文件（JSON）',imported:'已载入文稿，请选择试卷语言。',importError:'请检查年份、卷别、题数、答案与各语言内容是否完整。',local:'已导入文稿',printWait:'正在准备打印试卷。'}};
 function ui(){const lang=document.documentElement.lang||'ko';return copies[lang.startsWith('en')?'en':lang.startsWith('zh')?'zh-Hans':'ko'];}
 function identity(){return {program:$('review-program').value,year:Number($('archive-year').value),form:$('archive-form').value||''};}
 function key(){const p=identity();return [p.program,p.year,p.form].join(':');}
 function pack(){return packs.get(key());}
 function isRunning(){return Boolean(window.GFIELDOriginalPaperExam&&window.GFIELDOriginalPaperExam.isRunning());}
 function editedLanguage(){
   if(lastEditedLanguage)return lastEditedLanguage;
   const approved=pack();
   return approved?.published?packLocale(approved.readiness):'en';
 }
 function contentLanguage(){return kind==='solutions'?(solutionLanguage||language):language;}
 function packLocale(readiness){
   // AIME packs can register before the interface writes its locale to <html>.
   const requested=window.GFIELDContentI18n?.current()||document.documentElement.lang;
   const locale=requested==='en-SG'?'en':requested;
   return readiness.languages.includes(locale)?locale:readiness.languages[0];
 }
 function contentPaperTitle(p=identity(),lang=contentLanguage()){
  const library=window.GFIELDAMCOriginalPaperLibrary;
  return library.seasonalForm(p.program,p.year,p.form)?library.paperTitle(p.program,p.year,p.form,lang):$('book-identity').textContent;
 }

 function canSolve(){const p=pack(),own=solutionPacks.get(key()),lang=solutionLanguage||language;return Boolean(own&&own.readiness.languages.includes(lang)||p&&p.readiness.solutionLanguages.includes(lang));}
 function solutionCopy(){const lang=contentLanguage();return lang==='ko'?{label:'해설 언어',answer:'정답',result:'풀이 결과',check:'다시 생각하기',own:'지필드 자체 해설',notice:'원본은 영어입니다. 아래는 지필드가 작성한 해설이며 시험지 번역본은 아닙니다.',grid:'가능한 배치의 한 예',footer:'원문: MAA · 해설: GFIELD'}:lang==='zh-Hans'?{label:'解答语言',answer:'答案',result:'推导结果',check:'想一想',own:'GFIELD 编写的解答',notice:'原题为英文。以下为GFIELD编写的解答，并非试题译文。',grid:'一种可行的铺法',footer:'原题：MAA · 解答：GFIELD'}:{label:'Solution language',answer:'Answer',result:'Mathematical result',check:'Think again',own:'GFIELD worked solutions',notice:'The source paper is in English. These are GFIELD explanations, not translated questions.',grid:'One valid tiling',footer:'Original questions: MAA · Explanations: GFIELD'};}

 async function openSolution(number){if(isRunning()||!solutionPacks.has(key())||!canSolve())return;mode='edited';kind='solutions';refresh();await render();if(kind!=='solutions'||isRunning())return;const target=$('edited-paper-pages').querySelector('.edited-own-solution[data-question="'+number+'"]');if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'});}}
 function linkReview(){const list=$('report-review-items-list');if(!list)return;const own=solutionPacks.get(key()),c=ui(),label=c===copies.ko?'지필드 해설 보기':c===copies.en?'GFIELD solution':'GFIELD 解答';if(!own||isRunning()){list.querySelectorAll('[data-solution-question]').forEach(b=>b.remove());return;}list.querySelectorAll('li').forEach(row=>{const number=Number(row.dataset.reviewQuestion);if(!Number.isInteger(number)||number<1)return;let button=row.querySelector('[data-solution-question]');if(!button){button=node('button','edited-review-solution-link');button.type='button';button.dataset.solutionQuestion=number;button.dataset.contentOriginal='';button.addEventListener('click',()=>openSolution(Number(button.dataset.solutionQuestion)));row.append(button);}button.textContent=label;button.setAttribute('aria-label',number+' · '+label);});}
 function node(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
 function math(e,text,language=contentLanguage()){if(window.GFIELDMathText)window.GFIELDMathText.append(e,text,{preserveLanguage:true});else e.textContent=text;e.querySelectorAll('.math-fraction').forEach(f=>{const n=f.querySelector('.math-fraction-numerator').textContent,d=f.querySelector('.math-fraction-denominator').textContent;f.setAttribute('aria-label',language==='ko'?d+'분의 '+n:language==='zh-Hans'?d+'分之'+n:n+' over '+d);});}
 function refresh(){
  const c=ui();$('edited-zoom').textContent=c.zoom;$('edited-zoom').setAttribute('aria-pressed',String(actualSize));$('paper-edition-switch').setAttribute('aria-label',c.editionLabel);$('paper-edited-panel').setAttribute('aria-label',kind==='solutions'?c.solutions:c.editedTitle);$('edited-density').setAttribute('aria-label',c.densityLabel);$('edited-kind').setAttribute('aria-label',c.kindLabel);$('edition-original').textContent=c.original;$('edition-edited').textContent=c.edited;$('paper-book-title').textContent=mode==='original'?c.originalTitle:kind==='solutions'?c.solutions:c.editedTitle;
  const solutionView=mode==='edited'&&kind==='solutions',shortcut=$('edition-solutions');
  shortcut.hidden=!solutionPacks.has(key())||isRunning();
  shortcut.textContent=c===copies.ko?'문항별 해설':c===copies.en?'Worked solutions':'逐题解答';
  shortcut.setAttribute('aria-pressed',String(solutionView));shortcut.disabled=isRunning()||solutionView&&busy;
  $('edition-original').setAttribute('aria-pressed',String(mode==='original'));$('edition-edited').setAttribute('aria-pressed',String(mode==='edited'&&(!solutionView||shortcut.hidden)));host.dataset.edition=mode;host.dataset.paperKind=kind;$('paper-edited-panel').hidden=mode!=='edited';
  document.querySelectorAll('[data-edited-density]').forEach(b=>{b.textContent=b.dataset.editedDensity==='2'?c.two:c.three;b.setAttribute('aria-pressed',String(Number(b.dataset.editedDensity)===density));b.disabled=busy;});
  $('edited-questions').textContent=c.questions;$('edited-questions').setAttribute('aria-pressed',String(kind==='questions'));$('edited-solutions').textContent=canSolve()?c.solutions:c.pending;$('edited-solutions').disabled=!canSolve()||isRunning()||busy;$('edited-solutions').setAttribute('aria-pressed',String(kind==='solutions'));$('edited-print').textContent=c.print;$('edited-print').disabled=busy||!$('edited-paper-pages').children.length;
  const own=solutionPacks.get(key());$('edited-solution-languages').hidden=kind!=='solutions'||!own||isRunning();const label=c===copies.ko?'해설 언어':c===copies.en?'Solution language':'解答语言';$('edited-solution-language-label').textContent=label;$('edited-solution-languages').setAttribute('aria-label',label);document.querySelectorAll('[data-solution-language]').forEach(button=>{button.disabled=busy||isRunning()||!own||!own.readiness.languages.includes(button.dataset.solutionLanguage);button.setAttribute('aria-pressed',String(button.dataset.solutionLanguage===contentLanguage()));});
  $('edited-import-options').hidden=new URLSearchParams(location.search).get('authoring')!=='1';$('edited-import-options').querySelector('summary').textContent=c.importTitle;$('edited-import-description').textContent=c.importDescription;$('edited-import-label').textContent=c.file;
  $('edition-edited').disabled=host.dataset.renderState==='loading'&&mode==='original'&&!pack();linkReview();
  window.GFIELDPaperTutor?.sync(identity(), isRunning()?null:solutionPacks.get(key())?.data, solutionView ? solutionLanguage||document.documentElement.lang : document.documentElement.lang);
 }
 function fit(){const available=$('edited-paper-pages').clientWidth-16;if(available<1)return;document.querySelectorAll('.edited-sheet-wrap').forEach(w=>{const sheet=w.firstChild,scale=actualSize?1:Math.min(1,available/(210*96/25.4));sheet.style.transform='scale('+scale+')';sheet.style.transformOrigin='top left';w.style.width=(210*96/25.4*scale)+'px';w.style.height=(297*96/25.4*scale)+'px';});}
 async function croppedItems(version){
  if(cache&&cache.key===key())return cache.items;
  const snapshot=await reader.sourceForEditing(),pdf=snapshot.document,pages=[];const p=identity(),format=window.GFIELDAMCOriginalPaperLibrary.formatFor(p.program,p.year,p.form);
  const permissions=await pdf.getPermissions();if(permissions&&!permissions.includes(4)&&!permissions.includes(2048))throw Error('print-not-allowed');
  for(let n=1;n<=pdf.numPages;n++){
   if(version!==token)throw Error('changed-paper');const page=await pdf.getPage(n),viewport=page.getViewport({scale:1}),content=await page.getTextContent();
   pages.push({width:viewport.width,height:viewport.height,items:content.items.filter(i=>typeof i.str==='string').map(i=>{const xy=viewport.convertToViewportPoint(i.transform[4],i.transform[5]);return {text:i.str,height:Math.abs(i.height||i.transform[3]||10),x:xy[0],top:xy[1]-Math.abs(i.height||i.transform[3]||10)};})});
  }
  const regions=layout.questionMap(pages,format.itemCount),last=regions[regions.length-1],lastPage=last.segments[0].page,tail=pages[lastPage-1].items.filter(i=>i.top>=last.segments[0].top).map(i=>i.text).join('').replace(/\s/g,'');
  const trailingPages = pages.slice(lastPage);
  const endsWithSourceNote = layout.endsWithSourceNote(trailingPages,window.GFIELDAMCOriginalPaperLibrary.solutionsRoute(p.program,p.year,p.form));
  if(trailingPages.length && !endsWithSourceNote &&
     (p.program==='aime'||!['A','B','C','D','E'].every(letter=>tail.includes('('+letter+')'))))throw Error('unmapped-questions');
  const items=[];let pageCanvas=null,canvasPage=0,scale=2;
  const pageCount=new Set(regions.flatMap(r=>r.segments.map(s=>s.page))).size;
  async function crop(seg,region,fullWidth){
    if(version!==token)throw Error('changed-paper');
    if(canvasPage!==seg.page){
      if(pageCanvas)pageCanvas.width=pageCanvas.height=0;
      const page=await pdf.getPage(seg.page);
      if(p.program==='amc8')scale=reader.amc8RasterScale(pages[seg.page-1],!permissions||permissions.includes(2048)?4:2,pageCount);
      const viewport=page.getViewport({scale});
      pageCanvas=document.createElement('canvas');pageCanvas.width=Math.ceil(viewport.width);pageCanvas.height=Math.ceil(viewport.height);
      await page.render({canvasContext:pageCanvas.getContext('2d',{willReadFrequently:true}),viewport,background:'rgb(255,255,255)'}).promise;
      canvasPage=seg.page;
    }
    // Regions are in PDF points. Keep margins, choice sizes and split gaps in
    // the same units regardless of the resolution of the source raster.
    const pad=Math.round(4*scale),x=Math.max(0,Math.floor(seg.left*scale)),y=Math.max(0,Math.floor(seg.top*scale));
    const width=Math.min(pageCanvas.width-x,Math.ceil((seg.right-seg.left)*scale)),height=Math.min(pageCanvas.height-y,Math.ceil((seg.bottom-seg.top)*scale));
    if(width<1||height<1)return null;const pixels=pageCanvas.getContext('2d').getImageData(x,y,width,height).data;let first=height,last=-1;
    for(let row=0;row<height;row++){let ink=0;for(let col=0;col<width;col+=2){const i=(row*width+col)*4;if(pixels[i+3]>64&&Math.min(pixels[i],pixels[i+1],pixels[i+2])<235){ink++;if(ink>=2)break;}}if(ink>=2){first=Math.min(first,row);last=row;}}
    if(last<first)return null;first=Math.max(0,first-pad);last=Math.min(height-1,last+pad);let left=width,right=0;
    for(let row=first;row<=last;row+=2)for(let col=0;col<width;col+=2){const i=(row*width+col)*4;if(pixels[i+3]>64&&Math.min(pixels[i],pixels[i+1],pixels[i+2])<235){left=Math.min(left,col);right=Math.max(right,col);}}
    left=Math.max(0,left-pad);right=Math.min(width-1,right+pad);if(fullWidth){left=Math.max(0,Math.min(left,Math.floor(region.columnLeft*scale-pad)));right=Math.min(width-1,Math.max(right,left+Math.floor(region.columnWidth*scale+2*pad)-1));}
    const image=document.createElement('canvas');image.width=right-left+1;image.height=last-first+1;
    try{
      image.getContext('2d').drawImage(pageCanvas,x+left,y+first,image.width,image.height,0,0,image.width,image.height);
      return {url:image.toDataURL('image/png'),width:image.width,height:image.height,scale,widthMm:fullWidth?180:Math.min(180,image.width/scale/region.columnWidth*180)};
    }finally{image.width=image.height=0;}
  }
  try{
  for(const region of regions){
   const segments=layout.worksheetSegments(region,pages,region===last);
   const points=segments.flatMap(seg=>pages[seg.page-1].items.filter(i=>i.top>=seg.top&&i.top<seg.bottom).map(i=>Object.assign({page:seg.page},i)));
   // Only a complete vertical A–E column is reflowed. Mathematical content
   // stays rasterised, preserving fractions, radicals and option diagrams.
   const letters=points.filter(i=>/^[A-E]$/.test(i.text.trim())&&i.x>=region.columnLeft-5&&i.x<region.columnLeft+region.columnWidth*.20);let options=[],sequence=[];
   for(const point of letters){if(point.text.trim()==='A')sequence=[point];else if(sequence.length&&point.text.trim()===String.fromCharCode(65+sequence.length))sequence.push(point);if(sequence.length===5){options=sequence;sequence=[];}}
   if(options.length&&Math.max(...options.map(o=>o.x))-Math.min(...options.map(o=>o.x))>4)options=[];
   if(options.length&&options.some((o,i)=>i&&(o.page<options[i-1].page||o.page===options[i-1].page&&o.top-options[i-1].top<15)))options=[];
   const pieces=[],choices=[],start=options[0];
   for(const original of segments){const seg=Object.assign({},original);if(start){if(seg.page>start.page)continue;if(seg.page===start.page)seg.bottom=Math.min(seg.bottom,layout.choiceTop(options,0));}const piece=await crop(seg,region,true);if(piece)pieces.push(piece);}
   for(let i=0;i<options.length;i++){const group=[],from=options[i],next=options[i+1];for(const original of segments){if(original.page<from.page||next&&original.page>next.page)continue;const seg=Object.assign({},original);if(seg.page===from.page)seg.top=Math.max(seg.top,layout.choiceTop(options,i));if(next&&seg.page===next.page)seg.bottom=Math.min(seg.bottom,layout.choiceTop(options,i+1));if(seg.bottom<=seg.top)continue;const piece=await crop(seg,region,false);if(piece)group.push(piece);}if(!group.length)throw Error('unmapped-questions');choices.push(group);}
   if(!pieces.length||options.length&&choices.length!==5)throw Error('unmapped-questions');
   items.push({number:region.number,pieces,choices,accessibleText:points.map(i=>i.text).join(' ')});
  }
  }finally{if(pageCanvas)pageCanvas.width=pageCanvas.height=0;}
  if(version!==token)throw Error('changed-paper');cache={key:key(),items};return items;
 }
 async function splitLargePiece(piece){
  if(piece.height/piece.width*180<=190)return [piece];
  const image=new Image();image.src=piece.url;await image.decode();const canvas=document.createElement('canvas');canvas.width=piece.width;canvas.height=piece.height;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data,parts=[];let start=0;
  const margin=Math.round(piece.scale*8),gap=Math.round(piece.scale*4);
  while((canvas.height-start)/canvas.width*180>190){const limit=Math.min(canvas.height-1,start+Math.floor(canvas.width*180/180));let cut=-1,run=0;
   for(let row=start+margin;row<=limit;row++){let ink=false;for(let col=0;col<canvas.width;col+=2){const i=(row*canvas.width+col)*4;if(pixels[i+3]>64&&Math.min(pixels[i],pixels[i+1],pixels[i+2])<235){ink=true;break;}}run=ink?0:run+1;if(run>=gap)cut=row-Math.floor(gap/2);}
   if(cut<=start+margin)break;const part=document.createElement('canvas');part.width=canvas.width;part.height=cut-start;part.getContext('2d').drawImage(canvas,0,start,part.width,part.height,0,0,part.width,part.height);parts.push({url:part.toDataURL('image/png'),width:part.width,height:part.height,widthMm:180});part.width=0;part.height=0;start=cut;
  }
  if(start){const part=document.createElement('canvas');part.width=canvas.width;part.height=canvas.height-start;part.getContext('2d').drawImage(canvas,0,start,part.width,part.height,0,0,part.width,part.height);parts.push({url:part.toDataURL('image/png'),width:part.width,height:part.height,widthMm:180});part.width=0;part.height=0;}canvas.width=0;canvas.height=0;return parts.length?parts:[piece];
 }
 function scoringNote(article,number,language=contentLanguage()){const p=identity(),format=window.GFIELDAMCOriginalPaperLibrary.formatFor(p.program,p.year,p.form),points=format.scoreAdjustment&&format.scoreAdjustment.pointsByQuestion[number];if(Number.isFinite(points))article.append(node('p','edited-score-note',language==='ko'?'공식 채점 정정: 답안과 관계없이 '+points+'점이 반영됩니다.':language==='zh-Hans'?'官方评分更正：无论是否作答，本题均计'+points+'分。':'Official scoring adjustment: '+points+' points regardless of the response.'));}
 const mathNamespace='http://www.w3.org/1998/Math/MathML';
 function mathNode(tree){
  if(typeof tree==='string')return document.createTextNode(tree);
  const [tag,attributes,...children]=tree;
  const element=document.createElementNS(mathNamespace,tag);
  for(const [name,value] of Object.entries(attributes))element.setAttribute(name,value);
  for(const child of children)element.append(mathNode(child));
  return element;
 }
 function appendPreparedMath(target,text,trees,language){
  if(!trees?.length){math(target,text,language);return;}
  let index=0;
  for(const part of layout.splitStemMath(text)){
   if(part.tex===undefined){math(target,part.text,language);continue;}
   const expression=document.createElementNS(mathNamespace,'math');
   if(part.display)expression.setAttribute('display','block');
   expression.append(mathNode(trees[index++]));
   target.append(expression);
  }
 }
 function worksheetPicture(source, alternateText, labels, choice = false) {
  const image = node('img', choice ? 'edited-choice-image' : 'edited-diagram');
  image.src = source;
  image.alt = alternateText;
  if (!labels) return image;

  const box = node('div', 'edited-labeled-diagram');
  const maxHeight = choice ? 32 : 42;
  box.style.width = 'min(100%, ' + labels.width + 'px, ' + (maxHeight * labels.width / labels.height) + 'mm)';
  image.alt += ' · ' + labels.labels.map(label => label.text).join(' · ');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + labels.width + ' ' + labels.height);
  svg.setAttribute('aria-hidden', 'true');
  for (const label of labels.labels) {
   const group = document.createElementNS(svg.namespaceURI, 'g');
   group.setAttribute('transform', 'translate(' + label.x + ' ' + label.y + ') rotate(' + (label.angle || 0) + ')');
   const background = document.createElementNS(svg.namespaceURI, 'rect');
   background.setAttribute('x', -label.width / 2);
   background.setAttribute('y', -label.height / 2);
   background.setAttribute('width', label.width);
   background.setAttribute('height', label.height);
   background.setAttribute('fill', label.background ?? 'white');
   const caption = document.createElementNS(svg.namespaceURI, 'text');
   caption.setAttribute('text-anchor', 'middle');
   caption.setAttribute('dominant-baseline', 'central');
   caption.setAttribute('font-size', label.fontSize ?? label.height * .7);
   caption.textContent = label.text;
   group.append(background, caption);
   svg.append(group);
  }
  box.append(image, svg);
  return box;
 }
 function textArticle(item,version,showSolutions,language=contentLanguage()){
  const article=node('article','edited-question');article.dataset.question=String(item.number);const meta=node('div','edited-question-meta');meta.append(node('span','',String(item.number).padStart(2,'0')),node('span','',language==='en'?'GFIELD Worksheet':language==='ko'?'지필드 학습용 편집본':'GFIELD 练习版'));article.append(meta);scoringNote(article,item.number,language);
  const stem=node('p','edited-text');appendPreparedMath(stem,version.stem,version.stemMath,language);article.append(stem);
  if(version.diagram){
   const description=language==='ko'?'문제의 그림':language==='en'?'Question diagram':'题目图形';
   article.append(worksheetPicture(version.diagram,description,version.diagramLabels));
  }
  if(version.choices){
   const choices=node('ol',version.choiceImages?'edited-choices edited-picture-choices':'edited-choices');
   version.choices.forEach((value,index)=>{
    const letter=String.fromCharCode(65+index),li=node('li'),source=version.choiceImages?.[index];
    if(source){
     const name=language==='ko'?'그림 보기 '+letter:language==='zh-Hans'?'图形选项 '+letter:'Option '+letter+' diagram';
     li.append(node('span','edited-choice-letter','('+letter+')'),
      worksheetPicture(source,value===letter?name:value,version.choiceImageLabels?.[index],true));
    }else appendPreparedMath(li,'('+letter+') '+value,version.choiceMath?.[index],language);
    choices.append(li);
   });
   article.append(choices);
  }
  if(showSolutions){
   if(item.answer!==null){const answer=node('p','edited-text');math(answer,(language==='ko'?'정답: ':language==='en'?'Answer: ':'答案：')+item.answer);article.append(answer);}
   const steps=node('ol','edited-solution-steps');version.steps.forEach(text=>{const li=node('li');math(li,text);steps.append(li);});article.append(steps);
  }
  return article;
 }
 function questionArticleFor(paper,number,language){
  if(isRunning()||!paper||[paper.program,paper.year,paper.form||''].join(':')!==key())return null;
  const local=pack();
  const item=local?.data.items[number-1];
  if(!item||item.number!==number||!local.readiness.languages.includes(language))return null;
  const article=textArticle(item,item.versions[language],false,language);
  article.lang=language;article.dataset.contentOriginal='';
  return article;
 }
 function sourceArticle(item){const article=node('article','edited-question');article.dataset.question=String(item.number);scoringNote(article,item.number);if(item.part>1)article.append(node('div','edited-question-meta',String(item.number).padStart(2,'0')+(language==='ko'?' · 계속':language==='zh-Hans'?' · 续':' · continued')));const transcript=node('p','visually-hidden',item.accessibleText||'');transcript.dataset.contentOriginal='';article.append(transcript);for(const piece of item.pieces){const image=node('img','edited-source-image');image.src=piece.url;image.alt=$('book-identity').textContent+' · '+item.number;image.style.width=(180*(item.scale||1))+'mm';article.append(image);}if(item.choices&&item.choices.length){const choices=node('div','edited-source-choices');for(const group of item.choices){const option=node('div','edited-source-choice');for(const piece of group){const image=node('img');image.src=piece.url;image.alt='';image.style.width=(piece.widthMm*(item.scale||1))+'mm';option.append(image);}choices.append(option);}article.append(choices);}return article;}
 function solutionArticle(item){
  const c=solutionCopy(),v=item.versions[contentLanguage()],article=node('article','edited-question edited-own-solution');article.dataset.question=String(item.number);const meta=node('div','edited-question-meta');meta.append(node('span','',String(item.number).padStart(2,'0')),node('span','',c.own));article.append(meta,node('h3','edited-solution-title',v.title));scoringNote(article,item.number);
  const answer=node('p','edited-text edited-solution-answer');math(answer,item.answer===null?c.result+': '+item.result:c.answer+': '+item.answer+(String(item.answer)===item.result?'':' · '+item.result));article.append(answer);const steps=node('ol','edited-solution-steps');v.steps.forEach(text=>{const li=node('li');math(li,text);steps.append(li);});article.append(steps);
  if(v.grid){const table=node('table','edited-solution-grid');table.append(node('caption','',c.grid));for(const row of v.grid){const tr=node('tr');for(const letter of row){const td=node('td','',letter);td.dataset.tile=letter;tr.append(td);}table.append(tr);}article.append(table);}
  const paper=identity();
  if(!isRunning()){
    const lang=contentLanguage(),label=paper.program==='amc8'&&paper.year===2023
      ? {ko:'그림 판서 풀이',en:'Worked diagram','zh-Hans':'图解步骤'}
      : {ko:'단계별로 보기',en:'View steps','zh-Hans':'逐步查看'};
    const a=node('a','edited-animation-link',label[lang]);
    a.dataset.readingLocale=lang;a.dataset.contentOriginal='';
    const query=new URLSearchParams({program:paper.program,year:paper.year,board:'review',number:item.number,locale:lang,explain:1});
    if(paper.form)query.set('form',paper.form);
    a.href='./prototypes/study-desk.html?'+query;meta.lastElementChild.replaceWith(a);
  }
  if(v.check){const check=node('p','edited-solution-check');math(check,c.check+': '+v.check);article.append(check);}
  return article;
 }
 function sheet(index,total){const language=contentLanguage(),c=language==='ko'?{title:'문제지',name:'이름',group:'반 ______  날짜 __________',score:['정답','오답','미응답'],time:'분',work:'풀이',solution:'해설지',source:'원문·저작권'}:language==='zh-Hans'?{title:'试题',name:'姓名',group:'班级 ______  日期 __________',score:['答对','答错','未作答'],time:'分钟',work:'解题过程',solution:'详细解答',source:'原题与版权'}:{title:'Question paper',name:'Name',group:'Class ______  Date __________',score:['Correct','Wrong','Blank'],time:'min',work:'Working',solution:'Worked solutions',source:'Original content and copyright'};const p=identity(),format=window.GFIELDAMCOriginalPaperLibrary.formatFor(p.program,p.year,p.form),section=node('section','edited-sheet');section.lang=language;const header=node('header','edited-sheet-header'),paperTitle=contentPaperTitle(p,language);const table=node('table','edited-scoring');table.setAttribute('aria-label',language==='ko'?'채점 기준':language==='zh-Hans'?'评分规则':'Scoring');const labels=node('tr'),values=node('tr');['correct','wrong','blank'].forEach((key,i)=>{labels.append(node('th','',c.score[i]));values.append(node('td','',format.scoring&&Number.isFinite(format.scoring[key])?String(format.scoring[key]):'—'));});if(format.scoring&&format.scoring.base){labels.prepend(node('th','',language==='ko'?'기본점수':language==='zh-Hans'?'基础分':'Base'));values.prepend(node('td','',String(format.scoring.base)));}table.append(labels,values);header.append(node('span','edited-brand','GFIELD MATH'),table,node('h2','',paperTitle+' · '+(kind==='solutions'?c.solution:c.title)));const meta=node('div','edited-sheet-meta');meta.append(node('span','',c.name+' ____________________'),node('span','',c.group),node('span','',format.durationMinutes+' '+c.time));header.append(meta);const body=node('div','edited-sheet-items'),footer=node('footer','edited-sheet-footer');footer.append(node('div','',kind==='solutions'&&solutionPacks.has(key())?solutionCopy().footer:c.source+': Mathematical Association of America · LIVE by Po-Shen Loh'));const line=node('div');line.append(node('span','',paperTitle),node('span','',(index+1)+' / '+total));footer.append(line);section.append(header,body,footer);section.dataset.workLabel=c.work;return section;}
 async function render(){
  if(mode!=='edited')return;delete host.dataset.worksheetReady;if(printFrame){printFrame.remove();printFrame=null;}const version=++token;let measurement;delete host.dataset.editionError;busy=true;refresh();$('edited-paper-status').textContent=ui().loading;$('edited-paper-pages').replaceChildren();
  try{
   if(kind==='solutions'&&(!canSolve()||isRunning()))kind='questions';const local=pack(),own=kind==='solutions'&&solutionPacks.get(key()),useOwn=own&&own.readiness.languages.includes(contentLanguage()),useText=local&&local.readiness.languages.includes(contentLanguage());
   const originals=useOwn?own.data.items.map(item=>({number:item.number,article:solutionArticle(item)})):useText?local.data.items.map(item=>({number:item.number,article:textArticle(item,item.versions[contentLanguage()],kind==='solutions')})):(await croppedItems(version)).map(item=>Object.assign({},item,{article:sourceArticle(item)}));
   if(version!==token)return;
   // Measure actual text/images at physical A4 width before pagination. No
   // clipping, tiny-font fallback, or invisible overflowing solutions.
   measurement=node('div','edited-measurement');measurement.lang=contentLanguage();measurement.dataset.contentOriginal='';measurement.setAttribute('aria-hidden','true');measurement.style.cssText='position:absolute;left:-10000px;top:0;width:180mm;visibility:hidden';document.body.append(measurement);
   const items=[];
   async function measure(item){measurement.append(item.article);for(const img of item.article.querySelectorAll('img'))await img.decode();await document.fonts.ready;item.heightMm=item.article.getBoundingClientRect().height*25.4/96;item.article.remove();}
   for(const original of originals){await measure(original);let parts=[original];
    if(original.heightMm>195&&original.pieces){
     const pieces=[];
     for(const piece of original.pieces)pieces.push(...await splitLargePiece(piece));
     parts=pieces.map((piece,i)=>Object.assign({},original,{pieces:[piece],choices:[],part:i+1,article:null,minWorkMm:16}));
     if(original.choices?.length){
      const options=Object.assign({},original,{pieces:[],part:parts.length+1,article:null,minWorkMm:16});
      options.article=sourceArticle(options);await measure(options);
      if(options.heightMm<=195||options.choices.length===1)parts.push(options);
      else options.choices.forEach(function(choice){
       parts.push(Object.assign({},options,{choices:[choice],part:parts.length+1,article:null}));
      });
     }
    }
    for(const item of parts){if(!item.article){item.article=sourceArticle(item);await measure(item);}if(item.heightMm>195&&item.pieces){item.scale=Math.max(.875,Math.min(1,(190-12)/Math.max(1,item.heightMm-12)));item.article=sourceArticle(item);await measure(item);}items.push(item);}
   }
   measurement.remove();if(version!==token)return;
   host.dataset.editionItemHeights=items.map(i=>Math.round(i.heightMm)).join(',');const groups=layout.paginate(items,density,kind),fragment=document.createDocumentFragment();groups.forEach((group,i)=>{const wrapper=node('div','edited-sheet-wrap'),page=sheet(i,groups.length),body=page.querySelector('.edited-sheet-items');group.forEach(item=>{const article=item.article;article.style.flex='1 0 auto';if(kind==='questions'){const work=node('div','edited-workspace');work.style.minHeight=(item.minWorkMm|| (density===2?28:22))+'mm';work.append(node('span','',page.dataset.workLabel));article.append(work);}body.append(article);});wrapper.append(page);fragment.append(wrapper);});$('edited-paper-pages').append(fragment);fit();
   $('edited-paper-status').textContent=useOwn?solutionCopy().notice:useText&&!local.published?ui().local+' · '+(kind==='solutions'?ui().solutions:ui().questions):ui().ready;
   if(kind==='questions'){
    reader.showWorksheet();
    host.dataset.worksheetReady='true';
   }
   document.dispatchEvent(new CustomEvent('gfield:paper-edition-ready',{detail:{paper:key(),language:contentLanguage(),kind,perPage:density,pages:groups.length,questions:new Set(items.map(i=>i.number)).size}}));
  }catch(error){if(version===token)host.dataset.editionError=error.message;if(version===token)$('edited-paper-status').textContent=error.message==='question-too-tall'?ui().tooTall:ui().mapError;}
  finally{if(measurement)measurement.remove();if(version===token){busy=false;refresh();}}
 }
 function choose(next){token++;busy=false;delete host.dataset.worksheetReady;mode=next;if(mode==='edited'){language=editedLanguage();kind='questions';}if(mode==='original'){language=reader.currentLanguage();kind='questions';}refresh();if(next==='edited')render();else{reader.refreshView();fit();}document.dispatchEvent(new Event('gfield:paper-edition-language'));}
 function selectLanguage(next){const local=pack();if(next==='en'){if(kind==='solutions')solutionLanguage=next;language='en';lastEditedLanguage='en';if(mode==='edited')render();else reader.selectLanguage('en');refresh();return true;}if(!local||!local.readiness.languages.includes(next)||isRunning())return false;if(kind==='solutions')solutionLanguage=next;language=next;lastEditedLanguage=next;mode='edited';if(kind==='solutions'&&!canSolve())kind='questions';refresh();render();document.dispatchEvent(new Event('gfield:paper-edition-language'));return true;}
 function registerPack(data,published){const p=identity(),readiness=layout.validatePack(data,p,window.GFIELDAMCOriginalAnswerKeyReference);if(packs.size>=5&&!packs.has(key()))packs.delete(packs.keys().next().value);packs.set(key(),{data,readiness,published});window.GFIELDPaperLanguages.registerLocal(p,readiness.languages);refresh();document.dispatchEvent(new Event('gfield:paper-edition-language'));return readiness;}
 function restoreRunningWorksheet(readiness){
  if(!isRunning()||mode!=='original')return;
  const saved=window.GFIELDOriginalPaperExam.worksheetLanguage();
  if(!readiness.languages.includes(saved))return;
  language=lastEditedLanguage=saved;mode='edited';kind='questions';render();
  document.dispatchEvent(new Event('gfield:paper-edition-language'));
 }
 function register(data){const readiness=registerPack(data,false);restoreRunningWorksheet(readiness);return readiness;}
 async function print(){if(busy||!$('edited-paper-pages').children.length)return;const current=token;busy=true;refresh();$('edited-paper-status').textContent=ui().printWait;try{if(printFrame)printFrame.remove();const frame=node('iframe','edited-paper-print-frame');printFrame=frame;frame.title=ui().print;frame.setAttribute('aria-hidden','true');document.body.append(frame);const doc=frame.contentDocument;doc.open();doc.write('<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}</style></head><body></body></html>');doc.close();doc.title=contentPaperTitle()+' · '+(kind==='solutions'?solutionCopy().own:ui().edited);const css=doc.createElement('link');css.rel='stylesheet';css.href=stylesheet;const loaded=new Promise((resolve,reject)=>{css.onload=resolve;css.onerror=reject;});doc.head.append(css);await loaded;
   doc.documentElement.lang=contentLanguage();$('edited-paper-pages').querySelectorAll('.edited-sheet').forEach(page=>{const clone=page.cloneNode(true);clone.style.transform='none';clone.querySelectorAll('.edited-animation-link').forEach(a=>a.replaceWith(doc.createTextNode(solutionCopy().own)));doc.body.append(clone);});await Promise.all(Array.from(doc.images).map(img=>img.decode()));await doc.fonts.ready;if(current!==token||!frame.isConnected)return;
   const sheets=Array.from(doc.querySelectorAll('.edited-sheet'));if(sheets.some(page=>page.querySelector('.edited-sheet-items').scrollHeight>page.querySelector('.edited-sheet-items').clientHeight+2))throw Error('overflow');frame.dataset.paper=key();frame.dataset.pages=String(sheets.length);frame.dataset.kind=kind;document.dispatchEvent(new CustomEvent('gfield:paper-edition-print-ready',{detail:{paper:key(),pages:sheets.length,language:contentLanguage(),kind}}));$('edited-paper-status').textContent=ui().printReady;frame.contentWindow.focus();frame.contentWindow.print();
  }catch(_){$('edited-paper-status').textContent=ui().printError;}finally{if(current===token){busy=false;refresh();}}}
 $('edited-zoom').addEventListener('click',()=>{actualSize=!actualSize;fit();refresh();});
 $('edition-solutions').addEventListener('click',()=>{if(isRunning()||!solutionPacks.has(key())||!canSolve())return;mode='edited';kind='solutions';render();});
 $('edition-original').addEventListener('click',()=>choose('original'));$('edition-edited').addEventListener('click',()=>choose('edited'));
 document.querySelectorAll('[data-solution-language]').forEach(button=>button.addEventListener('click',()=>{const own=solutionPacks.get(key());if(kind!=='solutions'||isRunning()||!own||!own.readiness.languages.includes(button.dataset.solutionLanguage))return;solutionLanguage=button.dataset.solutionLanguage;render();}));
 document.querySelectorAll('[data-edited-density]').forEach(b=>b.addEventListener('click',()=>{density=Number(b.dataset.editedDensity);render();}));$('edited-questions').addEventListener('click',()=>{kind='questions';render();});$('edited-solutions').addEventListener('click',()=>{if(canSolve()&&!isRunning()){kind='solutions';render();}});$('edited-print').addEventListener('click',print);
 $('edited-import-file').addEventListener('change',async event=>{const file=event.target.files&&event.target.files[0];if(!file)return;const source=key();try{if(file.size>16000000)throw Error('large-file');const data=JSON.parse(await file.text());if(source!==key()||isRunning())throw Error('changed-paper');const ready=register(data);$('edited-import-status').textContent=ui().imported;selectLanguage(ready.languages.includes('ko')?'ko':ready.languages[0]);}catch(_){$('edited-import-status').textContent=ui().importError;}finally{event.target.value='';}});
 function registerSolutions(data){const readiness=layout.validateSolutions(data,identity(),window.GFIELDAMCOriginalAnswerKeyReference);if(solutionPacks.size>=5&&!solutionPacks.has(key()))solutionPacks.delete(solutionPacks.keys().next().value);solutionPacks.set(key(),{data,readiness});solutionLanguage=packLocale(readiness);refresh();return readiness;}
 function loadAimeSolutions(paper){
  if(paper.program!=='aime'||solutionPacks.has(key()))return;
  const data=window.GFIELDPaperReviewStudy?.solutionPackFor(paper);
  if(!data)return;
  try{registerSolutions(data);}catch(_){/* Require the complete paper and verified key before exposing the print view. */}
 }
 function showApprovedQuestions(){
  if(isRunning()){
   restoreRunningWorksheet(pack().readiness);
   return;
  }
  const requested=new URLSearchParams(location.search).get('paperLanguage');
  if(requested==='ko'||requested==='zh-Hans'){
   if(selectLanguage(requested))return;
  }
  if(mode==='edited'&&kind==='questions'){
   language=editedLanguage();render();
   document.dispatchEvent(new Event('gfield:paper-edition-language'));
  }
 }
 async function loadApproved(){
  const catalog=window.GFIELDPublicPaperEditions,p=identity(),source=key();
  if(!catalog)return;
  loadAimeSolutions(p);
  const jobs=[
   {entry:catalog.entryFor(p.program,p.year,p.form),store:packs,install(data){registerPack(data,true);showApprovedQuestions();}},
   {entry:catalog.solutionEntryFor?.(p.program,p.year,p.form),store:solutionPacks,install:registerSolutions}
  ];
  await Promise.all(jobs.map(async({entry,store,install})=>{
   if(!entry)return;
   if(store===packs&&store.get(source)?.published){showApprovedQuestions();return;}
   if(store===solutionPacks&&store.has(source))return;
   try{
    const response=await fetch(entry.url,{credentials:'same-origin'});
    if(!response.ok)throw Error('unavailable-manuscript');
    const text=await response.text();
    if(text.length>16000000||source!==key()||(store===packs&&store.has(source)))return;
    install(JSON.parse(text));
   }catch(_){/* Incomplete material stays unavailable. */}
  }));
  if(source===key()&&new URLSearchParams(location.search).get('view')==='solutions'&&canSolve()&&!isRunning()){
   mode='edited';kind='solutions';refresh();render();
  }
 }
 function sync(){if(sourceKey!==key()){sourceKey=key();token++;cache=null;busy=false;delete host.dataset.worksheetReady;mode='original';language=reader.currentLanguage();lastEditedLanguage=new URLSearchParams(location.search).get('paperLanguage')==='en'?'en':null;const saved=solutionPacks.get(key());solutionLanguage=saved?packLocale(saved.readiness):null;kind='questions';$('edited-paper-pages').replaceChildren();$('edited-paper-status').textContent='';if(printFrame){printFrame.remove();printFrame=null;}loadApproved();}refresh();}
 document.addEventListener('gfield:paper-marks-ready',sync);document.addEventListener('gfield:paper-study-result',refresh);
 new MutationObserver(()=>{if(isRunning()&&kind==='solutions'){kind='questions';render();}refresh();}).observe(document.body,{attributes:true,attributeFilter:['class']});
 new MutationObserver(refresh).observe(host,{attributes:true,attributeFilter:['data-render-state']});let locale=document.documentElement.lang;new MutationObserver(()=>{if(locale!==document.documentElement.lang){locale=document.documentElement.lang;refresh();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fit,120);});
 window.GFIELDPaperEditions=Object.freeze({currentLanguage:()=>mode==='edited'?language:reader.currentLanguage(),selectLanguage,register,registerSolutions,questionArticleFor,mode:()=>mode});sync();
})();
