// 지구와 생명 방 6번(높이와 기온)의 셈. 그림 없이 셈만 한다.
// 실제로는 1 km 올라갈 때마다 6.5도쯤 낮아진다(평균). 놀이에서는 셈하기 쉽게 6도로 센다. 0.5 km는 3도.
import { shuffle } from "../../optics.js?v=22";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const PER = 6, temp = (T0, h) => T0 - PER * h, lineOf = (T0) => T0 / PER, deg = (t) => (t < 0 ? `영하 ${-t}도` : `${t}도`), km = (h) => (h ? `${h} km` : "바닷가"), NAMES = ["가", "나", "다", "라", "마"];

/* 게임 1 산 오르기: 다음 산장의 기온에 맞는 옷을 입고 한 칸씩 오른다. 0 표지판을 읽고 · 1 먼저 셈하고 · 2 산장 높이가 들쑥날쑥 */
export const WEAR = { tee: { name: "반소매", lo: 20, hi: 99, when: "20도 이상" }, long: { name: "긴소매", lo: 10, hi: 19, when: "10~19도" }, jumper: { name: "점퍼", lo: 0, hi: 9, when: "0~9도" }, coat: { name: "두꺼운 외투", lo: -99, hi: -1, when: "0도 아래" } }, KINDS = Object.keys(WEAR);
export const wearOf = (t) => KINDS.find((k) => t >= WEAR[k].lo && t <= WEAR[k].hi);
export function hikePuzzle(lv, r, not = "") {
  for (;;) {
    const T0 = int(r, 16, 32), H = [0]; for (let i = 0; i < 4; i++) H.push(lv < 2 ? i + 1 : H.at(-1) + pick(r, [0.5, 1, 1, 1.5]));
    if (H.at(-1) > 5 || (lv === 2 && H.every((h, i) => h === i))) continue; const T = H.map((h) => temp(T0, h)), wear = T.slice(1).map(wearOf);
    if (new Set(wear).size < 3 || T.includes(0) || wear.join() === not) continue; return { lv, T0, H, T, answer: { wear } };
  }
}
/* 게임 2 눈 모자 씌우기: 0도가 되는 높이가 눈 선이다. line 눈 선 맞추기 · all 꼭대기에 눈이 남는 산 모두 고르기 */
export const TOP = 6;
export function linePuzzle(lv, r, not = "") {
  for (;;) {
    const st = lv < 2 ? 1 : 0.5, h = int(r, 1, 5 / st) * st, T0 = h * PER; let q = { type: "line", lv, st, T0, answer: { h } };
    if (lv === 1 && r() < 0.5) { const a = int(r, 1, 5); if (a === h) continue; q = { ...q, spot: { h: a, t: temp(T0, a) } }; }
    if (lv === 2) { if (r() < 0.5) { const a = int(r, 1, 5); if (a === h) continue; q = { ...q, spot: { h: a, t: temp(T0, a) } }; } else { const up = pick(r, [3, 6]), old = h - up / PER; if (old < 1) continue; q = { ...q, old, up }; } }
    if (JSON.stringify(q.answer) === not) continue; return q;
  }
}
export function allPuzzle(lv, r) {
  for (;;) { const T0 = int(r, 8, 32), pool = lv < 2 ? [1, 2, 3, 4, 5, 6] : [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6], list = shuffle(r, pool).slice(0, 5), t = list.map((h) => temp(T0, h)), a = list.map((_, i) => String(i)).filter((i) => t[i] < 0); if (t.includes(0) || a.length < 1 || a.length > 4 || (lv === 2 && !list.some((h) => h % 1))) continue; return { type: "all", lv, T0, list, a, answer: { a } }; }
}
export const snowQuiz = (lv, n, r) => { let last = ""; return Array.from({ length: n }, (_, i) => { if (i % 2) return allPuzzle(lv, r); const q = linePuzzle(lv, r, last); last = JSON.stringify(q.answer); return q; }); };

/* 게임 3 무엇이 공기를 데울까: 차례 누르기 · 땅 고르기 · 일어난 차례 · 맞는 말 */
export const FLOORS = { road: { name: "검은 길", t: 36, why: "검은 땅은 햇빛을 많이 받아들여 뜨거워져요." }, grass: { name: "풀밭", t: 29, why: "풀밭은 검은 길보다 덜 뜨거워져요." }, snow: { name: "하얀 눈밭", t: 21, why: "하얀 눈은 햇빛을 많이 튕겨 내요." }, foil: { name: "은박 돗자리", t: 23, why: "은박은 햇빛을 거의 튕겨 내요." } };
export const CHAINS = [
  { ask: "햇볕이 공기를 데우는 차례대로 눌러요.", list: ["햇빛이 맑은 공기를 지나가요", "땅이 햇빛을 받아 따뜻해져요", "땅에 닿은 공기가 데워져요", "따뜻한 공기가 위로 올라가요"] },
  { ask: "땅 가까운 공기가 위로 올라가며 식는 차례대로 눌러요.", list: ["땅에 닿은 공기가 데워져요", "가벼워진 공기가 위로 올라가요", "누르는 힘이 줄어 넓게 퍼져요", "퍼지면서 차가워져요"] }
];
export const SAYS = [
  { t: "산꼭대기는 해에 가까워서 더 더워요", a: "no", why: "해까지는 1억 5000만 km예요. 산에 올라도 가까워진 것은 아주 조금이에요." },
  { t: "맑은 공기는 햇빛을 거의 그대로 지나가게 해요", a: "yes", why: "햇빛은 공기를 지나 땅에 닿고, 땅이 먼저 따뜻해져요." },
  { t: "땅에 가까운 공기가 높은 곳의 공기보다 보통 더 따뜻해요", a: "yes", why: "땅이 바로 옆의 공기부터 데우기 때문이에요." },
  { t: "더운 나라의 아주 높은 산에는 눈이 있을 수 없어요", a: "no", why: "더운 나라라도 5 km가 넘는 높은 산꼭대기는 추워서 눈이 남아요." },
  { t: "위로 올라간 공기는 넓게 퍼지면서 차가워져요", a: "yes", why: "높은 곳은 누르는 힘이 약해서 공기가 퍼지고, 퍼지면 온도가 내려가요." },
  { t: "비행기가 나는 10 km 하늘은 땅보다 훨씬 추워요", a: "yes", why: "창밖은 영하 50도쯤이에요. 땅에서 아주 멀기 때문이에요." },
  { t: "산꼭대기의 눈이 산 전체의 공기를 차갑게 만들어요", a: "no", why: "눈 때문에 추운 것이 아니라, 높아서 추우니까 눈이 남아요." },
  { t: "한여름에도 높은 산에 갈 때는 긴 옷을 챙겨야 해요", a: "yes", why: "2 km만 올라가도 12도쯤 낮아져요." }
];
export function orderPuzzle(lv, r) {
  for (;;) { const warm = lv === 0 || r() < 0.5, T = int(r, 20, 32), hs = shuffle(r, lv === 0 ? [0, 1, 2, 3, 4, 5] : [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]).slice(0, 4), list = hs.map((h) => ({ T0: lv === 2 ? int(r, 12, 34) : T, h })), t = list.map((x) => temp(x.T0, x.h)); if (new Set(t).size < 4) continue; const by = [0, 1, 2, 3].sort((a, b) => (warm ? t[b] - t[a] : t[a] - t[b])); if (by.join() === "0,1,2,3") continue; if (lv === 2) { const hi = [0, 1, 2, 3].sort((a, b) => (warm ? list[a].h - list[b].h : list[b].h - list[a].h)); if (hi.join() === by.join() || list.some((x) => x.h > 4) || new Set(list.map((x) => x.T0)).size < 3) continue; } return { type: "order", lv, warm, list, t, answer: { order: by } }; }
}
export function coverPuzzle(r) { const list = shuffle(r, ["road", "grass", pick(r, ["snow", "foil"])]), warm = r() < 0.6, by = [...list].sort((a, b) => FLOORS[b].t - FLOORS[a].t); return { type: "cover", warm, list, a: warm ? by[0] : by[2] }; }
export const chainPuzzle = (i, r) => { for (;;) { const show = shuffle(r, [0, 1, 2, 3]); if (show.join() !== "0,1,2,3") return { type: "chain", i, show, answer: { order: [0, 1, 2, 3].map((k) => show.indexOf(k)) } }; } };
export function groundQuiz(lv, n, r) {
  const S = shuffle(r, SAYS), say = (k) => ({ type: "say", ...S[k] }), K = [["order", "cover", "order", "say", "order"], ["chain", "order", "cover", "order", "say"], ["order", "say", "chain", "order", "say"]][lv]; let k = 0;
  return Array.from({ length: n }, (_, i) => { const t = K[i % 5]; return t === "order" ? orderPuzzle(lv, r) : t === "cover" ? coverPuzzle(r) : t === "chain" ? chainPuzzle(lv === 1 ? 0 : 1, r) : say(k++); });
}
/* 눈송이 자물쇠: 0도보다 낮아지는 가장 낮은 높이 */
export const LOCKQ = [{ lv: 0, T0: 14, st: 1, answer: { h: 3 } }, { lv: 1, T0: 20, st: 1, answer: { h: 4 } }, { lv: 2, T0: 25, st: 0.5, answer: { h: 4.5 } }];
