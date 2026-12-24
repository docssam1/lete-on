// 에너지 방 8번(바람길)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=26";
import { rng } from "../../optics.js?v=26";
import { gapPic, pinPic, towerPic, mapPic, umbPic, doPic } from "./draw.js?v=26";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, job, chips, row, fill, pack, stack, cells, bx, st, pair } = K, N8 = P.NAMES, sum = (h) => h.reduce((s, _, i) => s + P.push(h, i), 0), fl = (a) => [...a].sort((x, y) => x - y).map((i) => `${i + 1}층`).join(", ");
  const CSS = "<style>.s8 .mi{height:var(--h)}.mi-pair.is-t8{grid-template-columns:48mm minmax(0,1fr);gap:2.5mm}.mi-pair.is-t8>.mi{height:43mm}.mi-pair.is-t8 p{font-size:11.5pt}.mi-row .mi.is-gap8{height:19mm}.mi-row:has(.is-tower8) .mi{height:33mm}.mi-how.is-w8 .mi{height:28mm}.mi-how.is-t8 .mi{height:36mm}.mi-pair>.mi.is-pin8{height:32mm}.mi-pair>.mi.is-do8{height:32mm}.mi-pair>.mi.is-umb8{height:30mm}.mi-how{gap:5mm}</style>", S8 = (x, h = 30) => `<div class="s8" style="--h:${h}mm">${x}</div>`;
  const ROAD = [6, 8, 9, 10, 12, 15], road = (r, max = 4) => { const E = pick(r, ROAD), v = int(r, 1, max), w = int(r, 2, E - 1); return E * v % w || E * v / w > 24 || E > 12 ? null : { E, v, w, F: E * v, u: E * v / w }; };
  function alley(r) {
    const list = fill(st.n, (i) => {
      const q = road(r); if (!q) return null; const { E, v, w, F, u } = q;
      if (st.lv === 0) {
        if (i % 4 === 0) return [`a${E}${v}${w}`, `폭 ${E} m인 길에 초속 ${v} m 바람이 불어와요. 틈에서는 초속 몇 m일까요?`, `${S8(gapPic({ E, w, v: `초속 ${v} m`, et: `${E} m`, wt: `${w} m` }), 34)}<div class="ln">${E} × ${v} = ${bx()}, ${bx()} ÷ ${w} = ${bx()}</div>`, `${E} × ${v} = ${F}, ${F} ÷ ${w} = 초속 ${u} m`];
        if (i % 4 === 1) { const m = int(r, 2, E - 1); if (m === w) return null; return [`b${E}${w}${m}`, "같은 양의 바람이 두 길로 불어요. 틈에서 바람이 더 빠른 길은?", `${row([[gapPic({ E, w, flow: false, wt: `${w} m` }), "가"], [gapPic({ E, w: m, flow: false, wt: `${m} m` }), "나"]])}${opt(["가", "나"])}`, `${w < m ? "가" : "나"}. 틈이 좁을수록 바람이 빨라요.`]; }
        if (i % 4 === 2) { const k = pick(r, [2, 3, 4]); if (E % k || E / k < 2) return null; return [`c${E}${k}`, `길의 폭이 ${E} m에서 ${E / k} m로 줄었어요. 바람은 몇 배 빨라질까요?`, `${S8(gapPic({ E, w: E / k, et: `${E} m`, wt: `${E / k} m` }), 30)}${ans("", "배")}`, `${E} ÷ ${E / k} = ${k}배`]; }
        return [`d${E}${v}${w}`, `표의 빈칸을 채워요. 폭과 빠르기를 곱하면 늘 같아요`, `${S8(gapPic({ E, w, et: `${E} m`, wt: `${w} m` }), 28)}<div class="ln">넓은 길 ${E} × ${v} = ${bx()}</div><div class="ln">좁은 틈 ${w} × ${bx()} = ${bx()}</div>`, `${F} / ${w} × ${u} = ${F}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) return [`e${E}${v}${w}`, `폭 ${E} m, 초속 ${v} m인 바람이 틈에서 초속 ${u} m가 되었어요. 틈의 폭은 몇 m일까요?`, `${S8(gapPic({ E, w, v: `초속 ${v} m`, u: `초속 ${u} m`, et: `${E} m` }), 34)}${ans("틈의 폭", "m")}`, `${E} × ${v} = ${F}, ${F} ÷ ${u} = ${w} m`];
        if (i % 3 === 1) { const W3 = [2, 3, 4, 5, 6, 8].filter((x) => F % x === 0 && x < E); if (W3.length < 3) return null; const a = shuffle(r, W3).slice(0, 3).sort((x, y) => y - x); return [`f${E}${v}${a}`, `폭 ${E} m인 길에 초속 ${v} m 바람이 와요. 틈의 폭마다 바람의 빠르기를 써요`, `${job(`${E} × ${v} = ${F}`)}${a.map((x) => `<div class="ln">폭 ${x} m → 초속 ${bx()} m</div>`).join("")}`, a.map((x) => `${x} m → ${F / x}`).join(", ")]; }
        if (u === v) return null; return [`g${E}${v}${w}`, `폭 ${E} m, 초속 ${v} m인 바람이 폭 ${w} m인 틈을 지나요. 초속 몇 m만큼 빨라질까요?`, `${S8(gapPic({ E, w, et: `${E} m`, wt: `${w} m` }), 28)}${lines(1)}${ans("", "m")}`, `${F} ÷ ${w} = ${u}, ${u} − ${v} = ${u - v} m`];
      }
      if (i % 3 === 0) { const need = int(r, 3, 11), a = Math.floor(F / need); if (a < 2 || a >= E) return null; return [`h${E}${v}${need}`, `폭 ${E} m, 초속 ${v} m인 바람이 와요. 바람개비는 초속 ${need} m부터 돌아요. 틈은 가장 넓게 몇 m일까요? (자연수로)`, pair(pinPic(2), `${lines(3)}${ans("", "m")}`), `${F} ÷ ${need}에서 ${a} m. ${a} m면 초속 ${P.tidy(F / a)} m, ${a + 1} m면 초속 ${P.tidy(F / (a + 1))} m`]; }
      if (i % 3 === 1) { const b = int(r, 2, 12); if (b === w || b >= E || F % b) return null; return [`j${E}${v}${w}${b}`, `폭 ${E} m인 길에 초속 ${v} m 바람이 와서, 폭 ${w} m인 틈과 폭 ${b} m인 틈을 차례로 지나요. 두 틈의 빠르기는?`, `${lines(3)}<div class="ln">초속 ${bx()} m, 초속 ${bx()} m</div>`, `${F} ÷ ${w} = ${u}, ${F} ÷ ${b} = ${F / b}`]; }
      const t = int(r, 2, 6); return [`k${E}${v}${w}${t}`, `폭 ${E} m, 초속 ${v} m인 바람이 폭 ${w} m인 골목으로 들어가요. 골목 길이가 ${u * t} m라면, 꽃잎은 몇 초 만에 지나갈까요?`, `${lines(3)}${ans("", "초")}`, `골목 안은 ${F} ÷ ${w} = 초속 ${u} m, ${u * t} ÷ ${u} = ${t}초`];
    });
    return pack({ sub: "틈을 바꿔 바람을 맞춰요", how: key("같은 양의 공기가 좁은 곳을 지나면 빨라져요", `<div class="mi-how is-w8">${gapPic({ E: 12, w: 4, v: "초속 2 m", u: "초속 6 m", et: "12 m", wt: "4 m" })}<p>폭 × 빠르기는 <b>늘 같아요</b>.<br>넓은 길 12 × 2 = 24<br>좁은 틈 4 × <b>6</b> = 24<br><small>이해를 돕는 모형이에요.</small></p></div>${CSS}`, "is-one") }, list);
  }
  function hole(r) {
    const list = fill(st.n, (i) => {
      const q = P.holePuzzle(st.lv, r), T = sum(q.h), id = `${q.h}${q.locks}${q.limit}`;
      if (st.lv === 0) {
        if (i % 4 === 0) { const o = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, int(r, 1, 2)), rest = q.h.map((_, j) => (o.includes(j) ? 0 : P.push(q.h, j))); return [`a${q.h}${o}`, "구멍 낸 층은 바람이 지나가요. 빌딩을 미는 힘은 모두 몇 칸일까요?", pair(towerPic({ h: q.h, open: o }), `<p>숫자를 모두 더해요</p>${lines(1)}${ans("모두", "칸")}`, "is-t8"), `${rest.filter(Boolean).join(" + ")} = ${rest.reduce((a, b) => a + b)}칸`]; }
        if (i % 4 === 1) { const m = Math.max(...q.h.map((_, j) => P.push(q.h, j))), at = q.h.map((_, j) => j).filter((j) => P.push(q.h, j) === m); if (at.length !== 1) return null; return [`b${q.h}`, "구멍을 하나만 낸다면 몇 층이 가장 좋을까요?", pair(towerPic({ h: q.h }), `<p>미는 힘을 가장 많이 줄여요</p>${ans("", "층")}<div class="ln">${T} → ${bx()} 칸</div>`, "is-t8"), `${at[0] + 1}층. ${T} − ${m} = ${T - m}칸`]; }
        if (i % 4 === 2) return [`c${id}`, `미는 힘을 ${q.limit}칸 이하로 줄여요. 구멍을 가장 적게 낼 층에 ○를 해요`, pair(towerPic({ h: q.h }), `<p>지금은 모두 ${T}칸</p>${ans("구멍", "개")}`, "is-t8"), `${fl(q.answer.open)}, ${q.k}개. ${P.total(q.h, q.answer.open)}칸이 돼요`];
        const o = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, 2).sort(), a = P.push(q.h, o[0]), b = P.push(q.h, o[1]); if (a === b) return null; return [`d${q.h}${o}`, `${o[0] + 1}층과 ${o[1] + 1}층 가운데 어디에 구멍을 내면 빌딩이 덜 밀릴까요?`, pair(towerPic({ h: q.h }), `${stack([`${o[0] + 1}층`, `${o[1] + 1}층`])}`, "is-t8"), `${(a > b ? o[0] : o[1]) + 1}층. ${Math.max(a, b)}칸이 줄어요`];
      }
      if (st.lv === 1) {
        if (i % 2 === 0) return [`e${id}`, `미는 힘을 ${q.limit}칸 이하로 줄여요. 사람이 사는 「집」 층은 뚫을 수 없어요. 구멍을 가장 적게 낼 층은?`, pair(towerPic({ h: q.h, locks: q.locks }), `<p>지금은 모두 ${T}칸</p>${lines(2)}${ans("구멍", "개")}`, "is-t8"), `${fl(q.answer.open)}, ${q.k}개. ${P.total(q.h, q.answer.open)}칸이 돼요`];
        const free = [0, 1, 2, 3, 4, 5].filter((j) => !q.locks.includes(j)), o = shuffle(r, free).slice(0, 2), v = P.total(q.h, o), ok = v <= q.limit; if (i % 4 === 1 !== ok) return null; return [`f${id}${o}`, `${fl(o)}에 구멍을 냈어요. 미는 힘이 ${q.limit}칸 이하가 되었을까요?`, pair(towerPic({ h: q.h, open: o, locks: q.locks }), `${lines(1)}${ans("모두", "칸")}${stack(["됐어요", "더 줄여야 해요"])}`, "is-t8"), `${v}칸. ${ok ? "됐어요" : `${v - q.limit}칸 더 줄여야 해요`}`];
      }
      if (i % 2 === 0) return [`g${id}`, `미는 힘은 크기 × 바람이에요. ${q.limit}칸 이하가 되게 구멍을 가장 적게 내요. 구멍끼리 붙으면 안 돼요`, pair(towerPic({ h: q.h, locks: q.locks, num: "mul" }), `<p>집은 뚫을 수 없어요</p>${lines(2)}<div class="ln">${bx("is-wide")} 층</div>`, "is-t8"), `${fl(q.answer.open)}, ${q.k}개. ${T}칸에서 ${P.total(q.h, q.answer.open)}칸이 돼요`];
      const W = P.ways(q).filter((a) => a.length === q.k).sort((a, b) => P.total(q.h, a) - P.total(q.h, b)), top = [0, 1, 2, 3, 4, 5].filter((j) => !q.locks.includes(j)).sort((a, b) => P.push(q.h, b) - P.push(q.h, a)).slice(0, 2); if (Math.abs(top[0] - top[1]) !== 1) return null; return [`h${id}`, `준이는 바람을 가장 많이 받는 ${fl(top)}에 구멍을 내려고 해요. 구멍끼리 붙으면 왜 안 될까요? 다른 방법도 써요`, pair(towerPic({ h: q.h, locks: q.locks, num: "mul" }), lines(4), "is-t8"), `붙은 두 층이 한꺼번에 비면 벽과 기둥이 약해져요. 예: ${fl(W[0])}에 내면 ${P.total(q.h, W[0])}칸이 돼요.`];
    });
    return pack({ sub: "구멍을 가장 적게 내요", how: key("구멍으로 바람이 지나가면 덜 밀려요", `<div class="mi-how is-t8">${towerPic({ h: [1, 1, 2, 1, 2, 1], open: [4] })}<p>높은 층, 큰 층일수록 바람을 <b>많이</b> 받아요.<br>숫자는 바람이 미는 힘이에요.<br>구멍을 낸 층은 <b>0</b>이 돼요.<br>5층에 내면 17칸이 11칸으로 줄어요.<br><small>칸 수는 이해를 돕는 모형 값이에요.</small></p></div>${CSS}`, "is-one") }, list);
  }
  const wi = (s) => (s.nook ? "막다른 골목" : `폭 ${s.w}칸`);
  function spotwind(r) {
    const D = shuffle(r, P.DOS), mk = P.makeMap, list = fill(st.n, (i) => {
      if (st.lv === 0) {
        const q = mk.one(r), k = `${q.m.w}${q.m.y}${q.want}`; if (i % 4 === 3) { const s = int(r, 0, 4); if (q.spots[s].nook) return null; if (s === q.spots.reduce((m, x, j) => (!x.nook && (q.spots[m].nook || x.w < q.spots[m].w) ? j : m), 0)) return null; return [`c${k}${s}`, `${N8[s]} 자리의 길은 폭이 몇 칸일까요? 바람이 더 센 자리도 하나 써요`, `${S8(mapPic(q), 40)}<div class="ln">폭 ${bx()} 칸, 더 센 자리 ${bx()}</div>`, `${q.spots[s].w}칸, ${q.spots.map((x, j) => (!x.nook && x.w < q.spots[s].w ? N8[j] : "")).filter(Boolean).join(" · ")} 가운데 하나`]; }
        return [`a${k}`, q.want === "calm" ? "바람이 가장 약한 곳은 어디일까요?" : "바람이 가장 센 곳은 어디일까요?", `${S8(mapPic(q), 41)}${opt(N8)}`, `${N8[q.a]}. ${q.want === "calm" ? "막다른 골목 안이라 바람이 지나가지 않아요." : `길의 폭이 ${q.spots[q.a].w}칸으로 가장 좁아요.`}`];
      }
      if (st.lv === 1) {
        if (i % 2 === 0) { const q = mk.all(r); return [`b${q.m.w}${q.m.y}${q.X}`, `들어오는 바람은 폭 ${q.m.w[0]}칸에서 초속 ${q.entry} m예요. 바람이 초속 ${q.X} m이거나 더 센 곳에 모두 ○를 해요`, `${S8(mapPic(q, { entry: q.entry }), 38)}${opt(N8.slice(0, q.spots.length))}`, `${q.a.map((j) => N8[j]).join(", ")}. 폭이 ${24 / q.X}칸이거나 더 좁은 곳`]; }
        const q = mk.one(r); if (q.want === "calm" || q.m.nook) return null; const o = q.spots.map((s, j) => [s.w, j]).sort((a, b) => a[0] - b[0]).map((x) => N8[x[1]]); return [`d${q.m.w}${q.m.y}`, "바람이 센 곳부터 차례대로 써요", `${S8(mapPic(q), 40)}<div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`, o.join(" → ")];
      }
      if (i % 3 === 0) { const q = mk.ratio(r); return [`e${q.m.w}${q.m.y}${q.given}${q.a}`, `${N8[q.given]}의 바람은 초속 ${q.v} m예요. 초속 ${q.to} m인 곳을 찾아요`, `${S8(mapPic(q, { given: { [q.given]: q.v } }), 38)}<div class="ln">${N8[q.given]}: ${bx()} × ${q.v} = ${bx()}</div>${opt(N8)}`, `${N8[q.a]}. ${q.spots[q.given].w} × ${q.v} = ${q.F}, ${q.F} ÷ ${q.spots[q.a].w} = ${q.to}`]; }
      if (i % 3 === 1) { const q = D[((i / 3) | 0) % D.length]; return [`f${q.t}`, `${q.t}. 어떤 방법이 좋을까요? 이유도 써요`, `${stack(shuffle(r, [q.a, ...q.b]))}${lines(2)}`, `${q.a}. ${q.why}`]; }
      const q = mk.one(r), s = q.spots.findIndex((x) => x.nook); if (s < 0) { const f = q.a; return [`h${q.m.w}${q.m.y}`, `${N8[f]}에서 우산이 뒤집혔어요. 이유를 길의 폭으로 설명해요`, `${S8(mapPic(q), 36)}${lines(2)}`, `길의 폭이 ${q.spots[f].w}칸으로 가장 좁아서, 같은 양의 공기가 지나가며 빨라졌어요.`]; } return [`g${q.m.w}${q.m.y}`, `${N8[s]} 자리는 좁은데도 바람이 거의 없어요. 이유를 써요`, `${S8(mapPic(q), 36)}${lines(2)}`, "막다른 골목이라 바람이 빠져나갈 길이 없어요. 지나가는 공기가 없으니 잔잔해요."];
    });
    return pack({ sub: "위에서 본 거리에서 찾아요", how: key("길이 좁아지는 곳에서 바람이 세져요", `<div class="mi-how is-t8">${mapPic(HOWQ, { flow: true, mark: [3] })}<p>세로로 <b>몇 칸</b>인지 세면 길의 폭이에요.<br>라는 <b>2칸</b>으로 가장 좁아서 바람이 가장 세요.<br>다는 <b>막다른 골목</b>이라 바람이 지나가지<br>않아서 잔잔해요.</p></div>${CSS}`, "is-one") }, list);
  }
  const HM = { w: [6, 3, 5, 2, 7], y: [2, 4, 3, 5, 1], nook: { i: 2, side: "up" } }, HOWQ = { m: HM, spots: HM.w.map((w, i) => (i === 2 ? { at: P.nookAt(HM), w: 0, nook: true } : { at: [i + 0.5, HM.y[i] + w / 2], w })) };
  const EV = {
    book8: { room: "photo-book8", caption: "높이가 같은 두 빌딩에 똑같은 바람을 불었더니, 구멍 없는 빌딩만 흔들렸어요.", marks: [[54, 49], [16, 72], [78, 74], [10, 46]], clues: [["photo-book8-1", "빌딩의 구멍", "위쪽이 뻥 뚫려서 바람이 지나가요."], ["photo-book8-2", "쓰러진 나무", "구멍 없는 빌딩의 발밑이에요."], ["photo-book8-3", "멀쩡한 나무", "구멍 있는 빌딩의 발밑이에요."], ["photo-book8-4", "바람 기계", "두 대가 똑같은 바람을 불어요."]], look: "예: 바람은 똑같은데 구멍 없는 빌딩 쪽의 나무만 쓰러졌어요. 구멍으로 바람이 지나가는 것 같아요.",
      guessAsk: "빌딩에 구멍을 낸 이유는 무엇일까요? 먼저 예상해요", guess: ["새 쉼터", "햇빛", "바람길"], cut: "cut-book8", cuts: ["높은 곳에서 부는 센 바람은", "구멍이 있으면 바람 일부가", "구멍이 없는 빌딩은 바람이", "그래서 구멍 뚫린 빌딩의 발밑은"], cutKey: ["빌딩 벽에 부딪혀요.", "구멍으로 빠져나가요.", "벽을 타고 아래로 쏟아져요.", "바람이 약해서 잔잔해요."],
      who: "빌딩에 구멍을 내면 무엇이 좋을까요? 바람, 구멍, 미는 힘을 모두 넣어서 써요", fix: "바람에 덜 흔들리는 나만의 빌딩을 그려요", tag: "바람아 지나가!", whoKey: "예: 높은 곳의 센 바람이 구멍으로 지나가서 빌딩을 미는 힘이 줄어요. 벽을 타고 아래로 내려오는 바람도 약해져서 거리가 잔잔해요.", fixKey: "예: 위쪽에 구멍을 낸 빌딩, 모서리가 둥근 빌딩, 비틀린 빌딩을 그리고 바람이 지나가는 길을 화살표로 그려요.", event: "빌딩에 구멍을 낸 이야기", same: "빌딩의 구멍으로 바람이 지나가서 덜 밀린 것처럼" },
    story8: { room: "photo-story8", caption: "보슬비가 내리는 봄날의 가게 거리예요. 높은 두 건물 사이에 들어서자 우산이 뒤집혔어요.", marks: [[57, 34], [69, 71], [38, 76], [11, 41]], clues: [["photo-story8-1", "뒤집힌 우산", "두 건물 사이에서 훌렁 뒤집혔어요."], ["photo-story8-2", "멀쩡한 우산", "바로 옆 모자 가게 앞이에요."], ["photo-story8-3", "바람개비", "틈 앞의 바람개비가 쌩쌩 돌아요."], ["photo-story8-4", "거리 안내판", "넓은 광장이 건물 사이에서 좁아져요."]], look: "예: 건물 사이에서만 바람이 세요. 안내판을 보니 그곳의 길이 가장 좁아요.",
      guessAsk: "우산이 뒤집힌 이유는 무엇일까요? 먼저 예상해요", guess: ["좁은 틈", "낡은 우산", "빗방울"], cut: "cut-story8", cuts: ["높은 두 건물 쪽으로", "같은 바람이 들어와도 좁은 틈은", "많은 공기가 좁은 곳을 지나려면", "빨라진 바람이"], cutKey: ["우산을 쓰고 걸어가요.", "넓은 길보다 바람이 빨라요.", "더 빨리 움직여야 해요.", "우산을 확 밀어 뒤집어요."],
      who: "우산은 왜 뒤집혔을까요? 건물, 좁은 틈, 바람의 빠르기를 모두 넣어서 써요", fix: "바람이 센 날의 안전 안내판을 그려요", tag: "바람 조심!", whoKey: "예: 높은 건물에 막힌 바람이 두 건물 사이의 좁은 틈으로 몰렸어요. 같은 양의 공기가 좁은 곳을 지나며 빨라져서 우산을 뒤집었어요.", fixKey: "예: 우산을 접는 그림, 비옷을 입은 그림, 간판에서 멀리 떨어져 걷는 그림을 그려요.", event: "우산이 뒤집힌 사건", same: "두 건물 사이의 좁은 틈에서 바람이 빨라진 것처럼" }
  };
  const LH = [[1, 2, 1, 2, 2, 1], [2, 1, 1, 2, 1, 2]], LL = [12, 9], LK = LH.map((h, i) => P.ways({ h, locks: [], apart: false }).filter((a) => P.total(h, a) <= LL[i]).sort((a, b) => a.length - b.length || P.total(h, a) - P.total(h, b))[0]), LM = P.makeMap.one(rng(5));
  const lab = (sec) => `${sec(3, "바람길 실험. 폭 12 m인 길에 초속 2 m 바람이 와요. 틈의 폭마다 바람의 빠르기를 써요", cells([6, 4, 2].map((w) => `<b>틈 ${w} m</b>${gapPic({ E: 12, w, wt: `${w} m` })}${ans("초속", "m")}`), "is-lab8"))}${sec(4, "빌딩 실험. 구멍을 가장 적게 내서 미는 힘을 줄여요. 구멍 낼 층에 ○를 해요", cells(LH.map((h, i) => `<b>${LL[i]}칸 이하로</b>${towerPic({ h })}<p>지금은 ${sum(h)}칸</p>`), "is-lab8t"))}${sec(5, "위에서 본 거리예요. 바람이 가장 센 곳에 ○를 하고, 이유를 써요", `<div class="mi-pair is-map8p">${mapPic(LM)}<div>${opt(N8)}${lines(4)}</div></div>`, "is-grow")}<style>.mi-cells.is-lab8 .mi{height:31mm}.mi-cells.is-lab8>div{padding:1.6mm;gap:.8mm}.mi-cells.is-lab8t .mi{height:54mm}.mi-cells.is-lab8t>div{padding:1.4mm;gap:.5mm}.mi-pair.is-map8p{grid-template-columns:100mm minmax(0,1fr);gap:4mm}.mi-pair.is-map8p>.mi{height:55mm}.think .mi-row .mi.is-tower8{height:46mm}</style>`;
  const labKeys = [["3", "12 × 2 = 24, 초속 4 m, 6 m, 12 m"], ["4", `왼쪽 ${fl(LK[0])} / 오른쪽 ${fl(LK[1])}. 바람을 많이 받는 층부터 봐요.`], ["5", `${N8[LM.a]}. ${LM.want === "calm" ? "" : `길의 폭이 ${LM.spots[LM.a].w}칸으로 가장 좁아서 바람이 몰려 빨라져요.`}`]];
  const think = (EVENT, SAME) => [
    [["수도꼭지에 끼운 호스 끝을 손가락으로 조금 막으면 물이 멀리 뻗어 나가요. 이유를 써요.", gapPic({ E: 12, w: 3 }), 5, "물이 나갈 구멍이 좁아져서 물이 더 빨라져요. 빨라진 물은 더 멀리 날아가요. 바람이 좁은 틈에서 빨라지는 것과 비슷해요."],
      ["바람이 아주 센 날에 해도 좋은 일에 모두 ○를 하고, 이유를 써요.", chips(["우산 접기", "간판 밑에 서기", "비옷 입기", "창문 꼭 닫기", "옥상에서 놀기"]), 2, "우산 접기, 비옷 입기, 창문 꼭 닫기. 간판은 떨어질 수 있고, 옥상처럼 높은 곳은 바람이 더 세서 위험해요."],
      ["빌딩 두 개에 왼쪽에서 바람이 불어와요. 바람이 가는 길을 화살표로 그려요. 오른쪽 빌딩은 5층에 구멍이 있어요.", row([[towerPic({ h: [1, 1, 2, 2, 2, 1], num: "", wind: false }), "구멍 없음"], [towerPic({ h: [1, 1, 2, 2, 2, 1], num: "", open: [4], wind: false }), "구멍 있음"]]), 0, "구멍이 없는 빌딩은 벽에 부딪힌 화살표가 아래로 꺾여 내려와요. 구멍이 있는 빌딩은 5층의 화살표가 반대쪽으로 지나가고, 내려오는 화살표가 줄어요."]],
    [[`골짜기의 좁은 길목에는 풍차를 많이 세워요. ${EVENT}과 이어서 이유를 써요.`, doPic("mill"), 5, `${SAME.includes("구멍") ? "빌딩의 구멍으로 바람이 모여 지나가는 것처럼" : SAME}, 골짜기의 좁은 길목에서도 바람이 몰려 빨라져요. 빠른 바람이 풍차를 더 힘차게 돌려서 전기를 많이 만들 수 있어요.`],
      ["어떤 친구가 빌딩의 구멍은 바람을 없애는 것이라고 했어요. 친구의 생각에서 잘못된 점을 써요.", doPic("hole"), 5, "바람이 없어지는 것이 아니에요. 바람 일부가 빌딩에 부딪히지 않고 구멍으로 지나갈 뿐이에요. 그래서 빌딩을 미는 힘과 아래로 꺾이는 바람이 줄어요."],
      ["높은 빌딩은 모서리를 둥글게 하거나 몸통을 비틀어 짓기도 해요. 네모반듯한 빌딩보다 무엇이 좋은지 써요.", doPic("round"), 5, "네모난 모서리를 지난 바람은 양옆에서 번갈아 소용돌이를 만들어 빌딩을 흔들어요. 둥글거나 비틀리면 소용돌이가 박자를 맞추지 못해서 덜 흔들려요."]],
    [["폭 12 m인 길에 초속 3 m 바람이 불어요. 우산은 초속 10 m부터 뒤집힌대요. 두 건물 사이의 틈은 적어도 몇 m보다 넓게 남겨야 할까요? 푸는 과정을 써요. (모형으로 셈해요)", umbPic(true), 5, "12 × 3 = 36이고, 틈의 빠르기는 36 ÷ 폭이에요. 36 ÷ 10 = 3.6이니까 틈이 3.6 m보다 넓으면 초속 10 m보다 느려요."],
      ["틈의 폭에 따라 바람의 빠르기가 어떻게 달라지는지 알아보는 실험을 계획해요. 상자 두 개와 선풍기, 바람개비를 써요. 선풍기 날개에는 손을 대지 않아요.", img("pick-alley", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 두 상자 사이의 폭. 같게 할 것: 선풍기의 세기와 자리, 상자의 크기, 바람개비의 자리. 잴 것: 10초 동안 바람개비가 돈 횟수. 양옆과 위로 새는 바람이 있어서, 곱이 꼭 같지는 않을 수 있어요."],
      ["새 도시에 높은 빌딩 네 개를 지으려고 해요. 거리에 센 바람이 불지 않게 하려면 어떻게 지어야 할까요? 위에서 본 그림과 글로 나타내요.", doPic("tree"), 5, "빌딩끼리 멀찍이 떨어뜨려 좁은 틈을 만들지 않아요. 위쪽에 구멍을 내거나 모서리를 둥글게 하고, 빌딩 발밑에는 나무와 바람막이 울타리를 세워요."]]
  ];
  return { gens: { alley, hole, spotwind }, EV, lab, labKeys, think };
}
