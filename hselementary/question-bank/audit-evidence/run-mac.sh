#!/bin/zsh
# 2026-11-29: 6-2 3단원 감사 29개를 Mac에서 증거부터 새로 만들어 돌린다(예전에는 Windows E: 증거가 있어야 했다).
# 필요한 환경변수(없으면 아래 기본값):
#   HSE_EVIDENCE_ROOT  증거 폴더(저장소 밖). 원본 PDF 렌더·채점본 그림이 들어가므로 저장소·외부로 보내지 않는다.
#   HSE_SOURCE_PDF_6_2 6-2 심화 (정답수정).pdf 경로(묶음별 변수 HSE_PAINTED_SOURCE_PDF·HSE_STACK_PATTERN_SOURCE_PDF·HSE_SOURCE_PDF에도 넘긴다)
#   HSE_PDFTOPPM       pdftoppm 경로(PATH에 있으면 생략)
#   NODE·NODE_PATH·HSE_PLAYWRIGHT_PATH·HSE_CHROMIUM_EXECUTABLE  브라우저 빌더·감사용
# 사용: zsh hselementary/question-bank/audit-evidence/run-mac.sh [--skip-build]
set -u
here=${0:A:h}
bank=${here:h}
export HSE_EVIDENCE_ROOT=${HSE_EVIDENCE_ROOT:-$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2}
export HSE_SOURCE_PDF_6_2=${HSE_SOURCE_PDF_6_2:?"6-2 심화 (정답수정).pdf 경로(Drive 생각하는 황소 교재)를 HSE_SOURCE_PDF_6_2로 주세요"}
export HSE_PAINTED_SOURCE_PDF=${HSE_PAINTED_SOURCE_PDF:-$HSE_SOURCE_PDF_6_2}
export HSE_STACK_PATTERN_SOURCE_PDF=${HSE_STACK_PATTERN_SOURCE_PDF:-$HSE_SOURCE_PDF_6_2}
export HSE_SOURCE_PDF=${HSE_SOURCE_PDF:-$HSE_SOURCE_PDF_6_2}
node=${NODE:-node}
mkdir -p "$HSE_EVIDENCE_ROOT"
[[ -f "$HSE_SOURCE_PDF_6_2" ]] || { echo "6-2 원본 PDF가 없습니다: $HSE_SOURCE_PDF_6_2"; exit 2; }

if [[ "${1:-}" != "--skip-build" ]]; then
  echo "== 증거 만들기"
  python3 "$here/painted/build.py" || exit 1
  for group in plane-cut stack-pattern cut-missions cube-addition stack-operation; do
    [[ -f "$here/$group/build.cjs" ]] || continue
    $node "$here/$group/build.cjs" || { echo "빌더 실패: $group"; exit 1; }
  done
fi

audits=(
  polycube-helper-compatibility-audit.js
  source-6-2-painted-example2-models-audit.js source-6-2-painted-exploration-models-audit.js source-6-2-painted-example3-models-audit.js
  source-6-2-painted-mission5-models-audit.js source-6-2-painted-mission6-models-audit.js
  source-6-2-plane-cut-models-audit.js source-6-2-plane-cut-reference-audit.js source-6-2-plane-cut-contracts-audit.js
  source-6-2-plane-cut-presentation-audit.js source-6-2-plane-cut-questions-audit.js source-6-2-midpoint-cut-contracts-audit.js
  source-6-2-stack-pattern-models-audit.js source-6-2-t-pattern-example2-contracts-audit.js source-6-2-stair-mission1-contracts-audit.js
  source-6-2-border-mission3-contracts-audit.js
  source-6-2-colored-cut-mission1-contracts-audit.js source-6-2-colored-cut-mission1-questions-audit.js
  source-6-2-three-point-cut-mission2-contracts-audit.js source-6-2-three-point-cut-mission2-questions-audit.js
  source-6-2-layer-cut-mission3-contracts-audit.js source-6-2-four-vertex-cut-contracts-audit.js source-6-2-four-vertex-cut-questions-audit.js
  source-6-2-pentacube-mission4-models-audit.js source-6-2-pentacube-mission4-contracts-audit.js
  source-6-2-pentacube-mission4-renderer-compatibility-audit.js source-6-2-cube-addition-contracts-audit.js
  source-6-2-e4-final-missions-questions-audit.js
)
pass=0; fail=0
echo "== 감사 $(( ${#audits} + 1 )) 개"
cd "$bank"
for a in $audits; do
  if out=$(perl -e 'alarm 900; exec @ARGV' $node "$a" 2>&1); then pass=$((pass+1)); echo "PASS $a"; else fail=$((fail+1)); echo "FAIL $a :: $(print -r -- "$out" | tail -3 | tr '\n' ' ' | cut -c1-240)"; fi
done
# 쌓기 조작 학습 감사는 학습 화면을 브라우저로 연다: 감사용 정적 서버(HTTP/1.1)를 잠시 띄운다.
port=${HSE_STACK_OPERATION_PORT:-18960}
$node "$bank/audit-static-server.cjs" $port "${bank:h:h}" >/dev/null 2>&1 &
server=$!
sleep 1
a=source-6-2-stack-operation-learner-audit.js
if out=$(HSE_BASE_URL=http://127.0.0.1:$port/hselementary/question-bank/ perl -e 'alarm 1800; exec @ARGV' $node "$a" 2>&1); then pass=$((pass+1)); echo "PASS $a"; else fail=$((fail+1)); echo "FAIL $a :: $(print -r -- "$out" | tail -3 | tr '\n' ' ' | cut -c1-240)"; fi
kill $server 2>/dev/null
echo "== 통과 $pass · 실패 $fail"
[[ $fail -eq 0 ]]
