// 작은 그림: 열쇠구멍, 도장, 아이템 — 모두 한 가지 색 선·면으로
const HEAD = "M131 262C84 250 36 212 36 180V150Q36 92 94 92H276Q332 92 332 150V180C332 212 286 250 239 262Z";
export const keyhole = '<svg viewBox="0 0 18 28" aria-hidden="true"><path d="M9 1a7.6 7.6 0 0 0-3.4 14.4L3 27h12l-2.6-11.6A7.6 7.6 0 0 0 9 1Z" fill="#0d0f12"/></svg>';
/** 도장: 두 겹 동그라미 + 열쇠구멍 친구 + 「탈출」. color 한 색으로 찍힌다 */
export const stamp = (color = "currentColor") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${color}"><circle cx="100" cy="100" r="93" stroke-width="9"/><circle cx="100" cy="100" r="80" stroke-width="3.5"/></g><g fill="${color}"><g transform="translate(53 22) scale(.256)"><path d="${HEAD}"/><path d="M131 250H239L262 372H98Z"/><path d="M124 94V46M239 94V46" stroke="${color}" stroke-width="13"/><circle cx="124" cy="42" r="21"/><circle cx="239" cy="42" r="21"/><g fill="#fff"><ellipse cx="102" cy="164" rx="37" ry="43"/><ellipse cx="264" cy="164" rx="37" ry="43"/></g><circle cx="104" cy="164" r="21"/><circle cx="262" cy="164" r="21"/></g><text x="100" y="156" text-anchor="middle" font-family="Pretendard Escape, Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-weight="700" font-size="34" letter-spacing="2">탈출</text></g></svg>`;
const ic = (d) => `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ITEMS = {
  lens: { name: "돋보기", tip: "짝 하나를 알려 줘요", icon: ic('<circle cx="12" cy="12" r="7.5"/><path d="M17.6 17.6 25 25"/>') },
  glass: { name: "모래시계", tip: "20초를 더 줘요", icon: ic('<path d="M7 3h14M7 25h14M9 3c0 6 10 6 10 11S9 19 9 25M19 3c0 6-10 6-10 11s10 5 10 11"/>') },
  mix: { name: "섞기", tip: "남은 상자의 수를 새로 바꿔요", icon: ic('<path d="M3 8h5l10 12h6M3 20h5l3-3.6M15 11l3-3h6M21 5l3 3-3 3M21 17l3 3-3 3"/>') }
};
