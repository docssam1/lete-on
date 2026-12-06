"use strict";
// 2026-11-29: 감사 증거 폴더 찾기(Windows·Mac 공통).
// 6-2 3단원 감사들은 원본 쪽 그림·독립 계산 결과(JSON)를 저장소 밖 증거 폴더에서 읽는다.
// 예전에는 Windows E:(또는 G:) 경로만 받아 Mac에서 돌 수 없었다. 이제는
//   1) 감사마다 정한 환경변수(예: HSE_EXAMPLE2_EVIDENCE_DIR) — 어느 OS의 절대 경로든 받는다(E:/G:도 그대로),
//   2) 없으면 HSE_EVIDENCE_ROOT/<묶음 폴더> — Mac 증거는 hselementary/question-bank/audit-evidence/의 빌더로 만든다,
//   3) 그래도 없으면 감사가 넘긴 예전 Windows 기본 경로
// 순서로 고른다. 증거 폴더는 저장소 밖이어야 한다(원본 PDF 렌더·채점본 그림이 저장소에 들어가지 않게).
const fs = require("node:fs");
const path = require("node:path");

const repoRoot = path.resolve(__dirname, "..", "..");

function isAbsoluteAnyOs(value) {
  return typeof value === "string" && (path.posix.isAbsolute(value) || path.win32.isAbsolute(value));
}

function insideRepo(value) {
  if (!path.isAbsolute(value)) return false;
  const relative = path.relative(repoRoot, path.resolve(value));
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

// 증거·출력 폴더로 쓸 수 있는 경로인지: 절대 경로이고 저장소 밖.
function isEvidencePath(value) {
  return isAbsoluteAnyOs(value) && !insideRepo(value);
}

// envNames: 문자열 또는 배열(앞에서부터 찾음), group: HSE_EVIDENCE_ROOT 아래 묶음 폴더 이름, legacy: 예전 Windows 기본 경로(없으면 생략)
function evidenceDir(envNames, group, legacy) {
  for (const name of [].concat(envNames || [])) {
    const value = process.env[name];
    if (value) {
      if (!isEvidencePath(value)) throw new Error(`${name} must be an absolute evidence path outside the repository: ${value}`);
      return value;
    }
  }
  const root = process.env.HSE_EVIDENCE_ROOT;
  if (root) {
    if (!isEvidencePath(root)) throw new Error(`HSE_EVIDENCE_ROOT must be an absolute path outside the repository: ${root}`);
    return group ? path.join(root, group) : root;
  }
  if (legacy) return legacy;
  throw new Error(`Set ${[].concat(envNames || []).concat("HSE_EVIDENCE_ROOT").join(" or ")} to an absolute evidence folder outside the repository`);
}

// 출력(스크린샷·결과) 폴더: 환경변수가 있으면 그 값, 없으면 증거 폴더 아래 out/<이름>.
function outputDir(envName, name) {
  const value = process.env[envName || "HSE_SCREENSHOT_DIR"];
  if (value) {
    if (!isEvidencePath(value)) throw new Error(`${envName || "HSE_SCREENSHOT_DIR"} must be an absolute path outside the repository: ${value}`);
    fs.mkdirSync(value, { recursive: true });
    return value;
  }
  const root = process.env.HSE_EVIDENCE_ROOT;
  if (!root || !isEvidencePath(root)) throw new Error(`Set ${envName || "HSE_SCREENSHOT_DIR"} or HSE_EVIDENCE_ROOT to an absolute folder outside the repository`);
  const dir = path.join(root, "out", name || "audit");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

// xml-js 위치: HSE_XML_PARSER_PATH, 없으면 Codex 런타임(USERPROFILE 또는 홈) 아래.
function xmlParserPath() {
  return process.env.HSE_XML_PARSER_PATH || path.join(process.env.USERPROFILE || require("node:os").homedir(), ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/xml-js");
}

module.exports = { evidenceDir, outputDir, isEvidencePath, xmlParserPath, repoRoot };
