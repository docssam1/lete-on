// 물질 방 8번(얇은 막)의 셈. 그림 없이 셈만 한다.
// 막이 두꺼워지는 빠르기(보통 칼슘 물 1분에 1 mm)와 톡 터지는 두께(2 mm까지)는 이해를 돕는 모형 값이다. 진짜 막은 처음에 빨리, 갈수록 천천히 두꺼워진다.
import { shuffle } from "../../optics.js?v=24";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const NAMES = ["가", "나", "다", "라"], R0 = 6, POP = 2, LAST = 10;
/** 칼슘 물 세 가지: rate = 1분에 몇 mm */
export const BATH = { weak: { name: "묽은 칼슘 물", short: "묽은 물", rate: 0.5, t: "2분에 1 mm" }, mid: { name: "보통 칼슘 물", short: "보통 물", rate: 1, t: "1분에 1 mm" }, strong: { name: "진한 칼슘 물", short: "진한 물", rate: 2, t: "1분에 2 mm" } };
/** min분 담근 막의 두께(mm). 반지름 6 mm 방울이라 6 mm면 속까지 젤리 */
export const skin = (min, bath = "mid") => Math.max(0, Math.min(R0, min * BATH[bath].rate)), liftAt = (goal, bath = "mid", start = 0) => start + goal / BATH[bath].rate;
export const feel = (mm) => (mm <= POP ? "톡 터져요" : mm < R0 ? "쫄깃해요" : "속까지 젤리예요");

/* 게임 1 구슬 건지기: 0 두 구슬, 막이 보임 · 1 세 구슬, 막은 가려지고 시계만 · 2 컵마다 칼슘 물의 진하기와 넣는 때가 다름 */
export const TOL = [0.45, 0.42, 0.42], SEC = [2, 1.9, 2.1];
export function beadPuzzle(lv, r) {
  for (;;) {
    const n = lv ? 3 : 2, one = lv === 1 ? pick(r, ["weak", "mid", "mid", "strong"]) : "mid", beads = Array.from({ length: n }, () => { const bath = lv === 2 ? pick(r, ["weak", "mid", "strong"]) : one, start = lv === 2 ? int(r, 0, 3) : 0; return { goal: int(r, 1, 5), bath, start }; }), at = beads.map((b) => liftAt(b.goal, b.bath, b.start));
    if (at.some((t) => t % 1 || t < 1 || t > 9) || new Set(at).size < n || (lv === 2 && (new Set(beads.map((b) => b.bath)).size < 2 || beads.every((b) => b.start === beads[0].start) || Math.min(...beads.map((b) => b.start)) > 0))) continue; if (lv === 0 && Math.abs(at[0] - at[1]) < 1) continue; return { lv, hide: lv > 0, beads, answer: { at } };
  }
}

/* 게임 2 굳는 짝 찾기. 상태 0 = 물처럼 흐름, 1 = 젤리. 모두 녹은 채로 시작한다 */
export const MATS = { alg: { name: "알긴산 물", from: "미역", gel: "알긴산 젤리" }, agar: { name: "한천 물", from: "우뭇가사리", gel: "한천 젤리" }, egg: { name: "달걀흰자", from: "달걀", gel: "익은 흰자" }, gela: { name: "젤라틴 물", from: "동물의 껍질과 뼈", gel: "젤라틴 젤리" } };
export const ACTS = { ca: { name: "칼슘 물 만나기", short: "칼슘", T: 20 }, cool: { name: "냉장고에서 식히기", short: "식히기", T: 5 }, warm: { name: "따뜻한 물 50도에 두기", short: "50도", T: 50 }, boil: { name: "펄펄 끓이기", short: "끓이기", T: 100 } };
export const RULE = { alg: { gel: ["ca"], melt: [] }, agar: { gel: ["cool"], melt: ["boil"] }, egg: { gel: ["boil"], melt: [] }, gela: { gel: ["cool"], melt: ["warm", "boil"] } };
export const after = (mat, s, act) => (RULE[mat].gel.includes(act) ? 1 : RULE[mat].melt.includes(act) ? 0 : s), run = (mat, acts) => { let s = 0; return acts.map((a) => (s = after(mat, s, a))); };
export const WHY = { alg: { ca: "알긴산은 칼슘을 만나면 바로 굳어요.", cool: "알긴산은 식혀도 달라지지 않아요. 칼슘이 있어야 굳어요.", warm: "알긴산은 데워도 달라지지 않아요.", boil: "알긴산은 끓여도 달라지지 않아요. 굳은 것은 굳은 채로 있어요." }, agar: { ca: "한천은 칼슘을 만나도 달라지지 않아요.", cool: "한천은 식으면 굳어요.", warm: "한천은 50도로는 달라지지 않아요. 굳은 것은 끓여야 녹아요.", boil: "한천은 펄펄 끓이면 녹아요." }, egg: { ca: "달걀흰자는 칼슘 물로는 굳지 않아요.", cool: "달걀흰자는 식혀도 달라지지 않아요. 익은 것은 돌아오지 않아요.", warm: "50도는 달걀흰자가 굳기에 아직 낮아요. 익은 것은 돌아오지 않아요.", boil: "달걀흰자는 뜨거우면 굳고, 다시는 물이 되지 않아요." }, gela: { ca: "젤라틴은 칼슘을 만나도 달라지지 않아요.", cool: "젤라틴은 냉장고에서 식으면 굳어요.", warm: "젤라틴은 50도면 스르르 녹아요.", boil: "젤라틴은 끓이면 녹아요." } };
export const GOALS = [
  { t: "데우지도 식히지도 않고 굳히기", ok: (m, a) => a === "ca", id: "alg-ca" },
  { t: "끓여서 굳히기. 식어도 물로 안 돌아가요", ok: (m, a) => a === "boil", id: "egg-boil" },
  { t: "식혀서 굳히기. 50도에서도 안 녹아야 해요", ok: (m, a) => a === "cool" && after(m, 1, "warm") === 1, id: "agar-cool" },
  { t: "식혀서 굳히기. 50도에서는 스르르 녹아야 해요", ok: (m, a) => a === "cool" && after(m, 1, "warm") === 0, id: "gela-cool" }
];
export const pairOk = (g, m, a) => after(m, 0, a) === 1 && g.ok(m, a);
export const MELT = { "한천 젤리": "한천은 끓이면 다시 녹아요.", "젤라틴 젤리": "젤라틴은 50도만 되어도 녹아요.", "얼음": "얼음은 녹아서 물이 돼요.", "초콜릿": "초콜릿은 따뜻하면 녹고, 식으면 다시 굳어요.", "버터": "버터는 따뜻하면 녹고, 식으면 다시 굳어요." }, STAY = { "삶은 달걀흰자": "익은 달걀은 돌아오지 않아요.", "알긴산 구슬": "칼슘으로 굳은 막은 끓여도 안 녹아요.", "구운 빵": "반죽이 익으면 돌아오지 않아요.", "두부": "굳은 콩물은 끓여도 다시 콩물이 되지 않아요.", "구운 고기": "익은 고기는 돌아오지 않아요." };
export const meltOf = (k) => k in MELT, meltWhy = (k) => MELT[k] || STAY[k];
export const meltQuiz = (r) => { const k = int(r, 2, 3), a = shuffle(r, Object.keys(MELT)).slice(0, k), b = shuffle(r, Object.keys(STAY)).slice(0, 5 - k); return { type: "melt", list: shuffle(r, [...a, ...b]), a, answer: { m: a.join() } }; };
export function flipQuiz(lv, r, mats = Object.keys(MATS)) { for (;;) { const n = [3, 4, 5][lv], mat = pick(r, lv ? mats : mats.filter((m) => m !== "gela")), pool = lv ? Object.keys(ACTS) : ["ca", "cool", "boil"], acts = Array.from({ length: n }, () => pick(r, pool)); if (acts.some((a, i) => i && a === acts[i - 1])) continue; const s = run(mat, acts); if (!s.includes(1) || (mat === "agar" || mat === "gela" ? new Set(s.slice(s.indexOf(1))).size < 2 : s[0] === 1)) continue; return { type: "flip", mat, acts, answer: { s } }; } }
/** 관찰 쪽지를 보고 어떤 재료인지 찾기 */
export function hiddenQuiz(r) { for (;;) { const mat = pick(r, Object.keys(MATS)), acts = shuffle(r, Object.keys(ACTS)).concat(pick(r, ["warm", "boil"])).slice(0, 5); if (acts[3] === acts[4]) continue; const s = run(mat, acts), same = Object.keys(MATS).filter((m) => run(m, acts).join() === s.join()); if (same.length !== 1) continue; return { type: "hidden", acts, s, a: mat, answer: { m: mat + acts.join() } }; } }
export function gelPuzzle(lv, r, i = 0) {
  if (lv === 0) { if (i % 2 === 0) { const mat = pick(r, ["alg", "agar", "egg"]); return { type: "how", mat, a: RULE[mat].gel[0], answer: { h: mat } }; } return flipQuiz(0, r); }
  if (lv === 1) { if (i % 2 === 0) { const g = int(r, 0, 3), [mat, act] = GOALS[g].id.split("-"); return { type: "pair", g, answer: { mat, act } }; } return i % 4 === 1 ? flipQuiz(1, r) : meltQuiz(r); }
  return i % 3 === 0 ? hiddenQuiz(r) : i % 3 === 1 ? flipQuiz(2, r) : meltQuiz(r);
}

/* 게임 3 자른 구슬 읽기. way in = 알긴산 섞은 망고를 칼슘 물에(막이 안쪽으로), out = 칼슘 섞은 망고를 알긴산 물에(막이 바깥으로) */
export const WAY = { in: { name: "알긴산 섞은 망고를 칼슘 물에", short: "칼슘 물 통" }, out: { name: "칼슘 섞은 망고를 알긴산 물에", short: "알긴산 물 통" } };
export const juice = (q) => q.way === "out" || q.mm < R0;
export function orderQuiz(lv, r) { for (;;) { const n = lv ? 4 : 3, list = Array.from({ length: n }, () => { const bath = lv === 2 ? pick(r, ["weak", "mid", "strong"]) : "mid", mm = int(r, 1, lv === 2 ? 5 : 6); return { mm, bath, way: "in", t: mm / BATH[bath].rate }; }); if (new Set(list.map((x) => x.t)).size < n || new Set(list.map((x) => x.mm)).size < (lv === 2 ? 3 : n) || (lv === 2 && new Set(list.map((x) => x.bath)).size < 2)) continue; const order = list.map((_, i) => i).sort((a, b) => list[a].t - list[b].t); if (order.every((v, i) => v === i) || (lv === 2 && list.map((_, i) => i).sort((a, b) => list[a].mm - list[b].mm).join() === order.join())) continue; return { type: "order", lv, list, answer: { order } }; } }
export function whichQuiz(r) { const a = int(r, 1, 2), rest = shuffle(r, [3, 4, 5, 6]).slice(0, 2), list = shuffle(r, [a, ...rest]).map((mm) => ({ mm, way: "in", bath: "mid" })); return { type: "which", list, a: list.findIndex((x) => x.mm <= POP), answer: { w: list.map((x) => x.mm).join() } }; }
export function timeQuiz(r) { for (;;) { const bath = pick(r, ["weak", "mid", "strong"]), mm = int(r, 1, 5), m = mm / BATH[bath].rate; if (m % 1 || m < 2 || m > 10) continue; return { type: "time", bead: { mm, bath, way: "in" }, answer: { m } }; } }
export const bathQuiz = (r) => { const way = pick(r, ["in", "out"]); return { type: "bath", bead: { mm: int(r, 1, 2), way, bath: "mid" }, a: way, answer: { b: way + r().toFixed(3) } }; };
export const textOf = (c) => (c.way === "in" ? `${BATH[c.bath].name}에 ${c.min}분` : `알긴산 물에 ${c.min}분`);
export function recordQuiz(r) {
  for (;;) { const make = () => { const way = pick(r, ["in", "in", "out"]), bath = way === "out" ? "mid" : pick(r, ["weak", "mid", "strong"]), min = int(r, 1, 8); return { way, bath, min, mm: min * BATH[bath].rate }; }, a = make(), all = [a]; if (a.mm % 1 || a.mm < 1 || a.mm > (a.way === "out" ? 2 : 5)) continue; for (let i = 0; all.length < 4 && i < 300; i++) { const c = make(); if (c.mm % 1 || c.mm < 1 || c.mm > (c.way === "out" ? 2 : 5) || all.some((x) => x.way === c.way && x.mm === c.mm)) continue; all.push(c); } if (all.length < 4 || new Set(all.map((x) => x.way)).size < 2 || !all.slice(1).some((x) => x.mm === a.mm || x.min === a.min)) continue; const list = shuffle(r, all); return { type: "record", bead: a, list, a: list.indexOf(a), answer: { r: textOf(a) } }; }
}
/** 속에 주스가 남아 있는 것 모두 */
export function leftQuiz(r) { for (;;) { const list = Array.from({ length: 5 }, () => { const way = pick(r, ["in", "in", "in", "out"]), bath = way === "out" ? "mid" : pick(r, ["weak", "mid", "strong"]), min = pick(r, way === "out" ? [2, 3, 10] : [1, 2, 3, 4, 6, 8, 12]); return { way, bath, min, mm: Math.min(R0, min * BATH[bath].rate) }; }), a = list.filter(juice); if (new Set(list.map(textOf)).size < 5 || a.length < 2 || a.length > 3 || list.filter((x) => x.way === "out").length !== 1 || list.some((x) => x.mm % 1)) continue; const L = list.map((x, i) => ({ ...x, id: `b${i}` })); return { type: "left", list: L, a: L.filter(juice).map((x) => x.id), answer: { l: L.map(textOf).join() } }; } }
export function popPuzzle(lv, r, i = 0) { if (lv === 0) return i % 2 ? orderQuiz(0, r) : whichQuiz(r); if (lv === 1) return [timeQuiz, bathQuiz, (q) => orderQuiz(1, q)][i % 3](r); return [recordQuiz, leftQuiz, (q) => orderQuiz(2, q)][i % 3](r); }

/* 자물쇠: 막이 2 mm일 때 건져야 톡 터진다. 어려움은 늦게 넣은 묽은 물 */
export const LOCKS = [{ goal: 2, bath: "mid", start: 0 }, { goal: 2, bath: "weak", start: 0 }, { goal: 2, bath: "weak", start: 3 }].map((b, lv) => ({ lv, hide: lv > 0, beads: [b], answer: { at: [liftAt(b.goal, b.bath, b.start)] } }));
