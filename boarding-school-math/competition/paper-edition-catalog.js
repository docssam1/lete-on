(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.GFIELDPublicPaperEditions=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 // Full, reviewed manuscript files go here. Empty means genuinely pending;
 // QA fixtures and automatically translated source text are never published.
 const entries=Object.freeze([]);
 const checkedSolution=(program,year,form='')=>({
  program,year,form,
  url:'./competition/paper-solutions/'+program+'-'+year+(form?'-'+form.toLowerCase():'')+'.json',
  status:'approved',
  review:{identity:true,answerParity:true,mathematics:true,terminology:true,originalWriting:true}
 });
 const solutionEntries=Object.freeze([
  ...[2018,2019,2020,2022,2023,2024,2025,2026].map(year=>checkedSolution('amc8',year)),
  checkedSolution('amc10',2019,'A'),
  checkedSolution('amc10',2019,'B'),
  checkedSolution('amc10',2020,'A'),
  checkedSolution('amc10',2020,'B'),
  checkedSolution('amc10',2021,'A'),
  checkedSolution('amc10',2021,'B'),
  checkedSolution('amc10',2021,'C'),
  checkedSolution('amc10',2021,'D'),
  checkedSolution('amc10',2022,'A'),
  checkedSolution('amc10',2022,'B'),
  checkedSolution('amc10',2023,'A'),
  checkedSolution('amc10',2023,'B'),
  checkedSolution('amc10',2024,'A'),
  checkedSolution('amc10',2024,'B'),
  checkedSolution('amc10',2025,'A'),
  checkedSolution('amc10',2025,'B'),
  checkedSolution('amc10',2026,'A'),
  checkedSolution('amc10',2026,'B'),
  checkedSolution('amc12',2019,'A'),
  checkedSolution('amc12',2019,'B'),
  checkedSolution('amc12',2020,'A'),
  checkedSolution('amc12',2020,'B'),
  checkedSolution('amc12',2021,'A'),
  checkedSolution('amc12',2021,'B'),
  checkedSolution('amc12',2021,'C'),
  checkedSolution('amc12',2021,'D'),
  checkedSolution('amc12',2022,'A'),
  checkedSolution('amc12',2022,'B'),
  checkedSolution('amc12',2023,'A'),
  checkedSolution('amc12',2023,'B'),
  checkedSolution('amc12',2024,'A'),
  checkedSolution('amc12',2024,'B'),
  checkedSolution('amc12',2025,'A'),
  checkedSolution('amc12',2025,'B'),
  checkedSolution('amc12',2026,'A'),
  checkedSolution('amc12',2026,'B')
 ]);
 const checks=['sourceConditions','numbersAndChoices','diagrams','answerParity','curriculumTerminology','publicationRights'];
 function entryFor(program,year,form){const row=entries.find(r=>r.program===program&&r.year===Number(year)&&r.form===String(form||''));return row&&row.status==='approved'&&checks.every(c=>row.review&&row.review[c]===true)&&/^\.\/competition\/paper-editions\/[a-z0-9-]+\.json$/.test(row.url)?row:null;}
 function solutionEntryFor(program,year,form){const row=solutionEntries.find(r=>r.program===program&&r.year===Number(year)&&r.form===String(form||''));return row&&row.status==='approved'&&['identity','answerParity','mathematics','terminology','originalWriting'].every(c=>row.review&&row.review[c]===true)&&/^\.\/competition\/paper-solutions\/[a-z0-9-]+\.json$/.test(row.url)?row:null;}
 return Object.freeze({entries,entryFor,solutionEntries,solutionEntryFor});
});
