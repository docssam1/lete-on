// 과학 방탈출 지구와 생명 방 1번 미션의 셈: 보이는 크기 = 진짜 크기 ÷ 거리, 살짝 납작한 달의 길, 보름달이 되는 자리. 그림 없이 셈만 한다.
// 달까지의 거리는 실제 값에 맞췄다(가장 가까울 때 약 36만 km, 가장 멀 때 약 41만 km). 화면의 길은 잘 보이게 실제보다 더 납작하게 그린다.
import { shuffle } from "./optics.js?v=13";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
/** 눈에서 d만큼 떨어진 지름 D인 것이 보이는 크기(비). 두 값이 같으면 똑같은 크기로 보인다 */
export const seen = (D, d) => D / d;
export const X0 = 10, X1 = 90, STEP = 5, XS = Array.from({ length: (X1 - X0) / STEP + 1 }, (_, i) => X0 + i * STEP);
/** 지름 a인 공을 어디에 두면 Y에 있는 지름 B인 공을 딱 가릴까 */
export const fitAt = (a, B, Y) => Y * a / B;
const good = (a, B, Y) => { const x = fitAt(a, B, Y); return a < B && Number.isInteger(x / STEP) && x >= 15 && x <= Math.min(X1, Y - 15); };
export const PAIRS = [80, 100].flatMap((Y) => [10, 12, 15, 20].map((B) => ({ B, Y, list: Array.from({ length: 11 }, (_, i) => i + 2).filter((a) => good(a, B, Y)) }))).filter((p) => p.list.length > 1);

/* 게임 1 딱 가리기: 0 움직이며 맞추기 · 1 먼저 생각하고 두기 · 2 공도 고르고, 눈에서 가장 멀리 두고 가리기 */
export function blockPuzzle(lv, r, not = 0) {
  for (let i = 0; i < 900; i++) {
    const p = pick(r, PAIRS); if (lv < 2) { const a = pick(r, p.list), x = fitAt(a, p.B, p.Y); if (x === not) continue; return { lv, a, B: p.B, Y: p.Y, start: pick(r, XS.filter((v) => Math.abs(v - x) >= 20 && v <= p.Y - 10)), answer: x }; }
    const two = shuffle(r, p.list).slice(0, 2), big = p.B + pick(r, [0, 2, 3]), rest = p.list.filter((v) => !two.includes(v)), list = [...two, rest.length && r() < 0.5 ? pick(r, rest) : big].sort((a, b) => a - b), ok = list.filter((a) => good(a, p.B, p.Y)), a = Math.max(...ok), x = fitAt(a, p.B, p.Y); if (x === not) continue;
    return { lv, list, a: list.find((v) => v !== a), B: p.B, Y: p.Y, start: X0, need: x, answer: { a, x } };
  }
  throw new Error("가리기 문제를 못 만들었다");
}

/* 게임 2 달 사진 찍기: 길 위의 자리 열둘. turn = 지구에서 가장 가까운 자리의 번호(0~11) */
export const ECC = 0.0646, AXIS = 38.1, SPOTS = 12, mod = (v) => ((v % SPOTS) + SPOTS) % SPOTS;
/** 자리 j에서 지구까지의 거리(만 km) */
export const moonAt = (j, turn) => AXIS * (1 - ECC * ECC) / (1 + ECC * Math.cos((j - turn) * Math.PI / 6)), km = (j, turn) => Math.round(moonAt(j, turn));
export const opposite = (j) => mod(j + 6);
export const GOALS = { near: "가장 크게", far: "가장 작게", same: "똑같은 크기로" };
export function snapPuzzle(lv, r, not = "") {
  const turn = int(r, 0, 11), goal = pick(r, (lv === 1 ? ["near", "far", "same"] : ["near", "far"]).filter((g) => lv !== 1 || g !== not)), spot = goal === "far" ? opposite(turn) : turn;
  if (goal === "same") { const off = pick(r, [1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), from = mod(turn + off), answer = mod(turn - off); return { lv, ctl: "moon", turn, goal, from, start: from, answer }; }
  const answer = lv === 2 ? opposite(spot) : spot; return { lv, ctl: lv === 2 ? "sun" : "moon", turn, goal, start: mod(answer + pick(r, [2, 3, 4, 5, 7, 8, 9, 10])), answer };
}

/* 게임 3 멀리 가까이: 0 어느 쪽이 커 보일까 · 1 보이는 모습에서 거꾸로 알아내기 · 2 생활 속 이야기 */
export const BALLS = { red: "빨간 공", blue: "파란 공", same: "똑같이" };
export const FEEL = { big: "더 크게 보여요", small: "더 작게 보여요", same: "그대로예요" };
export const STORIES = [
  { t: "역에서 멀어져 가는 기차의 뒷모습", a: "small", why: "점점 멀어지니까 작게 보여요. 기차의 진짜 크기는 그대로예요." },
  { t: "끈을 풀어 하늘 높이 올려 보낸 연", a: "small", why: "눈에서 멀어질수록 작게 보여요." },
  { t: "1월 사진과 견준 7월 사진 속의 해", a: "small", why: "7월 초에는 지구가 해에서 가장 멀어요. 그래서 아주 조금 작게 찍혀요." },
  { t: "나에게 굴러오는 축구공", a: "big", why: "가까이 올수록 크게 보여요. 공이 커진 것은 아니에요." },
  { t: "얼굴 바로 앞으로 가져온 손바닥", a: "big", why: "눈에 아주 가까워져서 뒤에 있는 것까지 가릴 만큼 크게 보여요." },
  { t: "평소의 보름달과 견준 슈퍼문", a: "big", why: "달이 지구에 가까이 왔을 때 뜬 보름달이라서 크게 보여요." },
  { t: "똑같은 자리에서 불빛만 더 밝게 한 둥근 등", a: "same", why: "거리도 크기도 그대로예요. 밝아졌을 뿐이에요." },
  { t: "나란히 옆으로 한 걸음 옮긴 친구, 나와의 거리는 똑같을 때", a: "same", why: "거리가 똑같으면 보이는 크기도 똑같아요." }
];
export function farQuiz(lv, n, r) {
  if (lv === 2) return shuffle(r, STORIES).slice(0, n).map((j) => ({ type: "story", ...j }));
  const bag = shuffle(r, ["red", "blue", "same", "red", "blue"]), out = [];
  for (let k = 0; out.length < n && k < 4000; k++) {
    const a = bag[out.length % 5], kind = lv ? (out.length % 2 ? "real" : "where") : "see", red = { D: int(r, 2, 10) * 2, d: int(r, 2, 9) * 10 }, blue = { D: int(r, 2, 10) * 2, d: int(r, 2, 9) * 10 }, s = seen(red.D, red.d), t = seen(blue.D, blue.d); if (Math.abs(red.d - blue.d) < Math.max(20, (red.D + blue.D) / 2 + 4) || Math.max(s, t) > 0.45) continue;   // 두 공이 서로 닿지 않게
    if (kind === "see") { const w = s === t ? "same" : s > t ? "red" : "blue"; if (w !== a || (w !== "same" && Math.max(s / t, t / s) < 1.4) || (w === "same" && red.D === blue.D)) continue; const trap = w === "same" || (w === "red" ? red.D <= blue.D : blue.D <= red.D); if (!trap && r() < 0.6) continue; out.push({ type: kind, red, blue, a: w }); }
    else { const want = a === "same" ? pick(r, ["red", "blue"]) : a; if (kind === "where" ? red.D !== blue.D || (want === "red") !== red.d > blue.d || Math.max(red.d / blue.d, blue.d / red.d) < 1.5 : s !== t || (want === "red") !== red.D > blue.D) continue; out.push({ type: kind, red, blue, a: want }); }
  }
  return out;
}
