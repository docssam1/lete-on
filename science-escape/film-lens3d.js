// 2번 미션의 이야기 앞부분: 공장 뒷마당(책 모드) · 일요일 교실(스토리 모드). 실험실에 들어선 뒤는 film3d.js의 장면을 그대로 쓴다.
export function lensScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY, hot }) {
  const { seat, stand2, shot, tween, wait, ease, mix } = k, PI = Math.PI, at = k.spot;
  const begin = () => { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); hero.box.visible = pal.box.visible = false; stand2(null); };
  const wonder = async (x, y, z) => { hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], x + i * 0.85, y + (i === 1 ? 0.32 : 0), z); await wait(0.1); } };
  /** 안쌤이 통통 들어와 부탁한다 */
  const plea = async (cue, from, to, z, bx, by, bz, ry) => { marks.forEach((m) => { m.visible = false; }); stand2("hello", from, z, 1.02, ry); await tween(1, (t) => { teacher.position.x = mix(from, to, ease(t)); teacher.position.y = 0.02 + Math.abs(Math.sin(t * PI * 3)) * 0.12; }); stand2("teach", to, z, 1.02, ry); cue?.(); await pop(bubble, bx, by, bz); await wait(2.1); hero.setMood("happy"); hero.play("jump"); await wait(0.9); };
  if (k.kind === "book2") return {
    async start() { begin(); seat(hero, -8.4, HY, 1.7, 0.56, PI / 2); await shot({ t: [3.4, 9.2, -7], d: [-0.12, 0.02, 1], w: 13, h: 9.5 }, 0); },
    /** 굴뚝에서 내려와 뒷마당. 더미 위에 물병이 반짝인다 */
    async enter() { const w = wait(1.5).then(() => go(hero, -2.4, 1.6, 2.1, 0.6)); await wait(0.5); await Promise.all([shot({ t: [-0.5, 2.1, -0.7], d: [-0.06, 0.12, 1], w: 10.4, h: 6.6 }, 2.8), w]); shot({ t: [-0.4, 1.95, -0.5], d: [-0.02, 0.13, 1], w: 9.6, h: 6 }, 5, true); },
    /** 마른 낙엽에서 연기 → 불꽃 → 깜짝 놀라는 얼굴 */
    async car(cue) { shot({ t: [at.car.x - 0.1, 1.05, at.car.z], d: [0.2, 0.22, 1], w: 4.8, h: 3.4 }, 0); shot({ t: [at.car.x - 0.1, 1, at.car.z], d: [0.1, 0.18, 1], w: 3.7, h: 2.7 }, 4.4, true); await tween(1, (t) => hot(t)); cue?.(); await tween(2.4, (t) => k.burn(t)); mood("oops"); shot({ t: [-2.4, 1.75, 1.5], d: [0.4, 0.05, 1], w: 4.2, h: 3.7 }, 0); hero.play("jump"); await tween(0.5, (t) => { hero.box.position.x = mix(-2.4, -2.8, ease(t)); }); await wait(0.7); },
    /** 불이 꺼진 뒤: 닫힌 문 → 비닐봉지 더미 → 갸웃 */
    async ask() { mood(""); k.burn(0.45); hot(0.45); hero.box.visible = false; shot({ t: [at.door.x + 0.2, at.door.y, at.door.z], d: [0.15, 0.05, 1], w: 6.2, h: 4.8 }, 0); shot({ t: [at.door.x, at.door.y, at.door.z], d: [0.12, 0.04, 1], w: 5, h: 3.9 }, 1.8, true); await wait(1.7); shot({ t: [at.bag.x - 0.6, 0.95, at.bag.z], d: [0.3, 0.25, 1], w: 4.4, h: 3.2 }, 0); shot({ t: [at.bottle.x + 0.6, 0.95, at.bag.z], d: [0.15, 0.25, 1], w: 4.4, h: 3.2 }, 1.8, true); await wait(1.8); hero.box.visible = true; seat(hero, -3.2, HY, 1.35, 0.56, 0.6); shot({ t: [-0.9, 2, 0.4], d: [0.2, 0.13, 1], w: 7, h: 5.6 }, 0); await go(hero, -1.5, 1.9, 1.1, 0.15); await wonder(-2.35, 3.35, 1.9); await wait(0.4); },
    /** 안쌤 등장 → 부탁 → 주인공이 셔터 문으로 달려간다 */
    async file(cue) { shot({ t: [-2.7, 2.45, 1], d: [-0.05, 0.05, 1], w: 5.8, h: 6 }, 0); face(hero, -0.8); await plea(cue, -8.4, -4, 0.9, -2.45, 4.2, 1, 0.1);
      bubble.visible = false; hero.setMood(""); stand2("hello", at.door.x - 2.9, -3.2, 1.02, 0.1); seat(hero, at.door.x + 2.2, HY, -0.8, 0.56, PI); shot({ t: [at.door.x + 0.3, 2, -4], d: [0.1, 0.12, 1], w: 7, h: 6 }, 0); shot({ t: [at.door.x, 1.9, -5.6], d: [0.05, 0.09, 1], w: 5, h: 4.3 }, 1.9); wait(0.5).then(() => tween(0.7, (t) => k.gate(ease(t)))); await go(hero, k.gateAt.x, k.gateAt.z, 1.7, PI, 0.24); await fade(1, 0); }
  };
  const B = at.bowl, N = at.car, D = at.door, L = at.lamp, P = at.plug;
  return {
    async start() { begin(); await shot({ t: [B.x, B.y + 0.05, B.z], d: [0.16, 0.12, 1], w: 3.2, h: 2.6 }, 0); },
    /** 헤엄치는 금붕어(보이는 곳에 둔 단서)에서 물러나면 아무도 없는 교실 */
    async enter() { await wait(0.8); await shot({ t: [0.4, 2.9, -2], d: [0.05, 0.13, 1], w: 11.6, h: 7.6 }, 3); shot({ t: [0.1, 2.8, -2], d: [0.03, 0.12, 1], w: 10.6, h: 7 }, 5, true); },
    /** 펴 둔 공책에서 연기가 오르고 까맣게 그을린다 */
    async car(cue) { shot({ t: [N.x - 0.1, N.y + 0.3, N.z], d: [0.4, 0.5, 1], w: 3.6, h: 2.7 }, 0); shot({ t: [N.x - 0.1, N.y + 0.2, N.z], d: [0.25, 0.62, 1], w: 2.5, h: 1.9 }, 4.2, true); await tween(0.7, (t) => hot(t)); cue?.(); await tween(2.7, (t) => k.burn(t)); await wait(0.5); },
    /** 잠긴 문 → 꺼진 스탠드 → 뽑힌 코드 → 탐정이 와서 갸웃 */
    async ask() { shot({ t: [D.x, D.y, D.z], d: [0.3, 0.05, 1], w: 3.8, h: 3.2 }, 0); shot({ t: [D.x + 0.1, D.y, D.z], d: [0.25, 0.04, 1], w: 2.4, h: 2 }, 1.7, true); await wait(1.6); shot({ t: [L.x, L.y + 0.1, L.z], d: [-0.1, 0.18, 1], w: 3.6, h: 2.8 }, 0); await wait(0.5); await shot({ t: [P.x - 0.1, P.y + 0.1, P.z], d: [-0.05, 0.4, 1], w: 1.9, h: 1.5 }, 1); await wait(0.5); mood(""); seat(hero, 5.2, HY, 1.8, 0.56, -PI / 2); shot({ t: [0.6, 2.35, -1.2], d: [0.05, 0.1, 1], w: 8.6, h: 6.8 }, 0); await go(hero, 1.7, 0.1, 1.3, -0.1); await wonder(0.85, 3.35, 0.1); await wait(0.3); },
    async file(cue) { shot({ t: [2.4, 2.6, 0], d: [0.02, 0.06, 1], w: 5.8, h: 6.2 }, 0); face(hero, 0.7); await plea(cue, 8.4, 3.85, 0.2, 2.65, 4.35, 0.4, -0.05); }
  };
}
