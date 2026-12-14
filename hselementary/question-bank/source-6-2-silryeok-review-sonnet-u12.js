// 2026-12-14: 6-2 실력 1·2단원 잠긴 본책 문항 34개 재검수(고해상도 재렌더·원문 재전사·독립 계산·필기 대조).
// 열린 문항은 원문 prompt·answer·solution 을 이 파일에서 함께 등록한다(앞선 originals 묶음의 빈 답을 덮어쓴다).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U12 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.3em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const box = `<span style="display:inline-block;width:1.25em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
  const cell = (content, extra = "") => `<td style="padding:2px 7px;min-width:1.4em;${extra}">${content}</td>`;
  const ruleTop = "border-top:1.5px solid #222;";
  const longDivision = `<table class="source62-long-division" role="img" aria-label="나눗셈의 세로셈: 몫 8.㉣, 나누는 수 ㉠㉡, 나누어지는 수 39㉢.1, 곱의 세 자리는 빈칸, 그 아래 141, 141, 0" style="border-collapse:collapse;margin:10px auto;font-size:20px;text-align:center"><tbody>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("")}${cell("8")}${cell(".")}${cell("㉣")}</tr>`
    + `<tr>${cell("㉠", "padding-right:2px")}${cell("㉡", "padding-left:2px")}${cell("3", "border-left:1.5px solid #222;" + ruleTop)}${cell("9", ruleTop)}${cell("㉢", ruleTop)}${cell(".", ruleTop)}${cell("1", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell(box)}${cell(box)}${cell(box)}${cell("")}${cell("")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("1")}${cell("4")}${cell("")}${cell("1")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("1")}${cell("4")}${cell("")}${cell("1")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("")}${cell("")}${cell("")}${cell("0")}</tr>`
    + `</tbody></table>`;

  const heldNoHand = "확인 필요: 책에 풀이·답 필기가 없어 독립 계산과 대조할 수 없어 잠금을 유지합니다.";
  const heldMismatch = "확인 필요: 원문 문장·수를 확대해 다시 대조하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다.";
  const heldMulti = "확인 필요: 필기 답 상자가 서로 다른 값으로 둘 이상 적혀 있어 최종 답을 정할 수 없어 잠금을 유지합니다.";
  const heldStop = "확인 필요: 책의 필기 풀이가 최종 답에 이르기 전에 끝나 독립 계산과 대조할 수 없어 잠금을 유지합니다.";
  const releasedReason = "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";

  const originals = {
    "6-2s-u1-e1-example-2": {
      prompt: P("다음 두 식의 계산 결과가 같을 때, □ 안에 알맞은 수를 구하여라.") + L(`(가) ${M(2, 2, 5)} ÷ □ × ${F(1, 4)}　　(나) ${F(5, 6)} ÷ ${M(1, 2, 3)} × ${F(4, 5)}`),
      answer: "1 1/2",
      solution: P(`(나)를 계산하면 ${F(5, 6)} ÷ ${F(5, 3)} × ${F(4, 5)} = ${F(2, 5)}이다. (가)에서 ${F(12, 5)} × ${F(1, 4)} = ${F(3, 5)}이므로 ${F(3, 5)} ÷ □ = ${F(2, 5)}이고 □ = ${F(3, 5)} ÷ ${F(2, 5)} = ${M(1, 1, 2)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-5": {
      prompt: P(`${F(11, 19)}의 분모와 분자에 각각 같은 수를 더한 후 ${M(1, 5, 8)}를 곱하였더니 ${M(1, 1, 8)}이 되었다. ${F(11, 19)}의 분모와 분자에 더한 수는 얼마인가?`),
      answer: "7",
      solution: P(`더한 후의 분수는 ${M(1, 1, 8)} ÷ ${M(1, 5, 8)} = ${F(9, 8)} ÷ ${F(13, 8)} = ${F(9, 13)} = ${F(18, 26)}이다. 분자는 11에서 18이 되고 분모는 19에서 26이 되었으므로 더한 수는 7이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-example-3": {
      prompt: P("준우와 민경이는 각자 가진 4장의 수 카드 중 3장을 골라 대분수를 만들었다. 두 사람이 만들 수 있는 대분수로 몫이 가장 큰 나눗셈식을 만들고, 그때의 몫을 구하여라.") + L(`준우: ${cards([3, 4, 5, 8])}　　민경: ${cards([4, 5, 6, 7])}`),
      answer: "2 5/21",
      solution: P(`나누어지는 수는 크고 나누는 수는 작아야 하므로, 한 사람의 가장 큰 대분수를 다른 사람의 가장 작은 대분수로 나눈다. 민경이의 가장 큰 대분수는 ${M(7, 5, 6)}, 준우의 가장 작은 대분수는 ${M(3, 4, 8)}이다. ${M(7, 5, 6)} ÷ ${M(3, 4, 8)} = ${F(47, 6)} × ${F(2, 7)} = ${F(47, 21)} = ${M(2, 5, 21)}이다. (준우의 ${M(8, 4, 5)}를 민경이의 ${M(4, 5, 7)}로 나누면 2보다 작다.)`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-4": {
      prompt: P(`2분 20초 동안 3.5km를 달리는 자동차가 있다. 이 자동차가 ${M(47, 1, 4)}km를 달리는 데 5.4L의 휘발유를 사용했다면 같은 빠르기로 ${F(2, 3)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가?`),
      answer: "6 6/7L",
      solution: P(`2분 20초는 ${M(2, 1, 3)}분이므로 1분에 3.5 ÷ ${F(7, 3)} = 1.5km를 달린다. ${F(2, 3)}시간은 40분이므로 1.5 × 40 = 60km를 달린다. ${M(47, 1, 4)}km에 5.4L를 쓰므로 1km에는 5.4 ÷ ${F(189, 4)} = ${F(4, 35)}L가 필요하다. 따라서 60 × ${F(4, 35)} = ${F(48, 7)} = ${M(6, 6, 7)}L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u2-e1-example-2": {
      prompt: `<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인지 구하여라.</p><p>12.25 ÷ 2.8 &lt; ㉠ × 1.69 &lt; 18.56 ÷ 3.2</p>`,
      answer: "8개",
      solution: `<p>12.25 ÷ 2.8 = 4.375, 18.56 ÷ 3.2 = 5.8이므로 4.375 &lt; ㉠ × 1.69 &lt; 5.8이다. 이를 만족하는 ㉠은 약 2.59보다 크고 약 3.43보다 작다. 소수 한 자리 수는 2.6, 2.7, 2.8, 2.9, 3.1, 3.2, 3.3, 3.4의 8개이다. (3.0은 소수 한 자리 수가 아니다.)</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-example-4": {
      prompt: `<p>어떤 수를 반올림하여 백의 자리까지 나타내면 300, 올림하여 십의 자리까지 나타내면 290, 반올림하여 일의 자리까지 나타내면 280이 된다. 어떤 수의 소수 첫째 자리 숫자는 십의 자리 숫자가 나타내는 수의 ${F(1, 20)}이다. 소수 한 자리 수인 어떤 수를 7.01로 나눈 몫을 구하여라.</p>`,
      answer: "40",
      solution: `<p>올림하여 십의 자리까지 290이므로 280보다 크고 290 이하이고, 반올림하여 일의 자리까지 280이므로 280.5보다 작다. 십의 자리 숫자 8이 나타내는 수는 80이고 그 ${F(1, 20)}은 4이므로 소수 첫째 자리 숫자는 4이다. 어떤 수는 280.4이고 280.4 ÷ 7.01 = 40이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-1": {
      prompt: `<p>10.36 ÷ 1.4보다 몫이 큰 것을 모두 찾아 기호를 써라.</p><p>㉠ 0.1036 ÷ 1.4　㉡ 1.036 ÷ 0.014　㉢ 103.6 ÷ 1.4</p><p>㉣ 1.036 ÷ 1.4　㉤ 10.36 ÷ 0.14　㉥ 0.1036 ÷ 0.014</p>`,
      answer: "㉡, ㉢, ㉤",
      solution: `<p>10.36 ÷ 1.4 = 7.4이다. 나누어지는 수와 나누는 수에 같은 수를 곱해도 몫은 같다. ㉥은 10.36 ÷ 1.4와 몫이 같고, ㉡·㉢·㉤은 몫이 74이며, ㉠은 0.074, ㉣은 0.74이다. 따라서 7.4보다 큰 것은 ㉡, ㉢, ㉤이다.</p>`,
      resultContract: "ordered-set"
    },
    "6-2s-u2-e1-mission-3": {
      prompt: `<p>소수 2.5에 소수 한 자리 수 ㉠을 곱하면 3보다 크고 10보다 작은 자연수가 된다. ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "5개",
      solution: `<p>곱은 4, 5, 6, 7, 8, 9 중 하나이고 ㉠ = (곱) ÷ 2.5이다. ㉠은 1.6, 2, 2.4, 2.8, 3.2, 3.6인데 2는 소수 한 자리 수가 아니므로 제외하면 5개이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-4": {
      prompt: `<p>어떤 수에 2.73을 더한 후 8.4로 나누어야 할 것을 잘못하여 2.73을 뺀 후 8.4를 곱했더니 511.56이 되었다. 바르게 계산했을 때의 값은 얼마인가?</p>`,
      answer: "7.9",
      solution: `<p>잘못 계산한 식은 (□ − 2.73) × 8.4 = 511.56이므로 □ − 2.73 = 511.56 ÷ 8.4 = 60.9이고 □ = 63.63이다. 바르게 계산하면 (63.63 + 2.73) ÷ 8.4 = 66.36 ÷ 8.4 = 7.9이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-5": {
      prompt: `<p>수 카드 ${cards([6, 7, 0, 1, 2, 5, 8])} 중에서 6장을 골라 한 번씩 사용하여 몫이 가장 큰 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 클 때의 몫을 구하여라.</p>`,
      answer: "73",
      solution: `<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만든다. 나누어지는 수는 8.76, 나누는 수는 0.12이다. 8.76 ÷ 0.12 = 73이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-6": {
      prompt: `<p>다음 나눗셈의 계산에서 ㉠, ㉡, ㉢, ㉣은 서로 다른 숫자이다. ㉠+㉡+㉢+㉣의 값을 구하여라.</p>${longDivision}`,
      answer: "14",
      solution: `<p>마지막 계산에서 (나누는 수) × ㉣ = 141이고 141 = 47 × 3이므로 나누는 수는 47, ㉣ = 3이다. 따라서 ㉠ = 4, ㉡ = 7이다. 47 × 8 = 376이므로 39㉢ − 376 = 14에서 ㉢ = 0이다. ㉠+㉡+㉢+㉣ = 4 + 7 + 0 + 3 = 14이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-1": {
      prompt: `<p>&lt; 2.36 &gt; = 3, &lt; 4.1 &gt; = 5와 같이 &lt; &gt;는 올림하여 일의 자리까지 나타낸 것이고, ‖6.39‖ = 6.4, ‖8.194‖ = 8.2와 같이 ‖ ‖는 반올림하여 소수 첫째 자리까지 나타낸 것일 때 다음을 계산하여라.</p><div style="text-align:center">&lt; &lt; 3.8 × 2.7 &gt; ÷ ‖8.8 ÷ 0.75‖ &gt;</div>`,
      answer: "1",
      solution: `<p>3.8 × 2.7 = 10.26이므로 &lt; 10.26 &gt; = 11이다. 8.8 ÷ 0.75 = 11.733…이므로 ‖ ‖ 안의 값은 11.7이다. 11 ÷ 11.7 = 0.940…이고 &lt; 0.940… &gt; = 1이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-5": {
      prompt: `<p>48.2 ÷ ㉠의 몫을 올림하여 소수 첫째 자리까지 나타내면 6.4가 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "11개",
      solution: `<p>올림하여 6.4가 되려면 몫은 6.3보다 크고 6.4 이하이다. 48.2 ÷ 6.4 = 7.53125…, 48.2 ÷ 6.3 = 7.650…이므로 ㉠은 7.53125… 이상 7.650… 미만이다. 소수 두 자리 수는 7.54부터 7.65까지 12개인데, 7.60은 소수 두 자리 수가 아니므로 제외하면 11개이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-6": {
      prompt: `<p>가로가 15.05cm, 세로가 19.35cm, 높이가 25.8cm인 직육면체 모양의 상자가 있다. 이 상자에 한 모서리의 길이가 2.15cm인 정육면체를 넣으려고 한다. 넣을 수 있는 정육면체는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>`,
      answer: "756개",
      solution: `<p>가로에는 15.05 ÷ 2.15 = 7개, 세로에는 19.35 ÷ 2.15 = 9개, 높이에는 25.8 ÷ 2.15 = 12개를 놓을 수 있다. 7 × 9 × 12 = 756개이다.</p>`,
      resultContract: "single-value"
    }
  };

  // handwriting: match | mismatch | unclear. 잠금 사유에는 정답 값을 쓰지 않는다.
  const open = (id, contract, independent = true) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent, handwriting: "match", contract, reason: releasedReason });
  const held = (id, contract, handwriting, reason, independent = true) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: false, independent, handwriting, contract, reason });
  const items = [
    held("6-2s-u1-e1-exploration", "multi-part-open-response", "unclear", "확인 필요: 소문항 (3)·(4)가 서술·글짓기라 응답 형식이 정해지지 않아 잠금을 유지합니다. 원문의 기호 분수 표기는 바로잡아 등록했습니다."),
    open("6-2s-u1-e1-example-2", "single-value"),
    open("6-2s-u1-e1-mission-5", "single-value"),
    held("6-2s-u1-e2-exploration", "single-value", "unclear", heldStop),
    held("6-2s-u1-e2-example-2", "ordered-pair", "mismatch", heldMismatch),
    held("6-2s-u1-e2-example-4", "single-value", "mismatch", heldMismatch),
    open("6-2s-u1-e3-example-3", "single-value"),
    held("6-2s-u1-e5-example-4", "single-value", "unclear", heldNoHand),
    held("6-2s-u1-e6-exploration", "single-value", "mismatch", heldMismatch),
    held("6-2s-u1-e6-example-2", "single-value", "unclear", heldMulti),
    held("6-2s-u1-e6-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u1-e6-example-4", "ordered-list", "unclear", heldNoHand),
    open("6-2s-u1-e6-mission-4", "single-value"),
    open("6-2s-u2-e1-example-2", "single-value"),
    open("6-2s-u2-e1-example-4", "single-value"),
    open("6-2s-u2-e1-mission-1", "ordered-set"),
    open("6-2s-u2-e1-mission-3", "single-value"),
    open("6-2s-u2-e1-mission-4", "single-value"),
    open("6-2s-u2-e1-mission-5", "single-value"),
    open("6-2s-u2-e1-mission-6", "single-value"),
    held("6-2s-u2-e2-mission-6", "single-value", "unclear", heldMulti),
    held("6-2s-u2-e3-example-1", "single-value", "mismatch", "확인 필요: 인쇄된 요구 단위와 책의 필기 답의 단위·값이 맞지 않아 잠금을 유지합니다."),
    held("6-2s-u2-e3-example-2", "single-value", "unclear", heldStop),
    held("6-2s-u2-e3-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e3-example-4", "single-value", "unclear", heldNoHand),
    open("6-2s-u2-e3-mission-1", "single-value"),
    open("6-2s-u2-e3-mission-5", "single-value"),
    open("6-2s-u2-e3-mission-6", "single-value"),
    held("6-2s-u2-e4-example-1", "multi-part", "mismatch", heldMismatch),
    held("6-2s-u2-e4-example-3", "single-value", "mismatch", heldMismatch),
    held("6-2s-u2-e6-example-1", "single-value", "unclear", heldStop),
    held("6-2s-u2-e6-example-2", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e6-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e6-example-4", "single-value", "unclear", heldNoHand)
  ];

  // 누적 수치(직전 묶음 40차 기준에서 이 묶음이 바꾼 만큼 반영).
  const integrityPatch = {
    itemsDirectlyCompared: 339,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 256,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 252,
    fixedOriginalVerifiedItems: 203,
    verifiedCopiedItems: 1,
    lockedItems: 730,
    handwrittenAnswerMismatches: 22,
    handwrittenAnswerUnclear: 106
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 1·2단원 재검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    if (items.length !== 34 || new Set(items.map(item => item.sourceItemId)).size !== 34
      || items.filter(item => item.verified).length !== 14
      || items.some(item => item.verified !== Boolean(originals[item.sourceItemId]))
      || items.some(item => !item.verified && !item.reason.includes("확인 필요"))
      || Object.values(originals).some(entry => !entry.prompt || !entry.answer || !entry.solution)) {
      throw new Error("6-2 실력 1·2단원 재검수 묶음의 항목 수·열림 수·원문 등록이 맞지 않습니다.");
    }
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`재검수 대상 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
      const original = originals[review.sourceItemId];
      if (original) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          prompt: original.prompt,
          answer: original.answer,
          solution: original.solution,
          resultContract: original.resultContract,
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
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});
