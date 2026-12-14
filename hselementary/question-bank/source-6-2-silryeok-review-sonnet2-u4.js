// 2026-12-14 (Sonnet, 2차): 6-2 실력 4단원 확인학습·본책 잠금 문항 재검수. 새 원문 두 종(경시 답지·심화) 필기와 실력 필기를 함께 대조했다.
// 원문 파일(source-6-2-silryeok-originals-sonnet2-u4.js) 뒤, 기존 검수 묶음 뒤에 실려 앞의 판정을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U4 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const items = [
    { sourceItemId: "6-2s-u4-practice-1-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-2-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-4-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-6-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-8-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-10-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-11-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-12-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 그림 위 필기와 겹쳐 그림의 점 위치와 조건 일부(넓이의 비의 뒷수)를 판독할 수 없어 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-14-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-15-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 문장 중간의 글자가 필기 동그라미에 가려 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-16-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-17-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "multi-part", reason: "확인 필요: 소문항 (3), (4)의 인쇄 수(소수의 정수 부분·분수의 분모)가 필기 동그라미에 가려 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-18-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-19-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-20-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-21-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-22-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-23-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-24-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-25-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-26-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 그림(세 부분으로 나누어진 땅)의 나눈 선이 스캔에서 검게 뭉쳐 그림 구조를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-27-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-28-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제(경시 24번)의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-29-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제(경시 33번)의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-31-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-32-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-34-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-35-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-36-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-37-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 그림에서 사다리꼴의 윗변 모양이 평행선과 겹쳐 있어 그림 구조를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-38-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 그림이 항아리를 찍은 사진·삽화 형태이고 문장 중 분수의 분자가 필기와 겹쳐 원문 그림과 수를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-39-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제(경시 44번)의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-40-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-41-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제(경시 45번)의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-42-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 문장 첫머리의 연속하는 수의 개수가 필기 동그라미에 가려 원문 전사와 독립 계산을 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-43-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-44-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 풀이 줄(비의 방향을 달리 세운 식)과 필기 답이 서로 달라 판독 결과를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-45-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-46-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-47-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-48-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-49-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-50-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판·경시판 같은 문제(경시 46번)의 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-51-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-52-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-53-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-54-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 문장 속 비의 수와 길이가 스캔에서 검게 뭉개져 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-55-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-56-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-57-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기가 문장 위에 겹쳐 문장 일부와 ㉠·㉡의 조건을 판독할 수 없어 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-58-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-59-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-60-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "ordered-list", reason: "확인 필요: 첫 식의 곱하는 수 하나가 필기 동그라미에 가려 원문 전사를 확정하지 못했습니다. 2026-12-14 2차 재검수." },
    { sourceItemId: "6-2s-u4-practice-61-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false },
    { sourceItemId: "6-2s-u4-practice-62-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "원문을 다시 대조하고 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다(실력판 필기 답과 독립 계산 일치). 공식 출판사 답안지는 미확인.", transcriptionFixed: false }
  ];
  const integrityPatch = {};

  function apply() {
    const originals = root.HSE_SILRYEOK_SONNET2_U4_ORIGINALS || {};
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet2 U4 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || type.copyOfTypeId) throw new Error(`Sonnet2 U4 유형 오류: ${review.sourceItemId}`);
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...originals[review.sourceItemId], sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.verified ? true : Boolean(type.fixedOriginalRegistered);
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
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
