// 에너지 방 7번(부력)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=29";
import { dunkPic, cupPic, thingPic, balPic, shipPic, forcePic } from "./draw.js?v=29";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, cols, long, cells, bx, st } = K, T = P.THINGS, SIX = ["iron", "stone", "glass", "clay", "eraser", "mango"], CO = ["red", "blue", "yel", "green"], ga = (t) => ((t.charCodeAt(t.length - 1) - 44032) % 28 ? "이" : "가"), size = (svg, mm) => svg.replace("<svg ", `<svg style="height:${mm}mm" `), one = (pic, cap = "", mm = 33) => `<div class="mi-row"><figure>${size(pic, mm)}<figcaption>${cap}</figcaption></figure></div>`, un = (t) => ((t.charCodeAt(t.length - 1) - 44032) % 28 ? "은" : "는");
  function dunk(r) {
    const list = fill(st.n, (i) => {
      const per = pick(r, P.PERS), n = int(r, 1, 6), W = pick(r, P.WS), c = per * n, g = W - c, color = CO[per / 10 - 2], pic = (o) => dunkPic({ per, n, color, ...o }); if (g < 40) return null;
      if (st.lv === 0) { const k = i % 4;
        if (k === 0) return [`a${per}${n}`, `블록이 ${n}칸 잠겼어요. 한 칸에 물이 ${per} mL씩 넘쳐요. 넘친 물은 몇 mL일까요?`, pair(pic({}), `<div class="ln">${per} × ${bx()}</div>${ans("넘친 물", "mL")}`), `${per} × ${n} = ${c} mL`];
        if (k === 1) return [`b${W}${c}`, `물 밖에서 ${W} g이던 블록을 담갔더니 물이 ${c} mL 넘쳤어요. 저울은 몇 g일까요?`, pair(pic({ c }), `<div class="ln">${W} − ${bx()}</div>${ans("저울", "g")}`), `${W} − ${c} = ${g} g`];
        if (k === 2) { const p2 = pick(r, P.PERS), m = int(r, 1, 6), e = p2 * m; if (e === c || p2 === per) return null; return [`c${per}${n}${p2}${m}`, `한 칸이 ${per} mL인 가를 ${n}칸, 한 칸이 ${p2} mL인 나를 ${m}칸 담갔어요. 물이 더 많이 넘친 쪽은 어디일까요?`, `${row([[dunkPic({ per, n, color, num: false }), "가"], [dunkPic({ per: p2, n: m, color: CO[p2 / 10 - 2], num: false }), "나"]])}${opt(["가", "나"])}`, `${c > e ? "가" : "나"}. ${c} mL와 ${e} mL`]; }
        return [`d${W}${g}`, `저울 눈금이 ${W} g에서 ${g} g으로 줄었어요. 넘친 물만큼 컵을 색칠해요`, pair(cupPic(0, { blank: true }), `<div class="ln">${W} − ${g}</div>${ans("넘친 물", "mL")}`), `${W} − ${g} = ${c} mL까지 색칠해요`]; }
      if (st.lv === 1) { const k = i % 3;
        if (k === 0) return [`e${W}${per}${n}`, `물 밖에서 ${W} g인 블록이에요. 한 칸에 ${per} mL씩 넘쳐요. ${n}칸 담그면 저울은 몇 g일까요?`, pair(pic({}), `${lines(1)}${ans("저울", "g")}`), `${W} − ${per} × ${n} = ${g} g`];
        if (k === 1) return [`f${W}${per}${g}`, `${W} g 블록의 저울 눈금이 ${g} g이 되게 하려고 해요. 한 칸에 ${per} mL씩 넘치면 몇 칸 담가야 할까요?`, pair(dunkPic({ per, n: 0, color, g }), `${lines(1)}${ans("", "칸")}`), `(${W} − ${g}) ÷ ${per} = ${n}칸`];
        const V = int(r, 6, 20) * 10; if (W - V < 50) return null; return [`h${W}${V}`, `돌멩이는 물 밖에서 ${W} g, 물속에 모두 담그면 ${W - V} g이에요. 돌멩이의 부피는 몇 mL일까요?`, pair(thingPic("stone"), `${lines(1)}${ans("부피", "mL")}`), `${W} − ${W - V} = ${V} mL`]; }
      const k = i % 3; if (k === 0) return [`j${g}${c}`, `물에 담근 블록의 저울 눈금은 ${g} g, 넘친 물은 ${c} mL예요. 물 밖에서는 몇 g이었을까요?`, pair(pic({ g, c }), `${lines(1)}${ans("물 밖", "g")}`), `${g} + ${c} = ${W} g`];
      if (k === 1) { const m = int(r, 1, 6 - n); if (n > 5) return null; const g2 = W - per * (n + m); return [`k${W}${per}${n}${m}`, `${n}칸 담갔을 때 저울은 ${g} g이었어요. 한 칸에 ${per} mL씩 넘쳐요. ${m}칸 더 담그면 저울은 몇 g이고, 물 밖에서는 몇 g이었을까요?`, `${lines(1)}<div class="ln">저울 ${bx()} g &nbsp; 물 밖 ${bx()} g</div>`, `저울 ${g} − ${per} × ${m} = ${g2} g, 물 밖 ${g} + ${per} × ${n} = ${W} g`]; }
      const V = pick(r, [20, 25, 40, 50, 60]), d = pick(r, [2, 3, 8]); return [`l${V}${d}`, `부피가 ${V} mL이고 물 밖에서 ${V * d} g인 덩어리예요. 물속에 모두 담그면 무게가 몇 g이 되고, 처음의 몇 분의 몇일까요?`, `${job(`${{ 2: "찰흙", 3: "돌", 8: "쇠" }[d]} 덩어리`)}${lines(1)}<div class="ln">${bx()} g &nbsp; 처음의 ${bx("is-wide")}</div>`, `${V * d} − ${V} = ${V * (d - 1)} g, 처음의 ${d}분의 ${d - 1}`];
    });
    return pack({ sub: "잠긴 만큼 가벼워져요", how: key("넘친 물의 무게만큼 가벼워져요", `<div class="mi-how">${dunkPic({ per: 30, n: 3, g: 210, c: 90 })}<p>물 1 mL의 무게는 <b>1 g</b>이에요.<br>물이 <b>90 mL</b> 넘치면 90 g 가벼워져요.<br>300 g 블록은 <span class="nw">300 − 90 = 210 g</span>이 돼요.</p></div>`, "is-one") }, list);
  }
  function scales(r) {
    const list = fill(st.n, (i) => {
      const [a, b] = shuffle(r, SIX), A = T[a], B = T[b]; if (Math.abs(A.V - B.V) < 20) return null; const low = A.V < B.V ? a : b;
      if (st.lv === 0) { const k = i % 4;
        if (k === 3) { const x = int(r, 5, 18) * 10, y = int(r, 5, 18) * 10; if (x === y) return null; return [`v${x}${y}`, `찰흙 덩이 둘을 물속에 매달았어요. 가는 물을 ${x} mL, 나는 ${y} mL 밀어내요. 더 세게 떠받쳐지는 쪽은 어디일까요?`, `${row([[thingPic("block", { V: x, color: "red", mark: "가" }), `${x} mL`], [thingPic("block", { V: y, color: "blue", mark: "나" }), `${y} mL`]])}${opt(["가", "나"])}`, `${x > y ? "가" : "나"}. 부피가 큰 쪽이 더 떠받쳐져요`]; }
        if (k === 2) return [`g${[a, b].sort()}`, `${A.name}${un(A.name)} ${A.V} mL, ${B.name}${un(B.name)} ${B.V} mL예요. 무게는 같아요. 물속에서 기운 저울의 막대를 이어 그려요`, one(balPic({ wet: true, blank: true }), `왼쪽 ${A.name}, 오른쪽 ${B.name}`, 36), `${T[low].name} 쪽이 아래로 내려가게 그려요`];
        return [`a${a}${b}`, `둘 다 200 g이라 수평이에요. 물속에 넣으면 어느 쪽이 내려갈까요?`, `${one(balPic({ l: [a], r: [b] }), `${A.name} ${A.V} mL, ${B.name} ${B.V} mL`, 33)}${opt([A.name, "수평", B.name])}`, `${T[low].name}. 부피가 작아서 덜 떠받쳐져요`]; }
      if (st.lv === 1) { const k = i % 3;
        if (k === 0) return [`b${[a, b].sort()}`, `200 g짜리 ${A.name} ${A.V} mL와 ${B.name} ${B.V} mL예요. 물속에서는 각각 몇 g일까요?`, `${row([[size(thingPic(a), 20), A.name], [size(thingPic(b), 20), B.name]])}<div class="ln">${A.name} ${bx()} g</div><div class="ln">${B.name} ${bx()} g</div>`, `${A.name} 200 − ${A.V} = ${200 - A.V} g, ${B.name} 200 − ${B.V} = ${200 - B.V} g`];
        if (k === 1) { const L = shuffle(r, SIX).slice(0, 4); if (L.includes("stone") && L.includes("glass")) return null; const O = [...L].sort((x, y) => T[x].V - T[y].V); return [`o${[...L].sort()}`, "모두 200 g이에요. 물속에서 무거운 것부터 차례대로 번호를 써요", row(L.map((x) => [thingPic(x), `${T[x].name}<br>${T[x].V} mL<br>${bx()}`]), "is-4"), O.map((x) => T[x].name).join(", ")]; }
        const W = int(r, 15, 30) * 10, V = int(r, 4, 12) * 10; if (V > W - 40) return null; return [`w${W}${V}`, `왼쪽에 ${W} g에 ${V} mL인 블록을 달았어요. 오른쪽 블록은 ${W} g에 ${V + 30} mL예요. 물속에서 어느 쪽이 몇 g 더 무거울까요?`, `${lines(1)}<div class="ln">${bx("is-wide")} 쪽이 ${bx()} g</div>`, `왼쪽이 30 g. ${W - V} g과 ${W - V - 30} g`]; }
      if (i % 3 === 2) { const q = P.matePuzzle(r), o = q.list.find((x) => x.key === q.a); return [`m${JSON.stringify(q.l)}`, `${q.l.W} g에 ${q.l.V} mL인 블록과 물속에서 수평이 되는 짝을 골라요. 이유도 써요`, `${long(q.list.map((x) => `${x.key} ${x.W} g, ${x.V} mL`))}${lines(1)}`, `${q.a}. ${q.l.W} − ${q.l.V} = ${P.wet(q.l)} g, ${o.W} − ${o.V} = ${P.wet(o)} g`]; }
      const q = P.flipPuzzle(r, r() < 0.35), x = P.wet(q.l), y = P.wet(q.r); return [`f${JSON.stringify([q.l, q.r])}`, `가는 ${q.l.W} g에 ${q.l.V} mL, 나는 ${q.r.W} g에 ${q.r.V} mL예요. 물 밖과 물속에서 내려가는 쪽을 써요`, `${row([[size(thingPic("block", { V: q.l.V, color: "red", mark: "가" }), 24), `${q.l.W} g, ${q.l.V} mL`], [size(thingPic("block", { V: q.r.V, color: "blue", mark: "나" }), 24), `${q.r.W} g, ${q.r.V} mL`]])}<div class="ln">물 밖 ${bx()} &nbsp; 물속 ${bx()}</div>`, `물 밖 가, 물속 ${x > y ? "가" : "나"}. ${x} g과 ${y} g`];
    });
    return pack({ sub: "물에 넣으면 어느 쪽으로?", how: key("부피가 큰 쪽을 물이 더 세게 떠받쳐요", `<div class="mi-how is-wide">${balPic({ l: ["mango"], r: ["iron"] })}${balPic({ l: ["mango"], r: ["iron"], tilt: 1, wet: true })}<p>둘 다 <b>200 g</b>이라 수평이에요.<br>물속에서는 망고 <span class="nw">200 − 190 = 10 g,</span><br>쇠추 <span class="nw">200 − 25 = 175 g</span>이라 쇠추 쪽이 내려가요.<br><small>부피는 이해를 돕는 어림한 값이에요.</small></p></div>`, "is-one") }, list);
  }
  function hull(r) {
    const list = fill(st.n, (i) => {
      const L = shuffle(r, P.LOADS).slice(0, int(r, 1, 3)), S = pick(r, [100, 150, 200, 250]), t = S + P.sum(L), LT = L.join(" + ");
      if (st.lv === 0) { const k = i % 4; if (t >= 950) return null;
        if (k === 0) return [`a${S}${L}`, `${S} g 배에 ${L.map((v) => `${v} g`).join(", ")} 짐을 실었어요. 배가 밀어낸 물은 몇 mL일까요?`, `${one(shipPic({ T: t, load: L, marks: false }))}${ans("밀어낸 물", "mL")}`, `${S} + ${LT} = ${t} mL`];
        if (k === 1) { if (t % 100) return null; return [`b${t}`, `배와 짐의 무게가 모두 ${t} g이에요. 물 표면이 닿는 눈금에 줄을 그어요`, one(shipPic({ calm: false }), "눈금은 mL", 36), `${t} 눈금에 그어요`]; }
        const V = pick(r, [300, 400, 500, 600, 700, 800]), w = int(r, 2, 9) * 100 + 50; if (k === 2) return [`c${V}${w}`, `물을 ${V} mL까지 밀어낼 수 있는 배예요. 배와 짐이 모두 ${w} g이면 어떻게 될까요?`, `${one(shipPic({ V, T: null, marks: false, calm: false, load: [100, 200] }), `모두 ${w} g`, 28)}${opt(["떠요", "가라앉아요"])}`, `${w < V ? "떠요" : "가라앉아요"}. ${w} g이 ${V} mL보다 ${w < V ? "작아요" : "커요"}`];
        if (t % 100 || t < 300) return null; const x = L.at(-1); if (L.length < 2) return null; return [`d${S}${L}`, `빈 배는 ${S} g이에요. 짐 ${L.slice(0, -1).map((v) => `${v} g`).join(", ")}을 실었어요. 빨간 선 ${t}까지 잠기려면 몇 g을 더 실어야 할까요?`, `${one(shipPic({ goal: t, calm: false }))}${ans("더 실을 짐", "g")}`, `${t} − ${t - x} = ${x} g`]; }
      if (st.lv === 1) { const k = i % 3, V = pick(r, [520, 580, 620, 680, 720, 780, 820]);
        if (k === 0) { if (t === V || Math.abs(t - V) > 260) return null; return [`e${S}${V}${L}`, `배는 ${S} g이고 물을 ${V} mL까지 밀어낼 수 있어요. 짐 ${L.map((v) => `${v} g`).join(", ")}을 실으면 어떻게 될까요?`, `${one(shipPic({ V, marks: false, calm: false, load: L }), "", 25)}<div class="ln">모두 ${bx()} g</div>${opt(["떠요", "가라앉아요"])}`, `${S} + ${LT} = ${t} g, ${t < V ? "떠요" : "가라앉아요"}`]; }
        if (k === 1) { const n = Math.ceil((V - S) / 50) - 1; return [`f${S}${V}`, `${S} g 배가 물을 ${V} mL까지 밀어낼 수 있어요. 50 g짜리 상자를 가라앉지 않게 몇 개까지 실을 수 있을까요?`, `${one(shipPic({ V, marks: false, calm: false, load: [50, 50, 50] }), "", 24)}${lines(1)}${ans("", "개")}`, `${V} − ${S} = ${V - S}, 50 × ${n} = ${50 * n}이라 ${n}개`]; }
        const q = P.hullPuzzle(1, r); return [`g${q.S}${q.V}${q.list}`, `배 ${q.S} g, 밀어낼 수 있는 물 ${q.V} mL예요. 가장 무겁게 실을 짐에 모두 ○를 해요`, `${chips(q.list.map((v) => `${v} g`))}${ans("짐", "g")}`, `${q.answer.on.join(" + ")} = ${P.sum(q.answer.on)} g`]; }
      const k = i % 3; if (k === 0) { const q = P.hullPuzzle(2, r), s = P.SHIPS.find((x) => x.id === q.answer.ship); return [`s${q.load}`, `짐 ${q.load.map((v) => `${v} g`).join(", ")}을 띄울 수 있는 가장 작은 배를 골라요`, `${long(P.SHIPS.map((x) => `${x.name} ${x.S} g, ${x.V} mL`))}${lines(1)}`, `${s.name}. ${q.C} + ${s.S} = ${q.C + s.S} g이라 ${s.V} mL보다 가벼워요`]; }
      const a = int(r, 6, 12), b = int(r, 6, 12), h = int(r, 4, 9), V = a * b * h, W = int(r, 2, 8) * 50 + 10; if (k === 1) { if (V <= W + 50) return null; const n = Math.ceil((V - W) / 50) - 1; return [`x${a}${b}${h}${W}`, `가로 ${a} cm, 세로 ${b} cm, 높이 ${h} cm인 쇠상자 배의 무게는 ${W} g이에요. 50 g 구슬을 몇 개까지 실으면 떠 있을까요?`, `${job("1 cm³의 물은 1 mL, 1 g이에요")}${lines(2)}${ans("", "개")}`, `${a} × ${b} × ${h} = ${V} mL, ${V} − ${W} = ${V - W}이라 ${n}개`]; }
      const up = int(r, 5, 9) * 10, w0 = int(r, 4, 9) * 50, v0 = int(r, 3, 6) * 10; let n = 0; while (v0 + up * n <= w0) n++; return [`y${up}${w0}${v0}`, `${w0} g 쇠판이 처음에는 물을 ${v0} mL 밀어내요. 한 번 넓게 펼 때마다 ${up} mL씩 늘어요. 적어도 몇 번 펴야 뜰까요?`, `${lines(2)}${ans("", "번")}`, `${v0} + ${up} × ${n} = ${v0 + up * n}이라 ${n}번`];
    });
    return pack({ sub: "짐을 싣고 물에 띄워요", how: key("배와 짐의 무게만큼 물을 밀어내면 떠요", `<div class="mi-how is-wide">${shipPic({ T: 600, load: [100, 300], goal: null })}<p>배 <b>200 g</b>과 짐 <b>400 g</b>은 모두 600 g이에요.<br>물을 <b>600 mL</b> 밀어낸 곳에서 멈춰요.<br>밀어낼 수 있는 물보다 무거우면 가라앉아요.</p></div>`, "is-one") }, list);
  }

  const EV = {
    book7: { room: "photo-book7", caption: "온실에서 무게가 똑같은 망고와 쇠추를 저울에 달았어요. 물속에 넣자 쇠추 쪽으로 기울었어요.", marks: [[46, 74], [15, 80], [85, 53], [59, 79]], clues: [["photo-book7-1", "물속의 저울", "쇠추 쪽이 아래로 내려갔어요."], ["photo-book7-2", "물 밖의 모습", "둘 다 320 g이라 수평이었어요."], ["photo-book7-3", "넘친 물 컵", "망고는 300 mL, 쇠추는 40 mL가 넘쳤어요."], ["photo-book7-4", "작은 쇠추", "망고보다 훨씬 작지만 무게는 같아요."]], look: "예: 무게는 같은데 망고가 훨씬 크고, 넘친 물도 망고가 더 많아요.",
      guessAsk: "저울이 기운 이유는 무엇일까요? 먼저 예상해요", guess: ["오리가 누름", "망고의 부피", "녹은 즙"], cut: "cut-book7", cuts: ["물 밖에서는 무게가 같아서", "저울을 통째로", "커다란 망고는 물을 많이", "가벼워진 망고는 올라가고"], cutKey: ["저울이 수평이에요.", "물속에 넣어요.", "밀어내서 세게 떠받쳐져요.", "쇠추 쪽이 내려가요."],
      who: "저울은 왜 기울었을까요? 부피, 밀어낸 물, 떠받치는 힘을 모두 넣어서 써요", fix: "물속에서도 수평이 되게 하는 방법을 그림으로 그려요", tag: "물속에서도 수평!", whoKey: "예: 망고는 쇠추보다 부피가 커서 물을 더 많이 밀어내요. 그래서 물이 망고를 더 세게 떠받쳐서, 저울이 쇠추 쪽으로 기울었어요.", fixKey: "예: 무게와 부피가 모두 같은 물건 둘을 매다는 그림을 그려요. 똑같은 망고 둘이나 똑같은 쇠추 둘이면 돼요.", event: "저울이 기운 사건", same: "커다란 망고가 물을 많이 밀어내서 떠받쳐진 것처럼" },
    story7: { room: "photo-story7", caption: "항구에 3000톤이나 되는 쇠배가 떠 있어요. 물통에 넣은 5 g 쇠못은 바닥에 가라앉았어요.", marks: [[50, 70], [22, 56], [48, 57], [80, 62]], clues: [["photo-story7-1", "가라앉은 쇠못", "작고 가볍지만 바닥까지 내려갔어요."], ["photo-story7-2", "커다란 쇠배", "짐을 가득 싣고도 떠 있어요."], ["photo-story7-3", "쇠그릇", "쇠못보다 무거운데 물에 떠 있어요."], ["photo-story7-4", "배 옆의 눈금", "배가 물에 얼마나 잠겼는지 알려 줘요."]], look: "예: 쇠배와 쇠그릇은 둘 다 속이 비어 있어요. 쇠못은 속이 꽉 차 있어요.",
      guessAsk: "쇠배가 뜨는 이유는 무엇일까요? 먼저 예상해요", guess: ["힘센 엔진", "가벼운 배", "밀어낸 물"], cut: "cut-story7", cuts: ["쇠를 넓게 펴서", "배는 아주 커서 물을", "밀어낸 물의 무게만큼", "떠받치는 힘이"], cutKey: ["속이 빈 배를 만들어요.", "많이 밀어내요.", "물이 배를 떠받쳐요.", "배의 무게와 같아서 떠 있어요."],
      who: "쇠배는 왜 뜰까요? 속이 빈 모양, 밀어낸 물, 떠받치는 힘을 모두 넣어서 써요", fix: "짐을 너무 많이 싣지 않게 하는 안내 그림을 그려요", tag: "이 선까지만!", whoKey: "예: 쇠배는 속이 비어 있고 커서 물을 많이 밀어내요. 밀어낸 물의 무게만큼 떠받쳐져서 배의 무게를 이겨 내고 떠요.", fixKey: "예: 배 옆에 빨간 선을 그리고, 물 표면이 선을 넘으면 짐을 내리라고 써요. 배를 탈 때는 구명조끼를 입고 어른과 함께해요.", event: "쇠배가 떠 있는 사건", same: "속이 빈 쇠배가 물을 많이 밀어내서 뜬 것처럼" }
  };
  const lab = (sec) => `${sec(3, "담그기 실험. 물 밖에서 300 g이고 한 칸이 30 mL예요. 넘친 물을 색칠하고 저울 눈금을 써요", cells([1, 3, 6].map((n) => `<b>${n}칸 담그기</b>${dunkPic({ per: 30, n, c: null })}${ans("저울", "g")}`), "is-tall"))}${sec(4, "물속 저울 실험. 모두 200 g이에요. 물속에서 내려가는 쪽에 ○를 해요", cells([["mango", "iron"], ["clay", "snake"], ["stone", "eraser"]].map(([a, b]) => `${balPic({ l: [a], r: [b] })}<p>${T[a].name} ${T[a].V} mL<br>${T[b].name} ${T[b].V} mL</p>${opt([T[a].name, "수평", T[b].name])}`)))}${sec(5, "200 g 배는 물을 600 mL까지 밀어낼 수 있어요. 가라앉지 않는 짐에 ○를 하고, 이유를 써요", `${one(shipPic({ T: 200, V: 600, calm: true }), "", 32)}${chips(["100 g", "300 g", "350 g", "450 g", "500 g"])}${lines(3)}`, "is-grow")}`;
  const labKeys = [["3", "넘친 물 30, 90, 180 mL. 저울 270 g, 210 g, 120 g"], ["4", "쇠추, 수평, 돌멩이. 부피가 작은 쪽이 덜 떠받쳐져서 내려가요."], ["5", "100 g, 300 g, 350 g. 배 무게 200 g을 더해서 600 g보다 가벼워야 떠요."]];
  const think = (EVENT, SAME) => [
    [["목욕탕 물에 들어가면 물 높이가 올라가고 몸이 가볍게 느껴져요. 두 가지가 어떻게 이어지는지 써요.", dunkPic({ per: 40, n: 5, c: 200, num: false }), 5, "몸이 물을 밀어내서 물 높이가 올라가요. 밀어낸 물의 무게만큼 물이 몸을 떠받쳐서 가볍게 느껴져요."],
      ["물에 넣으면 뜨는 것에 모두 ○를 하고, 이유를 써요.", chips(["빈 쇠그릇", "쇠구슬", "뚜껑 닫은 빈 병", "동전", "쇠배"]), 2, "빈 쇠그릇, 뚜껑 닫은 빈 병, 쇠배. 속이 비어 있어서 제 무게만큼 물을 밀어낼 수 있어요."],
      ["무게가 같은 두 물건이 물속에 있어요. 물이 떠받치는 힘을 화살표로 그려요. 크게 떠받치면 길게 그려요.", row([[thingPic("mango"), "망고 190 mL"], [thingPic("iron"), "쇠추 25 mL"]]), 0, "둘 다 위로 향하는 화살표를 그려요. 망고의 화살표를 훨씬 길게 그려요."]],
    [[`달걀은 맹물에서는 가라앉는데 소금을 많이 녹인 물에서는 떠요. ${EVENT}과 이어서 이유를 써요.`, cupPic(180), 5, `소금물은 같은 부피라도 맹물보다 무거워요. ${SAME}, 달걀이 밀어낸 소금물의 무게가 달걀보다 무거워져서 떠올라요.`],
      ["잠수함은 물통에 바닷물을 채우거나 빼면서 오르내려요. 내려갈 때와 올라갈 때 어떻게 할지 써요.", shipPic({ T: 900, marks: false }), 5, "내려갈 때는 물통에 물을 채워 무겁게 해요. 올라갈 때는 공기를 넣어 물을 밀어내고 가볍게 해요. 크기는 그대로라서 떠받치는 힘은 거의 같아요."],
      ["찰흙 한 덩어리를 물에 띄우려고 해요. 어떻게 바꾸면 될까요? 바꾼 뒤에 달라진 것과 그대로인 것을 써요.", thingPic("clay"), 5, "얇게 펴서 그릇 모양으로 만들어요. 무게는 그대로이고, 물을 밀어낼 수 있는 부피가 커져요."]],
    [["쇠공과 금색 공이 모두 400 g이에요. 물속에서 쇠공은 350 g, 금색 공은 380 g이었어요. 두 공의 부피를 구하고, 같은 재료인지 써요.", balPic({ l: ["block", { V: 90, color: "blue" }], r: ["block", { V: 50, color: "yel" }], tilt: 1, wet: true }), 5, "쇠공은 400 − 350 = 50 mL, 금색 공은 400 − 380 = 20 mL예요. 무게가 같은데 부피가 다르므로 같은 재료가 아니에요."],
      ["배의 바닥 넓이와 실을 수 있는 짐의 무게가 어떤 관계인지 알아보려고 해요. 실험을 계획해요. 물가가 아닌 수조에서 해요.", img("pick-hull", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 배의 바닥 넓이. 같게 할 것: 배의 높이와 재료, 물의 종류, 짐의 종류와 놓는 자리. 잴 것: 가라앉기 바로 전까지 실은 짐의 무게."],
      ["연못에 떠 있는 배에서 돌을 물속에 던져 넣었어요. 돌은 가라앉았어요. 연못의 물 높이는 어떻게 될까요? 200 g에 80 mL인 돌로 생각해요.", shipPic({ T: 400, load: [200], marks: false }), 5, "조금 낮아져요. 돌이 배에 있을 때는 200 mL를 밀어내지만, 가라앉으면 제 부피인 80 mL만 밀어내요. 120 mL만큼 덜 밀어내요."]]
  ];
  void ga; void cols; void forcePic; void st;
  return { gens: { dunk, scales, hull }, EV, lab, labKeys, think };
}
