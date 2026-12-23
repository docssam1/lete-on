// 거울과 빛의 작은 그림(단추 · 학습지). 빛의 길은 optics.js로 셈해서 그린다.
import { bounce, mirrorX, rayYs } from "./optics.js?v=1";
/** 위에서 본 거울. rays: 들어오는 빛 · 되튄 빛을 함께, onlyIn: 들어오는 빛만, hide: 거울을 가림 */
export function mirrorSvg(kind, { rays = false, onlyIn = false, hide = false, focus = false, f = 1.7, n = 5, w = 150, h = 104, label = "" } = {}) {
  const S = 24, X = (x) => w - 34 + x * S, Y = (y) => h / 2 - y * S, half = 1.75, pts = Array.from({ length: 25 }, (_, i) => { const y = -half + 2 * half * i / 24; return `${X(mirrorX(kind, f, y)).toFixed(1)} ${Y(y).toFixed(1)}`; });
  let o = ""; const arrow = (x1, y1, x2, y2, c, k = 0.55) => { const a = Math.atan2(y2 - y1, x2 - x1), mx = x1 + (x2 - x1) * k, my = y1 + (y2 - y1) * k, p = (d) => `${(mx - Math.cos(a + d) * 8).toFixed(1)} ${(my - Math.sin(a + d) * 8).toFixed(1)}`; return `<path class="${c}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${p(0.45)}L${mx.toFixed(1)} ${my.toFixed(1)}L${p(-0.45)}"/>`; };
  if (rays || onlyIn) for (const y of rayYs(n, half * 0.92)) { const b = bounce(kind, f, y), off = kind === "flat" ? 5 : 0; o += arrow(4, Y(y) - (off ? 2 : 0), X(b.x), Y(y) - (off ? 2 : 0), "ry-in", 0.4); if (rays) { let t = 9; const lim = [(4 - X(b.x)) / S / b.dx, b.dy > 0 ? (Y(b.y) - 4) / S / b.dy : b.dy < 0 ? (Y(b.y) - h + 4) / S / b.dy : 99]; t = Math.min(...lim.filter((v) => v > 0)); if (kind === "concave") t = Math.min(t, Math.hypot(-f - b.x, b.y)); o += arrow(X(b.x), Y(b.y) + off, X(b.x + b.dx * t), Y(b.y + b.dy * t) + off, "ry-out", kind === "concave" ? 0.45 : 0.62); } }
  if (focus) o += `<circle class="ry-focus" cx="${X(-f)}" cy="${Y(0)}" r="6"/>`;
  const m = hide ? `<rect class="ry-hide" x="${X(-0.5)}" y="6" width="38" height="${h - 12}" rx="8"/><text class="ry-q" x="${X(0.3)}" y="${h / 2 + 10}">?</text>` : `<path class="ry-back" d="M${pts.join("L")}" transform="translate(4 0)"/><path class="ry-mirror" d="M${pts.join("L")}"/>`;
  return `<svg class="ry" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${o}${m}</svg>`;
}
/** 빛 튕기기 판(학습지). set을 주면 그 방향으로, path를 주면 빛의 길까지 */
export function boardSvg(q, { set = q.mirrors.map((m) => m.m), path = null, size = 44 } = {}) {
  const c = size, W = (q.w + 1.1) * c, H = q.h * c, X = (i) => (i + 1.55) * c, Y = (j) => H - (j + 0.5) * c; let o = "";
  for (let i = 0; i < q.w; i++) for (let j = 0; j < q.h; j++) o += `<rect class="bd-cell" x="${X(i) - c / 2}" y="${Y(j) - c / 2}" width="${c}" height="${c}"/>`;
  o += `<path class="bd-lamp" d="M6 ${Y(q.start) - 11}h${c * 0.55}v22h-${c * 0.55}z"/><path class="ry-in" d="M${c * 0.62 + 6} ${Y(q.start)}h${c * 0.36}m-7 -5l7 5l-7 5"/>`;
  q.crates.forEach(([a, b]) => { o += `<rect class="bd-crate" x="${X(a) - c * 0.33}" y="${Y(b) - c * 0.33}" width="${c * 0.66}" height="${c * 0.66}" rx="3"/><path class="bd-line" d="M${X(a) - c * 0.33} ${Y(b) - c * 0.33}l${c * 0.66} ${c * 0.66}m0 -${c * 0.66}l-${c * 0.66} ${c * 0.66}"/>`; });
  const [gx, gy] = q.goal; o += `<path class="bd-gem" d="M${X(gx)} ${Y(gy) - c * 0.36}l${c * 0.27} ${c * 0.36}l-${c * 0.27} ${c * 0.36}l-${c * 0.27} -${c * 0.36}z"/>`;
  if (path) o += `<path class="bd-path" d="M${path.map(([x, y]) => `${X(Math.max(x, -0.6))} ${Y(y)}`).join("L")}"/>`;
  q.mirrors.forEach((m, i) => { const s = set[i] ? 1 : -1, r = c * 0.36; o += set[i] === null ? `<circle class="bd-dot" cx="${X(m.x)}" cy="${Y(m.y)}" r="${c * 0.32}"/>` : `<path class="bd-mirror" d="M${X(m.x) - r} ${Y(m.y) - s * r}L${X(m.x) + r} ${Y(m.y) + s * r}"/>`; });
  return `<svg class="bd" viewBox="0 0 ${W} ${H}" style="--w:${W}px" aria-hidden="true">${o}</svg>`;
}
