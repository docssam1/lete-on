(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const contracts = window.HSE_SOURCE_GRADE6_STACK_OPERATION_QUESTION_CONTRACTS;
  const names = {top:"위",front:"앞",right:"오른쪽",back:"뒤",left:"왼쪽"};
  const definitions = Object.freeze([
    {sourceItemId:"6-2-u3-e1-example-2",key:"sourceGrade6SecondSpaceE1StackRemovalLabels"},
    {sourceItemId:"6-2-u3-e1-mission-5",key:"sourceGrade6SecondSpaceE1StackAddViews"},
    {sourceItemId:"6-2-u3-e1-mission-6",key:"sourceGrade6SecondSpaceE1StackRemoveBlackViews"}
  ].map(Object.freeze));
  if (!api || !contracts) throw new Error("쌓기나무 연산과 문제 조건을 먼저 불러와야 합니다.");
  const F = window.HSE62_SOLID_FIGURES;
  if (!F) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const label = {top:"위",front:"앞",right:"옆",back:"뒤",left:"왼쪽"};
  const ask = (keys, level) => keys.map(k => k === "right" && level === 2 ? "옆(오른쪽)" : label[k]).join(", ");
  function spec(values, key, minCols, minRows) {
    const top = key === "top", cols = Math.max(minCols, top ? values[0].length : values.length);
    const rows = top ? Math.max(minRows, values.length) : Math.max(minRows, Math.max(...values));
    return {cols, rows, filled: top ? F.topFilled(values) : F.frontFilled(values, rows)};
  }
  // 위·앞·옆 등 칸 묶음. id별로 원본 모양(꼬리표 배지·점선 상자)을 따른다.
  // items: [{k:"top"|"front"|…, values, filled}] — 같은 방향이 주어진 모양과 그릴 모양으로 두 번 나올 수 있다.
  function panels(id, items) {
    const mission6 = id.endsWith("mission-6");
    const list = items.map(({k, values, filled}) => {
      const s = spec(values, k, mission6 ? 4 : 3, mission6 ? 4 : 3);
      const item = {cols:s.cols, rows:s.rows, label:label[k], filled:filled ? s.filled : null};
      if (mission6 && k === "top") {
        item.right = 40; item.bottom = 34;
        item.extras = [(X,Y,W,H) => F.sideBadge(X+W+22, Y+H/2, "옆") + F.sideBadge(X+W/2, Y+H+22, "앞")];
      }
      return item;
    });
    return `<div class="source62-solid-views" data-phase="${items.some(i => i.filled) ? "filled" : "blank"}">${F.separateViews(list, mission6 ?
      {cell:26,pos:"above",badge:true,circle:true,outer:"dashed",inner:"dotted",fill:"#a8a8a8"} :
      {cell:30,pos:"above",badge:true,circle:false,outer:"dashed",inner:"dashed",fill:"#a8a8a8"})}</div>`;
  }
  function itemsOf(q, answerFilled) {
    const out = Object.entries(q.givenViews).map(([k, values]) => ({k, values, filled:true}));
    if (q.answerKind === "views") for (const [k, values] of Object.entries(q.answerViews)) out.push({k, values, filled:answerFilled});
    return out;
  }
  function figure(id, q, heights, withLabels) {
    if (id.endsWith("example-2")) return F.example12(heights, q.givenSolid.labels.map(l => [l.cell[0], l.cell[2]]));
    if (id.endsWith("mission-5")) return F.isoWithBadges(heights, {labels:withLabels ? q.givenSolid.labels.map(l => ({x:l.cell[0], z:l.cell[2], text:l.label})) : []});
    return F.isoWithBadges(heights, {dark:withLabels ? q.givenSolid.markedCells : []});
  }
  function promptText(id, q, level) {
    const L = q.givenSolid.labels.map(l => l.label), op = q.operation;
    if (id.endsWith("example-2")) {
      return `쌓기나무로 만든 오른쪽 모양에서 쌓기나무 1개를 빼내려고 합니다. 쌓기나무를 빼내어도 앞과 옆에서 본 모양이 달라지지 않는 곳의 기호를 모두 쓰세요.` +
        (level === 0 ? " 빼기 전 앞과 옆에서 본 모양이 그려져 있습니다." : "") +
        (level === 2 ? " 또, 그 기호 중에서 위에서 본 모양이 변하는 곳의 기호를 모두 쓰세요." : "");
    }
    if (id.endsWith("mission-5")) {
      const a = op.additions;
      return `다음은 쌓기나무로 쌓은 모양과 위에서 본 모양입니다.${level === 0 ? " 더 쌓기 전 옆에서 본 모양도 그려져 있습니다." : ""} 쌓기나무를 ${a[0].label}에 ${a[0].count}개, ${a[1].label}에 ${a[1].count}개를 더 쌓아 올렸을 때 ${level === 2 ? "옆과 앞" : "옆"}에서 본 모양을 그려 보세요.`;
    }
    return `다음은 쌓기나무 ${q.totalGiven}개로 쌓은 모양입니다. 색칠된 쌓기나무 ${q.givenSolid.markedCells.length}개를 빼내었을 때 ${ask(q.requestedViews, level)}에서 본 모양을 각각 그려 보세요.` +
      (level === 0 ? " 색칠된 쌓기나무를 모두 뺀 뒤 위에서 본 모양이 주어져 있습니다." : "");
  }
  function build(d, pool, level) {
    const q = contracts.generate(d.sourceItemId,pool,level), id = d.sourceItemId;
    const given = Object.keys(q.givenViews).length ? q.givenViews : {};
    const answerKeys = Object.keys(q.answerViews);
    const picBefore = figure(id, q, q.beforeHeights, true);
    const text = `<p class="source62-solid-text">${promptText(id,q,level)}</p>`;
    let problem;
    const shownItems = itemsOf(q, false);
    const viewsBlock = shownItems.length ? panels(id, shownItems) : "";
    if (id.endsWith("mission-6")) {
      problem = text + `<div class="source62-solid-row source62-operation-picture" data-draw="1" data-source="${id}">${picBefore}<span class="source62-solid-arrow" aria-hidden="true">&#x2794;</span>${viewsBlock}</div>`;
    } else if (id.endsWith("mission-5")) {
      problem = `<div class="source62-solid-split source62-operation-picture" data-draw="1" data-source="${id}">${text}<div class="source62-solid-fig">${picBefore}</div></div>${viewsBlock}`;
    } else {
      problem = `<div class="source62-solid-split source62-operation-picture" data-source="${id}">${text}<div class="source62-solid-fig">${picBefore}</div></div>` + (viewsBlock ? `<p class="source62-solid-hint-none"></p>${viewsBlock}` : "");
    }
    const labels = q.answerKind === "labels" ? `<p class="source62-operation-label-answer">${level === 2 ? "(1) " : ""}${q.answerLabels.join(", ")}${level === 2 ? `<br>(2) ${q.secondaryAnswerLabels.join(", ")}` : ""}</p>` : "";
    const after = q.answerKind === "views" ? `<div class="source62-operation-after">${figure(id, q, q.afterHeights, false)}</div>` : "";
    return {
      prompt:problem,
      answer:q.answerKind === "labels" ? q.answerLabels.join(", ")+(level===2 ? ` / ${q.secondaryAnswerLabels.join(", ")}` : "") : "그림 참조",
      answerKeyVisual:true,
      answerVisual:`<div class="source62-operation-answer" data-answer-source="${id}" data-print-weight="compact">${labels}${after}${answerKeys.length ? panels(id, answerKeys.map(k => ({k, values:q.answerViews[k], filled:true}))) : ""}</div>`,
      solution:q.solutionText.replace(/오른쪽/g, "옆"),
      difficultyDesign:q.difficultyDesign,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:level-1,sourceDifficultyRank:1,
      reasoningSteps:q.reasoningSteps.length,sourceStepCount:q.sourceStepCount,difficultyStepDelta:q.reasoningSteps.length-q.sourceStepCount,
      publisherAnswerVerified:false,handwrittenAnswerVerified:false
    };
  }
  const previousKey=api.generatorKey, previousGenerate=api.generate;
  const owned = type => definitions.some(d=>d.sourceItemId===type?.sourceItemId || d.key===type?.generatorKey);
  const resolve = type => definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || type.generatorKey===d.key));
  api.generatorKey = type => { const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : owned(type) ? "" : previousKey(type); };
  api.generate = (type,rank,offset,seed,variant=0) => {
    const d=resolve(type);
    if (!d) return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if (type.reviewLocked) return null;
    offset ??= 0;
    if (![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0) throw new Error("쌓기나무 문항의 난이도 또는 변형 번호가 올바르지 않습니다.");
    const level=offset+1,pool=variant%3;
    return {...build(d,pool,level),sourceItemId:d.sourceItemId,generator:d.key,levelRank:rank,generationMode:"fixed-verified-pool",
      verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${d.sourceItemId}:v${pool}`,
      variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant"};
  };
  for (const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_OPERATION_QUESTIONS=Object.freeze({definitions,panels,registrationOnly:true});
})();
