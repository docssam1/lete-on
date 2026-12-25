// 3번 미션(중력)의 탐구지: 게임 셋 · 사건 보고서의 증거와 실험 · 대회처럼 생각해요. 틀은 sheet.js가 넘겨준다(h). 문항은 모두 새로 쓴 것이다.
import * as G from "./gravity.js?v=33";
import * as D from "./draw-gravity.js?v=33";
import { spring3, tilt3, swing3, big } from "./sheet-pics3d.js?v=33";
/* 학습지에서는 입체 그림, 입체 방이 닫혀 있으면(검사) 평면 그림 */
const FREE = "width:auto;height:36mm", placePic = D.placePic, springPic = (o) => spring3({ max: G.MAX, ...o }) || D.springPic(o), tiltPic = (s, o) => tilt3(s, o) || D.tiltPic(s, o), swingPic = (o) => swing3(D.swingPic(o));
const P = G.PLACES, W = G.weigh;
export function gravitySheets({ st, bx, key, lines, opt, img, shuffle }) {
  const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1)), ans = (label, unit) => `<div class="ln">${label} ${bx("")} ${unit}</div>`, pair = (a, b) => `<div class="gv-row mi-pair">${big(a)}<div>${b.replace(/<p>/g, '<p class="nw">')}</div></div>`, places = (list) => `<div class="gv-places">${list.map(([p, t]) => `<figure>${placePic(p)}<figcaption>${t}</figcaption></figure>`).join("")}</div>`;
  const fill = (n, make) => { const out = [], used = new Set(); for (let i = 0; out.length < n && i < 4000; i++) { const v = make(out.length); if (!v || used.has(v[0])) continue; used.add(v[0]); out.push(v.slice(1)); } return out; };
  const pack = (o, list) => ({ ...o, cols: 2, items: list.map((x) => [x[0], x[1]]), keys: list.map((x) => x[2]) });
  function weigh(r) {
    const list = fill(st.n, (i) => {
      if (st.lv === 0) { const n = int(r, 1, 6), back = i % 3 === 2, e = W("earth", n), m = W("moon", n); return back ? [`b${n}`, "달에서 잰 추예요. 지구에서는 몇 N일까요?", pair(springPic({ value: m, n, max: 60, step: 10 }), `<p>달에서 ${bx("")} N</p><p>지구는 달보다<br>6배 세게 끌어당겨요</p>${ans("지구에서", "N")}`), `달 ${m} N, 지구 ${m} × 6 = ${e} N`] : [`a${n}`, "지구에서 잰 추예요. 달에서는 몇 N일까요?", pair(springPic({ value: e, n }), `<p>지구에서 ${bx("")} N</p><p>달은 지구의 6분의 1만큼<br>끌어당겨요</p>${ans("달에서", "N")}`), `지구 ${e} N, 달 ${e} ÷ 6 = ${m} N`]; }
      if (st.lv === 1) { const p = pick(r, ["earth", "moon", "moon", "jupiter"]), n = int(r, 2, p === "moon" ? 9 : p === "earth" ? 6 : 2), w = W(p, n); return [`${p}${n}`, "추의 무게를 구하고 바늘을 그려요", pair(springPic({ n, max: p === "moon" ? 60 : 180, step: p === "moon" ? 10 : 30 }), `<div class="gv-one">${placePic(p)}</div><p><b>${P[p].name}</b>에서 3 kg 추 하나는<br><b>${P[p].per} N</b>이에요</p>${ans("무게", "N")}`), `${P[p].per} × ${n} = ${w} N`]; }
      const goal = int(r, 5, 19) * 5, b = Math.floor(goal / 20), n = goal % 20 / 5; if (!b) return null; return [`${goal}`, `추를 가장 적게 걸어서 ${goal} N을 만들어요`, pair(`<div class="gv-goal"><b>${goal} N</b>${placePic("moon")}</div>`, `<p>달에서 12 kg 추는 <b>20 N</b><br>달에서 3 kg 추는 <b>5 N</b></p><div class="ln">12 kg ${bx()} 개</div><div class="ln">3 kg ${bx()} 개</div>`), `12 kg ${b}개, 3 kg ${n}개 (20 × ${b} + 5 × ${n} = ${goal})`];
    });
    return pack({ per: 6, per0: 4, sub: "장소마다 달라지는 무게를 재요", how: key("무게는 끌어당기는 힘의 크기예요", places([["earth", "<b>지구</b> 30 N"], ["moon", "<b>달</b> 5 N"], ["jupiter", "<b>목성</b> 75 N"], ["station", "<b>우주정거장</b> 0 N"]]) + "<p>같은 3 kg 추라도 재는 곳에 따라 무게가 달라요. 무게의 단위는 N(뉴턴)이에요.</p>", "is-four"), keyCls: "is-col", perKey: 30 }, list);
  }
  function mass(r) {
    const three = opt(["줄어요", "그대로예요", "늘어요"]), stories = shuffle(r, G.STORIES), bags = [["책가방", 3], ["수박", 6], ["강아지", 6], ["자전거", 12], ["아기", 9], ["의자", 3], ["쌀 한 포대", 18], ["큰 돌", 24], ["상자", 15], ["화분", 9]];
    const list = fill(st.n, (i) => {
      if (st.lv === 0 && i % 2 === 0 || st.lv === 1 && i % 3 === 1) { const l = int(r, 1, 4), q = i % 4 === 0 ? l : int(r, 1, 4), s = G.tiltOf(l, q), to = pick(r, ["moon", "jupiter"]); return [`t${l}${q}${to}`, `지구에서 잰 저울을 ${P[to].name}에 가져가요. 어떻게 될까요?`, `${big(tiltPic(s, { l, r: q, w: 190, h: 112, kg: true }), FREE)}${opt(["왼쪽이 내려가요", "수평이에요", "오른쪽이 내려가요"], "is-long")}`, `${G.TILTS[s]}. 양쪽이 똑같이 ${to === "moon" ? "가벼워져요" : "무거워져요"}.`]; }
      if (st.lv === 0) { const to = pick(r, ["moon", "jupiter", "station"]), n = int(r, 1, 2), a = to === "jupiter" ? "늘어요" : "줄어요"; return [`s${to}${n}`, `지구에서 잰 추를 ${P[to].name}에 가져가요. 무게는 어떻게 될까요?`, pair(springPic({ value: W("earth", n), n }), `<div class="gv-one">${placePic(to)}</div>${three}`), `${a}. ${W("earth", n)} N에서 ${W(to, n)} N이 돼요.`]; }
      if (st.lv === 1) { const [t, kg] = pick(r, bags); return [t, `${t}의 무게와 질량을 써요`, `<table class="gv-t"><tr><th></th><th>지구</th><th>달</th></tr><tr><th>무게</th><td>${kg * 10} N</td><td>${bx("")} N</td></tr><tr><th>질량</th><td>${kg} kg</td><td>${bx("")} kg</td></tr></table>`, `무게 ${kg * 10} ÷ 6 = ${kg * 10 / 6} N, 질량 ${kg} kg`]; }
      const j = stories[i % stories.length]; return [j.t + (i >= stories.length ? i : ""), "지구에서와 견주면 어떨까요? 이유도 써요", `<p class="job">${j.t}</p>${three}${lines(2)}`, `${G.CHANGES[j.a]}. ${j.why}`];
    });
    return pack({ per: 6, per0: 4, sub: "바뀌는 무게, 그대로인 질량", how: key("용수철저울은 무게를, 양팔저울은 질량을 재요", `<div class="gv-two"><figure>${springPic({ value: 60, n: 2, h: 160, step: 60 })}<figcaption><b>무게</b> 끌어당기는 힘의 크기<br>재는 곳마다 달라요</figcaption></figure><figure>${tiltPic("level", { l: 2, r: 2, kg: true })}<figcaption><b>질량</b> 물건의 양<br>어디에서나 그대로예요</figcaption></figure></div>`, "is-one"), keyCls: "is-col", perKey: 24 }, list);
  }
  function swing(r) {
    const list = fill(st.n, (i) => {
      if (st.lv === 0) { const e = int(r, 2, 12); return [`${e}`, "같은 힘으로 달에서 쳐요. 떨어질 자리에 깃발을 그려요", `${big(swingPic({ shots: [[e, "is-earth", `지구 ${e} m`]], w: 240, h: 104, top: 34 }))}<div class="ln">${e} × 6 = ${bx("")} m</div>`, `${e} × 6 = ${e * 6} m`]; }
      if (st.lv === 1) { const e = int(r, 2, 12); return i % 2 ? [`f${e}`, "달에서 깃발까지 가려면 지구에서 몇 m 가는 힘으로 쳐야 할까요?", `${swingPic({ flag: e * 6, w: 240, h: 92, top: 34 })}<div class="ln">${bx("")} ÷ 6 = ${bx("")} m</div>`, `${e * 6} ÷ 6 = ${e} m`] : [`m${e}`, "달에서 친 공이에요. 같은 힘으로 지구에서 치면 몇 m 갈까요?", `${swingPic({ shots: [[e * 6, "", `달 ${e * 6} m`]], w: 240, h: 104, top: 30 })}<div class="ln">${e * 6} ÷ 6 = ${bx("")} m</div>`, `${e * 6} ÷ 6 = ${e} m`]; }
      const e = int(r, 4, 12), one = e * 6; if (i % 2) { const far = int(r, 2, 6) * one + int(r, 5, one - 5), n = Math.ceil(far / one); return [`g${e}${far}`, `${far} m 떨어진 구덩이를 넘기려면 적어도 몇 번 이어 쳐야 할까요?`, `<p class="job">지구에서 ${e} m 가는 힘으로 달에서 쳐요</p><div class="ln">한 번에 ${bx("")} m</div><div class="ln">적어도 ${bx()} 번</div>`, `한 번에 ${one} m, ${one} × ${n - 1} = ${one * (n - 1)}, ${one} × ${n} = ${one * n}이므로 ${n}번`]; } const n = int(r, 2, 6); return [`h${e}${n}`, `달에서 ${n}번 이어 치면 모두 몇 m 갈까요?`, `${swingPic({ shots: [[e, "is-earth", `지구 ${e} m`]], w: 240, h: 92, top: 34 })}<div class="ln">${e} × 6 × ${n} = ${bx("")} m</div>`, `${e} × 6 = ${one}, ${one} × ${n} = ${one * n} m`];
    });
    return pack({ per: 6, per0: 4, sub: "달에서 공을 멀리멀리", how: key("달에서는 지구보다 여섯 배 멀리 가요", `${swingPic({ shots: [[10, "is-earth", ""], [60, "", ""]], w: 330, h: 96, top: 18 })}<p>같은 힘으로 쳐도 달은 6분의 1만큼만 끌어당겨서, 공이 오래 떠 있어요. 지구에서 10 m 가는 힘이면 달에서는 60 m 가요. 공기가 없다고 하고 셈한 값이에요.</p>`, "is-swing"), keyCls: "is-col", perKey: 36 }, list);
  }

  const common = { labs: true, lab: "무게 실험. 3 kg 추 2개를 세 곳에서 쟀어요. 바늘을 그리고 무게를 써요" };
  const EV = {
    book3: { ...common, room: "photo-m-moon", caption: "달에 간 우주인이 240 kg 상자를 한 손으로 번쩍 들었어요. 지구에서는 꿈쩍도 안 하던 상자예요.", marks: [[55, 26], [42, 60], [38.5, 11], [70, 80]], clues: [["photo-m-box", "짐 상자", "질량은 240 kg, 지구에서 잰 그대로예요."], ["photo-m-man", "우주인", "우주복에 힘을 내는 장치는 없어요."], ["photo-m-earth", "하늘의 지구", "여기는 지구가 아니라 달이에요."], ["photo-m-ground", "달 땅", "공기도 물도 없어요. 발자국이 또렷해요."]], look: "예: 상자의 질량은 그대로인데 가볍게 들려요. 바뀐 것은 장소뿐이에요.",
      guessAsk: "우주인이 천하장사가 된 이유는 무엇일까요? 먼저 예상해요", guess: ["우주복의 장치", "약한 달의 중력", "빈 상자"], cut: "mcut", cuts: ["지구에서 이 상자는", "달은 지구보다", "그래서 달에서 상자의 무게는", "우주인은 상자를"], cutKey: ["너무 무거워서 꿈쩍도 안 했어요.", "약하게(6분의 1만큼) 끌어당겨요.", "6분의 1로 줄어들어요.", "한 손으로 번쩍 들 수 있어요."],
      who: "우주인은 왜 천하장사가 되었을까요? 중력, 무게, 질량을 모두 넣어서 써요", fix: "달에서만 할 수 있는 새 운동 경기를 만들어 그려요", tag: "달 올림픽!", whoKey: "예: 달의 중력은 지구의 6분의 1이라서 상자의 무게가 6분의 1로 줄었어요. 상자의 질량은 그대로예요.", fixKey: "예: 바위 멀리 던지기, 높이뛰기. 달이 약하게 끌어당겨서 더 멀리, 더 높이 갈 수 있어요.", event: "우주인이 상자를 든 사건", same: "달에서 상자가 가벼워진 것처럼" },
    story3: { ...common, room: "photo-h-moon", caption: "달 기지 앞에서 우주인이 가볍게 친 공이 언덕 너머까지 날아갔어요. 방망이도 공도 지구에서 쓰던 그대로예요.", marks: [[30, 58], [58, 16], [21, 40], [83, 62]], clues: [["photo-h-bat", "방망이와 공", "지구에서 쓰던 그대로예요."], ["photo-h-path", "공이 날아간 길", "높이 올라가서 아주 멀리 갔어요."], ["photo-h-flag", "깃발", "바람이 없어서 펄럭이지 않아요."], ["photo-h-base", "달 기지", "유리집 안에만 공기가 있어요."]], look: "예: 공이 아주 높이, 천천히 날아갔어요. 바람은 불지 않았어요.",
      guessAsk: "공을 멀리 보낸 것은 무엇일까요? 먼저 예상해요", guess: ["달의 바람", "작아진 공", "약한 달의 중력"], cut: "hcut", cuts: ["우주인이 방망이로", "달은 공을", "공은 하늘에", "그동안 앞으로 가서 공은"], cutKey: ["공을 가볍게 쳐요.", "지구보다 약하게 끌어당겨요.", "높이, 오래 떠 있어요.", "아주 먼 곳에 떨어져요."],
      who: "공은 왜 멀리 날아갔을까요? 중력, 떠 있는 시간을 모두 넣어서 써요", fix: "달에서만 할 수 있는 새 운동 경기를 만들어 그려요", tag: "달 올림픽!", whoKey: "예: 달의 중력이 약해서 공이 천천히 내려왔어요. 떠 있는 시간이 길어서 그동안 앞으로 멀리 갔어요.", fixKey: "예: 공 멀리 차기, 높이뛰기. 달이 약하게 끌어당겨서 더 멀리, 더 높이 갈 수 있어요.", event: "공이 멀리 날아간 사건", same: "달에서 공이 멀리 날아간 것처럼" }
  };
  /** 보고서 둘째 쪽: 용수철저울 셋 → 양팔저울 → 저울 자물쇠 */
  function lab(sec) {
    const lock = [["초콜릿 상자", 10], ["보석 상자", 25], ["비밀 상자", 45]];
    return `${sec(3, common.lab, `<div class="labs is-gv">${[["earth", 30], ["moon", 5], ["jupiter", 75]].map(([p, per]) => `<div>${placePic(p)}<h4>${P[p].name}</h4><small>3 kg 추 하나에 ${per} N</small>${springPic({ n: 2, h: 178 })}<span class="ln">${bx("")} N</span></div>`).join("")}</div>`)}${sec(4, "양팔저울 실험. 지구에서 수평이던 저울을 달에 가져갔어요. 막대와 접시를 이어 그려요", `<div class="gv-bal"><div><b>지구</b>${tiltPic("level", { l: 2, r: 2, w: 170, h: 100, kg: true })}</div><div><b>달</b>${tiltPic("level", { blank: true, w: 170, h: 100 })}</div><p>용수철저울은 <i>무게 / 질량</i>을 재고<br>양팔저울은 <i>무게 / 질량</i>을 재요<br><small>맞는 말에 ○를 해요</small></p></div>`)}${sec(5, "달에서 저울 자물쇠를 열려면 3 kg 추(달에서 5 N)를 몇 개 걸어야 할까요?", `<div class="locks">${lock.map(([t, g]) => `<div>${img("lock-scale")}<p>${t}<br>바늘이 <b>${g} N</b>이면 열려요</p><span class="ln">${bx()} 개</span></div>`).join("")}</div>`, "is-grow")}`;
  }
  const labKeys = [["3", "지구 60 N, 달 10 N, 목성 150 N. 바늘은 그 눈금을 가리켜요."], ["4", "달에서도 수평이에요. 용수철저울은 무게를, 양팔저울은 질량을 재요."], ["5", "초콜릿 상자 2개, 보석 상자 5개, 비밀 상자 9개"]];
  const think = (EVENT, SAME) => [
    [["달에 가져가면 바뀌는 것에 모두 ○를 하고, 그대로인 것은 왜 그대로인지 써요.", `<div class="gv-chips">${["사과의 무게", "사과의 질량", "사과의 크기", "용수철저울의 눈금", "사과의 개수"].map((t) => `<span>${t}</span>`).join("")}</div>`, 2, "사과의 무게, 용수철저울의 눈금. 질량과 크기와 개수는 물건 그 자체의 것이라서 어디에 가져가도 바뀌지 않아요."],
      ["몸무게가 300 N인 어린이가 달에서 몸무게를 재면 몇 N일까요? 그 어린이가 달에서 살이 빠진 걸까요?", placePic("moon"), 5, "300 ÷ 6 = 50 N. 살이 빠진 것이 아니에요. 달이 약하게 끌어당겨서 무게만 줄었고, 몸의 질량은 그대로예요."],
      ["지구에서 가볍게 던진 공의 길이에요. 달에서 똑같이 던지면 공이 어떤 길로 갈지 이어 그려요.", swingPic({ shots: [[10, "is-earth", "지구"]], w: 420, h: 130, top: 26 }), 0, "지구에서보다 여섯 배 높이 올라가고 여섯 배 멀리(60 m) 가요."]],
    [[`달에 가면 줄넘기가 쉬울까요, 어려울까요? ${EVENT}과 이어서 이유를 써요.`, placePic("moon"), 5, `예: 달이 약하게 끌어당겨서 높이 뛰고 천천히 내려와요. ${SAME} 몸이 가벼워져서 한 번 뛰는 동안 줄을 여러 번 돌릴 수 있어요. 다만 천천히 내려와서 박자를 맞추기는 어려워요.`],
      ["달에서 깃털과 망치를 같은 높이에서 함께 떨어뜨렸더니 동시에 땅에 닿았어요. 지구에서는 왜 깃털이 늦게 떨어질까요?", img("obj-feather"), 5, "지구에는 공기가 있어서 깃털이 내려올 때 공기가 떠받쳐요. 달에는 공기가 없어서 무거운 것도 가벼운 것도 똑같이 떨어져요."],
      ["우주정거장에서는 용수철저울의 눈금이 0이에요. 그럼 우주정거장에서 물건의 질량은 어떻게 비교할 수 있을까요?", placePic("station"), 5, "예: 똑같은 힘으로 밀어 봐요. 질량이 큰 물건은 천천히 움직이고, 질량이 작은 물건은 빨리 움직여요. 용수철에 매달아 흔들어서 흔들리는 빠르기를 견주어도 돼요."]],
    [["탐사 로봇의 무게는 지구에서 1800 N이에요. 달의 다리는 한 번에 1000 N까지 견뎌요. 로봇이 짐을 싣고 건너려면 달에서 잰 짐의 무게는 몇 N까지 괜찮을까요? 푸는 과정을 써요.", img("obj-rover"), 5, "달에서 로봇의 무게는 1800 ÷ 6 = 300 N이에요. 1000 − 300 = 700 N이므로 짐은 달에서 700 N까지 실을 수 있어요."],
      ["용수철에 추를 하나씩 더 걸 때마다 용수철이 얼마나 늘어나는지 알아보려고 해요. 실험을 계획해요.", img("pick-weigh", "is-photo"), ["다르게 할 것", "같게 할 것", "잴 것"], "다르게 할 것: 거는 추의 수. 같게 할 것: 용수철, 추 하나의 무게, 재는 장소. 잴 것: 용수철이 늘어난 길이."],
      ["달에 놀이터를 지으려고 해요. 그네, 미끄럼틀, 시소 가운데 지구와 가장 다르게 움직일 것을 고르고, 안전하게 놀 방법을 두 가지 써요.", placePic("moon"), 5, "예: 미끄럼틀. 약하게 끌어당겨서 아주 천천히 내려와요. 높이 튀어 오르지 않게 천장이나 그물을 달고, 우주복을 꼭 입어요. 그네는 천천히 흔들리고, 시소는 지구에서처럼 무거운 쪽이 내려가요."]]
  ];
  return { gens: { weigh, mass, swing }, EV, lab, labKeys, think };
}
