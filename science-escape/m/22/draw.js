// 지구와 생명 방 2번(일식과 월식)의 작은 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S as S0, C, INK, rect, circ, oval, path, line, txt, arr, dash, polish } from "../svg.js?v=34";
import { pic3 } from "../snap.js?v=34";
/* 해 · 달 · 지구는 입체로 찍은 공을 같은 자리에 같은 크기로 놓는다(학습지). 찍는 방이 없으면 null → 평면 공. 가려진 모양과 그림자, 길과 번호는 셈대로 그 위에 그린다 */
const ORB = {
  sun: (K, g) => { K.ball(g, 1, K.col(0xffc21f, { roughness: 0.25, clearcoat: 1, emissive: 0xffa800, emissiveIntensity: 0.55 })); }, dark: (K, g) => { K.ball(g, 1, K.col(0x34418a, { roughness: 0.75, clearcoat: 0, emissive: 0x28336b, emissiveIntensity: 0.5 })); }, black: (K, g) => { K.ball(g, 1, K.col(0x10163a, { roughness: 0.8, clearcoat: 0 })); },
  moon: (K, g) => { const m = K.col(0xffe9b0, { roughness: 0.6, clearcoat: 0.25, emissive: 0xffe2a0, emissiveIntensity: 0.32 }), d = K.col(0xe3bd74, { roughness: 0.8, clearcoat: 0, emissive: 0xe3bd74, emissiveIntensity: 0.18 }); K.ball(g, 1, m); for (const [x, y, r] of [[-0.31, 0.31, 0.27], [0.28, 0.42, 0.17], [-0.42, -0.24, 0.2], [0.38, -0.14, 0.18], [0.07, -0.56, 0.14], [0.66, 0.2, 0.09], [-0.7, 0.1, 0.09]]) { const z = Math.sqrt(1 - x * x - y * y), q = K.group(g, x * 0.985, y * 0.985, z * 0.985); q.lookAt(x * 9, y * 9, z * 9); K.ball(q, r, d).scale.z = 0.1; K.ring(q, r, r * 0.13, m, 0, 0, 0.012); } },
  earth: (K, g) => { const o = K.ball(g, 1, new K.THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, map: K.tex(512, 256, (c, w, h) => { c.fillStyle = "#36a4f0"; c.fillRect(0, 0, w, h); c.fillStyle = "#58cb6c"; for (const [x, y, a, b] of [[96, 84, 38, 28], [128, 104, 26, 20], [74, 66, 26, 14], [170, 160, 24, 30], [160, 132, 18, 16], [90, 176, 16, 12], [300, 90, 60, 34], [350, 150, 30, 34], [440, 80, 40, 24]]) { c.beginPath(); c.ellipse(x, y, a, b, 0.4, 0, 7); c.fill(); } c.fillStyle = "#fff"; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 14, w, 14); }) })); o.rotation.set(0.25, 0, 0); }
}, orb3 = (k, x, y, r) => { const p = pic3(`22${k}`, ORB[k], { from: [0, 0, 1], shadow: false, pad: 1.02, wide: 260 }); if (!p) return null; const a = p.at(0, 0, 0), w = r / (p.at(1, 0, 0)[0] - a[0]); return p.img(+(x - a[0] * w).toFixed(2), +(y - a[1] * w).toFixed(2), +w.toFixed(2), +w.toFixed(2)); };
const S = (w, h, body, cls) => (body.includes("<image ") ? S0(w, h, body.split(/(<image [^>]*>)/).map((s) => (s.startsWith("<image ") ? s : polish(s))).join(""), `${cls} is-3d`) : S0(w, h, body, cls));
import { SUN, MOON, EARTH, LOCK, TOWNS, town, cones } from "./calc.js?v=34";
import { SKY, SHADE } from "./paint.js?v=34";
let uid = 0; const PI = Math.PI, DARK = "#28336b", NIGHT = "#22305c", f1 = (v) => Math.round(v * 10) / 10, none = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const clip = (shape, body) => { const id = `ec${++uid}`; return `<defs><clipPath id="${id}">${shape}</clipPath></defs><g clip-path="url(#${id})">${body}</g>`; };
const sunBall = (x, y, r, rays = true) => (rays ? Array.from({ length: 8 }, (_, i) => { const a = i * PI / 4 + 0.2; return line(f1(x + Math.cos(a) * r * 1.22), f1(y + Math.sin(a) * r * 1.22), f1(x + Math.cos(a) * r * 1.48), f1(y + Math.sin(a) * r * 1.48), C.orange, Math.max(1.6, r * 0.14)); }).join("") : "") + (orb3("sun", x, y, r) || circ(x, y, r, C.yel, INK, 2));
const moonBall = (x, y, r) => orb3("moon", +x, +y, r) || circ(x, y, r, "#fff3c9", INK, 1.8) + `<circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.24)}" fill="#e0bc74"/><circle cx="${f1(x + r * 0.32)}" cy="${f1(y + r * 0.3)}" r="${f1(r * 0.17)}" fill="#e0bc74"/>`;
const earthBall = (x, y, r) => orb3("earth", x, y, r) || circ(x, y, r, "#54b4f2", INK, 2) + clip(`<circle cx="${x}" cy="${y}" r="${r - 1}"/>`, `<ellipse cx="${x - r * 0.3}" cy="${y - r * 0.35}" rx="${r * 0.5}" ry="${r * 0.34}" fill="${C.green}"/><ellipse cx="${x + r * 0.45}" cy="${y + r * 0.35}" rx="${r * 0.42}" ry="${r * 0.4}" fill="${C.green}"/>`);
/** 둥근 창에 보이는 해와 달. see = { rm, off, dx, kind } , blank면 해의 테두리만(색칠하는 칸) */
export function seePic(see, { blank = false, w = 110 } = {}) {
  const c = 55, R = 25, { rm = 1, off = 0, dx = 0, kind } = see, mx = f1(c + dx * R), my = f1(c - off * R); if (blank) return S(w, 110, circ(c, c, 50, "#fff", INK, 3) + circ(c, c, R, "#fff", INK, 2, dash), "is-see");
  let o = circ(c, c, 50, NIGHT, INK, 3); if (kind === "total") o += Array.from({ length: 12 }, (_, i) => { const a = i * PI / 6, l = i % 2 ? 1.45 : 1.68; return `<path d="M${f1(c + Math.cos(a - 0.16) * R)} ${f1(c + Math.sin(a - 0.16) * R)}L${f1(c + Math.cos(a) * R * l)} ${f1(c + Math.sin(a) * R * l)}L${f1(c + Math.cos(a + 0.16) * R)} ${f1(c + Math.sin(a + 0.16) * R)}Z" fill="#e6eeff"/>`; }).join("") + `<circle cx="${c}" cy="${c}" r="${R * 1.14}" fill="#fff"/>` + (orb3("black", mx, my, R * Math.max(1.02, Math.min(rm, 1.08))) || `<circle cx="${mx}" cy="${my}" r="${f1(R * Math.max(1.02, Math.min(rm, 1.08)))}" fill="#0d1230"/>`);
  else o += (orb3("sun", c, c, R) || `<circle cx="${c}" cy="${c}" r="${R}" fill="${C.yel}"/>`) + (kind === "none" ? "" : clip(`<circle cx="${c}" cy="${c}" r="48"/>`, orb3("dark", mx, my, R * rm) || `<circle cx="${mx}" cy="${my}" r="${f1(R * rm)}" fill="${DARK}" stroke="#aebcff" stroke-width="1.2"/>`));
  return S(w, 110, o, "is-see");
}
/** 밤하늘의 달: 모양 변화(e) 또는 지구 그림자(dx, dy, red) */
export function moonPic({ e = null, dx = -9, dy = 0, red = 0 }) {
  const c = 55, R = 29; let o = circ(c, c, 50, NIGHT, INK, 3) + [[22, 30], [86, 26], [90, 78], [26, 84], [55, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#fff"/>`).join(""), m = orb3("moon", c, c, R) || `<circle cx="${c}" cy="${c}" r="${R}" fill="#fff0c0"/>` + [[-9, -9, 8], [8, -12, 5], [-12, 7, 6], [11, 4, 5], [2, 16, 4]].map(([a, b, r]) => `<circle cx="${c + a}" cy="${c + b}" r="${r}" fill="#e6c684"/>`).join("");
  if (e !== null) { const a = ((e % 360) + 360) % 360, cs = Math.cos(a * PI / 180), rx = f1(Math.abs(cs) * R), wax = a <= 180; if (a !== 180) m += `<path transform="${wax ? "" : `translate(${2 * c} 0) scale(-1 1)`}" d="M${c} ${c - R}A${R} ${R} 0 0 0 ${c} ${c + R}A${rx} ${R} 0 0 ${cs < 0 ? 1 : 0} ${c} ${c - R}Z" data-flat="1" fill="#141d4a"/>`; }
  else { const D = Math.hypot(dx, dy) * R, Q = SHADE * R, f = `data-flat="1" fill="${red ? "#e0482a" : "#33204a"}" opacity="${red ? 0.8 : 0.95}"`; if (D + R <= Q) m += `<circle cx="${c}" cy="${c}" r="${R}" ${f}/>`; else if (D < Q + R) { const x = (D * D + R * R - Q * Q) / (2 * D), h = Math.sqrt(R * R - x * x); m += `<path transform="translate(${c} ${c}) rotate(${f1(Math.atan2(-dy, dx) * 180 / PI)})" d="M${f1(x)} ${f1(h)}A${f1(Q)} ${f1(Q)} 0 0 1 ${f1(x)} ${f1(-h)}A${R} ${R} 0 ${x < 0 ? 1 : 0} 1 ${f1(x)} ${f1(h)}Z" ${f}/>`; } }
  return S(110, 110, o + m, "is-see");
}
export const skyPic = (k) => (SKY[k].sun ? seePic(SKY[k].sun) : moonPic(SKY[k].moon));
/** 위에서 내려다본 달의 길. s 해의 자리 · p 달의 자리(없으면 안 그림) · shade 그림자 · n 길이 납작한 판과 만나는 점 */
export function orbitPic({ s = 9, p = null, shade = false, nums = true, n = null, mark = [] } = {}) {
  const c = 80, R = 52, A = (k) => (k - 3) * PI / 6, at = (k, r = R) => [c + Math.cos(A(k)) * r, c + Math.sin(A(k)) * r], [sx, sy] = at(s, 70); let o = "";
  const turn = (body) => `<g transform="translate(${c} ${c}) rotate(${f1((s - 3) * 30)})">${body}</g>`; if (shade) o += turn(`<path d="M0 -16L-75 -13V13L0 16Z" fill="${NIGHT}" opacity=".38"/>`);
  if (n === null) o += circ(c, c, R, "none", "#7d8fb8", 2.2, dash); else { const [x0, y0] = at(n), [x1, y1] = at(n + 6); o += path(`M${f1(x0)} ${f1(y0)}A${R} ${R} 0 0 1 ${f1(x1)} ${f1(y1)}`, "none", C.red, 4) + path(`M${f1(x1)} ${f1(y1)}A${R} ${R} 0 0 1 ${f1(x0)} ${f1(y0)}`, "none", C.blue, 4); }
  for (let k = 1; k <= 12; k++) { const [x, y] = at(k); if (n !== null && (k - n) % 6 === 0) o += circ(f1(x), f1(y), 6, C.yel, INK, 2); else if (n === null) o += circ(f1(x), f1(y), 8.4, mark.includes(k) ? C.yel : "#fff", INK, 1.5) + (nums ? txt(f1(x), f1(y + 3.6), k, 10.5) : ""); }
  o += earthBall(c, c, 16) + turn(`<path d="M0 -16A16 16 0 0 0 0 16Z" fill="${NIGHT}" opacity=".62"/>`) + sunBall(f1(sx), f1(sy), 7.6); if (p !== null) { const [x, y] = at(p); o += moonBall(f1(x), f1(y), 8.4) + `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1((s - 3) * 30)})" d="M0 -8.4A8.4 8.4 0 0 0 0 8.4Z" fill="${NIGHT}" opacity=".8"/>`; }
  return S(160, 160, o, "is-orbit");
}
/* 옆에서 본 해 · 달 · 땅. 셈과 같은 자리(calc.js)를 그대로 옮겨 그린다 */
const X = (x) => 6 + (x + 4.3) * 33, Y = (y) => 72 - y * 33;
/** 위아래로 그림 밖에 나가는 곳을 잘라 낸다 */
const trim = (a, q) => a.flatMap((p, i) => { const o = a[(i + 1) % a.length], A = q * p[1] <= 2.1, B = q * o[1] <= 2.1, k = (q * 2.1 - p[1]) / (o[1] - p[1]); return [...(A ? [p] : []), ...(A !== B ? [[p[0] + (o[0] - p[0]) * k, q * 2.1]] : [])]; });
const poly = (b) => { const a = trim(trim(b, 1), -1); return `M${a.map(([x, y]) => `${f1(X(x))} ${f1(Y(y))}`).join("L")}Z`; };
export function sidePic({ moon = null, v = null, rays = false, nums = true, two = null, kinds = null } = {}) {
  const w = 214, [ex, er] = [X(EARTH.x), EARTH.r * 33]; let o = ""; if (moon && rays) { const c = cones(moon, 2.3); o += none(poly(c.beam), C.yel, 0.4) + none(poly(c.pen), "#8ea2d8", 0.45) + none(poly(c.umb), NIGHT, 0.85); }
  const seg = (q) => { const h = f1(Math.sqrt(q * q - (ex - w) ** 2)), a = f1(q); return `M${w} ${f1(Y(0) - h)}A${a} ${a} 0 0 0 ${w} ${f1(Y(0) + h)}`; }; o += `<path d="${seg(er)}Z" fill="#7cd08a"/><path d="${seg(er - 21)}Z" fill="#a9dcf7"/>` + path(seg(er), "none", INK, 2.4) + sunBall(X(SUN.x), Y(0), SUN.r * 33, false);
  if (moon) o += moonBall(f1(X(moon[0])), f1(Y(moon[1])), MOON.r * 33); if (two) for (const [d, l] of two) o += circ(f1(X(d[0])), f1(Y(d[1])), MOON.r * 33, "none", INK, 1.8, dash) + txt(f1(X(d[0])), f1(Y(d[1]) + 4), l, 11);
  for (const t of TOWNS) { const [x, y] = town(t), a = Math.atan2(y, x - EARTH.x), q = [X(x) - Math.cos(a) * 11, Y(y) + Math.sin(a) * 11]; if (nums) o += circ(f1(q[0]), f1(q[1]), 6, t === v ? C.yel : "#fff", INK, 1.2) + txt(f1(q[0]), f1(q[1] + 3.2), t, 9); if (t === v) o += `<circle cx="${f1(X(x))}" cy="${f1(Y(y))}" r="3.4" fill="${C.red}" stroke="${INK}" stroke-width="1.2"/>`; } void kinds;
  return S(w, 144, o, "is-side");
}
/** 자물쇠와 등불 */
export function lampPic({ cover = 0, sleep = false } = {}) {
  const lid = (x) => circ(x, 52, 7, "#fff", INK, 1.8) + (sleep ? `<path d="M${x - 7} 52a7 7 0 0 1 14 0z" fill="#2f6fc0"/>` + line(x - 7, 52, x + 7, 52, INK, 2.4) : circ(x - 2, 52, 2.8, INK, "none", 0)); let o = cover < 1 ? sunBall(30, 66, 17) : sunBall(30, 66, 17, false); if (cover) o += moonBall(68, 66, 12); if (cover < 1) o += arr(cover ? 84 : 56, 66, 100, 66, C.orange, 3); else o += none("M68 54L104 61V71L68 78Z", NIGHT, 0.5);
  o += path("M118 40v-9a16 16 0 0 1 32 0v9", "none", INK, 11) + path("M118 40v-9a16 16 0 0 1 32 0v9", "none", "#dfe8f0", 6.5) + rect(104, 38, 60, 58, "#3f7fd0", 12) + lid(122) + lid(146) + circ(134, 77, 13, cover < 1 ? C.yel : "#0d1230"); if (sleep) o += txt(170, 32, "z", 15, { w: 800 }) + txt(179, 20, "z", 11, { w: 800 }); return S(188, 104, o, "is-lamp");
}
void oval; void LOCK;
