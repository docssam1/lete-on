// 지구와 생명 방 8번(스스로 빛나는 생물)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=32";
import { beadPic, flyPic, mixPic, barPic, whoPic, pairPic, sparkPic, size } from "./draw.js?v=32";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, long, stack, cells, bx, st } = K, I = P.ITEMS, HOW = ["스스로 빛나요", "빛을 튕겨요"], N4 = ["가", "나", "다", "라"], one = (pic, mm, cap = "") => `<div class="mi-row"><figure>${size(pic, mm)}<figcaption>${cap}</figcaption></figure></div>`, none = (n) => "0".repeat(n), at = (s) => P.ons(s).map((i) => i + 1).join(", "), wide = (pic, mm = 34) => pic.replace("<svg ", `<svg style="width:100%;height:auto;max-height:${mm}mm" `), lcm = (a, b) => { for (let i = a; ; i += a) if (i % b === 0) return i; };
  function blink(r) {
    const list = fill(st.n, (i) => {
      const s = pick(r, P.COPY);
      if (st.lv === 0) { const k = i % 4;
        if (k === 0) return [`a${s}`, "반딧불이의 신호예요. 똑같은 박자로 대답하게 빈 구슬을 색칠해요", wide(beadPic([["신호", s], ["나", none(6), 0]], { num: true })), `${at(s)}번째 칸을 색칠해요`];
        if (k === 1) { const o = shuffle(r, P.COPY.filter((x) => x !== s && [...x].filter((c, j) => c !== s[j]).length <= 2)).slice(0, 2), L = shuffle(r, [s, ...o]); if (L.length < 3) return null; return [`b${s}${o}`, "신호와 똑같은 박자로 대답한 짝은 누구일까요?", `${wide(beadPic([["신호", s], ...L.map((x, j) => [N4[j], x])]), 42)}${opt(["가", "나", "다"])}`, `${N4[L.indexOf(s)]}. ${at(s)}번째 칸이 켜져요`]; }
        if (k === 2) { const n = P.ons(s).length, m = int(r, 2, 4); return [`c${s}${m}`, `이 신호를 ${m}번 되풀이하면 모두 몇 번 반짝일까요?`, `${wide(beadPic([["신호", s]], { num: true }))}<div class="ln">${bx()} × ${bx()} = ${bx()} 번</div>`, `${n} × ${m} = ${n * m}번`]; }
        return [`d${s}`, `${[...s].map((c) => (c === "1" ? "켜짐" : "꺼짐")).join(", ")}. 이 신호대로 구슬을 색칠해요`, wide(beadPic([["신호", none(6), 0]], { num: true })), `${at(s)}번째 칸을 색칠해요`]; }
      if (st.lv === 1) { const k = i % 3, c = pick(r, P.CALL), d = int(r, 2, 3), sig = c.padEnd(8, "0"), b = P.later(sig, d);
        if (k === 0) return [`a${c}${d}`, `신호보다 ${d}칸 뒤에 똑같은 박자로 대답해요. 켜질 칸을 색칠해요`, wide(beadPic([["신호", sig], ["나", none(8), 0]], { num: true })), `${at(b)}번째 칸을 색칠해요`];
        if (k === 1) return [`b${c}${d}`, "짝이 같은 박자로 대답했어요. 대답은 신호보다 몇 칸 뒤일까요?", `${wide(beadPic([["신호", sig], ["짝", b]], { num: true }))}${ans("", "칸 뒤")}`, `${d}칸 뒤. 첫 반짝임이 1번째 칸에서 ${d + 1}번째 칸으로 가요`];
        const t = pick(r, [2, 3, 4, 5]), m = int(r, 3, 9); return [`c${s}${t}${m}`, `한 칸은 ${t}초예요. 이 신호를 쉬지 않고 ${m}번 보내면 모두 몇 초 걸릴까요?`, `${wide(beadPic([["신호", s]], { num: true }))}${lines(1)}${ans("모두", "초")}`, `한 번에 6 × ${t} = ${6 * t}초, ${6 * t} × ${m} = ${6 * t * m}초`]; }
      const k = i % 3, u = pick(r, P.UNITS), n = u.length;
      if (k === 0) { const full = P.again(u, 12), a = P.ons(full).filter((j) => j >= n * 2).map((j) => j + 1); return [`a${u}`, "신호가 되풀이돼요. 이어질 칸을 색칠하고, 몇 칸마다 되풀이되는지 써요", `${wide(beadPic([["", full, n * 2]], { num: true }))}${ans("", "칸마다")}`, `${n}칸마다 되풀이돼요. ${a.join(", ")}번째 칸을 색칠해요`]; }
      if (k === 1) { const a = int(r, 2, 9), b = int(r, 3, 10); if (a >= b || b % a === 0 || lcm(a, b) > 45) return null; const L = lcm(a, b), T = pick(r, [60, 90, 100, 120]); return [`b${a}${b}`, `가는 ${a}초마다, 나는 ${b}초마다 반짝여요. 방금 함께 반짝였다면, 앞으로 ${T}초 동안 함께 반짝이는 때는 모두 몇 번일까요?`, `${lines(2)}<div class="ln">${bx()}초마다 &nbsp; 모두 ${bx()}번</div>`, `${L}초마다 함께 반짝여요. ${T} ÷ ${L}의 몫은 ${Math.floor(T / L)}이라 ${Math.floor(T / L)}번`]; }
      const q = int(r, 25, 99), c = u[(q - 1) % n] === "1"; return [`c${u}${q}`, `앞의 ${n}칸이 끝없이 되풀이돼요. ${q}번째 칸은 켜질까요, 꺼질까요?`, `${wide(beadPic([["", P.again(u, 8)]], { num: true }))}${lines(1)}${opt(["켜져요", "꺼져요"])}`, `${q} ÷ ${n}의 나머지는 ${q % n}이라 ${q % n || n}번째 칸과 같아요. ${c ? "켜져요" : "꺼져요"}`];
    });
    return pack({ sub: "박자를 맞춰 대답해요", how: key("켜진 칸과 꺼진 칸의 차례가 같아야 해요", `<div class="mi-how">${size(flyPic(true), 21)}${size(beadPic([["신호", "101000"], ["짝", "101000"]]), 21)}<p>한 칸은 한 박자예요.<br><b>노란 구슬</b>은 켜짐,<br><b>어두운 구슬</b>은 꺼짐이에요.</p></div>`, "is-one") }, list);
  }
  function glowmix(r) {
    const jar2 = (a, b, mm = 28) => `<div class="mi-row">${[a, b].map(([q, c]) => `<figure>${size(mixPic(q), mm)}<figcaption>${c}</figcaption></figure>`).join("")}</div>`, rest = (s, o) => (s === o ? "남는 알갱이는 없어요" : `${s > o ? "빛 물질" : "산소"} ${Math.abs(s - o)}알이 남아요`);
    const list = fill(st.n, (i) => {
      const s = int(r, 2, 12), o = int(r, 2, 12), b = Math.min(s, o);
      if (st.lv === 0) { const k = i % 4;
        if (k === 0) return s === o ? null : [`a${s},${o}`, "병을 흔들면 짝이 몇 쌍 생길까요? 남는 알갱이의 수도 써요", pair(mixPic({ s, o }), `${ans("짝", "쌍")}${ans("남는 것", "알")}`), `${b}쌍. ${rest(s, o)}`];
        if (k === 1) { const s2 = int(r, 2, 12), o2 = int(r, 2, 12), c = Math.min(s2, o2); if (b === c || s + o === s2 + o2) return null; return [`b${s},${o},${s2},${o2}`, "흔들었을 때 더 밝은 병은 어느 쪽일까요?", `${jar2([{ s, o }, `가, 빛 물질 ${s} 산소 ${o}`], [{ s: s2, o: o2 }, `나, 빛 물질 ${s2} 산소 ${o2}`])}${opt(["가", "나"])}`, `${b > c ? "가" : "나"}. 짝이 ${b}쌍과 ${c}쌍`]; }
        if (k === 2) { if (o >= s - 1) return null; const g = int(r, o + 1, s); return [`c${s},${o},${g}`, `밝기가 ${g}칸이 되게 하려면 산소를 몇 알 더 넣어야 할까요?`, pair(mixPic({ s, o }), `<p>지금은 ${o}칸</p>${ans("산소", "알 더")}`), `${g} − ${o} = ${g - o}알`]; }
        return [`d${s},${o}`, `빛 물질 ${s}알과 산소 ${o}알을 섞어 흔들어요. 밝기만큼 칸을 색칠해요`, `${one(mixPic({ s, o }), 27)}${wide(barPic(0, { blank: true }))}`, `${b}칸을 색칠해요`]; }
      if (st.lv === 1) { const k = i % 3, S = int(r, 15, 60), O = int(r, 15, 60);
        if (k === 0) return S === O ? null : [`a${S},${O}`, `빛 물질 ${S}알과 산소 ${O}알을 섞어 흔들어요. 밝기는 몇 칸이고, 무엇이 몇 알 남을까요?`, `${job("한 알씩 짝을 지어 한 칸 밝아져요")}${lines(1)}<div class="ln">밝기 ${bx()} 칸</div><div class="ln">${bx("is-wide")} ${bx()} 알</div>`, `${Math.min(S, O)}칸. ${rest(S, O)}`];
        if (k === 1) { const g = int(r, 3, 20), q = int(r, 2, 9), w = pick(r, ["빛 물질", "산소"]); return [`b${g},${q}${w}`, `밝기는 ${g}칸이고 ${w}만 ${q}알 남았어요. 처음에 넣은 빛 물질과 산소는 각각 몇 알일까요?`, `${lines(1)}${ans("빛 물질", "알")}${ans("산소", "알")}`, `빛 물질 ${g + (w === "산소" ? 0 : q)}알, 산소 ${g + (w === "산소" ? q : 0)}알`]; }
        const a = int(r, 1, 5); if (s - o < 2) return null; return [`c${s},${o},${a}`, `흔든 뒤에 산소 ${a}알을 더 넣고 다시 흔들었어요. 짝은 모두 몇 쌍이 될까요?`, pair(mixPic({ s, o }), `${lines(1)}${ans("모두", "쌍")}`), `처음 ${o}쌍, 빛 물질이 ${s - o}알 남아 있어서 ${Math.min(a, s - o)}쌍 더. 모두 ${o + Math.min(a, s - o)}쌍`]; }
      const k = i % 3;
      if (k === 0) { const q = P.mixPuzzle(2, r), a = q.answer, L = q.list; return [`a${JSON.stringify(L)}`, "병 두 개를 골라 섞어요. 가장 밝게 하려면 어느 병과 어느 병일까요?", `<div class="mi-row is-4">${L.map((x, j) => `<figure>${size(mixPic(x), 21)}<figcaption>${N4[j]}<br>빛 물질 ${x.s}<br>산소 ${x.o}</figcaption></figure>`).join("")}</div><div class="ln">${bx()} 와 ${bx()}, 밝기 ${bx()} 칸</div>`, `${N4[a.i]}와 ${N4[a.j]}. 빛 물질 ${L[a.i].s + L[a.j].s}, 산소 ${L[a.i].o + L[a.j].o}이라 ${q.goal}칸`]; }
      if (k === 1) { const b2 = int(r, 6, 20), d = int(r, 2, 12), T = b2 * 2 + d, w = pick(r, ["빛 물질", "산소"]); return [`b${b2},${d}${w}`, `빛 물질과 산소를 모두 ${T}알 넣고 흔들었더니 밝기가 ${b2}칸이었어요. ${w}만 남았다면, 처음에 ${w} 몇 알을 넣었을까요?`, `${job("짝 하나에 빛 물질 한 알, 산소 한 알")}${lines(2)}${ans(w, "알")}`, `짝에 ${b2 * 2}알을 썼고 ${T} − ${b2 * 2} = ${d}알이 남아요. ${b2} + ${d} = ${b2 + d}알`]; }
      const m = pick(r, [2, 3]), S = int(r, 4, 15), O = int(r, 8, 40), c = Math.min(S, Math.floor(O / m)); return [`c${m},${S},${O}`, `다른 모형이에요. 빛 물질 1알이 산소 ${m}알과 만나야 한 칸 밝아져요. 빛 물질 ${S}알과 산소 ${O}알이면 밝기는 몇 칸일까요?`, `${lines(2)}${ans("밝기", "칸")}`, `산소 ${O}알로는 ${Math.floor(O / m)}칸, 빛 물질 ${S}알로는 ${S}칸까지 돼요. 적은 쪽인 ${c}칸`];
    });
    return pack({ sub: "산소와 짝을 지어요", how: key("적은 쪽의 수만큼 짝이 생기고, 그만큼 밝아요", `<div class="mi-how is-wide">${size(mixPic({ s: 4, o: 6 }), 27)}${size(mixPic({ s: 4, o: 6, join: true }), 27)}<p><b>노란 알</b>은 빛을 내는 물질,<br><b>하늘색 고리 알</b>은 산소예요.<br>4쌍이라 밝기 4칸, 산소 2알이 남아요.<br><small>알의 수와 밝기 칸은 이해를 돕는 모형 값이에요.</small></p></div>`, "is-one") }, list);
  }
  const W3 = { self: "스스로 만든 빛", bounce: "튕긴 빛", store: "모아 둔 빛" };
  function glowwho(r) {
    const all = Object.keys(I), two = all.filter((k) => I[k].kind !== "store"), says = shuffle(r, P.SAYS), list = fill(st.n, (i) => {
      const k = pick(r, st.lv ? all : two), q = I[k];
      if (st.lv === 0) { if (i % 3 === 2) { const s = says.filter((x) => x.a !== "store")[(i / 3) | 0]; if (!s) return null; return [`s${s.t}`, "스스로 만든 빛일까요, 튕긴 빛일까요?", `${job(s.t)}${stack(["스스로 만든 빛", "튕긴 빛"])}`, `${W3[s.a]}. ${s.why}`]; } return [`f${k}`, "깜깜한 방에서 비추는 빛이 없어도 빛날까요?", pair(whoPic(k), `<p><b>${q.name}</b></p>${opt(["빛나요", "안 빛나요"], "is-col")}`), `${q.kind === "self" ? "빛나요" : "안 빛나요"}. ${q.why}`]; }
      if (st.lv === 1) { if (i % 2) { const w = pick(r, ["self", "live", "not"]), L = shuffle(r, all).slice(0, 4), a = L.filter((x) => P.WANTS[w].ok(I[x])); if (!a.length || a.length === 4) return null; return [`m${w}${L}`, `${P.WANTS[w].text}에 모두 ○를 해요`, row(L.map((x) => [size(whoPic(x), 21), I[x].name]), "is-4"), a.map((x) => I[x].name).join(", ")]; } return [`w${k}`, `${q.name}, 스스로 빛을 낼까요? 이유도 써요`, pair(whoPic(k), `${opt(["네", "아니요"])}${lines(2)}`), `${q.kind === "self" ? "네" : "아니요"}. ${q.why}`]; }
      if (i % 3 === 1) { const L = P.sortSet(r); return [`t${L}`, "빛나는 방법을 골라 그림 아래에 번호를 써요", `<p class="job">① 스스로 만든 빛 ② 튕긴 빛 ③ 모아 둔 빛</p><div class="mi-row is-4">${L.map((x) => `<figure>${size(whoPic(x), 19)}<figcaption>${I[x].name}<br>${bx()}</figcaption></figure>`).join("")}</div>`, L.map((x) => `${I[x].name} ${{ self: "①", bounce: "②", store: "③" }[I[x].kind]}`).join(", ")]; }
      if (i % 3 === 2) return [`e${k}`, `${q.name}, 깜깜한 상자에 사흘 넣어 둔 뒤에도 빛날까요? 이유를 써요`, pair(whoPic(k), `${opt(["네", "아니요"])}${lines(2)}`), k === "candle" || k === "torch" ? "아니요. 스스로 빛을 내지만 사흘 동안이면 초나 전지를 다 써요." : `${q.kind === "self" ? "네, 살아 있다면 스스로 빛을 만들 수 있어요" : "아니요"}. ${q.why}`]; const s = says[(i / 3) | 0]; if (!s) return null; return [`j${s.t}`, "어떤 빛일까요? 이유도 써요", `${job(s.t)}${long(Object.values(W3).map((x) => x.replace(" 빛", "")))}${lines(2)}`, `${W3[s.a]}. ${s.why}`];
    });
    return pack({ sub: "불을 꺼 보면 알아요", how: key("비추는 빛이 없어도 빛나면 스스로 만든 빛이에요", `<div class="mi-how is-food">${row([[whoPic("fly"), "스스로 만든 빛"], [whoPic("vest"), "튕긴 빛"], [whoPic("star"), "모아 둔 빛"]])}<p><b>튕긴 빛</b>은 비출 때만 보이고,<br><b>모아 둔 빛</b>은 점점 흐려져요.<br>반딧불이는 <b>스스로</b> 빛을 만들어요.</p></div>`, "is-one") }, list);
  }
  const EV = {
    book28: { room: "photo-book28", caption: "바위로 둘러싸인 밤바다예요. 달도 전등도 없는데 노를 저은 자리가 푸르게 빛나요.", marks: [[45, 65], [18, 58], [35, 52], [82.5, 73]], clues: [["photo-book28-1", "배가 지나간 자리", "노가 닿은 곳마다 푸른 자국이 남았어요."], ["photo-book28-2", "바닷물 두 병", "저은 물만 빛나고, 온도는 둘 다 20도예요."], ["photo-book28-3", "바위 둘레", "물결이 부딪혀 출렁이는 곳만 빛나요."], ["photo-book28-4", "돋보기로 본 바닷물", "아주 작고 투명한 동그란 것이 떠다녀요."]], look: "예: 잔잔한 물은 깜깜하고 출렁이는 물만 빛나요. 빛나는 물도 뜨겁지 않아요. 물속에 작은 것이 살아요.",
      guessAsk: "바다가 푸르게 빛난 이유는 무엇일까요? 먼저 예상해요", guess: ["바다 밑 전등", "작은 생물", "뜨거운 물"], cut: "cut-book28", cuts: ["노가 바닷물을", "물이 출렁이자 야광충의", "몸속의 빛 물질이", "그래서 노를 저은 자리마다"], cutKey: ["휘저어서 물이 출렁여요.", "몸이 흔들려요.", "산소와 만나 푸른빛이 나요.", "바다가 푸르게 빛나요."],
      who: "바다는 왜 빛났을까요? 야광충, 산소, 빛을 내는 물질을 모두 넣어서 써요", fix: "밤바다를 안전하게 보는 방법을 안내 그림으로 그려요", tag: "빛나는 바다, 이렇게 봐요!", whoKey: "예: 노가 물을 휘저어 야광충의 몸이 흔들렸어요. 야광충 몸속의 빛을 내는 물질이 산소와 만나 푸른빛이 났어요. 열이 거의 없는 빛이라 물은 뜨거워지지 않았어요.", fixKey: "예: 어른과 함께 가는 그림, 구명조끼를 입은 그림, 깊은 곳에 들어가지 않는 그림을 그려요.", event: "바다가 푸르게 빛난 사건", same: "야광충이 흔들리면 스스로 빛을 낸 것처럼" },
    story28: { room: "photo-story28", caption: "여름밤 시냇가 갈대밭이에요. 전등도 모닥불도 없는데 노란 불빛이 박자를 맞춰 깜빡여요.", marks: [[45, 59], [70, 81], [88, 82], [24, 70]], clues: [["photo-story28-1", "풀잎 위의 벌레", "배 끝에서 노란 불빛이 나요."], ["photo-story28-2", "아래 잎의 짝", "조금 뒤에 똑같이 깜빡이며 대답해요."], ["photo-story28-3", "깜빡임 기록", "가와 나의 박자가 똑같아요."], ["photo-story28-4", "꺼진 손전등과 조끼", "비추는 빛이 없으니 조끼는 안 빛나요."]], look: "예: 비추는 빛이 없는데 벌레의 배 끝이 빛나요. 두 마리가 같은 박자로 깜빡여요.",
      guessAsk: "갈대밭에서 불빛이 깜빡인 이유는 무엇일까요? 먼저 예상해요", guess: ["모닥불 불씨", "이슬", "빛나는 벌레"], cut: "cut-story28", cuts: ["처음에는 반딧불이의 배가", "반딧불이의 배 속으로", "빛 물질이 산소와 만나", "짝이 그 박자를 보고"], cutKey: ["어두워요.", "산소가 들어와요.", "열이 거의 없는 빛이 나요.", "같은 신호로 대답해요."],
      who: "불빛은 왜 깜빡였을까요? 반딧불이, 산소, 신호를 모두 넣어서 써요", fix: "반딧불이를 지키는 안내 그림을 그려요", tag: "반딧불이를 만나면!", whoKey: "예: 반딧불이 배 속에서 빛을 내는 물질이 산소와 만나 빛이 났어요. 산소가 덜 들어오면 다시 어두워져서 깜빡여요. 이 박자는 짝을 찾는 신호예요.", fixKey: "예: 손전등을 끄는 그림, 잡지 않고 멀리서 보는 그림, 조용히 하는 그림, 냇물을 깨끗하게 지키는 그림을 그려요.", event: "불빛이 깜빡인 사건", same: "반딧불이가 배 속에서 스스로 빛을 만든 것처럼" }
  };
  const L3 = [["101100", 0], ["10100000", 2], ["11010000", 3]], M3 = [[5, 8], [9, 6], [10, 10]];
  const lab = (sec) => `${sec(3, "신호 실험. 신호와 똑같은 박자로, 정해진 칸만큼 뒤에 대답해요. 켜질 구슬을 색칠해요", cells(L3.map(([s, d]) => `<b>${d ? `${d}칸 뒤에` : "바로 따라 하기"}</b>${beadPic([["신호", s], ["나", none(s.length), 0]], { num: true }).replace("<svg ", '<svg style="width:100%;height:auto" ')}`)))}${sec(4, "빛 물질 실험. 한 알씩 짝을 지어요(모형). 짝을 선으로 잇고, 밝기만큼 칸을 색칠해요", cells(M3.map(([s, o]) => `<b>빛 물질 ${s}알, 산소 ${o}알</b>${size(mixPic({ s, o }), 44)}${barPic(0, { blank: true })}${ans("밝기", "칸")}`)))}${sec(5, "깜깜한 상자 안에서도 스스로 빛을 내는 것에 모두 ○를 하고, 하나를 골라 이유를 써요", `${row(["spark", "moon", "shroom", "cat", "fly", "reflector"].map((k) => [whoPic(k), I[k].name]), "is-6")}${lines(5)}`, "is-grow")}`;
  const labKeys = [["3", L3.map(([s, d]) => `${d ? `${d}칸 뒤` : "바로"}: ${at(P.later(s, d))}번째 칸`).join(". ")], ["4", M3.map(([s, o]) => `${P.bright(s, o)}칸`).join(", ") + ". 적은 쪽의 수만큼 짝이 생겨요."], ["5", "야광충, 빛나는 버섯, 반딧불이. 비추는 빛이 없어도 몸속에서 빛을 만들어요. 달, 고양이 눈, 반사판은 빛을 튕길 뿐이에요."]];
  const think = (EVENT, SAME) => [
    [["깜깜한 방에서 야광 별 스티커와 반딧불이가 빛나요. 한 시간 뒤에는 어떻게 다를지 써요.", row([[whoPic("star"), "야광 별"], [whoPic("fly"), "반딧불이"]]), 5, "야광 별은 모아 둔 빛을 내놓아서 점점 흐려져요. 반딧불이는 스스로 빛을 만들어서 한 시간 뒤에도 깜빡일 수 있어요."],
      ["밤에 반딧불이를 보러 갈 때 하면 좋은 일에 모두 ○를 하고, 이유를 써요.", chips(["손전등 끄기", "병에 잡아 두기", "조용히 보기", "얼굴에 불빛 비추기", "어른과 함께 가기"]), 2, "손전등 끄기, 조용히 보기, 어른과 함께 가기. 밝은 빛이 있으면 짝의 신호를 못 보고, 잡히면 짝을 만날 수 없어요."],
      ["나만의 반짝 신호를 만들어요. 여섯 칸에 색칠하고, 짝이 2칸 뒤에 대답하는 모습도 색칠해요.", beadPic([["신호", none(8), 0], ["짝", none(8), 0]], { num: true }), 0, "예: 신호를 1, 2, 4번째 칸에 색칠했다면 짝은 3, 4, 6번째 칸에 색칠해요. 모든 칸이 2칸씩 뒤로 가요."]],
    [[`백열전구는 켜 두면 뜨거워지지만 반딧불이의 배는 뜨겁지 않아요. ${EVENT}과 이어서, 열이 거의 없는 빛이라 좋은 점을 써요.`, whoPic("fly"), 5, `${SAME}, 생물이 내는 빛은 열이 거의 없어요. 몸이 뜨거워지지 않아 다치지 않고, 힘을 열로 버리지 않아서 아껴 쓸 수 있어요.`],
      ["자전거 반사판이 고장 난 줄 알았어요. 깜깜한 창고에서 안 빛났거든요. 정말 고장일까요? 알아보는 방법도 써요.", whoPic("reflector"), 5, "고장이 아닐 수 있어요. 반사판은 들어온 빛을 튕기기만 해서 비추는 빛이 없으면 깜깜해요. 손전등을 비춰 번쩍이는지 보면 돼요."],
      ["빛 물질 12알과 산소 12알을 넣으면 밝기 12칸이에요(모형). 산소 구멍을 좁혀 산소가 4알만 들어오면 어떻게 될까요? 반딧불이가 깜빡이는 것과 이어서 써요.", mixPic({ s: 12, o: 4 }), 5, "짝이 4쌍만 생겨서 밝기가 4칸으로 어두워져요. 반딧불이도 배로 들어오는 산소가 줄면 어두워지고, 늘면 밝아져서 깜빡여요."]],
    [["낮에는 바다가 빛나는 것을 볼 수 없어요. 야광충이 낮에는 정말 빛을 안 내는지 알아보려면 어떻게 하면 좋을지 써요. 바다에는 어른과 함께 가요.", sparkPic(true), 5, "예: 낮에 뜬 바닷물을 빛이 안 드는 깜깜한 상자나 방에 두고 살살 흔들어 봐요. 바로 볼 때와 오래 어둡게 둔 뒤에 볼 때를 견주면, 햇빛에 가려 안 보인 것인지 낮에는 덜 빛나는 것인지 알 수 있어요."],
      ["물을 젓는 빠르기에 따라 야광충의 빛이 어떻게 달라지는지 알아보려고 해요. 실험을 계획해요.", img("pick-glowmix", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 물을 젓는 빠르기. 같게 할 것: 바닷물의 양과 온도, 병의 크기, 방의 어둡기, 젓는 시간. 잴 것: 빛의 밝기(같은 자리에서 찍은 사진이나 밝기 재는 도구)."],
      ["가 반딧불이는 6초마다, 나 반딧불이는 8초마다 반짝여요. 둘이 같은 곳에 살 때 박자가 달라서 좋은 점을 쓰고, 방금 함께 반짝였다면 다음에 함께 반짝이는 때가 몇 초 뒤인지 구해요.", beadPic([["가", "1000001"], ["나", "1000000"]]), 5, "박자가 다르면 누가 자기 짝인지 바로 알 수 있어요. 6씩, 8씩 뛰어 세면 24초에서 처음 만나므로 24초 뒤예요."]]
  ];
  void pairPic; void HOW; return { gens: { blink, glowmix, glowwho }, EV, lab, labKeys, think };
}
