// 단추·꼬리표 그림 한 벌(REDESIGN-20261223 1단계). 이모지는 기기마다 모양·색이 달라 화면에서 튀고,
// 화면 읽기 프로그램이 엉뚱한 이름으로 읽는다 — 그래서 선 하나 굵기의 작은 SVG로 쓴다(fields-classic ui-icons.js와 같은 방식).
// 크기 하나(1.1em)·굵기 하나(1.8). 색은 글자색을 따르고, 이름은 단추 글자가 맡는다(그림은 aria-hidden).
const P = {
  print: '<path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8.5" rx="2"/><path d="M7 13.5h10V20.5H7z"/>',
  pencil: '<path d="M4 20l1-4.2L15.6 5.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20z"/><path d="M13.8 7l3.2 3.2"/>',
  camera: '<path d="M4 8h3.2l1.6-2.5h6.4L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.3"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.6 7.6 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>',
  play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>',
  skip: '<path d="M5.5 5.5L14 12l-8.5 6.5z" fill="currentColor"/><path d="M18 5.5v13" stroke-width="2.4"/>',
  prev: '<path d="M18.5 5.5L10 12l8.5 6.5z" fill="currentColor"/><path d="M6 5.5v13" stroke-width="2.4"/>',
  trash: '<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 12.5h9l1-12.5"/><path d="M10.2 10.5v6M13.8 10.5v6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  flask: '<path d="M9.5 3.5h5M10.5 3.5v6L4.8 18.6A1.3 1.3 0 0 0 5.9 20.5h12.2a1.3 1.3 0 0 0 1.1-1.9L13.5 9.5v-6"/><path d="M7.5 14.5h9"/>',
  loupe: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M8.6 14.5a6 6 0 1 1 6.8 0c-.6.5-.9 1.1-.9 1.8v1.2h-5v-1.2c0-.7-.3-1.3-.9-1.8z"/>',
  notebook: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M8.5 3.5v17M11.5 8h4.5M11.5 11.5h4.5"/>',
  doc: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8.5h5M9 12.5h7M9 16h7"/>',
  timer: '<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V9.5M9.5 3.5h5M18.5 6.5l1.5-1.5"/>',
  map: '<path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  ruler: '<rect x="2.8" y="8" width="18.4" height="8" rx="1"/><path d="M6.5 8v3M10 8v4.2M13.5 8v3M17 8v4.2"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  person: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/>',
  mail: '<rect x="3.5" y="6" width="17" height="12.5" rx="1.5"/><path d="M4 7l8 6 8-6"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/>',
  marker: '<path d="M14.5 4.5l5 5-8 8H6.5v-5z"/><path d="M4 20.5h8"/>',
  note: '<path d="M4.5 5.5h15v10h-8l-4.5 4v-4H4.5z"/>',
  folder: '<path d="M3.5 7V18.5h17V8.5h-8.5L10 6H3.5z"/>',
};
export const ICON_NAMES = Object.keys(P);
export function ic(name) {
  const body = P[name];
  if (!body) return '';
  return `<svg class="ic" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
