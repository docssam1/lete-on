// 과학 방탈출 에너지 방 4번 미션의 셈: 움직이는 승강기 속 저울 · 떨어지는 상자 속 · 지구 둘레 돌기. 그림 없이 셈만 한다.
// 지구에서 1 kg의 무게는 10 N. 승강기가 홱 움직이는 순간의 눈금 = 질량 × (10 + 빨라지는 정도). 지구 둘레 돌기는 실제 지구의 크기와 끌어당기는 힘으로 셈한다(공기는 없다고 본다).
import { shuffle } from "./optics.js?v=17";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
/** a = 1초마다 빨라지는 정도(위가 +), per = 그 순간 3 kg 추 하나의 눈금(N), text = 어떤 순간인지 */
export const MOVES = { still: { name: "가만히", a: 0, per: 30, text: "가만히 있을 때" }, up: { name: "홱 올리기", a: 5, per: 45, text: "홱 올라가는 순간" }, down: { name: "홱 내리기", a: -5, per: 15, text: "홱 내려가는 순간" }, drop: { name: "줄 놓기", a: -10, per: 0, text: "줄을 놓아 떨어지는 순간" }, side: { name: "옆으로 천천히", a: 0, per: 30, text: "옆으로 천천히 갈 때" } };
export const FOUR = ["still", "up", "down", "drop"], MAX = 180;
export const reads = (move, n) => MOVES[move].per * n;
/** goal N을 만드는 가장 적은 추의 수(어떻게 움직여도 된다) */
export function fewest(goal, moves = FOUR, max = 12) { let best = Infinity; for (const m of moves) for (let n = 1; n <= max; n++) if (reads(m, n) === goal) best = Math.min(best, n); return best; }

/* 게임 1 승강기 저울: 0 움직임 고르기 · 1 추의 수 · 2 움직임과 추를 함께, 가장 적은 추로 */
export function liftPuzzle(lv, r) {
  for (let i = 0; i < 900; i++) {
    if (lv === 0) { const n = int(r, 1, 4), at = pick(r, ["up", "down", "drop"]); return { lv, ctl: ["move"], move: "still", n, goal: reads(at, n), answer: { move: at, n } }; }
    if (lv === 1) { const move = pick(r, ["up", "down", "up", "down", "still"]), n = int(r, 1, move === "up" ? 4 : move === "down" ? 9 : 6); return { lv, ctl: ["n"], move, n: 0, goal: reads(move, n), answer: { move, n } }; }
    const move = pick(r, ["up", "down", "still", "up"]), n = int(r, 1, 7), goal = reads(move, n); if (goal > MAX || fewest(goal) !== n) continue; return { lv, ctl: ["move", "n"], move: "still", n: 0, goal, need: n, answer: { move, n } };
  }
  throw new Error("승강기 문제를 못 만들었다");
}

/* 게임 2 떨어지는 상자: 0 어떻게 보일까 · 1 상자 속만 보고 맞히기 · 2 생활 속 이야기 */
export const LOOKS = { press: "바닥에 놓여 있어요", float: "둥둥 떠 보여요", top: "천장에 딱 붙어요" };
export const STATES = { still: { t: "줄에 가만히 매달려 있을 때", name: "가만히 있어요", look: "press" }, drop: { t: "줄을 놓아 떨어지는 동안", name: "떨어지고 있어요", look: "float" }, stop: { t: "떨어지다가 멈춘 뒤에", name: "", look: "press" }, up: { t: "홱 끌어 올리는 순간", name: "홱 올라가요", look: "press" }, toss: { t: "위로 던져져 손을 떠난 뒤에", name: "", look: "float" } };
export const FEEL = { zero: "0이 돼요", less: "줄어요", same: "그대로예요", more: "늘어요" };
export const STORIES = [
  { t: "떨어지는 상자 속 저울에 놓은 수박", a: "zero", why: "저울도 수박도 함께 떨어져서 저울을 누르지 않아요." },
  { t: "지구 둘레를 도는 우주정거장에서 저울에 놓은 사과", a: "zero", why: "우주정거장도 저울도 사과도 함께 떨어지고 있어서 눈금이 0이에요." },
  { t: "위로 던진 상자 속 저울에 놓은 공(손을 떠난 뒤)", a: "zero", why: "손을 떠난 뒤에는 상자도 공도 똑같이 땅에 끌려서, 올라가는 동안에도 누르지 않아요." },
  { t: "홱 올라가기 시작한 승강기에서 잰 몸무게", a: "more", why: "승강기가 몸을 위로 밀어 올려서 저울을 더 세게 눌러요." },
  { t: "불을 뿜으며 솟아오르는 로켓 안에서 잰 몸무게", a: "more", why: "로켓이 점점 빨라지면서 몸을 밀어 올려서 저울을 더 세게 눌러요." },
  { t: "홱 내려가기 시작한 승강기에서 잰 몸무게", a: "less", why: "바닥이 아래로 먼저 내려가서 저울을 약하게 눌러요." },
  { t: "똑같은 빠르기로 올라가는 승강기에서 잰 몸무게", a: "same", why: "빠르기가 바뀌지 않으면 가만히 있을 때와 똑같이 눌러요." },
  { t: "낙하산을 펴고 똑같은 빠르기로 내려올 때 잰 가방의 무게", a: "same", why: "내려오고 있어도 빠르기가 바뀌지 않으면 평소처럼 저울을 눌러요." }
];
/** 0과 줄어요는 헷갈리므로 함께 내지 않는다 */
export const feelsOf = (a) => [a === "zero" ? "zero" : "less", "same", "more"];
export function boxQuiz(lv, n, r) {
  if (lv === 2) return shuffle(r, STORIES).slice(0, n).map((j) => ({ type: "story", ...j }));
  if (lv === 1) { const s = shuffle(r, ["still", "drop", "up", "drop", pick(r, ["still", "up"])]); return s.slice(0, n).map((a) => ({ type: "guess", a, list: shuffle(r, ["still", "drop", "up"]) })); }
  return shuffle(r, ["still", "drop", "stop", "toss", pick(r, ["drop", "up"])]).slice(0, n).map((state) => ({ type: "see", state, a: STATES[state].look }));
}

/* 게임 3 지구 둘레 돌기: 산꼭대기보다 훨씬 높은 탑에서 옆으로 쏜다. 길이의 단위는 지구 반지름, 빠르기는 1초에 가는 km */
export const MU = 398600, RE = 6371, SPEEDS = Array.from({ length: 23 }, (_, i) => 1 + i / 2), LANES = [7.5, 7, 6.5, 6, 5.5];
/** 1초에 v km로 동그랗게 도는 길의 반지름(지구 반지름의 몇 배) · 그 길의 빠르기 */
export const laneR = (v) => MU / v ** 2 / RE, laneV = (r) => Math.sqrt(MU / (r * RE));
export const height = (v) => Math.round((laneR(v) - 1) * RE / 100) * 100, minutes = (v) => Math.round(2 * Math.PI * Math.sqrt((laneR(v) * RE) ** 3 / MU) / 60);
/** lane 높이에서 1초에 v km로 쏘았을 때: fall 떨어짐 · round 동그랗게 · oval 길쭉하게 · away 날아가 버림 */
export function flight(lane, v) {
  const r = laneR(lane), e = v === lane ? 0 : v ** 2 / lane ** 2 - 1, p = r * (1 + e), low = p / (1 - e), type = v === lane ? "round" : e >= 1 ? "away" : e < 0 && low < 1 ? "fall" : "oval";
  const end = type === "fall" ? Math.acos((p - 1) / e) : type === "away" ? Math.acos(Math.max(-1, (p / 5 - 1) / e)) : Math.PI * 2; return { type, r, e, p, end, at: (a) => { const d = p / (1 + e * Math.cos(a)); return [d * Math.sin(a), d * Math.cos(a)]; } };
}
/** 길 위의 점들: 같은 시간마다 하나씩(가까울수록 빠르게 지난다) */
export function steps(f, n = 60) { const N = 720, da = f.end / N, T = [0]; for (let i = 1; i <= N; i++) { const a = (i - 0.5) * da; T.push(T[i - 1] + (f.p / (1 + f.e * Math.cos(a))) ** 2 * da); } const out = []; let j = 0; for (let i = 0; i <= n; i++) { const t = T[N] * i / n; while (j < N && T[j + 1] < t) j++; const k = j < N ? (t - T[j]) / (T[j + 1] - T[j]) : 0; out.push(f.at(Math.min(f.end, (j + k) * da))); } return out; }
export function orbitPuzzle(lv, r) {
  const lane = pick(r, LANES); if (lv < 2) { const start = pick(r, SPEEDS.filter((v) => Math.abs(v - lane) >= 1.5)); return { lv, ctl: "speed", lane, start, answer: lane }; }
  const from = pick(r, LANES.filter((v) => v !== lane)); return { lv, ctl: "lane", v: lane, start: LANES.indexOf(from), answer: LANES.indexOf(lane) };
}
