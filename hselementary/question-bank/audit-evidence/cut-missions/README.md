# cut-missions 증거 빌더 (6-2 3단원 개념탐구 4: 평면으로 자르기)

예전 Windows 증거 폴더 `E:/Codex/visualizations/.../source-6-2-u3-e4-review-20261014`와 같은 구조를
`$HSE_EVIDENCE_ROOT/cut-missions/`(저장소 밖)에 새로 만든다. 원본 렌더·자른 그림은 그 폴더에만 둔다.

## 독립 계산 (앱 생성기·모델·렌더러를 불러오지 않음)
- 모든 칸 분류는 두 방법으로 하고 서로 같아야 한다: ① BigInt 평면과 칸 꼭짓점 8개 부호, ② 칸 모서리 12개와 평면의 교점(정확한 유리수)으로 만든 단면 다각형(넓이가 있고 칸의 면 위가 아니면 잘림).
- Mission 1(색칠): 보이는 어두운 칸에서 반대편까지 이어진 막대로 어두운 칸 집합을 만들고, 100칸 각각 잘림·닿음을 센다 → `mission-4-1-variant-independent/result.json`.
- Mission 2(세 점): 칸별 단면 다각형·xz 투영 넓이·실제 넓이 제곱(유리수), 전체 단면 넓이, 조각 수(안 잘린 칸 + 잘린 칸×2). 원본은 안 보이는 칸 6개의 있고 없음 64가지를 모두 세어 답이 하나인지 확인 → `mission-4-2-independent/`.
- Mission 3(층별 단면): 층 판 [0,n]×[y,y+1]×[0,n]과 평면의 단면을 xz로 투영한 띠, 넓이, 윗면 자취 끝점 → `mission-4-3-independent/variant-result.json`.
- 예제 4-2(네 꼭짓점): `four-vertex/check-vertices.mjs`(BigInt 부호)와 `four-vertex/check-layers.py`(Fraction 교점 다각형)를 증거 폴더 `four-vertex-design/`에 복사해 실행, `compare-results.mjs`가 64칸 일치를 확인해 `verification.json`을 쓴다.
- 작성 변형(원본이 아닌 설계 입력)은 `build.cjs`의 `DESIGN`에 원본에서 바뀐 곳만 적었다.

## 원본에서 사람이 읽은 값 (`build.cjs`의 `READ`, 채점본 PDF를 150·300dpi로 렌더해 직접 확인)
- PDF 37쪽(인쇄 39쪽) Mission 1: 5×4×5, 앞면 어두운 칸(위→아래) 00010/11010/01010/01110, 윗면 x=3 띠, 옆면 없음, 가(0,4,5)·나(0,4,0)·다(5,0,0)·라(5,0,5), 채점 답 15.
- 같은 쪽 Mission 2: 3×2×4, ㄱ(0,2,0)·ㄴ(3,0,0)·ㄷ(3,2,4), 세 변 점선, 채점 답 12.
- 같은 쪽 Mission 3: 64개(4×4×4), A(4,4,4)·B(0,4,0)·C(4,0,0), 답 칸 4층·3층·2층·1층. 학생 손글씨 7·5·4·1, 합 16(계산은 7·5·3·1, 합 16 — 2층 손글씨만 다름).
- PDF 36쪽(인쇄 38쪽) 예제 4-2: 4×4×4, 가(0,4,3)·나(4,4,3)·다(0,0,0)·라(4,0,0), 네 변 모두 검은 점선, 채점 답 24.

## 기준 스냅샷(독립 계산이 아님)
`--checkpoint`로 만들던 두 기준 파일은 git 기록으로 재구성한다: 목록은 등록 직전 커밋 `6bd5ef98a~1`(잠금 상태),
Mission 1 원형 출력 해시는 `6bd5ef98a`의 예전 파일을 증거 폴더에 꺼내 실행. variant 0·보통 난이도 해시가 Windows 기준값(d90a4b…)과 같은지 빌더가 확인한다.

## 실행
```sh
export HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2
node hselementary/question-bank/audit-evidence/cut-missions/build.cjs   # HSE_SOURCE_PDF·HSE_PDFTOPPM·HSE_PYTHON으로 바꿀 수 있음(python3 + Pillow 필요)
cd hselementary/question-bank
for f in source-6-2-colored-cut-mission1-{questions,contracts}-audit.js source-6-2-three-point-cut-mission2-{questions,contracts}-audit.js \
  source-6-2-layer-cut-mission3-contracts-audit.js source-6-2-four-vertex-cut-{contracts,questions}-audit.js; do node "$f" || echo "FAIL $f"; done
```
출력은 `$HSE_EVIDENCE_ROOT/out/<이름>`(또는 HSE_SCREENSHOT_DIR), 예제 4-2는 `cut-missions/four-vertex-models`·`four-vertex-wrapper`에 쓴다.
Windows에서는 예전 환경변수(HSE_COLORED_CUT_EVIDENCE_DIR, HSE_THREE_POINT_EVIDENCE_DIR, HSE_FOUR_VERTEX_SOURCE_EVIDENCE_DIR 등)와 E: 경로가 그대로 동작한다.
