// 물질 방 5번(기름과 물)의 셈. 그림 없이 셈만 한다.
// 무게는 실제에 가까운 값(100 mL의 g). 기름이 튀는 칸 수와 식는 빠르기는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=24";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
/** d = 100 mL의 무게(g). solid = 넣는 물건 */
export const THINGS = {
  honey: { name: "꿀", d: 140, c: 0xffa51f, css: "#ffa51f" }, syrup: { name: "시럽", d: 130, c: 0xe8447a, css: "#e8447a" }, soap: { name: "주방 세제", d: 105, c: 0x44c26a, css: "#44c26a" }, water: { name: "물", d: 100, c: 0x3b9df2, css: "#3b9df2" }, oil: { name: "식용유", d: 92, c: 0xffdf3a, css: "#ffdf3a" }, baby: { name: "베이비오일", d: 84, c: 0xc9b2ff, css: "#c9b2ff" },
  steel: { name: "쇠구슬", d: 780, solid: true, c: 0xc6d2de, css: "#c6d2de" }, grape: { name: "포도알", d: 110, solid: true, c: 0x7b46d6, css: "#7b46d6" }, candle: { name: "양초 조각", d: 90, solid: true, c: 0xff8dbd, css: "#ff8dbd" }, wood: { name: "나무 구슬", d: 70, solid: true, c: 0xffa866, css: "#ffa866" }, cork: { name: "코르크", d: 25, solid: true, c: 0xffd2a0, css: "#ffd2a0" }
};
export const LIQ = Object.keys(THINGS).filter((k) => !THINGS[k].solid), SOL = Object.keys(THINGS).filter((k) => THINGS[k].solid), SV = 20;
export const grams = (k, v) => THINGS[k].d * v / 100, per100 = (x) => x.g / x.v * 100;
/** 무거운 것(같은 부피로)부터의 차례 */
export const heavy = (list) => list.map((_, i) => i).sort((a, b) => list[b].g * list[a].v - list[a].g * list[b].v);
const item = (k, v) => ({ k, v, g: grams(k, v) }), vol = (r, k) => (THINGS[k].solid ? SV : pick(r, k === "soap" ? [100, 200] : [50, 100, 200]));
/* 게임 1 층층이 쌓기: 0 모두 100 mL · 1 부피가 다른 네 가지 · 2 물건까지 넣기 */
export function stackPuzzle(lv, r, not = "") {
  for (;;) { const ks = shuffle(r, LIQ).slice(0, lv === 1 ? 4 : 3).concat(lv === 2 ? [pick(r, SOL)] : []), list = shuffle(r, ks).map((k) => item(k, lv ? vol(r, k) : 100)), order = heavy(list), raw = list.map((_, i) => i).sort((a, b) => list[b].g - list[a].g); if (lv === 1 && (raw.join() === order.join() || new Set(list.map((x) => x.v)).size < 2)) continue; if (lv === 2 && new Set(list.filter((x) => !THINGS[x.k].solid).map((x) => x.v)).size < 2) continue; if (order.join() === "0,1,2" || order.join() === "0,1,2,3" || JSON.stringify(ks.slice().sort()) === not) continue; return { lv, list, answer: { order } }; }
}
/* 게임 2 안전선 세우기: 물 한 방울(크기 1)마다 90도 0칸 · 150도 1칸 · 200도 2칸 */
export const HOT = { 90: 0, 150: 1, 200: 2 }, TEMPS = [90, 150, 200], CELLS = 10, far = (T, n) => HOT[T] * n, lineAt = (T, n) => far(T, n) + 1;
export const leastWipe = (T, sizes, c) => { const s = [...sizes].sort((a, b) => b - a); let sum = s.reduce((a, b) => a + b, 0), k = 0; while (far(T, sum) >= c) { sum -= s[k]; k++; } return k; };
export function splashPuzzle(lv, r, not = "") {
  for (;;) {
    if (lv < 2) { const T = pick(r, lv ? TEMPS : [150, 200]), n = int(r, lv ? 2 : 1, lv ? 5 : 4), c = lineAt(T, n); if (c > CELLS || String(c) === not) continue; return { lv, T, n, answer: { c } }; }
    const T = pick(r, [150, 200]), sizes = Array.from({ length: 5 }, () => int(r, 1, 3)), c = int(r, 3, 8), k = leastWipe(T, sizes, c); if (k < 1 || k > 3 || new Set(sizes).size < 2 || `${k}${c}` === not) continue; const by = sizes.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, k).map((x) => x[1]).sort(); return { lv, T, sizes, c, k, answer: { wipe: by } };
  }
}
/* 게임 3 알맞게 끄기 */
export const FIRES = { box: { name: "종이 상자 불", type: "wood" }, camp: { name: "모닥불", type: "wood" }, leaf: { name: "낙엽 불", type: "wood" }, pan: { name: "기름 팬 불", type: "oil" }, fry: { name: "튀김 솥 불", type: "oil" }, tap: { name: "콘센트 불", type: "elec" }, fan: { name: "선풍기 불", type: "elec" } };
export const TOOLS = {
  water: { name: "물 붓기", ok: ["wood"], why: { wood: "물이 나무와 종이를 식혀서 불이 꺼져요.", oil: "물이 가라앉았다가 갑자기 수증기로 커져서 불붙은 기름을 던져요.", elec: "물을 타고 전기가 흘러서 아주 위험해요." } },
  lid: { name: "뚜껑 덮기", ok: ["oil"], why: { oil: "공기가 막혀서 불이 꺼져요." } }, kext: { name: "K급 소화기", ok: ["oil"], why: { oil: "거품막이 기름을 덮고 온도도 낮춰 줘요." } }, cloth: { name: "쇠 쟁반 덮기", ok: ["oil"], why: { oil: "큰 쇠 쟁반으로 다 덮으면 공기가 막혀요." } }, breaker: { name: "차단기 내리기", ok: ["elec"], why: { elec: "전기부터 끊어야 안전하게 소화기를 쓸 수 있어요." } },
  blow: { name: "부채질하기", ok: [], why: { wood: "새 공기가 들어가서 불이 더 커져요.", oil: "새 공기가 들어가서 불이 더 커져요.", elec: "새 공기가 들어가서 불이 더 커져요." } }, ice: { name: "얼음 넣기", ok: [], why: { oil: "얼음도 녹으면 물이라서 기름이 튀어요." } }, flour: { name: "밀가루 뿌리기", ok: [], why: { wood: "밀가루도 불에 타서 불이 더 커져요.", oil: "밀가루도 불에 타서 불이 더 커져요." } }
};
export const WRONG = { wood: ["blow", "flour"], oil: ["water", "blow", "ice", "flour"], elec: ["water", "blow"] }, RIGHT = { wood: ["water"], oil: ["lid", "kext", "cloth"], elec: ["breaker"] }, OF = (t) => Object.keys(FIRES).filter((k) => FIRES[k].type === t);
export const SAYS = [
  { t: "기름 팬에 붙은 불을 뚜껑으로 덮었어요", a: true, why: "공기가 막혀서 불이 꺼져요." }, { t: "기름 팬에 붙은 불에 물을 부었어요", a: false, why: "물이 갑자기 수증기로 커져서 불붙은 기름이 튀어요." }, { t: "콘센트 불에 물을 뿌렸어요", a: false, why: "물을 타고 전기가 흘러 감전될 수 있어요." }, { t: "전기 불이 나서 차단기를 먼저 내렸어요", a: true, why: "전기부터 끊어야 감전되지 않아요." }, { t: "캠핑을 마치고 모닥불에 물을 부었어요", a: true, why: "물이 나무를 식혀 줘요." }, { t: "튀김 솥 불에 얼음을 넣었어요", a: false, why: "얼음이 녹으면 물이 되어 기름이 튀어요." },
  { t: "기름 불이 꺼지자마자 뚜껑을 열었어요", a: false, why: "기름이 아직 뜨거워서 다시 불이 붙어요." }, { t: "큰 쇠 쟁반으로 기름 불을 모두 덮었어요", a: true, why: "쟁반이 공기를 막아 줘요." }, { t: "기름 불에 밀가루를 뿌렸어요", a: false, why: "밀가루도 불에 타서 더 위험해요." }, { t: "불을 보고 얼른 피한 뒤 어른에게 크게 알렸어요", a: true, why: "아이는 불을 끄지 않고 먼저 피해요." }, { t: "튀김 솥 불에 K급 소화기를 썼어요", a: true, why: "거품막이 공기를 막고 기름을 식혀요." }, { t: "불붙은 냄비를 들고 밖으로 뛰었어요", a: false, why: "뜨거운 기름이 쏟아져 크게 다쳐요." }
];
export const ASKS = [
  { q: "기름 불에 물을 부으면 안 되는 이유는 무엇일까요?", a: "물이 갑자기 수증기로 커져서", no: ["물이 기름을 얼려서", "물이 모두 불꽃이 되어서"], hint: "물은 100도에서 무엇으로 바뀌나요?", why: "커진 수증기가 불붙은 기름을 사방으로 던져요." },
  { q: "뚜껑을 덮으면 기름 불이 왜 꺼질까요?", a: "불에 필요한 공기를 막아서", no: ["뚜껑이 기름을 마셔서", "기름이 물로 바뀌어서"], hint: "불이 타려면 무엇이 있어야 할까요?", why: "공기 속 산소가 모자라면 불이 꺼져요." },
  { q: "불이 꺼졌는데 왜 뚜껑을 바로 열지 않을까요?", a: "기름이 아직 뜨거워서", no: ["뚜껑이 무거워서", "기름이 얼어 버려서"], hint: "아주 뜨거운 기름이 다시 공기를 만나면요?", why: "뜨거운 기름은 공기를 만나면 다시 불이 붙어요." },
  { q: "전기 불에는 무엇부터 해야 할까요?", a: "차단기를 내려 전기 끊기", no: ["물을 많이 뿌리기", "불난 선을 손으로 뽑기"], hint: "감전되지 않으려면 무엇이 없어야 할까요?", why: "전기를 끊은 다음에 소화기를 써요." },
  { q: "물은 왜 기름 밑으로 가라앉을까요?", a: "같은 부피면 물이 더 무거워서", no: ["물이 더 차가워서", "물이 더 투명해서"], hint: "똑같이 100 mL씩 담아 무게를 견주어요.", why: "물 100 mL는 100 g, 식용유 100 mL는 92 g쯤이에요." },
  { q: "K급 소화기는 어떤 불에 쓸까요?", a: "튀김 솥에 붙은 기름 불", no: ["전기가 흐르는 콘센트 불", "촛불"], hint: "K는 부엌을 뜻하는 영어의 첫 글자예요.", why: "거품막이 기름을 덮고 온도도 낮춰요." },
  { q: "언 감자를 뜨거운 기름에 넣으면 왜 튈까요?", a: "겉에 붙은 얼음이 녹아 물이 되어서", no: ["감자가 기름을 밀어내서", "기름이 갑자기 얼어서"], hint: "감자 겉에 하얗게 붙은 것은 무엇일까요?", why: "녹은 물이 갑자기 수증기로 커져서 기름을 튀겨요." },
  { q: "90도 기름에 떨어진 물방울은 왜 조용할까요?", a: "물이 끓는 온도보다 낮아서", no: ["물이 기름보다 가벼워서", "기름이 물을 마셔서"], hint: "물은 몇 도에서 끓나요?", why: "물은 100도에서 끓어요. 90도에서는 가만히 가라앉아 있어요." }
];
export function matchOf(r) { const types = shuffle(r, ["wood", "oil", "elec"]), fires = types.map((t) => pick(r, OF(t))), right = types.map((t) => pick(r, RIGHT[t])); return { type: "match", fires, tools: shuffle(r, right), a: right, answer: { order: right } }; }
export function allOf(r, good = r() < 0.5) { const g = shuffle(r, RIGHT.oil).slice(0, good ? 3 : 2), w = shuffle(r, WRONG.oil).slice(0, good ? 2 : 3); return { type: "all", good, list: shuffle(r, [...g, ...w]), a: good ? g : w }; }
export function putoutQuiz(lv, n, r) {
  if (lv === 0) { const ts = shuffle(r, ["wood", "oil", "oil", "elec", pick(r, ["wood", "elec"])]), used = []; return ts.slice(0, n).map((t) => { const f = pick(r, OF(t).filter((k) => !used.includes(k))); used.push(f); const a = pick(r, RIGHT[t]), w = t === "oil" ? ["water", pick(r, ["blow", "ice", "flour"])] : WRONG[t]; return { type: "one", fire: f, list: shuffle(r, [a, ...w]), a }; }); }
  const A = shuffle(r, ASKS), g = r() < 0.5; let k = 0; return Array.from({ length: n }, (_, i) => (lv === 1 ? (i % 2 ? allOf(r, i % 4 === 1 ? g : !g) : matchOf(r)) : i % 2 ? (i % 4 === 1 ? matchOf(r) : allOf(r)) : { type: "ask", ...A[k++ % A.length] }));
}
/* 자물쇠: 뚜껑을 덮은 기름이 식기를 기다린다. SAFE도까지 식으면 다시 불이 붙지 않는다(모형) */
export const SAFE = 300, cool = (q, t) => q.T - q.foam - q.per * t, waitFor = (q) => Math.ceil((q.T - q.foam - SAFE) / q.per);
export const LOCKS = [{ lv: 0, T: 380, foam: 0, per: 20 }, { lv: 1, T: 390, foam: 0, per: 15 }, { lv: 2, T: 380, foam: 30, per: 10 }].map((q) => ({ ...q, answer: { t: waitFor(q) } }));
