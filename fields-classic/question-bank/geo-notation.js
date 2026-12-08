// 기하 기호(원장 2026-12-08 「수학 기호를 정확히 써야돼 · 그냥 ㄱㄴ 안돼 · 기호도 알려주고 선분 ㄱㄴ이라고 정확히」 「3/4 이런 분수 표현 다 고쳐」).
// 글 속에 [[seg:ㄱㄴ]] 선분 · [[ray:ㄱㄴ]] 반직선 · [[line:ㄱㄴ]] 직선 을 쓰면 글자 위에 막대·화살표를 얹은 기호가 된다.
// 반직선 기호는 출발점을 먼저 쓰고 화살표는 늘 오른쪽을 본다([[ray:ㄴㄱ]] = ㄴ에서 출발해 ㄱ 쪽으로).
// 분수(3/4)·거듭제곱·√는 math-markup.js 로 위아래 분수·근호가 된다. 독쌤이 읽을 때는 symSpoken 으로 「선분 ㄱㄴ」처럼 이름을 붙인다.
import { mathText } from "./math-markup.js?v=20261129j";

const NAME = { seg: "선분", ray: "반직선", line: "직선" };
const MARK = {
  seg: '<line x1="1" y1="5" x2="39" y2="5"/>',
  ray: '<line x1="1" y1="5" x2="38" y2="5"/><polyline points="33,1.5 39,5 33,8.5"/>',
  line: '<line x1="2" y1="5" x2="38" y2="5"/><polyline points="7,1.5 1,5 7,8.5"/><polyline points="33,1.5 39,5 33,8.5"/>'
};
const TOKEN = /\[\[(seg|ray|line):([^\]]+)\]\]/g;

let styled = false;
function style() {
  if (styled || typeof document === "undefined") return;
  styled = true;
  const css = document.createElement("style");
  css.textContent = `.gsym{position:relative;display:inline-block;padding-top:.32em;margin:0 .08em;line-height:1.1;white-space:nowrap}
.gj{font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;font-weight:600;letter-spacing:.02em}
.gsym>svg{position:absolute;left:-.05em;right:-.05em;top:0;width:calc(100% + .1em);height:.36em;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}`;
  document.head.appendChild(css);
}

// 이미 HTML로 다듬은(escape 한) 글에 쓴다
// 점·선분 이름(ㄱㄴㅁ …)은 손글씨 글꼴에서 「ㅁ」이 「12」처럼 보여, 글자만 바른 글꼴로 감싼다(태그 안의 글자는 건드리지 않음)
const plainJamo = (html) => html.split(/(<[^>]*>)/).map((c) => (c.startsWith("<") ? c : c.replace(/[ㄱ-ㅎ]+|ℓ/g, (m) => `<span class="gj">${m}</span>`))).join("");
export function symHtml(html) {
  style();
  return plainJamo(mathText(String(html ?? "")).replace(TOKEN, (_, k, t) =>
    `<span class="gsym gsym-${k}" role="img" aria-label="${NAME[k]} ${t}"><svg viewBox="0 0 40 10" preserveAspectRatio="none" aria-hidden="true">${MARK[k]}</svg>${t}</span>`));
}
// 독쌤 말: [[seg:ㄱㄴ]] → 「선분 ㄱㄴ」
export const symSpoken = (text) => String(text ?? "").replace(TOKEN, (_, k, t) => `${NAME[k]} ${t}`);
// 기호를 뺀 글(제목·목록처럼 글자만 쓸 곳)
export const symPlain = symSpoken;

// 독쌤 말은 옛 녹음대로 「까닭」(원장 2026-12-08 「음성은 그냥 까닭이라 하자」 — 화면 글은 「이유」)
export const sayOld = (t) => String(t ?? "").replace(/이유(가|는|로|예요|를|와|도|의)?/g, (_, j) => "까닭" + ({ 가: "이", 는: "은", 로: "으로", 예요: "이에요", 를: "을", 와: "과" }[j] ?? (j || "")));
