// 지구와 생명 방 1번 미션의 이야기 앞부분. 책 모드는 보름달 뜬 언덕 천문대, 스토리 모드는 눈 쌓인 겨울 천문대. 두 사건이 같은 짜임(망원경 → 사진 두 장 → 겹쳐 보기)이다.
export function sightScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY }) {
  const { seat, stand2, shot, tween, wait, ease, mix } = k, at = k.spot, T = k.THREE, B = at.board, story = k.kind === "story21", G = 0.14;
  /** 새싹이가 데려온 달과 별이 자물쇠로 날아간다(실험실 장면) */
  const stars = Array.from({ length: 14 }, (_, i) => { const o = new T.Mesh(i ? new T.OctahedronGeometry(1, 0) : new T.SphereGeometry(1, 30, 22), new T.MeshBasicMaterial({ color: i ? [0xffe36a, 0xffffff, 0xff9ec6][i % 3] : 0xfff0b8, toneMapped: false })); o.visible = false; k.scene.add(o); return o; });
  k.bubble = async (from, p) => { await tween(2, (t) => stars.forEach((o, i) => { const u = i ? (t * 1.6 - i * 0.05) % 1 : Math.min(1, t * 1.25); o.visible = u > 0 && t < 0.98; if (!o.visible) return; o.position.set(mix(from[0] - 0.4, p.x, u) + (i ? Math.sin(i * 2.4 + t * 9) * 0.2 : 0), mix(from[1] - 0.2, p.y - (i ? 0 : 0.2), u) + Math.sin(u * Math.PI) * (i ? 0.75 : 0.95) + (i ? Math.cos(i * 3) * 0.16 : 0), mix(from[2] + 0.3, p.z + 0.35, u)); o.rotation.set(t * 5 + i, t * 7, 0); o.scale.setScalar(i ? (0.04 + (i % 3) * 0.02) * Math.sin(u * Math.PI) : 0.26 * (0.5 + 0.5 * Math.sin(Math.min(1, u) * Math.PI))); })); stars.forEach((o) => { o.visible = false; }); };
  const begin = () => { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); hero.box.visible = pal.box.visible = false; stand2(null); at.clear(); };
  const wonder = async (x, y, z) => { hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], x + i * 0.95, y + (i === 1 ? 0.32 : 0), z); await wait(0.1); } };
  return {
    async start() { begin(); await shot({ t: story ? [-1, 4.4, -6] : [2.2, 6.4, -14], d: [0.02, -0.02, 1], w: story ? 17 : 19, h: story ? 13 : 15 }, 0); },
    /** 하늘과 천문대 → 사진기를 단 망원경 */
    async enter() { await wait(0.5); await shot({ t: [at.scope.x + 0.3, at.scope.y + 0.2, at.scope.z], d: [-0.05, 0.08, 1], w: 5.8, h: 4.8 }, 3); shot({ t: [at.scope.x + 0.2, at.scope.y + 0.1, at.scope.z], d: [0.05, 0.08, 1], w: 4.6, h: 3.8 }, 3, true); await wait(1.4); },
    /** 지난 사진 옆에 새 사진을 붙인다 */
    async car(cue) { shot({ t: [B.x, B.y, B.z], d: [0.03, 0.03, 1], w: 5.8, h: 3.9 }, 0); shot({ t: [B.x, B.y, B.z], d: [-0.02, 0.02, 1], w: 5.4, h: 3.6 }, 4.4, true); await wait(0.7); cue?.(); await tween(0.8, (t) => k.burn(t * 0.35)); await wait(2); },
    /** 두 사진을 겹쳐 보니 테두리가 남는다 → 탐정이 와서 갸웃 */
    async ask() { shot({ t: [B.x + 0.4, B.y, B.z], d: [0.02, 0.02, 1], w: 5, h: 3.6 }, 0); shot({ t: [at.big.x, at.big.y, at.big.z], d: [0.01, 0.01, 1], w: 2.5, h: 2.1 }, 2, false); await tween(2, (t) => k.burn(0.4 + t * 0.6)); await wait(1.3); hero.box.visible = true; mood(""); seat(hero, -6.4, G + HY, 2.2, 0.54, Math.PI / 2); shot({ t: [0.2, 2.6, 0], d: [0.02, 0.08, 1], w: 8, h: 6.2 }, 0); await go(hero, -0.9, 2.1, 1.6, 0.5); await wonder(-1.8, 3.35, 1.8); await wait(1); },
    async file(cue) { marks.forEach((m) => { m.visible = false; }); shot({ t: [-1.9, 2.8, 0.8], d: [-0.02, 0.05, 1], w: 7, h: 6.6 }, 0); face(hero, -0.6); stand2("hello", -8.2, 1.2, 0.94, 0.12); await tween(1.3, (t) => { teacher.position.x = mix(-8.2, -3.5, ease(t)); teacher.position.y = G + Math.abs(Math.sin(t * Math.PI * 3)) * 0.1; }); stand2("teach", -3.5, 1.2, 0.94, 0.12); teacher.position.y = G; cue?.(); await pop(bubble, -1.6, 4.85, 1.6); await wait(2.1); hero.setMood("happy"); hero.play("jump"); await wait(1); },
    async leave() { await fade(1, 0); bubble.visible = false; }
  };
}
