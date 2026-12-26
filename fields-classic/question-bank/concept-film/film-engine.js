// 개념 영상 엔진 — 시간 t(초)만 보고 한 장면을 그린다(순수 함수). 그래서
//  · 브라우저에서는 클릭 없이 처음부터 끝까지 흘러가고(재생기)
//  · 같은 장면을 프레임마다 찍어 MP4로 구울 수 있다(tools/concept-film/render.cjs, ?capture=1).
// 3D는 저장소의 Three.js r184(MIT, world-explorer/vendor)를 쓴다. 단위: 1 = 1cm, 종이는 y=0 평면, z가 화면 아래쪽.
import * as THREE from "../../../world-explorer/vendor/three.module.js";

export { THREE };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x) => 1 - Math.pow(1 - x, 3);
export const lerp = (a, b, x) => a + (b - a) * x;
export const deg = (d) => (d * Math.PI) / 180;
export function rng(seed) { // mulberry32 — 매번 같은 종이 결
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ── 무대 ────────────────────────────────────────────────────────────────
// 무대는 창 전체를 채운다(세로 휴대폰·가로 PC 모두). 글자 크기는 --u(설계 단위 1의 px):
// 세로 = 폭 1080 기준, 가로 = 높이 1080 기준. 가로 창이면 body에 is-landscape — 글·카드 자리가 바뀐다.
export function createStage({ paper = { w: 14, h: 22 }, ppcm = 80, look = "desk" } = {}) {
  const stage = document.getElementById("stage");
  let width = innerWidth, height = innerHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Number(new URLSearchParams(location.search).get("res")) || Math.min(2, devicePixelRatio || 1));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // 필름 톤: 사이언스 랩과 같은 Khronos PBR Neutral — 종이의 흰색이 하얗게 날아가지 않고 금속 반사만 부드럽게 눌린다
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  // 부드러운 그림자: r184의 PCF + radius(PCFSoft는 폐지)
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = "film-gl";
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = studioEnvironment(renderer);
  scene.environmentIntensity = 0.8;
  scene.fog = new THREE.Fog(0x111317, 70, 170); // 멀리 있는 책상은 어둠으로 — 비스듬한 첫 장면에서 지평선이 안 보이게
  const camera = new THREE.PerspectiveCamera(30, width / height, 0.5, 400);

  // 빛(사진 스튜디오): 왼쪽 위 창빛(부드러운 그림자) + 하늘·바닥 채움 + 오른쪽 푸른 보조광 + 뒤 윤곽광
  const key = new THREE.DirectionalLight(0xfff6ec, 2.0);
  key.position.set(-14, 30, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 80 });
  key.shadow.bias = -0.0003; key.shadow.normalBias = 0.02; key.shadow.radius = 6;
  const fill = new THREE.DirectionalLight(0xdce8ff, 0.42); fill.position.set(22, 10, 16);
  const rim = new THREE.DirectionalLight(0xffffff, 0.85); rim.position.set(-6, 14, -30);
  scene.add(key, fill, rim, new THREE.HemisphereLight(0xf4f6fb, 0x2e241b, 0.55));

  let desk, sheet = null;
  if (look === "studio") {
    // 밤 스튜디오 판(그림 논증 영상): 짙은 돌판 + 금빛 눈금 · 멀리는 어둠으로 녹아든다(원장 2026-11-28 「종이 스타일이잖아」)
    desk = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), studioMaterial());
    scene.background = new THREE.Color(0x0d0f13);
    scene.fog = new THREE.Fog(0x0d0f13, 55, 140);
    key.intensity = 2.3; key.shadow.radius = 9;
  } else {
    // 책상: 결이 살아 있는 짙은 호두나무 + 얇은 니스(클리어코트)
    desk = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), deskMaterial(renderer));
    sheet = paperSheet(paper.w, paper.h, ppcm, renderer);
    scene.add(sheet.mesh, sheet.shadow);
  }
  desk.rotation.x = -Math.PI / 2; desk.position.y = -0.07; desk.receiveShadow = true;
  scene.add(desk);

  const labels = new LabelLayer(stage, camera, width, height);
  const fit = () => {
    width = innerWidth; height = innerHeight;
    // 가로 배치는 확실히 넓은 창(가로:세로 1.3 이상)만. 펼친 폴드처럼 거의 정사각형이면 세로 배치(원장 2026-11-28 「글이 잘리는데」)
    const land = width / height >= 1.3;
    document.body.classList.toggle("is-landscape", land);
    const u = land ? Math.min(height / 1080, width / 1920) : Math.min(width / 1080, height / 1500);
    document.documentElement.style.setProperty("--u", `${u}px`);
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    labels.w = width; labels.h = height; labels.u = u;
  };
  addEventListener("resize", fit); fit();
  return { stage, renderer, scene, camera, key, sheet, labels, desk };
}

// 반사 환경: 코드로 만든 작은 사진 스튜디오(밝은 천장·소프트박스 다섯·따뜻한 바닥)를 PMREM으로 구워 금속·유광에 비춘다
// (사이언스 랩 engine.js와 같은 방식 — 외부 HDR 파일 없이 크롬·금테·니스에 또렷한 창 모양 하이라이트)
function studioEnvironment(renderer) {
  const room = new THREE.Scene(), geo = new THREE.SphereGeometry(20, 48, 24), col = [];
  const pos = geo.attributes.position, top = new THREE.Color(0x8d8a86), mid = new THREE.Color(0x4f4b47), low = new THREE.Color(0x15110e), c = new THREE.Color();
  for (let i = 0; i < pos.count; i += 1) { const y = pos.getY(i) / 20; c.copy(y > 0 ? mid.clone().lerp(top, y) : mid.clone().lerp(low, Math.min(1, -y * 1.8))); col.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  room.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  // [x, y, z, 폭, 높이, 밝기]
  for (const [x, y, z, w, h, k] of [[-9, 9, 6, 7, 10, 4.2], [11, 5, 4, 3, 9, 2.0], [0, 16, 0, 9, 6, 2.6], [-3, 6, -13, 13, 4, 1.6], [7, -1, -9, 6, 2, 0.5]]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k * 0.985, k * 0.95), side: THREE.DoubleSide }));
    p.position.set(x, y, z); p.lookAt(0, 0, 0); room.add(p);
  }
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(room, 0.025).texture;
  pm.dispose(); room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return env;
}

const mkCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const tileTex = (c, rx, ry, srgb = true) => {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 16; return t;
};

// 스튜디오 판(밤): 짙은 먹빛 돌판 + 금빛 1cm·5cm 눈금(아주 옅게) + 맑은 코팅 — 유리·보석·금 구슬이 빛나 보이게
function studioMaterial() {
  const S = 1024, cm = S / 20, cv = mkCanvas(S, S), g = cv.getContext("2d"), r = rng(77);
  g.fillStyle = "#16181e"; g.fillRect(0, 0, S, S);
  const d = g.getImageData(0, 0, S, S), px = d.data;
  for (let i = 0; i < px.length; i += 4) { const n = (r() - 0.5) * 6; px[i] += n; px[i + 1] += n; px[i + 2] += n * 1.1; }
  g.putImageData(d, 0, 0);
  for (let i = 0; i <= 20; i += 1) {
    const big = i % 5 === 0;
    g.strokeStyle = big ? "rgba(216,184,106,0.16)" : "rgba(216,184,106,0.065)"; g.lineWidth = big ? 2 : 1;
    g.beginPath(); g.moveTo(i * cm, 0); g.lineTo(i * cm, S); g.moveTo(0, i * cm); g.lineTo(S, i * cm); g.stroke();
  }
  const rep = 400 / 20;
  return new THREE.MeshPhysicalMaterial({ map: tileTex(cv, rep, rep), roughness: 0.5, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.28, specularIntensity: 0.6 });
}

// 호두나무 판: 판자 넷(색이 조금씩 다름) · 물결치는 나뭇결 · 물관 구멍 · 판자 이음매. 가로로 끊김 없이 이어지게 결의 주기를 정수로.
function deskMaterial() {
  const S = 1024, cv = mkCanvas(S, S), g = cv.getContext("2d"), r = rng(1128);
  const bump = mkCanvas(S, S), bg = bump.getContext("2d");
  bg.fillStyle = "#808080"; bg.fillRect(0, 0, S, S);
  const P = 4, ph = S / P;
  for (let p = 0; p < P; p += 1) {
    const y0 = p * ph, l = 13 + r() * 4, hue = 21 + r() * 6;
    g.save(); g.beginPath(); g.rect(0, y0, S, ph); g.clip();
    bg.save(); bg.beginPath(); bg.rect(0, y0, S, ph); bg.clip();
    const grd = g.createLinearGradient(0, y0, 0, y0 + ph);
    grd.addColorStop(0, `hsl(${hue},28%,${l - 2}%)`); grd.addColorStop(0.5, `hsl(${hue},31%,${l + 2}%)`); grd.addColorStop(1, `hsl(${hue},28%,${l - 1}%)`);
    g.fillStyle = grd; g.fillRect(0, y0, S, ph);
    for (let i = 0; i < 150; i += 1) {
      const y = y0 + r() * ph, amp = 1.5 + r() * 7, k1 = (Math.PI * 2 / S) * (1 + Math.floor(r() * 3)), k2 = k1 * (2 + Math.floor(r() * 3)), a = r() * 6.28, dark = r() < 0.65;
      const line = (ctx, style, wdt) => {
        ctx.strokeStyle = style; ctx.lineWidth = wdt; ctx.beginPath();
        for (let x = -8; x <= S + 8; x += 8) { const yy = y + amp * Math.sin(x * k1 + a) + amp * 0.35 * Math.sin(x * k2 + a * 2); if (x < 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
        ctx.stroke();
      };
      const w = 0.6 + r() * 2.4;
      line(g, dark ? `rgba(18,8,3,${0.07 + r() * 0.16})` : `rgba(255,214,160,${0.02 + r() * 0.035})`, w);
      line(bg, dark ? `rgba(40,40,40,${0.25 + r() * 0.3})` : "rgba(200,200,200,0.15)", w);
    }
    for (let i = 0; i < 1800; i += 1) { // 물관 구멍(짧은 가로 자국)
      const x = r() * S, y = y0 + r() * ph, len = 2 + r() * 7;
      g.fillStyle = `rgba(10,4,2,${0.18 + r() * 0.25})`; g.fillRect(x, y, len, 1);
      bg.fillStyle = "rgba(30,30,30,0.5)"; bg.fillRect(x, y, len, 1);
    }
    g.restore(); bg.restore();
    g.fillStyle = "rgba(6,3,1,0.75)"; g.fillRect(0, y0, S, 2); // 이음매
    bg.fillStyle = "#202020"; bg.fillRect(0, y0, S, 3);
  }
  const rep = 400 / 46; // 판 하나 = 46cm
  return new THREE.MeshPhysicalMaterial({
    map: tileTex(cv, rep, rep), bumpMap: tileTex(bump, rep, rep, false), bumpScale: 0.55,
    roughness: 0.62, metalness: 0, clearcoat: 0.22, clearcoatRoughness: 0.55, specularIntensity: 0.35
  });
}

// ── 종이: 상아빛 바탕 + 종이 이(결) + 빛 웅덩이 + 매 프레임 다시 그리는 연필 자국(흑연은 종이 이에 걸려 거칠게) ──
function paperSheet(w, h, ppcm) {
  const W = Math.round(w * ppcm), H = Math.round(h * ppcm);
  const base = mkCanvas(W, H), b = base.getContext("2d");
  b.fillStyle = "#f2efe8"; b.fillRect(0, 0, W, H);
  const r = rng(20261128);
  { // 종이 이: 한 픽셀씩 아주 작은 밝기 흔들림
    const d = b.getImageData(0, 0, W, H), px = d.data;
    for (let i = 0; i < px.length; i += 4) { const n = (r() - 0.5) * 7; px[i] += n; px[i + 1] += n; px[i + 2] += n * 0.9; }
    b.putImageData(d, 0, 0);
  }
  for (let i = 0; i < (W * H) / 120; i += 1) { // 섬유 결
    const x = r() * W, y = r() * H, len = 3 + r() * 16, a = r() * Math.PI;
    b.strokeStyle = r() < 0.55 ? `rgba(120,96,62,${0.025 + r() * 0.03})` : "rgba(255,255,250,0.12)";
    b.lineWidth = 0.5 + r() * 0.9;
    b.beginPath(); b.moveTo(x, y); b.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); b.stroke();
  }
  // 창빛 웅덩이(왼쪽 위가 조금 밝고 오른쪽 아래로 은은히 따뜻하게) + 가장자리 살짝 누렇게
  const pool = b.createRadialGradient(W * 0.3, H * 0.25, 0, W * 0.3, H * 0.25, Math.max(W, H) * 0.95);
  pool.addColorStop(0, "rgba(255,253,246,0.20)"); pool.addColorStop(0.55, "rgba(255,250,240,0)"); pool.addColorStop(1, "rgba(110,82,44,0.10)");
  b.fillStyle = pool; b.fillRect(0, 0, W, H);
  const edge = Math.min(W, H) * 0.05;
  for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[0, 0, edge, 0, 0, 0, edge, H], [W, 0, W - edge, 0, W - edge, 0, edge, H], [0, 0, 0, edge, 0, 0, W, edge], [0, H, 0, H - edge, 0, H - edge, W, edge]]) {
    const e = b.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, "rgba(150,118,70,0.10)"); e.addColorStop(1, "rgba(150,118,70,0)");
    b.fillStyle = e; b.fillRect(rx, ry, rw, rh);
  }
  // 흑연 알갱이: 종이 이의 솟은 곳에는 흑연이 덜 묻는다 → 그은 선 위에만 밝은 점이 박힌다(lighten 섞기라 맨종이는 그대로)
  const grit = mkCanvas(W, H), gg = grit.getContext("2d");
  { const d = gg.createImageData(W, H), px = d.data;
    for (let i = 0; i < px.length; i += 4) if (r() < 0.11) { const v = 176 + r() * 40; px[i] = v; px[i + 1] = v * 0.985; px[i + 2] = v * 0.95; px[i + 3] = 120 + r() * 120; }
    gg.putImageData(d, 0, 0); }
  // 결 높낮이(빛이 비스듬히 닿으면 종이 이가 보인다)
  const tooth = mkCanvas(256, 256), tg = tooth.getContext("2d");
  { const d = tg.createImageData(256, 256), px = d.data;
    for (let i = 0; i < px.length; i += 4) { const v = 128 + (r() - 0.5) * 90; px[i] = px[i + 1] = px[i + 2] = v; px[i + 3] = 255; }
    tg.putImageData(d, 0, 0); }

  const canvas = mkCanvas(W, H), ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  const side = new THREE.MeshStandardMaterial({ color: 0xe4dccb, roughness: 0.95 });
  const top = new THREE.MeshPhysicalMaterial({ map: tex, bumpMap: tileTex(tooth, w / 3.2, h / 3.2, false), bumpScale: 0.35, roughness: 0.88, metalness: 0, sheen: 0.25, sheenRoughness: 0.9, sheenColor: new THREE.Color(0xfffaf2) });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, h), [side, side, top, side, side, side]);
  mesh.position.y = -0.03; mesh.receiveShadow = true; mesh.castShadow = true;
  // 닿은 그늘: 종이가 책상에 앉아 보이도록 가장자리 밖으로 번지는 부드러운 그늘(빛 반대쪽으로 조금 치우침)
  const pad = 2.6, sw = 256, sh = Math.round((256 * (h + pad * 2)) / (w + pad * 2));
  const sc = mkCanvas(sw, sh), sg = sc.getContext("2d");
  sg.fillStyle = "#000"; sg.fillRect(0, 0, sw, sh);
  const k = sw / (w + pad * 2);
  sg.filter = `blur(${Math.round(k * 0.55)}px)`; sg.fillStyle = "#fff";
  sg.fillRect(k * (pad + 0.12), k * (pad - 0.05), k * w, k * h);
  sg.filter = `blur(${Math.round(k * 0.12)}px)`; sg.fillRect(k * (pad + 0.04), k * pad, k * w, k * h);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(w + pad * 2, h + pad * 2), new THREE.MeshBasicMaterial({ color: 0x050302, alphaMap: new THREE.CanvasTexture(sc), transparent: true, opacity: 0.62, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.068; shadow.renderOrder = -1;
  // 종이 위 좌표(cm, 가운데 0) → 캔버스 픽셀
  const px = (x) => (x + w / 2) * ppcm, py = (z) => (z + h / 2) * ppcm;
  return {
    mesh, shadow, ctx, ppcm, px, py, w, h,
    begin() { ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.drawImage(base, 0, 0); },
    end() { ctx.save(); ctx.globalCompositeOperation = "lighten"; ctx.drawImage(grit, 0, 0); ctx.restore(); tex.needsUpdate = true; }
  };
}

// 연필 선: 같은 자리를 두 번(진한 심 + 옅은 흑연 가루) — 매끈한 디지털 선이 아니라 종이에 그은 결
export function pencilPath(sheet, draw, { color = "#2b2d33", width = 0.045, alpha = 1, seed = 7 } = {}) {
  const { ctx, ppcm } = sheet;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.globalAlpha = alpha * 0.28; ctx.strokeStyle = color; ctx.lineWidth = width * ppcm * 2.4;
  ctx.beginPath(); draw(ctx, 0.0); ctx.stroke();
  ctx.globalAlpha = alpha * 0.92; ctx.lineWidth = width * ppcm;
  ctx.beginPath(); draw(ctx, 0.0); ctx.stroke();
  const r = rng(seed); // 흑연 알갱이
  ctx.globalAlpha = alpha * 0.18; ctx.lineWidth = width * ppcm * 0.5; ctx.setLineDash([2 + r() * 3, 3 + r() * 5]);
  ctx.beginPath(); draw(ctx, 0.6); ctx.stroke();
  ctx.restore();
}
export function pencilLine(sheet, a, b, k = 1, opt = {}) {
  if (k <= 0) return;
  const { px, py } = sheet;
  pencilPath(sheet, (c, o) => { c.moveTo(px(a.x), py(a.z) + o); c.lineTo(px(lerp(a.x, b.x, k)), py(lerp(a.z, b.z, k)) + o); }, opt);
}
export function pencilArc(sheet, center, r, a0, a1, opt = {}) {
  if (Math.abs(a1 - a0) < 1e-4) return;
  const { px, py, ppcm } = sheet;
  pencilPath(sheet, (c, o) => c.arc(px(center.x), py(center.z) + o, r * ppcm, Math.min(a0, a1), Math.max(a0, a1)), opt);
}
export function pencilDot(sheet, p, k = 1, color = "#25272c") {
  if (k <= 0) return;
  const { ctx, px, py, ppcm } = sheet;
  ctx.save(); ctx.globalAlpha = 0.9 * k; ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(px(p.x), py(p.z), 0.11 * ppcm * (0.6 + 0.4 * k), 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

// ── 재료 ────────────────────────────────────────────────────────────────
export const MAT = {
  // 크롬(거울처럼 매끈) · 결 있는 스테인리스(한 방향으로 늘어나는 하이라이트) · 짙은 강철 · 황동 · 검은 옻칠 · 흑연
  steel: () => new THREE.MeshPhysicalMaterial({ color: 0xd6dae0, metalness: 1, roughness: 0.1 }),
  brushed: () => new THREE.MeshPhysicalMaterial({ color: 0x9ea4ad, metalness: 1, roughness: 0.32, anisotropy: 0.85, anisotropyRotation: Math.PI / 2 }),
  darkSteel: () => new THREE.MeshPhysicalMaterial({ color: 0x4a4f57, metalness: 1, roughness: 0.22 }),
  gold: () => new THREE.MeshPhysicalMaterial({ color: 0xdcb35e, metalness: 1, roughness: 0.2, clearcoat: 0.4, clearcoatRoughness: 0.1 }),
  lacquer: () => new THREE.MeshPhysicalMaterial({ color: 0x121417, metalness: 0, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.06 }),
  graphite: () => new THREE.MeshPhysicalMaterial({ color: 0x2a2c31, metalness: 0.55, roughness: 0.38 })
};
const cast = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

// ── 컴퍼스: 바늘 끝 N에서 펜 끝까지 거리 r, 방향 θ(종이 위, z가 아래), 들림 lift, 기울임 lean ──
// 다리 길이 L은 진짜 제도용 컴퍼스 비례(경첩 금테 · 홈 파인 손잡이 · 바늘 · 흑연심 클램프).
export function createCompass(L = 9.6) {
  const outer = new THREE.Group();   // 바늘 끝에 놓이고 방향·기울임을 받는다
  const head = new THREE.Group();    // 경첩
  outer.add(head);
  // 손잡이: 가로 홈(널링)을 정점 변형으로 판다
  const grip = new THREE.CylinderGeometry(0.2, 0.24, 1.5, 72, 24);
  const pos = grip.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), rr = Math.hypot(x, z);
    if (rr < 0.12 || Math.abs(y) > 0.66) continue;
    const a = Math.atan2(z, x), k = 1 + 0.07 * Math.pow(Math.abs(Math.cos(18 * a)), 3) - 0.035;
    pos.setX(i, x * k); pos.setZ(i, z * k);
  }
  grip.computeVertexNormals();
  const gripM = cast(new THREE.Mesh(grip, MAT.brushed())); gripM.position.y = 1.25; head.add(gripM);
  const cap = cast(new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), MAT.steel())); cap.position.y = 2.0; head.add(cap);
  const neck = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.5, 32), MAT.steel())); neck.position.y = 0.42; head.add(neck);
  const hub = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.42, 64), MAT.steel())); hub.rotation.x = Math.PI / 2; head.add(hub);
  const ring = cast(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 16, 72), MAT.gold())); ring.position.z = 0.215; head.add(ring);
  const ring2 = ring.clone(); ring2.position.z = -0.215; head.add(ring2);
  const screw = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 6), MAT.gold())); screw.rotation.x = Math.PI / 2; head.add(screw);

  const leg = (kind) => {
    const g = new THREE.Group();
    const shaftLen = L - 1.45;
    const shaft = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.085, shaftLen, 40), MAT.brushed()));
    shaft.position.y = -shaftLen / 2 - 0.15; g.add(shaft);
    const knuckle = cast(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.36), MAT.steel())); knuckle.position.y = -0.2; g.add(knuckle);
    if (kind === "needle") {
      const holder = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.6, 32), MAT.steel())); holder.position.y = -L + 1.05; g.add(holder);
      const needle = cast(new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.85, 24), MAT.darkSteel())); needle.rotation.x = Math.PI; needle.position.y = -L + 0.425; g.add(needle);
    } else {
      const clamp = cast(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.55, 0.3), MAT.steel())); clamp.position.y = -L + 1.25; g.add(clamp);
      const thumb = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 24), MAT.gold())); thumb.rotation.z = Math.PI / 2; thumb.position.set(0.22, -L + 1.25, 0); g.add(thumb);
      const holder = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.85, 6), MAT.lacquer())); holder.position.y = -L + 0.72; g.add(holder);
      const lead = cast(new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.3, 24), MAT.graphite())); lead.rotation.x = Math.PI; lead.position.y = -L + 0.15; g.add(lead);
    }
    head.add(g);
    return g;
  };
  const needleLeg = leg("needle"), pencilLeg = leg("pencil");
  // 펼친 그림(분해도): 부품마다 날아갈 방향. explode 0 = 조립, 1 = 활짝
  const parts = [[gripM, 0, 2.4, 0], [cap, 0, 4.0, 0], [neck, 0, 0.9, 0], [ring, 0, 0, 1.4], [ring2, 0, 0, -1.4], [screw, 0, 0, 2.6], [needleLeg, -1.6, -0.4, 0], [pencilLeg, 1.6, -0.4, 0]]
    .map(([o, x, y, z]) => ({ o, base: o.position.clone(), d: new THREE.Vector3(x, y, z) }));
  const named = { grip: gripM, cap, hub, needle: needleLeg, pencil: pencilLeg };

  return {
    object: outer, L,
    // r: 벌린 거리, theta: 바늘→연필 방향(라디안), N: 바늘 끝 {x, z}, lift: 들어 올린 높이(cm), lean: 기울임
    set({ N, r, theta, lift = 0, lean = 0.16, y0 = 0, visible = true, explode = 0 }) {
      outer.visible = visible;
      if (!visible) return;
      for (const p of parts) p.o.position.copy(p.base).addScaledVector(p.d, explode);
      const rr = clamp(r, 0.4, L * 1.86);
      const a = Math.asin(rr / (2 * L)), h = Math.sqrt(L * L - (rr / 2) * (rr / 2));
      needleLeg.rotation.z = -a; pencilLeg.rotation.z = a;
      head.position.set(rr / 2, h, 0);
      outer.position.set(N.x, y0 + lift, N.z);
      outer.rotation.set(lean, -theta, 0, "YXZ");
    },
    // 연필 끝(종이 위) 자리 — 그어지는 호의 끝과 맞춘다
    // 부품 자리(세계 좌표) — 분해도 이름표용. leg 끝은 다리 길이만큼 아래
    partAt(name, tipOfLeg = false) {
      const o = named[name], v = new THREE.Vector3(0, tipOfLeg ? -L + 0.3 : 0, 0);
      outer.updateMatrixWorld(true); return o.localToWorld(v);
    },
    tip({ N, r, theta }) { return { x: N.x + Math.cos(theta) * r, z: N.z + Math.sin(theta) * r }; }
  };
}

// 막대(주어진 길이): 둥근 끝 · 광택 도장 · 은색 끝마개
export function createRod(len, color) {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.2, sheenColor: new THREE.Color(0xffffff) });
  const body = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1, 40), paint));
  body.rotation.z = Math.PI / 2; g.add(body);
  const capA = cast(new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 16), MAT.steel())), capB = capA.clone();
  g.add(capA, capB);
  const set = (L) => { body.scale.y = Math.max(0.01, L - 0.1); body.position.x = L / 2; capA.position.x = 0.05; capB.position.x = L - 0.05; };
  set(len);
  g.position.y = 0.14;
  return { object: g, setLength: set, height: 0.28 };
}

// 아크릴 자: 반투명 판 + 눈금
export function createRuler(len = 16) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 220;
  const x = c.getContext("2d");
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = "rgba(235,242,248,0.55)"; x.fillRect(0, 0, c.width, c.height);
  x.strokeStyle = "rgba(30,40,55,0.85)"; x.fillStyle = "rgba(30,40,55,0.9)"; x.font = "600 30px Pretendard, sans-serif";
  for (let mm = 0; mm <= len * 10; mm += 1) {
    const px = 40 + (mm / (len * 10)) * (c.width - 80), h = mm % 10 === 0 ? 70 : mm % 5 === 0 ? 48 : 30;
    x.lineWidth = mm % 10 === 0 ? 3 : 2; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, h); x.stroke();
    if (mm % 10 === 0) x.fillText(String(mm / 10), px - 8, h + 36);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const top = new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, roughness: 0.08, metalness: 0, clearcoat: 1, opacity: 0.92 });
  const edge = new THREE.MeshPhysicalMaterial({ color: 0xcfe0ee, transparent: true, opacity: 0.5, roughness: 0.05 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.14, 1.7), [edge, edge, top, edge, edge, edge]);
  m.castShadow = true; m.position.y = 0.07;
  return { object: m, len };
}

// ── 3D 자리에 붙는 글자(종이 위 B·C·A, 막대 길이 등) ────────────────────
class LabelLayer {
  constructor(stage, camera, w, h) {
    this.camera = camera; this.w = w; this.h = h; this.u = 1;
    this.root = document.createElement("div"); this.root.className = "film-labels"; stage.append(this.root);
    this.items = new Map(); this.v = new THREE.Vector3();
  }
  show(id, text, p, { k = 1, cls = "", dx = 0, dy = 0 } = {}) {
    let el = this.items.get(id);
    if (!el) { el = document.createElement("div"); el.className = `film-label ${cls}`; this.root.append(el); this.items.set(id, el); }
    if (el.textContent !== text) el.textContent = text;
    this.v.set(p.x, p.y ?? 0.05, p.z).project(this.camera);
    const x = (this.v.x * 0.5 + 0.5) * this.w + dx * this.u, y = (-this.v.y * 0.5 + 0.5) * this.h + dy * this.u;
    el.style.opacity = String(clamp(k));
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.85 + 0.15 * easeOut(clamp(k))})`;
    el.dataset.on = "1";
  }
  // 반짝이는 별(점이 생기거나 그림 한 장면이 끝날 때): k 0→1 동안 커졌다 사라지며 반 바퀴 돈다. 시간 t의 순수 함수
  glint(id, p, k, { size = 1 } = {}) {
    if (k <= 0 || k >= 1) return;
    let el = this.items.get(id);
    if (!el) {
      el = document.createElement("div"); el.className = "film-glint"; el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<svg viewBox="-50 -50 100 100"><circle r="20" class="g-halo"/><path class="g-ray" d="M0-50C3-7 7-3 50 0C7 3 3 7 0 50C-3 7-7 3-50 0C-7-3-3-7 0-50Z"/><path class="g-ray2" transform="rotate(45) scale(.46)" d="M0-50C3-7 7-3 50 0C7 3 3 7 0 50C-3 7-7 3-50 0C-7-3-3-7 0-50Z"/><circle r="5" class="g-core"/></svg>';
      this.root.append(el); this.items.set(id, el);
    }
    this.v.set(p.x, p.y ?? 0.05, p.z).project(this.camera);
    const x = (this.v.x * 0.5 + 0.5) * this.w, y = (-this.v.y * 0.5 + 0.5) * this.h;
    const s = Math.sin(Math.PI * k) ** 0.8 * size;
    el.style.opacity = String(clamp(Math.sin(Math.PI * k) * 1.4));
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${(k * 120).toFixed(1)}deg) scale(${s.toFixed(3)})`;
    el.dataset.on = "1";
  }
  beginFrame() { for (const el of this.items.values()) el.dataset.on = "0"; }
  endFrame() { for (const el of this.items.values()) if (el.dataset.on === "0") el.style.opacity = "0"; }
}

// 카메라: 목표점·거리·숙인 각(pitch)·돌린 각(yaw)
// dist는 세로(9:16) 화면 기준. 다른 창 모양이면 같은 대상(가운데 정사각형 띠)이 화면에 차도록 거리를 다시 잡는다.
export function fitDist(camera, dist) {
  const th = 2 * Math.tan(deg(camera.fov) / 2), A = camera.aspect, box = 0.3015 * dist, band = 0.6;
  return Math.max(box / (th * A), box / (th * band));
}
export function aimCamera(camera, { target, dist: d0, pitch = 62, yaw = 0, fit = true }) {
  const p = deg(pitch), y = deg(yaw), dist = fit ? fitDist(camera, d0) : d0;
  const ty = target.y || 0;
  camera.position.set(target.x + dist * Math.sin(y) * Math.cos(p), ty + dist * Math.sin(p), target.z + dist * Math.cos(y) * Math.cos(p));
  camera.lookAt(target.x, ty, target.z);
}
export function blendShot(a, b, k) {
  return { target: { x: lerp(a.target.x, b.target.x, k), y: lerp(a.target.y || 0, b.target.y || 0, k), z: lerp(a.target.z, b.target.z, k) }, dist: lerp(a.dist, b.dist, k), pitch: lerp(a.pitch ?? 62, b.pitch ?? 62, k), yaw: lerp(a.yaw ?? 0, b.yaw ?? 0, k) };
}
// 카메라 목록 [{t, move, shot}]: t까지는 앞 장면에 가만히 있다가, t부터 move초 동안만 옮겨 간다.
// 그리는 동안에는 카메라가 움직이지 않는다(과정이 다 보이도록 — 원장 2026-11-28).
export function shotAt(keys, t) {
  let cur = keys[0].shot;
  for (let i = 1; i < keys.length; i += 1) {
    const k = keys[i];
    if (t < k.t) break;
    cur = blendShot(cur, k.shot, ease(seg(t, k.t, k.t + (k.move ?? 1.4))));
  }
  return cur;
}

// ── 독쌤 목소리: manifest에서 대사 id로 파일을 찾고 길이를 잰다(없는 줄은 자막만) ──
const VOICE_DIR = new URL("https://docssam1.github.io/fields-voice/"); // 음성 게시 주소(study.js 의 CLONE_BASE 와 같다)
export async function loadVoice(cues) {
  let files = [];
  try { files = (await (await fetch(new URL("manifest.json", VOICE_DIR))).json()).files || []; } catch { /* 목소리 없이 */ }
  return Promise.all(cues.map(async (c) => {
    const f = files.find((x) => x.startsWith(`${c.id}-`));
    if (!f) return null;
    const src = new URL(f, VOICE_DIR).href, el = new Audio();
    el.preload = "auto"; el.src = src;
    const dur = await new Promise((res) => { el.addEventListener("loadedmetadata", () => res(el.duration), { once: true }); el.addEventListener("error", () => res(0), { once: true }); setTimeout(() => res(0), 8000); });
    return dur > 0 ? { src, el, dur } : null;
  }));
}
// 목소리가 기준 시간표보다 길면 그 대사 구간만 늘린다: 실제 시각 ↔ 기준 시각 꺾은선
export function voiceWarp(cues, voices, duration, { tail = 0.7 } = {}) {
  const segs = []; let real = 0;
  cues.forEach((c, i) => {
    const n0 = i === 0 ? 0 : c.t0, n1 = i + 1 < cues.length ? cues[i + 1].t0 : duration;
    const v = voices[i], need = v ? c.t0 - n0 + v.dur + tail : 0, len = Math.max(n1 - n0, need);
    segs.push({ n0, n1, r0: real, r1: real + len, voiceAt: v ? real + (c.t0 - n0) : null, v });
    real += len;
  });
  const toNominal = (rt) => {
    const s = segs.find((x) => rt < x.r1) || segs[segs.length - 1];
    return lerp(s.n0, s.n1, clamp((rt - s.r0) / (s.r1 - s.r0)));
  };
  return { segs, toNominal, duration: real };
}

// ── 재생기: 클릭 없이 처음부터 끝까지(브라우저가 소리를 막으면 「시작」 한 번). ?capture=1이면 FILM.seek(t)만 연다(굽기용) ──
export function runFilm({ duration, render, warp = null }) {
  const q = new URLSearchParams(location.search);
  const capture = q.get("capture") === "1";
  const total = warp ? warp.duration : duration, toN = warp ? warp.toNominal : (x) => x;
  const segs = warp ? warp.segs.filter((s) => s.v) : [];
  let t = Number(q.get("t") || 0), playing = !capture, speed = 1, last = performance.now();
  const ui = document.getElementById("controls");
  const bar = document.getElementById("bar");
  const paint = () => { render(toN(t)); if (bar) bar.style.transform = `scaleX(${clamp(t / total)})`; };
  window.FILM = {
    duration: total,
    voice: segs.map((s) => ({ src: s.v.src, at: s.voiceAt })),
    async seek(time) { t = time; paint(); await new Promise((r) => requestAnimationFrame(() => r())); return true; }
  };
  if (capture) { document.body.classList.add("is-capture"); paint(); return; }
  // 목소리를 시계에 맞춘다(어긋나면 다시 맞춤)
  const syncVoice = () => {
    for (const s of segs) {
      const off = t - s.voiceAt, on = playing && off >= 0 && off < s.v.dur, el = s.v.el;
      if (!on) { if (!el.paused) el.pause(); continue; }
      el.playbackRate = speed;
      if (el.paused) { el.currentTime = off; el.play().catch(() => {}); } else if (Math.abs(el.currentTime - off) > 0.35) el.currentTime = off;
    }
  };
  const label = () => { if (ui) ui.querySelector('[data-c="play"]').textContent = playing ? "❚❚" : "▶"; };
  const gate = document.getElementById("startGate");
  const start = () => { playing = true; gate?.classList.remove("is-on"); };
  if (segs.length) { // 소리가 막혀 있으면 첫 화면에 「시작」 하나만
    const probe = segs[0].v.el; probe.muted = true;
    probe.play().then(() => { probe.pause(); probe.muted = false; }).catch(() => { probe.muted = false; playing = false; gate?.classList.add("is-on"); });
    gate?.addEventListener("click", start);
  }
  if (ui) ui.addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]"); if (!b) return;
    if (b.dataset.c === "play") { playing = !playing; if (t >= total) t = 0; gate?.classList.remove("is-on"); }
    if (b.dataset.c === "back") t = Math.max(0, t - 10);
    if (b.dataset.c === "speed") { speed = speed === 1 ? 1.25 : speed === 1.25 ? 0.8 : 1; b.textContent = `${speed}×`; }
    label();
  });
  const loop = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (playing) { t = Math.min(total, t + dt * speed); if (t >= total) { playing = false; parent?.postMessage?.({ type: "concept-film", event: "done" }, "*"); } }
    paint(); syncVoice(); label();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
