(() => {
  "use strict";

  const { HSE_CURRICULUM: curriculum, HSE_GENERATORS: generators } = window;
  const semester = curriculum?.semesters.find(item => item.id === "4-1");
  const abilityUnit = semester?.units.find(unit => unit.id === "4-1s-u1");
  if (!abilityUnit || !generators || semester.units.some(unit => unit.id === "4-1i-u1")) return;

  // 일품과 실력 원문을 대조한 목록. 답지 위치가 확인된 항목만 실력 생성기에 연결한다.
  // [일품 인쇄 쪽수, 일품 번호, 실력 유형 ID 끝 번호, 답지 교재, 답지 PDF 쪽수]
  const groups = [
    ["큰 수 읽고 쓰기", [
      [6, "예제 2-2", 5],
      [9, "Mission 1", 6, "ilpum", 6]
    ]],
    ["큰 수의 크기 비교", [
      [10, "예제 4-3", 14],
      [10, "예제 4-4", 15]
    ]],
    ["큰 수의 뛰어 세기", [
      [12, "예제 5-1", 28, "silryeok", 6],
      [12, "예제 5-2", 24],
      [13, "Mission 8", 27, "ilpum", 12]
    ]],
    ["조건에 맞는 수와 수 카드", [
      [15, "Mission 4", 50, "ilpum", 13],
      [15, "Mission 6", 62, "ilpum", 13],
      [15, "Mission 8", 63, "ilpum", 13]
    ]]
  ];
  const abilityTypes = new Map(abilityUnit.subunits.flatMap(group => group.types.map(type => [type.id, type])));
  const linkedTypes = new Map();
  const generatorKey = generators.generatorKey.bind(generators);
  const generate = generators.generate.bind(generators);

  const subunits = groups.map(([name, items], groupIndex) => ({
    id: `4-1i-u1-s${groupIndex + 1}`,
    number: groupIndex + 1,
    name,
    types: items.map(([page, sourceItemLabel, abilityNo, keyBook, keyPdfPage], index) => {
      const copyOfTypeId = `4-1s-u1-t${abilityNo}`;
      const original = abilityTypes.get(copyOfTypeId);
      if (!original?.sourceVerified) throw new Error(`일품 4-1의 실력 출처를 확인할 수 없습니다. ${copyOfTypeId}`);
      const sourceSection = sourceItemLabel.startsWith("Mission") ? "mission" : "example";
      const itemNumber = sourceItemLabel.slice(sourceItemLabel.indexOf(" ") + 1);
      const id = `4-1i-u1-p${page}-${sourceSection}-${itemNumber}`;
      const key = !original.reviewLocked && generatorKey(original);
      if (keyPdfPage && key) linkedTypes.set(id, original);
      const ready = linkedTypes.has(id);
      return {
        id,
        number: index + 1,
        name: original.name,
        label: original.label,
        book: "ilpum",
        difficultyBand: original.difficultyBand,
        sourceTier: "ilpum",
        sourceItemId: id,
        sourceItemLabel,
        sourceSection,
        sourcePrintedPage: page,
        sourcePdfPage: page - 2,
        sourceVerified: true,
        publisherKeyVerified: Boolean(keyPdfPage),
        sourceMeta: {
          matchingTypeId: original.id,
          matchingPrintedPage: original.sourcePrintedPage,
          matchingItemLabel: original.sourceItemLabel,
          ...(keyPdfPage ? { keyBook, keyPdfPage } : {})
        },
        ...(ready ? { copyOfTypeId, copyRelation: "same" } : {}),
        reviewLocked: !ready,
        reviewReason: !keyPdfPage ? "일품과 실력 원문이 일치합니다. 답지에서 이 번호의 답은 확인되지 않았습니다."
          : ready ? "" : "연결할 실력 문항이 검수 대기 상태입니다.",
        generationMode: ready ? original.generationMode : "review-locked",
        verifiedVariantCount: ready ? original.verifiedVariantCount : 0,
        answerVisualRequired: ready && original.answerVisualRequired,
        answerVisualStatus: ready ? original.answerVisualStatus : ""
      };
    })
  }));
  semester.units.push({ id: "4-1i-u1", number: 1, name: "큰 수", book: "ilpum", subunits });

  generators.generatorKey = type => type?.book === "ilpum"
    ? (linkedTypes.has(type.id) ? generatorKey(linkedTypes.get(type.id)) : "")
    : generatorKey(type);
  generators.generate = (type, ...args) => {
    if (type?.book !== "ilpum") return generate(type, ...args);
    const original = linkedTypes.get(type.id);
    if (!original) return null;
    const question = generate(original, ...args);
    return question && {
      ...question,
      typeId: type.id,
      sourceItemId: type.sourceItemId,
      publisherAnswerVerified: question.sourceExact === true,
      officialAnswerVerified: question.sourceExact === true
    };
  };
})();
