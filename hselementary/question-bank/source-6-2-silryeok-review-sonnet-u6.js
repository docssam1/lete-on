// 2026-12-14: 6-2 실력 6단원 잠긴 본책 문항 27개 재검수(Sonnet). 원본 재판독으로 열 수 있는 문항만 원문을 고쳐 등록·활성화한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const openReason = "원문 PDF를 크게 확대해 지문·수·단위·그림·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 360) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="#222" stroke="none">${s}</text>`;

  /* 개념탐구 2: 직사각형(27×18)에서 120° 부채꼴을 뺀 색칠 부분과 고깔모자 */
  const hatNet = svg("0 0 470 236", "직사각형 안에 부채꼴이 있고 부채꼴 바깥이 색칠된 그림 1과 모선 18cm 밑면 지름 12cm인 원뿔 그림 2", `
    <path fill-rule="evenodd" d="M20 20H290V200H20Z M110 200H290A180 180 0 0 0 20 44.12Z" fill="#8a8a8a" stroke="none"/>
    <rect x="20" y="20" width="270" height="180" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M110 200H290A180 180 0 0 0 20 44.12Z" fill="none" stroke="#222" stroke-width="2"/>
    ${T(155, 226, "〈그림 1〉", 15, "middle")}
    <path d="M385 24L333 168M385 24L437 168" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M333 168A52 14 0 0 1 437 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M437 168A52 14 0 0 1 333 168" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M385 168H437" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M391 28Q452 90 442 163" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(430, 96, "18cm", 14)}${T(385, 200, "12cm", 14, "middle")}${T(385, 226, "〈그림 2〉", 15, "middle")}`, 430);

  /* 예제 2 Mission 4: 모선 ㄱㄴ의 가운데 ㄷ, ㄴ에서 ㄷ까지 옆면을 한 바퀴 도는 가장 짧은 선 */
  const coneShortest = svg("0 0 240 236", "원뿔의 꼭짓점 ㄱ, 밑면 위의 점 ㄴ, 모선 ㄱㄴ의 가운데 점 ㄷ과 ㄴ에서 ㄷ까지 옆면을 한 바퀴 돌아 긋는 선", `
    <path d="M120 12L40 190A80 20 0 0 0 200 190Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
    <path d="M40 190A80 20 0 0 1 200 190" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M120 12L92 208.7" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M92 208.7C142 215 178 160 164 110" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M164 110C152 56 96 58 83 95" fill="none" stroke="#222" stroke-width="1.8" stroke-dasharray="4 4"/>
    <path d="M83 95C91 100 98 105 106 110.4" fill="none" stroke="#222" stroke-width="2"/>
    <circle cx="106" cy="110.4" r="3" fill="#222" stroke="none"/>
    ${T(126, 14, "ㄱ", 15)}${T(78, 226, "ㄴ", 15)}${T(112, 124, "ㄷ", 15)}`, 250);

  /* 예제 Mission 6: 세 원기둥을 쌓은 회전체(반지름 3·9·6cm) */
  const stackedCylinders = svg("0 0 340 200", "작은 원기둥, 큰 원기둥, 중간 원기둥이 차례로 쌓인 회전체와 각 밑면의 중심에서 가장자리까지 그은 선", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M122 104V144A48 14.4 0 0 0 218 144V104Z" fill="#8c8c8c"/>
      <path d="M98 64V104A72 21.6 0 0 0 242 104V64Z" fill="#7a7a7a"/><ellipse cx="170" cy="64" rx="72" ry="21.6" fill="#b4b4b4"/>
      <path d="M146 40V64A24 7.2 0 0 0 194 64V40Z" fill="#8c8c8c"/><ellipse cx="170" cy="40" rx="24" ry="7.2" fill="#d0d0d0"/>
    </g>
    <g stroke="#222" stroke-width="1.8" fill="none"><path d="M170 40H194M170 104H242M170 144H218"/></g>
    <g fill="#222" stroke="none"><circle cx="170" cy="40" r="2.6"/><circle cx="170" cy="104" r="2.6"/><circle cx="170" cy="144" r="2.6"/></g>
    <path d="M214 22Q196 18 190 38M92 40Q104 46 144 52" fill="none" stroke="#222" stroke-width="1.4"/>
    <path d="M90 64V104M110 104V144" stroke="#555" stroke-width="1.3" stroke-dasharray="3 4"/>
    ${T(218, 24, "3cm", 14)}${T(50, 44, "3cm", 14)}${T(48, 90, "5cm", 14)}${T(68, 130, "5cm", 14)}${T(250, 108, "9cm", 14)}${T(226, 166, "6cm", 14)}`, 340);

  /* 예제 4 Mission 2: 원기둥을 반으로 자른 입체 */
  const halfCylinder = svg("0 0 220 262", "원기둥을 지름을 포함하는 면으로 반으로 자른 입체도형, 위쪽 평평한 가장자리 6cm, 높이 10cm", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M75 60V210A45 14 0 0 0 165 210V60Z" fill="#8c8c8c"/>
      <path d="M75 60H165A45 14 0 0 1 75 60Z" fill="#c8c8c8"/>
    </g>
    <path d="M75 210H165" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M75 44H165" fill="none" stroke="#555" stroke-width="1.4"/><path d="M75 38V50M165 38V50" stroke="#555" stroke-width="1.4"/>
    <path d="M56 60V210" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(120, 34, "6cm", 14, "middle")}${T(4, 142, "10cm", 14)}`, 220);

  /* 예제 4 Mission 3: 모선 25cm, 높이 20cm, 밑면 반지름 15cm인 원뿔 */
  const coneTriple = svg("0 0 320 262", "밑면 반지름 15cm 높이 20cm 모선 25cm인 원뿔", `
    <path d="M160 52L60 200A100 24 0 0 0 260 200Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <path d="M160 52L260 200A100 24 0 0 1 60 200Z" fill="#7a7a7a" stroke="none"/>
    <path d="M60 200A100 24 0 0 1 260 200" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M160 52L60 200M160 52L260 200M60 200A100 24 0 0 0 260 200" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M160 52V200M60 200H160" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M148 200V188H160" fill="none" stroke="#222" stroke-width="1.3"/>
    <path d="M168 50Q290 98 266 196" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M70 110Q112 118 156 132" fill="none" stroke="#222" stroke-width="1.3"/>
    ${T(34, 106, "20cm", 15)}${T(278, 118, "25cm", 15)}${T(10, 204, "15cm", 15)}`, 330);

  /* 예제 4 Mission 4: 반지름 5cm, 높이 14cm인 원기둥의 1/6을 잘라낸 입체 */
  const notchedCylinder = svg("0 0 300 280", "밑면 반지름 5cm 높이 14cm인 원기둥에서 6분의 1을 잘라낸 입체도형", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M90 60V210A60 20 0 0 0 160.4 229.7V79.7A60 20 0 0 1 90 60Z" fill="#f2f2f2"/>
      <path d="M210 60V210A60 20 0 0 1 206.4 216.8V66.8A60 20 0 0 0 210 60Z" fill="#f2f2f2"/>
      <path d="M150 60L206.4 66.8V216.8L150 210Z" fill="#7d7d7d"/>
      <path d="M150 60L160.4 79.7V229.7L150 210Z" fill="#555"/>
      <path d="M150 60L160.4 79.7A60 20 0 1 1 206.4 66.8Z" fill="#fff"/>
    </g>
    <path d="M160.4 229.7A60 20 0 0 0 90 210" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M150 210L206.4 216.8" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4 4"/>
    <path d="M226 60Q238 130 214 216" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M186 58Q196 46 224 40" fill="none" stroke="#222" stroke-width="1.3"/>
    ${T(228, 38, "5cm", 14)}${T(236, 140, "14cm", 14)}`, 300);

  /* 예제 4 Mission 5: 지름과 높이를 2배로 늘이기 전의 원기둥 */
  const doubledCylinder = svg("0 0 250 280", "밑면의 지름 10cm 높이 15cm인 원기둥", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M60 60V210A55 18 0 0 0 170 210V60Z" fill="#8f8f8f"/>
      <ellipse cx="115" cy="60" rx="55" ry="18" fill="#cfcfcf"/>
    </g>
    <circle cx="115" cy="60" r="2.8" fill="#222"/>
    <path d="M115 60Q150 36 176 40" fill="none" stroke="#222" stroke-width="1.3"/>
    <path d="M182 74Q196 140 178 206" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(178, 36, "10cm", 14)}${T(192, 144, "15cm", 14)}`, 260);

  const entries = {
    "6-2s-u6-e2-exploration": {
      prompt: P("우진이는 생일날 쓸 고깔모자를 만들었다. 〈그림 1〉과 같이 도화지를 오려서 고깔모자를 만들었는데 〈그림 2〉와 같이 되었다. 〈그림 1〉에서 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + hatNet,
      answer: "162cm²",
      solution: P("원뿔의 밑면 둘레와 옆면 전개도의 부채꼴 호의 길이가 같다는 것을 이용해 부채꼴의 중심각과 넓이를 구한다. 직사각형의 넓이에서 부채꼴의 넓이를 빼면 색칠한 부분의 넓이이다.")
    },
    "6-2s-u6-e2-mission-4": {
      prompt: P("오른쪽 그림과 같이 밑면의 반지름이 5cm, 모선의 길이가 12cm인 원뿔이 있다. 모선 ㄱㄴ의 가운데 점이 ㄷ이고, 점 ㄴ에서 점 ㄷ까지의 길이가 가장 짧도록 선을 긋고 그 선과 선분 ㄱㄴ를 따라 원뿔의 옆면을 잘라 펼쳤을 때, 옆면 중에서 선분 ㄴㄷ의 아래 부분의 넓이를 구하여라. (단, 원주율: 3)") + coneShortest,
      answer: "162cm²",
      solution: P("옆면 전개도는 반지름이 모선의 길이인 부채꼴이고 중심각은 밑면의 반지름과 모선의 길이의 비로 구한다. 점 ㄴ에서 ㄷ까지 가장 짧은 선은 전개도에서 곧은 선분이므로, 부채꼴의 넓이에서 꼭짓점 ㄱ 쪽 삼각형의 넓이를 뺀 것이 아래 부분의 넓이이다.")
    },
    "6-2s-u6-e3-mission-2": {
      prompt: P("축구공은 구 모양의 회전체이다. 축구공의 반지름이 15cm일 때, 회전시킨 가장 작은 평면도형의 넓이를 구하여라. (원주율 : 3.14)"),
      answer: "353.25cm²",
      solution: P("구는 반원을 지름을 축으로 돌려 만든 회전체이므로 회전시킨 가장 작은 평면도형은 반지름이 같은 반원이다. 원의 넓이를 구해 반으로 나눈다.")
    },
    "6-2s-u6-e3-mission-6": {
      prompt: P("다음 회전체를 회전축에 수직인 평면으로 잘랐을 때 생기는 가장 큰 단면과 가장 작은 단면의 둘레의 합을 구하여라. (원주율 : 3.14)") + stackedCylinders,
      answer: "75.36cm",
      solution: P("회전축에 수직인 평면으로 자르면 단면은 원이다. 가장 큰 원과 가장 작은 원의 반지름을 그림에서 찾아 각각의 둘레를 구해 더한다.")
    },
    "6-2s-u6-e4-mission-2": {
      prompt: P("다음 그림은 원기둥을 반으로 잘라서 만든 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율:3.14)") + halfCylinder,
      answer: "182.46cm²",
      solution: P("겉넓이는 반원 모양의 밑면 두 개, 굽은 옆면, 잘린 직사각형 면의 넓이를 모두 더한 것이다. 잘린 면의 가로는 밑면의 지름과 같다.")
    },
    "6-2s-u6-e4-mission-3": {
      prompt: P("다음은 어떤 평면도형을 한 변을 기준으로 돌려 만든 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율 : 3.1)") + coneTriple,
      answer: "1860cm²",
      solution: P("원뿔의 겉넓이는 밑면의 넓이와 옆면의 넓이의 합이다. 옆면의 넓이는 모선의 길이와 밑면의 반지름, 원주율의 곱이다.")
    },
    "6-2s-u6-e4-mission-4": {
      prompt: P("다음 입체도형은 밑면의 반지름이 5cm인 원기둥의 1/6만큼을 잘라낸 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율:3.14)") + notchedCylinder,
      answer: "637 1/6cm²",
      solution: P("원기둥의 밑면 두 개와 옆면은 각각 6분의 5만 남고, 잘라낸 두 면이 직사각형으로 새로 생긴다. 남은 곡면 부분과 새로 생긴 두 면의 넓이를 모두 더한다.")
    },
    "6-2s-u6-e4-mission-5": {
      prompt: P("다음 원기둥의 밑면의 지름과 높이를 각각 2배로 늘여 새로운 원기둥을 만들었을 때, 새로 만든 원기둥의 겉넓이는 처음 원기둥의 겉넓이의 몇 배가 되는가? (원주율:3.14)") + doubledCylinder,
      answer: "4배",
      solution: P("처음 원기둥의 겉넓이와 지름·높이를 2배로 늘인 원기둥의 겉넓이를 각각 구해 비교한다. 밑면 두 개의 넓이와 옆면의 넓이가 각각 몇 배가 되는지 살펴본다.")
    }
  };

  const lockedReasons = {
    "6-2s-u6-e1-example-3": "확인 필요: 8cm 표식이 밑면의 지름인지 반지름인지와 실이 감긴 아래쪽 부분의 범위를 그림에서 확정하지 못했고, 책의 필기 답이 어느 해석의 독립 계산과도 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e1-example-4": "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열을 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e2-example-3": "확인 필요: 원문의 회전 횟수를 다시 읽었으나 책의 필기 풀이가 지문의 횟수와 다른 값에 근거하고 있어 필기 답과 독립 계산이 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e2-example-4": "확인 필요: 답이 전개도 위에 그리는 선분인데 이 교재 6-2 실력에는 그림 답을 열어 둔 선례가 없고 답 그림 처리 방식이 정해지지 않아 잠금을 유지합니다. 원문 그림에는 답 선이 없어야 합니다.",
    "6-2s-u6-e3-exploration": "확인 필요: 책에 최종 답이 적혀 있지 않고 계산 줄이 일부뿐이어서 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-example-1": "확인 필요: 답이 입체도형의 겨냥도 그림이며, 이 교재 6-2 실력에서 그림 답을 여는 처리 방식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-example-2": "확인 필요: 회전체 그림의 치수 표식이 어두운 그림과 필기에 가려 단면 도형의 치수를 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-example-3": "확인 필요: 그림 속 치수 표식의 의미와 단면의 범위를 확정하지 못했고 필기 식도 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-example-4": "확인 필요: 그림의 치수를 다시 읽고 독립 계산했으나 책의 필기 답 중 하나가 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-1": "확인 필요: 답이 평면도형과 회전축을 그리는 그림이며, 이 교재 6-2 실력에서 그림 답을 여는 처리 방식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-3": "확인 필요: 원뿔 그림의 6cm 표식이 밑면의 반지름인지 지름인지 인쇄 그림만으로 확정하지 못해 독립 계산을 확정하지 못했습니다. 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-4": "확인 필요: 책에 서로 다른 필기 답이 여러 개 적혀 있고 취소선이 겹쳐 최종 필기 답을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-5": "확인 필요: 그림 가의 치수 표식이 겹쳐 있어 판독하지 못해 독립 계산을 확정하지 못했습니다. 잠금을 유지합니다.",
    "6-2s-u6-e4-exploration": "확인 필요: 책의 필기 계산이 여러 번 고쳐 적혀 있고 최종 답이 적혀 있지 않아 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-1": "확인 필요: 전개도의 치수 표식을 다시 읽고 독립 계산했으나 책의 필기 풀이가 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e4-example-2": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-3": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-4": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-mission-6": "확인 필요: 책에 필기 답이 여러 개 적혀 있고 취소선이 겹쳐 최종 필기 답을 확정하지 못해 잠금을 유지합니다."
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: openReason })),
    ...Object.keys(lockedReasons).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: lockedReasons[sourceItemId] }))
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of items) {
    const item = entries[review.sourceItemId];
    if (!item) continue;
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6단원 Sonnet 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 27) throw new Error("6단원 Sonnet 검수 묶음은 잠긴 본책 문항 27개를 모두 다뤄야 합니다.");
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`6단원 Sonnet 검수 대상 상태 오류: ${review.sourceItemId}`);
      type.reviewReason = review.reason;
      if (!review.verified) continue;
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, entries, apply };
  return api;
});
