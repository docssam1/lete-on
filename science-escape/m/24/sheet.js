// 지구와 생명 방 4번(높이와 공기층)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=19";
import { airPic, shieldPic, placePic, tankPic, gearPic, flightPic, tubesPic, globePic, clockPic, snowPic } from "./draw.js?v=19";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, cols, cells, bx, st } = K, km = (h) => (h ? `${h} km` : "바닷가"), at = (h) => (h ? `${h} km 높이` : "바닷가"), where = (p) => `${km(p.h)} ${P.GROUND[p.g]}`, KA = ["가", "나", "다"], G2 = ["grass", "snow"];
  const three = (L, h) => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.6mm 2mm;width:100%;justify-items:center">${L.map(([p, t]) => `<figure style="margin:0;text-align:center;font-size:11pt;line-height:1.2">${tall(p, h)}${t}</figure>`).join("")}</div>`, tall = (pic, h) => pic.replace('class="mi', `style="height:${h}mm" class="mi`), over = (pic, b, h = 36) => `<div style="display:grid;justify-items:center;gap:1.6mm;width:100%">${tall(pic, h)}${b}</div>`, duo = (a, b, h = 26) => `<div style="display:flex;gap:5mm;justify-content:center;align-items:center">${tall(a, h)}${tall(b, h)}</div>`, ONE = "이불 한 장이 한 줄기를 막아요", HALF = "눈밭은 닿은 줄기의 절반을 더 튕겨요", RATE = "바닷가 1분에 10칸, 1 km마다 1칸씩 더<br>눈밭이면 그 절반을 더해요", PER = "1시간에 남쪽 4칸, 가운데 5칸, 북쪽 6칸";
  function airlayer(r) {
    const list = fill(st.n, (i) => {
      const h = pick(r, P.HS), k = pick(r, P.HS);
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${h}`, `${at(h)}에 서 있어요. 내 위에 남은 이불을 색칠하고, 닿는 자외선을 세어요`, pair(airPic({ h, blank: true, got: false }), `<p>${ONE}</p>${ans("이불", "장")}${ans("자외선", "줄기")}`), `이불 ${P.over(h)}장, 20 − ${P.over(h)} = ${P.reach(20, h)}줄기`];
        if (i % 4 === 1) return [`b${h}`, `해에서 20줄기가 와서 ${P.reach(20, h)}줄기가 닿았어요. 서 있는 높이는 몇 km일까요?`, pair(airPic({ h: 0, blank: true, got: false }), `<p>막힌 줄기 수가<br>위에 남은 이불 수예요</p>${ans("막힌 것", "줄기")}${ans("높이", "km")}`), `막힌 것 ${P.over(h)}줄기, 높이 ${h} km`];
        if (h === k) return null; if (i % 4 === 2) return [`c${h}${k}`, "자외선이 더 많이 닿는 곳은 어디일까요? 몇 줄기 더 많을까요?", `${row([[airPic({ h }), `가, ${km(h)}`], [airPic({ h: k }), `나, ${km(k)}`]])}<div style="display:flex;gap:6mm;align-items:center;justify-content:center">${opt(["가", "나"])}${ans("", "줄기 더")}</div>`, `${h > k ? "가" : "나"}, ${Math.abs(h - k)}줄기 더`];
        const [a, b] = [Math.min(h, k), Math.max(h, k)]; return [`d${a}${b}`, `${a ? `${a} km` : "바닷가"}에서 ${b} km까지 올라갔어요. 이불은 몇 장 줄고, 자외선은 몇 줄기가 되었을까요?`, pair(airPic({ h: b, got: false }), `<p>해에서 20줄기</p>${ans("줄어든 이불", "장")}${ans("자외선", "줄기")}`), `${b - a}장 줄고, ${P.reach(20, b)}줄기`];
      }
      const S = int(r, 14, 30); if (st.lv === 1) {
        if (i % 3 === 0) return [`e${h}${S}`, `해에서 ${S}줄기가 와요. ${at(h)}에서는 몇 줄기가 닿을까요?`, pair(airPic({ h, S0: S, got: false }), `<p>${ONE}</p><div class="ln">${bx()} − ${bx()}</div>${ans("자외선", "줄기")}`), `${S} − ${P.over(h)} = ${P.reach(S, h)}줄기`];
        if (i % 3 === 1) return [`f${h}${S}`, `해에서 ${S}줄기가 와서 ${P.reach(S, h)}줄기가 닿았어요. 높이는 몇 km일까요?`, pair(airPic({ h: 0, S0: S, got: false, blank: true }), `${ans("남은 이불", "장")}${ans("높이", "km")}`), `남은 이불 ${P.over(h)}장, 높이 ${h} km`];
        const a = P.reach(S, h); if (a % 2) return null; return [`g${h}${S}`, `${at(h)}의 눈밭이에요. 해에서 ${S}줄기가 오면 얼굴에는 모두 몇 줄기가 올까요?`, pair(airPic({ h, S0: S, snow: true, got: false }), `<p>눈밭은 닿은 줄기의<br>절반을 더 튕겨요</p>${ans("곧장", "줄기")}${ans("모두", "줄기")}`), `곧장 ${a}줄기, 눈에서 ${a / 2}줄기, 모두 ${a * 1.5}줄기`];
      }
      if (i % 3 === 0) { const [H, b] = pick(r, P.HIGH.slice(5)), T = int(r, 14, 30); return [`h${H}${T}`, `해에서 ${T}줄기가 와요. ${H} km 하늘과 바닷가에 닿는 자외선은 몇 줄기 차이 날까요?`, `${job(`위에 남은 이불<br>${P.HIGH.slice(5).map(([x, y], z) => `<span class="nw">${x} km ${y}장</span>${z === 4 ? "" : ","}${z === 2 ? "<br>" : " "}`).join("")}`)}${lines(2)}${ans("", "줄기")}`, `하늘 ${T} − ${b} = ${T - b}, 바닷가 ${T} − 10 = ${T - 10}, 차이 ${10 - b}줄기`]; }
      if (i % 3 === 1) { const a = P.reach(S, h); if (a % 2) return null; return [`i${h}${S}`, `해에서 ${S}줄기가 오는 날, 눈밭에 선 얼굴에 모두 ${a * 1.5}줄기가 왔어요. 높이는 몇 km일까요?`, `${job(HALF)}${lines(2)}<div style="display:flex;gap:6mm">${ans("곧장", "줄기")}${ans("높이", "km")}</div>`, `곧장 ${a}줄기, 남은 이불 ${P.over(h)}장, 높이 ${h} km`]; }
      const a = P.reach(20, h), u = a + a / 2, v = P.reach(20, k); if (a % 2 || h === k || u === v) return null; return [`j${h}${k}`, `해에서 20줄기가 와요. ${km(h)} 눈밭과 ${km(k)} 풀밭 가운데 어디가 몇 줄기 더 많을까요?`, `${duo(placePic({ h, g: "snow" }), placePic({ h: k, g: "grass" }), 24)}<p style="margin:0;font-size:12pt">${HALF}</p><div style="display:flex;gap:5mm;align-items:center">${opt(["눈밭", "풀밭"])}${ans("", "줄기 더")}</div>`, `눈밭 ${u}줄기, 풀밭 ${v}줄기. ${u > v ? "눈밭" : "풀밭"}이 ${Math.abs(u - v)}줄기 더`];
    });
    return pack({ sub: "높이마다 닿는 자외선 세기", how: key("높이 올라갈수록 위에 남은 공기가 적어서 자외선이 덜 막혀요", `<div class="mi-how">${tall(airPic({ h: 0 }), 40)}${tall(airPic({ h: 3 }), 40)}<p>${ONE}.<br>바닷가는 <span class="nw">20 − 10 = <b>10줄기</b></span>,<br>3 km는 <span class="nw">20 − 7 = <b>13줄기</b></span>예요.<br>줄기 수는 이해를 돕는 모형 값이에요.</p></div>`, "is-one") }, list);
  }
  const MS = [10, 12, 14, 15, 16, 18, 20, 24, 25, 30];
  function sunsafe(r) {
    const says = shuffle(r, P.SAYS), list = fill(st.n, (i) => {
      const p = { h: pick(r, P.HS), g: pick(r, G2) }, u = P.rate(p.h, p.g), M = pick(r, MS);
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${u}${M}`, `${where(p)}에서는 1분에 ${u}칸씩 차요. ${u * M}칸이 되는 때는 몇 분 뒤일까요?`, pair(tankPic({ T: u * M }), `${tall(placePic(p), 21)}<div class="ln">${u * M} ÷ ${bx()}</div>${ans("", "분")}`), `${u * M} ÷ ${u} = ${M}분`];
        if (i % 4 === 1) { const q = P.placeQuiz(0, r); return [`b${JSON.stringify(q.list)}`, "햇볕 통이 가장 빨리 차는 곳에 ○를 해요", `${three(q.list.map((x, j) => [placePic(x), `<b>${KA[j]}</b><br>${where(x)}`]), 21)}${opt(KA)}`, `${KA[q.a]}. ${where(q.list[q.a])}`]; }
        if (i % 4 === 2) { const { list: L } = P.gearQuiz(int(r, 0, 1), r), a = L.filter((x) => P.GEAR[x].ok); return [`c${[...L].sort()}`, "자외선을 막아 주는 것에 모두 ○를 해요", three(L.map((x) => [gearPic(x), P.GEAR[x].name]), 17), a.map((x) => P.GEAR[x].name).join(", ")]; }
        return [`d${u}${M}`, `1분에 ${u}칸씩 차는 곳에서 ${M}분 동안 놀았어요. 햇볕 통은 몇 칸이 되었을까요?`, pair(clockPic(M), `${tall(placePic(p), 21)}<div class="ln">${u} × ${bx()}</div>${ans("", "칸")}`), `${u} × ${M} = ${u * M}칸`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${p.h}${p.g}${M}`, `${where(p)}이에요. 1분에 몇 칸씩 차고, ${u * M}칸은 몇 분 만에 찰까요?`, `${job(RATE)}${duo(placePic(p), tankPic({ T: u * M }), 24)}<div style="display:flex;gap:6mm">${ans("1분에", "칸")}${ans("", "분")}</div>`, `1분에 ${u}칸, ${u * M} ÷ ${u} = ${M}분`];
        if (i % 3 === 1) { if (u % 2 || M > 20) return null; return [`f${u}${M}`, `1분에 ${u}칸씩 차는 곳이에요. 챙 넓은 모자를 쓰면 절반만 차요. ${u / 2 * M}칸은 몇 분 만에 찰까요?`, pair(gearPic("hat"), `<div class="ln">1분에 ${bx()} 칸</div>${lines(1)}${ans("", "분")}`), `1분에 ${u / 2}칸, ${u / 2 * M} ÷ ${u / 2} = ${M}분`]; }
        const j = says[(i / 3) | 0]; if (!j) return null; return [`g${j.t}`, "맞는 말일까요? 이유도 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(2)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
      }
      if (i % 3 === 0) { const q = P.stopPuzzle(2, r), [a, b] = q.parts; return [`h${JSON.stringify(q.parts)}`, `${where(a)}에서 ${a.to}분 논 다음 ${where(b)}으로 옮겼어요. 처음부터 몇 분 뒤에 ${q.T}칸이 될까요?`, `${job(RATE)}${lines(2)}${ans("", "분")}`, `${a.u} × ${a.to} = ${a.u * a.to}, (${q.T} − ${a.u * a.to}) ÷ ${b.u} = ${b.to - a.to}, 모두 ${b.to}분`]; }
      if (i % 3 === 1) { const q = { h: pick(r, P.HS), g: pick(r, G2) }, v = P.rate(q.h, q.g), T = pick(r, [180, 240, 270, 300, 330, 360, 420]); if (u === v || T % u || T % v) return null; return [`i${T}${Math.min(u, v)}${Math.max(u, v)}`, `햇볕 통은 ${T}칸이에요. 가는 ${where(p)}, 나는 ${where(q)}이에요. 어느 곳이 몇 분 먼저 찰까요?`, `${job(RATE)}${duo(placePic(p), placePic(q), 14.5)}${lines(1)}<div style="display:flex;gap:6mm;align-items:center">${opt(["가", "나"])}${ans("", "분 먼저")}</div>`, `가 ${T / u}분, 나 ${T / v}분. ${u > v ? "가" : "나"}가 ${Math.abs(T / u - T / v)}분 먼저`]; }
      const j = says[(i / 3) | 0]; if (!j) return null; return [`j${j.t}`, "맞는 말일까요? 친구에게 알려 주듯이 이유를 써요", `${job(j.t)}${cols(["맞아요", "아니에요"])}${lines(3)}`, `${j.a === "yes" ? "맞아요" : "아니에요"}. ${j.why}`];
    });
    return pack({ sub: "햇볕 통이 차기 전에 그늘로", how: key("높은 곳과 눈밭에서는 햇볕 통이 더 빨리 차요", `<div class="mi-how">${tall(placePic({ h: 0, g: "grass" }), 25)}${tall(placePic({ h: 2, g: "snow" }), 25)}<p>바닷가 풀밭은 1분에 <b>10칸</b>.<br>2 km 눈밭은 <span class="nw">12칸 + 6칸 = <b>18칸</b></span>.<br>칸과 분은 이해를 돕는 모형 값이에요.<br><b>진짜로는 모자, 그늘, 선크림을 함께 써요.</b></p></div>`, "is-one") }, list);
  }
  const rnd = (r, a = 2, b = 14) => ({ path: pick(r, Object.keys(P.PATHS)), hours: int(r, a, b) }), nm = (f) => P.PATHS[f.path].name, NO = ["넘어요", "안 넘어요"], who = (q) => q.flights.map((_, j) => `${j + 1}번 ${P.CREW[q.answer.to[j]]}`).join(", ");
  function flight(r) {
    const list = fill(st.n, (i) => {
      const f = rnd(r), d = P.dose(f), now = int(r, 20, 92), per = P.PATHS[f.path].per;
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${f.path}${f.hours}`, `${nm(f)}로 ${f.hours}시간 비행했어요. 받은 우주방사선은 몇 칸일까요?`, pair(flightPic(f), `<p>${nm(f)}은<br>1시간에 ${per}칸</p><div class="ln">${per} × ${bx()}</div>${ans("", "칸")}`), `${per} × ${f.hours} = ${d}칸`];
        if (i % 4 === 1) return [`b${now}`, `지금까지 ${now}칸을 받았어요. 약속한 선 100칸까지 몇 칸 남았을까요?`, pair(tubesPic([now]), `<div class="ln">100 − ${bx()}</div>${ans("남은 자리", "칸")}`), `100 − ${now} = ${100 - now}칸`];
        if (i % 4 === 2) return [`c${now}${d}`, `지금까지 ${now}칸이에요. ${d}칸 비행을 하나 더 하면 약속한 선을 넘을까요?`, pair(tubesPic([now]), `<div class="ln">${now} + ${bx()} = ${bx()}</div>${cols(NO)}`), `${now} + ${d} = ${now + d}칸, ${now + d > 100 ? "넘어요" : "안 넘어요"}`];
        const L = [int(r, 10, 40), int(r, 10, 40), int(r, 10, 40)], s = L[0] + L[1] + L[2]; return [`d${L}`, "비행 셋에서 받은 칸을 모두 더하고, 약속한 선 100칸을 넘는지 봐요", `${chips(L.map((x, j) => `${j + 1}번 비행 ${x}칸`))}${lines(1)}<div style="display:flex;gap:6mm;align-items:center">${ans("모두", "칸")}${opt(NO)}</div>`, `모두 ${s}칸, ${s > 100 ? "넘어요" : "안 넘어요"}`];
      }
      if (i % 3 === 0) { const q = P.flightPuzzle(st.lv, r); return [`e${q.now}${q.flights.map(P.dose)}`, `비행을 한 사람에 하나씩 나눠요. 아무도 100칸을 넘지 않아야 해요. 누가 맡을까요?`, over(tubesPic(q.now), `<p style="margin:0;font-size:12pt;line-height:1.35;text-align:center;font-weight:700">${q.flights.map((x, j) => `<span class="nw">${st.lv === 1 ? `${j + 1}번 ${P.dose(x)}칸` : `${j + 1}번 ${nm(x).split(" ")[0]} ${x.hours}시간`}</span>${j === q.flights.length - 1 ? "" : j === 1 && st.lv === 2 ? "<br>" : ", "}`).join("")}</p>${st.lv === 2 ? `<p style="margin:0;font-size:11.5pt">${PER}</p>` : ""}<div class="ln" style="font-size:11pt;white-space:nowrap">${q.flights.map((_, j) => `${j + 1}번 ${bx()}`).join(" ")}</div>`, st.lv === 2 ? 23.5 : 33), who(q)]; }
      if (st.lv === 1) { if (i % 3 === 1) { const m = Math.floor((100 - now) / per); if (m < 1) return null; return [`f${now}${f.path}`, `지금까지 ${now}칸이에요. ${nm(f)}(1시간에 ${per}칸)로는 가장 길게 몇 시간 비행할 수 있을까요?`, pair(tubesPic([now]), `${ans("남은 자리", "칸")}${lines(1)}${ans("", "시간")}`), `남은 ${100 - now}칸, ${per} × ${m} = ${per * m}이라 ${m}시간`]; } const g = rnd(r); if (g.path === f.path) return null; const e = P.PATHS[g.path].per; return [`g${f.path}${g.path}${f.hours}`, `똑같이 ${f.hours}시간 비행했어요. ${nm(f)}과 ${nm(g)}은 몇 칸 차이 날까요?`, `${job(PER)}${duo(flightPic(f), flightPic(g), 17)}${lines(1)}${ans("", "칸 차이")}`, `${per} × ${f.hours} = ${per * f.hours}, ${e} × ${f.hours} = ${e * f.hours}, ${Math.abs(per - e) * f.hours}칸 차이`]; }
      if (i % 3 === 1) { const m = Math.floor((100 - now) / d); if (m < 1 || d < 8) return null; return [`h${now}${d}`, `지금까지 ${now}칸이에요. ${nm(f)} ${f.hours}시간 비행을 몇 번까지 더 할 수 있을까요?`, `${job(PER)}${lines(3)}${ans("", "번")}`, `한 번에 ${d}칸, 남은 ${100 - now}칸이라 ${m}번`]; }
      const g = rnd(r, 2, 8), w = rnd(r, 2, 8); if (g.path === w.path) return null; const s = now + P.dose(g) + P.dose(w); return [`i${now}${g.path}${g.hours}${w.path}${w.hours}`, `지금까지 ${now}칸이에요. 갈 때는 ${nm(g)} ${g.hours}시간, 올 때는 ${nm(w)} ${w.hours}시간이에요. 약속한 선을 넘을까요?`, `${job(PER)}${lines(2)}<div style="display:flex;gap:6mm;align-items:center">${ans("모두", "칸")}${opt(NO)}</div>`, `${now} + ${P.dose(g)} + ${P.dose(w)} = ${s}칸, ${s > 100 ? "넘어요" : "안 넘어요"}`];
    });
    return pack({ sub: "약속한 선을 넘지 않게 나눠요", how: key("비행마다 받은 칸을 더해, 약속한 선을 넘지 않게 해요", `<div class="mi-how">${tall(globePic(), 36)}${tall(tubesPic([70, 40, 55]), 36)}<p>북쪽 길 5시간은 <span class="nw">6 × 5 = <b>30칸</b></span>.<br><b>가</b>는 70칸이라 딱 100칸이 돼요.<br>여행하는 사람은 걱정하지 않아도 돼요.<br>칸 수는 이해를 돕는 모형 값이에요.</p></div>`, "is-one") }, list);
  }
  const EV = {
    book24: { room: "photo-book24", caption: "공항의 승무원 방이에요. 승무원은 비행이 끝날 때마다 받은 우주방사선의 양을 적어요.", marks: [[60.5, 63.5], [48, 71], [27, 19], [82.5, 69]], clues: [["photo-book24-1", "우주방사선 기록판", "비행할 때마다 막대가 자라요. 빨간 선은 약속한 양이에요."], ["photo-book24-2", "작은 측정기 둘", "땅에서 1이라면, 비행기가 나는 하늘에서는 100쯤이에요. (어림값)"], ["photo-book24-3", "공기층 모형", "공기 알갱이가 아래는 빽빽하고 위는 성글어요."], ["photo-book24-4", "비행 길 지구본", "북극 가까이 지나는 길에서 조금 더 받아요."]], look: "예: 하늘에서 잰 수가 땅보다 훨씬 커요. 공기층 모형은 위로 갈수록 알갱이가 적어요.",
      guessAsk: "승무원이 받은 양을 적는 이유는 무엇일까요? 먼저 예상해요", guess: ["추위", "빠르기", "얇은 공기"], cut: "cut-book24", cuts: ["우주에서 아주 작은", "땅 위에서는 두꺼운", "높은 하늘에서는", "승무원은 비행마다"], cutKey: ["알갱이가 늘 날아와요.", "공기가 거의 다 막아 줘요.", "위에 남은 공기가 적어 덜 막혀요.", "받은 양을 더해 약속을 지켜요."],
      who: "승무원은 왜 받은 양을 적을까요? 우주방사선, 공기, 높이를 모두 넣어서 써요", fix: "승무원 방에 붙일 기록판을 꾸며요", tag: "약속한 선 지키기", whoKey: "예: 우주방사선은 공기가 막아 줘요. 비행기가 나는 높이에는 위에 남은 공기가 적어서 땅보다 많이 받아요. 그래서 하늘에서 오래 일하는 승무원은 받은 양을 더해 약속한 양을 지켜요.", fixKey: "예: 사람마다 막대를 그리고 약속한 선을 빨간색으로 그어요. 여행하는 사람은 걱정하지 않아도 된다고 써요.", event: "승무원 기록판 사건", same: "위에 남은 공기가 적으면 덜 막히는 것처럼" },
    story24: { room: "photo-story24", caption: "3 km 높이의 스키장이에요. 영하 4도로 추운데, 스키를 탄 친구의 얼굴이 발갛게 탔어요.", marks: [[48.5, 74], [61.5, 71.5], [25, 33], [88, 73.5]], clues: [["photo-story24-1", "발갛게 탄 얼굴", "고글을 썼던 자리만 하얘요."], ["photo-story24-2", "자외선 알림판", "아랫마을은 10칸, 여기는 13칸이에요."], ["photo-story24-3", "온도계", "영하 4도예요. 더워서 탄 것이 아니에요."], ["photo-story24-4", "눈 쪽을 잰 측정기", "눈에서도 자외선 6칸이 튕겨 와요."]], look: "예: 추운데도 얼굴이 탔어요. 자외선은 아랫마을보다 여기가 더 많고, 눈에서도 와요.",
      guessAsk: "얼굴이 더 빨리 탄 이유는 무엇일까요? 먼저 예상해요", guess: ["가까운 해", "얇은 공기", "찬 바람"], cut: "cut-story24", cuts: ["해에서 눈에 안 보이는", "낮은 곳에서는 두꺼운", "높은 산에서는", "덜 막힌 자외선에"], cutKey: ["자외선이 와요.", "공기가 자외선을 많이 막아요.", "위에 남은 공기가 적어 덜 막혀요.", "얼굴이 더 빨리 타요."],
      who: "높은 산에서 얼굴이 왜 더 빨리 탔을까요? 자외선, 공기, 눈을 모두 넣어서 써요", fix: "스키장에 붙일 안내 그림을 그려요", tag: "함께 챙겨요!", whoKey: "예: 높은 산에는 위에 남은 공기가 적어서 자외선이 덜 막혀요. 하얀 눈도 자외선을 튕겨 줘서 아래에서도 왔어요. 그래서 추운 날인데도 얼굴이 빨리 탔어요.", fixKey: "예: 모자, 고글, 선크림을 함께 쓴 얼굴을 그리고, 한낮에는 그늘에서 쉬라고 써요. 흐린 날에도 챙겨요.", event: "스키장 얼굴 사건", same: "위에 남은 공기가 적으면 자외선이 덜 막히는 것처럼" }
  };
  const lab = (sec) => `${sec(3, "공기 이불 실험. 내 위에 남은 이불을 색칠하고, 20줄기 가운데 몇 줄기가 닿는지 써요", cells([0, 3, 5].map((h) => `<b>${at(h)}</b>${airPic({ h, blank: true, got: false })}${ans("", "줄기")}`), "is-tall"))}${sec(4, "비행 나누기 실험. 비행 셋을 한 사람에 하나씩 나눠요. 받은 만큼 통에 색칠해요(약속한 선은 100칸)", `<div class="mi-pair" style="grid-template-columns:74mm minmax(0,1fr)">${tall(tubesPic([72, 40, 55]), 52)}<div>${chips(["1번 비행 56칸", "2번 비행 25칸", "3번 비행 42칸"])}<div class="ln">1번 ${bx()} 2번 ${bx()} 3번 ${bx()}</div>${lines(2)}</div></div>`)}${sec(5, "자외선에서 얼굴과 눈을 지켜 주는 것에 모두 ○를 하고, 하나를 골라 이유를 써요", `${row(["hat", "fan", "cream", "goggles", "ice", "shade"].map((k) => [gearPic(k), P.GEAR[k].name]), "is-6")}${lines(5)}`, "is-grow")}`;
  const labKeys = [["3", "바닷가 10줄기, 3 km 13줄기, 5 km 15줄기"], ["4", "1번 나(96칸), 2번 가(97칸), 3번 다(97칸)"], ["5", "챙 넓은 모자, 선크림, 고글, 그늘. 부채와 얼음물은 시원할 뿐, 자외선은 그대로 와요."]];
  const think = (EVENT, SAME) => [
    [["눈밭에서 챙 넓은 모자를 썼는데도 턱 아래가 탔어요. 이유를 써요.", snowPic(), 5, "하얀 눈이 자외선을 튕겨서 아래에서도 와요. 모자의 챙은 위에서 오는 것만 막아요. 고글, 목 가리개, 선크림도 함께 써요."],
      ["여름 바닷가와 겨울 스키장에서 모두 챙기면 좋은 것에 ○를 하고, 이유를 써요.", chips(["선크림", "손난로", "모자", "부채", "그늘에서 쉬기"]), 3, "선크림, 모자, 그늘에서 쉬기. 덥든 춥든 자외선은 오기 때문이에요."],
      ["하늘의 공기 알갱이를 점으로 그려요. 땅 가까이는 빽빽하게, 높은 곳은 성글게 그려요.", tall(airPic({ h: 0, blank: true, got: false, sent: false }), 56), 0, "아래쪽 칸에는 점을 많이, 위쪽 칸에는 점을 적게 그려요. 높이 올라갈수록 공기 알갱이 사이가 멀어져요."]],
    [[`높은 산에서는 과자 봉지가 부풀고 얼굴도 빨리 타요. ${EVENT}과 이어서, 두 가지 일의 같은 이유를 써요.`, shieldPic({ n: 7, who: "mount" }), 5, `${SAME}, 산 위에는 위에 남은 공기가 적어요. 그래서 바깥 공기가 봉지를 덜 누르고, 자외선도 덜 막아요.`],
      ["북쪽 길은 짧아서 빨리 도착하지만 1시간에 받는 칸이 조금 더 많아요. 승무원에게 비행을 어떻게 나눠 주면 좋을까요? 이유도 써요.", globePic(), 5, "한 사람이 북쪽 길만 맡지 않게 남쪽 길과 번갈아 맡겨요. 받은 칸을 더해서, 남은 자리가 적은 사람에게는 짧은 비행을 줘요."],
      ["우주 정거장 밖에는 공기가 거의 없어요. 우주인은 우주방사선을 어떻게 줄일 수 있을까요? 두 가지 써요.", shieldPic({ n: 0, who: "space", c: "#ff8a1f" }), 5, "예: 벽을 두껍게 하거나 물이 든 통을 벽에 둘러 막아요. 우주에 머무는 날을 정하고, 받은 양을 재면서 지켜요."]],
    [["햇볕 통이 360칸이에요. 바닷가 풀밭(1분에 10칸), 5 km 풀밭, 2 km 눈밭에서는 각각 몇 분 만에 찰까요? 1 km마다 1칸씩 늘고, 눈밭은 절반을 더해요.", tankPic({ T: 360 }), 5, "바닷가 360 ÷ 10 = 36분. 5 km 풀밭은 15칸이라 24분. 2 km 눈밭은 12 + 6 = 18칸이라 20분이에요. (모형 값이에요.)"],
      ["자외선을 받으면 색이 바뀌는 구슬이 있어요. 어떤 천이 자외선을 잘 막는지 알아보는 실험을 계획해요. 해를 똑바로 보지 않아요.", gearPic("hat"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 구슬을 덮는 천의 종류. 같게 할 것: 구슬의 종류와 수, 햇볕을 받는 시간과 자리, 천의 겹 수. 잴 것: 구슬의 색이 얼마나 진해졌는지."],
      ["“산이 해에 가까워서 얼굴이 빨리 탄다”고 친구가 말해요. 해까지는 1억 5000만 km이고 산은 3 km예요. 수를 넣어 친구에게 설명해요.", placePic({ h: 5, g: "snow" }), 5, "3 km는 1억 5000만 km의 5000만분의 1이라서 가까워진 거리는 아주아주 작아요. 해에 가까워서가 아니라, 위에서 막아 줄 공기가 줄었기 때문이에요."]]
  ];
  return { gens: { airlayer, sunsafe, flight }, EV, lab, labKeys, think };
}
