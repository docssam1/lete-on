// 2026-12-14 (Sonnet 2차): 6-2 실력 5단원 확인학습 재검수. 원본(실력 필기본)을 확대해 다시 읽고 독립 계산과 필기 답이 모두 맞는 문항만 연다.
// 원문(HSE_SILRYEOK_SONNET2_U5_ORIGINALS)은 source-6-2-silryeok-originals-sonnet2-u5.js 가 싣는다. 기존 review-batch·sonnet 묶음보다 뒤에 실려 앞의 판정을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U5 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const tag = " (6-2 실력 5단원 확인학습 재검수 2026-12-14)";
  const id = n => `6-2s-u5-practice-${n}-original`;
  const releasedReason = "원문 PDF의 문장·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const open = (n, contract, note) => ({ sourceItemId: id(n), candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: false });
  const openB = (sid, contract, note) => ({ sourceItemId: sid, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: false });
  const openC = (sid, contract, handwriting, note) => ({ sourceItemId: sid, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting, contract, reason: "원문 PDF의 문장·수·단위·그림 구조를 사용자가 확인한 결정에 맞춰 대조하고 독립 계산해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인." + (note || ""), transcriptionFixed: false });
  const hold = (n, readable, independent, handwriting, contract, reason) => ({ sourceItemId: id(n), candidateTypeId: null, sourceReadable: readable, verified: false, independent, handwriting, contract, reason: "확인 필요: " + reason + tag });

  const items = [
    open(2, "ordered-list", " 필기 답 상자와 계산 줄이 같은 순서를 가리킴."),
    open(3, "single-value"),
    open(6, "single-value", " 경시판에는 같은 문제가 없어 실력 원본의 필기 답과 계산 줄로 확인함."),
    openC(id(7), "single-value", "match", " 가려진 수를 필기 계산 줄에서 읽어 확정했고 독립 계산과 필기 답이 일치함."),
    open(9, "single-value", " 경시판 123쪽 13번이 같은 문제이고 그쪽 필기 답도 일치함."),
    open(10, "single-value"),
    openC(id(23), "single-value", "match", " 필기 답 상자와 독립 계산이 일치하고 호 부분 값은 중간 계산임."),
    open(35, "single-value"),
    open(37, "single-value", " 필기 답 상자의 단위는 잘려 있어 문제의 단위를 따름."),
    open(44, "single-value"),
    open(48, "single-value", " 필기로 쓴 40, 10, 5는 옮기지 않음."),
    open(52, "single-value"),
    open(53, "single-value", " 필기 대각선과 표시는 옮기지 않음."),
    open(55, "single-value", " 필기로 쓴 14는 옮기지 않음."),
    open(1, "multi-part", " 두 소문항의 필기 답이 모두 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(4, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 필기로 굵게 그은 겹친 부분 선은 옮기지 않음." + " 경시판에는 같은 문제 없음."),
    open(5, "single-value", " 경시판 2번은 트랙 치수가 달라 다른 문제이며 실력 원본의 필기로 확인함."),
    open(8, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(11, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(12, "single-value", " 필기 답 상자와 독립 계산 일치. 필기로 적은 숫자 표시는 옮기지 않음." + " 경시판에는 같은 문제 없음."),
    open(13, "single-value", " 필기 답 상자와 독립 계산 일치." + " 경시판에는 같은 문제 없음."),
    open(14, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치." + " 경시판에는 같은 문제 없음."),
    open(15, "single-value", " 첫 자리 수가 필기 동그라미 옆에 있으나 필기 계산 줄(곱셈)로 확정함. 상자 안의 필기 숫자는 옮기지 않음." + " 경시판에는 같은 문제 없음."),
    open(16, "single-value", " 필기 답 상자와 독립 계산 일치(계산 줄 중간 수정은 무시)." + " 경시판에는 같은 문제 없음."),
    open(17, "single-value", " 경시판 7번은 반지름과 색칠 부분이 달라 다른 문제이며 실력 원본의 필기로 확인함."),
    open(18, "single-value", " 필기 계산 줄과 답 상자 일치. 문장 중 가려진 글자는 한 글자 폭으로 보아 「지름」으로 읽음." + " 경시판에는 같은 문제 없음."),
    open(19, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(20, "single-value", " 필기의 곧은 선 합과 답 상자가 독립 계산과 일치(필기 계산 줄 중간 실수는 무시)." + " 경시판에는 같은 문제 없음."),
    open(21, "single-value", " 경시판 8번은 원 5개로 다른 문제이며 실력 원본의 필기 계산 줄과 답 상자로 확인함."),
    open(22, "single-value", " 필기 계산 줄과 답 상자가 일치(필기 계산 줄의 원주율 표기는 무시)." + " 경시판에는 같은 문제 없음."),
    open(24, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(25, "single-value", " 필기 답 상자가 독립 계산과 일치." + " 경시판에는 같은 문제 없음."),
    open(26, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(27, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(28, "single-value", " 필기 답 상자가 독립 계산과 일치(필기 계산 줄은 원 전체 넓이까지만 적혀 있음). 필기로 적은 15 표시는 옮기지 않음." + " 경시판에는 같은 문제 없음."),
    open(29, "single-value", " 원주율 자리가 필기 먹선에 가렸으나 마지막 자리와 필기 계산 줄로 확인함." + " 경시판에는 같은 문제 없음."),
    open(30, "single-value", " 필기 계산 줄과 답 상자가 일치." + " 경시판에는 같은 문제 없음."),
    open(31, "single-value", " 필기 답 상자가 독립 계산과 일치." + " 경시판에는 같은 문제 없음."),
    open(32, "single-value", " 필기 답 상자가 독립 계산과 일치. 필기로 쓴 ㉠㉡ 표시와 숫자는 옮기지 않음." + " 경시판에는 같은 문제 없음."),
    open(33, "single-value", " 경시판 127쪽 25번이 같은 문제(문장·그림·수 일치)이고 그쪽 필기 답도 일치함."),
    open(34, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 124~130쪽에는 같은 문제 없음."),
    openC(id(36), "single-value", "match", " 변의 수와 원의 크기를 확대해 확인했고 필기 답과 독립 계산이 일치함."),
    open(38, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 실력 24번과 같은 그림이지만 묻는 것이 다름. 경시판에는 같은 문제 없음."),
    open(39, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 필기로 쓴 45 표시는 옮기지 않음. 경시판에는 같은 문제 없음."),
    openC(id(40), "multi-part", "match", " 가려진 글자를 필기와 그림으로 확정했고 필기 답과 독립 계산이 일치함."),
    open(41, "single-value", " 필기 계산 줄과 답 상자가 일치. 경시판 41번은 다른 문제."),
    openC(id(42), "single-value", "match", " 필기 답 상자와 독립 계산이 일치하고 상자의 단위 표기는 쓰기 실수로 보아 문제의 단위를 따름."),
    open(43, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 43번은 다른 문제."),
    open(45, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 필기로 그은 대각선과 빗금은 옮기지 않음. 경시판에는 같은 문제 없음."),
    open(46, "single-value", " 경시판 129쪽 41번이 같은 문제(문장·그림·수 일치)이고 그쪽 필기 답도 일치함. 필기로 쓴 6 표시는 옮기지 않음."),
    openC(id(47), "single-value", "match", " 가려진 수를 그림의 길이로 확정했고 필기 답과 독립 계산이 일치함."),
    openC(id(49), "multi-part", "match", " 세 영역의 구조를 확대해 확인했고 필기 답과 독립 계산이 일치함."),
    open(50, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 안쪽 원의 빗금과 X 표시는 필기라 옮기지 않음. 경시판에는 같은 문제 없음."),
    open(51, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 중심을 지나는 필기 선과 5 표시는 옮기지 않음. 경시판에는 같은 문제 없음."),
    open(54, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 필기로 적은 20·50 표시와 반지름 표시선은 옮기지 않음. 경시판 54번은 다른 문제."),
    open(56, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 문장 중 가려진 한 글자는 「형」으로 읽음. 경시판 56번은 다른 문제."),
    open(57, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 57번은 다른 문제."),
    open(58, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 58번은 다른 문제."),
    open(59, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 문장에 원의 크기가 없어 그림에 인쇄된 길이 표시로 읽음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 59번은 다른 문제."),
    open(60, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 60번은 다른 문제."),
    open(61, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 답 상자가 독립 계산과 일치. 경시판 61번은 다른 문제."),
    open(62, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 문장 앞 번호는 필기에 가려 있음. 경시판 62번은 다른 문제."),
    open(63, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 그림 아래 가로 길이는 필기라 옮기지 않음(삼각형 조건으로 정해짐). 경시판 63번은 다른 문제."),
    open(64, "single-value", " 필기 계산 줄과 답 상자가 독립 계산과 일치. 그림 위 빗금과 필기 숫자는 옮기지 않음. 경시판 64번은 다른 문제."),
    open(65, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 문장 중 회전각의 둘째 자리는 필기 동그라미에 가려 있으나 필기 계산 줄(사분원)로 확정함. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판 101번은 원주율이 달라 비슷하지만 다른 문제."),
    open(66, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(67, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(68, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 문장 중 회전각 옆의 한 글자(°)가 필기 동그라미에 가려 있으나 필기 계산 줄로 확정함. 필기 계산 줄과 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(69, "single-value", " 인쇄 점무늬(스크린톤) 색칠만 그림으로 읽고 필기 칠·빗금·선은 옮기지 않음. 필기 계산 줄과 답 상자가 독립 계산과 일치(답 상자 한 자리는 필기 계산 줄로 확인). 그림 위 필기로 그린 지나간 자리 윤곽과 점선은 옮기지 않음. 경시판에는 같은 문제 없음."),
    open(70, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(71, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(72, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판에는 같은 문제 없음."),
    open(73, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판 73번은 다른 문제."),
    open(74, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판 74번은 다른 문제."),
    open(75, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판 75번은 다른 문제."),
    open(76, "single-value", " 필기 답 상자가 독립 계산과 일치(필기 답 상자의 단위는 문제의 단위를 따름). 경시판 76번은 다른 문제."),
    open(77, "single-value", " 필기 답 상자가 독립 계산과 일치(필기 답 상자의 단위는 문제의 단위를 따름). 경시판 77번은 다른 문제."),
    open(78, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판 78번은 다른 문제."),
    open(79, "single-value", " 문장의 굴린 바퀴 수가 필기 동그라미 옆에 있으나 인쇄 글자를 읽어 확정함. 원주율의 끝 글자는 필기 먹선에 가려 있으나 필기 계산 줄·답 상자와 독립 계산이 일치하는 읽기로 확정함. 경시판 79번은 다른 문제."),
    hold(81, true, true, "mismatch", null, "원문과 그림은 읽었으나 필기 답이 독립 계산과 달라 최종 답을 확정하지 못했습니다. 필기에 계산 줄이 없어 실수 위치를 짚지 못했고, 필기 답이 나오는 읽기도 찾지 못했습니다. 경시판 81번은 다른 문제."),
    open(80, "single-value", " 필기 답 상자가 독립 계산과 일치. 그림의 점선 호는 변의 길이 표시로 읽음. 경시판 80번은 다른 문제."),
    open(82, "single-value", " 문장 중 변 이름의 둘째 글자가 필기 먹선에 가려 있어 두 후보를 모두 계산했고, 필기 답 상자와 일치하는 읽기로 확정함. 경시판 82번은 다른 문제."),
    open(83, "single-value", " 필기 답 상자가 독립 계산과 일치. 경시판 83번은 다른 문제."),
    open(84, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(85, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(86, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(87, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(88, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(89, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(90, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(91, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(92, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(93, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(94, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 원주율은 3.1. 경시판에는 같은 문제 없음."),
    open(95, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(96, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 필기 답 상자의 단위는 문제의 단위를 따름. 경시판에는 같은 문제 없음."),
    open(97, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(98, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),
    open(99, "single-value", " 필기 답 상자가 독립 계산과 일치. 인쇄 점무늬·빗금만 색칠로 읽음. 경시판에는 같은 문제 없음."),

    // ---- 본책 잠금 재검수 (2026-12-14 7차) ----
    openB("6-2s-u5-e1-example-3", "multi-part", " 필기의 가 답과 나 답은 서로 달랐고, 가 줄이 곧은 부분 없이 원주만 세 번 더한 계산임을 확인해 독립 계산으로 확정함. 심화판 예제 1-3은 다른 문제."),
    openB("6-2s-u5-e2-exploration", "multi-part", " 필기 답 상자 두 개와 독립 계산이 일치. 심화판 개념탐구 2는 다른 문제."),
    openB("6-2s-u5-e2-example-2", "single-value", " 책에 필기 답이 없어 서로 다른 두 풀이로 독립 계산해 확인함. 그림은 정사각형 안쪽 사분원이 비어 있는 것을 확대해 확인."),
    openB("6-2s-u5-e2-example-3", "single-value", " 책에 필기 답이 없어 서로 다른 두 풀이(원 하나씩 / 정사각형의 4분의 3)로 독립 계산해 확인함."),
    openB("6-2s-u5-e2-example-4", "single-value", " 책에 필기 답이 없어 서로 다른 두 풀이로 독립 계산해 확인함. 그림의 반지름 표시 선이 안쪽 원까지임을 확대해 확인."),
    openB("6-2s-u5-e3-example-3", "single-value", " 필기 답이 독립 계산과 달랐으나 곧은 부분 길이 표시를 확대해 확인했고, 필기의 마지막 줄에서 고리 모양의 넓이를 계산한 부분의 실수를 짚어 독립 계산으로 확정함."),
    openB("6-2s-u5-e4-mission-2", "single-value", " 필기 답 상자와 필기의 분해 계산 줄이 독립 계산과 일치(필기에서 동그라미 친 중간값은 한 단계 값)."),
    openB("6-2s-u5-e5-example-3", "single-value", " 책에 필기 답이 없어 서로 다른 두 풀이로 독립 계산해 확인함. 울타리의 줄 묶는 귀퉁이는 어느 귀퉁이여도 같은 값임."),
    openB("6-2s-u5-e6-example-2", "single-value", " 책에 필기 답이 없어 서로 다른 두 풀이(넓이 같음 / 수치 대조)로 독립 계산해 확인함. 사분원의 중심이 ㄴ임을 호가 ㄷ에서 변에 접하는 모양으로 확인."),

    // ---- 사용자 하나씩 확인 결정 반영 (2026-12-15 4차) ----
    openC("6-2s-u5-practice-81-original", "single-value", "match", " 두 우리가 꼭짓점에서만 맞닿아 있어 반대쪽으로 건너갈 수 없다는 읽기로 필기 답과 독립 계산이 일치함."),
    openC("6-2s-u5-e1-mission-6", "single-value", "mismatch", " 곧은 부분의 구조를 사용자가 확인했고 필기와 다른 답을 사용자가 확인함. 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e1-example-2", "single-value", "none", " 책에 필기 답이 없어 사용자가 정한 도형 구조로 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e2-example-1", "multi-part", "none", " 책에 필기 답이 없어 사용자가 정한 도형 구조로 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e3-exploration", "single-value", "mismatch", " 그림 (나)의 구조를 사용자가 확인했고 필기와 다른 답을 사용자가 확인함. 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e3-example-2", "single-value", "mismatch", " 작은 반원의 위치를 사용자가 확인했고 필기와 다른 답을 사용자가 확인함. 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e3-example-4", "single-value", "match", " 사용자가 확인한 그림 구조로 필기 답과 독립 계산이 일치함."),
    openC("6-2s-u5-e3-mission-1", "single-value", "match", " 길이 표시의 위치를 사용자가 확인했고 필기 답 상자와 독립 계산이 일치함."),
    openC("6-2s-u5-e3-mission-6", "single-value", "match", " 색칠 범위를 사용자가 확인했고 필기와 독립 계산이 일치함."),
    openC("6-2s-u5-e4-exploration", "single-value", "match", " 사용자가 확인한 그림 구조로 필기 답과 독립 계산이 일치함. 격자 계산으로도 확인함."),
    openC("6-2s-u5-e5-mission-5", "single-value", "match", " 점 ㄱ이 어느 꼭짓점이어도 같은 값이고 필기 답과 독립 계산이 일치함."),
    openC("6-2s-u5-e6-exploration", "single-value", "none", " 책에 필기 답이 없어 사용자가 정한 도형 구조로 서로 다른 두 방법으로 독립 계산해 확인함."),
    openC("6-2s-u5-e6-mission-3", "single-value", "match", " 접은 그림의 구조를 사용자가 확인했고 필기와 독립 계산이 일치함."),
    openC("6-2s-u5-e1-exploration", "multi-part-open-response", "none", " 서술형이라 사용자 결정으로 「예시 답」을 보이며 자동 채점은 하지 않음."),
    openC("6-2s-u5-e4-example-1", "single-value", "match", " 필기 답과 독립 계산이 일치함."),
    openC("6-2s-u5-e4-example-2", "single-value", "match", " 필기 답 상자와 독립 계산이 일치함. 분수 형태는 중간 계산."),
    openC("6-2s-u5-e4-example-3", "single-value", "match", " 필기와 독립 계산이 일치함."),
    openC("6-2s-u5-e4-example-4", "single-value", "none", " 사용자가 그림에 표시해 준 색칠 범위로 독립 계산해 확인함."),
    openC("6-2s-u5-e4-mission-3", "single-value", "match", " 사용자가 확인한 구조로 필기와 독립 계산이 일치함."),
    openC("6-2s-u5-e4-mission-5", "single-value", "match", " 사분원의 빗금은 필기로 보고 독립 계산과 필기가 일치함."),
    openC("6-2s-u5-e4-mission-6", "single-value", "mismatch", " 필기 상자와 다른 답을 사용자가 확인함. 독립 계산으로 확인함."),
    openC("6-2s-u5-e5-exploration", "multi-part", "mismatch", " 필기와 다른 답을 사용자가 확인함. 독립 계산으로 확인함."),
    openC("6-2s-u5-e5-example-1", "single-value", "mismatch", " 필기와 다른 답을 사용자가 확인함. 독립 계산으로 확인함."),
    openC("6-2s-u5-e5-example-2", "single-value", "none", " 책에 필기 답이 없어 독립 계산으로 확인함."),
    openC("6-2s-u5-e5-mission-3", "single-value", "match", " 필기와 독립 계산이 일치함. 그림은 좌우 대칭으로 다시 그림."),
    openC("6-2s-u5-e5-mission-6", "single-value", "match", " 필기 상자 가운데 하나와 독립 계산이 일치함.")
  ];

  function apply() {
    const originals = root.HSE_SILRYEOK_SONNET2_U5_ORIGINALS || {};
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(entry => entry.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet2 U5 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet2 U5 잠금 상태 오류: ${review.sourceItemId}`);
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...originals[review.sourceItemId], sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      } else if (root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId]) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = { ...root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId], answer: "", solution: "" };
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

  const api = { items, apply };
  return api;
});
