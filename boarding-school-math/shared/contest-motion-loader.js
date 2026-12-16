(() => {
  'use strict';
  // Verified scene registries are loaded per paper, on demand, from the same origin.
  const motionBase=['motion-ink.js','motion-handwriting.js?v=20261204-28','study-process-player.js?v=20261204-2','ink-2023-core.js?v=20261204-1','motion-authored-steps.js?v=20261211-1'];
  const amc8Files={2018:['motion-2018.js'],2019:['motion-2019.js?v=20261204-4'],2020:['motion-2020.js?v=20261204-3'],2022:['motion-2022.js'],2023:['motion-2023-first.js','motion-2023-geometry.js?v=20261204-34','motion-2023-middle.js?v=20261204-33','motion-2023-last.js?v=20261204-35','ink-2023-core.js?v=20261204-1',...[1,2,3,4,5,6,7,8].map(i=>'ink-2023-set'+i+'.js?v=20261204-1')]};
  // ANNUAL_INK_YEARS: the assembler appends each newly activated year to this single list.
  const annualInkYears=[2024,2025,2026,2022,2020,2019,2018];
  for(const year of annualInkYears)amc8Files[year]=['ink-2023-core.js?v=20261204-1','ink-annual.js?v=20261204-4','ink-amc8-'+year+'.js?v='+(year===2024?'20261218-3':'20261204-1')];
  const formVersions=Object.fromEntries('amc10-2019-a:25 amc12-2019-a:25 amc10-2019-b:26 amc12-2019-b:27 amc10-2020-a:23 amc12-2020-a:23 amc10-2020-b:24 amc12-2020-b:24 amc10-2021-a:33 amc12-2021-a:21 amc10-2021-b:23 amc12-2021-b:23 amc10-2021-c:19 amc12-2021-c:19 amc10-2021-d:20 amc12-2021-d:21 amc10-2022-a:1 amc10-2022-b:18 amc12-2022-a:12 amc12-2022-b:18 amc10-2023-a:13 amc10-2023-b:15 amc12-2023-a:14 amc12-2023-b:17 amc10-2024-a:2 amc10-2024-b:11 amc12-2024-a:2 amc12-2024-b:11 amc10-2025-a:28 amc12-2025-a:30 amc10-2025-b:29 amc12-2025-b:31 amc10-2026-a:36 amc12-2026-a:32 amc10-2026-b:37 amc12-2026-b:33'.split(' ').map(s=>s.split(':')));
  const base = document.currentScript.src;
  const scriptLoads = new Map();
  const paperLoads = new Map();
  let coreLoad;
  function loadScript(file) {
    const url = new URL('../prototypes/' + file, base).href;
    if (!scriptLoads.has(url)) {
      const promise = new Promise(resolve => {
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => resolve();
        script.onerror = () => {
          script.remove();
          scriptLoads.delete(url);
          resolve();
        };
        document.head.append(script);
      });
      scriptLoads.set(url,promise);
    }
    return scriptLoads.get(url);
  }
  async function loadAll(files) {
    for (const file of files) await loadScript(file);
  }

  const paperKey=p=>[p.program,p.year,p.form].join(':');
  function motionFiles(p){
    if(p.program==='aime'){
      if(p.year===2019&&p.form==='I')return ['motion-aime-2019-i.js?v=20261211-1'];
      if(p.year===2019&&p.form==='II')return ['motion-aime-2019-ii.js?v=20261211-1'];
      if(p.year===2020&&p.form==='I')return ['motion-aime-2020-i.js?v=20261211-1'];
      if(p.year===2020&&p.form==='II')return ['motion-aime-2020-ii.js?v=20261212-1'];
      if(p.year===2021&&p.form==='I')return ['motion-aime-2021-i.js?v=20261211-1'];
      if(p.year===2021&&p.form==='II')return ['motion-aime-2021-ii.js?v=20261211-1'];
      if(p.year===2022&&p.form==='I')return ['motion-aime-2022-i.js?v=20261211-1'];
      if(p.year===2022&&p.form==='II')return ['motion-aime-2022-ii.js?v=20261212-1'];
      if(p.year===2023&&p.form==='I')return ['motion-aime-2023-i.js?v=20261211-1'];
      if(p.year===2023&&p.form==='II')return ['motion-aime-2023-ii.js?v=20261211-1'];
      if(p.year===2024)return [p.form==='I'?'motion-aime-2024-i.js?v=20261211-1':'motion-aime-2024-ii.js?v=20261211-1'];
      if(p.year===2025)return [p.form==='I'?'motion-aime-2025-i.js?v=20261211-1':'motion-aime-2025-ii.js?v=20261211-1'];
      if(p.year!==2026)return [];
      return [p.form==='I'?'motion-aime-2026-i.js?v=20261211-1':'motion-aime-2026-ii.js?v=20261211-6'];
    }
    if(p.program==='amc8'&&!p.form)return amc8Files[p.year]||[];
    const form=String(p.form||'').toLowerCase();
    const suffix=p.year+'-'+form;
    const key=p.program+'-'+suffix;
    const fileFor=id=>'motion-'+id+'.js'+(formVersions[id]?'?v=20261204-'+formVersions[id]:'');
    if(!Object.hasOwn(formVersions,key))return [];
    // Shared artwork uses the same script order as the standalone study desk.
    const amc12First=suffix==='2024-a';
    if(amc12First)return [fileFor('amc12-'+suffix),fileFor('amc10-'+suffix)];
    if(p.program==='amc12')return [fileFor('amc10-'+suffix),fileFor(key)];
    return [fileFor(key)];
  }
  function ready(paper) {
    return paperLoads.get(paperKey(paper)) === true;
  }
  function ensure(paper) {
    const key = paperKey(paper);
    const old = paperLoads.get(key);
    if (old) return old === true ? Promise.resolve() : old;
    coreLoad ||= loadAll(motionBase);
    const promise = coreLoad.then(() => loadAll(motionFiles(paper))).then(() => {
      paperLoads.set(key, true);
    });
    paperLoads.set(key, promise);
    return promise;
  }
  window.GFIELDContestMotionLoader = Object.freeze({ensure, ready});
})();
