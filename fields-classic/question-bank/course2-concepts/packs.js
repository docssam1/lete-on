// 2과정 개념 꾸러미 목록 — 권마다 course2-concepts/<권>.js의 PACKS(「단원 번호/차시」 → 꾸러미 목록)
import { PACKS as G1 } from "./g1.js?v=20261130a";
import { PACKS as G2 } from "./g2.js?v=20261130a";
import { PACKS as G3 } from "./g3.js?v=20261130a";
import { PACKS as G4 } from "./g4.js?v=20261130a";
import { PACKS as G5 } from "./g5.js?v=20261129j";
import { PACKS as A1 } from "./a1.js?v=20261202a";
import { PACKS as A2 } from "./a2.js?v=20261202a";
import { PACKS as A3 } from "./a3.js?v=20261202a";
import { PACKS as A4 } from "./a4.js?v=20261202a";
import { PACKS as A5 } from "./a5.js?v=20261202a";
import { PACKS as C3G1 } from "../course3-concepts/g1.js?v=20261130b";   // 3과정(N20) — 같은 꾸러미 꼴
import { PACKS as C3G2 } from "../course3-concepts/g2.js?v=20261130b";
import { PACKS as C3G3 } from "../course3-concepts/g3.js?v=20261130b";
import { PACKS as C3G4 } from "../course3-concepts/g4.js?v=20261130b";
import { PACKS as C3A1 } from "../course3-concepts/a1.js?v=20261202c";
import { PACKS as C3A2 } from "../course3-concepts/a2.js?v=20261202c";
import { PACKS as C3A3 } from "../course3-concepts/a3.js?v=20261202c";
import { PACKS as C3A4 } from "../course3-concepts/a4.js?v=20261202c";
import { PACKS as C4G1 } from "../course4-concepts/g1.js?v=20261206f";
import { PACKS as C4G2 } from "../course4-concepts/g2.js?v=20261206a";
import { PACKS as C4G3 } from "../course4-concepts/g3.js?v=20261207a";   // 4과정(N20·N21) — 같은 꾸러미 꼴
import { PACKS as C4G4 } from "../course4-concepts/g4.js?v=20261207a";
import { PACKS as C4A1 } from "../course4-concepts/a1.js?v=20261207a";
import { PACKS as C4A2 } from "../course4-concepts/a2.js?v=20261207c";
import { PACKS as C4A3 } from "../course4-concepts/a3.js?v=20261207f";
export const PACK_BOOKS = Object.freeze({ "course-02-g1": G1, "course-02-g2": G2, "course-02-g3": G3, "course-02-g4": G4, "course-02-g5": G5, "course-02-a1": A1, "course-02-a2": A2, "course-02-a3": A3, "course-02-a4": A4, "course-02-a5": A5, "course-03-g1": C3G1, "course-03-g2": C3G2, "course-03-g3": C3G3, "course-03-g4": C3G4, "course-03-a1": C3A1, "course-03-a2": C3A2, "course-03-a3": C3A3, "course-03-a4": C3A4, "course-04-g1": C4G1, "course-04-g2": C4G2, "course-04-g3": C4G3, "course-04-g4": C4G4, "course-04-a1": C4A1, "course-04-a2": C4A2, "course-04-a3": C4A3 });
export const packsFor = (bookId, unitIndex, part) => PACK_BOOKS[bookId]?.[`${unitIndex}/${part}`] || [];
