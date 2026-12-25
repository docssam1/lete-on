// 지구와 생명 방 5번(지구의 기울기)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=34";
import { earthPic, bandPic, seasonPic, orbitPic, lampPic, highPic, shadowPic } from "./draw.js?v=34";
export function sheets(K) {
  const { key, lines, opt, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, cols, cells, bx, st } = K, { hm, hours, place, SEASON, TOWN, DATES, SPOTS } = P, MON = ["3월", "6월", "9월", "12월"], eun = (t) => `${TOWN[t].name}${["seoul", "london", "newyork", "cape"].includes(t) ? "은" : "는"}`;
  const tall = (pic, h) => pic.replace('class="mi', `style="height:${h}mm" class="mi`), over = (pic, b, h = 30) => `<div style="display:grid;justify-items:center;gap:1.6mm;width:100%">${tall(pic, h)}${b}</div>`, duo = (a, b, h = 26) => `<div style="display:flex;gap:5mm;justify-content:center;align-items:center">${tall(a, h)}${tall(b, h)}</div>`, line2 = (a, b) => `<div style="display:flex;gap:6mm;align-items:center;justify-content:center">${a}${b}</div>`, band = (h = null) => bandPic(h).replace('class="mi', 'style="height:auto;width:78mm;max-width:100%" class="mi'), nw = (t) => `<span class="nw">${t}</span>`;
  const LA = [60, 50, 40, 30, 20, 0], TABLE = `6월 20일쯤 낮의 길이<br>${LA.map((l) => nw(`${place(l)} ${hm(hours(l, 1))}`)).join(", ")}`;
  /* ── 낮은 몇 시간? ── */
  function daylen(r) {
    const list = fill(st.n, (i) => {
      const d = pick(r, [1, 3]), lat = pick(r, P.LATS), H = hours(lat, d), m = DATES[d].m;
      if (st.lv === 0) {
        if (i % 4 === 0) { if (H % 1) return null; return [`a${d}${lat}`, `${m} 20일쯤, ${place(lat)} 마을의 낮은 ${hm(H)}이에요. 낮만큼 노랗게 칠하고, 밤이 몇 시간인지 써요`, `${band()}<div class="ln">24 − ${bx()}</div>${ans("밤", "시간")}`, `24 − ${H} = ${24 - H}시간`]; }
        if (i % 4 === 1) { const b = pick(r, P.LATS); if (Math.abs(lat - b) < 40 || Math.abs(lat) > 60 || Math.abs(b) > 60) return null; return [`b${d}${lat}${b}`, `${m}의 지구예요. 마을 고리의 밝은 쪽을 노랗게 칠하고, 낮이 더 긴 마을에 ○를 해요`, over(earthPic({ d, marks: [[lat, "가"], [b, "나"]], blank: true }), opt(["가", "나"]), 42), hours(lat, d) > hours(b, d) ? "가" : "나"]; }
        if (i % 4 === 2) { const a = int(r, 4, 8), b = int(r, 4, 8); return [`c${a}${b}`, `해가 아침 ${a}시에 떠서 저녁 ${b}시에 졌어요. 낮은 몇 시간일까요?`, `${band()}<p style="margin:0;font-size:12pt">뜬 때부터 한낮 12시까지, 그리고 질 때까지</p>${ans("낮", "시간")}`, `${12 - a} + ${b} = ${12 - a + b}시간`]; }
        const e = int(r, 0, 3), h = hours(lat, e); return [`d${e}${lat}`, `${DATES[e].m} 20일쯤, ${place(lat)} 마을의 낮과 밤을 견줘요`, over(earthPic({ d: e, marks: [[lat, ""]] }), opt(["낮이 길어요", "밤이 길어요", "같아요"]), 40), h > 12 ? "낮이 길어요" : h < 12 ? "밤이 길어요" : "같아요"];
      }
      if (st.lv === 1) {
        if (!lat) return null; if (i % 3 === 0) return [`e${d}${lat}`, `${m} 20일쯤 ${place(lat)}의 낮은 ${hm(H)}이에요. 같은 날 ${place(-lat)}의 낮은 몇 시간일까요?`, `${job("북쪽의 낮은<br>같은 도수 남쪽의 밤과 길이가 같아요")}${lines(2)}${ans("낮", "")}`, `24시간 − ${hm(H)} = ${hm(24 - H)}`];
        if (i % 3 === 1) { const a = pick(r, LA), b = pick(r, LA), x = hours(a, 1), y = hours(b, 1); if (a === b) return null; return [`f${a}${b}`, `6월 20일쯤, ${place(a)}에서 ${place(b)}로 여행을 가요. 낮은 얼마나 달라질까요?`, `<div style="font-size:11.5pt">${job(TABLE)}</div>${lines(1)}${line2(ans("", ""), opt(["길어져요", "짧아져요"]))}`, `${hm(x)} → ${hm(y)}, ${hm(Math.abs(x - y))} ${y > x ? "길어져요" : "짧아져요"}`]; }
        const a = Math.abs(lat), x = hours(a, 1); if (a === 70) return null; return [`g${a}`, `${place(a)} 마을의 6월 낮은 ${hm(x)}이고, 12월에는 그만큼이 밤이에요. 6월과 12월의 낮은 얼마나 차이 날까요?`, `${duo(earthPic({ d: 1, marks: [[a, ""]] }), earthPic({ d: 3, marks: [[a, ""]] }), 24)}${line2(ans("12월 낮", ""), ans("차이", ""))}`, `12월 낮 ${hm(24 - x)}, 차이 ${hm(2 * x - 24)}`];
      }
      if (i % 3 === 0) { const t = int(r, 10, 40); return [`h${t}`, `만약 지구가 ${t}도 기울었다면, 하루 종일 해가 지지 않는 날은 몇 도인 곳부터 생길까요?`, `${job("지금은 23.5도 기울어서<br>90 − 23.5 = 66.5도부터예요")}${lines(2)}${ans("", "도부터")}`, `90 − ${t} = ${90 - t}도부터`]; }
      if (i % 3 === 1) { const a = pick(r, LA.slice(0, 5)), b = pick(r, LA), x = 24 - hours(a, 1), y = hours(b, 1); return [`i${a}${b}`, `${place(a)}의 12월 낮과 ${place(b)}의 6월 낮은 얼마나 차이 날까요?`, `<div style="font-size:11pt;line-height:1.3">${job(TABLE.replace("20일쯤 낮의 길이", "20일쯤의 낮. 이날의 밤만큼이 12월의 낮"))}</div>${lines(1)}${ans("차이", "")}`, `${hm(x)}과 ${hm(y)}, 차이 ${hm(y - x)}`]; }
      const L = int(r, 8, 20), t = (h) => `${Math.floor(h)}시${h % 1 ? " 30분" : ""}`; return [`j${L}`, `낮이 ${L}시간인 날이에요. 한낮이 12시라면 해는 아침 몇 시에 뜨고 저녁 몇 시에 질까요?`, `${band()}${lines(2)}${line2(ans("아침", ""), ans("저녁", ""))}`, `아침 ${t(12 - L / 2)}, 저녁 ${t(L / 2)}`];
    });
    return pack({ sub: "마을의 자리마다 다른 낮의 길이", how: key("지구가 기울어서, 해 쪽으로 기운 끝 쪽일수록 낮이 길어요", `<div class="mi-how">${tall(earthPic({ d: 1, marks: [[60, "가"], [-30, "나"]], deg: true }), 42)}<p>6월 20일쯤, 북쪽이 해 쪽이에요.<br><b>가</b>는 고리의 밝은 쪽이 길어서 낮이 길어요.<br><b>나</b>는 어두운 쪽이 길어서 밤이 길어요.<br>낮의 길이는 30분 단위로 다듬은 어림값이에요.</p></div>`, "is-one") }, list);
  }
  /* ── 계절 엽서 배달 ── */
  const T = Object.keys(TOWN), N = T.filter((t) => TOWN[t].n), Z = T.filter((t) => !TOWN[t].n), dOf = (m) => Math.floor(((m + 9) % 12) / 3), RULE = `북쪽은 ${nw("3~5월 봄,")} ${nw("6~8월 여름,")}<br>${nw("9~11월 가을,")} ${nw("12~2월 겨울")}`, PACK = ["얇은 겉옷과 모자", "모자와 물놀이옷", "긴소매 옷과 얇은 겉옷", "두꺼운 겉옷과 장갑"];
  function seasons(r) {
    const says = shuffle(r, P.SAYS), clue = shuffle(r, P.CLUES), list = fill(st.n, (i) => {
      const t = pick(r, T), m = int(r, 1, 12), s = P.seasonOf(t, dOf(m)), lean = r() < 0.5 ? 1 : -1;
      if (st.lv === 0) {
        if (i % 4 === 0) { const d = int(r, 0, 3); return [`a${t}${d}`, `지구가 ${MON[d]} 자리에 있어요. ${eun(t)} 무슨 계절일까요?`, over(orbitPic({ at: [P.spotAt(d)], month: true, name: false }), opt(SEASON), 40), `${SEASON[P.seasonOf(t, d)]}. ${TOWN[t].name}${jo(t)} ${TOWN[t].n ? "북쪽" : "남쪽"}에 있어요`]; }
        if (i % 4 === 1) return [`b${t}${m}`, `${m}월에 ${eun(t)} 무슨 계절일까요?`, `${job(`${RULE}<br>남쪽은 계절이 반대예요`)}<p style="margin:0;font-size:12.5pt">${TOWN[t].name}: ${TOWN[t].n ? "북쪽" : "남쪽"} 도시</p>${opt(SEASON)}`, SEASON[s]];
        if (i % 4 === 2) { const d = int(r, 0, 3), q = P.seasonOf(t, d); return [`c${t}${d}`, `${TOWN[t].name}에서 온 ${SEASON[q]} 엽서예요. 몇 월에 찍었을까요?`, over(seasonPic(q), `<p style="margin:0;font-size:12.5pt">${TOWN[t].name}: ${TOWN[t].n ? "북쪽" : "남쪽"} 도시</p>${opt(["3월", "6월", "9월", "12월"])}`, 32), `${MON[d]}`]; }
        const a = pick(r, N), b = pick(r, Z), q = int(r, 0, 3), f = r() < 0.5, [x, y] = f ? [a, b] : [b, a]; return [`d${x}${y}${q}`, `${TOWN[x].name}${jo(x, "이", "가")} ${SEASON[q]}일 때 ${eun(y)} 무슨 계절일까요?`, `${row([[seasonPic(q), `${TOWN[x].name}, ${TOWN[x].n ? "북쪽" : "남쪽"}`], [blankCard(), `${TOWN[y].name}, ${TOWN[y].n ? "북쪽" : "남쪽"}`]])}${opt(SEASON)}`, SEASON[(q + 2) % 4]];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const q = int(r, 0, 3), d = TOWN[t].n ? q : (q + 2) % 4, go = d * 3 + 3, n = (go - m + 12) % 12; if (!n) return null; return [`e${t}${m}${q}`, `지금은 ${m}월이에요. ${TOWN[t].name}에 ${SEASON[q]}이 시작되려면 몇 달 남았을까요?`, `${job(`${RULE}<br>남쪽은 계절이 반대예요`)}${lines(1)}${line2(ans("", "월에 시작"), ans("", "달"))}`, `${TOWN[t].n ? "북쪽" : "남쪽"} 도시라 ${go}월에 시작, ${n}달`]; }
        if (i % 3 === 1) { const q = r() < 0.5 ? 1 : 3, d = TOWN[t].n ? q : (q + 2) % 4, p = P.spotAt(d, lean); return [`f${t}${q}${lean}`, `축이 기운 쪽을 보고, ${TOWN[t].name}${jo(t, "이", "가")} ${SEASON[q]}인 자리를 찾아요`, over(orbitPic({ lean }), opt(SPOTS), 46), `${SPOTS[p]}. ${TOWN[t].n ? "북쪽" : "남쪽"}이 ${q === 1 ? "해 쪽으로" : "해의 반대쪽으로"} 기울었어요`]; }
        const j = says[(i / 3) | 0]; if (!j) return null; return [`g${j.t}`, "맞는 말일까요? 이유도 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(2)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
      }
      if (i % 3 === 0) { const c = pick(r, clue), p = P.spotAt(c.d, lean); return [`h${c.t}${lean}`, "실마리에 맞는 지구의 자리는 어디일까요? 지구는 화살표 쪽으로 돌아요", `${job(c.t)}${over(orbitPic({ lean }), opt(SPOTS), 36)}`, `${SPOTS[p]}. ${MON[c.d]}이에요`]; }
      if (i % 3 === 1) { const a = pick(r, N), b = pick(r, Z), f = r() < 0.5, [x, y] = f ? [a, b] : [b, a], u = P.seasonOf(x, dOf(m)), v = P.seasonOf(y, dOf(m)); return [`i${x}${y}${m}`, `${m}월에 ${TOWN[x].name}에서 ${TOWN[y].name}${jo(y, "으로", "로")} 여행을 가요. 계절이 어떻게 바뀔까요? 가방에 넣을 것도 써요`, `${line2(ans("떠날 때", ""), ans("도착하면", ""))}${lines(3)}`, `${SEASON[u]}에서 ${SEASON[v]}${v < 2 ? "으로" : "로"}. 예: ${PACK[v]}`]; }
      const j = says[(i / 3) | 0]; if (!j) return null; return [`j${j.t}`, "맞는 말일까요? 친구에게 알려 주듯이 이유를 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(3)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
    });
    return pack({ sub: "지구의 자리와 북쪽, 남쪽의 계절", how: key("해 쪽으로 기운 쪽이 여름, 반대쪽으로 기운 쪽이 겨울이에요", `<div class="mi-how">${tall(orbitPic({ month: true, name: false }), 44)}<p>축은 늘 같은 쪽을 가리켜요.<br><b>6월</b>에는 북쪽이 해 쪽이라 서울이 여름,<br><b>12월</b>에는 남쪽이 해 쪽이라 시드니가 여름이에요.<br>그림의 크기와 거리는 진짜와 달라요.</p></div>`, "is-one") }, list);
  }
  function jo(t, a = "은", b = "는") { const has = ["seoul", "london", "newyork", "cape"].includes(t); if (a === "으로") return ["newyork", "cape", "london"].includes(t) ? "으로" : "로"; return has ? a : b; }
  function blankCard() { return seasonPic(0).replace(/>.*<\/svg>$/s, '><rect x="2" y="2" width="92" height="72" rx="8" fill="#fff" stroke="#14171a" stroke-width="2.4" stroke-dasharray="6 5"/><text x="48" y="50" font-size="32" font-weight="700" text-anchor="middle" fill="#e8344a">?</text></svg>'); }
  /* ── 기우는 햇빛 ── */
  const HT = P.HIGHS.slice(0, 5), HTAB = `해의 높이와 불 켜지는 칸<br>${HT.map(([a, c]) => nw(`${a}도 ${c}칸`)).join(", ")}`;
  function slant(r) {
    const says = shuffle(r, P.TELLS), CE = [4, 6, 8, 12, 24], list = fill(st.n, (i) => {
      const c = pick(r, CE), e = pick(r, CE), S = pick(r, [24, 48, 72, 96]);
      if (st.lv === 0) {
        if (i % 4 === 0) { if (S > 72) return null; return [`a${c}${S}`, `빛 ${S}알갱이가 고르게 닿아요. 불 켜진 칸을 세고, 한 칸에 몇 알갱이인지 구해요`, over(lampPic({ cells: c }), line2(ans("", "칸"), ans("한 칸에", "알갱이")), 36), `${c}칸, ${S} ÷ ${c} = ${S / c}알갱이`]; }
        if (i % 4 === 1) { if (S > 48) return null; return [`b${c}${S}`, `빛 ${S}알갱이가 한 칸에 ${S / c}알갱이씩 닿았어요. 몇 칸일까요? 왼쪽부터 칠해요`, `${floor()}<div class="ln">${S} ÷ ${bx()}</div>${ans("", "칸")}`, `${S} ÷ ${S / c} = ${c}칸`]; }
        if (i % 4 === 2) { if (c === e) return null; return [`c${c}${e}`, "두 등의 빛은 24알갱이로 같아요. 한 칸이 더 따뜻한 바닥에 ○를 하고, 한 칸의 알갱이를 써요", `${row([[tall(lampPic({ cells: c }), 21), "가"], [tall(lampPic({ cells: e }), 21), "나"]])}${line2(ans("가", ""), ans("나", ""))}${opt(["가", "나"])}`, `${c < e ? "가" : "나"}. 가 ${24 / c}알갱이, 나 ${24 / e}알갱이`]; }
        const a = int(r, 1, 8) * 10, b = int(r, 1, 8) * 10; if (Math.abs(a - b) < 20) return null; return [`d${a}${b}`, "해의 높이를 재었어요. 햇빛이 더 넓게 퍼지는 때에 ○를 해요", `${row([[highPic(a), `가, ${a}도`], [highPic(b), `나, ${b}도`]])}${opt(["가", "나"])}`, `${a < b ? "가" : "나"}. 해가 더 낮아요`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const [a, b] = [Math.min(c, e), Math.max(c, e)]; if (a === b) return null; return [`e${a}${b}${S}`, `빛 ${S}알갱이가 한낮에는 ${a}칸, 저녁에는 ${b}칸에 닿았어요. 한 칸에 닿는 빛은 몇 알갱이 줄었을까요?`, `${duo(lampPic({ cells: a }), lampPic({ cells: b }), 22)}${lines(1)}${ans("", "알갱이 줄었어요")}`, `${S / a} − ${S / b} = ${S / a - S / b}알갱이`]; }
        if (i % 3 === 1) { const p = P.lampPuzzle(2, r); return [`f${p.S}${p.per}${p.ref.S}`, `가 판은 ${p.ref.S}알갱이가 ${p.ref.cells}칸에 닿아요. 나 판에는 ${p.S}알갱이가 와요. 한 칸의 빛이 똑같으려면 나 판은 몇 칸이 켜져야 할까요?`, `${lines(3)}${line2(ans("한 칸에", "알갱이"), ans("", "칸"))}`, `${p.ref.S} ÷ ${p.ref.cells} = ${p.per}, ${p.S} ÷ ${p.per} = ${p.cells}칸`]; }
        const j = says[(i / 3) | 0]; if (!j) return null; return [`g${j.t}`, "맞는 말일까요? 이유도 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(2)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
      }
      if (i % 3 === 0) { const la = int(r, 25, 64) + 0.5, d = r() < 0.5 ? 1 : 3, h = P.noon(la, d); if (h < 5) return null; return [`h${la}${d}`, `북쪽 ${la}도 마을이에요. ${DATES[d].m} 20일쯤, 한낮에 해의 높이는 몇 도일까요?`, `${job(d === 1 ? "90 − (마을의 도수 − 23.5)" : "90 − (마을의 도수 + 23.5)")}${lines(2)}${ans("", "도")}`, `90 − (${la} ${d === 1 ? "−" : "+"} 23.5) = ${h}도`]; }
      if (i % 3 === 1) { const a = pick(r, HT), b = pick(r, HT); if (a[1] >= b[1] || b[1] % a[1]) return null; return [`i${a[0]}${b[0]}${S}`, `빛 ${S}알갱이예요. 해의 높이가 ${a[0]}도일 때는 ${b[0]}도일 때보다 한 칸에 몇 배 많이 닿을까요?`, `${job(HTAB)}${lines(2)}${ans("", "배")}`, `${S / a[1]}알갱이와 ${S / b[1]}알갱이, ${b[1] / a[1]}배`]; }
      const j = says[(i / 3) | 0]; if (!j) return null; return [`j${j.t}`, "맞는 말일까요? 친구에게 알려 주듯이 이유를 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(3)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
    });
    return pack({ sub: "같은 빛이 퍼지는 칸을 세어요", how: key("해가 낮으면 같은 빛이 넓게 퍼져서, 한 칸은 덜 따뜻해요", `<div class="mi-how">${tall(lampPic({ cells: 4, per: 6 }), 31)}${tall(lampPic({ cells: 12, per: 2 }), 31)}<p>24알갱이가 4칸이면<br><span class="nw">24 ÷ 4 = <b>6알갱이</b></span>,<br>12칸이면 <span class="nw">24 ÷ 12 = <b>2알갱이</b></span>.<br>알갱이 수는 모형 값이에요.</p></div>`, "is-one") }, list);
  }
  function floor() { return lampPic({ cells: 24, blank: true, bare: true }).replace('class="mi', 'style="height:auto;width:74mm;max-width:100%" class="mi'); }
  const EV = {
    book25: { room: "photo-book25", caption: "북쪽 끝 마을의 축제예요. 시계는 밤 12시인데, 해가 바다 위에 떠 있어요.", marks: [[29.5, 65], [48, 80], [60.5, 80], [77.5, 63]], clues: [["photo-book25-1", "밤 12시 시계", "시곗바늘이 밤 12시를 가리켜요. 그 옆에 해가 떠 있어요."], ["photo-book25-2", "하루 동안 찍은 해", "해가 가장 낮은 밤 12시에도 바다에 닿지 않아요."], ["photo-book25-3", "기울어진 지구본", "6월에는 이 마을이 하루를 돌아도 밝은 쪽에 있어요."], ["photo-book25-4", "안대 쓴 고양이", "밤에도 밝아서 안대를 쓰고 자요."]], look: "예: 해가 옆으로 움직일 뿐, 바다 밑으로 내려가지 않아요. 지구본에서 마을은 돌아도 늘 밝은 쪽이에요.",
      guessAsk: "밤에도 해가 떠 있는 이유는 무엇일까요? 먼저 예상해요", guess: ["바다 빛", "기울기", "쉬는 지구"], cut: "cut-book25", cuts: ["지구는 똑바로 서지 않고", "6월에는 북쪽이", "북쪽 끝 마을은", "그래서 밤 12시에도"], cutKey: ["비스듬히 기울어 있어요.", "해 쪽을 향해요.", "하루를 돌아도 햇빛 속이에요.", "해가 지지 않아요."],
      who: "북쪽 끝 마을에서는 왜 밤에도 해가 떠 있을까요? 기울기, 북쪽, 하루를 모두 넣어서 써요", fix: "마을에 놀러 온 사람에게 줄 안내장을 꾸며요", tag: "해가 지지 않는 밤", whoKey: "예: 지구가 기울어 있어서 6월에는 북쪽이 해 쪽을 향해요. 그래서 북쪽 끝 마을은 지구가 하루 한 바퀴를 돌아도 밤인 쪽으로 들어가지 않아요.", fixKey: "예: 밤에도 밝으니 안대와 두꺼운 커튼을 챙기라고 써요. 해를 똑바로 보지 말라는 그림도 그려요.", event: "밤 12시의 해 사건", same: "북쪽이 해 쪽으로 기울면 북쪽 끝의 낮이 길어지는 것처럼" },
    story25: { room: "photo-story25", caption: "12월 25일, 호주의 바닷가예요. 반바지를 입은 산타가 서핑보드를 타고 왔어요.", marks: [[45.5, 80], [66.5, 80], [89, 81], [14.5, 79]], clues: [["photo-story25-1", "반바지를 입은 산타", "꽃무늬 셔츠와 반바지를 입었어요."], ["photo-story25-2", "달력과 온도계", "12월 25일인데 30도예요."], ["photo-story25-3", "서울에서 온 영상 전화", "같은 날 서울은 눈이 오고 영하 5도예요."], ["photo-story25-4", "한낮 그림자 견주기", "여기는 19 cm, 서울은 180 cm예요. 여기의 해가 훨씬 높아요."]], look: "예: 같은 12월 25일인데 여기는 30도, 서울은 영하 5도예요. 여기는 그림자가 아주 짧아요.",
      guessAsk: "호주의 12월이 더운 이유는 무엇일까요? 먼저 예상해요", guess: ["가까운 해", "더운 바람", "기울기"], cut: "cut-story25", cuts: ["지구는 기울어진 채", "12월에는 남쪽이", "호주는 햇빛을", "그래서 크리스마스에"], cutKey: ["해 둘레를 돌아요.", "해 쪽을 향해요.", "곧게, 오래 받아요.", "산타가 반바지를 입었어요."],
      who: "호주의 산타는 왜 반바지를 입었을까요? 기울기, 남쪽, 햇빛을 모두 넣어서 써요", fix: "호주 친구에게 보낼 크리스마스 카드를 그려요", tag: "한여름의 크리스마스", whoKey: "예: 지구가 기울어진 채 해 둘레를 돌아서, 12월에는 남쪽이 해 쪽을 향해요. 호주는 햇빛을 곧게, 오래 받아서 여름이에요. 그래서 산타가 반바지를 입었어요.", fixKey: "예: 모래 눈사람과 파도를 그려요. 더운 날이니 물과 모자를 챙기라고 써요.", event: "반바지 산타 사건", same: "남쪽이 해 쪽으로 기울면 호주가 여름이 되는 것처럼" }
  };
  const lab = (sec) => `${sec(3, "하루 돌리기 실험. 마을 고리에서 햇빛이 닿는 쪽을 노랗게 칠하고, 낮과 밤 가운데 더 긴 쪽을 써요", cells([[1, 40], [1, -40], [3, 60]].map(([d, l]) => `<b>${DATES[d].m}, ${place(l)}</b>${tall(earthPic({ d, marks: [[l, ""]], blank: true }), 40)}<div class="ln">${bx()} 이 더 길어요</div>`), "is-tall"))}${sec(4, "계절 엽서 실험. 지구의 자리마다 서울과 시드니의 계절을 써요", `<div class="mi-pair" style="grid-template-columns:78mm minmax(0,1fr)">${tall(orbitPic({ month: true, name: false }), 48)}<div>${["6월", "9월", "12월", "3월"].map((m) => `<div class="ln">${m} 서울 ${bx()} 시드니 ${bx()}</div>`).join("")}</div></div>`)}${sec(5, "기우는 햇빛 실험. 24알갱이가 몇 칸에 퍼졌는지 세고, 한 칸에 닿는 알갱이를 써요. 겨울에 덜 따뜻한 이유도 써요", `${row([4, 8, 12].map((c) => [tall(lampPic({ cells: c }), 33), `24 ÷ ${bx()} = ${bx()}`]), "is-3")}${lines(4)}`, "is-grow")}`;
  const labKeys = [["3", "6월 북쪽 40도 낮, 6월 남쪽 40도 밤, 12월 북쪽 60도 밤"], ["4", "6월 여름과 겨울, 9월 가을과 봄, 12월 겨울과 여름, 3월 봄과 가을"], ["5", "24 ÷ 4 = 6, 24 ÷ 8 = 3, 24 ÷ 12 = 2. 겨울에는 해가 낮아서 같은 빛이 넓게 퍼지고, 낮도 짧아요."]];
  const think = (EVENT, SAME) => [
    [["지구가 기울지 않고 똑바로 서 있다면, 서울의 여름과 겨울은 어떻게 될까요?", earthPic({ d: 0, marks: [[40, ""]] }), 5, "일 년 내내 낮이 12시간쯤이고 해의 높이도 거의 같아서, 여름과 겨울이 뚜렷하지 않아요."],
      ["12월에 호주로 여행을 가요. 가방에 넣을 것에 ○를 하고, 이유를 써요.", chips(["모자", "털장갑", "물놀이옷", "눈썰매", "물병"]), 3, "모자, 물놀이옷, 물병. 호주는 남쪽에 있어서 12월이 여름이에요."],
      ["아침, 한낮, 저녁 가운데 막대 그림자가 가장 짧은 때는 언제일까요? 이유도 써요.", shadowPic(1.2, "막대와 그림자"), 5, "한낮에 가장 짧아요. 해가 가장 높이 떠서 햇빛이 곧게 내려오기 때문이에요. 해는 눈으로 똑바로 보지 않아요."]],
    [[`${EVENT}과 이어서 생각해요. 북쪽 끝 마을의 12월에는 어떤 일이 생길까요? 이유도 써요.`, earthPic({ d: 3, marks: [[70, ""]] }), 5, `${SAME}, 12월에는 북쪽이 해의 반대쪽으로 기울어요. 그래서 하루 종일 해가 뜨지 않는 날이 있어요.`],
      ["서울이 6월일 때 시드니 친구에게 물놀이를 가자고 했어요. 친구는 왜 놀랐을까요?", seasonPic(3), 5, "6월에 남쪽은 해의 반대쪽으로 기울어서 시드니는 겨울이에요. 북쪽과 남쪽은 계절이 반대예요."],
      ["식물을 키우는 유리 온실의 지붕을 비스듬히 세웠어요. 겨울 햇빛을 받을 때 무엇이 좋을까요?", lampPic({ cells: 8 }), 5, "겨울에는 해가 낮게 떠요. 지붕을 해 쪽으로 기울이면 햇빛이 지붕에 곧게 닿아서, 같은 넓이에 빛이 더 많이 모여요."]],
    [["지구는 1월에 해와 가장 가깝고 7월에 가장 멀어요. 그런데 서울은 7월이 더워요. 친구가 “해와 가까워서 여름”이라고 하면 어떻게 설명할까요?", orbitPic({ month: true, name: false }), 5, "가까워서 여름이라면 1월에 서울도 더워야 해요. 거리 차이는 조금뿐이고, 7월에는 북쪽이 해 쪽으로 기울어 햇빛을 곧게, 오래 받기 때문에 더워요."],
      ["손전등과 모눈종이로 해의 높이에 따라 빛이 퍼지는 넓이를 알아보는 실험을 계획해요.", lampPic({ cells: 12 }), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 손전등을 기울인 정도. 같게 할 것: 손전등의 종류와 밝기, 종이까지의 거리, 모눈의 크기. 잴 것: 빛이 닿은 칸의 수."],
      ["서울은 북쪽 37.5도예요. 6월 20일쯤과 12월 20일쯤, 한낮 해의 높이는 몇 도 차이 날까요? 6월은 90 − (37.5 − 23.5), 12월은 90 − (37.5 + 23.5)로 구해요.", highPic(76), 5, "6월은 76도, 12월은 29도라서 47도 차이 나요. 47은 23.5의 2배예요."]]
  ];
  return { gens: { daylen, seasons, slant }, EV, lab, labKeys, think };
}
