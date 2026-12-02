"use strict";
// 생성기 출력 바이트 호환 감사: 공개된 모든 유형 × 세 난이도 × variant 0~2를 시드 123456으로 만들어 sha256을 비교한다.
// 2026-11-29: 예전에는 먼저 `--checkpoint`로 before.json을 저장해 두어야만 돌았다(없으면 ENOENT로 실패).
//   이제 before.json이 없으면 git 버전 HSE_POLYCUBE_BASELINE_REF(기본 HEAD = 지금 커밋)의 question-bank를
//   임시 폴더에 풀어 같은 방법으로 기준을 만든다. 리팩터링을 검사할 때는 HSE_POLYCUBE_BASELINE_REF=origin/main처럼 바꾸기 전 버전을 준다.
//   기본값(HEAD)에서는 커밋된 생성기와 작업본 생성기가 따로 띄운 프로세스에서 같은 출력을 내는지(결정성·미커밋 변경 영향)를 본다.
const fs = require("node:fs"), path = require("node:path"), os = require("node:os"), crypto = require("node:crypto"), assert = require("node:assert/strict"), { execFileSync } = require("node:child_process");
const hash = bytes => crypto.createHash("sha256").update(bytes).digest("hex");

function record(dir) {
  require(path.join(dir, "runtime-availability-audit.js"));
  const api = window.HSE_GENERATORS, types = window.HSE_CURRICULUM.semesters.flatMap(s => s.units.flatMap(u => u.subunits.flatMap(s => s.types))).filter(t => !t.reviewLocked && api.generatorKey(t));
  const records = [];
  for (const type of types) for (const offset of [-1, 0, 1]) for (const variant of [0, 1, 2]) records.push({ id: type.id, sourceItemId: type.sourceItemId || null, offset, variant, sha256: hash(JSON.stringify(api.generate(type, 1, offset, 123456, variant))) });
  return { types: types.length, cases: records.length, records, generatorsSha256: hash(fs.readFileSync(path.join(dir, "generators.js"))) };
}

// 자식 프로세스 모드: 다른 폴더(기준 버전)의 출력을 JSON으로 낸다.
if (process.argv[2] === "--record-dir") {
  fs.writeFileSync(process.argv[4], JSON.stringify(record(path.resolve(process.argv[3]))));
  process.exit(0);
}

const { outputDir } = require("./audit-evidence-path.js");
const out = outputDir("HSE_SCREENSHOT_DIR", "polycube-helper-compatibility");
const file = path.join(out, "before.json");
const result = record(__dirname);

if (process.argv.includes("--checkpoint")) {
  assert(!fs.existsSync(file), "Preserve existing baseline");
  fs.writeFileSync(file, JSON.stringify(result, null, 2) + "\n");
  console.log(JSON.stringify({ status: "baseline-saved", types: result.types, cases: result.cases }));
  process.exit(0);
}

let before, baseline;
if (fs.existsSync(file)) {
  before = JSON.parse(fs.readFileSync(file, "utf8"));
  baseline = { kind: "checkpoint-file", file };
} else {
  const ref = process.env.HSE_POLYCUBE_BASELINE_REF || "HEAD";
  const repo = execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: __dirname, encoding: "utf8" }).trim();
  const rel = path.relative(repo, __dirname).split(path.sep).join("/");
  const commit = execFileSync("git", ["rev-parse", "--verify", `${ref}^{commit}`], { cwd: repo, encoding: "utf8" }).trim();
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "hse-polycube-baseline-"));
  try {
    const archive = execFileSync("git", ["archive", "--format=tar", commit, rel], { cwd: repo, maxBuffer: 1 << 30 });
    execFileSync("tar", ["-x", "-C", temp], { input: archive, maxBuffer: 1 << 30 });
    const recordFile = path.join(temp, "record.json");
    execFileSync(process.execPath, [__filename, "--record-dir", path.join(temp, rel), recordFile], { stdio: ["ignore", "ignore", "inherit"], maxBuffer: 1 << 30 });
    before = JSON.parse(fs.readFileSync(recordFile, "utf8"));
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
  baseline = { kind: "git-ref", ref, commit };
}

assert.equal(result.records.length, before.records.length, `case count changed: ${before.records.length} → ${result.records.length}`);
const changed = result.records.filter((item, index) => JSON.stringify(item) !== JSON.stringify(before.records[index]));
assert.equal(changed.length, 0, `generator output changed in ${changed.length} cases, e.g. ${changed.slice(0, 5).map(item => `${item.id}/${item.offset}/${item.variant}`).join(", ")}`);
const summary = { status: "passed-existing-output-byte-equivalence", baseline, types: result.types, cases: result.cases, beforeGeneratorsSha256: before.generatorsSha256, afterGeneratorsSha256: result.generatorsSha256 };
fs.writeFileSync(path.join(out, "result.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify({ status: summary.status, baseline: baseline.kind === "git-ref" ? `${baseline.ref} ${baseline.commit.slice(0, 9)}` : "checkpoint", types: result.types, cases: result.cases }));
