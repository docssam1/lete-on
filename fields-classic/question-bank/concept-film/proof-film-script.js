// 그림 논증 영상(proof-film)의 시간표와 대사 — 그림 없는 순수 자료라 브라우저(proof-film.js)와
// 목소리 목록 만들기(tools/concept-film/export-voice.mjs)가 함께 쓴다.
// 논증 자체(그림·장면·주장·이유)는 course2-proofs/<권>.js 그대로 쓴다 — 영상은 그 위에 시간표·카드·목소리만 얹는다.
import { PROOF_META } from "./proof-meta.js?v=20261202c";

import { symSpoken, sayOld } from "../geo-notation.js?v=20261208z";
export const PROOF_BOOKS = { g1: "돌리기와 뒤집기", g2: "도형분할과 넓이", g3: "정육면체와 각·넓이", g4: "도형의 복원과 측정", g5: "도형의 넓이와 비", c3: "3과정 기하", a1: "양팔저울과 규칙찾기", a2: "복제수와 님게임", a3: "규칙성과 수열", a4: "마방진, 복면산과 비", a5: "소인수분해와 비", c3a: "3과정 대수", c4g: "4과정 기하", gp: "기본 도형" };
export const PROOF_TAGS = { g1: "20261207r", g2: "20261207r", g3: "20261207r", g4: "20261207r", g5: "20261207r", c3: "20261207r", a1: "20261207r", a2: "20261207r", a3: "20261207r", a4: "20261207r", a5: "20261207r", c3a: "20261207r", c4g: "20261207r", gp: "20261209b" };
// 따로 만든 3D 작도 영상이 있는 논증(그 영상으로 보낸다)
export const CUSTOM_FILMS = { "g4/construct-sss": "sss", "g4/construct-perpendicular-bisector": "pb", "g4/construct-angle-bisector": "ab" };

const val = (v, p) => (typeof v === "function" ? v(p) : v);

// 독쌤이 읽는 글: 기호·자모·단위를 말로(숫자는 목소리 생성기가 읽는다). 글이 바뀌면 녹음 파일 이름이 바뀐다.
const JAMO = { ㄱ: "기역", ㄴ: "니은", ㄷ: "디귿", ㄹ: "리을", ㅁ: "미음", ㅂ: "비읍", ㅅ: "시옷", ㅇ: "이응", ㅈ: "지읒", ㅊ: "치읓", ㅋ: "키읔", ㅌ: "티읕", ㅍ: "피읖", ㅎ: "히읗" };
const CIRCLED = "㉠㉡㉢㉣㉤㉥㉦㉧㉨㉩", CJ = "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊ";
const LATIN = { Z: "제트", A: "에이", B: "비", C: "씨", D: "디", E: "이", M: "엠", N: "엔", O: "오", P: "피", Q: "큐", X: "엑스", Y: "와이" };
export function toSpoken(text, keepNew = false) {
  let s = symSpoken(text); if (!keepNew) s = sayOld(s); s = s.replace(/ℓ/g, "엘");
  s = s.replace(/[『』「」]/g, "");
  s = s.replace(/[㉠-㉩]/g, (c) => CJ[CIRCLED.indexOf(c)]);
  s = s.replace(/[ㄱ-ㅎ]+/g, (m) => [...m].map((c) => JAMO[c] || c).join(""));
  s = s.replace(/(\d)\.(\d)/g, "$1 점 $2");
  s = s.replace(/(\d)\s*:\s*(\d)/g, "$1 대 $2").replace(/(\S)\s+:\s+(\S)/g, "$1 대 $2").replace(/:/g, ",");
  s = s.replace(/\(●\)/g, "").replace(/●/g, "동그라미").replace(/,\s*…/g, " 이렇게").replace(/…/g, "");
  s = s.replace(/㎠/g, " 제곱센티미터").replace(/cm/g, " 센티미터");
  s = s.replace(/\s*\+\s*/g, " 더하기 ").replace(/\s*[−–]\s*/g, " 빼기 ").replace(/(\d)\s*-\s*(\d)/g, "$1 빼기 $2");
  s = s.replace(/°/g, " 도").replace(/÷/g, " 나누기 ").replace(/×/g, " 곱하기 ").replace(/∥/g, " 평행 ").replace(/∽/g, " 닮음 ").replace(/∠/g, "각 ");
  s = s.replace(/(?<![A-Za-z])([A-Z]{1,3})(?![A-Za-z])/g, (m) => [...m].map((c) => LATIN[c] || c).join(""));
  // 「=」: 마디(쉼표 · 「…이니/…으면」 뒤)마다 첫 번째는 앞말 받침에 따라 「은/는」(숫자는 읽는 소리 끝: 1·3·6·7·8·0은 받침),
  // 그 마디에 이미 「…은/는」 주어가 있거나 두 번째부터는 「, 곧」 — 「둘레는 … 곱하기 2는 …」이 되지 않게. 꾸미는 말(같은·작은 …)은 주어가 아니다
  const BOUND = /(,|(?:으니|이니|니까|으면|이면|하면|라서|이라)\s)/g;
  const TOPIC = /(?<!에서)(?<!같|작|많|높|낮|짧|넓|좁|좋|붙|놓|남|깊|얇|늘|줄)[은는]\s/;
  s = s.split(/(?<=[.!?])\s+/).map((sen) => {
    let out = "", from = 0, clause = 0, count = 0;
    const re = /([^\s=])(\s*\)?)\s*=\s*/g;
    let m;
    while ((m = re.exec(sen))) {
      // 마지막 마디 경계 뒤부터가 지금 마디
      let b, last = -1; BOUND.lastIndex = 0;
      while ((b = BOUND.exec(sen)) && b.index < m.index) last = b.index + b[0].length;
      if (last > clause) { clause = last; count = 0; }
      const c = m[1], close = m[2].trim(), part = sen.slice(clause, m.index + 1);
      count += 1;
      const k = c.charCodeAt(0), bat = k >= 0xac00 && k <= 0xd7a3 ? (k - 0xac00) % 28 > 0 : /[013678]/.test(c);
      const word = count > 1 || TOPIC.test(part + " ") && !/^\s*$/.test(part) && TOPIC.test(part.replace(/\S+$/, "")) ? ", 곧 " : `${close ? " " : ""}${bat ? "은" : "는"} `;
      out += sen.slice(from, m.index) + c + close + word;
      from = m.index + m[0].length;
    }
    return out + sen.slice(from);
  }).join(" ");
  s = s.replace(/·/g, ", ").replace(/\s+/g, " ").replace(/\s+([,.?!])/g, "$1").trim();
  return s;
}

// 시간표: 처음(제목) → (수학사) → 장면마다(그림이 그 장면만큼 그려지고 주장·이유가 쌓임) → (꿀팁) → (다른 모양으로) → 정리
export function buildProofFilm(book, proof) {
  const key = `${book}/${proof.id}`, meta = PROOF_META[key] || {};
  const p = proof.params(0), id = (x) => `fcf-${book}-${proof.id}-${x}`;
  const segs = [];
  let t = 0;
  const push = (kind, len, extra) => { segs.push({ kind, t0: t, t1: t + len, ...extra }); t += len; };
  // 「…일까」「…더하면」은 물음으로, 「…따지기」 같은 이름은 그대로 부른다
  const ask = /[까면]$/.test(proof.title);
  // 지오메트리 Plus(gp)는 「그림으로 확인해요」(원장 2026-12-08 「그림으로 따져봐요 아니고 그림으로 확인해요」)
  const tail = book === "gp" ? "그림으로 확인해요." : "그림으로 따져 봐요.";
  push("intro", 5.2, { sub: ask ? `{h:${proof.title}?} ${tail}` : `오늘은 {h:${proof.title}}. ${tail}`, say: ask ? `${proof.title}? ${tail}` : `오늘은 ${proof.title}. ${tail}` });
  if (meta.history) push("history", 9.0, { sub: meta.history.body, say: meta.history.body, card: meta.history });
  proof.scenes.forEach((sc, i) => {
    // 판서 화면의 단추 안내(「…」를 눌러 보세요)는 영상에 단추가 없으니 뺀다 — 영상은 「다른 모양으로」를 저절로 보여 준다
    const anim = Math.max(1.6, (sc.ms || 2200) / 1000 * 1.5), say = String(val(sc.say, p)).split(/(?<=[.!?])\s+/).filter((x) => !/눌러/.test(x)).join(" ");
    push("scene", Math.max(4.2, anim + 2.4), { i, anim, sub: say, say, line: val(sc.line, p) || "", why: val(sc.why, p) || "" });
  });
  if (meta.tip) push("tip", 7.0, { sub: meta.tip, say: meta.tip, tip: meta.tip });
  if (proof.vary) push("vary", 9.0, { sub: "모양이 달라져도 {h:같은 이유}이 통하는지 볼까요?", say: "모양이 달라져도 같은 이유가 통하는지 볼까요?", label: proof.vary });
  push("outro", 8.0, { sub: "오늘 {h:따져 본 것}을 차례로 다시 읽어 봐요.", say: "오늘 따져 본 것을 차례로 다시 읽어 봐요." });
  const keyOf = (s) => (s.kind === "scene" ? `s${String(s.i + 1).padStart(2, "0")}` : s.kind[0]);
  const cues = segs.map((s) => ({ id: id(keyOf(s)), t0: s.t0 + 0.3, t1: s.t1 - 0.1, sub: s.sub, say: toSpoken(s.say, book === "gp") }));
  return { key, meta, segs, cues, duration: t + 0.5, lines: proof.scenes.map((sc) => ({ line: val(sc.line, p) || "", why: val(sc.why, p) || "" })).filter((x) => x.line) };
}
