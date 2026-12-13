// 2026-12-13: 6-2 실력에서 원문·그림·독립 계산을 대조한 본문 원본만 등록한다.
// 본문 1단원 예제 1-1은 6-2 심화의 검증된 같은 수직선 생성기 pool[0]과 원본 인쇄본을 대조했다.
(function (root) {
  "use strict";

  const sourceItemId = "6-2s-u1-e1-example-1";
  const originalTypeId = "6-2-u1-e1-example-1";
  const expectedGeometry = "40:48:1:3:7:10";
  const curriculum = root.HSE_CURRICULUM;
  const generators = root.HSE_GENERATORS;
  if (!curriculum || !generators) throw new Error("6-2 실력 원문 등록 전 교육과정·생성기를 불러와야 합니다.");

  const originalType = curriculum.semesters.flatMap(semester => semester.units)
    .flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || [])
    .find(type => type.id === originalTypeId);
  if (!originalType || originalType.reviewLocked) throw new Error("6-2 실력 예제 1-1의 검증된 원본 유형을 찾지 못했습니다.");

  let sourceQuestion = null;
  for (let seed = 1; seed <= 512; seed += 1) {
    const generated = generators.generate(originalType, 1, 0, seed, originalType.variant ?? 0);
    const question = Array.isArray(generated) ? generated[0] : generated;
    const geometry = String(question?.prompt || "").match(/data-source62-e1-geometry="([^"]+)"/)?.[1];
    if (geometry === expectedGeometry && question?.answer && question?.solution) {
      sourceQuestion = question;
      break;
    }
  }
  if (!sourceQuestion) throw new Error("6-2 실력 예제 1-1 원본과 같은 고정 생성 문항을 찾지 못했습니다.");

  const diagramMatch = sourceQuestion.prompt.match(/(<div class="source62-number-line[\s\S]*<\/div>)(?=<span hidden data-source62-fraction-e1-kind)/);
  if (!diagramMatch) throw new Error("6-2 실력 예제 1-1 검증 수직선 그림을 추출하지 못했습니다.");

  function relabel(markup, tickIndex, label) {
    const pattern = new RegExp(`(<div class="[^\"]*source62-number-line__label[^\"]*"[^>]*data-label-index="${tickIndex}"[^>]*>)([\\s\\S]*?)(</div>)`);
    let changed = 0;
    const output = markup.replace(pattern, (_match, open, _inside, close) => {
      changed += 1;
      return `${open}${_inside.replace(/^(\s*)(?:가|나)/, `$1${label}`)}${close}`;
    });
    if (changed !== 1) throw new Error(`6-2 실력 예제 1-1의 수직선 표시 ${tickIndex}를 하나로 바꾸지 못했습니다.`);
    return output;
  }

  function relabelNumberLine(markup) {
    let output = relabel(markup, 3, "㉮");
    output = relabel(output, 10, "㉯");
    return output;
  }

  const diagram = relabelNumberLine(diagramMatch[1]);
  const answerVisual = relabelNumberLine(sourceQuestion.answerVisual || "")
    .replace(/가÷나/g, "㉮÷㉯");
  const solution = String(sourceQuestion.solution)
    .replace(/가는/g, "㉮는")
    .replace(/나는/g, "㉯는")
    .replace(/가÷나/g, "㉮÷㉯");

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: `다음 수직선에서 ㉮÷㉯의 값을 구하여라.${diagram}`,
    answer: sourceQuestion.answer,
    solution,
    answerVisual,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    publisherAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);
