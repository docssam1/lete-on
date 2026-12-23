// 물질 방 1번 미션의 이야기 앞부분. 책 모드는 온천 마을(달걀을 톡 깨 보기), 스토리 모드는 요리 대회(포크로 눌러 보기).
export function heatScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY }) {
  const { seat, stand2, shot, tween, wait, ease, mix } = k, at = k.spot;
  /** 보글이가 날아와 뽀글뽀글 방울을 자물쇠에 보낸다(실험실 장면) */
  const T = k.THREE, balls = Array.from({ length: 16 }, () => { const o = new T.Mesh(new T.SphereGeometry(1, 20, 14), new T.MeshPhysicalMaterial({ color: 0xbff0ff, transparent: true, opacity: 0.6, roughness: 0.02, clearcoat: 1, envMapIntensity: 2, depthWrite: false })); o.visible = false; k.scene.add(o); return o; });
  k.bubble = async (from, p) => { await tween(2, (t) => balls.forEach((o, i) => { const u = (t * 1.7 - i * 0.045) % 1; o.visible = u > 0 && t < 0.98; if (!o.visible) return; o.position.set(mix(from[0] - 0.3, p.x, u) + Math.sin(i * 2.4 + t * 9) * 0.16, mix(from[1] - 0.2, p.y, u) + Math.sin(u * Math.PI) * 0.7 + Math.cos(i * 3) * 0.12, mix(from[2] + 0.2, p.z + 0.3, u)); o.scale.setScalar((0.05 + (i % 4) * 0.022) * Math.sin(u * Math.PI)); })); balls.forEach((o) => { o.visible = false; }); };
  const begin = () => { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); hero.box.visible = pal.box.visible = false; stand2(null); at.clear(); };
  const wonder = async (x, y, z) => { hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], x + i * 0.95, y + (i === 1 ? 0.32 : 0), z); await wait(0.1); } };
  const plea = async (cue, from, to, z, bx, by, bz, ry) => { marks.forEach((m) => { m.visible = false; }); stand2("hello", from, z, 0.94, ry); await tween(1.3, (t) => { teacher.position.x = mix(from, to, ease(t)); teacher.position.y = 0.02 + Math.abs(Math.sin(t * Math.PI * 3)) * 0.1; }); stand2("teach", to, z, 0.94, ry); cue?.(); await pop(bubble, bx, by, bz); await wait(2.1); hero.setMood("happy"); hero.play("jump"); await wait(1); };
  const leave = async () => { await fade(1, 0); bubble.visible = false; };
  if (k.kind === "book11") { const E = at.egg, B = at.basket; return {
    async start() { begin(); await shot({ t: [0.6, 5, -5], d: [0.1, 0.1, 1], w: 19, h: 14 }, 0); },
    /** 온천 마을 → 물에 담근 달걀 바구니 */
    async enter() { await wait(0.4); await shot({ t: [B.x + 0.7, B.y + 0.5, B.z], d: [0.12, 0.24, 1], w: 6.4, h: 5 }, 3); shot({ t: [B.x + 0.2, B.y + 0.1, B.z], d: [0.1, 0.3, 1], w: 4.4, h: 3.4 }, 3, true); await wait(1.6); },
    /** 톡, 톡, 짝! 노른자는 동그랗고 흰자는 흐물흐물 */
    async car(cue) { shot({ t: [E.x + 0.2, E.y + 0.35, E.z], d: [0.05, 0.3, 1], w: 4.6, h: 3.8 }, 0); await wait(0.5); await tween(1.3, (t) => k.burn(t * 0.345)); cue?.(); await tween(1.1, (t) => k.burn(0.345 + t * 0.655)); shot({ t: [E.x, E.y - 0.02, E.z], d: [0.05, 0.42, 1], w: 2.9, h: 2.4 }, 2.4); await wait(2.6); },
    async ask() { hero.box.visible = true; mood(""); seat(hero, -6.4, HY, 2, 0.54, Math.PI / 2); shot({ t: [-0.2, 2.4, 0], d: [0.02, 0.13, 1], w: 7.6, h: 6 }, 0); await go(hero, -1.25, 1.9, 1.6, 0.6); await wonder(-2.15, 3.15, 1.7); await wait(0.8); shot({ t: [E.x, E.y, E.z], d: [0.05, 0.36, 1], w: 3, h: 2.5 }, 1.4); await wait(1.8); },
    async file(cue) { shot({ t: [-2.6, 2.65, 0.6], d: [-0.02, 0.07, 1], w: 7, h: 6.6 }, 0); face(hero, -0.6); await plea(cue, -8.6, -4.1, 0.9, -2.3, 4.7, 1.3, 0.12); }, leave }; }
  const P = at.tough, Q = at.tender; return {
    async start() { begin(); await shot({ t: [0, 3.9, -2], d: [0.02, 0.06, 1], w: 13.5, h: 10 }, 0); },
    /** 요리 대회장 → 센 불 냄비 → 낮은 불 냄비 */
    async enter() { await wait(0.5); await shot({ t: [at.hot.x, at.hot.y + 0.1, at.hot.z], d: [0.16, 0.1, 1], w: 4.6, h: 3.8 }, 1.9); await wait(0.6); await shot({ t: [at.low.x, at.low.y + 0.1, at.low.z], d: [-0.16, 0.1, 1], w: 4.6, h: 3.8 }, 1.5); await wait(0.7); },
    /** 포크가 통통 튕긴다 */
    async car(cue) { shot({ t: [P.x + 0.1, P.y + 0.45, P.z], d: [0.12, 0.2, 1], w: 4, h: 3.4 }, 0); await wait(0.4); cue?.(); await tween(2.4, (t) => k.burn(t * 0.5)); await wait(1); },
    /** 다른 고기는 결대로 사르르 → 탐정이 와서 갸웃 */
    async ask() { shot({ t: [Q.x, Q.y + 0.35, Q.z], d: [-0.1, 0.24, 1], w: 4, h: 3.4 }, 0); await tween(2, (t) => k.burn(0.5 + t * 0.5)); await wait(0.6); hero.box.visible = true; mood(""); seat(hero, -6.6, HY, 2.7, 0.54, Math.PI / 2); shot({ t: [0, 2.6, 0], d: [0.02, 0.1, 1], w: 8, h: 6.4 }, 0); await go(hero, -0.1, 2.6, 1.7, 0); await wonder(-0.98, 3.25, 2.2); await wait(1.2); },
    async file(cue) { shot({ t: [-1.9, 2.75, 1], d: [-0.02, 0.06, 1], w: 7, h: 6.6 }, 0); face(hero, -0.6); await plea(cue, -8.4, -3.55, 1.9, -1.5, 4.75, 2.2, 0.12); }, leave };
}
