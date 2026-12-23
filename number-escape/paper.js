// 종이 틀(연산 학습지 · 과학 탐구지가 같이 쓴다): 머리줄, 첫 장 배너, 안전띠, 문제 칸, 바닥줄. 모양은 sheet.css
const LOCK = '<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M11 21v-7a9 9 0 0 1 18 0v7" fill="none" stroke="currentColor" stroke-width="5"/><rect x="4" y="19" width="32" height="25" rx="5" fill="currentColor"/></svg>';
export const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
/** 문제 칸: 번호 · 물음 · 푸는 자리 */
export const card = (no, ask, body, cls = "") => `<li class="q ${cls}"><header><b>${no}</b><span>${ask}</span></header><div class="q-body">${body}</div></li>`;
export const bx = (cls = "is-s", v = "") => `<i class="bx ${cls}${v === "" ? "" : " is-v"}">${v}</i>`;
export const lines = (n) => `<div class="lines">${"<i></i>".repeat(n)}</div>`;
export const key = (title, body, cls = "") => `<section class="p-hint ${cls}"><h3>${title}</h3>${body}</section>`;
/** 한 쪽. k = { app, room, badge, title, sub, pic, ch, happy, foot } */
export function page(k, { first = false, title = k.title, body, no, total, seal = false }) {
  const top = `<div class="p-line"><span class="p-lock">${LOCK}<b>${k.badge}</b></span><span class="p-app">${k.app}</span><span class="p-room">${k.room}</span>${first ? '<span class="p-name">이름<i></i>날짜<i></i></span>' : ""}</div>`;
  const banner = first ? (k.pic ? `<header class="p-banner"><img class="p-pic" src="${k.pic}" alt=""><div><h2>${title}</h2>${k.sub ? `<p>${k.sub}</p>` : ""}</div>${k.ch ? `<img class="p-ch" src="${k.ch}" alt="">` : ""}</header>` : `<h2 class="p-title is-big">${title}</h2>`) : `<h2 class="p-title">${title}</h2>`;
  return `<section class="page${first ? " is-first" : ""}">${top}${banner}<div class="p-tape"></div>${body}<footer class="p-foot"><span>${k.foot}</span>${seal ? `<span class="p-seal"><img src="${k.happy}" alt=""><b>다 풀면<br>도장 팡팡</b></span>` : ""}<span class="p-no"><b>${no}</b> / ${total}</span></footer></section>`;
}
