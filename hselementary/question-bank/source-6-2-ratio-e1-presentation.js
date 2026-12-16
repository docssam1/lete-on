(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e1-contracts.js"),require("./source-6-2-ratio-e1-figures.js"));else root.HSE_SOURCE_GRADE6_RATIO_E1_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_RATIO_E1_CONTRACTS,root.HSE_SOURCE_GRADE6_RATIO_E1_FIGURES);})(typeof window!=="undefined"?window:globalThis,function(contracts,figures){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 const context=(q,role,body)=>`<div class="ratio-e1-${role}" data-ratio-e1-owner="${role}" data-source-item-id="${q.sourceItemId}" data-variant="${q.variant}" data-level="${q.level}">${body}</div>`;
 function problemHtml(q){
  if(q.kind==="exploration"){const n=q.model.givens.ratios.length,ps=q.promptParts,tag=(p,c)=>`<p${c?` class="${c}"`:""}>${escape(p)}</p>`;
   return context(q,"problem",ps.slice(0,2).map(p=>tag(p)).join("")+`<div class="ratio-e1-expression-grid">${ps.slice(2,2+n).map(p=>tag(p,"ratio-e1-expression")).join("")}</div>`+ps.slice(2+n).map(p=>tag(p)).join("")+figures.render(q,"problem"));}
  return context(q,"problem",q.promptParts.map(p=>`<p>${escape(p)}</p>`).join("")+figures.render(q,"problem"));}
 function answerHtml(q){return context(q,"teacher",q.model.figures.length?figures.render(q,"teacher"):q.solutionSteps.map(s=>`<p>${escape(s)}</p>`).join(""));}
 function render(id,variant,level){const q=contracts.generate(id,variant,level);return Object.freeze({...q,prompt:problemHtml(q),answerVisual:answerHtml(q),answer:q.answerText,solution:q.model.figures.length?q.solutionSteps.join(" "):q.solutionSummary,answerKeyVisual:q.model.figures.length>0});}
 return Object.freeze({render,problemHtml,answerHtml,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});
