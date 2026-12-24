// 에너지 방 10번(공기층과 열)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=22";
import { wearPic, slicePic, padPic, iglooPic, cocoaPic, bearPic, doPic } from "./draw.js?v=22";
import { thermo } from "../svg.js?v=22";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, job, chips, row, fill, pack, stack, cells, bx, st, pair } = K, W = P.WEAR, IDS = P.IDS, T = P.tidy, nm = (a) => a.map((k) => W[k].name).join(", "), cold = P.cold;
  const CSS = "<style>.s10 .mi{height:var(--h)}.mi-row.is-w10{gap:2.4mm;align-items:end}.mi-row.is-w10 .mi{height:21mm!important}.mi-row.is-w10 figure{font-size:11pt}.mi-row.is-p10 .mi{height:23mm!important}.mi-row.is-p10{gap:3mm}.mi-pair.is-g10{grid-template-columns:52mm minmax(0,1fr);gap:3mm}.mi-pair.is-g10>.mi{height:32mm}.mi-pair.is-d10{grid-template-columns:31mm minmax(0,1fr);gap:2mm}.mi-pair.is-d10>.mi{height:25mm!important}.mi-pair.is-d10 .opt3{font-size:10.8pt}.mi-row.is-w10:not(:has(> :nth-child(4))) .mi{height:27mm!important}.mi-row.is-p10:not(:has(> :nth-child(4))) .mi{height:27mm!important}.mi-how.is-10 .mi{height:27mm}.mi-how.is-g .mi{height:34mm}.mi-how{gap:5mm}.mi-pair>.mi.is-cocoa10{height:30mm}.mi-pair>.mi.is-do10{height:30mm}.mi-pair>.mi.is-bear10{height:36mm}.mi-row .mi.is-bear10{height:30mm}</style>", S10 = (x, h = 24) => `<div class="s10" style="--h:${h}mm">${x}</div>`, coats = (a, wet = []) => row(a.map((k) => [wearPic(k, { wet: wet.includes(k) }), W[k].name]), "is-w10"), pads = (S, o) => row(S.map((s, i) => [padPic(s, o), P.LET[i]]), "is-p10"), some = (r, n) => shuffle(r, IDS).slice(0, n).sort((a, b) => IDS.indexOf(a) - IDS.indexOf(b));
  function layer(r) {
    const list = fill(st.n, (i) => {
      if (st.lv === 0) {
        if (i % 4 === 0) { const a = some(r, int(r, 2, 3)), n = P.airOf(a); if (24 % (n + 1)) return null; return [`a${a}`, "곰이 이 옷을 모두 입었어요. 공기층은 몇 겹이고, 10분에 몇 도 식을까요?", `${coats(a)}<div class="ln">${bx()} 겹, 24 ÷ ${bx()} = ${bx()} 도</div>`, `${n}겹, 24 ÷ ${n + 1} = ${24 / (n + 1)}도`]; }
        if (i % 4 === 1) { const n = pick(r, [0, 1, 2, 3, 5, 7]), from = 10 * int(r, 4, 9), d = 24 / (n + 1); return [`b${n}${from}`, `공기층이 ${n ? `${n}겹` : "없는 옷"}이에요. 처음 ${from}도이던 물은 10분 뒤 몇 도가 될까요?`, `${S10(slicePic(n, { q: true }), 25)}${ans("10분 뒤", "도")}`, `24 ÷ ${n + 1} = ${d}, ${from} − ${d} = ${from - d}도`]; }
        if (i % 4 === 2) { const a = some(r, 2), b = some(r, 2), x = P.airOf(a), y = P.airOf(b); if (x === y || a.some((k) => b.includes(k))) return null; return [`c${a}-${b}`, "가와 나 가운데 더 천천히 식는 옷차림은 어느 것일까요?", `${row([...a.map((k, j) => [wearPic(k), j ? "" : "가"]), ...b.map((k, j) => [wearPic(k), j ? "" : "나"])].map(([p, c], j) => [p, c || (j < 2 ? "가" : "나")]), "is-w10")}${opt(["가", "나"])}`, `${x > y ? "가" : "나"}. 공기층이 가는 ${x}겹, 나는 ${y}겹이에요.`]; }
        const q = P.layerPuzzle(0, r); return [`d${q.offer}${q.need}`, `10분에 ${q.goal}도만 식게 하려고 해요. 입을 옷에 모두 ○를 해요`, `${coats(q.offer)}<div class="ln">필요한 공기층 ${bx()} 겹</div>`, `${q.need}겹. ${nm(q.answer.on)}`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { const q = P.layerPuzzle(1, r); return [`e${q.offer}${q.wet}${q.need}`, `10분에 ${q.goal}도까지만 식어야 해요. 옷을 가장 적게 고르면 무엇일까요? 젖은 옷은 공기층이 0겹이에요`, `${coats(q.offer, q.wet)}<div class="ln">${bx("is-wide")} (${bx()} 벌)</div>`, `공기층 ${q.need}겹이 필요해요. ${nm(q.answer.on)}, ${q.k}벌`]; }
        if (i % 3 === 1) { const d = pick(r, [12, 8, 6, 4, 3, 2]), from = 10 * int(r, 5, 9); return [`f${d}${from}`, `${from}도이던 코코아가 10분 뒤에 ${from - d}도가 되었어요. 공기층은 몇 겹일까요?`, pair(cocoaPic(true), `${lines(2)}${ans("공기층", "겹")}`), `${from} − ${from - d} = ${d}도 식음, 24 ÷ ${d} = ${24 / d}, ${24 / d} − 1 = ${24 / d - 1}겹`]; }
        const a = some(r, 3), w = pick(r, a), n = P.airOf(a, [w]), m = P.airOf(a); if (24 % (n + 1) || 24 % (m + 1)) return null; return [`g${a}${w}`, `세 벌을 입었는데 ${W[w].name}만 젖었어요. 젖기 전보다 10분에 몇 도 더 식을까요?`, `${coats(a, [w])}${lines(1)}${ans("", "도")}`, `젖기 전 24 ÷ ${m + 1} = ${24 / (m + 1)}, 젖은 뒤 24 ÷ ${n + 1} = ${24 / (n + 1)}, ${24 / (n + 1) - 24 / (m + 1)}도 더 식어요`];
      }
      if (i % 3 === 0) { const q = P.layerPuzzle(2, r); return [`h${q.offer}${q.wet}${q.need}${q.from}${q.steps}`, `처음 ${q.from}도, ${q.steps * 10}분 뒤에도 ${q.to}도보다 식으면 안 돼요. 옷을 가장 적게 고르면?`, `${coats(q.offer, q.wet)}<div class="ln">${bx("is-wide")} (${bx()} 벌)</div>`, `10분에 ${q.goal}도까지, 공기층 ${q.need}겹. ${nm(q.answer.on)}, ${q.k}벌`]; }
      if (i % 3 === 1) { const n = pick(r, [1, 2, 3, 5, 7]), d = 24 / (n + 1), k = int(r, 2, 4), from = 10 * int(r, 7, 9); if (from - d * k < 30) return null; return [`j${n}${k}${from}`, `공기층 ${n}겹으로 감싼 ${from}도 물이 있어요. 10분마다 똑같이 식는다면 ${k * 10}분 뒤에는 몇 도일까요?`, `${S10(slicePic(n, { q: true }), 23)}${lines(1)}${ans("", "도")}`, `10분에 ${d}도, ${d} × ${k} = ${d * k}, ${from} − ${d * k} = ${from - d * k}도`]; }
      const x = pick(r, [0, 1, 2, 3]), y = pick(r, [1, 2, 3, 5, 7]); if (y <= x) return null; const u = 24 / (x + 1), v = 24 / (y + 1); if (u % v) return null; const nv = pick(r, ["준이", "서아", "하린", "도윤"]); return [`k${x}${y}${nv}`, `${nv}가 공기층을 ${x}겹에서 ${y}겹으로 늘렸어요. 10분에 식는 온도는 몇 분의 1로 줄어들까요?`.replace("하린가", "하린이가").replace("도윤가", "도윤이가"), `${lines(3)}<div class="ln">${bx()} 분의 1</div>`, `${u}도에서 ${v}도, ${u} ÷ ${v} = ${u / v}이니 ${u / v}분의 1`];
    });
    return pack({ sub: "공기층으로 열을 지켜요", how: key("공기층이 많을수록 천천히 식어요", `<div class="mi-how is-10">${slicePic(3, { label: "10분에 6도" })}<p>10분에 식는 온도 = 24 ÷ (공기층 + 1)<br>공기층 3겹이면 24 ÷ 4 = <b>6도</b>예요.<br>옷 밑의 ○ 하나가 <b>공기층 1겹</b>이에요.<br><small>이해를 돕는 모형 값이에요.</small></p></div>${CSS}`, "is-one") }, list);
  }
  const o4 = (a) => a.map((i) => P.LET[i]).join(" → "), slot4 = `<div class="ln">${bx()} → ${bx()} → ${bx()} → ${bx()}</div>`;
  function fluff(r) {
    const D = shuffle(r, P.DOS), M = P.make, list = fill(st.n, (i) => {
      if (st.lv === 0) {
        if (i % 4 === 3) { const total = int(r, 4, 9), wet = int(r, 1, total - 1); return [`c${total}${wet}`, "파란 방에는 물이 찼어요. 열을 막아 주는 공기방은 몇 칸 남았을까요?", `${S10(padPic({ total, wet }), 27)}<div class="ln">${total} − ${bx()} = ${bx()} 칸</div>`, `${total} − ${wet} = ${total - wet}칸`]; }
        if (i % 4 === 2) { const total = 2 * int(r, 2, 9); return [`h${total}`, "솜을 꾹 눌렀더니 공기방이 절반만 남았어요. 남은 공기방은 몇 칸일까요?", `${S10(padPic({ total, half: true }, { text: true }), 26)}<div class="ln">${total} ÷ 2 = ${bx()} 칸</div>`, `${total / 2}칸. 눌린 솜은 열이 더 빨리 나가요.`]; }
        const q = M.one(r); return [`a${JSON.stringify(q.S)}${q.want}`, q.want === "warm" ? "가장 오래 따뜻한 솜은 어느 것일까요? 파란 방은 물이 찬 방이에요" : "열이 가장 빨리 나가는 솜은 어느 것일까요? 파란 방은 물이 찬 방이에요", `${pads(q.S)}${opt(P.LET.slice(0, 3))}`, `${P.LET[q.a]}. 공기방이 ${q.S.map((s, j) => `${P.LET[j]} ${P.leftOf(s)}칸`).join(", ")}`];
      }
      if (st.lv === 1) {
        if (i % 2 === 0) { const q = M.order(r); return [`b${JSON.stringify(q.S)}`, "따뜻한 솜부터 차례대로 써요. 파란 방은 물이 찬 방이에요", `${pads(q.S)}${slot4}`, `${o4(q.a)} (${q.a.map((j) => P.leftOf(q.S[j])).join(", ")}칸)`]; }
        if (i % 4 === 1) { const q = M.all(r), L = q.list.map((x) => P.KEEP.find((y) => y.id === x)); return [`d${q.list}`, "옷 속의 공기층을 지키는 일에 모두 ○를 해요", stack(L.map((x) => x.t)), q.a.map((x) => P.KEEP.find((y) => y.id === x).t).join(" / ")]; }
        const x = pick(r, P.KEEP), nv = pick(r, ["이 일", "이것"]); return [`e${x.id}`, `「${x.t}」 ${nv}은 옷 속을 더 따뜻하게 할까요?`, `${opt(["따뜻하게 해요", "더 춥게 해요"])}<p class="job">이유</p>${lines(2)}`, `${x.good ? "따뜻하게 해요" : "더 춥게 해요"}. ${x.why}`];
      }
      if (i % 3 === 0) { const q = M.calc(r); return [`f${JSON.stringify(q.S)}`, "남은 공기방을 셈해서, 따뜻한 솜부터 차례대로 써요", `${pads(q.S, { text: true })}${slot4}`, `${o4(q.a)} (${q.a.map((j) => P.leftOf(q.S[j])).join(", ")}칸)`]; }
      if (i % 3 === 1) { const q = D[((i / 3) | 0) % D.length]; return [`g${q.t}`, `${q.t}. ${q.pic === "bird" ? "왜 그럴까요?" : "어떻게 하면 좋을까요?"} 이유도 써요`, pair(doPic(q.pic), `${stack(shuffle(r, [q.a, ...q.b]))}${lines(1)}`, "is-d10"), `${q.a}. ${q.why}`]; }
      const total = 2 * int(r, 4, 8), wet = int(r, 1, 3), left = total / 2 - wet; return [`i${total}${wet}`, `공기방 ${total}칸인 솜이 절반으로 눌리고, 남은 방 가운데 ${wet}칸이 젖었어요. 처음의 몇 칸을 잃었을까요?`, `${S10(padPic({ total, wet, half: true }, { text: true }), 24)}${lines(1)}${ans("", "칸")}`, `${total} ÷ 2 − ${wet} = ${left}칸이 남아서, ${total} − ${left} = ${total - left}칸을 잃었어요`];
    });
    return pack({ sub: "갇힌 공기방을 세어요", how: key("공기방이 많을수록 열이 천천히 나가요", `<div class="mi-how is-10">${padPic({ total: 9 })}${padPic({ total: 6, wet: 4 })}<p>하늘색은 <b>공기방</b>, 파랑은 <b>물이 찬 방</b>이에요.<br>물이 찬 방은 열을 막지 못해요.<br>꾹 누르면 공기가 빠져나가요.<br>왼쪽은 9칸, 오른쪽은 <b>2칸</b>이 남았어요.</p></div>${CSS}`, "is-one") }, list);
  }
  function igloo(r) {
    const G = (o, h = 34) => S10(iglooPic(o), h), list = fill(st.n, (i) => {
      const out = -5 * int(r, 4, 9), w = int(r, 1, 5), n = int(r, 1, 5), t = P.inside(out, w, n); if (t > 0) return null;
      if (st.lv === 0) {
        if (i % 3 === 0) return [`a${out}${w}${n}`, `바깥은 ${cold(out)}예요. 벽 ${w}겹에 ${n}명이 있으면 몇 도만큼 따뜻해질까요?`, `${G({ w, n, out: cold(out) })}<div class="ln">5 × ${bx()} × ${bx()} = ${bx()} 도</div>`, `5 × ${w} × ${n} = ${5 * w * n}도`];
        if (i % 3 === 1) return [`b${out}${w}${n}`, `그림의 눈집 안은 영하 몇 도일까요? 0도이면 0을 써요`, `${G({ w, n, out: cold(out) })}<div class="ln">${-out} − ${bx()} = ${bx()}</div>`, `${-out} − ${5 * w * n} = ${-t}, ${cold(t)}`];
        const m = int(r, 1, 5); if (m === w || P.inside(out, m, n) > 0 || w > 4 || m > 4) return null; return [`c${out}${w}${m}${n}`, `바깥 온도와 사람 수는 같아요. 안쪽이 더 따뜻한 눈집은?`, `${row([[iglooPic({ w, n }), "가"], [iglooPic({ w: m, n }), "나"]])}${opt(["가", "나"])}`, `${w > m ? "가" : "나"}. 벽이 두꺼울수록 온기를 잘 지켜요.`];
      }
      if (st.lv === 1) {
        if (i % 3 === 0) { if (w < 2) return null; return [`d${out}${w}${n}`, `바깥은 ${cold(out)}, 안에는 ${n}명이 있어요. 안쪽이 ${cold(t)}가 되려면 벽은 몇 겹일까요?`, pair(iglooPic({ w: 1, n, out: cold(out), ins: "?" }), `${lines(2)}${ans("벽", "겹")}`, "is-g10"), `${t - out}도 따뜻하게, ${t - out} ÷ 5 ÷ ${n} = ${w}겹`]; }
        if (i % 3 === 1) { if (n < 2) return null; return [`e${out}${w}${n}`, `바깥은 ${cold(out)}, 벽은 ${w}겹이에요. 안쪽이 ${cold(t)}가 되려면 몇 명이 있어야 할까요?`, pair(iglooPic({ w, n: 0, out: cold(out), ins: "?" }), `${lines(2)}${ans("", "명")}`, "is-g10"), `${t - out}도 따뜻하게, ${t - out} ÷ 5 ÷ ${w} = ${n}명`]; }
        const up = 5 * w * (n + 1); if (out + up > 0) return null; return [`f${out}${w}${n}`, `벽 ${w}겹, ${n}명인 눈집에 한 명이 더 들어왔어요. 안쪽은 몇 도 더 따뜻해질까요?`, `${G({ w, n, out: cold(out) }, 31)}${ans("", "도")}`, `5 × ${w} × 1 = ${5 * w}도`];
      }
      if (i % 3 === 0) { const q = P.iglooPuzzle(2, r), A = q.answer; return [`g${q.out}${q.goal}${q.max}${q.high}`, `바깥 ${cold(q.out)}, 안쪽을 ${cold(q.goal)}로 만들어요. 사람은 ${q.max}명까지, 벽은 가장 얇게 해요.${q.high ? " 입구가 높아서 10도를 잃어요" : ""}`, pair(iglooPic({ w: 1, n: 0, out: cold(q.out), high: q.high }), `${lines(2)}${ans("벽", "겹")}${ans("사람", "명")}`, "is-g10"), `벽 ${A.w}겹, ${A.n}명. 5 × ${A.w} × ${A.n} = ${5 * A.w * A.n}${q.high ? ", 10도를 잃어요" : ""}`]; }
      if (i % 3 === 1) { const e = t - 10; if (5 * w * n <= 10) return null; return [`h${out}${w}${n}`, `입구가 높아서 온기를 10도 잃는 눈집이에요. 벽 ${w}겹, ${n}명이면 안쪽은 몇 도일까요?`, pair(iglooPic({ w, n, out: cold(out), high: true }), `${lines(2)}<div class="ln">${bx("is-wide")}</div>`, "is-g10"), `${5 * w * n} − 10 = ${5 * w * n - 10}도 달라져서 ${cold(e)}`]; }
      const s = pick(r, [["입구를 바닥 가까이 낮게 내요", "찬 공기는 아래에 머물러서, 위쪽의 따뜻한 공기가 덜 빠져나가요."], ["꼭대기에 작은 숨구멍을 내요", "안에 있는 사람들이 숨 쉴 맑은 공기가 들어와야 해요. 막으면 위험해요."], ["벽돌 틈을 눈으로 꼼꼼히 메워요", "틈으로 찬 바람이 들어오면 갇힌 온기를 데려가요."], ["벽돌은 꽝꽝 언 얼음보다 눈으로 만들어요", "눈에는 얼음보다 공기가 훨씬 많이 들어 있어서 열을 느리게 옮겨요."]]); return [`i${s[0]}`, `눈집을 지을 때 ${s[0].replace("내요", "내는").replace("메워요", "메우는").replace("만들어요", "만드는")} 이유를 써요`, `${G({ w: 2, n: 2 }, 31)}${lines(2)}`, s[1]];
    });
    return pack({ sub: "벽과 사람으로 온도를 맞춰요", how: key("눈 벽이 사람의 온기를 지켜 줘요", `<div class="mi-how is-g">${iglooPic({ w: 2, n: 2, out: "영하 30도", ins: "영하 10도" })}<p>따뜻해지는 만큼 = <b>5 × 벽 겹 수 × 사람 수</b><br>5 × 2 × 2 = 20도라서 영하 10도가 돼요.<br>0도보다 따뜻하면 벽이 녹기 시작해요.<br><small>이해를 돕는 모형 값이에요. 눈을 파고<br>들어가는 놀이는 어른 없이 하지 않아요.</small></p></div>${CSS}`, "is-one") }, list);
  }
  const EV = {
    book10: { room: "photo-book10", caption: "똑같이 40도로 데운 곰 둘이에요. 10분이 지나자 얇은 외투를 입은 곰만 많이 식었어요.", marks: [[34, 66], [70, 66], [63, 10], [93, 56]], clues: [["photo-book10-1", "패딩을 입은 곰", "40도에서 36도로 조금만 식었어요."], ["photo-book10-2", "얇은 외투 곰", "40도에서 28도로 많이 식었어요."], ["photo-book10-3", "열 카메라 화면", "패딩의 겉은 차갑고, 외투의 겉은 뜨끈해요."], ["photo-book10-4", "패딩 속", "솜 사이에 공기방이 가득해요."]], look: "예: 패딩의 겉이 차가운 걸 보니 열이 밖으로 덜 나와요. 솜 사이의 공기방 때문인 것 같아요.",
      guessAsk: "패딩은 왜 따뜻할까요? 먼저 예상해요", guess: ["겉감", "공기층", "묵직함"], cut: "cut-book10", cuts: ["처음에 두 곰은", "얇은 외투에서는 열이", "패딩의 솜 사이에는", "10분 뒤 패딩을 입은 곰은"], cutKey: ["똑같이 40도였어요.", "금방 밖으로 빠져나가요.", "공기가 갇혀 열을 늦춰요.", "36도로 아직 따뜻해요."],
      who: "패딩은 왜 따뜻할까요? 몸의 열, 솜, 갇힌 공기를 모두 넣어서 써요", fix: "공기를 많이 가두는 나만의 겨울옷을 그려요", tag: "공기를 품었어요!", whoKey: "예: 옷은 열을 만들지 않아요. 솜 사이에 갇힌 공기가 몸의 열이 밖으로 나가는 것을 늦춰서 따뜻해요.", fixKey: "예: 속이 빈 실로 만든 솜, 볼록한 누빔 칸, 바람을 막는 겉감, 목과 소매의 조임을 그려요.", event: "패딩이 따뜻한 이야기", same: "패딩의 솜 사이에 갇힌 공기가 열을 늦춘 것처럼" },
    story10: { room: "photo-story10", caption: "바깥은 영하 30도, 눈집 안은 0도예요. 안에 있는 친구들은 장갑을 벗고 웃고 있어요.", marks: [[31, 62], [97, 58], [19, 76], [63, 78]], clues: [["photo-story10-1", "눈집 안", "두 명이 장갑을 벗고 있어요."], ["photo-story10-2", "바깥 온도계", "영하 30도를 가리켜요."], ["photo-story10-3", "눈 벽돌 속", "눈 사이에 공기방울이 가득해요."], ["photo-story10-4", "낮은 입구", "바닥 가까이에 굴처럼 냈어요."]], look: "예: 눈 벽돌 속에 공기방울이 많아요. 두 사람의 온기가 밖으로 천천히 나가는 것 같아요.",
      guessAsk: "눈집 안은 왜 더 따뜻할까요? 먼저 예상해요", guess: ["햇빛", "샘물", "눈 속 공기"], cut: "cut-story10", cuts: ["바깥은", "바람 부는 곳에서는 온기가", "눈집 안에서는 온기가", "그래서 눈집 안의 친구들은"], cutKey: ["영하 30도로 아주 추워요.", "바람에 금방 날아가요.", "눈 벽에 막혀 안에 모여요.", "장갑을 벗고 웃어요."],
      who: "눈집 안은 왜 바깥보다 따뜻할까요? 사람의 열, 눈 속의 공기, 바람을 넣어서 써요", fix: "낮은 입구와 숨구멍이 있는 눈집을 그려요", tag: "숨구멍도 꼭!", whoKey: "예: 사람 몸에서 나온 열이 안에 모여요. 눈 속에 갇힌 공기가 열을 느리게 옮기고, 눈 벽이 찬 바람을 막아 줘요.", fixKey: "예: 두꺼운 벽, 바닥 가까운 낮은 입구, 꼭대기의 작은 숨구멍을 그리고 이름을 써요.", event: "눈집이 따뜻했던 사건", same: "눈 알갱이 사이에 갇힌 공기가 온기를 지킨 것처럼" }
  };
  const LW = [["tee"], ["vest"], ["knit", "vest"]], LS = [{ total: 6 }, { total: 8, wet: 5 }, { total: 9 }, { total: 4 }];
  const lab = (sec) => `${sec(3, "옷 입히기 실험. 곰이 입은 옷의 공기층을 세고, 10분에 식는 온도를 써요 (24 ÷ (공기층 + 1))", cells(LW.map((a) => `<div class="mi-row is-l10">${a.map((k) => `<figure>${wearPic(k)}<figcaption>${W[k].name}</figcaption></figure>`).join("")}</div>${ans("공기층", "겹")}${ans("10분에", "도")}`), "is-lab10"))}${sec(4, "솜 실험. 남은 공기방을 쓰고, 가장 따뜻한 솜에 ○를 해요. 파란 방은 물이 찼어요", cells(LS.map((s, i) => `${padPic(s)}<b>${P.LET[i]}</b>${ans("", "칸")}`), "is-lab10p"))}${sec(5, "눈집 실험. 바깥은 영하 30도예요. 안쪽 온도를 구하고, 벽을 한 겹 더 쌓으면 어떻게 될지 써요", `<div class="mi-pair is-lab10g">${iglooPic({ w: 2, n: 2, out: "영하 30도", ins: "?" })}<div><div class="ln">5 × ${bx()} × ${bx()} = ${bx()} 도</div><div class="ln">안쪽은 ${bx("is-wide")}</div>${lines(4)}</div></div>`, "is-grow")}<style>.mi-row.is-l10{gap:2mm}.mi-cells.is-lab10 .mi{height:31mm!important}.mi-cells.is-lab10>div{padding:1.6mm;gap:.8mm}.mi-cells.is-lab10p .mi{height:33mm}.mi-cells.is-lab10p>div{padding:1.4mm;gap:.6mm}.mi-pair.is-lab10g{grid-template-columns:104mm minmax(0,1fr);gap:4mm}.mi-pair.is-lab10g>.mi{height:61mm}.think .mi-row .mi.is-bear10{height:47mm}.think .mi.is-slice10{height:26mm}.think .q-body>.mi{max-width:62mm}</style>`;
  const labKeys = [["3", "1겹 12도 / 3겹 6도 / 5겹 4도"], ["4", "6, 3, 9, 4칸. 다가 가장 따뜻해요."], ["5", "5 × 2 × 2 = 20도, 영하 10도. 한 겹 더 쌓으면 5 × 3 × 2 = 30도라서 0도가 돼요."]];
  const think = (EVENT, SAME) => [
    [["추운 날 참새는 깃털을 잔뜩 부풀려요. 그 이유를 써요.", doPic("bird"), 5, "깃털 사이에 공기를 많이 가두려고 부풀려요. 갇힌 공기가 참새 몸의 열이 나가는 것을 늦춰 줘요."],
      ["옷 속의 공기층을 지키는 일에 모두 ○를 하고, 이유를 써요.", chips(["솜 부풀리기", "젖은 옷 말리기", "꾹 눌러 두기", "여러 겹 입기", "지퍼 열기"]), 2, "솜 부풀리기, 젖은 옷 말리기, 여러 겹 입기. 공기가 가만히 있을 자리가 많아져서 열이 천천히 나가요."],
      ["두 곰에서 열이 나가는 모습을 빨간 화살표로 그려요. 많이 나가면 화살표를 많이 그려요.", row([[bearPic("wind", "28도"), "얇은 외투"], [bearPic("pad", "36도"), "패딩"]]), 0, "얇은 외투를 입은 곰에는 화살표를 많이, 패딩을 입은 곰에는 조금만 그려요. 화살표는 몸에서 바깥으로 가요."]],
    [[`겨울에 얇은 유리창 두 장을 조금 띄워서 달면 방이 덜 추워요. ${EVENT}과 이어서 이유를 써요.`, doPic("pane"), 5, `${SAME}, 유리 두 장 사이에 갇힌 공기가 방 안의 열이 나가는 것을 늦춰 줘요.`],
      ["어떤 친구가 패딩으로 눈사람을 감싸면 금방 녹는다고 했어요. 친구의 생각에서 잘못된 점을 써요.", bearPic("pad"), 5, "패딩은 열을 만들지 못해요. 갇힌 공기가 바깥의 열이 눈사람에게 가는 것도 늦춰서, 햇볕 아래에서도 눈사람이 더 천천히 녹아요."],
      ["두꺼운 옷 한 벌과 얇은 옷 세 벌의 두께가 같아요. 얇은 옷 여러 벌을 입으면 좋은 점을 두 가지 써요.", slicePic(3), 5, "옷과 옷 사이에도 공기층이 생겨서 따뜻해요. 더우면 한 벌씩 벗어서 온도를 맞출 수 있고, 땀에 젖는 것도 막을 수 있어요."]],
    [["공기층이 3겹인 병에 80도 물을 담았어요. 10분마다 똑같이 식는다면, 50도가 될 때까지 몇 분이 걸릴까요? 푸는 과정을 써요. (24 ÷ (공기층 + 1)로 셈해요)", slicePic(3, { q: true }), 5, "10분에 24 ÷ 4 = 6도씩 식어요. 80 − 50 = 30도이고 30 ÷ 6 = 5이니까, 10분이 다섯 번인 50분이 걸려요. 실제로는 바깥과 온도가 비슷해질수록 더 천천히 식어요."],
      ["솜을 눌렀을 때와 부풀렸을 때 물이 식는 빠르기를 견주는 실험을 계획해요. 따뜻한 물은 40도로 쓰고, 어른과 함께 준비해요.", img("pick-fluff", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 솜의 두께(누름과 부풀림). 같게 할 것: 솜의 양, 병의 크기, 물의 양과 처음 온도, 두는 곳. 잴 것: 5분마다 물의 온도."],
      ["동물의 털을 쓰지 않는 겨울 이불을 만들려고 해요. 어떤 재료를 어떻게 넣을지 그림과 글로 나타내요.", doPic("fiber"), 5, "속이 빈 실로 만든 솜을 써서 실 속과 실 사이에 공기를 가둬요. 칸을 나누어 꿰매면 솜이 한쪽으로 뭉치지 않아요. 가볍고 잘 마르는 겉감을 써요."]]
  ];
  void job; void thermo; void T; return { gens: { layer, fluff, igloo }, EV, lab, labKeys, think };
}
