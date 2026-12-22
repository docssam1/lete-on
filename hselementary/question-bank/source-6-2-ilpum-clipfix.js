/* 일품 6-2: 그림틀(viewBox)이 좁아 도형이 잘리던 문항을 넓힌다. 도형 좌표는 그대로 둔다. */
(function () {
  "use strict";
  const D = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  /* [문항, 지금 그림틀, 넓힌 그림틀, 지금 최대 너비, 새 최대 너비] — 배율이 바뀌지 않게 최대 너비도 같은 비율로 넓힌다 */
  const widen = [
    ["6-2i-u5-p61-example-2-1", "0 0 200 190", "-42 0 242 190"],
    ["6-2i-u5-p65-example-4-1", "0 0 260 260", "-26 -26 312 312"],
    ["6-2i-u5-p68-mission-3", "0 0 440 290", "-6 -4 446 294"],
    ["6-2i-u5-p76-mission-5", "0 0 267.5 191", "0 -18 267.5 209"],
    ["6-2i-u5-p78-mission-1", "0 0 273 213.2", "-6 -47 280 260.2"],
    ["6-2i-u5-p164-practice-108", "0 0 300 200", "-42 0 342 200"]
  ];
  widen.forEach(([id, from, to]) => {
    const item = D[id], head = `<svg viewBox="${from}"`;
    if (!item || !String(item.prompt).includes(head)) { console.warn("그림틀 보정 대상 없음", id); return; }
    const ratio = Number(to.split(" ")[2]) / Number(from.split(" ")[2]);
    const at = item.prompt.indexOf(head), end = item.prompt.indexOf(">", at);
    const tag = item.prompt.slice(at, end).replace(head, `<svg viewBox="${to}"`).replace(/max-width:(\d+(?:\.\d+)?)px/u, (_, w) => `max-width:${Math.round(Number(w) * ratio)}px`);
    item.prompt = item.prompt.slice(0, at) + tag + item.prompt.slice(end);
  });
  /* 확인학습 25: 책처럼 사분원 안쪽의 반원만 그리고 길이 표시는 도형 바깥에 둔다 */
  const it = D["6-2i-u5-p154-practice-25"];
  if (it && it.prompt.includes('id="pr5a25"')) {
    const a = it.prompt.indexOf("<clipPath"), b = it.prompt.indexOf("</svg>", a);
    it.prompt = it.prompt.slice(0, a)
      + '<path d="M190 150L78 150A112 112 0 0 1 190 38Z" fill="#d9d9d9" stroke="none"/>'
      + '<path d="M190 38A56 56 0 0 0 190 150Z" fill="#fff" stroke="none"/><path d="M78 150A56 56 0 0 1 190 150Z" fill="#fff" stroke="none"/>'
      + '<path d="M134 94A56 56 0 0 1 190 150A56 56 0 0 1 134 94Z" fill="#d9d9d9" stroke="none"/>'
      + '<path d="M190 38A56 56 0 0 0 190 150" stroke-width="1.4"/><path d="M78 150A56 56 0 0 1 190 150" stroke-width="1.4"/>'
      + '<path d="M190 150L78 150A112 112 0 0 1 190 38Z" stroke-width="1.5"/><path d="M181 150L181 141L190 141" stroke-width="0.9"/>'
      + '<circle cx="190" cy="94" r="2.6" fill="#222" stroke="none"/><circle cx="134" cy="150" r="2.6" fill="#222" stroke="none"/>'
      + '<path d="M193 40Q213 66 193 92" stroke-width="0.9" stroke-dasharray="3 2.4"/><rect x="196" y="58" width="46" height="16" fill="#fff" stroke="none"/><text x="219" y="70.4" text-anchor="middle" font-size="12.5" fill="#111" stroke="none">20 cm</text>'
      + '<path d="M136 153Q162 171 188 153" stroke-width="0.9" stroke-dasharray="3 2.4"/><rect x="141" y="156" width="42" height="15.6" fill="#fff" stroke="none"/><text x="162" y="168.4" text-anchor="middle" font-size="12.5" fill="#111" stroke="none">20 cm</text>'
      + it.prompt.slice(b);
  } else console.warn("확인학습 25 그림 보정 대상 없음");
})();
