# painted 증거 빌더 (6-2 3단원 겉면을 칠한 쌓기나무)

대상 감사: `source-6-2-painted-example2-models-audit.js`, `-exploration-`, `-example3-`, `-mission5-`, `-mission6-models-audit.js`.

## 만드는 것
`$HSE_EVIDENCE_ROOT/painted/`(저장소 밖)에 감사가 읽는 이름 그대로 만든다.
- `_pages/pdf-34.png`, `pdf-35.png`: 원본 PDF 34·35쪽(인쇄 36·37쪽) 300dpi 렌더(pdftoppm)
- `example2/independent/{model,result}.json`, `example2/source/*.png`
- `exploration/independent/{model,result}.json`, `exploration/source/exploration.png`
- `example3/independent/{model,result}.json`, `example3/source/example3.png`
- `mission5/{model,result}.json`, `mission5/mission5-source.png` (`seal.files`에 sha256)
- `mission6/independent/result.json`, `mission6/variant-pool-result.json`, `mission6/mission6-source.png`

## 독립 계산(앱 생성기·모델·렌더러를 쓰지 않음)
- **그림 확인**: 사람이 읽은 높이표로 정육면체 칸을 직접 만들어 선 그림을 다시 그리고(먼 칸부터 면 칠하기), 원본 그림의 검은 선에 맞춰 아핀 카메라를 Nelder–Mead로 직접 구한다. 둘레 한 칸까지 넓혀 기둥 하나를 ±1 바꾼 모든 높이표와 비교해 원본 선이 읽은 높이표를 더 지지하는지 본다(그림으로 가를 수 없는 숨은 기둥은 따로 적고, 글에 개수가 있으면 개수로 배제).
- **예제 3-2**: 3×3×3 안에서 보이지 않는 14칸의 모든 부분집합(16384개)을 다시 그려 원본과 선 그림이 같은 입체를 모두 찾음 → 128개(숨은 7칸), 두 면 칠한 수 6·7·8·9. "바닥부터 빈틈없이"(C2)면 1개, 답 9. 칠은 원래 큰 정육면체 겉면만(빼낸 뒤 새로 드러난 면은 칠하지 않음). 검사 30개.
- **개념탐구 3**: 바닥 포함 모든 겉면 → 0~5면 2·11·15·13·3·0. 숨은 칸 19개(그림만으로 유일하지 않음), 바닥부터 쌓아도 뒤 벽 뒤 숨은 기둥이 가능(유일하지 않음), "모든 기둥 윗면이 보임"을 더하면 한 기둥 바꾸기 범위에서 1개.
- **예제 3-3**: 그림에서 센 칸 수 + 글의 350개로 X·D·H·홈 크기를 전수 → (8,7,7, 홈 2×3) 하나. 6방향 이웃 색칠(오른쪽·위·앞 빨강, 왼쪽·뒤 파랑, 바닥 없음) → 23, 200. 좌표 규칙으로 다시 셈, 반례 3개.
- **Mission 5**: 밑면 뺀 겉면 → 0~4면 5·10·8·9·3, 576 = 8×2×e² → e = 6, 부피 7560, 겉넓이 86×36 = 3096.
- **Mission 6**: 140 ÷ 바닥 28칸 = 높이 5(그림의 5층과 같음), 밑면 포함 → 한 면 44, 0면 12. 기둥별 옆 트인 방향 수로 다시 셈. 변형 높이 4·6도 같은 방법(변형 높이 목록만 앱 설계값을 받음).

## 원본에서 사람이 읽은 값 (`build.py`의 `SOURCE_READING`, 손글씨는 근거로 쓰지 않음)
- PDF 34쪽 예제 3-2 오른쪽 그림 높이표(앞→뒤) `[[3,1,0],[3,2,2],[3,3,3]]`
- PDF 34쪽 개념탐구 3 높이표(앞→뒤) `[[4,3,0,0],[4,3,2,1],[4,3,2,2],[4,4,4,4]]`
- PDF 34쪽 예제 3-3 칸 수: 앞면 가로 6·세로 7, 윗면 뒤 가로 8, 뒤 덩어리 오른쪽 옆면 4
- PDF 35쪽 Mission 5 높이표(뒤→앞) `[[1,2,2,2,2,3],[1,1,1,2,3,3],[0,1,1,2,2,2],[0,0,1,1,1,1]]`
- PDF 35쪽 Mission 6 바닥 모양(앞→뒤)과 층수 5
- 각 그림의 처음 카메라(꼭짓점 몇 개를 눈으로 읽음). 최종 카메라는 선 맞추기로 구함.

## 감사 쪽 바뀐 점
- E: 경로 검사 → `audit-evidence-path.js`의 `evidenceDir(예전 환경변수, "painted/<문항>")`. Windows에서 예전 환경변수(E:)를 주면 그대로 돈다.
- 예제 3-2 `model.source.path`는 증거 폴더 기준 상대 경로도 받는다.
- 카메라 비교(개념탐구 3·예제 3-3·Mission 6): Mac 증거는 원본 선에 다시 맞춘 카메라라 소수까지 같을 수 없어, 축척을 맞춘 뒤 각 성분 차이 ≤ 0.03칸으로 본다(현재 최대 0.014).

## 실행
```sh
export HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2
export HSE_PDFTOPPM=/경로/pdftoppm                       # PATH에 있으면 생략
export HSE_PAINTED_SOURCE_PDF="/…/6-2 심화 (정답수정).pdf"  # 기본값: Google Drive 생각하는 황소 교재 폴더
python3 hselementary/question-bank/audit-evidence/painted/build.py      # 약 25초, 문항 이름을 주면 그것만
for a in example2 exploration example3 mission5 mission6; do node hselementary/question-bank/source-6-2-painted-$a-models-audit.js; done
```
필요: python3 + numpy, scipy, Pillow, poppler `pdftoppm`.
