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
    {"sourceItemId": "6-2s-u1-practice-13-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-list", "reason": "원문 식을 확대 재대조하고 가려진 부분은 심화 문서의 같은 식으로 확인했으며(서두 문장 표현만 다름), 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-29-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-30-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 정의식 가운데 부호와 답을 사용자가 원본을 직접 보고 확인한 결정으로 확정했고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-31-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-32-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-33-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 식은 심화 인쇄본의 같은 문제로 확정했고, 독립 계산이 실력 필기 풀이·답과 일치합니다. 심화 필기는 풀이 없이 답만 있고 독립 계산과 다른 값이 분자 계산의 실수로 설명되어 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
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
    {"sourceItemId": "6-2s-u1-practice-46-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 대분수의 자연수 부분은 필기 계산 줄과 답 상자가 모두 같은 값을 가리켜 확정했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-47-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-48-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-49-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 두 대분수는 필기 계산 줄과 답 상자가 모두 같은 값을 가리켜 확정했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-50-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-51-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-52-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-53-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "그림에서 가려진 높이는 심화 문서의 같은 문제와 책의 필기 식으로 확인했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-54-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-55-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-56-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-57-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-58-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-59-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-60-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-61-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-62-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-63-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-64-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-65-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "경시 답지와 심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-66-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-67-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-68-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-69-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-70-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-71-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-72-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-73-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-74-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-75-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-76-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-77-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-78-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-79-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-80-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문은 심화 인쇄본의 같은 문제로 확정했고, 독립 계산이 심화 필기·교정 표시와 일치합니다. 실력 답 상자는 풀이 줄과 맞지 않는 분모 옮겨 쓰기 실수로 판단해 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-81-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-82-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-83-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-84-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-85-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-86-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문은 심화 인쇄본의 같은 문제로 확정했고, 일곱 소문항의 독립 계산이 실력 필기 답과 모두 일치합니다. 심화 필기와 다른 두 곳은 하나는 지움 표시가 있고 하나는 역수를 취하지 않은 실수로 설명되어 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-87-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-88-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "그림 칸의 수를 확대 재대조해 확정했고, 독립 계산이 필기 답 상자와 일치합니다. 필기 중간 줄에서 ㉠ 값을 칸에 적힌 수로 잘못 옮긴 계산 실수라 중간 줄은 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-89-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-list", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-90-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 가려진 기계 생산량과 일수를 사용자가 원본을 직접 보고 확인한 결정으로 확정했고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-91-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-92-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산이 필기 답 상자와 일치합니다. 필기 둘째 줄은 나누어 받은 길이를 쓰지 않은 계산 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-93-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-94-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-95-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-96-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-97-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 도형의 길이 표시·점선 높이·색칠 범위를 사용자가 원본을 직접 보고 확인한 결정으로 확정해 그림을 다시 그렸고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-98-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수·그림을 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-99-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-100-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-101-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-102-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-103-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-104-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-105-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 할인 분수와 이익 금액은 필기 식과 답 상자가 같은 값을 가리켜 확정했습니다. 필기 첫 식은 원가를 빼는 항이 빠진 계산 실수이고 답 상자는 독립 계산과 일치합니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-106-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "한 변의 길이는 책의 필기 계산과 심화 문서의 같은 그림 수치로 확인했고(문장 표현은 다름), 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}
  ];
  const bodyItems = [{"sourceItemId": "6-2s-u1-e5-example-4", "answer": "36m", "solution": "<p>가와 나 사이의 거리를 □m라 하면 나와 다 사이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>m, 다와 라 사이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>m이다. 가와 라 사이는 □×(1+<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span>=28이므로 □=6이다. 다와 라 사이는 6×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>=8m이므로 라와 마 사이는 16−8=8m이다. 가와 마 사이는 28+8=36(m)이다.</p>", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId": "6-2s-u1-e6-example-3", "answer": "156명", "solution": "<p>작년 남학생과 여학생의 비는 3:4이므로 작년 남학생을 3□명, 여학생을 4□명이라 하면 올해는 3□×1.04+4□×1.03=3.12□+4.12□=7.24□=362이다. □=50이므로 올해 남학생은 150×1.04=156(명)이다.</p>", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId": "6-2s-u1-e6-example-4", "answer": "㉠, ㉢, ㉣, ㉡", "solution": "<p>네 식의 계산 결과를 같은 값 k라 하면 ㉠×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>÷1.6=㉠×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>, ㉡÷0.3×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span>=㉡×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 25\"><span>25</span><span>4</span></span>, ㉢×0.25×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>=㉢×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, ㉣÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>÷1.2=㉣×<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 25\"><span>25</span><span>24</span></span>이다. 곱하는 수가 작을수록 □가 크므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 25\"><span>25</span><span>24</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 25\"><span>25</span><span>4</span></span>에서 ㉠, ㉢, ㉣, ㉡ 순이다.</p>", "contract": "ordered-list", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-exploration","answer":"280g","solution":"<p>빈 병에 넣은 물의 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>만큼을 마셔 줄어든 무게가 424−304=120(g)이다. 처음 넣은 물의 무게는 120÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>=144(g)이므로 빈 물병의 무게는 424−144=280(g)이다.</p>","contract":"single-value","reason":"독립 계산을 두 가지 방법(식 풀이·수 전수 대입)으로 해 같은 값을 얻었고, 심화 인쇄본 같은 문제의 필기 답 메모와 일치합니다. 실력 필기는 최종 답 없이 끝났습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-example-2","answer":"162,500원, 1 2/5kg","solution":"<p>설탕은 모두 15×2=30(kg)이다. 30÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"13와 11분의 7\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 7\"><span>7</span><span>11</span></span></span>이므로 13봉지를 만들 수 있고 판매 금액은 13×12500=162500(원)이다. 남은 설탕은 30−13×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=30−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"28와 5분의 3\"><span>28</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>(kg)이다.</p>","contract":"ordered-pair","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 설탕 한 자루만 계산한 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-example-4","answer":"7 1/2시간","solution":"<p>수도는 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>만큼 채우고 배수구는 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>만큼 내보내므로 함께 열면 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>만큼 찬다. 더 채울 양은 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"7와 2분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>(시간)이다.</p>","contract":"single-value","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 더 채울 양 대신 처음 들어 있던 양을 쓴 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e6-exploration","answer":"205시간","solution":"<p>4포대의 무게는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 5분의 2\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>×4=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"37와 5분의 3\"><span>37</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>(kg)이고 이만큼 만드는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6와 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>시간이 걸린다. 1156.2÷37.6=30.75이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6와 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>×30.75=205(시간)이다.</p>","contract":"single-value","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 나눗셈 계산 실수와 포대 수를 시간으로 바꾸지 않은 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e6-example-2","answer":"70L","contract":"single-value","solution":"<p>물통의 들이를 1이라 하면 처음 들어 있던 물은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>이고 나머지 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>만큼 채우면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>이다. 채운 뒤 물은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span>이므로 남은 부분은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>이다. 3.5L를 더 넣어 남은 부분이 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 되었으므로 3.5L는 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>에 해당한다. 따라서 물통의 들이는 3.5÷<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>=70(L)이다.</p>","reason":"사용자 원본 판독 확인: 사용자가 원본을 직접 보고 확인한 결정과 독립 계산(분수 풀이·거꾸로 계산)이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}];

  // 2026-12-16 5차: 개념탐구 1(서술형) — 사용자 결정으로 모범 답(예시 답)을 붙여 연다. (3)은 필기와 같고 (4)는 짧은 글짓기 한 편의 예시 답이다.
  (function () {
    const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
    bodyItems.push({
      sourceItemId: "6-2s-u1-e1-exploration",
      answer: "(1) 5/32 (2) ㉯는 ㉮의 2배, ㉰는 ㉮의 4배 (3) 나누는 수의 분모와 분자를 바꾸어(역수) 곱한다. (4) 예시 답: 주스 5/8L를 한 컵에 4/7L씩 나누어 담으면 35/32컵이 된다.",
      solution: `<p>(1) ${F(5, 8)}÷4 = ${F(5, 8)}×${F(1, 4)} = ${F(5, 32)}</p>`
        + `<p>(2) ㉮ = ㉡/㉠÷3 = ㉡/㉠×${F(1, 3)}, ㉯ = ㉡/㉠÷${F(3, 2)} = ㉡/㉠×${F(2, 3)}, ㉰ = ㉡/㉠÷${F(3, 4)} = ㉡/㉠×${F(4, 3)}이므로 ㉯는 ㉮의 2배, ㉰는 ㉮의 4배이다.</p>`
        + `<p>(3) 나누는 수의 분모와 분자를 바꾸어(역수) 곱한다. ${F(5, 8)}÷${F(4, 7)} = ${F(5, 8)}×${F(7, 4)} = ${F(35, 32)}</p>`
        + `<p>(4) 예시 답(글짓기에는 정해진 답이 없다): 주스 ${F(5, 8)}L를 한 컵에 ${F(4, 7)}L씩 나누어 담으면 ${F(5, 8)}÷${F(4, 7)} = ${F(35, 32)}(컵)이 된다.</p>`,
      contract: "multi-part-open-response",
      reason: "서술형(글짓기 포함) 문항이라 사용자가 모범 답으로 열기로 확인했습니다. 소문항 (1)·(2)는 독립 계산과 책의 필기 답이 일치하고, (3)은 책의 필기와 같으며, (4)는 「예시 답」으로 밝힌 한 편입니다. 자동 채점은 하지 않습니다. 공식 출판사 답안지는 미확인."
    });
  })();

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
    const body = root.HSE_TEXTBOOK_ORIGINALS;
    for (const entry of bodyItems) {
      const type = types.find(candidate => candidate.sourceItemId === entry.sourceItemId);
      const base = body[entry.sourceItemId];
      if (!type || !type.reviewLocked || !base || !base.prompt) throw new Error(`재검수 본책 대상 상태 오류: ${entry.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = entry.reason;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = entry.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
      body[entry.sourceItemId] = {
        prompt: base.prompt,
        answer: entry.answer,
        solution: entry.solution,
        resultContract: entry.contract,
        sourceItemId: entry.sourceItemId,
        sourceStructurePreserved: true,
        sourceExact: true,
        independentAnswerCalculated: true,
        handwrittenAnswerMatches: true,
        publisherAnswerVerified: false,
        officialAnswerVerified: false,
        automaticGrading: false
      };
    }
    return api;
  }

  const api = { items, bodyItems, apply };
  return api;
});
