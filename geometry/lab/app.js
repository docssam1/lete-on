import { ACTIVITIES as DICE_ACTIVITIES } from "../worksheet/dice-roll/workbook-core.js?v=dice-sheet-9";

// GFIELD 지오메트리 랩 — 기하 학습지를 한 곳에서 고르고 만드는 문제은행.
//
// 이 파일에는 단계 목록도 쌓기나무 유형 목록도 들어 있지 않다. 둘 다 학습지
// 엔진(../worksheet/generators.js)이 유일한 원본이고, 이 페이지는 window.GW_GEN에
// 실린 LEVELS / TYPES를 그대로 읽어 그린다. 여기에 상수로 베껴 두면 엔진이
// 유형을 하나 늘리거나 어떤 단계를 열어 준 날 이 랜딩만 옛 목록을 보여 주고,
// "만들기" 버튼은 그 단계가 지원하지 않는 유형을 넘기게 된다.
//
// 생성형 쌓기나무 미리보기는 GW_CARD를 쓰고, 독립 학습지는 해당 학습지 엔진의
// 첫 문항을 그대로 불러온다 — "보고 고른 것"과 "받은 것"이 같아야 한다.
(function () {
  "use strict";

  const GEN = window.GW_GEN;
  const CARD = window.GW_CARD;
  const WORKSHEET_URL = "../worksheet/index.html";
  const BOOK_URL = "../cube-town/print.html";
  const FOLD_URL = "../worksheet/paper-fold/";
  const DICE_WORKSHEET_URL = "../worksheet/dice-roll/";
  const STUDIO_COUNTS = [5, 10, 15, 20];
  const DICE_LEVELS = [
    { value: 2, label: "2 · 짧은 경로" },
    { value: 3, label: "3 · 꺾인 경로" },
    { value: 4, label: "4 · 긴 경로" },
    { value: 5, label: "5 · 종합 추리" }
  ];
  const DICE_TYPE_DETAILS = {
    sequence: { code: "DR-B", note: "굴릴 때마다 바닥에 닿는 눈을 순서대로 기록" },
    target: { code: "DR-T", note: "목표 칸에서 바닥에 닿는 눈 하나 구하기" },
    sum: { code: "DR-S", note: "표시한 칸의 밑면 눈을 찾아 모두 더하기" },
    paired: { code: "DR-P", note: "두 경로의 마지막 밑면 관계로 빈 눈 찾기" },
    visible: { code: "DR-5", note: "다섯 면 그림에 눈을 옮겨 마지막 주사위 완성" }
  };

  // 문항 수 선택지는 학습지 생성기의 문항 수 select와 같은 값만 쓴다 — 거기
  // 없는 값을 넘기면 생성기가 무시하고 기본값으로 되돌아간다.
  const COUNTS = [6, 9, 12, 15, 20];
  // 고정 문제 학습지는 인쇄 엔진이 다르고 문제 수 선택지도 다르다(print.html의
  // select). 랩에서 9문항을 고르고 인쇄물이 10문제로 나오는 일이 없도록, 그쪽을
  // 고르면 문항 수 줄도 저쪽 선택지로 바꿔 보여 준다.
  const BOOK_COUNTS = [5, 10, 20];
  // 색종이 접기 학습지의 문항 수 선택지(paper-fold/index.html의 #count).
  const FOLD_COUNTS = [10, 20];

  // ---------------------------------------------------------------------
  // 영역 — 학습지 엔진의 내부 구조가 아니라 학생이 연습할 수학 행동으로 묶는다.
  // 각 독립 학습지는 검증된 자기 문제 풀과 인쇄 엔진을 그대로 사용한다.
  // ---------------------------------------------------------------------
  const DOMAIN_CUBE = "cube";
  const DOMAIN_PLANE = "plane";
  const DOMAIN_MOVE = "move";
  const DOMAIN_OBSERVE = "observe";
  const DOMAIN_SOLID = "solid";
  const DOMAIN_FOLD = "fold";
  const cubeOnly = new URLSearchParams(location.search).get("scope") === DOMAIN_CUBE;

  const DOMAINS = [
    { code: DOMAIN_CUBE, label: "쌓기나무", note: "입체를 보고 세고, 옮겨 그리고, 규칙을 찾는 유형." },
    { code: DOMAIN_PLANE, label: "평면도형", note: "점·선·각·사각형·원과 둘레·넓이를 단계별로 탐구하는 영역." },
    { code: DOMAIN_MOVE, label: "이동·대칭", note: "도형을 옮기고 돌리고 뒤집으며 같은 모양과 대칭을 살펴보는 영역." },
    { code: DOMAIN_OBSERVE, label: "도형 찾기·길 잇기", note: "숨은 도형을 빠짐없이 찾고 조건에 맞는 길을 이어 보는 영역." },
    { code: DOMAIN_SOLID, label: "입체·전개도", note: "주사위를 굴리고 전개도를 접은 뒤 보이는 면과 방향을 추론하는 영역." },
    { code: DOMAIN_FOLD, label: "색종이 접기", note: "접고 자르고 뚫은 다음, 펼친 모양을 머릿속으로 그려 보는 유형." }
  ];

  // 독립 문제은행. url은 실제 학습지 생성기의 공개 입구이고 count=true인 항목은
  // 이 화면에서 고른 1~20문항 수를 그대로 넘긴다. count=false인 활동지는 한 장의
  // 문항 밀도가 고정되어 있어 다음 화면에서 유형만 바꾼다.
  const STUDIOS = [
    { code: "GB", domain: DOMAIN_PLANE, label: "점판 도형", note: "점판에서 선분과 여러 도형을 그리고 나누기", levels: ["L1", "L2", "L3", "L4", "L5"], url: "../worksheet/geoboard/", count: true, params: { level: "all", cover: "1" } },
    { code: "AN", domain: DOMAIN_PLANE, label: "각도 탐구", note: "각을 어림하고 직각·다각형의 각을 탐구하기", levels: ["L3", "L4", "L5"], url: "../worksheet/angle-studio/", count: true, params: { domain: "all" } },
    { code: "QU", domain: DOMAIN_PLANE, label: "사각형 탐구", note: "평행·수직과 사각형의 성질을 구분하기", levels: ["L3", "L4", "L5"], url: "../worksheet/quadrilateral/", count: true, params: { domain: "all", lang: "ko", cover: "1" } },
    { code: "CI", domain: DOMAIN_PLANE, label: "원 탐구", note: "중심·반지름·지름과 컴퍼스 작도 익히기", levels: ["L3", "L4", "L5"], url: "../worksheet/circle-studio/", count: true, params: { domain: "all", lang: "ko", cover: "1" } },
    { code: "PE", domain: DOMAIN_PLANE, label: "둘레 탐구", note: "곧은 변과 격자 도형의 둘레를 여러 방법으로 구하기", levels: ["L4", "L5"], url: "../worksheet/perimeter/", count: true, params: { domain: "all", lang: "ko", cover: "1" } },
    { code: "AR", domain: DOMAIN_PLANE, label: "단위 넓이", note: "단위 정사각형으로 넓이를 재고 비교하기", levels: ["L3", "L4", "L5"], url: "../worksheet/unit-area/", count: true, params: { domain: "all", lang: "ko", cover: "1" } },
    { code: "TR", domain: DOMAIN_MOVE, label: "도형의 변화", note: "옮기기·돌리기·뒤집기와 절반·두 배 크기", levels: ["L2", "L3", "L4", "L5"], url: "../worksheet/shape-transform/", count: true, params: { level: "all", cover: "1" } },
    { code: "MI", domain: DOMAIN_MOVE, label: "거울대칭", note: "거울선에서 같은 줄과 같은 거리를 찾아 그리기", levels: ["L1", "L2", "L3", "L4", "L5"], url: "../worksheet/mirror-manor/", count: true, params: { level: "all", cover: "1" } },
    { code: "HS", domain: DOMAIN_OBSERVE, label: "숨은 도형", note: "크기와 방향이 다른 도형을 빠짐없이 세기", levels: ["L1", "L2", "L3", "L4", "L5"], url: "../worksheet/hidden-shape/", count: false },
    { code: "PW", domain: DOMAIN_OBSERVE, label: "길 잇기", note: "타일의 길을 연결하고 가장 가까운 경로 찾기", levels: ["L1", "L2", "L3", "L4", "L5"], url: "../worksheet/path-walk/", count: false },
    { code: "NE", domain: DOMAIN_SOLID, label: "전개도 전망대", note: "전개도를 접어 마주 보는 면과 보이는 방향 찾기", levels: ["L3", "L4", "L5"], url: "../worksheet/net-observatory/", count: false }
  ];

  // 고정 문제 학습지 — 랩이 문제를 만들지 않고, 손으로 고른 문제 풀을 그대로
  // 인쇄 엔진(print.html)에 넘기는 유형이다. levels는 "이 학습지가 맞는 단계"고
  // 랩의 단계 배지가 그대로 읽는다.
  //
  // WHY 레벨은 항상 전체 혼합: 랩의 단계(L0..L8)와 문제 풀의 레벨(1..5)은 서로
  // 다른 축이라 1:1로 맞물리지 않는다. 억지로 매핑하면 "키즈 = 레벨 2" 같은
  // 근거 없는 규칙이 하나 더 생기므로, 랩은 그 풀 전체를 섞어 넘기고 레벨을
  // 좁히고 싶은 사람은 print.html의 레벨 select에서 고르게 한다.
  //
  // CB(똑같이 쌓기)만 games를 갖는 이유: 원목 관찰과 컬러 색칠은 같은 공부의
  // 두 표현이라 카드를 둘로 나누면 사람이 같은 것을 두 번 고르게 된다. 카드는
  // 하나로 두고, 난이도가 곧 표현 방식을 정한다 — 하 원목만 · 중 섞기 · 상 컬러.
  const BOOKS = [
    {
      code: "CB",
      label: "똑같이 쌓기",
      levels: ["L0", "L1"],
      games: { 1: "copy-wood", 2: "copy-mixed", 3: "copy-color" },
      gameNote: { 1: "원목 관찰만", 2: "원목 + 컬러 섞기", 3: "컬러 색칠만" }
    },
    ...(cubeOnly ? [{
      code: "CH", game: "count-heights", label: "쌓기나무 개수 세기 · 게임 문제",
      levels: GEN.typeInfo("IC").levels
    }] : []),
    { code: "TV", game: "three-views", label: "여러 방향에서 본 모양", levels: ["L2", "L3"] }
  ];

  // 색종이 접기 유형 — ../worksheet/paper-fold/ 의 유형 select(#mode)와 같은
  // 값·같은 이름을 쓴다. 그 페이지가 ?mode= 로 받아 그대로 켜 주므로, 랩에서
  // 고른 유형이 저쪽 화면에서도 켜진 채로 열린다.
  //
  // 게임 연계 단계(game-l*, turn-l*)는 카탈로그에 올리지 않는다 — 게임의 문항을
  // 그대로 옮긴 것이라 "무엇을 연습할지"를 고르는 이 목록에서는 같은 공부가
  // 열 줄 넘게 늘어서 보일 뿐이다. 저쪽 페이지에 그대로 남아 있으니 필요하면
  // 거기서 고르면 된다.
  const FOLDS = [
    { code: "hole2", label: "구멍 개수 (반으로 접기)", levels: ["L2", "L3"] },
    { code: "hole3d", label: "구멍 개수 (대각선 접기)", levels: ["L3", "L4"] },
    { code: "pieces", label: "접고 자른 조각 개수", levels: ["L2", "L3", "L4"] },
    { code: "unfoldshape", label: "접어 자르고 펼친 모양 그리기", levels: ["L2", "L3", "L4"] },
    { code: "punch", label: "반원·원 펀치 모양별 개수", levels: ["L3", "L4"] },
    { code: "numsum", label: "남은 수들의 합", levels: ["L3", "L4"] },
    { code: "numcut", label: "잘려나간 수들의 합", levels: ["L3", "L4"] },
    { code: "numdiag", label: "대각선 한 번 접기 (실전)", levels: ["L4"] },
    { code: "numinv", label: "목표 합이 되게 색칠하기", levels: ["L4"] },
    { code: "foldtop", label: "여러 번 접기 — 가장 위의 수", levels: ["L3", "L4"] },
    { code: "stackfind", label: "겹친 색종이 — 가장 밑·위 찾기", levels: ["L2", "L3"] },
    { code: "stackorder", label: "겹친 색종이 — 위에서부터 순서대로", levels: ["L3", "L4"] }
  ];

  // 색종이 학습지의 난이도는 하/중/상 세 글자를 그대로 쓴다(저쪽 라디오 값).
  const FOLD_DIFFICULTY = { 1: "easy", 2: "mid", 3: "hard" };

  const state = {
    domain: DOMAIN_CUBE,
    level: GEN.DEFAULT_LEVEL,
    intensity: GEN.DEFAULT_INTENSITY,
    types: [],
    count: 9,
    // 고정 문제·색종이 학습지는 생성형 유형과 동시에 담을 수 없다 — 인쇄 엔진
    // 자체가 다르고, 한 권 안에 두 엔진의 페이지를 섞으면 문항 번호가 두 번
    // 1부터 시작한다.
    book: null,
    bookCount: 10,
    fold: null,
    foldCount: 20,
    studioByDomain: {},
    studioCount: 20,
    // 쌓기나무 유형 그리드 안의 3단 분류(대영역 → 소영역) — GEN.domains()/
    // areasOf()가 유일한 원본이다. null이면 ensureCubeTaxonomy가 화면을
    // 그리기 직전에 첫 대영역·첫 소영역으로 채운다. 이 페이지의 최상위
    // "영역" 탭(state.domain, DOMAIN_CUBE 등 — 학습지 엔진을 고르는 축)과는
    // 완전히 다른 축이라 이름을 cubeDomain/cubeArea로 분리해 헷갈리지 않게
    // 한다.
    cubeDomain: null,
    cubeArea: null,
    diceActivities: [],
    diceLevel: 3,
    levelNote: "",
    // 단계가 달라져 현재 학습지에서 제외되는 선택을 알리는 안내 한 줄. 선택
    // 자체는 지우지 않고 유형 줄의 기존 안내 자리(#typeNote)를 재활용한다.
    typeAutoNote: "",
    // 미리보기는 학습지 쪽과 마찬가지로 자기 시드를 따로 쓴다 — "새 문제"를
    // 눌러도 아래의 선택은 그대로 있어야 한다.
    previewType: null,
    previewStudio: null,
    previewDiceActivity: null,
    previewFold: null,
    previewSeed: freshSeed(),
    previewAnswer: false
  };

  // 유형 카드의 작은 그림은 난이도나 단계를 다시 눌렀을 때마다 흔들리지 않게
  // 별도 고정 시드로 만든다. 같은 문제 생성기와 같은 그림 렌더러를 쓰되, 카드
  // 목록을 다시 그릴 때 불필요하게 19문항을 재계산하지 않도록 결과를 보관한다.
  const cubeTypePreviewCache = new Map();

  function freshSeed() {
    const t = Date.now() % 2147483647;
    const j = Math.floor((typeof performance !== "undefined" ? performance.now() : 0) * 1000) % 97;
    return (t + j) >>> 0 || 1;
  }

  function $(id) { return document.getElementById(id); }

  function supportsLevel(code) {
    return GEN.typeSupportsLevel(code, state.level);
  }

  function nearestTypeLevel(type) {
    if (state.level === GEN.ALL_LEVEL || type.levels.indexOf(state.level) !== -1) return state.level;
    const parsed = parseInt(String(state.level).replace(/^L/i, ""), 10);
    const wanted = Number.isFinite(parsed) ? parsed : parseInt(String(GEN.DEFAULT_LEVEL).slice(1), 10);
    return type.levels.reduce((best, level) => {
      const distance = Math.abs(parseInt(level.slice(1), 10) - wanted);
      const bestDistance = Math.abs(parseInt(best.slice(1), 10) - wanted);
      return distance < bestDistance ? level : best;
    }, type.levels[0]);
  }

  function cubeTypePreview(type) {
    const level = nearestTypeLevel(type);
    const key = [type.code, level, state.intensity].join(":");
    if (cubeTypePreviewCache.has(key)) return cubeTypePreviewCache.get(key);
    let preview = null;
    try {
      const rng = GEN.createRng("GWT:" + key);
      const problem = GEN.make(type.code, rng, level, state.intensity);
      preview = {
        html: CARD.renderFigures(problem),
        type: problem.type,
        level: problem.level,
        kind: problem.figures && problem.figures.kind,
        questionId: problem.identity && problem.identity.questionId
      };
    } catch (error) {
      preview = null;
    }
    cubeTypePreviewCache.set(key, preview);
    return preview;
  }

  function bookInfo(code) {
    return BOOKS.filter((b) => b.code === code)[0] || null;
  }

  function foldInfo(code) {
    return FOLDS.filter((f) => f.code === code)[0] || null;
  }

  function studioInfo(code) {
    return STUDIOS.filter((studio) => studio.code === code)[0] || null;
  }

  function selectedStudio() {
    return state.studioByDomain[state.domain] || null;
  }

  function studioChoices(domain) {
    return STUDIOS.filter((studio) => studio.domain === (domain || state.domain));
  }

  function ensureStudioPreview() {
    const choices = studioChoices();
    if (!choices.length) {
      state.previewStudio = null;
      return null;
    }
    if (!choices.some((studio) => studio.code === state.previewStudio)) {
      state.previewStudio = selectedStudio() || choices[0].code;
    }
    return studioInfo(state.previewStudio);
  }

  function ensureDicePreview() {
    const selected = state.diceActivities;
    if (selected.length && !selected.includes(state.previewDiceActivity)) {
      state.previewDiceActivity = selected[0];
    }
    if (!state.previewDiceActivity && DICE_ACTIVITIES.length) {
      state.previewDiceActivity = DICE_ACTIVITIES[0].id;
    }
    return DICE_ACTIVITIES.filter((activity) => activity.id === state.previewDiceActivity)[0] || null;
  }

  function ensureFoldPreview() {
    const choices = foldsForLevel(state.level);
    if (!choices.length) {
      state.previewFold = null;
      return null;
    }
    if (!choices.some((fold) => fold.code === state.previewFold)) {
      const selected = state.fold ? foldInfo(state.fold) : null;
      state.previewFold = selected && entrySupportsLevel(selected, state.level)
        ? selected.code
        : choices[0].code;
    }
    return foldInfo(state.previewFold);
  }

  function selectedDiceActivities() {
    return DICE_ACTIVITIES.filter((activity) => state.diceActivities.includes(activity.id));
  }

  // "전체"에서는 고정 문제 학습지를 계속 켜 둔다 — 어차피 그 풀의 전체 레벨을
  // 섞어 넘기므로(BOOKS 위 설명 참고), 학습지 쪽 단계가 "전체"로 바뀌었다고
  // 이것만 흐려질 이유가 없다. 색종이도 같은 규칙이다.
  function entrySupportsLevel(entry, level) {
    if (level === GEN.ALL_LEVEL) return true;
    return entry.levels.indexOf(level) !== -1;
  }

  function booksForLevel(level) {
    return BOOKS.filter((b) => entrySupportsLevel(b, level));
  }

  function foldsForLevel(level) {
    return FOLDS.filter((f) => entrySupportsLevel(f, level));
  }

  // 랩에서 "제공 중"인 단계는 생성형 학습지를 만들 수 있는 단계 ∪ 고정 문제
  // 학습지가 있는 단계 ∪ 색종이 유형이 있는 단계다. 킨더·키즈는 생성기가 아직
  // 문제를 만들지 못하지만 고정 문제 학습지가 있으므로 더 이상 준비 중이
  // 아니다 — generators.js의 LEVELS.available은 생성기 자신의 사정이라 그대로
  // 두고, 카탈로그를 합쳐 보는 판단은 입구인 여기서 한다.
  function levelOffered(code) {
    const info = GEN.levelInfo(code);
    if (state.domain === DOMAIN_FOLD) return Boolean(foldsForLevel(code).length);
    if (state.domain === DOMAIN_CUBE) {
      return Boolean((info && info.available) || booksForLevel(code).length);
    }
    return true;
  }

  function nearestOfferedLevel(level) {
    const want = GEN.levelNum(level);
    const pool = GEN.LEVELS.filter((l) => levelOffered(l.code));
    if (!pool.length) return GEN.DEFAULT_LEVEL;
    let best = pool[0];
    pool.forEach((l) => {
      if (Math.abs(GEN.levelNum(l.code) - want) < Math.abs(GEN.levelNum(best.code) - want)) best = l;
    });
    return best.code;
  }

  function levelName(code) {
    const info = GEN.levelInfo(code);
    return info ? info.name : code;
  }

  function levelRange(levels) {
    return levels.map(levelName).join(" · ");
  }

  function levelSpan(levels) {
    if (!levels.length) return "";
    if (levels.length === 1) return levelName(levels[0]);
    return levelName(levels[0]) + "~" + levelName(levels[levels.length - 1]);
  }

  function typeLabel(code) {
    const info = GEN.typeInfo(code);
    return info ? info.label : code;
  }

  // 단계가 달라져도 사용자가 골라 둔 유형은 지우지 않는다. 현재 단계에서 쓸 수
  // 없는 항목은 카드에 그대로 남기고 안내만 보여 주어, 되돌아왔을 때 선택이
  // 복구되게 한다.
  function pruneTypes() {
    if (state.level === GEN.ALL_LEVEL) {
      state.typeAutoNote = "";
      return;
    }
    const excluded = state.types.filter((code) => !supportsLevel(code));
    state.typeAutoNote = excluded.length
      ? "선택은 유지했어요. 현재 단계에서 맞지 않는 " + excluded.length + "개 유형은 이번 학습지에서 제외돼요."
      : "";
  }

  // 준비 중 단계를 고르면 가장 가까운 제공 단계로 옮기고 왜 옮겼는지 남긴다
  // (학습지 생성기의 나이 선택과 같은 규칙).
  function setLevel(level) {
    state.typeAutoNote = "";
    const wanted = GEN.normalizeLevel(level);
    const info = GEN.levelInfo(wanted);
    if (levelOffered(wanted)) {
      state.level = wanted;
      state.levelNote = "";
    } else {
      state.level = nearestOfferedLevel(wanted);
      const target = GEN.levelInfo(state.level);
      state.levelNote = (info ? info.name : wanted) + " 단계는 아직 준비 중이라 가장 가까운 " +
        (target ? target.name + " · " + target.age : state.level) + " 단계로 맞췄어요.";
    }
    pruneTypes();
  }

  function setDomain(domain) {
    state.typeAutoNote = "";
    state.domain = domain;
    if (domain === DOMAIN_CUBE) pruneTypes();
  }

  // ---------------------------------------------------------------------
  // 렌더
  // ---------------------------------------------------------------------
  function stageBadge(levelInfo, container) {
    const offered = levelOffered(levelInfo.code);
    const el = document.createElement(offered ? "button" : "span");
    if (offered) el.type = "button";
    el.className = "stage-badge" +
      (offered ? "" : " is-soon") +
      (levelInfo.code === state.level ? " is-active" : "");
    el.dataset.level = levelInfo.code;
    el.innerHTML = "<b></b><small></small>";
    el.querySelector("b").textContent = levelInfo.name;
    el.querySelector("small").textContent = offered ? levelInfo.age : "준비 중";
    if (!offered) {
      el.title = levelInfo.name + " 단계는 준비 중이에요";
      el.setAttribute("aria-disabled", "true");
    } else {
      el.setAttribute("aria-pressed", String(levelInfo.code === state.level));
    }
    container.appendChild(el);
    return el;
  }

  function renderLevels() {
    const row = $("builderLevels");
    row.replaceChildren();
    // "전체" 배지는 커리큘럼 아홉 단계 목록(GEN.LEVELS)에 없다 — 그 아홉을
    // 섞으라는 지시일 뿐 학년 하나가 아니기 때문(generators.js ALL_LEVEL
    // 주석 참고). 그래서 줄 맨 앞에 따로 붙인다.
    //
    // WHY 배지가 한 곳뿐인가: 예전에는 페이지 맨 위에도 같은 아홉 단계 띠가
    // 따로 있었다. "학습지 만들기" 안의 것과 내용이 완전히 같아 위아래로 두 번
    // 고르는 것처럼 보였으므로, 위쪽 독립 섹션은 지우고 이 줄 하나만 남겼다
    // (안내 문구는 위 field-note.stage-static-note로 옮겨 붙였다, index.html
    // 참고).
    const allInfo = GEN.levelInfo(GEN.ALL_LEVEL);
    [allInfo].concat(GEN.LEVELS).forEach((info) => {
      const offered = levelOffered(info.code);
      const rowEl = stageBadge(info, row);
      if (offered) {
        rowEl.addEventListener("click", () => { setLevel(info.code); renderAll(); });
      }
    });
    const note = $("levelNote");
    note.textContent = state.levelNote;
    note.hidden = !state.levelNote;
    note.classList.toggle("is-warn", Boolean(state.levelNote));
  }

  // 버튼 표기는 "하/중/상"이 주고 점(●○○ 등)은 보조 — 내부 강도(intensity)
  // 값 1/2/3과 딥링크 파라미터는 그대로다.
  function renderIntensity() {
    const row = $("intensityRow");
    row.replaceChildren();
    GEN.INTENSITY_WORDS.forEach((word, index) => {
      const value = index + 1;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "intensity-btn" + (value === state.intensity ? " is-active" : "");
      button.dataset.intensity = String(value);
      button.innerHTML = word + ' <span class="intensity-mark">' + GEN.INTENSITY_MARKS[index] + "</span>";
      button.setAttribute("aria-label", "난이도 " + word);
      button.setAttribute("aria-pressed", String(value === state.intensity));
      button.addEventListener("click", () => {
        state.intensity = value;
        state.previewSeed = freshSeed();
        renderAll();
      });
      row.appendChild(button);
    });
  }

  // 영역 탭은 수학 행동을 먼저 고르게 하고, 그 아래에 해당 학습지만 보여 준다.
  function renderDomains() {
    if (cubeOnly) return;
    const row = $("domainRow");
    if (!row) return;
    row.replaceChildren();
    DOMAINS.forEach((domain) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "domain-btn" + (domain.code === state.domain ? " is-active" : "");
      button.dataset.domain = domain.code;
      button.textContent = domain.label;
      button.setAttribute("aria-pressed", String(domain.code === state.domain));
      button.addEventListener("click", () => {
        setDomain(domain.code);
        state.previewSeed = freshSeed();
        renderAll();
      });
      row.appendChild(button);
    });
    const note = $("domainNote");
    const current = DOMAINS.filter((d) => d.code === state.domain)[0];
    if (note && current) note.textContent = current.note;
  }

  function typeGroupHeading(grid, title, rule) {
    const heading = document.createElement("div");
    heading.className = "type-group-heading";
    heading.innerHTML = "<b></b><span></span>";
    heading.querySelector("b").textContent = title;
    heading.querySelector("span").textContent = rule;
    grid.appendChild(heading);
  }

  // 실제 checkbox/radio를 써서 "여러 개를 섞는 유형"과 "한 학습지를 여는 선택"을
  // 보이는 모양뿐 아니라 키보드·스크린리더에서도 서로 다르게 전달한다.
  function typeCard(opts) {
    const card = document.createElement("label");
    card.className = "type-card" +
      (opts.ok ? "" : " is-unavailable") +
      (opts.active ? " is-active" : "") +
      (opts.previewing ? " is-previewing" : "") +
      (opts.visual ? " has-visual" : "") +
      (opts.multiple ? " is-multiple" : " is-single");
    card.dataset.type = opts.code;
    card.dataset.available = String(Boolean(opts.ok));
    if (opts.book) card.dataset.book = opts.code;
    if (opts.fold) card.dataset.fold = opts.code;
    if (opts.studio) card.dataset.studio = opts.code;
    if (opts.diceActivity) card.dataset.diceActivity = opts.diceActivity;
    card.innerHTML = '<input class="type-input" />' +
      '<span class="type-choice" aria-hidden="true"></span>' +
      (opts.visual
        ? '<div class="type-visual" aria-hidden="true"><div class="type-visual-stage"><div class="ws-figures">' + opts.visual.html + "</div></div></div>"
        : "") +
      '<span class="type-copy"><span class="type-head"><span class="type-code"></span></span>' +
      '<span class="type-label"></span><span class="type-levels"></span></span>';
    const input = card.querySelector(".type-input");
    input.type = opts.multiple ? "checkbox" : "radio";
    input.name = opts.group || "worksheet-choice";
    input.value = opts.code;
    input.checked = Boolean(opts.active);
    input.disabled = !opts.ok;
    input.setAttribute("aria-label", opts.label);
    card.querySelector(".type-code").textContent = opts.code;
    card.querySelector(".type-label").textContent = opts.label;
    card.querySelector(".type-levels").textContent = opts.meta || levelRange(opts.levels);
    if (opts.visual) {
      card.dataset.previewType = opts.visual.type;
      card.dataset.previewLevel = opts.visual.level;
      card.dataset.previewKind = opts.visual.kind || "";
      if (opts.visual.questionId) card.dataset.previewQuestionId = opts.visual.questionId;
    }
    if (!opts.ok) card.title = "이 단계에서는 제공되지 않아요";
    input.addEventListener("change", opts.onChange);
    if (opts.ok && opts.onPreview) {
      card.addEventListener("mouseenter", opts.onPreview);
      card.addEventListener("focusin", opts.onPreview);
    }
    return card;
  }

  function showCubeTypePreview(code) {
    if (state.book || state.previewType === code) return;
    state.previewType = code;
    document.querySelectorAll(".type-card.has-visual").forEach((card) => {
      card.classList.toggle("is-previewing", card.dataset.type === code);
    });
    renderPreview();
    renderPreviewTabs();
  }

  // 쌓기나무 유형의 대영역·소영역 — GEN.domains()/GEN.areasOf()/GEN.typesOf()가
  // 유일한 원본이다. 여기에도 목록을 베껴 두면 generators.js가 대영역을 하나
  // 늘린 날 이 화면만 옛 분류를 보여 주게 된다.
  function ensureCubeTaxonomy() {
    const domains = GEN.domains();
    if (!domains.length) { state.cubeDomain = null; state.cubeArea = null; return; }
    if (!state.cubeDomain || domains.indexOf(state.cubeDomain) === -1) state.cubeDomain = domains[0];
    const areas = GEN.areasOf(state.cubeDomain);
    if (!state.cubeArea || areas.indexOf(state.cubeArea) === -1) state.cubeArea = areas[0] || null;
  }

  // 대영역 탭 — 대영역이 하나뿐이면(지금 쌓기나무 엔진은 대부분 "입체") 눌러도
  // 아무것도 바뀌지 않는 탭 하나만 떠 있는 화면이 되므로, 이때는 줄 자체를
  // 그리지 않는다. 대영역이 늘어나면 자동으로 탭이 나타난다.
  function renderTaxDomainRow(grid) {
    const domains = GEN.domains();
    if (domains.length < 2) return;
    const row = document.createElement("div");
    row.className = "tax-domain-row";
    row.setAttribute("role", "tablist");
    row.setAttribute("aria-label", "대영역");
    domains.forEach((domain) => {
      const codes = GEN.typesOf(domain);
      const offered = codes.filter(supportsLevel).length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tax-domain-btn" + (domain === state.cubeDomain ? " is-active" : "");
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(domain === state.cubeDomain));
      button.innerHTML = "<span></span><small></small>";
      button.querySelector("span").textContent = domain;
      button.querySelector("small").textContent = "이 단계 " + offered + "/" + codes.length;
      button.addEventListener("click", () => {
        if (state.cubeDomain === domain) return;
        state.cubeDomain = domain;
        state.cubeArea = null; // 새 대영역의 첫 소영역으로 다시 고른다.
        renderAll();
      });
      row.appendChild(button);
    });
    grid.appendChild(row);
  }

  // 소영역 줄 — 고른 대영역 안의 활동 묶음. 대영역과 같은 이유로 소영역이
  // 하나뿐이면 줄을 그리지 않는다.
  function renderTaxAreaRow(grid) {
    const areas = GEN.areasOf(state.cubeDomain);
    if (areas.length < 2) return;
    const row = document.createElement("div");
    row.className = "tax-area-row";
    row.setAttribute("role", "tablist");
    row.setAttribute("aria-label", "소영역");
    areas.forEach((area) => {
      const codes = GEN.typesOf(state.cubeDomain, area);
      const offered = codes.filter(supportsLevel).length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tax-area-btn" + (area === state.cubeArea ? " is-active" : "");
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(area === state.cubeArea));
      button.innerHTML = "<span></span><small></small>";
      button.querySelector("span").textContent = area;
      button.querySelector("small").textContent = offered + "/" + codes.length;
      button.addEventListener("click", () => {
        if (state.cubeArea === area) return;
        state.cubeArea = area;
        renderAll();
      });
      row.appendChild(button);
    });
    grid.appendChild(row);
  }

  function renderCubeTypes(grid) {
    if (!state.book) ensurePreviewType();
    ensureCubeTaxonomy();
    renderTaxDomainRow(grid);
    renderTaxAreaRow(grid);
    const previewAudit = {};
    // 지금 고른 대영역·소영역에 속한 세부유형만 카드로 그린다 — 다른
    // 소영역에서 이미 체크해 둔 유형은 화면에서만 잠깐 숨을 뿐 state.types에
    // 그대로 남아 있으므로(체크박스 상태가 아니라 배열 자체를 지우지 않는다),
    // 소영역을 오가도 선택이 사라지지 않는다.
    const areaCodes = state.cubeArea ? GEN.typesOf(state.cubeDomain, state.cubeArea) : [];
    const visibleTypes = areaCodes.map((code) => GEN.typeInfo(code)).filter(Boolean);
    typeGroupHeading(grid, "생성 유형", "여러 개 선택 가능");
    visibleTypes.forEach((type) => {
      const ok = supportsLevel(type.code);
      const visual = cubeTypePreview(type);
      if (visual) previewAudit[type.code] = {
        type: visual.type,
        level: visual.level,
        kind: visual.kind,
        questionId: visual.questionId || ""
      };
      grid.appendChild(typeCard({
        code: type.code,
        label: type.label,
        levels: type.levels,
        ok,
        active: state.types.indexOf(type.code) !== -1,
        previewing: state.previewType === type.code,
        visual,
        multiple: true,
        group: "cube-generated-types",
        onPreview() {
          showCubeTypePreview(type.code);
        },
        onChange(event) {
          if (state.book) state.book = null;
          const at = state.types.indexOf(type.code);
          if (event.currentTarget.checked && at === -1) state.types.push(type.code);
          if (!event.currentTarget.checked && at !== -1) state.types.splice(at, 1);
          state.previewType = type.code;
          state.previewSeed = freshSeed();
          pruneTypes();
          renderAll();
        }
      }));
    });
    window.__LABTYPEPREVIEWS = previewAudit;
    typeGroupHeading(grid, "준비된 학습지", "한 번에 하나 선택");
    BOOKS.forEach((book) => {
      const ok = entrySupportsLevel(book, state.level);
      grid.appendChild(typeCard({
        code: book.code,
        label: book.label,
        levels: book.levels,
        book: true,
        ok,
        active: state.book === book.code,
        multiple: false,
        group: "cube-book",
        onChange() {
          state.types = [];
          state.book = book.code;
          state.typeAutoNote = "";
          renderAll();
        }
      }));
    });
  }

  function renderFoldTypes(grid) {
    typeGroupHeading(grid, "접기 유형", "한 번에 하나 선택");
    const previewCode = ensureFoldPreview() ? state.previewFold : null;
    FOLDS.forEach((fold) => {
      const ok = entrySupportsLevel(fold, state.level);
      grid.appendChild(typeCard({
        code: fold.code,
        label: fold.label,
        levels: fold.levels,
        fold: true,
        ok,
        active: state.fold === fold.code,
        previewing: previewCode === fold.code,
        multiple: false,
        group: "fold-type",
        onPreview() {
          showFoldPreview(fold.code);
        },
        onChange() {
          state.fold = fold.code;
          state.previewFold = fold.code;
          renderAll();
        }
      }));
    });
  }

  function renderStudioTypes(grid) {
    typeGroupHeading(grid, "학습지 선택", "한 번에 하나씩 열기");
    const previewCode = ensureStudioPreview() ? state.previewStudio : null;
    STUDIOS.filter((studio) => studio.domain === state.domain).forEach((studio) => {
      grid.appendChild(typeCard({
        code: studio.code,
        label: studio.label,
        levels: studio.levels,
        meta: studio.note + " · 권장 " + levelSpan(studio.levels) + " · " + (studio.count ? "최대 20문항" : "한 장 활동지"),
        studio: true,
        ok: true,
        active: selectedStudio() === studio.code,
        previewing: previewCode === studio.code,
        multiple: false,
        group: "studio-" + state.domain,
        onPreview() {
          showStudioPreview(studio.code);
        },
        onChange() {
          state.studioByDomain[state.domain] = studio.code;
          state.previewStudio = studio.code;
          renderAll();
        }
      }));
    });
  }

  function renderDiceLevels() {
    const row = $("diceLevelRow");
    if (!row) return;
    row.replaceChildren();
    DICE_LEVELS.forEach((level) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "intensity-btn dice-level-btn" + (level.value === state.diceLevel ? " is-active" : "");
      button.dataset.diceLevel = String(level.value);
      button.textContent = level.label;
      button.setAttribute("aria-label", "주사위 난이도 " + level.label);
      button.setAttribute("aria-pressed", String(level.value === state.diceLevel));
      button.addEventListener("click", () => {
        state.diceLevel = level.value;
        renderAll();
      });
      row.appendChild(button);
    });
  }

  function renderSolidTypes(grid) {
    typeGroupHeading(grid, "주사위 굴리기", "세부유형 여러 개 선택 가능");
    const previewActivity = ensureDicePreview();
    DICE_ACTIVITIES.forEach((activity) => {
      const detail = DICE_TYPE_DETAILS[activity.id];
      grid.appendChild(typeCard({
        code: detail.code,
        label: activity.names.ko,
        meta: detail.note,
        diceActivity: activity.id,
        ok: true,
        active: state.diceActivities.includes(activity.id),
        previewing: previewActivity && previewActivity.id === activity.id,
        multiple: true,
        group: "dice-generated-types",
        onPreview() {
          showDicePreview(activity.id);
        },
        onChange(event) {
          state.studioByDomain[DOMAIN_SOLID] = null;
          state.previewDiceActivity = activity.id;
          const at = state.diceActivities.indexOf(activity.id);
          if (event.currentTarget.checked && at === -1) state.diceActivities.push(activity.id);
          if (!event.currentTarget.checked && at !== -1) state.diceActivities.splice(at, 1);
          renderAll();
        }
      }));
    });

    typeGroupHeading(grid, "전개도", "별도 활동지 한 장");
    const studio = studioInfo("NE");
    grid.appendChild(typeCard({
      code: studio.code,
      label: studio.label,
      meta: studio.note + " · 한 장 활동지",
      studio: true,
      ok: true,
      active: selectedStudio() === studio.code,
      previewing: state.previewStudio === studio.code,
      multiple: false,
      group: "solid-studio",
      onPreview() {
        showStudioPreview(studio.code);
      },
      onChange() {
        state.diceActivities = [];
        state.previewStudio = studio.code;
        state.studioByDomain[DOMAIN_SOLID] = studio.code;
        renderAll();
      }
    }));
  }

  function renderTypes() {
    const grid = $("typeGrid");
    grid.replaceChildren();
    grid.classList.toggle("is-cube-preview-grid", state.domain === DOMAIN_CUBE);
    window.__LABTYPEPREVIEWS = null;
    if (state.domain === DOMAIN_FOLD) renderFoldTypes(grid);
    else if (state.domain === DOMAIN_CUBE) renderCubeTypes(grid);
    else if (state.domain === DOMAIN_SOLID) renderSolidTypes(grid);
    else renderStudioTypes(grid);
    const note = $("typeNote");
    if (note) {
      const incompatibleBook = state.domain === DOMAIN_CUBE && state.book && !entrySupportsLevel(bookInfo(state.book), state.level);
      const incompatibleFold = state.domain === DOMAIN_FOLD && state.fold && !entrySupportsLevel(foldInfo(state.fold), state.level);
      if (incompatibleBook || incompatibleFold) {
        note.textContent = "선택은 유지했어요. 현재 단계에서 사용할 수 있는 유형을 골라 주세요.";
      } else if (state.typeAutoNote) {
        // 단계·영역을 바꿔 골라 둔 유형이 전부 잘려나간 경우의 안내가, 이 줄의
        // 다른 안내보다 우선한다 — 방금 화면이 왜 바뀌었는지가 지금 가장 궁금한
        // 정보이기 때문이다.
        note.textContent = state.typeAutoNote;
      } else if (state.domain === DOMAIN_FOLD) {
        note.textContent = "접기 유형은 한 번에 하나씩 만들어요.";
      } else if (state.domain === DOMAIN_SOLID) {
        note.textContent = state.diceActivities.length
          ? "체크한 주사위 세부유형이 한 학습지에 고르게 섞여 나와요."
          : selectedStudio()
            ? "전개도는 주사위 생성기와 분리된 한 장 활동지로 열려요."
            : "주사위 세부유형은 여러 개 선택할 수 있고, 전개도는 별도로 열어요.";
      } else if (state.domain !== DOMAIN_CUBE) {
        note.textContent = "서로 다른 인쇄 엔진이므로 한 번에 한 학습지를 엽니다. 학습지 안에서 활동을 더 고를 수 있어요.";
      } else if (state.book) {
        note.textContent = "준비된 학습지는 한 번에 하나만 열어요. 생성 유형을 고르면 여러 유형을 한 학습지에 섞을 수 있어요.";
      } else {
        const areaCodes = state.cubeArea ? GEN.typesOf(state.cubeDomain, state.cubeArea) : [];
        const elsewhere = state.types.filter((code) => areaCodes.indexOf(code) === -1).length;
        note.textContent = "체크한 생성 유형이 한 학습지에 고르게 섞여 나와요." +
          (elsewhere ? " 다른 소영역에서도 " + elsewhere + "개를 골라 뒀어요." : "");
      }
      note.classList.toggle("is-warn", Boolean(incompatibleBook || incompatibleFold || state.typeAutoNote));
    }
  }

  function currentCounts() {
    if (state.domain === DOMAIN_FOLD) return FOLD_COUNTS;
    if (state.domain !== DOMAIN_CUBE) return STUDIO_COUNTS;
    return state.book ? BOOK_COUNTS : COUNTS;
  }

  function currentCount() {
    if (state.domain === DOMAIN_FOLD) return state.foldCount;
    if (state.domain !== DOMAIN_CUBE) return state.studioCount;
    return state.book ? state.bookCount : state.count;
  }

  function setCount(value) {
    if (state.domain === DOMAIN_FOLD) state.foldCount = value;
    else if (state.domain !== DOMAIN_CUBE) state.studioCount = value;
    else if (state.book) state.bookCount = value;
    else state.count = value;
  }

  function renderCounts() {
    const row = $("countRow");
    row.replaceChildren();
    const counts = currentCounts();
    row.dataset.options = String(counts.length);
    const current = currentCount();
    const studioCode = selectedStudio();
    const studio = studioCode ? studioInfo(studioCode) : null;
    const diceSelected = state.domain === DOMAIN_SOLID && state.diceActivities.length > 0;
    const applies = state.domain === DOMAIN_CUBE || state.domain === DOMAIN_FOLD || diceSelected || Boolean(studio && studio.count);
    const word = state.domain === DOMAIN_CUBE && state.book ? "문제" : "문항";
    counts.forEach((count) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "count-btn" + (applies && count === current ? " is-active" : "");
      button.dataset.count = String(count);
      button.textContent = count + word;
      button.disabled = !applies;
      button.setAttribute("aria-pressed", String(applies && count === current));
      button.addEventListener("click", () => {
        setCount(count);
        renderAll();
      });
      row.appendChild(button);
    });
    const field = $("countField");
    if (field) field.classList.toggle("is-muted", !applies);
    const note = $("countNote");
    if (note) {
      note.textContent = !studioCode && !diceSelected && state.domain !== DOMAIN_CUBE && state.domain !== DOMAIN_FOLD
        ? (state.domain === DOMAIN_SOLID ? "주사위 세부유형을 선택하면 문항 수를 정할 수 있어요." : "학습지를 선택하면 적용할 수 있는 문항 수가 켜져요.")
        : studio && !studio.count
          ? "이 활동지는 문제 크기에 맞춘 한 장 구성을 사용해요."
          : "최대 20문항까지 만들 수 있어요.";
    }
  }

  // 공용 난이도는 쌓기나무와 색종이에만 적용한다. 독립 학습지는 자기 화면에서
  // 활동 단계를 고르며, 적용되지 않는 난이도 줄은 renderControlVisibility가 숨긴다.
  function intensityApplies() {
    if (state.domain === DOMAIN_FOLD) return true;
    if (state.domain !== DOMAIN_CUBE) return false;
    if (!state.book) return true;
    const book = bookInfo(state.book);
    return Boolean(book && book.games);
  }

  function renderIntensityState() {
    const field = $("intensityField");
    if (!field) return;
    const applies = intensityApplies();
    field.classList.toggle("is-muted", !applies);
    field.querySelectorAll(".intensity-btn").forEach((b) => { b.disabled = !applies; });
    const note = $("intensityNote");
    if (!note) return;
    if (!applies) {
      note.textContent = selectedStudio()
        ? "선택한 학습지 안에서 활동 단계나 영역을 고를 수 있어요."
        : state.domain !== DOMAIN_CUBE
          ? "학습지를 선택하면 그 안에서 활동 단계나 영역을 고를 수 있어요."
          : "이 학습지는 정해진 문제를 그대로 쓰므로 난이도를 따로 고르지 않아요.";
      return;
    }
    const book = state.domain === DOMAIN_CUBE && state.book ? bookInfo(state.book) : null;
    if (book && book.gameNote) {
      note.textContent = "하 " + book.gameNote[1] + " · 중 " + book.gameNote[2] + " · 상 " + book.gameNote[3];
      return;
    }
    note.textContent = "하 기초 · 중 표준 · 상 심화";
  }

  // 서로 다른 학습지 엔진에 적용되지 않는 공용 설정은 흐리게 남겨 두지 않는다.
  // 지금 고른 결과에 실제로 영향을 주는 조작만 보여 주어 단계/난이도를 결과
  // 파라미터로 오해하지 않게 한다.
  function renderControlVisibility() {
    const standalone = state.domain !== DOMAIN_CUBE && state.domain !== DOMAIN_FOLD;
    const studioCode = selectedStudio();
    const studio = studioCode ? studioInfo(studioCode) : null;
    const diceSelected = state.domain === DOMAIN_SOLID && state.diceActivities.length > 0;
    // 쌓기나무 생성형뿐 아니라 각 독립 학습지의 실제 첫 문항도 같은 자리에
    // 보여 준다. 고정 쌓기나무 풀만 자체 인쇄 화면을 쓰므로 여기서는 감춘다.
    const previewVisible = state.domain !== DOMAIN_CUBE || !state.book;
    $("levelField").hidden = standalone;
    $("diceLevelField").hidden = state.domain !== DOMAIN_SOLID || Boolean(studioCode);
    $("intensityField").hidden = !intensityApplies();
    $("countField").hidden = standalone && !diceSelected && !(studio && studio.count);
    $("previewPanel").hidden = !previewVisible;
    $("typesTitle").textContent = state.domain === DOMAIN_SOLID ? "세부유형" : standalone ? "학습지" : "유형";
    $("builderGrid").classList.toggle("is-compact", !previewVisible);
  }

  // ---------------------------------------------------------------------
  // 미리보기 — 현재 살펴보는 유형의 문제 한 개를, 학습지에 실릴 카드 그대로.
  //
  // 시드를 학습지와 따로 두는 이유: "새 문제"는 이 한 장만 다시 뽑는 버튼이지
  // 아래 선택을 흔드는 버튼이 아니다.
  // ---------------------------------------------------------------------
  function previewableTypes() {
    return state.types.filter((code) => supportsLevel(code));
  }

  function generatedPreviewTypes() {
    return GEN.TYPES.filter((type) => supportsLevel(type.code)).map((type) => type.code);
  }

  function ensurePreviewType() {
    const list = generatedPreviewTypes();
    if (!list.length) { state.previewType = null; return; }
    if (!state.previewType || list.indexOf(state.previewType) === -1) {
      const selected = previewableTypes();
      state.previewType = selected[0] || list[0];
    }
  }

  function previewMessage(text) {
    $("previewBody").innerHTML = '<p class="preview-empty">' + CARD.escapeHtml(text) + "</p>";
    window.__LABPREVIEW = null;
  }

  function showStudioPreview(code) {
    if (state.previewStudio === code) return;
    state.previewStudio = code;
    renderPreview();
  }

  function showDicePreview(activityId) {
    if (state.previewDiceActivity === activityId) return;
    state.previewDiceActivity = activityId;
    document.querySelectorAll(".type-card[data-dice-activity]").forEach((card) => {
      card.classList.toggle("is-previewing", card.dataset.diceActivity === activityId);
    });
    renderPreview();
  }

  function showFoldPreview(code) {
    if (state.previewFold === code) return;
    state.previewFold = code;
    document.querySelectorAll(".type-card[data-fold]").forEach((card) => {
      card.classList.toggle("is-previewing", card.dataset.fold === code);
    });
    renderPreview();
  }

  function studioPreviewUrl(studio) {
    const params = new URLSearchParams(studio.params || {});
    if (studio.count) params.set("count", "1");
    params.set("cover", "0");
    return studio.url + "?" + params.toString();
  }

  function dicePreviewUrl(activity) {
    const params = new URLSearchParams();
    params.set("activities", activity.id);
    params.set("level", String(state.diceLevel));
    params.set("count", "1");
    params.set("cover", "0");
    params.set("lang", "ko");
    return DICE_WORKSHEET_URL + "?" + params.toString();
  }

  function foldPreviewUrl(fold) {
    const params = new URLSearchParams();
    params.set("mode", fold.code);
    params.set("difficulty", FOLD_DIFFICULTY[state.intensity] || "mid");
    params.set("count", "10");
    params.set("answers", "0");
    return FOLD_URL + "?" + params.toString();
  }

  // 독립 학습지는 저마다 그림 생성기와 글꼴·선 규칙이 다르다. iframe 안에서
  // 그 학습지의 첫 문항만 남겨 보여 주면 Lab의 미리보기와 실제 인쇄물이 같은
  // 렌더러를 공유하면서도 각 활동지의 시각 언어를 잃지 않는다.
  function prepareEmbeddedPreview(frame, kind) {
    try {
      const doc = frame.contentDocument;
      const win = frame.contentWindow;
      if (!doc || !win) return;
      const style = doc.createElement("style");
      style.textContent = kind === "fold"
        ? [
            "html,body{margin:0!important;background:#fff!important;overflow-x:hidden!important;}",
            ".lab-bar,.subject-switch,.controls,.type-preview{display:none!important;}",
            ".fold-app{display:block!important;min-height:0!important;}",
            ".preview-panel{display:block!important;margin:0!important;padding:0!important;}",
            "#sheetRoot{display:block!important;margin:0!important;}",
            "#sheetRoot .sheet-page:not(:first-child),#sheetRoot .problem-card:not(:first-child){display:none!important;}",
            "#sheetRoot .sheet-page{width:100%!important;height:auto!important;min-height:0!important;margin:0!important;padding:12px!important;box-shadow:none!important;}",
            "#sheetRoot .sheet-head{min-height:0!important;padding-bottom:10px!important;}",
            "#sheetRoot .problem-grid{display:block!important;min-height:0!important;padding:8px 0!important;}",
            "#sheetRoot .problem-card{margin:0!important;}",
            "#sheetRoot img{display:block!important;width:100%!important;height:auto!important;max-width:100%!important;}"
          ].join("")
        : [
            "html,body{margin:0!important;min-width:0!important;overflow-x:hidden!important;background:#fff!important;}",
            "body{padding-bottom:0!important;}",
            ".problem-card:not(:first-child){display:none!important;}",
            ".problem:not(:first-of-type){display:none!important;}",
            ".maker-bar,.worksheet-controls,.sheet-controls,.toolbar,.actions{display:none!important;}",
            "svg,img,canvas{max-width:100%;}"
          ].join("");
      doc.head.appendChild(style);

      if (kind === "fold") {
        const target = doc.querySelector("#sheetRoot .problem-card") || doc.body;
        const targetHeight = target.getBoundingClientRect().height;
        frame.style.height = Math.min(Math.max(targetHeight + 20, 220), 420) + "px";
        const y = target.getBoundingClientRect().top + win.scrollY;
        win.scrollTo(0, Math.max(0, y - 8));
        return;
      }

      const candidates = Array.from(doc.querySelectorAll("article.problem, .problem"));
      const first = candidates[0] || doc.querySelector("article");
      candidates.slice(1).forEach((node) => {
        const entry = node.matches("article") ? node : (node.closest("article") || node);
        entry.style.display = "none";
      });
      if (first) {
        const firstHeight = first.getBoundingClientRect().height;
        frame.style.height = Math.min(Math.max(firstHeight + 28, 420), 620) + "px";
        const y = first.getBoundingClientRect().top + win.scrollY;
        win.scrollTo(0, Math.max(0, y - 8));
      }
    } catch (error) {
      // 같은 출처가 아닌 미리보기 환경에서는 iframe 자체를 그대로 보여 준다.
    }
  }

  function renderEmbeddedPreview(url, label, code, kind) {
    const panel = $("previewPanel");
    const body = $("previewBody");
    panel.classList.add("is-static", "is-embedded");
    body.innerHTML = '<div class="preview-embed"><iframe title="' + CARD.escapeHtml(label) + ' 실제 문항 미리보기"></iframe></div>';
    const frame = body.querySelector("iframe");
    frame.addEventListener("load", () => prepareEmbeddedPreview(frame, kind), { once: true });
    const separator = url.includes("?") ? "&" : "?";
    frame.src = url + separator + "previewSeed=" + encodeURIComponent(String(state.previewSeed));
    window.__LABPREVIEW = { mode: "worksheet-frame", type: code, kind, url };
  }

  function renderPreview() {
    const panel = $("previewPanel");
    const body = $("previewBody");
    if (!panel || !body) return;
    if (panel.hidden) {
      window.__LABPREVIEW = null;
      return;
    }
    panel.classList.remove("is-static", "is-embedded");
    const head = $("previewType");

    // 독립 학습지는 각자의 실제 렌더러에서 첫 문항을 불러온다. 그래야 점판,
    // 각도, 대칭, 주사위, 색종이처럼 서로 다른 그림 규칙을 억지로 한 카드에
    // 맞추지 않고 학습지와 같은 결과를 보여 줄 수 있다.
    if (state.domain === DOMAIN_FOLD) {
      const fold = ensureFoldPreview();
      if (head) head.textContent = fold ? fold.label : "";
      if (fold) renderEmbeddedPreview(foldPreviewUrl(fold), fold.label, fold.code, "fold");
      else previewMessage("이 단계에서 볼 수 있는 색종이 접기 유형이 없어요.");
      return;
    }
    if (state.domain !== DOMAIN_CUBE) {
      const studio = state.domain === DOMAIN_SOLID && selectedStudio() !== "NE"
        ? null
        : ensureStudioPreview();
      const dice = state.domain === DOMAIN_SOLID && !studio ? ensureDicePreview() : null;
      if (dice) {
        if (head) head.textContent = dice.names.ko;
        renderEmbeddedPreview(dicePreviewUrl(dice), dice.names.ko, dice.id, "dice");
        return;
      }
      if (head) head.textContent = studio ? studio.label : "";
      if (studio) renderEmbeddedPreview(studioPreviewUrl(studio), studio.label, studio.code, "studio");
      else previewMessage("학습지를 하나 선택하세요.");
      return;
    }
    if (state.book) {
      const book = bookInfo(state.book);
      if (head) head.textContent = book ? book.label : "";
      previewMessage("이 학습지는 손으로 고른 문제 풀에서 그대로 뽑아 나와요. 문제를 새로 만들지 않으니 미리보기는 인쇄 화면에서 확인하세요.");
      panel.classList.add("is-static");
      return;
    }

    panel.classList.remove("is-static");
    ensurePreviewType();
    if (head) head.textContent = state.previewType ? typeLabel(state.previewType) : "";
    if (!state.previewType) {
      previewMessage("이 단계에서 만들 수 있는 쌓기나무 유형이 없어요.");
      return;
    }
    // 학습지 생성기와 같은 rng 요리법 — 미리보기가 실제 출제와 다른 분포로
    // 뽑히면 보여 준 의미가 없다.
    const rng = GEN.createRng("GWP:" + state.previewSeed + ":" + state.level + ":" + state.intensity + ":" + state.previewType);
    let problem = null;
    try {
      problem = GEN.make(state.previewType, rng, state.level, state.intensity);
    } catch (error) {
      previewMessage("이 유형은 지금 단계에서 만들 수 없어요.");
      return;
    }
    const mixed = state.level === GEN.ALL_LEVEL;
    body.innerHTML =
      '<div class="preview-sheet">' + CARD.renderCard(problem, 0, mixed) + "</div>" +
      (state.previewAnswer
        ? '<div class="preview-answer"><b>정답</b><ol class="ws-answer-list preview-answer-list">' +
          CARD.renderAnswerItem(problem, 0, mixed) + "</ol></div>"
        : "");
    const toggle = $("previewAnswerBtn");
    if (toggle) {
      toggle.textContent = state.previewAnswer ? "정답 숨기기" : "정답 보기";
      toggle.setAttribute("aria-pressed", String(state.previewAnswer));
    }
    window.__LABPREVIEW = { type: state.previewType, seed: state.previewSeed, problem };
  }

  // 미리보기 유형 칩 — 여러 유형을 골랐을 때 어느 유형을 볼지 고른다.
  function renderPreviewTabs() {
    const tabs = $("previewTabs");
    if (!tabs) return;
    tabs.replaceChildren();
    if (state.domain !== DOMAIN_CUBE || state.book) return;
    const list = previewableTypes();
    if (list.length < 2) return;
    list.forEach((code) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "preview-chip" + (code === state.previewType ? " is-active" : "");
      chip.dataset.type = code;
      chip.textContent = typeLabel(code);
      chip.addEventListener("click", () => {
        state.previewType = code;
        state.previewSeed = freshSeed();
        renderPreview();
        renderPreviewTabs();
      });
      tabs.appendChild(chip);
    });
  }

  // ---------------------------------------------------------------------
  // 만들기 버튼은 진짜 링크다 — 눌러서 가는 주소가 곧 이 화면의 선택이므로
  // 마우스 오른쪽 클릭으로 복사하거나 즐겨찾기에 넣어도 그대로 재현된다.
  // ---------------------------------------------------------------------
  function buildUrl() {
    const diceActivities = selectedDiceActivities();
    if (state.domain === DOMAIN_SOLID && diceActivities.length) {
      const params = new URLSearchParams();
      params.set("activities", diceActivities.map((activity) => activity.id).join("."));
      params.set("level", String(state.diceLevel));
      params.set("count", String(state.studioCount));
      params.set("cover", "1");
      params.set("lang", "ko");
      return DICE_WORKSHEET_URL + "?" + params.toString().replace(/%2E/gi, ".");
    }
    const studioCode = selectedStudio();
    if (studioCode) {
      const studio = studioInfo(studioCode);
      const params = new URLSearchParams(studio.params || {});
      if (studio.count) params.set("count", String(state.studioCount));
      const query = params.toString();
      return studio.url + (query ? "?" + query : "");
    }
    if (state.domain === DOMAIN_FOLD) {
      const params = new URLSearchParams();
      if (state.fold) params.set("mode", state.fold);
      params.set("difficulty", FOLD_DIFFICULTY[state.intensity] || "mid");
      params.set("count", String(state.foldCount));
      return FOLD_URL + "?" + params.toString();
    }
    if (state.book) {
      const book = bookInfo(state.book);
      const params = new URLSearchParams();
      // 난이도가 표현 방식을 정하는 카드(똑같이 쌓기)는 강도에 따라 다른 모드로
      // 딥링크한다 — BOOKS의 games 설명 참고.
      params.set("game", book.games ? (book.games[state.intensity] || book.games[2]) : book.game);
      // 레벨은 늘 전체 혼합 — 왜 그런지는 BOOKS 위의 설명 참조.
      params.set("level", "all");
      params.set("count", String(state.bookCount));
      params.set("cover", "1");
      return BOOK_URL + "?" + params.toString();
    }
    const params = new URLSearchParams();
    params.set("level", state.level);
    params.set("intensity", String(state.intensity));
    params.set("types", previewableTypes().join("."));
    params.set("count", String(state.count));
    // types의 구분점(.)까지 인코딩되면 링크가 읽기 어려워지므로 되돌린다.
    // 물음표 뒤 경로가 아닌 값에서 '.'은 인코딩할 필요가 없는 문자다.
    return WORKSHEET_URL + "?" + params.toString().replace(/%2E/gi, ".");
  }

  function renderSummary() {
    const link = $("buildBtn");
    const studioCode = selectedStudio();
    const diceActivities = selectedDiceActivities();
    const diceReady = state.domain === DOMAIN_SOLID && diceActivities.length > 0;
    const selectedBook = state.book ? bookInfo(state.book) : null;
    const selectedFold = state.fold ? foldInfo(state.fold) : null;
    const ready = state.domain === DOMAIN_FOLD
      ? Boolean(selectedFold && entrySupportsLevel(selectedFold, state.level))
      : state.domain === DOMAIN_CUBE
        ? Boolean((selectedBook && entrySupportsLevel(selectedBook, state.level)) || previewableTypes().length)
        : Boolean(studioCode || diceReady);
    link.href = ready ? buildUrl() : "#";
    link.textContent = studioCode ? "학습지 열기" : "학습지 만들기";
    link.classList.toggle("is-disabled", !ready);
    link.setAttribute("aria-disabled", String(!ready));
    const head = document.createElement("b");
    let tail;
    if (!ready) {
      const incompatible = (selectedBook && !entrySupportsLevel(selectedBook, state.level)) ||
        (selectedFold && !entrySupportsLevel(selectedFold, state.level));
      head.textContent = incompatible ? "선택은 그대로 보관했어요" : (state.domain === DOMAIN_SOLID ? "주사위 세부유형이나 전개도를 선택해 주세요" : state.domain !== DOMAIN_CUBE && state.domain !== DOMAIN_FOLD ? "학습지를 선택해 주세요" : "유형을 선택해 주세요");
      tail = incompatible ? " · 이 단계에서 사용할 수 있는 유형을 골라 주세요." : " · 선택 후 학습지를 만들 수 있어요.";
      $("buildSummary").replaceChildren(head, document.createTextNode(tail));
      return;
    }
    if (diceReady) {
      const labels = diceActivities.map((activity) => activity.names.ko);
      head.textContent = "주사위 굴리기 · 난이도 " + state.diceLevel + " · " + state.studioCount + "문항";
      tail = " · " + (labels.length <= 3 ? labels.join(" · ") : labels.slice(0, 3).join(" · ") + " 외 " + (labels.length - 3) + "가지");
    } else if (studioCode) {
      const studio = studioInfo(studioCode);
      head.textContent = studio.label + (studio.count ? " · " + state.studioCount + "문항" : " · 한 장 활동지");
      tail = " · " + studio.note;
    } else if (state.domain === DOMAIN_FOLD) {
      const fold = state.fold ? foldInfo(state.fold) : null;
      head.textContent = "색종이 접기 · 난이도 " + GEN.intensityWord(state.intensity) + " · " + state.foldCount + "문항";
      tail = fold ? " · " + fold.label : "";
    } else if (state.book) {
      const book = bookInfo(state.book);
      head.textContent = levelName(state.level) + " · " + state.bookCount + "문제";
      tail = " · " + book.label +
        (book.gameNote ? " (" + book.gameNote[state.intensity] + ")" : "");
    } else {
      const labels = state.types.map(typeLabel);
      tail = " · " + (labels.length <= 3
        ? labels.join(" · ")
        : labels.slice(0, 3).join(" · ") + " 외 " + (labels.length - 3) + "가지");
      head.textContent = levelName(state.level) + " · 난이도 " + GEN.intensityWord(state.intensity) + " · " + state.count + "문항";
    }
    $("buildSummary").replaceChildren(head, document.createTextNode(tail));
  }

  function renderAll() {
    renderLevels();
    renderIntensity();
    renderDiceLevels();
    renderDomains();
    renderTypes();
    renderIntensityState();
    renderCounts();
    renderControlVisibility();
    // 미리보기가 먼저다 — ensurePreviewType이 여기서 유효한 유형을 정하고,
    // 칩 줄은 그 결과를 읽어 어느 칩을 켤지 정한다. 순서를 바꾸면 유형을
    // 바꾼 직후 한 번은 어느 칩도 켜지지 않은 화면이 나온다.
    renderPreview();
    renderPreviewTabs();
    renderSummary();
  }

  // ---------------------------------------------------------------------
  // 학습지 코드로 다시 열기
  // ---------------------------------------------------------------------
  function openCode() {
    const raw = $("codeInput").value.trim();
    const note = $("codeNote");
    const parsed = raw ? GEN.parseCode(raw) : null;
    if (!parsed) {
      note.textContent = "코드 형식이 올바르지 않아요. 인쇄물 머리말의 코드를 그대로 적어 주세요. (예: #GW-TC.VC-9xl42kf3a)";
      note.hidden = false;
      note.classList.add("is-warn");
      $("codeInput").focus();
      return;
    }
    note.hidden = true;
    // '#'은 URL에서 조각 구분자라 반드시 인코딩해서 넘긴다 — 그대로 두면
    // 학습지 쪽 ?code= 가 빈 값으로 도착한다.
    window.location.href = WORKSHEET_URL + "?code=" + encodeURIComponent(raw);
  }

  function init() {
    if (cubeOnly) {
      document.title = "GFIELD 쌓기나무 학습지";
      $("labTitle").textContent = "쌓기나무 학습지";
      $("labSubtitle").hidden = true;
      $("labFooterNote").textContent = "쌓기나무 학습지";
      $("labBack").href = "../cube-town/";
      $("labBack").textContent = "← 쌓기나무 성";
      $("domainField").hidden = true;
      $("builderNote").hidden = true;
    }
    setLevel(state.level);
    renderAll();
    $("buildBtn").addEventListener("click", (event) => {
      if ($("buildBtn").getAttribute("aria-disabled") === "true") event.preventDefault();
    });
    $("previewNewBtn").addEventListener("click", () => {
      state.previewSeed = freshSeed();
      renderPreview();
    });
    $("previewAnswerBtn").addEventListener("click", () => {
      state.previewAnswer = !state.previewAnswer;
      renderPreview();
    });
    $("codeBtn").addEventListener("click", openCode);
    $("codeInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") openCode();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
