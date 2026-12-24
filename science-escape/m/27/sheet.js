// 지구와 생명 방 7번(산을 넘는 바람)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=23";
import { hillPic, bowlPic, capPic, dayPic, slopePic, awayPic, bagPic, lockPic, flagPic, laundryPic } from "./draw.js?v=23";
export function sheets(K) {
  const { key, lines, opt, shuffle, pick, int, ans, job, chips, row, fill, pack, cols, cells, bx, st } = K, D = P.deg, KA = ["가", "나", "다", "라"], tall = (pic, h) => pic.replace('class="mi', `style="height:${h}mm" class="mi`), over = (pic, b, h = 38) => `<div style="display:grid;justify-items:center;gap:1.4mm;width:100%">${tall(pic, h)}${b}</div>`, two = (a, b) => `<div style="display:flex;gap:6mm;align-items:center;justify-content:center;white-space:nowrap">${a}${b}</div>`, small = (t) => `<p style="margin:0;font-size:11.5pt;line-height:1.35;text-align:center">${t}</p>`, grid = (L, n, h) => `<div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:1.4mm 1.6mm;width:100%;justify-items:center">${L.map(([p, t]) => `<figure style="margin:0;text-align:center;font-size:10.8pt;line-height:1.25">${tall(p, h)}${t}</figure>`).join("")}</div>`;
  const RULE = "맑은 공기 1 km에 10도, 구름 속 5도<br>내려올 때는 1 km에 10도", trip = (r, max = -15) => { for (;;) { const H = pick(r, P.HS), C = int(r, 1, 4), T0 = pick(r, [10, 12, 15, 16, 18, 20, 22, 24, 25]); if (C < H && P.topT(T0, C, H) >= max) return { H, C, T0, top: P.topT(T0, C, H), end: P.endT(T0, C, H), n: H - C }; } };
  function overhill(r) {
    const list = fill(st.n, (i) => {
      const q = trip(r), { H, C, T0, top, end, n } = q, big = { H, C, T0 };
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${T0}${H}${C}`, `${T0}도 공기가 ${H} km 산을 올라요. 구름은 ${C} km부터예요. 꼭대기는 몇 도일까요?`, over(hillPic({ ...big, top: null, end: false }), two(`<div class="ln">${C * 10}도 + ${n * 5}도 식어요</div>`, ans("", "도")), 37), `${T0} − ${C * 10} − ${n * 5}, ${D(top)}`];
        if (i % 4 === 1) return [`b${top}${H}`, `꼭대기에서 ${D(top)}인 공기가 ${H} km를 내려왔어요. 산 너머는 몇 도일까요?`, over(hillPic({ ...big, t0: false, end: null }), two(`<div class="ln">1 km에 10도씩 더워져요</div>`, ans("", "도")), 37), `${H * 10}도 올라서 ${D(end)}`];
        if (i % 4 === 2) return [`c${T0}${n}`, `${T0}도 공기가 구름 속을 ${n} km 지나 산을 넘었어요. 산 너머는 처음보다 몇 도 더 따뜻할까요?`, over(hillPic({ ...big, top: false, end: null }), two(ans("", "도 더"), ans("산 너머", "도")), 34), `5 × ${n} = ${5 * n}도 더, 산 너머 ${end}도`];
        const w = trip(r); if (w.n === n) return null; return [`d${H}${C}${w.H}${w.C}`, "똑같은 20도 바람이 넘어요. 산 너머가 더 따뜻한 산은 어디일까요?", `${row([[tall(hillPic({ H, C, num: false, room: Math.max(H, w.H) }), 30), `가, 산 ${H} km<br>구름 ${C} km부터`], [tall(hillPic({ H: w.H, C: w.C, num: false, room: Math.max(H, w.H) }), 30), `나, 산 ${w.H} km<br>구름 ${w.C} km부터`]])}${opt(["가", "나"])}`, `${n > w.n ? "가" : "나"}, 구름 속 ${Math.max(n, w.n)} km`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${T0}${H}${C}`, `${T0}도 공기가 ${H} km 산을 넘어요. 구름은 ${C} km부터예요. 꼭대기와 산 너머는 몇 도일까요?`, over(hillPic({ ...big, top: null, end: null }), `${small("구름 속은 1 km에 5도씩 식어요")}${two(ans("꼭대기", "도"), ans("산 너머", "도"))}`, 31), `꼭대기 ${D(top)}, 산 너머 ${end}도`];
        if (i % 3 === 1) return [`f${T0}${C}${end}`, `${T0}도 공기가 산을 넘어 ${end}도가 됐어요. 구름은 ${C} km부터였어요. 산은 몇 km일까요?`, over(hillPic({ H: 4, C, T0, top: false, end, km: false, askH: true }), two(ans("구름 속", "km"), ans("산", "km")), 36), `구름 속 ${n} km, 산 ${H} km`];
        return [`g${T0}${H}${end}`, `${T0}도 공기가 ${H} km 산을 넘어 ${end}도가 됐어요. 구름은 몇 km부터 생겼을까요?`, over(hillPic({ ...big, top: false, cl: false }), `${lines(1)}${two(ans("구름 속", "km"), ans("구름 시작", "km"))}`, 32), `구름 속 ${n} km, 구름 시작 ${C} km`];
      }
      if (i % 3 === 0) return [`h${T0}${H}${C}`, `${T0}도 공기가 꼭대기에서 ${D(top)}, 산 너머에서 ${end}도가 됐어요. 산은 몇 km, 구름은 몇 km부터일까요?`, over(hillPic({ H: 4, C, T0, top, end, cl: false, km: false, askH: true }), `${small("맑은 공기 1 km에 10도, 구름 속은 5도")}${two(ans("산", "km"), ans("구름 시작", "km"))}`, 30), `산 ${H} km(${end - top} ÷ 10), 구름 속 ${n} km, 구름 시작 ${C} km`];
      if (i % 3 === 1) { const c = int(r, 1, H); if (c === C) return null; return [`i${T0}${H}${Math.min(c, C)}${Math.max(c, C)}`, `${T0}도 공기가 같은 ${H} km 산을 넘어요. 첫날은 구름이 ${C} km부터, 둘째 날은 ${c} km부터예요. 산 너머 온도는 몇 도 차이 날까요?`, `${small(RULE)}${lines(2)}${ans("", "도 차이")}`, `첫날 ${end}도, 둘째 날 ${P.endT(T0, c, H)}도, ${Math.abs(c - C) * 5}도 차이`]; }
      const L = pick(r, [1, 2]); if (L >= H) return null; return [`j${T0}${H}${C}${L}`, `${T0}도 공기가 ${H} km 산(구름은 ${C} km부터)을 넘은 다음, 구름이 안 생기는 ${L} km 산을 또 넘었어요. 마지막 온도와 이유를 써요`, `${small(RULE)}${lines(2)}${ans("", "도")}`, `${end}도. 구름이 안 생기면 식은 만큼 다시 데워져서 그대로예요.`];
    });
    return pack({ sub: "산 너머 마을은 몇 도일까", how: key("구름 속에서는 천천히 식어서, 산을 넘은 공기가 더 따뜻해져요", `<div class="mi-how">${tall(hillPic({}), 40)}<p>20도 공기가 3 km 산을 넘어요.<br>맑은 1 km에서 <b>10도</b>, 구름 속 2 km에서<br><b>5도 + 5도</b> 식어서 꼭대기는 0도.<br>내려올 때 <span class="nw">10도 × 3 = <b>30도</b></span> 데워져요.<br>온도는 이해를 돕는 모형 값이에요.</p></div>`, "is-one") }, list);
  }
  const TABLE = small(`그릇(칸): ${P.TEMPS.map((t) => `<span class="nw">${D(t)} <b>${P.cap(t)}</b></span>`).join(", ")}`), part = (w, c) => c / w;
  function rainout(r) {
    const list = fill(st.n, (i) => {
      const q = pick(r, P.TRIPS), t = pick(r, P.TEMPS.slice(0, 7)), c = P.cap(t), rain = q.N - q.left;
      if (st.lv === 0) {
        if (i % 4 === 0) { const N = c + int(r, 1, 6); return [`a${t}${N}`, `${D(t)} 공기의 그릇은 ${c}칸이에요. 물이 ${N}칸이면 몇 칸이 비로 떨어질까요?`, over(bowlPic({ w: 0, c, fit: true }), `${small("담을 수 있는 만큼 색칠해요")}${two(`<div class="ln">${N} − ${bx()}</div>`, ans("비", "칸"))}`, c > 8 ? 28 : 21), `${N} − ${c} = ${N - c}칸`]; }
        if (i % 4 === 1) { const T = P.TEMPS.slice(2), a = pick(r, T), b = pick(r, T), w = Math.min(P.cap(a), P.cap(b)); if (a === b || w < 4) return null; const v = int(r, 2, w - 1); return [`b${a}${b}${v}`, "두 공기에 물이 똑같이 들어 있어요. 더 메마른 공기는 어느 쪽일까요?", `${row([[tall(bowlPic({ w: v, c: P.cap(a) }), 30), `가, ${D(a)}`], [tall(bowlPic({ w: v, c: P.cap(b) }), 30), `나, ${D(b)}`]])}${opt(["가", "나"])}`, `${a > b ? "가" : "나"}, 따뜻해서 그릇이 더 커요`]; }
        if (i % 4 === 2) { const j = int(r, 1, 7), k = int(r, 0, j - 1), a = P.TEMPS[j], b = P.TEMPS[k]; return [`c${a}${b}`, `${D(a)} 그릇에 물이 꼭 찼어요. ${D(b)}로 식으면 비가 몇 칸 내릴까요?`, over(capPic(), two(`<div class="ln">${bx()} − ${bx()}</div>`, ans("비", "칸")), 33), `${P.cap(a)} − ${P.cap(b)} = ${P.cap(a) - P.cap(b)}칸`]; }
        const x = int(r, 1, 9), y = int(r, 2, 12); return [`d${x}${y}`, `산을 넘으며 비로 ${x}칸을 버린 공기에 물이 ${y}칸 남았어요. 산을 오르기 전에는 물이 몇 칸이었을까요?`, over(hillPic({ num: false, km: false }), two(`<div class="ln">${bx()} + ${bx()}</div>`, ans("", "칸")), 33), `${x} + ${y} = ${x + y}칸`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${q.T0}${q.C}${q.H}`, `물 ${q.N}칸을 담은 공기가 산을 올라 꼭대기에서 ${D(q.top)}가 됐어요. 비는 몇 칸, 남은 물은 몇 칸일까요?`, over(capPic(), two(ans("비", "칸"), ans("남은 물", "칸")), 33), `비 ${rain}칸, 남은 물 ${q.left}칸`];
        if (i % 3 === 1) { const p = pick(r, [2, 4, 8]), v = pick(r, P.TEMPS.slice(4).map((x) => P.cap(x)).filter((x) => x % p === 0)); return [`f${p}${v}`, `그릇이 ${v}칸인 공기에 물이 ${v / p}칸 들어 있어요. 그릇의 몇 분의 1이 찼을까요?`, over(bowlPic({ w: v / p, c: v, fit: true }), `${small("그릇을 똑같이 나눠 봐요")}<div class="ln">${bx()} 분의 1</div>`, v > 16 ? 32 : v > 8 ? 26 : 19), `${v} ÷ ${v / p} = ${p}, ${p}분의 1`]; }
        const s = P.tripQuiz(1, r); return [`g${s.T0}${s.H}${s.list.map((x) => x.t)}`, "공기가 산을 넘을 때 찍은 그릇이에요. 산을 넘은 차례대로 1, 2, 3, 4를 써요", `${grid(s.list.map((x, j) => [bowlPic({ w: x.w, c: P.cap(x.t) }), `<b>${KA[j]}</b><br><span class="nw">${D(x.t)},</span><br>물 ${x.w}칸<br>${bx()}`]), 4, 13)}`, s.answer.order.map((x) => KA[x]).join(" → ")];
      }
      if (i % 3 === 0) return [`h${q.T0}${q.C}${q.H}`, `${q.T0}도 공기가 물 ${q.N}칸을 담고 ${q.H} km 산을 넘어요. 구름은 ${q.C} km부터예요. 비는 몇 칸 내릴까요?`, `${small(RULE)}${TABLE}${lines(1)}${two(ans("꼭대기", "도"), ans("비", "칸"))}`, `꼭대기 ${D(q.top)}, ${q.N} − ${q.left} = ${rain}칸`];
      if (i % 3 === 1) { const v = pick(r, [4, 8, 16, 24, 32]), w = pick(r, Array.from({ length: v }, (_, z) => z + 1).filter((z) => z * 100 % v === 0)); return [`i${v}${w}`, `습도는 그릇이 얼마나 찼는지를 100으로 나타낸 수예요. 그릇 ${v}칸에 물 ${w}칸이면 습도는 몇 %일까요?`, over(bowlPic({ w, c: v, fit: true }), `${lines(1)}${ans("습도", "%")}`, v > 16 ? 28 : v > 8 ? 23 : 17), `${w} ÷ ${v} × 100 = ${w * 100 / v}%`]; }
      return [`j${q.T0}${q.C}${q.H}`, `떠날 때는 ${q.T0}도에 물 ${q.N}칸, 산 너머에서는 ${q.end}도에 물 ${q.left}칸이에요. 그릇이 각각 몇 분의 1씩 찼을까요?`, `${TABLE}${lines(2)}${two(`<div class="ln">떠날 때 ${bx()} 분의 1</div>`, `<div class="ln">너머 ${bx()} 분의 1</div>`)}`, `떠날 때 ${part(q.N, P.cap(q.T0))}분의 1, 산 너머 ${part(q.left, P.cap(q.end))}분의 1`];
    });
    return pack({ sub: "넘치는 물이 비가 돼요", how: key("공기가 식으면 물 그릇이 작아져서, 넘친 물이 비로 떨어져요", `<div class="mi-how">${tall(capPic(), 32)}<p>10도 그릇(8칸)에 물이 꼭 찼어요.<br>5도로 식으면 그릇이 6칸이라<br><span class="nw">8 − 6 = <b>2칸</b></span>이 비가 돼요.<br>칸 수는 이해를 돕는 모형 값이에요.</p></div>`, "is-one") }, list);
  }
  const dayT = (x) => `${x.w ? `그릇 ${P.cap(x.t)}, 물 ${x.w}` : `습도 ${x.hum}%`}<br>바람 ${x.wind} m`, sig = (x) => [x.dry ? "마른 낙엽" : "젖은 낙엽", x.gust ? "센 바람" : "약한 바람", x.up ? "오르막" : "평평한 곳"], BASE = "10분에 1칸에서 시작해요<br>마른 낙엽 2배, 센 바람 3배, 오르막 2배";
  function firerisk(r) {
    const says = shuffle(r, P.SAYS), flags = (lv) => { const q = P.flagQuiz(lv, r), up = q.list.filter(P.flagUp), no = q.list.filter((x) => !P.flagUp(x)); return shuffle(r, [...up.slice(0, int(r, 1, 2)), ...no].slice(0, 3)); }, flagItem = (lv, ask) => { const L = flags(lv), a = L.map((x, j) => (P.flagUp(x) ? KA[j] : "")).filter(Boolean); return [`f${JSON.stringify(L)}`, ask, `${grid(L.map((x, j) => [dayPic(x), `<b>${KA[j]}</b><br>${dayT(x)}`]), 3, 17)}${opt(KA.slice(0, 3))}`, a.join(", ")]; };
    const sayItem = (j, n) => { const s = says[j]; return s ? [`s${s.t}`, "맞는 말일까요? 이유도 써요", `${job(s.t)}${cols(["맞아요", "아니에요"])}${lines(n)}`, `${s.a === "yes" ? "맞아요" : "아니에요"}. ${s.why}`] : null; };
    const list = fill(st.n, (i) => {
      const x = { dry: r() < 0.6, gust: r() < 0.5, up: r() < 0.5 }, v = P.speed(x);
      if (st.lv === 0) {
        if (i % 4 === 0) return flagItem(0, "습도가 35%보다 낮고 바람이 1초에 10 m보다 센 날에 깃발을 올려요. 깃발을 올릴 날에 모두 ○를 해요");
        if (i % 4 === 1) { const q = P.rankQuiz(0, r), L = q.list; return [`b${JSON.stringify(L)}`, "불이 가장 빨리 번질 수 있는 언덕에 ○를 해요", `${grid(L.map((y, j) => [slopePic(y), `<b>${KA[j]}</b><br>${sig(y)[0]}<br>${sig(y)[1]}`]), 3, 18)}${opt(KA.slice(0, 3))}`, `${KA[q.answer.order[0]]}, ${sig(L[q.answer.order[0]]).join(", ")}`]; }
        if (i % 4 === 2) { const q = P.bagQuiz(0, r); return [`c${[...q.list].sort()}`, "봄 산에 가져가면 안 되는 것에 모두 ○를 해요", grid(q.list.map((k) => [bagPic(k), P.BAG[k].name]), 3, 16.5), q.list.filter((k) => !P.BAG[k].ok).map((k) => P.BAG[k].name).join(", ")]; }
        const q = P.awayQuiz(0, r); return [`d${q.dir}${q.list}`, "산길에서 연기를 봤어요. 어느 길로 물러나야 할까요?", over(awayPic(q), opt(KA.slice(0, 3)), 44), `${KA[q.a]}. 바람 옆쪽 낮은 곳으로 가서 119에 전화해요`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const n = int(r, 1, 3); return [`e${JSON.stringify(x)}${n}`, `${sig(x).join(", ")}이에요. ${n * 10}분 동안 몇 칸까지 번질 수 있을까요?`, `<div style="display:grid;grid-template-columns:34mm 1fr;gap:3mm;align-items:center;width:100%">${tall(slopePic(x), 24)}${small(BASE)}</div>${lines(1)}${two(ans("10분에", "칸"), ans("모두", "칸"))}`, `10분에 ${v}칸, 모두 ${v * n}칸`]; }
        if (i % 3 === 1) return sayItem((i / 3) | 0, 2); return flagItem(1, "습도 35%보다 낮고 바람 10 m보다 센 날에 깃발을 올려요. 어제 비가 온 날은 안 올려요. 모두 ○를 해요");
      }
      if (i % 3 === 0) { const q = P.rankQuiz(2, r), L = q.list.slice(0, 3), s = L.map(P.spread); if (new Set(s).size < 3) return null; const o = [0, 1, 2].sort((a, b) => s[b] - s[a]); return [`h${JSON.stringify(L)}`, "넓게 번질 수 있는 곳부터 차례대로 써요. 칸 수도 셈해요", `${grid(L.map((y, j) => [slopePic(y), `<b>${KA[j]}</b> ${y.n * 10}분<br>${sig(y)[0]}`]), 3, 17)}${small(BASE)}<div class="ln">${bx()} → ${bx()} → ${bx()}</div>`, o.map((j) => `${KA[j]}(${s[j]}칸)`).join(" → ")]; }
      if (i % 3 === 1) return sayItem((i / 3) | 0, 3); return flagItem(2, "그릇의 4분의 1도 안 차고 바람이 10 m보다 센 날에 깃발을 올려요. 어제 비가 온 날은 안 올려요. 모두 ○를 해요");
    });
    return pack({ sub: "물기, 바람, 비탈을 살펴요", how: key("메마르고, 바람이 세고, 낙엽이 많은 날에 가장 조심해요", `<div class="mi-how">${tall(flagPic(true), 32)}${tall(slopePic({ dry: true, gust: true, up: true }), 27)}<p>마른 낙엽 2배, 센 바람 3배, 오르막 2배면<br><span class="nw">10분에 2 × 3 × 2 = <b>12칸</b></span>이에요.<br>깃발 약속과 칸 수는 이해를 돕는 모형이에요.<br><b>산 가까이에서는 성냥과 라이터를 쓰지 않아요.<br>연기를 보면 물러나서 119에 전화해요.</b></p></div>`, "is-one") }, list);
  }
  const EV = {
    book27: { room: "photo-book27", caption: "동해가 보이는 소나무 언덕의 산불 감시탑이에요. 산 쪽에서 센 바람이 불자 빨간 깃발이 올라갔어요.", marks: [[14.3, 27], [57.4, 58], [45, 79], [97.4, 52]], clues: [["photo-book27-1", "팽팽한 바람 자루", "산 쪽에서 바다 쪽으로 바람이 세게 불어요."], ["photo-book27-2", "습도계와 온도계", "습도가 58%에서 13%로 뚝 떨어졌어요."], ["photo-book27-3", "다 끈 작은 연기", "바싹 마른 솔잎에서 났어요. 물을 뿌려 다 껐어요."], ["photo-book27-4", "산 너머 날씨 판", "산 서쪽은 비가 오고, 동쪽은 맑고 따뜻해요."]], look: "예: 바람이 산 쪽에서 불어요. 산 서쪽에는 비가 오는데 여기는 습도가 13%뿐이에요.",
      guessAsk: "봄에 동해안에서 산불을 더 조심하는 이유는 무엇일까요? 먼저 예상해요", guess: ["바다 소금", "산 넘은 바람", "가까운 해"], cut: "cut-book27", cuts: ["축축한 바람이", "올라가며 식어서", "동쪽으로 내려오며", "메마른 센 바람에"], cutKey: ["서쪽 산비탈을 올라가요.", "물기를 구름과 비로 버려요.", "따뜻하고 메말라져요.", "낙엽이 바싹 말라서 더 조심해요."],
      who: "봄에 동해안은 왜 산불을 더 조심할까요? 산, 비, 바람을 모두 넣어서 써요", fix: "감시탑에 붙일 산불 조심 그림을 그려요", tag: "함께 지키는 산!", whoKey: "예: 축축한 바람이 산을 올라가며 식어서 비로 물기를 버려요. 동쪽으로 내려오면서 따뜻하고 메마른 바람이 돼요. 이 바람이 세게 불어서 봄 산의 낙엽이 바싹 마르기 때문이에요.", fixKey: "예: 성냥과 라이터는 집에 두고 와요. 연기를 보면 바람 옆쪽 낮은 곳으로 물러나 119에 전화해요.", event: "산불 감시탑 사건", same: "공기가 산을 넘으며 물기를 버리면 메말라지는 것처럼" },
    story27: { room: "photo-story27", caption: "산 하나를 사이에 둔 두 마을이에요. 앞마을에는 비가 오고, 뒷마을에서는 빨래가 금방 말랐어요.", marks: [[68, 42], [14.2, 37], [83.5, 41.5], [36.4, 47]], clues: [["photo-story27-1", "금방 마른 빨래", "바람이 불자 눈 깜짝할 사이에 말랐어요."], ["photo-story27-2", "비 오는 앞마을", "우산을 썼어요. 온도계는 20도예요."], ["photo-story27-3", "뒷마을 온도계", "30도예요. 습도는 13%뿐이에요."], ["photo-story27-4", "앞마을 빗물 통", "바람이 산에 두고 온 물이 모였어요."]], look: "예: 앞마을은 20도에 비가 와요. 뒷마을은 30도에 습도가 13%라서 빨래가 금방 말라요.",
      guessAsk: "산을 넘은 바람이 뜨거워진 이유는 무엇일까요? 먼저 예상해요", guess: ["버린 물기", "문지르기", "뜨거운 산"], cut: "cut-story27", cuts: ["축축한 바람이", "차가워진 물기가", "마른 공기가", "내려오며 더 많이"], cutKey: ["앞쪽 비탈을 올라가요.", "구름과 비가 돼요.", "뒤쪽 비탈을 내려와요.", "데워져서 뜨겁고 메말라요."],
      who: "산을 넘은 바람은 왜 뜨겁고 메말랐을까요? 구름, 비, 온도를 모두 넣어서 써요", fix: "두 마을 사이에 세울 안내 그림을 그려요", tag: "산 앞과 산 뒤", whoKey: "예: 바람이 산을 올라가며 식어서 물기가 구름과 비가 됐어요. 구름이 될 때 열을 내놓아서 천천히 식었어요. 비를 버린 공기는 내려오며 빨리 데워져서, 처음보다 뜨겁고 메마른 바람이 됐어요.", fixKey: "예: 앞마을에는 우산과 비구름을, 뒷마을에는 빨래와 해를 그리고 온도와 습도를 적어요.", event: "두 마을 빨래 사건", same: "비로 물기를 버린 공기가 내려오며 뜨거워지는 것처럼" }
  };
  const lab = (sec) => `${sec(3, "산 넘기 실험. 20도 바람이 넘어가요. 구름은 모두 1 km부터예요. 산 너머 온도를 써요", cells([2, 3, 4].map((H) => `<b>${H} km 산</b>${hillPic({ H, C: 1, top: false, end: null, room: 4 })}${ans("산 너머", "도")}`)))}${sec(4, "비로 버린 물 실험. 물 8칸을 담은 공기예요. 그릇에 남은 물을 색칠하고, 칸 수를 써요", cells([["구름 시작 10도", 10], ["2 km 5도", 5], ["꼭대기 0도", 0], ["산 너머 30도", 30]].map(([t, v]) => `<b>${t}</b>${tall(bowlPic({ w: 0, c: P.cap(v) }), 25)}${ans("물", "칸")}`)))}${sec(5, "봄 산에 가져가면 안 되는 것에 모두 ○를 하고, 산에서 연기를 보면 어떻게 할지 써요", `${row(["water", "match", "map", "lighter", "stove", "whistle"].map((k) => [bagPic(k), P.BAG[k].name]), "is-6")}${lines(6)}`, "is-grow")}`;
  const labKeys = [["3", "2 km 산은 25도, 3 km 산은 30도, 4 km 산은 35도"], ["4", "10도 8칸, 5도 6칸, 0도 4칸, 산 너머 30도에서도 4칸(그릇은 32칸이라 거의 비어요)"], ["5", "성냥, 라이터, 휴대용 버너. 가까이 가지 않고 바람 옆쪽 낮은 곳으로 물러나, 어른에게 알리고 119에 전화해요."]];
  const think = (EVENT, SAME) => [
    [["비가 온 날과 맑고 바람 부는 날, 빨래는 언제 더 빨리 마를까요? 이유를 써요.", laundryPic(), 5, "맑고 바람 부는 날이에요. 공기에 물기가 적어서 빨래의 물이 공기 속으로 잘 들어가고, 바람이 젖은 공기를 날려 줘요."],
      ["산에 갈 때 지킬 약속에 ○를 하고, 하나를 골라 이유를 써요.", chips(["성냥은 집에 두기", "연기에 다가가기", "쓰레기 태우지 않기", "정해진 길로 걷기"]), 3, "성냥은 집에 두기, 쓰레기 태우지 않기, 정해진 길로 걷기. 작은 불씨도 마른 낙엽에서는 빨리 번질 수 있어요."],
      ["바람이 산을 넘는 그림에 구름, 비, 해를 알맞은 곳에 그려요.", tall(hillPic({ cl: false, num: false, km: false }), 52), 0, "바람이 올라가는 왼쪽 비탈에 구름과 비를, 바람이 내려가는 오른쪽에 해를 그려요."]],
    [[`머리 말리개는 따뜻한 바람을 불어 머리를 말려요. ${EVENT}과 이어서, 따뜻한 바람에 물이 더 빨리 마르는 이유를 써요.`, bowlPic({ w: 4, c: 32 }), 5, `${SAME}, 공기가 따뜻해지면 물 그릇이 커져서 그릇이 많이 비어요. 빈 자리가 많아 물이 빨리 들어가요.`],
      ["어떤 섬은 가운데에 높은 산이 있고, 바람이 늘 동쪽에서 불어와요. 비가 많이 오는 쪽과 메마른 쪽은 어디일까요? 이유도 써요.", hillPic({ num: false, km: false }), 5, "바람이 산을 올라가는 동쪽에 비가 많이 와요. 서쪽은 물기를 버린 공기가 내려와서 메말라요."],
      ["산불 감시탑을 어디에 세우면 좋을까요? 살펴볼 것 세 가지도 함께 써요.", flagPic(true), 5, "예: 산과 마을이 모두 잘 보이는 높은 곳에 세워요. 습도, 바람의 세기와 방향, 낙엽이 말랐는지, 연기가 나는지를 살펴요."]],
    [["15도 공기가 4 km 산을 넘어요. 구름은 2 km부터예요. 꼭대기와 산 너머 온도를 차례대로 셈해요.", hillPic({ T0: 15, H: 4, C: 2, top: null, end: null }), 5, "맑은 2 km에서 20도, 구름 속 2 km에서 10도 식어서 꼭대기는 영하 15도. 내려오며 40도 데워져서 산 너머는 25도예요. (모형 값이에요.)"],
      ["젖은 수건이 마르는 빠르기를 알아보는 실험을 계획해요. 따뜻한 바람은 어른과 함께 다뤄요.", laundryPic(), ["다르게 할 것", "같게 할 것", "잴 것"], "예: 다르게 할 것은 바람의 온도(차가운 바람, 따뜻한 바람). 같게 할 것은 수건의 크기와 물의 양, 바람의 세기, 거리. 잴 것은 10분마다 수건의 무게."],
      ["실제 우리나라의 산은 1 km에서 2 km쯤이에요. 산을 넘은 바람이 더 뜨거워지는 정도는 우리 모형과 어떻게 다를까요? 5도 규칙으로 설명해요.", hillPic({ H: 2, C: 1, num: false }), 5, "구름 속을 지나는 길이가 1 km도 안 될 때가 많아서, 5도보다 적게 더워지는 날이 많아요. 그래도 물기를 버리고 내려오니 메말라져요."]]
  ];
  void lockPic; return { gens: { overhill, rainout, firerisk }, EV, lab, labKeys, think };
}
