// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 12의 읽을 수 있는 원문 고정 등록.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH12;
  if (!batch) throw new Error("6-2 실력 원문 12차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e3-example-1",
      prompt: `<p>마라톤 경기에서 어떤 선수가 42.195km를 2시간 12분에 달려 우승하였다. 이 선수는 1시간에 약 몇 m를 달린 셈인지 반올림하여 소수 첫째 자리까지 나타내어라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-2",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하면 5.17이다. 0에서 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인가?</p><p>38.2□5 ÷ 7.4</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-3",
      prompt: `<p>다음에서 □는 모두 같은 수일 때, 가장 큰 몫은 가장 작은 몫의 약 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p><p>□ ÷ 3.2,　□ ÷ 5.6,　□ ÷ 1.76</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-4",
      prompt: `<p>100.2kg의 쌀을 4.22kg까지 넣을 수 있는 봉지에 똑같이 나누어 담으려고 한다. 봉지를 가장 적게 사용했을 때 한 봉지에는 몇 kg의 쌀을 담아야 하는지 구하여라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-2",
      prompt: `<p>다음의 수 카드를 한 번씩 모두 사용하여 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 크게 되는 나눗셈식의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">2</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">1</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">5</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">3</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">7</span><span style="display:inline-block;border:1px solid #111;padding:0 5px">4</span></p>`,
      answer: "6.13",
      solution: `<p>몫을 크게 하려면 나누어지는 수를 크게, 나누는 수를 작게 만든다. 가장 큰 수는 7.54, 가장 작은 수는 1.23이므로 7.54 ÷ 1.23 = 6.1300…이다. 반올림하여 소수 둘째 자리까지 구하면 6.13이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-3",
      prompt: `<p>나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.86이라고 한다. □ 안에 알맞은 숫자를 구하여라.</p><p>2.94□5 ÷ 3.4</p>`,
      answer: "0",
      solution: `<p>2.9405 ÷ 3.4는 0.86으로 반올림되고, □에 1 이상을 넣으면 몫이 0.87로 반올림된다. 따라서 □ 안의 숫자는 0이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-4",
      prompt: `<p>둘레가 84.6cm인 직사각형의 가로는 세로보다 4cm 더 길다고 한다. 이 직사각형의 가로는 세로의 약 몇 배인지 반올림하여 소수 첫째 자리까지 구하여라.</p>`,
      answer: "약 1.2배",
      solution: `<p>가로와 세로의 합은 84.6 ÷ 2 = 42.3cm이다. 가로를 세로보다 4cm 길게 두면 세로는 19.15cm, 가로는 23.15cm이다. 23.15 ÷ 19.15 = 1.208…이므로 반올림하여 소수 첫째 자리까지 나타내면 약 1.2배이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-5",
      prompt: `<p>48.2 ÷ ㉠의 몫을 올림하여 소수 첫째 자리까지 나타내면 6.4가 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-6",
      prompt: `<p>가로가 15.05cm, 세로가 19.35cm, 높이가 25.8cm인 직육면체 모양의 상자가 있다. 이 상자에 한 모서리의 길이가 2.15cm인 정육면체를 넣으려고 한다. 넣을 수 있는 정육면체는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-exploration-1",
      prompt: `<p>금 3.75g으로 반지 한 개를 만든다면 금 24.64g으로 반지를 몇 개까지 만들 수 있는가?</p>`,
      answer: "6개",
      solution: `<p>24.64 ÷ 3.75 = 6…2.14이므로 반지를 6개까지 만들 수 있다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-exploration-2",
      prompt: `<p>금 3.75g으로 반지 한 개를 만든다면 금 24.64g으로 반지를 몇 개까지 만들 수 있는가?</p><p>그리고 남는 금은 몇 g인가?</p>`,
      answer: "2.14g",
      solution: `<p>금 24.64g에서 3.75g짜리 반지 6개를 만들고 남는 양은 24.64 − 3.75 × 6 = 2.14g이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-1",
      prompt: `<p>나눗셈의 몫을 자연수 부분까지 구하고 나머지를 구하여라.</p><p>3685 ÷ 6.5 = □ … □</p><p>368.5 ÷ 6.5 = □ … □</p><p>36.85 ÷ 6.5 = □ … □</p>`,
      answer: "",
      solution: "",
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-2",
      prompt: `<p>나눗셈의 나누어지는 수에 얼마를 더하여 몫을 소수 첫째 자리에서 나누어떨어지게 하려고 한다. 더해야 하는 가장 작은 수를 구하여라.</p><p>50.5 ÷ 9.2</p>`,
      answer: "0.1",
      solution: `<p>50.5보다 큰 9.2의 0.1배의 배수 중 가장 가까운 수는 50.6이다. 50.6 − 50.5 = 0.1이므로 더해야 하는 가장 작은 수는 0.1이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-3",
      prompt: `<p>어떤 수를 3.6으로 나눈 몫을 일의 자리까지 구하였더니 몫은 16이고 나머지는 소수 한 자리였다. 어떤 수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-4",
      prompt: `<p>어떤 수를 1.5로 나누어 몫을 소수 첫째 자리까지 구하면 7.3이고, 몫을 소수 둘째 자리까지 구하면 7.34이다. 몫을 소수 첫째 자리까지 구할 때, 나머지가 될 수 있는 수 중에서 가장 작은 수를 구하여라.</p>`,
      answer: "0.06",
      solution: `<p>몫을 소수 첫째 자리까지 구하면 7.3이고 소수 둘째 자리까지 구하면 7.34이므로, 소수 둘째 자리에서 멈춘 몫은 7.34 이상이다. 가장 작은 나머지는 1.5 × (7.34 − 7.3) = 0.06이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-1",
      prompt: `<p>나눗셈의 몫을 자연수 부분까지 구했을 때, 나머지가 큰 순서대로 기호를 써라.</p><p>㉠ 0.65 ÷ 2.9　　㉡ 12.28 ÷ 0.15</p><p>㉢ 15.01 ÷ 5.31　　㉣ 8.8 ÷ 6.23</p>`,
      answer: "ㄷ, ㄹ, ㄱ, ㄴ",
      solution: `<p>각 나눗셈의 몫을 자연수 부분까지 구했을 때 나머지는 ㉠ 0.65, ㉡ 0.13, ㉢ 4.39, ㉣ 2.57이다. 큰 순서대로 ㉢, ㉣, ㉠, ㉡이다.</p>`,
      resultContract: "ordered-set"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`6-2 실력 원문 12의 읽기 확인이 되지 않았습니다: ${item.sourceItemId}`);
    const active = review.verified === true;
    if (active && (!item.answer || !item.solution)) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: active ? item.answer : "",
      solution: active ? item.solution : "",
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
