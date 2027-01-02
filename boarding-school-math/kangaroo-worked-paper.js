import "./competition/kangaroo-paper-library.js?v=20261213-10";

const boardModule = (globalName, load, usesCyprusData = true) => Object.freeze({
  globalName, load, usesCyprusData
});
const BOARD_MODULES = Object.freeze({
  "2019:3-4": boardModule("GFIELDKangaroo2019Grade34", () => import("./competition/kangaroo-2019-g34-board.js?v=2")),
  "2019:5-6": boardModule("GFIELDKangaroo2019Grade56", () => import("./competition/kangaroo-2019-g56-board.js?v=2")),
  "2019:7-8": boardModule("GFIELDKangaroo2019Grade78", () => import("./competition/kangaroo-2019-g78-board.js?v=4")),
  "2019:9-10": boardModule("GFIELDKangaroo2019Grade910", () => import("./competition/kangaroo-2019-g910-board.js?v=3")),
  "2019:11-12": boardModule("GFIELDKangaroo2019Grade1112", () => import("./competition/kangaroo-2019-g1112-board.js?v=3")),
  "2020:3-4": boardModule("GFIELDKangaroo2020Grade34", () => import("./competition/kangaroo-2020-g34-board.js?v=1")),
  "2020:5-6": boardModule("GFIELDKangaroo2020Grade56", () => import("./competition/kangaroo-2020-g56-board.js?v=1")),
  "2020:7-8": boardModule("GFIELDKangaroo2020Grade78", () => import("./competition/kangaroo-2020-g78-board.js?v=1")),
  "2020:9-10": boardModule("GFIELDKangaroo2020Grade910", () => import("./competition/kangaroo-2020-g910-board.js?v=1")),
  "2020:11-12": boardModule("GFIELDKangaroo2020Grade1112", () => import("./competition/kangaroo-2020-g1112-board.js?v=1")),
  "2021:3-4": boardModule("GFIELDKangaroo2021Grade34", () => import("./competition/kangaroo-2021-g34-board.js?v=1")),
  "2021:5-6": boardModule("GFIELDKangaroo2021Grade56", () => import("./competition/kangaroo-2021-g56-board.js?v=1")),
  "2021:7-8": boardModule("GFIELDKangaroo2021Grade78", () => import("./competition/kangaroo-2021-g78-board.js?v=1")),
  "2021:9-10": boardModule("GFIELDKangaroo2021Grade910", () => import("./competition/kangaroo-2021-g910-board.js?v=1")),
  "2021:11-12": boardModule("GFIELDKangaroo2021Grade1112", () => import("./competition/kangaroo-2021-g1112-board.js?v=1")),
  "2022:3-4": boardModule("GFIELDKangaroo2022Grade34", () => import("./competition/kangaroo-2022-g34-board.js?v=1")),
  "2022:5-6": boardModule("GFIELDKangaroo2022Grade56", () => import("./competition/kangaroo-2022-g56-board.js?v=1")),
  "2022:7-8": boardModule("GFIELDKangaroo2022Grade78", () => import("./competition/kangaroo-2022-g78-board.js?v=1")),
  "2022:9-10": boardModule("GFIELDKangaroo2022Grade910", () => import("./competition/kangaroo-2022-g910-board.js?v=1")),
  "2022:11-12": boardModule("GFIELDKangaroo2022Grade1112", () => import("./competition/kangaroo-2022-g1112-board.js?v=1")),
  "2023:3-4": boardModule("GFIELDKangaroo2023Grade34", () => import("./competition/kangaroo-2023-g34-board.js?v=1")),
  "2023:5-6": boardModule("GFIELDKangaroo2023Grade56", () => import("./competition/kangaroo-2023-g56-board.js?v=1")),
  "2023:7-8": boardModule("GFIELDKangaroo2023Grade78", () => import("./competition/kangaroo-2023-g78-board.js?v=1")),
  "2023:9-10": boardModule("GFIELDKangaroo2023Grade910", () => import("./competition/kangaroo-2023-g910-board.js?v=1")),
  "2023:11-12": boardModule("GFIELDKangaroo2023Grade1112", () => import("./competition/kangaroo-2023-g1112-board.js?v=1")),
  "2024:3-4": boardModule("GFIELDKangaroo2024Grade34", () => import("./competition/kangaroo-2024-g34-board.js?v=1")),
  "2024:5-6": boardModule("GFIELDKangaroo2024Grade56", () => import("./competition/kangaroo-2024-g56-board.js?v=1")),
  "2024:7-8": boardModule("GFIELDKangaroo2024Grade78", () => import("./competition/kangaroo-2024-g78-board.js?v=1"), false),
  "2024:9-10": boardModule("GFIELDKangaroo2024Grade910", () => import("./competition/kangaroo-2024-g910-board.js?v=1")),
  "2024:11-12": boardModule("GFIELDKangaroo2024Grade1112", () => import("./competition/kangaroo-2024-g1112-board.js?v=1")),
  "2026:3-4": boardModule("GFIELDKangaroo2026Grade34", () => import("./competition/kangaroo-2026-g34-board.js?v=3")),
  "2026:5-6": boardModule("GFIELDKangaroo2026Grade56", () => import("./competition/kangaroo-2026-g56-board.js?v=1")),
  "2026:7-8": boardModule("GFIELDKangaroo2026Grade78", () => import("./competition/kangaroo-2026-g78-board.js?v=3")),
  "2026:9-10": boardModule("GFIELDKangaroo2026Grade910", () => import("./competition/kangaroo-2026-g910-board.js?v=3")),
  "2026:11-12": boardModule("GFIELDKangaroo2026Grade1112", () => import("./competition/kangaroo-2026-g1112-board.js?v=3"))
});
const CYPRUS_BOARD_DATA_URL = "./competition/kangaroo-cyprus-board-data.js?v=4";
const KANGAROO_PRACTICE_URL = "./competition/kangaroo-paper-practice.js?v=20261213-5";
const PAPER_BOARD_URL = "./sasmo-worked-review.js?v=20261213-ask-step-1";
const MAWHIBA_SOLUTIONS = Object.freeze({
  2020: Object.freeze({
    "3-4": Object.freeze({
      examSha256: "d588aec1c1c4a900e402cae5cfdf3e3e19b93822002b326a2f106a21d2b8048a",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]
    }),
    "5-6": Object.freeze({
      examSha256: "54ea0e902f277e822d1b7dd94e137ec4e2effa5bf0ab4e8d514502114473d8a2",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 31, 33]
    }),
    "7-8": Object.freeze({
      examSha256: "f432e93ce746ed7b83e1d3e17ddc62a025c78391f9551b4c32e1e737172bbd39",
      // The official explanation swaps A and B for question 13.
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, null, 16, 17, 18, 20, 22, 23, 25, 26, 28, 29, 30, 34, 36, 38, 40, 42, 43]
    }),
    "9-10": Object.freeze({
      examSha256: "5424e9272f30457158878e67b3bef634d1cabe860a52d2b65883c7e0d547f10f",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 33, 35]
    }),
    "11-12": Object.freeze({
      examSha256: "12c15ec94bd784329e35f50d79b93b08731e685d5cbf6703f9efbbde6e0ecc53",
      pages: [2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 22, 23, 24, 26, 28, 29, 31, 33, 34, 35, 36, 38, 40, 43]
    })
  }),
  2021: Object.freeze({
    "3-4": Object.freeze({
      examSha256: "7702439a075799e73a26fb405a81cefcf1b8729e6e3bf13419e8829b5e5ef187",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 28]
    }),
    "5-6": Object.freeze({
      examSha256: "eeb782665fbb541466d9eb4dd5aec5da2095de2b292b53e4a4698b1ee6170548",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 17, 18, 19, 21, 22, 23, 24, 25, 26, 28, 29, 31, 32, 34, 36, 37, 38]
    }),
    "7-8": Object.freeze({
      examSha256: "a331bc78fc38181f946b907622a59d331b7f8004d7922db99f27f0a521ff9a48",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 24, 25, 27, 28, 30, 31, 33, 35, 37, 39]
    }),
    "9-10": Object.freeze({
      examSha256: "50b62c0262cf865d1b10c343cd349935ed969b66b8a547ceadf069c9e42d021a",
      pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28, 29, 30, 31, 32, 33]
    }),
    "11-12": Object.freeze({
      examSha256: "510fe51f024e09f15cb1cd308db9376f33b17f9671ad38ad619af6ab757c659f",
      pages: [2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 29, 30, 32, 33, 34, 36]
    })
  }),
  2022: Object.freeze({
    "3-4": Object.freeze({
      examSha256: "e449915d0c43367c1f1802ac31668191c624c8248abd0eddfa66380719581496",
      pages: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,25,26,27]
    }),
    "5-6": Object.freeze({
      examSha256: "4798e87832da156eb2b79b4d55f420217b98c5b7f5023694d4247d59951c821a",
      pages: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]
    }),
    "9-10": Object.freeze({
      examSha256: "5473e712c3b16ae2f7e6357faa66479f2b6d63627e322570d0bb2ed2a8e7b507",
      pages: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]
    })
  }),
  2023: Object.freeze({
    "7-8": Object.freeze({
      examSha256: "af11ff25e557ecb08bd15b57d14f1e2b259898e6dfbc39985333c2ab643eb409",
      pages: [2,3,null,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20,21,22,23,24,25,27,29,30,31,33,35,36]
    }),
    "9-10": Object.freeze({
      examSha256: "d78c93df11057ed64750ec70c7336ef6f4ab2e8f1b80f8a5f5f42692300d65fd",
      pages: [2,3,4,5,null,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32]
    })
  })
});

const MAWHIBA_SOLUTION_LABELS = {
  ko: { text: "공식 해설 (아랍어)", newTab: "새 탭에서 열기" },
  en: { text: "Official solution (Arabic)", newTab: "opens in a new tab" },
  "zh-Hans": { text: "官方解答（阿拉伯语）", newTab: "在新标签页打开" }
};
const KANGAROO_SOLUTION_PREFIX = { ko: "공식 해설", en: "Official solution", "zh-Hans": "官方解答" };
const KANGAROO_SOLUTION_SOURCE_LANGUAGES = {
  hr: { ko: "크로아티아어", en: "Croatian", "zh-Hans": "克罗地亚语" },
  ru: { ko: "러시아어", en: "Russian", "zh-Hans": "俄语" },
  de: { ko: "독일어", en: "German", "zh-Hans": "德语" },
  fr: { ko: "프랑스어", en: "French", "zh-Hans": "法语" },
  no: { ko: "노르웨이어", en: "Norwegian", "zh-Hans": "挪威语" },
  fi: { ko: "핀란드어", en: "Finnish", "zh-Hans": "芬兰语" },
  nl: { ko: "네덜란드어", en: "Dutch", "zh-Hans": "荷兰语" },
  en: { ko: "영어", en: "English", "zh-Hans": "英语" },
  ar: { ko: "아랍어", en: "Arabic", "zh-Hans": "阿拉伯语" },
  sv: { ko: "스웨덴어", en: "Swedish", "zh-Hans": "瑞典语" },
  cnr: { ko: "몬테네그로어", en: "Montenegrin", "zh-Hans": "黑山语" },
  lt: { ko: "리투아니아어", en: "Lithuanian", "zh-Hans": "立陶宛语" }
};
const KANGAROO_SOLUTION_REORDERED_NOTE = {
  ko: " · 선택지 순서가 다름", en: " · choice order differs", "zh-Hans": " · 选项顺序不同"
};
const KANGAROO_SOLUTION_CHOICE_LABELS_DIFFER_NOTE = {
  ko: " · 선택지 기호가 다름", en: " · choice labels differ", "zh-Hans": " · 选项标记不同"
};
const KANGAROO_SOLUTION_CHOICES_DIFFER = {
  ko: { prefix: "다른 판본 해설", suffix: " · 일부 선택지가 달라요" },
  en: { prefix: "Solution from another edition", suffix: " · some choices differ" },
  "zh-Hans": { prefix: "其他版本解答", suffix: " · 部分选项不同" }
};
const KANGAROO_SOLUTION_EDITION_NOTES = Object.freeze({
  fourCakeCuts: { ko: "네 번 자르는 조건을 밝혀요", en: "specifies four cuts", "zh-Hans": "明确切四次" },
  printedDenominator: { ko: "키프로스판 C의 분모에 오자가 있어요", en: "Cyprus option C has a misprinted denominator", "zh-Hans": "塞浦路斯版C选项的分母有误" },
  mawhiba2021Choices: { ko: "2021년판은 선택지가 일부 달라요", en: "2021 edition has some different choices", "zh-Hans": "2021年版的部分选项不同" },
  allPlums: { ko: "자두 19개를 모두 먹은 경우예요", en: "assumes all 19 plums were eaten", "zh-Hans": "假设19个李子全部吃完" },
  includes2026: { ko: "2026년을 포함해 세어요", en: "counts 2026 as well", "zh-Hans": "把2026年也计入" },
  thirdGirl: { ko: "세 번째 아이의 아이스크림을 물어요", en: "asks about the third girl", "zh-Hans": "问的是第三个女孩选的冰淇淋" }
});
const OFFICIAL_SOLUTION_NEW_TAB = { ko: "새 탭에서 열기", en: "opens in a new tab", "zh-Hans": "在新标签页打开" };
function solutionLocale(value) {
  return value === "en-SG" ? "en" : value === "zh-Hans-SG" ? "zh-Hans" : value;
}

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
function gradeForForm(value, selectedForm) {
  const [lower, upper] = selectedForm.split("-").map(Number);
  const requested = Number(value);
  return Number.isInteger(requested) && requested >= lower && requested <= upper ? requested : lower;
}
const papers2025 = {
  "3-4": { grade: 3, hash: "62f678dbc9b63386d1efee468bcc925d0896d764b10d2795985c70530885a9c8", async lessons() {
    await import("./competition/kangaroo-2025-g34-board.js?v=1");
    return window.GFIELDKangaroo2025Grade34Board;
  } },
  "5-6": { grade: 5, hash: "625066db7206d2c5558dc6634e3c537df09c44d1da9a26150c17f1f73744bac7", async lessons() {
    await import("./competition/kangaroo-2025-g56-board.js?v=1");
    return window.GFIELDKangaroo2025Grade56Board;
  } },
  "7-8": { grade: 7, hash: "18dcf8795cbc19c064b1d94a53266c6e02894306bad695e0b5a7621676963121", async lessons() {
    await import("./competition/kangaroo-2025-g78-board.js?v=1");
    return window.GFIELDKangaroo2025Grade78Board;
  } },
  "9-10": { grade: 9, hash: "6471a57c14c57bf9855b9470f76be35f57efcec179dfa0e877290d0960555201", async lessons() {
    await import("./competition/kangaroo-2025-g910-board.js?v=1");
    return window.GFIELDKangaroo2025Grade910Board;
  } },
  "11-12": { grade: 11, hash: "c2faa3b7f6312bb8c941272f18b343bd5df053767e65703b5ddc621fbbbcdeba", async lessons() {
    await import("./competition/kangaroo-2025-g1112-board.js?v=2");
    return window.GFIELDKangaroo2025Grade1112Board;
  } }
};
function registeredPaper({ grade, hash, bytes, items }) {
  return {
    grade,
    hash,
    bytes,
    lessons() {
      return Object.fromEntries(items.map((item, index) => [index + 1, {
        title: item.title,
        hint: item.hint,
        ...item.source,
        practice: { question: item.prompt, title: item.similarTitle || item.title, hint: item.similarHint || item.hint, answer: String(item.answer), solution: item.solution }
      }]));
    }
  };
}
const form = Object.hasOwn(papers2025, params.get("form")) ? params.get("form") : "5-6";
let grade = gradeForForm(params.get("grade"), form);
const requestedYear = params.get("year");
const requestedYearNumber = Number(requestedYear);
const registeredYear = requestedYearNumber !== 2025 && window.GFIELDKangarooPaperLibrary.years.includes(requestedYearNumber);
const selectedBoardModule = registeredYear ? BOARD_MODULES[`${requestedYearNumber}:${form}`] : null;
let year = registeredYear ? requestedYearNumber : 2025;
let paper;
let practicePublisher = "us";
let exam = window.GFIELDKangarooPaperLibrary.paperFor(Number(form.split("-")[0]), year);
let scoringPublisher = exam?.officialKey ? exam.printPublisher : "us";
let edition;
let practiceCompletion;
const band = form.replace("-", "–");
const chineseBand = { "3-4": "三至四", "5-6": "五至六", "7-8": "七至八", "9-10": "九至十", "11-12": "十一至十二" }[form];
function editionForPublisher(publisher) {
  return publisher === "mawhiba"
    ? { ko: "사우디판", en: "Mawhiba edition", "zh-Hans": "沙特版" }
    : publisher === "cyprus" ? { ko: "키프로스판", en: "Cyprus edition", "zh-Hans": "塞浦路斯版" } : null;
}
edition = editionForPublisher(scoringPublisher);
const copy = {
  ko: {
    language: "언어", intro: "원본 시험지 PDF를 불러오면 문제 위에 그림판서가 나옵니다.",
    load: "시험지 PDF 불러오기", paper: "시험지 열기", worked: "그림판서", loading: "불러오는 중",
    choose: () => `${year} Grade ${band} ${edition?.ko ?? "원본"} 시험지 PDF를 선택해 주세요.`,
    initializing: "선택한 시험지의 그림판서를 불러오는 중입니다.",
    initError: identity => `${identity.year}년 ${identity.band}학년 시험지 · ${identity.grade}학년 · ${identity.publisher} 그림판서를 불러오지 못했습니다. 다시 시도해 주세요.`,
    paperMismatch: "선택한 시험지와 다른 PDF 파일입니다. 시험지 PDF를 확인해 주세요.",
    boardError: "시험지를 표시하지 못했습니다. 다시 불러와 주세요.", retry: "다시 시도", back: "결과로 돌아가기"
  },
  en: {
    language: "Language", intro: "Load the exam PDF to see the worked steps marked on each question.",
    load: "Load exam PDF", paper: "Open exam paper", worked: "Worked solutions", loading: "Loading the paper…",
    choose: () => `Choose the ${year} Grade ${band} ${edition?.en ?? "original"} exam PDF.`,
    initializing: "Loading the selected paper’s worked solutions…",
    initError: identity => `Could not load worked solutions for ${identity.year} Grade ${identity.band} (selected Grade ${identity.grade}, ${identity.publisher}). Retry.`,
    paperMismatch: "This PDF does not match the selected exam. Please check the file.",
    boardError: "The paper could not be displayed. Please load it again.", retry: "Retry", back: "Return to results"
  },
  "zh-Hans": {
    language: "语言", intro: "载入原版试卷 PDF 后，可以在题目上查看分步板书。",
    load: "载入试卷 PDF", paper: "打开试卷", worked: "图解板书", loading: "正在载入试卷……",
    choose: () => `请选择${year}年${chineseBand}年级${edition?.["zh-Hans"] ?? "原版"}试卷 PDF。`,
    initializing: "正在载入所选试卷的图解板书……",
    initError: identity => `无法载入${identity.year}年${identity.band}年级（所选${identity.grade}年级，${identity.publisher}）的图解板书。请重试。`,
    paperMismatch: "此 PDF 与所选试卷不符，请检查文件。",
    boardError: "无法显示试卷，请重新载入。", retry: "重试", back: "返回结果"
  }
};
const source = $("kangaroo-paper-source");
const input = $("kangaroo-paper-file");
const loadButton = $("kangaroo-paper-open");
const openButton = $("kangaroo-board-open");
const statusNode = $("kangaroo-paper-status");
const languages = $("kangaroo-paper-languages");
const retryButton = $("kangaroo-paper-retry");
const embedded = /^https?:$/.test(location.protocol) && params.get("embedded") === "1" && window.parent !== window;
const setupCloseButton = document.createElement("button");
setupCloseButton.type = "button";
setupCloseButton.className = "kangaroo-embedded-close";
setupCloseButton.hidden = !embedded;
document.querySelector("main.kangaroo-paper").prepend(setupCloseButton);
setupCloseButton.addEventListener("click", () => {
  if (embedded) window.parent.postMessage({ type: "gfield:kangaroo-board-close" }, location.origin);
});
let locale = Object.hasOwn(copy, params.get("locale")) ? params.get("locale") : "ko";
const requestedNumber = Number(params.get("number"));
let number = Number.isInteger(requestedNumber) && requestedNumber >= 1 && requestedNumber <= (form === "3-4" ? 24 : 30) ? requestedNumber : 1;
let task;
let pdf;
let board;
let boardDialog;
let boardPromise;
let statusKey = "initializing";
let runtimeState = "loading";
let pdfLoading = false;
let pendingOpen = false;

if (exam?.printEditionUrl || exam?.paperUrl) source.href = exam.printEditionUrl || exam.paperUrl;

function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set("locale", locale);
  url.searchParams.set("number", number);
  url.searchParams.set("grade", String(grade));
  history.replaceState(null, "", url);
}

function updateLabels() {
  const text = copy[locale];
  const title = exam ? edition ? `${exam.title} · ${edition[locale]}` : exam.title : `Math Kangaroo · Grade ${band}`;
  const publisherLabels = {
    ko: { us: "미국판", mawhiba: "사우디판", cyprus: "키프로스판" },
    en: { us: "US edition", mawhiba: "Mawhiba edition", cyprus: "Cyprus edition" },
    "zh-Hans": { us: "美国版", mawhiba: "沙特版", cyprus: "塞浦路斯版" }
  };
  const identity = {
    year,
    grade,
    band: locale === "zh-Hans" ? chineseBand : band,
    publisher: publisherLabels[locale][scoringPublisher]
  };
  document.title = title;
  $("kangaroo-worked-title").textContent = title;
  languages.setAttribute("aria-label", text.language);
  document.documentElement.lang = { ko: "ko", en: "en-SG", "zh-Hans": "zh-Hans-SG" }[locale];
  $("kangaroo-paper-intro").textContent = text.intro;
  loadButton.textContent = text.load;
  source.textContent = text.paper;
  openButton.textContent = text.worked;
  statusNode.textContent = typeof text[statusKey] === "function" ? text[statusKey](identity) : text[statusKey] || "";
  setupCloseButton.textContent = text.back;
  setupCloseButton.hidden = !embedded;
  statusNode.toggleAttribute("data-error", ["initError", "paperMismatch", "boardError"].includes(statusKey));
  loadButton.disabled = runtimeState !== "ready" || pdfLoading;
  input.disabled = runtimeState !== "ready" || pdfLoading;
  openButton.disabled = runtimeState !== "ready" || pdfLoading;
  retryButton.textContent = text.retry;
  retryButton.hidden = runtimeState !== "error" && statusKey !== "boardError";
  for (const label of languages.querySelectorAll("button")) {
    label.setAttribute("aria-pressed", String(label.dataset.locale === locale));
  }
}

function selectLocale(value) {
  locale = value;
  updateLabels();
  updateUrl();
}

function openRequestedBoard() {
  if (!pdf) {
    loadButton.focus();
    return;
  }
  showBoard().catch(() => {
    statusKey = "boardError";
    updateLabels();
  });
}

function receiveEmbeddedOpen(event) {
  if (!embedded || event.origin !== location.origin || event.source !== window.parent) return;
  const message = event.data;
  if (!message || typeof message !== "object" || message.type !== "gfield:kangaroo-board-open") return;
  if (!Object.hasOwn(copy, message.locale)) return;
  const maxNumber = form === "3-4" ? 24 : 30;
  if (!Number.isInteger(message.number) || message.number < 1 || message.number > maxNumber) return;
  grade = gradeForForm(message.grade ?? grade, form);
  locale = message.locale;
  number = message.number;
  updateLabels();
  updateUrl();
  if (runtimeState === "loading") {
    pendingOpen = true;
    return;
  }
  if (runtimeState === "ready") openRequestedBoard();
}

window.addEventListener("message", receiveEmbeddedOpen);

async function initializePaperRuntime() {
  try {
    if (registeredYear && !selectedBoardModule) throw Error("missing registered paper module");
    if (selectedBoardModule) {
      if (selectedBoardModule.usesCyprusData) await import(CYPRUS_BOARD_DATA_URL);
      await selectedBoardModule.load();
      if (!window[selectedBoardModule.globalName]) throw Error("missing selected board data");
    }
    await import(KANGAROO_PRACTICE_URL);
    await import(PAPER_BOARD_URL);
    const kangarooPractice = window.GFIELDKangarooPaperPractice;
    if (!kangarooPractice) throw Error("missing practice registry");
    const registeredEdition = kangarooPractice.editionFor(requestedYear, form);
    if (registeredYear && !registeredEdition) throw Error("selected board was not registered");
    year = registeredEdition ? Number(requestedYear) : 2025;
    paper = registeredEdition ? registeredPaper(registeredEdition) : papers2025[form];
    practicePublisher = kangarooPractice.editionFor(year, form)?.publisher || "us";
    exam = window.GFIELDKangarooPaperLibrary.paperFor(paper.grade, year);
    if (!exam) throw Error("missing selected source paper");
    scoringPublisher = exam.officialKey ? exam.printPublisher : "us";
    edition = editionForPublisher(scoringPublisher);
    practiceCompletion = kangarooPractice.referenceFor(year, form, 1)
      && window.GFIELDSimilarPracticeCompletion?.kangaroo(year, form, practicePublisher);
    source.href = exam.printEditionUrl || exam.paperUrl;
    runtimeState = "ready";
    statusKey = undefined;
  } catch {
    runtimeState = "error";
    statusKey = "initError";
  }
  updateLabels();
  if (runtimeState === "ready" && pendingOpen) {
    pendingOpen = false;
    loadButton.focus();
  }
  if (embedded) window.parent.postMessage({ type: "gfield:kangaroo-board-ready" }, location.origin);
  if (runtimeState === "ready" && input.files.length) await loadSelectedFile();
}

function inlineFractions(target, text) {
  const namespace = "http://www.w3.org/1998/Math/MathML";
  let start = 0;
  target.replaceChildren();
  for (const match of text.matchAll(/(\d+)\/(\d+)/gu)) {
    target.append(text.slice(start, match.index));
    const math = document.createElementNS(namespace, "math");
    const fraction = document.createElementNS(namespace, "mfrac");
    for (const value of match.slice(1)) {
      const term = document.createElementNS(namespace, "mn");
      term.textContent = value;
      fraction.append(term);
    }
    math.append(fraction);
    target.append(math);
    start = match.index + match[0].length;
  }
  target.append(text.slice(start));
}

async function getBoard() {
  if (board) return board;
  if (boardPromise) return boardPromise;
  boardPromise = (async () => {
    const eligible2025 = year === 2025;
    const eligible2019Cyprus = year === 2019 && exam.printPublisher === "cyprus";
    const eligible2022Cyprus = year === 2022 && ["7-8", "11-12"].includes(form) && exam.printPublisher === "cyprus";
    const eligible2023Cyprus = year === 2023 && ["3-4", "5-6", "11-12"].includes(form) && exam.printPublisher === "cyprus";
    const eligible2024Cyprus = year === 2024 && exam.printPublisher === "cyprus";
    const eligible2026Cyprus = year === 2026 && exam.printPublisher === "cyprus";
    const eligibleMawhibaSupplement = exam.printPublisher === "mawhiba"
      && ["2020:7-8", "2023:7-8", "2023:9-10"].includes(`${year}:${form}`)
      && MAWHIBA_SOLUTIONS[year]?.[form]?.examSha256 === paper.hash;
    let supplementalSolutionQuestions = null;
    if (eligible2025 || eligible2019Cyprus || eligible2022Cyprus || eligible2023Cyprus || eligible2024Cyprus || eligible2026Cyprus || eligibleMawhibaSupplement) {
      try {
        const referenceModule = await import("./competition/kangaroo-edition-solutions.js?v=14");
        const referenceBook = referenceModule.solutionBook(year, form);
        if (referenceBook?.examSha256 === paper.hash) supplementalSolutionQuestions = referenceBook.questions;
      } catch {
        // Supplementary references must never prevent the board from opening.
      }
    }
    const response = await fetch("./sasmo-real-paper.html?v=20261213-ask-step-1");
    if (!response.ok) throw Error("board unavailable");
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    const template = doc.querySelector("dialog#paper-board");
    if (!template) throw Error("missing board");
    const dialog = document.importNode(template, true);
    dialog.classList.add("kangaroo-worked-board");
    boardDialog = dialog;
    if (embedded) dialog.addEventListener("close", () => {
      window.parent.postMessage({ type: "gfield:kangaroo-board-close" }, location.origin);
    });
    document.body.append(dialog);
    const kangarooPractice = window.GFIELDKangarooPaperPractice;
    const completionOptions = practiceCompletion ? {
      hasPracticed(question) { return Boolean(pdf && practiceCompletion.has(question)); },
      onPracticeCorrect(question) { return Boolean(pdf && practiceCompletion.mark(question)); }
    } : {};
    const legacyMawhibaSolutions = MAWHIBA_SOLUTIONS[year]?.[form];
    const matchesLegacyMawhiba = legacyMawhibaSolutions?.examSha256 === paper.hash
      && exam.printPublisher === "mawhiba" && Boolean(exam.solutionUrl);
    const legacyMawhibaQuestionReferences = matchesLegacyMawhiba
      ? legacyMawhibaSolutions.pages.map(page => page === null ? null : ({
        url: exam.solutionUrl, language: "ar", page, choicesReordered: false
      }))
      : null;
    const solutionQuestions = supplementalSolutionQuestions
      ? supplementalSolutionQuestions.map((reference, index) => reference
        ?? (matchesLegacyMawhiba ? legacyMawhibaQuestionReferences[index] : null))
      : legacyMawhibaQuestionReferences;
    const officialSolutionRow = solutionQuestions ? document.createElement("p") : null;
    const officialSolutionLink = officialSolutionRow ? document.createElement("a") : null;
    function hideOfficialSolution() {
      officialSolutionRow.hidden = true;
      officialSolutionLink.removeAttribute("href");
      officialSolutionLink.removeAttribute("aria-label");
      officialSolutionLink.removeAttribute("hreflang");
      officialSolutionLink.textContent = "";
    }
    if (officialSolutionRow) {
      officialSolutionRow.className = "paper-board-official-solution";
      officialSolutionRow.hidden = true;
      officialSolutionLink.target = "_blank";
      officialSolutionLink.rel = "noopener noreferrer";
      officialSolutionRow.append(officialSolutionLink);
      dialog.querySelector('[data-board="explanation"]').after(officialSolutionRow);
      dialog.addEventListener("close", hideOfficialSolution);
    }
    board = window.GFIELDSASMOPaperBoard.create(dialog, locale, {
      ...completionOptions,
      formatText: inlineFractions,
      normalizeAnswer: kangarooPractice.normalizeAnswer,
      answerInputMode: kangarooPractice.answerInputMode,
      invalidAnswer: kangarooPractice.invalidAnswer,
      onLocale: selectLocale,
      renderStudyLink({ link, question: currentQuestion, locale: boardLocale, isFinalStep, isBoardMode, rasterReady }) {
        if (officialSolutionRow) {
          const sourceReference = solutionQuestions?.[currentQuestion - 1];
          if (isFinalStep && isBoardMode && rasterReady && sourceReference
            && !exam.officialKey?.voidedQuestions?.includes(currentQuestion)) {
            const displayLocale = solutionLocale(boardLocale);
            const language = sourceReference.language;
            const editionNote = KANGAROO_SOLUTION_EDITION_NOTES[sourceReference.editionNote]?.[displayLocale] || "";
            const label = sourceReference.choicesDiffer || editionNote
              ? `${KANGAROO_SOLUTION_CHOICES_DIFFER[displayLocale].prefix} (${KANGAROO_SOLUTION_SOURCE_LANGUAGES[language][displayLocale]})`
              : language === "ar" ? MAWHIBA_SOLUTION_LABELS[displayLocale].text
                : `${KANGAROO_SOLUTION_PREFIX[displayLocale]} (${KANGAROO_SOLUTION_SOURCE_LANGUAGES[language][displayLocale]})`;
            const text = label
              + (sourceReference.choicesReordered ? KANGAROO_SOLUTION_REORDERED_NOTE[displayLocale] : "")
              + (sourceReference.choiceLabelsDiffer ? KANGAROO_SOLUTION_CHOICE_LABELS_DIFFER_NOTE[displayLocale] : "")
              + (editionNote ? ` · ${editionNote}` : sourceReference.choicesDiffer ? KANGAROO_SOLUTION_CHOICES_DIFFER[displayLocale].suffix : "");
            const destination = new URL(sourceReference.url);
            if (Number.isInteger(sourceReference.page)) destination.hash = `page=${sourceReference.page}`;
            else destination.hash = "";
            officialSolutionLink.href = destination.href;
            officialSolutionLink.hreflang = language;
            officialSolutionLink.textContent = text;
            officialSolutionLink.setAttribute("aria-label", `${text}, ${language === "ar" ? MAWHIBA_SOLUTION_LABELS[displayLocale].newTab : OFFICIAL_SOLUTION_NEW_TAB[displayLocale]}`);
            officialSolutionRow.hidden = false;
          } else {
            hideOfficialSolution();
          }
        }
        link.removeAttribute("href");
        link.removeAttribute("aria-label");
        link.textContent = "";
        if (!isFinalStep || !isBoardMode || !rasterReady || scoringPublisher !== practicePublisher
          || exam.officialKey?.voidedQuestions?.includes(currentQuestion)) return false;
        const reference = kangarooPractice.referenceFor(year, form, currentQuestion);
        const tag = reference && window.GFIELDKangarooStudyTags?.tagFor(year, form, scoringPublisher, currentQuestion, reference.sourceConcepts);
        const related = tag && window.GFIELDConceptPaths?.studyForTags([tag]);
        if (!related) return false;
        const destination = new URL(related.node.href, location.href);
        const source = new URLSearchParams({ sourceProgram: "kangaroo", sourceYear: String(year), sourceForm: form,
          sourceQuestions: String(currentQuestion), study: "1", studyGrade: String(grade),
          conceptPath: related.path.id, conceptNode: related.node.id, locale: boardLocale || "ko" });
        for (const [key, value] of source) destination.searchParams.set(key, value);
        const displayLocale = boardLocale === "en-SG" ? "en" : boardLocale;
        const title = related.node.title[displayLocale] || related.node.title.ko;
        const label = displayLocale === "en" ? "Study" : displayLocale === "zh-Hans" ? "教材" : "교재";
        const newTab = displayLocale === "en" ? "opens in a new tab" : displayLocale === "zh-Hans" ? "在新标签页打开" : "새 탭에서 열기";
        link.href = destination.pathname + destination.search + destination.hash;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `${label} · ${title}\u00a0↗`;
        link.setAttribute("aria-label", `${label} · ${title} (${newTab})`);
        return true;
      },
      onQuestion(value) { number = value; updateUrl(); }
    });
    if (practiceCompletion) window.GFIELDSimilarPracticeCompletion.subscribe(() => board?.refreshPracticeStatus());
    return board;
  })().catch(error => {
    boardDialog?.remove();
    boardDialog = undefined;
    boardPromise = undefined;
    throw error;
  });
  try {
    return await boardPromise;
  } finally {
    boardPromise = undefined;
  }
}

async function showBoard() {
  if (runtimeState !== "ready" || !paper || !pdf) {
    loadButton.focus();
    return;
  }
  const [currentBoard, lessons] = await Promise.all([getBoard(), paper.lessons()]);
  currentBoard.setLocale(locale);
  const questionSelector = `[data-board="questions"] button[data-question="${number}"]`;
  if (boardDialog.open) {
    boardDialog.querySelector(questionSelector)?.click();
  } else {
    currentBoard.open({ title: exam.title, pdf, lessons,
      ...(selectedBoardModule && { answer: question => exam.officialKey?.voidedQuestions?.includes(question) ? "" : lessons[question]?.answer }) }, number);
  }
  if (embedded) boardDialog.querySelector(questionSelector)?.focus();
}

languages.addEventListener("click", event => {
  if (event.target.dataset.locale) selectLocale(event.target.dataset.locale);
});

if (embedded) window.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented || boardDialog?.open) return;
  event.preventDefault();
  setupCloseButton.click();
});
retryButton.addEventListener("click", () => location.reload());
loadButton.addEventListener("click", () => {
  if (runtimeState === "ready" && !pdfLoading) input.click();
});
openButton.addEventListener("click", async () => {
  if (runtimeState !== "ready") return;
  try {
    await showBoard();
    statusKey = undefined;
  }
  catch {
    statusKey = "boardError";
  }
  updateLabels();
});
async function loadSelectedFile() {
  if (runtimeState !== "ready" || pdfLoading) return;
  const [file] = input.files;
  input.value = "";
  if (!file) return;
  pdfLoading = true;
  statusKey = "loading";
  updateLabels();
  let candidate;
  try {
    if (paper.bytes ? file.size !== paper.bytes : file.size > 8 * 1024 * 1024) throw Error("paper-mismatch");
    const bytes = await file.arrayBuffer();
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    if (Array.from(hash, byte => byte.toString(16).padStart(2, "0")).join("") !== paper.hash) throw Error("paper-mismatch");
    const pdfjs = await import("./vendor/pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;
    candidate = pdfjs.getDocument({ data: bytes, isEvalSupported: false,
      standardFontDataUrl: new URL("./vendor/pdfjs/standard_fonts/", import.meta.url).href });
    const original = await candidate.promise;
    if (task) await task.destroy();
    task = candidate;
    pdf = original;
    candidate = null;
    openButton.hidden = false;
    await showBoard();
    statusKey = undefined;
  } catch (error) {
    if (candidate) await candidate.destroy();
    statusKey = error.message === "paper-mismatch" ? "paperMismatch" : "boardError";
  } finally {
    pdfLoading = false;
    updateLabels();
  }
}
input.addEventListener("change", loadSelectedFile);
updateLabels();
initializePaperRuntime();
