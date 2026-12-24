// 물질 방 8번(얇은 막)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=18";
import { beadPic, cupPic, clockPic, dishPic, actPic, fromPic, wayPic, lockPic } from "./draw.js?v=18";
export function sheets(K) {
  const { key, lines, img, shuffle, opt, pick, int, ans, pair, job, chips, row, fill, pack, cols, stack, cells, bx, st } = K, GA = P.NAMES, ABOUT = (n) => `<p>${n}</p>`, ST = ["물", "젤리"], BN = (b) => P.BATH[b].name, RT = (b) => P.BATH[b].t, FEEL = ["톡 터져요", "쫄깃해요", "속까지 젤리예요"];
  /** 선으로 잇기 */
  const duo = (l, r) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.6mm 9mm;width:100%;font-size:11.5pt;line-height:1.3">${l.map((t, i) => `<span style="display:flex;align-items:center;justify-content:space-between;gap:1.5mm;border:.4mm solid var(--black);border-radius:2mm;padding:1.6mm 2mm">${t}<b>●</b></span><span style="display:flex;align-items:center;gap:2mm;border:.4mm solid var(--black);border-radius:2mm;padding:1.6mm 2mm"><b>●</b>${r[i]}</span>`).join("")}</div>`;
  /** 차례 표: 한 일과 그때 모습(빈칸) */
  const trail = (acts, s = null, h = 9) => `<div style="display:grid;grid-template-columns:repeat(${acts.length},minmax(0,1fr));gap:1.4mm;width:100%;text-align:center;font-size:${acts.length > 4 ? 10 : 11}pt;line-height:1.3">${acts.map((a, i) => `<div style="border:.4mm solid var(--black);border-radius:2mm;padding:1.2mm .6mm;display:grid;gap:1mm;justify-items:center">${actPic(a).replace('class="mi is-act"', `class="mi is-act" style="height:${h}mm"`)}<span>${P.ACTS[a].short}</span>${s ? `<b>${ST[s[i]]}</b>` : `<i style="display:block;width:86%;height:${Math.max(6, h - 1.5)}mm;border:.4mm dashed var(--black);border-radius:1.4mm"></i>`}</div>`).join("")}</div>`;

  /* ── 구슬 건지기 ── */
  const WHY1 = [["칼슘 물에서 구슬을 제때 건져서 맑은 물에 헹구는 이유를 써요", "칼슘 물에 있는 동안 막이 자꾸 두꺼워져요. 건져서 헹구면 멈춰요."], ["막은 왜 방울의 겉에서부터 생길까요?", "알긴산이 칼슘 물과 처음 만나는 곳이 방울의 겉이기 때문이에요."], ["아주 짧게, 10초만 담근 구슬은 건지다가 찢어졌어요. 이유를 써요", "막이 너무 얇아서 주스의 무게를 버티지 못했어요."], ["알긴산을 섞지 않은 망고 즙을 칼슘 물에 떨어뜨리면 어떻게 될까요?", "막을 만들 알긴산이 없어서 물에 퍼져 버려요."], ["진한 칼슘 물에서는 막이 더 빨리 두꺼워져요. 이유를 생각해 써요", "알긴산과 만날 칼슘이 더 많아서 빨리 굳어요."]];
  function bead(r) {
    const whys = shuffle(r, WHY1), list = fill(st.n, (i) => {
      if (st.lv === 0) {
        const m = int(r, 1, 6); if (i % 4 === 0) return [`a${m}`, `보통 칼슘 물에 구슬을 ${m}분 담갔어요. 1분에 1 mm씩 두꺼워지면 막은 몇 mm일까요? 막도 색칠해요`, pair(beadPic({ empty: true }), `${ABOUT("점선 한 칸이 1 mm")}${ans("", "mm")}`), m === 6 ? "6 mm. 가운데까지 모두 색칠해요. 속까지 젤리예요" : `${m} mm. 겉에서부터 ${m}칸을 색칠해요`];
        if (i % 4 === 1) { const g = int(r, 1, 5), s = int(r, 1, 4); return [`b${g}${s}`, `시계가 ${s}분일 때 구슬을 보통 칼슘 물에 넣었어요. 막이 ${g} mm인 구슬을 건지려면 몇 분에 건질까요? 바늘도 그려요`, pair(clockPic(null), `${ABOUT("1분에 1 mm")}<div class="ln">${s} + ${bx()}</div>${ans("", "분")}`), `${s} + ${g} = ${s + g}분`]; }
        if (i % 4 === 2) { const L = shuffle(r, [1, 2, 3, 4, 5]).slice(0, 3), big = r() < 0.5, v = big ? Math.max(...L) : Math.min(...L); return [`c${L}${big}`, `세 구슬을 같은 칼슘 물에 담갔어요. 가장 ${big ? "오래" : "짧게"} 담근 구슬을 골라요`, `${row(L.map((x, j) => [beadPic({ mm: x }), GA[j]]))}${opt(GA.slice(0, 3))}`, `${GA[L.indexOf(v)]}. 막이 가장 ${big ? "두꺼워요" : "얇아요"}.`]; }
        const mm = int(r, 1, 6); return [`d${mm}`, `막이 ${mm} mm인 구슬을 깨물면 어떨까요? 막이 2 mm까지는 톡 터져요`, pair(beadPic({ mm }), cols(FEEL)), P.feel(mm)];
      }
      if (st.lv === 1) {
        const bath = pick(r, ["weak", "strong", "mid"]), g = int(r, 1, 6), t = g / P.BATH[bath].rate; if (i % 4 === 0) { if (t % 1 || t > 12) return null; return [`e${bath}${g}`, `${BN(bath)}은 막이 ${RT(bath)}씩 두꺼워져요. 막이 ${g} mm인 구슬을 건지려면 몇 분 담가야 할까요?`, pair(cupPic({ tone: bath, sub: P.BATH[bath].short, mm: 1 }), `${lines(1)}${ans("", "분")}`), bath === "weak" ? `2 × ${g} = ${t}분` : bath === "strong" ? `${g} ÷ 2 = ${t}분` : `1 × ${g} = ${t}분`]; }
        if (i % 4 === 1) { const m = int(r, 1, 11), v = P.skin(m, bath); if (v % 1 || (v === 6 && m * P.BATH[bath].rate > 6 && r() < 0.6)) return null; const raw = m * P.BATH[bath].rate; return [`f${bath}${m}`, `${BN(bath)}은 막이 ${RT(bath)}씩 두꺼워져요. ${m}분 담그면 어떤 구슬이 될까요? 반지름은 6 mm예요`, pair(beadPic({ empty: true }), `${ans("막", "mm")}${cols(FEEL)}`), `${raw > 6 ? "6 mm를 다 채워서 막은 6 mm" : `${v} mm`}. ${P.feel(v)}`]; }
        if (i % 4 === 2) { const s = int(r, 1, 4), G2 = shuffle(r, [1, 2, 3, 4, 5]).slice(0, 2); return [`g${s}${G2}`, `두 구슬을 ${s}분에 보통 칼슘 물에 넣었어요. 막이 1분에 1 mm씩 두꺼워지면 가와 나를 몇 분에 건질까요?`, `${row(G2.map((x, j) => [clockPic(s), `${GA[j]}, 막 ${x} mm<br>${bx()} 분`]))}`, `가 ${s} + ${G2[0]} = ${s + G2[0]}분, 나 ${s} + ${G2[1]} = ${s + G2[1]}분`]; }
        const w = whys[(i / 4) | 0]; if (!w) return null; return [`w${w[0]}`, w[0], pair(beadPic({ mm: 2 }), lines(4)), w[1]];
      }
      if (i % 3 === 0) { const [a, b] = shuffle(r, ["weak", "mid", "strong"]), g = [int(r, 1, 5), int(r, 1, 5)], s = [int(r, 1, 4), int(r, 1, 4)], t = [P.liftAt(g[0], a, s[0]), P.liftAt(g[1], b, s[1])]; if (t[0] === t[1] || t.some((x) => x % 1 || x > 10)) return null; return [`h${a}${b}${g}${s}`, `가와 나 가운데 무엇을 먼저 건져야 할까요? 건질 시각도 써요`, row([[a, g[0], s[0]], [b, g[1], s[1]]].map(([x, y, z], j) => [cupPic({ tone: x, sub: P.BATH[x].short }).replace("<svg ", '<svg style="height:26mm" '), `<b>${GA[j]}</b>, 막 ${y} mm<br>${RT(x)}<br>${z}분에 넣음<br>${bx()} 분`])), `가 ${t[0]}분, 나 ${t[1]}분. ${t[0] < t[1] ? "가" : "나"}를 먼저 건져요`]; }
      if (i % 3 === 1) { const a = int(r, 1, 3), b = pick(r, [2, 4, 6]), v = a + b / 2; if (v > 6) return null; return [`k${a}${b}`, `구슬을 보통 칼슘 물(1분에 1 mm)에 ${a}분, 이어서 묽은 칼슘 물(2분에 1 mm)에 ${b}분 담갔어요. 막은 몇 mm일까요?`, pair(beadPic({ empty: true }), `<div class="ln">${bx()} + ${bx()}</div>${ans("", "mm")}${opt(FEEL.slice(0, 2))}`), `${a} + ${b / 2} = ${v} mm. ${v < 6 ? P.feel(v) : "속까지 젤리예요"}`]; }
      const k = (i / 3) | 0; if (k % 2) { const w = whys[(k >> 1) % 5]; return [`w${w[0]}`, w[0], pair(beadPic({ mm: 2 }), lines(4)), w[1]]; } const R = pick(r, [3, 4, 5, 8, 10]), b = pick(r, ["weak", "mid", "strong"]), t = R / P.BATH[b].rate; if (t % 1) return null; return [`r${R}${b}`, `반지름이 ${R} mm인 방울을 ${BN(b)}에 담갔어요. 막이 ${RT(b)}씩 안쪽으로 두꺼워지면 몇 분 만에 속까지 젤리가 될까요?`, pair(cupPic({ tone: b, sub: P.BATH[b].short, mm: 3 }), `${lines(2)}${ans("", "분")}`), `막이 ${R} mm가 되면 가운데에 닿아요. ${t}분`];
    });
    return pack({ sub: "막이 얇을 때 건져야 톡 터져요", how: key("알긴산이 칼슘을 만나면 겉에 젤리 막이 생겨요", `<div class="mi-how is-wide">${beadPic({ mm: 1 })}${beadPic({ mm: 3 })}${beadPic({ mm: 6 })}<p>칼슘 물에 오래 두면 <br>막이 <b>안쪽으로</b> 두꺼워져요.<br>막이 <b>2 mm까지</b>면 톡 터져요.<br><small>빠르기와 톡 터지는 두께는 모형 값이에요.</small></p></div>`, "is-one") }, list);
  }

  /* ── 굳는 짝 찾기 ── */
  const M = P.MATS, OX = [["한천은 우뭇가사리라는 바다풀에서 얻어요.", 1, "우뭇가사리를 끓여서 얻어요."], ["굳은 한천은 펄펄 끓여도 녹지 않아요.", 0, "끓이면 다시 녹아요."], ["익은 달걀흰자는 식혀도 다시 물처럼 되지 않아요.", 1, "한번 익으면 돌아오지 않아요."], ["알긴산 물은 냉장고에 넣기만 하면 굳어요.", 0, "칼슘을 만나야 굳어요."], ["젤라틴 젤리는 50도 물에 담그면 녹아요.", 1, "낮은 온도에서도 잘 녹아요."], ["알긴산은 미역에 들어 있어요.", 1, "미역과 다시마에 들어 있어요."], ["알긴산 구슬의 막은 끓이면 다시 물이 돼요.", 0, "칼슘으로 굳은 막은 끓여도 녹지 않아요."], ["한천과 젤라틴은 둘 다 식히면 굳어요.", 1, "둘 다 식으면 굳고, 데우면 녹아요."]];
  const WHY2 = [["더운 여름날 40도인 곳에 두어도 안 녹는 젤리를 만들려면 한천과 젤라틴 가운데 무엇이 좋을까요? 이유도 써요", "한천. 젤라틴은 40도에서도 녹지만, 한천은 아주 뜨거워야 녹기 때문이에요.", "agar"], ["삶은 달걀은 식혀도 날달걀로 돌아가지 않아요. 한천 젤리와 무엇이 다를까요?", "달걀은 뜨거우면 성질이 바뀌어 돌아오지 않고, 한천은 굳고 녹는 것을 되풀이해요.", "egg"], ["불을 쓰지 않고 주스에 막을 만들려면 무엇과 무엇이 있어야 할까요?", "알긴산과 칼슘이 있어야 해요. 둘이 만나면 바로 굳어요.", "alg"], ["딱딱하게 굳은 한천 젤리를 다른 모양 틀에 옮기고 싶어요. 어떻게 할까요?", "어른과 함께 끓여서 녹인 뒤 새 틀에 부어 식혀요.", "agar"], ["젤라틴 젤리는 입안에서 사르르 녹아요. 이유를 써요", "입안의 따뜻한 온도에서도 녹기 때문이에요.", "gela"]];
  const PAIR = [["알긴산 물", "칼슘 물을 만나요"], ["뜨거운 한천 물", "식혀요"], ["달걀흰자", "펄펄 끓여요"], ["굳은 한천 젤리", "끓이면 다시 녹아요"]], FROM = [["알긴산", "미역"], ["한천", "우뭇가사리"], ["젤라틴", "동물의 껍질과 뼈"], ["칼슘 막", "알긴산과 칼슘"]];
  function gel(r) {
    const ox = shuffle(r, OX), whys = shuffle(r, WHY2), list = fill(st.n, (i) => {
      if (st.lv === 0) {
        if (i % 4 === 0) { const mat = pick(r, ["alg", "agar", "egg"]), a = P.RULE[mat].gel[0], L = shuffle(r, ["ca", "cool", "boil"]), v = int(r, 0, 1); return [`a${mat}${v}${L}`, `${v ? "물처럼 흐르는 " : ""}${M[mat].name}${mat === "egg" ? "를" : "을"} 젤리처럼 굳혀요. 무엇을 할까요?`, `${row(L.map((x) => [actPic(x), P.ACTS[x].short]))}${opt(L.map((x) => P.ACTS[x].short))}`, `${P.ACTS[a].short}. ${P.WHY[mat][a]}`]; }
        if (i % 4 === 1) { const q = P.flipQuiz(0, r); return [`f${q.mat}${q.acts}`, `${M[q.mat].name}에 차례대로 했어요. 그때마다 물인지 젤리인지 빈칸에 써요`, trail(q.acts, null, [15, 13, 11][q.acts.length - 3]), q.answer.s.map((x) => ST[x]).join(" → ")]; }
        if (i % 4 === 2) { const j = ox[(i / 4) | 0]; return [`x${j[0]}`, "맞는 말이면 ○, 틀린 말이면 ×를 골라요", pair(/달걀/.test(j[0]) ? fromPic("egg") : /알긴산/.test(j[0]) ? fromPic("alg") : /젤라틴 젤리/.test(j[0]) ? fromPic("gela") : fromPic("agar"), `${ABOUT(j[0])}${opt(["○", "×"])}`), `${j[1] ? "○" : "×"}. ${j[2]}`]; }
        const Z = r() < 0.5 ? PAIR : FROM, I = shuffle(r, [0, 1, 2, 3]).slice(0, 3), R = shuffle(r, I); if (R.join() === I.join()) return null; return [`m${Z[0][0]}${I}`, Z === PAIR ? "일어나는 일에 맞게 선으로 이어요" : "어디에서 얻는지 선으로 이어요", duo(I.map((j) => Z[j][0]), R.map((j) => Z[j][1])), I.map((j) => Z[j].join(" – ")).join(". ")];
      }
      if (st.lv === 1) {
        if (i % 4 === 0) { const q = P.flipQuiz(1, r); return [`f${q.mat}${q.acts}`, `${M[q.mat].name}에 차례대로 했어요. 그때마다 물인지 젤리인지 빈칸에 써요`, trail(q.acts, null, [15, 13, 11][q.acts.length - 3]), q.answer.s.map((x) => ST[x]).join(" → ")]; }
        if (i % 4 === 1) { const g = int(r, 0, 3), [mat, a] = P.GOALS[g].id.split("-"), L = shuffle(r, Object.keys(M)), B = shuffle(r, Object.keys(P.ACTS)); return [`p${g}${L[0]}`, `「${P.GOALS[g].t}」 알맞은 재료와 할 일에 하나씩 ○를 해요`, `${chips(L.map((x) => M[x].name))}${chips(B.map((x) => P.ACTS[x].short))}`, `${M[mat].name}, ${P.ACTS[a].short}. ${P.WHY[mat][a]}`]; }
        if (i % 4 === 2) { const q = P.meltQuiz(r); return [`e${q.list}`, "뜨겁게 데우면 다시 물처럼 녹는 것에 모두 ○를 해요", chips(q.list), q.list.filter(P.meltOf).join(", ")]; }
        const w = whys[(i / 4) | 0]; if (!w) return null; return [`w${w[0]}`, w[0], pair(dishPic(w[2], 1), lines(4)), w[1]];
      }
      if (i % 3 === 0) { const q = P.hiddenQuiz(r); return [`h${q.acts}${q.s}`, "비밀 재료를 시험한 쪽지예요. 어떤 재료일까요?", `${trail(q.acts, q.s, 11)}${opt(Object.values(M).map((x) => x.name))}`, `${M[q.a].name}. ${q.a === "alg" ? "칼슘을 만난 뒤로 계속 젤리예요." : q.a === "egg" ? "끓인 뒤로 계속 젤리예요." : q.a === "agar" ? "식히면 굳고 끓여야 녹아요." : "식히면 굳고 50도에서도 녹아요."}`]; }
      if (i % 3 === 1) { const q = P.flipQuiz(2, r); return [`f${q.mat}${q.acts}`, `${M[q.mat].name}에 다섯 가지를 차례대로 했어요. 그때마다 물인지 젤리인지 빈칸에 써요`, trail(q.acts, null, [15, 13, 11][q.acts.length - 3]), q.answer.s.map((x) => ST[x]).join(" → ")]; }
      const k = (i / 3) | 0; if (k % 2) { const q = P.meltQuiz(r); return [`e${q.list}`, "데우면 다시 물처럼 녹는 것에 모두 ○를 하고, 남은 것은 왜 안 녹는지 써요", `${chips(q.list)}${lines(2)}`, `${q.list.filter(P.meltOf).join(", ")}. 남은 것은 성질이 바뀌어서 돌아오지 않아요.`]; } const w = whys[(k >> 1) % 5]; return [`w${w[0]}`, w[0], pair(dishPic(w[2], 1), lines(4)), w[1]];
    });
    return pack({ sub: "재료마다 굳는 짝이 달라요", how: key("무엇을 만나야 굳는지, 다시 녹는지 살펴봐요", `<div class="mi-how is-wide">${row([[fromPic("alg"), "알긴산 + 칼슘"], [fromPic("agar"), "한천 + 식히기"], [fromPic("egg"), "달걀 + 열"]])}<p>한천과 젤라틴은 데우면 <b>다시 녹아요</b>.<br>달걀과 알긴산 막은 <b>돌아오지 않아요</b>.<br>끓이는 일은 <b>어른과 함께</b> 해요.</p></div>`, "is-one") }, list);
  }

  /* ── 자른 구슬 읽기 ── */
  const WHY3 = [["망고 노른자처럼 큰 방울은 알긴산 물에 넣어 만들어요. 하루가 지나도 속이 주스인 이유를 써요", "막이 바깥으로 자라서, 속에는 굳을 알긴산이 없기 때문이에요.", { mm: 2, way: "out", dash: true }], ["속까지 젤리가 된 구슬은 깨물어도 톡 터지지 않아요. 이유를 써요", "속에 흘러나올 주스가 남아 있지 않기 때문이에요.", { mm: 6 }], ["막 두께가 같은 두 구슬인데 하나는 1분, 하나는 4분 담갔대요. 어떻게 된 일일까요?", "칼슘 물의 진하기가 달랐어요. 진한 물에서는 막이 더 빨리 두꺼워져요.", { mm: 2 }], ["자른 구슬만 보고 막이 안쪽으로 자랐는지 바깥으로 자랐는지 어떻게 알까요?", "처음 방울의 크기와 견주어요. 막이 그 안쪽에 있는지 바깥에 있는지 봐요.", { mm: 2, way: "out", dash: true }], ["구슬을 자를 때 가운데를 지나게 잘라야 막의 두께를 바르게 잴 수 있어요. 이유를 써요", "비스듬한 가장자리를 자르면 막이 실제보다 두꺼워 보이기 때문이에요.", { mm: 3 }]];
  function popbead(r) {
    const whys = shuffle(r, WHY3), list = fill(st.n, (i) => {
      if (st.lv === 0) {
        if (i % 4 === 0) { const mm = int(r, 1, 5), way = r() < 0.6 ? "in" : "out"; if (way === "out" && mm > 2) return null; return [`a${mm}${way}`, "자의 눈금을 읽어요. 연한 막의 두께는 몇 mm일까요?", pair(beadPic({ mm, way, ruler: true }), `${ABOUT("눈금 한 칸이 1 mm")}${ans("", "mm")}`), `${mm} mm`]; }
        if (i % 4 === 1) { const q = P.whichQuiz(r); return [`b${q.answer.w}`, "막이 2 mm까지면 톡 터져요. 톡 터질 구슬을 골라요", `${row(q.list.map((x, j) => [beadPic({ mm: x.mm }), `${GA[j]}, 막 ${x.mm} mm`]))}${opt(GA.slice(0, 3))}`, `${GA[q.a]}. 막이 ${q.list[q.a].mm} mm예요.`]; }
        if (i % 4 === 2) { const q = P.orderQuiz(0, r); return [`c${q.list.map((x) => x.mm)}`, "같은 칼슘 물에 담갔던 구슬이에요. 짧게 담근 것부터 1, 2, 3을 써요", row(q.list.map((x, j) => [beadPic({ mm: x.mm }), `${GA[j]}<br>${bx()}`])), q.answer.order.map((j) => GA[j]).join(" → ")]; }
        const mm = int(r, 1, 2), way = pick(r, ["in", "out"]), L = r() < 0.5 ? ["안쪽", "바깥쪽"] : ["바깥쪽", "안쪽"]; return [`d${mm}${way}${L[0]}`, "점선은 처음 방울의 크기예요. 막은 점선의 어느 쪽에 생겼을까요?", pair(beadPic({ mm, way, dash: true }), opt(L)), way === "in" ? "안쪽" : "바깥쪽"];
      }
      if (st.lv === 1) {
        if (i % 4 === 0) { const q = P.timeQuiz(r), b = q.bead; return [`e${b.mm}${b.bath}`, `${BN(b.bath)}(${RT(b.bath)})에 담갔던 구슬이에요. 막을 재고, 몇 분 담갔는지 구해요`, pair(beadPic({ mm: b.mm, ruler: true }), `${ans("막", "mm")}${ans("", "분")}`), `막 ${b.mm} mm, ${q.answer.m}분`]; }
        if (i % 4 === 1) { const way = pick(r, ["in", "out"]), mm = int(r, 1, 2), L = shuffle(r, ["in", "out"]); return [`f${way}${mm}${L}`, "점선은 처음 방울의 크기예요. 이 구슬은 어느 통에서 만들었을까요?", `${row([[beadPic({ mm, way, dash: true }), "자른 구슬"], ...L.map((w, j) => [wayPic(w), GA[j]])])}${opt(GA.slice(0, 2))}`, `${GA[L.indexOf(way)]}. 막이 점선 ${way === "in" ? "안쪽" : "바깥쪽"}에 있어요.`]; }
        if (i % 4 === 2) { const q = P.orderQuiz(1, r); return [`g${q.list.map((x) => x.mm)}`, "같은 칼슘 물에 담갔던 구슬이에요. 오래 담근 것부터 1, 2, 3, 4를 써요", row(q.list.map((x, j) => [beadPic({ mm: x.mm }), `${GA[j]}<br>${bx()}`]), "is-4"), [...q.answer.order].reverse().map((j) => GA[j]).join(" → ")]; }
        const w = whys[(i / 4) | 0]; if (!w) return null; return [`w${w[0]}`, w[0], pair(beadPic(w[2]), lines(4)), w[1]];
      }
      if (i % 3 === 0) { const q = P.recordQuiz(r), b = q.bead; return [`h${P.textOf(b)}${q.a}`, `묽은 물은 2분에 1 mm, 보통 물과 알긴산 물은 1분에 1 mm, 진한 물은 1분에 2 mm예요. 이 구슬의 쪽지를 골라요`, pair(beadPic({ mm: b.mm, way: b.way, ruler: true, dash: true }), stack(q.list.map((x) => P.textOf(x)))), `${P.textOf(b)}. 막이 ${b.way === "in" ? "안쪽" : "바깥쪽"}으로 ${b.mm} mm예요.`]; }
      if (i % 3 === 1) { const q = P.leftQuiz(r); return [`k${q.answer.l}`, "반지름 6 mm 방울이에요. 속에 주스가 남아 있는 것에 모두 ○를 해요", `<p style="font-size:10.5pt;margin:0">묽은 물 2분에 1 mm, 보통 물 1분에 1 mm, 진한 물 1분에 2 mm</p>${chips(q.list.map((x) => P.textOf(x))).replace('class="gv-chips"', 'class="gv-chips" style="font-size:11pt;gap:1.8mm"')}`, q.list.filter(P.juice).map((x) => P.textOf(x)).join(", ")]; }
      const k = (i / 3) | 0; if (k % 2) { const q = P.orderQuiz(2, r); return [`o${q.list.map((x) => x.mm + x.bath)}`, "칼슘 물의 진하기가 달라요. 담근 시간이 짧은 것부터 1, 2, 3, 4를 써요", row(q.list.map((x, j) => [beadPic({ mm: x.mm }), `${GA[j]}, ${x.mm} mm<br>${RT(x.bath)}<br>${bx()}`]), "is-4"), `${q.answer.order.map((j) => GA[j]).join(" → ")}. ${q.list.map((x, j) => `${GA[j]} ${x.t}분`).join(", ")}`]; } const w = whys[(k >> 1) % 5]; return [`w${w[0]}`, w[0], pair(beadPic(w[2]), lines(4)), w[1]];
    });
    return pack({ sub: "잘린 면을 보면 만든 방법이 보여요", how: key("막의 두께와 막이 있는 자리를 봐요", `<div class="mi-how is-wide">${beadPic({ mm: 2, ruler: true })}${beadPic({ mm: 2, way: "out", dash: true })}<p>진한 주황은 <b>주스</b>, 연한 띠는 <b>젤리 막</b>이에요.<br>막이 <b>점선 안쪽</b>이면 칼슘 물에 넣은 것,<br>막이 <b>점선 바깥</b>이면 알긴산 물에 넣은 것이에요.</p></div>`, "is-one") }, list);
  }

  const EV = {
    book18: { room: "photo-book18", caption: "하양과 분홍으로 반짝이는 디저트 가게예요. 달걀프라이의 노른자를 콕 찌르자 새콤달콤한 망고 즙이 흘러나왔어요.", marks: [[33.6, 50], [80, 60], [16.5, 61], [92.6, 61]], clues: [["photo-book18-1", "터진 노른자", "얇은 껍질이 찢어지고 주황색 즙이 흘렀어요."], ["photo-book18-2", "커다란 물통", "바다풀 가루를 녹인 물에 노른자가 들어 있어요."], ["photo-book18-3", "요리 재료", "망고와 요구르트가 있어요. 달걀은 없대요."], ["photo-book18-4", "가루통 두 개", "미역과 우뭇가사리에서 얻은 가루예요."]], look: "예: 노른자가 속까지 굳지 않고, 겉에만 얇은 껍질이 있어요.",
      guessAsk: "망고 즙이 동그란 노른자 모양이 된 비밀은 무엇일까요? 먼저 예상해요", guess: ["망고 맛 사탕", "겉의 얇은 막", "담가 둔 달걀"], cut: "cut-book18", cuts: ["달걀프라이처럼 생겼지만", "칼슘을 섞은 망고 즙을", "칼슘과 알긴산이 만나면", "숟가락으로 콕 찌르면"], cutKey: ["망고와 요구르트로 만들었어요.", "알긴산을 녹인 물에 살며시 떠 넣어요.", "겉에 얇은 젤리 막이 생겨요.", "막이 찢어지고 망고 즙이 흘러나와요."],
      who: "망고 즙이 어떻게 동그란 노른자가 됐을까요? 알긴산, 칼슘, 막을 모두 넣어서 써요", fix: "다른 재료로 만들고 싶은 신기한 디저트를 그리고 재료를 써요", tag: "먹는 재료만, 어른과 함께!", whoKey: "예: 칼슘을 섞은 망고 즙을 알긴산을 녹인 물에 넣었어요. 둘이 만나는 겉에만 얇은 젤리 막이 생겨서, 속은 망고 즙인 동그란 노른자가 됐어요.", fixKey: "예: 간장 구슬을 얹은 두부, 딸기 즙 노른자를 올린 우유 젤리를 그려요. 우유 알레르기가 있는 친구를 위해 재료를 적어요.", event: "망고 노른자 사건", same: "망고 노른자의 겉이 칼슘을 만나 굳은 것처럼" },
    story18: { room: "photo-story18", caption: "쇼핑몰의 톡톡 주스 가게예요. 빨대로 빨아들인 작은 알갱이를 깨물자, 입안에 주스가 톡 터졌어요.", marks: [[39.5, 77], [59.5, 62.5], [95.5, 53], [72.6, 62.5]], clues: [["photo-story18-1", "주스 컵", "컵 속에 동글동글한 알갱이가 가득해요."], ["photo-story18-2", "물통과 시계", "1분 뒤에 꼭 건지라고 적혀 있어요."], ["photo-story18-3", "잘라 본 모형", "겉은 얇은 막, 속은 찰랑찰랑한 주스예요."], ["photo-story18-4", "오래 담근 알갱이", "속까지 똑같은 색이에요. 쫄깃하대요."]], look: "예: 톡 터지는 알갱이는 막이 얇고, 오래 담근 것은 속까지 똑같아요.",
      guessAsk: "주스 알갱이가 톡 터지는 비밀은 무엇일까요? 먼저 예상해요", guess: ["가득 찬 공기", "꽁꽁 언 주스", "감싸는 얇은 막"], cut: "cut-story18", cuts: ["컵 속 알갱이를", "칼슘 물에 1분쯤 담그면", "칼슘 물에 오래 두면", "막이 얇은 알갱이를 깨물면"], cutKey: ["빨대로 쏙 빨아들였어요.", "겉에 얇은 막이 생겨요.", "속까지 젤리가 돼요.", "막이 찢어지고 주스가 톡 터져요."],
      who: "알갱이가 왜 톡 터졌을까요? 알긴산, 칼슘, 시간을 모두 넣어서 써요", fix: "톡톡 주스 가게의 새 메뉴를 그리고, 몇 분 담글지 써요", tag: "막이 얇을 때 얼른 건져요!", whoKey: "예: 알긴산을 섞은 주스를 칼슘 물에 떨어뜨리면 겉에 막이 생겨요. 짧은 시간만 담갔다가 건져서 막이 얇고 속은 주스예요. 그래서 깨물면 톡 터져요.", fixKey: "예: 포도 주스 알갱이를 넣은 우유. 보통 칼슘 물에 1분 담갔다가 건져서 맑은 물에 헹궈요.", event: "톡 터지는 알갱이 사건", same: "주스 알갱이의 겉이 칼슘을 만나 굳은 것처럼" }
  };
  const lab = (sec) => `${sec(3, "담그기 실험. 보통 칼슘 물은 막이 1분에 1 mm씩 두꺼워져요. 막을 색칠하고 어떻게 될지 골라요(모형 값)", cells([1, 4, 6].map((m) => `<b>${m}분</b>${beadPic({ empty: true })}${ans("막", "mm")}${opt(["톡", "쫄깃", "젤리"])}`)))}${sec(4, "뒤집기 실험. 차례대로 했을 때 물인지 젤리인지 써요", `<div style="display:grid;gap:1.8mm">${[["agar", ["cool", "warm", "boil", "cool"]], ["egg", ["warm", "boil", "cool", "boil"]], ["alg", ["cool", "ca", "boil", "cool"]]].map(([m, a]) => `<div style="display:grid;grid-template-columns:27mm 17mm minmax(0,1fr);align-items:center;gap:2mm"><b style="font:400 13pt/1.2 var(--sign)">${M[m].name}</b>${fromPic(m).replace('class="mi is-food"', 'class="mi is-food" style="height:12mm"')}${trail(a, null, 6.5)}</div>`).join("")}</div>`)}${sec(5, "자른 구슬 실험. 점선은 처음 방울이에요. 어느 통에서 만들었는지 쓰고, 이유를 써요", `${row([[beadPic({ mm: 2, dash: true }), `가<br>${bx("w")} 물 통`], [beadPic({ mm: 2, way: "out", dash: true }), `나<br>${bx("w")} 물 통`], [wayPic("in"), "알긴산 섞은 망고를<br>칼슘 물에"], [wayPic("out"), "칼슘 섞은 망고를<br>알긴산 물에"]], "is-6")}${lines(2)}`, "is-grow")}`;
  const labKeys = [["3", "1분 1 mm 톡, 4분 4 mm 쫄깃, 6분 6 mm 속까지 젤리."], ["4", "한천 물: 젤리, 젤리, 물, 젤리. 달걀흰자: 물, 젤리, 젤리, 젤리. 알긴산 물: 물, 젤리, 젤리, 젤리."], ["5", "가 칼슘 물 통, 나 알긴산 물 통. 알긴산이 있는 쪽이 굳으므로, 막이 점선 안쪽이면 망고 속에, 바깥쪽이면 물통에 알긴산이 있었어요."]];
  const think = (EVENT, SAME) => [
    [["세 구슬을 깨물었어요. 어느 구슬이 톡 터질까요? 이유도 써요.", row([[beadPic({ mm: 6 }), "가"], [beadPic({ mm: 1 }), "나"], [beadPic({ mm: 4 }), "다"]]), 3, "나. 막이 가장 얇아서 쉽게 찢어지고, 속에 주스가 많이 들어 있어요."],
      ["식히면 굳고 데우면 녹는 것에 모두 ○를 하고, 나머지는 무엇이 다른지 써요.", chips(["한천 젤리", "삶은 달걀", "초콜릿", "버터", "구운 빵"]), 2, "한천 젤리, 초콜릿, 버터. 삶은 달걀과 구운 빵은 성질이 바뀌어서 다시 돌아오지 않아요."],
      ["왼쪽은 칼슘 물에 1분 담근 구슬이에요. 오른쪽에 3분 담근 구슬의 막을 색칠해서 나타내요. 점선 한 칸이 1 mm예요.", row([[beadPic({ mm: 1 }), "1분"], [beadPic({ empty: true }), "3분"]]), 0, "겉에서부터 세 칸을 연한 색으로, 가운데를 진한 색으로 칠해요."]],
    [[`${EVENT}을 떠올리며, 간장으로 동그란 간장 구슬을 만드는 방법을 차례대로 써요.`, wayPic("in"), 5, `간장에 알긴산을 섞고, 칼슘을 녹인 물에 방울방울 떨어뜨려요. ${SAME}, 간장 방울의 겉에 막이 생겨요. 막이 얇을 때 건져서 맑은 물에 헹궈요.`],
      ["지름이 큰 방울과 작은 방울을 같은 칼슘 물에 함께 넣었어요. 어느 것이 먼저 속까지 젤리가 될까요? 이유도 써요.", cupPic({ mm: 2 }), 5, "작은 방울. 막이 두꺼워지는 빠르기는 같지만, 작은 방울은 겉에서 가운데까지의 거리가 짧아요."],
      ["한천 젤리를 더운 여름 소풍에 가져가도 될지 생각해요. 바깥은 35도예요. 젤라틴 젤리와 견주어 써요.", dishPic("agar", 1), 5, "한천 젤리는 아주 뜨겁게 끓여야 녹아서 35도에서도 모양이 그대로예요. 젤라틴 젤리는 그 온도에서 흐물흐물 녹기 시작해요."]],
    [["망고 즙에 알긴산을 섞어 칼슘 물에 넣는 방법과, 칼슘을 섞어 알긴산 물에 넣는 방법이 있어요. 며칠 두고 팔 구슬에는 어느 쪽이 좋을까요?", row([[wayPic("in"), "가"], [wayPic("out"), "나"]]), 4, "나. 막이 바깥으로 생기고 속에는 알긴산이 없어서, 시간이 지나도 속은 주스 그대로예요. 가는 남은 칼슘 때문에 막이 안쪽으로 더 두꺼워질 수 있어요."],
      ["칼슘 물의 진하기와 막의 두께가 어떤 관계인지 알아보려고 해요. 먹는 재료로 어른과 함께 할 실험을 계획해요.", img("pick-bead", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 칼슘 물의 진하기. 같게 할 것: 방울의 크기, 주스에 섞은 알긴산의 양, 담그는 시간, 물의 온도. 잴 것: 반으로 자른 구슬의 막 두께."],
      ["알긴산과 칼슘으로 만든 얇은 막은 먹을 수 있어요. 이 막으로 쓰레기를 줄이는 물건을 생각해 그리거나 쓰고, 좋은 점을 설명해요.", beadPic({ mm: 1 }), 5, "예: 물을 감싼 물방울 모양 물주머니. 플라스틱병 대신 막까지 함께 먹을 수 있어서 쓰레기가 남지 않아요."]]
  ];
  void job; void lockPic;
  return { gens: { bead, gel, popbead }, EV, lab, labKeys, think };
}
