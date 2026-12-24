// 무대(place.js)가 돌려주는 틀: 처음 화면의 카메라와 인물 자리, 빛, 이유 확인. 자리만 적으면 된다.
export function stageOf({ cover, focus, light, fill = 0.4, burn = 1, truth, floor = 0.14, crew = {} }) {
  const c = { hero: { wide: [-1.1, 2.3], tall: [-1.2, 2.3], ry: 0.25, s: 0.52 }, pal: { wide: [-3.6, 4.9, -0.8], tall: [-2.9, 5.7, -0.8], s: 0.5, ry: 0.3 }, sam: { wide: [-4.1, 1.2], tall: [3.9, 2], s: 0.95 }, ...crew };
  return { views: { cover: { x: 0.8, ...cover }, focus: focus || cover }, light, fill, cover: burn, crew({ seat, hero, pal, stand2, wide }) { const k = wide ? "wide" : "tall", h = c.hero, p = c.pal, s = c.sam; seat(hero, h[k][0], floor + 2.45 * h.s, h[k][1], h.s, h.ry); seat(pal, ...p[k], p.s, p.ry); stand2("hello", s[k][0], s[k][1], s.s, wide ? 0.12 : -0.12); }, truth };
}
export const V = (t, d, w, h) => [t, d, w, h];
