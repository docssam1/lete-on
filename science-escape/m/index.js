// 5번 미션부터의 목록. 미션 하나 = m/<번호>/ 폴더 하나(번호는 units.js: 에너지 1~10 · 물질 11~20 · 지구와 생명 21~30).
// data.js 이름 · 게임 · 사건 둘 · 대사(처음부터 부른다) / rig.js 실험대 · place.js 무대 둘 · labs.js 실험 셋과 미션 · sheet.js 탐구지(그 미션을 열 때 부른다) / calc.js 셈 · draw.js 작은 그림 / check.js 검사
import m5 from "./5/data.js?v=32";
import m6 from "./6/data.js?v=32";
import m7 from "./7/data.js?v=32";
import m8 from "./8/data.js?v=32";
import m9 from "./9/data.js?v=32";
import m10 from "./10/data.js?v=32";
import m12 from "./12/data.js?v=32";
import m13 from "./13/data.js?v=32";
import m14 from "./14/data.js?v=32";
import m15 from "./15/data.js?v=32";
import m16 from "./16/data.js?v=32";
import m17 from "./17/data.js?v=32";
import m18 from "./18/data.js?v=32";
import m19 from "./19/data.js?v=32";
import m20 from "./20/data.js?v=32";
import m22 from "./22/data.js?v=32";
import m23 from "./23/data.js?v=32";
import m24 from "./24/data.js?v=32";
import m25 from "./25/data.js?v=32";
import m26 from "./26/data.js?v=32";
import m27 from "./27/data.js?v=32";
import m28 from "./28/data.js?v=32";
import m29 from "./29/data.js?v=32";
import m30 from "./30/data.js?v=32";
export const DATA = [m5, m6, m7, m8, m9, m10, m12, m13, m14, m15, m16, m17, m18, m19, m20, m22, m23, m24, m25, m26, m27, m28, m29, m30];
export const has = (m) => DATA.some((d) => d.m === m), dataOf = (m) => DATA.find((d) => d.m === m);
export const part = (m, name) => import(`./${m}/${name}.js?v=32`);
/** 입체 화면에 넘길 실험대와 무대. 예전 미션(1~4 · 11 · 21)은 null */
export const loadMods = async (m) => { if (!has(m)) return null; const [rig, place, film] = await Promise.all([part(m, "rig"), part(m, "place"), import("./film.js?v=32")]); return { m, rig, place, scenes: film.storyScenes }; };
/** 대사: 문장 하나 또는 [화면 글, 읽는 글] */
export const LINES = Object.fromEntries(DATA.flatMap((d) => Object.entries(d.lines).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])));
export const whoOf = (id) => (/-s6$/.test(id) ? "pal" : /-(s4|m8|w[1-4])$/.test(id) ? "sam" : "hero");
