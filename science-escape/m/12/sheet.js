// 물질 방 2번(갇힌 수증기)의 탐구지: 게임 셋 · 사건 보고서 · 대회처럼 생각해요. 문항은 모두 새로 쓴 것이다.
import * as P from "./calc.js?v=25";
import { tankPic, nutPic, foodPic, barPic } from "./draw.js?v=25";
export function sheets(K) {
  const { key, lines, opt, img, shuffle, pick, int, ans, pair, job, chips, row, fill, pack, cols, long, stack, cells, bx, st } = K, F = P.FOODS, HOW = ["터질 수 있어요", "안 터져요"];
  function puff(r) {
    const list = fill(st.n, (i) => {
      const n = int(r, 1, 6), L = P.liters(n);
      if (st.lv === 0 && i % 4 === 3) { const m = int(r, 1, 3); if (n + m > 6) return null; return [`p${n}${m}`, `수증기가 이만큼 있어요. 물 ${m * 10} mL를 더 끓이면 모두 몇 L가 될까요?`, pair(tankPic({ L }), `<p>10 mL마다 17 L</p><div class="ln">${L} + ${bx()}</div>${ans("모두", "L")}`), `${L} + ${17 * m} = ${17 * (n + m)} L`]; } if (st.lv === 0 && i % 4 === 2) { const m = int(r, 1, 6); if (m === n) return null; return [`q${n}${m}`, "물을 모두 끓이면 어느 통의 뚜껑이 더 높이 올라갈까요?", `${row([[tankPic({ n, num: false }), `가, 물 ${n * 10} mL`], [tankPic({ n: m, num: false }), `나, 물 ${m * 10} mL`]])}${opt(["가", "나"])}`, `${n > m ? "가" : "나"}. ${L} L와 ${17 * m} L`]; } if (st.lv === 0) return i % 2 ? [`b${n}`, "뚜껑이 올라간 높이를 보고, 물이 몇 mL였는지 써요", pair(tankPic({ L }), `${ans("수증기", "L")}${ans("물", "mL")}`), `수증기 ${L} L, 물 ${n * 10} mL`] : [`a${n}`, `물 ${n * 10} mL를 모두 끓여요. 수증기만큼 색칠하고 부피를 써요`, pair(tankPic({ n, blank: true }), `<p>10 mL마다 17 L</p>${ans("수증기", "L")}`), `17 × ${n} = ${L} L`];
      if (st.lv === 1) { if (i % 3 === 2) { const m = int(r, 1, 6); if (m === n) return null; const [a, b] = [Math.min(m, n), Math.max(m, n)]; return [`d${a}${b}`, `물 ${b * 10} mL와 ${a * 10} mL를 따로 끓였어요. 두 수증기의 부피는 몇 L 차이 날까요?`, `${job("물 10 mL → 수증기 17 L")}<div class="ln">${bx()} − ${bx()} = ${bx()} L</div>`, `${17 * b} − ${17 * a} = ${17 * (b - a)} L`]; } if (i % 3 === 1) return [`c${n}`, `뚜껑을 깃발까지 올리려면 물이 몇 mL 필요할까요?`, pair(tankPic({ n: 0, flag: L }), `<p>깃발은 ${L} L</p>${ans("물", "mL")}`), `${L} ÷ 17 = ${n}, 물 ${n * 10} mL`]; const m = int(r, 2, 9); return [`e${m}`, `물 ${m * 10} mL가 모두 수증기가 되면 몇 L일까요?`, `${job(`${m * 10} mL는 10 mL의 ${bx()}배`)}${ans("수증기", "L")}`, `17 × ${m} = ${17 * m} L`]; }
      if (i % 2) { const g = pick(r, [30, 40, 45, 50, 60, 65, 70, 80, 90, 100]), k = P.needSpoon(g); return [`g${g}`, `${g} L에 있는 종을 울리려고 해요. 물은 10 mL씩 넣을 수 있어요. 적어도 몇 mL 필요할까요?`, pair(tankPic({ n: 0, flag: g, bell: true }), `${lines(2)}${ans("물", "mL")}`), `17 × ${k - 1} = ${17 * (k - 1)}은 모자라고 17 × ${k} = ${17 * k}면 돼요. ${k * 10} mL`]; }
      const g = int(r, 1, 9), w = pick(r, [2, 3, 4, 5]); return [`h${g}${w}`, `옥수수 알 하나에 물이 ${w} mg 들어 있어요. 물 1 mg은 수증기 1700 mm³가 돼요. 알 ${g}개에서 나오는 수증기는 모두 몇 mm³일까요?`, `${lines(2)}${ans("수증기", "mm³", "")}`, `1700 × ${w} × ${g} = ${1700 * w * g} mm³`];
    });
    return pack({ sub: "물이 끓으면 얼마나 커질까요", how: key("물이 수증기가 되면 1700배쯤 커져요", `<div class="mi-how">${tankPic({ n: 2 })}${tankPic({ n: 2, L: 34 })}<p>물 <b>10 mL</b>를 모두 끓이면<br>수증기 <b>17 L</b>가 돼요.<br>20 mL는 17 × 2 = 34 L예요.</p></div>`, "is-one") }, list);
  }
  function vent(r) {
    const list = fill(st.n, (i) => {
      const make = int(r, 2, 6), s = int(r, 0, 4), min = int(r, 2, 6);
      if (st.lv === 0) { if (s >= make) return null; const k = P.stuck(make, s, min); if (k > 14) return null; return [`${make}${s}${min}`, `1분에 김이 ${make}칸 생기고, 칼집 하나로 1칸씩 나가요. ${min}분 뒤에 어떻게 될까요?`, pair(nutPic({ slits: s }), `<p>칼집 ${s}개</p><div class="ln">1분에 ${bx()} 칸씩</div>${barPic(0, { blank: true })}${opt(["터져요", "안 터져요"])}`), `(${make} − ${s}) × ${min} = ${k}칸, ${k >= 10 ? "터져요" : "안 터져요"}`]; }
      if (st.lv === 1) { const q = P.minSlits(make, min); if (q < 1 || q > 5) return null; return [`${make}${min}`, `1분에 김이 ${make}칸 생겨요. ${min}분 동안 안 터지게 하려면 칼집은 적어도 몇 개일까요?`, `${job("10칸이 되면 터져요")}${lines(2)}${ans("칼집", "개")}`, `${q}개. (${make} − ${q}) × ${min} = ${(make - q) * min}칸`]; }
      if (i % 2) { const q = pick(r, P.LONGS); return [`t${q.make}${q.slits}`, `1분에 김이 ${q.make}칸 생기고 칼집은 ${q.slits}개예요. 안 터지게 가장 오래 구우면 몇 분일까요?`, `${job("10칸이 되면 터져요")}${lines(2)}${ans("", "분")}`, `1분에 ${q.make - q.slits}칸씩 쌓여요. ${q.make - q.slits} × ${q.t} = ${(q.make - q.slits) * q.t}칸이라 ${q.t}분`]; } const a = int(r, 1, 3), b = int(r, 1, 3), m2 = make + 2, t1 = int(r, 1, 3), t2 = int(r, 1, 3), k = Math.max(0, m2 - a) * t1; const e = k + Math.max(0, m2 - a - b) * t2; if (k >= 10 || a + b > 4) return null; return [`w${m2}${a}${b}${t1}${t2}`, `1분에 김이 ${m2}칸 생겨요. 칼집 ${a}개로 ${t1}분 굽고, 칼집을 ${b}개 더 내서 ${t2}분 더 구웠어요. 갇힌 김은 몇 칸일까요?`, `${lines(2)}<div class="ln">${bx()} 칸</div>${opt(["터져요", "안 터져요"])}`, `${m2 - a} × ${t1} = ${k}, ${Math.max(0, m2 - a - b)} × ${t2} = ${e - k}, 모두 ${e}칸. ${e >= 10 ? "터져요" : "안 터져요"}`];
    });
    return pack({ sub: "터지지 않게 칼집을 내요", how: key("갇힌 김이 열 칸이 되면 펑 터져요", `<div class="mi-how is-wide">${nutPic({ stuck: 9 })}${nutPic({ stuck: 3, slits: 2 })}<p>1분에 김이 <b>4칸</b> 생겨요.<br>칼집 <b>2개</b>면 1분에 2칸씩 나가고 2칸이 남아요.<br>4분 뒤에는 <span class="nw">2 × 4 = 8칸</span>이라 안 터져요.</p></div>`, "is-one") }, list);
  }
  function popfood(r) {
    const all = Object.keys(F), says = shuffle(r, P.SAYS), list = fill(st.n, (i) => {
      const k = pick(r, all), f = F[k];
      if (st.lv === 0) { if (i % 3 === 2) { const j = says[(i / 3) | 0]; return [`s${j.t}`, "김은 어떻게 될까요?", `${job(j.t)}${stack(["틈으로 빠져나가요", "속에 갇혀요"])}`, `${j.a === "in" ? "속에 갇혀요" : "틈으로 빠져나가요"}. ${j.why}`]; } return [`f${k}`, "그대로 데우면 어떻게 될까요?", pair(foodPic(k), `<p><b>${f.name}</b></p>${cols(HOW)}`), `${HOW[f.pop ? 0 : 1]}. ${f.why}`]; }
      if (st.lv === 1) { if (i % 2) { const L = shuffle(r, all).slice(0, 4), a = L.filter((x) => F[x].pop); if (!a.length || a.length === 4) return null; return [`m${L}`, "그대로 데우면 터질 수 있는 것에 모두 ○를 해요", row(L.map((x) => [foodPic(x), F[x].name]), "is-4"), a.map((x) => F[x].name).join(", ")]; } return [`w${k}`, `${f.name}, 그대로 데우면 어떻게 될까요? 이유도 써요`, pair(foodPic(k), `${cols(HOW)}${lines(2)}`), `${HOW[f.pop ? 0 : 1]}. ${f.why}`]; }
      if (i % 2 && f.pop) return [`x${k}`, `${f.name}, 터지지 않게 데우는 방법을 쓰고 이유도 써요`, pair(foodPic(k), lines(3)), `예: ${f.fix}. 김이 나갈 틈이 생겨요.`]; if (i % 4 === 3 && !f.pop) return [`y${k}`, `${f.name}, 그대로 데워도 안 터져요. 이유를 써요`, pair(foodPic(k), lines(3)), f.why]; const j = says[(i >> 1) % 8]; return [`j${j.t}`, "김은 어떻게 될까요? 이유도 써요", `${job(j.t)}${long(["빠져나가요", "갇혀요"])}${lines(2)}`, `${j.a === "in" ? "갇혀요" : "빠져나가요"}. ${j.why}`];
    });
    return pack({ sub: "김이 갇히는 음식을 찾아요", how: key("김이 나갈 틈이 있는지 봐요", `<div class="mi-how is-food">${row([[foodPic("chestnut"), "껍질째 밤, 김이 갇혀요"], [foodPic("slice"), "썬 감자, 김이 나가요"]])}<p>껍질이나 뚜껑으로 <b>꽉 막힌 것</b>은<br>김이 갇혀서 터질 수 있어요.<br>자르거나 구멍을 내면 안전해요.</p></div>`, "is-one") }, list);
  }
  const EV = {
    book12: { room: "photo-book12", caption: "껍데기를 벗긴 삶은 달걀 두 개를 전자레인지에 데웠어요. 통째로 데운 달걀만 터졌어요.", marks: [[52, 68], [30, 48], [68, 64], [59, 74]], clues: [["photo-book12-1", "터진 달걀", "흰자와 노른자가 사방으로 튀었어요."], ["photo-book12-2", "전자레인지", "달걀을 통째로 2분 동안 데웠어요."], ["photo-book12-3", "반으로 자른 달걀", "똑같이 데웠는데 멀쩡해요."], ["photo-book12-4", "포크", "살짝 찔렀을 뿐이에요."]], look: "예: 통째로 데운 달걀만 터졌고, 자른 달걀에서는 김이 솔솔 나요.",
      guessAsk: "달걀이 터진 이유는 무엇일까요? 먼저 예상해요", guess: ["뾰족한 포크", "갇힌 김", "오래된 달걀"], cut: "cut-book12", cuts: ["전자레인지가 달걀 속 물을", "물이 끓어 수증기가 되면", "굳은 흰자에 막혀서", "포크로 찌르는 순간"], cutKey: ["뜨겁게 데워요.", "1700배쯤 커져요.", "밖으로 못 나가고 꽉 갇혀요.", "수증기가 한꺼번에 터져 나와요."],
      who: "달걀은 왜 터졌을까요? 물, 수증기, 굳은 흰자를 모두 넣어서 써요", fix: "전자레인지 옆에 붙일 안내 그림을 그려요", tag: "이렇게 데워요!", whoKey: "예: 달걀 속의 물이 수증기로 바뀌면서 아주 커졌어요. 굳은 흰자에 막혀 갇혀 있다가, 포크 구멍으로 한꺼번에 터져 나왔어요.", fixKey: "예: 달걀을 반으로 자르는 그림, 밤에 칼집을 내는 그림, 병뚜껑을 여는 그림을 그려요. 김이 나갈 틈을 만들라고 써요.", event: "달걀이 터진 사건", same: "달걀 속에 수증기가 갇혔다가 터진 것처럼" },
    story12: { room: "photo-story12", caption: "눈 내리는 장터의 화로예요. 밤 여섯 개를 똑같은 불에 구웠는데 하나만 펑 터졌어요.", marks: [[48, 62], [56, 58], [51, 76], [27, 74]], clues: [["photo-story12-1", "터진 밤", "껍질과 속살이 화로 밖까지 튀었어요."], ["photo-story12-2", "멀쩡한 밤", "껍질에 칼집이 나 있고, 김이 솔솔 나요."], ["photo-story12-3", "화로", "밤 여섯 개가 모두 같은 불 위에 있었어요."], ["photo-story12-4", "밤 바구니", "아직 굽지 않은 밤이에요. 크기가 모두 비슷해요."]], look: "예: 칼집 낸 밤 다섯 개는 멀쩡하고, 칼집이 없는 밤만 터졌어요.",
      guessAsk: "밤 하나만 터진 이유는 무엇일까요? 먼저 예상해요", guess: ["큰 밤", "찬 바람", "칼집"], cut: "cut-story12", cuts: ["화로가 밤 속의 물을", "물이 끓어 수증기가 되면", "칼집이 없는 밤은", "껍질이 버티지 못하고"], cutKey: ["뜨겁게 데워요.", "1700배쯤 커져요.", "수증기가 껍질 속에 꽉 갇혀요.", "펑 터져요."],
      who: "밤 하나만 왜 터졌을까요? 물, 수증기, 칼집을 모두 넣어서 써요", fix: "군밤 가게에 붙일 안내 그림을 그려요", tag: "밤 굽기 전에!", whoKey: "예: 밤 속의 물이 수증기로 바뀌면서 아주 커졌어요. 칼집을 낸 밤은 틈으로 수증기가 나갔지만, 칼집이 없는 밤은 갇혀 있다가 터졌어요.", fixKey: "예: 밤마다 칼집을 내는 그림을 그리고, 굽는 동안 화로에 얼굴을 가까이 대지 말라고 써요. 어른과 함께해요.", event: "군밤이 터진 사건", same: "칼집 없는 밤 속에 수증기가 갇혔다가 터진 것처럼" }
  };
  const LAB = [[0, 3], [1, 3], [2, 3]];
  const lab = (sec) => `${sec(3, "수증기 실험. 물 10 mL는 수증기 17 L가 돼요. 물의 양에 맞게 수증기를 색칠하고 부피를 써요", cells([1, 3, 5].map((n) => `<b>물 ${n * 10} mL</b>${tankPic({ n, blank: true })}${ans("", "L")}`), "is-tall"))}${sec(4, "굽기 실험. 김이 1분에 5칸 생기고, 칼집 하나로 1칸씩 나가요. 3분 뒤 갇힌 김만큼 칸을 색칠해요", cells(LAB.map(([s]) => `<b>칼집 ${s + 1}개</b>${nutPic({ slits: s + 1 })}${barPic(0, { blank: true })}${opt(["터져요", "안 터져요"])}`), "is-nut"))}${sec(5, "그대로 데우면 터질 수 있는 것에 모두 ○를 하고, 하나를 골라 이유를 써요", `${row(["tomato", "bread", "potato", "soup", "jar", "half"].map((k) => [foodPic(k), F[k].name]), "is-6")}${lines(3)}`, "is-grow")}`;
  const labKeys = [["3", "17 L, 51 L, 85 L"], ["4", "칼집 1개는 4 × 3 = 12칸이라 터져요. 2개는 3 × 3 = 9칸, 3개는 2 × 3 = 6칸이라 안 터져요."], ["5", "방울토마토, 통감자, 뚜껑 닫은 병. 껍질이나 뚜껑이 김을 막아서 갇혀요."]];
  const think = (EVENT, SAME) => [
    [["냄비 뚜껑에는 작은 구멍이 뚫려 있어요. 구멍이 없으면 어떻게 될지 써요.", nutPic({ stuck: 6, slits: 2 }), 5, "김이 나갈 틈이 없어서 냄비 속에 쌓여요. 뚜껑이 덜컹덜컹 들썩이고 국물이 넘칠 수 있어요. 구멍이 있으면 김이 조금씩 빠져나가요."],
      ["전자레인지에 데우기 전에 구멍을 내거나 잘라야 하는 것에 모두 ○를 하고, 이유를 써요.", chips(["통감자", "식빵", "소시지", "뚜껑 없는 국", "방울토마토"]), 2, "통감자, 소시지, 방울토마토. 껍질이 김을 막아서 속에 갇히기 때문이에요."],
      ["밤 두 개를 구워요. 김이 어디로 가는지 화살표로 그려요. 왼쪽은 칼집이 없고, 오른쪽은 칼집이 두 개예요.", row([[nutPic({}), "칼집 없음"], [nutPic({ slits: 2, out: false }), "칼집 있음"]]), 0, "칼집이 없는 밤은 화살표가 껍질 안쪽에서 바깥으로 밀기만 해요. 칼집이 있는 밤은 틈으로 화살표가 빠져나가요."]],
    [[`팝콘용 옥수수는 껍질이 아주 단단해요. 껍질에 금이 간 옥수수는 잘 튀겨지지 않아요. ${EVENT}과 이어서 이유를 써요.`, foodPic("chestnut"), 5, `${SAME}, 팝콘도 껍질 속에 수증기가 꽉 갇혀야 펑 터져요. 금이 가면 수증기가 미리 새어 나가서 세게 터지지 못해요.`],
      ["압력솥은 뚜껑을 꽉 닫아 김을 가두고, 김이 너무 많아지면 추가 흔들리며 김을 내보내요. 추가 막히면 왜 위험할까요?", nutPic({ stuck: 10 }), 5, "김이 나갈 곳이 없어서 솥 속의 누르는 힘이 점점 세져요. 솥이나 뚜껑이 버티지 못하면 터질 수 있어요. 그래서 추가 막히지 않았는지 살펴야 해요."],
      ["겨울에 물이 든 유리병을 얼리면 병이 깨질 때가 있어요. 군밤이 터지는 것과 같은 점과 다른 점을 써요.", foodPic("jar"), 5, "같은 점: 속에 든 것의 부피가 커져서 바깥을 밀어요. 다른 점: 군밤은 물이 수증기가 되면서 커지고, 유리병은 물이 얼음이 되면서 커져요."]],
    [["물 1 g이 모두 수증기가 되면 1.7 L쯤 돼요. 삶은 달걀 속의 물 40 g 가운데 1 g만 수증기가 되어도 달걀 부피(50 mL)의 몇 배일까요? 푸는 과정을 써요.", tankPic({ n: 1, L: 17 }), 5, "1.7 L = 1700 mL이고 1700 ÷ 50 = 34배예요. 아주 적은 물만 수증기가 되어도 달걀보다 훨씬 커져서, 갇히면 세게 밀어요."],
      ["칼집의 수와 밤이 터지기까지 걸리는 시간이 어떤 관계인지 알아보려고 해요. 실험을 계획해요. 불을 쓰는 실험은 어른과 함께해요.", img("pick-vent", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 칼집의 수. 같게 할 것: 밤의 크기와 종류, 불의 세기, 화로에 놓는 자리, 칼집의 길이. 잴 것: 터질 때까지 걸린 시간(끝까지 안 터지면 안 터졌다고 써요)."],
      ["전자레인지로 물을 데우면 끓는 온도가 넘었는데도 조용하다가, 숟가락을 넣는 순간 확 끓어 넘칠 때가 있어요. 막을 수 있는 방법을 두 가지 써요.", foodPic("soup"), 5, "예: 데우기 전에 나무 젓가락을 꽂아 두면 김 방울이 조금씩 생겨요. 짧게 나누어 데우고 중간에 저어 줘요. 데운 뒤에는 바로 꺼내지 말고 조금 기다려요."]]
  ];
  return { gens: { puff, vent, popfood }, EV, lab, labKeys, think };
}
