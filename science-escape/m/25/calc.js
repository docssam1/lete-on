// 지구와 생명 방 5번(지구의 기울기)의 셈. 그림 없이 셈만 한다.
// 낮의 길이는 진짜 식(기울기 23.5도, 마을의 자리, 때)으로 셈하고 30분 단위로 다듬은 어림값이다. 해의 크기와 공기에 꺾이는 빛은 넣지 않아서 실제보다 몇 분 짧을 수 있다.
// 햇빛이 퍼지는 칸 수도 진짜 식이다: 빛의 폭이 2칸이면 닿는 길이는 2 ÷ sin(해의 높이). 빛 알갱이의 수만 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=22";
const pick = (r, a) => a[Math.floor(r() * a.length)], RAD = Math.PI / 180;
export const TILT = 23.5, LATS = Array.from({ length: 15 }, (_, i) => 70 - i * 10), EDGE = 66.5;
/** 때 넷(0 3월 · 1 6월 · 2 9월 · 3 12월): 해가 곧게 비추는 자리(도) */
export const DATES = [{ m: "3월", dec: 0 }, { m: "6월", dec: TILT }, { m: "9월", dec: 0 }, { m: "12월", dec: -TILT }];
export const hoursAt = (lat, dec) => { const x = -Math.tan(lat * RAD) * Math.tan(dec * RAD); return x <= -1 ? 24 : x >= 1 ? 0 : Math.acos(x) / Math.PI * 24; }, hours = (lat, d) => Math.round(hoursAt(lat, DATES[d].dec) * 2) / 2;
export const place = (lat) => (lat ? `${lat > 0 ? "북쪽" : "남쪽"} ${Math.abs(lat)}도` : "적도"), hm = (h) => `${Math.floor(h)}시간${h % 1 ? " 반" : ""}`;

/* ── 1 낮은 몇 시간?: 0 보면서 옮기기 · 1 먼저 생각하고 하루 돌리기 · 2 때와 자리를 함께(밤의 길이로 묻기) ── */
export function dayPuzzle(lv, r, not = "") {
  for (;;) {
    const d = pick(r, [1, 3]), lat = pick(r, LATS), H = hours(lat, d), side = Math.sign(lat); if (lv === 2 && !lat) continue;
    const answer = lv === 2 ? { lat, d } : { lat }; if (JSON.stringify(answer) === not) continue; return { lv, d, side, H, goal: lv === 2 ? 24 - H : H, answer };
  }
}
/* ── 2 계절 엽서 배달 ── */
export const SEASON = ["봄", "여름", "가을", "겨울"], TOWN = { seoul: { name: "서울", n: 1 }, tokyo: { name: "도쿄", n: 1 }, london: { name: "런던", n: 1 }, newyork: { name: "뉴욕", n: 1 }, sydney: { name: "시드니", n: 0 }, cape: { name: "케이프타운", n: 0 }, auck: { name: "오클랜드", n: 0 } }, seasonOf = (t, d) => (TOWN[t].n ? d : (d + 2) % 4);
/** 자리 넷(가 왼쪽 · 나 앞 · 다 오른쪽 · 라 뒤). lean = 축의 위쪽이 기운 쪽(1 오른쪽, -1 왼쪽). 지구는 가 → 나 → 다 → 라로 돈다 */
export const SPOTS = ["가", "나", "다", "라"], dateAt = (p, lean = 1) => (p + (lean > 0 ? 1 : 3)) % 4, spotAt = (d, lean = 1) => [0, 1, 2, 3].find((p) => dateAt(p, lean) === d);
export const CLUES = [
  { t: "서울에서 낮이 가장 긴 때예요", d: 1 }, { t: "시드니에서 낮이 가장 긴 때예요", d: 3 }, { t: "남극에 하루 종일 해가 떠 있어요", d: 3 }, { t: "북극에 하루 종일 해가 떠 있어요", d: 1 }, { t: "서울의 한낮 그림자가 가장 길어요", d: 3 }, { t: "시드니의 한낮 그림자가 가장 길어요", d: 1 },
  { t: "낮과 밤이 비슷하고, 서울은 이제 더워져요", d: 0 }, { t: "낮과 밤이 비슷하고, 시드니는 이제 더워져요", d: 2 }, { t: "낮과 밤이 비슷하고, 서울에 단풍이 들어요", d: 2 }, { t: "낮과 밤이 비슷하고, 시드니에 단풍이 들어요", d: 0 }
];
export const TELL = ["낮과 밤의 길이가 비슷한 때예요. 서울은 봄, 시드니는 가을이에요.", "북쪽이 해 쪽으로 기울었어요. 서울은 여름, 시드니는 겨울이에요.", "낮과 밤의 길이가 비슷한 때예요. 서울은 가을, 시드니는 봄이에요.", "남쪽이 해 쪽으로 기울었어요. 시드니는 여름, 서울은 겨울이에요."];
export function tripPuzzle(lv, r, not = "") {
  for (;;) {
    const lean = lv && r() < 0.5 ? -1 : 1, n = [1, 3, 2][lv], cards = []; let last = -1; for (let i = 0; i < n; i++) { let d = Math.floor(r() * 4); while (d === last) d = Math.floor(r() * 4); last = d; if (lv === 2) cards.push(pick(r, CLUES.filter((c) => c.d === d))); else { const t = pick(r, lv ? Object.keys(TOWN) : ["seoul", "sydney"]); cards.push({ town: t, s: seasonOf(t, d), d }); } }
    const answer = { p: cards.map((c) => spotAt(c.d, lean)) }; if (lv === 2 && cards.every((c) => c.d % 2 === 0)) continue; if (JSON.stringify([answer, lean]) === not) continue; return { type: "trip", lv, lean, cards, answer };
  }
}
/** 지금 지구가 이 자리일 때 맞는 엽서 모두 고르기(여섯 장 가운데 둘이나 셋) */
export function mailQuiz(lv, r) { const lean = lv && r() < 0.5 ? -1 : 1, p = Math.floor(r() * 4), d = dateAt(p, lean), n = 2 + Math.floor(r() * 2), ts = shuffle(r, Object.keys(TOWN)).slice(0, 6), list = ts.map((t, i) => { const s = seasonOf(t, d), w = (s + (r() < 0.6 ? 2 : r() < 0.5 ? 1 : 3)) % 4; return { id: t, s: i < n ? s : w }; }), a = ts.slice(0, n); return { type: "mail", lv, lean, p, d, list: shuffle(r, list), a }; }
export const SAYS = [
  { t: "여름은 지구가 해에 가까워져서 와요", a: "no", why: "지구는 7월에 오히려 해에서 조금 더 멀어요. 기울기 때문이에요." }, { t: "서울이 겨울일 때 시드니는 여름이에요", a: "yes", why: "북쪽과 남쪽은 계절이 반대예요." }, { t: "해 둘레를 도는 동안 지구가 기운 쪽은 그대로예요", a: "yes", why: "늘 같은 쪽을 가리켜서, 어떤 때는 북쪽이, 어떤 때는 남쪽이 해를 향해요." }, { t: "적도 마을은 일 년 내내 낮이 12시간쯤이에요", a: "yes", why: "적도에서는 어느 때나 하루의 절반이 낮이에요." },
  { t: "지구가 똑바로 서 있어도 계절은 똑같이 바뀌어요", a: "no", why: "기울지 않으면 낮의 길이가 늘 12시간쯤이라 계절이 거의 없어요." }, { t: "북극에 해가 지지 않을 때 남극은 하루 종일 깜깜해요", a: "yes", why: "북쪽이 해 쪽으로 기울면, 남쪽 끝은 해의 반대쪽을 향해요." }, { t: "12월에는 세상 모든 곳이 겨울이에요", a: "no", why: "남쪽에 있는 호주는 12월이 여름이에요." }, { t: "봄과 가을이 시작될 때쯤에는 낮과 밤의 길이가 비슷해요", a: "yes", why: "그때는 북쪽도 남쪽도 해 쪽으로 기울지 않아요." }
];
export function mailRound(lv, n, r) {
  const plan = [["trip", "trip", "mail", "trip", "say"], ["trip", "mail", "trip", "say", "trip"], ["trip", "say", "trip", "mail", "trip"]][lv], out = [], used = new Set(), S = shuffle(r, SAYS); let last = ""; for (let i = 0; out.length < n && i < 4000; i++) { const t = plan[out.length % plan.length], q = t === "trip" ? tripPuzzle(lv, r, last) : t === "mail" ? mailQuiz(lv, r) : { type: "say", ...S.pop() }, k = t === "trip" ? JSON.stringify(q.cards) : JSON.stringify(q); if (used.has(k)) continue; used.add(k); if (t === "trip") last = JSON.stringify([q.answer, q.lean]); out.push(q); } return out;
}
/* ── 3 기우는 햇빛: 폭 2칸짜리 빛이 두 줄 바닥에 닿는다. 곧게 비추면 2칸 × 2줄 = 4칸 ── */
export const ROWS = 2, WIDE = 2, MAXL = 13, SEC = 15, spread = (deg) => WIDE / Math.sin(deg * RAD), height = (L) => Math.asin(Math.min(1, WIDE / L)) / RAD, lenAt = (k) => WIDE + (MAXL - WIDE) * k, kOf = (L) => (L - WIDE) / (MAXL - WIDE), colsAt = (k) => Math.round(lenAt(k));
/** 해의 높이마다 불 켜지는 칸(24알갱이가 나누어떨어지는 다섯) */
export const HIGHS = [[90, 4], [42, 6], [30, 8], [20, 12], [10, 24]];
export function lampPuzzle(lv, r) {
  for (;;) {
    if (lv === 0) { const cells = pick(r, [6, 8, 10, 12, 14, 16, 18, 20, 22]); return { type: "stop", lv, S: 24, cells, answer: { at: kOf(cells / ROWS) } }; }
    const S = pick(r, [24, 36, 48, 60]), per = pick(r, [2, 3, 4, 5, 6]), cells = S / per; if (cells % 2 || cells < 6 || cells > 22) continue; if (lv === 1) return { type: "stop", lv, S, per, cells, answer: { at: kOf(cells / ROWS) } };
    const T = pick(r, [24, 36, 48, 60]), ref = T / per; if (T === S || ref % 2 || ref < 4 || ref > 24) continue; return { type: "stop", lv, S, per, cells, ref: { S: T, cells: ref }, answer: { at: kOf(cells / ROWS) } };
  }
}
/** 어느 바닥이 가장 따뜻할까(차가울까). lv 0은 알갱이 수가 같다 */
export function warmQuiz(lv, r) { for (;;) { const L = [0, 1, 2].map(() => { const c = pick(r, [4, 6, 8, 12]), S = lv ? pick(r, [24, 48]) : 24; return { S, cells: c, per: S / c }; }), v = L.map((x) => x.per), cold = lv > 0 && r() < 0.5, w = cold ? Math.min(...v) : Math.max(...v); if (new Set(v).size !== 3 || new Set(L.map((x) => x.cells)).size !== 3) continue; return { type: "warm", lv, list: L, cold, a: String(v.indexOf(w)) }; } }
export const WHENS = { noonS: { name: "여름 한낮", low: false, why: "해가 높이 떠서 햇빛이 곧게 내려와요." }, noonW: { name: "겨울 한낮", low: true, why: "겨울에는 한낮에도 해가 낮아요." }, set: { name: "해 질 무렵", low: true, why: "해가 낮아서 빛이 길게 퍼져요." }, rise: { name: "해 뜬 직후", low: true, why: "해가 막 떠서 아주 낮아요." }, eq: { name: "적도의 한낮", low: false, why: "적도에서는 한낮의 해가 머리 위 가까이 떠요." }, pole: { name: "북극의 여름", low: true, why: "하루 종일 떠 있지만 늘 낮게 떠요." } };
export const whenQuiz = (r) => ({ type: "when", list: shuffle(r, Object.keys(WHENS)), a: Object.keys(WHENS).filter((k) => WHENS[k].low) });
export const TELLS = [
  { t: "겨울에는 해가 빛을 조금만 내보내요", a: "no", why: "해가 내는 빛은 거의 그대로예요. 비스듬히 와서 넓게 퍼질 뿐이에요." }, { t: "겨울 한낮의 그림자는 여름 한낮보다 길어요", a: "yes", why: "해가 낮게 뜨면 그림자가 길어져요." }, { t: "적도는 해에 가장 가까워서 더워요", a: "no", why: "햇빛이 곧게 내려와서, 좁은 곳에 모이기 때문이에요." }, { t: "해가 낮게 뜨면 눈으로 똑바로 봐도 괜찮아요", a: "no", why: "낮게 뜬 해도 눈을 다치게 해요. 절대 똑바로 보지 않아요." },
  { t: "하루 종일 해가 떠 있는 북극이 서울보다 더워요", a: "no", why: "해가 낮아서 빛이 넓게 퍼지고, 하얀 얼음이 빛을 튕겨 내요." }, { t: "같은 빛이라도 넓게 퍼지면 한 곳은 덜 따뜻해요", a: "yes", why: "칸이 늘어난 만큼 한 칸의 몫이 줄어요." }
];
export function lampRound(lv, n, r) {
  const plan = [["stop", "warm", "stop", "warm", "stop"], ["stop", "when", "stop", "warm", "stop"], ["stop", "say", "stop", "say", "stop"]][lv], out = [], used = new Set(), S = shuffle(r, TELLS); for (let i = 0; out.length < n && i < 4000; i++) { const t = plan[out.length % plan.length], q = t === "stop" ? lampPuzzle(lv, r) : t === "warm" ? warmQuiz(lv, r) : t === "when" ? whenQuiz(r) : { type: "say", ...S.pop() }, k = t === "stop" ? `s${q.cells}` : JSON.stringify(q); if (used.has(k)) continue; used.add(k); out.push(q); } return out;
}
/** 한낮 해의 높이(도). 23.5도로 셈하면 .5도 자리 마을에서 딱 떨어진다 */
export const noon = (lat, d) => 90 - Math.abs(lat - DATES[d].dec);
/* ── 자물쇠: 해바라기 화분은 하루 종일 낮(24시간), 어려움은 달맞이꽃(북쪽 70도)이 하루 종일 밤 ── */
export const MOON = 70, LOCKQ = [{ lv: 0, d: 1, answer: { lat: 70 } }, { lv: 1, d: 3, answer: { lat: -70 } }, { lv: 2, two: true, answer: { lat: -70, d: 3 } }], lockOk = (q, lat, d) => hours(lat, d) === 24 && (!q.two || hours(MOON, d) === 0);
