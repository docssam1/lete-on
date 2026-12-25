// 작은 그림을 입체로 찍어 달라고 부탁하는 문. 찍는 방(snap3d.js)이 열려 있지 않으면(검사 · 입체를 못 쓰는 기기) null을 돌려주고, 그때는 평면 그림을 그대로 쓴다.
/** pic3(열쇠, (K, g) => 물건 짓기, { w, h, from, pad, shadow, turn }) → { img(x, y, w, h), at(x, y, z) → [가로, 세로](0~1) } 또는 null */
export const pic3 = (key, build, o) => { try { return globalThis.__SNAP3D?.(key, build, o) || null; } catch (e) { console.warn("pic3", key, e); return null; } };
