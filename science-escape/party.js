// 과학 섬 탐험(주사위 놀이)의 규칙과 셈: 길 · 칸 · 점수 · 등대 열쇠 사건. 그림 없이 셈만 한다. 상태(S)는 그대로 저장했다가 이어서 할 수 있다.
import { rng } from "./optics.js?v=7";
export const ZONES = ["energy", "matter", "earth"], ZNAME = { energy: "에너지 방", matter: "물질 방", earth: "지구와 생명 방" };
/* 칸: ask 탐구 · why 추리 · lab 실험 게임 · luck 행운 상자 · wind 바람(앞으로) · slip 미끄럼(뒤로) · guard 지킴이(지나가기만 해도 만난다) · start 출발 · light 등대 */
export const KINDS = { ask: { n: "탐구 문제", c: "#1f7fd6" }, why: { n: "추리 문제", c: "#7a4bd0" }, lab: { n: "실험 게임", c: "#f06a12" }, luck: { n: "행운 상자", c: "#f2b200" }, wind: { n: "바람", c: "#22a6a0" }, slip: { n: "미끄럼", c: "#6b7c88" }, guard: { n: "열쇠 지킴이", c: "#e0308a" }, start: { n: "출발", c: "#14171a" }, light: { n: "등대", c: "#e2321f" } };
const RING = ["ask", "lab", "ask", "luck", "guard", "why", "ask", "wind", "start", "ask", "lab", "why", "guard", "ask", "luck", "ask", "slip", "lab", "ask", "why", "guard", "ask", "luck", "lab"], IN = { 2: 0, 10: 1, 18: 2 }, OUT = { 6: 0, 14: 1, 22: 2 }, N = RING.length;
/** 칸 이름: r0~r23 바깥 길 · i<갈래><차례> 등대로 들어가는 길 · c 등대 · o<갈래><차례> 나가는 길 */
export const NODES = (() => {
  const o = {}, polar = (i, r) => { const a = (270 - 15 * i) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; }, put = (id, kind, zone, x, z, next) => { o[id] = { id, kind, zone, x, z, next }; };
  RING.forEach((k, i) => { const r = 7.7 + (i % 4 === 0 ? 0.35 : i % 2 ? -0.1 : 0); put(`r${i}`, k, ZONES[Math.floor(i / 8)], ...polar(i, r), [`r${(i + 1) % N}`, ...(i in IN ? [`i${IN[i]}0`] : [])]); });
  for (const [i, k] of Object.entries(IN)) { const z = ZONES[Math.floor(i / 8)]; put(`i${k}0`, "luck", z, ...polar(Number(i) + 0.35, 5.7), [`i${k}1`]); put(`i${k}1`, "ask", z, ...polar(Number(i) + 0.35, 3.9), ["c"]); }
  put("c", "light", "energy", 0, 2.15, ["o00", "o10", "o20"]); for (const [i, k] of Object.entries(OUT)) { const z = ZONES[Math.floor(i / 8)]; put(`o${k}0`, "why", z, ...polar(Number(i) - 0.35, 3.9), [`o${k}1`]); put(`o${k}1`, "lab", z, ...polar(Number(i) - 0.35, 5.7), [`r${i}`]); } return o;
})();
export const START = "r8", COST = 6, PAY = { ask: 3, why: 5, lab: 6, light: 4, start: 3, last: 10, key: 20 }, ROUNDS = [8, 14], LUCK = [2, 3, 5, 8, "again", "all"];
export const back = (id) => Object.values(NODES).find((n) => n.next[0] === id && n.id[0] !== "i")?.id || Object.values(NODES).find((n) => n.next.includes(id)).id;
export const FACES = [{ id: "key", name: "열쇠 탐정" }, { id: "sunny", name: "번쩍이" }, { id: "bubble", name: "보글이" }, { id: "sprout", name: "새싹이" }];

/* 등대 열쇠 사건: 섬 사람 여섯. 단서는 모두 실험이나 관찰의 결과로 나오고, 셋을 다 모으면 한 명만 남는다 */
export const PEOPLE = [["baker", "빵집 주인"], ["diver", "조개 잠수부"], ["smith", "대장간 주인"], ["florist", "꽃집 주인"], ["painter", "그림 화가"], ["sailor", "뱃사공"]];
export const TRAIT = { powder: { starch: "녹말가루", shell: "조개 가루", iron: "쇳가루" }, time: { morning: "아침", evening: "저녁" }, load: { heavy: "무거운 짐", light: "가벼운 짐" } };
/** 방마다 단서 하나: 에너지 = 그림자, 물질 = 가루, 지구와 생명 = 발자국 */
export const CLUES = { energy: { of: "time", head: "빛의 단서", morning: "등대 앞에서 찍힌 사진 속 사람의 그림자가 <b>서쪽으로 길게</b> 뻗어 있었어요.", evening: "등대 앞에서 찍힌 사진 속 사람의 그림자가 <b>동쪽으로 길게</b> 뻗어 있었어요.", hint: "그림자는 해의 반대쪽에 생겨요. 해는 동쪽에서 떠서 서쪽으로 져요." }, matter: { of: "powder", head: "가루의 단서", starch: "바닥에 떨어진 가루에 아이오딘 용액을 떨어뜨리니 <b>청람색</b>이 되었어요.", shell: "바닥에 떨어진 가루에 식초를 떨어뜨리니 <b>거품</b>이 났어요.", iron: "바닥에 떨어진 가루에 자석을 가까이 하니 <b>달라붙었어요</b>.", hint: "아이오딘 용액은 녹말을, 식초는 조개껍데기를, 자석은 쇠를 찾아내요." }, earth: { of: "load", head: "발자국의 단서", heavy: "모래밭에 난 발자국이 다른 사람들 것보다 <b>훨씬 깊었어요</b>.", light: "모래밭에 난 발자국이 <b>아주 얕았어요</b>.", hint: "무거울수록 땅을 세게 눌러서 발자국이 깊어져요." } };
const mixUp = (r, a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export function makeCase(r) {
  const combos = Object.keys(TRAIT.powder).flatMap((powder) => Object.keys(TRAIT.time).flatMap((time) => Object.keys(TRAIT.load).map((load) => ({ powder, time, load }))));
  for (;;) { const list = mixUp(r, combos).slice(0, 6), people = PEOPLE.map(([id, name], i) => ({ id, name, ...list[i] })), thief = people[Math.floor(r() * 6)], left = (ks) => people.filter((p) => ks.every((k) => p[k] === thief[k])).length; if (left(["powder", "time"]) > 1 && left(["powder", "load"]) > 1 && left(["time", "load"]) > 1 && left(["powder", "time", "load"]) === 1) return { people, thief: thief.id }; }
}
export const fits = (S) => { const t = S.case.people.find((p) => p.id === S.case.thief); return S.case.people.filter((p) => ZONES.every((z, i) => !S.clues[i] || p[CLUES[z].of] === t[CLUES[z].of])); };
export const clueText = (S, i) => { const c = CLUES[ZONES[i]]; return c[S.case.people.find((p) => p.id === S.case.thief)[c.of]]; };

/** humans명이 하고, 혼자면 과학 친구 둘이 함께 뛴다 */
export function newGame({ humans = 1, rounds = 8, lv = 0, seed = (Math.random() * 1e9) | 0 } = {}) { const ids = humans === 1 ? [0, 1, 2] : Array.from({ length: humans }, (_, i) => i); return { v: 1, seed, step: 0, lv, rounds, round: 1, turn: 0, players: ids.map((k, i) => ({ face: FACES[k].id, name: FACES[k].name, cpu: humans === 1 && i > 0, at: START, pts: 5, keys: [0, 0, 0] })), clues: [0, 0, 0], case: makeCase(rng(seed)), used: [], pending: null, over: false }; }
/** 저장된 상태에서 늘 같은 다음 수가 나오게: 새로 고쳐도 주사위나 문제를 다시 뽑지 못한다 */
export const dice = (S) => { const r = rng((S.seed ^ (++S.step * 2654435761)) >>> 0); r(); return r; };
/** 멈춘 자리의 일: 저장한 번호로 같은 문제가 다시 나온다 */
export const again = (S, k) => { const r = rng((S.seed ^ (k * 2654435761)) >>> 0); r(); return r; };
export const now = (S) => S.players[S.turn];
export function endTurn(S) { S.pending = null; S.turn++; if (S.turn >= S.players.length) { S.turn = 0; S.round++; if (S.round > S.rounds) S.over = true; } }
export const total = (p) => p.pts + p.keys.filter(Boolean).length * PAY.key;
export const ranking = (S) => [...S.players].sort((a, b) => total(b) - total(a));
/** 저장된 것이 이 판의 상태가 맞는지 */
export const valid = (S) => Boolean(S && S.v === 1 && Array.isArray(S.players) && S.players.length && S.players.every((p) => NODES[p.at] && Array.isArray(p.keys)) && S.case?.people?.length === 6);
