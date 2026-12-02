# 황소 5-2 심화 2단원: PR #1613 제외 22유형 보완

## 범위와 원인

기준은 main `56f97eb2cd3a94bbcc2d49c0ee65568b8b2c01eb`이다. [PR #1613](https://github.com/docssam1/lete-on/pull/1613)은 제작한 70유형 중 48유형의 쉬움·어려움 각 3문항만 반영했다. 제외된 22유형은 분류표에서 `fixed-verified-pool`, `verifiedVariantCount: 9`로 지정되어 있어 3문항 묶음을 사용할 수 없었다.

최신 HANDOVER와 실제 index.html 로드 순서로 구성한 런타임에서 아래 22유형 모두 아직 난이도 풀이 없음을 확인했다. 이미 9+9문항이 있는 `practice-9-reading-similar`, `practice-71-count-similar`는 작업하지 않는다. `practice-17-three-groups-similar`는 job14의 제외 유형이므로 이번 범위에 포함하지 않는다.

`source-difficulty-pools.js`는 수정하지 않는다. 고정 풀의 길이는 분류표와 일치해야 하고, 현재 인덱스는 `Number(variant)`이다. 범위 밖 인덱스를 나머지 연산으로 되돌리지 않으므로 9문항을 선택했을 때 3문항이 반복되는 방식으로 개수를 맞추지 않는다.

## 완성 문항

아래 ID에는 공통 접두사 `5-2-u2-practice-`가 붙는다. 모든 행은 보통 9문항을 보존하고 **쉬움 9 + 어려움 9**를 추가한다.

| 번호 | 유형 ID 접미사 | 핵심 내용 | 새 문항 |
|---|---|---|---:|
| 3 | `3-shaded-similar` | 직사각형의 색칠한 넓이 | 18 |
| 6 | `6-distance-similar` | 시간 단위와 이동 거리 | 18 |
| 20 | `20-source-faithful-similar` | 분수와 자연수의 곱으로 나타낼 수 있는 수 | 18 |
| 25 | `25-inequality-similar` | 단위분수 곱의 엄격한 부등식 | 18 |
| 35 | `35-midpoint-similar` | 중점을 두 번 이은 정사각형의 넓이 | 18 |
| 44 | `44-train-similar` | 기차의 터널 완전 통과와 이동 거리 | 18 |
| 46 | `46-correction-similar` | 잘못 곱한 계산 바로잡기 | 18 |
| 47 | `47-sum-difference-similar` | 합과 차가 주어진 두 분수 | 18 |
| 48 | `48-area-change-similar` | 가로·세로 변화와 넓이 | 18 |
| 49 | `49-perimeter-similar` | 분수 조건과 직사각형의 둘레 | 18 |
| 50 | `50-matrix-similar` | 네 칸의 약속 계산과 거꾸로 계산 | 18 |
| 51 | `51-transport-similar` | 차례로 이동하고 남은 거리 | 18 |
| 52 | `52-fifths-similar` | 삼각형 변의 5등분과 색칠한 넓이 | 18 |
| 53 | `53-students-similar` | 여러 분수 조건으로 전교생 수 구하기 | 18 |
| 55 | `55-candy-similar` | 차례로 나누고 남은 사탕 | 18 |
| 56 | `56-marbles-similar` | 더 가져가거나 덜 가져간 구슬 | 18 |
| 57 | `57-equal-fractions-similar` | 남녀 학생 수의 분수만큼이 같을 때 | 18 |
| 58 | `58-growth-similar` | 매일 증가하는 식물의 키 | 18 |
| 59 | `59-segment-similar` | 이어진 선분의 분수 관계 | 18 |
| 60 | `60-perimeter-change-similar` | 가로 변화 전후 둘레 | 18 |
| 61 | `61-unit-fraction-similar` | 곱이 단위분수가 되는 가장 큰 단위분수 | 18 |
| 62 | `62-coprime-fractions-similar` | 기약분수·자연수 곱 조건의 모든 해 | 18 |
| 합계 | 22유형 | 쉬움 198 + 어려움 198 | **396** |

### 재사용한 자료와 풀이 기준

HANDOVER에 적힌 `scratchpad/diff-job15/build.py`와 제외된 최초 3+3문항은 저장소에 없고 PR은 이미 48유형만 담은 단일 커밋이다. 그 초안을 복구했다고 주장하지 않는다. 대신 저장소에 남아 있는 해당 유형의 생성 함수, 발문, 정답 구조, 풀이 및 SVG 함수를 재사용했다.

각 `*-build.cjs`는 원래 모듈을 별도 VM에서 평가할 때만 새 수치를 넣는다. 원래 모듈의 파일이나 보통 풀을 수정하지 않는다. 브라우저에는 사전 생성한 `*-a.js`, `*-b.js`, `*-c.js` 데이터만 추가하며 VM이나 빌드 도구를 실행하지 않는다.

쉬움은 작은 분모, 같은 분모, 단위분수, 간단한 시간 단위, 정수 결과를 중심으로 구성했다. 어려움은 통분·약분, 분자가 2 이상인 분수, 경계값, 여러 번의 곱셈, 대분수 길이와 넓이를 사용한다. 핵심 구조는 같은 유형으로 유지한다.

새 풀이는 초등 수준의 약분, 공배수, 같은 크기의 묶음, 거꾸로 계산을 사용한다. 중등 방정식이나 문자식의 이항을 사용하지 않는다. 분수로 나누는 계산 대신 자연수로 나눈 뒤 곱하는 방법을 설명한다. 학생 수·사탕·구슬은 최종 답뿐 아니라 매 단계의 개수가 자연수인지 검사한다.

### 출력 검사에서 고친 사항

- 35번 신규 18문항만 SVG `viewBox` 너비를 290에서 310으로 넓혔다. 인쇄 글꼴에서 `cm`이 그림 영역 오른쪽 밖으로 나가던 문제를 해결했고, 정사각형의 좌표·길이·답은 유지했다.
- 59번 어려움 8번째 신규 문항은 다마 길이를 35cm에서 40cm로 조정했다. 비례 SVG를 다시 생성하여 라·마 이름 간격을 약 19.56px에서 44.25px로 확보했다. 이에 맞는 정답은 73cm이다.
- 3번의 분자·분모 글자 상자 경고는 최종 PDF 확대 화면에서 실제 글자와 분수선이 분리되어 있음을 확인한다. 글꼴의 줄 상자와 실제 글자 획을 구분하며 경고를 삭제해 숨기지 않는다.

## 검증 방법

### 수학과 중복

- A 144문항은 제작자와 다른 검산자가 최종 발문과 실제 SVG의 치수를 읽어 분수로 계산한다. 20번은 원문 의도대로 **제시 분수 × 자연수 = 목록의 수**를 검사한다. 25번은 엄격한 `>`의 경계값을 검사한다.
- B 126문항은 최종 표·발문·SVG를 읽는 첫 검사와 다른 작성자의 완전 탐색·좌표 넓이 교차 검사를 모두 통과해야 한다.
- C 126문항은 별도 분수 계산과 다른 작성자의 전수 검사로 확인한다. 성장 일수는 시작을 0일로 두고 순방향으로 반복 계산한다. 단위분수는 더 큰 답이 없는지, 기약분수는 빠진 해가 없는지 확인한다.
- 각 난이도 9문항의 정답도 서로 다르다. 같은 유형의 보통 9문항과 신규 18문항의 발문 중복, 신규 396문항 사이 중복을 검사한다. 메타데이터의 인덱스만 바꾸어 중복을 숨기지 않는다.

### 런타임과 보존

`source-difficulty-job15-completion-audit.cjs`는 같은 index.html에서 새 데이터 3개만 뺀 기준 런타임과 추가한 런타임을 비교한다.

- 신규 396문항을 3개 시드에서 생성: **1,188건**.
- 5-2 심화 2단원의 보통 문항과 복사 유형: **2,583건**의 전체 생성 결과 동일.
- 기존 난이도 풀 **1,598유형** 동일.
- 분류표·ID·보통 문항 수 동일.
- 범위 밖 인덱스 **220건**에서 `null` 유지: 9문항의 선택을 나머지 연산으로 되돌리지 않음.
- 문제은행의 기존 구현 파일은 index.html의 새 스크립트 3줄 외에 변경하지 않음. 학생 기록·인증·DB 관련 코드와 스키마 변경 없음.

### 실제 브라우저와 A4

브라우저 검사는 외부 네트워크와 변경 요청을 차단한 로컬 서버에서 실행한다. 실제 계정이나 학생 기록을 읽거나 쓰지 않는다. 합성 학생 기록을 저장한 뒤 생성·풀이 열람·인쇄 전후에 값이 유지되는지 검사한다.

22유형 × 2난이도의 실제 UI에서 각각 9문항을 생성하고 인쇄 메뉴를 실행한다. 각 묶음은 4·4·1문항으로 나뉘어야 한다. 전체 396문항은 실제 앱이 만든 문항 DOM과 기존 A4 인쇄 CSS로 99쪽에 담으며 각 쪽 4문항을 확인한다. 문제와 풀이 모두 PC·모바일·인쇄에서 넘침, 답줄 침범, 그림 글자 잘림을 검사한다. 보통 22유형 × 9변형 × 3시드의 브라우저 생성 결과 594건도 별도로 비교한다.

전체 PDF의 쪽 크기, 문항 번호 누락·중복, 페이지 밖 글자를 기계 검사하고 여러 유형이 있는 쪽과 경고가 있던 그림을 렌더해 눈으로 확인한다. 최종 수치와 입력 해시는 `source-difficulty-job15-completion-validation.json`을 기준으로 한다.

## 재현 명령

저장소 루트에서 실행한다. 수학 검사에는 Node.js와 Python 3 표준 라이브러리만 필요하다.

```bash
node hselementary/question-bank/source-difficulty-job15-completion-a-build.cjs --check
node hselementary/question-bank/source-difficulty-job15-completion-b-build.cjs --check
node hselementary/question-bank/source-difficulty-job15-completion-c-build.cjs --check
python3 hselementary/question-bank/source-difficulty-job15-completion-a-audit.py
python3 hselementary/question-bank/source-difficulty-job15-completion-b-audit.py
python3 hselementary/question-bank/source-difficulty-job15-completion-b-crosscheck.py
python3 hselementary/question-bank/source-difficulty-job15-completion-c-audit.py
python3 hselementary/question-bank/source-difficulty-job15-completion-c-crosscheck.py
node hselementary/question-bank/source-difficulty-job15-completion-audit.cjs
```

브라우저 검사는 설치된 Playwright와 Chromium을 사용한다. `HSE_PLAYWRIGHT_PATH`, `HSE_CHROMIUM_EXECUTABLE`, `HSE_AUDIT_OUTPUT`으로 경로를 지정할 수 있다. 미지정 시 기본 모듈과 임시 출력 폴더를 사용한다. PDF 검사에는 PyMuPDF와 Pillow가 필요하다.

```bash
node hselementary/question-bank/source-difficulty-job15-completion-browser-audit.cjs
python3 hselementary/question-bank/source-difficulty-job15-completion-pdf-audit.py /path/to/audit-output
```

## 변경과 적용

신규 데이터 3개, 빌더 3개, 수학·통합·브라우저·PDF 감사, 검수 기록을 추가하고 index.html과 HANDOVER만 연결한다. `source-difficulty-pools.js`, `curriculum.js`, 기존 원문 생성기와 job15의 48유형을 수정하지 않는다.

이 작업은 별도 검수 브랜치의 변경이다. **사용자 승인 전 main 병합, 운영 배포, Actions 수동 배포 실행은 하지 않는다.**
