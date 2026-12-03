import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { levels, validateLevels } from "./levels.js";
import { text } from "./i18n.js?v=count-touch-20261203a";
import { readGameProgress, saveGameProgress } from "../../shared/profile-storage.js";
import { syncEvolution, celebrateEvolution, updateLevelBadge } from "../../shared/evolution.js?v=evolve4-20260720a";

validateLevels();

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const elements = {
  scene: $("#scene"),
  stars: $("#stars"),
  progress: $("#progress"),
  modelMode: $("#modelMode"),
  topMode: $("#topMode"),
  modelPrompt: $("#modelPrompt"),
  topBoardFrame: $("#topBoardFrame"),
  topBoard: $("#topBoard"),
  topHintRight: $("#topHintRight"),
  topHintBottom: $("#topHintBottom"),
  edgeHints: $("#edgeHints"),
  additionLine: $("#additionLine"),
  totalDisplay: $("#totalDisplay"),
  totalValue: $("#totalValue"),
  clearAnswer: $("#clearAnswer"),
  numberPrompt: $("#numberPrompt"),
  numberPad: $("#numberPad"),
  hint: $("#hint"),
  reset: $("#reset"),
  next: $("#next"),
  openLevels: $("#openLevels"),
  closeLevels: $("#closeLevels"),
  levelDialog: $("#levelDialog"),
  levelList: $("#levelList"),
  guide: $("#guide"),
  audio: $("#audio"),
  toast: $("#toast"),
  success: $("#success"),
  conceptTutorial: $("#conceptTutorial"),
  conceptMessage: $("#conceptMessage"),
  conceptSteps: $("#conceptSteps"),
  conceptNext: $("#conceptNext"),
  docssam: $(".docssam"),
  cubi: $(".cubi-sprite")
};

const countProgress = readGameProgress("countHeights");
const savedCountLevel = Number.isInteger(Number(countProgress.levelIndex))
  ? Number(countProgress.levelIndex)
  : Number(localStorage.getItem("count-heights-level")) || 0;
const state = {
  lang: localStorage.getItem("gfield-language") || "ko",
  levelIndex: Math.max(0, Math.min(4, savedCountLevel)),
  problemIndex: Math.max(0, Number(countProgress.problemIndex) || 0),
  mode: "model",
  cellAnswers: new Map(),
  totalAnswer: "",
  selectedKey: null,
  inputTarget: "cell",
  wrongKeys: new Set(),
  hintKey: null,
  hintsUsed: 0,
  wrongAttempts: 0,
  audioEnabled: localStorage.getItem("gfield-audio-muted") !== "true",
  solved: false,
  advanceTimer: null,
  tutorialStep: -1
};

const tutorialStorageKey = "gfield-count-heights-tutorial-v1";
const tutorialKeys = ["tutorialCount1", "tutorialCount2", "tutorialCount3"];

// Textbook-style "수 쓰기" edge hints: the max height per column/row (read
// off the 앞/오른쪽 옆 views) shown along the bottom/right of the top board.
// Off by default so kids solve from the model first; the child's choice
// persists across problems/sessions.
const edgeHintsStorageKey = "gfield-count-heights-edge-hints";
state.edgeHintsVisible = localStorage.getItem(edgeHintsStorageKey) === "true";

const currentProblem = () => levels[state.levelIndex].problems[state.problemIndex];
const cellKey = (x, z) => `${x},${z}`;
function occupiedCells() {
  const result = [];
  currentProblem().heights.forEach((row, z) => row.forEach((height, x) => {
    if (height > 0) result.push({ x, z, height, key: cellKey(x, z) });
  }));
  return result;
}

function format(key, values = {}) {
  return Object.entries(values).reduce(
    (value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)),
    text(state.lang, key)
  );
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach((node) => { node.textContent = text(state.lang, node.dataset.i18n); });
  $$('[data-lang]').forEach((button) => button.classList.toggle("active", button.dataset.lang === state.lang));
  updateAudioButton();
  updateProgress();
  renderLevelList();
  renderNumberPad();
  updatePrompt();
  renderModel();
  if (state.tutorialStep >= 0) renderConceptTutorial();
}

function updateAudioButton() {
  const label = text(state.lang, state.audioEnabled ? "audioOn" : "audioOff");
  elements.audio.textContent = state.audioEnabled ? "♪" : "∕";
  elements.audio.setAttribute("aria-label", label);
  elements.audio.setAttribute("title", label);
  elements.audio.setAttribute("aria-pressed", String(state.audioEnabled));
}

function updateProgress() {
  elements.progress.textContent = format("progress", {
    level: state.levelIndex + 1,
    current: state.problemIndex + 1,
    total: levels[state.levelIndex].problems.length
  });
  const stars = levels[state.levelIndex].stars;
  elements.stars.textContent = `${"★".repeat(stars)}${"☆".repeat(5 - stars)}`;
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

function preferredVoice() {
  const voices = speechSynthesis.getVoices();
  const locale = { ko: "ko", zh: "zh", ja: "ja", en: "en" }[state.lang];
  const maleNames = /injoon|hyunsu|bongjin|yunxi|yunyang|keita|ichiro|david|mark|guy|george|male/i;
  const femaleNames = /sunhi|xiaoxiao|nanami|zira|jenny|aria|susan|samantha|female/i;
  const matching = voices.filter((voice) => voice.lang.toLowerCase().startsWith(locale));
  return matching.find((voice) => maleNames.test(voice.name))
    || matching.find((voice) => !femaleNames.test(voice.name))
    || matching[0]
    || voices.find((voice) => !femaleNames.test(voice.name));
}

function speak(message) {
  if (!state.audioEnabled || !("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  const voice = preferredVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = { ko: "ko-KR", zh: "zh-CN", ja: "ja-JP", en: "en-US" }[state.lang];
  utterance.rate = state.lang === "en" ? 0.92 : 0.88;
  utterance.pitch = 0.9;
  speechSynthesis.speak(utterance);
}

function setGuide(key, shouldSpeak = true) {
  const message = text(state.lang, key);
  elements.guide.textContent = message;
  if (shouldSpeak) speak(message);
}

function updatePrompt() {
  const key = state.inputTarget === "total"
    ? "chooseTotal"
    : state.mode === "top" ? "chooseTopNumber" : "chooseNumber";
  elements.numberPrompt.textContent = text(state.lang, key);
}

function initializeExample() {
  if (state.levelIndex !== 0 || state.problemIndex !== 0) return;
  const first = occupiedCells()[0];
  if (first) state.cellAnswers.set(first.key, first.height);
}

function shouldShowConceptTutorial() {
  const forced = new URLSearchParams(window.location.search).get("tutorial") === "1";
  if (!forced && Number(new URLSearchParams(window.location.search).get("level")) > 1) return false;
  return state.levelIndex === 0
    && state.problemIndex === 0
    && (forced || localStorage.getItem(tutorialStorageKey) !== "done");
}

function renderConceptTutorial() {
  if (state.tutorialStep < 0) return;
  elements.conceptMessage.textContent = text(state.lang, tutorialKeys[state.tutorialStep]);
  elements.conceptNext.textContent = text(
    state.lang,
    state.tutorialStep === tutorialKeys.length - 1 ? "tutorialStart" : "tutorialNext"
  );
  elements.conceptSteps.replaceChildren();
  tutorialKeys.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.toggle("active", index === state.tutorialStep);
    dot.classList.toggle("done", index < state.tutorialStep);
    elements.conceptSteps.append(dot);
  });
}

function openConceptTutorial() {
  state.tutorialStep = 0;
  elements.conceptTutorial.hidden = false;
  document.body.classList.add("count-tutorial-active");
  renderConceptTutorial();
  window.setTimeout(() => speak(text(state.lang, tutorialKeys[0])), 220);
}

function advanceConceptTutorial() {
  if (state.tutorialStep < tutorialKeys.length - 1) {
    state.tutorialStep += 1;
    renderConceptTutorial();
    speak(text(state.lang, tutorialKeys[state.tutorialStep]));
    return;
  }
  state.tutorialStep = -1;
  localStorage.setItem(tutorialStorageKey, "done");
  elements.conceptTutorial.hidden = true;
  document.body.classList.remove("count-tutorial-active");
  speechSynthesis?.cancel();
}

function loadProblem() {
  state.problemIndex = Math.max(0, Math.min(levels[state.levelIndex].problems.length - 1, state.problemIndex));
  saveGameProgress("countHeights", {
    levelIndex: state.levelIndex,
    problemIndex: state.problemIndex,
    level: state.levelIndex + 1
  });
  clearTimeout(state.advanceTimer);
  elements.success.classList.remove("show");
  state.cellAnswers = new Map();
  state.totalAnswer = "";
  state.selectedKey = null;
  state.inputTarget = "cell";
  state.wrongKeys = new Set();
  state.hintKey = null;
  state.hintsUsed = 0;
  state.wrongAttempts = 0;
  state.solved = false;
  initializeExample();
  applyEdgeHints();
  updateProgress();
  renderTopBoard();
  renderAnswers();
  renderNumberPad();
  updatePrompt();
  renderModel();
  setGuide("guideStart", false);
  setCameraView("free");
  if (shouldShowConceptTutorial()) openConceptTutorial();
}

// The edge-hint toggle only makes sense in "top" mode (writing on the flat
// board) — hide it in "model" mode instead of leaving a dead button around.
function applyEdgeHints() {
  elements.topBoardFrame.classList.toggle("show-edge-hints", state.edgeHintsVisible);
  elements.edgeHints.classList.toggle("active", state.edgeHintsVisible);
  elements.edgeHints.setAttribute("aria-pressed", String(state.edgeHintsVisible));
  elements.edgeHints.hidden = state.mode !== "top";
}

function setMode(mode) {
  state.mode = mode;
  elements.modelMode.classList.toggle("active", mode === "model");
  elements.topMode.classList.toggle("active", mode === "top");
  elements.modelMode.setAttribute("aria-selected", String(mode === "model"));
  elements.topMode.setAttribute("aria-selected", String(mode === "top"));
  elements.modelPrompt.hidden = mode !== "model";
  elements.topBoard.hidden = false;
  elements.topBoard.classList.toggle("read-only", mode === "model");
  applyEdgeHints();
  renderTopBoard();
  renderModel();
  renderAnswers();
  renderNumberPad();
  updatePrompt();
  // Switching into the top-board view can change its box (model-prompt no
  // longer overlaps it), so re-measure once that layout settles.
  requestAnimationFrame(fitTopBoard);
  controls.enabled = true;
  $$(".camera-tools button").forEach((button) => {
    button.disabled = false;
  });
  if (mode === "top") setGuide("guideTop", false);
}

function selectCell(x, z, options = {}) {
  if (state.solved || currentProblem().heights[z]?.[x] <= 0) return;
  state.selectedKey = cellKey(x, z);
  state.inputTarget = "cell";
  state.hintKey = options.hint ? state.selectedKey : null;
  elements.totalDisplay.classList.remove("active", "wrong");
  renderTopBoard();
  renderModel();
  renderNumberPad();
  updatePrompt();
  setGuide(state.mode === "top" ? "guideTop" : "guideCell", false);
}

function selectTotal() {
  if (state.solved) return;
  state.inputTarget = "total";
  state.selectedKey = null;
  state.hintKey = null;
  elements.totalDisplay.classList.add("active");
  renderTopBoard();
  renderModel();
  renderNumberPad();
  updatePrompt();
}

function renderTopBoard() {
  const [width, depth] = currentProblem().board;
  const heights = currentProblem().heights;
  elements.topBoard.style.setProperty("--cols", width);
  elements.topBoard.dataset.cols = String(width);
  elements.topBoard.dataset.rows = String(depth);
  // Hint strips are siblings of the board (not descendants), so the column
  // and row counts they read via CSS var inheritance live on the frame.
  elements.topBoardFrame.style.setProperty("--cols", width);
  elements.topBoardFrame.style.setProperty("--rows", depth);
  elements.topBoard.replaceChildren();
  for (let z = 0; z < depth; z += 1) {
    for (let x = 0; x < width; x += 1) {
      const key = cellKey(x, z);
      const height = heights[z][x];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "top-cell";
      if (height === 0) {
        button.classList.add("empty");
        button.disabled = true;
      } else {
        button.textContent = state.cellAnswers.get(key) ?? "";
        button.classList.toggle("selected", key === state.selectedKey);
        button.classList.toggle("wrong", state.wrongKeys.has(key));
        button.classList.toggle("hint", key === state.hintKey);
        button.classList.toggle("example", state.levelIndex === 0 && key === occupiedCells()[0]?.key);
        button.setAttribute("aria-label", `${x + 1}, ${z + 1}`);
        if (state.mode === "top") {
          button.addEventListener("click", () => selectCell(x, z));
        } else {
          button.tabIndex = -1;
          button.setAttribute("aria-disabled", "true");
        }
      }
      elements.topBoard.append(button);
    }
  }
  renderEdgeHintCells(width, depth, heights);
  // Cells are built at their natural size first; measure once layout settles
  // so fitTopBoard reads real box dimensions instead of a pre-paint 0x0.
  requestAnimationFrame(fitTopBoard);
}

// 교재식 "수 쓰기" hint strips: the bottom strip mirrors what the 앞에서 본
// 모양 (front view) tells you — the tallest column in each x — and the right
// strip mirrors the 오른쪽 옆에서 본 모양 (right-side view) — the tallest
// column in each z. Always rendered; visibility is purely a CSS toggle so
// there's nothing to recompute when the child flips the hint switch.
function renderEdgeHintCells(width, depth, heights) {
  elements.topHintBottom.replaceChildren();
  for (let x = 0; x < width; x += 1) {
    let max = 0;
    for (let z = 0; z < depth; z += 1) max = Math.max(max, heights[z][x]);
    const cell = document.createElement("span");
    cell.className = "hint-cell";
    cell.textContent = String(max);
    elements.topHintBottom.append(cell);
  }
  elements.topHintRight.replaceChildren();
  for (let z = 0; z < depth; z += 1) {
    const max = Math.max(0, ...heights[z]);
    const cell = document.createElement("span");
    cell.className = "hint-cell";
    cell.textContent = String(max);
    elements.topHintRight.append(cell);
  }
}

// Picks the largest square cell that fits the measured top-board box, so
// kids get finger-sized targets instead of the old fixed 20-34px cells.
// When the edge hints are showing, the frame becomes a real (display:grid)
// box that wraps the board plus the two hint strips, so the fit must solve
// for (cols+1) x (rows+1) tracks against the FRAME's box, not the board's.
function fitTopBoard() {
  const board = elements.topBoard;
  const frame = elements.topBoardFrame;
  const hintsVisible = frame.classList.contains("show-edge-hints");
  // Which element carries the STABLE available box:
  //  - hints hidden: the frame is display:contents, so the board itself
  //    (width/height:100% of its layout slot) is the right thing to read.
  //  - hints visible: the frame is a shrink-to-fit grid, so its own client
  //    box is a FUNCTION of the current --cell-size — measuring it would be
  //    circular and ratchet the cells down on every call. Read its parent
  //    (the layout slot), whose size never depends on --cell-size.
  const box = hintsVisible ? frame.parentElement : board;
  if (board.hidden || !box || !box.clientWidth || !box.clientHeight) return;
  const cols = Number(board.dataset.cols) || 1;
  const rows = Number(board.dataset.rows) || 1;
  const totalCols = hintsVisible ? cols + 1 : cols;
  const totalRows = hintsVisible ? rows + 1 : rows;
  const computed = getComputedStyle(board);
  const padX = parseFloat(computed.paddingLeft) + parseFloat(computed.paddingRight);
  const padY = parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
  const gap = parseFloat(computed.gap || computed.columnGap) || 0;
  // The hint strips sit 5px clear of the board (.top-hint-* margins).
  const strip = hintsVisible ? 5 : 0;
  const cellFromWidth = (box.clientWidth - padX - strip - (totalCols - 1) * gap) / totalCols;
  const cellFromHeight = (box.clientHeight - padY - strip - (totalRows - 1) * gap) / totalRows;
  let cell = Math.floor(Math.min(cellFromWidth, cellFromHeight));
  cell = Math.max(24, Math.min(108, cell));
  // Set on the frame (an ancestor of the board either way) so both the board
  // and the hint strips inherit the same --cell-size.
  frame.style.setProperty("--cell-size", `${cell}px`);
}

function renderAnswers() {
  const values = occupiedCells().map(({ key }) => state.cellAnswers.get(key));
  elements.additionLine.replaceChildren();
  values.forEach((value, index) => {
    const number = document.createElement("span");
    number.textContent = value ?? "□";
    number.classList.toggle("blank", value == null);
    elements.additionLine.append(number);
    if (index < values.length - 1) {
      const plus = document.createElement("span");
      plus.textContent = "+";
      elements.additionLine.append(plus);
    }
  });
  const equals = document.createElement("span");
  equals.textContent = `= ${state.totalAnswer || "?"}`;
  elements.additionLine.append(equals);
  elements.totalValue.textContent = state.totalAnswer || "?";
}

function renderNumberPad() {
  elements.numberPad.replaceChildren();
  for (let value = 0; value <= 9; value += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(value);
    button.disabled = state.solved
      || (state.inputTarget === "cell" && (value > 4 || value === 0));
    button.addEventListener("click", () => enterNumber(value));
    elements.numberPad.append(button);
  }
  const value = state.inputTarget === "total"
    ? state.totalAnswer
    : state.cellAnswers.get(state.selectedKey);
  elements.clearAnswer.disabled = state.solved || value == null || value === "";
  elements.clearAnswer.setAttribute("aria-label", text(state.lang, "clearOne"));
}

function enterNumber(value) {
  if (state.solved) return;
  if (state.inputTarget === "cell") {
    if (!state.selectedKey) {
      showToast(text(state.lang, state.mode === "top" ? "selectCell" : "selectColumn"));
      return;
    }
    if (value > 4 || value === 0) return;
    state.cellAnswers.set(state.selectedKey, value);
    state.wrongKeys.delete(state.selectedKey);
    state.hintKey = null;
    const list = occupiedCells();
    const index = list.findIndex(({ key }) => key === state.selectedKey);
    const next = [...list.slice(index + 1), ...list.slice(0, index)].find(({ key }) => !state.cellAnswers.has(key));
    if (next) state.selectedKey = next.key;
  } else {
    const next = `${state.totalAnswer}${value}`.replace(/^0+(?=\d)/, "").slice(0, 2);
    if (Number(next) <= 64) state.totalAnswer = next;
    elements.totalDisplay.classList.remove("wrong");
  }
  renderTopBoard();
  renderAnswers();
  renderNumberPad();
  renderModel();
  checkAnswer();
}

function clearInput() {
  if (state.solved) return;
  if (state.inputTarget === "total") {
    state.totalAnswer = state.totalAnswer.slice(0, -1);
    elements.totalDisplay.classList.remove("wrong");
  } else if (state.selectedKey) {
    state.cellAnswers.delete(state.selectedKey);
    state.wrongKeys.delete(state.selectedKey);
  }
  renderTopBoard();
  renderAnswers();
  renderNumberPad();
  renderModel();
}

function checkAnswer() {
  if (state.solved) return;
  const occupied = occupiedCells();
  if (!occupied.every(({ key }) => state.cellAnswers.has(key))) return;
  if (state.totalAnswer === "") {
    selectTotal();
    setGuide("totalMissing", false);
    return;
  }

  const wrong = occupied.filter(({ key, height }) => state.cellAnswers.get(key) !== height);
  if (wrong.length) {
    state.wrongAttempts += 1;
    state.wrongKeys = new Set(wrong.map(({ key }) => key));
    state.hintKey = wrong[0].key;
    renderTopBoard();
    renderModel();
    showToast(text(state.lang, "heightWrong"));
    setGuide("heightWrong", false);
    return;
  }

  if (Number(state.totalAnswer) !== currentProblem().answer.total) {
    // Let a child finish a correct two-digit answer before giving feedback.
    // For example, entering 1 on the way to 12 is not a failed attempt.
    if (String(currentProblem().answer.total).startsWith(state.totalAnswer)) return;
    state.wrongAttempts += 1;
    elements.totalDisplay.classList.add("wrong");
    showToast(text(state.lang, "totalWrong"));
    setGuide("totalWrong", false);
    return;
  }
  completeProblem();
}

function completeProblem() {
  state.solved = true;
  awardPoints(`count-cubes:${currentProblem().id}`, 15);
  celebrateEvolution(syncEvolution(), state.lang);
  updateLevelBadge(state.lang, { left: "25%" });
  const phrases = state.hintsUsed === 0 && state.wrongAttempts === 0
    ? ["success", "successGood", "successPop"]
    : ["success", "successGood"];
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  elements.success.querySelector("strong").textContent = text(state.lang, phrase).toUpperCase();
  elements.success.classList.remove("show");
  void elements.success.offsetWidth;
  elements.success.classList.add("show");
  playSuccessBurstSound();
  setGuide("guideSuccess", false);
  renderNumberPad();
  state.advanceTimer = setTimeout(() => {
    elements.success.classList.remove("show");
    nextProblem();
  }, 1250);
}

function playSuccessBurstSound() {
  if (!state.audioEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const now = context.currentTime;
  const master = context.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.22, now + 0.018);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
  master.connect(context.destination);

  [196, 294, 392, 587].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = index === 0 ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.55, now + 0.22);
    gain.gain.setValueAtTime(index === 0 ? 0.34 : 0.18, now + index * 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38 + index * 0.025);
    oscillator.connect(gain).connect(master);
    oscillator.start(now + index * 0.018);
    oscillator.stop(now + 0.5);
  });
  window.setTimeout(() => context.close(), 650);
}

function awardPoints(rewardId, amount) {
  const rewarded = new Set(JSON.parse(localStorage.getItem("gfield-rewarded-games") || "[]"));
  if (rewarded.has(rewardId)) return;
  rewarded.add(rewardId);
  const points = Number(localStorage.getItem("gfield-points")) || 120;
  localStorage.setItem("gfield-points", String(points + amount));
  localStorage.setItem("gfield-rewarded-games", JSON.stringify([...rewarded]));
}

function giveHint() {
  if (state.solved) return;
  state.hintsUsed += 1;
  const target = occupiedCells().find(({ key, height }) => state.cellAnswers.get(key) !== height);
  if (!target) {
    selectTotal();
    showToast(text(state.lang, "totalWrong"));
    setGuide("totalWrong");
    return;
  }
  selectCell(target.x, target.z, { hint: true });
  showToast(text(state.lang, "guideHint"));
  setGuide("guideHint");
}

function nextProblem() {
  clearTimeout(state.advanceTimer);
  state.problemIndex = (state.problemIndex + 1) % levels[state.levelIndex].problems.length;
  loadProblem();
}

function resetProblem() {
  loadProblem();
  showToast(text(state.lang, "reset"));
}

function updatePrintWorksheetLink() {
  const link = $("#printWorksheetLink");
  if (!link) return;
  link.href = `../../cube-town/print.html?game=count-heights&level=${state.levelIndex + 1}`;
}

function renderLevelList() {
  elements.levelList.replaceChildren();
  levels.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.classList.toggle("active", index === state.levelIndex);
    const title = document.createElement("strong");
    title.textContent = format("levelName", { level: level.level });
    const stars = document.createElement("span");
    stars.textContent = "★".repeat(level.stars);
    const count = document.createElement("small");
    count.textContent = text(state.lang, "problemCount");
    button.append(title, stars, count);
    button.addEventListener("click", () => {
      state.levelIndex = index;
      state.problemIndex = 0;
      localStorage.setItem("count-heights-level", String(index));
      elements.levelDialog.hidden = true;
      loadProblem();
    });
    elements.levelList.append(button);
  });
}

// Three.js model
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf7e8cf);
scene.fog = new THREE.Fog(0xf7e8cf, 13, 24);
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(7.2, 6.3, 8.2);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
elements.scene.append(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false;
controls.minDistance = 6;
controls.maxDistance = 15;
controls.minPolarAngle = 0.12;
controls.maxPolarAngle = Math.PI / 2.06;
controls.target.set(0, 1.25, 0);

// Lighting matched to copy-build ("똑같이 쌓기"): neutral white sky/sun so the
// wood tone comes from the textures rather than a warm tint, at the same
// intensities. Shadow-camera bounds stay wider (±7) because count-heights
// boards go up to 5×5.
scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d5cd, 2.2));
const sunlight = new THREE.DirectionalLight(0xffffff, 2.4);
sunlight.position.set(5, 8.5, 4);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(1024, 1024);
sunlight.shadow.camera.left = -7;
sunlight.shadow.camera.right = 7;
sunlight.shadow.camera.top = 7;
sunlight.shadow.camera.bottom = -7;
scene.add(sunlight);

const modelGroup = new THREE.Group();
scene.add(modelGroup);

function createWoodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const base = context.createLinearGradient(0, 0, 512, 512);
  base.addColorStop(0, "#fff7e7");
  base.addColorStop(0.46, "#f0d4a5");
  base.addColorStop(1, "#d9b57e");
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let line = 0; line < 76; line += 1) {
    const y = 18 + line * 6.5 + Math.sin(line * 1.7) * 6;
    context.beginPath();
    context.moveTo(-20, y);
    for (let x = -20; x <= 540; x += 18) {
      context.lineTo(x, y + Math.sin(x * 0.036 + line) * 3.6 + Math.sin(x * 0.012 + line * 0.4) * 2.4);
    }
    context.strokeStyle = line % 3 === 0 ? "rgba(115,78,39,.095)" : "rgba(255,255,245,.24)";
    context.lineWidth = line % 3 === 0 ? 1.15 : 0.9;
    context.stroke();
  }
  for (let knot = 0; knot < 34; knot += 1) {
    context.beginPath();
    context.ellipse(44 + (knot * 83) % 432, 38 + (knot * 117) % 420, 20, 6, knot, 0, Math.PI * 2);
    context.strokeStyle = "rgba(105,70,35,.07)";
    context.lineWidth = 1;
    context.stroke();
  }
  const glow = context.createRadialGradient(160, 120, 20, 160, 120, 420);
  glow.addColorStop(0, "rgba(255,255,255,.18)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.1, 1.1);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

const cubeWoodTexture = createWoodTexture();
const boardWoodTexture = createWoodTexture();
boardWoodTexture.repeat.set(2.5, 2.5);
const insetWoodTexture = createWoodTexture();
insetWoodTexture.repeat.set(2, 2);
const cubeGeometry = new RoundedBoxGeometry(0.96, 0.96, 0.96, 5, 0.075);
const cubeMaterial = new THREE.MeshStandardMaterial({
  color: 0xfff5df,
  map: cubeWoodTexture,
  roughness: 0.56,
  metalness: 0.012,
  bumpMap: cubeWoodTexture,
  bumpScale: 0.012
});
const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry, 28);
const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x8b6840, transparent: true, opacity: 0.18 });
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let clickableObjects = [];
let pointerDown = null;

function clearModel() {
  modelGroup.traverse((object) => {
    if (object.userData.generatedTexture) object.material.map?.dispose();
    if (object.material && object.material !== cubeMaterial && object.material !== edgeMaterial) object.material.dispose?.();
    if (object.geometry && object.geometry !== cubeGeometry && object.geometry !== edgeGeometry) object.geometry.dispose?.();
  });
  modelGroup.clear();
}

function makeTextSprite(label, options = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  context.fillStyle = options.fill || "rgba(255,255,255,.97)";
  context.strokeStyle = options.stroke || "#2e9f83";
  context.lineWidth = options.selected ? 10 : 6;
  context.beginPath();
  context.arc(128, 64, 48, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.fillStyle = options.color || "#24313d";
  context.font = `900 ${options.small ? 34 : 56}px sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(String(label), 128, 65);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(options.small ? 1.7 : 1.15, options.small ? 0.85 : 0.58, 1);
  sprite.renderOrder = 30;
  sprite.userData.generatedTexture = true;
  return sprite;
}

// Front / right board labels engraved flat on the wooden frame, matching
// copy-build ("똑같이 쌓기") and shape-build — a dark-brown glyph with a light
// wood-tone glow, on a thin plane laid at the board's edge (no floating pill).
function makeBoardLabelPlane(label) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 112;
  const context = canvas.getContext("2d");
  context.fillStyle = "rgba(64, 38, 17, 0.95)";
  context.font = "950 58px 'Noto Sans KR', sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.shadowColor = "rgba(255, 247, 224, 0.82)";
  context.shadowBlur = 3;
  context.fillText(label, canvas.width / 2, canvas.height / 2 + 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.42), material);
  mesh.renderOrder = 902;
  mesh.userData.generatedTexture = true;
  return mesh;
}

function renderModel() {
  clearModel();
  clickableObjects = [];
  const [width, depth] = currentProblem().board;
  const centerX = (width - 1) / 2;
  const centerZ = (depth - 1) / 2;
  const gridSize = Math.max(width, depth);
  const traySize = gridSize + 1.96;
  const railSpan = gridSize + 1.32;
  const railOffset = gridSize / 2 + 0.62;

  const board = new THREE.Mesh(
    new RoundedBoxGeometry(traySize, 0.24, traySize, 8, 0.18),
    new THREE.MeshStandardMaterial({
      map: boardWoodTexture,
      color: 0xe7c28e,
      roughness: 0.58,
      metalness: 0.01,
      bumpMap: boardWoodTexture,
      bumpScale: 0.01
    })
  );
  board.position.y = -0.15;
  board.receiveShadow = true;
  board.castShadow = true;
  modelGroup.add(board);

  const railMaterial = new THREE.MeshStandardMaterial({
    map: boardWoodTexture,
    color: 0xd0a36b,
    roughness: 0.58,
    metalness: 0.01,
    bumpMap: boardWoodTexture,
    bumpScale: 0.009
  });
  [
    { x: 0, z: railOffset, sx: railSpan, sz: 0.18 },
    { x: 0, z: -railOffset, sx: railSpan, sz: 0.18 },
    { x: railOffset, z: 0, sx: 0.18, sz: railSpan },
    { x: -railOffset, z: 0, sx: 0.18, sz: railSpan }
  ].forEach((rail) => {
    const mesh = new THREE.Mesh(
      new RoundedBoxGeometry(rail.sx, 0.12, rail.sz, 5, 0.06),
      railMaterial
    );
    mesh.position.set(rail.x, 0.005, rail.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    modelGroup.add(mesh);
  });

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(gridSize + 0.28, gridSize + 0.28),
    new THREE.MeshStandardMaterial({
      map: insetWoodTexture,
      color: 0xdbe2d7,
      roughness: 0.9,
      bumpMap: insetWoodTexture,
      bumpScale: 0.0025
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.014;
  floor.receiveShadow = true;
  modelGroup.add(floor);

  const grid = new THREE.GridHelper(gridSize, gridSize, 0x8e6841, 0xc79b67);
  grid.position.y = 0.025;
  grid.material.transparent = true;
  grid.material.opacity = 0.88;
  modelGroup.add(grid);

  occupiedCells().forEach((cell) => {
    const wx = cell.x - centerX;
    const wz = cell.z - centerZ;
    for (let y = 0; y < cell.height; y += 1) {
      const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
      cube.position.set(wx, y + 0.5, wz);
      cube.castShadow = true;
      cube.receiveShadow = true;
      cube.userData = { kind: "column", x: cell.x, z: cell.z };
      cube.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
      modelGroup.add(cube);
      clickableObjects.push(cube);
    }

    const pick = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.9),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
    );
    pick.rotation.x = -Math.PI / 2;
    pick.position.set(wx, cell.height + 0.035, wz);
    pick.userData = { kind: "column", x: cell.x, z: cell.z };
    modelGroup.add(pick);
    clickableObjects.push(pick);

    const selected = state.selectedKey === cell.key && state.inputTarget === "cell";
    const hinted = state.hintKey === cell.key;
    const wrong = state.wrongKeys.has(cell.key);
    if (selected || hinted || wrong) {
      const marker = new THREE.Mesh(
        new THREE.RingGeometry(0.3, 0.49, 32),
        new THREE.MeshBasicMaterial({
          color: wrong ? 0xd9473f : hinted ? 0xf3bd23 : 0xef765e,
          side: THREE.DoubleSide,
          depthTest: false
        })
      );
      marker.rotation.x = -Math.PI / 2;
      marker.position.set(wx, cell.height + 0.055, wz);
      marker.renderOrder = 20;
      modelGroup.add(marker);
    }

    if (state.cellAnswers.has(cell.key)) {
      const label = makeTextSprite(state.cellAnswers.get(cell.key), {
        selected,
        stroke: wrong ? "#d9473f" : selected ? "#ef765e" : "#2e9f83"
      });
      label.position.set(wx, cell.height + 0.56, wz);
      label.userData = { kind: "column", x: cell.x, z: cell.z };
      modelGroup.add(label);
      clickableObjects.push(label);
    }
  });

  // Labels sit on the square wooden frame (rail is at gridSize/2 + 0.62),
  // laid flat like copy-build/shape-build rather than as floating billboards.
  const labelOffset = gridSize / 2 + 0.46;
  const frontLabel = makeBoardLabelPlane(text(state.lang, "front"));
  frontLabel.position.set(0, -0.01, labelOffset);
  modelGroup.add(frontLabel);
  const rightLabel = makeBoardLabelPlane(state.lang === "ko" ? "오른쪽" : state.lang === "zh" ? "右边" : state.lang === "ja" ? "右" : "Right");
  rightLabel.position.set(labelOffset, -0.01, 0);
  rightLabel.rotation.set(0, Math.PI / 2, 0);
  modelGroup.add(rightLabel);
  controls.target.set(0, Math.min(1.75, currentProblem().maxHeight * 0.42 + 0.4), 0);
  controls.update();
}

function setCameraView(view) {
  const max = currentProblem().maxHeight;
  if (view === "front") camera.position.set(0.2, Math.max(3.2, max + 1.5), 8.6);
  if (view === "right") camera.position.set(8.6, Math.max(3.2, max + 1.5), 0.2);
  if (view === "top") camera.position.set(0.01, 10.5, 0.01);
  if (view === "free") camera.position.set(7.2, Math.max(5.5, max + 2.2), 8.2);
  camera.lookAt(controls.target);
  controls.update();
}

function resizeScene() {
  const width = elements.scene.clientWidth;
  const height = elements.scene.clientHeight;
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  // Keep the whole wooden board visible in tall, narrow tablet panels.
  // Match the existing copy-build approach while retaining the orbit distance.
  const horizontalFit = THREE.MathUtils.radToDeg(2 * Math.atan(
    Math.tan(THREE.MathUtils.degToRad(21)) / camera.aspect
  ));
  camera.fov = Math.max(38, Math.min(90, horizontalFit));
  camera.updateProjectionMatrix();
}

function updatePointer(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

renderer.domElement.addEventListener("pointerdown", (event) => {
  pointerDown = { x: event.clientX, y: event.clientY };
});
renderer.domElement.addEventListener("pointerup", (event) => {
  if (!pointerDown) return;
  const moved = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
  pointerDown = null;
  if (moved > 8) return;
  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(clickableObjects, false)[0];
  if (hit?.object.userData.kind === "column") selectCell(hit.object.userData.x, hit.object.userData.z);
});

new ResizeObserver(resizeScene).observe(elements.scene);
// Separate observer for the top-board: orientation changes and on-screen
// keyboard/toolbar shifts resize it independently of the 3D scene. Also
// watch the frame itself, since with the edge hints showing IT is the box
// fitTopBoard measures, and its size can change independently of the board.
new ResizeObserver(fitTopBoard).observe(elements.topBoard);
new ResizeObserver(fitTopBoard).observe(elements.topBoardFrame);
function animate() {
  // Gently drifting sun, matching copy-build's living "sunlight".
  const time = performance.now() * 0.001;
  sunlight.position.x = 5 + Math.sin(time * 0.32) * 0.42;
  sunlight.position.z = 4 + Math.cos(time * 0.28) * 0.34;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

elements.modelMode.addEventListener("click", () => setMode("model"));
elements.topMode.addEventListener("click", () => setMode("top"));
elements.edgeHints.addEventListener("click", () => {
  state.edgeHintsVisible = !state.edgeHintsVisible;
  localStorage.setItem(edgeHintsStorageKey, String(state.edgeHintsVisible));
  applyEdgeHints();
  requestAnimationFrame(fitTopBoard);
});
elements.conceptNext.addEventListener("click", advanceConceptTutorial);
elements.totalDisplay.addEventListener("click", selectTotal);
elements.clearAnswer.addEventListener("click", clearInput);
elements.hint.addEventListener("click", giveHint);
elements.reset.addEventListener("click", resetProblem);
elements.next.addEventListener("click", nextProblem);
elements.audio.addEventListener("click", () => {
  state.audioEnabled = !state.audioEnabled;
  localStorage.setItem("gfield-audio-muted", String(!state.audioEnabled));
  updateAudioButton();
  if (state.audioEnabled) speak(elements.guide.textContent);
  else speechSynthesis?.cancel();
});
elements.openLevels.addEventListener("click", () => {
  renderLevelList();
  updatePrintWorksheetLink();
  elements.levelDialog.hidden = false;
});
elements.closeLevels.addEventListener("click", () => { elements.levelDialog.hidden = true; });
elements.levelDialog.addEventListener("click", (event) => {
  if (event.target === elements.levelDialog) elements.levelDialog.hidden = true;
});
$$('[data-view]').forEach((button) => button.addEventListener("click", () => setCameraView(button.dataset.view)));
$$('[data-lang]').forEach((button) => button.addEventListener("click", () => {
  state.lang = button.dataset.lang;
  localStorage.setItem("gfield-language", state.lang);
  applyLanguage();
  renderTopBoard();
  renderAnswers();
}));
window.addEventListener("keydown", (event) => {
  if (!elements.levelDialog.hidden) return;
  if (/^[0-9]$/.test(event.key)) enterNumber(Number(event.key));
  if (event.key === "Backspace" || event.key === "Delete") clearInput();
});

applyLanguage();
renderLevelList();
loadProblem();
resizeScene();
syncEvolution();                            // normalize/migrate on load (silent)
updateLevelBadge(state.lang, { left: "25%" }); // persistent top level badge (free zone above the left board)
