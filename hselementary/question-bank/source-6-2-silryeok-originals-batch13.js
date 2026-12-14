// 2026-12-13: 6-2 실력 단원 2 검수 묶음 15에서 대조한 원문 고정 문항.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH15;
  if (!batch) throw new Error("6-2 실력 원문 15차 등록 전에 검수 묶음을 불러와야 합니다.");

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;

  function pondRods() {
    return `<svg viewBox="0 0 420 220" role="img" aria-label="A와 B 두 지점의 연못에 세워 둔 길이가 같은 막대 두 개" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;height:auto;display:block;margin:10px auto">
      <path d="M26 88H394" fill="none" stroke="#111" stroke-width="1.4"/>
      <path d="M24 178 Q58 174 92 178 Q155 188 214 194 T330 205 T396 198" fill="none" stroke="#111" stroke-width="1.4"/>
      <path d="M24 182l-8 10m25-12l-8 10m26-9l-8 10m27-9l-8 10m28-8l-8 10m28-7l-8 10m29-6l-8 10m29-5l-8 10m29-4l-8 10m29-3l-8 10m28-2l-8 10m28-1l-8 10m27 0l-8 10m27-1l-8 10m27-2l-8 10m27-3l-8 10" fill="none" stroke="#111" stroke-width="1"/>
      <path d="M89 28H95V178H89ZM273 50H279V200H273Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <text x="82" y="26" fill="#111" font-family="inherit" font-size="16">A</text>
      <text x="267" y="48" fill="#111" font-family="inherit" font-size="16">B</text>
      <path d="M45 50H340M122 28 Q136 39 122 50" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 3"/>
      <text x="102" y="43" fill="#111" font-family="inherit" font-size="14">45cm</text>
      <path d="M112 88 Q128 133 112 178M296 88 Q312 144 296 200" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 3"/>
      <text x="125" y="131" fill="#111" font-family="inherit" font-size="14">0.6</text>
      <text x="309" y="142" fill="#111" font-family="inherit" font-size="14">0.75</text>
      <path d="M35 105h10 M57 119h8 M33 133h12 M155 111h9 M176 126h11 M140 146h9 M180 154h12 M60 161h9 M105 170h10 M230 108h9 M251 123h12 M305 108h10 M330 133h9 M348 150h12 M300 169h9" fill="none" stroke="#111" stroke-width="1"/>
    </svg>`;
  }

  const items = [
    {
      sourceItemId: "6-2s-u2-e6-exploration-1",
      prompt: P("작년에 규원이네 마을 학생 수는 남학생과 여학생을 합하여 1500명이었다. 올해는 남학생의 0.05만큼이 줄고 여학생의 0.08만큼이 늘어 모두 1516명이 되었다. 올해 남학생과 여학생 수의 차는 몇 명인가?"),
      answer: "4명",
      solution: P("작년 남학생 수를 □명이라 하면 작년 여학생 수는 (1500−□)명이다. 올해 전체 학생 수는 □×0.95+(1500−□)×1.08=1516이므로 작년 남학생은 800명, 여학생은 700명이다. 올해는 남학생 760명, 여학생 756명이므로 두 수의 차는 4명이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-1",
      prompt: P(`어느 물통에 물통 들이의 0.2만큼 물이 채워져 있다. 이 물통에 채워지지 않은 부분의 ${F(5, 8)}만큼 물을 채우고 2.52L의 물을 더 넣었더니 아직도 물이 채워지지 않은 부분이 전체 들이의 15%가 되었다. 이 물통의 들이는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-2",
      prompt: P("공기 중에서 기온이 0℃일 때 소리는 1초에 331.5m를 이동하고 온도가 1℃씩 높아지면 1초에 0.61m씩 더 많이 이동한다. 공기 중에서 소리가 5초 동안 이동한 거리가 1736.8m라면 기온은 몇 ℃인가?"),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-3",
      prompt: P("어떤 정사각형에서 가로를 2.5cm, 세로를 3.4cm 늘여 직사각형을 만들면 넓이가 처음보다 43.9cm² 더 늘어난다고 한다. 처음 정사각형의 한 변의 길이를 구하여라."),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-4",
      prompt: P("그림과 같이 길이가 같은 2개의 막대로 A, B 두 곳의 연못의 깊이를 쟀다. A 지점에서는 막대가 0.6만큼 물에 잠겼고, B지점에서는 0.75만큼 물에 잠겼다. 수면 위로 나온 막대의 길이의 차는 45cm였다. A 지점에서 연못의 깊이를 구하여라.") + pondRods(),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-1",
      prompt: P("준서의 몸무게는 승영이의 몸무게의 1.5배이고, 민주의 몸무게는 승영이의 몸무게의 0.9배이다. 준서와 민주의 몸무게의 합이 114kg라면 승영이의 몸무게는 몇 kg인가?"),
      answer: "47.5kg",
      solution: P("승영이의 몸무게를 □kg이라 하면 (1.5+0.9)×□=114이다. 따라서 □=114÷2.4=47.5이므로 승영이의 몸무게는 47.5kg이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-2",
      prompt: P("혜진, 나영, 승철 세 사람은 색 테이프 한 개를 나누어 가졌다. 혜진이는 전체의 0.3배를, 나영이는 혜진이가 가진 것의 0.8배를, 승철이는 혜진이와 나영이가 갖고 남은 나머지를 모두 가졌다. 승철이가 가진 색 테이프의 길이가 6.21m라면 처음에 있던 색 테이프의 길이는 몇 m인가?"),
      answer: "13.5m",
      solution: P("처음 색 테이프의 길이를 □m라 하면 혜진이는 0.3□m, 나영이는 0.3□×0.8=0.24□m를 가졌다. 승철이는 전체의 1−0.3−0.24=0.46을 가졌으므로 0.46□=6.21이다. 따라서 □=6.21÷0.46=13.5m이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-3",
      prompt: P("개와 거북의 무게의 합은 51.4kg, 거북과 원숭이의 무게의 합은 43.7kg, 원숭이와 개의 무게의 합은 38.5kg이다. 거북의 무게는 원숭이의 무게의 약 몇 배인지 반올림하여 소수 첫째 자리까지 나타내어라."),
      answer: "약 1.8배",
      solution: P("거북의 무게는 (51.4+43.7−38.5)÷2=28.3kg이고, 원숭이의 무게는 43.7−28.3=15.4kg이다. 28.3÷15.4≈1.837…이므로 반올림하여 소수 첫째 자리까지 나타내면 약 1.8배이다."),
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`15차 원문 대조 항목을 찾지 못했습니다: ${item.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 원문에 정답 또는 풀이를 공개하지 않습니다: ${item.sourceItemId}`);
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
