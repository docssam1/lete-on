// 물질 방 4번(타는 데 필요한 산소)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=33";
import { thermo } from "../svg.js?v=33";
import { jarPic, airPic, coalPic, candleFan, partPic, wayPic, triPic, lockPic, boxPic, timePic } from "./draw.js?v=33";
export function sheets(K) {
  const { key, lines, img, shuffle, opt, pick, int, ans, pair, job, chips, row, fill, pack, cols, long, stack, cells, bx, st } = K, W = P.METHODS, B = P.THREE3, KIND = Object.keys(B), BN = Object.values(B), GA = ["가", "나"], hot = (t = null) => thermo(t, { lo: 0, hi: 1000, step: 200, w: 78 });
  /* ── 유리병 촛불 ── */
  const EX = [2, 3, 4, 5].flatMap((n) => [1, 2, 3, 4, 5, 6].map((L) => ({ n, L, t: P.burn(L, n) }))).filter((q) => q.t % 1 === 0);
  function jar(r) {
    const list = fill(st.n, (i) => {
      const L = int(r, 1, 6), t = P.burn(L), q = pick(r, EX);
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${L}`, `촛불 하나에 ${L} L 병을 씌웠어요. 타는 시간만큼 색칠하고 몇 초인지 써요`, pair(jarPic({ L, tag: `${L} L` }), `<p>1 L마다 10초</p>${timePic()}${ans("", "초")}`), `10 × ${L} = ${t}초`];
        if (i % 4 === 1) { const M = int(r, 1, 6); if (M === L) return null; return [`b${L}${M}`, "초를 하나씩 켜고 한꺼번에 병을 씌웠어요. 어느 쪽이 먼저 꺼질까요?", `${row([[jarPic({ L }), `가, ${L} L`], [jarPic({ L: M }), `나, ${M} L`]])}${opt(GA)}`, `${L < M ? "가" : "나"}. 병이 작아서 산소가 적어요.`]; }
        if (i % 4 === 2) return [`c${L}`, `촛불 하나가 ${t}초 동안 타고 꺼졌어요. 몇 L 병을 씌웠을까요?`, pair(jarPic({ L: 3, k: 0 }), `<p>1 L마다 10초</p>${timePic(t)}${ans("병", "L")}`), `${t} ÷ 10 = ${L} L`];
        if (q.n > 3) return null; return [`d${q.L}${q.n}`, `${q.L} L 병에 초 ${q.n}개를 켰어요. 몇 초 동안 탈까요?`, pair(jarPic({ L: q.L, n: q.n }), `<p>초 하나면 ${10 * q.L}초</p><div class="ln">${10 * q.L} ÷ ${bx()}</div>${ans("", "초")}`), `${10 * q.L} ÷ ${q.n} = ${q.t}초`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`d${q.L}${q.n}`, `${q.L} L 병에 초 ${q.n}개를 켰어요. 몇 초 동안 탈까요?`, pair(jarPic({ L: q.L, n: q.n }), `<p>초 하나가 1 L에 10초</p>${lines(1)}${ans("", "초")}`), `10 × ${q.L} ÷ ${q.n} = ${q.t}초`];
        if (i % 3 === 1) return [`e${q.L}${q.n}`, `초 ${q.n}개를 켜고 병을 씌웠더니 ${q.t}초 동안 탔어요. 병은 몇 L일까요?`, pair(jarPic({ L: 4, n: q.n, k: 0 }), `<p>초 하나라면 ${bx()}초</p>${lines(1)}${ans("병", "L")}`), `${q.t} × ${q.n} ÷ 10 = ${q.L} L`];
        const A = Array.from({ length: 3 }, () => pick(r, EX)), T = A.map((x) => x.t); if (new Set(T).size < 3 || Math.max(...A.map((x) => x.n)) > 4) return null; const o = [0, 1, 2].sort((a, b) => T[a] - T[b]); return [`o${A.map((x) => `${x.L}${x.n}`)}`, "먼저 꺼지는 것부터 차례대로 써요", `${row(A.map((x, j) => [jarPic({ L: x.L, n: x.n }), `${P.NAMES[j]}, ${x.L} L<br>초 ${x.n}개`]), "is-4")}<div class="ln">${bx()} → ${bx()} → ${bx()}</div>`, o.map((j) => `${P.NAMES[j]} ${T[j]}초`).join(", ")];
      }
      if (i % 3 === 0) { const s = pick(r, P.SMALL); return [`s${s.n}${s.goal}`, `초 ${s.n}개를 ${s.goal}초 이상 태우려고 해요. 1 L, 2 L처럼 1 L씩 커지는 병 가운데 가장 작은 병은 몇 L일까요?`, pair(jarPic({ L: 4, n: s.n }), `${lines(2)}${ans("병", "L")}`), `초 하나라면 ${s.goal * s.n}초예요. ${s.goal * s.n} ÷ 10 = ${s.goal * s.n / 10}이라 ${s.L} L`]; }
      if (i % 3 === 1) { const s = pick(r, P.MANY); return [`m${s.L}${s.goal}`, `${s.L} L 병이에요. ${s.goal}초 이상 타게 하려면 초를 가장 많이 몇 개까지 켤 수 있을까요?`, pair(jarPic({ L: s.L, n: 2 }), `${lines(2)}${ans("초", "개")}`), `초 ${s.n}개면 ${Math.round(P.burn(s.L, s.n) * 10) / 10}초, ${s.n + 1}개면 ${Math.round(P.burn(s.L, s.n + 1) * 10) / 10}초. ${s.n}개까지`]; }
      const V = int(r, 1, 15) * 200; return [`v${V}`, `병 속에 공기 ${V} mL가 있어요. 100칸 가운데 산소 21칸이 16칸으로 줄었을 때 촛불이 꺼졌어요. 줄어든 산소는 몇 mL일까요?`, pair(airPic(16), `<div class="ln">줄어든 칸 ${bx()}칸</div>${lines(1)}${ans("", "mL")}`), `21 − 16 = 5칸. ${V} ÷ 100 × 5 = ${V / 20} mL`];
    });
    return pack({ sub: "병 속에서는 몇 초나 탈까요", how: key("산소가 모자라면 촛불이 꺼져요", `<div class="mi-how">${jarPic({ L: 2 })}${airPic(16)}<p>초 하나는 병 <b>1 L</b>마다 <b>10초</b>쯤 타요(모형 값).<br>초가 2개면 산소를 나누어 써서 절반만 타요.<br>산소가 다 없어진 것이 아니라 <b>16칸쯤</b> 남아요.</p></div>`, "is-one") }, list);
  }
  /* ── 부채질로 살리기 ── */
  const SAY = [["숯불에 부채질을 해요.", 0, "새 산소가 많이 와서 숯이 더 뜨거워져요."], ["촛불을 입으로 훅 불어요.", 1, "초에서 나온 기체와 열이 날아가요."], ["숯불 화로의 공기구멍을 활짝 열어요.", 0, "구멍으로 산소가 들어와요."], ["숯불 화로에 뚜껑을 꼭 덮어요.", 1, "새 산소가 못 들어와요."], ["아궁이의 장작불에 바람을 솔솔 넣어요.", 0, "장작이 산소를 더 많이 만나요."], ["케이크 초에 부채질을 세게 해요.", 1, "초에서 나온 기체와 열이 바람에 날아가요."]], DO = ["더 잘 타요", "꺼져요"];
  const WHY = [["숯불은 부채질에 살아나는데 촛불은 꺼져요. 이유를 써요", "숯은 덩어리째 타서 바람에 안 날아가고 산소를 더 얻어요. 촛불은 초에서 나온 기체와 열이 날아가서 꺼져요."], ["재가 두껍게 덮인 숯이 점점 어두워져요. 이유를 써요", "재가 덮여서 산소를 만나기 어려워요."], ["부채질을 하면 재가 날아가요. 숯에 어떤 도움이 될까요?", "숯의 겉이 드러나서 산소를 더 잘 만나요."], ["숯을 하나도 더 넣지 않았는데 부채질로 불이 커졌어요. 이유를 써요", "남아 있던 숯이 산소를 많이 만나서 더 빨리 타기 때문이에요."]];
  function fan(r) {
    const says = shuffle(r, SAY), whys = shuffle(r, WHY), list = fill(st.n, (i) => {
      const T0 = pick(r, [300, 350, 400, 450]), up = st.lv ? pick(r, [40, 50, 60, 70]) : 50, s = int(r, 2, 9), T = P.hot(T0, up, s); if (T > 950) return null;
      const after = () => [`a${T0}${up}${s}`, `${T0}도인 숯불에 ${s}초 동안 부채질을 했어요. 1초에 ${up}도씩 오르면 몇 도가 될까요?${st.lv ? "" : " 온도계도 색칠해요"}`, pair(st.lv ? coalPic(T, { fan: true }) : hot(), `<div class="ln">${T0} + ${up} × ${bx()}</div>${ans("", "도")}`), `${T0} + ${up} × ${s} = ${T}도`], secs = () => [`b${T0}${up}${s}`, `${T0}도인 숯불을 ${T}도까지 올리려고 해요. 부채질 1초에 ${up}도씩 오르면 몇 초 부쳐야 할까요?`, pair(coalPic(T0, { tag: `${T0}도` }), `<div class="ln">올릴 온도 ${bx()}도</div>${st.lv ? lines(1) : ""}${ans("", "초")}`), `${T} − ${T0} = ${T - T0}. ${T - T0} ÷ ${up} = ${s}초`];
      if (st.lv === 0) { if (i % 4 === 0) return after(); if (i % 4 === 2) return secs(); if (i % 4 === 1) { const a = pick(r, [300, 560, 850]), b = pick(r, [300, 560, 850]); if (a === b) return null; return [`c${a}${b}`, "숯의 빛깔을 보고, 더 뜨거운 숯불을 골라요", `${row([[coalPic(a), "가"], [coalPic(b), "나"]])}${opt(GA)}`, `${a > b ? "가" : "나"}. 뜨거울수록 밝게 빛나요.`]; } const j = says[(i / 4) | 0]; return [`s${j[0]}`, "불은 어떻게 될까요? 맞는 말에 ○를 해요", `${job(j[0])}${pair(/초/.test(j[0]) ? jarPic({ L: null, n: /케이크/.test(j[0]) ? 4 : 1 }) : coalPic(/뚜껑/.test(j[0]) ? 700 : 450), cols(DO))}`, `${DO[j[1]]}. ${j[2]}`]; }
      if (st.lv === 1) { if (i % 3 === 0) return after(); if (i % 3 === 1) return secs(); const d = pick(r, [10, 20, 30]), w = int(r, 3, 9), t = pick(r, [600, 650, 700, 750, 800]); return [`e${t}${d}${w}`, `${t}도인 숯불을 가만히 두면 1초에 ${d}도씩 식어요. ${w}초 뒤에는 몇 도일까요?`, pair(coalPic(t, { tag: `${t}도` }), `<div class="ln">식은 온도 ${bx()}도</div>${lines(1)}${ans("", "도")}`), `${t} − ${d} × ${w} = ${t - d * w}도`]; }
      if (i % 3 === 0) { const q = P.fanPuzzle(2, r); return [`g${q.T0}${q.goal}${q.down}${q.wait}`, `${q.T0}도인 숯불이 부채질 1초에 50도씩 오르고, 멈추면 1초에 ${q.down}도씩 식어요. 멈춘 지 ${q.wait}초 뒤에 ${q.goal}도가 되려면 몇 도에서 멈출까요? 부채질은 몇 초일까요?`, `${lines(2)}<div class="ln">${bx()} 도 &nbsp; ${bx()} 초</div>`, `${q.goal} + ${q.down} × ${q.wait} = ${q.stop}도. (${q.stop} − ${q.T0}) ÷ 50 = ${Math.round(q.answer.s * 10) / 10}초`]; }
      if (i % 3 === 1) { const a = int(r, 2, 3), b = int(r, 1, 3), d = pick(r, [10, 20, 30]), n = int(r, 2, 3), e = T0 + n * (50 * a - d * b); if (e > 900) return null; return [`h${T0}${a}${b}${d}${n}`, `${T0}도인 숯불에 ${a}초 부채질하고 ${b}초 쉬기를 ${n}번 했어요. 부채질하면 1초에 50도 오르고, 쉬면 1초에 ${d}도 식어요. 지금 몇 도일까요?`, pair(coalPic(e, { fan: true }), `<div class="ln">한 번에 ${bx()}도 올라요</div>${lines(1)}${ans("", "도")}`), `50 × ${a} − ${d} × ${b} = ${50 * a - d * b}. ${T0} + ${50 * a - d * b} × ${n} = ${e}도`]; }
      const k = (i / 3) | 0; if (k % 2 && says[k >> 1]) { const j = says[k >> 1]; return [`s${j[0]}`, "불은 어떻게 될까요? 이유도 써요", `${job(j[0])}${long(DO)}${lines(2)}`, `${DO[j[1]]}. ${j[2]}`]; } const w = whys[(k >> 1) % 4]; return [`w${w[0]}`, w[0], pair(/촛불/.test(w[0]) ? candleFan() : coalPic(/재/.test(w[0]) ? 300 : 800), lines(4)), w[1]];
    });
    return pack({ sub: "부채질은 새 산소를 보내요", how: key("산소가 많이 오면 숯이 더 뜨거워져요", `<div class="mi-how is-wide">${coalPic(300)}${coalPic(800, { fan: true })}<p>부채질 1초에 <b>50도</b>씩 올라요(모형 값).<br>300도에서 6초면 <span class="nw">50 × 6 = 300도</span> 올라<br><b>600도</b>가 돼요. 숯은 뜨거울수록 밝아요.</p></div>`, "is-one") }, list);
  }
  /* ── 불이 꺼진 이유 ── */
  const PUT = { 모닥불: { fuel: "타지 않은 장작을 빼내요.", air: "모래나 흙으로 덮어요.", heat: "물을 부어 차갑게 해요." }, 촛불: { fuel: "핀셋으로 심지를 꼭 집어요.", air: "유리병을 씌워요.", heat: "분무기로 물을 뿌려요." }, 숯불: { fuel: "타지 않은 숯을 집게로 덜어 내요.", air: "화로의 공기구멍과 뚜껑을 닫아요.", heat: "물을 부어 차갑게 해요." } }, OBJ = { fuel: "탈 것을 없애는", air: "산소를 막는", heat: "온도를 낮추는" }, PIC = { 모닥불: "logs", 촛불: "wick" };
  function three(r) {
    const all = Object.keys(W), says = shuffle(r, P.SAYS), fixes = shuffle(r, P.FIXES), list = fill(st.n, (i) => {
      const k = pick(r, all), w = W[k], c = pick(r, KIND);
      if (st.lv === 0) { if (i % 3 === 0) return [`w${k}`, `${w.did}. 무엇이 없어져서 꺼졌을까요?`, pair(wayPic(k), `<p><b>${w.name}</b></p>${cols(BN)}`), `${B[w.by]}. ${w.why}`]; if (i % 3 === 1) { const j = says[(i / 3) | 0]; if (!j) return null; return [`s${j.t}`, "무엇이 모자랄까요? 맞는 것에 ○를 해요", `${job(`${j.t}.`)}${row(KIND.map((x) => [partPic(x), B[x]]))}`, `${B[j.a]}. ${j.why}`]; } const L = shuffle(r, KIND).map((x) => pick(r, all.filter((y) => W[y].by === x))), a = L.find((x) => W[x].by === c); return [`p${c}${L}`, `${OBJ[c]} 방법에 ○를 해요`, row(L.map((x) => [wayPic(x), W[x].name])), `${W[a].name}. ${W[a].why}`]; }
      if (st.lv === 1) { if (i % 3 === 0) { const L = shuffle(r, all).slice(0, 4), a = L.filter((x) => W[x].by === c); if (!a.length || a.length > 3) return null; return [`m${c}${[...L].sort()}`, `${OBJ[c]} 방법에 모두 ○를 해요`, row(L.map((x) => [wayPic(x), W[x].name]), "is-4"), a.map((x) => W[x].name).join(", ")]; } if (i % 3 === 1) return [`w${k}`, `${w.did}. 무엇이 없어져서 꺼졌을까요? 이유도 써요`, pair(wayPic(k), `${stack(BN)}${lines(2)}`), `${B[w.by]}. ${w.why}`]; const j = says[(i / 3) | 0]; if (!j) return null; return [`s${j.t}`, "무엇이 모자랄까요? 이유도 써요", `${job(`${j.t}.`)}${long(BN)}${lines(2)}`, `${B[j.a]}. ${j.why}`]; }
      if (i % 3 === 0) { const j = fixes[(i / 3) | 0]; if (!j) return null; return [`x${j.t}`, `${j.t}. 어떻게 하면 잘 탈까요? 이유도 써요`, pair(triPic("?"), lines(4)), `예: ${j.a}. ${j.why}`]; } if (i % 3 === 1) { const n = pick(r, Object.keys(PUT)); return [`q${n}${c}`, `${OBJ[c]} 방법으로 ${n}을 끄려고 해요. 어떻게 할지 쓰고 이유도 써요`, pair(PIC[n] ? wayPic(PIC[n]) : coalPic(700), lines(4)), `예: ${PUT[n][c]} 셋 가운데 ${B[c]}${c === "air" ? "가" : c === "heat" ? "가" : "이"} 없어져서 꺼져요.`]; }
      const j = says[(i / 3) | 0]; if (!j) return null; return [`s${j.t}`, "무엇이 모자랄까요? 이유를 써요", `${job(`${j.t}.`)}${long(BN)}${lines(2)}`, `${B[j.a]}. ${j.why}`];
    });
    return pack({ sub: "셋 가운데 하나만 없어도 꺼져요", how: key("탈 것, 산소, 높은 온도가 모두 있어야 타요", `<div class="mi-how">${triPic()}${triPic("air")}<p>셋이 <b>모두</b> 있어야 불이 타요.<br>하나만 없애면 불이 꺼져요.<br>뚜껑을 덮으면 <b>산소</b>가 막혀요.</p></div>`, "is-one") }, list);
  }
  const EV = {
    book14: { room: "photo-book14", caption: "안전 체험관의 모형 상자예요. 꺼져 가던 불이, 문을 열자마자 확 커졌어요.", marks: [[54, 40], [67, 45], [61, 15], [36, 67]], clues: [["photo-book14-1", "커진 불", "문이 열린 쪽으로 불길이 뻗어 나왔어요."], ["photo-book14-2", "상자의 문", "틈이 없게 둘레에 고무 띠를 둘렀어요."], ["photo-book14-3", "벽의 화면", "닫고 5분은 작은 불, 열고 1초는 큰 불이에요."], ["photo-book14-4", "문을 열기 전", "나무토막은 많이 남았는데 불꽃이 작고 연기가 차 있어요."]], look: "예: 나무토막은 그대로인데 문을 연 뒤에만 불이 커졌어요.",
      guessAsk: "불이 갑자기 커진 이유는 무엇일까요? 먼저 예상해요", guess: ["전등 빛", "문짝", "새 산소"], cut: "cut-book14", cuts: ["닫힌 상자 속에서 불이 타면서", "산소가 모자라지면", "그동안 상자 속에는", "문을 열면"], cutKey: ["산소를 써요.", "불꽃이 작아지고 연기가 나요.", "탈 수 있는 뜨거운 기체가 쌓여요.", "산소가 한꺼번에 들어와 확 타올라요."],
      who: "문을 열었을 때 불이 왜 커졌을까요? 산소, 기체, 문을 모두 넣어서 써요", fix: "불이 났을 때 지킬 일을 알리는 그림을 그려요", tag: "함부로 문을 열지 않아요!", whoKey: "예: 문이 닫힌 상자 속에서는 산소가 모자라 불꽃이 작아지고, 탈 수 있는 뜨거운 기체가 쌓여 있었어요. 문을 열자 새 산소가 들어와서 기체가 확 타올랐어요.", fixKey: "예: 뜨거운 문손잡이를 잡지 않는 그림, 몸을 낮추고 다른 길로 피하는 그림, 밖에서 119에 알리는 그림을 그려요.", event: "상자 속 불이 커진 사건", same: "문으로 산소가 들어와서 불이 살아난 것처럼" },
    story14: { room: "photo-story14", caption: "단풍 든 캠핑장이에요. 똑같이 까맣게 식어 가던 두 화로 가운데, 부채질을 한 쪽만 숯불이 살아났어요.", marks: [[42, 70], [59, 33], [21, 69], [81, 57]], clues: [["photo-story14-1", "살아난 숯불", "숯이 빨갛게 빛나고 불꽃도 올라와요."], ["photo-story14-2", "커다란 부채", "화로 쪽으로 쉬지 않고 바람을 보내요."], ["photo-story14-3", "그대로 둔 화로", "숯이 까맣고 하얀 재가 덮여 있어요."], ["photo-story14-4", "숯 봉지", "아직 뜯지 않았어요. 숯은 더 넣지 않았어요."]], look: "예: 숯은 더 넣지 않았고, 부채질을 한 화로만 빨갛게 살아났어요.",
      guessAsk: "숯불이 다시 살아난 이유는 무엇일까요? 먼저 예상해요", guess: ["새 산소", "더운 바람", "새 숯"], cut: "cut-story14", cuts: ["숯이 타면서", "산소가 모자라지면", "부채질을 하면", "산소를 많이 만난 숯은"], cutKey: ["둘레의 산소를 써요.", "숯불이 점점 어두워져요.", "재가 날아가고 새 산소가 많이 와요.", "더 잘 타서 다시 빨갛게 빛나요."],
      who: "꺼져 가던 숯불이 왜 살아났을까요? 숯, 산소, 부채를 모두 넣어서 써요", fix: "캠핑장에 붙일 숯불 안전 그림을 그려요", tag: "숯불은 어른과 함께!", whoKey: "예: 숯이 타면서 둘레의 산소를 쓰고 재가 덮여서 어두워졌어요. 부채로 바람을 보내자 재가 날아가고 새 산소가 많이 와서, 남아 있던 숯이 다시 잘 탔어요.", fixKey: "예: 어른과 함께 숯불을 다루는 그림, 텐트 안에서는 숯을 피우지 않는 그림, 다 쓴 숯에 물을 부어 끄는 그림을 그려요.", event: "숯불이 살아난 사건", same: "부채질로 산소가 와서 숯불이 살아난 것처럼" }
  };
  const lab = (sec) => `${sec(3, "유리병 실험. 초 하나는 1 L마다 10초쯤 타요. 타는 시간만큼 색칠하고 몇 초인지 써요(모형 값)", cells([[1, 1], [4, 1], [4, 2]].map(([L, n]) => `<b>${L} L, 초 ${n}개</b>${jarPic({ L, n })}${timePic()}${ans("", "초")}`), "is-nut"))}${sec(4, "부채질 실험. 300도인 숯불이 부채질 1초에 50도씩 올라요. 온도계를 색칠하고 온도를 써요(모형 값)", cells([2, 6, 10].map((s) => `<b>부채질 ${s}초</b><div class="mi-row">${thermo(null, { lo: 0, hi: 1000, step: 200, w: 78 })}${coalPic(300 + 50 * s, { fan: true })}</div>${ans("", "도")}`)))}${sec(5, "불을 끄는 방법이에요. 탈 것, 산소, 높은 온도 가운데 무엇이 없어졌는지 쓰고, 하나를 골라 이유를 써요", `${row(["logs", "cap", "spray", "sand", "wick", "water"].map((k) => [wayPic(k), `${W[k].name}<br>${bx("", "", "")}`]), "is-6")}${lines(2)}`, "is-grow")}`;
  const labKeys = [["3", "10초, 40초, 20초. 초가 2개면 산소를 나누어 써서 절반만 타요."], ["4", "400도, 600도, 800도. 뜨거울수록 숯이 밝게 빛나요."], ["5", "장작 빼내기와 심지 집기는 탈 것, 램프 뚜껑과 모래는 산소, 물 뿌리기와 물 붓기는 높은 온도가 없어졌어요."]];
  const think = (EVENT, SAME) => [
    [["크기가 다른 병 세 개를 촛불에 한꺼번에 씌웠어요. 어느 촛불이 가장 오래 탈까요? 이유도 써요.", row([[jarPic({ L: 1 }), "가, 1 L"], [jarPic({ L: 3 }), "나, 3 L"], [jarPic({ L: 6 }), "다, 6 L"]]), 3, "다. 병이 커서 산소가 가장 많이 들어 있기 때문이에요. 산소가 모자라질 때까지 오래 걸려요."],
      ["불을 끌 때 산소를 막는 방법에 모두 ○를 하고, 이유를 써요.", chips(["모래로 덮기", "가스 밸브 잠그기", "냄비 뚜껑 덮기", "물 뿌리기", "두꺼운 담요로 덮기"]), 2, "모래로 덮기, 냄비 뚜껑 덮기, 두꺼운 담요로 덮기. 위를 꼭 덮으면 새 산소가 들어오지 못해요."],
      ["왼쪽 화로는 그대로 두고, 오른쪽 화로는 부채질을 해요. 산소가 어떻게 움직일지 파란 화살표로 그려요.", row([[coalPic(300), "그대로"], [coalPic(700), "부채질"]]), 0, "그대로 둔 화로는 짧은 화살표를 조금만, 부채질한 화로는 숯 쪽으로 가는 긴 화살표를 많이 그려요."]],
    [[`촛불을 켜고 유리병을 씌웠다가, 꺼지기 바로 전에 병을 들어 올렸더니 불꽃이 다시 커졌어요. ${EVENT}과 이어서 이유를 써요.`, jarPic({ L: 3, k: 0.6 }), 5, `${SAME}, 병을 들자 새 산소가 들어왔기 때문이에요. 초와 높은 온도는 그대로 남아 있어서 산소만 오면 다시 잘 타요.`],
      ["장작을 쌓을 때 사이사이에 틈을 두는 이유를 쓰고, 틈이 있게 쌓은 모습을 말로 설명해요.", wayPic("logs"), 5, "틈으로 산소가 들어가야 장작이 잘 타요. 예: 장작 두 개를 나란히 놓고, 그 위에 두 개를 가로로 놓아 우물 모양으로 쌓아요."],
      ["텐트 안에서 숯불을 피우면 아주 위험해요. 닫힌 곳에서 산소가 어떻게 되는지 넣어서 이유를 써요.", coalPic(650), 5, "숯이 타면서 텐트 안의 산소를 써요. 산소가 모자라면 사람이 숨 쉬기 어렵고, 덜 탄 숯에서는 냄새도 빛깔도 없는 해로운 기체(일산화 탄소)가 나와요. 그래서 꼭 바깥에서 써요."]],
    [["공기 100칸 가운데 산소는 21칸이에요. 촛불이 꺼졌을 때 병 속 산소는 16칸이었어요. 처음 산소의 몇 분의 몇이 남았는지 쓰고, 「산소가 다 없어져서 꺼졌다」는 말이 맞는지 써요.", airPic(16), 5, "21분의 16이 남았어요. 산소가 아직 4분의 3쯤 남아 있으니 그 말은 맞지 않아요. 산소가 모자라서 꺼진 거예요."],
      ["초의 개수와 유리병 속에서 타는 시간이 어떤 관계인지 알아보려고 해요. 실험을 계획해요. 불을 쓰는 실험은 어른과 함께해요.", img("pick-jar", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 초의 개수. 같게 할 것: 유리병의 크기, 초의 길이와 굵기, 병을 씌우는 때. 잴 것: 병을 씌운 때부터 모두 꺼질 때까지 걸린 시간."],
      ["우주 정거장에서 촛불을 켜면 불꽃이 길쭉하지 않고 동그랗고 작아요. 뜨거운 공기가 위로 올라가지 않는 곳이에요. 새 산소가 오는 모습과 이어서 이유를 생각해 써요.", triPic(), 5, "땅에서는 뜨거운 공기가 올라가면서 옆과 아래에서 새 산소가 계속 와요. 우주 정거장에서는 그런 흐름이 없어서 산소가 사방에서 천천히 와요. 그래서 불꽃이 작고 동그래요."]]
  ];
  void lockPic; void boxPic;
  return { gens: { jar, fan, three }, EV, lab, labKeys, think };
}
