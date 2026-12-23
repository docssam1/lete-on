// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 11의 원문 고정 등록.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH11;
  if (!batch) throw new Error("6-2 실력 원문 11차 등록 전에 검수 묶음을 불러와야 합니다.");

  const svg = {
    rectangles: `<svg viewBox="0 0 440 250" role="img" aria-label="겹쳐 놓은 두 직사각형과 길이 표시"><defs><pattern id="source62-u2-e2-hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,8 L8,0 M6,10 L10,6" stroke="#777" stroke-width="0.8"/></pattern></defs><path d="M35 33 H355 V177 H163 V105 H35 Z" fill="url(#source62-u2-e2-hatch)"/><g fill="none" stroke="#111" stroke-width="2"><path d="M35 33 H355 V105 H35 Z"/><path d="M163 33 H355 V177 H163 Z"/><path d="M163 202 Q259 224 355 202" stroke-dasharray="2 5"/><path d="M19 33 Q3 69 19 105" stroke-dasharray="2 5"/><path d="M374 33 Q394 105 374 177" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="25" y="28">ㄱ</text><text x="356" y="28">ㄴ</text><text x="356" y="122">ㄷ</text><text x="22" y="122">ㄹ</text><text x="154" y="28">ㅁ</text><text x="363" y="51">ㅂ</text><text x="356" y="169">ㅅ</text><text x="155" y="169">ㅇ</text><text x="220" y="223">9.6 cm</text><text x="1" y="75">3.6 cm</text><text x="379" y="111">7.2 cm</text></g></svg>`,
    trapezoid: `<svg viewBox="0 0 440 300" role="img" aria-label="대각선을 그은 사다리꼴과 중점"><defs><pattern id="source62-u2-e2-e4-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,7 L7,0 M5,9 L9,5" stroke="#666" stroke-width="0.8"/></pattern></defs><g fill="none" stroke="#111" stroke-width="2"><path d="M70 55 H370 L325 250 H115 Z"/><path d="M70 55 L325 250"/><path d="M115 250 L370 55"/><path d="M70 28 Q220 6 370 28" stroke-dasharray="2 5"/><path d="M115 275 Q220 294 325 275" stroke-dasharray="2 5"/></g><path d="M70 55 L242.5 152.5 L325 250 Z" fill="url(#source62-u2-e2-e4-hatch)" stroke="#111" stroke-width="1.6"/><g font-family="sans-serif" font-size="16" fill="#111"><text x="52" y="52">ㄱ</text><text x="373" y="52">ㄴ</text><text x="327" y="269">ㄷ</text><text x="97" y="269">ㄹ</text><text x="244" y="147">ㅁ</text><text x="176" y="21">13.2 cm</text><text x="180" y="297">9.6 cm</text></g></svg>`,
    tape: `<svg viewBox="0 0 470 130" role="img" aria-label="2.5센티미터씩 겹쳐 이은 색 테이프"><defs><pattern id="source62-tape-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#555"/></pattern></defs><path d="M22 60 H164 V94 H22 Z M152 60 H294 V94 H152 Z M282 60 H424 V94 H282 Z" fill="url(#source62-tape-dots)"/><rect x="152" y="60" width="12" height="34" fill="#888"/><rect x="282" y="60" width="12" height="34" fill="#888"/><g fill="none" stroke="#111" stroke-width="2"><path d="M22 60 H164 V94 H22 Z M152 60 H294 V94 H152 Z M282 60 H424 V94 H282 Z"/><path d="M22 42 Q93 23 164 42 M152 42 Q223 23 294 42" stroke-dasharray="2 5"/><path d="M152 101 Q158 111 164 101 M282 101 Q288 111 294 101" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="71" y="34">26 cm</text><text x="201" y="34">26 cm</text><text x="145" y="123">2.5 cm</text><text x="275" y="123">2.5 cm</text><text x="429" y="82">···</text></g></svg>`,
    triangleRatio: `<svg viewBox="0 0 430 300" role="img" aria-label="직사각형 안의 두 삼각형과 길이 표시"><g fill="none" stroke="#111" stroke-width="2"><path d="M90 50 V250 H350 V50"/><path d="M90 50 H350" stroke-dasharray="2 5"/><path d="M90 50 L350 250 M350 50 L142 250"/><path d="M55 50 Q35 150 55 250" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="72" y="48">ㄱ</text><text x="352" y="48">ㄹ</text><text x="352" y="270">ㄷ</text><text x="72" y="270">ㄴ</text><text x="139" y="270">ㅁ</text><text x="8" y="154">3.9 cm</text></g></svg>`,
    overlapTriangles: `<svg viewBox="0 0 440 290" role="img" aria-label="겹친 두 삼각형과 음영으로 표시한 겹친 부분"><defs><pattern id="source62-u2-e2-m4-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,7 L7,0 M5,9 L9,5" stroke="#666" stroke-width="0.8"/></pattern></defs><g fill="none" stroke="#111" stroke-width="2"><path d="M112 34 L35 238 H274 Z"/><path d="M274 66 L160 238 H390 Z"/><path d="M211 114 V238"/><path d="M160 258 Q217 277 274 258" stroke-dasharray="2 5"/></g><path d="M211 114 L160 238 L274 238 Z" fill="url(#source62-u2-e2-m4-hatch)" stroke="#111" stroke-width="1.5"/><g font-family="sans-serif" font-size="16" fill="#111"><text x="105" y="30">ㄱ</text><text x="268" y="62">ㄴ</text><text x="275" y="257">ㄷ</text><text x="20" y="257">ㄹ</text><text x="150" y="257">ㅁ</text><text x="386" y="257">ㅂ</text><text x="204" y="109">ㅅ</text><text x="221" y="259">ㅇ</text><text x="202" y="284">3.2 cm</text></g></svg>`
  };

  const items = [
    {
      sourceItemId: "6-2s-u2-e1-exploration",
      prompt: `<p>(1) 다음 □ 안에 알맞은 수를 넣으시오.</p><p>34.567 ÷ 8.76 = □ ÷ 87.6 = □ ÷ 876 = □ ÷ 8760</p><p>(2) 다음 계산을 하여라.</p><p>85.323 ÷ 3.57</p>`,
      answer: "345.67, 3456.7, 34567; 23.9",
      solution: `<p>(1) 나누는 수에 각각 10, 100, 1000을 곱한 만큼 나누어지는 수도 곱한다.</p><p>(2) 3.57 × 23.9 = 85.323이므로 몫은 23.9이다.</p>`,
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-1",
      prompt: `<p>다음 중 0.672 ÷ 0.56과 몫이 같은 것은 어느 것인가?</p><p>① 672 ÷ 5.6　② 67.2 ÷ 5.6　③ 6.72 ÷ 0.56　④ 67.2 ÷ 56　⑤ 6.72 ÷ 56</p>`,
      answer: "④",
      solution: `<p>0.672 ÷ 0.56 = 1.2이고, 67.2 ÷ 56 = 1.2이므로 ④이다.</p>`,
      resultContract: "single-choice"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-2",
      prompt: `<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인지 구하여라.</p><p>12.25 ÷ 2.8 &lt; ㉠ × 1.69 &lt; 18.56 ÷ 3.2</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-3",
      prompt: `<p>다음 나눗셈 (가), (나)를 만족하는 ㉠은 ㉡의 몇 배인가?</p><p>(가) 207.84 ÷ ㉠ = 3247.5</p><p>(나) 20.784 ÷ ㉡ = 32.475</p>`,
      answer: "0.1배",
      solution: `<p>㉠ = 207.84 ÷ 3247.5 = 0.064이고 ㉡ = 20.784 ÷ 32.475 = 0.64이다. 0.064 ÷ 0.64 = 0.1이므로 ㉠은 ㉡의 0.1배이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-1",
      prompt: `<p>10.36 ÷ 1.4보다 몫이 큰 것을 모두 찾아 기호를 써라.</p><p>① 0.1036 ÷ 1.4　② 1.036 ÷ 0.014　③ 103.6 ÷ 1.4</p><p>④ 1.036 ÷ 1.4　⑤ 10.36 ÷ 0.14　⑥ 0.1036 ÷ 0.014</p>`,
      answer: "",
      solution: "",
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-2",
      prompt: `<p>□ 안에 공통으로 들어갈 수 있는 자연수는 모두 몇 개인가?</p><p>19.98 ÷ 2.22 &lt; □ &lt; 53.2 ÷ 3.5</p><p>17.136 ÷ 1.36 &lt; □ &lt; 6.8 ÷ 0.4</p>`,
      answer: "3개",
      solution: `<p>첫째 식에서 9 &lt; □ &lt; 15.2이고, 둘째 식에서 12.6 &lt; □ &lt; 17이다. 공통으로 들어가는 자연수는 13, 14, 15의 세 개이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-4",
      prompt: `<p>어떤 수에 2.73을 더한 후 8.4로 나누어야 할 것을 잘못하여 2.73을 뺀 후 8.4를 곱했더니 511.56이 되었다. 바르게 계산했을 때의 값은 얼마인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-5",
      prompt: `<p>수 카드 6, 7, 0, 1, 2, 5, 8 중에서 6장을 골라 한 번씩 사용하여 몫이 가장 큰 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 클 때의 몫을 구하여라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-exploration",
      prompt: `<p>직사각형 ㅁㅂㅅㅇ의 넓이는 직사각형 ㄱㄴㄷㄹ의 넓이의 1.2배이다. 선분 ㄱㅁ의 길이는 몇 cm인가?</p>${svg.rectangles}`,
      answer: "6.4 cm",
      solution: `<p>직사각형 ㅁㅂㅅㅇ의 넓이는 9.6 × 7.2 = 69.12 cm²이다. 직사각형 ㄱㄴㄷㄹ의 넓이는 69.12 ÷ 1.2 = 57.6 cm²이다. 높이가 3.6 cm이므로 ㄱㄴ = 57.6 ÷ 3.6 = 16 cm이다. 따라서 ㄱㅁ = 16 − 9.6 = 6.4 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-1",
      prompt: `<p>형의 몸무게는 누나의 몸무게의 1.4배이고, 내 몸무게는 누나의 몸무게의 1.3배이다. 형의 몸무게가 52.5kg일 때, 내 몸무게는 얼마인가?</p>`,
      answer: "48.75kg",
      solution: `<p>누나의 몸무게는 52.5 ÷ 1.4 = 37.5 kg이다. 내 몸무게는 37.5 × 1.3 = 48.75 kg이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-2",
      prompt: `<p>어떤 자전거는 바퀴가 한 번 돌 때 63.2cm씩 가고 페달을 한 번 돌릴 때마다 4.5바퀴씩 돈다. 이 자전거로 213.3m를 가려면 페달을 몇 번 돌려야 하는가?</p>`,
      answer: "75번",
      solution: `<p>페달을 한 번 돌릴 때 가는 거리는 63.2 × 4.5 = 284.4 cm = 2.844 m이다. 213.3 ÷ 2.844 = 75이므로 75번이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-3",
      prompt: `<p>시계가 12시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 176°를 이루겠는가?</p>`,
      answer: "32분",
      solution: `<p>분침은 1분에 6°, 시침은 1분에 0.5° 움직이므로 두 바늘의 각도 차는 1분에 5.5°씩 커진다. 5.5 × 32 = 176이므로 처음으로 176°가 되는 때는 32분 후이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-4",
      prompt: `<p>사다리꼴 ㄱㄴㄷㄹ의 넓이는 131.1cm²이다. 선분 ㄹㅁ과 선분 ㅁㄴ의 길이가 같을 때 색칠한 부분의 넓이는 몇 cm²인가?</p>${svg.trapezoid}`,
      answer: "10.35 cm²",
      solution: `<p>사다리꼴의 높이는 131.1 × 2 ÷ (13.2 + 9.6) = 11.5 cm이다. ㄹㅁ = ㅁㄴ이므로 ㅁ은 대각선 ㄹㄴ의 중점이다. 색칠한 삼각형의 넓이는 (13.2 − 9.6) × 11.5 ÷ 4 = 10.35 cm²이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-1",
      prompt: `<p>길이가 138.6m인 기차 승강장의 양쪽에 처음부터 끝까지 소화기를 놓았다. 직선인 승강장에 소화기를 한쪽은 12.6m 간격으로 놓았고, 다른 한쪽은 9.9m 간격으로 놓았다면 놓은 소화기는 모두 몇 개인가? (단, 소화기의 두께는 생각하지 않는다.)</p>`,
      answer: "27개",
      solution: `<p>12.6m 간격으로는 138.6 ÷ 12.6 = 11구간이므로 12개를 놓는다. 9.9m 간격으로는 138.6 ÷ 9.9 = 14구간이므로 15개를 놓는다. 모두 12 + 15 = 27개이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-2",
      prompt: `<p>그림과 같이 한 장의 길이가 26cm인 색 테이프를 2.5cm씩 겹치게 이었더니 이은 색 테이프의 전체 길이가 449cm가 되었다. 이은 색 테이프는 모두 몇 장인지 구하여라.</p>${svg.tape}`,
      answer: "19장",
      solution: `<p>테이프를 n장 이으면 전체 길이는 26n − 2.5(n − 1) cm이다. 26n − 2.5(n − 1) = 449를 풀면 n = 19이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-3",
      prompt: `<p>다음 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.25배이다. 삼각형 ㄱㄴㄷ의 넓이가 9.36cm²라면 선분 ㄴㅁ의 길이는 몇 cm인가?</p>${svg.triangleRatio}`,
      answer: "0.96 cm",
      solution: `<p>직사각형의 밑변은 9.36 × 2 ÷ 3.9 = 4.8 cm이다. 삼각형 ㄹㅁㄷ의 넓이는 9.36 ÷ 1.25 = 7.488 cm²이므로 밑변 ㄹㄷ의 길이는 7.488 × 2 ÷ 3.9 = 3.84 cm이다. 따라서 ㄴㅁ = 4.8 − 3.84 = 0.96 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-4",
      prompt: `<p>삼각형 ㄱㄴㄷ의 넓이는 46.8cm²이고, 삼각형 ㄹㅁㅂ의 넓이는 30.3cm²이다. 두 삼각형을 그림과 같이 겹쳐 놓았을 때, 전체 넓이가 59.7cm²라면 선분 ㅅㅇ의 길이는 몇 cm인가?</p>${svg.overlapTriangles}`,
      answer: "10.875 cm",
      solution: `<p>겹친 부분의 넓이는 46.8 + 30.3 − 59.7 = 17.4 cm²이다. 겹친 삼각형의 밑변이 3.2 cm이므로 높이 ㅅㅇ은 17.4 × 2 ÷ 3.2 = 10.875 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-5",
      prompt: `<p>정은이와 우석이는 31.9km 떨어진 위치에서 오전 9시 정각에 서로 마주 보며 동시에 걷기 시작하였다. 정은이는 한 시간 동안 2.7km를 가는 빠르기로, 우석이는 한 시간 동안 3.1km를 가는 빠르기로 걸었다면, 두 사람이 만나게 되는 시각은 오후 몇 시 몇 분인가?</p>`,
      answer: "오후 2시 30분",
      solution: `<p>두 사람의 합한 빠르기는 2.7 + 3.1 = 5.8 km/h이다. 만날 때까지 걸리는 시간은 31.9 ÷ 5.8 = 5.5시간, 즉 5시간 30분이다. 오전 9시에서 5시간 30분 뒤는 오후 2시 30분이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-6",
      prompt: `<p>시계가 6시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 26°를 이루겠는가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-1",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(1) 21.8 ÷ 3.2</p>`,
      answer: "6.81",
      solution: `<p>21.8 ÷ 3.2 = 6.8125이므로 소수 둘째 자리까지 반올림하면 6.81이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-2",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(2) 20.5 ÷ 3.21</p>`,
      answer: "6.39",
      solution: `<p>20.5 ÷ 3.21 = 2050 ÷ 321이다. 몫을 소수 둘째 자리까지 반올림하면 6.39이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-3",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(3) 27.72 ÷ 30.7</p>`,
      answer: "0.90",
      solution: `<p>27.72 ÷ 30.7 = 0.9029…이므로 소수 둘째 자리까지 반올림하면 0.90이다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`6-2 실력 원문 11의 읽기 확인이 되지 않았습니다: ${item.sourceItemId}`);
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
