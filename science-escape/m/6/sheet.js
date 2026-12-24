// 에너지 방 6번(번개와 금속 껍데기)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=14";
import { rng } from "../../optics.js?v=14";
import { boardPic, itemPic, stormPic, watchPic, mapPic, safePic, planePic } from "./draw.js?v=14";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, job, chips, row, fill, pack, cols, stack, cells, bx, st, pair } = K, I = P.ITEMS, T = P.ALL, nm = (k) => T[k].short || T[k].name, items = Object.keys(I), at = (i) => `${P.row(i) + 1}줄 ${P.col(i) + 1}칸`, spots = (a) => a.map(at).join(", ");
  const CSS = "<style>.mi-pair>.mi.is-board6{height:45mm}.mi-pair.is-b6{grid-template-columns:45mm minmax(0,1fr);gap:2mm}.mi-pair.is-b6 p{font-size:11.5pt}.mi-pair>.mi.is-safe6{height:36mm}.mi-pair>.mi.is-watch6{height:36mm}.s6 .mi{height:var(--h)}.mi-row.is-5 .mi{height:15mm}.mi-row.is-5{gap:1.5mm}.mi-row.is-5 figure{flex:1 1 0;font-size:10pt}.mi-row .mi.is-safe6{height:24mm}.mi-how.is-b6 .mi{height:38mm}.mi-how.is-m6 .mi{height:32mm}.mi-row.is-4:has(.is-safe6){display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 4mm}.mi-row.is-4 .mi.is-safe6{height:20mm}</style>", S6 = (x, h = 28) => `<div class="s6" style="--h:${h}mm">${x}</div>`, on = (q, put) => (i) => q.cells[i] === "m" || put.includes(i), WHERE = ["땅으로 안전하게", "집으로도 흘러요", "중간에 끊겨요"];
  function rod(r) {
    const list = fill(st.n, (i) => {
      if (st.lv === 0) {
        if (i % 3 === 0) { const q = P.rodPuzzle(0, r); return [`a${q.answer.path}${q.cells}`, "금속 칸만 이어서 구름에서 땅까지 번개 길을 그려요", pair(boardPic(q), `<p>지나간 금속은</p><div class="ln">모두 ${bx()} 칸</div><p>마지막 칸은</p>${lines(1)}`, "is-b6"), `${q.answer.path.map((x) => I[q.cells[x]].name).join(" → ")}, ${q.answer.path.length}칸`]; }
        const l = shuffle(r, items).slice(0, i % 3 === 1 ? 5 : 4), a = l.filter((k) => I[k].metal); if (!a.length || a.length === l.length) return null; if (i % 3 === 1) return [`b${l}`, "전기가 잘 흐르는 금속에 모두 ○를 해요", `${row(l.map((k) => [itemPic(k), I[k].name]), "is-5")}${ans("금속은 모두", "개")}`, `${a.map((k) => I[k].name).join(", ")}. ${a.length}개`];
        const c = l.find((k) => !I[k].metal), m = shuffle(r, items.filter((k) => I[k].metal)).slice(0, 3), g = int(r, 0, 2), seq = [...m]; seq.splice(g + (g ? 0 : 1), 0, c); const p = seq.indexOf(c); return [`c${seq}`, "번개가 왼쪽에서 오른쪽으로 흘러요. 어디에서 멈출까요?", `${row(seq.map((k) => [itemPic(k), I[k].name]), "is-5")}${opt(seq.map((k) => `${I[k].name} 앞`))}`, `${I[c].name} 앞. ${I[c].why} 전기가 잘 흐르지 않아요. 금속 ${p}개를 지나 멈춰요.`];
      }
      if (st.lv === 1) {
        const q = P.rodPuzzle(1, r); if (i % 2 === 0) return [`d${q.cells}${q.top}`, `금속 조각 ${q.k}개를 놓을 칸에 ○를 해서 땅까지 이어요. 집에 붙으면 안 돼요`, pair(boardPic(q), `<p>번개 표시가 있는 칸은 이미 금속이에요</p><p>놓은 조각</p><div class="ln">${bx()} 개</div>`, "is-b6"), `${spots(q.answer.put)}`];
        const w = int(r, 0, 2); let put = q.answer.put; if (w === 2) put = put.filter((_, j) => j !== int(r, 1, 1)); if (w === 1) { const b = P.best(q.cells, q.top, q.house, false); put = b.sets.find((s) => P.test(q, s) === "house"); if (!put) return null; } const res = P.test(q, put), k = { ok: 0, house: 1, cut: 2 }[res]; if (k !== w) return null; return [`e${q.cells}${put}`, "노란 칸에 금속 조각을 놓았어요. 번개는 어떻게 될까요?", pair(boardPic(q, { put }), stack(WHERE), "is-b6"), `${WHERE[k]}. ${["집과 한 칸 떨어져서 땅까지 이어졌어요.", "이어진 금속이 집에 붙어 있어요.", "금속이 땅까지 이어지지 않았어요."][k]}`];
      }
      const q = P.rodPuzzle(2, r); if (i % 2 === 0) return [`f${q.cells}${q.top}`, "금속 조각을 가장 적게 놓아 땅까지 이어요. 놓을 칸에 ○를 해요", pair(boardPic(q), `<p>이어진 금속이 집에 붙으면 안 돼요</p><p>놓은 조각</p><div class="ln">${bx()} 개</div>`, "is-b6"), `${q.k}개. ${spots(q.answer.put)}`];
      const b = P.best(q.cells, q.top, q.house, false), put = b.sets.find((s) => P.test(q, s) === "house"); if (!put || !put.length) return null; const g = P.reach(on(q, put), q.top), t = g.filter((x) => P.near(x).includes(q.house)); return [`g${q.cells}${put}`, `조각 ${put.length}개로 땅까지 이었는데 집에도 전기가 흘렀어요. 이유를 써요`, pair(boardPic(q, { put }), `<p>집에 붙은 금속</p><div class="ln">${bx()} 줄 ${bx()} 칸</div>${lines(2)}`, "is-b6"), `${spots(t)}의 금속이 집에 붙어 있어요. 이어진 금속은 모두 전기가 흘러서 집으로도 갔어요.`];
    });
    return pack({ sub: "금속으로 땅까지 이어요", how: key("전기는 맞닿은 금속을 타고 흘러요", `<div class="mi-how is-b6">${boardPic(HOW, { put: HOW.answer.put, way: HOW.answer.put })}<p>구름 바로 밑에서 땅까지<br><b>금속끼리 맞닿게</b> 이어요.<br>집에 붙은 금속이 있으면 <b>집으로도</b> 흘러요.<br><small>작은 모형 번개의 규칙이에요. 진짜 번개는<br>아주 세서 나무에도 떨어져요.</small></p></div>${CSS}`, "is-one") }, list);
  }
  const HOW = { top: 1, house: 18, cells: ["w", ".", ".", "m", "r", ".", ".", "w", ".", ".", ".", ".", ".", "r", ".", "r", ".", ".", "h", "."], answer: { put: [1, 6, 11, 16] } }, KM = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30];
  function flash(r) {
    const list = fill(st.n, (i) => {
      const t = pick(r, KM), k = t / 3;
      if (st.lv === 0) {
        const c = i % 4; if (c === 0) return [`a${t}`, `번쩍한 뒤 ${t}초 만에 천둥이 들렸어요. 번개는 약 몇 km 떨어진 곳에 쳤을까요?`, `${S6(stormPic({ t }), 36)}<div class="ln">${t} ÷ 3 = ${bx()} km</div>`, `${t} ÷ 3 = ${k} km`];
        if (c === 1) { if (t > 9) return null; return [`b${t}`, "시계를 0에 놓고 쟀어요. 몇 초 만에 천둥이 들렸고, 거리는 약 몇 km일까요?", pair(watchPic(t), `${ans("시간", "초")}${ans("거리", "km")}`), `${t}초, ${k} km`]; }
        if (c === 2) { const u = pick(r, KM); if (u === t) return null; return [`c${t}${u}`, `가는 ${t}초, 나는 ${u}초 뒤에 천둥이 들렸어요. 어느 번개가 더 가까울까요?`, `${row([[S6(stormPic({ t }), 19), "가"], [S6(stormPic({ t: u }), 19), "나"]])}${opt(["가", "나"])}`, `${t < u ? "가" : "나"}. 천둥이 빨리 들릴수록 가까워요.`]; }
        return [`d${k}`, `번개가 약 ${k} km 떨어진 곳에 쳤어요. 천둥은 몇 초 뒤에 들릴까요?`, `${S6(stormPic({ d: `${k} km` }), 36)}<div class="ln">${k} × 3 = ${bx()} 초</div>`, `${k} × 3 = ${t}초`];
      }
      if (st.lv === 1) {
        const c = i % 3, n = int(r, 2, 12); if (c === 0) return [`e${n}`, `소리는 1초에 340 m를 가요. ${n}초 뒤에 천둥이 들렸다면 번개까지 몇 m일까요?`, `${S6(stormPic({ t: n }), 34)}<div class="ln">${bx()} × ${bx()} = ${bx()} m</div>`, `340 × ${n} = ${340 * n} m`]; if (c === 1) return [`f${n}`, `번개가 ${340 * n} m 떨어진 곳에 쳤어요. 소리가 1초에 340 m를 가면 몇 초 뒤에 들릴까요?`, `${S6(stormPic({ d: `${340 * n} m` }), 30)}${lines(1)}${ans("", "초")}`, `${340 * n} ÷ 340 = ${n}초`];
        const u = pick(r, KM); if (u === t) return null; const near = u < t; return [`g${t}${u}`, `첫 번개는 ${t}초, 10분 뒤 번개는 ${u}초 만에 천둥이 들렸어요. 먹구름은 어떻게 움직였을까요?`, `<div class="ln">${bx()} km → ${bx()} km</div>${ans("움직인 거리", "km")}${opt(["가까워져요", "멀어져요"])}`, `${k} km → ${u / 3} km, ${Math.abs(k - u / 3)} km ${near ? "가까워져요" : "멀어져요"}`];
      }
      const c = i % 3; if (c === 0) { const q = P.flashPuzzle(2, r); return [`h${q.list}${q.k}`, `천둥이 빨간 집은 ${q.a * 3}초, 파란 집은 ${q.b * 3}초 뒤에 들렸어요. 번개가 친 곳을 찾아요`, `${S6(mapPic(q.list), 38)}<div class="ln">빨간 집 ${bx()} km, 파란 집 ${bx()} km</div>${opt(P.NAMES)}`, `${P.NAMES[q.k]}. 빨간 집에서 ${q.a} km, 파란 집에서 ${q.b} km`]; }
      if (c === 1) { const g = pick(r, [1, 2, 3, 5]), m = int(r, 1, 6), a = (g * m + g) * 3, b = g * m * 3; if (a > 45) return null; return [`i${a}${b}`, `천둥이 ${a}초 만에 들렸고, 10분 뒤에는 ${b}초 만에 들렸어요. 같은 빠르기로 오면 몇 분 뒤에 머리 위까지 올까요?`, `${job("소리는 3초에 1 km")}${lines(3)}${ans("", "분 뒤")}`, `${a / 3} km → ${b / 3} km, 10분에 ${g} km씩 와요. ${b / 3} ÷ ${g} = ${m}, ${m * 10}분 뒤`]; }
      const n = int(r, 2, 9), e = int(r, 1, 6); return [`j${n}${e}`, `솔이는 번개에서 ${340 * n} m 떨어져 있어요. 준이는 솔이보다 ${340 * e} m 더 멀어요. 준이는 몇 초 뒤에 천둥을 들을까요?`, `${job("소리는 1초에 340 m")}${lines(3)}${ans("", "초 뒤")}`, `${340 * n} + ${340 * e} = ${340 * (n + e)} m, ${340 * (n + e)} ÷ 340 = ${n + e}초 뒤`];
    });
    return pack({ sub: "번쩍한 뒤 몇 초를 세요", how: key("빛은 바로 보이고, 소리는 천천히 와요", `<div class="mi-how is-m6">${stormPic({ t: 6, d: "2 km" })}<p>소리는 1초에 약 <b>340 m</b>, 3초에 약 <b>1 km</b>를 가요.<br>번쩍한 뒤 6초면 6 ÷ 3 = <b>2 km</b>예요.<br>30초 안에 들리면 가까운 거예요.<br>얼른 건물이나 차 안으로 들어가요.</p></div>${CSS}`, "is-one") }, list);
  }
  function cage(r) {
    const all = Object.keys(T), D = shuffle(r, P.DOS), CO = Object.keys(P.COVERS), PL = Object.keys(P.PLACES), Q = (k) => (P.COVERS[k] ? ["인형이 멀쩡해요", "인형이 찌릿 해요"] : ["안전해요", "위험해요"]), list = fill(st.n, (i) => {
      const k = pick(r, all), f = T[k];
      if (st.lv === 0) { if (i % 3 === 2) { const q = D[((i / 3) | 0) % 8]; return [`d${q.t}`, `${q.t}${/까요$/.test(q.t) ? "?" : ". 어떻게 할까요?"}`, `${S6(safePic(q.pic), 25)}${stack(shuffle(r, [q.a, ...q.b]))}`, `${q.a}. ${q.why}`]; } return [`a${k}`, P.COVERS[k] ? (k === "umb" ? "비닐우산을 쓴 인형에게 번개가 치면?" : `${f.name} 속의 인형에게 번개가 치면?`) : "번개가 칠 때 이곳은 안전할까요?", pair(safePic(k), `<p><b>${f.name}</b></p>${cols(Q(k))}`), `${Q(k)[f.ok ? 0 : 1]}. ${f.why}`]; }
      if (st.lv === 1) { if (i % 2) { const c = i % 4 === 1, L = shuffle(r, c ? CO : PL).slice(0, 4), a = L.filter((x) => T[x].ok); if (!a.length || a.length === 4) return null; return [`m${L}`, c ? "번개에서 인형을 지켜 주는 것에 모두 ○를 해요" : "번개가 칠 때 안전한 곳에 모두 ○를 해요", row(L.map((x) => [safePic(x), nm(x)]), "is-4"), a.map(nm).join(", ")]; } return [`b${k}`, P.COVERS[k] ? "번개가 떨어지면 어떻게 될까요? 이유도 써요" : "번개가 칠 때 안전할까요? 이유도 써요", pair(safePic(k), `<p><b>${f.name}</b></p>${cols(Q(k))}${lines(3)}`), `${Q(k)[f.ok ? 0 : 1]}. ${f.why}`]; }
      if (i % 3 === 0 && f.ok && !["metro"].includes(k)) return [`z${k}`, `${f.name}에 번개가 떨어졌어요. 전기가 가는 길을 그리고 설명해요`, pair(safePic(k), lines(4)), f.why]; if (i % 3 === 1) { const q = D[((i / 3) | 0) % 8]; return [`e${q.t}`, `${q.t}${/까요$/.test(q.t) ? "?" : "."} 해야 할 일과 이유를 써요`, pair(safePic(q.pic), lines(4)), `예: ${q.a}. ${q.why}`]; } if (!f.ok) return [`x${k}`, `${f.name}, 번개가 칠 때 왜 위험할까요?`, pair(safePic(k), lines(4)), f.why]; return null;
    });
    return pack({ sub: "금속 껍데기가 지켜 줘요", how: key("몸을 빙 둘러싼 금속이 있는지 봐요", `<div class="mi-how is-m6">${safePic("bird", { zap: true })}${safePic("box", { zap: true })}<p>금속 껍데기는 전기를 <b>겉면으로</b> 흘려보내요.<br>종이 · 유리 · 플라스틱은 길이 되어 주지 못해요.<br>번개가 치면 <b>건물이나 차 안</b>으로 들어가요.</p></div>${CSS}`, "is-one") }, list);
  }
  const EV = {
    book6: { room: "photo-book6", caption: "비가 쏟아지는 바닷가 길이에요. 빨간 차가 번개를 맞았는데, 안에 탄 가족은 모두 웃고 있어요.", marks: [[53, 45], [38, 57], [27, 84], [71, 62]], clues: [["photo-book6-1", "차 지붕", "번개가 닿은 자리에 작은 자국이 있어요."], ["photo-book6-2", "차 안", "창문을 꼭 닫았고, 모두 멀쩡해요."], ["photo-book6-3", "바퀴 옆 땅", "전기가 땅으로 건너뛴 자국이 있어요."], ["photo-book6-4", "큰 나무", "지난번 벼락에 줄기가 길게 터졌어요."]], look: "예: 자국은 지붕과 땅에만 있고 차 안에는 없어요. 전기가 차 겉면을 지나 땅으로 간 것 같아요.",
      guessAsk: "차 안의 사람을 지켜 준 것은 무엇일까요? 먼저 예상해요", guess: ["고무바퀴", "빗물", "금속 겉면"], cut: "cut-book6", cuts: ["먹구름에서 번개가", "전기는 차의 금속 겉면을", "차 바닥까지 온 전기는", "그래서 차 안에는"], cutKey: ["차 지붕으로 떨어져요.", "타고 흘러요.", "젖은 땅으로 건너뛰어요.", "전기가 흐르지 않아서 모두 멀쩡해요."],
      who: "차 안은 왜 안전했을까요? 전기, 금속 겉면, 땅을 모두 넣어서 써요", fix: "차 안에 붙일 번개 안전 안내 그림을 그려요", tag: "번개가 치면!", whoKey: "예: 번개의 전기가 차의 금속 겉면을 타고 흐르다가 땅으로 건너갔어요. 안쪽으로는 전기가 흐르지 않아서 가족이 안전했어요.", fixKey: "예: 창문을 닫는 그림, 금속에 손대지 않는 그림, 마지막 천둥 뒤 30분을 기다리는 그림을 그려요.", event: "차가 벼락을 맞은 사건", same: "차의 금속 겉면으로 전기가 흘러간 것처럼" },
    story6: { room: "photo-story6", caption: "비가 갠 공항이에요. 벼락을 맞은 비행기가 무사히 내렸고, 정비사가 겉면을 살펴봐요.", marks: [[77, 50], [36, 73], [56, 46], [65, 77]], clues: [["photo-story6-1", "비행기 머리", "번개가 닿은 작은 자국이 있어요."], ["photo-story6-2", "날개 끝의 침", "전기가 빠져나간 자국이 있어요."], ["photo-story6-3", "비행기 창문", "승객이 모두 웃으며 손을 흔들어요."], ["photo-story6-4", "겉면 조각 실험", "건전지에 이었더니 전구가 켜져요."]], look: "예: 자국이 머리와 날개 끝에 하나씩 있어요. 겉면 조각에는 전기가 잘 흘러요.",
      guessAsk: "비행기를 지켜 준 것은 무엇일까요? 먼저 예상해요", guess: ["빠르기", "금속 겉면", "약한 번개"], cut: "cut-story6", cuts: ["구름 속을 날던 비행기의", "전기는 안으로 들어가지 않고", "날개 끝과 꼬리에 온 전기는", "비행기 안의 승객은"], cutKey: ["머리에 번개가 닿았어요.", "금속 겉면을 타고 흘러요.", "다시 하늘로 빠져나가요.", "모두 무사해요."],
      who: "비행기는 왜 멀쩡했을까요? 전기, 금속 겉면, 날개 끝을 모두 넣어서 써요", fix: "번개를 맞아도 안전한 탈것을 그려요", tag: "번개도 괜찮아!", whoKey: "예: 번개의 전기가 금속 겉면을 타고 흐르다가 날개 끝과 꼬리로 빠져나갔어요. 안쪽에는 전기가 흐르지 않아서 승객이 무사했어요.", fixKey: "예: 온몸을 금속 껍데기로 빙 둘러싼 탈것을 그려요. 전기가 빠져나갈 뾰족한 침을 끝에 달고, 전기가 가는 길을 화살표로 그려요.", event: "비행기가 벼락을 맞은 사건", same: "비행기의 금속 겉면으로 전기가 흘러간 것처럼" }
  };
  const LQ = [P.rodPuzzle(1, rng(21)), P.rodPuzzle(1, rng(34))];
  const lab = (sec) => `${sec(3, "금속 조각을 놓을 칸에 ○를 하고 번개 길을 그려요. 집에 붙으면 안 돼요", cells(LQ.map((q) => `<b>금속 조각 ${q.k}개</b>${boardPic(q)}`), "is-lab6"))}${sec(4, "천둥 실험. 소리는 3초에 1 km쯤 가요. 천둥이 들린 때를 보고 번개까지의 거리를 써요", cells([3, 6, 12].map((t) => `<b>${t}초 뒤</b>${stormPic({ t })}${ans("약", "km")}`), "is-lab6s"))}${sec(5, "번개가 칠 때 안전한 곳에 모두 ○를 하고, 하나를 골라 이유를 써요", `${row(["car", "tree", "home", "pool", "bus", "field"].map((k) => [safePic(k), nm(k)]), "is-6")}${lines(4)}`, "is-grow")}<style>.mi-cells.is-lab6 .mi{height:58mm}.mi-cells.is-lab6>div{padding:1.4mm;gap:.6mm}.mi-cells.is-lab6s .mi{height:32mm}.mi-cells.is-lab6s>div{padding:1.4mm;gap:.6mm}</style>`;
  const labKeys = [["3", `왼쪽 ${spots(LQ[0].answer.put)} / 오른쪽 ${spots(LQ[1].answer.put)}. 작은 모형 번개의 규칙이에요.`], ["4", "1 km, 2 km, 4 km"], ["5", "차 안, 건물 안, 버스 안. 차와 버스는 금속 겉면으로, 건물은 피뢰침과 전선으로 전기를 땅에 보내요."]];
  const think = (EVENT, SAME) => [
    [["높은 건물 꼭대기에는 뾰족한 금속 막대인 피뢰침이 있어요. 피뢰침에 떨어진 전기는 어디로 갈까요? 건물이 안전한 이유를 써요.", safePic("home"), 5, "피뢰침이 번개를 먼저 받아요. 전기는 피뢰침에 이어진 굵은 전선을 타고 땅으로 흘러가서, 건물과 사람이 안전해요."],
      ["번개가 칠 때 안전한 곳에 모두 ○를 하고, 이유를 써요.", chips(["버스 안", "큰 나무 아래", "학교 건물 안", "바닷물 속", "천막 안"]), 2, "버스 안, 학교 건물 안. 버스는 금속 겉면으로, 건물은 피뢰침과 전선으로 전기를 땅에 보내요."],
      ["번개가 떨어졌을 때 전기가 가는 길을 화살표로 그려요. 왼쪽은 금속 새장, 오른쪽은 종이 상자예요.", row([[safePic("bird"), "금속 새장"], [safePic("box"), "종이 상자"]]), 0, "금속 새장은 화살표가 새장 살을 타고 양옆으로 내려가 땅으로 가요. 종이 상자는 화살표가 상자를 지나 인형에게 가요."]],
    [[`버스를 타고 가는데 번개가 쳤어요. 기사님이 내리지 말고 앉아 있으라고 했어요. ${EVENT}과 이어서 이유를 써요.`, safePic("bus"), 5, `${SAME}, 버스에 번개가 떨어져도 전기는 금속 겉면을 타고 땅으로 가요. 밖으로 나가면 둘러싼 금속이 없어서 더 위험해요.`],
      ["어떤 친구가 차 안이 안전한 것은 고무바퀴 덕분이라고 했어요. 그렇다면 고무바퀴가 달린 자전거도 안전해야 해요. 친구의 생각에서 잘못된 점을 써요.", safePic("bike"), 5, "번개는 먼 하늘의 공기를 뚫고 올 만큼 세서 얇은 고무로는 막지 못해요. 차가 안전한 것은 금속 껍데기가 몸을 둘러싸기 때문이에요. 자전거는 몸을 둘러싸지 않아서 위험해요."],
      ["번개는 번쩍하자마자 보이는데 천둥은 나중에 들려요. 이유를 쓰고, 이렇게 빛과 소리가 따로 오는 다른 일을 하나 찾아 써요.", stormPic({ t: null }), 5, "빛은 아주 빨라서 바로 보이고, 소리는 1초에 340 m쯤만 가서 늦게 와요. 예: 먼 곳의 불꽃놀이는 불꽃이 먼저 보이고 펑 소리는 나중에 들려요."]],
    [["번쩍한 뒤 천둥이 15초 만에 들렸어요. 20분 뒤에는 9초 만에 들렸어요. 먹구름은 20분 동안 약 몇 km 다가왔고, 같은 빠르기라면 앞으로 몇 분 뒤에 머리 위까지 올까요? 푸는 과정을 써요.", stormPic({ t: 15 }), 5, "15 ÷ 3 = 5 km, 9 ÷ 3 = 3 km라서 20분에 2 km 다가왔어요. 1 km에 10분 걸리니까 남은 3 km는 30분 뒤예요."],
      ["상자의 재료에 따라 안쪽으로 전파가 들어가는지 알아보는 실험을 계획해요. 작은 라디오를 상자에 넣어요. 진짜 번개나 콘센트의 전기로는 절대 실험하지 않아요.", img("pick-cage", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 상자의 재료(종이, 플라스틱, 포일). 같게 할 것: 상자의 크기, 라디오의 소리 크기와 방송, 실험하는 자리. 잴 것: 상자 속 라디오의 소리 크기. 금속 껍데기는 번개뿐 아니라 전파도 안쪽으로 잘 들여보내지 않아요."],
      ["가벼운 플라스틱 재료로 비행기를 만들려고 해요. 벼락을 맞아도 안전하게 하려면 겉면을 어떻게 만들어야 할까요? 그림과 글로 나타내요.", planePic(), 5, "겉면 바로 밑에 얇은 금속 그물을 온몸에 둘러 넣어요. 전기가 그물을 타고 흐르다가 날개 끝과 꼬리로 빠져나가서 안쪽이 안전해요. 그물은 끊긴 곳 없이 이어져야 해요."]]
  ];
  return { gens: { rod, flash, cage }, EV, lab, labKeys, think };
}
