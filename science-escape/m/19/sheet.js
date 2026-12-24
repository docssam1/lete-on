// 물질 방 9번(산과 탄산 칼슘)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=19";
import { bitPic, balloonPic, vialPic, rulerPic, towerPic, eggPic, thingPic } from "./draw.js?v=19";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, cols, stack, cells, bx, st } = K, B = P.BITS, L = P.LIQ, T = P.THINGS, YES = Object.keys(B).filter((k) => B[k].fizz), NO = Object.keys(B).filter((k) => !B[k].fizz), G4 = ["가", "나", "다", "라"], app = "<small>240 mL와 25 mL는 어림값이에요.</small>", model = "<small>닳는 칸은 이해를 돕는 모형 값이에요.</small>", LK = Object.keys(L);
  const has = (w) => (w.charCodeAt(w.length - 1) - 44032) % 28 > 0, wa = (w) => w + (has(w) ? "과" : "와"), en = (w) => w + (has(w) ? "은" : "는"), v1 = (k) => vialPic(k, { p: L[k].p });
  function fizz(r) {
    const list = fill(st.n, (i) => {
      const g = int(r, 1, 7), k = pick(r, YES), n = B[k].name;
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${g}${k}`, `${n} ${g} g이 식초에 모두 녹으면 이산화 탄소는 몇 mL쯤 나올까요?`, pair(bitPic(k, g), `<p>1 g에 240 mL</p>${ans("", "mL")}`), `240 × ${g} = ${P.gas(g)} mL`];
        if (i % 4 === 1) return [`b${g}`, `거품으로 풍선이 ${P.gas(g)} mL까지 부풀었어요. 녹은 껍데기는 몇 g일까요?`, pair(balloonPic({ g, num: true }), `<p>1 g에 240 mL</p>${ans("껍데기", "g")}`), `${P.gas(g)} ÷ 240 = ${g}, ${g} g`];
        if (i % 4 === 2) { const h = int(r, 1, 7), j = pick(r, YES); if (h === g || j === k) return null; return [`c${g}${h}`, "식초에 모두 녹이면 어느 쪽 풍선이 더 커질까요?", `${row([[bitPic(k, g), `가, ${n}`], [bitPic(j, h), `나, ${B[j].name}`]])}${opt(["가", "나"])}`, `${g > h ? "가" : "나"}. ${P.gas(g)} mL와 ${P.gas(h)} mL`]; }
        const a = shuffle(r, [...shuffle(r, YES).slice(0, 2), ...shuffle(r, NO).slice(0, 2)]); return [`d${a.slice().sort()}`, "식초에 넣으면 거품이 나는 것에 모두 ○를 해요", row(a.map((x) => [bitPic(x), B[x].name]), "is-4"), a.filter((x) => B[x].fizz).map((x) => B[x].name).join(", ")];
      }
      if (st.lv === 1) {
        if (i % 4 === 0) { const h = int(r, 1, 6), j = pick(r, YES); if (j === k) return null; return [`e${g}${h}${k}`, `${n} ${g} g과 ${B[j].name} ${h} g을 식초에 함께 녹였어요. 이산화 탄소는 모두 몇 mL쯤 나올까요?`, `${job("껍데기 1 g → 240 mL")}<div class="ln">${bx()} + ${bx()} = ${bx()} g</div>${ans("", "mL")}`, `${g + h} g, 240 × ${g + h} = ${P.gas(g + h)} mL`]; }
        if (i % 4 === 1) { const q = P.fizzPuzzle(0, r); return [`f${q.list.map((x) => x.g)}${q.G}`, `풍선을 ${q.goal} mL로 불려고 해요. 넣을 조각에 모두 ○를 해요`, `${row(q.list.map((x) => [bitPic(x.k, x.g), B[x.k].name]), "is-4")}<div class="ln">${q.goal} ÷ 240 = ${bx()} g</div>`, `${q.G} g이 되게 ${q.answer.on.map((j) => `${B[q.list[j].k].name} ${q.list[j].g} g`).join(", ")}`]; }
        if (i % 4 === 2) { const d = pick(r, NO), a = int(r, 1, 4), b = int(r, 1, 4), c = int(r, 1, 4), j = pick(r, YES); if (j === k) return null; const M = shuffle(r, [[k, a], [j, b], [d, c]]); return [`g${M}`, "셋을 모두 식초에 넣었어요. 이산화 탄소는 몇 mL쯤 나올까요?", `${row(M.map(([x, w]) => [bitPic(x, w), B[x].name]))}${ans("", "mL")}`, `${en(B[d].name)} 거품이 안 나요. 240 × (${a} + ${b}) = ${P.gas(a + b)} mL`]; }
        const w = int(r, 2, 12); return [`h${w}`, `껍데기 1 g을 녹이는 데 식초 25 mL가 들어요. ${w} g을 모두 녹이려면 식초는 적어도 몇 mL 필요할까요?`, `${lines(2)}${ans("식초", "mL")}`, `25 × ${w} = ${25 * w} mL`];
      }
      if (i % 4 === 0) { const g2 = int(r, 4, 9), c = int(r, 2, g2 - 1); return [`i${g2}${c}`, `껍데기 ${g2} g에 식초를 ${25 * c} mL만 부었어요. 나온 이산화 탄소와 남은 껍데기를 구해요`, `${job("껍데기 1 g에 식초 25 mL")}${lines(1)}<div class="ln">${bx()} mL, 남은 껍데기 ${bx()} g</div>`, `${25 * c} ÷ 25 = ${c} g만 녹아요. ${P.gas(c)} mL, 남은 껍데기 ${g2 - c} g`]; }
      if (i % 4 === 1) { const a = int(r, 6, 15), m = int(r, 2, 5); return [`j${a}${m}`, `${n} ${a} g을 식초에 담갔다가 꺼내 말렸더니 ${a - m} g이 됐어요. 그동안 나온 이산화 탄소는 몇 mL쯤일까요?`, `${lines(2)}${ans("", "mL")}`, `${a} − ${a - m} = ${m} g이 녹아서 240 × ${m} = ${P.gas(m)} mL`]; }
      if (i % 4 === 2) { const q = pick(r, [500, 600, 700, 800, 900, 1000, 1100, 1300, 1500, 1600, 1800, 2000]), c = Math.ceil(q / 240); return [`k${q}`, `풍선이 ${q} mL보다 커지면 종이 울려요. 껍데기를 1 g씩 넣을 때 적어도 몇 g 넣어야 할까요?`, `${lines(2)}${ans("", "g")}`, `240 × ${c - 1} = ${240 * (c - 1)}은 모자라고 240 × ${c} = ${240 * c}이라 ${c} g`]; }
      const v = pick(r, [130, 160, 180, 210, 240, 280, 310, 340]), e = pick(r, [2, 3]), t = Math.floor(v / 25 / e); return [`l${v}${e}`, `조개껍데기 한 개는 ${e} g이에요. 식초 ${v} mL로 조개껍데기를 몇 개까지 모두 녹일 수 있을까요?`, `${job("껍데기 1 g에 식초 25 mL")}${lines(2)}${ans("", "개")}`, `한 개에 ${25 * e} mL. ${25 * e} × ${t} = ${25 * e * t} mL라서 ${t}개`];
    });
    return pack({ sub: "껍데기가 녹으면 거품이 나요", how: key("탄산 칼슘이 산을 만나면 이산화 탄소가 나와요", `<div class="mi-how">${bitPic("shell", 2)}${balloonPic({ g: 2 })}<p>껍데기 <b>1 g</b>이 모두 녹으면<br>이산화 탄소가 <b>240 mL</b>쯤 나와요.<br>2 g이면 240 × 2 = 480 mL예요.<br>1 g을 녹일 때 식초는 <b>25 mL</b>쯤 들어요.<br>${app}</p></div>`, "is-one") }, list);
  }
  function sour(r) {
    const list = fill(st.n, (i) => {
      const S = shuffle(r, LK), [a, b] = S;
      if (st.lv === 0) {
        if (i % 3 === 0) return [`a${[a, b].sort()}`, "더 산성인 것에 ○를 해요", `${row([[v1(a), L[a].name], [v1(b), L[b].name]])}`, `${L[a].p < L[b].p ? L[a].name : L[b].name}. 숫자가 더 작아요`];
        if (i % 3 === 1) { const M = S.slice(0, 3); return [`b${M}`, "가장 산성인 것부터 차례대로 기호를 써요", `${row(M.map((k, j) => [v1(k), `${G4[j]}, ${L[k].name}`]))}<div class="ln">${bx()} → ${bx()} → ${bx()}</div>`, P.sorted(M.map((k) => L[k].p)).map((j) => G4[j]).join(" → ")]; }
        return [`c${a}`, `${L[a].name}의 숫자는 ${L[a].p}예요. 자에 화살표로 나타내고 알맞은 말에 ○를 해요`.replace(/(3|10)예요/, "$1이에요").replace(/(6\.6|5\.6|8\.3|7)예요/, "$1이에요"), `${rulerPic()}${opt(["산성", "가운데", "염기성"])}`, `${L[a].p} 자리에 화살표, ${L[a].p < 7 ? "산성" : L[a].p > 7 ? "염기성" : "가운데"}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const q = P.chain(r, 1, 10, [-4, -3, -2, -1, 1, 2, 3, 4]); return [`d${q.v}`, `가 병의 숫자는 ${q.v[0]}. 단서를 보고 가장 산성인 병부터 써요`, `<div class="job">${q.cl.map((c) => `<div>${P.clueText(c, 1)}</div>`).join("")}</div><div class="ln">나 ${bx()} 다 ${bx()} 라 ${bx()}</div><div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`, `나 ${q.v[1]}, 다 ${q.v[2]}, 라 ${q.v[3]}. ${P.sorted(q.v).map((j) => G4[j]).join(" → ")}`]; }
        if (i % 3 === 1) { const M = S.slice(0, 4); return [`e${M}`, "가장 산성인 것부터 차례대로 기호를 써요", `${row(M.map((k, j) => [v1(k), `${G4[j]}, <b>${L[k].p}</b>`]), "is-4")}<div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`, `${P.sorted(M.map((k) => L[k].p)).map((j) => G4[j]).join(" → ")} (${M.map((k) => L[k].p).sort((x, y) => x - y).join(", ")})`]; }
        const hi = L[a].p > L[b].p ? a : b, lo = hi === a ? b : a; return [`f${[a, b].sort()}`, `${en(L[lo].name)} ${L[lo].p}, ${en(L[hi].name)} ${L[hi].p}. 두 숫자는 얼마나 차이 나고, 어느 쪽이 더 산성일까요?`, `<div class="ln">${bx()} − ${bx()} = ${bx()}</div>${opt([L[lo].name, L[hi].name])}`, `${L[hi].p} − ${L[lo].p} = ${Math.round((L[hi].p - L[lo].p) * 10) / 10}, ${L[lo].name}`];
      }
      if (i % 3 === 0) { const p = int(r, 1, 6), d = int(r, 1, 4); return [`g${p}${d}`, `가는 산성도 숫자가 ${p}, 나는 ${p + d}. 가는 나보다 몇 배 더 산성일까요?`, `${job("숫자가 1 작아질 때마다 10배 더 산성")}${lines(1)}${ans("", "배")}`, `숫자가 ${d} 작아서 ${Array(d).fill(10).join(" × ")}${d > 1 ? ` = ${10 ** d}` : ""}배`]; }
      if (i % 3 === 1) { const q = P.chain(r, 1, 6, [-2, -1, 1, 2]); return [`h${q.v}`, `가 병의 숫자는 ${q.v[0]}. 단서를 보고 가장 산성인 병부터 써요`, `<div class="job">${q.cl.map((c) => `<div>${P.clueText(c, 2)}</div>`).join("")}</div><div class="ln">나 ${bx()} 다 ${bx()} 라 ${bx()}</div><div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`, `나 ${q.v[1]}, 다 ${q.v[2]}, 라 ${q.v[3]}. ${P.sorted(q.v).map((j) => G4[j]).join(" → ")}`]; }
      const d = int(r, 1, 3), up = r() < 0.5, p = up ? int(r, 1, 6 - d) : int(r, d + 1, 7); return [`j${p}${d}${up}`, `산성도 숫자가 ${p}인 물보다 ${10 ** d}배 ${up ? "덜" : "더"} 산성인 물의 숫자는 얼마일까요?`, `${job("숫자가 1 작아질 때마다 10배 더 산성")}${rulerPic([[p, ""]])}${ans("숫자")}`, `${p} ${up ? "+" : "−"} ${d} = ${up ? p + d : p - d}`];
    });
    return pack({ sub: "산성도 숫자로 차례를 알아내요", how: key("산성도 숫자가 작을수록 더 산성이에요", `<div class="mi-how"><div style="width:84mm;flex:none">${rulerPic([[3, "식초"], [7, "물"], [10, "비눗물"]])}</div><p>숫자 <b>7</b>이 가운데예요.<br>7보다 작으면 <b>산성</b>, 크면 <b>염기성</b>이에요.<br>1 작아질 때마다 <b>10배</b> 더 산성이에요.<br><small>숫자는 흔한 값의 어림이에요. 맛보지 않아요!</small></p></div>`, "is-one") }, list);
  }
  const TWO = ["거품이 나요", "아무 일도 없어요"], RT = job("산성비 한 번에 대리석 1칸, 석회암 2칸, 화강암 0칸"), SAFE = ["조금씩 녹아요", "멀쩡해요"], ks = Object.keys(T);
  function guard(r) {
    const says = shuffle(r, P.SAYS), hows = shuffle(r, P.HOWS); let u = 0, w = 0; const list = fill(st.n, (i) => {
      const k = pick(r, ks), t = T[k];
      if (st.lv === 0) {
        if (i % 3 === 0) return [`a${k}`, `${t.name}에 식초를 한 방울 떨어뜨리면 어떻게 될까요?`, pair(thingPic(k), stack(TWO)), `${TWO[t.fizz ? 0 : 1]}. ${t.why}`];
        if (i % 3 === 1) { const j = pick(r, ks); if (T[j].fizz === t.fizz) return null; return [`b${[k, j].sort()}`, "식초를 떨어뜨리면 거품이 나는 것에 ○를 해요", row([[thingPic(k), t.name], [thingPic(j), T[j].name]]), `${t.fizz ? t.name : T[j].name}. ${(t.fizz ? t : T[j]).why}`]; }
        const s = says[u++ % 8]; return [`c${s.t}`, "어떻게 될까요?", `${job(s.t)}${stack(SAFE)}`, `${SAFE[s.a === "wear" ? 0 : 1]}. ${s.why}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const M = shuffle(r, ks).slice(0, 4), a = M.filter((x) => T[x].fizz); if (!a.length || a.length === 4) return null; return [`d${M.slice().sort()}`, "탄산 칼슘으로 된 것에 모두 ○를 해요", row(M.map((x) => [thingPic(x), T[x].name]), "is-4"), a.map((x) => T[x].name).join(", ")]; }
        if (i % 3 === 1) return [`e${k}`, `${t.name}에 식초를 떨어뜨리면 어떻게 될까요? 이유도 써요`, pair(thingPic(k), `${stack(TWO)}${lines(2)}`), `${TWO[t.fizz ? 0 : 1]}. ${t.why}`];
        const s = pick(r, ["marble", "lime"]), n = int(r, 3, 12); return [`f${s}${n}`, `${P.STONE[s]} 조각이 산성비를 ${n}번 맞으면 모두 몇 칸 닳을까요?`, `${RT}<div class="ln">${bx()} × ${bx()} = ${bx()} 칸</div>`, `${P.RATE[s]} × ${n} = ${P.RATE[s] * n}칸`];
      }
      if (i % 4 === 0) { const M = ["marble", "lime", "granite"].map((s) => ({ k: s, n: int(r, s === "granite" ? 8 : 3, 15) })), q = shuffle(r, M), W = q.map(P.wear), top = Math.max(...W); if (W.filter((x) => x === top).length > 1) return null; return [`g${q.map((x) => x.k + x.n)}`, "유리집이 하나뿐이에요. 가장 많이 닳을 돌은 어느 것일까요?", `${RT}${row(q.map((x) => [towerPic({ stone: x.k }), `${P.STONE[x.k]}, ${x.n}번<br>${bx()} 칸`]))}`, `${W.join("칸, ")}칸. ${P.STONE[q[W.indexOf(top)].k]}에 씌워요`]; }
      if (i % 4 === 1) { const s = pick(r, ["marble", "lime"]), a = int(r, 2, 9), b = int(r, 2, 9); return [`h${s}${a}${b}`, `${P.STONE[s]} 탑이 산성비를 ${a}번 맞은 뒤 유리집을 씌웠어요. 그 뒤로 산성비가 ${b}번 더 왔어요. 탑은 모두 몇 칸 닳았을까요?`, `${RT}${lines(2)}${ans("", "칸")}`, `유리집을 씌운 뒤에는 안 닳아요. ${P.RATE[s]} × ${a} = ${P.RATE[s] * a}칸`]; }
      if (i % 4 === 2) { const h = hows[w++ % 5], O = shuffle(r, [h.a, ...h.no]); return [`i${h.t}`, `${h.t}. 알맞은 방법에 ○를 하고 이유를 써요`, `${stack(O)}${lines(1)}`, `${h.a}. ${h.why}`]; }
      const s = says[u++ % 8]; return [`j${s.t}`, "어떻게 될까요? 이유도 써요", `${job(s.t)}${cols(SAFE)}${lines(2)}`, `${SAFE[s.a === "wear" ? 0 : 1]}. ${s.why}`];
    });
    return pack({ sub: "산에 녹는 돌을 찾아 지켜요", how: key("탄산 칼슘으로 된 것은 산에 녹아요", `<div class="mi-how is-food">${row([[towerPic({ st: 1, rain: true }), "산성비에 닳은 대리석"], [towerPic({ house: true }), "유리집 속 대리석"]])}<p>대리석, 석회암, 조개껍데기, 달걀 껍데기는<br>거의 <b>탄산 칼슘</b>이라 산에 녹아요.<br>화강암과 유리는 식초에 거품이 안 나요.<br>${model}</p></div>`, "is-one") }, list);
  }
  const EV = {
    book19: { room: "photo-book19", caption: "벚꽃이 핀 공원이에요. 나란히 비를 맞던 두 돌 가운데 하얀 대리석 탑만 흐릿해져서 유리집을 씌웠어요.", marks: [[56, 68], [45, 34], [70, 60], [15.5, 78]], clues: [["photo-book19-1", "대리석 탑의 토끼", "귀가 짧아지고 눈이 없어졌어요."], ["photo-book19-2", "커다란 유리집", "지붕에 새똥이 묻었지만 탑은 깨끗해요."], ["photo-book19-3", "화강암 등의 토끼", "비를 그대로 맞았는데도 또렷해요."], ["photo-book19-4", "빗물 안내판", "산성비는 깨끗한 비보다 숫자가 작아요."]], look: "예: 두 돌에 똑같은 토끼를 새겼는데, 대리석 토끼만 흐릿해졌어요.",
      guessAsk: "유리집을 씌운 이유는 무엇일까요? 먼저 예상해요", guess: ["반짝이게 하려고", "바람을 막으려고", "산에 녹지 않게 하려고"], cut: "cut-book19", cuts: ["차와 공장의 연기가 비에 녹으면", "산성비가 대리석에 닿으면", "오랜 세월이 흐르면", "유리집을 씌우면"], cutKey: ["산성비가 돼요.", "탄산 칼슘이 조금씩 녹아요.", "조각이 닳아 흐릿해져요.", "산성비와 새똥이 닿지 않아요."],
      who: "왜 유리집이 필요했을까요? 대리석, 탄산 칼슘, 산성비를 모두 넣어서 써요", fix: "우리 동네의 돌 조각을 지키는 안내 그림을 그려요", tag: "돌을 지켜요!", whoKey: "예: 대리석은 거의 탄산 칼슘이라 산을 만나면 녹아요. 산성비와 새똥이 오래 닿아 조각이 흐려졌기 때문에, 유리집을 씌워 막았어요.", fixKey: "예: 유리집이나 지붕을 씌우는 그림, 새똥을 물로 씻는 그림, 차 대신 자전거를 타는 그림을 그려요. 귀한 조각은 전문가에게 알려요.", event: "흐릿해진 돌탑 사건", same: "대리석 탑이 산성비에 조금씩 녹은 것처럼" },
    story19: { room: "photo-story19", caption: "과학 축제 천막이에요. 달걀 두 개를 식초와 물에 따로 담갔는데, 이틀 뒤 식초 속 달걀만 껍데기가 사라졌어요.", marks: [[45, 40], [64, 40], [30.5, 41], [23.6, 70]], clues: [["photo-story19-1", "식초 속 달걀", "껍데기가 없고 속이 비쳐요. 위에는 거품이 있어요."], ["photo-story19-2", "물속 달걀", "껍데기가 단단한 그대로예요."], ["photo-story19-3", "식초 병", "산성도 숫자가 3이라 산성이에요."], ["photo-story19-4", "관찰 일기", "하루 뒤에는 거품이 다닥다닥 붙어 있었어요."]], look: "예: 물속 달걀은 그대로인데 식초 속 달걀만 거품이 나고 껍데기가 없어졌어요.",
      guessAsk: "껍데기가 사라진 이유는 무엇일까요? 먼저 예상해요", guess: ["누가 벗겨서", "식초가 녹여서", "병아리가 먹어서"], cut: "cut-story19", cuts: ["달걀을 식초에", "식초의 산이 껍데기의", "껍데기가 녹으면서", "이틀이 지나면"], cutKey: ["푹 담가요.", "탄산 칼슘에 닿아요.", "이산화 탄소 거품이 나요.", "얇은 막만 남아 말랑말랑해져요."],
      who: "껍데기는 어떻게 사라졌을까요? 식초, 탄산 칼슘, 이산화 탄소를 모두 넣어서 써요", fix: "안전하게 달걀 실험을 하는 방법을 그림으로 그려요", tag: "안전하게 실험해요!", whoKey: "예: 달걀 껍데기는 거의 탄산 칼슘이에요. 식초 속의 산이 탄산 칼슘을 녹이면서 이산화 탄소 거품이 되어 날아가서, 얇은 막만 남았어요.", fixKey: "예: 보안경을 쓴 그림, 뚜껑을 꽉 닫지 않은 병, 손을 씻는 그림을 그려요. 실험한 달걀은 먹지 않고, 어른과 함께한다고 써요.", event: "사라진 달걀 껍데기 사건", same: "달걀 껍데기가 식초에 녹은 것처럼" }
  };
  const lab = (sec) => `${sec(3, "풍선 실험. 껍데기 1 g이 녹으면 이산화 탄소가 240 mL쯤 나와요. 풍선을 알맞은 크기로 그리고 부피를 써요", cells([1, 3, 5].map((g) => `<b>껍데기 ${g} g</b>${balloonPic({ g: 0, goal: g })}${ans("", "mL")}`), "is-tall"))}${sec(4, "시험지 실험. 산성도 숫자를 보고 알맞은 말에 ○를 하고, 가장 산성인 것에 별표를 해요", cells(["lemon", "rain", "water", "soap"].map((k) => `<b>${L[k].name}</b>${vialPic(k, { p: L[k].p })}${opt(["산성", "가운데", "염기성"])}`), "is-nut"))}${sec(5, "식초 방울 실험. 거품이 날 것에 모두 ○를 하고, 이유를 써요", `${row(["marble", "duck", "shell", "granite", "egg", "bead"].map((k) => [thingPic(k), T[k].name]), "is-6")}${lines(3)}`, "is-grow")}`;
  const labKeys = [["3", "240 mL, 720 mL, 1200 mL. 점선 크기에 맞게 풍선을 그려요."], ["4", "레몬즙 2와 깨끗한 비 5.6은 산성, 순수한 물 7은 가운데, 비눗물 10은 염기성. 별표는 레몬즙"], ["5", "대리석 탑, 조개껍데기, 달걀 껍데기. 거의 탄산 칼슘이라 산에 녹으면서 이산화 탄소 거품이 나요."]];
  const think = (EVENT, SAME) => [
    [["물을 끓이는 주전자 속에 하얗고 딱딱한 때가 생겼어요. 이 때는 탄산 칼슘이에요. 어떻게 없애면 좋을까요?", vialPic("vinegar", { p: 3 }), 5, "식초를 탄 물을 넣어 두면 탄산 칼슘이 녹아서 거품이 나며 떨어져요. 어른과 함께하고, 끝나면 물로 여러 번 헹궈요. 다른 세제와 섞지 않아요."],
      ["식초를 떨어뜨리면 거품이 나는 것에 모두 ○를 하고, 이유를 써요.", chips(["조개껍데기", "유리컵", "대리석 접시", "플라스틱 숟가락", "달걀 껍데기"]), 2, "조개껍데기, 대리석 접시, 달걀 껍데기. 탄산 칼슘이 산에 녹으면서 이산화 탄소가 나오기 때문이에요."],
      ["빈 병에 식초 속 달걀의 이틀을 그려요. 왼쪽은 하루 뒤, 오른쪽은 이틀 뒤예요.", row([[eggPic(0, { blank: true }), "하루 뒤"], [eggPic(0, { blank: true }), "이틀 뒤"]]), 0, "하루 뒤에는 껍데기에 거품이 다닥다닥 붙은 달걀을, 이틀 뒤에는 껍데기 없이 조금 커지고 속이 비치는 달걀을 그려요."]],
    [[`석회암으로 된 산에는 땅속에 커다란 동굴이 생기기도 해요. 빗물은 원래 조금 산성이에요. ${EVENT}과 이어서 이유를 써요.`, thingPic("lime"), 5, `${SAME}, 조금 산성인 빗물이 땅속으로 스며들어 석회암의 탄산 칼슘을 아주 오랫동안 조금씩 녹여서 동굴이 생겨요.`],
      ["바닷물이 지금보다 산성 쪽으로 변하면 조개와 산호는 왜 살기 힘들까요?", row([[bitPic("shell"), "조개"], [thingPic("coral"), "산호"]]), 5, "조개껍데기와 산호의 뼈대는 탄산 칼슘이에요. 바닷물이 산성 쪽으로 변하면 껍데기를 만들기 어렵고 얇아질 수 있어요."],
      ["옛 돌탑이 대리석인지 화강암인지 궁금해요. 탑에 식초를 떨어뜨려 보면 안 되는 이유와 다른 방법을 써요.", towerPic({}), 5, "대리석이면 식초에 녹아 자국이 남아요. 문화재에는 아무것도 묻히면 안 돼요. 돋보기로 무늬와 알갱이를 보거나, 박물관의 전문가에게 물어봐요."]],
    [["달걀 껍데기 한 개는 6 g쯤이에요. 껍데기 1 g을 녹이는 데 식초 25 mL가 들고 이산화 탄소가 240 mL 나와요. 달걀 두 개의 껍데기를 모두 녹일 때 필요한 식초와 나오는 이산화 탄소를 구해요.", eggPic(1), 5, "6 × 2 = 12 g. 식초는 25 × 12 = 300 mL, 이산화 탄소는 240 × 12 = 2880 mL예요. 어림값이에요."],
      ["식초의 진하기와 껍데기가 녹는 빠르기가 어떤 관계인지 알아보려고 해요. 실험을 계획해요. 어른과 함께하고 보안경을 써요.", img("pick-fizz", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 식초에 섞는 물의 양. 같게 할 것: 껍데기의 종류와 무게, 조각의 크기, 전체 물의 양, 온도. 잴 것: 같은 시간 동안 나온 거품의 양이나 다 녹는 데 걸린 시간."],
      ["껍데기를 통째로 넣은 병과 잘게 부수어 넣은 병이 있어요. 무게와 식초는 똑같아요. 거품이 나는 빠르기와 마지막 풍선의 크기를 견주어 써요.", row([[bitPic("shell", 4), "통째로"], [bitPic("crumb", 4), "잘게 부수어"]]), 5, "잘게 부수면 산이 닿는 곳이 넓어져서 거품이 더 빨리 나요. 하지만 껍데기의 무게가 같으니, 모두 녹고 나면 풍선의 크기는 같아요."]]
  ];
  void wa; return { gens: { fizz, sour, guard }, EV, lab, labKeys, think };
}
