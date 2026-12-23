// 거울과 빛의 작은 그림(단추 · 학습지). 빛의 길은 optics.js로 셈해서 그린다.
import { bounce, mirrorX, rayYs } from "./optics.js?v=4";
/** 위에서 본 거울. rays: 들어오는 빛 · 되튄 빛을 함께, onlyIn: 들어오는 빛만, hide: 거울을 가림 */
export function mirrorSvg(kind, { rays = false, onlyIn = false, hide = false, focus = false, f = 1.7, n = 5, w = 150, h = 104, label = "" } = {}) {
  const S = 24, X = (x) => w - 34 + x * S, Y = (y) => h / 2 - y * S, half = 1.75, pts = Array.from({ length: 25 }, (_, i) => { const y = -half + 2 * half * i / 24; return `${X(mirrorX(kind, f, y)).toFixed(1)} ${Y(y).toFixed(1)}`; });
  let o = ""; const arrow = (x1, y1, x2, y2, c, k = 0.55) => { const a = Math.atan2(y2 - y1, x2 - x1), mx = x1 + (x2 - x1) * k, my = y1 + (y2 - y1) * k, p = (d) => `${(mx - Math.cos(a + d) * 8).toFixed(1)} ${(my - Math.sin(a + d) * 8).toFixed(1)}`; return `<path class="${c}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${p(0.45)}L${mx.toFixed(1)} ${my.toFixed(1)}L${p(-0.45)}"/>`; };
  if (rays || onlyIn) for (const y of rayYs(n, half * 0.92)) { const b = bounce(kind, f, y), off = kind === "flat" ? 5 : 0; o += arrow(4, Y(y) - (off ? 2 : 0), X(b.x), Y(y) - (off ? 2 : 0), "ry-in", 0.4); if (rays) { let t = 9; const lim = [(4 - X(b.x)) / S / b.dx, b.dy > 0 ? (Y(b.y) - 4) / S / b.dy : b.dy < 0 ? (Y(b.y) - h + 4) / S / b.dy : 99]; t = Math.min(...lim.filter((v) => v > 0)); if (kind === "concave") t = Math.min(t, Math.hypot(-f - b.x, b.y)); o += arrow(X(b.x), Y(b.y) + off, X(b.x + b.dx * t), Y(b.y + b.dy * t) + off, "ry-out", kind === "concave" ? 0.45 : 0.62); } }
  if (focus) o += `<circle class="ry-focus" cx="${X(-f)}" cy="${Y(0)}" r="6"/>`;
  const d = `M${pts.join("L")}`, ends = [pts[0], pts[24]].map((v) => v.split(" ")).map(([a, c]) => `<circle class="ry-cap" cx="${+a + 2}" cy="${c}" r="4.4"/>`).join("");
  const m = hide ? `<rect class="ry-hide" x="${X(-0.5)}" y="6" width="38" height="${h - 12}" rx="8"/><text class="ry-q" x="${X(0.3)}" y="${h / 2 + 10}">?</text>` : `<path class="ry-back" d="${d}" transform="translate(4 0)"/><path class="ry-mirror" d="${d}"/><path class="ry-shine" d="M${pts.slice(3, 11).join("L")}" transform="translate(.8 0)"/>${ends}`;
  return `<svg class="ry" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${o}${m}</svg>`;
}
const GEM = "../number-escape/assets/gem-0.webp?v=6", CRATE = "../number-escape/assets/crate.webp?v=6";
/** 빛 튕기기 판(탐구지). set을 주면 그 방향으로, path를 주면 빛의 길까지 */
export function boardSvg(q, { set = q.mirrors.map((m) => m.m), path = null, size = 44 } = {}) {
  const c = size, L = c * 1.15, P = c * 0.2, W = q.w * c + L + P, H = q.h * c + P * 2, X = (i) => L + (i + 0.5) * c, Y = (j) => H - P - (j + 0.5) * c; let o = `<rect class="bd-frame" x="${L - P}" y="1" width="${q.w * c + P * 2 - 1}" height="${H - 2}" rx="${c * 0.16}"/>`;
  for (let i = 0; i < q.w; i++) for (let j = 0; j < q.h; j++) o += `<rect class="bd-cell${(i + j) % 2 ? " is-b" : ""}" x="${X(i) - c / 2}" y="${Y(j) - c / 2}" width="${c}" height="${c}"/>`;
  const y = Y(q.start); o += `<path class="bd-body" d="M${c * 0.04} ${y - c * 0.16}h${c * 0.42}l${c * 0.16} -${c * 0.11}h${c * 0.12}v${c * 0.54}h-${c * 0.12}l-${c * 0.16} -${c * 0.11}h-${c * 0.42}z"/><path class="bd-glass" d="M${c * 0.74} ${y - c * 0.27}h${c * 0.1}v${c * 0.54}h-${c * 0.1}z"/><path class="bd-ray" d="M${L} ${y}h${c * 0.3}m-${c * 0.15} -${c * 0.13}l${c * 0.15} ${c * 0.13}l-${c * 0.15} ${c * 0.13}"/>`;
  q.crates.forEach(([a, b]) => { o += `<image href="${CRATE}" x="${X(a) - c * 0.47}" y="${Y(b) - c * 0.36}" width="${c * 0.94}" height="${c * 0.7}"/>`; });
  const [gx, gy] = q.goal; o += `<image href="${GEM}" x="${X(gx) - c * 0.39}" y="${Y(gy) - c * 0.39}" width="${c * 0.78}" height="${c * 0.78}"/>`;
  if (path) o += `<path class="bd-path" d="M${path.map(([x, v]) => `${X(Math.max(x, -0.6))} ${Y(v)}`).join("L")}"/>`;
  q.mirrors.forEach((m, i) => { const s = set[i] ? 1 : -1, r = c * 0.34, d = `M${X(m.x) - r} ${Y(m.y) - s * r}L${X(m.x) + r} ${Y(m.y) + s * r}`; o += set[i] === null ? `<circle class="bd-dot" cx="${X(m.x)}" cy="${Y(m.y)}" r="${c * 0.36}"/>` : `<path class="bd-mback" d="${d}"/><path class="bd-mirror" d="${d}"/>`; });
  return `<svg class="bd" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
}
/** 색칠하는 온도계. max까지 눈금 20도, mark는 자물쇠가 녹는 온도 */
export function thermo({ max = 120, step = 20, fill = null, mark = null, h = 150, w = 62 } = {}) {
  const top = 12, bot = h - 26, Y = (t) => bot - (bot - top) * t / max; let o = `<path class="th-glass" d="M14 ${top}a8 8 0 0 1 16 0V${bot + 2}a14 14 0 1 1 -16 0z"/><circle class="th-red" cx="22" cy="${bot + 12}" r="9.5"/>`;
  o += `<path class="th-red" d="M18 ${bot + 6}V${fill === null ? bot : Y(fill)}h8V${bot + 6}z"/>`;
  for (let t = 0; t <= max; t += step) o += `<path class="th-tick" d="M31 ${Y(t)}h6"/><text class="th-num" x="40" y="${Y(t) + 3.4}">${t}</text>`;
  if (mark !== null) o += `<path class="th-mark" d="M4 ${Y(mark)}h28"/>`;
  return `<svg class="th" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}</svg>`;
}
