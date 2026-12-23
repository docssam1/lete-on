// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 16에서 직접 대조한 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH16;
  if (!batch) throw new Error("6-2 실력 원문 16차 등록 전에 검수 묶음을 불러와야 합니다.");

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const B = () => `<span data-source-answer-blank="true" role="img" aria-label="빈칸" style="display:inline-block;width:3.3em;height:1.1em;vertical-align:middle;border-top:1px dotted #111;border-bottom:1px solid #111;margin:0 .12em"></span>`;
  const items = [
    {
      sourceItemId: "6-2s-u2-e6-mission-4",
      prompt: P(`두 개의 공 ㉮와 ㉯를 지면에 수직으로 떨어뜨리면, ㉮는 처음 높이의 0.4만큼 튀어 오르고 ㉯는 처음 높이의 ${F(1, 4)}만큼 튀어 오른다. 두 공 ㉮, ㉯를 같은 높이에서 떨어뜨려 두 번째에 튀어 오른 높이의 차가 1.95m일 때, 처음 공을 떨어뜨린 높이는 몇 m인가?`),
      answer: "20m",
      solution: P(`처음 높이를 □m라 하면 두 번째로 튀어 오른 높이는 ㉮가 □×0.4×0.4, ㉯가 □×${F(1, 4)}×${F(1, 4)}이다. 차가 1.95m이므로 □×0.16−□×${F(1, 16)}=1.95이다. 따라서 처음 높이는 20m이다.`),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-5",
      prompt: P("둘레가 같은 정사각형과 직사각형이 있다. 정사각형의 넓이는 225cm<sup>2</sup>이고 직사각형의 세로는 가로의 0.2배이다. 직사각형의 넓이는 몇 cm<sup>2</sup>인가?"),
      answer: "125cm²",
      solution: P("정사각형의 한 변은 15cm이고 둘레는 60cm이다. 직사각형의 가로를 □cm라 하면 (□+0.2□)×2=60이므로 가로는 25cm, 세로는 5cm이다. 직사각형의 넓이는 25×5=125cm²이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-6",
      prompt: P("명수와 지연이는 4.988km 떨어진 위치에서 서로 마주 보고 서 있다. 오전 10시에 명수가 지연이 쪽으로 한 시간에 2.46km를 가는 빠르기로 걸어가고, 지연이는 명수가 출발한 지 10분 뒤에 한 시간에 1.9km를 가는 빠르기로 명수 쪽으로 걸었다면, 두 사람이 만나는 시각은 언제인가?"),
      answer: "오전 11시 13분",
      solution: P("명수가 처음 10분 동안 간 거리는 2.46×(10÷60)=0.41km이다. 남은 거리는 4.988−0.41=4.578km이고, 두 사람의 합한 빠르기는 2.46+1.9=4.36km/h이다. 10분 뒤부터 만날 때까지 걸리는 시간은 4.578÷4.36=1.05시간, 즉 1시간 3분이다. 따라서 두 사람은 오전 11시 13분에 만난다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-practice-1-original",
      prompt: P("□ 안에 알맞은 수를 써라.") + P(`5.32 ÷ 0.19 = ${B()} ÷ 19 = ${B()}`),
      answer: "532, 28",
      solution: P("5.32 ÷ 0.19 = 532 ÷ 19이고, 532 ÷ 19 = 28이다. 두 빈칸에 들어갈 수를 순서대로 쓴다."),
      resultContract: "multi-part"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`16차 활성화 원문 검수 기록을 찾지 못했습니다: ${item.sourceItemId}`);
    if (!item.answer || !item.solution) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
