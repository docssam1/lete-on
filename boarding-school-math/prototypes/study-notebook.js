// Free-text study notes for this browser. Kept separate from exam sessions, grading and self-check marks.
(function (root) {
  'use strict';
  const prefix = 'gfield-study-notebook:v1:';
  const clean = () => Object.create(null);
  const limit = 4000;
  const validNote = text => typeof text === 'string' && text.length <= limit && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text);
  function identity(p) {
    if (!p || typeof p !== 'object' || typeof p.program !== 'string') return null;
    const program = p.program.toLowerCase();
    if (!['amc8','amc10','amc12','aime'].includes(program)) return null;
    const y = p.year;
    if ((typeof y !== 'string' && typeof y !== 'number') || !/^\d{4}$/.test(String(y)) || Number(y)<1900 || Number(y)>2199) return null;
    const f = p.form == null ? '' : p.form;
    if(typeof f !== 'string') return null;
    const form = f.toUpperCase(), forms = program === 'aime' ? ['I','II'] : program === 'amc8' ? [''] : ['A','B','C','D'];
    return forms.includes(form) ? {key:prefix+program+':'+y+':'+form,max:program==='aime'?15:25} : null;
  }
  const validNo = (n, max) => (typeof n==='number'||typeof n==='string') && /^[1-9]\d?$/.test(String(n)) && Number(n)<=max;
  function read(id) {
    const text = root.localStorage.getItem(id.key);
    if (text === null) return clean();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw Error('Invalid notebook');
    const out=clean();
    for(const [n,value] of Object.entries(parsed)) {
      if(!validNo(n,id.max) || !value || typeof value !== 'object' || !validNote(value.note) || typeof value.practice !== 'boolean' || !Number.isSafeInteger(value.addedAt) || value.addedAt<=0) throw Error('Invalid notebook entry');
      out[n]={note:value.note,practice:value.practice,addedAt:value.addedAt};
    }
    return out;
  }
  function entries(p) { const id=identity(p); try { return id ? read(id) : clean(); } catch {return clean();} }
  function get(p,n) {const id=identity(p); return id&&validNo(n,id.max)?entries(p)[n]||null:null;}
  function savedQuestions(papers) {
    const result=[];
    if(!Array.isArray(papers))return result;
    for(const paper of papers) {
      const id=identity(paper);
      const forms=paper?.program==='amc8'?['']:paper?.program==='aime'?['I','II']:['A','B','C','D'];
      if(!id || paper.program!==paper.program.toLowerCase() || typeof paper.year!=='number' || !Number.isInteger(paper.year)
          || typeof paper.form!=='string' || !forms.includes(paper.form))continue;
      try {
        for(const [number,value] of Object.entries(read(id))) {
          result.push({program:paper.program,year:paper.year,form:paper.form,number:Number(number),addedAt:value.addedAt});
        }
      }catch { /* An invalid paper notebook is not a supported saved entry. */ }
    }
    return result;
  }
  function change(p,n,update) {
    const id=identity(p);
    if(!id || !validNo(n,id.max))return false;
    try {
      const rows=read(id);
      if(!update(rows,String(n)))return false;
      if(Object.keys(rows).length) root.localStorage.setItem(id.key,JSON.stringify(rows)); else root.localStorage.removeItem(id.key);
      return true;
    }catch {return false;}
  }
  function add(p,n){return change(p,n,(rows,k)=>{if(!rows[k])rows[k]={note:'',practice:false,addedAt:Date.now()};return true;});}
  function remove(p,n){return change(p,n,(rows,k)=>{delete rows[k];return true;});}
  function write(p,n,text){if(!validNote(text))return false;return change(p,n,(rows,k)=>{if(!rows[k])return false;rows[k].note=text;return true;});}
  function markPractice(p,n,correct){if(typeof correct!=='boolean')return false;return change(p,n,(rows,k)=>{if(!rows[k])return false;rows[k].practice=correct;return true;});}
  const practiceKey = (n, version) => version ? n + ':' + version : String(n);
  const progressKey = id => 'gfield-reviewed-practice-v1:' + id.key.slice(prefix.length);
  const practiceEvent = 'gfield:reviewed-practice-change';
  function isPracticeChange(p,event) {
    const id=identity(p);
    if(!id || !event)return false;
    if(event.type===practiceEvent)return event.detail?.key===progressKey(id);
    return event.type==='storage' && event.storageArea===root.localStorage
      && (event.key===null || event.key===id.key || event.key===progressKey(id));
  }
  function isNotebookChange(event) {
    if(!event || event.type!=='storage' || event.storageArea!==root.localStorage)return false;
    return event.key===null || typeof event.key==='string' && event.key.startsWith(prefix);
  }
  function practiceResults(p) {
    const id=identity(p);
    if(!id)return clean();
    try {
      const entries=JSON.parse(root.localStorage.getItem(progressKey(id)));
      const result=clean();
      if(entries && typeof entries==='object' && !Array.isArray(entries)){
        for(const [key,value] of Object.entries(entries)){
          if(value===true && /^[1-9]\d?(?::[a-z0-9-]{1,48})?$/.test(key) && validNo(key.split(':')[0],id.max))result[key]=true;
        }
      }
      return result;
    }catch{return clean();}
  }
  function recordPractice(p,n,version){
    const id=identity(p);
    if(!id || !validNo(n,id.max))return false;
    if(version!=null && (typeof version!=='string' || !/^[a-z0-9-]{1,48}$/.test(version)))return false;
    try {
      const records=practiceResults(p);
      records[practiceKey(n,version)]=true;
      root.localStorage.setItem(progressKey(id),JSON.stringify(records));
    }catch{return false;}
    if(typeof root.CustomEvent==='function' && typeof root.dispatchEvent==='function'){
      root.dispatchEvent(new root.CustomEvent(practiceEvent,{detail:{key:progressKey(id)}}));
    }
    return true;
  }
  function practiced(p,n,version){return practiceResults(p)[practiceKey(n,version)]===true;}
  root.GFIELDStudyNotebook=Object.freeze({entries,get,savedQuestions,add,remove,write,markPractice,practiceKey,practiceResults,recordPractice,practiced,isPracticeChange,isNotebookChange});
})(typeof window==='undefined'?globalThis:window);
