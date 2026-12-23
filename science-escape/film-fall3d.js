// 4번 미션의 이야기 앞부분. 책 모드는 우주정거장(모두 떠다녀서 걷지 않고 미끄러지듯 난다), 스토리 모드는 놀이공원의 떨어지는 유리 칸.
export function fallScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY }) {
  const { seat, stand2, shot, aim, tween, wait, ease, mix } = k, at = k.spot;
  const begin = () => { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); hero.box.visible = pal.box.visible = false; stand2(null); at.clear(); };
  const wonder = async (x, y, z) => { hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], x + i * 0.95, y + (i === 1 ? 0.32 : 0), z); await wait(0.1); } };
  const plea = async (cue, from, to, z, bx, by, bz, ry) => { marks.forEach((m) => { m.visible = false; }); stand2("hello", from, z, 0.94, ry); await tween(1.3, (t) => { teacher.position.x = mix(from, to, ease(t)); }); stand2("teach", to, z, 0.94, ry); cue?.(); await pop(bubble, bx, by, bz); await wait(2.1); hero.setMood("happy"); hero.play("jump"); await wait(1); };
  /** 떠서 가기: 휘어진 길로 빙그르르 */
  const glide = async (to, sec, ry, turn = 0) => { const b = hero.box, p = b.position.clone(), r = b.rotation.y; await tween(sec, (t) => { const e = ease(t); b.position.set(mix(p.x, to[0], e), mix(p.y, to[1], e) + Math.sin(e * Math.PI) * 0.5, mix(p.z, to[2], e)); b.rotation.y = mix(r, ry, e); b.rotation.z = Math.sin(e * Math.PI) * turn; }); b.rotation.z = 0; };
  if (k.kind === "book4") return {
    async start() { begin(); at.sail(-0.75); await shot({ t: [at.out.x + 0.5, 5, 0], d: [-0.1, 0.08, 1], w: 13, h: 10 }, 0); },
    /** 지구 둘레를 도는 우주정거장 → 창밖으로 지구가 보이는 방 안 */
    async enter() { await Promise.all([shot({ t: [at.out.x + 1, 5.6, 0], d: [-0.04, 0.05, 1], w: 9.4, h: 7 }, 3), tween(3, (t) => at.sail(-0.75 + t * 0.6))]); await fade(1, 0, 0.25); shot({ t: [at.win.x, at.win.y, at.win.z + 1], d: [-0.12, 0.02, 1], w: 6, h: 5 }, 0); fade(0, 1, 0.3); await shot({ t: [0.5, 3.6, 0], d: [-0.03, 0.02, 1], w: 9.8, h: 7 }, 2.6); },
    async car(cue) { shot({ t: [1.2, 3.4, 0.6], d: [0.1, 0.03, 1], w: 5.8, h: 4.8 }, 0); shot({ t: [1.7, 3.5, 0.6], d: [0.02, 0.02, 1], w: 5, h: 4.2 }, 3.4, true); await wait(0.3); cue?.(); await tween(2.6, (t) => k.burn(t)); shot({ t: [-0.9, 3.3, 0.2], d: [-0.08, 0.05, 1], w: 5.2, h: 4.4 }, 0); await wait(1.4); },
    async ask() { hero.box.visible = true; mood(""); seat(hero, 5.2, 1.4, 1.9, 0.5, -1.2); shot({ t: [0.2, 3.4, 0.2], d: [0.02, 0.03, 1], w: 9, h: 7 }, 0); await glide([1.5, 1.9, 1.6], 1.9, -0.25, 0.7); await wonder(0.75, 3.95, 1.6); await wait(1.1); shot({ t: [at.win.x, at.win.y, at.win.z], d: [-0.06, 0.02, 1], w: 5.4, h: 4.6 }, 2, false); await wait(1.7); },
    async file(cue) { shot({ t: [2.4, 3.2, 0.6], d: [0.01, 0.03, 1], w: 7, h: 6.8 }, 0); face(hero, 0.6); await plea(cue, 8.4, 3.9, 0.4, 2.7, 5.25, 0.9, -0.12); },
    async leave() { await fade(1, 0); bubble.visible = false; }
  };
  const follow = (w, h, up = 0.3, d = 0.03) => { const p = at.cab.position; aim({ t: [p.x, p.y + up, p.z], d: [0.12, d, 1], w, h }); };
  return {
    async start() { begin(); k.burn(0.995); await shot({ t: [-4.5, 6.4, -8], d: [0.12, 0.02, 1], w: 17, h: 13 }, 0); },
    /** 관람차에서 탑으로 → 보글이가 탄 유리 칸이 꼭대기로 올라간다 */
    async enter() { await wait(0.3); await shot({ t: [1.2, 3.7, 0], d: [0.06, 0.03, 1], w: 7.6, h: 6.4 }, 2.6); const p = at.cab.position; void p; await tween(2.8, (t) => { k.burn(Math.sqrt(1 - ease(t))); at.dry(); follow(mix(7.4, 5.4, t), mix(6.2, 5, t), mix(0.1, 0.4, t), 0.03 - 0.12 * Math.sin(t * Math.PI)); }); },
    /** 뚝! 유리 칸을 따라 내려가는 동안 물이 컵에서 떠오른다 */
    async car(cue) { follow(5.2, 4.8); await wait(0.8); cue?.(); await tween(3.4, (t) => { k.burn(t * 0.72); follow(mix(5.2, 4, ease(t)), mix(4.8, 4.2, ease(t)), 0.25); }); await tween(1.6, (t) => { k.burn(0.72 + t * 0.12); follow(3.6, 3.6, 0.2); }); },
    async ask() { k.burn(1); hero.box.visible = true; mood(""); seat(hero, -6.6, HY, 2, 0.52, Math.PI / 2); shot({ t: [0.2, 3, 0], d: [0.03, 0.05, 1], w: 9, h: 7.4 }, 0); await go(hero, -1.6, 1.9, 1.7, 0.4); await wonder(-2.5, 3.3, 1.8); await wait(0.7); shot({ t: [at.car.x + 0.4, at.car.y + 0.2, at.car.z], d: [0.12, 0.02, 1], w: 4, h: 3.8 }, 1.4); await wait(1.4); },
    async file(cue) { shot({ t: [-3, 2.7, 0.6], d: [-0.02, 0.05, 1], w: 7, h: 6.6 }, 0); face(hero, -0.6); await plea(cue, -9, -4.5, 0.6, -2.4, 4.6, 1.2, 0.12); },
    async leave() { await fade(1, 0); bubble.visible = false; }
  };
}
