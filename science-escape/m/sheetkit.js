// 탐구지의 공용 틀(5번 미션부터). sheet.js가 넘겨주는 도구(h) 위에 얹는다.
export function sheetKit(h) {
  const { st, bx, opt } = h, pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  /** 답 줄: 「이름 □ 단위」 */
  const ans = (label, unit = "", w = "") => `<div class="ln">${label} ${bx(w)} ${unit}</div>`, pair = (a, b, cls = "") => `<div class="mi-pair ${cls}">${a}<div>${b}</div></div>`, job = (t) => `<p class="job">${t}</p>`, nw = (t) => `<span class="nw">${t}</span>`, chips = (a) => `<div class="gv-chips">${a.map((t) => `<span>${t}</span>`).join("")}</div>`, row = (figs, cls = "") => `<div class="mi-row ${cls}">${figs.map(([pic, cap]) => `<figure>${pic}<figcaption>${cap}</figcaption></figure>`).join("")}</div>`;
  /** 겹치지 않게 n문항: make(i) → [겹침 열쇠, 물음, 본문, 정답] 또는 null. 한 갈래의 문제가 바닥나면(300번 실패) 다음 갈래로 넘어간다 */
  const fill = (n, make) => { const out = [], used = new Set(); let miss = 0, turn = 0; for (let i = 0; out.length < n && i < 9000; i++) { const v = make(out.length + turn); if (!v || used.has(v[0])) { if (++miss % 300 === 0) turn++; continue; } miss = 0; used.add(v[0]); out.push([nb(v[1]), ...v.slice(2)]); } return out; }, pack = (o, list) => ({ per: 6, per0: 4, perKey: 26, keyCls: "is-col", cols: 2, ...o, items: list.map((x) => [x[0], x[1]]), keys: list.map((x) => x[2]) });
  function nb(t) { return t.replace(/(몇|\d) (mL|L|mm³|mg|kg|g|km|cm|mm|m|N|도|개|분|칸|번|배|초|시간|장|일)(?![a-z])/g, "$1\u00a0$2"); }
  const cols = (a) => opt(a, "is-col"), long = (a) => opt(a, "is-long"), stack = (a) => opt(a, "is-long is-col");
  /** 보고서 둘째 쪽 칸들 */
  const cells = (list, cls = "") => `<div class="mi-cells ${cls}" style="--n:${list.length}">${list.map((x) => `<div>${x}</div>`).join("")}</div>`;
  return { ...h, pick, int, ans, pair, job, nw, chips, row, fill, pack, cols, long, stack, cells, lv: () => st.lv };
}
