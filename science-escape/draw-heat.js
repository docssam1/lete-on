// 물질 방 1번 미션의 작은 그림(단추 · 탐구지): 자른 달걀 네 모습 · 먹을거리 컵 · 물 온도 · 열이 들어가는 길. 그림 속에 답을 쓰지 않는다.
import { FOODS, isSet } from "./heat.js?v=22";
const bowl = '<path class="eg-bowl" d="M16 46Q18 90 58 92H92Q132 90 134 46z"/><ellipse class="eg-rim" cx="75" cy="46" rx="59" ry="15"/>';
/** 자른 달걀: half 반숙 · hard 완숙(반으로 자름) · spa 노른자만 익음 · raw 덜 익음(그릇에 깨 넣음) · blank 색칠할 빈 달걀 */
export function eggPic(kind, cls = "") {
  const cut = (yolk) => `<ellipse class="eg-shell" cx="75" cy="51" rx="55" ry="41"/><ellipse class="eg-white" cx="75" cy="51" rx="49" ry="35.5"/>${yolk}`;
  const body = kind === "blank" ? '<ellipse class="eg-shell is-blank" cx="75" cy="51" rx="55" ry="41"/><ellipse class="eg-white" cx="75" cy="51" rx="49" ry="35.5"/><circle class="eg-line" cx="75" cy="52" r="20"/>' : kind === "hard" ? cut('<circle class="eg-yolk is-set" cx="75" cy="52" r="20"/><path class="eg-grain" d="M66 46h3M77 43h3M84 53h3M70 59h3M79 62h3M63 54h3"/>')
    : kind === "half" ? cut('<path class="eg-yolk is-run" d="M75 32a20 20 0 0 1 20 20c0 8 -1 9 1 17c1 5 1 13 -4 13s-4 -6 -5 -10c-1 -3 -4 -2 -7 -1a20 20 0 1 1 -5 -39z"/><path class="eg-shine" d="M63 45q5 -8 13 -7"/>')
    : kind === "spa" ? `${bowl}<path class="eg-milk" d="M26 47q6 -11 22 -9q12 -8 26 -3q16 -7 28 2q17 0 21 10q-4 11 -23 10q-14 6 -26 1q-14 5 -25 0q-18 1 -23 -11z"/><circle class="eg-yolk is-set" cx="76" cy="40" r="18"/><path class="eg-grain" d="M68 34h3M78 31h3M84 40h3M71 45h3M79 48h3"/>`
    : `${bowl}<ellipse class="eg-clear" cx="75" cy="47" rx="50" ry="11"/><ellipse class="eg-yolk is-run" cx="72" cy="45" rx="25" ry="8.5"/><path class="eg-shine" d="M58 42q8 -3 16 -2.5"/>`;
  return `<svg class="eg ${cls}" viewBox="0 0 150 100" aria-hidden="true">${body}</svg>`;
}
/** 먹을거리 컵: set이면 굳은 모습. null이면 비어 있는 컵(색칠용) */
export function cupPic(food, set) {
  const full = set === null ? "" : food === "fish" ? `<path class="eg-fish ${set ? "is-set" : ""}" d="M20 34q15 -7 30 0v24q-15 6 -30 0z"/><path class="eg-flake" d="M24 42q11 -5 22 0M24 50q11 -5 22 0"/>` : set ? `<path class="eg-in is-${food} is-set" d="M16.5 32q6 -5 11 -1q5 -5 11 0q7 -4 15 1L49.5 68H20.500z"/>` : `<path class="eg-in is-${food}" d="M16.5 34H53.500L49.5 68H20.500z"/><path class="eg-shine" d="M23 40q8 -3 14 0"/>`;
  return `<svg class="eg is-cup" viewBox="0 0 70 78" aria-hidden="true">${full}<path class="eg-glass" d="M13 12L19 70H51L57 12"/></svg>`;
}
export const cupsPic = (foods, t) => `<div class="eg-cups">${foods.map((f) => `<figure>${cupPic(f, isSet(f, t))}<figcaption>${FOODS[f].name}</figcaption></figure>`).join("")}</div>`;
/** 냄비의 물: 온도에 따라 불꽃과 거품이 달라진다 */
export function waterPic(t) {
  const n = t >= 100 ? 9 : t >= 90 ? 6 : t >= 70 ? 3 : 0, f = t >= 100 ? 16 : t >= 90 ? 13 : t >= 65 ? 9 : 5; let o = ""; for (let i = 0; i < n; i++) o += `<circle class="eg-bub" cx="${36 + (i * 37) % 78}" cy="${40 + (i * 23) % 26}" r="${2.5 + i % 3}"/>`;
  return `<svg class="eg" viewBox="0 0 150 100" aria-hidden="true"><path class="eg-water" d="M26 33H124V68q0 5 -6 5H32q-6 0 -6 -5z"/>${o}<ellipse class="eg-egg" cx="75" cy="60" rx="15" ry="11"/><path class="eg-pot" d="M22 20V68q0 8 9 8H119q9 0 9 -8V20M10 32H22M128 32H140"/>${[48, 75, 102].map((x) => `<path class="eg-fire" d="M${x - 7} 97q-3 -7 3 -${f * 0.6}q1 -5 4 -${f * 0.5}q1 6 5 ${f * 0.55}q5 5 2 ${f * 0.5 + 2}z"/>`).join("")}${n ? '<path class="eg-steam" d="M55 13q-5 -5 0 -10M75 13q-5 -5 0 -10M95 13q-5 -5 0 -10"/>' : ""}</svg>`;
}
/** 열이 들어가는 길: 바깥에서 안으로 화살표 */
export function heatPic() { const a = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<g transform="translate(75 51) rotate(${d})"><path class="eg-ar" d="M66 0H45"/><path class="eg-tip" d="M48 -6v12l-10 -6z"/></g>`).join(""); return `<svg class="eg is-heat" viewBox="-12 -24 174 150" aria-hidden="true"><ellipse class="eg-shell" cx="75" cy="51" rx="52" ry="40"/><ellipse class="eg-white" cx="75" cy="51" rx="46" ry="35"/><circle class="eg-yolk is-set" cx="75" cy="52" r="19"/>${a}</svg>`; }
