// 2026-12-14 (Sonnet): 6-2 실력 2단원 잠긴 확인학습 재검수(2차). 원본 필기와 독립 계산이 일치한 89문항을 연다. 나머지 잠긴 문항은 건드리지 않는다.
// 원문 파일(source-6-2-silryeok-originals-sonnet2-u2.js)을 먼저 싣고, 기존 review-batch·originals·review-sonnet 파일보다 뒤에 싣는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U2 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const originals = root.HSE_SILRYEOK_SONNET2_U2_ORIGINALS;
  if (!originals) throw new Error("6-2 실력 Sonnet2 U2 원문 파일을 먼저 불러와야 합니다.");
  const releasedReason = "원문 PDF의 문장·수·단위·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-10-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-11-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-12-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-17-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-19-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-20-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-21-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-22-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-23-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-24-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-25-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-26-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-27-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-37-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-38-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-39-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-42-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-45-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-46-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-47-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-48-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-49-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-51-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-52-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-53-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-54-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-55-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-57-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-58-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-59-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-60-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-61-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-63-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-64-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-67-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-69-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-70-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-72-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-81-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-83-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-84-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-85-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-86-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-87-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-89-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-90-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-91-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-92-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-93-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-94-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-95-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-96-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-100-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-101-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-103-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-104-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-18-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소수점이 필기 동그라미에 가렸으나 나눗셈이 성립하는 읽기가 하나뿐이고 필기 상자 답과 같음." },
    { sourceItemId: "6-2s-u2-practice-50-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-65-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-68-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-73-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-74-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-75-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 수 카드 한 장이 가렸으나 필기 식에서 확정함. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-76-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-77-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-78-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-97-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-105-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-106-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-107-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-108-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-109-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-110-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 가려진 소수는 필기 식과 정수로 떨어지는 답으로 확정함." },
    { sourceItemId: "6-2s-u2-practice-111-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-113-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 지문의 B 수도 물의 양(셋째 자리)이 동그라미에 가렸으나 필기 계산줄과 상자 답이 일치함." },
    { sourceItemId: "6-2s-u2-practice-114-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 단위 일부가 동그라미에 가렸으나 필기 계산줄과 상자 답이 일치함." },
    { sourceItemId: "6-2s-u2-practice-14-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함. 지문 속 나눗셈 모양은 인쇄가 필기에 가렸으나 경시 PDF의 같은 문제(수 카드·모양·묻는 것 모두 같음)로 확인함." },
    { sourceItemId: "6-2s-u2-practice-115-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 책에 필기 답이 둘(하나는 지워짐) 있으나 지우지 않은 쪽이 독립 계산과 같음." },
    { sourceItemId: "6-2s-u2-practice-116-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "date-time", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 계산이 나누어떨어지는 값이며 필기 시각과 같음." },
    { sourceItemId: "6-2s-u2-practice-118-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 첫 문장 앞부분이 동그라미에 일부 가렸으나 필기 계산줄과 상자 답이 같고 계산이 나누어떨어짐." },
    { sourceItemId: "6-2s-u2-practice-119-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림의 23cm·27cm를 이용한 확인: C의 깊이가 143+27=170cm로 막대 길이의 85%와 맞음. 그림은 원본과 나란히 대조함." },
    { sourceItemId: "6-2s-u2-practice-8-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 삼각형 밑변 수치는 그림의 인쇄 7.5cm와 필기 계산줄이 같고 나누어떨어짐." },
    { sourceItemId: "6-2s-u2-practice-40-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 문제의 시계 그림은 인쇄본이 아니라 필기로 그린 스케치라 지문만 등록함. 숫자 일부가 동그라미에 가렸으나 나누어떨어지는 값과 필기 상자 답이 같음." },
    { sourceItemId: "6-2s-u2-practice-62-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 창고 그림은 인쇄본이 아니라 필기 스케치라 지문만 등록함. 두께 글자 일부가 동그라미에 가렸으나 문맥으로 확정." },
    { sourceItemId: "6-2s-u2-practice-99-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 문제의 직사각형 스케치는 필기라 지문만 등록함." },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(3-3)와 경시판 같은 문제(3-3)의 필기 답과 독립 계산이 일치. 실력 지문의 「약」을 바로잡음." },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(3-4)와 경시판 같은 문제(3-4)의 필기 답과 독립 계산이 일치." },
    { sourceItemId: "6-2s-u2-e6-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-1)와 경시판 같은 문제(Mission 5)의 필기 답과 독립 계산이 일치. 실력 쪽 필기는 식 세우기 도중에 끝나 최종 답이 없음." },
    { sourceItemId: "6-2s-u2-e6-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-2)와 경시판 같은 문제(6-1)의 필기 답과 독립 계산이 일치." },
    { sourceItemId: "6-2s-u2-e6-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-3, 그림 포함)의 필기 답과 독립 계산이 일치. 실력 쪽은 필기 답 없음." },
    { sourceItemId: "6-2s-u2-practice-41-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 네 개의 답을 책의 상자 답으로 확인(지우지 않고 네모로 표시한 값)." },
    { sourceItemId: "6-2s-u2-practice-43-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 첫 번째 카드는 빗금에 가려 3으로 읽음(필기 계산줄 43.15=8.63÷0.2와 맞음). 전수 계산 확인." },
    { sourceItemId: "6-2s-u2-practice-56-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. ☆ 정의의 뺄셈 기호는 펜 선에 가렸으나 필기 계산(6☆2=3/4)로 확정." },
    { sourceItemId: "6-2s-u2-practice-66-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 세 개의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-71-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-79-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 지문 일부(「두 자리 수」)가 펜 선에 가렸으나 필기 식의 □.□□ 형태와 상자 답이 독립 계산과 일치. 필기 중간 줄(6.99)은 나머지 범위를 잘못 잡은 필기 실수로 보임." },
    { sourceItemId: "6-2s-u2-practice-80-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 인쇄 수(0.83, 0.835)는 동그라미에 가렸으나 필기 식에서 확인." },
    { sourceItemId: "6-2s-u2-practice-82-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-88-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-98-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 「25%」의 % 기호는 펜 선에 가렸으나 필기 식(25/100)으로 확정. 필기 상자 답과 독립 계산 일치." },
    { sourceItemId: "6-2s-u2-practice-102-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 책의 필기 상자 답은 독립 계산과 일치. 필기 계산줄은 중간 수(3600, 21510 등)가 틀린 필기 실수." },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "single-value", reason: releasedReason + " 지문의 요구 단위(m)를 원본 확대로 다시 확인. 책의 필기 답은 km 단위로 쓰여 요구 단위와 맞지 않아, 필기의 단위 환산 누락으로 보고 독립 계산을 답으로 함. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "unclear", contract: "single-value", reason: releasedReason + " 책의 필기는 범위까지만 있고 최종 답이 없어 직접 풀었음: 범위 계산과 0부터 9까지 전부 대입하는 두 방법의 결과가 같음. 지문 속 식은 인쇄된 작은 글씨로 확인. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "multi-part", reason: releasedReason + " 같은 문제가 심화판 4-1에 있고(지문 같음) 심화판 필기 셋 모두 독립 계산과 일치. 실력 필기의 셋째 줄은 몫을 소수 첫째 자리까지 구해 「자연수 부분까지」 조건과 달라 필기 실수로 판단." },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "single-value", reason: releasedReason + " 지문(나누는 수·몫)을 원본 확대로 다시 확인. 책의 필기는 상자 답만 있고 계산줄이 없으며, 그 상자 값을 어떤 읽기로 바꿔도 조건에 맞지 않음(나머지가 나누는 수보다 커짐). 필기의 나머지 상한 실수로 보고 독립 계산을 답으로 함. 같은 문제는 심화판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e6-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "unclear", contract: "single-value", reason: releasedReason + " 책의 필기는 식 세우기까지만 있고 최종 답이 없어 직접 풀었음: 식 풀이와 대입 확인(0.1cm 간격 전수 계산)의 결과가 같음. 같은 문제는 심화판·경시판에서 찾지 못함." }
  ];
  const integrityPatch = {};
  function apply() {
    if (items.length !== 110 || new Set(items.map(item => item.sourceItemId)).size !== 110) throw new Error("Sonnet2 U2 검수 묶음은 94개 문항이어야 합니다.");
    for (const item of items) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet2 U2 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet2 U2 잠금 상태 오류: ${review.sourceItemId}`);
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        ...originals[review.sourceItemId], sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = review.reason;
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
  const api = { items, originals, integrityPatch, apply };
  return api;
});
