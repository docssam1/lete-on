(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const sourceItemId = "6-2-u3-e1-example-1", key = "sourceGrade6SecondSpaceE1StackObservation";
  const freeze = value => {
    if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  // Rows run from back to front. The original six columns account for all ten cubes.
  const pools = freeze([
    [[0,0,2],[3,1,2],[1,0,1]],
    [[0,0,2],[4,1,2],[1,0,1]],
    [[0,0,2],[2,1,2],[1,0,1]]
  ]);
  const definitions = freeze([
    {sourceItemId,key,pools,names:["위","앞","오른쪽"],hardNames:["위","앞","오른쪽","뒤","왼쪽"],given:"위",steps:[2,3,5]},
    {sourceItemId:"6-2-u3-e1-mission-1",key:"sourceGrade6SecondSpaceE1StackObservationMission1",
      pools:[[[0,2,1],[2,1,0],[0,1,0],[0,3,0]],[[0,3,1],[2,1,0],[0,1,0],[0,3,0]],[[0,2,1],[2,1,0],[0,1,0],[0,2,0]]],
      names:["앞","오른쪽"],hardNames:["앞","오른쪽","뒤","왼쪽"],given:"앞",steps:[1,2,4]}
  ]);
  function views(h) {
    const front = h[0].map((_,x) => Math.max(...h.map(row => row[x])));
    const right = h.map(row => Math.max(...row)).reverse();
    return { top:h.map(row => row.map(n => +!!n)), front, right, back:[...front].reverse(), left:[...right].reverse() };
  }
  const F = window.HSE62_SOLID_FIGURES;
  if (!F) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const label = name => name === "오른쪽" ? "옆" : name;
  const speak = (name, level) => name === "오른쪽" ? (level === 2 ? "옆(오른쪽)" : "옆") : name;
  const keyOf = {"위":"top","앞":"front","오른쪽":"right","뒤":"back","왼쪽":"left"};
  // 한 방향 모양 칸: 위는 줄×칸, 나머지는 칸 수×층 수
  function viewSpec(values, name, minCols, minRows) {
    const top = name === "위", cols = Math.max(minCols, top ? values[0].length : values.length);
    const rows = top ? Math.max(minRows, values.length) : Math.max(minRows, Math.max(...values));
    return {cols, rows, top, values};
  }
  function filledOf(spec) {
    return spec.top ? F.topFilled(spec.values) : F.frontFilled(spec.values, spec.rows);
  }
  function separate(v, names, filledNames, o) {
    const list = names.map(name => {
      const spec = viewSpec(v[keyOf[name]], name, o.minCols, o.minRows);
      return {cols:spec.cols, rows:spec.rows, label:label(name), filled:filledNames.includes(name) ? filledOf(spec) : null};
    });
    return `<div class="source62-solid-views" data-layout="separate">${F.separateViews(list,{cell:o.cell||24,outer:o.outer||"solid",inner:o.inner||"dashed"})}</div>`;
  }
  function boxes(definition, v, names, filledNames, level) {
    if (definition.sourceItemId === "6-2-u3-e1-example-1" && level < 2) {
      const vs = {top:v.top, front:v.front, right:v.right}, show = {};
      for (const name of filledNames) show[keyOf[name]] = v[keyOf[name]];
      const data = {top:show.top ? v.top : [], front:show.front || [], right:show.right || []};
      return `<div class="source62-solid-views" data-layout="single-box">${F.singleBox138(data, filledNames.length > 0)}</div>`;
    }
    const opts = definition.sourceItemId === "6-2-u3-e1-example-1" ? {minCols:3,minRows:3,outer:"dashed",inner:"dotted"} : {minCols:4,minRows:4,outer:"solid",inner:"dashed"};
    return separate(v, names, filledNames, opts);
  }
  function picture(definition, h) {
    return definition.sourceItemId === "6-2-u3-e1-example-1" ? F.example11(h) : F.mission1(h);
  }
  function build(definition, poolIndex, level) {
    const h = definition.pools[poolIndex], v = views(h), total = h.flat().reduce((a,b) => a+b,0);
    const names = level === 2 ? definition.hardNames : definition.names;
    const first = definition.sourceItemId === "6-2-u3-e1-example-1";
    const given = level === 0 ? definition.given : null;
    const requested = level === 0 ? names.filter(name=>name!==definition.given) : names;
    const askNames = requested.map(name => speak(name, level)).join(", ");
    const lead = first ? `왼쪽 그림은 쌓기나무 ${total}개로 만든 모양입니다.` : `쌓기나무 ${total}개로 쌓은 모양입니다.`;
    const scaffold = level === 0 ? ` ${speak(definition.given, level)}에서 본 모양은 그려져 있습니다.` : "";
    const text = `${lead}${scaffold} ${first || level === 2 ? askNames : askNames.replace(", ", "과 ")}에서 본 모양을${requested.length>1 ? " 각각" : ""} 그려 보세요.`;
    const fig = `<div class="source62-observation-picture">${picture(definition, h)}</div>`;
    const problemBoxes = boxes(definition, v, names, given ? [given] : [], level);
    return {
      prompt:`<p class="source62-solid-text">${text}</p><div class="source62-solid-row" data-source="${definition.sourceItemId}">${fig}${problemBoxes}</div>`,
      answer:"그림 참조", answerKeyVisual:true,
      answerVisual:`<div class="source62-observation-answer" data-answer-source="${definition.sourceItemId}" data-print-weight="compact">${boxes(definition, v, names, names, level)}</div>`,
      solution:`앞에서는 같은 세로줄에 겹치는 기둥 중 가장 높은 기둥까지 보입니다. 옆에서는 앞쪽 기둥이 왼쪽에 보입니다.${level===2 ? " 뒤쪽과 왼쪽의 모양은 각각 앞쪽과 옆 모양의 좌우가 바뀝니다." : ""}`,
      difficultyDesign:definition.given === "위" ? ["top-view-given","source-solid-to-three-views","solid-to-five-views"][level] : ["front-view-given","source-solid-to-two-views","solid-to-four-views"][level]
    };
  }
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const ownsKey = type => definitions.some(d=>d.key===type?.generatorKey);
  const ownsSource = type => definitions.some(d=>d.sourceItemId===type?.sourceItemId);
  const resolve = type => definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || d.key===type.generatorKey));
  api.generatorKey = type => {const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : ownsKey(type) || ownsSource(type) ? "" : previousKey(type);};
  api.generate = (type,rank,offset,seed,variant=0) => {
    const d=resolve(type);
    if (!d) return ownsKey(type) || ownsSource(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if (type.reviewLocked) return null;
    offset ??= 0;
    if (![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant < 0) throw new Error("쌓기나무 문항의 난이도 또는 변형 번호가 올바르지 않습니다.");
    const level = offset+1, pool = variant%d.pools.length;
    return {...build(d,pool,level), sourceItemId:d.sourceItemId, generator:d.key, generationMode:"fixed-verified-pool", verifiedVariantCount:3, verifiedVariantTarget:3,
      verifiedPoolIndex:pool, verifiedVariantId:`${d.sourceItemId}:v${pool}`, variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",
      difficultyLevel:level, difficultyRank:level, difficultyOffset:offset, levelRank:rank, sourceDifficultyRank:1,
      reasoningSteps:d.steps[level], sourceStepCount:d.steps[1], difficultyStepDelta:d.steps[level]-d.steps[1], publisherAnswerVerified:false, handwrittenAnswerVerified:false};
  };
  for(const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_OBSERVATION = freeze({sourceItemId,key,pools,definitions,views,registrationOnly:true});
})();
