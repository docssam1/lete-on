// 개념 영상 공용 도구 — 영상 파일(sss.js·pb.js·ab.js…)이 함께 쓴다.
//  · 겹치는 글: html에 시각을 적어 두면 여기서 움직인다
//      data-show="t0,t1"  카드·칩·줄이 그 사이에 떠올랐다 사라짐(.film-card·.film-chip은 「카드가 떠 있음」으로 셈)
//      data-in="t"        목록 줄이 t에 왼쪽에서 들어옴
//      data-draw="a0,a1"  svg 선이 그 사이에 그려짐 · data-fadein="a0,a1" 그 사이에 나타남
//  · 컴퍼스 열쇠 장면 → 시각별 자세, 그은 만큼만 호, 자·연필이 선을 따라감
//  · startFilm: 글꼴 → 독쌤 목소리 → 재생기
import {
  THREE, loadVoice, voiceWarp, runFilm, pencilArc, MAT, clamp, seg, ease, easeOut, lerp, deg
} from "./film-engine.js?v=20261128u";

import { symHtml } from "../geo-notation.js?v=20261208w";
export const COL = { r: "#cc3420", g: "#147a45", b: "#1f5fd6", ink: "#22252b", gold: "#b8913f" };
export const $ = (id) => document.getElementById(id);
export const lerpP = (P, Q, k) => ({ x: lerp(P.x, Q.x, k), z: lerp(P.z, Q.z, k) });
export const angTo = (P, Q) => Math.atan2(Q.z - P.z, Q.x - P.x);
export const dist = (P, Q) => Math.hypot(Q.x - P.x, Q.z - P.z);
export const polar = (O, r, th) => ({ x: O.x + r * Math.cos(th), z: O.z + r * Math.sin(th) });
// 두 원의 교점(중심 P·Q, 반지름 r1·r2). 반환 [왼쪽 교점, 오른쪽 교점] — P→Q 방향 기준
export function circleMeet(P, r1, Q, r2) {
  const d = dist(P, Q), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const ux = (Q.x - P.x) / d, uz = (Q.z - P.z) / d, M = { x: P.x + ux * a, z: P.z + uz * a };
  return [{ x: M.x + uz * h, z: M.z - ux * h }, { x: M.x - uz * h, z: M.z + ux * h }];
}

// ── 3D 연필(선 긋는 손) ──────────────────────────────────────────────────
export function makePencil() {
  const g = new THREE.Group(), inner = new THREE.Group();
  // 육각 몸통: 면이 또렷한 검은 옻칠(flatShading) + 가는 금박 줄
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7, 6), new THREE.MeshPhysicalMaterial({ color: 0x181b20, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.06, flatShading: true }));
  body.position.y = 0.9 + 3.5;
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.203, 0.203, 0.06, 6), MAT.gold());
  stripe.position.y = 0.9 + 6.2;
  // 깎은 나무: 결이 세로로 지나는 삼나무 빛(캔버스 결)
  const wc = document.createElement("canvas"); wc.width = 128; wc.height = 64;
  const wg = wc.getContext("2d"); wg.fillStyle = "#dcb98a"; wg.fillRect(0, 0, 128, 64);
  for (let i = 0; i < 40; i += 1) { wg.fillStyle = `rgba(${i % 3 ? "150,100,55" : "255,236,200"},${0.12 + (i % 5) * 0.04})`; wg.fillRect((i * 37) % 128, 0, 1 + (i % 3), 64); }
  const wtex = new THREE.CanvasTexture(wc); wtex.colorSpace = THREE.SRGBColorSpace;
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 6, 1, true), new THREE.MeshStandardMaterial({ map: wtex, roughness: 0.85, side: THREE.DoubleSide, flatShading: true }));
  wood.rotation.x = Math.PI; wood.position.y = 0.55;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 16), MAT.graphite());
  lead.rotation.x = Math.PI; lead.position.y = 0.11;
  // 끝: 홈 파인 황동 고리 + 지우개
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.212, 0.212, 0.5, 32), MAT.gold());
  band.position.y = 0.9 + 7 + 0.2;
  const groove = new THREE.Mesh(new THREE.TorusGeometry(0.212, 0.018, 8, 32), MAT.darkSteel());
  groove.rotation.x = Math.PI / 2; groove.position.y = band.position.y;
  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.42, 32), new THREE.MeshPhysicalMaterial({ color: 0xd98c88, roughness: 0.7, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xffe0dc) }));
  eraser.position.y = band.position.y + 0.46;
  for (const m of [body, stripe, wood, lead, band, groove, eraser]) { m.castShadow = true; inner.add(m); }
  inner.rotation.z = -0.55; // 오른손으로 쥔 기울기
  g.add(inner);
  return g;
}
// 연필이 선을 따라간다: strokes [{P, Q, span:[t0,t1], lead}] — 그 사이에 없으면 숨김
export function penAt(pencil, t, strokes) {
  for (const { P, Q, span, lead = 0.6 } of strokes) {
    const k = seg(t, span[0] - lead, span[1] + 0.4);
    if (k <= 0 || k >= 1) continue;
    const kk = ease(seg(t, ...span));
    const lift = Math.max(0, 1 - seg(t, span[0] - lead, span[0])) * 1.6 + Math.max(0, seg(t, span[1], span[1] + 0.4)) * 1.6;
    pencil.position.set(lerp(P.x, Q.x, kk), lift, lerp(P.z, Q.z, kk));
    pencil.rotation.y = -angTo(P, Q) + deg(70);
    pencil.visible = true;
    return;
  }
  pencil.visible = false;
}
// 자: 선분 PQ 옆(side +1/−1쪽)에 미끄러져 들어왔다 나간다
export function rulerAt(ruler, t, inSpan, outSpan, P, Q, side = 1) {
  const on = easeOut(seg(t, ...inSpan)) - ease(seg(t, ...outSpan));
  ruler.object.visible = on > 0.001;
  if (!ruler.object.visible) return;
  const phi = angTo(P, Q), n = { x: -Math.sin(phi) * side, z: Math.cos(phi) * side }, off = 0.89 + (1 - on) * 3.5;
  const M = lerpP(P, Q, 0.5);
  ruler.object.position.set(M.x + n.x * off, 0.07 + (1 - on) * 1.2, M.z + n.z * off);
  ruler.object.rotation.set(0, -phi, 0);
}

// ── 컴퍼스 자세: 열쇠 장면 [{t, N, r, theta, lift, explode?, ease?}] 사이를 부드럽게 ─────
// ease: "linear" 이면 그 열쇠까지 고르게(호를 긋는 동안)
export function compassTrack(keys) {
  const K = [...keys].sort((p, q) => p.t - q.t);
  return (t) => {
    if (t <= K[0].t) return { explode: 0, ...K[0] };
    for (let i = 0; i < K.length - 1; i += 1) {
      const p = K[i], q = K[i + 1];
      if (t > q.t) continue;
      const k0 = seg(t, p.t, q.t), k = q.ease === "linear" ? k0 : ease(k0);
      return { N: lerpP(p.N, q.N, k), r: lerp(p.r, q.r, k), theta: lerp(p.theta, q.theta, k), lift: lerp(p.lift, q.lift, k), explode: lerp(p.explode || 0, q.explode || 0, k) };
    }
    return { explode: 0, ...K[K.length - 1] };
  };
}
// 자주 쓰는 동작 묶음
export const C = {
  // 바늘을 N에 꽂고 theta 쪽으로 r만큼 벌린다(span 동안). from: 그 전 자세
  open(span, N, r, theta, r0 = 1.2) {
    const [t0, t1] = span, m = t0 + (t1 - t0) * 0.35;
    return [{ t: m, N, r: r0, theta, lift: 0.5 }, { t: m + (t1 - t0) * 0.15, N, r: r0, theta, lift: 0 }, { t: t1, N, r, theta, lift: 0 }];
  },
  // 벌린 폭 그대로 들어 올려 N으로 옮겨 theta에 내려놓는다
  move(span, from, N, r, theta0, theta) {
    const [t0, t1] = span;
    return [{ t: t0 + (t1 - t0) * 0.5, N: lerpP(from, N, 0.5), r, theta: lerp(theta0, theta, 0.5), lift: 2.4 }, { t: t1, N, r, theta, lift: 0 }];
  },
  // 호 긋기(그 자리에서 theta0 → theta1). 시작 자세가 같아야 한다
  swing(span, N, r, theta0, theta1) {
    return [{ t: span[0], N, r, theta: theta0, lift: 0 }, { t: span[1], N, r, theta: theta1, lift: 0, ease: "linear" }];
  },
  // 다음 호로 살짝 들어 돌리기
  turn(span, N, r, theta0, theta1) {
    const [t0, t1] = span;
    return [{ t: (t0 + t1) / 2, N, r, theta: (theta0 + theta1) / 2, lift: 0.8 }, { t: t1, N, r, theta: theta1, lift: 0 }];
  },
  park(t, PARK) { return [{ t, ...PARK }]; }
};
// 컴퍼스가 그은 만큼만 호(swing과 같은 span·각)
export function arcTrace(sh, t, span, N, r, th0, th1, color, alpha = 1, width = 0.075) {
  if (t <= span[0] || alpha <= 0) return;
  const th = lerp(th0, th1, seg(t, ...span));
  pencilArc(sh, N, r, Math.min(th0, th), Math.max(th0, th), { color, width, alpha });
}
// 직각 표시(꼭짓점 V, 두 방향 u1·u2, 크기 s)
export function rightMark(sh, V, u1, u2, s, k, color = COL.ink) {
  if (k <= 0) return;
  const { ctx, px, py } = sh, a = polar(V, s, u1), b = polar(polar(V, s, u1), s, u2), c = polar(V, s, u2);
  ctx.save(); ctx.globalAlpha = 0.95 * k; ctx.strokeStyle = color; ctx.lineWidth = 0.05 * sh.ppcm; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(px(a.x), py(a.z)); ctx.lineTo(px(b.x), py(b.z)); ctx.lineTo(px(c.x), py(c.z)); ctx.stroke(); ctx.restore();
}
// 같은 길이 표시(선분 가운데 짧은 빗금 n개)
export function tick(sh, P, Q, n, k, color = COL.ink) {
  if (k <= 0) return;
  const { ctx, px, py, ppcm } = sh, M = lerpP(P, Q, 0.5), phi = angTo(P, Q), nx = -Math.sin(phi), nz = Math.cos(phi);
  ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = color; ctx.lineWidth = 0.06 * ppcm; ctx.lineCap = "round";
  for (let i = 0; i < n; i += 1) {
    const o = (i - (n - 1) / 2) * 0.22, c = { x: M.x + Math.cos(phi) * o, z: M.z + Math.sin(phi) * o };
    ctx.beginPath(); ctx.moveTo(px(c.x - nx * 0.28), py(c.z - nz * 0.28)); ctx.lineTo(px(c.x + nx * 0.28), py(c.z + nz * 0.28)); ctx.stroke();
  }
  ctx.restore();
}
// 점 P를 접는 선(O에서 phi 방향)의 판 좌표로: x = 선을 따라, z = 왼쪽 법선(−sin, cos) 쪽
export const toLocal = (O, phi, P) => { const dx = P.x - O.x, dz = P.z - O.z; return { x: dx * Math.cos(phi) + dz * Math.sin(phi), z: -dx * Math.sin(phi) + dz * Math.cos(phi) }; };
// 반투명 접는 판(접는 선 = 원점에서 local x 방향). shape: local (x, z) 점 목록, marks: 같이 움직이는 점 [{x, z}]
// 도형 유리: 비눗방울처럼 보는 각도마다 빛이 바뀌는 무지갯빛(iridescence) + 맑은 코팅 — 접을 때 반짝인다
export function jewelGlass(color = 0xf1c66a) {
  return new THREE.MeshPhysicalMaterial({
    color, transparent: true, opacity: 0.56, roughness: 0.06, emissive: new THREE.Color(color).multiplyScalar(0.42), emissiveIntensity: 0.55, metalness: 0, side: THREE.DoubleSide, depthWrite: false,
    clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 520],
    sheen: 0.5, sheenRoughness: 0.3, sheenColor: new THREE.Color(0xfff3cf), specularIntensity: 1, envMapIntensity: 1.6
  });
}
export function makeFlap(scene, shape, { color = 0xf1c66a, marks = [] } = {}) {
  const outer = new THREE.Group(), inner = new THREE.Group();
  outer.add(inner);
  const s = new THREE.Shape(shape.map((p) => new THREE.Vector2(p.x, p.z)));
  const geo = new THREE.ShapeGeometry(s); geo.rotateX(Math.PI / 2); // Shape의 y → 3D z
  const glass = jewelGlass(color);
  inner.add(new THREE.Mesh(geo, glass));
  inner.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xd8b25a })));
  for (const m of marks) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12), new THREE.MeshStandardMaterial({ color: 0x22252b, roughness: 0.4 }));
    dot.position.set(m.x, 0.02, m.z); inner.add(dot);
  }
  scene.add(outer);
  return {
    // O: 접는 선 위 한 점, phi: 접는 선 방향, k: 0~1(반 바퀴)
    set(O, phi, k, visible = true) {
      outer.visible = visible;
      outer.position.set(O.x, 0.03, O.z); outer.rotation.set(0, -phi, 0);
      inner.rotation.x = -Math.PI * k; inner.position.y = Math.sin(Math.PI * k) * 0.05;
    }
  };
}

// ── 겹치는 글(HTML) ────────────────────────────────────────────────────
function fadeIO(el, t, [t0, t1], { rise = 40, inD = 0.6, outD = 0.5 } = {}) {
  const kin = easeOut(seg(t, t0, t0 + inD)), kout = ease(seg(t, t1 - outD, t1)), k = kin * (1 - kout);
  el.style.opacity = String(k);
  el.style.transform = `translateY(${(1 - kin) * rise - kout * 14}px) scale(${0.97 + 0.03 * kin})`;
  return k;
}
const nums = (s) => s.split(",").map(Number);
export function makeOverlay(cues) {
  const titleEl = $("title"), headEl = $("head"), subText = $("subText");
  for (const line of titleEl.children) line.innerHTML = [...line.textContent].map((ch) => `<span class="ch">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
  const titleChars = [...titleEl.querySelectorAll(".ch")];
  const shows = [...document.querySelectorAll("[data-show]")].map((el) => ({ el, span: nums(el.dataset.show), card: el.matches(".film-card, .film-chip"), rise: el.matches(".film-card, .film-chip") ? 40 : 24 }));
  const ins = [...document.querySelectorAll("[data-in]")].map((el) => ({ el, t: Number(el.dataset.in) }));
  const draws = [...document.querySelectorAll("[data-draw]")].map((el) => ({ el, span: nums(el.dataset.draw), L: el.getTotalLength() }));
  const fades = [...document.querySelectorAll("[data-fadein]")].map((el) => ({ el, span: nums(el.dataset.fadein) }));
  const titleOut = Number(titleEl.dataset.shrink || 5.6);
  let cueNow = -1, cardVis = 0;
  const setCue = (i) => {
    cueNow = i;
    if (i < 0) { subText.innerHTML = ""; return; }
    const out = [];
    for (const part of cues[i].sub.split(/(\{[rgbh]:[^}]*\})/)) {
      const m = part.match(/^\{([rgbh]):([^}]*)\}$/), cls = m ? (m[1] === "h" ? " hl" : ` ${m[1]}`) : "", text = m ? m[2] : part;
      for (const w of text.split(/(\s+)/)) if (w) out.push(w.trim() ? `<span class="w${cls}">${symHtml(w)}</span>` : `<span class="w"> </span>`);
    }
    subText.innerHTML = out.join("");
  };
  return {
    get cardVis() { return cardVis; },
    update(t) {
      titleChars.forEach((el, i) => {
        const k = easeOut(seg(t, 0.3 + i * 0.045, 0.9 + i * 0.045));
        el.style.opacity = String(k);
        el.style.transform = `translateY(${(1 - k) * 46}px) rotate(${(1 - k) * 6}deg)`;
      });
      const shrink = ease(seg(t, titleOut, titleOut + 1.2));
      headEl.style.transform = `translateY(${-shrink * 10}px) scale(${1 - shrink * 0.3})`;
      headEl.style.transformOrigin = "0 0";
      const i = cues.findIndex(({ t0, t1 }) => t >= t0 && t < t1);
      if (i !== cueNow) setCue(i);
      if (i >= 0) {
        const { t0, t1 } = cues[i], ws = subText.children, per = Math.min(0.09, (t1 - t0 - 1) / Math.max(1, ws.length));
        for (let j = 0; j < ws.length; j += 1) {
          const k = easeOut(seg(t, t0 + j * per, t0 + j * per + 0.35)), out = ease(seg(t, t1 - 0.35, t1));
          ws[j].style.opacity = String(k * (1 - out));
          ws[j].style.transform = `translateY(${(1 - k) * 18}px)`;
        }
      }
      cardVis = 0;
      for (const s of shows) { const k = fadeIO(s.el, t, s.span, { rise: s.rise }); if (s.card) cardVis = Math.max(cardVis, k); }
      for (const s of ins) { const k = easeOut(seg(t, s.t, s.t + 0.6)); s.el.style.opacity = String(k); s.el.style.transform = `translateX(${(1 - k) * 40}px)`; }
      for (const d of draws) { d.el.style.strokeDasharray = `${d.L}`; d.el.style.strokeDashoffset = `${d.L * (1 - ease(seg(t, ...d.span)))}`; }
      for (const f of fades) f.el.style.opacity = String(ease(seg(t, ...f.span)));
    }
  };
}

// 분해도 부품 이름(처음 컴퍼스 소개) — span: [시작, 조립 끝]
export function explodeLabels(L, compass, t, span) {
  const ex = 1 - ease(seg(t, span[1] - 1.2, span[1])), exIn = easeOut(seg(t, span[0] + 0.6, span[0] + 1.4));
  if (ex * exIn <= 0.01) return;
  [["grip", "손잡이 · 돌리는 곳", false, 150, -10], ["hub", "경첩 · 벌린 폭을 지킨다", false, 190, 30], ["needle", "바늘 · 중심을 박는다", true, -170, 0], ["pencil", "연필심 · 호를 긋는다", true, 160, 0]]
    .forEach(([n, text, tip, dx, dy], j) => {
      const v = compass.partAt(n, tip), k = easeOut(seg(t, span[0] + 0.8 + j * 0.25, span[0] + 1.4 + j * 0.25)) * ex;
      L.show(`part-${n}`, text, { x: v.x, y: v.y, z: v.z }, { k, cls: "part", dx, dy });
    });
}
// 점 이름(종이 위 글자) — 한 번에 여러 개
export function pointLabels(L, list) {
  for (const [id, text, P, k, dx = 0, dz = 0] of list) {
    L.show(`pt-${id}`, text, { x: P.x + dx, z: P.z + dz }, { k, cls: "pt" });
    L.glint(`gl-${id}`, { x: P.x, y: 0.05, z: P.z }, k); // 점이 생기는 순간 반짝
  }
}

export async function startFilm({ cues, duration, render }) {
  await document.fonts.ready;
  const voices = new URLSearchParams(location.search).get("voice") === "0" ? cues.map(() => null) : await loadVoice(cues);
  runFilm({ duration, render, warp: voiceWarp(cues, voices, duration) });
}
export { clamp, seg, ease, easeOut, lerp, deg };
