# plane-cut 감사 증거 빌더

6-2 3단원 개념탐구 4(평면으로 자른 쌓기나무)·Mission 3·예제 4-1 감사가 읽는 증거를 저장소 밖에 새로 만든다.

## 독립 계산(`methods/`, 앱 생성기·모델을 읽지 않음)
- 개념탐구 4 예시 2x2x2와 실제 문제 3x2x2: 꼭짓점 부호(`source-vertex-check.mjs`)와 분수 평면-상자 다각형(`source-layer-check.py`)을 칸마다 비교(`compare-source-results.mjs`). 인쇄된 동그라미 ①~④ 칸·선·단면이 계산과 같은지도 확인.
- 직육면체 3x2x2·4x3x3·5x4x4: 같은 두 방법(`rectangular-variants-*.mjs/py`)과 음성 대조(`rectangular-variants-compare.mjs`).
- Mission 3 정육면체 4·3·2: 꼭짓점 부호와 층별 2D 띠 클리핑(BigInt 유리수)(`cube-plane-independent.js`).
- 예제 4-1 모서리 중점 평면 2·3·4: 두 배 정수 좌표 부호(`calculate-signs.mjs`)와 분수 다각형(`calculate-polygons.py`), 비교(`compare-results.mjs`).

계산 결과: 3x2x2 잘린 7개(닿기만 1), 4x3x3 15개, 5x4x4 26개, Mission 3 4x4x4 16개(층별 위→아래 7, 5, 3, 1), 예제 4-1 3x3x3 19개.

## 원본에서 사람이 읽은 값(`build.cjs` 안 READING_* , 원본 PDF 36쪽=인쇄 38쪽, 37쪽=인쇄 39쪽)
- 개념탐구 4 예시: 2x2x2, 평면은 위 왼쪽 앞·위 오른쪽 뒤·아래 오른쪽 앞 꼭짓점, 2층 ①(0,1,0) ②(1,1,0) ③(1,1,1), 1층 ④(1,0,0), 위에서 본 선과 층 단면 경계, 제목 "2층/1층 단면 → 위에서 본 모습".
- 실제 문제: 3x2x2, A(3,2,2) B(0,2,0) C(3,0,0).
- Mission 3: 4x4x4, A 위 오른쪽 뒤, B 위 왼쪽 앞, C 아래 오른쪽 앞.
- 예제 4-1: 3x3x3, A~F가 놓인 모서리, 단면 선 A-B·C-D·E-F 점선, B-C·D-E·F-A 실선.
- 학생 손글씨·채점 표시는 쓰지 않았다.

## 실행
```sh
export HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2   # 저장소 밖
export HSE_PDFTOPPM=<pdftoppm 경로>   # PATH에 있으면 생략. 원본 PDF는 HSE_SOURCE_PDF_6_2로 바꿀 수 있음
node hselementary/question-bank/audit-evidence/plane-cut/build.cjs
cd hselementary/question-bank
for a in source-6-2-plane-cut-{models,reference,contracts,presentation,questions}-audit.js source-6-2-midpoint-cut-contracts-audit.js; do node $a; done
```
렌더·자른 그림은 `$HSE_EVIDENCE_ROOT/plane-cut/`에만 생긴다. Pillow(python3)가 필요하다. Windows에서는 예전처럼 `HSE_PLANE_CUT_EVIDENCE_DIR`·`HSE_MIDPOINT_SOURCE_EVIDENCE_DIR`에 E: 증거 폴더를 줘도 된다.
