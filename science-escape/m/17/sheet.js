// 물질 방 7번(얼음 알갱이)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=34";
import { lensPic, cellPic, berryPic, coldPic, trayPic, bowlPic, tonguePic, chainPic, growPic } from "./draw.js?v=34";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, cols, long, stack, cells, bx, st } = K, C = P.COLD, N = (t) => t.replace(/(\d) (μm|cm)/g, "$1\u00a0$2"), pack = (o, list) => K.pack(o, list.map((x) => x.map(N))), any = (r) => pick(r, P.ALL), way = (x) => `${C[x.k].name} ${x.cm} cm`, two = ["서걱서걱해요", "사르르 녹아요"], model = "<small>시간과 크기는 이해를 돕는 모형 값이에요.</small>", at = (k) => (k === "nitro" ? "로" : "에서");
  const timeRow = (ks = P.KINDS) => `<p class="job">1 cm가 어는 시간: ${ks.map((k) => `<span class="nw">${C[k].name} ${C[k].per}분</span>`).join(", ")}</p>`;
  function quick(r) {
    const list = fill(st.n, (i) => {
      const x = any(r), y = any(r), m = P.minutes(x.k, x.cm);
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${x.s}`, `${C[x.k].name}${at(x.k)} ${x.cm} cm 두께로 얼려요. 걸린 시간과 알갱이 크기를 써요`, pair(trayPic(x.cm), `<p>1 cm에 ${C[x.k].per}분, 1분에 4 μm</p>${ans("시간", "분")}${ans("알갱이", "μm")}`), `${C[x.k].per} × ${x.cm} = ${m}분, 4 × ${m} = ${x.s} μm`];
        if (i % 4 === 1) { if (x.s === y.s || x.k === y.k) return null; return [`b${x.s}-${y.s}`, "얼음 알갱이가 더 작은 아이스크림은 어느 것일까요?", `${row([[coldPic(x.k), `가, ${way(x)}`], [coldPic(y.k), `나, ${way(y)}`]])}${opt(["가", "나"])}`, `${x.s < y.s ? "가" : "나"}. ${P.minutes(x.k, x.cm)}분과 ${P.minutes(y.k, y.cm)}분 가운데 더 빨리 얼었어요`]; }
        if (i % 4 === 2) { const L = shuffle(r, [pick(r, [4, 8, 12]), pick(r, [40, 80, 120]), pick(r, [160, 320, 480])]); return [`c${L}`, "빨리 언 것부터 차례대로 기호를 써요", `${row(L.map((s, j) => [lensPic(s, { num: false }), "가나다"[j]]), "is-3")}<div class="ln">${bx()} → ${bx()} → ${bx()}</div>`, L.map((s, j) => [s, "가나다"[j]]).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join(" → ")]; }
        return [`d${x.s}`, "50 μm보다 작으면 혀가 거의 못 느껴요. 이 아이스크림은 어떨까요?", pair(lensPic(x.s), stack(two)), `${x.s < 50 ? two[1] : two[0]}. ${x.s} μm는 50 μm보다 ${x.s < 50 ? "작아요" : "커요"}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${x.s}`, `알갱이가 ${x.s} μm로 자랐어요. 몇 분 만에 얼었고, 어디에서 몇 cm로 얼렸을까요?`, `${timeRow()}<p class="job">알갱이는 1분에 4 μm씩 자라요</p><div class="ln">${bx()} 분, ${bx("w")}에서 ${bx()} cm</div>`, `${x.s} ÷ 4 = ${m}분, ${way(x)}`];
        if (i % 3 === 1) { if (x.s <= y.s) return null; return [`f${x.s}-${y.s}`, `${way(x)}와 ${way(y)}를 얼렸어요. 알갱이 크기는 몇 μm 차이 날까요?`, `${timeRow([...new Set([x.k, y.k])])}<p class="job">1분에 4 μm씩 자라요</p><div class="ln">${bx()} − ${bx()} = ${bx()} μm</div>`, `${x.s} − ${y.s} = ${x.s - y.s} μm`]; }
        const cm = int(r, 1, 6), k = pick(r, ["freezer", "blast"]), z = P.minutes(k, cm); return [`g${k}${cm}`, `${C[k].name}에서 ${cm} cm를 얼리는 동안, 액체 질소로는 1 cm짜리를 몇 번 얼릴 수 있을까요?`, `${timeRow([k, "nitro"])}${lines(2)}${ans("", "번")}`, `${C[k].per} × ${cm} = ${z}분, ${z}번`];
      }
      if (i % 3 === 0) { const g = pick(r, P.LIMITS), a = P.cheap(g); return [`h${g}`, `알갱이를 ${g} μm보다 작게 만들어요. 코인을 가장 적게 쓰면서 가장 두껍게 얼리는 방법은?`, `${job("냉동실 1코인, 급속 냉동고 3코인, 액체 질소 9코인. 두께는 1, 2, 3 cm")}${timeRow()}<div class="ln">${bx("w")}에서 ${bx()} cm</div>`, `${C[a.k].name}에서 ${a.cm} cm. 알갱이는 ${P.size(a.k, a.cm)} μm`]; }
      if (i % 3 === 1) { const k = pick(r, ["freezer", "blast"]), cm = pick(r, [1, 2, 3]), n = int(r, 2, 4); return [`i${k}${cm}${n}`, `반죽 ${cm * n} cm를 ${cm} cm씩 나누어, ${C[k].name}에서 한 판씩 차례로 얼려요. 모두 몇 분 걸리고, 알갱이는 몇 μm일까요?`, `${timeRow([k])}${lines(2)}<div class="ln">${bx()} 분, ${bx()} μm</div>`, `${P.minutes(k, cm)} × ${n} = ${P.minutes(k, cm) * n}분, 4 × ${P.minutes(k, cm)} = ${P.size(k, cm)} μm`]; }
      const g = pick(r, [90, 130, 170, 210, 250, 290, 330]), c = Math.ceil(g / 40) - 1; return [`j${g}`, `급속 냉동고에서 알갱이를 ${g} μm보다 작게 얼리려고 해요. 1 cm씩 늘릴 때 가장 두껍게 몇 cm까지 될까요?`, `${timeRow(["blast"])}${lines(2)}${ans("", "cm")}`, `1 cm마다 40 μm예요. 40 × ${c} = ${40 * c}이고 40 × ${c + 1} = ${40 * (c + 1)}이라 ${c} cm`];
    });
    return pack({ sub: "차가울수록, 얇을수록 빨리 얼어요", how: key("빨리 얼수록 얼음 알갱이가 작아요", `<div class="mi-how">${lensPic(160)}${lensPic(40)}<p>1 cm가 어는 시간은 냉동실 <b>40분</b>,<br>급속 냉동고 <b>10분</b>, 액체 질소 <b>1분</b>이에요.<br>알갱이는 1분에 <b>4 μm</b>씩 자라요.<br><small>1 μm는 1 mm를 1000으로 나눈 하나예요.</small><br>${model}</p></div>`, "is-one") }, list);
  }
  function stir(r) {
    const list = fill(st.n, (i) => {
      const s = pick(r, [80, 120, 160, 200, 240, 280, 320, 360, 400, 480, 560, 640]);
      if (st.lv === 0) {
        if (i % 3 === 0) { const n = int(r, 1, 3); if (!Number.isInteger(P.after(s, n))) return null; const L = P.path(s, 0, n); return [`a${s}${n}`, `${s} μm 알갱이를 ${n}번 저었어요. 빈칸에 크기를 써요`, `${job("한 번 저으면 반이 돼요")}${chainPic(L.map((v, j) => (j ? null : v)))}`, L.join(" → ")]; }
        if (i % 3 === 1) { const v = pick(r, [20, 25, 30, 35, 40, 45, 60, 70, 80, 90, 100, 120]); return [`b${v}`, `한 번 저었더니 알갱이가 ${v} μm가 됐어요. 젓기 전에는 몇 μm였을까요?`, pair(lensPic(v), `<p>한 번 저으면 반</p>${ans("젓기 전", "μm")}`), `${v} × 2 = ${v * 2} μm`]; }
        const n = P.need(s); return [`c${s}`, `${s} μm 알갱이를 50 μm보다 작게 만들려면 적어도 몇 번 저어야 할까요?`, pair(tonguePic(s), `<div class="ln">${s} → ${bx()} → ${bx()}</div>${ans("", "번")}`), `${P.path(s, 0, n).join(" → ")}, ${n}번`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const n = P.need(s); return [`d${s}`, `${s} μm 알갱이를 50 μm보다 작게 만들려면 적어도 몇 번 저어야 할까요? 크기를 차례로 써요`, `${lines(2)}${ans("", "번")}`, `${P.path(s, 0, n).join(" → ")}, ${n}번`]; }
        if (i % 3 === 1) { const n = int(r, 2, 4), v = pick(r, [15, 20, 25, 30, 35, 40, 45]); return [`e${n}${v}`, `${n}번 저었더니 알갱이가 ${v} μm가 됐어요. 처음에는 몇 μm였을까요?`, `${job("한 번 저으면 반이 돼요")}${lines(2)}${ans("처음", "μm")}`, `${Array.from({ length: n + 1 }, (_, j) => v * 2 ** j).join(" → ")}, ${v * 2 ** n} μm`]; }
        const t = pick(r, [80, 160, 240, 320, 400, 480, 640]), a = int(r, 1, 3), b = int(r, 1, 3), u = P.after(s, a), v = P.after(t, b); if (u === v || a === b || !Number.isInteger(u) || !Number.isInteger(v)) return null; return [`f${s}${a}${t}${b}`, "어느 아이스크림의 알갱이가 더 작을까요?", `<div class="ln">가 ${s} μm, ${a}번 저음</div><div class="ln">나 ${t} μm, ${b}번 저음</div>${lines(1)}${opt(["가", "나"])}`, `${u < v ? "가" : "나"}. 가는 ${u} μm, 나는 ${v} μm`];
      }
      if (i % 3 === 0) { const g = pick(r, [10, 20, 30, 40]), n = int(r, 2, 3), L = P.path(s, g, n); if (!L.every(Number.isInteger) || g >= s / 2) return null; return [`g${s}${g}${n}`, `저으면 반이 되고, 쉬는 동안 ${g} μm씩 자라요. ${s} μm를 ${n}번 저은 뒤의 크기를 빈칸에 써요`, `${growPic(s, g, n)}${ans("", "μm")}`, `젓고 난 크기 ${L.slice(1).join(", ")}. 마지막은 ${L[n]} μm`]; }
      if (i % 3 === 1) { const q = pick(r, P.REST); return [`h${q.s}${q.g}`, `${q.s} μm 알갱이예요. 저으면 반이 되고, 다음에 젓기 전에 ${q.g} μm 자라요. 50 μm보다 작아지려면 적어도 몇 번 저을까요?`, `${lines(3)}${ans("", "번")}`, `젓고 난 크기 ${P.path(q.s, q.g, q.n).slice(1).join(", ")}이라 ${q.n}번`]; }
      const air = pick(r, [15, 20, 25, 30]), v0 = pick(r, [200, 300, 400]), n = P.need(s); return [`i${s}${air}${v0}`, `반죽 ${v0} mL의 알갱이가 ${s} μm예요. 한 번 저을 때마다 공기가 ${air} mL씩 들어가요. 50 μm보다 작아질 때까지 가장 적게 저으면 아이스크림은 몇 mL일까요?`, `${lines(3)}${ans("", "mL")}`, `${n}번 저으니 ${v0} + ${air} × ${n} = ${v0 + air * n} mL`];
    });
    return pack({ sub: "저으면 알갱이가 잘게 부서져요", how: key("한 번 저을 때마다 알갱이가 반으로 작아져요", `<div class="mi-how is-wide">${lensPic(160)}${bowlPic({ n: 2 })}${lensPic(40)}<div><p>두 번 저으면 <b>160 → 80 → 40</b><br><b>50 μm보다 작으면</b> 혀가 거의 못 느껴요.<br>저을 때 공기도 섞여서 더 부드러워요.<br>${model}</p></div></div>`, "is-one") }, list);
  }
  const TSTATE = ["탱탱해요", "조금 물러요", "흐물흐물해요"], layer = (ks = P.KINDS) => `<p class="job">한 겹이 어는 시간: ${ks.map((k) => `<span class="nw">${C[k].name} ${C[k].per}분</span>`).join(", ")}</p>`, W3 = (r, n) => { const L = shuffle(r, P.WAYS).slice(0, n); return new Set(L.map((x) => x.s)).size === n ? L : null; };
  function thaw(r) {
    const list = fill(st.n, (i) => {
      const x = pick(r, P.WAYS), y = pick(r, P.WAYS), T = P.TEAR(x.s), m = P.minutes(x.k, x.cm);
      if (st.lv === 0) {
        if (i % 4 === 0) { const k = pick(r, P.KINDS), s = pick(r, { freezer: [160, 320, 480], blast: [80, 120], nitro: [4, 8, 12] }[k]); return [`a${s}`, "딸기의 세포 그림이에요. 어떻게 얼린 딸기일까요?", pair(cellPic(s), stack(P.KINDS.map((z) => C[z].name))), `${C[k].name}. ${{ freezer: "알갱이가 크고 뾰족해요", blast: "알갱이가 조금 자랐어요", nitro: "알갱이가 아주 작아요" }[k]}`]; }
        if (i % 4 === 1) return [`b${x.s}`, `${C[x.k].name}${at(x.k)} ${x.cm}겹으로 쌓아 얼렸더니 알갱이가 ${x.s} μm예요. 녹으면 어떻게 될까요?`, pair(berryPic(0, { ice: true }), `<p>50 μm보다 작으면 탱탱,<br>150 μm가 넘으면 흐물흐물</p>${stack(TSTATE)}`), `${TSTATE[T]}`];
        if (i % 4 === 2) { if (P.TEAR(x.s) === P.TEAR(y.s)) return null; return [`c${x.s}-${y.s}`, "녹였을 때 즙이 더 많이 나올 딸기는 어느 것일까요?", `${row([[cellPic(x.s, { num: true }), "가"], [cellPic(y.s, { num: true }), "나"]])}${opt(["가", "나"])}`, `${x.s > y.s ? "가" : "나"}. 알갱이가 커서 벽이 더 많이 찢어졌어요`]; }
        return [`d${x.s}`, "녹은 뒤의 세포 그림이에요. 벽은 어떻게 됐을까요?", pair(cellPic(x.s, { thaw: true }), stack(["거의 그대로예요", "조금 찢어졌어요", "많이 찢어졌어요"])), `${["거의 그대로예요", "조금 찢어졌어요", "많이 찢어졌어요"][T]}. 딸기는 ${TSTATE[T]}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${x.s}`, `딸기를 ${C[x.k].name}${at(x.k)} ${x.cm}겹으로 쌓아 얼렸어요. 알갱이 크기를 구하고, 녹은 딸기의 모습을 골라요`, `${layer([x.k])}<p class="job">1분에 4 μm씩 자라요</p>${ans("알갱이", "μm")}${cols(TSTATE)}`, `4 × ${m} = ${x.s} μm, ${TSTATE[T]}`];
        if (i % 3 === 1) { const L = W3(r, 3); if (!L) return null; return [`f${L.map((q) => q.s)}`, "녹였을 때 즙이 적게 나올 것부터 차례대로 기호를 써요", `${layer()}${L.map((q, j) => `<div class="ln">${"가나다"[j]} ${P.wayName(q)}</div>`).join("")}<div class="ln">${bx()} → ${bx()} → ${bx()}</div>`, `${L.map((q, j) => [q.s, "가나다"[j]]).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join(" → ")} (${L.map((q) => P.minutes(q.k, q.cm)).sort((a, b) => a - b).join("분, ")}분)`]; }
        const s = pick(r, [4, 8, 12, 40, 80, 120, 160, 320, 480]), z = P.TEAR(s); return [`g${s}`, "세포 그림을 보고, 녹은 딸기가 어떻게 될지 이유와 함께 써요", pair(cellPic(s, { num: true }), lines(4)), ["알갱이가 작아 벽이 그대로라서 탱탱해요", "벽이 조금 찢어져 즙이 조금 나오고 조금 물러요", "큰 알갱이가 벽을 찢어 즙이 새고 흐물흐물해요"][z]];
      }
      if (i % 3 === 0) { const L = W3(r, 4); if (!L || !L.some((a) => a.k === "blast" && L.some((b) => b.k === "freezer"))) return null; return [`h${L.map((q) => q.s)}`, "녹였을 때 즙이 적게 나올 것부터 차례대로 기호를 써요", `${layer()}<div class="ln">${L.slice(0, 2).map((q, j) => `${"가나"[j]} ${P.wayName(q)}`).join(", ")}</div><div class="ln">${L.slice(2).map((q, j) => `${"다라"[j]} ${P.wayName(q)}`).join(", ")}</div><div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`, `${L.map((q, j) => [q.s, "가나다라"[j]]).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join(" → ")} (${L.map((q) => P.minutes(q.k, q.cm)).sort((a, b) => a - b).join("분, ")}분)`]; }
      if (i % 3 === 1) { const q = pick(r, P.WAYS.filter((z) => z.s >= 80 && z.s % 80 === 0)), n = int(r, 3, 9); return [`i${q.s}${n}`, `알갱이가 80 μm 커질 때마다 딸기 한 개에서 즙이 1 mL씩 나와요. ${P.wayName(q)}으로 얼린 딸기 ${n}개를 녹이면 즙은 모두 몇 mL일까요?`, `${layer([q.k])}${lines(3)}${ans("즙", "mL")}`, `알갱이 ${q.s} μm, 한 개에 ${q.s / 80} mL. ${q.s / 80} × ${n} = ${q.s / 80 * n} mL`]; }
      const g = pick(r, [50, 90, 130, 150, 170, 210, 250]), c = Math.ceil(g / 40) - 1; return [`j${g}`, `급속 냉동고에서 딸기의 알갱이를 ${g} μm보다 작게 얼리려면 몇 겹까지 쌓아도 될까요? 겹을 더 쌓으면 왜 안 되는지도 써요`, `${layer(["blast"])}${lines(3)}${ans("", "겹")}`, `40 × ${c} = ${40 * c} μm라서 ${c}겹. 더 쌓으면 어는 데 오래 걸려 알갱이가 커져요`];
    });
    return pack({ sub: "큰 알갱이는 세포를 찢어요", how: key("세포는 딸기를 이루는 아주 작은 방이에요", `<div class="mi-how is-food">${row([[cellPic(320), "천천히 얼림"], [cellPic(4), "빨리 얼림"]])}<p>천천히 얼면 알갱이가 <b>크고 뾰족하게</b> 자라<br>세포의 벽을 찢어요. 녹으면 <b>즙이 새서</b> 흐물흐물해요.<br>빨리 얼면 알갱이가 작아서 탱탱해요.<br>한 겹마다 두께 1 cm로 셈해요.<br>${model}</p></div>`, "is-one") }, list);
  }
  const EV = {
    book17: { room: "photo-book17", caption: "아이스크림 연구소예요. 똑같은 반죽을 액체 질소와 냉동실에서 따로 얼렸는데, 질소로 얼린 것만 사르르 녹아요.", marks: [[47.5, 60], [88, 46], [77, 49], [15, 30]], clues: [["photo-book17-1", "질소로 얼린 것", "겉이 매끈하고 혀에서 사르르 녹아요."], ["photo-book17-2", "액체 질소 통", "영하 196도예요. 어른만 다룰 수 있어요."], ["photo-book17-3", "냉동실에서 얼린 것", "반짝이는 얼음 알갱이가 보이고 서걱서걱해요."], ["photo-book17-4", "걸린 시간", "액체 질소는 1분, 냉동실은 5시간이 걸렸어요."]], look: "예: 빨리 얼린 것은 매끈하고, 오래 걸려 얼린 것은 얼음 알갱이가 보여요.",
      guessAsk: "질소로 얼린 것이 더 부드러운 이유는 무엇일까요? 먼저 예상해요", guess: ["큰 그릇", "작은 얼음 알갱이", "더 넣은 우유"], cut: "cut-book17", cuts: ["액체 질소가 반죽의 열을", "순식간에 얼어서 얼음 알갱이가", "기계가 쉬지 않고 저어서", "혀는 작은 알갱이를"], cutKey: ["확 빼앗고 기체가 되어 날아가요.", "자랄 틈이 없어 아주 작아요.", "더 잘게 부수고 공기를 섞어요.", "못 느껴서 부드럽다고 느껴요."],
      who: "왜 더 부드러웠을까요? 어는 빠르기, 얼음 알갱이, 혀를 모두 넣어서 써요", fix: "연구소에 붙일 액체 질소 안전 그림을 그려요", tag: "어른만 다뤄요!", whoKey: "예: 액체 질소에 닿은 반죽은 순식간에 얼어서 얼음 알갱이가 자랄 틈이 없었어요. 알갱이가 아주 작아서 혀가 느끼지 못해 부드러웠어요.", fixKey: "예: 보안경과 장갑을 낀 어른, 활짝 연 창문을 그려요. 손으로 만지지 않기, 연기가 나는 동안에는 먹지 않기를 써요.", event: "질소 아이스크림 사건", same: "질소 아이스크림이 순식간에 얼어 알갱이가 작았던 것처럼" },
    story17: { room: "photo-story17", caption: "딸기밭 옆 딸기 가게예요. 같은 밭에서 딴 딸기를 두 가지 방법으로 얼렸다가 녹였더니, 한 접시만 즙이 흥건해요.", marks: [[44, 48], [54, 62], [84, 72], [15.5, 72]], clues: [["photo-story17-1", "천천히 얼린 딸기", "푹 주저앉고 빨간 즙이 상까지 흘렀어요."], ["photo-story17-2", "빨리 얼린 딸기", "녹았는데도 탱탱하고 즙이 없어요."], ["photo-story17-3", "냉동실과 급속 냉동고", "냉동실은 6시간, 급속 냉동고는 20분 걸렸어요."], ["photo-story17-4", "갓 딴 딸기", "두 접시 모두 이 밭에서 딴 딸기예요."]], look: "예: 같은 밭 딸기인데 얼리는 데 걸린 시간이 달라요. 오래 걸린 쪽만 즙이 나왔어요.",
      guessAsk: "한 접시만 흐물흐물한 이유는 무엇일까요? 먼저 예상해요", guess: ["큰 얼음 알갱이", "덜 익은 딸기", "한쪽만 비친 햇볕"], cut: "cut-story17", cuts: ["냉동실에서는 딸기가", "그동안 얼음 알갱이가", "뾰족한 알갱이가 세포의", "녹으면 찢어진 곳으로"], cutKey: ["6시간 동안 천천히 얼어요.", "크고 뾰족하게 자라요.", "벽을 찢어요.", "즙이 새어 나와 흐물흐물해져요."],
      who: "왜 흐물흐물해졌을까요? 어는 빠르기, 얼음 알갱이, 세포를 모두 넣어서 써요", fix: "탱탱한 언 딸기를 만드는 방법을 그림으로 그려요", tag: "이렇게 얼려요!", whoKey: "예: 냉동실에서 천천히 언 딸기는 얼음 알갱이가 크고 뾰족하게 자라 세포의 벽을 찢었어요. 녹으면서 그 틈으로 즙이 새어 나와 흐물흐물해졌어요.", fixKey: "예: 딸기를 한 겹으로 펼쳐 놓는 그림, 아주 차가운 곳에 넣는 그림을 그려요. 얇게 펼치고 더 차갑게 하면 빨리 얼어서 알갱이가 작아져요.", event: "딸기가 흐물흐물해진 사건", same: "천천히 언 딸기 속에서 얼음 알갱이가 크게 자란 것처럼" }
  };
  const lab = (sec) => `${sec(3, "얼리기 실험. 2 cm 두께예요. 알갱이는 1분에 4 μm씩 자라요. 걸린 시간과 알갱이 크기를 써요", cells(P.KINDS.map((k) => `<b>${C[k].name}</b>${coldPic(k)}<p>1 cm에 ${C[k].per}분</p>${ans("시간", "분")}${ans("알갱이", "μm")}`), "is-cold17"))}${sec(4, "젓기 실험. 320 μm 알갱이예요. 한 번 저을 때마다 반이 돼요. 크기를 쓰고 혀의 느낌을 골라요", cells([1, 2, 3].map((n) => `<b>${n}번 젓기</b>${bowlPic({ n })}${ans("", "μm")}${opt(["서걱서걱", "사르르"])}`), "is-nut"))}${sec(5, "녹이기 실험. 왼쪽은 천천히, 오른쪽은 빨리 얼린 알갱이를 그리고 녹은 모습을 써요", `<div class="mi-pair is-half">${cellPic(320, { blank: true })}${cellPic(4, { blank: true })}</div>${lines(2)}`, "is-grow")}`;
  const labKeys = [["3", "냉동실 80분, 320 μm. 급속 냉동고 20분, 80 μm. 액체 질소 2분, 8 μm"], ["4", "1번 160 μm 서걱서걱, 2번 80 μm 서걱서걱, 3번 40 μm 사르르"], ["5", "천천히 얼린 세포에는 크고 뾰족한 알갱이, 빨리 얼린 세포에는 아주 작은 알갱이를 그려요. 천천히 얼린 쪽은 벽이 찢어져 즙이 새요."]];
  const think = (EVENT, SAME) => [
    [["냉동실에 오래 둔 아이스크림은 처음보다 서걱서걱해요. 문을 자주 여닫으면 더 그래요. 이유를 써요.", lensPic(320, { num: false }), 5, "문을 열 때마다 아이스크림이 조금 녹았다가 다시 천천히 얼어요. 그때마다 얼음 알갱이가 조금씩 커져서 혀에 느껴져요."],
      ["얼음 알갱이를 작게 만드는 방법에 모두 ○를 하고, 이유를 써요.", chips(["얇게 펴서 얼리기", "더 차가운 곳에 넣기", "두껍게 쌓기", "얼리면서 젓기", "천천히 얼리기"]), 2, "얇게 펴서 얼리기, 더 차가운 곳에 넣기, 얼리면서 젓기. 빨리 얼면 자랄 틈이 없고, 저으면 잘게 부서져요."],
      ["딸기 두 개의 세포를 그려요. 왼쪽은 냉동실에서 천천히, 오른쪽은 급속 냉동고에서 빨리 얼렸어요.", row([[cellPic(4, { blank: true }), "천천히"], [cellPic(4, { blank: true }), "빨리"]]), 0, "왼쪽에는 방보다 큰 뾰족한 알갱이와 찢어진 벽을, 오른쪽에는 방마다 작은 알갱이 여러 개를 그려요."]],
    [[`두부를 냉동실에서 얼렸다가 녹이면 구멍이 숭숭 뚫려요. ${EVENT}과 이어서 이유를 써요.`, cellPic(480), 5, `${SAME}, 두부 속의 물도 어는 동안 어는 빠르기에 따라 알갱이의 크기가 달라져요. 냉동실에서는 천천히 얼어 알갱이가 크게 자라고, 녹아 빠져나간 자리가 구멍으로 남아요.`],
      ["액체 질소 그릇 둘레에 하얀 구름이 생겼어요. 친구가 「저게 질소야!」라고 했어요. 바르게 고쳐 줘요.", coldPic("nitro"), 5, "질소는 색이 없어서 눈에 보이지 않아요. 하얀 구름은 공기 속 수증기가 갑자기 차가워져서 생긴 아주 작은 물방울이에요."],
      ["생선을 잡은 배에는 아주 차가운 급속 냉동고가 있어요. 왜 보통 냉동실을 쓰지 않을까요?", coldPic("blast"), 5, "빨리 얼리면 얼음 알갱이가 작아서 살 속의 세포가 덜 찢어져요. 녹였을 때 물이 적게 빠지고 살이 탱탱해요."]],
    [["알갱이는 반으로 쪼갤 때마다 개수가 2배가 된다고 해요. 400 μm 알갱이 1개를 50 μm보다 작아질 때까지 가장 적게 저으면 모두 몇 개가 될까요? 푸는 과정을 써요.", chainPic([400, 200, null]), 5, "400 → 200 → 100 → 50 → 25이니 4번 저어요. 개수는 1 → 2 → 4 → 8 → 16이라 16개예요. 이해를 돕는 모형이에요."],
      ["얼리는 두께와 얼음 알갱이의 크기가 어떤 관계인지 알아보려고 해요. 실험을 계획해요.", img("pick-quick", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 반죽의 두께. 같게 할 것: 반죽의 종류, 냉동실의 온도와 자리, 담는 그릇. 잴 것: 다 어는 데 걸린 시간, 돋보기로 본 알갱이의 크기나 만졌을 때의 거친 정도."],
      ["얼린 블루베리를 녹이지 않고 바로 갈면 주스가 묽지 않아요. 천천히 녹이면 즙이 먼저 흘러나와요. 이 즙을 버리지 않고 쓰는 방법과 즙이 덜 나오게 얼리는 방법을 써요.", berryPic(2), 5, "예: 흘러나온 즙은 소스나 음료에 넣어 써요. 즙이 덜 나오게 하려면 한 겹으로 얇게 펼치고 아주 차가운 곳에서 빨리 얼려요."]]
  ];
  void long; return { gens: { quick, stir, thaw }, EV, lab, labKeys, think };
}
