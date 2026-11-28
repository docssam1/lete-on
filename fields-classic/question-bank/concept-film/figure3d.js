// 그림 논증을 3D 물건으로 세운다(원장 2026-11-28 「너무 허접 종이 스타일이잖아」).
// proof-board.js figure()와 같은 그리기 약속(poly·seg·path·wedge·arc·dot·circle·right·ticks·label·note·arcPath·raw)을 받아서
//   · 도형(칠한 다각형) → 모서리가 둥근 얇은 아크릴 판(흰 판 · 색 판은 보석 유리)
//   · 선 → 옻칠한 관(색 선은 빛나는 유리 관), 점선은 토막 관
//   · 각(부채꼴) → 보석 유리 조각, 점 → 금 구슬
//   · 글자 → 화면 글자(언제나 또렷하게, 3D 자리를 따라감)
// 논증 파일(course2-proofs)과 판서 화면은 그대로 — 영상에서만 이 그리개를 쓴다. 그림은 k의 순수 함수라 매번 새로 짓는다.
import { THREE } from "./film-engine.js?v=20261128u";

const PAL = { // 판서 색 → 보석 색
  "#26324a": 0xf3efe6, "#9aa6c4": 0xa9b6d6, "#e8503a": 0xe5392a, "#2f9e5f": 0x14a05a, "#2f6fe0": 0x2160f0,
  "#8e5bd8": 0x7b3ff0, "#f39a1e": 0xf59a0b, "#1f9aa8": 0x0aa2b0,
  "#ffe1dc": 0xe5392a, "#dcf5e5": 0x14a05a, "#dde9ff": 0x2160f0, "#ece0fb": 0x7b3ff0, "#ffe9cc": 0xf59a0b
};
const PLATE = { "#fffdf7": 0xe8eef9, "#fff": 0xe8eef9, "#ffffff": 0xe8eef9, "white": 0xe8eef9, "#f3ead6": 0xf0c768 };
const SOFT = new Set(["#ffe1dc", "#dcf5e5", "#dde9ff", "#ece0fb", "#ffe9cc"]);
const hex = (c) => String(c || "").trim().toLowerCase();
const colorOf = (c) => PAL[hex(c)] ?? (hex(c).startsWith("#") ? new THREE.Color(hex(c)).getHex() : 0xf3efe6);
const cssOf = (c) => `#${new THREE.Color(colorOf(c)).getHexString()}`;

const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true);
const UNIT_SPH = new THREE.SphereGeometry(1, 18, 12);
const Y_UP = new THREE.Vector3(0, 1, 0);

export function createFigure3D(scene, { W, H, FW, FH, stage }) {
  const root = new THREE.Group(); scene.add(root);
  const s = FW / W; // 그림 1px = s cm
  const X = (px) => (px / W - 0.5) * FW, Z = (py) => (py / H - 0.5) * FH;
  const labelRoot = document.createElement("div"); labelRoot.className = "f3-labels"; stage.append(labelRoot);

  // ── 재료(색·투명도마다 하나씩 모아 둔다) ──
  const mats = new Map();
  const mat = (kind, color, op) => {
    const q = Math.round(Math.max(0, Math.min(1, op)) * 20) / 20, key = `${kind}|${color}|${q}`;
    if (mats.has(key)) return mats.get(key);
    const c = new THREE.Color(color), m = {
      ink: () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.06, emissive: c.clone().multiplyScalar(0.18), emissiveIntensity: 1 }), // 진주빛 관
      glow: () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, emissive: c.clone().multiplyScalar(0.55), emissiveIntensity: 0.6 }),
      plate: () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, emissive: c.clone().multiplyScalar(0.14), emissiveIntensity: 1, sheen: 0.6, sheenRoughness: 0.35, sheenColor: new THREE.Color(0xffffff), iridescence: 0.35, iridescenceIOR: 1.3, envMapIntensity: 1.4 }), // 젖빛 유리 판
      jewel: () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, emissive: c.clone().multiplyScalar(0.35), emissiveIntensity: 0.5, iridescence: 0.55, iridescenceIOR: 1.3, specularIntensity: 1, envMapIntensity: 1.5 }),
      gold: () => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.85, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.05 })
    }[kind]();
    const base = kind === "jewel" ? 0.7 : kind === "plate" ? 0.3 : 1;
    m.transparent = true; m.opacity = base * q; m.depthWrite = q * base > 0.9;
    mats.set(key, m);
    return m;
  };

  // ── 물건 풀: 관·구슬은 같은 모양을 늘여 쓰고, 판은 새로 지어 다음에 버린다 ──
  const tubes = [], balls = [], plates = [];
  let nt = 0, nb = 0, np = 0, layer = 0, alpha = 1;
  const tubeMesh = () => { if (nt >= tubes.length) { const m = new THREE.Mesh(UNIT_CYL); m.castShadow = true; root.add(m); tubes.push(m); } return tubes[nt++]; };
  const ballMesh = () => { if (nb >= balls.length) { const m = new THREE.Mesh(UNIT_SPH); m.castShadow = true; root.add(m); balls.push(m); } return balls[nb++]; };
  const top = () => 0.05 + layer * 0.06;  // 지금 층의 윗면 높이(나중에 칠한 판이 앞 선을 덮도록 층을 올린다)

  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), dir = new THREE.Vector3();
  function tube(a, b, r, m, y) {
    tmpA.set(X(a.x), y, Z(a.y)); tmpB.set(X(b.x), y, Z(b.y));
    dir.subVectors(tmpB, tmpA); const L = dir.length(); if (L < 1e-4) return;
    const t = tubeMesh(); t.visible = true; t.material = m;
    t.position.addVectors(tmpA, tmpB).multiplyScalar(0.5);
    t.quaternion.setFromUnitVectors(Y_UP, dir.divideScalar(L));
    t.scale.set(r, L, r);
  }
  function ball(p, r, m, y) { const b = ballMesh(); b.visible = true; b.material = m; b.position.set(X(p.x), y, Z(p.y)); b.scale.setScalar(r); }
  // 선 하나(점들): 굵기 w(px), 점선 dash("6 5"), draw(0~1)만큼
  function stroke(pts, { stroke: col = "#26324a", w = 2.4, dash, opacity = 1, draw, closed = false } = {}) {
    if (!pts || pts.length < 2 || opacity <= 0 || col === "none") return;
    const list = closed ? [...pts, pts[0]] : pts;
    const lens = [0]; for (let i = 1; i < list.length; i += 1) lens.push(lens[i - 1] + Math.hypot(list[i].x - list[i - 1].x, list[i].y - list[i - 1].y));
    const total = lens[lens.length - 1]; if (total <= 0) return;
    const upto = draw == null ? total : total * Math.max(0, Math.min(1, draw));
    if (upto <= 0) return;
    const ink = !(hex(col) in PAL) || hex(col) === "#26324a" || hex(col) === "#9aa6c4";
    const m = mat(ink ? "ink" : "glow", colorOf(col), opacity * alpha), r = Math.max(0.026, w * s * 0.62), y = top() + r;
    const pat = dash ? String(dash).split(/[\s,]+/).map(Number).filter((v) => v > 0) : null;
    const at = (d) => { let i = 1; while (i < lens.length - 1 && lens[i] < d) i += 1; const k = (d - lens[i - 1]) / Math.max(1e-6, lens[i] - lens[i - 1]); return { x: list[i - 1].x + (list[i].x - list[i - 1].x) * k, y: list[i - 1].y + (list[i].y - list[i - 1].y) * k }; };
    const piece = (d0, d1) => { // d0~d1 구간을 꺾인 점마다 이어 관으로
      const ps = [at(d0)]; for (let i = 1; i < lens.length - 1; i += 1) if (lens[i] > d0 && lens[i] < d1) ps.push(list[i]); ps.push(at(d1));
      for (let i = 1; i < ps.length; i += 1) tube(ps[i - 1], ps[i], r, m, y);
      for (const p of ps) ball(p, r, m, y);
    };
    if (!pat || !pat.length) { piece(0, upto); return; }
    const per = pat.reduce((a, b) => a + b, 0) || 1;
    for (let d = 0, j = 0; d < upto; j += 1) { const len = pat[j % pat.length]; if (j % 2 === 0) piece(d, Math.min(upto, d + len)); d += len; if (per <= 0) break; }
  }
  // 칠한 판: 흰·종이색은 아크릴, 옅은 색은 보석 유리
  function plate(pts, fill, fillOpacity, opacity, { jewel = false } = {}) {
    if (!pts || pts.length < 3 || opacity <= 0) return;
    let f = hex(fill); if (!f || f === "none" || f === "transparent") return;
    let area = 0; for (let i = 0; i < pts.length; i += 1) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a.x * b.y - b.x * a.y; }
    if (Math.abs(area) < 4) return;
    layer += 1;
    if (f === "#f3ead6") { jewel = true; fill = "#f6c453"; f = fill; fillOpacity = 0.4; } // 접혀 뒤집힌 쪽 = 빛나는 호박색 유리
    const isPlate = (f in PLATE || !(f in PAL)) && !jewel, color = isPlate ? (PLATE[f] ?? new THREE.Color(f).getHex()) : colorOf(fill);
    const fo = fillOpacity == null ? 1 : Number(fillOpacity);
    const op = isPlate ? opacity : Math.min(1, (SOFT.has(f) ? 0.55 : 0.25 + fo)) * opacity;
    const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(X(p.x), Z(p.y))));
    const depth = isPlate ? 0.07 : 0.05, bevel = 0.022;
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 });
    geo.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(geo, mat(isPlate ? "plate" : "jewel", color, op * alpha));
    m.position.y = top(); m.castShadow = true; m.receiveShadow = true; m.renderOrder = layer;
    root.add(m); plates.push(m); np += 1;
  }

  // ── 글자(화면 글자) ──
  const tags = []; let ntag = 0; const placed = [];
  function label(p, text, { size = 17, color = "#26324a", weight = 700, anchor = "middle", opacity = 1, write, font = "hand", strong = false } = {}) {
    if (opacity <= 0 || write === 0 || text == null || text === "") return;
    if (ntag >= tags.length) { const el = document.createElement("div"); el.className = "f3-label"; labelRoot.append(el); tags.push(el); }
    const el = tags[ntag++];
    if (el.textContent !== String(text)) el.textContent = String(text);
    placed.push({ el, p, y: top() + 0.12, size: font === "hand" ? size * 1.25 : size, weight: strong ? 820 : Math.max(700, weight), color: cssOf(color), anchor, op: opacity * alpha, write });
  }
  // raw: 길이 표시(점선 곡선 + 글자)만 알아듣는다
  function raw(svg) {
    const g = svg.match(/<g[^>]*opacity="([\d.]+)"/), gop = g ? Number(g[1]) : 1;
    for (const m of svg.matchAll(/<path[^>]*d="M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)"[^>]*style="([^"]*)"/g)) {
      const [x0, y0, qx, qy, x1, y1] = m.slice(1, 7).map(Number), st = m[7];
      const col = (st.match(/stroke:([^;]+)/) || [])[1] || "#26324a", dash = (st.match(/stroke-dasharray:([^;]+)/) || [])[1];
      const pts = []; for (let i = 0; i <= 16; i += 1) { const t = i / 16; pts.push({ x: (1 - t) ** 2 * x0 + 2 * (1 - t) * t * qx + t * t * x1, y: (1 - t) ** 2 * y0 + 2 * (1 - t) * t * qy + t * t * y1 }); }
      stroke(pts, { stroke: col, w: 1.6, dash, opacity: gop });
    }
    // 글자: 속성 차례가 다를 수 있다(길이 표시는 stroke·paint-order가 x·y 앞에 붙는다) — 속성을 따로 읽는다
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const at = m[1], num = (re) => { const v = at.match(re); return v ? Number(v[1]) : NaN; };
      const x = num(/\sx="([\d.-]+)"/), y = num(/\sy="([\d.-]+)"/);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const size = num(/font-size(?::|=")([\d.]+)/) || 18;
      const color = (at.match(/[;"\s]fill:([^;"]+)/) || at.match(/\sfill="([^"]+)"/) || [])[1] || "#26324a";
      const anchor = (at.match(/text-anchor="(\w+)"/) || [])[1] || "middle";
      label({ x, y }, m[2].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"'), { size: size / 1.25, color, anchor, opacity: gop });
    }
  }

  const R = Math.PI / 180, polar = (c, r, d) => ({ x: c.x + r * Math.cos(d * R), y: c.y - r * Math.sin(d * R) });
  const dirDeg = (v, p) => Math.atan2(-(p.y - v.y), p.x - v.x) / R;
  const f = {
    poly(pts, o = {}) {
      if (o.opacity === 0) return f;
      const op = o.opacity ?? 1;
      plate(pts, o.fill ?? "#fffdf7", o.fillOpacity, op);
      stroke(pts, { ...o, closed: true, opacity: op });
      return f;
    },
    path(pts, o = {}) { if (o.opacity !== 0) stroke(pts, { ...o, opacity: o.opacity ?? 1 }); if (o.fill && o.fill !== "none") plate(pts, o.fill, o.fillOpacity, o.opacity ?? 1); return f; },
    seg(a, b, o = {}) { if (o.opacity === 0) return f; const e = o.grow != null ? { x: a.x + (b.x - a.x) * Math.max(0, Math.min(1, o.grow)), y: a.y + (b.y - a.y) * Math.max(0, Math.min(1, o.grow)) } : b; stroke([a, e], { ...o, opacity: o.opacity ?? 1 }); return f; },
    circle(c, r, o = {}) {
      if (o.opacity === 0) return f;
      const pts = []; for (let i = 0; i < 72; i += 1) pts.push(polar(c, r, (i / 72) * 360));
      if (o.fill && o.fill !== "none") plate(pts, o.fill, o.fillOpacity, o.opacity ?? 1);
      stroke(pts, { ...o, closed: true, opacity: o.opacity ?? 1 });
      return f;
    },
    dot(p, { r = 4.5, fill = "#26324a", opacity = 1 } = {}) {
      if (opacity <= 0) return f;
      const ink = !(hex(fill) in PAL) || hex(fill) === "#26324a";
      ball(p, Math.max(0.07, r * s * 0.95), mat("gold", ink ? 0xd9b25a : colorOf(fill), opacity * alpha), top() + r * s);
      return f;
    },
    wedge(v, start, span, { r = 34, color = "#e8503a", fillOpacity = 0.3, w = 2, opacity = 1, label: text, labelR, size = 17, labelColor } = {}) {
      if (opacity <= 0 || span <= 0.05) return f;
      const n = Math.max(3, Math.ceil(span / 6)), arc = []; for (let i = 0; i <= n; i += 1) arc.push(polar(v, r, start + (span * i) / n));
      plate([v, ...arc], color, fillOpacity, opacity, { jewel: true });
      stroke([v, ...arc, v], { stroke: color, w, opacity });
      if (text) label(polar(v, labelR || r + 17, start + span / 2), text, { color: labelColor || color, size, opacity });
      return f;
    },
    arc(v, p1, p2, o = {}) {
      const a1 = dirDeg(v, p1), a2 = dirDeg(v, p2);
      let span = ((a2 - a1) % 360 + 360) % 360, start = a1;
      if (span > 180) { start = a2; span = 360 - span; }
      return f.wedge(v, start, span, o);
    },
    right(v, p1, p2, { size = 15, color = "#26324a", opacity = 1 } = {}) {
      if (opacity <= 0) return f;
      const u = (p) => { const d = { x: p.x - v.x, y: p.y - v.y }, l = Math.hypot(d.x, d.y) || 1; return { x: (d.x / l) * size, y: (d.y / l) * size }; };
      const a = { x: v.x + u(p1).x, y: v.y + u(p1).y }, b = { x: v.x + u(p2).x, y: v.y + u(p2).y }, c = { x: a.x + u(p2).x, y: a.y + u(p2).y };
      stroke([a, c, b], { stroke: color, w: 1.8, opacity });
      return f;
    },
    ticks(a, b, { n = 1, color = "#26324a", opacity = 1, len = 9 } = {}) {
      if (opacity <= 0) return f;
      const d = { x: b.x - a.x, y: b.y - a.y }, l = Math.hypot(d.x, d.y) || 1, u = { x: d.x / l, y: d.y / l }, nr = { x: -u.y, y: u.x }, m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      for (let i = 0; i < n; i += 1) { const c = { x: m.x + u.x * (i - (n - 1) / 2) * 6, y: m.y + u.y * (i - (n - 1) / 2) * 6 }; stroke([{ x: c.x + nr.x * len, y: c.y + nr.y * len }, { x: c.x - nr.x * len, y: c.y - nr.y * len }], { stroke: color, w: 2.2, opacity }); }
      return f;
    },
    label(p, text, o = {}) { label(p, text, o); return f; },
    note(p, text, o = {}) { label(p, text, { ...o, size: o.size ?? 20, strong: true }); return f; },
    arcPath(c, r, from, to, o = {}) {
      if (o.opacity === 0) return f;
      const t = o.draw == null ? 1 : Math.max(0, Math.min(1, o.draw)); if (t <= 0) return f;
      const end = from + (to - from) * t, n = Math.max(2, Math.ceil(Math.abs(end - from) / 3)), pts = [];
      for (let i = 0; i <= n; i += 1) pts.push(polar(c, r, from + ((end - from) * i) / n));
      stroke(pts, { w: 2, ...o, draw: undefined, opacity: o.opacity ?? 1 });
      return f;
    },
    compass() { return f; }, ruler() { return f; },
    raw(svg) { raw(svg); return f; },
    svg() { return ""; }
  };

  return {
    // draw(f)를 불러 그림 하나를 새로 짓는다(op: 그림 전체 투명도 — 「다른 모양으로」 겹쳐 바꿀 때)
    build(draw, op = 1) {
      for (const p of plates) { root.remove(p); p.geometry.dispose(); }
      plates.length = 0; nt = 0; nb = 0; np = 0; layer = 0; ntag = 0; placed.length = 0; alpha = op;
      root.visible = op > 0;
      if (op > 0) draw(f);
      for (let i = nt; i < tubes.length; i += 1) tubes[i].visible = false;
      for (let i = nb; i < balls.length; i += 1) balls[i].visible = false;
      for (let i = ntag; i < tags.length; i += 1) tags[i].style.opacity = "0";
    },
    // 글자 자리: 매 프레임 카메라로 비춘다. 글자 크기 = 그림 1px이 화면에서 몇 px인지
    place(camera) {
      const v = new THREE.Vector3(), w = innerWidth, h = innerHeight;
      const a = new THREE.Vector3(X(0), 0.1, 0).project(camera), b = new THREE.Vector3(X(W), 0.1, 0).project(camera);
      const k = (Math.abs(b.x - a.x) * 0.5 * w) / W;
      for (const t of placed) {
        v.set(X(t.p.x), t.y, Z(t.p.y)).project(camera);
        const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h, ax = t.anchor === "start" ? "0%" : t.anchor === "end" ? "-100%" : "-50%";
        const st = t.el.style;
        st.opacity = String(Math.max(0, Math.min(1, t.op)));
        st.color = t.color; st.fontSize = `${(t.size * k).toFixed(2)}px`; st.fontWeight = String(t.weight);
        st.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${ax}, -50%)`;
        st.clipPath = t.write != null && t.write < 1 ? `inset(0 ${((1 - t.write) * 100).toFixed(1)}% 0 0)` : "";
      }
    }
  };
}
