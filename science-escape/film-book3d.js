// 책 모드 「자동차가 녹은 이유」의 이야기 앞부분(거리). 실험실에 들어선 뒤는 두 모드가 같아서 film3d.js에 있다.
export function bookScenes(k, { hero, teacher, pal, mood, go, face, pop, marks, bubble, fade, HY, hot }) {
  const { seat, stand2, shot, tween, wait, ease, mix } = k, PI = Math.PI;
  return {
    async start() { k.lockUp(); k.burn(0); k.cityRays(); k.use("city"); mood(""); pal.box.visible = false; stand2(null); seat(hero, -8.6, HY, 1.7, 0.56, PI / 2); await shot({ t: [-4.6, 13.4, -9], d: [0.1, -0.08, 1], w: 13, h: 11 }, 0); },
    /** 하늘의 해 → 유리 건물을 훑고 내려와 자동차. 주인공이 걸어 들어온다 */
    async enter() { const w = wait(1.5).then(() => go(hero, -2.35, 1.5, 2.2, 0.55)); await wait(0.5); await Promise.all([shot({ t: [-0.5, 2.1, -0.8], d: [-0.12, 0.1, 1], w: 8.6, h: 6 }, 2.9), w]); shot({ t: [-0.4, 1.9, -0.8], d: [-0.12, 0.1, 1], w: 8, h: 5.5 }, 6, true); },
    /** 자동차 가까이: 김이 오르며 녹는다 → 깜짝 놀라는 얼굴 */
    async car(cue) { shot({ t: [1.1, 1.05, -0.9], d: [0.55, 0.3, 1], w: 5.8, h: 3.9 }, 0); shot({ t: [1.1, 0.8, -0.9], d: [0.3, 0.26, 1], w: 4.9, h: 3.2 }, 4, true); await wait(0.35); cue?.(); await tween(2.3, (t) => { hot(t); k.burn(ease(t)); }); mood("oops"); shot({ t: [-2.35, 1.75, 1.4], d: [0.42, 0.05, 1], w: 3.3, h: 3.1 }, 0); shot({ t: [-2.35, 1.7, 1.4], d: [0.36, 0.05, 1], w: 2.9, h: 2.7 }, 2.4, true); hero.play("jump"); await tween(0.5, (t) => { hero.box.position.x = mix(-2.35, -2.75, ease(t)); }); await wait(0.7); },
    /** 자동차 둘레를 돌며 살핀다. 물음표가 하나씩 */
    async ask() { mood(""); seat(hero, -2.75, HY, 1.35, 0.56, 0.6); shot({ t: [-0.4, 1.95, 0.1], d: [-0.6, 0.16, 1], w: 7.2, h: 5.6 }, 0); shot({ t: [-0.3, 2.05, 0.4], d: [0.34, 0.12, 1], w: 6.8, h: 5.5 }, 5, true); await go(hero, -0.75, 1.9, 1.5, 0.15); hero.play("shake"); for (let i = 0; i < 3; i++) { await pop(marks[i], -1.6 + i * 0.85, 3.35 + (i === 1 ? 0.32 : 0), 1.9); await wait(0.12); } await wait(0.5); },
    /** 안쌤 등장 → 부탁 → 주인공이 유리문으로 달려간다 */
    async file(cue) { shot({ t: [-2.1, 2.45, 1], d: [-0.05, 0.05, 1], w: 5.6, h: 6 }, 0); marks.forEach((m) => { m.visible = false; }); face(hero, -0.8); stand2("hello", -8, 0.9, 1.02, 0.1); await tween(1, (t) => { teacher.position.x = mix(-8, -3.35, ease(t)); teacher.position.y = 0.02 + Math.abs(Math.sin(t * PI * 3)) * 0.12; }); stand2("teach", -3.35, 0.9, 1.02, 0.1); cue?.(); await pop(bubble, -1.75, 4.2, 1); await wait(1.5); hero.setMood("happy"); hero.play("jump"); await wait(0.9);
      bubble.visible = false; hero.setMood(""); seat(hero, -2.7, HY, -1.2, 0.56, PI); stand2("hello", -4.4, -1.6, 1.02, 0.1); shot({ t: [-1.1, 2, -6], d: [-0.12, 0.13, 1], w: 6.6, h: 6.6 }, 0); shot({ t: [-0.4, 1.9, -8], d: [-0.05, 0.1, 1], w: 5, h: 4.2 }, 1.9); wait(0.8).then(() => tween(0.6, (t) => k.gate(ease(t)))); await go(hero, 0, -9.1, 1.7, PI, 0.24); await fade(1, 0); }
  };
}
