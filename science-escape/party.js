// 과학 섬 탐험(주사위 놀이)의 규칙과 셈: 길 · 칸 · 점수 · 등대 열쇠 사건. 그림 없이 셈만 한다. 상태(S)는 그대로 저장했다가 이어서 할 수 있다.
import { rng } from "./optics.js?v=23";
export const ZONES = ["energy", "matter", "earth"], ZNAME = { energy: "에너지 방", matter: "물질 방", earth: "지구와 생명 방" };
/* 칸: ask 탐구 · why 추리 · lab 실험 게임 · play 놀이(arcade.js) · luck 행운 상자 · shop 가게 · duel 대결 · cannon 대포(등대로 날아감) · wind 바람(앞으로) · slip 미끄럼(뒤로) · guard 지킴이(지나가기만 해도 만난다) · start 출발 · light 등대 */
export const KINDS = { ask: { n: "탐구 문제", c: "#1f7fd6" }, why: { n: "추리 문제", c: "#7a4bd0" }, lab: { n: "실험 게임", c: "#f06a12" }, play: { n: "놀이", c: "#2f9d3f" }, luck: { n: "행운 상자", c: "#f2b200" }, shop: { n: "가게", c: "#b0702c" }, duel: { n: "대결", c: "#d6321f" }, cannon: { n: "대포", c: "#3b4650" }, wind: { n: "바람", c: "#22a6a0" }, slip: { n: "미끄럼", c: "#6b7c88" }, guard: { n: "열쇠 지킴이", c: "#e0308a" }, start: { n: "출발", c: "#14171a" }, light: { n: "등대", c: "#e2321f" } };
/* 섬의 길. 한 줄 = [칸 이름, 일, x, 높이, z, (길의 모양)]. 모양은 앞 칸에서 이 칸으로 오는 길: 없으면 흙길 · w 성벽 위 · s 돌계단 · b 나무다리 · r 출렁다리 */
const WAY = {
  energy: [["a0", "start", -9, 0.35, 9.6], ["a1", "ask", -11.3, 0.4, 8.9], ["a2", "lab", -13.5, 0.5, 7.7], ["a3", "play", -15.2, 0.7, 5.9], ["a4", "luck", -16.3, 1.1, 3.8], ["a5", "cannon", -16.2, 1.7, 1.5], ["a6", "ask", -14.4, 2.3, 0], ["a7", "lab", -12.3, 2.9, -1.3], ["a8", "shop", -12.8, 3.6, -3.6], ["a9", "play", -15, 4.2, -4.8], ["a10", "why", -16.2, 4.9, -7], ["a11", "guard", -14.6, 5.4, -9.1], ["a12", "wind", -12.1, 5, -10.2], ["a13", "lab", -9.8, 4.4, -10.4], ["a14", "duel", -7.6, 3.9, -10.2, "s"],
    ["b0", "ask", -5.4, 3.9, -10.2, "w"], ["b1", "play", -3.5, 3.9, -10.2, "w"], ["b2", "lab", -1.5, 3.9, -10.2, "w"], ["w1", "lab", -5.4, 3.9, -7.6, "w"], ["w2", "play", -5.4, 3.9, -4.9, "w"], ["w3", "luck", -5.4, 3.9, -2.2, "w"], ["w4", "ask", -2.8, 3.9, -2.2, "w"], ["g", "lab", 0, 3.9, -2.2, "w"], ["c", "light", 0, 4.9, -5, "s"],
    ["i1", "lab", -19.2, 1, 4.9, "b"], ["i2", "ask", -22.2, 0.7, 5.3, "b"], ["i3", "play", -24.8, 0.8, 4.1], ["i4", "lab", -27, 1, 2.2], ["i5", "luck", -28.4, 1.6, -0.2], ["i6", "lab", -27.9, 2.6, -2.9], ["i7", "why", -25.7, 3.6, -4.6], ["i8", "play", -22.9, 4.4, -5.8], ["i9", "lab", -19.5, 4.8, -6.7, "r"]],
  earth: [["b3", "luck", 1.5, 3.9, -10.2, "w"], ["b4", "why", 3.5, 3.9, -10.2, "w"], ["b5", "duel", 5.4, 3.9, -10.2, "w"], ["e1", "luck", 2.7, 4.4, -5, "s"], ["e2", "lab", 5.4, 3.9, -5, "s"], ["e3", "play", 5.4, 3.9, -7.6, "w"], ["e4", "play", 5.4, 3.9, -2.2, "w"], ["e5", "wind", 8, 2.7, -1.2, "s"], ["e6", "lab", 10.2, 1.9, -0.4],
    ["r0", "ask", 7.7, 4, -10.3, "s"], ["r1", "lab", 9.9, 4.3, -10.2], ["r2", "play", 12.1, 4.5, -9.6], ["r3", "shop", 14.2, 4.3, -8.4], ["r4", "guard", 15.9, 3.8, -6.7], ["r5", "slip", 16.7, 3.1, -4.5], ["r6", "ask", 15.8, 2.5, -2.4], ["r7", "lab", 13.9, 2.1, -1.1], ["r8", "luck", 12.3, 1.8, 0.6], ["r9", "play", 13.2, 1.6, 3, "r"], ["r10", "why", 15.2, 1.1, 4.3], ["r11", "cannon", 15.7, 0.8, 6.4], ["r12", "ask", 14.1, 0.5, 8], ["r13", "lab", 11.7, 0.4, 8.8], ["r14", "duel", 9.4, 0.4, 8.7],
    ["v1", "play", 18.4, 1.2, 4.1, "b"], ["v2", "lab", 21.4, 1.1, 4.2, "b"], ["v3", "ask", 24, 1.6, 3.8], ["v4", "wind", 26.5, 2.3, 4.8], ["v5", "lab", 28.4, 3, 6.8], ["v6", "luck", 29, 3.4, 9.5], ["v7", "play", 27.6, 3, 11.9], ["v8", "lab", 25.1, 2.3, 13.2], ["v9", "why", 22.5, 1.5, 12.8], ["v10", "duel", 20.3, 0.9, 11.3], ["v11", "lab", 17.2, 0.9, 10.1, "b"]],
  matter: [["d1", "wind", 0, 2.4, 0, "s"], ["d2", "shop", 0, 0.7, 2.3, "s"], ["p1", "lab", -2.6, 0.6, 3.4], ["p2", "ask", -4.9, 0.5, 4.8], ["p3", "play", -7.1, 0.4, 6.8], ["q1", "play", 2.6, 0.6, 3.4], ["q2", "why", 4.9, 0.5, 4.8], ["q3", "lab", 7.2, 0.4, 6.4],
    ["m0", "play", 7.2, 0.45, 9.6], ["m1", "ask", 5, 0.7, 10.2], ["m2", "lab", 2.6, 1.1, 10.2, "b"], ["m3", "guard", 0, 1.2, 10.3, "b"], ["m4", "luck", -2.6, 1.1, 10.2, "b"], ["m5", "why", -5, 0.7, 10.3, "b"], ["m6", "lab", -7, 0.4, 11]]
}, FORK = { a4: ["a5", "i1"], r10: ["r11", "v1"], b0: ["b1", "w1"], g: ["c", "d1"], e2: ["e3", "e4"], d2: ["p1", "q1"] }, JOIN = { b2: "b3", b5: "r0", e3: "b5", w4: "g", c: "e1", e1: "e2", e4: "e5", e6: "r8", p3: "a0", q3: "r14", r14: "m0", m6: "a0", d1: "d2", i9: "a10", v11: "r12" };
/** 갈림길에서 보여 줄 길 이름 */
export const SIGN = { a5: "산길", i1: "얼음섬 다리", r11: "숲 아랫길", v1: "화산섬 다리", b1: "북쪽 성벽", w1: "서쪽 성벽", c: "등대 계단", d1: "성문 밖", e3: "동쪽 성벽", e4: "숲 지름길", p1: "항구 쪽", q1: "호수 쪽" };
export const NODES = (() => { const o = {}, all = Object.entries(WAY).flatMap(([zone, l]) => l.map(([id, kind, x, y, z, by = ""]) => ({ id, kind, zone, x, y, z, by }))); all.forEach((n, i) => { const nx = all[i + 1]; o[n.id] = { ...n, next: FORK[n.id] || [JOIN[n.id] || nx.id] }; }); return o; })();
/** 길 하나의 모양: 들어오는 칸이 정한 것. 성벽 모서리로 합쳐지는 길은 성벽 */
export const roadOf = (a, b) => (a === "e3" || a === "w4" || a === "b2" ? "w" : a === "e6" || a === "p3" || a === "q3" || a === "m6" ? "" : a === "i9" ? "r" : a === "v11" ? "b" : NODES[b].by);
export const START = "a0", COST = 6, PAY = { ask: 3, why: 5, lab: 6, play: 2, duel: 3, light: 4, start: 3, last: 10, key: 20, all: 5 }, ROUNDS = [8, 14], LUCK = [3, 5, 8, "again", "all", "item"];
/* 물건: 주사위를 굴리기 전에 쓴다(돋보기는 문제에서). 셋까지 가진다 */
export const ITEMS = { two: { n: "쌍주사위", cost: 3, t: "주사위 두 개를 한꺼번에 굴려요" }, pick: { n: "마음 주사위", cost: 4, t: "나올 수를 내가 골라요" }, lens: { n: "요술 돋보기", cost: 3, t: "문제에서 틀린 답 둘을 지워요" }, magnet: { n: "포인트 자석", cost: 4, t: "앞선 친구의 포인트를 3만큼 끌어와요" }, rocket: { n: "로켓", cost: 7, t: "아직 못 받은 열쇠 조각의 지킴이에게 날아가요" } }, BAG = 3;
export const back = (id) => { const l = Object.values(NODES).filter((n) => n.next.includes(id)); return (l.find((n) => n.next[0] === id) || l[0]).id; };
/** 여기서 아직 못 받은 열쇠 조각의 지킴이까지 가장 짧은 칸 수와 그 칸 */
export function nearest(p, from = p.at) { const seen = new Set([from]); let ring = [from]; for (let d = 1; ring.length; d++) { const next = []; for (const a of ring) for (const b of NODES[a].next) { if (seen.has(b)) continue; seen.add(b); if (NODES[b].kind === "guard" && !p.keys[ZONES.indexOf(NODES[b].zone)]) return { id: b, d, zone: NODES[b].zone }; next.push(b); } ring = next; } return null; }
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
export function newGame({ humans = 1, rounds = 8, lv = 0, seed = (Math.random() * 1e9) | 0 } = {}) { const ids = humans === 1 ? [0, 1, 2] : Array.from({ length: humans }, (_, i) => i); return { v: 2, seed, step: 0, lv, rounds, round: 1, turn: 0, players: ids.map((k, i) => ({ face: FACES[k].id, name: FACES[k].name, cpu: humans === 1 && i > 0, at: START, pts: 5, keys: [0, 0, 0], bag: [] })), clues: [0, 0, 0], case: makeCase(rng(seed)), used: [], pending: null, over: false }; }
/** 물건 하나를 가방에 넣는다. 가득 찼으면 false */
export const gain = (p, id) => (p.bag.length < BAG ? (p.bag.push(id), true) : false);
export const spend = (p, id) => { const i = p.bag.indexOf(id); if (i >= 0) p.bag.splice(i, 1); return i >= 0; };
/** 저장된 상태에서 늘 같은 다음 수가 나오게: 새로 고쳐도 주사위나 문제를 다시 뽑지 못한다 */
export const dice = (S) => { const r = rng((S.seed ^ (++S.step * 2654435761)) >>> 0); r(); return r; };
/** 멈춘 자리의 일: 저장한 번호로 같은 문제가 다시 나온다 */
export const again = (S, k) => { const r = rng((S.seed ^ (k * 2654435761)) >>> 0); r(); return r; };
export const now = (S) => S.players[S.turn];
/** 두 차례마다 여는 실험 대결. 사람이 둘까지면 모두, 셋 이상이면 두 명씩 번갈아 한다 */
const meeting = (S) => { const h = S.players.map((_, i) => i).filter((i) => !S.players[i].cpu); if (h.length < 3) return h; const k = S.round / 2 - 1; return [h[(k * 2) % h.length], h[(k * 2 + 1) % h.length]]; };
export function endTurn(S) { S.pending = null; S.turn++; if (S.turn >= S.players.length) { S.turn = 0; if (S.round % 2 === 0) S.meet = { round: S.round, left: meeting(S), won: [], told: 0 }; S.round++; if (S.round > S.rounds) S.over = true; } }
/** 마지막 두 차례는 포인트가 두 배 */
export const twice = (S) => S.round > S.rounds - 2;
export const total = (p) => p.pts + p.keys.filter(Boolean).length * PAY.key;
export const ranking = (S) => [...S.players].sort((a, b) => total(b) - total(a));
/** 저장된 것이 이 판의 상태가 맞는지 */
export const valid = (S) => Boolean(S && S.v === 2 && Array.isArray(S.players) && S.players.length && S.players.every((p) => NODES[p.at] && Array.isArray(p.keys) && Array.isArray(p.bag)) && S.case?.people?.length === 6);
