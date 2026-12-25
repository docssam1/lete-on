// 개념 학습지: 첫 장 개념 정리(빈칸) · 둘째 장 확인 문제(○× · 고르기 · 짧게 쓰기 · 서술형) · 정답과 채점 기준. 내용은 study-a.js · study-b.js
import { A } from "./study-a.js?v=34";
import { B } from "./study-b.js?v=34";
export const STUDY = { ...A, ...B };
/** HARD에만 나오는 서술형 하나 더. "book" · "story" = 그 사건의 「한 번 더 생각해요」를 쓴다(다른 문항과 겹치지 않는 쪽), [물음, 답] = 새로 쓴 것 */
const MORE = { 1: "book", 2: "story", 3: "story", 4: "story", 5: "story", 6: "story", 7: "book", 8: "book", 10: "story", 16: "book", 18: "book", 19: "story", 20: "story", 23: "book", 24: "book", 25: "book", 26: "story", 27: "story", 28: "book", 29: "book", 30: "book",
  9: ["유리병에 물을 담고 두드리면 물의 높이에 따라 소리가 달라요. 왜 그럴까요?", "물이 많으면 유리병이 더 느리게 떨려서 낮은 소리가 나고, 물이 적으면 빨리 떨려서 높은 소리가 나요."],
  11: ["우유에 레몬즙을 넣으면 몽글몽글 굳어요. 열 말고도 단백질을 굳게 하는 것은 무엇일까요?", "레몬즙 같은 산이에요. 산을 만나도 우유의 단백질이 엉겨 굳어요. 치즈를 만들 때도 써요."],
  12: ["압력솥에는 김이 나가는 작은 추가 달려 있어요. 추가 막히면 왜 위험할까요?", "솥 속에 수증기가 계속 쌓여 바깥으로 미는 힘이 점점 세져요. 나갈 길이 없으면 뚜껑이 튀어 나갈 수 있어요."],
  13: ["찌그러진 탁구공을 따뜻한 물에 넣으면 다시 펴져요. 왜 그럴까요?", "공 속의 공기가 따뜻해지면 부피가 커져서 안에서 바깥으로 밀어 펴요."],
  14: ["산불이 번지지 않게 나무를 미리 베어 넓은 길을 만들기도 해요. 어떤 도움이 될까요?", "길에는 탈 것이 없어요. 탈 것, 산소, 높은 온도 가운데 탈 것이 없어서 불이 건너가기 어려워요."],
  15: ["기름이 잔뜩 묻은 프라이팬을 뜨거울 때 찬물에 바로 넣으면 안 돼요. 왜 그럴까요?", "뜨거운 팬과 기름에 닿은 물이 갑자기 수증기가 되어 기름을 튀겨요. 충분히 식힌 다음에 씻어요."],
  17: ["아이스크림 가게에서 만드는 동안 쉬지 않고 젓는 이유를 두 가지 써요.", "얼음 알갱이가 크게 자라지 못하게 잘게 부수고, 공기를 섞어서 더 부드럽게 해요."],
  21: ["비행기는 자동차보다 훨씬 큰데 하늘에서는 손톱보다 작아 보여요. 왜 그럴까요?", "비행기가 아주 멀리 있기 때문이에요. 진짜 크기가 커도 거리가 멀면 작게 보여요."],
  22: ["달이 지금보다 훨씬 작다면 일식은 어떻게 보일까요?", "달이 해를 다 가리지 못해서 해의 가운데에 작고 검은 점이 지나가는 것처럼 보여요."] };
const NO = ["①", "②", "③", "④"], blanks = (t) => [...t.matchAll(/\{([^}]+)\}/g)].map((x) => x[1]);
/** lv 0 = 낱말 상자와 꼭 들어갈 말이 있음 · 1 = 없음 · 2 = 사건에서 이어진 서술형 하나 더. */
/** lv 0 = 낱말 상자와 꼭 들어갈 말이 있음 · 1 = 없음, 서술형 둘 · 2 = 같음(그림 문제가 어려워진다). pics = 실험 게임 셋의 그림 문제 [{ cls, w, items:[[물음, 그림]], keys, keyCls }] */
export function studyPages({ d, games, img, lines, page, card, k, lv, key, rng, shuffle, m, cases, pics }) {
  const more = MORE[m], from = typeof more === "string" ? cases.find((c) => c.kind === more) : null, extra = from ? [from.more, from.answer] : more, r = rng, total = key ? 5 : 4, words = d.pts.flatMap(([, t]) => blanks(t)); let bn = 0, n = 0;
  const fill = (t) => t.replace(/\{([^}]+)\}/g, (_, w) => `<span class="st-gap"><i>${++bn}</i><u style="width:${Math.max(16, w.replace(/ /g, "").length * 6.2 + 5)}mm"></u></span>`), sec = (no, t, body, cls = "") => `<section class="st-sec ${cls}"><h3><b>${no}</b>${t}</h3>${body}</section>`, wide = (l) => l.some((t) => t.length > 11), KA = ["㉠", "㉡", "㉢"];
  const p1 = `<div class="st-key"><b>핵심</b><p>${d.key}</p></div>${sec("1", lv ? "실험을 떠올리며 빈칸에 알맞은 말을 써요" : "실험을 떠올리며 빈칸에 알맞은 말을 아래 상자에서 골라 써요", `<div class="st-pts">${d.pts.map(([h, t], i) => `<div><figure>${img(`pick-${games[i].id}`)}</figure><div><h4>${h}</h4><p>${fill(t)}</p></div></div>`).join("")}</div>${lv ? "" : `<div class="st-box"><b>낱말 상자</b>${shuffle(r, [...new Set(words)]).map((w) => `<span>${w}</span>`).join("")}</div>`}`, "is-grow")}${sec("2", "낱말의 뜻을 알아 두어요", `<dl class="st-words">${d.words.map(([w, t]) => `<div><dt>${w}</dt><dd>${t}</dd></div>`).join("")}</dl>`)}${sec("3", "헷갈리기 쉬워요", `<div class="st-mis"><p><b>×</b>${d.mis[0]}</p><p class="is-ok"><b>○</b>${d.mis[1]}</p></div>`)}`;
  /* 둘째 장: 실험 게임의 그림 문제 여섯 */
  const p2 = pics.map((g) => `<ol class="qs is-${g.cls}" style="flex:${g.w};grid-template-rows:minmax(0,1fr)">${g.items.map(([a, b]) => card(++n, a, b)).join("")}</ol>`).join(""), picN = n;
  /* 셋째 장: ○× · 고르기 · 잇기 · 짧게 쓰기 */
  const picks = d.pick.map(([q, list, why]) => { const a = shuffle(r, list.map((_, i) => i)); return { q, list: a.map((i) => list[i]), at: a.indexOf(0), why }; }), mix = shuffle(r, [0, 1, 2]), essays = [[d.essay[0], d.essay[1], d.essay[2], d.essay[3]], ...(lv && extra ? [[extra[0], extra[1], null, ""]] : [])];
  const oxN = n, p3 = `${sec("4", "맞으면 ○, 틀리면 ×를 써요", `<ol class="st-ox">${d.ox.map(([t]) => `<li><b>${++n}</b><span>${t}</span><i></i></li>`).join("")}</ol>`)}${sec("5", "알맞은 것을 하나 골라요", `<ol class="st-pick">${picks.map((p) => `<li><p><b>${++n}</b>${p.q}</p><div class="${wide(p.list) ? "is-two" : ""}">${p.list.map((t, i) => `<span>${NO[i]} ${t}</span>`).join("")}</div></li>`).join("")}</ol>`)}${sec("6", "낱말과 뜻을 선으로 이어요", `<div class="st-match"><b>${++n}</b><ul>${d.words.map(([w]) => `<li><span>${w}</span><i></i></li>`).join("")}</ul><ul>${mix.map((j, i) => `<li><i></i><span><em>${KA[i]}</em>${d.words[j][1]}</span></li>`).join("")}</ul></div>`)}${sec("7", "짧게 써요", `<ol class="st-short">${d.short.map(([q]) => `<li><p><b>${++n}</b>${q}</p><i></i></li>`).join("")}</ol>`, "is-grow")}`;
  /* 넷째 장: 서술형 · 그림으로 정리 · 스스로 점검 */
  const esN = n, p4 = `${sec("8", "이유를 문장으로 설명해요", `<ol class="st-essay">${essays.map(([q, , , must]) => `<li><p><b>${++n}</b>${q}</p>${lv === 0 && must ? `<em>꼭 들어갈 말: ${must}</em>` : ""}${lines(lv ? 3 : 4)}</li>`).join("")}</ol>`)}${sec("9", "오늘 배운 것을 그림으로 그리고, 한 문장으로 써요", `<div class="st-draw"><i></i>${lines(1)}</div>`, "is-grow")}${sec("10", "스스로 점검해요. 알맞은 곳에 ○표 해요", `<ul class="st-self">${d.pts.map(([h]) => `<li><b>${h}</b><span>친구에게 설명할 수 있어요</span><em>잘해요</em><em>조금 알아요</em><em>다시 볼래요</em></li>`).join("")}</ul>`)}`;
  bn = 0; let a = 0; const row = (x, y) => `<li><b>${++a}</b><strong>${x}</strong> ${y}</li>`;
  const p5 = `${sec("1", "빈칸", `<p class="st-ans">${words.map((w) => `<span><i>${++bn}</i>${w}</span>`).join("")}</p>`)}<section class="st-sec"><h3>그림 문제</h3>${pics.map((g) => `<ol class="ans is-col ${g.keyCls || ""}">${g.keys.map((x) => `<li><b>${++a}</b>${x}</li>`).join("")}</ol>`).join("")}</section>${sec("4", "○×", `<ol class="ans is-col">${d.ox.map(([, v, why]) => row(v ? "○" : "×", why)).join("")}</ol>`)}${sec("5", "고르기", `<ol class="ans">${picks.map((p) => row(`${NO[p.at]} ${p.list[p.at]}.`, p.why)).join("")}</ol>`)}${sec("6", "잇기 · 짧게 쓰기", `<ol class="ans is-col">${row("", d.words.map(([w], j) => `${w} ${KA[mix.indexOf(j)]}`).join(", "))}${d.short.map(([, v]) => row("", v)).join("")}</ol>`)}${sec("8", "서술형(예시 답과 채점 기준)", `<ol class="ans">${essays.map(([, v, points]) => row("", `${v}${points ? `<span class="st-pt">${points.map((x) => `<span>□ ${x}</span>`).join("")}<span>둘 다 맞으면 만점, 하나면 절반을 줘요.</span></span>` : ""}`)).join("")}</ol>`)}`; void picN; void oxN; void esN;
  return page(k, { first: true, body: p1, no: 1, total }) + page(k, { title: "그림으로 풀어요", body: p2, no: 2, total }) + page(k, { title: "확인 문제", body: p3, no: 3, total }) + page(k, { title: "생각을 넓혀요", body: p4, no: 4, total }) + (key ? page(k, { title: "정답과 풀이", body: p5, no: 5, total }) : "");
}
