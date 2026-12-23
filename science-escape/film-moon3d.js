// 3번 미션의 이야기 앞부분: 달. 책 모드는 짐 상자를 든 우주인, 스토리 모드는 공을 치는 우주인. 안쌤은 이동 차량의 화면 속에 나온다(moon3d.js face).
export function moonScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY }) {
  const { seat, stand2, shot, tween, wait, ease, mix } = k, PI = Math.PI, at = k.spot;
  const begin = () => { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); hero.box.visible = pal.box.visible = false; stand2(null); };
  const wonder = async (x, y, z) => { hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], x + i * 0.95, y + (i === 1 ? 0.32 : 0), z); await wait(0.1); } };
  /** 달에서는 느리고 높게 뛴다 */
  const hop = (x, z, sec, ry) => go(hero, x, z, sec, ry, 0.75);
  const plea = async (cue, from, to, z, bx, by, bz, ry) => { marks.forEach((m) => { m.visible = false; }); stand2("hello", from, z, 0.94, ry); await tween(1.3, (t) => { teacher.position.x = mix(from, to, ease(t)); }); stand2("teach", to, z, 0.94, ry); cue?.(); await pop(bubble, bx, by, bz); await wait(2.1); hero.setMood("happy"); hero.play("jump"); await wait(1); };
  if (k.kind === "book3") return {
    async start() { begin(); await shot({ t: [at.sky.x + 1, at.sky.y + 0.4, at.sky.z], d: [0.06, -0.04, 1], w: 17, h: 13 }, 0); },
    /** 까만 하늘의 파란 지구에서 달 땅으로. 착륙선 앞에 우주인과 짐 상자 */
    async enter() { await wait(0.9); await shot({ t: [1.4, 2.8, -1.2], d: [0.02, 0.1, 1], w: 12.4, h: 8 }, 3); shot({ t: [0.9, 2.5, -0.6], d: [0.02, 0.09, 1], w: 9.6, h: 6.4 }, 5, true); },
    async car(cue) { shot({ t: [0.4, 2.2, 0.2], d: [-0.12, 0.07, 1], w: 6.6, h: 5.4 }, 0); shot({ t: [0.3, 2.7, 0.2], d: [0.08, 0.02, 1], w: 7, h: 6.2 }, 4.4, true); await wait(0.6); await tween(2.4, (t) => k.burn(t)); cue?.(); await wait(1.2); },
    async ask() { shot({ t: [1, 3.4, 0.2], d: [0.05, 0.04, 1], w: 4.6, h: 3.7 }, 0); shot({ t: [0.7, 3.8, 0.2], d: [0.03, 0.02, 1], w: 3.8, h: 3 }, 2.2, true); await wait(2.1); hero.box.visible = true; mood(""); seat(hero, -6, HY, 1.8, 0.5, PI / 2); shot({ t: [-0.9, 2.7, 0.4], d: [0.06, 0.08, 1], w: 8.6, h: 6.8 }, 0); await hop(-2.8, 1.5, 1.7, 0.4); await wonder(-3.7, 3.4, 1.4); await wait(0.4); },
    async file(cue) { shot({ t: [-3.6, 2.7, 0.6], d: [-0.02, 0.05, 1], w: 7, h: 6.6 }, 0); face(hero, -0.6); await plea(cue, -9.5, -5.1, 0.2, -3.05, 4.7, 0.9, 0.12); },
    async leave() { await fade(1, 0); bubble.visible = false; }
  };
  return {
    async start() { begin(); await shot({ t: [4.4, 2.6, -6], d: [-0.1, 0.06, 1], w: 9.4, h: 7 }, 0); },
    /** 달 기지에서 물러나 방망이를 든 우주인 */
    async enter() { await wait(0.8); await shot({ t: [0.6, 3, -0.8], d: [0.02, 0.09, 1], w: 11.6, h: 8 }, 3); shot({ t: [-0.6, 2.5, 0], d: [0.02, 0.08, 1], w: 9, h: 6.4 }, 5, true); },
    /** 딱! 공이 느리고 높게 날아 언덕을 넘어간다 */
    async car(cue) { shot({ t: [-1.6, 1.9, 0.6], d: [0.2, 0.06, 1], w: 5.4, h: 4.4 }, 0); await wait(0.7); await tween(0.35, (t) => k.burn(t * 0.12)); cue?.(); shot({ t: [1, 4, -2], d: [-0.12, 0.03, 1], w: 9, h: 8.4 }, 0); shot({ t: [6, 6, -9], d: [-0.2, 0.02, 1], w: 15, h: 11 }, 3.4); await tween(3.6, (t) => k.burn(0.12 + t * 0.88)); await wait(0.5); },
    async ask() { hero.box.visible = true; mood(""); seat(hero, 6.4, HY, 2, 0.5, -PI / 2); shot({ t: [0.8, 3.1, 0], d: [0.03, 0.06, 1], w: 9, h: 7.4 }, 0); await hop(1.6, 1.4, 1.8, -0.2); await wonder(0.65, 3.4, 1.4); await wait(0.8); },
    async file(cue) { shot({ t: [2.6, 2.8, 0.4], d: [0.02, 0.05, 1], w: 7, h: 6.8 }, 0); face(hero, 0.6); await plea(cue, 9, 4, 0, 2.6, 4.75, 0.6, -0.1); },
    async leave() { await fade(1, 0); bubble.visible = false; }
  };
}
