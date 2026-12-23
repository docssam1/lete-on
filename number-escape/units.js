// 연산방탈출의 단원과 미션. 교재 『안쌤과 함께하는 신나는 연산 방탈출』 샘플(2026-12-18 판)에서 확인한 것만 적는다.
// 1단원은 미션 1이 10쪽, 정답이 46쪽이라 네 쪽짜리 미션 아홉 개다. 2~9번 이름은 교재 차례를 받으면 채운다.
// 교재의 문장과 수는 옮기지 않는다. 미션 이름과 핵심 원리만 따르고 문제는 새로 만든다.
export const UNIT = { n: 1, name: "수 감각과 수의 구조", count: 9 };
export const MISSIONS = [{ id: "gems", n: 1, title: "비밀 연구소의 보석 상자", trick: "옮기기만 하면 보석의 전체 개수는 변하지 않아요." }];
export const missionAt = (n) => MISSIONS.find((m) => m.n === n) || null;
export const missionById = (id) => MISSIONS.find((m) => m.id === id) || null;
