// 2026-12-14: 6-2 실력 1단원 잠긴 문항 2차 재검수 판정(확인학습 + 본책). 원문은 source-6-2-silryeok-originals-sonnet2-u1.js 에 있다.
// 열린 문항은 원문 전사·독립 계산·책의 필기 답이 모두 맞은 것만이다. 잠금 사유에는 정답 값을 쓰지 않는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U1 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    {"sourceItemId": "6-2s-u1-practice-1-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-5-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-7-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-9-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-13-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문 ㉠, ㉢ 식의 일부 수가 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-29-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-30-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문 정의식의 일부가 필기 동그라미에 가려지고 필기 풀이도 끝까지 이어지지 않아 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-31-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-32-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-33-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문 분수식이 필기 답 상자와 겹쳐 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-34-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-37-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-38-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-set", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-39-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-40-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-41-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-42-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-43-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-44-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-45-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-46-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문 첫 대분수의 자연수 부분이 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-47-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-48-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-49-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문의 대분수 두 개가 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-50-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-51-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-52-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-53-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 그림에 사다리꼴의 높이가 보이지 않아 문제 조건을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-54-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-55-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-56-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-57-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-58-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-59-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-60-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-61-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-62-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-63-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문의 대분수 두 개가 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-64-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-65-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문 동성이의 분수 중 분자가 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-66-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-67-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-68-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-69-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-70-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-71-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문의 분수와 문항 번호가 필기 표시에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-72-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-73-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-74-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-75-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-76-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-77-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-78-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-79-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-80-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 책의 필기 답 상자와 독립 계산이 일치하지 않아 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-81-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-82-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-83-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-84-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-85-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-86-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 일곱 소문항 중 여러 곳의 수가 필기 동그라미에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-87-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-88-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 필기 중간 줄과 답 상자의 값이 서로 달라 책의 필기가 일관되지 않아 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-89-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-list", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-90-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문의 분수가 필기에 가려지고 필기 답과 계산 줄이 이어지지 않아 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-91-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-92-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 책의 필기 계산 줄과 답 상자가 서로 다른 값이어서 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-93-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-94-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-95-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-96-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-97-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 도형 그림을 원본과 나란히 대조·재현하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-98-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 도형 그림을 원본과 나란히 대조·재현하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-99-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-100-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-101-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-102-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-103-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-104-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-105-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 원문의 할인 분수와 이익 금액 일부가 필기 표시에 가려져 식을 확정하지 못해 잠금을 유지합니다."},
    {"sourceItemId": "6-2s-u1-practice-106-original", "candidateTypeId": null, "sourceReadable": true, "verified": false, "independent": true, "handwriting": "unclear", "contract": "single-value", "reason": "확인 필요: 그림의 치수와 정사각형 한 변의 분수 일부가 가려져 있어 그림 대조를 마치지 못해 잠금을 유지합니다."}
  ];

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 1단원 2차 재검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const originals = root.HSE_SILRYEOK_SONNET2_U1_ORIGINALS || {};
    if (new Set(items.map(item => item.sourceItemId)).size !== items.length
      || items.some(item => item.verified !== Boolean(originals[item.sourceItemId]))
      || items.some(item => !item.verified && !item.reason.includes("확인 필요"))
      || Object.values(originals).some(entry => !entry.prompt || !entry.answer || !entry.solution)) {
      throw new Error("6-2 실력 1단원 2차 재검수 묶음의 열림 수·원문 등록이 맞지 않습니다.");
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

  const api = { items, apply };
  return api;
});
