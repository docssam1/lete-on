# stack-pattern 증거 빌더 (6-2 3단원 쌓기나무 규칙)

대상 감사: `source-6-2-t-pattern-example2-contracts-audit.js`, `source-6-2-stair-mission1-contracts-audit.js`,
`source-6-2-border-mission3-contracts-audit.js`, `source-6-2-stack-pattern-models-audit.js`.

## 무엇을 만드나
`$HSE_EVIDENCE_ROOT/stack-pattern/`(저장소 밖)에 감사가 읽는 이름 그대로:
- `pdf-32-printed-34-source.png`, `pdf-33-printed-35-source.png`: 원본 PDF를 216dpi로 렌더한 쪽 그림(pdftoppm)
- `example2-2-original.png`(1450×430), `mission1-original.png`(780×670), `mission3-original.png`(826×745): 문항 영역을 잘라낸 그림(Pillow)
- `independent-pattern-review.md`: 독립 계산 보고서(4절 예제 2-2, 5절 Mission 1, 6절 Mission 3)
- `independent-results.json`, `evidence-manifest.json`: 계산값과 파일 sha256

## 독립 계산(앱 생성기·모델을 쓰지 않음)
- 예제 2-2: 맨 위층 T자 4칸에서 시작해 한 층 내려갈 때마다 세 갈래 끝에 한 개씩 붙이며 칸을 직접 만듦 → 4,11,21 / V(25)=1000, 1층 76 − 25층 4 = 72 (짝지어 더하기로 다시 확인)
- Mission 1: 앞 계단을 두고 뒤쪽 두 변에 차례 높이 기둥을 붙이며 칸을 직접 만듦 → 1,7,22 / V(5)=95, 층별 25,24,21,16,9 (높이 h 칸이 2h−1개인 셈으로 다시 확인)
- Mission 3: 테두리 + 안쪽 0·1 번갈이를 단계마다 다시 배치하고, 각 면의 이웃 칸을 보며 바닥을 뺀 노출 면을 셈 → 8,20,36 / 빈칸 1,5,13 / 도형 (10): 260개, 1068 cm², 차 808 (윗면+바깥 옆면+구멍 벽으로 다시 확인, 구멍 하나당 4면)

## 원본에서 사람이 읽은 값 (`build.cjs`의 `SOURCE_READING`)
- PDF 32쪽(인쇄 34쪽) 예제 2-2 그림 세 개의 높이표(T자, 가운데 칸 기둥 1·2·3층)
- PDF 33쪽(인쇄 35쪽) Mission 1 그림 세 개의 높이표(가장 낮은 앞 모서리 기준)
- PDF 33쪽(인쇄 35쪽) Mission 3 인쇄된 0·1 표 (1)(2)(3). 손글씨는 근거로 쓰지 않음.
빌더는 독립 구성의 1~3단계가 이 읽기와 칸마다 같은지 확인한다.

## 해시
생성기·모델에는 예전 Windows 증거 해시가 적혀 있어 Mac에서 바이트까지 같게 만들 수 없다.
감사는 증거 파일이 (1) 그 원본 해시 또는 (2) `expected-hashes.json`(이 빌더 결과를 기록한 값) 중 한 묶음과 같으면 받는다.
빌더는 `expected-hashes.json`을 쓰지 않고 비교만 한다(poppler·Pillow 판이 바뀌어 다르면 빌더가 실패로 알림 → 그림을 다시 확인한 뒤 사람이 갱신).

## 실행
```sh
export HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2
export HSE_STACK_PATTERN_SOURCE_PDF="$HSE_SOURCE_PDF_6_2"
export HSE_PDFTOPPM=/경로/pdftoppm   # PATH에 있으면 생략
node hselementary/question-bank/audit-evidence/stack-pattern/build.cjs
node hselementary/question-bank/source-6-2-stack-pattern-models-audit.js
node hselementary/question-bank/source-6-2-t-pattern-example2-contracts-audit.js
node hselementary/question-bank/source-6-2-stair-mission1-contracts-audit.js
node hselementary/question-bank/source-6-2-border-mission3-contracts-audit.js   # HSE_STACK_PATTERN_SOURCE_PDF 필요
```
Windows에서 예전처럼 `HSE_STACK_PATTERN_EVIDENCE_DIR=E:/...`를 주면 원본 증거로 그대로 돈다.
