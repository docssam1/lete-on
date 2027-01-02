### 2027-01-02 · 돌파 중1 시작 A·S 4회와 최종회

- Mac mini 외장 작업본 Codex. 초등 5·6학년 누적, 연습 150분, 각 30문항. 기존 중1-1 중간 편입 4회와 최종회와는 별개다. 기존 승인 목록에서 학생이 선택한 회차만 열 수 있다.
- 운영 보조 시험 함수 v145에 신규 회차별 9쪽 시험지와 5쪽 풀이를 PNG로 포함했다. 기존 서명과 회차 승인 확인 후 자료의 크기와 SHA-256을 검증한다. 기존 4회는 비공개 저장소를 그대로 사용한다.
- 학습 도우미 함수 v14는 새 120세트만 함수 내 비공개 JSON으로 읽는다. 기존 2,670세트는 비공개 버킷을 쓴다. 다음 배포 때는 비공개 파일을 보존하고 운영 번들과 대조한다. 원자료는 외장 work/remaining-mocks-20270102/dp-release에 있다.
- 360문항 독립 계산, 브라우저 모바일 화면에서 채점·오답·유사문제 인쇄, 회귀검사 32건을 통과했다. 운영 무인증 요청은 401·403으로 거부됨을 확인했다. 실제 학생 계정과 실물 인쇄는 미확인.

### 2027-01-02 · 고등선발 정답 버튼과 2단 시험지

- Mac 외장 작업본 `/Volumes/외장/GFIELD/work/hwangso-site-20261227/highselect-study`에서 Codex가 교재 디자인과 PDF 스킬을 적용했다. 대상은 `docssam1/lete-on`의 `main`과 GitHub Pages다.
- 학생은 맞은 문제 또는 틀린 문제만 표시한다. 번호 아래에 정답이 보이고, 버튼을 누르면 선택한 채점 방식에 따라 표시가 바뀐다. 기존 개별 O/X와 미확인 기록도 지원한다.
- 황소 아카이브 최종 모의고사 양식을 참고해 2단 시험지에 표지와 풀이 공간을 넣었다. 왼쪽 위·아래, 오른쪽 위·아래 순서로 한 쪽에 네 문제를 놓는다. 긴 문제는 한 쪽에 두 문제 또는 한 문제를 인쇄한다.
- 보관된 승인 자료의 74회 2,670문항을 대조했다. 원문·유사·응용 8,010개 모두 정답과 풀이가 있었다. 비공개 원본은 보존하고 수식 표시를 수정했다.
- 로컬 Chromium·WebKit의 모바일 화면에서 승인 자료와 모의 세션으로 74회 전부 채점, 진단, 오답·유사문제 인쇄를 검사했다. 검수 결과는 외장 작업 폴더 `hs-transfer-42-20261227/rounds/40/layout/types/revision/highcheck`에 있다. 실제 학생 계정 및 실물 프린터는 별도 확인 대상이다.

### 2026-12-27 · 필즈 더 클래식 해설 음성 게시 주소 분리 (Claude Sonnet 5.6)

- 이유: lete-on 게시 용량이 GitHub Pages 한도 1GB 를 넘었다.
- 화면(`study.js`·`concept-film/film-engine.js`)은 음성을 `https://docssam1.github.io/fields-voice/` 에서 부른다. lete-on 배포는 음성을 더 올리지 않는다.
- **음성을 만들고 올리는 방법은 그대로다**: `science-lab/audio/docssam/` 에 올리면 `docssam1/fields-voice` 가 매시간 확인해 필즈 음성(fcb·fcs·fcf)을 게시한다. 바로 반영하려면 그 저장소 Actions 를 직접 실행한다.
- `science-lab/audio/docssam/` 는 필즈 음성의 유일한 원본을 포함하므로 지우지 않는다.

### 2026-12-23 · 보딩스쿨 AMC 8 문제 그림 보정 16개 파일 메인 반영 (Claude CLI Sonnet 5.5)

- Mac 외장 작업본 `codex/boarding-ux16-release`에서 Claude CLI Sonnet 5.5가 직접 검수하고 커밋·푸시했다. GPT·Hermes·외부 API는 쓰지 않았다. 반영 대상은 `boarding-school-math` 아래 16개 파일(`competition-paper-review.html`, `prototypes/ink-2023-set1·2·4·5.js`, `ink-amc8-2018·2019·2020·2022·2024·2025·2026.js`, `ink-annual.js`, `study-desk.html`, `shared/contest-motion-loader.js`, `tests/amc8-printed-figures.test.cjs`)와 이 기록이다. 커밋 전 `origin/main`을 `--ff-only`로 최신화했고 겹치는 파일은 없었다.
- 검수 결과: 회전 전수검사 코드 지문 두 보고서 모두 `5934991d8139`. Chromium은 단위 4802(앱 회전 4800 + postflight 2)·WebKit은 4800 모두 통과, 두 엔진 각 33,792장면(첫 화면 9,600 + 판서 24,192), 합계 67,584장면. 확정 실패 0, 미완료 0. 회전 직후 첫 측정에서 경계가 안 맞아 140ms 뒤 재측정으로 통과한 장면은 Chromium 3,084건, WebKit 7,132건이다. WebKit 보고서는 검사기가 Chromium postflight를 필수로 보기 때문에 "부분 검사"로 표시되나, 48작업 전부·4,800단위 통과(보고서와 `wk-1223.log`)를 확인했다. 인쇄 그림 회귀 `tests/amc8-printed-figures.test.cjs` 11/11 통과. 24조합(8회×3언어) 첫 그림 잘림·글자 겹침 0건, 다만 2023년 18·25번에 10px의 작은 글자가 있고 일부 문항(2019년 4번, 2023년 22번 등)은 가장자리 근접·글자와 선 근접 표시가 남아 있다. 이전 검수 기록(`review.md`)의 세로 분수 실패는 `q17-spatial.md`와 최종 시험지 검사(11/11)에서 성공으로 대체됐다. 원본 PDF 접이식 별도 보기는 40/40 터치 성공, 짧은 화면에서는 일부 내부 스크롤이 있다.
- 한계: 실제 카카오톡 실기기·종이 출력 검수가 아니다(로컬 Chromium·WebKit 에뮬레이션). 공개 링크·서버 쪽 배포 상태는 이 기록에서 다루지 않는다. 검수 캡처·로그·보고서는 외장 검수 폴더 `boarding-ux-PNbMjn/kakao-rotation/fit/eight/sonnet-review-1223`에만 있고 Git에 넣지 않았다. 원본 PDF와 `node_modules`도 커밋하지 않는다.

### 2026-12-23 · 신나는 과학 방탈출(시범 한 주제)

- 같은 날 한 번 더: 두 방탈출 모두 미션마다 사건 둘 — 책 모드(과학 「자동차가 녹은 이유」 · 연산 「비밀 연구소의 보석 상자」)와 스토리 모드(과학 「빈방 커튼이 탄 이유」 · 연산 「불 꺼진 등대」). 첫 화면 「사건 고르기」.
- 같은 날 바뀜: 1번 미션을 책과 다른 유사 사건 「빈방 커튼이 탄 이유」로, 안쌤 목소리 추가, 탐구지와 연산 학습지를 사건 파일 꼴로 다시 디자인.

- 처음 화면 = 과학 섬(방 셋 + 주사위 탐험 「사라진 등대 열쇠」). 섬은 항구 · 산길 · 성벽 · 숲 · 출렁다리로 이어진 섬 셋 83칸(`land3d.js` · `party.js`), 두 차례마다 실험 대결, 놀이 다섯(`arcade.js`), 가게와 물건, 대결, 대포. 규칙 · 문제 · 저장은 `science-escape/DESIGN.md` 6절.
- `science-escape/` — **서른 미션을 모두 만들었다(2026-12-24)**: 에너지 · 물질 · 지구와 생명 방 열 개씩, 미션마다 사건 둘(책 모드 · 스토리 모드), 이야기 애니메이션 → 실험 게임 셋 · 미션 · 탐구지. 규칙과 이어 하는 법은 `science-escape/DESIGN.md`, 새 미션을 만드는 법은 `science-escape/m/README.md`.
- 공개 주소 `https://docssam1.github.io/lete-on/science-escape/`. 원장이 정할 것은 `DESIGN.md` 5절.

### 2026-12-23 · 신나는 연산 방탈출(새 프로그램, 시범 한 주제)

- `number-escape/` — 안쌤 교재 『신나는 연산 방탈출』의 미션 1 「비밀 연구소의 보석 상자」. 이야기 애니메이션 → 연산 게임 셋(튜토리얼 포함)·미션·학습지. 규칙과 이어 하는 법은 `number-escape/DESIGN.md`부터 읽는다.
- 공개 주소 `https://docssam1.github.io/lete-on/number-escape/` 배포 끝. 미션 1까지 하고 멈춤 — 남은 일과 원장이 정할 것은 `DESIGN.md` 4절.
- 교재 PDF와 교재 문제의 수는 저장소에 없다(공개 저장소).

### 2026-12-22 · 돌파 대치 중1-1 중간 편입 A·S 4회 및 최종회 학습 도우미

- Mac 외장 작업본 `codex/dp11-transfer-study-120-20261222`에서 OpenAI Codex와 GPT-6 Luna가 제작·검산. Supabase와 PDF 스킬을 사용했다. 2026-12-05 판본 네 회차(각 30문항, 150분)를 유지했다. A는 일차방정식 활용까지, S는 정비례·반비례까지다.
- 운영 `highselect-catalog` v13에 기존 2,550세트와 신규 120세트를 함께 반영했다. 4회와 최종회의 권한은 기존 시험 서버와 같은 학생 세션을 사용하는 `highselect-pages-dpm22-r31116-a`의 승인 목록에서 확인한다. 기존 응시 이력은 본인 응시 ID·시험 ID·버전·오답 상태가 일치해야 열린다.
- 비공개 저장소에서 신규 120개 파일의 크기와 SHA-256을 검증했다. 배포 후 학생 경로로 원문·유사·응용 360개 판서를 다시 받아 대조했다. 시험지 원도형 6곳에 단계별 강조선을 연결했다. 미로그인 상세 요청은 401, 임시 업로드 경로는 제거 후 POST 405를 확인했다. 다음 카탈로그 배포 전 운영 비공개 목록의 2,670세트가 보존되는지 확인한다. 비공개 목록과 문항, 풀이, 학생 정보는 Git에 넣지 않는다.
- 원문 120개 독립 재계산, 기존 A·S 2·3회 원문 120개와 이번 360개 문구 중복 없음. 학습 도우미·저장소 회귀 검사 16개 통과. 로컬 390px Chromium·320px WebKit에서 각각 360개 판서 확인. 운영에서도 같은 두 환경으로 4회차 모두 시험지 이동, O/X 저장, 진단지, 오답 3개 복습, 유사문제 2개 선택, 문제지와 풀이 인쇄 화면, 바로 학습과 그림 강조를 확인했다.
- 전 문항 오답으로 저장한 별도 검수 결과에서 원문과 유사문제 60개를 한꺼번에 출력했다. Chromium A4 PDF의 문항 순서·정답 분리를 대조했다. A 4회 13쪽, S 4회 13쪽, A 최종 13쪽, S 최종 14쪽. 검수 전용 계정 1개, 세션 1개와 응시 기록 12건을 제거하고 잔여 0건을 확인했다. 실제 단말과 종이 출력은 미확인이다.

### 2026-12-22 · AMC 8 최근 8회 문제 그림과 휴대폰 회전 검수

- Mac 외장 작업본 `codex/boarding-ux16-release`에서 진행했다. Hermes의 `gpt-6-luna`가 화면 배치와 그림 기준 검토, 2024년 질문 초안과 검수에 참여했다. OpenAI Codex(GPT-6)가 문항 대조와 교정, SVG·PDF 표시 수정, 회전 및 회귀 검사를 맡았다. 별도 스킬 사용 없음.
- 2018·2019·2020·2022~2026년 각 25문항의 첫 그림을 인쇄용 숫자와 기울임꼴 점 이름, 가는 선으로 정리했다. 2023년 7·16·24번, 2024년 6·11번 등은 좌표와 간격도 교정했다. 손글씨는 단계별 판서에 유지한다. 2024년 25문항에는 세 언어의 판서용 질문을 넣었다. 원문 PDF 자체는 보존한다.
- 실제 영어 PDF 8회의 원문 200개가 모두 표시되고 편집 시험지 페이지 경계 안에 배치됨을 확인했다. 2019년 25번은 뒤에 해당 회차의 해설 링크만 있는 한 쪽이 붙어도 원문이 열린다. 그 외 불확실한 뒷장은 기존 제한을 유지한다.
- 로컬 Chromium과 WebKit에서 한·영·싱가포르 중국어, 4가지 크기 조합별 세로→가로→지문 강조→세로 복귀를 검사했다. 첫 그림 19,200장면과 풀이 48,384장면을 합쳐 67,584장면 통과. 회전 직후 첫 측정에서 경계가 안 맞은 5,197장면은 140ms 후 재검사했다. 실제 카카오톡 실기기 및 종이 출력 검사는 포함하지 않았다.
- 재검사에는 `tests/amc8-printed-figures.test.cjs`와 `tests/amc8-tutor-rotation-all.cjs`를 사용한다. 그림 전후 비교와 결과표는 외장 검수 폴더 `boarding-ux-PNbMjn/kakao-rotation/fit/eight` 아래에 보관했다. 원문 PDF와 검사 캡처는 Git에 추가하지 않았다.

### 2026-12-22 · 보딩스쿨 질문 도우미 회전 시 지문과 판서, 현재 단계 함께 보기

- Mac 외장 작업본 `codex/boarding-ux16-release`에서 Hermes로 OpenAI API `gpt-6-luna`가 지문 강조와 화면 배치 초안을 작성했다. OpenAI Codex(GPT-6)가 화면 크기별 조정, 회전 시 높이 재계산과 문항 목록 복원, 답안표 넘침 수정 및 통합 검수를 맡았다. 별도 추가 스킬 없이 기존 Playwright 검사를 확장했다.
- 가로에서 지문을 항상 표시하고 ‘문제 강조’를 눌러도 그림 위를 가리지 않는다. 세로에서는 지문과 판서 다음에 현재 풀이가 오고, 재생·질문 등은 아래에서 연다. 667px 가로 폭에서 답안표가 넓어져 세로 복귀 후 화면 배율이 달라지는 문제도 수정했다.
- 로컬 192/192장면 통과. 2023 AMC 8 7번 3단계·25번 1단계 × 한국어·영어·싱가포르 중국어 × Chromium·WebKit × 4가지 크기 조합 × 세로·가로·지문 강조·세로 복귀를 검사했다. 390×680 ↔ 844×270은 앱 도구 막대를 감안한 크기다. `tests/tutor-landscape.test.cjs`는 두 엔진 각 31건 통과, 관련 판서·시험지·도우미 선별 검사 29건 통과. 실물 휴대폰의 카카오톡 앱은 연결되지 않아 확인하지 못했다.
- 운영 반영 후 확인할 파일은 `boarding-school-math/competition-paper-review.html`, 같은 이름의 CSS, `shared/paper-tutor.css` 및 `shared/paper-tutor.js`다. 해당 버전이 서비스되는지 대조하고 같은 192장면을 다시 검사한다. 캡처·비교표는 Mac 외장 검수 폴더에 보관하며 Git에는 올리지 않는다.

### 2026-12-22 · 보딩스쿨과 안쌤 학습 화면 검수 16건

- Mac 외장 작업본 `codex/boarding-ux16-release`에서 OpenAI Codex(GPT-6)가 보딩 14건과 안쌤 2건을 분담해 수정하고 통합 검수했다. UI/UX Pro Max와 지필드 디자인 기준을 참고했다. 요청에 따라 Mac Hermes의 OpenAI API `gpt-6-luna`가 마지막 검토와 시험·판서 검사의 WebKit 선택 코드를 작성했고 Codex가 대조·적용했다.
- 보딩은 새 시험과 이어 풀기를 나누고 초기화·부분 제출 확인을 추가했다. 2023 AMC 8의 1번과 24번만 응답했을 때 제출 결과와 이력에서 답안 2/25, 정답 1, 오답 1, 미응답 23을 확인했다. 질문 도우미의 회차별 위치 복원, 회전 뒤 그림과 현재 풀이 배치, 유사문제와 오답 연결을 확인했다.
- 학년 주소는 성장 지도로, KMO의 회차 선택은 기출 화면으로 연결된다. AMC 8 최근 8회 일정과 원본 언어를 선택 전에 안내한다. 홈의 순서 편집, 유형 연습, 교재실과 온라인 학습을 정리하고 다른 네 과정의 수업 진입 오류도 고쳤다. 한국어·영어·싱가포르 중국어 교재 PDF 경로 84개를 대조했다. 번역 원고·기출·교재 PDF 자체는 바꾸지 않았다.
- 안쌤 경시사고력은 별도 저장소 `anssaem-geometry-advisor`의 `15efbea`와 `d07768a`로 배포했다. 미채점, 모두 정답, 한 문제 오답을 구분한다. 가로 판서와 채점 흐름을 운영 주소에서 320·390·844·1280px, Chromium·WebKit으로 확인했다.
- 보딩은 Chromium 402건 통과 후 568×320 영어·중국어 검사를 추가했다. 최종 판서 24건, WebKit 선별 31건 통과. `boarding-school-math/tests` 안의 `boarding-navigation-browser`, `competition-paper-review-browser`, `tutor-landscape`는 `GFIELD_NAV_QA_ENGINE=webkit` 설정을 지원한다. 운영 배포 후 `GFIELD_NAV_QA_BASE`로 화면 경로를 다시 확인한다. 휴대폰 실기기와 카카오톡 인앱 브라우저는 미확인이다.

### 2026-12-22 · 모의고사 진단지와 오답 학습 연결

- Mac 외장 작업본 `codex/diagnostic-similar-fractions-20261222`에서 OpenAI Codex(GPT-6)가 학생 화면, 학습 도우미, 수식, 배포 파일 구성을 나눠 구현하고 통합 검수했다. frontend-design, ui-ux-pro-max 및 지필드 디자인 시스템을 참고했다.
- GitHub Pages의 학생 진단지는 `highschool-selection/public/exam-entry.js`에서 생성한다. `login.html#result=…`와 `study/#attempt=…`를 연결한다. 별도 인증을 쓰는 `report.html`은 같은 보고서의 오답 학습 내용으로 이동한다. 공개 배포 폴더는 `scripts/stage-public-intro.cjs`로 만들며 허용된 학생용 파일만 포함한다. 학습용 수식 도구와 학생 자료 연결 코드가 모두 앱보다 먼저 로드되어야 한다.
- 회차별 최근 기록과 재응시, 오답 번호판, 원문·유사문제·응용문제 전환, 풀이 단계 복원, 미확인 분리, 종류별 수량과 문항을 지정하는 인쇄를 확인했다. 번호와 단계는 같은 학습 화면을 사용하는 동안 유지한다. 실제 학생 정보와 시험지 원본, 채점 및 접근 권한은 변경하지 않았다.
- 배포 전 관련 검사 121건 통과. Chromium에서 모의 응시로 320·390·768·1440px와 가로 화면을 검사했다. 오답 10개와 유사문제 10개를 선택해 A4 문제지·정답 풀이를 각각 검수했다. 실기기 Safari와 실물 프린터는 미확인이다.
- PR #1692 배포 성공 후 운영 파일 11개가 검수본과 일치했다. WebKit에서 인쇄 수량 선택칸이 23px로 줄어드는 현상을 재현해 학습 도우미의 학원 필터와 수량 선택칸에 44px 이상의 높이를 명시했다. 수정본에서 Chromium과 WebKit의 320·390·1440px 모의 응시, 오답 이동, 수량 변경, 자료 누락 후 재시도와 인쇄 검사가 통과했다. WebKit 재검사는 highschool-selection에서 `HIGHSELECT_WEBKIT=1 node --test tests/study-desk-browser.test.cjs`로 실행한다.

### 2026-12-21 · Algebra 1 차시별 심화 문제집

- 외장 저장소 작업 브랜치 `codex/algebra1-advanced-edition-20261221`에서 진행했다. Claude Max Sonnet CLI로 문항·번역 초안을 만들고 Codex가 수학·렌더링을 검수했다. 5개 단원 32차시에 자체 심화 문항 1개씩과 교사용 답·풀이를 추가했다. 기존 본교재 306문항, 워크북 320문항, 심화 32문항을 학생용 한 권과 교사용 한 권에 단원별로 배치했다.
- 본교재 단원, 같은 단원의 워크북, 그 단원의 심화 문항 순서로 엮었다. 문제·답·풀이를 한국어·영어·싱가포르 간체 중국어로 제공한다. 통합본 표지는 짙은 초록과 금색을 사용해 단원 안내와 문항 규모를 보여 준다.
- `boarding-school-math/algebra1-print/`에 통합 A4 PDF 6종을 만들었다. 학생용은 언어별 252쪽, 658문항이고 교사용 정답·풀이본은 85쪽이다. 별도 심화 문제집 38쪽도 교재실과 온라인 차시에서 열 수 있다.
- 테스트 5건 통과. 세 언어·학생/교사용 통합본의 쪽수와 A4 크기를 확인하고, 표지·워크북 단원 안내·심화 문제 쪽을 렌더링해 대조했다. 데스크톱과 390px 세로·844px 가로 화면에서 가로 넘침, 차시 심화 진입, 영어·중국어 전환도 확인했다.
- 통합 교재 링크와 최신 PDF는 `print-library.html`에 반영했다. 원격 `main`에 반영하고 GitHub Pages 배포 성공을 확인했다.

### 2026-12-20 · KMO 개념 정리와 손글씨 풀이

- GitHub의 안쌤 화학대회 교실에서 학습 메뉴, 영역 탐색, 판서와 진단에서 유사문제로 이동하는 구성을 살펴봤다. 외장 Mac의 KMO 화면에 개념 정리, 기출·채점, 복습 진단을 연결하고 프런트엔드 디자인 스킬을 적용했다. [안쌤 화학대회 교실 저장소](https://github.com/docssam1/anssaem-chemistry)
- 대수·정수·기하·조합의 자체 개념 수업 9개에 세 언어 설명, 손글씨 수식의 단계별 보기, 같은 개념의 연습과 정답 확인을 넣었다. 함수는 문제 그래프 위에 두 직선, x좌표 보조선, 교점을 순서대로 그린다. 기하는 문제 그림의 닮은 삼각형과 넓이 또는 원의 접선과 반지름 표시가 단계별로 바뀐다. 일차함수와 닮음 연습에도 자체 그림을 넣었다. Gaegu는 OFL 고지와 함께 포함했다.
- 복습 진단에는 같은 회차의 영역별 분모와 득점, 먼저 복습할 개념, 1차 오답·미응답과 2차 0점·부분점수 필터를 넣었다. 검수한 2026년 1차 가형 2·3·5·12번은 해당 개념을 연결하고, 다른 영역 태그는 영역 복습으로 표시한다. 문항에서 열면 회차와 번호를 유지한다. 공식 시험지는 대한수학회 링크에서 열고 판서 및 유사문제의 예제는 자체 제작했다.
- KMO 한·영·싱가포르 중국어, 320px 세로와 태블릿 가로·데스크톱에서 동작을 확인했다. 브라우저 검사 8건과 A4 연습 답안지 48종이 통과했다. 외장 검수 기록은 .scratch/kmo-20261220/concept-study에 있다. Mac 로컬 검수판에서 확인할 수 있다.

### 2026-12-20 · KMO 중등부 1차·2차

- 외장 Mac 작업본에서 Codex로 G·MAP 홈, 보딩 로드맵, ‘내 공부’에 KMO를 추가했다. boarding-school-math/kmo.html에서 2019–2026년 1차와 2019–2025년 2차의 대한수학회 링크를 선택할 수 있다. 2019년 1차 가·나형의 기록을 분리했다. 2026년 2차는 공식 개최 안내를 연결했으며 시험지는 준비 중이다. [대한수학회 연도별 문제](https://www.kmo.or.kr/kmo/sub07.html) · [2026년 2차 공지](https://www.kmo.or.kr/board/list.html?code=kmo_notice01&num=26236)
- 1차는 답과 대한수학회 정답을 입력해 채점한다. 2020년 1차는 25문항 3·4·5점이며 2021·2022년의 문항별 배점은 확인 전까지 정오답과 미응답을 먼저 표시하고 정확한 배점 입력 때에만 총점을 계산한다. 2차는 풀이를 검토한 뒤 받은 부분점수를 문항별로 기록한다. 2020년 2차의 6문항·42점·4시간을 반영했다. 타이머는 선택 사항이며 두 교시 회차는 교시별 시간을 적용한다.
- 2026년 1차, 2025년과 2020년 2차의 문항에 풀이 영역을 연결했다. 나머지는 복습할 영역을 고를 수 있다. 대수·정수·기하·조합 지필드 자체 연습을 세 언어로 작성했다. 기하 연습의 단계 진행은 그림에 함께 반영된다. 배포용 트리에는 대회 PDF, 정답표 내용, 번역 및 기출 판서가 없다. 공식 점수 분포와 수상 기준표는 확보되지 않았다. [기출 이용 안내](https://www.kmo.or.kr/board/list.html?code=kmo_notice01&num=26255)
- UX Writing·PDF 스킬을 사용했다. 언어별 진입, ‘내 공부’, 1차 가·나형 기록 분리, 2차 0점 및 부분점수, 2021년 타이머와 미확인 배점 처리, 기하 단계별 그림을 브라우저에서 확인했다. 한국어·영어·싱가포르 중국어 A4 답안지 48종을 인쇄해 페이지 수와 크기를 확인했다. 외장 검수 기록은 .scratch/kmo-20261220에 있다. 기존 로드맵의 Algebra 1 이동 주소 및 Grade 7 NS.A 단원 재점검 검사 두 건은 변경 전 4b706f0ac에서도 동일하게 실패했다.

### 2026-12-20 · 경시 시험지와 대회별 설정 검수

- MAA의 2026 가을 AMC 10·12 A/B 보고서를 다시 읽었다. AMC 10 B는 응시자 25,691명과 평균 57.34점, AMC 12 A는 19,491명, AMC 12 B는 16,422명으로 갱신했다. A/B별 상위 25% 점수와 AIME 신청 기준 구간을 별도로 대조하는 검사를 보완했다. [MAA 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

- 외장 검수판에서 AMC 8 8회, AMC 10·12 각 18회, AIME 16회의 영어 원본형 PDF 60종을 등록 해시와 대조했다. 한·영·싱가포르 중국어 편집형의 1,340문항과 쪽당 최대 2·3문항 A4 360종이 모두 열린다. 문항 번호 순서, 화면 잘림, 인쇄 PDF 해시, 2023 AMC 8 중국어 응시와 채점·질문 도우미 연결을 확인했다. 대회별 표본 인쇄본을 렌더링해 그림, 선지, 분수와 풀이 여백을 확인했다.
- 매쓰 캥거루 2019–2026년 40개 원본 PDF를 공식 링크에서 읽어 판서에 등록된 해시와 대조했다. SASMO Grade 6 2019–2026년 보관 시험지 8개와 세 언어 A4 답안지 24종을 확인했다. 스캔 원본은 Apple Vision으로 확인했다. SASMO 2024–2026년의 같은 판본 공식 정답표와 공개 범위는 추가 확인이 필요하다.
- 대회 목록에는 대회명을, 응시와 결과에는 실제 연도와 시험형을 표시한다. 응시에는 문항 수, 시간, 정답·오답·미응답 배점과 만점이 표시된다. 2021년 봄·가을 B형을 구분하고 2025 AMC 12 A 25번에만 전원 6점 안내를 표시한다. AIME는 풀이 기록 설정을 사용한다. 세 언어와 390px 응시 화면, 실제 회차별 채점과 판서, 시험지·A4 회귀를 확인했다.
- 남은 증빙은 AMC 영어 시행 책자 4회차 11문항의 직접 대조와 번역 시험지 공개 권한이다. Drive의 해당 PDF 4개는 기존 LIVE 재조판과 해시가 일치했다. 로컬 검수와 출력은 가능하다. 검수 기록은 외장 `.scratch/contest-print-20261220`에 있다.

### 2026-12-20 · 2026 AMC 10 A 질문 도우미 회귀 검사

- 외장 Mac에서 Claude Code Sonnet으로 풀이 단계가 비어 있는 경우의 브라우저 검사 실패를 재현했다. 풀이 JSON을 읽는 동작과 화면 상태를 바꾸는 동작을 분리하고, 도우미 버튼이 준비된 상태에서 검사한다.
- Codex가 판서와 모바일 가로 화면을 함께 재검수했다. AMC 10·12와 AIME 52회차의 판서 등록, 풀이가 비어 있을 때 개념 안내, 세 언어 전환, 유사문제와 오답노트 복귀를 포함해 30건이 통과했다. 변경 범위는 검사 코드와 이 기록이다.

### 2026-12-19 · 최근 8회 AMC 8 판서 점검 (Claude Code Sonnet (`sonnet` alias) 구현)

- 범위: AMC 8 2018·2019·2020·2022·2023·2024·2025·2026(2021은 대회 없음). 8회 모두 25문항×세 언어(ko·en·zh-Hans) 풀이 JSON과 판서 등록이 있고 단계 수가 일치한다. 2023은 `ink-2023-set1~8`, 나머지 7회는 `ink-amc8-YYYY.js`로 등록돼 있다. 시험지 원문, 문제·선지 번역, 공식 답 데이터, 풀이 JSON은 수정하지 않았다.
- 발견·수정: 기존 구조 테스트는 통과했지만, 손글씨 수식 행에서 인접한 두 식이 간격 없이 붙어 그려지는 결함 24곳이 있었다(`write`가 파트를 이어 붙임). 예: 2020 Q21 `3 = 1 + 21 = 1 + 0`, 2022 Q13 `…= 283a + n = 28`, 2019 Q14 `(mod 7)0, 3, 6`, 2025 Q22 `…, 177`. 2018 Q13·15, 2019 Q10·12·14, 2020 Q19·21, 2022 Q13·17·19·20, 2024 Q7, 2025 Q22, 2026 Q3의 해당 행에 `, ` `; ` ` → ` 구분자만 넣었다. 수식 내용과 그림은 그대로다. 2023에는 같은 유형이 없다.
- 수학 확인: 7개 연도의 수식 행 중 산술 등식을 자동 계산했고(오류 없음), 정답값과 마지막 행을 직접 대조했다. 2025 Q22는 직접 풀어 7을 확인했다.
- 회귀 테스트: `tests/amc8-annual-ink.test.cjs`에 연도별 "인접 식 붙임 금지" 검사를 추가했다.
- 캐시: `shared/contest-motion-loader.js`의 `ink-amc8-*.js` 태그를 `20261219-1`로, 로더 태그를 `competition-paper-review.html`·`prototypes/study-desk.html`에서 `20261219-1`로 올렸다.
- 결과: annual-ink 45/45(7개 연도 × 세 언어, 데스크톱·휴대폰, 학습 책상 포함), `amc8-2023-ink-all` 6/6, 2018~2026 정답·해설 테스트 27/27 통과.
- 미해결: `tests/authored-step-board.test.cjs`의 "missing authored steps retain concept-only guidance"가 AMC 10 2026 A 페이지에서 `page.evaluate: Resulting promise was garbage collected`로 실패한다. 로더 태그를 되돌려도 같아 이번 변경과 무관한 기존 실패로 보이며 고치지 않았다. 브라우저 테스트는 구조·단계 변화·경계만 확인하므로 그림 자체의 시각 검수와 삼언어 번역본 공개 승인은 남아 있다. 커밋·푸시·배포는 하지 않았다. 점검 로그는 `.scratch/amc8-claude-ink-20261219/`.

### 2026-12-16 · 2024 AMC 8 문항별 손글씨 판서

- `prototypes/ink-amc8-2024.js`에서 `GFIELDAnnualInk.add(2024, n, ...)`를 1–25번 모두 등록·검수했다. 각 문항에 독립 기본 그림과 단계별 그림 표시, 기존 손글씨 수식 렌더링을 둔다. KO·EN·싱가포르 간체 중국어 프롬프트는 주제 이름으로 작성해 문제 문장을 옮기지 않으며, 수식 전개는 자체 작성 `competition/paper-solutions/amc8-2024.json`의 풀이 순서를 따른다.
- MAA 이용 허가를 명시한 LIVE 2024 문제 목록, 공식 서면 해설과 정답표에 대조해 25문항의 정체성·조건·숫자·필요 도형·정답을 확인했다. Q4에는 다음 제곱수 경계를, Q11에는 미지 좌표와 구한 좌표를 구분해, Q16에는 정확히 27개 칸을, Q24에는 겹친 직각이등변삼각형과 `½·(2h)·h=h²` 관계를 표시했다. 원문 시험지 문구·번역문·정답 데이터·풀이 JSON은 수정하지 않았다.
- `shared/contest-motion-loader.js`는 기존 2024 등록·로딩 구조를 유지하며, 캐시 꼬리표는 2024 판서 파일에만 `20261218-4`로 갱신했다. 다른 연도 등록은 바꾸지 않았다.
- 검증: `GFIELD_INK_YEAR=2024 /Applications/ChatGPT.app/Contents/Resources/node --test tests/amc8-annual-ink.test.cjs` 8/8 통과. 수학 풀이 회귀 `node --test tests/amc8-2024-solutions.test.cjs` 2/2 통과. Playwright가 25문항 × 3언어 모두에서 각 단계·그림·수식·경계와 학습 화면을 확인했으며 최종 보드 캡처 75개는 `/Users/docssam/.hermes/cache/scratch/amc8-2024-ink-final/`에 있다.
- 남은 대회 자료 업무는 영어 시행 책자 4회차의 11문항 직접 대조, 점수별 인원 분포 미확보 5개 cohort, 삼언어 번역본 공개 승인 및 다른 대회의 남은 원본 대조다. 이 판서는 번역·출판 완료나 공개 승인을 뜻하지 않는다.

### 2026-12-16 · AMC 문항에서 해당 교재 연습으로 바로 이동

- 2021년 봄 AMC 10 B 18·19번과 AMC 12 B 12번의 개념 교재 링크를 연습 화면으로 연결했다. Algebra 1 기본 책자 경로는 기본값이 A4 출력본이므로 `view=practice`를 붙여 차시 본문으로 연다. 연습에서 ‘내 공부’로 돌아가는 링크가 숨겨진 개정판 영역 안에 삽입되던 동작도 고쳐 현재 보이는 연습 화면에 배치한다. 돌아오면 같은 개념과 검수한 회차·시험형·문항이 유지된다.
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 링크·복귀 바와 검사를 수정했다. Codex가 보이지 않는 헤더 선택 오류와 누락된 캐시 키를 찾아 보완했다. 28개 운영 화면의 복귀 스크립트 참조, 로드맵의 개념 스크립트, 교재 메뉴 번역 참조를 갱신했다. 새 링크에서 차시 연습을 열고, ‘내 공부’로 돌아온 뒤 같은 회차·시험형·문항이 유지되는지 확인했다. `test:concept-paths` 전체 51건이 통과했다. 검수 결과는 외장 `.scratch/boarding-amc-booklet-xue-audit-20261213/concept-paths-final.log`에 남겼다.
- MAA 2026 AMC 10·12 A/B 네 회차의 전체 응시자 점수 분포를 확보했다. 보고서의 Distinguished Honor Roll 기준은 `distinguishedHonorRoll`로 별도 기록하며 `top2_5`에 합치지 않는다. 점수 인원 분포 미확보는 5개 cohort다: AMC 10 2019 A, AIME 2019 II, 2020 AOIME, AIME 2022 I·II. 시행 책자 4회차 직접 대조, 세 언어 번역본 공개 승인, 다른 대회의 남은 원본 대조는 계속 필요하다.

### 2026-12-16 · AMC 문항에서 해당 교재 연습으로 바로 이동

- 2021년 봄 AMC 10 B 18·19번과 AMC 12 B 12번의 개념 교재 링크를 연습 화면으로 연결했다. Algebra 1 기본 책자 경로는 기본값이 A4 출력본이므로 `view=practice`를 붙여 차시 본문으로 연다. 연습에서 ‘내 공부’로 돌아가는 링크가 숨겨진 개정판 영역 안에 삽입되던 동작도 고쳐 현재 보이는 연습 화면에 배치한다. 돌아오면 같은 개념과 검수한 회차·시험형·문항이 유지된다.
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 링크·복귀 바와 검사를 수정했다. Codex가 보이지 않는 헤더 선택 오류와 누락된 캐시 키를 찾아 보완했다. 28개 운영 화면의 복귀 스크립트 참조, 로드맵의 개념 스크립트, 교재 메뉴 번역 참조를 갱신했다. 새 링크에서 차시 연습을 열고, ‘내 공부’로 돌아온 뒤 같은 회차·시험형·문항이 유지되는지 확인했다. `test:concept-paths` 전체 51건이 통과했다. 검수 결과는 외장 `.scratch/boarding-amc-booklet-xue-audit-20261213/concept-paths-final.log`에 남겼다.
- MAA 2026 AMC 10·12 A/B 네 회차의 전체 응시자 점수 분포를 확보했다. 보고서의 Distinguished Honor Roll 기준은 `distinguishedHonorRoll`로 별도 기록하며 `top2_5`에 합치지 않는다. 점수 인원 분포 미확보는 5개 cohort다: AMC 10 2019 A, AIME 2019 II, 2020 AOIME, AIME 2022 I·II. 시행 책자 4회차 직접 대조, 세 언어 번역본 공개 승인, 다른 대회의 남은 원본 대조는 계속 필요하다.

### 2026-12-13 · AMC·AIME 교재에서 같은 문항의 그림판서 열기

- 기출에서 연결된 교재를 보고 ‘내 공부’로 돌아가면, 문항이 하나인 경우 ‘11번 그림판서’처럼 번호를 표시하고 같은 연도·시험형의 판서를 바로 연다. 현재 학년과 한국어·영어·싱가포르 중국어 선택을 이어 간다. 묶어서 복습하는 문항과 예전 회차는 기존 회차 화면을 연다. 무효 문항과 형식이 다른 주소, 선택한 개념을 벗어난 경우에는 원문 복습 출처를 표시하지 않는다. [2019 AMC 8 11번](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=8&program=amc8&year=2019&locale=ko#amc8-2019-q11)
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 구현했고 Codex가 UX Writing 스킬과 기존 회차 등록 정보를 사용해 검증했다. 배포 전 운영에서 교재 복귀 링크에 문항 번호가 빠진 문제를 재현했다. 최신 60회차의 문항 복귀 주소를 확인했고 AMC 8·10·12·AIME의 교재 열기→내 공부→같은 판서→유사문제 채점과 2021년 가을 시험형 보존을 실제로 확인했다. 시험형을 생략한 기존 AMC 8 단원 교재의 복귀 링크도 검수하고 보완했다. 회귀 39건을 통과했다. 메인 `9e66d23b0`의 배포 파일 2개 SHA-256을 대조한 뒤, 운영 60회차와 기존 AMC 8 링크, 네 대회의 교재 왕복과 유사문제 채점을 재확인했다. 한국어·영어·싱가포르 중국어와 320px 세로·740px 가로·1280px 데스크톱을 점검했다. 외장 `.scratch/boarding-amc-exact-board-return-20261213`에 근거와 브라우저 로그가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49118869251)

### 2026-12-13 · 매쓰 캥거루 2026년 다섯 학년군의 기출과 개념 교재

- 2026년 키프로스판 다섯 시험지의 12문항에서 채점 결과와 그림판서의 마지막 단계에 지필드 개념 교재를 연결했다. 3–4학년 21번은 같은 길이의 묶음과 나머지, 5–6학년 17번은 변을 공유할 때 둘레, 7–8학년 10번은 조건에 따른 후보 제외, 9–10·11–12학년은 부호를 정하는 경우에 곱의 법칙을 적용한다. 교재에서 ‘내 공부’를 거쳐 같은 학년군·판본·문항으로 돌아간다. 2026년 144문항 중 교재 연결은 71개이며, 전체 회차는 404개에서 416개로 늘었다. [2026년 5–6학년 17번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=5-6&grade=5&number=17&locale=ko) · [주최 측 시험지와 답안표](https://thalescyprus.com/past-competitions/)
- Codex가 지필드 스킬지도와 교수설계 기준으로 문항의 핵심 행동과 교재 예제를 대조했다. 처음 Hermes 탐색 결과에 후보가 없어 Codex가 원본과 교재에서 12개를 직접 선정했고, 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 연결을 적용했다. 시험지 다섯 개와 정답표의 파일 해시를 확인했고, 새 연결 12개의 판서 정답을 공식 표와 비교했다. 이전 Grade 7 검사의 저장 대기를 보완했다. 회귀 101건을 통과했다. 메인 `e5a08ee8e`의 공개 파일 4개 SHA-256을 대조한 뒤, 320px 세로·740px 가로·1280px 데스크톱에서 12문항의 한국어·영어·싱가포르 중국어 판서·교재 복귀와 다섯 학년군의 공식 답안표 채점을 재검수했다. 바이트가 같은 새 임시 PDF 6개 3,796,109바이트를 정리했다. 외장 `.scratch/kangaroo-2026-study-links-audit-20261213`에 문항별 연결 근거와 검수 기록을 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49117746406)

### 2026-12-13 · 7학년 복습 기준별 재확인

- 단원 모의고사 10종의 복습 계획에서 28개 주제의 ‘마무리 확인’을 연결했다. 선택한 학습 기준의 연습을 모두 맞히면 같은 기준의 새 문항이 열린다. 열리기 전에는 해당 연습과 남은 조건을 보여 준다. 단원 전체 완료와 전체 재확인은 전체 연습을 기준으로 한다. [부등식과 수직선 복습 계획](https://lete-on.gfieldacademy.net/boarding-school-math/learning-plan.html?goal=school-g7-eeb&topic=inequalities-on-number-lines&locale=ko)
- ‘내 공부’에서 들어오면 직접 정한 교과·경시 순서로 돌아갈 수 있고, 복습 계획에서는 같은 모의고사 결과가 열린다. 연습 기록은 기존 완료 표시와 기준별 집계 형식을 유지한다. 여러 탭 사이에 연습 문항 기록을 합치며, 재확인 답안은 탭을 다시 열 때 초기화된다.
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 28개 주제와 워크북의 실제 문항 대응, 두 탭 기록 합치기, 학생용 재확인에서 단원 전체로 바꿀 때의 이동, ‘내 공부’ 순서와 같은 응시 결과 복귀를 검수했다. 메인 `5c64ead3c`의 공개 파일 4개를 SHA-256으로 대조했다. 로컬 회귀 126건, 운영 13건을 통과했다. 운영 검사에서는 워크북 문항이 그려진 뒤 잠금 상태를 읽도록 대기 시점을 수정했다. 390px 모바일과 부등식 재확인의 한국어·영어·싱가포르 중국어 A4 각 2쪽을 확인했고, 로컬과 같은 화면 캡처 1개를 정리했다. 외장 `.scratch/boarding-grade7-standard-recheck-20261213`에 대조표와 검수 기록이 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49116715090)

### 2026-12-13 · 7학년 단원 모의고사 10종에서 복습 계획 열기

- 기존 유리수·비례 관계·확률과 결과의 목록에 더해 식과 상황 표현, 방정식과 부등식, 축척 도면과 기하, 원·각·넓이·부피, 표본과 모집단, 두 집단의 분포 비교, 확률 모델과 모의실험까지 복습 계획을 연결했다. 추가한 7종의 56문항을 19개 주제로 대조했다. 채점 결과에서 오답·미응답에 해당하는 주제를 한 번씩 보여 주고, 선택한 워크북 개념과 같은 학습 기준의 연습·재확인 자료를 연다. 전부 맞힌 경우에는 해당 단원의 일반 계획을 연다. [7.EE.B 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ee-b-mock-exam.html?locale=ko) · [확률 모델과 모의실험](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-c-models-mock-exam.html?locale=ko) · [7학년 학습 기준](https://www.thecorestandards.org/Math/Content/7/)
- 복습 계획 상단의 ‘이 모의고사 결과로 돌아가기’는 같은 탭에서 제출한 응시를 연다. 학생용·교사용 전환과 ‘내 공부’에서 들어온 학년을 유지한다. 계획 주소에는 답안과 점수를 넣지 않는다. 7.NS.A 정식 진단의 공개 조건은 기존 인수인계를 따른다.
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 교수설계·UX Writing 스킬을 적용하고 과정 선택을 공용 주제 목록에서 생성하도록 정리했다. 7.SP.B에서는 평균·평균절대편차 예제부터 열고, 7.EE.B의 세 번째 개념 번호를 바로잡았다. 회귀 검사 99건과 복귀 버튼 배치 변경 뒤 34건을 통과했다. 메인 `14d4f96e2`의 공개 파일 23개 SHA-256을 대조하고, 운영에서 복습 검사 17건과 320px 세로·740px 가로·1280px 데스크톱의 교재 연결을 다시 확인했다. 외장 `.scratch/boarding-grade7-all-mock-plans-20261213`에 56문항 대조표와 검수 로그가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49115228393)

### 2026-12-13 · AMC 10·12 물의 부피 판서와 기출 인쇄 쪽 선택

- 2021년 봄 AMC 10 B 10번과 AMC 12 B 6번은 같은 판서를 사용한다. 원뿔과 원기둥의 단면에서 반지름과 물 높이를 치수선으로 구분한다. 첫 단계는 원뿔의 반지름·높이와 물의 부피, 둘째 단계는 원기둥의 반지름·물 높이와 부피가 같은 식, 마지막 단계는 분수 약분과 1.5cm를 보여 준다. [AMC 10 B 10번](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=9&program=amc10&year=2021&form=B&locale=ko#amc10-2021B-q10) · [AMC 12 B 6번](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=9&program=amc12&year=2021&form=B&locale=ko#amc12-2021B-q6)
- 기출 시험지 열람 창에서 인쇄할 쪽을 `1–2, 4`, `１－２，４`, `１、３`처럼 입력할 수 있다. 올바른 범위는 오름차순으로 출력하며 중복 쪽은 한 번만 나온다. 시험지 범위를 벗어난 입력은 기존대로 오류를 표시한다. 2025 AMC 8의 공개 영어 시험지 1·2쪽을 한국어·영어·싱가포르 중국어 화면에서 골라 A4 2쪽으로 인쇄했다. [2025 AMC 8](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2025&locale=ko)
- Hermes OpenAI API `gpt-6-luna`가 외장 작업본에서 구현했다. Codex가 교수설계·PDF 스킬을 적용해 단면 치수, 식의 위치, 판서 시작 그림을 정리하고 두 화면을 대조했다. 공용 판서 로더 이동 후 깨진 52회차 검사를 현재 로더에 맞췄다. 회귀 93건과 마지막 배치 수정 뒤 검사 2건을 통과했다. 메인 `cc78880f1` 배포 후 공개 파일 5개의 SHA-256, 휴대전화 가로 화면의 판서 6건, 학습 데스크 2건, 세 언어 화면의 A4 출력을 재검수했다. 외장 `.scratch/boarding-amc-spring-volume-a4-20261213`에 검수 로그를 두고 바이트가 같은 로컬 이미지 5개를 정리했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49113616977)
- 추가 검색에서는 AMC Club의 공개 미리보기, SEM의 재조판, 국내 자료 목록을 확인했다. 영어 시행 책자 4회차 11문항 대조, 회차별 점수 인원표 9건, 전체 번역 시험지 공개 승인은 남아 있다. [AMC Club 회차 목록](https://amcclub.org.cn/amc12llztjda/) · [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · Grade 7 복습 계획에서 같은 모의고사 결과로 돌아가기

- 공개 7.NS.A 유리수 연산과 7.RP.A 비례 관계의 결과에서 주제별 복습 계획을 열고 ‘이 모의고사 결과로 돌아가기’를 누르면 같은 응시가 열린다. 모두 맞혀 일반 계획으로 이동한 경우와 기존 7.SP.C 확률에도 같은 경로가 있다. 현재 탭에 저장된 제출 결과만 연결하며, 학생·교사용 전환 및 ‘내 공부’에서 진입한 학년을 유지한다. 계획 주소에는 답안과 점수를 넣지 않는다. [유리수 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ns-a-mock-exam.html?locale=ko) · [비례 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-rp-a-mock-exam.html?locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 UX Writing 스킬을 적용하고, 반복된 링크 생성과 중복된 확률 복귀 처리를 정리했다. 다른 탭·단원, 응시 중인 기록과 손상된 기록에서는 버튼을 숨긴다. 결과→관련 연습→결과→복습 계획→결과에서 답안과 점수, 유사문제 완료를 세 언어로 확인했다. 정식 진단 공개 조건은 기존 절차를 따른다.
- 메인 `f3642518d`에서 배포한 공개 파일 7개의 SHA-256을 대조했다. 회귀 검사 66건, 복습 계획 최종 재검사 8건 및 운영 검사 3건을 통과했다. 운영에서 확률 계획의 주제가 그려지기 전에 검사하던 대기를 바로잡았다. 외장 `.scratch/boarding-grade7-review-return-20261213`에 검수 로그를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49112214396)

### 2026-12-13 · 내 공부의 오답노트 완료 표시와 다음 공부

- AMC 8·10·12와 AIME 오답노트 문항의 해당 유사문제를 맞히면 ‘내 공부’의 현재 항목, 순서 목록과 오답노트 목록에 완료가 표시된다. 다른 탭에서 정답을 제출해도 선택과 초점을 유지하며 반영한다. ‘다음 공부’의 제목을 눌러 항목을 고른다. 완료한 오답 다음에 남은 항목이 있으면 그 항목을 표시하며, 직접 정한 교과·경시 순서는 유지한다. [7학년 내 공부](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7&locale=ko#my-study)
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 UX Writing 스킬과 기존 진행 상태를 적용하고, 새 항목을 선택했을 때 제목으로 키보드 초점이 이동하도록 검수했다. 1,340개 유사문제의 판본 값이 원래 연습 데이터와 일치한다. 2022 AIME II 15번의 이전 연습 기록은 현재 완료로 표시하지 않았다. 회귀 검사 85건을 통과했다.
- 메인 `bccff6dcc`를 배포했다. 공개 파일 5개의 SHA-256을 대조했고, 운영 검사 2건에서 실제 판서 열기·유사문제 채점·다른 탭 반영·교과 선택·새로고침을 확인했다. 한국어·영어·싱가포르 중국어와 320px 세로·740px 가로·1280px 화면에서 확인했다. 외장 `.scratch/boarding-my-study-review-20261213`에 로그가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49111417851)

### 2026-12-13 · AMC·AIME 채점 결과에 유사문제 완료 표시

- AMC 8·10·12와 AIME의 문항별 그림판서에서 유사문제를 맞히면 채점 결과의 해당 문항에 ‘유사문제 완료’가 표시된다. 저장한 회차의 ‘다시 볼 문항’에는 같은 번호에 체크가 붙는다. 판서가 새 탭에서 열린 경우에도 반영되며, 정답·오답·미응답과 기출 원점수는 그대로 보존된다. [2023 AMC 8 채점 화면](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`로 구현을 시작했다. Codex가 UX Writing 스킬을 적용하고 저장 회차의 지연 로딩과 완료 기록 대조를 보완했다. 현재 문항의 연습판과 일치하는 완료 기록을 사용한다. 2022 AIME II 15번은 이전 연습판 기록에 완료를 표시하지 않는다. 2025 AMC 12 A의 무효 25번도 제외한다. 회귀 검사 143건을 통과했다.
- 메인 `f95b3e7e0`을 배포했다. 공개 파일 6개의 SHA-256을 대조했다. 운영에서 2023 AMC 8 7번, 2026 AMC 10 A 10번, 2025 AMC 12 A 24번, 2022 AIME II 15번의 채점·유사문제 풀이·다른 탭 반영·새로고침을 확인했다. 한국어·영어·싱가포르 중국어와 320px 세로·740px 가로·1280px 화면으로 검수했다. 외장 `.scratch/boarding-amc-review-progress-20261213`에 로그가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49110568814)

### 2026-12-13 · AMC·AIME 채점 결과의 실제 점수 구간

- 회차별 정답·오답·미응답 배점과 무효 문항의 고정 점수를 계산해 공개 기준 구간의 실제 최저·최고점을 채점 결과, 구간 표, 저장 기록에 표시한다. 2025 AMC 10 A의 120점은 112.5–123점 구간에 속하고, 2025 AIME II에서 12점만 가능한 구간은 ‘12점’으로 표시한다. [2025 AMC 10 A 채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=9&program=amc10&year=2025&form=A&locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 데이터 검증과 UX Writing 스킬을 적용해 전체 60회차를 점검하고, 공개 기준점이 있는 48회차 340구간을 독립 계산과 대조했다. 캐시 버전과 영어·싱가포르 중국어의 점수 단위를 바로잡았다. 회귀 검사 80건을 통과했다.
- 메인 `3a76fd362`에서 배포한 공개 파일 6개의 SHA-256을 대조했다. 운영 검사 5건으로 세 언어 구간 표기와 저장, 2025 AMC 12 A 무효 문항 보정, 2026 AMC 10·12의 공개 기준 구간과 인원 미확보 상태를 확인했다. 점수별·구간별 인원 자료는 전체 또는 일부가 확보된 51회차를 유지한다. 9회차는 추가 자료를 확보하지 못했다. 외장 `.scratch/boarding-attainable-score-bands-20261213`에 검수 기록을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49109617515) · [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · 내 공부에서 7학년 단원 모의고사 이어 풀기

- ‘확률과 결과의 목록’ 교재에 해당 모의고사 버튼을 연결했다. ‘내 공부’에 담은 7학년 단원 10종은 같은 탭에 응시 중인 답안이 있으면 ‘모의고사 이어서 풀기’, 제출한 결과가 있으면 ‘모의고사 결과 보기’를 연다. 제한 시간이 끝난 응시도 같은 결과로 이동한다. 교과·경시 목록 순서가 유지되고, 응시 답안은 해당 탭에만 남는다. [7학년 내 공부](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7&locale=ko#my-study)
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 UX Writing 스킬을 적용해 세 언어 버튼을 검수하고, 현재 탭 상태와 시간값을 시험지와 대조했다. 기하 등 언어 전환 시 화면을 다시 그리는 시험에서는 첫 미응답 문항의 키보드 초점도 복원한다. 회귀 검사 64건과 10개 시험지의 저장 형식 검사가 통과했다.
- 메인 `18c7948ba`를 배포했다. 운영에 올라간 공개 파일 10개의 SHA-256을 대조했다. 320px 세로·740px 가로·1280px 화면에서 10종의 세 언어 버튼, 같은 탭 응시와 결과 복귀, 새 탭 구분, 제한 시간 만료와 이전 판본 상태 거부를 재검수했다. 외장 `.scratch/boarding-my-study-mock-resume-20261213`에 로그를 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49108515830)

### 2026-12-13 · 매쓰 캥거루 7–8학년 기출에서 개념 교재 열기

- 2020–2026년 일곱 회차의 아홉 문항에서 그림판서 마지막 단계와 채점 결과에 지필드 교재를 연결했다. 2022년 9번은 곱의 법칙, 2023년 20번은 일정한 간격으로 놓인 수를 양 끝에서 짝지어 가운데 수를 찾는 방법, 2026년 19번은 전개도를 접었을 때 만나는 면과 모서리로 이어진다. 교재에서 내 공부를 거쳐 같은 판본·문항으로 돌아간다. 전 학년군의 기존 395개를 보존해 교재 연결은 404개다. 2019년은 기존 연결을 유지했다. [2023년 20번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=7-8&grade=7&number=20&locale=ko)
- 외장 Mac에서 Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 교수설계 스킬과 지필드 수학 스킬지도로 풀이 행동을 교재와 대조하고 잘못 들어간 학년군 키를 수정했다. 무효 문항, 다른 판본과 다른 원문 태그에는 연결이 생기지 않는 것을 확인했다. 회귀 검사 70건이 통과했다.
- 메인 `e33fac082`를 배포했다. 운영 파일 4개 SHA-256이 일치했다. 운영에서 실제 시험지 아홉 문항의 그림판서·교재 왕복을 한국어·영어·싱가포르 중국어로 확인하고 일곱 회차의 공식 정답표로 채점 결과도 확인했다. 로그는 외장 `.scratch/kangaroo-grade78-study-links-20261213`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49107370088)

### 2026-12-13 · Grade 7 통계·확률 단원 모의고사

- 7학년 로드맵의 ‘자료·통계·확률’에 7.SP.A 표본과 모집단, 7.SP.B 두 집단의 분포 비교, 7.SP.C 확률 모형과 모의실험의 모의고사를 추가했다. 각 8문항이고 20분 타이머를 선택할 수 있다. 학년 비교, 자체 모의고사 목록과 ‘내 공부’에서도 같은 시험을 연다. 기존 7.SP.C 확률과 결과의 목록은 별도 응시로 저장된다. [7학년 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [7학년 통계·확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- 결과에서 기준별 정답 수, 문항별 풀이와 관련 워크북 연습을 연다. 같은 응시로 돌아오면 복습 완료가 보인다. 분포 문항의 점그래프 두 줄에 같은 눈금을 사용하고, 모의실험에서 02처럼 앞에 0이 붙는 숫자 쌍도 그대로 표시한다. 각 시험은 한국어·영어·싱가포르 중국어로 A4 네 쪽에 두 문제씩 인쇄한다. [표본과 모집단](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-a-mock-exam.html?locale=ko) · [두 집단의 분포 비교](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-b-mock-exam.html?locale=ko) · [확률 모형과 모의실험](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-c-models-mock-exam.html?locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. 수업 설계 스킬을 따랐고 Codex가 24문항의 정답과 복습 링크를 대조했다. 겹치는 점의 값과 정확히 한 번 성공한 숫자 쌍 목록을 고쳤다. 종합 회귀 검사 209건과 최종 분포·모의실험 및 기존 식·방정식 인쇄 검사 2건을 통과했다.
- 메인 `40125d46f` 배포를 마쳤다. 공개 파일 36개의 SHA-256이 일치했다. 운영의 세 언어에서 이어 풀기·제출·오답과 미응답 복습·타이머 만료·같은 응시로 돌아오기, 320px 화면의 키보드 초점과 점그래프 눈금을 확인했다. A4 인쇄본 9종 36쪽을 대조했다. 외장 `.scratch/boarding-grade7-statistics-mocks-20261213`에 최종 출력과 검사 기록이 있다. 초기 점그래프 미리보기 1개를 정리했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49105979814)
- MAA 공개 점수 분포는 2025/2026학년도까지 조회된다. 11월 30일 Hanlin 자료의 인원은 자사 지도 학생 모둠에 한정된다. 2026 AMC 10·12를 포함한 9회차의 전국 점수별 인원표, 4회차 영어 시행 책자 대조, 전체 번역본 공개 승인, 7.NS.A 정식 진단의 독립 교사 검토와 학생 파일럿이 남아 있다. [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [Hanlin 표본 설명](https://en.amcclub.org.cn/blogs/1800.html)

### 2026-12-13 · Grade 7 기하 단원 모의고사

- 7학년 로드맵의 ‘기하·혼합 문제’에서 7.G.A 축척·삼각형·단면과 7.G.B 원·각·넓이와 부피 단원 모의고사를 연다. 학년 비교, 자체 모의고사 목록과 ‘내 공부’에 담은 교재에서도 열 수 있다. 각 8문항이고 20분 타이머를 선택할 수 있다. [7학년 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [Grade 7 기하 학습 기준](https://www.thecorestandards.org/Math/Content/7/G/)
- 제출하면 기준별 정답 수와 각 문항의 풀이가 나온다. 오답·미응답에서 기준에 맞는 워크북 연습을 열고, 연습 후 같은 시험 결과로 돌아오면 완료 기록이 보인다. 자른 직육면체와 ㄱ자 도형은 시험·풀이·인쇄에 그림을 같이 보여 준다. 한국어·영어·싱가포르 중국어로 각 시험지를 A4 4쪽에 두 문제씩 인쇄할 수 있다. [7.G.A 시험](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-g-a-mock-exam.html?locale=ko) · [7.G.B 시험](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-g-b-mock-exam.html?locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. 수업 설계 스킬로 기준별 문항을 배정했고 Codex가 16문항의 정답과 16개 복습 대응을 검수했다. 원의 넓이 설명을 부채꼴 배열에 맞게 고치고, 여각과 맞꼭지각의 복습 연결 및 지름과 반지름이 뒤바뀐 교재 힌트를 바로잡았다. 키보드 응시·언어 전환·제출, 타이머 만료, 탭 복구와 회차별 요약을 검수했다. 기존 회귀 검사 209건을 통과했다.
- 메인 변경 `dda0f9d91`이 포함된 `2216461bc` 배포에서 보딩 파일 34개의 SHA-256이 일치했다. 운영 브라우저에서 세 언어의 응시·문항 복습·내 공부 복귀, A4 6종 24쪽을 다시 확인했다. 최종 변경 뒤 진입점과 기존 식·방정식 인쇄를 다룬 검사 5건도 통과했다. 외장 `.scratch/boarding-grade7-geometry-mocks-20261213`에 검수 자료가 있다. 중간 출력·미리보기 4개를 정리하고 최종 A4를 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49104886839)
- 7.SP.A 표본과 모집단, 7.SP.B 두 집단의 분포 비교, 7.SP.C 확률 모델과 모의실험의 워크북은 공개되어 있다. 이 세 범위의 별도 단원 평가와 결과에서 복습 연결을 추가 검수해야 한다. 7.NS.A 정식 진단의 독립 교사 검토와 학생 파일럿은 기존 공개 조건을 따른다.

### 2026-12-13 · AMC·AIME 기출에서 바로 채점

- AMC 8·10·12와 AIME 기출에서 답을 입력한 뒤 ‘결과 보기’를 누르면 선택한 연도·시험형의 공개 정답표로 채점한다. 빈칸은 미응답으로 처리한다. AIME은 `001`과 `000`처럼 앞에 0이 있는 답을 결과에 입력한 그대로 표시한다. 2025 AMC 12 A 무효 문항은 회차의 보정점수를 적용한다. 정답표가 없는 경우에는 문항별 수동 채점을 안내한다. [2023 AMC 8](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=ko)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 AIME 앞자리 0과 화면의 입력 초점, 기존 수동 채점의 보존을 검수하고 수정했다. 세 언어에서 AIME 답을 수정하고 Enter를 눌러 재채점했다. AMC 8에서 마지막 답을 지우면 결과가 지워지고 첫 답안 버튼으로 초점이 이동하는 것을 확인했다. 기기에 저장하는 요약은 회차·점수·복습 문항 번호를 포함한다. 개별 답은 해당 탭의 임시 답안으로 관리한다.
- 메인 `be643ca55` 배포 후 공개 파일 5개의 SHA-256이 일치했다. 회귀 검사 197건이 통과했다. 운영에서 최근 8년의 AMC 8 8회, AMC 10·12 각 18회, AIME 16회 등 60회차의 채점·복습 연결을 확인했다. 대표 5회차는 저장 후 새로 고침, 해당 문항 판서의 단계 이동, 유사문제 채점까지 재검수했다. 외장 `.scratch/boarding-direct-paper-grading-20261213`에 검수 기록을 남겼으며 같은 SHA-256의 로컬 캡처 4개를 정리했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49103235552)

### 2026-12-13 · 2027 AIME 참가 조건과 교과 로드맵 번역 검수

- 보딩 수학 8·10학년 로드맵의 영어·싱가포르 중국어를 바로잡았다. 미국·캐나다의 2027 AIME에서 AMC 성적으로 참가할 경우 만 13세 이상과 AMC 10 100점 이상 또는 AMC 12 85점 이상 요건을 함께 충족해야 한다. USAMTS처럼 별도 경로가 있어 점수 조건은 AMC 경로에 한정해 표기했다. 9학년을 비롯한 중·고등 교과 안내에서는 선수 개념과 수강 과목을 정확한 교육 용어로 고쳤다. 전체 18개 번역 항목을 수정했다. [MAA 자격 규정 3–4쪽](https://maa.org/wp-content/uploads/2026/08/2026-27-AIME-Policies.pdf#page=3) · [USAMTS 자격 안내](https://usamts.org/about/prizes/) · [8학년 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=8#grade-map)
- 외장 Mac의 Hermes OpenAI API `gpt-6-luna`가 작성했다. UX Writing 스킬을 적용했으며 Codex가 MAA 안내와 대조하고 추가 자격 규정 안내를 확인했다. 로드맵 검사 51건과 경시 채점·출처·분포·복습 검사 132건이 통과했다. AMC 경로를 명시한 뒤 로드맵 51건을 다시 실행해 전부 통과했다.
- Gonit의 영어 PDF 네 개를 기존 LIVE 재조판과 각각 SHA-256으로 대조했다. 네 파일이 모두 일치했다. 기존 보관본은 보존했고 새 중복 4개를 정리했다. 대만 주관처의 2026년 12월 4일 안내는 개인 성적 조회와 성적표 발송 안내다. 현재 공개 MAA 점수 분포 화면의 최신 선택지는 2025/26학년도다. MAA 규정집의 2026년 AMC 성적 확정 예정은 12월 중순이다. 회차별 인원 미확보 9건과 영어 시행 책자 4회차 11문항은 계속 남아 있다. 외장 `.scratch/boarding-four-booklets-20261213`에 대조 근거가 있다. [Gonit](https://gonit.app/amc-past-papers/) · [99CEF 성적 안내](https://www.99cef.org.tw/16438/) · [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 메인 `e55d1c157`을 배포했다. 운영 공개 파일 3개의 SHA-256이 일치했고, 8·9·10학년과 세 언어를 320px 세로·740px 가로·1280px 화면에서 확인했다. [최종 배포 기록](https://github.com/docssam1/lete-on/actions/runs/49102120541)

### 2026-12-13 · Grade 7 확률 모델과 모의실험

- 보딩 로드맵 ‘자료·통계·확률’에서 확률의 크기, 상대도수와 예상 횟수, 자료에 따른 확률 모델, 복합사건 모의실험을 연다. 7.SP.C.5·6·7b·8c 기준별 연습 2문항과 재확인 1문항을 각각 제공한다. 기존 ‘확률과 결과의 목록’은 .7a·.8a–b와 자체 모의고사 복습을 이어 간다. 두 교재를 서로 오갈 수 있고, ‘내 공부’에서 경시 자료와 함께 순서를 바꿀 수 있다. [로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [확률 워크북](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.SP.C.models&locale=ko) · [7학년 통계와 확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- 학생용 화면에서는 한 쌍을 한 번의 시행으로 세어 20번씩 반복하며 누적 상대도수를 구한다. 학생용·교사용 인쇄본에서는 숫자를 적고 다시 넣어 뽑는 규칙, 네 번의 기록표와 상대도수 분수칸을 제공한다. 한국어·영어·싱가포르 중국어 전환을 지원한다. 모의실험 실행은 문항 채점·완료 기록과 별개다.
- 외장 Mac에서 Hermes OpenAI API의 `gpt-6-luna`가 워크북·모의실험·진입점을 만들었다. Codex가 12문항을 독립 검산했다. 연습 8번에서 81을 포함한 3/6을 정답으로 바로잡고, 개념 지도에서 경시 연습 수를 읽는 오류와 영어 A4 3쪽 넘침을 수정했다. 회귀 검사 212건과 기존 정식 진단 공개 로직 검사 33건이 통과했다. 세 언어 A4 12종 63쪽과 Letter 학생용·교사용 6조합을 확인했다.
- 매쓰 캥거루 2019년 미확보 공식 해설 7문항과 AMC·AIME 영어 시행 책자 4회차 11문항, 점수별 인원표 9회차, 번역본 공개 승인, SASMO 6학년 공식 정답표 및 공개 범위, Grade 7 정식 진단의 독립 교사 검토·실제 사용 검수와 학생 파일럿이 남아 있다. 이번 공개 웹 확인에서는 매쓰 캥거루 러시아·폴란드 2019 정답표와 SIMCC의 회원용 자료 안내를 확인했다. 외장 검수 폴더 `.scratch/boarding-grade7-probability-models-20261213`에 자료별 근거를 남겼다.
- 메인 `5a9f47053` 배포를 마쳤다. 공개 파일 13개의 SHA-256, 세 언어의 기준별 연결·모의실험·채점·복습, 운영 A4 12종을 확인했다. 초기 로컬 출력물 12개를 정리하고 운영 출력물을 비교 자료로 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49100923190)

### 2026-12-13 · Grade 7 표본과 두 집단의 분포

- 7학년 로드맵에 ‘자료·통계·확률’ 지점을 추가했다. 7.SP.A 표본과 모집단, 7.SP.B 두 집단의 분포 비교, 기존 7.SP.C 확률 교재와 모의고사를 함께 연다. 새 교재는 각각 개념 세 차시, 연습 8문항, 재확인 4문항이다. 학년 비교·월별 계획·개념 지도에서도 열 수 있다. [보딩 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [7학년 통계와 확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- 7.SP.A는 표본을 뽑는 방법과 표본마다 달라지는 추정값을 비교한다. 7.SP.B는 두 점그래프의 눈금을 맞추고 중심·산포·겹침을 비교한다. 평균절대편차와 사분위범위를 실제 자료에 적용한다. ‘내 공부’에서 교과와 경시를 함께 담아 순서를 바꿀 수 있고, 다시 열면 같은 기기의 정답 기록과 재확인 진행이 이어진다. [표본과 모집단](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.SP.A&locale=ko) · [두 집단의 분포 비교](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.SP.B&locale=ko)
- 외장 Mac에서 Hermes OpenAI API의 gpt-6-luna가 두 교재와 진입점을 만들었다. Codex가 24문항의 답, 기준 태그, 겹치는 점과 중복값의 높이, 세 언어를 확인했다. 예제의 혼입 언어와 표의 설문 표시를 걷어 내고, 통계 기준에 맞춰 문항을 재분류했다. 기존 기하 교재의 로더 주소와 진행 키는 그대로 두었다. 학생용·교사용 A4에는 표와 점그래프가 나온다.
- 2020 AMC 12 A 22번은 Areteem의 복습 자료 39쪽에서 본문 수식과 보기 배열을 Apple Vision과 직접 열람으로 확인했다. 수학 및 보기 순서는 기존 검수와 일치한다. 시행 책자 4회차 11문항의 표지·본문 대조, 점수별 인원표 9회차와 번역본 승인, 매쓰 캥거루 2019년의 공식 해설 7문항은 계속 남아 있다. [Areteem 자료 39쪽](https://areteem.org/blog/wp-content/uploads/2020/01/2020_AMC10A_12A.pdf#page=39)
- 확률 교재에서 추가로 다룰 7.SP.C.5·6·7b·8c를 외장 `.scratch/boarding-grade7-statistics-20261213/next-grade7-probability.md`에 정리했다. 현재 7.SP.C에서 배울 수 있는 범위는 .7a와 .8a–b다. 검수 기록은 같은 외장 폴더에 있다.
- 회귀 검사 221건이 통과했다. 메인 `ab189f901`의 공개 파일 15개 SHA-256이 운영과 일치했다. 한국어·영어·싱가포르 중국어로 단계 이동, 교과와 경시 순서 변경, 풀이를 이어서 하기와 재확인, 학생용·교사용 A4 교재 및 재확인지 24종 126쪽을 운영에서 다시 확인했다. 검수용 초기 A4 24개를 정리하고 최종 출력물을 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49099586349)

### 2026-12-13 · Grade 7 기하 워크북과 매쓰 캥거루 2019 해설

- Grade 7 로드맵 ‘기하·혼합 문제’에 7.G.A 축척·삼각형·단면과 7.G.B 원·각·넓이와 부피를 추가했다. 두 교재에서 각각 개념 세 차시, 연습 9문항, 재확인 3문항을 연다. 월별 계획·학년 비교·개념 지도에서도 열 수 있다. ‘내 공부’에서 2023 AMC 8과 함께 담아 순서를 바꾸고, 연습을 끝내면 완료와 재확인이 켜진다. [로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [7학년 기하 기준](https://www.thecorestandards.org/Math/Content/7/G/)
- 외장 Mac에서 Hermes OpenAI API의 gpt-6-luna가 두 교재와 연결을 구현했다. Codex가 세 언어의 24문항과 선지를 검산했다. 수식이 태그로 찍히는 문제를 고쳐 분수를 본문 높이에 맞춰 표시했다. 사각뿔 모서리와 각을 이루는 반직선이 잘리지 않도록 수정하고, 실제 각도 및 도형의 치수를 확인했다. 한국어·영어·싱가포르 중국어, 320px 세로·740px 가로·1280px 화면에서 확인했다. A4 원본 교재와 재확인지의 학생용·교사용 24종 138쪽을 검사했다. [7.G.A 교재](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.G.A&locale=ko) · [7.G.B 교재](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.G.B&locale=ko)
- 매쓰 캥거루 2019년 키프로스판 7–8학년 16번은 리투아니아 주최 측 Kadetas 16번과 연산 정의, 선택지 순서, 정답 E가 모두 일치한다. 해설집 13쪽이 다섯 선택지의 계산 과정을 제공한다. 세 언어의 판서 마지막에서 공식 해설을 열고, 앞 단계로 이동하면 링크가 숨겨지며, 유사문제 풀이에서 돌아와도 같은 문제와 단계가 남는다. 추가 대응 공식 해설이 필요한 키프로스판 2019 문항은 7개다. [키프로스 시험지 4쪽](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-7-8.pdf#page=4) · [리투아니아 영어 시행지 2쪽](https://kengura.lt/uzduotys/2019/cadet_en.pdf#page=2) · [리투아니아 공식 해설 13쪽](https://kengura.lt/uzduotys/2019/spC.pdf#page=13)
- Grade 7의 다음 교과 범위는 7.SP.A 표본과 모집단, 7.SP.B 두 집단의 분포 비교다. 현재 확률 교재 7.SP.C와 이어지는 단원이다. 외장 `.scratch/boarding-grade7-geometry-20261213`에 검산·인쇄·판본 대조 근거와 다음 통계 단원 설계 `next-grade7-statistics.md`가 있다. [7학년 통계와 확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- 기존 회귀 검사 219건과 새 기하 검사 1건이 통과했다. 메인 `8e5ae6d2d`의 공개 파일 15개가 운영의 SHA-256과 일치했다. 운영에서 학습 순서 변경, 세 언어 교재·판서와 인쇄 24종을 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49098006581)

### 2026-12-13 · Grade 7 식·방정식 단원 모의고사

- 7.EE.A 식과 상황 표현, 7.EE.B 방정식과 부등식의 자체 모의고사를 각 8문항으로 추가했다. 보딩 로드맵 ‘식·방정식’, 학년 비교와 ‘내 공부’에서 바로 연다. 제한 시간 20분은 선택이며, 같은 탭에서 답안과 시간이 복원된다. 성적 요약은 문항 응답과 기준별 정답 수를 보여 준다. [7.EE.A 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ee-a-mock-exam.html?locale=ko) · [7.EE.B 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ee-b-mock-exam.html?locale=ko)
- 오답·미응답마다 풀이와 동일한 기준의 별도 워크북 문항을 연다. 같은 응시로 돌아오면 복습 완료가 표시된다. 부등식 세 문항은 빈 점·채운 점과 해의 방향을 수직선 그림으로 고른다. 시험·해설은 한국어·영어·싱가포르 중국어로 전환된다. A4 시험지는 각 4쪽이며 쪽당 두 문항과 풀이 공간이 있고 응시를 마친 뒤에도 보기에 답을 표시하지 않는다. [7학년 학습 기준](https://www.thecorestandards.org/Math/Content/7/EE/)
- 외장 Mac에서 Hermes OpenAI API의 gpt-6-luna가 문제, 채점·복습 연결과 시험지 기능을 구현했다. Codex가 16문항의 조건과 정답, 언어를 바꿔도 답이 남는지, 선택형 타이머와 시간 만료 1회 제출, 각 회차 저장 분리, A4 6종 24쪽을 확인했다. 답 배치와 수직선 보기 순서, 인쇄 버튼의 언어 갱신, 확률 교재의 로딩 완료를 기다리는 검사를 손봤다. 검수 자료는 외장 `.scratch/boarding-grade7-ee-mock-20261213`에 있다.
- ISINJ와 翰林 자료에서 2019 AMC 12 B, 2020 AMC 12 A, 2021 봄 AMC 12 B의 재조판·영중 미리보기를 확인했다. 같은 영어 시행 책자 4회차 대조와 점수 분포 9회차, 번역본 공개 승인은 남아 있다. 외장 검수 폴더의 `source-check/verified-candidates.md`에 근거가 있다. [ISINJ AMC 12 자료실](https://www.isinj.com/mt-amc12/) · [翰林 2021 봄 AMC 12 B](https://amc12.org.cn/news/259.html)
- 회귀 검사 168건을 통과했다. 메인 `a94064d15`의 공개 파일 30개 SHA-256이 일치했다. 운영에서 세 언어 전환, 오답·미응답 복습과 같은 응시로 돌아오기, 타이머 만료·요약 한 번 저장, A4 6종을 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49096259327)

### 2026-12-13 · Grade 7 식·방정식 교재

- Grade 7 로드맵의 ‘식·방정식’에서 7.EE.A 식과 상황 표현, 7.EE.B 방정식과 부등식을 연다. 6학년 문자식·등식에서 이어지는 선행 개념을 표시했다. 월별 계획과 학년 비교에서도 두 책을 열고, ‘내 공부’에 경시 기출과 함께 담아 순서를 바꿀 수 있다. 각 책은 개념 설명, 연습 8문항, 재확인 4문항으로 구성했다. [7학년 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#grade-map) · [7학년 수학 기준](https://www.thecorestandards.org/Math/Content/7/EE/)
- 7.EE.A는 분수 계수, 분배법칙, 동류항, 상황에 맞는 동치식을 다룬다. 7.EE.B는 문장제에서 어림한 값과 계산값을 비교하고, 두 형태의 방정식과 부등식을 풀어 수직선에 나타낸다. 한국어·영어·싱가포르 중국어로 학생용·교사용을 연다. 연습을 끝내면 재확인과 ‘내 공부’의 완료 표시가 켜진다. [7.EE.A](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.EE.A&locale=ko) · [7.EE.B](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=7.EE.B&locale=ko)
- 외장 Mac에서 Hermes OpenAI API의 gpt-6-luna가 두 책과 진입점을 구현했다. Codex가 기준별 구성과 24문항을 검산하고 세 언어와 수직선 표시를 대조했다. 한국어 힌트의 중국어 문장, 단위·끝값·학습 링크를 손봤다. 화면에서 선택했던 답의 색이 학생용 인쇄에 남던 공통 문제를 수정했다. 회귀 214건과 마지막 관련 검사 3건이 통과했다. 세 화면 크기, 경시와 교과를 섞은 순서 변경, 완료 표시와 A4 학생용·교사용 교재 및 재확인지 24종을 검수했다. 기록은 외장 `.scratch/boarding-grade7-ee-20261213`에 있다.
- 매쓰 캥거루 키프로스판 2019의 남은 8문항은 스페인·체코·멕시코·이탈리아·영국의 자료를 추가로 대조했다. 일치하는 문제의 정답표와 유사한 다른 문제의 해설을 확인했다. 같은 문항의 주최 측 상세 해설 8건은 계속 미확보다. 자료별 근거는 외장 `.scratch/kangaroo-2019-publisher-evidence-20261213/source-check.md`에 있다.
- 메인 `36f95cf28` 배포 뒤 공개 파일 12개의 SHA-256이 일치했다. 운영 브라우저에서 두 교재의 세 언어, 학습 순서 변경, 재확인과 완료 표시, A4 24종을 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49094868330)

### 2026-12-13 · 매쓰 캥거루 3–4학년 전체와 부분의 합

- 2019–2024년 여섯 회차의 3–4학년 원본 11문항을 대조하고 다시 계산했다. 2019·2023·2024년은 키프로스판, 2020–2022년은 사우디판이다. 판서의 마지막 단계와 채점 결과에서 풀이에 맞는 개념을 열고, 같은 판본의 같은 문항으로 돌아간다. 매쓰 캥거루 전체 교재 연결은 395문항이며 3–4학년은 58문항이다. [키프로스 공식 자료실](https://thalescyprus.com/past-competitions/)
- 지필드 교재는 남은 부분 구하기와 공통 부분·두 번 센 양을 설명한다. 자체 연습 4문항, 재확인 2문항과 비교표를 넣었다. 3–4학년 ‘내 공부’에서 담을 수 있다. [교재](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=contest-primary-part-whole&locale=ko)
- 외장 Mac에서 Hermes OpenAI API gpt-6-luna가 구현했다. Codex가 원본과 답, 교재의 세 언어 문구와 A4 결과, 판서·채점 왕복, ‘내 공부’ 학년 범위를 검수했다. 한국어 칸에 남은 중국어와 문제의 표 참조를 수정했다. 한국어·영어·싱가포르 중국어의 학생용·교사용 교재와 재확인지 A4 12종을 출력했다. 개념 경로·교재 데이터 검사 60건을 통과했다.
- 브라우저 회귀 115건을 통과했다. 메인 `a17af5efd` 배포 후 운영 파일 10개의 SHA-256이 일치했다. 이전 개념 지도 주소를 차단한 브라우저에서 세 언어와 11문항의 판서·채점·복귀, 운영 A4 12종을 재확인했다. 검수 기록은 외장 `.scratch/boarding-primary-part-whole-20261213`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49092770904)

### 2026-12-13 · 매쓰 캥거루 경우 나누기 교재

- 2025년 미국판 5–6학년 30번·7–8학년 30번과 2026년 키프로스판 5–6학년 23번·7–8학년 27번·9–10학년 4·17번·11–12학년 14번의 원본과 답을 대조했다. 문항별 판서의 마지막 단계와 채점 결과에서 해당 개념 교재를 열고 같은 판본·회차·문항으로 돌아간다. 매쓰 캥거루에서 원본 판서·유사문제로 연결되는 유효 문항은 1,151문항이며 그중 개념 교재를 직접 여는 문항은 384개다. [키프로스 공식 자료실](https://thalescyprus.com/past-competitions/)
- 지필드 자체 교재 ‘조건을 기준으로 경우 나누기’는 두 개념 설명, 연습 4문항, 재확인 2문항을 담았다. 5–12학년 ‘내 공부’에 담을 수 있다. [교재](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=contest-organised-casework&locale=ko)
- 외장 Mac에서 Hermes OpenAI API gpt-6-luna가 구현했다. Codex가 일곱 문항의 답을 독립 검산하고 한국어·영어·싱가포르 중국어, 320px 세로·740px 가로·1280px 데스크톱, 학생용·교사용 교재와 재확인지 A4 12종을 확인했다. 교사용 힌트 누락을 고쳤고, 채점 화면에서 판서와 교재 링크가 함께 표시되는 경우 교재를 정확히 선택하도록 기존 검사도 수정했다. 회귀 검사 94건이 통과했다.
- 메인에 `93e5e2e61`을 배포했다. 기존 방문자가 이전 개념 지도를 불러오는 문제를 막기 위해 참조하는 경로를 `ee02ef7b1`로 갱신했다. 배포 기록과 검수 파일은 외장 `.scratch/boarding-kangaroo-casework-20261213`에 있다. [교재 배포](https://github.com/docssam1/lete-on/actions/runs/49091052178) · [개념 지도 갱신](https://github.com/docssam1/lete-on/actions/runs/49091453654)
- MAA 공개 자료에는 아직 2026년 AMC 10·12 네 회차의 점수별 인원이 없다. 최근 60회차 중 51회차의 공식 또는 근거가 확인된 전체·일부 인원 자료를 사용한다. SIMCC는 2024·2025년 시험지와 정답표를 LMS에서 제공한다고 안내한다. 같은 판본의 정답표 대조는 남아 있다. [MAA 점수 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [SIMCC 등록 안내](https://sasmo.simcc.org/register/)

### 2026-12-13 · 7학년 확률 모의고사에서 주제별 복습 계획 열기

- 7.SP.C 모의고사의 오답·미응답을 ‘가능성이 같은 결과’와 ‘두 시행의 결과와 확률’에 연결했다. 관련 주제는 각각 한 번만 표시한다. 모두 맞으면 주제를 직접 고르는 확률 계획을 연다. [확률 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-c-mock-exam.html?locale=ko) · [확률 학습계획](https://lete-on.gfieldacademy.net/boarding-school-math/learning-plan.html?goal=school-g7-spc&locale=ko)
- 주제·목표일·주당 학습일·하루 공부 시간을 정하고 해당 개념 설명, 학생용 워크북, 교사용 풀이와 재확인 자료를 연다. 두 주제 모두 연습 4문항과 재확인 2문항이다. 같은 탭의 기존 응시로 돌아갈 수 있다. 계획에 저장하는 내용은 선택한 주제와 일정이다. 단원 전체 평가와 정식 개인 진단은 기존 인수인계 항목을 따른다.
- 외장 Mac에서 Hermes OpenAI API gpt-6-luna가 구현했다. Codex가 전체 8문항의 주제 연결과 개념 쪽, 320px 세로·740px 가로·1280px 화면, 한·영·싱가포르 중국어, 일정 복원, 학생·교사용 전환과 같은 응시 복귀를 검수했다. 유리수·비례 관계·Grade 6과 함께 회귀 109건을 통과했다.
- 메인 b18b12da8로 배포했다. 공개 주소에서 파일 해시와 세 언어의 학습 흐름을 대조했다. 검수 자료는 외장 .scratch/boarding-grade7-probability-plan-20261213에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49089363322)

### 2026-12-13 · 7학년 확률·결과의 목록 모의고사와 오답 복습

- 같은 가능성의 결과, 두 시행의 결과와 순서쌍을 확인하는 자체 8문항을 연다. 적용 기준은 7.SP.C.7a와 7.SP.C.8a–b다. 제한 시간은 켜면 20분이다. 한국어·영어·싱가포르 중국어를 풀이 중이나 제출 후에 바꿀 수 있다. [확률과 결과의 목록 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-sp-c-mock-exam.html?locale=ko) · [7학년 확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- 오답·미응답마다 해당 워크북 문항을 연다. 맞힌 뒤 같은 탭에서 돌아오면 복습 완료가 표시된다. 문항별 답안은 같은 탭에, 정답 수와 기준별 요약은 이 기기에 저장된다. 학년 비교에서는 기존 교재 둘과 확률 모의고사·워크북을 함께 열 수 있다. [7학년 로드맵](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=7#competition-diagnostic)
- 외장 Mac에서 Hermes OpenAI API gpt-6-luna가 구현했다. Codex가 각 정답을 독립적으로 검산하고, 8개 워크북 대응, 점수 저장과 세 언어 전환, 320px 세로·740px 가로·1280px 데스크톱, 20분 자동 제출을 검수했다. 회귀 138건을 통과했고, 공개 주소에서도 세 언어의 채점·복습 경로와 배포 파일 해시를 대조했다.
- 이 세트의 결과는 해당 8문항의 복습에 사용한다. 단원 전체 평가와 정식 진단 검수는 기존 인수인계 항목을 따른다. 배포 커밋 9fd9e48a7 · [GitHub Pages 배포](https://github.com/docssam1/lete-on/actions/runs/49088287085)

### 2026-12-13 · SASMO 6학년 공식 결과표와 2026 수상 기준

- 2019–2026년 Grade 6 자료실에서 해당 연도의 주최 측 결과표를 연다. 2026년 링크는 주최 측 최종 발표 목록의 6학년 자료를 연다. 2019·2020·2023년 채점 결과에서도 같은 회차의 결과표를 열 수 있다. 각 회차에서 결과표, 시험지와 A4 답안지를 바로 열 수 있다. [지필드 SASMO 6학년 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6&locale=ko#past-papers) · [SIMCC 과거 결과](https://sasmo.simcc.org/sasmo-past-year-results/) · [SIMCC 2026 결과](https://sasmo.simcc.org/sasmo-results/)
- 2026 안내를 펼치면 금상 상위 8%, 은상 다음 12%, 동상 다음 20%, 장려상 다음 10%와 주최 측 응시 집단 분류 기준을 확인한다. 개인 성적표는 SIMCC 포털에서 확인한다. 공식 수상은 실제 응시 성적과 주최 측 기준으로 결정된다. Apple Vision으로 공식 안내 이미지를 읽고 지역 주최처의 2026 안내서 8·11쪽과 대조했다. [SIMCC 수상 안내](https://sasmo.simcc.org/) · [2026 안내서 8쪽](https://www.ica.net.pk/new/admin_dashboard/uploads/contests/documents/7/doc_6abb45ca0c36a4.16093419.pdf#page=8) · [SIMCC 개인 성적표 포털](https://form.simcc.org/login-page/)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 세 언어와 320·740·1280px 화면, 8회차 링크의 출처·학년, 키보드와 언어 전환, 실제 2020·2023년 채점 결과와 판서를 대조했다. 회귀 34건이 통과했고 공개용 2019 보호 채점팩 관련 6건은 제외했다. 2019 외장 교사용 검수판은 실제 기출로 검증했다.
- 메인 `ab78cecd1`을 배포했다. 공개 파일 6개의 SHA-256과 운영 사이트의 회차별 공식 결과 링크, 한국어·영어·싱가포르 중국어, 실제 채점 흐름을 다시 확인했다. 검수 기록은 외장 `.scratch/boarding-sasmo-cohort-source-20261213`에 있다. 2020·2021년 결과표의 순위·수상 열과 원점수 열 미확보를 확인하고 검수용 사본을 지웠다. 2024–2026년 같은 판본 공식 답안표와 MAA 2026/2027 공개 점수별 분포는 확보가 남았다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49086831786) · [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · SASMO Grade 6 같은 탭에서 답안 이어 쓰기

- 학생용 SASMO 6학년 채점에서 고른 답과 입력 중인 숫자·분수를 회차별로 임시 보관한다. 같은 탭을 새로고침한 뒤 해당 시험지 PDF와 검증 채점팩을 다시 열면 답안이 복원된다. 시험지와 채점팩은 기존 SHA-256 대조를 거친다. 교사용 화면에는 임시 저장이 적용되지 않는다. [SASMO Grade 6 채점](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo-real-paper.html?year=2023&locale=ko)
- 첫 응시 성적과 오답·미응답 번호는 기존대로 저장한다. 브라우저 세션에 임시 보관하는 값은 학생이 입력한 답이다. ‘이 기기의 진단 내용 지우기’를 확인하면 같은 탭의 SASMO 임시 답안을 함께 지운다.
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 실제 2020·2023 시험지와 채점팩으로 회차 분리와 78/85점 채점, 오답 판서·유사문제, 한국어·영어·싱가포르 중국어, 320px·740px·1280px를 검수했다. 다른 회차 PDF와 손상된 저장값, 저장 차단을 시험했다. 회귀 52건을 통과했고, 공개 2019 등록 채점팩과 옛 교사용 화면이 필요한 6건은 제외했다. 2019 교사용 외장 검수판에서 실제 63/70점 및 임시 답안 미저장을 별도로 확인했다.
- 메인 `cdf29aa4f`을 배포했다. 공개 파일 3개의 SHA-256과 실제 두 회차의 세 언어 답안 복원·채점·판서를 다시 확인했다. 근거는 외장 `.scratch/boarding-sasmo-answer-draft-20261213`에 있다. 같은 판본의 공식 정답표 대조가 남은 2024–2026년은 시험지 자료실에서 열린다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49085711477)

### 2026-12-13 · 매쓰 캥거루 학년·회차 선택과 답안 복원

- 보딩 로드맵의 매쓰 캥거루 버튼에서 학생 학년과 화면 언어를 이어 받아 지필드 기출 화면을 연다. Grade 3–12와 2019–2026년을 버튼으로 고른다. 같은 회차의 공식 시험지와 정답표, 지필드 그림판서를 연결한다. [Grade 7 매쓰 캥거루](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&locale=ko)
- A–E 입력은 같은 브라우저 탭에서 실제 학년·연도·학년군·판본별로 복원한다. 학년이나 연도를 바꾸거나 새로고침한 뒤에도 해당 답안만 유지된다. ‘표시 모두 지우기’는 선택한 회차를 지운다. 저장된 성적표는 기존 요약과 복습 문항 번호를 보관하며 학생의 개별 답은 탭 밖에 저장하지 않는다.
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 한국어·영어·싱가포르 중국어와 320px 세로·740px 가로·1280px 데스크톱, 80개 학년·연도 조합의 40종 시험지·판서, 빈 탭·손상된 저장값·다른 판본·저장 차단, 2019년 키프로스판 6번 무효와 117점 만점을 검수했다. 회귀 검사 173건이 통과했다.
- 메인 `2a4a72711`을 배포했다. 공개 파일 5개의 SHA-256과 세 언어·80개 조합을 운영에서 다시 대조했다. 2019년 키프로스판, 2023년 사우디판, 2025년 미국판 원본 PDF를 확인하고 외장에 이미 보관된 파일과 일치하는 임시 사본 세 개를 정리했다. 검수 기록은 외장 `.scratch/boarding-kangaroo-round-picker-20261213`에 있다. 2019년 키프로스판 8문항의 대응 공식 상세 해설은 미확보다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49084754619)

### 2026-12-13 · AMC·AIME 저장 결과에서 다시 볼 문항 열기

- 최근 8개년 AMC 8·10·12 및 AIME 60회차의 공개 정답표로 자동 채점한 결과를 저장하면, 오답·미응답 문항 번호를 기기에 함께 저장한다. 저장한 회차의 ‘다시 볼 문항’에서 정확한 연도·시험형의 지필드 판서를 열고 유사문제를 이어 푼다. 한국어·영어·싱가포르 중국어로 전환해도 펼쳐 둔 목록과 회차가 유지된다. [경시 기출·누적 진단](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=ko)
- 여러 회차의 복습 개념에서는 최근에 그 개념을 틀리거나 비워 둔 문항의 풀이를 연다. 검수된 문항 태그가 있으면 그 태그를 우선 적용한다. 2020 AMC 8 22번과 2022 AMC 8 11번을 오답 처리해 ‘조건에 맞게 거꾸로 계산하기’에서 2022년 11번으로 이어지는지 확인했다. 예전 요약, 수동·일부 채점, 답이 바뀐 기록에는 문항 번호를 새로 추정하지 않는다. 문항별 답안 값은 복습 기록에 추가하지 않았다.
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 60회차의 정상 300개 저장·복원, 잘못된 문항 목록 782개, 기존 Kangaroo·SASMO 기록, 0.5점 단위 점수와 2025 AMC 12 A 25번의 무효 처리, 세 언어와 320·740·1280px 화면을 검수했다. 회귀 검사 137건이 통과했다.
- 메인 `90fbbe107`을 배포했다. 운영 파일 5개의 SHA-256을 대조하고, AMC 8 두 회차, AMC 10 가을 회차, AMC 12 무효 문항 회차, AIME II에서 채점·저장·새로고침·판서·유사문제 채점까지 다시 확인했다. 외장 `.scratch/boarding-amc-saved-question-review-20261213`에 검수 기록을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49083455792)

### 2026-12-13 · 미국 수학 진단에서 차시 연습과 풀이 확인

- Pre-Algebra·Algebra 1·Geometry·Algebra 2·Precalculus의 학생용 교재 109차시에 연습으로 이동하는 버튼을 연결했다. 연습 218문항은 먼저 푼 뒤 각 문제의 답과 풀이를 한국어·영어·싱가포르 중국어로 펼쳐 확인할 수 있다. 진단에서 들어온 차시의 연습 화면은 같은 응시 결과와 문항으로 돌아간다. 교재에서 언어를 바꿔도 펼친 풀이와 돌아갈 문항을 유지한다. [미국 수학 과정](https://lete-on.gfieldacademy.net/boarding-school-math/us-math.html?course=algebra-1&locale=ko)
- 101개 진단 문항과 연결 차시를 대조했다. Algebra 1 다항식 곱셈에서 진단에 나왔던 식을 반복한 연습 한 문항을 새 식으로 바꿨다. 분배법칙과 동류항 정리를 독립 검산했으며 진단 문제·채점 키를 유지했다. [Algebra 1 다항식 차시](https://lete-on.gfieldacademy.net/boarding-school-math/algebra1-workbook.html?unit=exponents-polynomials&edition=student&locale=ko#lesson-exponents-polynomials-3)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 회귀 검사 40건, 교사용과 학생용 화면의 풀이 218문항 × 3언어, 진단과 교재 왕복 15개 조합, 키보드 초점과 320·740·1280px 화면을 검수했다. 학생용·교사용 A4 PDF 30쌍의 1,482쪽 중 1,476쪽이 텍스트와 그림에서 일치했고, 새 다항식 연습이 들어간 6쪽만 바뀌었다. 펼쳐 둔 답과 풀이가 학생용 인쇄에 나오지 않는 것도 확인했다.
- 메인 `1019913ed`을 배포했다. 운영 파일 9개의 SHA-256, 세 언어와 다섯 과정의 풀이, 다항식 연습과 진단 복귀를 운영에서 대조했다. 검수 기록은 외장 `.scratch/boarding-us-practice-feedback-20261213`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49082201628)

### 2026-12-13 · SASMO 6학년 8개년 인쇄용 답안지

- 2019–2026년 기출 자료실에서 시험지와 함께 지필드 연습용 A4 답안지를 연다. 1–15번은 A–E 선택칸, 16–25번은 답을 적는 칸이다. 한국어·영어·싱가포르 중국어와 요청한 회차를 유지한다. [SASMO 6학년 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6#past-papers) · [2026 답안지](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo-g6-answer-sheet.html?year=2026&locale=ko)
- 2019·2020·2023년은 답안지에서 같은 해 채점 화면을 열 수 있다. 채점 화면에서 인쇄용 양식을 열면 별도 탭에 표시해 이미 입력한 답과 선택한 PDF를 유지한다. 2021·2022년은 보호 검수판에 있고, 2024–2026년 채점은 같은 판본의 공식 답안표 대조가 남았다. [SIMCC 2025 Grade 6](https://sasmo.simcc.org/courses/sasmo-2025-grade-6/)
- 외장 Mac에서 Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 실제 시험지의 객관식과 단답형 구성을 대조하고, 24개 A4 출력물의 쪽수·문항·글자와 여백을 검수했다. 2020·2023년 시행지와 검증팩을 사용해 새 탭을 닫은 뒤 답안이 유지되고 채점되는 것을 확인했다. 회귀 검사 49건이 통과했고 기존 2019년 보호 자료가 필요한 6건은 이번 실행에서 제외했다.
- 메인 `0443869e8`과 모바일 터치 영역 수정 `f8454ddad`를 반영했다. 운영에서 공개 파일 9개의 SHA-256, 세 언어·8회차 A4 출력, 320px 세로·740px 가로·데스크톱, 실제 2020·2023년 채점 흐름을 확인했다. 기록은 외장 `.scratch/boarding-sasmo-print-sheet-20261213`에 보관한다. [최종 배포 기록](https://github.com/docssam1/lete-on/actions/runs/49081196294)

### 2026-12-13 · 삼각형의 세 변과 둘레 교재

- 삼각형이 성립하는 변의 범위, 둘레가 정해진 이등변삼각형의 정수 변, 정삼각형을 포함하는 조건을 지필드 차시로 연결했다. 개념과 예제, 창작 연습 두 문항, 새 문제로 다시 확인하기 한 문항을 한국어·영어·싱가포르 중국어로 제공한다. Grade 7–12 ‘내 공부’에 담을 수 있다. [삼각형의 세 변과 둘레](https://lete-on.gfieldacademy.net/boarding-school-math/unit-workbook.html?cluster=contest-triangle-inequality&mode=workbook&audience=student&locale=ko&paper=A4)
- 매쓰 캥거루 2019년 7–8학년 4번, 2020년 9–10학년 14번, 2023년 11–12학년 11번, 2026년 11–12학년 1번과 AMC 10 2025 A 3번에 교재를 연결했다. 판서와 채점 결과에서 교재를 열고 같은 회차의 문항으로 돌아간다. 판본과 문항이 맞는 지필드 교재 연결은 매쓰 캥거루 전체 377문항에 있다. 2019년 키프로스의 공개 자료실에는 시험지와 정답표가 있으며 남은 8문항의 대응 공식 상세 해설은 미확보다. [키프로스 공식 자료실](https://thalescyprus.com/past-competitions/)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 시행 PDF 네 개의 해시와 해당 문항을 대조했다. 2020년 시험지는 Apple Vision으로 읽고 분수를 그림과 다시 맞췄다. 학생용 A4 4쪽, 교사용 A4 3쪽을 세 언어로 확인했다. 회귀 검사 102건을 통과했다.
- 메인 `5238f4d46`을 배포했다. 공개 파일 9개의 SHA-256을 대조하고 운영에서 실제 PDF 네 개의 세 언어 판서에서 교재로 이동, 두 채점 화면, 학년별 ‘내 공부’, 교재 복귀와 세 언어 A4 출력을 검수했다. 근거는 외장 `.scratch/boarding-triangle-inequality-20261213`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49079803815)

### 2026-12-13 · AMC·AIME 성적표의 표본 내 점수 위치

- AMC 8·10·12와 AIME 채점 결과, 저장한 회차 성적표와 누적 회차 목록에 같은 점수표의 위치를 표시한다. 내 점수보다 낮은 응시자 비율에서 내 점수 이하의 비율까지 보여 주고 집계 인원을 함께 적는다. 인원 범위가 주어진 그래프는 보수적으로 계산했다. 점수가 없는 막대나 일부 점수만 남은 표에서는 기존 인원 수치만 표시한다. [2019 AMC 8 채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2019&locale=ko)
- 최근 60회차의 출처와 행을 점검했다. 42회차 2,433개 점수 행에 위치를 계산할 수 있다. 2019 AMC 8 보고서 4쪽의 미국·캐나다 표본 94,634명은 20점 동점자가 918명이며 표시 범위는 96.8%–97.9%다. 2025 AMC 10 B의 90점은 누적 인원 범위를 대조했고, 그래프에 정확한 점수 표기가 없는 6점에는 위치를 붙이지 않았다. 점수별 인원 자료를 확보하지 못한 9회차의 기준점·평균·중앙값 표시는 계속 제공한다. [MAA 점수 분포 자료실](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 외장 Mac에서 Hermes OpenAI API `gpt-6-luna`가 구현했다. Codex가 기존 집계와 PDF, 점수 끝값, 전체·부분·미확보 표, 회차 전환, 저장·새로고침·누적, 한국어·영어·싱가포르 중국어, 모바일 세로·가로·데스크톱을 검수했다. 회귀 검사 73건을 통과했다.
- 메인 `69ad6ab4c`을 배포했다. 공개 파일 8개의 SHA-256을 대조하고 운영에서 23개 회차·점수 조합을 세 언어로 다시 확인했다. 외장 `.scratch/boarding-cohort-position-20261213`에 계산과 브라우저 검수 기록을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49078899145)

### 2026-12-13 · Grade 7 비와 비례 관계 모의고사에서 복습 계획 열기

- 지필드 공개 7.RP.A 단원 모의고사에서 틀리거나 비워 둔 문항을 단위율, 비례 관계의 표·그래프·식, 비례와 백분율 활용으로 모아 한 번씩 보여 준다. 주제마다 기존 워크북 8·20·8문항을 열며, 모두 맞히면 비와 비례 관계의 일반 학습 계획을 연다. [7학년 비와 비례 관계 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-rp-a-mock-exam.html)
- 한국어·영어·싱가포르 중국어로 결과, 계획, 학생용 워크북과 교사용 지도서가 이어진다. 목표일·학습일·학습 시간을 사용하고 뒤로 가면 응시 결과를 복원한다. 브라우저 설정에 들어가는 값은 과정·주제·일정이다. 공개 모의고사 결과와 별도로 정식 진단은 준비 상태다. [7.RP.A 학습 계획](https://lete-on.gfieldacademy.net/boarding-school-math/learning-plan.html?goal=school-g7-rpa)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 제공 워크북과 교과 기준을 대조하고, 320px 세로·740px 가로·데스크톱에서 세 주제의 문항과 언어, 계획 설정, 교사용 링크, 만점, 유리수와 Grade 6 과정 전환을 검수했다. 회귀 검사 59건을 통과했다.
- 메인 `bdb120228`을 배포했다. 운영 파일 9개의 SHA-256을 대조하고 공개 주소에서 세 언어의 복습 계획, 워크북 왕복, 만점과 과정 전환을 다시 확인했다. 외장 `.scratch/grade7-rpa-mock-plan-20261213`에 검수 기록을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49077700905)

### 2026-12-13 · Grade 7 유리수 모의고사 결과에서 복습 계획 열기

- 공개 7.NS.A 단원 모의고사 제출 뒤 틀렸거나 비워 둔 문항에 해당하는 복습 주제를 한 번씩 보여 준다. 10번만 틀리면 ‘분수와 소수 표현’을 열어 7.NS.A.2d 워크북 4문항으로 이어진다. 모두 맞히면 일반 Grade 7 학습 계획을 연다. [Grade 7 공개 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ns-a-mock-exam.html?locale=ko)
- 주제를 고르면 이전에 정한 목표일, 주당 학습일과 시간을 사용한다. 계획 링크에 들어가는 값은 과정, 주제, 언어다. 결과에서 계획과 워크북을 열고 뒤로 가면 같은 응시 결과가 다시 열린다. 한국어·영어·싱가포르 중국어로 주제 지원과 워크북을 확인했다.
- Hermes의 OpenAI API `gpt-6-luna`가 구현했다. Codex가 교수설계·UX Writing 스킬로 실제 14문항의 정답 기준과 교재를 대조하고 복습 연결을 검수했다. 320px 세로, 740px 가로, 데스크톱에서 미응답·오답 혼합, 10번만 오답, 전부 미응답, 만점과 언어 전환을 확인했다. 잘못된 주제 주소, 학생·교사 보기, 기존 비례 모의고사도 확인했다. 외장 Mac에서 파일을 직접 열어 중국어 복습 계획으로 이동하는 것도 확인했다.
- 메인 `586c9b72d`를 배포했다. 회귀 검사 50건이 통과했고 공개 파일 7개의 SHA-256, 운영 사이트의 채점 결과에서 세 언어 복습 계획과 워크북 왕복을 확인했다. 외장 `.scratch/grade7-mock-plan-handoff-20261213`에 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49076352157)

### 2026-12-13 · Grade 7 유리수 학습 계획과 주제별 워크북

- 보딩의 ‘학습 계획’에서 Grade 7 유리수 계획을 한국어·영어·싱가포르 중국어로 연다. 주제, 목표일, 학습일, 하루 학습 시간을 고른 뒤 계획을 본다. 언어를 바꿔도 방금 입력한 선택과 이미 적용한 계획이 각각 유지된다. 공개 단원 모의고사와 단원별 개인 진단 준비 상태를 함께 확인할 수 있다. [Grade 7 학습 계획](https://lete-on.gfieldacademy.net/boarding-school-math/learning-plan.html?goal=school-g7-nsa&locale=ko)
- 유리수의 덧셈과 뺄셈, 곱셈과 나눗셈, 분수와 소수, 활용 문제를 기존 7.NS.A 워크북의 해당 기준으로 바로 연다. 학생은 해당 개념이나 첫 연습부터 보고, 교사는 같은 주제의 지도서와 재확인 자료를 본다. 기준과 선택지를 실제 워크북 문항과 대조했다. [캘리포니아 교육부 Grade 7 기준](https://www2.cde.ca.gov/cacs/math?dl=0&maxgrade=7&mingrade=7&order=0&page=0&perpage=100)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 UX Writing·교수설계·PDF 스킬로 세 언어의 학습 계획과 주제 연결, 키보드 언어 전환, 학년별 목록 진입, 교사용 재확인, 320px 세로와 모바일 가로, 데스크톱 및 A4를 검수했다. 인쇄본은 세 언어 모두 A4 2쪽이며 계획과 진단 준비 상태가 함께 나온다. Mac 로컬 파일에서 중국어 분수·소수 워크북 4문항도 열었다. 외장 `.scratch/grade7-plan-trilingual-20261213`에 브라우저 및 PDF 검수와 배포 로그를 보관한다.
- 메인 `8ff856c90` 배포 후 운영 파일 8개의 SHA-256을 대조했다. 회귀 검사 86건을 통과했고 운영에서 세 언어와 네 주제의 워크북, 학년 이동, A4 인쇄를 다시 확인했다. Grade 7 정식 진단은 독립 교사 2인 승인과 실제 접근성 검수, 인증 응시·채점 및 학생 파일럿이 남았다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49075552047)

### 2026-12-13 · 지필드 SAT Math 기초 연습 세 언어 전환

- Grade 6–10 보딩 로드맵에서 지필드 자체 SAT Math 기초 연습 20문항을 한국어·영어·싱가포르 중국어로 연다. 문항, 보기, 힌트, 풀이 단계와 이어서 생각할 질문을 함께 전환한다. 언어와 주제를 바꾸어도 이 화면에서 고른 답, 정답 확인 개수, 펼쳐 둔 풀이를 유지한다. 다시 시작하면 기록을 비운다. [Grade 7 기초 연습](https://lete-on.gfieldacademy.net/boarding-school-math/sat-foundation-practice.html?grade=7&locale=ko)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 UX Writing·교수설계·PDF 스킬로 문항 순서, 보기 100개, 정답과 계산, 분수 표기, 키보드 포커스 및 A4를 검수했다. 320px 세로·740px 가로·데스크톱에서 가로 잘림 없이 열리는 것을 확인했다. 인쇄본은 한국어와 싱가포르 중국어 각각 6쪽, 영어 7쪽이며 열린 해설과 선택 색은 인쇄에서 숨긴다. 외장 `.scratch/boarding-sat-trilingual-20261213`에 검수 스크립트와 로그를 보관한다.
- 메인 `4e4530365`를 배포했다. 회귀 검사 62건이 통과했다. 운영 파일 5개의 SHA-256을 대조했고 운영 화면에서 세 언어의 20문항 채점, 학년별 로드맵 복귀와 A4 인쇄를 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49074047583)
- SASMO 2025 Grade 6 공식 과정은 무료 수강 등록과 로그인을 안내한다. 2024–2026년 같은 판본 공식 답안표의 직접 대조는 남아 있다. [SIMCC 2025 Grade 6](https://sasmo.simcc.org/courses/sasmo-2025-grade-6/)

### 2026-12-13 · 매쓰 캥거루 3–4학년 쌓기나무와 나눗셈 교재

- ‘쌓기나무를 층별로 세기’는 층마다 이미 있는 수를 세고 완성된 모양에 더 필요한 수를 구한다. ‘같은 크기의 묶음으로 나누기’는 묶음 수와 한 묶음의 크기를 구별한다. 두 차시는 개념·예제, 지필드 창작 연습 2문항, 다시 확인 1문항을 한국어·영어·싱가포르 중국어로 제공한다. 3·4학년 ‘내 공부’에 담을 수 있다. [초등 매쓰 캥거루 내 공부](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=4&program=kangaroo&locale=ko#my-study)
- 6개 판본의 실제 시험지로 12문항의 풀이와 연결할 차시를 대조했다. 2019–2026년 매쓰 캥거루에서 지필드 교재로 바로 가는 문항은 373개다. 2019년 3–4학년 13번은 원본 6쪽과 판서의 식이 16개로 일치해 세 언어 본문도 16개로 고쳤다. 첫 단계의 계산과 다음 단계, 공식 정답 B를 확인했다. [13번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=3-4&grade=4&number=13&locale=ko)
- Hermes의 OpenAI API `gpt-6-luna`가 구현했다. Codex가 교수설계·PDF 스킬로 문항과 교재 연결, 학년 제한, 채점·다시 확인, 답이 표시되는 인쇄 범위를 검수했다. 12문항의 세 언어 경로와 2019년 채점 결과의 두 차시 연결, 해당 문항으로의 복귀를 확인했다. 두 교재의 학생용·교사용 A4 12부에서 규격, 잘림, 답안 분리와 표를 확인했다. 외장 `.scratch/kangaroo-primary-foundations-20261213`에 원본 쪽 대조와 설명 근거, 인쇄본, 로그를 보관한다.
- AMC 2019 12 B, 2020 12 A, 2021년 봄 10 B·12 B의 후보를 다시 대조했다. 공개 페이지에 나온 2019 보존본은 표지와 안내, 2020 자료는 시행 안내서, 2021 봄 자료는 해설집이었다. 영어 시행 책자 4회차 11문항의 직접 대조는 남아 있다.
- 메인 `7c9ef4c8e`를 배포했다. 최종 커밋의 회귀 검사 139건이 통과했다. 운영 파일 11개의 SHA-256이 일치했으며 운영 사이트에서 36개 그림판서·교재 왕복, 두 채점 결과 연결, 두 교재를 세 언어로 채점하고 A4 12부를 출력하는 흐름을 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49072812756)

### 2026-12-13 · AMC·AIME 채점 결과의 점수별 응시 인원

- AMC 8·10·12와 AIME의 회차별 채점 결과에서 점수별 인원과 내 점수 위치를 보여 준다. 원자료가 인원 범위만 뒷받침할 때는 색 막대와 사선으로 하한과 상한을 표시한다. 자료에 없는 점수는 비워 두고 점수별 인원표에서 표본 범위와 출처를 확인할 수 있다. [2019 AMC 8 채점 결과](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=7&program=amc8&year=2019&locale=ko)
- 최근 60회차 중 51회차의 전체 또는 일부 인원 자료를 연결했다. 2019 AMC 10 A, 2026 AMC 10·12 A/B, 2019 AIME II, 2020 AOIME, 2022 AIME I/II의 인원 자료는 미확보다. 인원이 없는 회차는 공개 자료로 확인할 수 있는 기준점·평균·중앙값을 표시한다. MAA 공개 포털과 보존본 재확인 기록은 외장 `.scratch/boarding-score-histogram-20261213/source-check.md`에 있다. [MAA 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex는 UX Writing과 지필드 웹 UI 라이브러리 선택 스킬을 참고해 한국어, 영어, 싱가포르 중국어의 320px 세로·740px 가로·데스크톱에서 원자료와 막대·인원표·내 점수 위치를 확인했다. 회차·언어를 바꿔도 자료가 맞고 키보드로 표를 열 수 있다. 실행 기록과 캡처는 같은 외장 폴더에 있다.
- 메인 `b97751ba4`를 배포했다. 운영 파일 5개의 SHA-256이 일치하고 운영에서 13회차를 세 언어로 확인했다. 회귀 58건은 전체 재실행에서 통과했다. 첫 동시 실행에서 날짜 입력 한 건에 시간 초과가 있었으며 해당 검사는 기존 운영판, 변경판 단독 실행, 전체 재실행에서 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49071570319)

### 2026-12-13 · 매쓰 캥거루 2019 기출 14문항의 개념 교재 연결

- 2019년 키프로스 시행지 다섯 학년군의 14문항에서 판서와 채점 결과를 지필드 교재로 연결했다. 자릿값별 숫자 출현 횟수, 겉으로 드러난 면, 방정식, 포함배제, 참·거짓 경우, 최댓값·최솟값, 비와 단위율, 일차함수 차시를 연다. 2019–2026년 기출에서 교재로 바로 갈 수 있는 문항은 361개다. [9–10학년 18번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=9-10&grade=10&number=18&locale=ko)
- Hermes OpenAI API의 `gpt-6-luna`가 연결을 구현했다. Codex가 PDF와 교수설계 스킬을 적용해 판서 풀이, 원본 판본, 기존 교재를 대조했다. 320px 세로, 740px 가로와 데스크톱에서 세 언어로 총 42번 판서→교재→원래 문항 연결을 확인했다. 판서 마지막 단계와 채점 결과에서 교재를 열 수 있으며 방문만으로 완료 표시는 생기지 않는다. 회귀 37건이 통과했다.
- 프랑스, 스웨덴, 북마케도니아의 2019년 자료를 더 대조했다. 조건이 다른 문항과 정답만 표시된 자료는 제외했다. 키프로스판 8문항의 공식 상세 해설은 미확보다. 폴란드 2019년 Kadet·Junior·Student 인쇄 해설집의 공개 견본을 확인했고 본편 문항은 대조 전이다. 출처, 원본 PDF 검수와 회귀 기록은 외장 `.scratch/kangaroo-2019-source-followup-20261213`에 보관한다. [키프로스 자료실](https://thalescyprus.com/past-competitions/) · [스웨덴 자료실](https://ncm.gu.se/klassrum/kanguru/arbetavidare/) · [폴란드 인쇄 해설집](https://www.aksjomat.torun.pl/pl/p/Matematyka-z-wesolym-kangurem-Suplement-2019-KadetJuniorStudent/248)
- 메인 `16ee5955a`를 배포했다. 운영 파일 4개의 SHA-256이 일치한다. 운영 사이트에서 실제 PDF를 사용해 세 언어의 문항 42건, 채점 결과의 일차함수 교재 연결, 교재에서 같은 문항으로 돌아오는 흐름을 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49070299066)

### 2026-12-13 · Grade 7 유리수 연산 정식 진단의 응시·채점 검수

- 외장 Mac의 격리된 PostgreSQL 17.5에서 가상 계정과 답안으로 18문항의 제출, 자동 채점 14문항과 교사 채점 4문항, 학생용·교사용 결과 저장을 검수했다. 교사 채점이 모두 끝나야 결과가 열린다. 서술형 미응답은 교사가 확인한 뒤 0점으로 기록하며 오개념 집계에서 제외한다.
- 학생 본인과 배정된 교사로 열람을 제한한다. 정지 계정, 비활성 학습자, 만료된 교사 배정은 열람이 차단된다. 교사는 학생 답안을 대신 제출할 수 없다. 교사용 결과 저장 오류를 재현하여 채점 완료 상태와 두 결과가 함께 되돌아오고, 다시 실행해도 결과가 중복 저장되지 않음을 확인했다.
- Hermes OpenAI API의 `gpt-6-luna`가 로컬 검수판을 작성했다. Codex가 Supabase 스킬로 기존 계정 정책, 가상 시험과 문항의 고정 연결, 누락 응답, 동시 요청과 저장 실패를 검수했다. 로컬 검사 10건 및 공개 교재·모의고사·진단 계약 회귀 91건이 통과했다. 운영 로드맵에서는 한국어·영어·싱가포르 중국어로 교재가 열리고 정식 진단은 잠겨 있음을 확인했다.
- 검수판, 명령, 해시 및 로그는 외장 `.scratch/grade7-auth-rehearsal-20261213`에 보관했다. Git에는 이 인수인계만 반영한다. 독립 교사 2인의 문항 승인, 실제 스크린리더 사용자 검수, 승인 시험지로 Supabase 로그인·응시·채점 검증과 학생 파일럿이 남았다.
- 외장 Mac에서 Hermes OpenAI API의 `gpt-6-luna`가 만든 검사로 PostgreSQL 17.5 테스트 데이터베이스를 정상 종료한 뒤 별도 프로세스에서 두 번 다시 열었다. 첫 재시작에서 가상 답안 18건과 교사 채점 3건이 보존됐고, 마지막 교사 채점 전에는 점수와 분석이 잠겨 있었다. 마지막 채점 뒤 두 번째 재시작에서 답안 18건, 채점 근거, 학생용·교사용 결과를 대조했다. 중복 제출과 재확정은 기존 결과를 반환했고 다른 학생과 미배정 교사는 해당 결과를 열 수 없었다. Codex가 메모리 전용과 교사 채점 누락을 각각 재현해 검사가 실패하는 것도 확인했다. 기존 로컬 검사 10건, 공개 계약 검사 29건과 운영 세 언어의 공개 잠금 점검이 통과했다. 스크립트·로그는 외장 `.scratch/grade7-nsa-persistence-20261213`에 있다. 실제 Supabase 로그인과 강제 종료 후 복구는 별도 검증이 필요하다. [PGlite 저장 방식](https://pglite.dev/docs/api#datadir)

### 2026-12-13 · SASMO 6학년 회차별 채점 연결

- 기출 자료실의 6학년 채점·해설에서 2019·2020·2023년을 각각 연다. 채점 등록이 끝나지 않은 회차의 채점 주소는 요청한 연도의 시험지 목록으로 이어진다. 2021·2022·2024·2025·2026년은 시험지를 열고 ‘채점 준비 중’을 확인한다. 잘못된 연도는 6학년 목록에서 확인할 수 있다. [SASMO 6학년 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6#past-papers)
- 2024년으로 표시된 베트남어 정답표는 24·25번이 2022년판과 일치해 2024년 대조에서 제외했다. Google Drive의 기존 2024년 6학년 폴더에는 시험지만 있다. SIMCC 2024·2025년 자료는 로그인 또는 수강 등록이 필요하다. 말레이시아 운영처는 2024년 시험지와 해설을 판매한다. 2024–2026년의 같은 판본 공식 답안표 확보는 남았다. 외장 `boarding-sasmo-answer-key-20261213/source-review.md`에 출처 확인을 보관하고 기존 SIMCC 문의 초안에 세 회차의 답안표와 정정 사항을 반영했다. [SIMCC 등록 안내](https://sasmo.simcc.org/register/) · [말레이시아 운영처 2024년 자료](https://order.smo-testing.com/product/sasmo-2024-grade-6/)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 PDF·Google Drive 스킬로 자료를 대조하고, 320px 모바일·가로 화면·데스크톱에서 세 언어와 회차 이동을 검수했다. PDF 뷰어가 로드되지 않아도 등록되지 않은 회차는 자료실로 이어진다. 실제 2020·2023년 시험지와 채점팩으로 기존 점수·판서·언어 전환이 유지되는지 확인했다.
- 메인 `d4421d776`과 목록 로딩 지연 수정 `cc7536445`을 배포했다. 회귀 검사 26건과 실제 원본 채점·판서 검사 5건이 통과했다. 운영 파일 7개의 SHA-256을 대조했고 3개 화면에서 회차 선택과 목록이 늦게 로드될 때의 학년 전환을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49068095308)

### 2026-12-13 · SASMO 연도별 기출의 언어 전환

- SASMO 자료실의 학년 필터, 시험지·정답·해설, 인쇄 안내와 접근성 이름을 한국어·영어·싱가포르 중국어로 전환한다. 보딩 로드맵에서 선택한 학년과 언어가 자료실로 이어진다. 자료실에서 언어를 바꿔도 학년 선택과 들어온 위치가 유지된다. [SASMO 6학년 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6#past-papers)
- 6학년을 선택하면 학년 필터 바로 아래에서 2019·2020·2023년 채점·해설로 들어갈 수 있다. 채점 화면에서 자료실로 돌아올 때도 같은 언어와 공부 맥락을 유지한다. 이번 전환 범위는 SASMO 연도별 자료실이다. PDF는 시행판의 언어로 열리며 2024–2026년 채점에는 같은 판본의 공식 답안표가 필요하다.
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 UX Writing 스킬을 적용해 학년 용어와 버튼 위치를 설계하고, 11개 2025 영어 시험지의 주소와 브라질판 안내, 로그인 안내, 저장 차단과 자료 목록 오류를 검수했다. 320px 모바일과 가로 화면, 데스크톱에서도 확인했다. 검수 기록은 외장 `.scratch/boarding-sasmo-locale-20261213`에 있다.
- 메인 `7656941f7`을 배포했다. 단위·브라우저 회귀 검사 65건이 통과했고 운영 파일 6개의 SHA-256을 대조했다. 운영 사이트에서 세 언어 전환, 채점 화면 왕복, 기출 링크, 3개 화면 너비, 저장 차단과 자료 요청 실패를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49066614293)

### 2026-12-13 · SASMO 2025 영어 원본 시험지 자료실

- 2025년 영어 원본 시험지 11개를 Grade 1–12 필터에서 연다. Grade 11·12는 공통 PDF 한 개를 사용한다. Grade 6은 ICA의 영어판 20쪽과 Mathletes의 영어·포르투갈어판 17쪽을 고를 수 있다. 11개 PDF는 A4다. [6학년 SASMO 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6#past-papers) · [ICA 2025 원본 목록](https://www.ica.net.pk/new/contest_detail.php?id=7) · [SIMCC 국가별 운영처](https://simcc.org/country-partners/)
- PDF 스킬로 6학년 원본의 문항 25개, 객관식 보기 순서와 그림을 브라질판과 대조했다. ICA 파일에서는 20·21번의 제목과 본문이 쪽을 나누어 이어진다. 판서 좌표는 판본별로 확인해야 한다. 2024–2026년 Grade 6 채점 연결은 같은 판본의 공식 답안표 대조가 남아 있다. [6학년 영어 원본](https://www.ica.net.pk/new/admin_dashboard/uploads/contests/documents/7/doc_6ab37fb65ff462.97410969.pdf)
- Hermes OpenAI API의 `gpt-6-luna`가 자료실 연결을 작성했다. Codex가 출처, 파일과 표지, 학년별 집계, 모바일 화면, 기존 2024–2026 브라질판과 33개 공식 과정 연결을 검수했다. 외장 `.scratch/boarding-sasmo-source-20261213`에 근거를 보관한다. 회귀 검사 35건이 통과했다.
- 메인 `a2d480e69`을 배포했다. 운영 파일 3개 해시가 일치했다. 운영 320px 화면에서 Grade 6 진단의 자료실 링크, 영어 원본 PDF 새 탭 열기, 12개 학년 필터, 공통 Grade 11–12 파일, Grade 6 브라질판과 공식 과정 링크를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49065390776)

### 2026-12-13 · Grade 7 공개 모의고사 이어 풀기와 시간 제한 선택

- 7.NS.A 유리수 연산과 7.RP.A 비와 비례 관계의 모의고사는 현재 탭에서 답안을 이어서 푼다. 같은 탭에서 새로고침하거나 로드맵에서 다시 열면 답과 남은 시간이 돌아오고, 첫 미응답 문항으로 초점이 이동한다. 새 응시에는 기존 40분 제한이 기본으로 선택되며, 시작 전에 시간 제한을 끌 수 있다. 제한 시간 만료 시 기존 답안으로 한 번 제출한다. [유리수 연산 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ns-a-mock-exam.html) · [비례 관계 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-rp-a-mock-exam.html)
- 문항별 답은 탭의 세션에 두고 결과 요약은 기존 기기 저장소에 남긴다. 다른 응시의 주소, 활성 응시의 복습 완료 기록, 저장 차단, 레거시 제출 결과의 복원, 제출 후 유사문제에서 돌아오는 흐름을 확인했다. 저장을 사용할 수 없을 때는 열린 화면에서 계속 응시하고 제출할 수 있도록 안내한다.
- Hermes OpenAI API의 `gpt-6-luna`가 초기 구현을 맡았다. Codex가 상태·URL 복구 설계, 제출 요약 중복 방지, 시간 만료, 세 언어의 문구와 초점을 검수했다. UX Writing 스킬을 적용했고 모의고사·워크북·정식 진단 잠금 회귀 48건이 통과했다. 기록은 외장 `.scratch/boarding-grade7-mock-resume-20261213`에 보관한다. 정식 18문항 진단의 독립 교사 승인, 실제 스크린리더 사용자 검수, 인증 응시·채점과 학생 파일럿은 남아 있다.
- 메인 `b1c3968bd`을 배포했다. 운영 파일 7개의 SHA-256이 일치했고, 운영에서 2개 모의고사의 제한 시간 켜기·끄기, 새로고침, 이전 응시 주소, 세 언어 전환, 복습 완료 후 같은 응시 복귀를 대조했다. 시간 검사의 기준은 각 응시가 저장한 마감 시각으로 고정했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49064430229)

### 2026-12-13 · AMC 여러 회차 예상점수의 풀이 날짜와 무효 문항 처리

- 예상 범위는 선택한 풀이 날짜까지의 성적을 사용한다. 미래 날짜를 입력해도 서울 기준 오늘 뒤의 기록은 계산에서 제외된다. 로컬 가상 응시에서 12월 2일은 비교 가능한 2회만 있고, 12월 5일에는 72–120점이 표시됐다. 12월 7일의 성적은 12월 5일 결과에 섞이지 않았다. 저장 후 카드와 누적 기록, 새로고침에서도 같은 기준을 사용한다.
- 2025 AMC 12 A는 전원 6점으로 처리된 무효 문항이 있어 일반 배점 회차의 예상 범위에서 제외한다. 같은 회차의 공식 점수, 공개 분포 기준 구간, 회차별 진단·누적 개념 집계는 그대로 제공한다. 기존 기록도 회차의 실제 배점으로 판별한다. [AMC 12 성적표](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?grade=10&program=amc12&year=2025&form=A&locale=ko) · [무효 문항 공개 설명](https://live.poshenloh.com/past-contests/amc12/2025A/problem/25)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 날짜 기준과 저장 전후 자료 범위, 무효 문항 배점의 유지, 캐시 갱신, 한국어·영어·싱가포르 중국어를 검수했다. 검수 자료는 외장 `.scratch/boarding-forecast-integrity-20261213`에 있다.
- 최근 60회차 중 점수별·구간별 인원 자료가 있는 회차는 51개다. MAA 공개 포털의 최신 학년도는 2025/2026이다. 미확보는 2019 AMC 10 A, 2026 AMC 10·12 A/B 4회차, 2019 AIME II, 2020 AOIME, 2022 AIME I·II다. [MAA 점수 분포 포털](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 메인 `3e0dcd023`을 배포했다. 회귀 검사 126건과 2019 매쓰 캥거루 공식 PDF 채점 검사가 통과했다. 운영 파일 5개 해시가 일치했다. 운영 주소에서 과거·미래 날짜 범위, 2025 AMC 12 A 공식 점수와 비교, 저장·누적 성적·새로고침, 세 언어에서의 동일 결과를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49063572337)

### 2026-12-13 · 매쓰 캥거루 2019 평균·나이 합·최단 경로 판서

- 9–10학년 17번은 수직선의 같은 두 거리로 평균을 설명한 뒤 답을 넣고 평균을 검산한다. 18번은 네 사람의 나이 합을 한 해씩 표시한다. 11–12학년 15번은 원래 지그재그를 따라가고, 세 대칭축을 따라 펼친 뒤 피타고라스 정리로 최단 길이를 구한다. 각 단계의 원본 표시, 판서 그림, 수식, 한·영·중 설명이 함께 바뀐다. [9–10학년 17번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=9-10&number=17&locale=ko) · [9–10학년 18번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=9-10&number=18&locale=ko) · [11–12학년 15번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=11-12&number=15&locale=ko)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 실제 키프로스 시행지 4·5쪽과 정답표를 대조했다. 평균의 중점 설명과 답 공개 시점, 원본에 표시하는 위치, 가족 관계의 번역, 펼친 정사각형 네 개의 비율과 경계 교점을 고쳤다. 세 화면 크기에서 일곱 단계, 세 언어의 전환, 관련 연습 채점과 같은 단계 복귀를 검수했다. 경시 회귀 66건도 통과했다. 외장 `.scratch/kangaroo-2019-remaining-20261213`에 PDF 대조와 브라우저 검수 근거가 있다. [9–10학년 시행지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-9-10.pdf#page=4) · [11–12학년 시행지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-11-12.pdf#page=5)
- 에스토니아, 포르투갈, 독일의 2019년 시험 아카이브를 추가 확인했다. 주최 측 상세 해설을 연결한 항목은 1,143문항이며, 키프로스판 8문항의 대응 상세 해설은 미확보다. [에스토니아 자료실](https://teaduskool.ut.ee/et/ainevoistlused/kanguru-voistluse-arhiiv) · [포르투갈 자료실](https://www.mat.uc.pt/canguru/arquivo.html) · [독일 자료실](https://www.mathe-kaenguru.de/chronik/aufgaben/index.html)
- 메인 `e3d787fb7`을 배포했다. 공개 파일 4개의 SHA-256이 일치했고, 운영 주소에서 실제 시행 PDF를 열어 일곱 단계의 원본 표시와 판서, 세 언어, 연습 후 판서 복귀를 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49062654290)

### 2026-12-13 · Grade 7 공개 단원 모의고사 복습과 완료 표시

- 7.NS.A 유리수 연산, 7.RP.A 비례 관계의 공개 모의고사에서 오답·미응답에 연결된 28문항의 관련 연습을 푼다. 맞힌 연습은 현재 탭의 같은 응시에 완료로 남고, 복습 결과의 ‘다음 관련 연습’이 첫 미완료 문항을 연다. 같은 결과 문항으로 돌아올 때 언어, 초점, 응시 점수와 문항 응답이 유지된다. 새 응시는 그 회차의 연습 완료를 새로 센다. [유리수 연산 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ns-a-mock-exam.html) · [비례 관계 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-rp-a-mock-exam.html)
- 기존 워크북 연습 15문항에 해당 풀이를 보여 주고, 별도 화면 연습 13문항에는 한국어·영어·싱가포르 중국어 풀이를 추가했다. 새 풀이의 계산과 정답을 독립 검산했다. 관련 연습 완료 표시와 화면 전용 풀이는 시험 점수나 등급 산정에 쓰지 않는다. 한·영·중 A4 출력물 6종 39쪽을 이전판과 비교해 텍스트와 렌더링이 같았다.
- Hermes OpenAI API의 `gpt-6-luna`가 기능과 풀이를 작성했다. Codex가 교수설계와 PDF 스킬을 사용해 구현을 검수하고 언어 전환 갱신, 워크북 기존 문항의 완료 처리, 세 언어 풀이를 교정했다. 85개 회귀와 최종 모의고사 14개 검사, 세 언어 28문항의 오답·정답 처리, 결과 복귀, 최초 점수 유지, 새 응시 분리를 확인했다. 외장 `.scratch/boarding-grade7-mock-review-20261213`에 검수 근거를 보관한다. 정식 7.NS.A 진단의 독립 교사 승인, 실제 스크린리더 검수, 인증 응시·채점과 학생 파일럿은 남아 있다.
- 메인 `61c098a08`을 배포했다. 운영 파일 8개의 SHA-256이 일치했다. 운영 주소에서 28문항의 풀이와 복습 완료, 언어·시험 점수·응시 구분의 유지, 320px 브라우저 뒤로 가기와 다음 미완료 문항을 다시 확인했다. 외장 `production.log`, `print-comparison.log`, `session-isolation.log`에 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49061429703)

### 2026-12-13 · 미국 수학 다섯 과정 학습 진도와 이어서 공부하기

- Pre-Algebra 27차시, Algebra 1 32차시, Geometry 16차시, Algebra 2 18차시, Precalculus 16차시에서 학생이 연습을 마치면 해당 차시를 완료로 표시할 수 있다. 표시와 취소는 현재 브라우저에 저장된다. 내 공부의 과정별 차시 수와 완료 배지가 갱신되고, 이어서 공부하기는 첫 미완료 차시를 연다. 방문만 하면 ‘열어 봄’으로 표시한다. 세 언어를 바꾸거나 다른 탭에서 내 공부를 열어도 진도와 교과·경시의 목록 순서가 유지된다. [보딩스쿨 내 공부](https://lete-on.gfieldacademy.net/boarding-school-math/boarding-roadmap.html?grade=9#my-study)
- Algebra 1의 식·항·계수·인수 설명은 한국어·영어·싱가포르 중국어 교재에서 점검했다. 인수는 factors·因式를 사용하고, 뺄셈 순서를 n − 3과 3 − n으로 비교한다. 중국어 교사용 해설의 연필 수 6x도 복원했다. 미국 수학 목록을 다시 생성할 때 Pre-Algebra의 유리수 연산과 비례 관계 모의고사 링크를 유지하도록 생성 스크립트를 수정했다.
- Hermes OpenAI API의 `gpt-6-luna`가 진도와 교재 용어를 구현했다. Codex가 설계, 방문과 완료의 구별, 실패한 저장의 복구, 인쇄 검수와 브라우저 검수를 맡았다. 기존 회귀 69건, 문구 반영 뒤 집중 회귀 6건이 통과했다. 저장이 막히면 마지막 기록을 유지하고 현재 언어로 안내한다. 다섯 과정 첫 단원의 한·영·중 학생용·교사용 A4 30종 336쪽을 비교해 320쪽이 동일했고 용어를 고친 16쪽의 출력도 확인했다. 검수 근거는 외장 `.scratch/boarding-us-course-progress-20261213`에 있다.
- 메인 `537c2aa90`을 배포했다. 공개 파일 12개의 SHA-256이 일치했다. 운영 화면에서 109차시, 동일 브라우저의 다른 탭, 세 언어, 완료 표시와 취소, 첫 미완료 차시 복귀, 교사용 화면, 저장 실패 복구를 다시 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49060004299)

### 2026-12-13 · 2021년 봄 AMC 12 B 3번 연분수 판서와 시험지 대조

- 질문 도우미는 첫 화면에 원래 연분수 식을 표시한다. 다음 단계에서 바깥 분수부터 분수선을 강조하고 현재 계산을 세로 분수로 보여 준다. 마지막 설명에 양변의 역수를 취해 2를 곱하고 3을 빼는 과정을 세 언어로 명시했다. 유사문제에서 돌아오면 판서 단계가 유지된다. [보딩스쿨 질문 도우미](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=amc12&year=2021&form=B&locale=ko#amc12-2021B-q3) · [대회 문항과 공개 해설](https://live.poshenloh.com/past-contests/amc12/2021B/problem/3)
- Hermes OpenAI API의 `gpt-6-luna`가 작성한 판서를 Codex가 수식 배열, 분수선과 단계 연결을 검수·교정했다. 1440×900, 844×390, 740×360, 390×844에서 한국어·영어·싱가포르 중국어 설명과 유사문제 왕복을 확인했다. 경시 회귀 87건과 최종 질문 도우미·시험지 회귀 8건이 통과했다.
- Ivy의 네 회차 답안 100개를 기존 채점 키와 대조했다. ZIML과 Ivy 자료에서 우선 문항 11개의 해당 쪽을 확인했다. 2019 AMC 12 B 16번의 먹이 칸과 도착 칸은 두 자료 모두 10이다. 2021년 봄 AMC 12 B 3번은 겹분수와 보기를 확인했다. LIVE 웹판과 ZIML의 답 형식 안내는 차이가 있다. PDF 스킬과 Apple Vision으로 검수했고 자료·쪽·SHA-256은 외장 `.scratch/amc-source-booklet-audit-20261213/layered-board`에 보관했다. 당시 영어 시행 책자 4회차, 동일 응시 집단의 점수별 인원표 9회차, 번역 시험지 게시 승인 확인이 남아 있다. [ZIML 연습 시험지](https://ziml.areteem.org/ziml/practicecontests.php?f=1&lang=en&p=AMC12) · [Ivy 답안 자료](https://ivyleaguecenter.org/2021/02/02/2021-amc-10b-12b-problems-and-answers/)
- 메인 `e6c9611f2`를 배포했다. 공개 파일 5개의 SHA-256과 운영 환경의 학생 학습 화면·질문 도우미에서 세 언어의 단계 3개, 유사문제 복귀를 다시 확인했다. 외장의 `browser-board.log`, `production.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49058787265)

### 2026-12-13 · 매쓰 캥거루 2019년 7–8학년 4·16번 판서 보강

- 4번은 같은 길이의 두 변을 세는 풀이에 이어 셋째 변을 기준으로 세는 방법을 담았다. 셋째 변은 2부터 28까지의 짝수로, 14가지다. 같은 조건을 사용한 Holbrook 2019 공식 해설과 독립 검산으로 확인했다. [Holbrook 공식 해설 3쪽](https://holbrook.bcamathteam.org/oldcomp/2019/5sol.pdf#page=3)
- 16번은 연산의 정의, A·B·C 계산, D·E 비교를 순서대로 보여 준다. 단계가 바뀌면 원본 선택지 표시와 계산표도 함께 바뀐다. 키프로스판은 최댓값 4(E)를 묻고 세르비아 결선판은 같은 식으로 최솟값을 묻는다. 9–10학년 18번은 스페인 Nivel 2와 캐나다판에서 조건과 선택지 순서를 추가 확인했다. 이번 조사에서 캥거루 주최 측 상세 해설 연결은 1,143문항으로 유지되며, 2019년 8문항의 대응 해설이 남았다. [세르비아 시행지 3쪽](https://dms.rs/wp-content/uploads/2019/06/cadetFinale2019lat.pdf#page=3) · [스페인 시행지 2쪽](https://canguromat.es/wp-content/uploads/2022/11/nivel2-2019.pdf#page=2)
- Hermes OpenAI API의 `gpt-6-luna`가 세 언어 판서 설명과 계산표를 작성했다. Codex가 단계와 화면 표시를 설계하고, PDF 스킬로 문제·정답표·수학을 대조했다. 2019년 7–8학년 나머지 28문항의 판서 데이터와 4·16번 유사문제는 이전 커밋과 일치한다. 외장 `.scratch/kangaroo-2019-pedagogy-20261213`에 검수 근거가 있다.
- 메인 `22bc803cd`를 배포하고 공개 파일 3개의 SHA-256을 대조했다. 320×740·740×360·1280×800에서 한국어·영어·싱가포르 중국어 판서와 유사문제를 확인했다. 기존 공식 정답 B·E로 7/117점이 나왔고, 4번 오답 입력 후 4/117점에서 판서·유사문제·결과 복귀를 확인했다. 단위 검사 22건과 경시 브라우저 회귀 61건이 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49057446256)

### 2026-12-13 · 매쓰 캥거루 2019·2026년 공식 해설 7문항

- 2019년 키프로스 3–4학년 4번과 9–10학년 12·21번, 2026년 9–10학년 3·4번과 3–4학년 16번의 다른 판본 해설 6개를 연결했다. 그림판서 마지막 단계에 세 언어로 원본과 다른 조건·선택지·질문을 표시한다. 2026년 3–4학년 16번의 키프로스판은 첫 번째 아이의 바닐라 한 스쿱(B)을, 영국판은 세 번째 아이의 초콜릿 세 스쿱(E)을 묻는다. [영국 주최 측 해설 14쪽](https://ukmt.org.uk/wp-content/uploads/2026/04/Primary_Kangaroo_Solutions_2026.pdf#page=14)
- 2019년 키프로스 3–4학년 22번과 프랑스 Kangourou de midi 10번은 판자 그림, 선택지 순서, 정답 A가 일치한다. 프랑스 주최 측이 공개한 웹 해설 마지막 문항으로 연결한다. [프랑스 주최 측 해설](https://www.mathkang.org/concours/midi2019s.html)
- Hermes OpenAI API의 `gpt-6-luna`가 작성하고 Codex가 적용·검수했다. Hermes가 직접 파일을 수정할 때 패치가 거부되어 검토한 변경 스크립트를 적용했다. 첫 스크립트에서 판본 설명 필드가 화면까지 전달되지 않던 부분을 수정했다. 시험지 원본, 정답표, 대조 이미지와 채점 기록은 외장 `.scratch/kangaroo-followup-source-20261213`에 있다.
- 2019–2026년 40개 시험지 1,152문항 중 1,134문항에 조건·보기 대응 공식 해설, 9문항에 다른 판본 공식 해설이 연결된다. 미확보 8문항은 2019년 3–4학년 11번, 7–8학년 4·16번, 9–10학년 17·18번, 11–12학년 9·15·27번이다. 2019년 7–8학년 6번은 공식 무효다.
- 메인 `0bca46f01`, `fdec77676`, `187e5db1e`를 순서대로 배포했다. 최종 공개 파일 3개의 SHA-256을 대조했다. 운영에서 시행지 4개 108문항의 세 언어 화면과 해설 연결 105개를 검사했고 새 링크 7개를 직접 열었다. 2026년 9–10학년 4번은 실제 3/120점 결과에서 오답 판서, 유사문제 정답과 완료, 결과 복귀를 확인했다. 2026년 3–4학년 16번은 정답 B의 4/96점과 영국 해설 14쪽을 각각 검증했다. 단위 검사 22건, 브라우저 회귀 61건이 통과했다. [최종 배포](https://github.com/docssam1/lete-on/actions/runs/49056830525)

### 2026-12-13 · 매쓰 캥거루 2022·2024·2026년 공식 해설 4문항

- 2026년 키프로스 11–12학년 6번은 네덜란드 주최 측 wizEXPERT 3번과 조건, 가격, 선택지 순서와 정답이 일치한다. 판서 마지막 단계에서 해설 1쪽을 연다. 원본 문항의 물건이 양말이라는 점과 두 묶음의 가격을 비교하는 풀이는 한국어·영어·싱가포르 중국어로 바로잡았다. [네덜란드 공식 해설](https://www.w4kangoeroe.nl/kangoeroe/application/files/2317/7675/5769/Uitwerkingen_wizEXPERT_2026.pdf#page=1)
- 2022년 11–12학년 5번, 2024년 7–8학년 30번과 11–12학년 26번은 문제 조건, 도형, 정답 값이 같은 주최 측 해설을 연결했다. 오답 선택지가 일부 달라 세 언어로 ‘다른 판본 해설’과 선택지 차이를 표시한다. 채점은 각 키프로스 공식 정답표를 사용한다. [2022년 5번 해설](https://matematika.hr/wp-content/uploads/2026/03/MATEMATICKI-KLOKAN-S-2022-rjesenja.pdf#page=1) · [2024년 30번 해설](https://ukmt.org.uk/wp-content/uploads/2024/04/Grey-Kangaroo-2024-Solutions.pdf#page=13) · [2024년 26번 해설](https://matematika.hr/wp-content/uploads/2024/04/MATEMATICKI-KLOKAN-S-2024-rjesenja.pdf#page=6)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 PDF와 정답표를 대조하고 두 번째 무료 양말의 상한을 설명하는 문장을 다듬었다. 등록 시험지 40개의 1,152문항 중 1,133문항에 같은 선택지의 공식 해설, 3문항에 선택지가 일부 다른 판본의 공식 해설을 제공한다. 15문항은 대응하는 상세 해설을 더 찾아야 하고 2019년 7–8학년 6번은 공식 무효다.
- 메인 `629f2f567`와 `907e12783`을 배포했다. 운영에서 2022·2024년 대상 시행지 3개 전 문항의 링크 90개와 2026년 시행지 5개 링크 141개를 세 언어로 확인했다. 새 링크 네 개는 각각 지정된 쪽의 PDF를 열었다. 공개 파일 SHA-256, 자료 연결 검사 5건과 경시 브라우저 회귀 61건이 통과했다. 원본 대조는 외장 `.scratch/kangaroo-variant-solutions-20261213`에 보관한다. [다른 판본 배포](https://github.com/docssam1/lete-on/actions/runs/49054917436) · [2026년 배포](https://github.com/docssam1/lete-on/actions/runs/49055203939)

### 2026-12-13 · 매쓰 캥거루 2026년 9–10학년 공식 해설 추가

- 키프로스판 7번은 영국수학신탁 Pink Kangaroo 4번 해설 3쪽, 30번은 25번 해설 14쪽에 연결했다. 키프로스 시행지와 공식 정답표를 기준으로 식·도형·보기 순서·정답을 대조했다. 판서 마지막 단계에서 두 쪽을 열 수 있다. [영국수학신탁 공식 해설](https://ukmt.org.uk/wp-content/uploads/2026/04/Pink_Kangaroo_Solutions_2026-1-1.pdf)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex 대조에서 7번 링크가 3번에 들어간 오류를 발견해 배포 전에 수정했다. 시험지 문항 번호와 해설 PDF 쪽을 함께 검사하는 회귀 확인을 추가했다. 자료 연결 검사 5건과 경시 브라우저 회귀 8건을 통과했다. 원본 대조와 근거는 외장 `.scratch/kangaroo-final-official-solutions-20261213`에 있다.
- 등록 시험지 40개의 1,152문항 중 1,132문항에 공식 상세 해설을 연결했다. 19문항은 현재 시행판과 일치하는 해설 대조가 남아 있다. 2019년 7–8학년 6번의 공식 무효 안내는 계속 표시된다.
- 메인 `3abf4105c`를 포함한 `506207e9d`를 배포했다. 공개 파일 3개의 SHA-256을 대조했다. 운영 환경에서 2026년 시행지 5개 144문항의 세 언어 표시, 유사문제 복귀, 다른 PDF 거부와 해설 링크 140개를 확인했다. 7번과 30번의 영어 공식 해설은 새 탭에서 각각 3쪽과 14쪽으로 열렸다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49054177477)

### 2026-12-13 · 매쓰 캥거루 기출 바로 채점

- 2019–2026년의 등록 시험지 40개에서 답을 입력하고 ‘채점하기’를 누르면 해당 시험지 공식 정답표로 바로 채점한다. 시험지 화면에서 원본을 열고 인쇄할 수 있다. 정답표 열기·PDF 대조·수동 채점은 ‘채점 옵션’에 있다.
- 2025년 미국판은 5개 시험지의 SHA-256을 공개 원본과 대조하고, 주최 측 정답표 144개 선택지와 배점 구간을 확인했다. 나머지 35개는 기존 등록 정답표를 쓴다. 2019년 7–8학년 6번의 공식 무효를 배점에 반영하고, 2026년 9–10학년 4번은 인쇄 문구와 공식 정답의 차이를 표시한다. [2025년 공식 정답표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex는 UX Writing·PDF 스킬로 문구와 자료를 검수했다. 오답과 미응답을 포함한 혼합 채점과 만점 채점을 40개 조합에서 비교하고, 세 언어, 다른 판본의 PDF 거부, 수동 채점 전환, 학년·회차 변경, 실제 시험지 그림판서 복귀를 확인했다. 수동 채점에서 돌아올 때 방금 입력한 답을 복원하고, 직접 지운 답은 복원 대상에서 제외한다. 원본 대조와 검수 기록은 외장 `.scratch/kangaroo-direct-scoring-20261213`에 보관한다.
- 메인 `546f568b2` 배포 후 공개 파일 4개의 SHA-256과 40개 시험지의 만점·혼합 채점 및 복습 흐름을 확인했다. 단위 검사 59건과 브라우저 회귀 61건이 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49053218168)

### 2026-12-13 · 매쓰 캥거루 키프로스판 채점 대조

- 2022년 7–8·11–12학년과 2026년 5–6·7–8·9–10학년에서 실제 인쇄 시험지와 같은 판본의 키프로스 공식 정답표로 채점한다. 외장에 받은 시험지 5개와 정답표 2개의 SHA-256, 정답 150개와 문항별 배점을 대조했다. 각 회차는 120점 만점이다. 2026년 9–10학년 4번은 인쇄 문구에 따른 풀이 D와 주최 측 채점 E를 세 언어로 확인할 수 있다. [2022 키프로스 정답표](https://thalescyprus.com/wp-content/uploads/2022/04/KANGOUROU-MATHEMATICS-ANSWERS-2022-Cyprus-1.pdf) · [2026 키프로스 정답표](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex는 40회차 시험지의 채점·판서 판본을 맞춰 보고, 기존 교재 연결 347개 중 이번 다섯 회차의 44개가 같은 교재로 열리는 것을 확인했다. 이전에 썼던 미국 정답표와 키프로스 공식 정답표의 보기 문자는 150개가 모두 일치했다. 저장된 미국판 점수 기록과 새 키프로스판 기록을 분리하고, 같은 원본에서 풀어 둔 유사문제 완료 표시는 이어진다.
- 로컬에서는 실제 시험지 5개의 A4 37쪽, 오답·미응답 채점, 미국 답안표와 잘못 올린 파일 거부, 세 언어 표시, 저장된 복습, 그림판서에서 해당 교재로 이동을 확인했다. 단위 검사 59건과 경시 브라우저 회귀 9건이 통과했다. 원본 대조와 로그는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213/remaining-source-review`에 보관한다.
- 메인 `397e92a85`를 배포했다. 공개 파일 8개의 SHA-256이 커밋과 일치했다. 운영 화면에서 실제 시험지 5개 채점과 저장, 다른 판본 거부, 세 언어 판서와 교재 복습을 다시 확인했다. 로드맵·개념 지도 브라우저 검사 49건도 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49052090640)

### 2026-12-13 · 매쓰 캥거루 공식 해설 두 문항 추가

- 2019년 키프로스판 7–8학년 20번은 몬테네그로 주최 단체 Tinker가 발간한 해설집 72쪽을 연다. 그림과 수치, 보기 값과 순서는 일치하고 보기 기호가 다르다. 2024년 키프로스판 5–6학년 29번은 스웨덴 주최 측 해설 4쪽을 연다. 조건, 조각 그림과 보기 값은 일치하고 마지막 두 보기의 순서가 다르다. 두 차이를 한국어·영어·싱가포르 중국어로 안내한다. [Tinker 주최 안내](https://www.igramiranje.me/kengur-bez-granica/kengurtakmicenje) · [몬테네그로 해설](https://img1.wsimg.com/blobby/go/2569f01c-cd14-4ae3-9297-418400b5364c/downloads/KENGUR%20zbirka%20zadataka%20JUNIOR_2017_2019_online.pdf?ver=1684226827843#page=72) · [스웨덴 해설](https://ncm.gu.se/media/namnaren/kanguru/2024/problem_facit/K2024_benjamin_facit.pdf#page=4)
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex는 등록 시험지의 SHA-256과 공식 정답표를 재대조했다. 두 회차 60문항의 판서, 세 언어, 지정 해설 주소, 유사문제 복귀와 잘못된 PDF 거부를 확인했다. 자동 검사 16건과 브라우저 회귀 9건이 통과했다.
- 매쓰 캥거루 2019–2026년 등록 시험지 40개의 1,152문항 중 1,130문항에 공식 해설이 연결돼 있다. 21문항은 조건과 보기가 일치하는 주최 측 해설을 더 확인해야 한다. 2019년 7–8학년 6번에는 공식 무효 안내가 표시된다. 대조 근거와 검수 로그는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213/gap-review`에 보관한다.
- 메인 `14c99f2f0`를 배포했다. 공개 파일 4개의 SHA-256이 커밋과 일치했다. 운영 화면에서도 동일한 60문항을 검사했고 두 해설 PDF가 새 탭에서 각각 72쪽과 4쪽으로 열렸다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49051098114)

### 2026-12-13 · 매쓰 캥거루 2023년 키프로스판 84문항 공식 해설

- 2023년 키프로스판 3–4·5–6·11–12학년의 실제 원본, 그림, 보기, 공식 정답을 문항별로 대조해 84문항에 해설을 연결했다. 사우디 해설의 그림이 가려진 3–4학년 9번, 영문 풀이의 설명이 잘못된 5–6학년 19번은 크로아티아 자료를 쓴다. 답 표시와 본문 풀이가 다른 5–6학년 27번은 동일한 가격 관계와 보기 순서를 확인한 노르웨이 해설을 연다. [크로아티아 2023년 자료](https://matematika.hr/klokan/2023/) · [노르웨이 5–6학년 대응 해설](https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Benajmin%202023%20l%C3%B8sninger.pdf#page=5)
- Hermes OpenAI API `gpt-6-luna`가 화면 연결을 구현했다. Codex는 실제 원본 3개와 해설 PDF 6종, 84개 링크, 세 언어 전환, 유사문제 왕복과 잘못된 PDF 거부를 확인했다. 공개 파일 4개의 SHA-256을 대조하고 5–6학년 27번이 지정 쪽으로 새 탭에서 열리는 것도 확인했다. 자동 검사 16건과 브라우저 회귀 9건이 통과했다. [2023년 키프로스판 배포](https://github.com/docssam1/lete-on/actions/runs/49049262623)
- 이전에 보류한 네 문항에 대응 해설을 추가했다. 2020년 7–8학년 13번과 2022년 11–12학년 8번은 크로아티아, 2023년 7–8학년 3번은 노르웨이, 2023년 9–10학년 5번은 영국 주최 측 해설을 사용한다. 2020년 13번과 2023년 3번은 정답 그림이나 값은 같고 선택지 문자가 달라 이를 세 언어로 안내한다. [대응 해설 배포](https://github.com/docssam1/lete-on/actions/runs/49049878407) · [영국 UKMT 해설](https://ukmt.org.uk/wp-content/uploads/2023/08/Pink_Kangaroo_2023_Solutions-1.pdf#page=2)
- Hermes OpenAI API `gpt-6-luna`가 작성한 링크를 Codex가 검수했다. 네 회차의 운영 파일 SHA-256, 120문항의 판서와 링크, 세 언어와 유사문제 복귀를 확인했다. 영국 해설이 지정 쪽에서 열렸고, 추가 해설 목록을 불러오지 못하는 상황에서도 기존 판서와 해설이 동작했다. 자동 검사 16건과 브라우저 회귀 9건이 통과했다. 2023년 전 학년군 144문항에 공식 해설이 연결돼 있다. 2019–2026년 등록판 40개의 1,152문항 중 1,128문항에 연결을 확인했다. 23문항은 조건과 보기가 일치하는 해설이 더 필요하며, 2019년 한 문항에는 공식 무효 안내가 표시된다. 판본과 해설 쪽 근거는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213/closer-edition-review`에 보관한다.

### 2026-12-13 · 매쓰 캥거루 2026년 키프로스판 공식 해설

- 키프로스판 다섯 학년군 144문항을 주최 측 공식 해설 PDF 16종과 대조해 138문항을 연결했다. 3–4학년 16번, 9–10학년 3·4·7·30번, 11–12학년 6번은 문제에서 묻는 대상이나 조건 또는 보기에 차이가 있어 지필드 판서를 제공한다. 정답의 값이 같아도 선택지 문자가 달라지는 다섯 문항은 세 언어로 선택지 순서 안내를 표시한다. [2026년 배포](https://github.com/docssam1/lete-on/actions/runs/49048355510)
- Hermes OpenAI API `gpt-6-luna`가 연결을 구현했다. Codex는 해설 PDF의 실제 주소, 인쇄용 키프로스 시험지의 SHA-256, 운영 144문항의 주소와 쪽, 세 언어 선택, 유사문제 왕복을 재검수했다. 가로 화면에서 11–12학년 30번의 네덜란드 해설 5쪽이 새 탭으로 열렸다. 자동 검사 16건과 브라우저 회귀 9건이 통과했다. 현재 매쓰 캥거루의 원본 판본별 공식 해설 연결은 누적 1,040개다. [2026년 11–12학년 30번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=11-12&number=30&locale=ko)
- 2023년 키프로스판의 그림과 쪽 대조 자료는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213/2023-cyprus-contacts`에 보관한다. 최종 공개 범위와 다른 판본의 대응 해설은 위 2023년 키프로스판 기록을 따른다.

### 2026-12-13 · 매쓰 캥거루 2019·2024년 키프로스판 공식 해설

- 2024년 키프로스판 다섯 학년군의 144문항을 사우디 대회 해설과 대조해 141개를 연결했다. 5–6학년 29번, 7–8학년 30번, 11–12학년 26번은 판본별 선택지의 값이나 식이 달라 지필드 판서를 제공한다. 3–4학년 10·15·21번은 두 쪽에 걸친 공식 해설의 시작 쪽을 연다. 처음 확인할 때 발견한 해설 주소 인코딩 오류는 배포 전에 바로잡았다. [2024년 배포](https://github.com/docssam1/lete-on/actions/runs/49047564229)
- 2019년 키프로스판의 144문항 중 130문항을 여섯 나라 주최 측 해설에 연결했다. 문제 조건·보기·정답의 차이가 있거나 공식 해설을 확인하지 못한 14문항은 지필드 판서를 제공한다. 3–4학년 3·7번과 5–6학년 13번에는 대응 해설의 선택지 순서가 다를 수 있다는 안내를 세 언어로 표시한다. [2019년 배포](https://github.com/docssam1/lete-on/actions/runs/49047942808)
- Hermes OpenAI API `gpt-6-luna`가 화면 연결을 구현했다. Codex가 두 연도의 운영 파일 SHA-256, 실제 시험지 288문항, 한국어·영어·싱가포르 중국어, 판서 단계와 유사문제 복귀를 확인했다. 실제 새 탭으로 2024년 3–4학년 10번의 14쪽과 2019년 7–8학년 2번의 1쪽이 열리는 것도 확인했다. 판본·해설 쪽 대조표와 검수 로그는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213`에 보관한다.

### 2026-12-13 · 매쓰 캥거루 2023·2025년과 2022년 키프로스판 공식 해설

- 2023년 사우디판 7–8·9–10학년 58문항을 `dc3d0cdfe`로 배포했다. 7–8학년 3번은 해설의 영어 선택지, 9–10학년 5번은 해설 영어 머리말의 요일이 달라 링크를 표시하지 않는다. 60문항의 최종 단계와 세 언어, 유사문제 왕복을 실제 시험지 두 개로 대조했다. 공개 파일 3개가 커밋과 일치했다. [2023년 배포](https://github.com/docssam1/lete-on/actions/runs/49045896600)
- 2025년 미국판 다섯 학년군 144문항에 검증된 대회 주최 측 해설을 연결했다. 크로아티아 107문항, 네덜란드 13문항, 오스트리아 12문항, 러시아 지역 주최 측 11문항, 미국 1문항이다. 5–6학년 29번은 미국 측 영어 해설 글을 연다. 네덜란드 자료를 연결한 11–12학년 17·19번에는 선택지 순서가 다를 수 있음을 세 언어로 표시한다. [공식 영어 해설](https://mathkangaroo.org/mks/engaging-problems-and-enjoyable-solutions/) · [2025년 11–12학년 17번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2025&form=11-12&number=17&locale=ko)
- 2022년 키프로스판 7–8·11–12학년은 원본 그림과 같은 문제의 사우디 해설 58개를 연결했다. 11–12학년 5·8번은 선택지 또는 해설 수식 차이로 지필드 판서만 제공한다. 첫 검수에서 키프로스판 인쇄 출처를 기존 채점 등록 조건과 혼동한 부분을 바로잡았다. 링크는 실제 인쇄용 PDF의 판본과 SHA-256으로 확인하고 채점은 기존 경로를 사용한다. [사우디 공식 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/) · [키프로스 시험지](https://thalescyprus.com/past-competitions/)
- 2025년과 2022년 키프로스판을 `1989bd0ad`에 반영했다. Hermes OpenAI API `gpt-6-luna`가 연결을 구현했고 Codex가 대상 202개 링크와 제외 문항, 해설 자료 16종, 세 언어, 유사문제 복귀, 새 탭 PDF 쪽, 자료를 불러오지 못한 경우의 판서 진행을 확인했다. 자동 검사 44건과 브라우저 회귀 9건이 통과했다. 공개 파일 4개의 SHA-256과 운영 환경의 두 연도 전 문항, 새 탭 동작을 재검수했다. 원본, SHA-256, 쪽 대조표와 로그는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213`에 보관한다. [2025년·2022년 배포](https://github.com/docssam1/lete-on/actions/runs/49046655302)
- 2024년은 키프로스판 다섯 학년군 144문항의 해설 쪽 초안을 준비했다. Apple Vision으로 읽은 원본과 PDF 본문을 대조하고, 자동 대조가 어려웠던 네 문항의 도형과 수식을 원본에서 직접 확인했다. 공식 정답 표시도 144문항의 기존 채점 키와 대조했다. 3–4학년 10·15·21번은 해설이 이어지는 다음 쪽에서 정답을 확인했다. 화면 연결 전 판본별 보기와 특이 사항을 `2024-review/crosswalk-answers-checked.private.json`을 기준으로 검수한다.

### 2026-12-13 · 매쓰 캥거루 그림판서에서 공식 해설 열기

- 사우디 시행 시험지를 바탕으로 만든 그림판서의 마지막 단계에 해당 문항 공식 해설을 연결했다. 판서와 링크 이름은 한국어·영어·싱가포르 중국어로 제공하고, 주최 측 아랍어 해설은 해당 PDF 쪽에서 새 탭으로 열린다. 학생 화면에서 유사문제로 이동하거나 판서를 닫으면 링크를 지운다. 판본은 실제 원본 PDF의 SHA-256과 대조한다. [Mawhiba 공식 자료](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 2020년 5개 학년군 143문항을 메인 `c2db9c50f`로 배포했다. 7–8학년 13번은 원본 시험지 A와 공식 상세 해설 B가 같은 그림이라 선택지 혼동을 피하기 위해 링크를 표시하지 않는다. 그 판본의 정답은 A이며 기존 세 언어 판서에서 볼 수 있다. 9–10학년 20번은 창문 그림이 있는 해설 PDF 23쪽과 대조했다. [2020년 배포](https://github.com/docssam1/lete-on/actions/runs/49044685044)
- 2021년 5개 학년군 144문항을 연결했다. 3–4학년 23번은 잘못 인쇄된 영어 문구를 같은 쪽 아랍어 문구와 화살표 그림으로 대조해 해설 PDF 26쪽에 연결했다. 7–8학년 28번의 빠진 인원 수는 기존 판서에서 설명한다. 11–12학년 27번은 사우디판 정답 A와 해설 32쪽을 대조했다. 2020년 9–10학년군 해시 오타를 사전 검수에서 발견해 2021년 첫 배포를 취소하고 `8cfc65cca`에서 수정했다. [2021년 배포](https://github.com/docssam1/lete-on/actions/runs/49045061900)
- Hermes OpenAI API `gpt-6-luna`가 외장 작업본의 연결을 구현했다. Codex가 원본과 해설 쪽, 자료 주소와 SHA-256, 세 언어, 320px·740×360·1280px의 판서 이동, 유사문제 전환과 잘못된 파일 거부를 검수했다. 관련 자동 검사 43건과 브라우저 회귀 9건이 통과했다. 비공개 원본, 쪽 대조표와 검수 로그는 외장 `.scratch/boarding-kangaroo-mawhiba-solution-pages-20261213` 및 `mawhiba-2020-intake`, `mawhiba-2021-intake`에 있다.
- 2022년은 현재 사용 중인 사우디판 3–4·5–6·9–10학년 84문항을 메인 `0e9a19acc`로 배포했다. 9–10학년 16번의 직사각형 그림과 공식 해설 17쪽을 대조했고, 링크를 눌러도 원래 판서 위치가 유지된다. 키프로스판 7–8·11–12학년의 실제 원본에서는 사우디 해설이 표시되지 않는다. 운영 파일 3개가 커밋의 SHA-256과 일치했고, 운영 화면에서 2022년 84문항과 두 판본을 다시 확인했다. 등록 시험지 해시와 해설 쪽 등록부를 비교하는 자동 검사로 2020년 9–10학년군과 같은 오류를 잡는다. [2022년 배포](https://github.com/docssam1/lete-on/actions/runs/49045373692) · [2022년 9–10학년 16번](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&form=9-10&number=16&locale=ko)
- 2023년 사우디판 7–8·9–10학년 60문항의 해설 쪽 대조표 초안을 외장에 작성했다. 7–8학년 3번은 공식 해설의 영어 선택지가 다르고, 9–10학년 5번은 공식 해설 영어 머리말의 요일 표기가 실제 시행지와 다르다. 두 문항은 링크 후보에서 제외했다. 58문항의 자료 연결과 브라우저 검수는 남아 있다. `2023-public-page-map-review-pending.json`에 쪽 번호와 시행지 SHA-256을 기록했다.

### 2026-12-13 · 2026 AMC 10·12 영어 시행 시험지

- 2026 AMC 10 A·B, AMC 12 A·B의 복습 화면에 MAA 표지가 있는 영어 시험지 PDF를 연결했다. ‘공식 시험지 열기’에서 Think Academy 재게시 PDF를 새 탭으로 열고, ‘화면용 시험지 보기’에서는 LIVE 시험지 쪽 넘김과 인쇄를 쓴다. 재게시 PDF에는 워터마크와 일부 빈 표지 안내 칸이 있다. [10A](https://www.thethinkacademy.com/blog/2026-amc-10a-problems-solutions/) · [10B](https://www.thethinkacademy.com/blog/2026-amc-10b-problems-solutions/) · [12A](https://www.thethinkacademy.com/blog/2026-amc-12a-problems-solutions/) · [12B](https://www.thethinkacademy.com/blog/2026-amc-12b-problems-solutions/)
- Hermes OpenAI API `gpt-6-luna`가 외장 작업본에서 기존 PDF 연결과 자료 색인을 갱신했다. Codex가 PDF 스킬을 적용해 실제 PDF 4개, 문항 번호 100개, 선택지 500개, 미국판 정답표와 앱 채점 키 100개를 대조했다. 대만 시행 답안에는 다른 선택지 문자가 있어 미국판 채점에 사용하지 않는다. US Letter 원본 25쪽을 A4에 맞춰 인쇄할 때 쪽 크기와 여백을 확인했다. [대만 A](https://www.99cef.org.tw/16213/) · [대만 B](https://www.99cef.org.tw/16258/)
- 네 회차를 390px·1280px에서 한국어·영어·싱가포르 중국어로 바꾸며 같은 PDF가 유지되는지 확인했다. 답안 25개를 한 회차씩 입력해 150점이 나오는지 검사했고, 다른 시험형으로 이동하면 앞 회차 답안이 따라오지 않는 것도 확인했다. 링크·PDF 체크섬·출력 검수는 외장 `amc-administered-booklets-20261213`에 기록했다.
- MAA 공개 분포표에는 여전히 2025/26학년도까지만 있다. 최근 60회차 중 분포 미확보 9회차와 전체 번역 시험지의 공개 승인 범위를 유지한다. 2021년 봄 AMC 10 B의 10·12·18·19번은 새로 공개된 Think Academy 편집본을 Apple Vision으로 읽어 추가 참고 자료로 보관했다. 해당 편집본에는 시행 표지가 없어 영어 시행 책자 4회차 11문항 직접 대조는 남아 있다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [2021년 봄 편집 자료](https://www.thethinkacademy.com/blog/amc-10-past-papers-and-solutions-by-year/)
- 커밋 `d9421be97` 배포 뒤 운영 HTML·라이브러리의 SHA-256을 대조했다. 운영 네 회차에서 실제 PDF, 세 언어, 화면용 인쇄, 150점 채점과 회차 전환을 다시 확인했다. 출판·열람에 직접 관련된 회귀 6건과 문항·점수 참조 검사 19건이 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49043135282)
- 전체 회귀 실행에서 기존 인쇄 검사 12건은 판서가 그려지기 전에 시험명을 확인해 실패했다. 변경 전 코드에서도 동일하게 재현했다. 첫 판서 표시가 준비된 뒤 시험명과 단계별 그림을 대조하도록 검사 순서를 고쳤다. 처음 실행에서 174건이 통과했고, 수정 후 대상 12건 전체를 다시 실행해 통과했다.

### 2026-12-13 · SASMO·매쓰 캥거루 판서에서 질문하기

- 판서의 ‘질문하기’를 펼쳐 첫 힌트, 단계 번호, 단계 제목을 물을 수 있다. ‘판서에서 보기’를 누르면 해당 단계의 원본 그림, 표시, 식과 설명이 함께 바뀐다. 처음 보는 풀이는 순서대로 이어진다. 휴대폰 가로 화면에서 질문 영역만 스크롤해도 왼쪽 원본 그림이 보인다.
- 한국어·영어·싱가포르 중국어를 제공한다. 현재 문항의 지필드 판서와 힌트를 사용한다. 질문은 브라우저에서 처리하며 저장하거나 API로 보내지 않는다. 유사문제를 열거나 다른 문항으로 이동하면 입력을 지운다.
- Hermes OpenAI API `gpt-6-luna`가 외장 작업본에서 공용 판서에 구현했다. Codex는 UX Writing·교수설계 스킬을 적용해 설계하고, 한국어 조사, 제목 우선 대조, 가로 화면 스크롤과 키보드 이동을 수정했다. SASMO 2020·2023년과 매쓰 캥거루 2024·2025년의 실제 시험지에서 세 언어, 힌트, 단계 및 표시 전환, 질문 미저장, 유사문제 복귀를 확인했다. 320×740·740×360·1280×800에서 검수했다.
- 공개 경로와 직접 관련된 회귀 검사 82건, 기존 공용 질문 도우미 검사 4건이 통과했다. SASMO 2019년은 외장 보호 검수판의 실제 시험지로 새 질문 기능을 확인했다. 공개 경로의 2019년 구형 채점팩 관련 4건과 비공개 스튜디오 자료 관련 2건은 실행 범위에서 제외했다. 외장 채점팩과 공개 등록 해시가 다른 상태는 변경 전에도 재현됐다. 외장 `boarding-protected-board-help-20261213`에 실행 기록이 있다.
- 메인 `f17c3a6eb`를 배포했다. 공개 파일 5개를 Git의 SHA-256과 대조했다. 운영 SASMO 2020년과 매쓰 캥거루 2024년에서 실제 원본을 열고 세 언어를 바꿔 질문, 단계, 그림 표시와 유사문제 복귀를 다시 확인했다. 내장 매쓰 캥거루의 같은 문항 표시와 부모 창 닫기도 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49042296266)
- 남은 외부 대조는 AMC·AIME 영어 시행 책자 4회차 11문항, 점수별 인원표 9회차, 번역 시험지 공개 승인이다. SASMO Grade 6은 회차별 공식 답안표와 공개 범위 확인, 매쓰 캥거루는 주최 측 상세 해설 대조가 남았다. Grade 7 정식 진단은 독립 교사 승인, 실제 스크린리더 사용자 검수, 인증 응시·채점과 학생 파일럿이 필요하다.

### 2026-12-13 · 단원 교재와 매쓰 캥거루 판서 첫 로딩 개선

- 교재를 열 때 선택한 단원의 자료와 필요한 공용 파일만 읽는다. 교재 진입 시 JavaScript 요청은 26개에서 3–5개로 줄었다. 6.SP.A 기본 교재는 3개, Grade 7 유리수 7.NS.A는 그림을 포함해 4개다. 공식 모의고사 복습 문항이 지정됐을 때만 그 연습 자료도 읽는다.
- 매쓰 캥거루 판서는 선택 연도·학년군의 자료를 연다. 2024 Grade 3–4 첫 화면에서 요청 43개·원본 크기 3,091,791바이트가 9개·451,496바이트로 줄었다. PDF 로딩 이전 기준이다. 읽기 오류가 나면 해당 연도·학년·문항을 유지한 채 다시 시도한다. 원본 PDF가 먼저 선택됐거나 결과 화면에서 받은 문항이 먼저 바뀌어도 로딩이 끝난 뒤 그 문항을 연다.
- Hermes OpenAI API `gpt-6-luna`가 두 화면을 구현했다. Codex는 2022년 학년군별 출처가 제대로 유지되도록 판본 판정을 기존 등록부에 맞췄다. HTTP·로컬 파일에서 교재 14종, 매쓰 캥거루 연도·학년군 40개, 실제 PDF 8회차의 세 언어 판서와 교재 왕복, 2024년 17번의 비동기 파일 입력과 중국어 내장 판서를 확인했다. 워크북 브라우저 검사 56건과 공개 범위 내 SASMO 로컬 경로 검사 6건이 통과했고, 비공개 산출물 실물 필요 검사 1건은 별도다.
- 메인 `12b9dc926` 배포 후 공개 파일 5개의 SHA-256이 모두 일치했다. 운영 2024년 Grade 4 17번의 원본 그림판서, 싱가포르 중국어 교재, 학생용 인쇄와 같은 문항 복귀를 확인했다. 경시 결과 및 교재 복귀 회귀 71건도 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49041276219)
- 2019 AMC 12 B의 16번 베트남어판에서 먹이 칸과 도착 칸이 다르다. 허가 아카이브의 조건과 정답, 2020 AMC 12 A 22번 재조판의 정답을 검산했다. 2021 봄 AMC 10 B는 공식 해설 미리보기를 찾았다. 영어 시행 책자 4회차 11문항 대조와 점수별 인원 분포 9회차, 번역 시험지 게시 승인, SASMO 공식 답안표와 Grade 7 정식 진단 실사용 검수는 남았다. 외장 `source-evidence-round-20261213/workbook-continuation-source-evidence.md`에 자료별 근거가 있다. [2019년 16번 허가 아카이브](https://live.poshenloh.com/past-contests/amc12/2019B/problem/16) · [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · Math Kangaroo Grade 3–4 교재와 2023·2024 공식 채점

- Grade 3·4의 ‘내 공부’에서 합과 차, 단위 정사각형의 넓이, 격자 이동, 회전과 대칭, 자릿값과 받아올림, 둘레 교재를 담고 순서를 바꿀 수 있다. 한국어·영어·싱가포르 중국어로 개념 예제와 연습 12문항, 재확인 6문항을 제공한다. 해당 학년의 개념 지도에는 이 교재에 해당하는 학습 지점이 보인다.
- 2019–2026년 Grade 3–4 기출 34문항에서 성적표의 복습 항목과 판서 마지막 단계가 해당 교재를 연다. ‘내 공부로 돌아가기’를 누르면 학년과 개념이 선택되고, 원래 연도·문항의 그림판서로 돌아갈 수 있다. 연도·판본·문항 번호·풀이 개념이 모두 맞는 경우만 연결한다.
- 키프로스 주최 측 공식 정답표와 정확히 일치한 2023년 3–4·5–6·11–12 및 2024년 3–4·5–6·7–8·9–10·11–12의 228문항을 공식 채점에 등록했다. 만점은 Grade 3–4가 96점, 나머지 학년군이 120점이다. 같은 판본의 답안표만 채점에 사용하며 미국 수상 기준·누적 기록과 섞이지 않는다. 기존 유사문제 완료 표시와 기존 교재 링크 313개를 유지했다. [2023 공식 답안표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf) · [2024 공식 답안표](https://thalescyprus.com/wp-content/uploads/2024/04/KANG-MATHS-2024-CORRECT-ANS.pdf)
- Hermes OpenAI API `gpt-6-luna`가 외장 작업본에서 기능과 교재를 구현했다. Codex가 공식 답안과 판서, 새 연습 18문항, 뷰포트, 세 언어 문구, 학생용·교사용 A4 36종의 인쇄를 검수했다. 넓이 재확인 도형과 회전·대칭 표시를 고쳤다. 검수 로그와 PDF는 외장 `source-evidence-round-20261213`에 보관한다.
- 운영에서 공식 채점 8개와 오답·공란 저장을 다시 확인했다. 로컬에서는 40개 연도·학년군의 성적표에서 교재 링크 1,041개와 실제 교재 51곳, 원본 PDF 불러오기부터 세 언어의 판서·교재 왕복과 유사문제 복귀까지 확인했다. 단위 검사 91건과 브라우저 회귀 112건이 통과했다. 메인 `122b4dac4`와 공개 파일 14개의 SHA-256이 일치했다. 운영에서 2019·2020년 판서 왕복까지 확인했다. 호스팅의 HTTP 429 응답으로 운영 전수 재검사는 끝까지 실행하지 못했다. 부분 복제 작업본의 과거 Git 객체 일부가 없어 전체 이력 개인정보 표식 감사도 완료하지 못했다. 최종 PDF 36종과 원본은 보관하고 앞서 출력한 검수용 사본 23,876,880바이트를 정리했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49039826621)
- AMC·AIME의 영어 시행 책자 4회차 11문항과 점수 분포 9회차, 번역 시험지 공개 허가가 남았다. 2024–2026 SASMO Grade 6은 동일 판본 공식 답안표와 공개 범위 확인이 필요하다. Grade 7 정식 진단은 독립 교사 검토, 실제 접근성 검수와 학생 파일럿을 기다린다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [SIMCC 등록 안내](https://sasmo.simcc.org/register/)

### 2026-12-13 · SASMO Grade 6 2024–2026년 외장 검수판 교재 연결

- 외장 검수판의 2024·2025·2026년 각 25문항을 지필드 개념 교재에 연결했다. 판서 마지막 단계에서 관련 교재가 새 탭으로 열린다. ‘내 공부로 돌아가기’를 누르면 해당 개념이 선택되고 외장 검수판은 보던 단계에 남는다.
- 행마다 방향을 바꿔 번호 붙이기, 반올림 전 값의 범위, 색칠한 면의 수로 정육면체 세기, 양팔저울로 잴 수 있는 무게를 자체 교재로 제작했다. 각 교재는 한국어·영어·싱가포르 중국어 개념 예제, 연습 2문항, 재확인 1문항을 제공한다. ‘내 공부’에서 SASMO 경시 주제로 담을 수 있다.
- Hermes의 OpenAI API `gpt-6-luna`가 교재와 연결 기능을 구현했다. Codex가 풀이 개념과 교재를 대조하고 새 연습·재확인 12문항을 독립 검산했다. 시험지와 판서가 모두 검수된 판본과 일치할 때만 목차를 연결한다. 외장 `sasmo-2024-26-study-course-20261213`에 독립 검산·출력·브라우저 확인 기록을 보관한다.
- 열린 원본은 기존 외장 검수판에서 사용한다. 2024–2026년의 공식 점수와 성적표에는 같은 판본의 주최 측 정답표 확인이 남았다. 새 교재는 지필드가 작성한 자료다. 원본, 검수값 및 연결표는 외장에 보관한다.

- 원본 75문항의 손글씨 판서 154단계와 유사문제 75개를 검수했다. 세 언어의 판서 교재 링크 225개, 운영 교재 33곳의 언어별 이동 99건, 원본 판서에서 교재와 내 공부로 이동하는 사례 6건을 확인했다. 320×740 세로, 740×360 가로, 1280×800 화면을 사용했다.
- 새 교재 4종의 학생용·교사용 A4 24종에서 쪽 크기·텍스트·표·답안 공간을 확인했다. 풀이를 화면에서 펼친 뒤에도 학생용 인쇄에는 풀이가 표시되지 않는다. 정답 입력, 재확인, 완료 표시와 내 공부의 순서 저장도 운영에서 다시 확인했다.
- 메인 `fa7c5c7c4`를 배포했다. 공개 파일 8개의 SHA-256이 일치했다. 저장소 회귀 검사 142건과 외장 연결표 검사 27건을 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49037374515)

### 2026-12-13 · SASMO Grade 6 외장 검수판 3회차 전 문항 교재 연결

- 2019년 13·15·19·25번, 2021년 8·24번, 2022년 15·25번을 새 지필드 교재의 각 개념에 연결했다. 기존 67문항을 합쳐 세 회차 각 25문항에서 성적표와 판서 마지막 단계로 교재를 연다. 2019년 15번과 19번은 규칙을 확인하는 교재를 이용할 수 있다. 두 문항은 각각 풀이 검토와 점수 전용 처리로 유지한다.
- 교재 5종은 조건의 참·거짓과 규칙 확인, 특정 숫자가 나타나는 횟수, 역수를 포함한 분수의 크기, 직사각형의 넓이와 공통 둘레, 교환 규칙과 방향이 있는 경로다. 한국어·영어·싱가포르 중국어로 개념 8개, 연습 16문항, 재확인 8문항을 제공한다. ‘내 공부’에 담아 놓은 순서를 바꾸고 다시 접속하면 그 순서로 공부한다.
- Hermes OpenAI API의 `gpt-6-luna`가 교재와 개념 지도를 작성했다. Codex가 24문항을 독립 검산하고 규칙이 처음 달라지는 항, 공통 둘레의 정답, 경로의 최소 이동 횟수를 보이는 예, 세 언어 힌트와 표를 보완했다. 중첩 분수는 웹과 A4에 두 개의 분수선으로 나타난다.
- 브라우저·교재 회귀 105건이 통과했다. 한국어·영어·싱가포르 중국어 학생용·교사용 A4 30종을 출력해 쪽 크기와 내용, 표와 수식의 잘림을 확인했다. 세 화면 크기에서 오답 입력, 전체 정답 후 재확인, 완료 표시, 순서 저장을 검수했다. 외장 `sasmo-eight-course-completion-20261213`에 검산, PDF, 새 연결표의 적용 전후와 검수 로그를 보관한다.
- 메인 `3414cab24`를 배포하고 공개 파일 10개의 SHA-256을 확인했다. 공개 화면에서 교재 5종과 내 공부를 다시 검수한 뒤 외장 연결표를 적용했다. 실제 외장 세 회차 75문항의 세 언어 성적표·판서 교재 링크, 새로 연결한 8문항의 교재 이동·복귀를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49035020781)
- 2024–2026 SASMO Grade 6의 같은 판본 공식 정답표 대조와 공개 범위, AMC·AIME 4회차 영어 원책자 11문항과 점수 분포 9회차, 번역 시험지 게시 승인, Grade 7 정식 진단의 독립 검토·학생 검수가 남았다. [SIMCC 등록 안내](https://sasmo.simcc.org/register/) · [MAA 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 2024–2026년 외장 판서에 교재를 연결할 구현 지점을 확인했다. 앞으로 대조할 문항과 교재 목록은 외장 `study-only-course-review.md`에 있다.

### 2026-12-13 · SASMO 외장 검수판에서 개념 교재 열기

- Grade 6 외장 검수판의 2019년 21문항, 2021년 23문항, 2022년 23문항을 지필드 교재에 연결했다. 성적표의 문항별 복습과 판서 마지막 단계에서 같은 개념을 새 탭으로 연다. 교재의 ‘내 공부로 돌아가기’는 해당 개념을 선택하고, 교재 탭을 닫으면 검수판이 보던 단계에 남는다.
- Hermes OpenAI API의 `gpt-6-luna`가 교사용 화면과 기존 외장 공용 실행기를 수정했다. Codex가 75문항의 판서에서 사용한 풀이와 실제 교재를 대조했다. 로컬 연결표는 원본 PDF와 채점팩의 체크섬, 회차와 버전까지 일치할 때만 적용한다. 세 외장 검수판은 기존 ‘SASMO 검수판 열기’ 실행 파일을 사용한다.
- 외장 시험지 세 회차의 75개 판서와 세 언어의 교재 연결을 320×740·740×360·1280×800에서 확인했다. 2019년 12번, 2021년 15번, 2022년 14번은 해당 교재와 로드맵까지 이동했고 A4 출력이 일치했다. 보호 자료 없이 작동하는 경계 검사 18건과 공개·교재 경로 회귀 35건이 통과했다. 저장소의 과거 비공개 자료 표식 검사는 부분 복제에 없는 Git 객체로 인해 전체 이력 확인이 남았다.
- 외장 `sasmo-private-course-links-20261213`의 `reviewed-concepts.tsv`에 문항별 연결 근거가 있다. 교재가 필요한 8문항은 2019년 13·15·19·25번, 2021년 8·24번, 2022년 15·25번이다. 각각의 학습 목표와 새로운 예제의 검산을 `remaining-eight-design.md`와 `next-example-check.log`에 기록했다.
- 메인 `775f2ed21`을 배포했다. 공개 파일 2개의 SHA-256이 일치했다. 운영 2020·2023년 교사용 화면의 실제 시험지 50문항을 세 언어에서 다시 열었다. 2024·2026년 별도 외장 검수판에서 각각 판서 25문항과 유사문제 25개를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49033582133)
- 공개 시험지에는 2020·2023년 교사용 교재 연결을 적용했다. 외장 2019·2021·2022년 검수판의 시험지와 채점 자료는 기존 외장 위치에서 사용한다. 2024–2026년 Grade 6의 같은 판본 정답표 대조와 공개 범위 확인은 남았다. [SIMCC 등록 안내](https://sasmo.simcc.org/register/)

### 2026-12-13 · SASMO Grade 6 2020·2023 전 문항의 개념 교재 연결

- 성적표의 문항별 복습과 그림판서 마지막 단계에서 2020·2023년 각 25문항의 지필드 교재를 연다. 남은 12문항은 새 교재 6종의 개념 11개에 연결했다. 교재는 입체도형의 관찰과 회전, 격자 도형과 둘레, 조건표, 자릿수와 배수 판별, 가분수와 역수, 시곗바늘의 각을 다룬다.
- ‘내 공부’에서 경시 주제를 선택해 각 교재를 담을 수 있다. 한국어·영어·싱가포르 중국어로 개념, 예제, 연습 22문항, 새 문제로 다시 확인하는 11문항을 제공한다. 시험 결과와 판서에서 여는 링크는 해당 개념으로 이동한다. 연습을 끝내면 다시 확인하기가 열리고, 복귀하면 진행 상태를 볼 수 있다.
- Hermes OpenAI API의 `gpt-6-luna`가 교재·그림·개념 연결 초안을 작성했다. Codex가 답을 독립 계산하고 삼각형의 방향과 정답, 학생용 회전표의 빈칸, 분수 부분의 역수를 반복하는 설명, 한글 문구와 개념별 이동을 바로잡았다. 한국어 입체도형 인쇄본에서 ‘북쪽’ 표시의 잘림을 확인해 여백을 수정했다.
- 실제 2020·2023 시험지로 각 25문항의 성적표와 판서를 세 언어로 검수했다. 320×740 세로, 740×360 가로, 1280×800에서 교재를 열고 복귀했다. 새 33문항을 독립 검산했고, 세 언어 학생용·교사용 A4 36종과 정답 입력·재확인·완료 표시를 확인했다. 외장 `sasmo-course-completion-20261213`에 출력물과 검수 기록을 보관한다.
- 메인 `833b5467a`를 배포했다. 공개 파일 11개의 SHA-256이 일치했다. 공개 화면에서 두 회차의 성적표·그림판서와 교재 6종의 채점·재확인·내 공부 복귀를 재검수했다. 교재·그래프 검사 103건과 실제 2020·2023 SASMO 회귀 검사 13건이 통과했다. 외장 `concept-anchor-check.log`에 11개 개념별 세 언어 이동 검사가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49032495714)
- Drive에서 확인한 2024 Grade 6 PDF는 이미 보관한 15쪽 시험지와 체크섬이 같았다. 채점과 공개에는 2024–2026년 같은 판본의 주최 측 정답표와 공개 범위 확인이 남았다. AMC·AIME의 영어 시행 책자 4회차 11문항과 점수별·구간별 인원 자료 9회차, 번역 시험지 게시 승인, Grade 7 정식 진단 승인과 실제 학생 검수도 남았다. [SIMCC 등록 안내](https://sasmo.simcc.org/register/) · [MAA 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · SASMO 기출에서 풀이 개념 교재 열기

- SASMO Grade 6의 2020년 20문항과 2023년 18문항을 지필드 교재 17곳에 연결했다. 성적표의 문항별 복습과 그림판서 마지막 단계에서 같은 교재를 연다. 교재를 열어도 기존 판서 단계가 유지되고, 교재의 ‘내 공부로 돌아가기’는 같은 개념을 선택한다.
- 2020년 10번은 기준이 되는 전체를 같게 만드는 비, 2023년 12번은 겹쳐 센 칸을 빼는 포함배제 교재로 연결했다. 새 연결 38개는 지필드의 학습 연결이다. 12문항은 풀이에 맞는 교재가 추가로 필요하다. 2020년은 9·13·14·17·20번, 2023년은 5·7·14·16·18·19·22번이다. 두 회차의 점수·영역 판단은 기존 판정에 따른다.
- Hermes OpenAI API의 `gpt-6-luna`가 연결과 등록 초안을 작성했다. Codex가 50문항의 풀이 개념을 실제 교재 내용과 비교하고, 학년에 맞는 분배법칙과 여러 단계의 퍼센트 계산, 중복 세기 등을 연결했다. 실제 두 회차의 시험지·채점팩으로 판서, 세 언어 링크, 유사문제에서 교재 링크 숨김, 교재와 내 공부 이동을 검수했다.
- SIMCC 등록 학교 안내에 2024·2025년 시험지와 정답표가 포함된 LMS가 명시되어 있다. 말레이시아 공식 파트너의 Grade 6 시험지·해설도 확인했다. 두 회차의 파일과 기존 시험지의 판본 대조는 남았다. 외장 `sasmo-course-bridge-20261213`에 연결 근거, 운영 검수와 자료 확보 경로를 보관한다. [SIMCC 등록 안내](https://sasmo.simcc.org/register/) · [2024년 책자](https://order.smo-testing.com/product/sasmo-2024-grade-6/) · [2025년 책자 목록](https://order.smo-testing.com/product-category/sasmo/page/10/)
- 메인 `b55883010`을 배포하고 공개 파일 4개의 SHA-256을 대조했다. 운영 사이트에서 두 회차 실제 시험지의 50개 판서와 114개 언어별 교재 연결을 확인했다. 브라우저 회귀 13건, 단위 검사 29건이 통과했다. 이전 2019 자료 전용 회귀 6건은 제외했고, 외장 2019 검수판에서 70점 채점, 25문항의 세 언어 판서 56단계, 유사문제 25개와 학습계획 이동을 별도로 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49030731267)

### 2026-12-13 · Math Kangaroo 교재에서 같은 문항 판서로 돌아가기

- 판서·성적표·저장 결과에서 교재를 열고 ‘내 공부로 돌아가기’를 누르면 연도, 학년, 학년군, 문항과 개념이 이어진다. 개념 지도에서 ‘그림판서’를 누르면 해당 문항이 선택된다. 이미 열어 둔 판서 탭은 마지막 단계가 유지된다. 새로 연 판서에서 원본 위에 표시를 보려면 시험지 PDF를 선택한다.
- 2019–2026년 공식 기준과 대조해 등록한 313개 교재 연결에 적용했다. 같은 학년군에서도 학년을 바꾸면 이전 문항을 붙이지 않는다. 관련 없는 개념이나 무효 문항을 걸렀다. 가로 화면의 개념 버튼은 줄을 나눠 겹치지 않게 배치했다.
- Hermes OpenAI API의 `gpt-6-luna`가 교재 복귀 경로를 구현했다. Codex가 학년 변경과 가로 화면 겹침을 수정했다. 2019 키프로스 Grade 10 29번, 2020 사우디 Grade 8 5번, 2025 미국 Grade 8 2번의 실제 시험지에서 판서와 교재의 왕복을 한국어·영어·싱가포르 중국어로 확인했다. 외장 `kangaroo-study-return-20261213`에 313개 연결 검사와 세 화면 캡처를 보관한다.
- 메인 `f4bf65551`을 배포했다. 공개 파일 12개의 SHA-256을 대조했고, 운영 페이지에서 세 문항의 교재 왕복과 320×740 세로·740×360 가로·1280×800 화면을 다시 확인했다. 회귀 검사 46건이 모두 통과했다. 외장에 `matrix-local.log`, `roundtrip-live.log`, `published-hashes.log`와 루나 작업 기록을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49029604683)
- 2021년 2월 AMC 10/12 B 운영 안내서에서 종이 책자와 온라인 응시를 확인했다. 해당 시기 영어 시행 책자·분포의 확인 수는 그대로다. MAA 공개 점수표 학년도는 2025/26까지다. 외장 `amc-source-followup.md`에 출처를 남겼다. [2021 봄 운영 안내서](https://ivyleaguecenter.org/wp-content/uploads/2020/06/amc-10_12-b-cm-manual.pdf#page=6) · [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · 8개년 Math Kangaroo 판서와 지필드 교재

- 2019–2026년 Grade 5–6·7–8·9–10·11–12, 32개 연도·학년군에서 판서의 풀이 개념을 지필드 교재에 연결했다. 새 연결 236개와 기존 연결 77개다. 같은 대회·연도라도 판본과 원본 문항의 개념이 맞을 때만 교재 링크를 보인다. Grade 3–4의 기존 판서와 유사문제를 열 수 있으며, 그 학년군에는 새 교재 연결을 등록하지 않았다.
- 성적표와 판서 마지막 단계에서 같은 교재를 연다. 문제와 판서가 열린 채 교재가 새 탭에서 열리고, 다음 문항이나 유사문제로 전환하면 이전 교재 링크가 따라오지 않는다. 현재 성적표와 저장 결과는 같은 학년군 안에서도 실제 학년을 전달한다. 미국판에 키프로스판 이름이 표시되던 오류를 고쳤다.
- Hermes `gpt-6-luna`가 연결 후보, 데이터 등록과 판서 UI 변경을 맡았다. Codex가 지필드 교수설계 스킬을 적용해 실제 판서와 교재 45곳을 대조하고, 다른 학년군에서 가져온 후보와 교재 대신 일반 연습을 여는 후보를 걸렀다. 예를 들어 2020년 Grade 11–12 9번은 기댓값 대신 같은 가능성의 확률, 2024년 Grade 9–10 28번은 호를 보는 중심각 교재로 연결했다.
- 메인 `49e3ed1e8`의 공개 파일 8개 SHA-256을 대조했다. 운영 사이트에서 실제 공식 답안표 40개 연도·학년군의 채점, 세 언어 링크 939개와 교재 45곳을 확인했다. 실제 2019 키프로스·2020 사우디·2025 미국 시험지에서 단계, 표시, 유사문제와 교재 전환을 확인했다. 320px 세로·740×360 가로·1280×800 화면과 내장 판서의 Grade 8 복귀도 검수했다. 브라우저 회귀 64건과 단위 검사 25건이 통과했다. 실제 2020·2023 SASMO의 판서 회귀 2건을 추가로 통과했다. 2019 SASMO의 이전 70점 보존본용 검사는 현재 공식 판본과 시험지·채점팩의 범위가 달라 완료하지 못했다. 외장 `kangaroo-course-links-2019-2026-20261213`에 확정 연결표, 공개 확인 로그와 화면을 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49028061595)
- MAA 공개 점수표의 최신 학년도는 2025/26이다. 2026 AMC 10 A·12 A 시행 책자 표지에서 비상업적 이용과 동일조건 배포를 명시한 CC BY-NC-SA 4.0 표기를 확인했다. SASMO의 2024 공식 과정은 Grade 6이 등록 전에는 열리지 않는다. 추가 확인 내용은 외장 `next-source-review.md`에 기록했다. [MAA 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [2026 AMC 10 A 표지](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10A-Paper.pdf#page=1) · [2026 AMC 12 A 표지](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12A-Paper.pdf#page=1) · [SIMCC 2024 공식 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2024/)

### 2026-12-13 · Math Kangaroo 2019 오답에서 지필드 교재 열기

- 키프로스판 Grade 5–6·9–10·11–12의 검수된 문항 48개를 지필드 교재에 연결했다. 판서에서 쓰는 개념으로 교재를 골랐다. 예를 들어 Grade 9–10 29번은 밑변과 높이가 서로 다른 비율로 바뀌므로 도형의 분해와 넓이 단원에 연결했다. Grade 7–8의 기존 교재 연결도 채점 결과에서 열린다.
- Hermes OpenAI API의 `gpt-6-luna`가 교재 연결과 저장 결과의 문항 찾기를 구현했다. Codex가 현재 성적표와 저장 결과에서 실제 오답과 미응답을 먼저 찾도록 경로를 검수하고, 미국판을 쓰는 이전 기록의 학습 링크를 교정했다. 키프로스판의 무효 문항과 같은 연도의 다른 판본은 해당 성적의 교재 연결에서 제외한다.
- 메인 `d2624976b`를 배포하고 공개 파일 네 개의 SHA-256을 확인했다. 공개 화면에서 세 언어 링크 144개와 실제 교재 23곳을 열었다. Grade 9에서 110/120점으로 채점하고 성적표와 다시 연 저장 기록에서 모두 29번 오답이 같은 판서와 교재로 연결되는지 확인했다. 320px 세로, 740×360 가로, 1280×800에서 확인했다. 브라우저 59건, 단위 25건이 통과했다. 외장 `boarding-kangaroo-2019-official-review-20261213`에 `2019-course-links-live.log`, `2019-course-links-sha-live.log`, 회귀 로그를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49026594662)
- AMC 영어 자료 후보 네 파일은 이미 연결된 인쇄본과 각각 SHA-256이 일치했고, 별도 답안표의 100개 답은 사이트 채점 기준과 모두 일치했다. 시행 책자 4회차 11문항 대조는 남아 있다. 외장 `amc-source-booklet-audit-20261213/booklet-candidates`에 `candidate-review.md`와 대조 로그를 보관한다. [AMC 인쇄본 및 답안표 목록](https://gonit.app/amc-past-papers/)

### 2026-12-13 · Math Kangaroo 2019 키프로스판 Grade 11–12 재검수

- 원본 30문항의 조건·보기·정답을 공식 정답표로 확인했다. 27문항을 같은 조건에 대한 주최 측 상세 해설과 대조했다. 9번은 원본 수식을 눈으로 확인해 제곱근과 거듭제곱을 검산했다. 15·27번은 캐나다판 원문과 같은 조건을 확인하고 각각 정사각형을 펼친 직선 길이, 가능한 정수근을 계산했다. 세 문항의 같은 문제에 대한 주최 측 상세 해설은 미확보다. 외장 `boarding-kangaroo-2019-official-review-20261213`의 `verified-cyprus-g1112-2019-*.tsv`에 원본·대응 해설·검산을 보관한다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-11-12.pdf) · [오스트리아 공식 해설](https://www.kaenguru.at/files/problems/2019_Student_Loesungen.pdf) · [크로아티아 공식 자료](https://old.matematika.hr/klokan/2019/zadaci-rjesenja-rang-liste/) · [캐나다 원본](https://docs.mathkangaroo.ca/samples/2019/2019gr1112e.pdf)
- Hermes OpenAI API의 `gpt-6-luna`로 2번 행·열의 합, 3번 색칠 넓이, 9번 거듭제곱, 20번 계산 순서, 27번 정수근 풀이를 보완했다. Codex가 3번에서 보기 D의 틈을 원본 위치에 맞춰 표시하고 보기 E의 더 넓은 이유를 바로 다음 단계로 배치했다. 9번 분수와 지수의 MathML 구조를 교정하고, 27번은 가능한 두 근을 다른 단계에서 검산하도록 했다.
- 메인 `b73be499f` 배포 뒤 공개 파일 4개의 SHA-256이 일치했다. 실제 원본 30문항, 한·영·싱가포르 중국어 판서 69단계, 유사문제 채점·완료 30개와 결과 링크 90개, 320×740·740×360·1280×800 화면을 확인했다. 회귀 6건이 통과했다. 외장에 `2019-g1112-recheck-live.log`, `2019-g1112-sha-live.log`, `2019-g1112-math-recheck.log`를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49025410550)
- 2019 키프로스판 다섯 학년군에서 공식 답안의 144개 보기 문자와 판서 306단계를 대조했다. 같은 문제의 주최 측 상세 해설이 확인되지 않은 문항, 무효 문항, 인쇄 오자는 각 학년군 대응표에 남겼다. MAA 공개 점수 분포를 다시 열었고, 선택 가능한 학년도는 2022/23~2025/26까지였다. 신규 회차의 분포 자료로 등록할 표는 확인되지 않았다. [MAA 공개 점수 분포](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- Grade 5–6·9–10·11–12 교재 연결 후보 48개를 기존 지필드 개념과 대조했다. 외장 `2019-kangaroo-course-link-candidates.tsv`에서 판서의 개념명과 교재 주소를 확인할 수 있다. Grade 9–10 29번은 밑변과 높이가 다른 비율로 바뀌므로 닮음보다 도형의 분해와 넓이 교재에 연결하는 후보를 기록했다. 등록과 공개 화면 검수 결과는 위 교재 연결 항목에 있다.

### 2026-12-13 · Math Kangaroo 2019 키프로스판 Grade 9–10 재검수

- 30문항의 조건·보기·정답을 키프로스 원본과 공식 정답표로 확인했다. 27문항은 같은 조건에 대한 주최 측 상세 해설과 대조했다. 17·18·21번은 원문과 공식 정답을 기준으로 독립 검산했으며, 같은 문제의 주최 측 상세 해설은 미확보다. 12번의 원본 보기 C 분수 오자는 성적표의 정정 문구와 대조했다. 외장 `boarding-kangaroo-2019-official-review-20261213`의 `verified-cyprus-g910-2019-*.tsv`에 근거가 있다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-9-10.pdf) · [크로아티아 해설](https://old.matematika.hr/index.php/download_file/view/1695/388/) · [오스트리아 해설](https://www.kaenguru.at/files/problems/2019_Junior_Loesungen.pdf) · [핀란드 29번 대응 해설](https://www.mayk.fi/wp-content/uploads/2019/04/Student-2019-ratkaisut.pdf#page=21)
- Hermes OpenAI API의 `gpt-6-luna`로 23번 유사문제의 정답을 31로 고치고, 27번 최소공배수와 28번 곱을 제곱수로 만드는 방법을 보강했다. 29번은 밑변과 높이의 배율을 표시해 세 삼각형의 넓이를 비교한다. 30번은 자리 숫자를 지우는 조건을 세 단계로 설명하며 마지막 단계에서 원본 8쪽의 보기를 연다. Codex가 27번 논증, 29번 교점과 높이 표시, 가로 화면과 다섯 문항의 수학을 재검수했다.
- 메인 `f321d689c` 배포 뒤 공개 파일 4개의 SHA-256이 일치했다. 공개 원본 30문항, 한·영·싱가포르 중국어 판서 67단계, 유사문제 30개와 결과 링크 90개, 세 화면 크기를 확인했다. 회귀 6건이 통과했다. 외장에 `2019-g910-recheck-live.log`, `2019-g910-sha-live.log`, `2019-g910-math-recheck.log`를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49024865179)

### 2026-12-13 · Math Kangaroo 2019 키프로스판 Grade 5–6 재검수

- 원본 30문항의 조건·보기·그림을 주최 측 해설과 대조했다. 크로아티아 19문항, 노르웨이 7문항, 프랑스 3문항, 핀란드 1문항이다. 4번은 인원 수가 같은 노르웨이판을 사용했다. 29번은 원본 보기의 분수 오자와 공식 정답 D에 해당하는 값을 기록했다. 외장 `boarding-kangaroo-2019-official-review-20261213`에 `verified-cyprus-g56-2019-*.tsv`를 보관한다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-5-6.pdf) · [크로아티아 해설](https://old.matematika.hr/index.php/download_file/view/1691/388/) · [노르웨이 해설](https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Benjamin%202019%20l%C3%B8sninger.pdf) · [프랑스 해설](https://www.mathkang.org/pdf/kangourou2019b4corr.pdf) · [핀란드 해설](https://www.mayk.fi/wp-content/uploads/2019/04/Benjamin-2019-ratkaisut-valmis.pdf#page=14)
- Hermes OpenAI API의 `gpt-6-luna`가 5번에서 함께 보일 수 없는 주사위의 마주 보는 면을 선택지별로 짚고, 29번에서 흰색 면적이 가장 큰 배치를 한 면의 4×4 그림으로 설명했다. Codex가 세 언어의 그림 설명, 가운데 네 칸의 색, 원본 표시 범위와 작은 화면 배치를 교정했다.
- 메인 `c46963961` 배포 뒤 공개 파일 4개의 SHA-256이 일치했다. 공개 페이지의 원본 30문항, 한국어·영어·싱가포르 중국어 판서 61단계, 유사문제 채점과 완료 표시 30개, 성적표에서 판서로 가는 링크 90개를 확인했다. 320×740, 740×360, 1280×800 화면과 바뀐 PDF의 거부도 검수했다. 회귀 검사 6건이 통과했다. 외장에 `2019-g56-recheck-live.log`와 `2019-g56-sha-live.log`를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49023964513)

### 2026-12-13 · Math Kangaroo 2019 키프로스판 Grade 7–8 재검수

- 30문항 가운데 28문항은 같은 조건으로 풀리는 대회 주최 측 해설과 대조했다. 6번은 영문과 그리스어가 서로 다른 수를 묻는 무효 문항이다. 16번은 키프로스판과 세르비아판에 같은 식 다섯 개가 나온다. 세르비아판은 최솟값을 묻고 키프로스판은 최댓값을 묻는다. 다섯 식을 직접 계산해 키프로스 공식 답안과 대조했다. 외장 `boarding-kangaroo-2019-official-review-20261213`의 `verified-cyprus-g78-2019-*.tsv`에 문항과 쪽, 판본 차이, 근거 파일을 기록했다. [키프로스 주최 측 자료](https://thalescyprus.com/past-competitions/) · [크로아티아 2019 공식 자료](https://old.matematika.hr/klokan/2019/zadaci-rjesenja-rang-liste/) · [프랑스 공식 해설](https://www.mathkang.org/pdf/kangourou2019c4corr.pdf) · [노르웨이 공식 해설](https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Cadet%202019%20l%C3%B8sninger.pdf) · [UKMT 공식 해설](https://ukmt.org.uk/wp-content/uploads/2023/08/grey-2019-s.pdf) · [세르비아 공식 판본](https://dms.rs/wp-content/uploads/2019/06/cadetFinale2019lat.pdf#page=3)
- Hermes OpenAI API의 `gpt-6-luna`가 5·8·11번을 보완했다. 5번은 원본에서 흐린 두 변을 표시하고 네 꼭짓점에 각각 세 선분이 만난다는 근거로 한붓그리기 여부를 판단한다. 8번은 가능한 두 쪽수 중 선택지에 있는 답을 고르는 이유를 설명한다. 11번은 시험지의 그리스어 문장 오자를 그림과 영문으로 확인했다. Codex가 5번의 결론 단계 표시 위치와 10번 유사문제의 한국어 계산 설명을 바로잡았다.
- 메인 `54defc21a`의 공개 파일 4개 SHA-256이 일치했다. 회귀 검사 6건, 실제 원본의 단계별 그림·설명 동기화와 유사문제 채점을 한국어·영어·싱가포르 중국어에서 확인했다. 외장에 `2019-g78-browser-live.log`와 `2019-g78-sha-live.log`를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49022019221)
- 16번은 가장 안쪽 괄호에서 시작하는 세 계산을 선택지 아래에 쓰고, 19번은 각 양초 높이가 일정한 속도로 줄어드는 전제와 분수식에서 높이의 비를 구하는 이유를 보충했다. Hermes OpenAI API의 `gpt-6-luna`가 작성했다. Codex가 16번 보기 잘림과 밑줄 위치, 19번 문장 분수와 판서를 교정했다. 메인 `2df64d9a6`을 배포하고 공개 파일 4개의 SHA-256, 세 언어의 판서·단계·분수선과 회귀 검사 6건을 확인했다. 외장 로그는 `2019-g78-supplement-live.log`와 `2019-g78-supplement-sha-live.log`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49022723718) · [UKMT 19번 대응 해설](https://ukmt.org.uk/wp-content/uploads/2023/08/grey-2019-s.pdf#page=2)
- 2019년 다섯 학년군 144문항의 등록 정답 문자가 키프로스 공식 표와 일치했다. Grade 3–4는 21문항을 주최 측 같은 문제 해설과 대조했다. 4번은 프랑스판 본문과 그림이 네 번 자르기를 명시하고 키프로스판은 그림에 네 번째 자르기가 있다. 11·22번은 공식 정답과 원본 그림으로 다시 검산했으며 같은 문제의 상세 해설은 미확보다. 공개 화면에서 A4 원본 10쪽, 24문항과 판서 48단계, 세 언어, 결과 링크 72개, 유사문제 채점 및 완료 표시 24개를 재검수했다. 과거 검수 스크립트는 현재 학년군 링크와 유사문제 완료 저장을 확인하도록 외장 사본에서 갱신했다. 근거는 `verified-cyprus-g34-2019-*.tsv`, `2019-all-bands-official-answer-letters.log`, `2019-g34-recheck-live.log`에 있다. [프랑스 원본 4번 대응 문항](https://www.mathkang.org/pdf/kangourou2019e.pdf#page=2)
- Grade 5–6은 자료 후보 30행을 작성했고 7문항을 확인했다. 4번은 프랑스판 인원 수가 달라 노르웨이 공식 해설로 대조했다. 24번은 핀란드 공식 해설에서 같은 연산 순서와 답을 확인했다. 외장 `verified-cyprus-g56-2019-first-matches.tsv`와 `2019-finland-source-shas.tsv`에 근거가 있다. Grade 5–6의 나머지 문항과 Grade 9–12의 공식 해설 대조를 이어간다. [핀란드 주최 측 해설 목록](https://www.mayk.fi/tietoa-meista/kenguru/vanhoja-kilpailuja-suomeksi/)

### 2026-12-13 · Math Kangaroo 2025 미국판 다섯 학년군 검수

- Grade 9–10과 Grade 11–12 각각 30문항의 원문·그림·보기와 미국 공식 답을 주최 측 해설과 대조했다. 앞서 확인한 Grade 3–8의 84문항을 포함해 144문항 전체에 대조 근거가 있다. 후기 두 학년군의 문항·쪽·판본 차이와 PDF 체크섬은 외장 `boarding-kangaroo-2025-official-review-20261213`의 검증표에 기록했다. [크로아티아 주최 측 자료](https://matematika.hr/klokan/2025/) · [오스트리아 Junior 해설](https://www.kaenguru.at/files/problems/2025_Junior_Loesungen.pdf) · [오스트리아 Student 해설](https://www.kaenguru.at/files/problems/2025_Student_Loesungen.pdf) · [네덜란드 wizEXPERT 해설](https://www.w4kangoeroe.nl/kangoeroe/application/files/4317/4531/4133/Uitwerkingen_wizEXPERT_2025.pdf) · [러시아 지역 주최 측 해설](https://drschool.ru/wp-content/uploads/2025/08/2024-2025_Kenguru_razbor.pdf#page=30)
- Grade 11–12 26번과 30번은 삼각형의 밑변과 높이를 써서 넓이를 비교하는 공식 해설을 참고해 그림판서를 바꿨다. Hermes OpenAI API의 `gpt-6-luna`가 작성하고 Codex가 넓이 관계, 그림 표시와 좁은 화면을 검수해 정리했다. SASMO 회귀 검사는 현재 제목과 시험지 선택 동작을 확인하도록 갱신했다.
- 메인 `a55d905af`을 배포했다. 공개 파일 3개의 SHA-256이 일치했고 회귀 71건이 통과했다. 다섯 학년군의 공개 화면에서 실제 미국판 PDF, 문항 144개, 한국어·영어·싱가포르 중국어 판서 309단계, 유사문제 144개와 채점 결과 링크 432개를 확인했다. 마지막 두 판서는 320×740, 740×360, 1280×800 화면으로 별도 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49021365110)

### 2026-12-13 · Math Kangaroo 2025 미국판 Grade 3–8 대조

- Grade 3–4 24문항, Grade 5–6 30문항, Grade 7–8 30문항의 원문·그림·보기와 미국 공식 정답표를 확인했다. 84문항 모두 다른 국가의 같은 문제에 대한 주최 측 상세 해설 또는 미국 주최 측 해설과 대조했다. 보기 순서, 점 이름, 그림 회전 등 판본 차이는 외장 `boarding-kangaroo-2025-official-review-20261213`의 `verified-g*-2025-*.tsv`에 기록했다. [크로아티아 주최 측 자료](https://matematika.hr/klokan/2025/) · [러시아 지역 주최 측 해설](https://drschool.ru/wp-content/uploads/2025/08/2024-2025_Kenguru_razbor.pdf) · [오스트리아 Benjamin 해설](https://www.kaenguru.at/files/problems/2025_Benjamin_Loesungen.pdf) · [네덜란드 주최 측 자료](https://www.w4kangoeroe.nl/kangoeroe/index.php/historie/antwoorden-en-uitwerkingen) · [미국 주최 측 5–6학년 29번 풀이](https://mathkangaroo.org/mks/engaging-problems-and-enjoyable-solutions/)
- 공개 화면에 실제 미국판 시험지와 미국 공식 정답표를 넣어 세 언어에서 84문항의 판서 180단계와 채점 결과의 문항별 링크 252개를 검증했다. 84개 유사문제의 오답·정답 입력을 확인했다. 브라우저에는 완료 표시만 저장됐다. 320×740 세로와 740×360 가로를 확인했다. 외장 `2025-g*-completion-live.log`에 실제 결과가 있다.
- Hermes OpenAI API `gpt-6-luna`가 크로아티아판 대응 후보를 작성했다. Codex가 원본 그림과 조건을 확인하며 Grade 5–6 19번의 격자 크기를 4×4로 바로잡고 후보와 확정 목록을 구분했다.

### 2026-12-13 · Math Kangaroo 2026 판서 배포와 2025 Grade 7–8 대조

- 2026년 키프로스판 144문항을 전수 검수했다. 141문항의 문제와 답을 같은 풀이가 성립하는 주최 측 해설과 대조했다. 나머지 세 문항은 공식 답과 판본별 조건 차이를 기록했다. Grade 9–10 4번은 키프로스 시험지 문구대로 풀면 D가 나오며 키프로스와 미국의 공식 정답표는 E다. 학생은 답을 입력하기 전에 차이를 볼 수 있고, 미국판 공식 채점은 E에 3점을 준다. 외장 `boarding-kangaroo-2026-croatia-20261213`의 `verified-2026-*.tsv`, `variant-verification-2026.tsv`에 원본과 해설의 대응이 있다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-9-10-_Greek.pdf#page=1) · [키프로스 정답표](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf) · [UKMT 해설](https://ukmt.org.uk/wp-content/uploads/2026/04/Primary_Kangaroo_Solutions_2026.pdf) · [네덜란드 wizEXPERT](https://www.w4kangoeroe.nl/kangoeroe/application/files/2317/7675/5769/Uitwerkingen_wizEXPERT_2026.pdf) · [네덜란드 wizPROF](https://www.w4kangoeroe.nl/kangoeroe/application/files/7717/7675/5770/Uitwerkingen_wizPROF_2026.pdf)
- Grade 3–4 6·19번, Grade 9–10 2·30번, Grade 11–12 5·23·30번의 판서를 보완했다. Hermes OpenAI API `gpt-6-luna`가 구현하고 Codex가 원문·수학·언어를 검수했다. Grade 11–12 23번의 유사문제 질문을 복구하고 Grade 9–10 30번에서 가능한 세 자리 약수 여섯 개를 빠짐없이 설명하도록 보완했다.
- 메인 `2d6a1ea53`을 배포했다. 브라우저 회귀 59건과 채점 단위 검사 18건이 통과했다. 공개 파일 7개의 SHA-256이 일치했다. 공개 화면에서 한·영·싱가포르 중국어 21가지 문항 조합, 320×740·760×360·1280×800 화면, 단계별 그림과 풀이 동기화, 유사문제 재시도·완료, 실제 미국판 채점을 확인했다. 외장 `supplement-live.log`와 `sha-supplement-live.log`에 결과가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49019049038)
- 2025년 미국판 Grade 7–8 전 문항을 대조했다. 크로아티아 주최 측 해설에서 23문항, 네덜란드·오스트리아 주최 측 해설에서 7문항을 확인했다. 30문항의 미국판 선지는 공식 답과 일치한다. 18번은 점 이름 교환, 24번은 네덜란드판 그림의 90° 회전과 꼭짓점 이름 차이를 기록했다. 외장 `boarding-kangaroo-2025-official-review-20261213`의 `verified-g78-2025-*.tsv`에 문항·쪽·답안과 근거 PDF 체크섬이 있다. 다른 네 학년군의 문항별 공식 해설 대조를 이어간다. [크로아티아 해설](https://matematika.hr/klokan/2025/) · [네덜란드 해설](https://www.w4kangoeroe.nl/kangoeroe/application/files/3717/4531/4133/Uitwerkingen_wizBRAIN_2025.pdf) · [오스트리아 해설](https://www.kaenguru.at/files/problems/2025_Kadett_Loesungen.pdf)

### 2026-12-13 · Math Kangaroo 2026 공식 해설 대조와 판서 정정

- 키프로스 시험지의 수·조건·그림을 크로아티아·노르웨이·오스트리아·네덜란드 주최 측 해설과 비교했다. 대응을 확인한 문항은 Grade 3–4 21/24, 5–6 30/30, 7–8 30/30, 9–10 27/30, 11–12 29/30이다. 137/144문항이며, 풀이가 일치하고 보기 순서나 오답 보기만 다른 경우는 대응표에 명시했다. Grade 9–10의 3·4번은 조건이나 범위가 다른 판본으로 기록했다. 외장 `boarding-kangaroo-2026-croatia-20261213`의 `verified-2026-*.tsv`와 `verification-notes.md`에 문항·쪽·답안 대응, PDF 체크섬과 남은 문항을 보관한다. [크로아티아](https://matematika.hr/klokan/2026) · [노르웨이](https://www.matematikksenteret.no/l%C3%A6ringsressurser/kenguru/kenguruoppgaver-oppgavebank) · [오스트리아](https://www.kaenguru.at/aufgaben.html) · [네덜란드](https://www.w4kangoeroe.nl/kangoeroe/index.php/historie/antwoorden-en-uitwerkingen)
- Grade 3–4 18번은 양동이 두 후보를 평균으로 비교하고, 23번은 초기 모양에서 버튼을 세 번 눌러야 하는 이유를 풀이에 넣었다. Grade 7–8 27번은 두 단계에 참·거짓 경우표를 넣었다. Grade 9–10 3번은 19개를 모두 먹었다는 가정을 드러냈다. 4번은 화면에 띄운 키프로스 시험지의 보기 D와 미국판 공식 채점의 보기 E를 각각 확인할 수 있다. 미국판 채점은 그 판본에 맞춰 유지한다.
- Hermes OpenAI API의 `gpt-6-luna`가 판서를 구현했다. Codex가 Grade 3–4 23번에서 처음 다른 두 모양을 같게 만들어야 한다는 설명, 18번 표시 위치, Grade 9–10 4번의 판서 정답 표시를 바로잡았다. 실제 시험지 3종과 2026 미국 정답표로 한·영·싱가포르 중국어, 320×740·740×360·1280×800, 단계 이동, 원문 표시, 사례표와 유사문제 채점을 확인했다. 경시 브라우저 회귀 59건이 통과했다.
- 메인 `716ed6c57`을 배포했다. 공개 파일 6개 SHA-256이 일치했고 공개 화면에서 세 언어의 판서 5문항, 유사문제 재시도·완료 표시, 실제 미국판 채점을 다시 검증했다. 외장 폴더의 `verify-live.log`와 `sha-live.log`에 결과가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49017672180)
- 남은 대조는 Grade 3–4의 6·16·19번, Grade 9–10의 3·4·30번, Grade 11–12의 30번이다. Grade 9–10 3·4번은 판본별 문구 차이까지 확인했으며, Grade 11–12 30번은 미국 주최 측 샘플의 문제와 답을 확인했다. Grade 9–10 2번은 1900년대가 될 수 없는 이유를 한 줄 보충할 필요가 있다. Grade 11–12 5번의 지수 후보 설명과 23번의 판서 제목에 수정할 점이 있다. Grade 11–12 23번의 기존 세 절단선은 16칸 내부를 모두 지난다.

### 2026-12-13 · 내 공부에서 경시 오답노트 문항 정리

- AMC 8·10·12·AIME 오답노트에 담아 둔 문제를 ‘내 공부’의 오답노트에서 고른다. 같은 회차 전체나 교과 단원과 함께 순서를 바꿀 수 있고, 다시 열면 해당 문항의 판서와 유사문제로 이어진다. ‘내 공부’에서 문항을 빼도 메모와 열어 본 기록은 남는다. 차례에 저장하는 정보는 회차·문항 식별자와 열어 본 시각이다.
- Hermes OpenAI API의 `gpt-6-luna`가 구현했다. Codex가 화면과 저장 방식을 설계하고 문구와 진입·복귀를 검수했다. 로드맵·내 공부·질문 도우미와 기록 회귀 검사 78건이 통과했다. 실제 네 대회의 문항을 오답노트에 넣어 탭 간 반영, 교과 단원과의 순서 변경, 문항 선택·복귀를 확인했다. 60회차의 시험형과 유효 문항 목적지도 대조했다. 320×740·740×360·1280×800에서 확인했다.
- 메인 `a9edaea4e`를 배포했다. 공개 파일 6개의 SHA-256이 일치했다. 공개 화면에서 한국어·영어·싱가포르 중국어, Grade 8 복귀, 실제 네 대회의 오답노트 문항과 60회차 연결을 다시 확인했다. 외장 `boarding-my-study-notebook-20261213`의 `verify-live.log`, `catalog-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49016168440)

### 2026-12-13 · Math Kangaroo 2026 두 학년군의 공식 풀이 대조

- 노르웨이 주최 측 시험지·해설과 지필드에 연결된 키프로스판을 문항별로 비교했다. Grade 5–6 21문항과 Grade 7–8 24문항의 그림 또는 풀이 핵심과 정답을 대조했다. Grade 5–6의 키프로스 12번과 노르웨이 10번은 절단선이 같고 보기 순서가 달라 각각 D와 A다. 노르웨이 Benjamin 해설 본문에 한 번호씩 밀려 적힌 마지막 두 풀이는 원문과 같은 PDF의 정답표로 대조했다. [노르웨이 주최 측 원본과 해설](https://www.matematikksenteret.no/l%C3%A6ringsressurser/kenguru/kenguruoppgaver-oppgavebank) · [키프로스 주최 측 원본](https://thalescyprus.com/past-competitions/)
- Grade 7–8 18번은 미국 주최 측 공개 영상 요약의 세로 뺄셈과 지필드 판서의 식으로 각각 검산했다. 기존 풀이의 답과 내용은 유지한다. 이번 대조에서 Grade 7–8 25문항, Grade 5–6 21문항에 공식 해설 근거를 확인했다. 각 학년군의 나머지 5문항과 9문항은 상세 해설을 계속 확인한다. 외장 `boarding-my-study-notebook-20261213/kangaroo-official-comparison`에 문항 대응표와 A4 대조를 보관한다. [미국 주최 측 18번 공개 영상 요약](https://mathkangaroo.oasis-lms.com/AssetListing/Grades-7-8-Video-Solutions-2026-26335/2026-7-8-18-36277)

### 2026-12-13 · Math Kangaroo·SASMO 유사문제 완료 기록

- 유사문제를 맞히면 해당 문항의 그림판서와 회차별 복습에 완료 표시가 남는다. Math Kangaroo 결과에 있는 유사문제 풀이에도 같은 기록을 쓴다. 시험 채점과 점수는 기존 계산을 유지한다. 다른 탭에서 완료해도 복습 목록의 열린 상태와 초점을 유지한다.
- Math Kangaroo 기록은 연도·학년군·판본·문항으로 나뉜다. 같은 학년군에서 같은 시험지와 연습문제를 쓰는 학년은 기록을 함께 표시한다. SASMO는 학생용 정규 Grade 6 회차의 형식·버전·문항으로 구분한다. 시험지, 이름과 답안은 완료 기록에 저장하지 않는다.
- Hermes OpenAI API의 `gpt-6-luna`가 기능을 구현했다. Codex가 언어 변경 시 화면이 멈추던 문제를 수정했고, 기존 회차 버튼과 답안 확인 문구를 검수했다. 전용 저장·회귀 71건, 경시 화면 59건, SASMO·저장 58건이 통과했다. 공개 2019년 보호 원본과 옛 교사용 스튜디오가 필요한 검사 6건은 공개 회귀에서 제외했다. 외장 SASMO 2019·2021·2022년 실제 자료로 한국어·영어·싱가포르 중국어 채점·판서를 별도 검수했다.
- 메인 `e5e7fef27` 배포에서 공개 파일 12개의 SHA-256을 대조했다. 2023 Math Kangaroo 사우디판 Grade 7에서 111/120점, 2023 SASMO Grade 6에서 78/85점을 저장한 뒤 유사문제 오답·정답·다시 풀기·다른 탭·재접속을 비교했다. 한국어·영어·싱가포르 중국어 완료 표시와 320×740·740×360·1280×800 화면을 확인했다. 외장 `boarding-worked-practice-progress-20261213`에 검수 로그를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49014834044)
- AMC·AIME 영어 원책자 4회차 11문항, 점수별 인원 자료 9회차와 번역본 게시 승인, SASMO 2024–2026 동일 판본 공식 정답표, Grade 7 정식 진단의 독립 승인·학생 파일럿은 계속 진행한다.

### 2026-12-13 · Math Kangaroo 저장 결과에서 오답·미응답 열기

- 공식 정답표로 채점한 Math Kangaroo 결과에 오답·미응답 번호를 함께 저장한다. 새로 열어도 회차별 결과의 ‘다시 볼 문항’에서 해당 회차와 판본의 그림판서와 유사문제를 연다. 기존 집계 기록은 원래 점수와 개념별 복습을 표시한다. 새 필드에는 번호와 상태만 들어간다.
- 시험지별 문항 수와 3·4·5점 배점으로 번호와 저장 점수를 대조한다. 2019 키프로스판 Grade 7–8의 6번은 무효 문항이라 목록에 들어가지 않는다. 저장된 미국판 기록은 판서가 등록된 사우디판과 섞이지 않는다.
- Hermes의 OpenAI API 모델 `gpt-6-luna`가 저장·화면 코드를 작성했다. Codex가 채점 상태 확인, 세 언어 문구와 판서 요청을 검수하고 수정했다. 회귀 검사 105건이 통과했다. 40개 시험지의 대표 확인값에서 판서 목적지 80개와 중복 입력 40건의 저장 제외를 확인했다. 실제 채점은 2023년 사우디판과 2019년 키프로스판 Grade 7에서 확인했다.
- 메인 `f7914f0e1`을 배포했다. 공개 파일 6개의 SHA-256이 일치했다. 공개 화면에서 2023년 111/120점과 2019년 109/117점을 저장하고 2026 화면을 다시 열어 두 회차의 정확한 문항을 확인했다. 한·영·싱가포르 중국어 전환, 다른 판본 PDF 거부, 같은 원본의 단계별 판서, 유사문제 오답·정답 채점과 창을 닫은 뒤 초점 복귀를 확인했다. 외장 `kangaroo-saved-question-review-20261213`에 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49013641062)
- AMC·AIME 영어 원책자 대조·점수별 인원 자료·번역본 게시 승인, SASMO 2024–2026 같은 판본의 공식 정답표, Grade 7 정식 진단 교사 승인과 학생 파일럿은 계속 진행한다.

### 2026-12-13 · 내 공부에 SASMO·Math Kangaroo 기출 담기

- 로드맵의 경시 목록에서 SASMO Grade 6 등록 기출 3회와 Math Kangaroo의 Grade 3–12·2019–2026 조합 80개를 고른다. Math Kangaroo는 학년별로 맞는 학년군 시험지를 연다. 교과 단원과 같은 목록에 담아 순서를 바꾸고, 두 대회 화면에서 원래 로드맵 학년과 언어로 돌아온다. SASMO에서 다른 회차를 고를 때도 내 공부 링크를 유지한다.
- SASMO는 해당 회차 최초 응시 저장, Math Kangaroo는 같은 학년·연도·시험형·판본의 채점을 확인해 ‘시험 완료’를 표시한다. 저장 즉시 다른 열린 내 공부 탭에서도 갱신된다. 지필드 Math Kangaroo 자체 연습도 기존 목록에서 계속 열린다.
- Hermes의 OpenAI API 모델 `gpt-6-luna`가 목록과 돌아오기 연결을 작성했다. Codex가 Math Kangaroo 성적표와 같은 검증 로직을 연결하고, 시험 학년과 원래 로드맵 학년을 따로 유지하도록 수정했다. 로드맵·채점·보딩 기록 회귀 41건이 통과했다. 외장 교사용 SASMO 2019·2021·2022판의 채점과 판서도 세 언어로 재확인했다.
- 메인 `df967c7af`를 배포했다. 공개 파일 5개의 SHA-256이 일치했다. 공개 주소에서 83개 선택의 목적지를 대조했다. 실제 기출로 SASMO 2023년 85/85점과 Math Kangaroo 2023년 사우디판 Grade 7·8 각각 120/120점을 저장했다. 다른 학년과 이전 미국판 기록의 구분, 순서 유지, 돌아오기, 세 언어와 320px·740×360·1280px 화면을 확인했다. 외장 `boarding-study-contest-rounds-20261213`에 로그를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49012661664)
- SASMO 2024~2026년은 같은 판본의 공식 정답표 확인이 남았다. AMC·AIME 영어 원책자 4회차 11문항, 점수별 인원 자료 9회차 및 번역 시험지 공개 승인과 Grade 7 정식 진단의 독립 승인·학생 검수는 계속 진행한다.

### 2026-12-13 · SASMO G6 회차별 오답 복습

- 2020·2023 첫 응시의 회차별 기록에 점수·오답·미응답을 남긴다. 점수만 저장됐던 기존 기록은 원래 점수로 표시한다. 첫 응시를 다시 채점해도 처음 점수와 복습 목록을 보존한다. 기록에는 답안, 정답, PDF를 담지 않는다.
- 저장된 오답·미응답을 누르면 같은 회차의 그림판서로 연결된다. 새로 연 화면에서는 해당 시험지와 채점팩을 확인한 뒤 그 문항을 연다. 학습계획에서도 해당 문항으로 돌아갈 수 있다. 분류를 검수 중인 영역에서는 강점·약점이나 수상 등급을 새로 표시하지 않는다.
- Hermes OpenAI API `gpt-6-luna`가 저장과 화면의 변경을 작성했다. Codex가 회차 일치, 언어 변경 후 링크, 키보드 초점과 외장 교사용 실행기 호환을 검수하고 수정했다. 회귀 57건을 통과했다. 공개용 2019 채점팩·보호 해설이 필요한 별도 브라우저 검사 6건은 제외했고, 외장 검수판 2019·2021·2022의 실제 시험지에서 세 언어 채점과 판서를 별도로 검수했다.
- 메인 커밋 `298188bce`를 배포했다. 공개 파일 9개 SHA-256을 대조했다. 공개 화면에서 2020·2023 실제 시험지와 정확한 채점팩으로 각각 78/85점을 저장했다. 두 회차의 오답·미응답, 틀린 판본 거부, 같은 문항 판서·유사문제, 85점 재응시 후 최초 기록 보존, 320×740·740×360·1280×800의 세 언어, 학습계획 연결과 기록 지우기를 다시 확인했다. 외장 `sasmo-first-attempt-review-20261213`에 검수 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49011533480)
- 2024~2026년 같은 판본의 공식 정답표와 일부 회차의 게시 조건이 남았다. 주최 측이 2020·2023년 G6 성적표와 2026년 G6 최종 결과 링크를 제공한다. 해당 열람 화면에서 점수별 인원과 수상 경계의 값은 확인되지 않아 화면에 추가하지 않았다. [과거 성적 목록](https://sasmo.simcc.org/sasmo-past-year-results/) · [2026년 성적 목록](https://sasmo.simcc.org/sasmo-results/)

### 2026-12-13 · Math Kangaroo 정답표 13종과 개념별 복습

- 2020년 사우디판 4개 학년군, 2021년 4개, 2022년 3개, 2023년 2개에 주최 측 PDF 정답표를 연결했다. 시험지 SHA-256이 기존 판서 원본과 일치했고 정답표의 372개 답이 문항별 판서 기록과 모두 일치했다. PDF 텍스트에서 답을 추출하고 Apple Vision으로 표의 배치와 문자를 확인했다. 13개 실제 PDF로 채점·저장했고 같은 해 다른 학년군의 PDF는 거부되는 것을 확인했다. [Mawhiba 공식 자료실](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 2019~2026년 40개 시험지에서 채점 대상 1,151문항의 개념명과 해당 판본의 판서 경로를 전수 대조했다. 세 언어 전환은 실제 채점·저장 화면에서 확인했다. 2019년 키프로스판 Grade 7–8의 6번은 무효 문항이다. Grade 7–8의 29문항은 원문 풀이에서 확인한 개념을 유리수의 연산, 비례, 평균, 삼각형의 각 등 지필드 교재로 연결했다. 이전에 저장된 미국판 기록에는 새 사우디판·키프로스판 문항을 연결하지 않는다.
- 실제 Grade 7 사우디판에서 2020년 12번과 2023년 30번을 틀린 답으로 채점해 116/120, 115/120을 저장했다. 누적 진단의 평균 개념이 2회로 표시되고 최신 회차 판서와 교재를 연다. 교재에서 Grade 7 내 공부로 돌아오는 경로와 2019 키프로스판의 117/117 별도 기록을 확인했다.
- Hermes Luna가 개념 연결의 초안과 교재 태그 후보를 작성했다. Codex가 기존 판본 식별과 복습 링크를 설계·검수하고, 공식 파일과 기존 판서의 전수 대조를 마친 답을 등록했다. 회귀 검사 114건이 통과했다. 메인 커밋 `4bb7ceb20`의 공개 파일 7개 SHA-256을 대조했다. 공개 화면에서도 실제 PDF 채점·누적 복습·세 언어 전환을 재검수했다. 외장 `kangaroo-concept-review-20261213`에 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49010020068)
- AMC·AIME 영어 원책자 4회차 11문항, 점수별 인원 자료 9회차, 번역 시험지 공개 승인과 Grade 7 정식 진단의 독립 교사 승인, 실제 스크린리더 사용 검수, 인증 응시·채점 및 학생 파일럿이 남았다.

### 2026-12-13 · 진단과 오답노트에 유사문제 완료 바로 표시

- 공부 화면에서 유사문제를 맞히면 같은 브라우저에서 열어 둔 시험지 진단의 완료 개수, 질문 도우미의 문항 번호 및 오답노트의 완료 표시가 갱신된다. 선택한 회차, 판서 단계, 입력 중인 질문과 메모가 유지된다. 다른 문항이나 회차의 완료 표시는 그 회차에만 적용된다.
- Hermes의 OpenAI API 모델 `gpt-6-luna`가 저장 기록 연결을 작성했다. Codex가 시험 진행 중 잠금 확인, 현재 판본과 연습 버전의 구분, 화면을 다시 그리지 않는 갱신을 검수했다. 브라우저 회귀 46건이 통과했다. 2023 AMC 8에서는 1번을 공식 키로 답해 나머지 24문항의 복습 기록을 만들고, 별도 탭에서 7번 유사문제를 맞혀 진단 0/24가 1/24로 바뀌는 것을 확인했다.
- 메인 커밋 `68e4b0b68`을 배포했다. 공개 파일 5개의 SHA-256이 일치했다. 공개 AMC 8·10·12와 AIME의 대표 문항에서 한국어·영어·싱가포르 중국어 화면을 확인했다. 화면을 연 뒤 인터넷을 끊은 상태에서 오답과 정답을 차례대로 제출해 해당 연습의 완료만 반영되는지 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49008358893)
- Drive에서 네 회차의 시험지를 외장 검수본과 SHA-256으로 대조했다. 모두 이미 연결된 인쇄용 재게시본과 일치했다. MAA 공개 점수표에는 2025/26 학년도까지 등록돼 있다. 영어 원책자 4회차 11문항, 점수별 인원 자료 9회차, 번역본 공개와 Grade 7 정식 진단 승인·파일럿이 남았다. 외장 `amc-source-booklet-audit-20261213`에 출처와 브라우저 검수 기록을 보관한다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · 질문 도우미에서 지정한 풀이 단계 열기

- AMC 8·10·12와 AIME에서 “2단계를 설명해 줘”처럼 묻거나 “이전 단계”, “다음 단계”를 입력하면 해당 설명과 그림판서가 같이 열린다. 범위를 벗어난 단계는 전체 단계 수를 안내하고 현재 풀이를 유지한다. 한·영·싱가포르 중국어가 같은 방식으로 동작한다.
- Hermes의 OpenAI API 모델 `gpt-6-luna`가 단계 선택 코드를 작성했다. Codex가 기존 질문·힌트·유사문제 흐름을 대조하고, 단계 이동 시 해당 설명으로 초점이 옮겨가는지와 이전 단계에서 앞서 열린 정답이 접히는지 확인했다. 두 브라우저 검사 묶음에서 총 31건이 통과했다. 기출 60회차 1,340문항에서는 각 언어의 단계 번호와 범위 밖 입력을 코드로 29,151건 검증했다.
- 메인 `7deacd16d`를 배포했고 공개 HTML과 스크립트 SHA-256이 일치했다. 공개 주소의 네 시험 문항에서 데스크톱·모바일 가로 화면과 세 언어, 총 24개 조합을 검수했다. 풀이 화면을 연 뒤 연결을 끊어도 질문 처리와 판서 전환이 작동했고 추가 요청은 0건이었다. 외장 `tutor-numbered-questions-20261213`에 근거를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49007241919)

### 2026-12-13 · 2026 Math Kangaroo 미국판 수상자 점수 분포

- 미국판의 채점 결과와 저장한 회차, 누적 진단의 회차별 기록에서 같은 학년의 전국 수상자 점수표를 연다. Grade 7 공개 명단에는 98–120점의 285명이 있다. 105점과 같은 점수는 36명, 더 높은 점수는 115명이다. 최저점보다 낮은 점수에서는 명단 범위만 안내한다. [공식 Grade 7 수상자 명단](https://mathkangaroo.org/mks/national-and-state-winners/grade-7-national-winners/)
- 주최 측 요약은 전체 학년 수상자 7,680명을 발표했으며, 현재 12개 학년 페이지에서 세어 본 행은 7,676개다. 4명 차이는 확인되지 않았다. 화면에는 Grade 3–12의 공개 행 6,293개를 점수별 200개 행으로 집계했다. 전체 응시자 분포는 공식 통계 페이지에서 제목만 확인된다. [수상자 발표](https://mathkangaroo.org/mks/national-and-state-winners/) · [주최 측 통계](https://mathkangaroo.org/mks/about-math-kangaroo/statistics/)
- Hermes의 OpenAI API 모델 `gpt-6-luna`가 표와 표시 코드를 작성했다. Codex가 점수표 범위를 설계하고, 식별 정보를 저장하지 않는 HTML·Chrome 집계 두 경로로 12개 표를 대조했다. 초안의 전역 이름, 재번역, 현재·저장 점수 연결을 검수했다. 단위 36건과 브라우저 88건이 통과했다. 2026 Grade 3 키프로스판에서 미국판 수상자 표가 표시되지 않는 것도 확인했다.
- 커밋 `47f43225f`를 배포했다. 공개 파일 5개의 SHA-256을 대조하고, 105점의 표시와 저장·새로고침, 세 언어 및 320px·740px·1280px 화면, 기존 AMC 개념 복습과 2019 키프로스판 117점 저장을 다시 검수했다. 외장 `contest-source-followup-20261213`에 `kangaroo-2026-nationals-aggregate.json`과 출처·브라우저 검수 로그를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49006284967)
- AMC·AIME는 영어 원책자 4회차 11문항, 점수별·구간별 인원 자료 9회차가 남았다. 2019 AMC 10 A 전체 인원은 MAA 지부 보고서에서 재확인했다. 추가 후보에서 해당 A형 분포는 확인되지 않았다. 자료실에서 발견한 원책자 후보는 게시본 출처에 따른 대조가 더 필요하다. [MAA 지부 보고서 19쪽](http://sections.maa.org/michigan/newsletters/Vol46no1_Fall_2019.pdf#page=19)

### 2026-12-13 · Math Kangaroo 판본별 기록과 2019년 키프로스판 진단

- 같은 연도·학년군에서 미국판, 키프로스판, 사우디판의 저장 결과를 해당 시험지에 연결한다. 판본과 배점이 같은 시험지를 다시 풀면 첫 완료 기록이 누적 진단에 들어간다. 저장된 미국판과 지금 제공하는 판본이 다르면 주최 측 미국판 자료 페이지를 연다.
- 2019년 Grade 7–8 키프로스판은 공식 정답표에서 6번을 무효로 표시했다. 지필드 진단 점수는 유효 29문항을 117점 만점으로 집계한다. 저장 후에도 117점 점수와 누적 기록이 남고, 120점 만점 시험의 예상 범위와 구분된다. [키프로스 공식 정답표](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf)
- 외장 보딩 수학 작업본에서 Hermes의 OpenAI API 모델 `gpt-6-luna`가 코드 초안을 작성했다. Codex가 기록 복원과 판본 구분을 설계하고, 공식 정답표와 배점 대조와 코드 검수에서 확인한 일반 미국판 누락, 미완료 기록 처리, 무효 문항 출처를 바로잡았다. 49개 채점 조합의 점수·정답 수 170,328개를 독립 검산했다. 단위 35건과 브라우저 87건이 통과했다. 외장 `kangaroo-history-editions-20261213`에 검사 로그와 근거를 보관했다.
- 메인 `43509cfdc`의 공개 파일 7개 SHA-256이 일치했다. 공개 주소에서 공식 답안 PDF로 117점 채점·저장·새로고침, 기존 미국판 120점의 별도 기록, 세 언어 전환과 AMC의 개념 누적·교재 연결을 다시 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49004992578)
- MAA 공개 점수표의 학년도는 2022/23–2025/26으로 확인했다. 추가 후보는 재편집본이나 접근이 필요한 자료로, 영어 원책자 대조 4회차 11문항과 점수별 인원 자료 9회차가 남는다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-13 · 기출 누적 진단에 검수된 개념 반영

- 새 AMC 8·10·12·AIME 채점에서 문항별로 검수한 핵심 개념이 있으면 그 개념으로 집계한다. 기존에 저장한 기록의 개념 집계는 답안·문항 번호 없이 저장돼 있어 소급 변경하지 않는다. 지필드 교재가 연결된 새 개념은 현재 결과, 저장 회차와 누적 진단에서 교재를 바로 연다. 해당 회차와 학생이 고른 언어가 새 탭의 교재로 전달된다.
- Hermes Luna가 개념 연결 코드를 작성했다. Codex가 데이터 품질 스킬로 60회차 1,340문항의 교재 경로와 문항별 검수 태그 134건을 대조했다. AMC 8 2020년 22번과 2022년 11번을 공개 키로 오답 처리해 「조건에 맞게 거꾸로 계산하기」가 2회로 집계되는 것을 확인했다. 2025년 결과까지 저장한 범위는 24~25점이다. 교재의 유사문제 정답 확인, 새로고침, 기록 삭제 때 반복 개념이 사라지는 것까지 검수했다. 주요 기록은 외장 `reviewed-concept-history-20261213`에 있다.
- Math Kangaroo 누적에서 같은 해 미국판·키프로스판을 같은 시험지의 재응시로 처리하는 현상을 별도로 재현했다. 2019년 Grade 7–8 키프로스판의 무효 문항 제외 117점 만점도 기존 누적 엔진이 점수로 읽지 못한다. `kangaroo-edition-audit.log`의 두 재현으로 판본별 기록과 조정 점수의 후속 검수 범위를 확인할 수 있다.
- 메인 커밋 `d108f267a`가 공개 사이트에 배포됐다. 다섯 파일 해시가 일치했다. 로컬 회귀 72건이 통과했고, 공개 사이트에서 누적 약점과 과목별 복습, 한·영·싱가포르 중국어 교재 연결을 다시 검수했다. 공개 응답에서 연습 페이지 렌더링을 기다리도록 검사 절차도 정리했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49003951343)

### 2026-12-13 · SASMO Grade 6 기출 진단의 한·영·싱가포르 중국어

- 시험지 선택, 답안 입력, 채점 결과, 문항별 복습과 그림판서를 한국어·영어·싱가포르 중국어로 제공한다. 판서나 진단 화면에서 언어를 바꿔도 입력한 답, PDF의 현재 쪽, 채점 점수와 판서 단계가 이어진다. 740×360 가로 화면의 언어 버튼은 한 줄이다. 학생이 올려 쓰는 원본은 선택한 판본의 언어를 따른다.
- Hermes Luna가 번역과 화면 연결 코드를 작성했다. Codex가 UX 문구와 PDF 스킬을 적용해 화면을 설계하고, 파일명 보존과 버튼 전환을 검수했다. 같은 언어로 판서를 반복해서 다시 그리던 오류를 수정했다. 2020·2023년에 등록된 시험지와 채점팩으로 회귀 34건을 통과했다. 공개 등록용 2019년 채점팩과 보호 해설 HTML이 필요한 기존 경로 7건은 이번 회귀 실행에서 제외됐다. 외장 검수판의 2019·2021·2022년은 실제 원본과 로컬 채점팩으로 세 언어 채점·판서·복귀를 별도로 검수했다.
- 외장 `sasmo-diagnostic-languages-20261213`에 회귀 로그, 공개 파일 해시와 브라우저 캡처를 보관했다. 외장 SASMO 학습 자료의 공용 실행기와 2021·2022 판본별 화면에도 세 언어를 연결했다.
- 브라질 운영처의 2024·2025·2026년 Grade 6 원본은 각각 11·17·16쪽 A4로 확인했다. 별도 2024년 15쪽 스캔도 Apple Vision으로 표제와 마지막 쪽을 대조했다. 이 시험지들에는 정답표가 붙어 있지 않다. SIMCC는 2024·2025년 답안표를 수강 자료로 제공한다. 교사용 회원 경로는 공식 등록 안내에 있다. 2024~2026년의 채점 등록에는 해당 판본 공식 정답표 대조가 남았다. [브라질 운영처](https://olimpiadasinternacionais.org/sasmo/) · [SIMCC 등록 안내](https://sasmo.simcc.org/register/) · [2024 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2024/) · [2025 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2025/)
- 커밋 `a18626a87`을 메인에서 배포했다. 공개 HTML·CSS·JS 다섯 파일의 SHA-256이 일치했다. 공개 화면에서 2020·2023 실제 기출 채점과 세 언어 전환, 320×740·740×360·1280×800의 화면을 재검수했다. 740px 가로 화면에서 버튼 세 개가 한 줄인지 자동으로 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49002872773)

### 2026-12-13 · 경시 질문 도우미에서 바로 개념 교재 열기

- AMC 8·10·12와 AIME의 질문 도우미에서 ‘더 보기’를 펼치면 해당 문항의 지필드 교재가 맨 위에 나온다. 채점 결과와 같은 연결을 사용한다. 새 탭의 교재에 회차·시험형·문항 번호와 도우미에서 고른 언어가 전달된다. 교재를 닫으면 판서가 열린 탭의 단계가 유지된다.
- Hermes Luna가 연결 코드를 작성했다. Codex가 화면 구성, 회차 연결, 언어 검수와 배포를 맡았다. 검수에서 바깥 화면이 도우미 링크의 언어를 덮어쓰는 오류를 발견해 고쳤다. 320×740·740×360·1280×800에서 열린 교재와 판서를 확인했고, 한국어·영어·싱가포르 중국어에서 교재를 열고 같은 단계로 돌아왔다.
- 최근 60회차 1,340문항의 교재 주소와 출발 회차·문항값을 전수 대조했다. 실제 화면에서는 AMC 8 2019 11번, AMC 10 2021년 가을 A 7번, AMC 12 2024 A 7번, AIME 2026 II 8번을 열었다. 교재·내 공부 36건과 판서·채점·복습 96건의 회귀를 통과했다. 외장 `tutor-workbook-20261213`에 검사 내역과 화면을 보관한다.
- 메인 커밋 `3b274f349`의 Pages 배포를 마쳤다. 공개 HTML과 JS 세 파일의 SHA-256이 커밋과 일치했다. 공개 화면에서 60회차 1,340문항의 교재 주소, 네 대회의 실제 교재 열기와 같은 판서 단계 복귀를 다시 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/49001024194)
- 대회 시험지 공개와 점수 통계의 남은 범위는 아래 12월 13일과 12일 기록에 있다. 영어 원책자 4회차 11문항 대조, 점수별·구간별 인원 9회차, 번역 시험지 게시 승인과 Grade 7 정식 진단 승인·파일럿이 남았다.

### 2026-12-13 · Math Kangaroo 동학년 비교와 2025 Grade 10의 96점

- 공개 미국 순위표가 있어도 상단 동학년 비교에 자료가 없다고 표시되는 문제를 재현했다. 같은 연도·학년의 순위, 확보된 백분위, 공식 표 링크를 상단에 한 번만 보여 준다. 2026년 수상자 표에서는 순위만, 공개 순위에 같은 점수가 없는 경우에는 표에 점수가 없다고 표시한다.
- 2025 Grade 10의 96점은 전국 PDF에서 17위에 백분위 83.2와 77.4가 함께 적혀 있다. 매사추세츠주와 버지니아주 공식 표의 전국 순위·백분위 열은 모두 17위·83.2다. 전국표의 95점 82.5와 97점 84.1 사이에 있는 83.2를 표시하고 중복 값 77.4와 대조 출처도 안내한다. [미국 전국표](https://mathkangaroo.org/mks/wp-content/uploads/2025/05/2025_Grade-10_National-Ranking.pdf) · [매사추세츠주 공식 표](https://mathkangaroo.org/mks/national-and-state-winners/ma-state-ranking/) · [버지니아주 공식 표](https://mathkangaroo.org/mks/national-and-state-winners/va-state-ranking/)
- Hermes Luna가 동학년 비교 연결과 자료 표기를 구현했다. Codex가 데이터 품질 스킬을 적용해 원표의 연도·학년·점수·전국 백분위 열을 대조하고 가상 답안으로 실제 공식 답안표 채점과 세 언어의 결과를 검수했다. 외장 `contest-score-evidence-20261213`에 자료와 로그가 있다.
- AMC·AIME의 MAA 공개 점수표 학년도는 2025–26까지다. 2026년 AMC 10·12 네 회차에 대해 확인한 학교와 교육기관 집계는 각각 그 기관의 참가자 범위다. 최근 60회차의 점수별·구간별 인원 자료는 51회차에 있다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [학교 집계](https://ccamathteam.wordpress.com/2026/12/06/2026-amc-series-results/) · [교육기관 집계](https://en.amcclub.org.cn/blogs/1800.html)
- Dr. Xue의 공개 자료실에서 2019 AMC 12 B, 2020 AMC 12 A, 2021년 봄 AMC 12 B 시험지 후보 세 개를 확인했다. 출제 당시 MAA 표지 없이 문항부터 시작하는 TeX 편집본이고, 2019 AMC 12 B 16번에는 기존에 확인한 독립 시행 문구가 빠져 있다. 이 사본은 영어 원책자 직접 대조에 포함하지 않는다. 네 회차의 11문항이 남아 있다. 외장에 파일별 SHA-256과 판본 확인 기록을 보관한다. [영어 자료실](https://www.xuemath.org/amc12-resources)
- Pages 실행 `48999911102`가 커밋 `690f12ac0`을 배포했다. 공개 파일 네 개를 SHA-256으로 대조했다. 320px 공개 화면에서 공식 답안표로 다섯 가지 결과를 채점하고 세 언어의 15개 조합을 검수했다. 그림판서 40개 연결과 실제 원본을 불러온 뒤 문항 전환도 다시 통과했다. 점수·복습 회귀 48건을 통과했고 `kangaroo-grade-live.log`와 `kangaroo-inline-recheck-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48999911102)

### 2026-12-13 · Math Kangaroo 채점 화면에서 그림판서 이어 보기

- 회차 목록과 채점 결과의 그림판서를 같은 화면에 연다. 선택한 회차의 PDF를 한 번 불러오면 같은 회차의 다른 문항도 바로 열린다. 판서를 닫으면 열었던 문항 버튼으로 초점이 돌아오고 답안·결과·학습 기록이 유지된다. 연도나 학년군이 바뀌면 그 시험지의 파일을 확인한다. 별도 탭으로 여는 주소도 제공한다.
- 한국어 320×760, 영어 740×360, 싱가포르 중국어 1280×800에서 2025 Grade 7–8 공식 답안표로 3/120점을 채점했다. 3번 그림 표시와 단계·유사문제, 닫기 후 4번을 같은 PDF로 열기, 다른 학년군 PDF 거부를 검수했다. 2026년을 고른 뒤 2025년 파일을 사용할 수 없는 것도 확인했다. 공식 시험지 40개 및 정답표 URL 11개가 응답했다. 해당 서버에서 지필드에 PDF 직접 읽기를 허용하지 않아 첫 파일 선택은 계속 필요하다.
- Hermes Luna가 기존 판서 화면 연결과 UI 문구를 구현했다. Codex가 UX 문구 스킬을 적용해 설계하고 팝업·초점·파일 재사용을 검수했다. 외장 `kangaroo-direct-reader-20261213`의 `inline-local.log`, `official-origin-headers.json`과 회귀 로그에 근거를 남겼다.
- Pages 실행 `48998578901`에서 커밋 `0aab7f8e3`을 배포했다. 공개 파일 6개의 SHA-256이 일치했다. 공개 주소에서 40개 회차·학년군의 판서 연결, 로딩 실패 때 새 탭으로 열기, 세 언어와 세 화면 크기에서 실제 공식 답안표 채점 → 오답 판서와 유사문제 채점 → 미응답 문항 복습을 확인했다. 브라우저 회귀 58건과 자료 연결·채점 단위 검사 20건을 통과했다. 같은 외장 폴더에 `published-hashes.log`, `inline-live.log`, `browser-full-local.log`를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48998578901)

### 2026-12-13 · Grade 7 유리수 정식 진단 보조기술 검수 준비

- 잠긴 revision 11의 18문항을 한국어·영어·싱가포르 중국어와 320·1280px에서 열었다. Chrome 접근성 트리에서 18문항 제목, 객관식 그룹 10개와 보기 40개, 직접 입력 8개, 그림 설명 3개를 확인했다. 수식이 포함된 보기 10개, 객관식 지문 2개, 직접 입력 지문 6개에서 음성용 수식 설명이 연결된다. 키보드로 답을 변경·삭제하고 답안 확인에서 응답 1개·미응답 17개를 확인했다. 닫기·문항 이동·제출 때 대상에 초점이 돌아오고 새로고침하면 가상 응답이 지워진다. WebKit의 세 언어·세 화면 폭 검수 9개 조합도 다시 통과했다.
- 승인된 스크린리더 사용자의 검수에 쓸 관찰 기록을 외장에 만들었다. 문항 탐색, 분수 읽기, 그림 설명, 답 입력·변경, 답안 확인, 제출을 같은 판본에서 확인한다. 세 언어를 바꿔 기록해도 초안이 섞이지 않는다. 연습 화면 3개 연결과 JSON 6건을 브라우저에서 대조했다. 서버 요청 없이 동작하며 문항과 연습 답은 관찰 기록에 포함하지 않는다.
- Hermes Luna가 관찰 화면과 세 언어 문구를 작성했다. Codex가 검수 절차 설계, 원고 해시 대조, 브라우저 검사와 문구 검수를 맡았다. 외장 `grade7-nsa-layout-20261211/assistive-tech-handoff`에 `observer-review.html`, `assessment-chrome-evidence.json`, `observer-chrome-evidence.json`을 보관한다. 실제 스크린리더 사용자 관찰, 독립 교사 2인 승인, 인증 응시·채점과 학생 파일럿이 남아 있다.

### 2026-12-13 · SASMO 2026 Grade 6 외장 그림판서와 유사문제

- 브라질 운영처의 영어·포르투갈어 A4 시험지 16쪽에 Grade 6 그림판서 25문항·50단계와 지필드 유사문제 25개를 연결했다. 한국어·영어·싱가포르 중국어에서 다음·이전 단계마다 원본 표시와 해설이 함께 바뀐다. 18번 포르투갈어 표제의 문항 번호 오기는 영어 표제와 원본 순서로 대조했다. 본시험 채점과 학생용 게시에는 같은 판본의 공식 답안표 대조와 게시 조건 확인이 남았다. [운영처 시험지](https://drive.google.com/file/d/1Ohl1kQdugxTS0rDWNkpq8gJ2z4f05SEk/view) · [SIMCC 브라질 파트너](https://simcc.org/country-partners/)
- Hermes Luna가 세 언어 풀이와 유사문제를 작성했다. Codex가 지필드 LEVEL UP 판서 기술서와 PDF·교수설계 스킬을 적용해 도형 표시를 설계하고 원문을 대조했다. 삼각형 꼭짓점·색칠된 면·짝수 꽃잎·저울 조합을 다시 세었고, 원문 풀이값 25개와 유사문제 정답 25개를 별도로 계산해 모두 일치했다.
- 320px 화면에서 전 문항의 50단계 표시 위치와 수식 가독성, 세 언어, 마지막 단계의 검토값 표시, 유사문제에 오답·정답을 입력하는 흐름을 확인했다. 740×360·1280×800에서는 대표 6문항, 왼쪽 문항 버튼, 12단계와 유사문제 복귀를 검수했다. 브라우저에서 16쪽 A4의 동일 원본, 로컬 접근 제한, 외부 요청 없음과 학습 기록 미저장을 확인했다.
- 외장 `sasmo-grade6-source-review-20261212/sasmo-2026-intake/2026 SASMO 판서 검수판 열기.command`로 실행한다. `independent-source-check.log`, `qa-browser-2026-final.log`, `qa-wide-2026.log`에 결과를 보관한다. 원본, 판서 데이터와 실행기는 외장 검수판에 있다.

### 2026-12-13 · SASMO Grade 6 인쇄 링크와 미국 교과 워크북 표시

- SASMO 자료실 Grade 6에서 2024~2026년 영어·포르투갈어 브라질판 시험지를 새 탭으로 바로 연다. SIMCC 공식 파트너 Mathletes의 공개 링크를 사용한다. 2024년 11쪽, 2025년 17쪽, 2026년 16쪽의 A4 규격과 문항 번호 1~25를 대조했다. Grade 6 기출 진단 화면에서도 해당 자료실로 이동할 수 있다. 세 회차 채점은 같은 판본의 답안표가 확보되면 연결한다. [보딩스쿨 SASMO 자료실](https://lete-on.gfieldacademy.net/boarding-school-math/sasmo.html?grade=6#past-papers) · [SIMCC 국가별 파트너](https://simcc.org/country-partners/) · [Mathletes SASMO](https://olimpiadasinternacionais.org/sasmo/)
- 메인 학습지도·검색·영역별 목록의 Grade 7 워크북 상태를 실제 공개 자료에 맞췄다. 7.NS.A 유리수 연산, 7.RP.A 비와 비례 관계, 7.SP.C 확률 세 워크북이 학생용 인쇄 화면까지 열린다. Grade 7 정식 진단 18문항은 교사 승인과 학생 파일럿 전 단계다. [메인 학습지도](https://lete-on.gfieldacademy.net/boarding-school-math/)
- 미검수 AMC 4회차를 다시 찾았다. Gonit이 연결한 2021년 봄 AMC 10B PDF는 LIVE 웹판을 인쇄해 만든 17쪽 자료다. 2019 AMC 12B, 2020 AMC 12A, 2021년 봄 AMC 12B의 다른 링크도 기존에 확인한 웹 인쇄본 또는 재편집본으로 남는다. 직접 대조에는 당시 시험 책자 4회차의 11문항이 필요하다. [Gonit 링크 목록](https://gonit.app/amc-past-papers/) · [LIVE 인쇄판](https://live.poshenloh.com/past-contests)
- Hermes Luna가 수정본을 작성하고 Codex가 설계·코드 검토·원본 및 실화면 검수를 담당했다. 자료실·학습지도 회귀 10건과 기존 SASMO 보호 자료·채점 회귀 28건을 통과했다. 별도 브라우저 검사에서 Grade 6 인쇄 링크 3개와 320px·740×360·1280px 화면, Grade 7 학생용 워크북 3개를 확인했다. 외장 `booklet-recheck-20261213`에 검수 로그를 보관한다.
- Pages 실행 `48994996921`에서 커밋 `cd65a5d77`을 배포했다. 공개 파일 6개의 SHA-256, 세 화면 크기에서 인쇄 링크 9개, 세 외부 PDF 뷰어와 워크북 3개 진입을 공개 주소에서 다시 검수했다. 2019년 외장 검수판에서는 70점 채점, 25문항의 56단계 판서, 세 언어·유사문제·학습계획 연결을 확인했다. 외장 재작성 채점팩은 공개 화면 등록 해시와 달라 공개 화면의 2019 실물 채점은 기존 등록 팩이 필요하다. `sasmo-published-hashes.log`, `sasmo-print-live.log`, `grade7-home-live.log`, `sasmo-2019-private-regression.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48994996921)

### 2026-12-13 · 공개 모의고사 키보드 동선과 영·중 수학 용어

- 지필드 Grade 7 유리수 연산·비와 비례 관계, AMC 8·10·12 자체 모의고사 다섯 화면에서 시작하면 첫 문항에, 직접 제출하거나 시간이 끝나면 결과 제목에 초점이 간다. 첫 문항 다음 Tab은 첫 선지로 이동한다. 관련 연습을 마치고 돌아오면 응시 결과의 해당 문항에 초점이 간다. 타이머 이름과 결과의 정답·응답 수를 브라우저 접근성 트리에서 확인했다. [유리수 연산 모의고사](https://lete-on.gfieldacademy.net/boarding-school-math/grade7-ns-a-mock-exam.html) · [W3C 초점 순서](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- 영어·싱가포르 중국어 시험명과 결과 문구를 정리했다. 공용 영·중 용어 11개를 다시 확인해 거듭제곱은 幂, 계승은 阶乘, 정수해는 整数解, 점화식은 递推关系로 표시한다. 자료가 없는 0점 인원의 영문 표기에서도 숫자 0을 유지한다.
- Hermes Luna가 수정본을 작성했다. Codex가 증상을 재현하고 설계, 코드 검토, 세 언어·세 화면 크기의 브라우저 검사와 채점·복습 회귀 검수를 맡았다. 외장 `boarding-mock-keyboard-20261213`의 `browser-local.log`와 `regression-final.log`에 근거를 보관한다. Grade 7 정식 진단 18문항의 교사 승인, 실제 스크린리더 사용 검수, 인증 응시·채점 및 학생 파일럿은 별도 진행 항목이다.
- 회귀 검사 25건을 통과했다. Pages 실행 `48992902248`이 커밋 `1be41e380`을 배포했다. 공개 파일 20개의 SHA-256을 커밋과 대조하고, 공개 주소에서 다섯 모의고사와 세 언어의 15개 조합, 결과 새로고침, 시간 종료를 다시 검사했다. 같은 외장 폴더의 `published-hashes.log`와 `browser-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48992902248)


### 2026-12-13 · Math Kangaroo 2026 Grade 11–12 그림판서와 판본별 채점

- 키프로스 A4 원본 7쪽과 같은 판본의 정답표로 30문항을 채점한다. 20번은 3의 인수가 70개이므로 3 또는 6이 나온 주사위가 70개다. 나머지 30개에서 얻는 2의 인수는 최대 60개라 6은 적어도 10번 필요하다. 키프로스판의 답 A를 적용하고 미국판 기록은 따로 보관한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2026) · [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-11-12-_Greek.pdf) · [키프로스 공식 답안](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf)
- Hermes Luna가 63단계와 유사문제 30개를 집필했다. Codex는 7번의 접은 선과 12번의 확률을 미국 공식 예시로 교차 대조하고, 20번의 최솟값, 23번의 격자를 자르는 선 세 개, 29번에 필요한 뒤집기 여섯 번을 독립적으로 검산했다. [7·12번 주최 측 예시](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2026-MK-Sample-Questions.pdf#page=12) · [23번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=11-12&number=23&locale=ko) · [29번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=11-12&number=29&locale=ko)
- 외장 `cyprus-2026-remaining`의 `a4-2026-g1112.log`, `independent-2026-g1112.log`, `browser-2026-g1112-local.log`에 원본 판본, 63단계 세 언어, 유사문제 30개와 결과 복습 링크 90개, 320px·740×360·1280px 화면과 학년별 기록 검수를 보관한다. 단위 검사 27건과 경시 브라우저 회귀 5건을 통과했다.
- Pages 실행 `48990895392`에서 `aea2a62de`를 배포했다. 공개 파일 51개의 SHA-256이 커밋과 일치했다. 공개 화면에서 실제 시험지·정답표로 판서 63단계, 세 언어, 유사문제 30개, 복습 링크 90개, 세 화면 크기를 다시 검수했다. 2019–2026년 전체 원본 인쇄 링크 40개와 1,152개 문항의 원본 쪽 및 세 언어 유사문제 경로도 확인했다. 같은 외장 폴더의 `published-2026-g1112-hashes.log`, `browser-2026-g1112-live.log`, `kangaroo-2019-2026-matrix.log`에 기록한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48990895392)
- SASMO Grade 6의 2024·2025 답안 자료를 다시 찾았다. Google Drive에서 2024 시험지와 다른 연도·학년의 답안 자료를 확인했다. Think Academy Malaysia의 2024·2025 문제·답안 다운로드는 두 연도 모두 로그인 화면으로 연결된다. 2024 채점 후보는 원본 대조에 사용하고, 회차별 채점 연결은 답안 확보 후 검수한다. [Think Academy 자료 목록](https://www.thinkacademymy.com/) · [SIMCC 2025 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2025/) · [2024 시험지·해설 판매 페이지](https://order.smo-testing.com/product/sasmo-2024-grade-6/)

### 2026-12-13 · Math Kangaroo 2026 Grade 3–4 그림판서와 판본별 채점

- 키프로스 원본 A4 8쪽과 해당 주최 측 정답표로 24문항을 채점한다. 16번에서 헬렌은 바닐라 한 스쿱을 선택하므로 이 판본의 답은 B다. 같은 해 미국판 정답표의 E와 구분해 기록한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2026) · [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-3-4-_Greek.pdf) · [키프로스 공식 답안](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf)
- Hermes Luna가 52단계와 유사문제 24개를 집필했다. Codex는 원본 그림에 미로 경로, 8번 종이 자르기, 15번에 보이는 탑, 24번의 사탕 수를 맞춰 검수했다. 외장 `cyprus-2026-remaining`의 `a4-2026-g34.log`, `independent-2026-g34.log`, `browser-2026-g34-local.log`에 시험지 해시, 세 언어, 결과 복습 링크 72개, 320px·740×360·1280px 화면과 판본·학년별 기록 검수를 보관한다. 단위 검사 27건과 경시 브라우저 회귀 5건을 통과했다. [미로 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=3-4&number=3&locale=ko) · [사탕 표 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=3-4&number=24&locale=ko)
- Pages 실행 `48990167335`에서 `de244e0de`를 배포했다. 공개 파일 50개의 SHA-256과 실제 시험지·정답표로 세 언어, 세 화면 크기, 72개 결과 링크를 다시 검수했다. 외장 `published-2026-g34-hashes.log`와 `browser-2026-g34-live.log`에 결과를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48990167335)

### 2026-12-13 · Math Kangaroo 2019 Grade 11–12 그림판서와 키프로스판 채점

- 2019년의 다섯 학년군에 원본 인쇄, 채점, 복습을 연결했다. Grade 11–12는 키프로스 공식 A4 시험지 8쪽과 판본별 정답표로 채점한다. 미국판과 답이 다른 9·15·27번에는 C·E·A를 적용한다. 9번의 네제곱근 표기와 22번 A·C의 구간 표기를 인쇄 화면에 정리했다. 기존 미국판 기록은 별도로 유지한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2019) · [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-11-12.pdf) · [키프로스 공식 답안](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf) · [22번 캐나다 판본](https://api.mathkangaroo.ca/api/v1/media/2019/2019gr1112e.pdf#page=4)
- Hermes Luna가 30문항 판서 67단계와 유사문제 30개를 집필했다. instructional-design 스킬을 적용해 원본 표시, 이유 설명, 유사문제 확인 순서로 검수했다. 15번은 반사 경로를 펼치고, 24번은 정육면체의 평면을 세 가지로 나누어 표시하며, 30번은 두 모서리 영역을 연결해 답을 구한다. [15번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=11-12&number=15&locale=ko) · [30번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=11-12&number=30&locale=ko)
- 외장 `cyprus-2019-intake`의 `a4-2019-g1112.log`, `independent-2019-g1112.log`, `browser-2019-g1112-local.log`에 판본, 67단계 세 언어, 유사문제 30개, 결과 복습 링크 90개, 320px·740×360·1280px 화면, 학년별 기록 검수를 보관한다. 단위 검사 27건과 경시 브라우저 회귀 5건을 통과했다. 다음은 2026년 Grade 3–4와 Grade 11–12의 키프로스판이다.
- Pages 실행 `48989119304`에서 `97eed446a`를 배포했다. 공개 파일 49개의 SHA-256과 실제 PDF를 사용한 전 문항, 세 언어, 90개 복습 링크, 세 화면 크기를 대조했다. 외장 `published-2019-g1112-hashes.log`와 `browser-2019-g1112-live.log`에 결과를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48989119304)

### 2026-12-12 · Math Kangaroo 2019 Grade 9–10 그림판서와 키프로스판 채점

- 키프로스 공식 A4 시험지 8쪽을 같은 판본의 정답표로 채점한다. 18번은 A, 21번은 B를 적용하고 기존 미국판과 학년별 기록은 각각 보관한다. 12번의 보기 C는 키프로스 원본에 15분의 14로 적혀 있다. 캐나다·영국 공식 판본과 계산을 대조해 인쇄 화면과 판서에 45분의 14로 안내한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2019) · [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-9-10.pdf) · [공식 정답표](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf) · [캐나다 공식 판본](https://docs.mathkangaroo.ca/samples/2019/2019gr0910e.pdf#page=3) · [영국 공식 판본](https://archive.ukmt.org.uk/pdfs/PK19.pdf#page=3)
- Hermes Luna가 30문항의 판서 62단계와 유사문제를 집필했다. Codex는 원본, 풀이·정답, 번호와 판서 위치를 대조했다. 20번은 전개도에서 서로 맞닿는 모서리, 24번은 꼭짓점 세 개를 지나는 평면, 30번은 자릿수별 약수 조건과 8쪽 정답 보기를 단계에 맞춰 표시한다. [20번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=9-10&number=20&locale=ko) · [30번 판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=9-10&number=30&locale=ko)
- 외장 `cyprus-2019-intake`의 `a4-2019-g910.log`, `independent-2019-g910.log`, `browser-2019-g910-local.log`에서 시험지 해시와 A4, 정답 대조, 62단계 세 언어, 유사문제 30개, 결과 복습 링크 90개, 320px·740×360·1280px 화면, 판본·학년별 기록을 확인했다. 단위 검사 27건과 경시 브라우저 회귀 5건을 통과했다.
- Pages 실행 `48988090122`에서 `9bdd12d17`을 배포했다. 공개 파일 48개의 SHA-256이 커밋과 일치했고, 실제 PDF로 세 언어와 세 화면 크기, 90개 복습 링크를 다시 확인했다. 같은 외장 폴더의 `published-2019-g910-hashes.log`와 `browser-2019-g910-live.log`에 결과를 보관한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48988090122)

### 2026-12-12 · Math Kangaroo 2019 Grade 7–8 그림판서와 6번 무효 처리

- 키프로스 공식 A4 시험지 8쪽과 같은 판본의 정답표를 연결했다. 6번의 영어 질문은 시작할 때 가진 수 40개, 그리스어 질문은 먹은 수 20개를 묻는다. 주최 측 정답표의 무효 표시를 따라 채점·약점 분석에서 뺐다. 유효 29문항만 합산한 117점 만점을 지필드 진단 점수로 표시한다. 주최 측의 공식 성적 환산은 확인하지 못했다. 기존 미국판 120점 만점 기록과 Grade 7·8 기록은 각각 유지된다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&year=2019) · [공식 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-7-8.pdf) · [공식 정답표](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf)
- Hermes Luna(`gpt-6-luna`, `openai-api`)가 지필드 판서 61단계와 유사문제 30개를 집필했다. 원본 대조에서 11번에 보이는 일의 자리 숫자 7을 다시 읽어 세 수의 합을 10,126으로 수정했다. 23번에는 일부만 표시했던 막대를 네 색으로 모두 칠한 그림까지 넣었다. 24번은 세 접합부, 29번은 두 삼각형과 교점의 높이를 원본에 표시한다. 주최 측의 상세 해설 원고는 미확보다. [11번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=7-8&number=11&locale=ko) · [23번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=7-8&number=23&locale=ko)
- 원본으로 A4 규격, 61단계 세 언어와 유사문제 30개, 320px 세로·740×360 가로·1280px 화면을 검수했다. 채점 화면에서 6번 입력을 비활성화했고 유효 문항의 복습 링크 87개를 확인했다. 자동 및 수동 채점에서 미응답 0점, 유효 문항 전부 정답 117점, 미국판과 키프로스판 기록 분리를 확인했다. 단위 검사 69건과 경시 브라우저 회귀 4건을 통과했다. 외장 `cyprus-2019-intake`의 `browser-2019-g78-local.log`, `unit-2019-g78.log`, `regression-2019-g78.log`에 근거를 남겼다.
- Pages 실행 `48986276764`에서 `5b39bfea5`를 배포했다. 공개 파일 47개의 SHA-256이 커밋과 일치한다. 공개 화면에서 실제 시험지·정답표로 61단계와 세 언어, 유효 문항 복습 링크 87개, 세 화면 크기와 6번 제외를 다시 검수했다. 기존 2025 AMC 12 A의 무효 문항 회귀 검사도 별도로 통과했다. 외장 `published-2019-g78-hashes.log`, `browser-2019-g78-live.log`, `regression-amc-void-2019-g78.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48986276764)
- 다음은 2019 Grade 9–10이다. Hermes Luna의 1–10번 초안을 외장 `luna-2019-g910-01-06.private.log`와 `luna-2019-g910-07-10.private.log`에 보관한다. 12번의 키프로스 보기 C는 15분의 14로 인쇄됐고, 캐나다 공식 시험지 및 직접 계산은 45분의 14다. 인쇄 화면에서 보기 C의 분수를 정정해 안내할 예정이다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-9-10.pdf#page=3) · [캐나다 공식 판본](https://docs.mathkangaroo.ca/samples/2019/2019gr0910e.pdf#page=3)

### 2026-12-12 · Math Kangaroo 2019 Grade 5–6 그림판서와 키프로스판 채점

- 키프로스 공식 A4 시험지 8쪽의 30문항을 같은 판본의 정답표로 채점한다. 3·18번은 미국판 답안과 달라 키프로스판의 D를 적용한다. 기존 미국판 점수와 Grade 5·6 기록을 나눠 저장한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2019) · [공식 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-5-6.pdf) · [공식 정답표](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf)
- 한국어·영어·싱가포르 중국어 판서 61단계와 지필드 유사문제 30개를 연결했다. 20번은 전개도의 두 끝이 정육면체의 같은 모서리에 닿는지, 28번은 꺼진 두 획과 자정을 지나 바뀐 시각을 표시한다. 29번은 키프로스 원본의 분수 보기 다섯 개에 오자가 있다. 홍콩 공식 판본과 직접 계산으로 바로잡은 보기를 인쇄 버튼 옆에 표시하고, 판서에서 D의 값인 4분의 3을 구한다. 키프로스 주최 측의 상세 해설 원고는 미확보다. [20번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=5-6&number=20&locale=ko) · [홍콩 공식 판본 29번](https://img.nordangliaeducation.com/resources/asia/_filecache/f1b/9c8/266221-2019.pdf#page=9)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 30문항을 교차 검토했다. 19번 지필드 유사문제의 세 언어 인물 이름을 맞췄다. 7번은 전체 4×4 격자가 아닌 원본 모양에서 시작 줄마다 둘씩 세어 8개임을 확인했다. 20번 전개도 다섯 개는 모서리 대응으로, 28번은 24시간 시각의 경우를 전수 탐색해 다시 검산했다. 실제 PDF로 61단계 세 언어, 유사문제 30개, 채점 결과에서 문항별 이동 90개, 320px·740×360·1280px 화면을 검수했다. 외장 `cyprus-2019-intake`의 `luna-2019-g56-review.private.log`, `a4-2019-g56.log`, `independent-2019-g56.log`, `browser-2019-g56-local.log`에 근거를 보관한다.
- Pages 실행 `48984449138`이 커밋 `199c6d260`을 배포했다. 공개 파일 44개의 SHA-256이 커밋과 일치했다. 공개 주소에서 실제 시험지와 같은 판본의 정답표로 61단계, 세 언어, 유사문제 30개, 복습 링크 90개, 세 화면 크기, 29번의 정정 보기와 서로 다른 판본·학년의 성적 분리를 다시 확인했다. 단위 검사 68건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 같은 외장 폴더의 `published-2019-g56-hashes.log`, `browser-2019-g56-live.log`, `regression-2019-g56.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48984449138)
- 다음 2019 Grade 7–8의 6번은 영어가 처음 가진 수를, 그리스어가 먹은 수를 묻는다. 키프로스 공식 답안표는 무효로 표시한다. 두 질문의 답을 판서에서 설명하고 학생 진단에서 이 문항을 제외한다. 대회 성적의 공식 점수 환산은 주최 측의 적용 방식 확인이 필요하다. 이후 집필은 Hermes Luna가 맡고 Codex는 설계·원본 대조·오류 검수를 맡는다.
- 다음 회차의 1–13번 판서 27단계와 유사문제 13개를 Luna로 초안 작성했다. 외장 `luna-2019-g78-01-06-normalized.private.jsfrag`와 `luna-2019-g78-07-13-normalized.private.jsfrag`를 구문 검사했다. `luna-2019-g78-qa-01-13.private.log`의 연습 여섯 개 교정본에서 9번은 네 등분을 한국어 원고에 분명히 적어야 한다. 1·3·5·9·13번 그림 좌표의 화면 검수와 6번 무효 처리 연결이 남았다.

### 2026-12-12 · Math Kangaroo 2019 Grade 3–4 그림판서와 키프로스판 채점

- 키프로스 공식 영어·그리스어 시험지 A4 10쪽과 공식 정답표를 연결했다. 24문항의 한국어·영어·싱가포르 중국어 그림판서 48단계와 지필드 창작 유사문제 24개를 제작했다. 11·16·22번의 답안 문자가 미국판과 다르므로 키프로스 공식 정답표로만 이 원본을 채점한다. 기존 미국 기록을 그대로 읽으며 새 점수에는 키프로스판을 기록한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2019) · [공식 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-3-4.pdf) · [공식 정답표](https://thalescyprus.com/wp-content/uploads/2019/08/KANGOUROU-MATHEMATICS-2019-_-CORRECT-ANSWERS-1.pdf)
- 4번 시험지 문장에는 마지막 반 가르기가 빠졌다. 풀이 전에는 그림의 마지막 자르기까지 포함하도록 세 언어로 안내하고, 판서에는 100 g에서 전체 무게를 구하는 과정을 적었다. 6번은 겹친 발자국, 10번은 한 칸 뺀 도형의 회전, 20번은 복도 가운데 거리, 22번은 앞뒤를 번갈아 지나는 끈, 24번은 두 수건 걸기 방법의 집게 수를 표시했다. 교수설계·PDF 검수 스킬과 지필드 LEVEL UP 판서 방식을 적용했다. [4번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=3-4&number=4&locale=ko) · [22번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2019&form=3-4&number=22&locale=ko)
- 실제 원본과 정답표로 72개 결과 링크, 세 언어, 유사문제 오답·정답, 화면 세 크기와 같은 날짜 미국판·키프로스판 및 Grade 3·4 기록 분리를 확인했다. 키프로스 공식 상세 풀이 원고는 확보하지 못했으며 공식 답안표와 자체 검산을 사용했다. 관련 검사 68건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. 외장 `mawhiba-2020-intake`의 `independent-2019-g34.log`, `a4-2019-g34.log`, `browser-2019-g34-local.log`, `unit-2019-g34.log`, `regression-2019-g34.log`에 근거가 있다.
- Pages 실행 `48982705408`에서 `e75771c40`을 배포했다. 공개 파일 42개의 SHA-256이 일치한다. 공개 주소에서 원본 시험지와 답안표로 24문항·48단계·세 언어, 72개 결과 링크, 유사문제, 세 화면 크기와 같은 날짜의 판본별·학년별 점수를 다시 검수했다. 외장 `published-2019-g34-hashes.log`와 `browser-2019-g34-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48982705408)
- 다음 2019 Grade 5–6은 키프로스 A4 원본 8쪽, 정답·배점 30개와 문항별 쪽을 확보했다. 미국 답안과 다른 3번 D는 계산값 419, 18번 D는 여섯째 객차의 46명으로 키프로스 보기를 검산했다. 외장 `cyprus-2019-intake`에 1–10·18번 세 언어 판서 22단계와 유사문제 11개 초안을 작성하고, 2×2 정사각형 수와 두 번째 층 겉넓이 계산을 별도로 검산했다. [2019 Grade 5–6 키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-5-6.pdf)

### 2026-12-12 · Math Kangaroo 2020 Grade 11–12 그림판서와 인쇄

- 사우디 공식 A4 시험지 32쪽과 상세 해설 44쪽의 30문항을 대조했다. 한국어·영어·싱가포르 중국어 그림판서 62단계와 지필드 창작 유사문제 30개를 연결했다. 사우디판과 미국 공식 답안 30개가 일치해 기존 미국 답안표 채점을 사용한다. 2020년의 다섯 학년군이 모두 원본 인쇄와 그림판서까지 연결된다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2020) · [사우디 원본](https://www.kangarooksa.org/media/3dxj4pt4/11-12.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/qwnp11tp/11-12-1.pdf)
- 원본 한 쪽을 공유하는 5·6번, 7·8번, 9·10번의 표시 범위를 나눴다. 17번은 닮은 직각삼각형, 20번은 맞닿은 면의 모서리, 27번은 접어서 만든 삼각형을 원본 그림에 표시한다. 30번은 사우디 상세 해설의 빨강·파랑 대신 실제 인쇄본에서 보이는 회색·진한 색을 사용했다. 교수설계·PDF 검수 스킬과 지필드 LEVEL UP 판서 방식을 적용했다. [20번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=11-12&number=20&locale=ko) · [27번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=11-12&number=27&locale=ko)
- 원본 PDF와 공식 답안표로 A4 규격 32쪽, 62단계·세 언어·유사문제, 90개 결과 링크, Grade 11·12 채점 기록 분리, 320px·740×360·1280px 화면을 확인했다. 관련 검사 68건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. 외장 `mawhiba-2020-intake`의 `independent-g1112.log`, `a4-g1112.log`, `browser-g1112-local.log`, `browser-g1112-q2.log`, `unit-g1112.log`, `regression-g1112.log`에 근거가 있다.
- Pages 실행 `48981333917`에서 `99782c2d2`를 배포했다. 공개 파일 41개의 SHA-256이 배포 커밋과 일치한다. 공개 주소에서 실제 원본과 답안표로 30문항·62단계·세 언어, 유사문제 30개, 결과 링크 90개, Grade 11·12 별도 기록과 세 화면 크기를 다시 확인했다. 외장 `published-g1112-hashes.log`와 `browser-g1112-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48981333917)
- 2019 키프로스 공식 A4 시험지 5종과 답안표를 외장 `cyprus-2019-intake`에 확보했다. 144문항의 쪽, 답안, 3·4·5점 배점을 매핑했다. 미국 답안과 다르게 표기된 14문항에 Grade 7–8의 6번 무효가 포함된다. Grade 3–4의 4번 문장에는 마지막 반 가르기가 빠졌고, 그림과 키프로스 공식 답안은 네 번을 적용한다. 16·22번을 원본으로 검산하고 1–4번 판서·유사문제 초안을 작성했다. `g34-source-discrepancies.private.md`와 `matched-cyprus-usa-keys.private.json`에 근거를 남겼다. [키프로스 공식 시험지와 답안 목록](https://thalescyprus.com/past-competitions/) · [2019 Grade 3–4 4번](https://thalescyprus.com/wp-content/uploads/2019/08/LEVEL-3-4.pdf#page=2)
- 외장 `cyprus-2026-remaining`에 2026년 Grade 3–4·11–12 원본을 확보했다. 두 공식 답안표를 전수 비교하고 Grade 3–4의 16번 B와 Grade 11–12의 20번 A를 실제 키프로스 원문·보기로 검산해 두 문항의 판서 초안을 작성했다. 미국판 답안과 비교 점수는 그 판본에서 따로 다뤄야 한다. [2026 Grade 3–4 원본](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-3-4-_Greek.pdf) · [2026 Grade 11–12 원본](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-11-12-_Greek.pdf)

### 2026-12-12 · Math Kangaroo 2020 Grade 9–10 그림판서와 인쇄

- 사우디 공식 시험지 32쪽과 상세 해설 35쪽을 대조해 30문항의 한국어·영어·싱가포르 중국어 그림판서 63단계와 지필드 창작 유사문제 30개를 연결했다. 사우디판과 미국 공식 답안 30개가 모두 일치한다. A4 인쇄는 사우디 PDF를 열고 채점은 기존 공식 미국 답안표를 사용한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2020) · [사우디 원본](https://www.kangarooksa.org/media/ckzf4chx/9-10.pdf) · [사우디 답안표](https://www.kangarooksa.org/media/1mppcvt2/9-10-1.pdf)
- 1·2번, 6·7번, 21·22번은 같은 PDF 쪽에서 문항별 범위를 잘랐다. 20번은 공식 해설에 19번으로 인쇄됐으나 창문 그림과 보기로 대응시켰다. 25번은 꼭짓점이 옆면에 나오는 횟수, 26번은 색칠한 면이 마주 보는지, 29번은 대칭으로 만든 평행한 현과 원주각을 표시한다. 교수설계와 PDF 검수 스킬, 지필드 LEVEL UP 그림판서 방식을 적용했다. [29번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=9-10&number=29&locale=ko)
- 공식 시험지 PDF의 A4 규격 32쪽, 답안 일치, 세 언어 판서와 유사문제, 90개 결과 링크, Grade 9·10 기록 분리와 320px·740×360·1280px 화면을 확인했다. 관련 자동 검사 68건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. 외장 `mawhiba-2020-intake`의 `a4-g910.log`, `independent-g910.log`, `browser-g910-local.log`, `unit-g910.log`, `regression-g910.log`에 근거가 있다.
- Pages 실행 `48979875442`에서 `f25836a93`을 배포했다. 공개 파일 40개의 SHA-256이 배포 커밋과 일치한다. 공개 주소에서 원본 PDF로 30문항·63단계와 세 언어, 유사문제 30개, 결과 링크 90개, Grade 9·10 별도 채점 기록과 세 화면 크기를 다시 확인했다. 외장 `published-g910-hashes.log`와 `browser-g910-live.log`에 근거를 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48979875442)
- 다음 2020년 Grade 11–12의 공식 시험지 A4 32쪽과 상세 해설 44쪽을 렌더링하고 Apple Vision으로 읽었다. 30문항의 원본·해설 쪽과 사우디·미국 공식 답안이 일치하는 것을 확인했다. 원본 8·9·10쪽에는 두 문항씩 있다. 외장 `g1112-page-crosswalk.private.json`과 1–8번의 세 언어 판서 16단계·유사문제 초안을 작성했다. 9–30번 제작과 전체 브라우저 검수가 남았다. [사우디 원본](https://www.kangarooksa.org/media/3dxj4pt4/11-12.pdf)

### 2026-12-12 · Math Kangaroo 2020 Grade 7–8 그림판서와 사우디판 채점

- 사우디 공식 A4 시험지 24쪽과 공식 상세 해설 44쪽을 대조해 30문항의 한국어·영어·싱가포르 중국어 그림판서 65단계와 지필드 유사문제 30개를 연결했다. 원본 한 쪽을 공유하는 10개 문항 묶음의 표시 범위를 따로 잡았다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&year=2020) · [사우디 공식 원본](https://www.kangarooksa.org/media/ri5hznyv/78cadetbookfinal.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/wrwf0neq/kangaroomawhiba78.pdf)
- 13번은 사우디 시험지의 A와 상세 해설의 B가 같은 그림이다. 학생 화면에는 선택지 순서 안내를 세 언어로 보여 주고, 해당 시험지는 사우디 공식 답안표로 A를 채점한다. 기존 미국판 응시 기록을 보존하며 사우디판 결과는 미국 전국 비교와 미국판 예상 점수에 섞지 않는다. 시험지와 정답표는 외장에 보관하고 성적표 확인과 인쇄는 해당 공식 PDF에 연결했다. [13번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=7-8&number=13&locale=ko)
- 20번은 같은 쪽 접힌 선의 교차, 24번은 점수표 후보 제거, 26번은 직각변과 빗변으로 만드는 정사각형, 28번은 맞은편 두 꼭짓점까지의 짧은 거리 합을 표시했다. 교수설계와 PDF 검수 스킬, 지필드 LEVEL UP 그림판서 방식을 적용했다.
- 실제 PDF로 65단계 표시·세 언어·유사문제, 성적표 링크 90개와 13번 직접 이동, 320px·740×360·1280px 화면을 검수했다. 13번 B는 오답, A는 4점이며 미국 공식 답안표나 변조 파일은 해당 시험지에 사용할 수 없다. Grade 7과 8의 기록, 같은 날의 기존 미국판과 새 사우디판 기록이 각각 남는다. 단위 52건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. 외장 `mawhiba-2020-intake`의 `independent-g78.log`, `a4-g78.log`, `browser-g78-local.log`, `regression-g78.log`에 근거가 있다.
- Pages 실행 `48978488626`에서 `b5d76940b`를 배포했다. 공개 파일 39개의 SHA-256이 배포 커밋과 일치한다. 실제 공개 화면에서 30문항·65단계, 세 언어, 성적표 링크 90개, 13번의 A 답안과 미국판 키 거부, 판본·학년별 기록 분리, 세 화면 크기를 다시 확인했다. 외장 `published-g78-hashes.log`, `browser-g78-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48978488626)
- 다음 2020년 Grade 9–10의 원본 32쪽과 상세 해설 35쪽을 렌더링했다. 원본과 해설의 30문항 쪽을 대응시켰고, 답안 30개가 사우디와 미국에서 일치한다. 외장 `g910-page-crosswalk.private.json`과 1–12번의 세 언어 판서 24단계·유사문제 초안을 작성했다. 13–30번 제작과 학생 화면 검수가 남았다. [사우디 원본](https://www.kangarooksa.org/media/ckzf4chx/9-10.pdf)

### 2026-12-12 · Math Kangaroo 2020 Grade 5–6 그림판서와 인쇄

- 사우디 공식 A4 시험지 32쪽으로 30문항의 한국어·영어·싱가포르 중국어 그림판서 62단계와 지필드 유사문제 30개를 연결했다. 공식 상세 해설 33쪽에서 해당 문제와 풀이를 확인했고, 사우디와 미국 공식 답안표의 답 30개가 일치한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2020) · [사우디 공식 원본](https://www.kangarooksa.org/media/aagd402t/5-6.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/k2oni4xo/5-6-1.pdf)
- 같은 PDF 쪽을 쓰는 4·5번, 6·7번, 15·16번의 판서 범위를 따로 잘랐다. 27번의 세로 분수 다섯 개와 30번의 유일한 이동 경로도 확인했다. 교수설계와 PDF 검수 스킬, 지필드 LEVEL UP 그림판서 방식을 적용했다. [27번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=5-6&number=27&locale=ko) · [30번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=5-6&number=30&locale=ko)
- 실제 PDF로 다섯 학년군 브라우저 회귀 4건과 단위 검사 52건을 통과했다. 30문항·62단계·세 언어, 유사문제 오답·정답, 성적표 링크 90개와 같은 쪽의 15번 직접 이동, Grade 5·6 분리 기록, 320px·740×360·1280px, 다른 원본·변경 PDF 거부를 확인했다. 외장 `mawhiba-2020-intake`의 `independent-g56.log`, `a4-g56.log`, `browser-g56-local.log`, `regression-g56.log`에 근거가 있다.
- Pages 실행 `48977204240`에서 `1a7c33a8f`를 배포했다. 공개 파일 38개의 SHA-256이 배포 커밋과 일치한다. 공개 화면에서도 실제 PDF로 30문항·62단계, 세 언어, 90개 성적표 링크와 15번 직접 이동, 세 화면 크기, 유사문제와 채점을 검수했다. 외장의 `published-g56-hashes.log`, `browser-g56-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48977204240)
- 다음 2020년 Grade 7–8의 원본 30문항과 상세 해설 44쪽을 대응표에 정리했고, 1–13번의 세 언어 판서 초안 27단계와 지필드 유사문제 13개를 작성했다. 13번은 고해상도로 다시 읽어 사우디 시험지 A의 그림이 사우디 해설 B와 같음을 확인했다. 두 자료에서 A·B 그림의 위치가 바뀌었다. 공개할 사우디 시험지는 같은 판본의 공식 정답표로 A를 채점하고, 기존 미국판 응시 기록과 미국 전국 비교에서 분리해야 한다. 외장의 `g78-q13-exam-choices-high.private.png`, `g78-q13-solution-choices-high.private.png`, `g78-page-crosswalk.private.json`이 근거다. [사우디 원본 9쪽](https://www.kangarooksa.org/media/ri5hznyv/78cadetbookfinal.pdf#page=9) · [사우디 공식 답안표](https://www.kangarooksa.org/media/wrwf0neq/kangaroomawhiba78.pdf)

### 2026-12-12 · Math Kangaroo 2020 Grade 3–4 그림판서와 인쇄

- 사우디 공식 A4 시험지 28쪽에 한국어·영어·싱가포르 중국어 판서 50단계와 지필드 유사문제 24개를 연결했다. 24문항 모두 공식 상세 해설의 해당 쪽을 대조했고, 사우디와 미국 공식 답안표의 답이 모두 일치한다. 기존 미국 공식 답안표 채점 흐름을 사용한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2020) · [사우디 공식 원본](https://www.kangarooksa.org/media/zdfmrc4u/3-4.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/3ypglg41/3-4-1.pdf)
- 원본 6쪽의 3번과 4번은 각 문항 영역을 따로 표시한다. 15번은 맞닿은 변의 수를 따라가고, 23번은 연결된 다섯 칸과 반 바퀴 회전을 비교하며, 24번은 자리값으로 최댓값을 구한다. 교수설계와 PDF 검수 스킬, 지필드 LEVEL UP 그림판서 방식을 적용했다. [3번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=3-4&number=3&locale=ko) · [4번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2020&form=3-4&number=4&locale=ko)
- 실제 PDF로 50단계·세 언어·유사문제 24개, 성적표의 문항별 링크 72개, Grade 3·4 별도 기록, 원본과 같은 크기의 변경 파일 거부, 모바일 320px·740×360 및 데스크톱 1280px를 검수했다. 단위 검사 51건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `mawhiba-2020-intake`의 `independent-g34.log`, `a4-g34.log`, `browser-g34-local.log`, `regression-g34.log`에 근거가 있다.
- Pages 실행 `48975667102`에서 `69226ddf8`를 배포했다. 공개 파일 37개의 SHA-256이 일치한다. 운영 주소에서 실제 PDF로 24문항·50단계, 세 언어, 유사문제 24개, 결과 링크 72개와 같은 쪽에 있는 3번과 4번의 표시 범위 분리, 학년별 채점 기록을 확인했다. 외장의 `published-g34-hashes.log`와 `browser-g34-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48975667102)
- 다음 2020년 Grade 5–6의 원본 32쪽과 공식 상세 해설 33쪽을 렌더링했다. 사우디와 미국의 답안 30개가 일치한다. 4·5번, 6·7번, 15·16번은 각각 같은 원본 쪽을 쓴다. 외장에 1–7번 세 언어 판서·유사문제 초안을 작성했다.

### 2026-12-12 · Math Kangaroo 2021 Grade 11–12 그림판서와 판본별 채점

- 2021년 Grade 11–12 사우디 공식 A4 시험지 34쪽으로 30문항의 한국어·영어·싱가포르 중국어 그림판서 62단계와 지필드 유사문제 30개를 연결했다. 모든 원본 문항을 사우디 상세 해설의 해당 쪽과 대조했다. [공식 시험지](https://www.kangarooksa.org/media/3rbec2sy/11-12-2.pdf) · [공식 답안표](https://www.kangarooksa.org/media/ajoo2y2o/11-12-3.pdf)
- 27번은 사우디·키프로스판에서 넓이 12가 A이고, 미국 공식 답안표에는 C로 기록된다. Grade 11·12의 이 회차에는 사우디 시험지와 해설만 표시하고 같은 판본의 공식 답안표 PDF만 채점에 사용한다. 기존 미국판 기록과 사우디판 기록은 같은 날에도 따로 저장하고, 미국 전국 순위와 미국판 예상 범위에 섞지 않는다. 다른 조합은 기존 미국 공식 답안표로 채점한다. [키프로스 시험지 27번](https://thalescyprus.com/wp-content/uploads/2021/05/LEVEL-11-12-final-16032021.pdf#page=8) · [미국 공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2021.pdf)
- 14번은 홀짝 주기의 상한과 실제 배열, 18번은 줄의 위·아래 교대, 20번은 정사각형과 직선으로 얻는 삼각형 넓이, 21번은 세 수평선의 교점, 24번은 두 사진의 배치, 27번은 같은 높이에서의 넓이 비, 28번은 거울에 대한 대칭이동, 30번은 점수 차에 따른 승리 확률의 간격을 표시했다. 교습용 언어와 그림판서 설계는 지필드 LEVEL UP 기술서와 기존 교수설계 기준을 적용했다.
- 외장 `mawhiba-2021-intake`의 전 문항 대응표, 독립 검산, 원본의 A4 확인 및 로컬 브라우저 검사에서 30문항·62단계·세 언어, 유사문제 30개, 성적표 링크 90개, 320px·740×360·1280px를 검수했다. 사우디 27번 C가 오답, A가 5점 정답인지와 미국 공식 답안표·변조 파일 거부, 기존 미국판 기록 보존, Grade 11·12 기록 분리를 확인했다. 단위 51건·브라우저 회귀 4건이 통과했다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2021) · [27번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2021&form=11-12&number=27&locale=ko)
- Pages 실행 `48974081910`에서 `58fee47aa`를 배포했다. 공개 파일 36개의 SHA-256이 커밋과 일치한다. 공개 화면에서도 실제 원본과 공식 사우디 답안표로 30문항, 62단계, 세 언어, 유사문제 30개, 결과 링크 90개, 세 화면 크기를 확인했다. 27번 C는 오답, A는 5점이며 미국 공식 답안표를 이 회차에 넣으면 거부된다. 이전 미국판 기록과 새 사우디판 기록이 함께 남는다. 외장의 `published-g1112-hashes.log`와 `browser-g1112-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48974081910)
- 다음 2020년의 사우디 공식 상세 해설 다섯 학년군을 외장 `mawhiba-2020-intake`에 확보했다. Grade 3–4의 24문항은 원본 쪽·공식 상세 해설·사우디와 미국 답안표를 대조했다. 1–12번 세 언어 판서 24단계와 유사문제 12개를 초안 작성했다. 원본 6쪽에 3번과 4번이 같이 있으며 `g34-page-crosswalk.private.json`에 문항별 쪽을 기록했다. 13–24번 제작과 전체 학생 화면 검수가 남았다. [Grade 3–4 공식 시험지](https://www.kangarooksa.org/media/zdfmrc4u/3-4.pdf) · [사우디 공식 해설 목록](https://kangarooksa.org/en/about-kangaroo/questions-samples/)
- 2020년 Grade 7–8 13번은 사우디 시험지 A와 상세 해설 B의 그림이 같다. 고해상도 대조에서 A·B 그림 순서가 바뀐 것을 확인해 이전 대조 기록을 바로잡았다. 원본의 가운데가 빈 밑면 모서리 양끝과 시계 방향 연결선 순서로 시험지 A를 확인했다. 사우디 공식 답안표도 A다. 외장 `intake.private.json`에 근거를 남겼다. [원본 9쪽](https://www.kangarooksa.org/media/ri5hznyv/78cadetbookfinal.pdf#page=9) · [사우디 공식 상세 해설 15쪽](https://kangarooksa.org/media/lrxkgrnj/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-7-8-2020.pdf#page=15)

### 2026-12-12 · Math Kangaroo 2021 Grade 9–10 그림판서

- 사우디 공식 A4 시험지 34쪽의 30문항에 한국어·영어·싱가포르 중국어 그림판서 63단계와 지필드 유사문제 30개를 연결했다. 공식 해설의 문항과 시험지 쪽을 대조하고 미국·사우디 공식 답안 30개가 모두 일치함을 확인했다. [공식 시험지](https://www.kangarooksa.org/media/5ijadvoi/9-10-2.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/wewdnr1n/9-10-3.pdf)
- 17번은 순서가 바뀐 자동차의 쌍과 실제 추월 순서, 19번은 육각형 내각과 표시된 여섯 각, 21번은 계단의 가로·세로 길이와 수선, 24번은 단어 점수의 홀짝과 가능한 겹침, 25번은 색칠한 삼각형과 피타고라스 정리, 27번은 끝 칸에 따른 격자 배치, 29번은 가장 불리한 저울 비교를 단계로 표시한다. 21번의 루트가 들어간 비는 분수선과 함께 나타난다.
- 지필드 LEVEL UP 그림 판서 기술서와 기존 PDF·교수설계 기준을 적용했다. 원본 34쪽 A4, 미국·사우디 공식 답안/전 문항 원본 쪽, 유사문제 30개의 독립 검산, 표시와 식의 범위, 90개 결과 링크와 원본 쪽, Grade 9·10 채점 기록 분리, 320px·740×360·1280px를 검수했다. 외장 `mawhiba-2021-intake`의 `independent-g910-solutions.log`, `g910-a4-all-pages.log`, `browser-g910-local.log`와 회귀 19건 로그에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2021) · [21번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2021&form=9-10&number=21&locale=ko)
- Pages 실행 `48972518803`에서 `d2a669efb`을 배포했다. 공개 파일 32개가 커밋의 SHA-256과 일치한다. 공식 주소에서 내려받은 원본의 SHA-256도 검수 원본과 일치한다. 공개 주소에서 30문항·63단계의 세 언어, 유사문제 30개, 결과 링크 90개, 세 화면 크기와 Grade 9·10 기록 분리를 재검수했다. 외장 `published-g910-hashes.log`와 `browser-g910-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48972518803)
- 다음 2021년 Grade 11–12의 1–4번과 27번을 세 언어 판서 11단계·유사문제 5개로 초안 작성했다. 27번은 사우디판과 키프로스판에서 A가 넓이 12이며 두 주최 측 답안표도 A다. 미국 공식 표는 C다. 미국판 보기를 대조하거나 판본별 채점 경로를 마련하기 전에는 두 표를 섞어 쓰지 않는다. 외장 `mawhiba-2021-intake/g1112-*.private.jsfrag`와 `g1112-draft-verification.log`에 근거가 있다. [사우디 시험지 27번](https://www.kangarooksa.org/media/3rbec2sy/11-12-2.pdf#page=29) · [키프로스 시험지 27번](https://thalescyprus.com/wp-content/uploads/2021/05/LEVEL-11-12-final-16032021.pdf#page=8) · [키프로스 공식 답안](https://thalescyprus.com/wp-content/uploads/2021/04/KANGOUROU-MATHEMATICS-ANSWERS-2021.pdf) · [미국 공식 답안](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2021.pdf)
- 2020년 다섯 학년군의 사우디 공식 시험지와 답안표 10개를 외장 `mawhiba-2020-intake`에 보관했다. 미국·사우디 답안의 144개 중 143개가 일치했다. 7–8학년 13번은 사우디판 9쪽의 도형과 공식 답안 A를 확인했고 미국 공식 답안의 B는 미국판 보기 순서 확인이 남았다. 3–4학년과 7–8학년 시험지는 PDF.js로 렌더링하고 Apple Vision으로 읽었다. 다른 학년군의 쪽·보기 대조와 전 문항 판서 제작이 남았다. `intake.private.json`에 PDF 주소와 SHA-256을 기록했다. [사우디 공식 시험지 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)

### 2026-12-12 · Math Kangaroo 2021 Grade 7–8 그림판서

- 사우디 공식 A4 시험지 34쪽의 문항 30개에 한국어·영어·싱가포르 중국어 그림판서 65단계와 지필드 유사문제 30개를 연결했다. 공식 해설의 문항과 시험지 쪽을 대조하고 미국·사우디 정답표의 선택지 30개가 일치함을 확인했다. [시험지](https://www.kangarooksa.org/media/325bu1ip/7-8.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/er0nuxvr/7-8-1.pdf)
- 28번 영어 지면의 마지막 인원 수가 빠져 있다. 같은 쪽의 아랍어 지문과 공식 해설에 적힌 20명을 시험 선택 화면과 판서 힌트에 넣었다. 원본 PDF는 보존한다. 22번 삼각뿔의 겹쳐 보이는 공, 24번 색마다 제외해 세는 방법과 최대 개수의 예, 27번 공간 대각선이 지나는 면, 29번 유일한 대진표, 30번 삼등분한 변을 밑변으로 하는 삼각형의 넓이를 별도로 검산했다. [28번 원본 지면](https://www.kangarooksa.org/media/325bu1ip/7-8.pdf#page=30)
- 지필드 LEVEL UP 그림 판서 기술서와 기존 PDF·교수설계 기준을 적용했다. 실제 원본 34쪽의 A4 규격, 30문항의 세 언어 판서 및 유사문제, 채점 결과 링크 90개, Grade 7·8의 기록 분리, 320px·740×360·1280px, 다른 PDF 거부를 확인했다. 외장 `mawhiba-2021-intake`의 `independent-g78-solutions.log`, `browser-g78-local.log`, `g78-a4-all-pages.log`와 단위 15건·브라우저 회귀 4건 로그에 근거가 있다.
- Pages 실행 `48971002393`에서 `0d5bc97c1`을 배포했다. 공개 파일 31개의 SHA-256이 커밋과 일치한다. 공개 주소에서 같은 원본으로 세 언어 판서 65단계와 유사문제 30개, 결과 링크 90개, 세 화면 크기를 확인했다. 외장 `published-g78-hashes.log`, `browser-g78-live.log`에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&year=2021) · [29번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2021&form=7-8&number=29&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48971002393)
- 다음 2021년 Grade 9–10은 사우디 시험지 34쪽의 문항 30개를 공식 해설과 순서대로 대조했다. 14·22번은 실제 지면의 지문과 보기를 직접 확인했다. 미국·사우디 공식 답안표가 일치한다. 같은 외장 폴더에 `g910-page-crosswalk.private.json`, 1–16번의 세 언어 초안 `g910-lessons-*.private.jsfrag`와 연습 답·표시 범위 검산 `g910-draft-verification.log`를 보관한다. 17–30번 작성과 전체 화면 검수가 남았다. [Grade 9–10 원본](https://www.kangarooksa.org/media/5ijadvoi/9-10-2.pdf)

### 2026-12-12 · Math Kangaroo 2021 Grade 5–6 그림판서

- 5–6학년 공식 기출 30문항을 한국어·영어·싱가포르 중국어 그림판서 65단계와 지필드 유사문제 30개에 연결했다. 사우디 시험지 34쪽의 문항 번호·A4 규격과 미국·사우디 공식 답안표의 모든 선택지를 대조했다. [시험지](https://www.kangarooksa.org/media/qidgnohx/5-6-2.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/xo4p5t54/5-6-3.pdf)
- 7번은 문의 폭과 실제 평행이동 경로, 11번은 맨 앞 숫자가 0인 조각을 포함한 36개 절단 방법, 17번은 두 더미의 교대 순서, 23번은 톱니가 맞물리는 순서와 방향, 25번은 대칭인 칸 묶음, 28번은 꼭짓점에서 중복되는 작은 정육면체, 30번은 카드 배열 일곱 가지와 A–D가 등장하는 예를 검산했다. 12번은 공식 해설의 외곽 순환로 조건을 적용해 같은 길을 되짚지 않는다는 안내를 시험 선택 화면과 판서에 넣었다. 원본 PDF는 보존했다. [12번 지면](https://www.kangarooksa.org/media/qidgnohx/5-6-2.pdf#page=14)
- 지필드 LEVEL UP 기술서와 기존 PDF·교수설계 기준을 적용했다. 실제 원본 위 그림판서, 30개 유사문제 채점·재시도, 결과 링크 90개, 5·6학년 기록 분리, 320px·740×360·1280px, 원본 해시 및 잘못된 PDF 거부를 확인했다. 외장 `mawhiba-2021-intake`의 `independent-g56-solutions.log`, `browser-g56-local.log`, `g56-a4-all-pages.log`에 근거를 보관한다.
- Pages 실행 `48969713419`에서 `c3fbfc207`을 배포했다. 공개 파일 30개의 SHA-256이 일치했다. 공개 주소에서 공식 원본으로 세 언어 판서 65단계와 유사문제 30개, 결과 링크 90개, 세 화면 크기와 점수 분리를 다시 확인했다. 외장 `browser-g56-live.log`, `published-g56-hashes.log`에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2021) · [30번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2021&form=5-6&number=30&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48969713419)
- 다음 2021년 Grade 7–8은 외장 `mawhiba-2021-intake`의 사우디 시험지 34쪽과 미국·사우디 정답표 30개를 대조했다. 별도 문항 번호가 없는 시험지 30쪽은 공식 해설의 영어 지문과 대응시켰으며 3번은 수식과 보기를 직접 확인했다. 같은 폴더에 `g78-page-crosswalk.private.json`과 1–12번의 세 언어 판서·유사문제 초안 `g78-lessons-*.private.jsfrag`를 보관한다. 13–30번 작성과 전체 학생 화면 검수가 남았다.

### 2026-12-12 · Math Kangaroo 2021 Grade 3–4 그림판서

- 2021년 3–4학년 공식 원본 24문항에 한국어·영어·싱가포르 중국어 그림판서 49단계와 지필드 유사문제 24개를 연결했다. 사우디 A4 시험지 28쪽을 사용하며 24개 선택지가 미국·사우디 공식 답안표와 모두 일치한다. [사우디 시험지](https://www.kangarooksa.org/media/mj2m53f1/3-4-2.pdf) · [공식 답안표](https://www.kangarooksa.org/media/pvpi0k2a/3-4-3.pdf)
- 원본 23번 영어 지면에 다른 문제의 문장이 인쇄되어 있다. 같은 지면의 아랍어 문제와 그림을 대조해 세 언어로 1부터 9까지 한 번씩 쓰고 화살표가 작은 수에서 큰 수를 가리킨다는 안내를 넣었다. 고정된 5와 7을 포함한 배치 전체를 검산해 물음표의 수는 모두 6임을 확인했다. 원본 파일은 보존했다. [23번 지면](https://www.kangarooksa.org/media/mj2m53f1/3-4-2.pdf#page=25)
- 지필드 LEVEL UP 그림 판서 기술서와 기존 PDF·교수설계 기준을 적용했다. 실제 원본의 문항별 표시·설명·정답 공개 시점, 유사문제 정답·재시도, 세 언어 결과 링크 72개, 320px·740×360·1280px와 3·4학년 채점 기록 분리를 검수했다. 23번의 정답으로 배점 5점이 반영되는 것을 확인했다. 외장 `mawhiba-2021-intake`의 `independent-g34-solutions.log`, `browser-g34-local.log`, 단위 15건과 브라우저 4건 결과를 참고한다. 다음은 2021년 Grade 5–6이다.
- Pages 실행 `48968259955`에서 `d55762b2e`를 배포했다. 공개 파일 29개의 SHA-256이 커밋과 일치했고, 공식 PDF의 28쪽 전체가 A4이며 주최 측 주소에서 받은 파일의 해시가 검수 원본과 일치한다. 공개 주소에서 세 언어 판서·연습·채점 링크 및 세 화면 크기를 다시 통과했다. 외장 `browser-g34-live.log`, `published-g34-hashes.log`, `g34-a4-all-pages.log`에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2021) · [23번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2021&form=3-4&number=23&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48968259955)
- 2021년 Grade 5–6 원본 34쪽과 미국·사우디 공식 답안 30개를 대조하고 1–11번의 세 언어 판서·유사문제 초안을 외장에 작성했다. 7번은 도형의 문 통과 경로, 11번은 종이의 두 절단 위치 36가지를 검산했다. 12번의 순환로 조건 검토를 `mawhiba-2021-intake/g56-progress.private.md`에 남겼다. 12–30번 초안과 전체 브라우저 검수가 남았다.

### 2026-12-12 · Math Kangaroo 2022 Grade 9–10 그림판서

- 2022년 9–10학년 공식 원본 30문항에 한국어·영어·싱가포르 중국어 그림판서 61단계와 지필드 유사문제 30개를 연결했다. 미국·사우디 공식 답안표가 모두 일치하는 사우디 A4 원본 34쪽을 사용한다. 키프로스판에서 무효로 처리된 25번은 사용 판본의 문장·보기와 두 공식 답안표에서 C를 확인했다. [시험지](https://www.kangarooksa.org/media/o2bokuex/9-10kangaro2023jan30.pdf) · [공식 답안표](https://www.kangarooksa.org/media/td1fckds/kangaroo2022_9_10_answers.pdf)
- 12번은 벌집 경로 다섯 가지, 19번은 세 산책로 양옆에 두 그루씩 놓이는 배치, 24번은 작은 정사각형 세 칸씩의 꼭짓점 묶음, 27번은 연장한 밑변과 수선, 29번은 맞닿은 원 다섯 개의 반지름, 30번은 이웃한 면 중심 사이의 직각삼각형을 표시한다. 2022년 3–12학년 다섯 학년군의 판서와 유사문제가 모두 연결됐다.
- 지필드 LEVEL UP 그림 판서 기술서와 기존 PDF·교수설계 기준을 적용했다. 실제 PDF로 30문항의 61단계, 유사문제 정답·재시도, 세 언어 결과 링크 90개, 320px·740×360·1280px를 검수했다. 공식 답안표로 25번의 5점 배점과 두 학년의 기록 분리를 확인했다. 외장 `mawhiba-2022-remaining`의 `independent-g910-solutions.log`, `browser-g910-local-final.log`, 회귀 검사 19건 로그와 캡처에 근거가 있다.
- Pages 실행 `48966795815`에서 `0f3bd00a8`을 배포했다. 공개 파일 28개가 커밋과 SHA-256이 일치했다. 공개 화면에서 실제 시험지로 30문항 61단계와 세 언어, 유사문제 30개, 결과 링크 90개와 세 화면 크기를 재검수했다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2022) · [27번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&form=9-10&number=27&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48966795815)
- 2021년 3–12학년 다섯 학년군의 사우디 시험지·답안표·해설 15개를 외장 `mawhiba-2021-intake`에 확보했다. 시험지 164쪽을 렌더링했다. 정답 144개를 미국 표와 대조해 11–12학년 27번에서만 선택지 차이를 찾았다. 사우디 시험지의 A에 적힌 넓이 12를 독립 풀이로 확인했으며, 미국판 보기 대조가 남았다. 3–4학년 1–4번 세 언어 판서와 유사문제 초안을 같은 폴더에서 이어서 쓴다. [2021 사우디 공식 자료 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/) · [27번 사우디판](https://www.kangarooksa.org/media/3rbec2sy/11-12-2.pdf#page=29) · [미국 공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2021.pdf)

### 2026-12-12 · Math Kangaroo 2022 Grade 5–6 그림판서

- 2022년 5–6학년 원본 30문항에 한국어·영어·싱가포르 중국어 그림판서 60단계와 지필드 유사문제 30개를 연결했다. 사우디 A4 원본 34쪽을 사용한다. 14번 원본 그림의 물 깊이 표기가 지문과 달라 응시 화면과 판서 힌트에서 지문대로 25 cm를 적용한다. 16번과 25번은 미국·사우디 공식 답안표 및 사우디 원본 보기와 대조했다. [시험지](https://www.kangarooksa.org/media/cajhppn2/kangaroo2022_5_6_questions.pdf) · [공식 답안표](https://www.kangarooksa.org/media/5edes1gj/kangaroo2022_5_6_answers.pdf) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 거울 경로, 주차장 차량 이동의 최소 수, 투명 종이 두 번 접기, 원 연결 숫자, 비밀번호, 전개도 다섯 개의 접힘과 줄무늬 방향, 위·앞·옆에서 본 쌓기 높이를 별도로 계산했다. 27번 B는 앞면과 더하기 표시가 맞을 때 윗면 두 줄이 긴 모서리와 평행해진다. 29번은 두 옆모양이 허용하는 낮은 높이를 윗모양 각 칸에 써서 두 옆모양을 모두 만족하는 19개를 구성한다.
- 지필드 LEVEL UP 그림 판서 기술서와 PDF·교수설계 스킬을 적용했다. 공식 원본을 불러와 세 화면 크기에서 채점·단계 이동·유사문제·세 언어 결과 링크 90개를 검수했다. 외장 `mawhiba-2022-remaining`에 `independent-g56-solutions.log`, `browser-g56-local-final.log`, 캡처와 회귀 검사 로그가 있다.
- Pages 실행 `48965755394`에서 `e1927a786`을 배포했다. 공개 파일 27개의 SHA-256이 커밋과 일치한다. 공개 화면에서 실제 시험지로 30문항 60단계의 세 언어와 유사문제, 결과 링크 90개, 화면 크기 세 가지를 다시 확인했다. `browser-g56-live.log`, `published-g56-hashes.log`에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2022) · [27번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&number=27&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48965755394)
- 같은 해 Grade 9–10은 1–12번 판서 25단계와 유사문제 초안을 세 언어로 작성했다. 3번의 대칭 도형 세 개, 7번 마름모의 넓이 비, 12번 벌집 경로 다섯 가지를 별도로 검산했다. 외장 `mawhiba-2022-remaining`의 `g910-lessons-*.private.jsfrag`, `g910-first-twelve.log`에 근거가 있다. 13–30번 제작과 전 문항 브라우저 검수가 남았다.

### 2026-12-12 · Math Kangaroo 2022 Grade 3–4 그림판서

- 2022년 3–4학년 원본 24문항에 한국어·영어·싱가포르 중국어 그림판서 49단계와 지필드 유사문제 24개를 연결했다. 사우디 A4 원본 28쪽을 사용한다. 20번은 길 조각의 두 배치에서 집 A·B·E까지 이어지는 길을 그리고, 23번은 애벌레 그림에서 색이 번갈아 이어지는 경로를 표시한다. 24번은 첫째·셋째 줄에서 찾은 회색·노란색의 합을 가운데 줄에 적용한다. [시험지](https://www.kangarooksa.org/media/yv2b3e12/kangaroo2022_3_4_questions.pdf) · [공식 답안표](https://www.kangarooksa.org/media/tr5bvaiy/kangaroo2022_3_4_answers.pdf)
- 원본 19번의 영어 지면에 80 cm가 두 번 인쇄돼 있다. 아랍어 보기, 주최 측 공식 해설과 미국·사우디 정답표의 선택지가 일치함을 확인했다. 응시 화면과 문항 힌트에 영어 보기 E를 90 cm로 읽는 안내를 넣었다. 원본 PDF는 변경하지 않았다. 18번은 두 경기의 가능한 점수를 모두 나열해 공식 상세 해설에서 빠진 3점 경우도 넣었다. [19번 영어 지면](https://www.kangarooksa.org/media/yv2b3e12/kangaroo2022_3_4_questions.pdf#page=21) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 지필드 LEVEL UP 그림 판서 기술서, PDF·교수설계 스킬을 적용했다. 24문항의 공식 답안과 원본 쪽, 각 단계 표시·설명·정답 공개, 유사문제 재시도·채점, 세 언어 결과 링크 72개와 320px·740×360·1280px 화면을 검사했다. 실제 공식 답안표로 19번 오답·정답의 5점 차이와 두 학년 기록 분리를 확인했다. 외장 `mawhiba-2022-remaining`의 `independent-g34-solutions.log`, `browser-g34-local-final.log`, `regression-g34.log`에 검수 근거를 보관한다. 다음은 같은 해 Grade 5–6이다.
- Pages 실행 `48964616586`에서 `da5993725`를 배포했다. 공개 파일 26개가 커밋과 SHA-256이 일치했다. 실제 공개 주소에서 사우디 시험지와 미국 답안표를 사용해 24문항 49단계, 세 언어의 채점 결과 링크 72개, 유사문제, 세 화면 크기와 19번 안내를 다시 검수했다. `browser-g34-live.log`, `published-g34-hashes.log`에 근거가 있다. [2022 Grade 3–4 시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2022) · [20번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&form=3-4&number=20&locale=ko) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48964616586)
- 같은 해 Grade 5–6의 1–16번 판서 32단계와 유사문제 16개를 세 언어로 작성했다. 3번 거울의 출구, 7번 차량 네 대가 최소인 이유, 11번 두 줄로 갈라지는 순서, 13번 쌓기나무, 15번 접기, 16번 별의 넓이를 별도로 검산했다. 14번은 그림의 물 깊이 표기가 지문과 달라 지문의 25 cm를 사용했다. 외장 `mawhiba-2022-remaining`의 `g56-lessons-*.private.jsfrag`, `g56-first-sixteen.log`에 근거를 보관한다. 17–30번 작성과 30문항 브라우저 검수가 남았다.

### 2026-12-12 · Math Kangaroo 2022 Grade 11–12 그림판서와 다섯 학년군 시험지 인쇄

- Grade 11·12 채점 결과에서 기출 30문항의 원본 위 그림판서 61단계와 지필드 창작 유사문제 30개를 한국어·영어·싱가포르 중국어로 연다. 키프로스 공식 영어·그리스어 A4 시험지 7쪽을 사용한다. 미국·키프로스·사우디 공식 답안표의 정답과 배점을 대조하고 사우디 공식 상세 해설 33쪽을 확인했다. 미국판 상세 해설 전편은 미확인이다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2022/04/11-12-Student-Finalized.pdf) · [사우디 공식 정답표](https://www.kangarooksa.org/media/1jiflbjd/kangaroo2022_11_12_answers.pdf) · [사우디 상세 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 15번은 완성 입체의 위·아래층, 20번은 가운데 아홉 직사각형과 두 방향의 닮음, 21번은 원 위 정수 좌표 12개, 26번은 두 원의 대칭축, 29번은 잘려 나간 각뿔을 원본 위에 표시한다. 30번은 660석이 최소임을 계산한 뒤 33줄·20열에 두 팀을 실제로 앉혀 검산한다. 3번의 문항 영역을 지원 목록과 맞춰 채점 결과가 정상으로 열리는지 회귀 검사에 추가했다.
- Grade 3–4·5–6·9–10은 사우디 공식 영어·아랍어 A4 시험지를 인쇄에 연결했다. Apple Vision으로 시험지의 영어 문항 제목 84개, PDFKit으로 쪽 아래의 84개 번호를 전부 대조했다. 키프로스가 무효 처리한 3–4학년 5·14번, 5–6학년 16·25번, 9–10학년 25번은 사우디 문제·보기로 검산해 미국 답안표의 선택지와 일치함을 확인했다. 세 학년군의 문항별 판서는 남았다. 외장 `mawhiba-2022-remaining`의 `source-verification.json`, `source-verification.log`에 원본 해시와 검수 결과를 보관한다. [3–4학년 시험지](https://www.kangarooksa.org/media/yv2b3e12/kangaroo2022_3_4_questions.pdf) · [5–6학년 시험지](https://www.kangarooksa.org/media/cajhppn2/kangaroo2022_5_6_questions.pdf) · [9–10학년 시험지](https://www.kangarooksa.org/media/o2bokuex/9-10kangaro2023jan30.pdf)
- 실제 시험지와 미국 공식 답안표로 61단계·세 언어·유사문제 30개, 결과 링크 90개, Grade 11·12 기록 분리와 320px 세로·740×360 가로·1280px 화면을 검사했다. 단위 15건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `board-2022-g1112`의 `independent-solutions.log`, `browser-local-final.log`, `unit.log`, `regression-final.log`에 근거를 보관한다.
- Pages 실행 `48963259032`에서 `7bfc42ded`를 배포했다. 공개 파일 25개의 SHA-256이 커밋과 일치했다. Grade 11·12의 61단계와 유사문제, 결과 링크 90개, 화면 크기 세 가지를 실제 원본과 답안표로 공개 주소에서 다시 검수했다. 새 인쇄 버튼은 여섯 학년×세 언어의 18개 진입에서 해당 공식 PDF의 해시와 일치했다. 외장 `board-2022-g1112/browser-live.log`, `published-hashes.log`, `mawhiba-2022-remaining/browser-print-live.log`에 근거가 있다. [11학년 시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2022) · [20번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&form=11-12&number=20) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48963259032)
- 다음 2022 Grade 3–4는 사우디판 1–16번의 세 언어 판서 32단계와 유사문제 초안을 외장 `mawhiba-2022-remaining`에 보관한다. 각 문항의 쪽·정답·유사문제 답을 `g34-drafts.log`로 확인했다. 17–24번 제작과 전 문항 브라우저 검수가 남았다. [3–4학년 시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2022)

### 2026-12-12 · Math Kangaroo 2022 Grade 7–8 그림판서와 유사문제

- Grade 7·8 채점 결과에서 기출 30문항의 원본 위 그림판서 60단계와 지필드 창작 유사문제 30개를 한국어·영어·싱가포르 중국어로 연다. 새 판서가 사용하는 키프로스 공식 영어·그리스어 시험지는 A4 8쪽이다. 미국·키프로스·사우디 답안표의 전 문항 정답과 3·4·5점 배점을 대조했고 사우디 상세 해설 42쪽을 검토했다. 미국판 상세 해설 전편은 미확인이다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2022/04/7-8-Cadet-Finalized.pdf) · [사우디 공식 정답표](https://www.kangarooksa.org/media/zb3jwwtn/kangaroo2022_7_8_answers.pdf) · [사우디 상세 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 17번은 일직선 위 곱의 공통 인수, 19번은 세 육각형과 모든 공유 변을 넘는 유일한 배치, 26번은 겹치지 않는 네 칸 띠 여섯 개와 실제 색칠 배치, 29번은 같은 밑각과 외각을 원본에 표시한다. 지필드 LEVEL UP 판서와 공용 각호 스킬을 적용했다. 19번 가능한 배치 아홉 개와 26번 최소 여섯 칸을 별도 전수 계산으로 대조했다.
- 실제 PDF와 미국 공식 답안표로 60단계·세 언어·유사문제 30개, 채점 링크 90개·두 학년 기록 분리, 320px 세로·740×360 가로·1280px 화면을 확인했다. 단위 15건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `board-2022-g78`의 `independent-solutions.log`, `browser-local-final.log`, `unit.log`, `regression.log`에 근거가 있다.
- Pages 실행 `48961773269`에서 `c75a716e0`을 배포했다. 공개 파일 24개의 SHA-256이 커밋과 일치했다. 공개 주소에서 실제 시험지와 공식 답안표로 세 언어의 60단계, 유사문제 30개, 채점 링크 90개, Grade 7·8의 기록 분리와 화면 크기 세 가지를 재검수했다. 외장 `board-2022-g78`의 `published-hashes.log`와 `browser-live.log`에 근거가 있다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&year=2022) · [19번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2022&form=7-8&number=19) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48961773269)
- 다음 2022 Grade 11–12 키프로스 원본 7쪽과 사우디 시험지 34쪽·상세 해설 33쪽을 확보하고 미국·키프로스·사우디 답안표의 30개 결과와 배점을 대조했다. 외장 `board-2022-g1112`에 1–14번의 세 언어 판서 28단계와 창작 유사문제 초안을 보관한다. 15–30번 작성과 전 문항 실행 검수가 남았다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2022/04/11-12-Student-Finalized.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/1jiflbjd/kangaroo2022_11_12_answers.pdf)

### 2026-12-12 · Math Kangaroo 2023 Grade 11–12 그림판서와 유사문제

- Grade 11·12 채점 결과에서 기출 30문항의 원본 위 그림판서 60단계와 지필드 창작 유사문제 30개를 연다. 한국어·영어·싱가포르 중국어로 전환한다. 키프로스 주최 측의 영어·그리스어 시험지 7쪽을 A4로 확인했다. 미국·키프로스·사우디 공식 답안표의 30개 선택지와 배점을 대조하고 사우디 상세 해설에 맞춰 풀이를 검산했다. 20번에서 세는 약수는 사우디 해설의 양의 약수 기준을 따른다. 미국판 상세 해설 전편은 미확인이다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-11-12-2023.pdf) · [사우디 공식 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 18번은 접었을 때 만나는 전개도의 경로 세 쌍, 19번은 사각형의 대각선과 두 삼각형의 넓이, 24번은 정사면체를 굴릴 때 바닥에 닿는 꼭짓점, 26번은 지름과 현, 28번은 공통 칸을 빼는 세로 쌍, 29번은 두 원기둥의 수심과 지름을 원본 위에 표시한다. 21번의 수식은 세로 분수로 표시한다.
- 실제 원본과 미국 공식 답안 PDF로 60단계·세 언어·유사문제 30개·채점 결과 링크 90개, 두 학년의 기록 분리, 다른 원본과 해시가 바뀐 PDF 거부를 확인했다. 320px 세로·740×360 가로·1280px 화면, 단위 15건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `board-2023-g1112`의 `browser-local-final.log`, `independent-solutions.log`, `unit.log`, `regression.log`에 검수 근거가 있다.
- Pages 실행 `48960646021`에서 `c61bd4577`을 배포했다. 공개 파일 23개의 SHA-256이 일치한다. 실제 시험지와 답안표로 60단계 세 언어, 유사문제 30개, 채점 링크 90개, Grade 11·12 점수 분리와 세 화면 크기 검사를 공개 주소에서 통과했다. 외장 `board-2023-g1112`의 `published-hashes.log`와 `browser-live.log`에 결과를 보관한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2023) · [26번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=11-12&number=26) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48960646021)
- 다음 2022 Grade 7–8 키프로스 원본 8쪽과 사우디 원본 34쪽·상세 해설 42쪽을 확보했다. 미국·키프로스·사우디 답안표에서 30개 보기와 배점이 모두 일치한다. 외장 `board-2022-g78`에 1–16번의 세 언어 판서 32단계와 유사문제 초안을 보관하며, 해당 쪽과 답을 검사했다. 17–30번 작성과 전체 브라우저 검수가 남았다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2022/04/7-8-Cadet-Finalized.pdf) · [사우디 공식 답안표](https://www.kangarooksa.org/media/zb3jwwtn/kangaroo2022_7_8_answers.pdf)

### 2026-12-12 · Math Kangaroo 2023 Grade 9–10 그림판서와 유사문제

- Grade 9·10 채점 결과에 기출 30문항의 원본 위 판서 63단계와 지필드 창작 유사문제 30개를 연결했다. 한국어·영어·싱가포르 중국어로 전환한다. 인쇄 링크와 그림판서가 사우디 주최 측 영어·아랍어 A4 원본 34쪽을 연다. 미국·사우디 공식 답안표의 30개 선택지·3·4·5점 배점을 대조했다. 키프로스 인쇄본에 7/10으로 나온 11번 E는 사우디 원본의 7/16을 사용한다. [시험지](https://www.kangarooksa.org/media/o0xbsgfx/kangaroomath2023910.pdf) · [사우디 정답표](https://www.kangarooksa.org/media/iw0nwj01/answerkey2023910kangaroo.pdf)
- 지필드 LEVEL UP 판서 기술서에 따라 6번의 외곽선, 14번의 다섯 삼각형, 26번의 접어 붙인 변의 끝점, 28번의 중간 칸별 경로 수, 29번의 안쪽과 바깥쪽 경계를 표시했다. 사우디 공식 상세 해설 32쪽을 대조했다. 5번 영문 해설 첫머리의 요일은 원본과 나머지 계산에 맞춰 목요일로 사용했다. 미국판 상세 해설 전편은 미확인이다. [사우디 상세 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 실제 18.3 MB 시험지와 미국 답안표로 63단계·세 언어, 유사문제 30개, 채점 결과 링크 90개, 두 학년의 분리 기록, 11번 정답 E·4점, 세로 분수를 확인했다. 다른 판본과 같은 크기의 변경본은 해시로 거부했다. 320px 세로·740×360 가로·1280px 데스크톱 검수, 단위 21건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `board-2023-g910`의 `source-intake.log`, `independent-solutions.log`, `math-content.log`, `browser-local-final.log`, `unit.log`, `regression.log`에 기록했다.
- Pages 실행 `48959199789`에서 `7d70e4594`를 배포했다. 공개 파일 22개의 SHA-256이 커밋과 일치했다. 공개 주소에서 실제 원본과 답안표로 63단계 세 언어, 유사문제 30개, 결과 링크 90개와 원본 쪽 이동, 다른 판본 및 변경본 거부, 세 화면 크기를 다시 검수했다. 외장 `board-2023-g910`의 `published-hashes.log`, `browser-live.log`에 결과를 보관한다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2023) · [11번 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=9-10&number=11) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48959199789)
- 2023년 Grade 11–12의 키프로스 원본 7쪽과 사우디 원본 34쪽을 렌더링했다. 미국·키프로스·사우디 공식 답안표의 30개 보기와 3·4·5점 배점이 일치한다. 외장 `board-2023-g1112`에 1–17번 세 언어 판서 34단계와 유사문제 초안이 있다. 18–30번 제작, 원본 판본 확정과 전 문항 공개 전 검수가 남았다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-11-12-2023.pdf) · [사우디 답안표](https://www.kangarooksa.org/media/b5iky4nv/answerkey2023kangaroo1112.pdf)

### 2026-12-12 · Math Kangaroo 2023 Grade 7–8 그림판서와 유사문제

- Grade 7·8 채점 결과에 기출 30문항의 원본 위 판서 65단계와 지필드 창작 유사문제 30개를 연결했다. 한국어·영어·싱가포르 중국어로 전환한다. 미국 공식 정답표와 사우디 주최 측 답안표의 30개 선택지와 3·4·5점 배점이 일치해, 사우디 영어·아랍어 A4 원본 34쪽을 인쇄와 판서에 연결했다. 키프로스판에서 무효 처리한 28번은 미국·사우디 기준대로 A로 채점한다. [사우디 시험지](https://www.kangarooksa.org/media/omzbz4t5/kangaroomath782023.pdf) · [사우디 답안표](https://www.kangarooksa.org/media/d11bhjns/78answerkey2023.pdf) · [키프로스 답안표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf)
- 지필드 LEVEL UP 판서 기준을 적용했다. 8번은 두 차가 처음 만나는 10초, 16번은 이등변삼각형의 두 밑각, 18번은 같은 밑변과 높이, 24번은 곱 15 조건의 완성 배치, 28번은 넓이 비를 원본 위에 표시한다. 사우디 상세 해설 36쪽과 대조했다. 3번은 상세 해설의 영문 선택지 대신 원본의 4 또는 12를 사용했고, 29번은 원본의 두 번째 합 23이 실제로 가능한 동전 짝을 구했다. 미국판 상세 해설 전편은 미확인이다. [사우디 상세 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 실제 19.4 MB 원본과 미국 답안표, 문항별 결과 링크 90개, 28번 5점, Grade 7·8 성적 분리를 확인했다. 다른 판본과 크기가 같은 변경본도 해시 검사에서 거부했다. 320px 세로, 740×360 가로, 1280px 데스크톱에서 검수했다. 단위 검사 21건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. 기존 아홉 판서의 데이터와 좌표가 동일함을 별도로 대조했다. 외장 `board-2023-g78`의 `independent-source-check.log`, `independent-solutions.log`, `math-content.log`, `browser-local-final.log`, `unit.log`와 `regression.log`에 근거가 있다.
- Pages 실행 `48957971583`에서 `fb80ea513`을 배포했다. 공개 파일 21개의 SHA-256이 일치한다. 공개 페이지에서 정답표와 원본 PDF를 사용해 65단계 세 언어, 유사문제 30개, 결과 링크 90개, 28번 5점, 세 화면 크기와 두 학년의 성적 저장을 다시 확인했다. `published-hashes.log`와 `browser-live.log`에 기록했다. [시험지·채점](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=7&year=2023) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=7-8) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48957971583)
- 다음 2023 Grade 9–10은 키프로스판의 11번 E가 7/10으로 인쇄된 것을 PDF.js 화면에서 확인했다. 사우디판 E는 계산과 일치하는 7/16이며 30개 선택지 기호와 배점이 미국 답안표와 맞는다. 사우디 원본 34쪽, Apple Vision 30문항, 1–8·11번의 세 언어 판서 18단계·유사문제 초안을 외장 `board-2023-g910`에 기록했다. 9·10·12–30번 작성, 인쇄본 교체와 브라우저 검수가 남았다. [사우디 원본](https://www.kangarooksa.org/media/o0xbsgfx/kangaroomath2023910.pdf) · [사우디 답안표](https://www.kangarooksa.org/media/iw0nwj01/answerkey2023910kangaroo.pdf) · [키프로스 11번](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-9-10-2023.pdf#page=2)

### 2026-12-12 · Math Kangaroo 2023 Grade 3–4 그림판서와 유사문제

- Grade 3·4 기출 채점 결과에 24문항의 원본 위 판서 49단계와 지필드 창작 유사문제 24개를 연결했다. 한국어·영어·싱가포르 중국어로 전환한다. 키프로스 영어·그리스어 원본 8쪽의 A4 규격, 문항 순서, 3·4·5점 배점을 확인하고, 미국·키프로스 답안표와 사우디 상세 해설의 정답 24개를 대조했다. 미국판 상세 해설 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-3-4-2023.pdf) · [키프로스 답안표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf) · [사우디 공식 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 4번은 두 조각으로 4×4 정사각형을 채우고, 9번은 점을 덮는 퍼즐 조각을 실물 도형 위에 표시한다. 16번은 계단을 오르내릴 때 두 층의 경로를 표시하고, 23번은 고리의 이웃한 수, 24번은 다섯 격자의 공통 칸과 보기마다 하나씩 더 겹치는 칸을 표시한다. 지필드 LEVEL UP 기술서와 교수설계 스킬을 사용했다.
- 실제 원본 시험지와 미국 답안표를 사용해 24문항·49단계·세 언어·유사문제 24개·결과 링크 72개, 학년별 채점 기록·다른 원본 PDF 거부를 확인했다. 320px 세로와 740×360 가로에서 판서와 설명을 검수했고 단위 검사 21건, Math Kangaroo 브라우저 회귀 4건이 통과했다. 외장 `board-2023-g34`의 `independent-source-check.log`, `math-content.log`, `browser-local.log`, `unit.log`, `regression.log`에 기록했다.
- Pages 실행 `48956462888`에서 `58a8d9634`를 배포했다. 공개 파일 20개의 SHA-256이 커밋과 일치한다. 공개 주소에서 24문항·49단계·세 언어·유사문제 24개·결과 링크 72개, 모바일 가로·세로 및 학년별 채점을 다시 확인했다. 외장 `published-hashes.log`와 `browser-live.log`에 기록했다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2023) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=3-4) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48956462888)
- 다음 2023 Grade 7–8에는 미국 공식 답안과 30개 선택지·배점이 모두 일치하는 사우디 주최 측 영어·아랍어 A4 원본 34쪽을 확보했다. 키프로스 답안의 28번은 무효지만 사우디와 미국은 A다. 원본과 PDF.js 렌더링, Apple Vision 스캔, 1–4·28번의 판서 10단계·유사문제 초안을 외장 `board-2023-g78`에 보관한다. 28번의 두 쌍을 원본 좌표로 반사해 넓이 비를 검산했다. 5–27·29–30번 제작, 판본 연결과 전 문항 검수가 남았다. [사우디 원본](https://www.kangarooksa.org/media/omzbz4t5/kangaroomath782023.pdf) · [사우디 정답표](https://www.kangarooksa.org/media/d11bhjns/78answerkey2023.pdf) · [키프로스 정답표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf)

### 2026-12-12 · Math Kangaroo 2023 Grade 5–6 그림판서와 유사문제

- Grade 5·6 실제 채점 결과에서 기출 30문항의 원본 위 그림판서 62단계와 지필드 창작 유사문제 30개를 연다. 한국어·영어·싱가포르 중국어로 전환할 수 있다. 키프로스 영어·그리스어 원본 8쪽의 A4 규격, 문항 순서와 3·4·5점 배점을 확인했다. 미국·키프로스 정답과 사우디 공식 상세 해설을 대조했다. 27번은 해설 머리의 E가 계산 및 두 공식 정답표와 달라 C를 적용했다. 미국판 상세 해설 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-5-6-2023.pdf) · [키프로스 답안표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 12번은 뱀의 길을 세 가지 타일 길이로 나누고, 15번은 퍼즐 빈칸에 두 조각을 차례로 표시한다. 20번은 톱니와 교차 벨트의 회전 방향을 따라가고, 30번은 미로에서 흰 점마다 필요한 연결을 정한다. 17번의 최소 뒤집기 횟수와 30번의 유일한 경로를 별도로 계산했다. PDF·교수설계 스킬과 지필드 LEVEL UP 판서 기술서의 원본 위 단계별 표시를 적용했다. 외장 `board-2023-g56/math-content.log`와 `independent-source-check.log`에 근거가 있다.
- 실제 시험지와 미국 공식 답안표로 로컬 62단계, 세 언어, 유사문제 30개, 결과 링크 90개, Grade 5·6 기록 분리, 다른 원본 PDF 거부, 320px 세로·740×360 가로 화면을 확인했다. 채점 단위 20건과 Math Kangaroo 브라우저 회귀 4건이 통과했다. `browser-local.log`, `unit.log`, `regression.log`에 검수 결과를 보관한다.
- Pages 실행 `48955225653`에서 `41e1882d5`를 배포했다. 공개 파일 19개의 SHA-256을 대조했다. 공개 화면에서 실제 PDF와 답안표로 판서 62단계·세 언어·유사문제 30개, 결과 링크 90개, 학년별 기록 및 모바일 가로·세로를 재검수했다. 외장 `published-hashes.log`와 `browser-live.log`에 기록했다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2023) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2023&form=5-6) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48955225653)
- 다음 2023 Grade 3–4의 키프로스 원본 8쪽을 렌더링하고 미국·키프로스 공식 답안표와 사우디 상세 해설의 24문항을 대조했다. 외장 `board-2023-g34/source-solution-notes.private.md`에 전체 풀이 개요를, `first-four-lessons.private.jsfrag`에 1–4번의 세 언어 판서 8단계와 유사문제를 작성해 원본 좌표와 답을 확인했다. 5–24번의 판서·유사문제 제작과 전 문항 브라우저 검수가 남았다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-3-4-2023.pdf) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)

### 2026-12-12 · Math Kangaroo 2024 Grade 11–12 그림판서와 유사문제

- Grade 11·12 실제 채점 결과에서 기출 30문항의 원본 위 그림판서 61단계와 지필드 유사문제 30개를 연다. 풀이와 유사문제는 한국어·영어·싱가포르 중국어다. 키프로스 주최 측 영어·그리스어 시험지 6쪽을 A4 규격과 문항 순서로 확인했다. 미국과 키프로스 공식 답안표, 사우디 공식 상세 해설의 정답 30개를 대조했다. 미국판 상세 해설 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2024/04/LEVEL-11-12v2.pdf) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 7번은 47개 도형의 다섯 색 배치를 구성하고 꼭짓점이 겹치는 도형들의 색을 검사했다. 13번은 대칭이동으로 가장 짧은 경로를 표시하고, 15번은 색칠 조각을 옮겨 정사각형 넓이의 4분의 1을 구한다. 23번은 45° 접힌 띠의 두 직각변을, 29번은 원주각과 중복되는 삼각형을 표시한다. 29번의 각호·직각 표시는 지필드 공용 도구로 생성해 그림의 변과 숫자 위치를 브라우저에서 검사했다.
- 판서와 채점 결과의 유사문제에서 소수·음수 입력을 함께 채점한다. 37.50과 37.5를 같은 답으로 보고 전각 숫자와 수학용 빼기 기호를 처리한다. 기존 외장 검수본으로 세 언어 61단계, 30개 유사문제, 문항별 링크 90개, 학년별 기록, 잘못된 원본 PDF 거부와 320px 세로·740×360 가로 화면을 확인했다. 공용 채점 단위 20건, Math Kangaroo 브라우저 4건, SASMO 공용 회귀 3건을 통과했다. 외장 `board-2024-g1112`의 `math-content.log`, `independent-source-check.log`, `browser-local.log`, `regression.log`, `shared-regression.log`에 근거가 있다.
- Pages 실행 `48953944236`에서 `b356d2e74`를 배포했다. 공개 파일 18개의 SHA-256이 일치한다. 실제 시험지와 미국 공식 답안표로 공개 61단계·세 언어·30개 유사문제·결과 링크 90개, 소수·음수 채점, 29번 각호와 모바일 가로·세로를 다시 확인했다. 외장 `published-hashes.log`와 `browser-live.log`에 근거를 보관한다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=11&year=2024) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2024&form=11-12) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48953944236)
- 다음 2023 Grade 5–6의 키프로스 수학 원본 8쪽, 공식 답안표 30문항과 사우디 상세 해설 39쪽을 확인했다. 27번 머리 답 표기는 E지만 계산과 두 공식 답안표가 C로 일치한다. 17번 쌓기 순서와 30번 미로의 유일한 경로를 별도로 계산했다. 같은 PDF.js로 원본 8쪽을 렌더링했다. 외장 `board-2023-g56`의 `source-intake.private.md`와 `independent-source-check.log`에 근거가 있다. 1–8번은 `first-four-lessons.private.jsfrag`, `next-four-lessons.private.jsfrag`에 세 언어 판서 16단계와 유사문제 초안을 보관한다. 브라우저 검수와 9–30번 제작이 남았다. 2023년 Grade 7–8 키프로스 답안표는 28번이 무효이고 미국 표에는 답이 있어 별도 판본 확인이 필요하다. [2023 Grade 5–6 원본](https://thalescyprus.com/wp-content/uploads/2023/05/KANG-MATHS-LEVEL-5-6-2023.pdf) · [2023 키프로스 정답표](https://thalescyprus.com/wp-content/uploads/2023/05/KANGOUROU-MATHEMATICS-COMPETITION-2023-CORRECT-ANSWERS.pdf)

### 2026-12-12 · Math Kangaroo 2024 Grade 9–10 그림판서와 유사문제

- 2024년 Grade 9·10 채점 결과에서 기출 30문항의 원본 위 그림판서 62단계와 지필드 창작 유사문제 30개를 연다. 풀이와 유사문제는 한국어·영어·싱가포르 중국어다. 키프로스 주최 측 영어·그리스어 시험지 7쪽의 A4 규격·문항 순서를 확인하고 키프로스·미국 공식 답안표의 30개 정답과 배점을 대조했다. 사우디 공식 상세 해설 정답과 풀이를 대조했으며 미국판 상세 해설 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2024/04/LEVEL-9-10v2.pdf) · [사우디 공식 해설 목록](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 7번은 쌓기나무가 추가되는 층을 8·4·1개로 나눈다. 20번은 각뿔의 높이와 정육면체를 비교하고, 24번은 검은 겉면 18개를 만드는 실제 배치와 불가능한 경우를 확인한다. 25번은 1이 나온 횟수별 최대 합을 비교한다. 28번은 중심각과 현의 간격을 그림으로 표시하고, 30번은 좌표평면에서 사다리꼴과 인수 쌍을 연결한다. PDF·교수설계 스킬과 지필드 LEVEL UP 판서 방식을 사용했다. `board-2024-g910/math-content.log`와 `independent-source-check.log`에 정답·판서 범위·창작 유사문제 검산을 보관한다.
- 콘솔 오류 없이 세 언어 판서·유사문제, 올바르지 않은 원본 파일 거부, 채점 결과의 해당 문항 링크 90개, 학년별 채점 기록을 실제 원본과 미국 공식 정답표로 확인했다. 320px 세로와 740×360 가로에서 판서·분수·정답을 확인했다. 공용 채점 단위 15건과 Math Kangaroo 브라우저 회귀 4건을 통과했다. 외장 `board-2024-g910`의 `browser-local.log`, `regression.log`, `unit.log`와 화면 캡처에 근거가 있다.
- Pages 실행 `48952229131`에서 `759b398d5`를 배포했다. 공개 파일 16개의 SHA-256이 일치한다. 공개 주소에서 실제 원본과 공식 답안표로 62단계, 세 언어, 유사문제 30개, 학년별 기록, 결과 링크 90개와 모바일 가로·세로를 다시 확인했다. `published-hashes.log`, `browser-live.log`가 근거다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2024) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2024&form=9-10) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48952229131)
- 다음 2024 Grade 11–12의 원본 6쪽·정답 30개를 확보했다. 7번의 47개 조각 색칠, 8번의 컵 뒤집기, 21번의 카드 순서, 29번의 원주각, 30번의 자릿수 거듭제곱을 별도로 계산했다. 외장 `board-2024-g1112`의 `source-review.private.md`와 `independent-source-check.log`에 근거가 있다. 1–14번은 같은 폴더의 `first-six-lessons.private.jsfrag`, `next-five-lessons.private.jsfrag`, `q07-color-grid.private.jsfrag`, `solid-and-reflection.private.jsfrag`에 세 언어 판서·유사문제 초안을 보관한다. `first-fourteen-draft-check.log`에서 28단계의 표시 위치와 답을 확인했다. 원본 위 브라우저 검수, 15–30번 제작, 화면 연결과 배포가 남았다.

### 2026-12-12 · Math Kangaroo 2024 Grade 3–4 그림판서와 유사문제

- Grade 3·4 채점 결과에서 키프로스 주최 측 영어·그리스어 기출 24문항의 판서 50단계와 지필드 창작 유사문제 24개를 연다. 풀이·연습은 한국어·영어·싱가포르 중국어로 제공한다. A4 8쪽의 문항 번호·쪽을 확인하고 미국·키프로스 공식 답안표의 24개 정답과 배점을 대조했다. 사우디 공식 상세 해설 33쪽의 24개 정답과 풀이, 2·20·21·22·23번의 그림을 확인했다. 미국 주최 측 상세 풀이 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2024/04/LEVEL-3-4-v2.pdf) · [사우디 주최 측 공식 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/)
- 2번은 사다리 여섯 개의 최단 경로를 번호로 표시하고, 21번은 개구리 두 마리가 동시에 움직이는 네 경우를 한 화면씩 그린다. 22번은 벌집의 이웃 조건부터 꿀이 든 여섯 칸까지 표시한다. 24번은 X가 보이는 두 정육면체와 다른 여섯 개의 흰 조각 수를 한 줄에 비교한다. PDF·교수설계 스킬과 지필드 LEVEL UP 판서 양식을 적용했다. 외장 `kangaroo-g78-source-review/board-2024-g34`의 `math-content.log`, `independent-source-check.log`, 캡처와 브라우저 기록에 근거가 있다.
- Pages 실행 `48950449662`에서 판서 추가 `832dde864`와 공용 강조선 수정 `1e02bcd7b`를 배포했다. 공개 파일 15개의 SHA-256이 일치했다. 실제 원본과 미국 공식 답안표로 세 언어 50단계·유사문제 24개·결과 링크 72개, Grade 3·4 별도 기록, 다른 PDF 거부 및 320px 세로·740×360 가로 화면을 검수했다. 정육면체 면 두 곳의 강조선은 기본 애니메이션이 끝났을 때와 동작 줄이기 상태에서 모두 실선으로 확인했다. SASMO 공용 판서의 단계 이동·강조선 검사와 2024 Grade 5–6 실제 원본 회귀도 통과했다. `published-final-hashes.log`, `browser-final-live.log`, `stroke-final-live.log`, `stroke-sasmo-regression.log`, `retained-2024-g56.log`가 근거다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=3&year=2024) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2024&form=3-4) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48950449662)
- 2024 Grade 9–10·11–12의 미국·키프로스·사우디 정답 각 30개가 일치했다. `mawhiba-2024-upper-grade-keys.log`에 원본·공식 해설 해시를 보관했다. Grade 9–10은 30문항 풀이를 정리하고 큐브 겉면, 주사위 최대 합, 정수 두 무리의 같은 곱, 좌표 넓이 등 13개를 별도로 계산했다. `board-2024-g910/source-review.private.md`와 `independent-source-check.log`에 검산을 보관했다. 두 학년군의 화면 판서·유사문제는 남아 있다.

### 2026-12-12 · Math Kangaroo 2024 Grade 5–6 그림판서와 유사문제

- Grade 5·6의 2024년 채점 결과에서 기출 30문항의 원본 위 판서 62단계와 지필드 창작 유사문제 30개를 연다. 풀이와 연습 언어는 한국어·영어·싱가포르 중국어다. 키프로스 주최 측 영어·그리스어 시험지 9쪽의 A4 규격과 문항 순서를 확인하고 미국 주최 측 공식 답안표와 정답·배점을 대조했다. 사우디 주최 측 공식 상세 해설 38쪽의 30개 정답이 일치한다. 본문과 4·17·20번의 그림 해설을 대조했고, 사우디 해설 7번 마지막 줄의 E 표기는 지문과 앞선 배열에 따라 F로 풀이했다. 미국판 상세 풀이 전편은 미확인이다. [키프로스 원본](https://thalescyprus.com/wp-content/uploads/2024/04/LEVEL-5-6v2.pdf) · [사우디 주최 측 공식 해설](https://www.kangarooksa.org/en/about-kangaroo/questions-samples/) · [미국 주최 측 공개 풀이 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2024-Solutions-Grades-5-6-19729/2024-Solutions-Grades-5-6-27506)
- 4번은 연줄의 연결, 17번은 벌집에서 꿀이 든 아홉 칸, 20번은 부등호를 따라 채우는 칸, 24번은 전개도에서 만나는 변, 28번은 두 분할에서 겹치는 눈금을 단계별로 표시한다. 저울·벌집·부등호 격자·노선·정육면체 배치를 별도로 계산했다. 창작 유사문제의 정답 30개도 검산했다. PDF·교수설계 스킬과 지필드 LEVEL UP 판서 기술서를 적용했다. 외장 `kangaroo-g78-source-review/board-2024-g56`에 원본 캡처와 `math-content.log`, `browser-local.log`, `regression.log`를 보관한다.
- Pages 실행 `48948895378`에서 `612a8a85a`를 배포했다. 공개 파일 12개의 SHA-256이 일치했다. 실제 시험지와 미국 공식 답안표로 62단계·세 언어·유사문제 30개·결과 링크 90개, 다른 원본 PDF 거부, 320px 세로와 740×360 가로를 확인했다. 5·6학년 성적을 따로 기록했으며 기존 2024 Grade 7–8 전 문항 회귀, 채점·화면 검사 19건이 통과했다. 같은 외장 폴더의 `published-hashes.log`, `browser-live.log`, `retained-2024-g78.log`에 근거를 남겼다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=5&year=2024) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2024&form=5-6) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48948895378)
- 다음 2024 Grade 3–4의 원본 8쪽, 정답·배점 및 사우디 공식 상세 해설의 정답 24개가 일치한다. 사다리 여섯 개의 최단 경로, 개구리 동시 이동 네 가지, 벌집 여섯 칸과 쿠키를 가져가는 유일한 순서를 따로 계산했다. 외장 `board-2024-g34/source-review.private.md`와 `independent-source-check.log`에 전 문항 풀이 검산과 원본 캡처가 있다. 학생 화면 판서와 유사문제 제작이 남았다.

### 2026-12-12 · Math Kangaroo 2026 Grade 9–10 그림판서와 유사문제

- Grade 9·10의 2026년 채점 결과에서 원본 위 그림판서 30문항 62단계와 지필드 유사문제 30개를 연다. 한국어·영어·싱가포르 중국어로 풀이와 유사문제를 제공한다. 원본은 키프로스 주최 측 영어·그리스어 시험지 7쪽이다. A4 규격, 문항 순서, 미국 공식 답안표와 정답·배점을 대조했다. 4번 풀이 시작 전에 미국 채점 기준에 따라 2026년도 센다고 안내한다. 주최 측 상세 해설 전편과의 대조는 남아 있다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-9-10-_Greek.pdf) · [미국 주최 측 문항](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2026-MK-Sample-Questions.pdf#page=9) · [미국 주최 측 답안](https://mathkangaroo.org/mks/answer-keys/)
- 14번은 정육면체의 구멍을 세 층으로 나눠 칠하고, 16번은 교차점에서 두 다각형의 내각을 구분한다. 20번은 세 줄의 합이 최대인 실제 배치를 원본 격자에 쓰고, 24번은 두 바퀴의 자국이 이어지거나 겹치는 곳을 짚는다. 27번은 두 삼각형의 밑변과 높이를 분수로 비교한다. 유사문제 30개의 답은 별도로 검산했다.
- PDF·교수설계 스킬과 지필드 LEVEL UP 판서 제작 기술서를 적용했다. 실제 시험지와 미국 공식 답안표로 세 언어의 62단계, 유사문제 30개 채점, 결과 링크 90개, 다른 시험지 거부 및 320px·740×360 화면을 검수했다. Grade 9·10의 성적은 따로 기록한다. 외장 `kangaroo-g78-source-review/board-2026-g910`의 `math-content.log`, `browser-local.log`에 검수 결과를 보관한다.
- Pages 실행 `48947324009`에서 `812f21fb4`를 배포했다. 공개 파일 11개의 SHA-256이 일치했다. 공개 화면에서 실제 PDF로 62단계·세 언어·유사문제 30개·결과 링크 90개를 재검수했다. 320px 세로와 740×360 가로, Grade 9·10 별도 기록, 다른 PDF 거부를 확인했다. 기존 2025년 다섯 학년군의 원본 불러오기, 보딩 로드맵·학습계획 48건, 내 공부의 교과·경시 순서 변경 및 이어서 풀기 5건도 로컬에서 통과했다. 같은 경로의 `published-hashes.log`, `browser-live.log`, `retained-2025.log`, `roadmap-status-regression.log`, `mixed-study-check.log`, `mixed-study-resume.log`에 근거를 남겼다. [채점·인쇄](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=kangaroo&grade=9&year=2026) · [그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?year=2026&form=9-10) · [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48947324009)
- 2026 Grade 3–4의 16번은 미국 공식 답안표 E, 키프로스 공식 답안표 B다. Grade 11–12의 20번은 미국 C, 키프로스 A다. 두 문항의 미국판 원문·보기 직접 대조를 남겨 두었다. 두 학년군의 판서는 미국판 확인 뒤 연결하고, 이미 인쇄와 답안 대조를 마친 2024년의 나머지 네 학년군은 판서부터 작업할 수 있다. [키프로스 답안표](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf) · [미국 답안표](https://mathkangaroo.org/mks/answer-keys/)

### 2026-12-12 · Math Kangaroo 2026 Grade 5–6 그림판서와 유사문제

- Grade 5·6 채점 결과에서 2026년 기출 30문항의 원본 위 그림판서 63단계와 지필드 창작 유사문제 30개를 연다. 한국어·영어·싱가포르 중국어로 풀이와 연습을 제공한다. 키프로스 주최 측 영어·그리스어 시험지 8쪽의 A4 규격·문항 번호와 미국 주최 측 답안표의 30개 정답·배점을 확인했다. 주최 측 상세 해설 전편과의 대조는 남아 있다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-5-6-_Greek.pdf) · [미국 주최 측 답안](https://mathkangaroo.org/mks/answer-keys/)
- 4번은 배의 윗부분을 다섯 정사각형으로 나누고 아래는 방향을 바꿔 사다리꼴 세 개를 놓는다. 8번은 꽃잎을 건너 하나씩 두 무리로 묶고, 14번은 흰 면과 파란 면을 따라 띠의 접는 방향을 확인한다. 17번은 바람개비의 중심에서 네 방향의 공통 변, 29번은 행·열·영역 조건을 만족하는 다섯 위치를 원본에 표시한다. 창작 유사문제 30개의 정답을 따로 검산했다.
- 두 파일을 불러오면 판서는 원본과 해시가 일치하는 시험지만 사용하고, 채점기에서는 공식 답안표의 학년군을 적용한다. 실제 PDF로 63단계 세 언어, 740×360 가로의 원본 표시·설명과 320px 세로, 유사문제 채점, 결과 링크 90개와 Grade 5·6의 별도 성적을 검수했다. PDF·교수설계 스킬과 지필드 LEVEL UP 판서 제작 기술서를 적용했다. 외장 `kangaroo-g78-source-review/board-2026-g56`의 `math-content.log`, `browser-local.log`, 원본 그림 캡처에 근거를 보관한다.
- Pages 실행 `48945378496`에서 `af6dd619f`을 배포했다. 공개 파일 10개의 SHA-256을 대조했고, 실제 PDF로 세 언어·63단계·유사문제 30개·복습 링크 90개와 320px 및 740×360, 학년별 성적 분리를 다시 확인했다. 2025년 다섯 학년군의 원본 열기와 2026 Grade 7–8의 전 문항 흐름도 로컬에서 통과했다. 외장 `board-2026-g56/published-hashes.log`, `browser-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48945378496)
- 2026 Grade 9–10의 A4 7쪽, 30문항의 풀이 및 양쪽 공식 답안표를 확인했다. 4번은 키프로스판 문구에 기준 연도를 제외하는 것으로 읽히는 표현이 있고, 미국 주최 측 공개 문구는 2026년을 포함한 21세기 전체를 센다. Grade 9·10의 2026 인쇄 링크 옆에 세 언어로 2026년을 포함하라는 문구와 미국판 주최 측 링크를 넣었다. 320px에서 두 학년과 세 언어를 확인했고 실제 미국 답안표로 4번 E의 3점을 확인했다. 외장 `board-2026-g910`의 `first-sixteen-math.log`, `last-fourteen-math.log`, `print-note-local.log`, `board-notes.private.md`에 근거를 남겼다. Pages 실행 `48945830413`에서 `b47b832d8`을 배포하고 공개 파일 세 개의 SHA-256을 확인했다. 공개 화면에서 두 학년의 세 언어 안내, 320px 표시와 공식 정답표 4번 배점을 다시 검수했다. `print-note-hashes.log`와 `print-note-live.log`에 기록했다. Grade 9–10 판서와 유사문제는 이후 별도 배포에서 연결했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48945830413) · [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-9-10-_Greek.pdf) · [미국 주최 측 문항](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2026-MK-Sample-Questions.pdf#page=9)

### 2026-12-12 · Math Kangaroo 2026 Grade 7–8 그림판서와 유사문제

- 2026년 Grade 7·8 채점 결과에서 30문항의 그림판서 62단계와 지필드 창작 유사문제 30개를 연다. 왼쪽에서 문항을 고르고 같은 단계에서 원본 표시와 설명을 보며, 마지막 단계에 정답과 유사문제 버튼이 나타난다. 풀이와 연습은 한국어·영어·싱가포르 중국어를 제공한다.
- 판서는 키프로스 주최 측의 영어·그리스어 시험지 7쪽에 맞췄다. A4 규격, 번호 30개, 미국 답안표와 정답·배점의 일치를 확인했다. 3번 쌓기나무의 옆모습, 7번 퍼즐의 땅 연결, 9번 접는 선부터 잘린 곳까지의 거리, 19번 정육면체의 마주 보는 면을 그림에 표시한다. 11번은 최소 우회전 수와 실제 경로를 보여 주고, 26번은 각 면 중앙에서 빠지는 두 칸을 표시한다. 주최 측 상세 해설 전편 대조는 남아 있다. [키프로스 시험지](https://thalescyprus.com/wp-content/uploads/2026/04/MATHS-LEVEL-7-8-_Greek.pdf) · [키프로스 답안표](https://thalescyprus.com/wp-content/uploads/2026/04/KANGOUROU-MATHS-2025-2026_EN-GR-CORRECT-ANS-1.pdf) · [미국 주최 측 답안](https://mathkangaroo.org/mks/answer-keys/)
- PDF·교수설계 스킬과 지필드 LEVEL UP 그림판서 제작 기술서를 적용했다. 실제 시험지와 미국 공식 답안표로 전 문항의 62단계 표시·분수 표기·세 언어, 유사문제 30개 오답 및 정답, 결과 링크 90개, 다른 파일 거부, 320px 세로와 740×360 가로를 검수했다. Grade 7과 Grade 8 기록을 분리해 채점했고, 62단계 전체가 740×360에서 세 언어로 원본 표시와 함께 보였다. 정답은 최종 단계에 공개한다. 외장 `kangaroo-g78-source-review/board-2026`의 `math-content.log`, `browser-layout-local.log`와 캡처에서 확인할 수 있다.
- Pages 실행 `48943726319`에서 커밋 `a2d2fb324`을 배포했다. 공개 파일 8개의 SHA-256이 일치했다. 공개 주소에서 실제 시험지와 미국 공식 답안표로 62단계·세 언어·유사문제 30개·결과 링크 90개를 다시 확인했다. 740×360 가로에서 세 언어의 표시와 설명이 잘리지 않았고, 320px 세로와 Grade 7·8 별도 성적을 확인했다. 2024·2025 Grade 7–8 전체 판서의 로컬 회귀와 채점·결과 화면 단위·브라우저 검사 19건도 통과했다. 외장 `board-2026/published-hashes.log`, `board-2026/browser-live.log`, `board-2026/browser-2024-retained.log`, `board-2026/browser-2025-retained.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48943726319)
- 다음 2026년 Grade 5–6의 A4 8쪽과 30문항을 검산했다. 14번은 접는 선 다섯 개로 종이 띠의 면을 되살리고, 22번은 격자 꼭짓점으로 넓이 다섯 개를 비교했다. 29번은 그네를 놓을 수 있는 위치가 하나이고, 30번은 숫자열 안에서 세 위치를 확인했다. 외장 `kangaroo-g78-source-review/board-2026-g56`의 `first-twelve-math.log`, `last-eighteen-math.log`, `board-notes.private.md`에 기록했다. 이후 세 언어 판서와 유사문제를 연결했다.

### 2026-12-12 · Math Kangaroo 2024 인쇄형 시험지와 Grade 7–8 그림판서

- 키프로스 주최 측 2024년 Grade 3–12 다섯 학년군의 37쪽이 A4 규격이다. 144문항의 번호·정답·배점을 같은 학년군의 미국 공식 답안표와 모두 대조했다. 2024년 화면에서 미국 시험지 상품과 키프로스판 인쇄 PDF를 각각 연다. 자료에는 키프로스판임을 표시하고, U.S. 전국 성적 비교에는 기존과 같은 학년·회차 자료를 사용한다. [키프로스 주최 측 시험지·답안](https://thalescyprus.com/past-competitions/) · [2024 Grade 7–8 시험지](https://thalescyprus.com/wp-content/uploads/2024/04/LEVEL-7-8v2.pdf)
- Grade 7–8은 30문항과 원문 위 표시 60단계, 유사문제 30개를 한국어·영어·싱가포르 중국어로 제공한다. 13번은 공통 삼각형을 더해 넓이가 같음을 보이고, 20–22번의 가능한 경우는 전수 검사했다. 30번은 같은 너비의 다섯 띠에서 밝은 띠와 가운데 띠의 넓이 차로 전체를 구한다. 지문과 그림 판본을 고정하고 상세 해설 공개 범위 안에서 미국 자료를 참고했다. [미국 주최 측 해설 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2024-Solutions-Grades-7-8-19730/2024-Solutions-Grades-7-8-27507)
- 실제 시험지와 미국 답안 PDF로 전 문항·세 언어·90개 결과 링크와 쪽 링크, 다른 파일 거부, 320px·740×360 화면을 검수했다. PDF·교수설계 스킬을 적용했다. 외장 `kangaroo-g78-source-review`의 `independent-math-and-print.log`, `browser-2024-local-final.log`와 `browser-regression-final.log`에 근거를 보관한다.
- 2022년 Grade 7–8·11–12, 2023년 Grade 3–4·5–6·9–10·11–12, 2026년 Grade 5–6·7–8·9–10의 키프로스판 9개를 추가했다. 양쪽 공식 답안표에서 전 문항의 정답과 배점을 대조했다. 시험지 66쪽의 A4 규격과 264개 문항의 순서를 확인했다. 이 회차의 문항별 판서와 상세 풀이 검수는 남았다. 외장 `publisher-key-comparison.json`, `candidate-papers/source-intake.json`, `browser-print-14-local.log`에 근거를 기록했다.

- Pages 실행 `48941451553`에서 `593f6a473`을 배포했고, 실행 `48941693159`에서 9개 인쇄 링크를 더한 `ea74660c2`를 배포했다. 최종 공개 파일 7개의 SHA-256을 대조했다. 공개 화면에서 40개 연도·학년군 조합, PDF 인쇄 링크 14개와 세 언어, 2024년 Grade 7–8 판서 30문항·60단계·유사문제와 채점 결과 링크 90개를 재검수했다. 기존 2025 Grade 7–8 판서 65단계 회귀도 통과했다. 외장 `published-14-hashes.log`, `browser-print-14-live.log`, `browser-2024-live-final.log`, `browser-2025-retained-final.log`에 기록했다. [최종 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48941693159)
- 2026 Grade 7–8 판서 제작을 위해 키프로스 시험지의 26문항을 독립 검산했다. 11번의 우회전 최소 횟수, 26번의 바깥 면에 닿는 모서리 아닌 큐브 제거, 27번의 자기 지시 진술, 29번의 평행사변형 제외, 30번의 두 번 후보 지우기를 확인했다. 3·7·9·19번의 그림 풀이는 이어서 별도로 검수해 2026 Grade 7–8 판서와 유사문제에 반영했다. 외장 `candidate-papers/2026-g78-math.log`와 `2026-g78-last-five.log`에 근거가 있다.

### 2026-12-12 · SASMO 2025 Grade 6 외장 그림판서

- 브라질 운영처에서 영어·포르투갈어 기출 17쪽을 확보했다. 외장 `sasmo-grade6-source-review-20261212/sources-2024-2025-verified/2025 SASMO 판서 검수판 열기.command`에서 원본을 열어 A4로 인쇄하고 한국어·영어·싱가포르 중국어 판서와 지필드 유사문제를 연다. 25문항 판서 50단계와 유사문제 25개를 검산했다. 원본 PDF는 제공처 판본의 두 언어를 사용한다. [운영처 자료 목록](https://olimpiadasinternacionais.org/sasmo/) · [2025 Grade 6 시험지](https://drive.google.com/file/d/1PsRB263qRRgnjdwGfy6_4tPw6qwXlwPi/view)
- 2025년 19번은 명시된 조건을 만족하는 서로 다른 양의 정수 나이 조합이 세 개다. 가능한 합 32·48·56과 하나로 정하는 데 필요한 조건을 판서에서 설명한다. 10·18번의 규칙과 22번의 일정한 수심 감소 해석도 설명에 반영했다. 두 해의 공식 답안표를 확보한 뒤 본시험 채점을 연결한다. Think Academy 자료는 다운로드 버튼에서 로그인을 요구한다. [Think Academy 자료](https://www.thinkacademymy.com/)
- 2024년 15번은 기존 원고의 아래 오른쪽과 같은 도형이 브라질 판본 7쪽에 E로 인쇄된 것을 확인했다. 기존 검수판의 세 언어 판서에 E를 반영했다. PDF·Google Drive·교수설계 스킬을 사용했다. [2024 Grade 6 시험지](https://drive.google.com/file/d/1Fe8dx_ke79VjU-ZfPwhnxeYQaUkfORYR/view)
- 브라우저에서 2025년 25문항의 50단계 표시·답 공개 시점·세 언어·유사문제 오답과 정답, 17쪽의 A4 크기·원본 해시를 확인했다. 대표 9문항은 320px와 모바일 가로 740×360에서 캡처했다. 외장 `review-2025-browser.log` 및 `regression-2024/browser.log`에 근거를 보관한다. 시험지·판서 데이터와 실행기는 외장 검수에서 이용한다.

### 2026-12-12 · Pre-Algebra 과정 진단

- 미국 수학 과정 목록에서 Pre-Algebra 과정 진단을 연다. 문자와 식, 방정식과 부등식, 유리수의 사칙연산, 비와 비례 관계를 단원당 4문항씩 점검한다. 한국어·영어·싱가포르 중국어 문제와 풀이를 제공하며 오답·미응답에서 해당 워크북 차시와 연습을 연다. 교재에서 돌아오면 같은 응시 결과와 문항으로 이동한다. 유리수 연산과 비례 관계의 단원 모의고사도 목록에서 연다.
- 16문항의 모든 보기와 유일한 정답을 대입·정확한 분수 계산으로 검산했다. 320px에서 세 언어의 오답 링크 48개, 분수 표기, 결과 복귀와 미응답 처리를 확인했다. 미국 수학 다섯 과정 101문항의 교재 연결을 대조했고, 과정·세 언어 조합 15개를 포함한 회귀 검사 10건을 통과했다. 교수설계와 UX Writing 스킬을 사용했다. 외장 `prealgebra-course-check-20261212`에 검산과 브라우저 로그를 보관했다.
- Pages 실행 `48938277400`에서 `36dbd83f1`을 배포했다. 공개 파일 여섯 개가 커밋의 SHA-256과 일치한다. 실제 공개 주소에서 한국어·영어·싱가포르 중국어의 차시 링크 48개, 모바일 분수, 답안·결과 유지와 정확한 문항 복귀를 재검수했다. 외장 `prealgebra-course-check-20261212/published-hashes.log`, `browser-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48938277400)

### 2026-12-12 · AMC·AIME 세 언어 편집형 외장 검수판

- 외장 `source-approval-check/release-readiness-20261211/private-worksheet/경시 세 언어 검수판 열기.command`를 열면 보딩 채점 화면이 이 Mac에서 시작된다. 선택한 최근 60회차의 검수 원고가 자동으로 열리며 한·영·싱가포르 중국어, 쪽당 최대 2·3문항과 기존 인쇄 버튼을 쓴다. 검수 A4 링크는 해시가 일치한 PDF를 연다. 원고는 외장의 파일을 사용하며 공개 번역 목록은 게시 권한 확인을 기다린다.
- 편집형을 펼치면 모바일에서도 시험지·답안 탭을 쓸 수 있다. 번역 원고를 다시 불러오는 중에 시간이 진행 중이면 저장된 번역 언어로 복귀한다. 질문 도우미의 원문을 열면 등록한 해당 회차·문항의 언어를 그림과 함께 사용한다. 원문 창에는 해설이나 정답을 넣지 않는다.
- PDF 스킬을 적용했다. 390px 화면에서 60회차 1,340문항을 세 언어, 두 배치로 열어 360개 표시의 번호·배치와 인쇄 PDF 해시를 확인했다. 2023 AMC 8 회차 전환, 중국어 타이머·답안 복원, 채점과 7번 질문 도우미의 세 언어를 실제 외장 원고로 확인했다. 이 흐름에서 외부 요청은 없었다. 검수 로그는 외장 `private-worksheet/audit-all-final.log`, `review-flow.log`에 있다. 회귀 검사 14개 단위, 10개 브라우저 검사가 통과했다.
- Pages 실행 `48937618648`에서 `3b2c66410`의 공용 화면을 배포했다. 공개 파일 네 개가 커밋과 SHA-256이 일치했다. 공개 시험지에서 번역 카탈로그가 비어 있고, 브라우저에 넣은 창작 검수 예제로 중국어 문항·모바일 답안·타이머가 복원되는 것을 확인했다. 공식 영어 시험지·타이머 회귀 2건도 통과했다. 외장 `private-worksheet/published-hashes.log`, `public-browser.log`, `review-flow-stable.log`에 근거가 있다. 이 Mac의 비공개 검수판은 18783번으로 실행 중이다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48937618648)

### 2026-12-12 · Math Kangaroo 2025 Grade 10 전국 성적 비교

- 2025년 Grade 10의 공식 전국표와 지역별 표 49개의 전국 순위·백분위 열을 대조했다. 92개 점수의 전국 순위가 모두 일치한다. 91개 점수는 백분위도 일치한다. 96점의 전국 순위는 17위이며, 전국 PDF와 지역별 표에 실린 백분위는 77.4와 83.2로 갈린다. 96점에는 순위와 공식 표의 불일치 안내를 표시한다. 괌 링크에서는 2025년 표를 확인하지 못했다. [전국표](https://mathkangaroo.org/mks/wp-content/uploads/2025/05/2025_Grade-10_National-Ranking.pdf) · [일리노이 표](https://mathkangaroo.org/mks/national-and-state-winners/il-state-ranking/) · [매사추세츠 표](https://mathkangaroo.org/mks/national-and-state-winners/ma-state-ranking/) · [버지니아 표](https://mathkangaroo.org/mks/national-and-state-winners/va-state-ranking/)
- 공식 2025 시험 답안 PDF로 96점을 채점해 320px에서 한·영·싱가포르 중국어로 확인했다. 표 전체 92개 점수와 미등재 29개 점수, 70점의 백분위 51.9, 같은 점수의 다른 학년·회차 비교를 검수했다. 단위 15건과 브라우저 회귀 3건을 통과했다. PDF·데이터 검수 스킬을 사용했다. 외장 `official-catalogues-20261212/grade10-2025-crosscheck`에 출처 대조와 브라우저 검수 로그가 있다.
- Pages 실행 `48936503442`에서 `f1e032870`을 배포했다. 공개 파일 세 개가 커밋과 SHA-256이 일치한다. 실제 공개 주소에서 공식 답안 PDF 채점과 92개 점수 대조, 29개 미등재 점수, 320px 세 언어, 다른 학년과 연도의 비교를 다시 확인했다. 2024–2026 세 해의 Grade 3–12 전체 조회 3,486건을 공식 자료와도 대조했다. 공개 검사와 전체 조회 로그는 같은 외장 폴더에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48936503442)
- MAA 공개 성적표 학년도 선택은 2025–26까지다. 2026년 가을 AMC 10·12 A/B 네 회차의 점수별 인원 근거는 여전히 미확보다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-12 · Math Kangaroo 2026 전국 순위 비교

- 2026년 Grade 3–12 채점 결과에 공식 전국 수상자 표의 같은 학년·점수에 해당하는 1–20위 200개를 연결했다. 표에 점수가 없으면 비교할 점수가 없다고 표시한다. 2026 공식 통계에서는 전국 점수별 인원표가 확인되지 않아 백분위가 제공되지 않는다. [공식 전국 순위](https://mathkangaroo.org/mks/national-and-state-winners/) · [공식 통계](https://mathkangaroo.org/mks/about-math-kangaroo/statistics/)
- Chrome에서 공식 점수·순위 200개와 표에 없는 학년·점수 조합 962개를 대조했다. 실제 2026 답안 PDF 채점, 수동 채점 미완료, 같은 105점의 Grade 7·11 비교, 320px의 한·영·싱가포르 중국어 전환, 2025년 백분위 표시를 확인했다. 단위 검사 15건과 경시 브라우저 회귀 3건이 통과했다. 외장 `2026-statistics-audit/browser-ranks-local.log`에 근거가 있다.
- Pages 실행 `48935889269`에서 `47bb0c0c0`을 배포했다. 공개 파일 세 개의 SHA-256과 실제 주소에서 같은 채점 검수를 확인했다. 외장 `2026-statistics-audit`의 `published-ranks-hashes.log`, `browser-ranks-live.log`에 로그를 저장했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48935889269)

### 현재 남은 작업

- **AMC·AIME** 최근 60회차 1,340문항의 판서·유사문제·개념 연결과 외장 세 언어 A4 검수는 완료했다. 번역 시험지의 공개 등록 권한, 영어 원책자 4회차 11문항 직접 대조, 점수별·구간별 인원 9회차 보완이 남았다.
- **미국 교과** 다섯 과정 109차시·218문항은 공개 상태다. Grade 7 유리수 공개 모의고사와 정식 진단 잠금 관련 회귀 검사 57건을 다시 통과했다. 정식 진단 18문항은 독립 교사 2인 승인, 실제 스크린리더 사용자 검수, 인증 환경의 응시·채점 및 학생 파일럿이 남았다. 외장 `2026-statistics-audit/grade7-status-regression.log`에 근거가 있다.
- **SASMO** 2020·2023 Grade 6 보호 기출은 채점 및 문항별 복습을 제공한다. 2019 보강판과 2021·2022는 검수에 쓴 판본과 게시 조건 확인이 남았다. 2024~2026년 Grade 6는 외장 검수판에서 각각 25문항 판서·유사문제를 연다. 세 회차의 같은 판본 공식 답안표 대조와 게시 조건 확인이 남았다. [SIMCC 2024 공식 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2024/)
- **Math Kangaroo** 2019–2026년의 40개 연도·학년군 조합 모두 원본 A4 인쇄 링크, 공식 답안표 채점, 기출 판서·유사문제를 연다. 1,152문항의 판서와 연습은 한국어·영어·싱가포르 중국어로 전환된다. 5–12학년군 313문항은 성적표와 판서에서 지필드 교재로 이어진다. 나머지 공식 상세 해설의 대조가 남았다. 미국의 2026년은 주최 측 수상자 표에 실린 점수의 순위를 제공하며 점수 분포는 아직 확인되지 않는다. 2025 Grade 10의 96점 백분위는 주별 공식 표와 대조한 값 83.2를 보여 준다. [미국 공식 통계](https://mathkangaroo.org/mks/about-math-kangaroo/statistics/) · [미국 전국 수상자 표](https://mathkangaroo.org/mks/national-and-state-winners/)

### 2026-12-12 · Math Kangaroo 2025 Grade 11–12 그림판서와 유사문제

- Grade 11·12의 공식 기출 채점 결과에 한국어·영어·싱가포르 중국어 그림판서 30문항 64단계와 지필드 창작 유사문제 30개를 연결했다. Grade 3–4부터 11–12까지 2025년 다섯 학년군에 같은 흐름을 제공한다. 시험지는 주최 측 PDF를 열어 인쇄하고, 판서는 그 PDF의 해시를 브라우저에서 대조한 뒤 원본 위에 표시한다. [공식 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades1112printCorr012725.pdf)
- 13번은 학교 사이 경계를 따라 세 번의 대칭이동을 보여 준다. 29번은 격자를 여섯 직사각형으로 덮어 20과 25가 두 번 세어지는 위치를 표시했다. 공개 요약의 29번에는 양수 45가 적혀 있어 실제 시험지와 공식 답안표에 맞춰 −45로 검산했다. 30번은 대응 변 벡터로 넓이 차가 같아지는 이유를 보여 준다. 구매 뒤 열리는 상세 풀이와 단계별 대조는 남았다. [공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [공개 풀이 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2025-Solutions-Grades-11-12-23085/2025Grades1112SolutionsAGO020325VK-32388)
- 지필드 LEVEL UP 판서 기준과 PDF·교수설계 스킬을 적용했다. 로컬 Chrome에서 전 문항과 단계, 세 언어, 창작 유사문제 30개 채점, 문항별 링크 90개, 다른 파일 거부를 확인했다. 320px·740×360·1280px에서 대표 13문항의 모든 단계와 Grade 12 채점 결과에서 판서 열기를 검수했다. Grade 11의 120점과 Grade 12의 12점이 따로 저장되고 영역별 합계만 기록되는 것도 확인했다. 회귀 검사 29건이 통과했다. 외장 `kangaroo-official-keys-20261212/kangaroo-2025-g1112-board`에 해시, 수학 검산, 브라우저 로그와 화면 캡처를 보관했다.
- Pages 실행 `48935245279`에서 `dd76feb80`을 배포했다. 공개 파일 다섯 개의 SHA-256을 대조했다. 공개 주소에서 실제 시험지와 답안표로 전 문항·64단계, 세 언어, 창작 유사문제 30개, 결과 링크 90개, 세 화면 크기와 Grade 11·12의 별도 기록을 다시 확인했다. 기존 네 학년군은 실제 시험지를 동시 로드해 해당 회차 판서가 열리는 것도 확인했다. `published-g1112-hashes.log`와 `full-live.log`, `layout-live.log`, `grades-live.log`, `retained-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48935245279)
- 2026년 Grade 3–12의 주최 측 수상자 표에서 학년별 1–20위에 해당하는 점수·순위 200행을 확보했다. 동점 중복을 제거하고 개인 정보 없이 외장 `2026-statistics-audit/official-2026-rank-only.json`에 저장했다. 공식 통계의 점수별 분포 부분에서는 제목만 확인했다. 확인한 전국 순위를 진단에 연결하고 별도 백분위 자료와 2025년 외 회차의 인쇄 원고를 확보하는 작업이 남았다. [2026 전국 순위](https://mathkangaroo.org/mks/national-and-state-winners/) · [2026 공식 통계](https://mathkangaroo.org/mks/about-math-kangaroo/statistics/)

### 2026-12-12 · Math Kangaroo 2025 Grade 9–10 그림판서와 유사문제

- Grade 9·10의 공식 기출 결과에 한국어·영어·싱가포르 중국어 그림판서 30문항 65단계와 지필드 창작 유사문제 30개를 연결했다. 주최 측 PDF를 직접 열어 인쇄할 수 있고, 판서는 브라우저에서 해시가 일치하는 시험지 위에 표시한다. [공식 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades910printCorr012725.pdf)
- 16번은 연속수가 갈 수 있는 곳이 하나뿐인 칸에서 출발해 실제 배치를 확인한다. 18번은 합동 직사각형의 대각선과 닮은 삼각형, 27번은 꼭짓점 합 네 가지의 실제 배치, 30번은 위와 아래 행에 채운 칸 수의 표로 풀이한다. 12·29번은 공개 요약과 문제 내용이 달라 원본과 공식 인쇄 답안표를 기준으로 검산했다. 구매 뒤 열리는 주최 측 상세 풀이 대조는 별도로 남았다. [공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [공개 풀이 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2025-Solutions-Grades-9-10-23084/2025solutions910edAOG020325VK-32387)
- 지필드 LEVEL UP 판서 기준과 PDF·교수설계 스킬을 적용했다. 판서 초기화 전에 시험지 목록·연습·판서 모듈이 로드되도록 묶었다. 로컬 Chrome에서 실제 원본으로 전 문항, 세 언어 전환, 창작 유사문제 30개 채점, 결과 링크 90개, 다른 파일 거부를 확인했다. 320px·740×360·1280px에서 대표 12문항의 전체 단계와 Grade 10 결과에서 판서 열기를 검수했다. 740×360에서 27번 배치표를 두 행으로 줄이고 30번의 경우의 수 계산표를 두 단계로 나눴다. 공식 키로 Grade 9의 120점과 Grade 10의 12점을 별도로 저장했고, 회귀 검사 29건을 통과했다. 외장 `kangaroo-official-keys-20261212/kangaroo-2025-g910-board`에 원본 해시, 수학 검산, 브라우저 로그와 화면 캡처를 보관했다.
- Pages 실행 `48933962611`에서 `c6bf3c32f`를 배포했다. 공개 파일 5개의 SHA-256을 대조하고, 실제 원본과 답안표로 30문항·65단계, 세 언어, 유사문제 30개, 결과 링크 90개, 3개 화면 크기와 Grade 9·10의 별도 기록을 다시 확인했다. 기존 Grade 3–4·5–6·7–8에서 실제 원본과 선택 문항 판서를 동시에 여는 검사도 통과했다. 외장 `published-g910-hashes.log`, `full-live.log`, `layout-live.log`, `grades-live.log`, `retained-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48933962611)
- 다음 Grade 11–12는 원본 4쪽과 공식 인쇄 답안 30개를 대조해 검산 원고를 작성했다. 29번에서 20·25만 두 겹이 되는 여섯 직사각형의 배치를 확인했고, 30번은 대각선으로 나뉜 삼각형의 넓이 차가 대응 변 벡터로 결정됨을 정리했다. 외장 `kangaroo-2025-g1112-board/review-notes.private.md`와 `independent-round-math.log`가 근거다. Grade 11–12 그림판서와 유사문제 연결이 남았다.

### 2026-12-12 · Math Kangaroo 2025 Grade 3–4 그림판서와 유사문제

- Grade 3과 4의 2025 기출 채점 결과에서 24문항의 그림판서 48단계와 지필드 창작 유사문제 24개를 연다. 한국어·영어·싱가포르 중국어를 바꿔도 문항과 단계가 유지된다. 원본 PDF는 직접 열어 인쇄할 수 있고, 판서는 브라우저에서 해시를 확인한 원본 위에 표시한다. [공식 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades34printCorr012725.pdf)
- 공식 인쇄 답안 24개를 대조했다. 12번은 두 체스판 빈칸의 회전과 색을, 14번은 네 자름선 양쪽의 토마토 수를, 16번은 6×6 조각의 실제 배치를 검산했다. 19번은 위에서 보이는 16칸의 색을 층별로 계산해 선택지와 맞췄다. 2번의 공개 요약에는 결과를 5202로 읽는 설명이 있어 시험지의 연산식으로 검산한 9를 사용했다. 구매 뒤 열리는 주최 측 상세 풀이의 단계별 대조는 남았다. [공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [공개 풀이 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2025-Solutions-Grades-3-4-23081/2025Solutions34edAOG012225-32384)
- 지필드 LEVEL UP 판서 기준과 PDF·교수설계 스킬을 적용했다. 로컬 Chrome에서 48단계와 표시를 세 언어로 확인했고, 유사문제의 오답·정답 24쌍과 결과 링크 72경로를 검수했다. 320px·740×360·1280px의 대표 10문항과 Grade 4 성적표에서 판서를 여는 흐름도 확인했다. 공식 답안 PDF로 Grade 3의 96점, Grade 4의 12점과 학년별 개념 기록, 시험지·답안표 혼용 거부를 확인했다. 단위 회귀 25건과 경시 화면 회귀 3건이 통과했다. 외장 `kangaroo-official-keys-20261212/kangaroo-2025-g34-board`에 검수 기록과 캡처가 있다.
- Pages 실행 `48932614650`에서 `de8e26bea`를 배포했다. 공개 파일 다섯 개의 SHA-256을 커밋과 대조했다. 공개 주소에서 실제 원본과 정답표를 사용해 24문항·48단계, 세 언어, 유사문제 24개, 결과 링크 72경로, 3개 화면 크기, Grade 3·4의 별도 성적을 다시 확인했다. `published-g34-hashes.log`, `board-g34-browser-live.log`, `board-g34-layout-live.log`, `both-grades-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48932614650)
- 2025 Grade 9–10 및 11–12 원본은 네 쪽씩 있으며 각 원본의 해시와 공식 정답표 30개씩을 확인했다. Grade 9–10은 30문항의 검산 원고를 작성했고 16번 연속수 배치, 24번 배수, 27번 꼭짓점의 합 등은 별도로 전수 계산했다. 외장 `kangaroo-2025-g910-board/review-notes.private.md` 및 `independent-round-math.log`가 근거다. 이 두 학년군의 그림판서·유사문제와 다른 연도별 복습 확대가 남았다.

### 2026-12-12 · Math Kangaroo 2025 Grade 7–8 기출과 학년군별 원본

- 주최 측 공개 미디어에서 2025 미국 개인전 여섯 학년군의 영어 원본을 찾았다. 각 PDF의 시행일·학년 표제·쪽수와 SHA-256을 외장 `kangaroo-official-keys-20261212/kangaroo-2025-g78-board/publisher-exams-2025-intake.json`에 기록했다. 보딩 수학의 Grade 3–4·5–6·7–8·9–10·11–12에서는 시험지 버튼이 공식 PDF를 직접 연다. Grade 1–2는 자료 확인 기록에 있다. [공식 시험지 목록](https://mathkangaroo.org/mks/practice/pdf-exams/) · [공식 Grade 7–8 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades78print.pdf)
- Grade 7–8의 원본 30문항에서 한국어·영어·싱가포르 중국어 그림판서 65단계와 창작 유사문제 30개를 제공한다. 교육 과정에 맞춰 11번은 격자의 각 칸 위에 도착 경로 수, 14번은 수직 방향을 기준으로 두 각, 17번은 세 기호가 이어질 때 강제되는 다음 칸을 표시한다. 24번은 색칠한 사각형 밖 삼각형 세 개를 빼고, 29번은 공유한 변을 지나며 정팔면체에서 마주 보는 꼭짓점의 색을 옮긴다. 30번은 한 상자만 열고 금색을 정하는 네 경우를 보인다.
- 공식 인쇄 답안표를 기준으로 원본 문항·선지와 정답 30개를 대조했다. 17번 배치를 전수 확인했고, 28번의 새 27마리와 29번의 연한 회색을 각각 줄별 경우와 전개도의 공유 변으로 검산했다. 주최 측 공개 해설 요약에는 실제 원고와 다른 문항이 있어 요약을 그림판서의 근거로 사용하지 않았다. 구매 뒤 열리는 상세 해설의 대조가 남았다. [공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [공개 해설 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2025-Solutions-Grades-7-8-23083/2025Solutions78edAOG041425-32386)
- PDF·교수설계 스킬과 지필드 판서 기술서를 적용했다. Grade 7과 8 채점 결과에 같은 시험지를 연결하고, Grade 5–6 PDF나 답안표를 올리면 판서에서 거부하는 것을 확인했다. 시험지·정답표는 외장에 보관하고 판서는 브라우저에서 불러온 원본 위에 그린다. 외장 `board-g78-browser-verified.log`, `board-g78-layout-verified.log`, `independent-math.log`에 검수 근거가 있다.
- Pages 실행 `48930962248`에서 `3ffe4acae`를 배포했다. 공개 파일 8개의 SHA-256이 일치했다. 공개 7–8학년 원본에서 세 언어의 30문항·65단계, 30개 유사문제 채점, 결과 링크 90경로와 파일 혼용 거부를 확인했다. 공개 320px·740×360·1280px에서 대표 여섯 문항과 Grade 8 점수표에서 여는 29번 판서를 검사했다. Grade 5–6의 67단계와 30개 유사문제도 로컬에서 다시 확인했다. 단위 검사 25건과 경시 집중 회귀 3건이 통과했다. 전체 회귀 실행은 경시 결과 59건 통과를 기록한 뒤 테스트 종료가 지연되어 중단했다. 외장 `published-g78-hashes.log`, `board-g78-browser-live.log`, `board-g78-layout-live.log`, `grade56-browser-verified.log`, `contest-unit-verified.log`, `score-regression-2025.log`가 근거다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48930962248)
- 다음 Grade 3–4 원본 24문항을 쪽별로 읽어 인쇄 답안표와 대조했다. 체스판의 회전·색 조건, 직사각형 조각의 6×6 배치, 무당벌레 사진 집계, 과일과 저울의 답을 별도로 검산했다. 외장 `kangaroo-2025-g34-board/review-notes.private.md`와 `independent-next-round.log`를 이어서 쓴다.

### 2026-12-12 · Math Kangaroo 2025 Grade 5–6 기출 그림판서

- 2025 Grade 5–6 채점 결과에서 문항별 그림판서를 바로 연다. 원본 파일을 브라우저에 불러오면 왼쪽에서 문항을 고르고, 다음·이전 단계마다 원본 위 표시와 설명을 함께 볼 수 있다. 한국어·영어·싱가포르 중국어 30문항 67단계와 지필드 유사문제 30개를 제공한다. 원본을 열어 인쇄하는 링크를 유지하고, 브라우저에서 SHA-256을 대조한 원본만 판서에 사용한다. 시험지·답안표 파일은 외장에 보관한다. [공식 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades56corrected031725-1.pdf)
- 14번은 네 개의 들어가는 배치와 D의 양끝 조건을 확인했다. 15번은 PDF 눈금을 확대해 각 선수 시간을 초 단위로 다시 계산했다. 25번은 45° 꼭짓점을 채우는 조각의 넓이 상한을 사용해 최소 13개를 구하고, 그림에서 13개로 실제 덮는 방법을 표시했다. 28번은 바닥의 세 조각과 두 돌출 칸을 대응시켰다. 분수는 MathML로 표시한다.
- 공식 인쇄 정답표와 주최 측 공개 해설 요약을 대조했다. 요약에서 21번만 다르다. 원래 바나나 9개와 배 6개로 마지막 사과 15개를 모두 만들어야 하므로 원래 사과에서 온 바나나는 7개다. 판서는 인쇄 정답표 E와 독립 검산을 따른다. 구매 뒤 열리는 공식 상세 해설은 대조가 남았다. [공식 답안표](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [주최 측 해설 요약](https://mathkangaroo.oasis-lms.com/AssetListing/2025-Solutions-Grades-5-6-23082/2025Solutions56edAOG01082-32385)
- PDF·교수설계 스킬과 지필드 LEVEL UP 판서 기술서를 적용했다. 외장 `kangaroo-official-keys-20261212/kangaroo-2025-g56-board`에 전체 문항의 세 언어 표시·유사문제 채점, 잘못된 파일 거부, 결과 링크 90경로, 320px 세로·740×360 가로·1280px 검수 기록과 21번 출처 대조가 있다. 다음 학년군 후보인 2025 Grade 7–8 시험지는 무료 강좌로 표시되며 원고는 등록 화면 뒤에 있다. [2025 Grade 7–8 시험지](https://mathkangaroo.oasis-lms.com/Listing/2025-Questions-Grades-7-8-23078)
- Pages 실행 `48929210010`에서 `6f591d929`를 배포했다. 공개 파일 7개의 SHA-256이 커밋과 일치했다. 실제 공개 주소에서 시험지 PDF를 읽어 30문항·67단계와 세 언어, 유사문제 30개 채점과 결과 링크 90경로를 다시 확인했다. 세 화면 크기와 세 언어에서 계시·조각 맞추기·쌓기나무를 검수했고, 실제 결과의 25번 링크가 해당 언어로 열리며 채점 탭이 유지되는지 확인했다. `published-hashes.log`, `browser-2025-live.log`, `layout-live-verified.log`에 기록했다. 외장 작업본의 일부 Git 객체를 불러오지 않아 전체 Git 이력 감사는 완료되지 않았다. 이 커밋 및 공개 파일의 범위는 별도로 대조했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48929210010) · [공개 그림판서](https://lete-on.gfieldacademy.net/boarding-school-math/kangaroo-worked-paper.html?number=1&locale=ko)

### 2026-12-12 · 보딩 수학 잔여 작업과 SASMO 2024 Grade 6 검수판

- **AMC·AIME.** 최근 60회차 1,340문항의 세 언어 판서·유사문제와 개념 교재 연결을 마쳤다. 세 언어 편집형 A4는 외장에서 검수했고, 번역 시험지 공개 등록은 MAA의 번역·게시 허가를 기다린다. 영어 원책자 직접 대조는 2019 AMC 12 B, 2020 AMC 12 A, 2021년 봄 AMC 10 B·12 B의 11문항이 남았다. 점수별 또는 구간별 인원 자료는 51/60회차에 있다. 미확보 9회차는 2019 AMC 10 A, 2026 AMC 10·12 A/B, 2019 AIME II, 2020 AOIME, 2022 AIME I·II다. 현재 Git의 회차별 자료표에서 60회차와 인원 자료 집계를 확인했다.
- **미국 교과.** Pre-Algebra, Algebra 1, Geometry, Algebra 2, Precalculus 교재는 109차시와 218개 연습을 세 언어로 제공한다. 공개 Grade 7 유리수 모의고사는 열 수 있다. 정식 18문항은 독립 교사 2인의 검토·승인, 실제 스크린리더 사용자 검수, 인증 응시·채점과 학생 파일럿이 남았다.
- **SASMO.** 외장 `sasmo-2024-intake/2024 SASMO 판서 검수판 열기.command`에서 Grade 6 원본 15쪽을 A4로 열고 인쇄할 수 있다. 25문항의 원본 위 표시 54단계와 지필드 유사문제 25개를 한국어·영어·싱가포르 중국어로 검수했다. 15번은 사본에 보기 문자가 보이지 않아 회전 후 일치하는 그림의 위치를 안내한다. 2024년 공식 정답표를 확보한 뒤 25문항을 다시 대조하고 채점 연결을 검토한다. 2019·2021·2022 외장 검수판의 25문항과 채점도 공용 실행기를 바꾼 뒤 다시 확인했다. 근거는 `check-study-2024-25.log`와 회차별 `shared-launcher-regression-2024.log`에 있다. 2019 보강판과 2021·2022의 학생용 공개 전에는 사용할 판본과 게시 조건을 확인한다. 2025 Grade 6 공식 과정은 연결돼 있고 원고와 정답 확인이 남았다. [SIMCC 2024 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2024/) · [운영처 시험지·해설 안내](https://order.smo-testing.com/product/sasmo-2024-grade-6/)
- **Math Kangaroo.** 2019–2026년 공식 답안 PDF 채점 40개 조합과 전국 점수표 19종을 확인했다. 2025년 Grade 5–6의 30문항은 개념·풀이 실마리·세 언어 유사문제까지 연결했다. 원본 위 단계별 판서와 공식 상세 해설 대조, 다른 연도·학년군의 문항별 복습 확대가 남았다.

### 2026-12-12 · SASMO 2021 Grade 6 전 문항 검수

- 외장 `sasmo-2021-intake`의 `2021 SASMO 검수판 열기.command`에서 25문항 모두 한국어·영어·싱가포르 중국어 판서와 유사문제를 연다. 판서 56단계를 원본 PDF에 맞춰 확인했고, 유사문제 25개에 오답을 넣고 다시 풀어 채점했다. 85점 만점, 전부 미응답 15점, 객관식 전부 오답 0점, 최초 응시 기록 보존, 3·6·13·17·20번 영역 진단 제외, 외부 HTTP 요청 없음을 검수했다. `check-2021-preview-25-final.log`와 320px·740px 캡처에 기록했다. 2021·2022 시험지와 채점팩은 게시 조건 확인 전까지 외장 검수에 사용한다.
- 8번은 겹분수의 바깥과 안쪽에서 가능한 값을 비교하고, 10번은 수입을 558달러로 만드는 조합이 없음을 증명한다. 19번은 각 수의 홀수 부분으로 나누어 임의로 고른 경우까지 증명한다. 마지막 문항들은 원본의 각·성냥개비·막대그래프를 차례로 표시한다. 2021 시험지 15쪽의 A4 규격도 확인했다.
- 판서의 현재 계산만 표시할 수 있도록 공용 화면을 바꿨다. 8번의 마지막 분수와 합이 휴대폰 가로 740×360에서 원본과 한 화면에 들어온다. 공용 회귀 18건 통과, 별도 등록 2019 보호 자료 필요 6건 미실행이다. 별도 외장 검수판에서 2019년 25문항 56단계와 2022년 25문항 54단계를 다시 확인했다. 외장 `board-current-step-regression.log`, `board-current-step-2019-regression.log`, `board-current-step-2022-regression.log`에 근거가 있다. `7ccabd50f`의 Pages 배포가 성공했다. 공개 파일 두 개의 SHA-256 일치와 쪽 전환·현재 계산 표시·320px 화면 검사 2건을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48925565674)
- 2024년 6학년 기존 시험지에서 25개 답 후보를 독립 계산했다. 15번은 아래쪽 보기 문자가 보이지 않아 위치와 회전 일치만 기록했다. 12번 중국어의 문자 누락과 5·8·18·25번 규칙 해석도 표시했다. `sasmo-2024-intake/source-audit-25-working.private.json`은 정답표 대조용이다. 채점 등록은 공식 답안 확보 후 진행한다.

### 2026-12-12 · SASMO 2022 전 문항과 2021 Grade 6 검수판

- 외장 `sasmo-2022-intake`의 교사용 검수판에 16~25번을 추가했다. 25문항의 한국어·영어·싱가포르 중국어 판서 54단계와 지필드 유사문제 25개를 실제 시험지에서 검수했다. 만점 85점, 빈 답안 15점, 객관식 전부 오답 0점, 최초 응시 기록, 다섯 문항의 원본 쪽 이동과 외부 HTTP 요청 없음도 확인했다. 마지막 묶음은 가로·세로 밑변으로 나누어 삼각형 세기, 막대 높이에서 일요일 판매량 구하기, 곱셈에서 올림 확인하기, 순서쌍을 중복 없이 잇기를 그림과 표로 설명한다. `check-2022-preview-25-final.log` 및 320px·740px 캡처에 기록했다.
- 외장 `sasmo-2021-intake`에서 2021년 6학년 시험지 15쪽, 답안표 2쪽, 해설 7쪽을 대조했다. 25문항을 독립 검산했다. 3번은 쌓기나무의 24개 회전으로 시험지 보기를 구별했고, 13번은 정확한 분수 계산값을 시험지 보기와 대조했다. 두 문항은 시험지·답안표와 해설 끝의 보기 문자가 다르다. 19번은 각 수를 2로 계속 나누어 남는 홀수로 묶어, 가능한 모든 선택에 대해 답을 증명했다. PDFKit, Apple Vision과 교수설계 스킬을 사용했다. [2021년 자료 목록](https://www.k12mathcontests.com/download/sasmo/2021/primary6)
- `2021 SASMO 검수판 열기.command`에서 원본과 검증팩이 자동 연결된다. 채점 25문항, 한·영·싱가포르 중국어 1~6번 판서 12단계와 지필드 유사문제 6개를 검수했다. 3·6·13·17·20번은 점수에 포함하고 영역 관찰에서 제외했다. 외장 `source-audit-25.private.json`, `check-2021-preview-final.log`와 320px·740px 캡처에 근거가 있다. 공용 실행기를 수정한 뒤 2019년 25문항·56단계, 2022년 25문항·54단계도 다시 확인했다. 7~25번 판서·유사문제와 두 회차의 공개 판본 및 게시 조건 확인이 남았다. 원본과 채점팩은 외장에 보관한다.
- 2024년 6학년 보관소 PDF와 기존 외장 시험지는 SHA-256이 일치했다. 보관소는 시험지만 제공하며 SIMCC에서는 과정 등록 후 해당 학년 퀴즈를 연다. 대조할 수 있는 답안은 확보하지 못했다. 외장 `2024-source-check.private.json`에 기록하고 이번에 내려받은 동일 사본과 임시 Swift 모듈 캐시 약 295MB를 정리했다. [2024년 보관 자료](https://www.k12mathcontests.com/download/sasmo/2024/primary6) · [SIMCC 2024년 과정](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2024/)

### 2026-12-12 · SASMO 2022 Grade 6 검수판과 여러 쪽 판서

- 외장 `sasmo-grade6-source-review-20261212/sasmo-2022-intake`에서 8쪽 시험지와 2쪽 답안을 대조했다. 25문항을 독립 풀이로 검산했다. 기존 채점 화면에서 만점 85점, 전부 미응답 15점, 객관식 전부 오답 0점을 확인했다. 출제 규칙과 두 주사위의 구별에 관한 해석이 필요한 4·24번은 점수에 반영하되 영역 진단에서는 제외했다.
- `2022 SASMO 검수판 열기.command`에서 1~15번의 한국어·영어·싱가포르 중국어 판서 30단계와 지필드 유사문제 15개를 확인했다. 지문이 이어지는 다섯 문항의 원본 쪽 이동, 최초 응시 기록 유지와 외부 HTTP 요청 없음도 검수했다. `source-audit-25.private.json`과 `check-2022-preview-15.log`에 기록했다. 16~25번 판서와 유사문제, 주최 측 판본 및 공개 조건 확인이 남았다. 원본과 채점팩은 외장 비공개 검수에서만 사용한다.
- 판서 단계가 원본 시험지의 다른 쪽을 표시할 수 있도록 공용 화면을 수정했다. 로컬 회귀 18건 통과, 기존 등록 2019 보호 자료에 의존하는 6건 미실행이다. 별도 2019년 로컬 검수판의 25문항은 다시 확인했다. `31779ca82` 배포 파일 두 개의 SHA-256이 일치했고 공개 회귀 2건이 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48922643159)

### 2026-12-12 · SASMO 2019 Grade 6 전 문항 로컬 검수판

- 16~25번 판서를 추가했다. 전체 25문항에 한국어·영어·싱가포르 중국어 풀이 56단계와 독립 검산한 유사문제 25개가 있다. 19번은 공식 해설이 사용한 달력 규칙임을 표시하고, 21번은 양의 정수 해석과 0을 허용할 때의 최솟값을 함께 보여 준다. 24번은 올림 조건으로 자릿수를 직접 확인했다.
- 외장 `sasmo-grade6-source-review-20261212/sasmo-2019-verified`의 `2019 SASMO 검수판 열기.command`로 교사용 로컬 화면을 연다. 원본과 재작성 채점팩의 해시가 맞을 때만 자동 연결된다. 이 컴퓨터에서 채점·판서·같은 세션 학습계획으로 이동한다. 검수판은 시작할 때마다 새 로컬 주소를 사용한다. 공개 사이트는 기존 등록 팩 검증을 유지한다.
- 실제 원본에서 70점 채점, 25개 원본·공식 해설 링크, 9·15·19·21번 영역 진단 제외, 모든 판서 표시의 범위, 세 언어, 정답·오답 입력과 동치분수, 학습계획 복귀까지 확인했다. 320px 세로·740px 가로 캡처와 `private-preview-25-final.log`를 외장에 보관했다. 검수 실행 중 외부 HTTP 요청은 없었다.
- 2022 Grade 6 재게시 시험지 8쪽과 답안 2쪽을 확인했다. 답안 24개를 렌더링으로 읽었고, 비어 있던 5번은 별도 해설 스캔과 독립 풀이가 일치했다. 1~6번을 별도로 검산했다. 외장 `sasmo-2022-intake/first-six-source-audit.private.json`에 근거를 보관했다. 다음은 나머지 문항의 판본·보기·도형과 정답 대조다. [2022 배포처 책자·해설 안내](https://order.smo-testing.com/product/sasmo-2022-grade-6/)

### 2026-12-12 · SASMO 2019 Grade 6 원본과 공식 해설 대조

- 드라이브의 제한 자료에서 기존 16쪽 시험지와 11쪽 해설을 찾았다. 기록된 SHA-256 두 개와 일치한다. SIMCC 합본의 25문항 지문·보기, 그림 일곱 문항, 인쇄 정답 25개를 그 자료와 대조했다. 12번은 오전·오후 약어의 마침표만 다르며 분수와 보기는 같다. [SIMCC 2019·2020 공식 합본](https://simcc.org/wp-content/uploads/2025/03/2019-SASMO-G6.pdf)
- 채점 결과에서 25문항마다 학생이 불러온 시험지의 해당 쪽과 SIMCC 합본의 공식 해설 쪽을 연결했다. 70점 배점, 최초 응시 기록, 9·15·19·21번 영역 관찰 제외를 유지한다. 시험지·해설 PDF와 재작성한 채점팩은 외장 비공개 작업 폴더에 보관했다. 기존 등록 채점팩의 검증값은 유지하고, 재작성본은 로컬 검수에서만 확인했다.
- 지필드 1~15번은 한국어·영어·싱가포르 중국어의 32단계 판서와 창작 유사문제 15개를 작성했다. 원본 파일로 70점 채점, 25개 해설 링크, 원본 위 표시, 세 언어 단계와 유사문제 입력을 검수했다. 7번의 막대 그림을 줄여 320px에서 정답까지 들어오게 했고, 12번은 동치분수를 인정한다. 15번은 공식 해설의 규칙을 설명하고 다른 규칙의 가능성을 표시한다. 지필드 판서와 유사문제는 로컬 검수본이다. 외장 `sasmo-grade6-source-review-20261212/sasmo-2019-verified`에 `audit-sasmo-2019.py`, `private-boards-15-final.log`와 화면을 보관한다. PDF·교수설계·Google Drive 스킬을 사용했다.
- Pages 실행 `48920238661`로 `d1b9eddc1`의 링크 변경을 배포했다. 공개 파일 세 개의 SHA-256이 일치했다. 공개 320px에서는 먼저 미등록 팩의 거부를 확인하고, 검수 브라우저에서만 재작성본을 허용하여 25문항의 두 쪽 연결을 각각 검수했다. 회귀 79건과 학습계획 집중 검사 3건이 통과했다. 기존 등록 팩과 교사용 복습 자료를 사용하는 6건은 미실행이다. 외장 `regression-sasmo.log`, `learning-plan-2019-focused.log`, `2019-publisher-links-live-browser.log`에 기록한다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48920238661)
- 16~25번 판서 제작 전 공식 풀이와 독립 계산으로 지도안과 유사문제 답을 대조했다. 16번의 원본 선분·삼각형 분류와 24번의 올림 검산은 외장 `audit-sasmo-2019.py`에 있다.

### 2026-12-12 · SASMO 2023 Grade 6 그림판서 25문항

- 16~25번을 추가하여 채점 후 전 문항에서 한국어·영어·싱가포르 중국어 그림판서와 지필드 유사문제를 연다. 정사각형의 크기·방향, 공배수, 자릿수와 나머지, 같은 양의 막대 그림, 직각삼각형 넓이, 시계의 정정 시각, 각의 이등분선, 수의 범위와 올림을 다룬다.
- 원본 그림 위에 16번의 기울어진 두 정사각형, 21번의 가운데 정사각형, 23번의 색칠한 두 삼각형을 표시했다. 22번은 정오부터 오후 11시까지의 정정본 쪽을 사용한다. 25번은 각 열에서 올라가는 수로 후보를 줄인다. 추가 유사문제는 독립 연산·경우 열거·정확 분수 좌표로 검산했다.
- 실제 2023년 보호 시험지와 검증팩으로 25문항의 세 언어, 77개 표시 단계, 유사문제 채점을 확인했다. 로컬 회귀 91건 통과. 기존 2019 보호 파일이 필요한 검사 7건은 미실행이다. 외장 `sasmo-grade6-source-review-20261212`의 `sasmo-2023-complete-regression.log`, `sasmo-2023-last-ten-math.log`와 화면 캡처에 근거를 보관한다.
- Pages 실행 `48918702365`에서 `ae69863ef`를 배포했다. 공개 HTML·CSS·JS 및 손글씨 글꼴 여섯 파일의 SHA-256이 일치했다. 공개 화면에서 실제 2020·2023년 시험지의 채점과 두 회차의 전 문항 판서·유사문제 관련 검사 8건을 통과했다. 외장 `sasmo-2023-complete-live-hashes.log`와 `sasmo-2023-complete-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48918702365)
- 다음 회차 준비로 SIMCC 2019·2020 합본에서 2019년 25문항의 시험지 쪽과 공식 풀이 쪽을 맞췄다. 19번은 월과 일수를 잇는 출제 의도를 기록했고, 24번은 자릿수 전수 계산으로 공식 최종 답을 확인했다. 기존 보호 자료와 판본이 달라 채점팩에 연결하기 전에 지문·도형·정답의 대조가 필요하다. 외장 `sasmo-2019-simcc-page-crosswalk.md`에 근거를 보관한다. [SIMCC 합본](https://simcc.org/wp-content/uploads/2025/03/2019-SASMO-G6.pdf)

### 2026-12-12 · SASMO 2023 Grade 6 그림판서 1~15번

- 7~15번을 그림판서 목록과 문항별 복습에 추가했다. 세 언어로 풀이 28단계와 유사문제를 제공한다. 7번의 회전축과 회전 뒤 모양, 9번의 두 달 저축액, 12·13번의 대각선 및 모서리 중복, 14번의 겹분수와 15번의 요일을 원본에서 단계별로 표시한다.
- 실제 보호 시험지·검증팩으로 1~15번의 표시 범위와 인쇄 정답 대조 문구를 확인했다. 7번은 네 보기를 320px에서 한 줄로, 9번은 22/70을 11/35와 같은 답으로, 14번은 MathML 분수 네 개, 15번은 요일 보기와 오답 입력을 검수했다. 2020년 기존 25문항을 포함해 로컬 회귀 91건 통과. 2019년 보호 파일이 필요한 7건은 미실행이다.
- 외장 `sasmo-grade6-source-review-20261212`에 `sasmo-2023-first-fifteen-regression.log`와 화면 캡처를 보관한다. 16~25번의 원본 풀이 근거와 창작 유사문제 방향은 외장 `sasmo-2023-q16-q25-plan.md`에 있다.

- Pages 실행 `48918106461`에서 `9ed6655e4`를 배포했다. 공개 파일과 글꼴 6개가 커밋과 일치했고 공개 회귀 8건이 통과했다. 외장 `sasmo-2023-first-fifteen-live-hashes.log`와 `sasmo-2023-first-fifteen-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48918106461)

### 2026-12-12 · SASMO 2023 Grade 6 그림판서 1~6번

- 실제 시험지와 검증팩을 불러와 채점하면 1~6번을 그림판서 목록과 문항별 복습 목록 모두에서 열 수 있다. 한국어·영어·싱가포르 중국어 풀이가 원본의 표시와 함께 전환된다. 각 문항마다 같은 개념의 지필드 유사문제를 채점한다.
- 곱셈의 가운데 수를 기준으로 계산하기, 분수와 백분율을 차례로 적용하기, 평균의 성질, 시간을 초로 환산하기, 수 배열 규칙, 연속한 수의 가운데와 홀수를 다룬다. 말레이시아판 인쇄 정답표와 독립 검산을 따르며, 2023년 판서 화면의 세 언어에 지필드 풀이와 확인 근거를 표시한다. 공식 상세 해설은 등록 전 접근을 확인하지 못했다.
- 로컬 회귀 91건이 통과했다. 2019년 보호 파일이 필요한 7건은 미실행이다. 2023년 18단계의 표시가 원본 범위에 있고 세 언어에서 풀이와 유사문제 답을 유지하는 것을 확인했다. 외장 `sasmo-grade6-source-review-20261212`에 `sasmo-2023-first-six-regression.log`와 화면 캡처를 보관했다.
- `86e488784`의 SASMO 변경은 그 뒤 커밋 `71c0a2aff`의 Pages 실행 `48917310810`에 포함되어 배포됐다. 먼저 시작한 `48917273909`는 최신 main 실행과 교체됐다. 공개 HTML·CSS·JS와 글꼴 여섯 파일의 SHA-256이 일치했고, 2020·2023년 실제 자료로 공개 검사 8건을 통과했다. 외장 로그는 `sasmo-2023-first-six-live.log`와 `sasmo-2023-first-six-live-hashes.log`다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48917310810)
- 7~15번의 세 언어 판서와 유사문제를 작성하고 로컬 응답에만 연결해 실제 보호 자료로 28단계의 표시 위치와 유사문제 채점을 검수했다. 7번은 예시 입체와 새 도형을 쌓기나무 좌표로 재현하여 오른쪽 아래 방향의 축을 중심으로 90° 돌렸을 때 E와 일치함을 확인했다. 외장 `sasmo-2023-q07-q15-plan.md`, `sasmo-2023-q07-isometric-model.png`, `sasmo-2023-q07-q15-draft-browser.log`에 근거와 적용할 초안 위치를 남겼다. 현재 공개 범위는 1~6번이고 7~15번 적용과 16~25번 판서가 남았다.

### 2026-12-12 · SASMO 2020 Grade 6 그림판서 25문항

- 9·10·11·15·19·20·21·24·25번을 추가해 2020 Grade 6 실제 시험의 채점 결과에서 25문항 모두 그림판서와 유사문제를 열 수 있다. 판서·유사문제는 한국어·영어·싱가포르 중국어다. 원본 그림과 지문은 학생이 불러온 시험지에서 필요한 부분을 가져오고, 정답은 검증된 채점팩으로 확인한다.
- 9번은 위에서 본 모양을 시계 숫자에 맞춰 바늘과 작은 원을 비교한다. 10·19번은 비를 같은 단위로 맞춘다. 11·15번은 시침과 분침의 이동 거리와 각을 나누어 계산한다. 20번은 쪽번호의 자릿수, 21번은 남은 초의 높이, 24번은 자릿수와 올림, 25번은 원에서 읽은 수의 자릿값을 순서대로 표시한다.
- 원본과 공식 풀이 아홉 문항을 대조했다. 새 유사문제의 값은 경우 열거, 독립 계산과 도형으로 확인했다. 25문항의 세 언어 데이터와 표시가 있는 풀이 80단계를 검사했다. 로컬 회귀 90건 통과. 이전 2019 보호 자료가 필요한 7건은 미실행이다. 외장 `sasmo-grade6-source-review-20261212`에 `sasmo-2020-board-complete-content-audit.log`, `sasmo-2020-board-complete-regression-final.log`, `sasmo-2020-complete-*.png`를 보관했다.
- Pages 실행 `48916355620`에서 `9d8718059`를 배포했다. 공개 파일 및 손글씨 글꼴 다섯 개의 SHA-256이 배포 커밋과 일치했다. 공개 화면의 2020·2023 실제 시험지 채점과 2020 그림판서·유사문제 검사 7건이 통과했다. 외장 `sasmo-2020-board-complete-live.log`와 `sasmo-2020-board-complete-live-hashes.log`가 검수 근거다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48916355620)
- 2023년 1~6번의 세 언어 지필드 판서 초안을 작성했다. 말레이시아판 원본과 인쇄 답으로 검산했고, 로컬 응답에만 초안을 연결하여 실제 시험지와 채점팩으로 표시 18단계 및 세 언어의 유사문제 채점을 확인했다. 정식 화면 반영은 남았다. SIMCC 과정은 Aside에서 등록 전 퀴즈 접근이 제한됨을 확인했다. 외장 `sasmo-2023-first-six-lessons.jsfrag`, `sasmo-2023-first-six-plan.md`, `sasmo-2023-first-six-draft-browser.log`에 초안과 검수가 있다. [SIMCC 2023 Grade 6 과정](https://sasmo.simcc.org/courses/sasmo-2023-grade-6/)
- 2023년 나머지 풀이 방향은 외장 `sasmo-2023-q07-q15-plan.md`와 `sasmo-2023-q16-q25-plan.md`에 있다. 7번의 쌓기나무 회전은 3차원 축을 더 검토한다. 16번의 기울어진 정사각형을 포함한 분류는 정확 분수 교점으로 독립 확인했다.

### 2026-12-12 · SASMO 2020 그림판서 16문항

- Grade 6 실제 시험의 채점 결과에 4·5·6·7·13·17·23번을 추가했다. 한국어·영어·싱가포르 중국어로 그림 표시와 설명이 단계에 맞춰 바뀐다. 원본 시험지는 학생이 불러온 PDF에서 그린다. 원본 정답은 확인된 채점팩에서 읽는다.
- 4번은 반원의 지름과 반지름을 나누어 표시하고 네 반원을 원 두 개로 묶는다. 5번은 넓이로 가능한 개수를 구한 뒤 바닥에 타일 열 장을 실제 배치한다. 6번은 막대의 높이와 전체를 백분율로 바꾸고, 7번은 각 작업량을 한 시간 기준으로 통일한다.
- 13번은 색칠 영역의 경계를 따라 두 둘레를 비교한다. 17번은 각각의 삼각형 윤곽을 여섯 단계로 표시하면서 작은 영역 1·2·3·4·5·7개를 포함하는 경우를 표에 쌓는다. 23번은 수선의 발 E와 직각을 표시하고 닮은 삼각형에서 넓이를 구한다. 정확 분수 교점과 선분 검사로 17번의 42개를 독립 검산했다.
- 유사문제 일곱 개를 같은 화면에서 채점한다. 세 언어를 바꿔도 문항·단계와 써 둔 답이 유지된다. 넓은 화면에는 원래 판서와 유사문제를 나란히 두고, 세로 휴대폰에서는 유사문제를 먼저 보게 배치했다. 가로 휴대폰에서는 17번 그림 옆에 표를 두었다. 외장 `sasmo-grade6-source-review-20261212`의 화면 캡처와 `sasmo-2020-q04-q07-draft-math.log`, `sasmo-2020-q13-q23-draft-math.log`, `sasmo-2020-q17-triangle-audit.log`가 검수 근거다.
- 원본 2020·2023년 시험지 채점과 판서·학습계획을 포함한 로컬 회귀 89건이 통과했다. 기존 2019년 보호 파일이 필요한 7건은 미실행이다. 화면을 돌린 뒤 현재 문항 버튼을 가리지 않는지 추가 확인한 최종 판서 검사 4건도 통과했다. 외장 로그는 `sasmo-2020-board-sixteen-regression-final.log`과 `sasmo-2020-board-sixteen-layout-final.log`다.
- Pages 실행 `48915210754`에서 `04e8db849`를 배포했다. 공개 HTML·CSS·JS와 손글씨 글꼴 다섯 파일의 SHA-256이 커밋과 일치한다. 공개 화면에서 2020·2023년 실제 시험지 채점·회차 기록, 2020년 16문항의 판서·유사문제 검사 6건이 모두 통과했다. 외장 로그는 `sasmo-2020-board-sixteen-live.log`와 `sasmo-2020-board-sixteen-live-hashes.log`다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48915210754)
- 남은 9·10·11·15·19·20·21·24·25번의 문제와 공식 풀이를 대조했다. 9번 유사문제의 도형 초안과 보기별 차이를 검산했고 10·11번의 세 언어 단계 초안과 위치 표시를 작성했다. 외장 `sasmo-2020-q09-practice.jsfrag`와 `sasmo-2020-q10-q11-lessons.jsfrag`를 이어서 적용한다. 나머지 8문항의 창작 유사문제 계산을 대조했다. 외장 `sasmo-2020-last-nine-plan.md`와 `sasmo-2020-last-nine-math.log`에 다음 제작 범위를 남겼다.

### 2026-12-12 · SASMO 2020 그림판서 9문항

- Grade 6의 기존 16·18번에 1·2·3·8·12·14·22번을 더했다. 학생은 실제 시험 결과에서 아홉 문항의 판서와 창작 유사문제를 연다. 한국어·영어·싱가포르 중국어 설명을 제공한다.
- 2번은 이웃한 항의 차에 화살표를 그리며 주어진 규칙이 이어질 때의 값을 계산한다. 14번은 학교와 학년을 열로 나누고 두 조건에 맞는 행을 마지막 단계에 표시한다. 22번은 현재 표와 새 표를 구별하고, 동률과 단독 승리를 표로 비교한다. 유사문제에는 선택형 응답도 추가했다.
- 1번은 분배법칙, 3번은 연속한 세 수를 만든 뒤 묶음 추가, 8번은 5와 9의 배수, 12번은 공통인수와 끝자리 0을 다룬다. 원본 답안과 창작 문제를 직접 계산과 경우 열거로 검산했다. 원본 PDF와 채점팩은 보호 자료를 그대로 쓴다.
- 14번처럼 지문이 긴 문제는 처음에 전체 문제를 보여 주고 단계별로 해당 조건이나 물음이 있는 부분을 확대한다. 320×740 세로와 740×360 가로에서 표와 정답, 문항 이동을 확인했다. Chrome 회귀 88건 통과. 2019 보호 자료가 필요한 7건은 미실행이다.
- Pages 실행 `48913191029`에서 `0627ed7c5`를 배포했다. 공개 파일과 손글씨 글꼴 5개가 커밋과 일치했다. 공개 화면에서 2020·2023 채점과 2020년 아홉 문항의 판서·유사문제 검사 5건을 통과했다. 가로 전환 직후 검사 타이밍을 고쳐 화면이 자리 잡은 뒤 현재 문항 버튼의 위치를 확인하도록 했다. 같은 공개 주소에서 가로 전환 검사를 세 번 더 통과했다. 외장 `sasmo-2020-board-nine-live-final.log`와 `sasmo-2020-board-nine-live-rotation.log`에 근거가 있다. 이 기록과 검사 수정에는 공개 화면 변경이 없다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48913191029)
- 외장 `sasmo-grade6-source-review-20261212`에 `sasmo-2020-board-nine-regression.log`, `sasmo-2020-board-nine-arithmetic.log`와 화면 캡처를 남겼다. 2020년 나머지 16문항과 다른 회차 판서는 계속 제작한다.
- 다음 4~7번의 세 언어 판서 초안과 창작 유사문제 네 개를 외장 `sasmo-2020-q04-q07-board-draft.md`에 작성했다. 반원의 넓이, 타일의 실제 좌표와 넓이 상한, 막대의 높이, 작업량을 각각 검산했다. 13·17·23번은 `sasmo-2020-q13-q17-q23-geometry-notes.md`에 도형 근거를 정리했다. 17번의 42개 삼각형 경로와 정확 분수로 별도 셈한 결과를 `sasmo-2020-q17-triangle-paths.private.json`, `sasmo-2020-q17-triangle-audit.log`에 남겼다.

### 2026-12-12 · SASMO 2020 16·18번 그림판서

- 채점 결과의 「그림판서」에서 16·18번을 연다. 검증된 시험지 PDF의 9·10쪽에서 해당 문항만 이 기기에서 그린다. 원본의 짝짓기 또는 소거 표시와 손글씨 식, 옆 설명이 이전·다음 단계에 맞춰 함께 바뀐다. 첫 화면은 힌트이며 정답은 마지막 단계에서 채점팩의 값을 읽어 표시한다.
- 16번은 곱셈을 짝지어 일의 자리를 구하고, 18번은 분수의 차를 만들어 가운데 항을 지운다. 한국어·영어·싱가포르 중국어 전환 시 문항, 단계, 연습 입력을 유지한다. 지필드 창작 유사문제는 같은 창에서 채점한다. 18번의 입력은 분자·분모를 따로 받고, 동치분수를 인정한다. 유사문제 결과는 최초 응시 이력에 합산하지 않는다. 판서·채점에 외부 질문 API를 사용하지 않는다.
- 지필드 LEVEL UP 그림판서 제작 기술서와 프런트엔드 디자인·교수설계를 적용하고 기존 지필드 손글씨 글꼴을 재사용했다. 브라우저에서 실제 PDF의 잉크와 수식 표시를 대조했다. 320×740 세로, 740×360 가로, 1280×800 데스크톱에서 검수했다. 가로 화면의 마지막 식 잘림을 수정했다. 2020·2023 실물 채점과 학습계획을 포함한 회귀 86건 통과. 기존 2019 보호 자료를 요구하는 7건은 미실행이다.
- Pages 실행 `48911672917`에서 `bbefb4f56`을 배포했다. 공개 파일과 손글씨 글꼴 7개가 커밋과 일치했다. 2020·2023년 시험지 채점과 새 판서의 문제 크롭·단계 전환·언어 변경·유사문제 채점까지 공개 검사 3건을 통과했다. 외장 `sasmo-2020-board-live-hashes.log` 및 `sasmo-2020-board-live.log`에 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48911672917)
- 검수는 외장 `sasmo-grade6-source-review-20261212`의 `sasmo-2020-board-*.png`, `sasmo-2020-board-regression.log`에 있다. 2020년 나머지 23문항과 다른 회차의 그림판서·유사문제가 남았다. 22번 동률·승리의 표와 2번 수열의 차, 14번 학교·학년 조건의 세 언어 초안과 창작 유사문제 세 개를 같은 외장 폴더의 `sasmo-2020-q22-board-draft.md`, `sasmo-2020-q02-q14-board-draft.md`에 작성했다. 남은 표 전체 배분과 선택 조건을 열거해 답을 검산했다. 이 세 문항을 실제 화면에 연결하는 작업이 남았다.

### 2026-12-12 · SASMO 2020 Grade 6과 세 회차 점수

- 2020 Grade 6 시험지와 채점팩을 불러와 Section A 15문항과 Section B 10문항을 채점한다. 결과는 기본 15점 포함 85점 기준이다. 회차별 결과에서 시험지 해당 쪽과 공식 해설을 열 수 있다. [SIMCC 2020 공식 자료](https://simcc.org/wp-content/uploads/2025/03/2020-SASMO-G6.pdf) · [2019·2020 합본의 만점 기준 5쪽](https://simcc.org/wp-content/uploads/2025/03/2019-SASMO-G6.pdf#page=5)
- PDF 스킬로 단독판과 합본의 공식 답 25개를 대조했다. 학생용 PDF 13쪽은 A4이며 140dpi 렌더링이 단독판의 문제지 13쪽과 모두 일치했다. 외장 `sasmo-grade6-source-review-20261212`에 학생용 `SASMO_2020_G6_시험지.pdf`, `SASMO_2020_G6_채점팩.json`, 자료 대조 스크립트와 렌더링 결과를 보관한다. 공개 코드에는 공식 연결, 파일 확인값, 배점과 문항 분류를 담았다.
- 2019·2020·2023의 비교에는 기본점수 전 원점수를 사용한다. 세 회차 첫 응시를 모으면 다음 시험의 점수 범위를 85점 기준으로 표시한다. 다시 응시한 점수는 최초 기록을 덮어쓰지 않는다. 영역 분류는 검수 중이며 공식 수상 경계는 추가하지 않았다.
- 로컬 회귀 82건 통과, 기존 2019 보호 파일 의존 6건은 미실행. 320px에서 2020·2023 실제 파일의 회차 불일치 거부, 2020 혼합 답안 78점과 만점 85점, 25개 해설 쪽과 25번 시험지 위치, 학습계획의 최초 점수 및 세 회차 범위를 확인했다. 2019 점수 이력 입력은 시험 환경에서 답안 없는 검증 픽스처로 구성했다. 외장 검수는 `sasmo-2020-regression.log`에 있다.
- 14번은 학년과 학교 조건의 모든 배치를 열거해 공식 정답이 유일함을 확인했다. 2번은 제곱수 차이를 쓰는 출제 의도를 따르며 유한한 항으로 다음 수를 유일하게 정할 수는 없다. 22번 공식 풀이는 남은 표 중 추가 득표수가 아닌 개표가 끝났을 때의 총득표수를 계산한다. 두 문항은 영역 진단 승인 때 개별 검토한다. 외장 `sasmo-2020-source-boundaries.log`에 검산을 기록했다.
- Pages 실행 `48908735697`에서 `6b83e08d9`를 배포했다. 공개 파일 9개가 커밋과 일치했고 실제 2020·2023 보호 파일로 320px 공개 검사 2건을 통과했다. 외장 `sasmo-2020-live-hashes.log`와 `sasmo-2020-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48908735697)
- 홈의 세 언어 SASMO 카드를 6학년 기출 선택으로 바꾸고 2019·2020·2023 채점을 안내한다. 공개된 Grade 7 유리수·비례 관계 워크북과 검수 중인 정식 진단의 안내도 바로잡았다. 로컬 홈 검사 9건이 통과했다. Pages 실행 `48910142322`에서 홈 커밋 `c3becacda`의 파일 4개가 일치했고, 공개 320px의 세 언어 홈에서 2019·2020·2023 회차 버튼까지 확인했다. 외장 `sasmo-2020-home-regression.log`와 `sasmo-2020-home-live.log`에 있다. [홈 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48910142322)
- 다른 회차 채점, SASMO의 지필드 그림판서 및 유사문제, 공식 성적 분포와 영역 검수는 남았다.
- 2020년 16번과 18번의 3단계 판서, 원본 수식 위치, 세 언어의 설명과 창작 유사문제 두 개를 외장 `sasmo-2020-q16-q18-board-draft.md`에 작성했다. 원문은 공식 풀이와 별도 정수 계산·유리수 합으로 대조했고 창작 문제도 검산했다. 외장 `sasmo-2020-q16-q18-draft-math.log`에 결과가 있다. 기존 「나머지와 합동식」과 「부분분수와 소거되는 합」을 연결할 수 있다. 실제 판서 렌더링과 질문 도우미 연결은 남았다.

### 2026-12-12 · SASMO 2023 Grade 6 채점

- 2019·2023 회차를 선택해 해당 시험지 PDF와 채점팩을 브라우저에서 대조한다. 2023년은 Section A의 +2/−1/0과 Section B의 +4/0/0에 기본 15점을 더해 85점 기준의 연습 점수를 보여 준다. 단답형 풀이 검토는 따로 표시한다. 기존 2019년의 화면과 저장 값은 70점 기준을 유지한다. 두 회차의 비교용 원점수는 기본점수 전 70점 기준이다. [2023 대회 안내 6쪽](https://olympiadindia.in/wp-content/uploads/2022/12/SASMO-2023-InfoPack.pdf#page=6)
- Drive에서 확보한 말레이시아 응시용 18쪽 판의 인쇄 정답표 25칸을 Apple Vision과 눈으로 대조했다. 24번은 OCR 불일치를 전수 계산으로 확인했고, 22번은 정정된 정오~밤 11시를 시곗바늘 상대 운동으로 검산했다. 학생용 PDF에는 원본 답안표 17쪽을 제외하고 22번 정정 안내를 담았다. A4의 17쪽을 140dpi로 다시 렌더링해 대응 원본 쪽과 픽셀이 일치했다. [SIMCC 2023 Grade 6 과정](https://sasmo.simcc.org/courses/sasmo-2023-grade-6/)
- 보호 파일은 외장 `sasmo-grade6-source-review-20261212`의 `SASMO_2023_G6_시험지.pdf`와 `SASMO_2023_G6_채점팩.json`이다. 공개 파일에는 형식·개념 분류·해시와 로컬 검증 코드만 넣었다. 회차별 최초 결과의 점수와 영역 합계는 저장하지만 정답과 학생 답은 저장하지 않는다. 2023년 결과에서 시험지 쪽과 22번 정정을 바로 열 수 있으며 학습계획의 복귀 주소도 해당 회차를 유지한다.
- 영역 분류는 검토 중이라 강점·약점 자동 처방에는 쓰지 않는다. 2023년 공식 상세 해설·판서·유사문제와 다른 회차 확대는 남았다. 2022 재게시본과 2024 시험지는 외장 확인 자료에 보관한다.
- Pages `48907611843`에서 `e2fd4317e`를 배포했으며 공개 파일 10개의 SHA-256이 일치했다. 공개 320px 화면에서 보호 파일의 직접 불러오기, 다른 회차 파일 거부, 0점·85점, 2019·2023 두 회차 누적, 최초 기록 보존, 22번 정정 쪽 열기와 학습계획 복귀를 확인했다. 로컬 회귀 68건, 공개 검사 2건 통과. 원본 2019 보호 파일과 로컬 스튜디오 자산을 요구하는 7건은 이번 검사에서 실행하지 않았다. 외장 `sasmo-2023-regression-final.log`, `sasmo-2023-targeted-ui.log`, `sasmo-2023-live.log`에 근거를 남겼다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48907611843)
- SIMCC의 2020 Grade 6 단독 자료는 25쪽이며 문제 25개와 공식 풀이·답안 25개를 번호별로 맞췄다. 외장에 `SASMO_2020_G6_SIMCC.pdf`와 문항별 개념 검토 목록을 보관했다. SIMCC의 2019·2020 합본 58쪽도 확보했다. 공개 공식 성적 목록의 2023 G6 Drive 링크에서 집계 원표는 회수하지 못해 백분위나 수상 점수 경계를 추가하지 않았다. [2020 공식 자료](https://simcc.org/wp-content/uploads/2025/03/2020-SASMO-G6.pdf) · [2019·2020 공식 합본](https://simcc.org/wp-content/uploads/2025/03/2019-SASMO-G6.pdf) · [SIMCC 성적 목록](https://sasmo.simcc.org/sasmo-past-year-results/)

### 2026-12-12 · Math Kangaroo 2025 Grade 5–6 문항별 복습

- 미국 개인전 공식 영어 시험지 네 쪽의 문항과 그림을 대조했다. 2025년 Grade 5와 6의 시험지 버튼은 주최 측의 공개 PDF를 바로 연다. 채점 후 오답·미응답에는 문항별 지필드 개념, 풀이를 시작하는 실마리, 원래 시험지의 해당 쪽, 지필드 창작 유사문제와 풀이를 붙였다. 한국어·영어·싱가포르 중국어 전환 시 열린 문항과 유사문제의 답 확인 상태가 유지된다. [공식 시험지](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/2025Grades56corrected031725-1.pdf)
- 회차 결과에 영역과 개념별 정오답·미응답 수를 저장한다. 기출 답안이나 유사문제에 입력한 답은 저장하지 않는다. 출제자의 원문과 시험지 그림은 온라인에 복사하지 않고 공식 PDF로 연결한다. 주최 측의 완전한 정식 풀이 원고는 별도 자료로 연결했으며, 그 원고와 풀이 단계별 대조 및 기출 위 판서는 남아 있다. [공식 해설](https://mathkangaroo.oasis-lms.com/Listing/2025-Solutions-Grades-5-6-23082)
- 교수설계·PDF·UX Writing 스킬을 적용했다. 창작 유사문제 30개를 별도로 검산했다. 외장 `kangaroo-official-keys-20261212/g56-practice-local.log`에서 실제 정답표로 채점한 뒤 320px에서 세 언어·30문항의 입력과 채점, 복습 카드의 원본 쪽, 누적 개념 기록을 확인했다. 같은 학년의 다른 연도와 같은 연도의 다른 학년군에는 이 문항을 표시하지 않는다.
- Pages 실행 `48905999514`에서 `fd6ff4987`을 배포했다. 공개 파일 다섯 개의 SHA-256이 커밋과 일치했다. 실제 공식 정답표로 채점한 뒤 공개 320px 화면에서 30문항의 세 언어 복습 90경로를 확인했다. 회귀 검사 85건과 마지막 집중 검사 3건이 통과했다. 외장 `kangaroo-official-keys-20261212/g56-practice-live.log` 및 `g56-practice-regression-final.log`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48905999514)
- 다음 SASMO 작업용으로 Drive의 Grade 6 PDF 네 개를 외장 비공개 `sasmo-grade6-source-review-20261212`에 내려받아 바이트 크기와 SHA-256을 확인했다. 2023은 18쪽이며 Apple Vision으로 17쪽의 25문항 답안표와 마지막 쪽의 22번 정정 안내를 확인했다. 2022 문제지·답안표 두 파일은 중국어 사이트에서 인쇄한 재게시본이다. 2024는 15쪽 시험지이며 이 파일에서 별도 정답표를 발견하지 못했다. 2023년 22번 정정을 원문 그림과 대조한 뒤 기존 2019 시험의 보호 채점 흐름을 확대한다. 자료와 답안표는 공개 저장소에 넣지 않았다.

### 2026-12-12 · Math Kangaroo 공식 정답표 PDF 자동채점

- 2019–2026 미국 Math Kangaroo 개인전 공식 정답표 PDF 8개와 40개 학년군·연도 조합을 연결했다. 시험지 선택 뒤 A–E 답을 입력하고 해당 연도의 정답표 PDF를 불러오면 이 브라우저에서 채점한다. Grade 3–4는 24문항·96점, Grade 5–12는 30문항·120점이다. 오답과 미응답은 0점이며 정답은 문항별 3·4·5점이다. 수동 채점도 선택할 수 있다. [공식 정답표 예시](https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf) · [채점 기준](https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/)
- 주최 측 PDF 응답은 지필드에서 직접 읽을 수 있는 교차 출처 헤더를 제공하지 않는다. 연결된 공식 PDF를 내려받아 불러오도록 했다. 확인된 공식 파일의 연도를 SHA-256으로 대조하고 기존 PDF.js를 사용한다. 공개 파일에는 정답표 URL과 파일 확인값만 넣었다. PDF와 문항별 답은 전송·저장하지 않으며, 회차 기록에 총점·정오답 수와 영역·오답 이유 합계만 저장한다.
- PDFKit 독립 추출과 PDF.js를 대조해 정답 1,152칸을 확인했다. 2023년 표의 번호 열에 겹친 선택 가능 문자는 렌더링과 셀 위치로 대조했다. 320px의 실제 40회차, 세 언어, 정답·오답·미응답 배점, 회차 저장과 재접속, 잘못된 연도와 손상 PDF 거부를 검수했다. 회귀 111건과 최종 집중 검사 6건을 통과했다. 검수는 외장 `kangaroo-official-keys-20261212/real-rounds-local.log`, `regression.log`, `targeted-final.log`에 있다.
- Pages 실행 `48904310163`에서 `af63d8491`을 배포했다. 공개 파일 네 개의 SHA-256이 커밋과 일치했다. 공개 페이지에서 공식 PDF 정답 1,152칸, 320px의 40개 조합의 배점·회차 저장, 잘못된 연도·손상 PDF 거부를 다시 확인했다. Aside에서 이전 화면이 캐시에 남아 있었고, 새로 연 주소에서 싱가포르 중국어의 답안 입력, PDF 불러오기 및 수동 표시 버튼을 확인했다. 외장 `kangaroo-official-keys-20261212/real-rounds-live.log`에 기록했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48904310163)
- 남은 범위는 Math Kangaroo 문항별 개념 태그·판서·유사문제, SASMO 보호 자료에 대한 같은 방식의 회차별 채점 확대, AMC·AIME 공개 권리와 원자료 보완, Grade 7 진단의 독립 교사 승인과 학생 시범 운영이다. 다른 저작물과 원본 시험지는 주최 측 연결을 따른다.

### 2026-12-12 · 공개 검수와 최신 Math Kangaroo 상품 주소

- Pages `48902177403`에서 19개 전국 순위표를 배포했다. 변경 공개 파일 다섯 개가 커밋과 일치한다. 111건 회귀 검사와 공개 결과 일곱 사례를 검수했다. 동일 75점도 2024·2025 Grade 7·8마다 공식 백분위가 다르고, 미등재 점수·불일치가 있는 2025 Grade 10·자료 미확보 2026은 자동 비교에서 제외된다. 외장 `other-contest-full-final-20261212.log`, `kangaroo-ranking-seven-cases-live-20261212.log`에 있다. [순위표 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48902177403)
- 2026 Grade 11–12 해설의 주최 측 목록 단축 주소는 상품 목록으로 이동했다. 주최 측 상품 검색에서 해당 해설의 개별 상세 주소를 찾아 실제 표제를 확인했다. Grade 3–12의 2025·2026 시험지와 해설 20개를 각각의 개별 상품 주소로 연결했다. [2026 Grade 11–12 실제 해설 상품](https://mathkangaroo.oasis-lms.com/Public/Catalog/Details.aspx?id=ukYYLmKQ0jHjmSAQCAiReg%3d%3d)
- 마지막 Pages 실행 `48902812718`에서 최신 주소를 배포했다. 공개 화면에서 2025·2026년의 시험지·해설 주소 20개와 2026 Grade 11–12 싱가포르 중국어 진입을 대조했다. 전체 2019–2026년의 주최 측 상품 80개는 연도·학년군·시험지 또는 해설 종류가 실제 상세 화면 표제와 일치했다. 이 검수는 상품 진입과 점수 기록까지이며, 등록 후 원고와 답안의 문항별 대조는 다음 범위다. 외장 `kangaroo-publisher-product-destinations-20261212.log`에 80/80 대조를 남겼다. [최신 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48902812718)


### 2026-12-12 · Math Kangaroo 전국 점수표 비교

- 2024 Grade 3–12와 2025 Grade 3–9·11–12의 공식 점수별 전국 순위·백분위 19개 학년표에서 1,835행을 대조했다. 같은 연도와 학년의 점수가 원표에 있을 때만 참조값을 표시한다. 2025 Grade 10은 원본 96점·17위의 두 백분위가 일치하지 않아 표 전체를 보류했다. 2023 공개 목록의 가상 응시 순위와 2026 수상자 표를 전국 백분위 기준으로 섞지 않았다. [주최 측 전국 순위 목록](https://mathkangaroo.org/mks/national-and-state-winners/) · [2025 Grade 10 원표](https://mathkangaroo.org/mks/wp-content/uploads/2025/05/2025_Grade-10_National-Ranking.pdf)
- Math Kangaroo 진입 화면에 시험지 선택과 채점을 바로 배치했다. 개인 성적표의 백분위를 따로 넣는 칸을 제거했다. 320px에서 세 회차 점수 저장·완료표시, 한국어·영어·싱가포르 중국어, 같은 학년·회차의 공식 표 연결, 2026 미확보 및 2025 Grade 10 보류를 검수했다. 외장 `kangaroo-ranking-browser-20261212.log`, `official-catalogues-20261212/kangaroo-national-rank-intake.md`에 근거를 기록했다.
- SASMO·Math Kangaroo 기출 연결 배포 `48901571924`에서 33개 공식 SASMO 과정, 기존 88개 SASMO 자료와 2019 Grade 6, 한국어·영어·싱가포르 중국어 메인의 Math Kangaroo 진입, 2026 시험지와 2025 해설 링크를 공개 사이트에서 재확인했다. [기출 연결 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48901571924)

### 2026-12-12 · SASMO 공식 과정과 Math Kangaroo 8개년 기출 기록

- SASMO 2023–2025년 Grade 1–11 공식 과정 33개를 연도별·학년별 자료실에 연결했다. 공식 원고가 등록 뒤 열리는 과정이다. 기존 공개 출처 링크 88개와 2019년 Grade 6 기출 진입을 유지했다. [SIMCC 공식 과정](https://sasmo.simcc.org/courses/)
- 메인의 Math Kangaroo 카드에서 2019–2026년 회차 선택 화면을 연다. 보딩 Grade 3–12의 다섯 학년군과 8개 연도 조합 40개는 해당 시험지와 해설의 주최 측 목록으로 이어진다. 2023 Grade 7–8 해설은 학년별 공식 목록에 있는 개별 상품 주소로 연결했다. 2026년 자료는 학년별 공식 목록에서 확인했다. 자료별 등록·이용 조건은 주최 측 화면을 따른다. [시험지 목록](https://mathkangaroo.org/mks/practice/pdf-exams/) · [해설 목록](https://mathkangaroo.org/mks/practice/pdf-solutions/) · [Grade 7–8 공식 목록](https://mathkangaroo.org/mks/practice/grades-7-8/)
- 해설을 보며 표시한 문항을 3·4·5점으로 집계한다. Grade 3–4는 24문항 96점, Grade 5–12는 30문항 120점이다. 모두 표시한 회차만 총점과 완료 점수를 표시하며, 동일 학년의 서로 다른 세 회차부터 최근 기록의 최저·최고 범위가 나온다. 이 기기에 회차와 합계를 저장한다. 개별 답안 자동채점, 판서, 원문 대조, 문항별 유사문제는 남아 있다. Grade 5–6에는 기존 지필드 유형 연습을 연결했다. [Math Kangaroo 채점 기준](https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/)
- 108건 회귀 검사와 좁은 화면 세 회차 저장 검사를 통과했다. 320px에서 40개 회차의 학년·연도·시험지·해설, 점수 분리·완료표시·재접속, 한국어·영어·싱가포르 중국어 전환을 확인했다. 390px에서 SASMO 11개 학년 필터와 33개 공식 과정, 세 언어 메인 카드 진입을 확인했다. 검수 로그는 외장 `other-contest-release-tests-20261212.log`, `kangaroo-roundtrip-tests-20261212.log`, `other-contest-aside-local-20261212.log`, `other-contest-official-entry-local-20261212.log`에 있다.
- 다음 진단 근거: Math Kangaroo USA의 2024·2025 Grade 7 공식 점수별 전국 순위·백분위 PDF를 확인했다. 동일 시험지라도 학생 학년은 분리하며 점수표 그대로 대조할 수 있다. 자료에 없는 응시 인원 또는 백분위는 추정하지 않는다. 다음 작업은 연도별 공식 PDF 목록과 수치를 대조한 후 연결하는 것이다. [2024 Grade 7](https://mathkangaroo.org/mks/wp-content/uploads/2024/05/2024_Grade-7_National-Ranking.pdf) · [2025 Grade 7](https://mathkangaroo.org/mks/wp-content/uploads/2025/05/2025_Grade-7_National-Ranking.pdf)

### 2026-12-12 · AMC·AIME 최근 60회차 개념 교재 연결 완료

- 「님 게임과 이기는 자리」를 내 공부에 등록했다. 2021년 봄 AMC 10 B 24번·AMC 12 B 22번에서 이 교재를 열 수 있다. 더미 크기의 이진수와 한 줄을 둘로 나눌 때의 게임 값을 세 언어로 설명한다. 창작 연습 8문항과 재확인 4문항의 답은 자리별 홀짝과 승패의 직접 탐색으로 대조했다.
- 2022 AMC 10 A 17번의 순환마디와 2021년 가을 AMC 12 A 16번의 마지막 연결 직전 빠진 쌍은 경시 교재의 해당 개념 페이지에 바로 연결했다. 2019 AMC 12 A 25번은 높이 발 삼각형의 각, 2022 AMC 12 A 16번은 정수해를 모두 구하는 점화식, 2024 AMC 12 A 24번은 합동인 면으로 이루어진 사면체의 넓이 차시에 연결했다. 다섯 예를 별도로 검산했다.
- 최근 60회차 1,340문항에는 모두 개념 경로가 있다. 실제 로컬 결과 화면에서 채점 대상 1,339문항의 교재 링크와 출발 회차·문항 번호를 전수 확인했다. 2025 AMC 12 A 25번은 무효 문항이다. `audit-all-recent-contest-report-links-20261212.cjs`와 `contest-all-recent-report-links-20261212-local.log`로 재검수할 수 있다.
- 마지막 일곱 문항에서 320px 세 언어의 교재 열기·같은 회차 복귀 21경로, 님 게임 연습·재확인 12문항과 내 공부 등록을 확인했다. 회귀 검사 241건을 통과했고 A4 27종 201쪽을 렌더링했다. 세 번째 경시 개념은 새 페이지에 번호를 이어서 표시하고 순환소수 식의 분자는 MathML로 분모 위에 표시한다.
- 이어서 확인할 기출 경로는 SASMO의 2024·2025 공식 회차별 학년 목록과 Math Kangaroo Grade 5–6의 2025 무료 시험지다. SASMO 본문은 과정 등록 화면에서 접근을 제어한다. Math Kangaroo는 공식 목록에 시험지·정답표·해설을 따로 제공하며 공개 재게시 권한을 별도로 다룬다. [SASMO 2025](https://sasmo.simcc.org/courses/sasmo-past-papers-year-2025/) · [Math Kangaroo Grade 5–6](https://mathkangaroo.org/mks/practice/grades-5-6/) · [Math Kangaroo 시험지 사용 정책](https://mathkangaroo.org/mks/wp-content/uploads/2026/11/Policy-for-Math-Kangaroo-Test-Paper-Use-and-Copyright.pdf)
- Pages 실행 `48898500796`에서 `cdbe667c3`을 배포했다. 변경 공개 파일 15개의 SHA-256이 일치한다. 공개 결과에서 처음 42회차를 확인한 뒤 HTTP 429 대기 시간을 두고 나머지 18회차를 이어 검사했다. 채점 대상 1,339문항의 교재 링크와 2025 AMC 12 A의 무효 1문항을 확인했다. 마지막 7문항의 세 언어 복귀 21경로와 님 게임의 연습·재확인 12문항도 공개 화면에서 확인했다. 외장 `contest-all-recent-report-links-20261212-live-cooldown.log`, `contest-last-seven-*-20261212-live-cooldown.log`에 검수 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48898500796)
- Grade 7 `7.NS.A` 공개 모의고사·교재 및 정식 진단의 잠금 관련 검사 57건을 별도로 통과했다. 정식 진단은 독립 교사 검토, 인증 응시와 학생 파일럿을 기다린다.
- SASMO 공식 과정 8개와 Math Kangaroo 2025 공식 시험지 상품 3개를 확인했다. SASMO는 일곱 학년 필터로 새 주소와 기존 2019 G6 항목을 확인했고, Math Kangaroo는 Grade 5–6·7–8·9–10에서 세 언어로 기출 버튼과 수동 채점을 확인했다. Math Kangaroo 초안에서 320px 채점 입력 칸의 가로 넘침을 바로잡았다. 적용 전 검수본은 외장 `sasmo-official-boarding-links-20261212-candidate.patch`, `kangaroo-official-2025-20261212-candidate.patch`와 `next-contest-official-intake-20261212.md`에 있다. [SIMCC 공식 과정](https://sasmo.simcc.org/courses/) · [Math Kangaroo Grade 7–8](https://mathkangaroo.org/mks/practice/grades-7-8/) · [Math Kangaroo Grade 9–10](https://mathkangaroo.org/mks/practice/grades-9-10/)

### 2026-12-12 · 회전·색칠과 기출별 교과 차시

- 「회전해서 같은 색칠 세기」를 내 공부에 등록했다. 세 언어의 개념 설명 2개, 연습 8문항, 재확인 4문항과 정사각형 그림을 제공한다. 2021년 가을 AMC 10 B 24번과 AMC 12 B 20번을 교재에 연결했다. 창작 문항의 정답 12개를 회전으로 겹치는 배치를 열거해 검산했다.
- 2021년 가을 AMC 10 B 21번·AMC 12 B 19번은 같은 원 위 정다각형의 교점, 2019 AMC 12 B 11번은 직육면체 모서리의 연장선, 2021년 가을 AMC 10 B 12번은 세 수의 제곱 차, 2021년 봄 AMC 12 A 20번은 포물선의 초점과 준선에 연결했다. 2020 AMC 12 A 9번은 삼각함수의 교점, 2023 AMC 12 A 25번은 복소수의 거듭제곱, 2023 AMC 10 B 16번은 자릿수를 뒤집어 짝짓는 예에 연결했다. 해당 차시와 경시 교재에서 세 언어의 창작 예를 보강했다.
- 60회차 1,340문항의 직접 교재 연결은 1,333개다. AMC 8은 200/200, AMC 10은 448/450, AMC 12는 445/450, AIME는 240/240이다. 남은 7개는 외장 `contest-concept-links-remaining-20261212-after-rotation.tsv`에 기록했다.
- 회귀 검사 239건, 320px 세 언어의 같은 기출 회차·문항 복귀 30경로, 새 교재의 12문항 채점·재확인, 내 공부 등록을 확인했다. A4 30종 228쪽을 검수했다. 복소수의 몫은 분자와 분모를 위아래로 표시한다. 외장 `contest-rotation-and-courses-20261212-*`와 `verify-contest-rotation-and-courses-*-20261212.cjs`를 사용했다.
- Pages 실행 `48897328238`에서 `570e10817`을 배포했다. 공개 파일 16개의 SHA-256이 커밋과 일치한다. 공개 화면에서 세 언어의 회차·문항 복귀 30경로와 회전 교재의 12문항 채점 및 재확인, 내 공부 등록을 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48897328238)

### 2026-12-12 · AMC 8 기출 200문항의 개념 교재 연결

- 「조건에 맞게 거꾸로 계산하기」를 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 2개, 지필드 연습 8문항과 재확인 4문항을 제공한다. 2020 AMC 8 22번은 규칙별로 가능한 입력을 거꾸로 찾는 연습, 2022 AMC 8 11번은 조각 수의 증가로 처음 길이를 구하는 연습으로 연결했다.
- 최근 60회차 1,340문항 중 1,323개가 개념 교재에 직접 연결된다. AMC 8은 200/200, AMC 10은 444/450, AMC 12는 439/450, AIME는 240/240이다. 남은 17개는 외장 `contest-concept-links-remaining-20261212-after-reversing.tsv`에 기록했다. 다음 후보는 님 게임, 같은 원에 내접하는 정다각형의 교차, 정육면체의 회전과 색칠, 삼각함수 교점, 포물선의 초점과 준선이다. 창작 예와 검산은 `contest-advanced-next-candidates-20261212.md`에 있다.
- 회귀 검사 238건을 통과했다. 320px에서 세 언어의 오답·미응답과 같은 회차 복귀 6경로, 연습·재확인 12문항과 내 공부 등록을 검수했다. 학생용·교사용 A4 6종 39쪽을 렌더링해 갈래 그림과 여백을 확인했다.
- 공개 미국 교과의 Pre-Algebra, Algebra 1, Geometry, Algebra 2, Precalculus에서 학생용과 교사용 각각 109차시·218문항의 영어·싱가포르 중국어 본문을 확인했다. 한국어를 포함한 다섯 과정의 삼언어 인쇄 30조합도 첫 네 쪽을 A4로 검수했다. 외장 `curriculum-workbook-text-complete-live-20261212.log`와 `workbook-localization-live-20261212`에 기록했다.
- 점수별 또는 구간별 응시 인원 자료가 남은 회차는 2026 AMC 10 A·B와 AMC 12 A·B, 2019 AMC 10 A, 2022 AIME I·II, 2020 AIME II, 2019 AIME II다. 최근 60회차 기준 백분위 경계는 전부 28회차, 일부 20회차, 미등록 12회차다.
- SASMO와 Math Kangaroo 공개 경로 검사 20건을 통과했다. SASMO 비공개 2019 G6 원고·자료로 실행하는 6건은 해당 파일을 이번 검사에 연결하지 않아 검사 범위에서 제외했다. 최신 로그는 외장 `sasmo-kangaroo-current-scope-20261212.log`에 있다.

- Pages 실행 `48895385802`에서 `300c28ca0`을 배포했다. 공개 파일 7개의 SHA-256이 커밋과 일치한다. 공개 320px에서 세 언어의 같은 회차·문항 복귀 6경로와 지필드 교재 12문항 채점 및 재확인, 내 공부 등록을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48895385802)
- 다음 「회전해서 같은 색칠 세기」는 외장 `contest-rotation-colouring-workbook-20261212.jsfrag`에 세 언어로 작성했다. 정다각형과 정육면체를 회전할 때 그대로인 색칠 수를 평균 내는 원리를 다룬다. 창작 연습 8문항과 재확인 4문항을 회전으로 겹치는 배치를 직접 나열해 검산했다. 세 언어의 320px 채점과 A4 학생용·교사용 6종 39쪽을 확인했다. 2021년 가을 AMC 10 B 24번과 AMC 12 B 20번 연결 및 내 공부 등록이 남았다.

### 2026-12-12 · 부분분수와 대칭 전략

- 「부분분수와 소거되는 합」과 「대칭 전략과 바둑판 색칠」을 내 공부에 등록했다. 교재마다 한국어·영어·싱가포르 중국어의 개념 2개, 지필드 연습 8문항과 재확인 4문항을 제공한다. 유리식을 부분분수로 나누어 합의 양 끝에 남는 항을 찾고, 중점 대칭·바둑판 색칠로 배치의 상한과 하한을 구한다. 수식은 MathML로 표시하고 한 줄에 긴 부분분수 식은 두 줄로 나눈다.
- 2019 AMC 10 A 24번과 2025 AMC 10 B 15번은 부분분수 교재에 연결했다. 2020 AMC 10 B 16번과 AMC 12 B 14번, 2023 AMC 10 B 10번과 AMC 12 B 5번, 2026 AMC 8 15번은 대칭 전략 교재에 연결했다. 마지막 문항은 면을 맞댄 정육면체의 인접 관계를 색칠해 확인한다. [2020 AMC 10 B 16번](https://live.poshenloh.com/past-contests/amc10/2020B/problem/16) · [2026 AMC 8 15번](https://live.poshenloh.com/past-contests/amc8/2026/problem/15)
- 2025 AMC 12 A 19번은 세 근과 계수의 관계, 2021년 봄 AMC 10 B 15번은 역수의 거듭제곱 합, 2024 AMC 12 A 13번은 지수식의 두 항을 바꾸는 대칭 예로 연결했다. 각 방법의 지필드 예를 Algebra 2 차시에 세 언어로 보강했다.
- 60회차 1,340문항 중 1,321개가 개념 교재에 직접 연결된다. AMC 8은 198/200, AMC 10은 444/450, AMC 12는 439/450, AIME는 240/240이다. 남은 19개는 외장 `contest-concept-links-remaining-20261212-after-strategy.tsv`에 기록했다.
- 회귀 검사 236건을 통과했다. 화면 폭 320px에서 세 언어의 기출 오답·미응답과 교재 복귀 30개 경로, 두 교재의 연습·재확인 24문항, 내 공부 등록을 확인했다. A4 21종 162쪽을 렌더링해 인쇄 여백과 분수·그림을 확인했다. 검수 파일은 외장 `contest-partial-fractions-and-strategy-20261212-*`와 `verify-contest-partial-fractions-and-strategy-*-20261212.cjs`다.

- Pages 실행 `48894345904`에서 `c8966a44f`를 배포했다. 공개 파일 10개의 SHA-256이 커밋과 일치한다. 공개 320px 화면에서 세 언어로 기출 오답·미응답과 교재 복귀 30경로, 두 교재의 연습·재확인 24문항과 내 공부 등록을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48894345904)

### 2026-12-12 · 완전제곱수·완전세제곱수와 제곱근, 그래프의 구간과 누적값

- 「완전제곱수·완전세제곱수와 제곱근」과 「그래프의 구간과 누적값」을 내 공부에 등록했다. 각 교재는 한국어·영어·싱가포르 중국어 개념 2개, 연습 8문항과 재확인 4문항으로 구성했다. 제곱근 교재에는 수의 나선 그림과 MathML 겹제곱근 분수, 그래프 교재에는 시간에 따른 높이와 기준선을 그렸다.
- 제곱수·제곱근 교재는 2018 AMC 8 25번, 2026 AMC 8 9번, 2021년 봄 AMC 10 B 8번, 2025 AMC 10 A 5번, 2020 AMC 12 B 1번, 2021년 봄 AMC 12 A 2번의 오답에 연결했다. 그래프 교재는 2023 AMC 8 9번과 2025 AMC 8 7번에 연결했다. 범위, 홀수의 합, 겹제곱근과 부호, 시간 구간, 누적 인원을 실제 풀이에 맞춰 문항별로 지정했다.
- 2024 AMC 10 A 1번, 2024 AMC 12 A 1번, 2023 AMC 12 A 12번은 Algebra 2 「곱의 구조를 찾아 인수분해하기」에 연결했다. 세제곱의 합과 차, 일정한 간격을 가진 세제곱의 차를 더하는 예를 세 언어로 보강했다. 제곱의 합과 정수의 합의 분수도 분자와 분모로 나누어 표시한다.
- 최근 60회차 1,340문항 중 직접 교재 연결은 1,311개다. AMC 8은 197/200, AMC 10은 439/450, AMC 12는 435/450, AIME는 240/240이다. 남은 29문항은 외장 `contest-concept-links-remaining-20261212-after-powers.tsv`에 있다.
- 회귀 검사 231건을 통과했다. 320px 세 언어에서 기출과 교재 사이의 복귀 33경로, 새 교재의 연습·재확인 24문항, 내 공부 등록과 겹제곱근·그래프를 검수했다. A4 15종 102쪽을 렌더링해 여백·수식·그래프를 확인했다. 기록은 외장 `contest-powers-and-graphs-20261212-*`과 `verify-contest-powers-and-graphs-routes-20261212.cjs`에 있다.

- Pages 실행 `48892845317`에서 `008d7de66`을 배포했다. 공개 파일 10개의 SHA-256이 커밋과 일치했다. 공개 320px에서 세 언어의 기출 오답·미응답과 교재 복귀 33경로, 두 새 교재의 연습·재확인 24문항, 동치 분수, MathML 겹제곱근과 그래프, 내 공부 등록을 재검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48892845317)
- 다음 「부분분수와 소거되는 합」과 「대칭 전략과 바둑판 색칠」을 외장에 세 언어로 작성했다. 각 교재는 개념 2개, 창작 연습 8문항과 재확인 4문항으로 구성했다. 분수식·유한합·무한합의 MathML, 두 색으로 칠한 판을 도입했다. 24개 답을 대입, 직접 합산, 그래프의 최대 짝짓기와 닫힌 경로 탐색으로 검산했다. 320px 세 언어 채점과 A4 12종 78쪽을 검수했고, 길었던 세 부분분수 등식은 두 줄로 바꾸어 인쇄 카드 안으로 맞췄다. 외장 파일 이름은 `contest-partial-fractions-*`, `contest-symmetry-strategy-*`다.
- 다음 연결 후보는 2019 AMC 10 A 24번, 2025 AMC 10 B 15번, 2020 AMC 10 B 16번·AMC 12 B 14번, 2023 AMC 10 B 10번·AMC 12 B 5번, 2026 AMC 8 15번이다. 실제 풀이와 창작 교재의 대응은 각 `*-candidates-20261212.md`에 기록했다. 두 교재의 내 공부 등록과 7문항 연결은 남아 있다.

### 2026-12-12 · 벡터의 합과 내적으로 길이 구하기

- 「벡터의 합과 내적으로 길이 구하기」를 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 2개, 연습 8문항과 재확인 4문항을 제공한다. 이동 벡터와 정삼각형의 수선 그림을 넣고, 이동의 합, 꼭짓각의 이등분선, 외심을 원점으로 둔 수심, 수직 투영과 공간 벡터의 내적을 설명한다.
- 2020 AIME I 15번, 2023 AIME I 12번, 2026 AIME I 14번과 2021년 가을 AMC 12 A 13번(보관 코드 C), 2024 AMC 12 A 7번·B 23번의 오답에서 이 교재로 연결한다.
- 2022 AMC 8 20번과 2023 AMC 12 A 23번의 정수 하한과 등호 조건은 최댓값·최솟값 교재에, 2024 AMC 8 14번의 최단 거리는 점화식 교재에, 2021년 가을 AMC 12 B 10번(보관 코드 D)의 현은 Geometry 중심각 차시에 연결했다. 각 교재에 실제 풀이 방법을 설명하는 지필드 예를 세 언어로 보강했다.
- 최근 60회차 1,340문항 중 직접 교재 연결은 1,300개다. AMC 8은 193/200, AMC 10은 436/450, AMC 12는 431/450, AIME는 240/240이다. 남은 40문항은 외장 `contest-concept-links-remaining-20261212-after-vectors.tsv`에 있다.
- 회귀 검사 228개를 통과했다. 320px 브라우저에서 세 언어의 오답·미응답 교재 열기와 같은 문항 복귀 30경로, 새 교재 12문항의 연습·재확인 채점, 동치 소수 5.6과 내 공부 등록을 검수했다. 영어·한국어 일부 A4에서 개념 설명 아래가 잘려 문장을 줄이고 인쇄 높이 회귀 검사를 추가했다. 다시 렌더링한 A4 15종 105쪽의 여백과 수식·그림을 확인했다. 외장 `contest-vector-geometry-20261212-*` 및 `verify-contest-vector-geometry-*-20261212.cjs`에 있다.
- 다음 「완전제곱수·완전세제곱수와 제곱근」은 외장 `contest-perfect-powers-workbook-20261212.jsfrag`에 세 언어로 작성했다. 개념 2개, 연습 8문항·재확인 4문항, 수의 나선 그림과 MathML 겹제곱근 분수가 들어 있다. 12문항의 답을 범위 나열, 나선 생성, 제곱근·방정식 계산으로 검산했고 세 언어 320px 채점과 A4 6종 39쪽을 확인했다. 실제 풀이를 대조한 기출 후보 6개는 `contest-perfect-powers-candidates-20261212.md`에 있다.

- Pages 실행 `48890998929`에서 `d9c2bc515`를 배포했다. 공개 파일 10개의 SHA-256이 커밋과 일치했다. 공개 320px에서 세 언어의 오답·미응답 교재 열기, 같은 회차·문항 복귀 30경로, 벡터 교재 12문항 채점과 내 공부 등록을 재검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48890998929)
- 「그래프의 구간과 누적값」도 외장에 세 언어 초안을 작성했다. 시간 그래프에서 조건을 만족하는 구간을 찾고 누적 인원으로 특정 범위의 인원을 구한다. 예와 연습 8문항·재확인 4문항의 답을 별도 계산으로 대조했다. 세 언어의 모바일 채점과 A4 6종 39쪽을 검수했다. 파일은 `contest-reading-graph-ranges-workbook-20261212.jsfrag`와 `verify-contest-reading-graph-ranges-draft-20261212.cjs`다. 2023 AMC 8 9번과 2025 AMC 8 7번의 풀이를 `contest-reading-graph-ranges-candidates-20261212.md`에 정리했다. 두 초안의 내 공부 등록과 기출 오답 연결이 남았다.

### 2026-12-12 · 조건부확률과 기댓값

- 「조건부확률과 기댓값」을 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 설명 2개, 연습 8문항과 재확인 4문항을 담았다. 조건을 만족하는 집단을 분모로 쓰고, 사건별 기댓값을 합하거나 처음 결과를 기준으로 기다리는 횟수를 계산한다. 2019 AMC 8 15번, 2021년 가을 AMC 12 B 23번(보관 코드 D), 2025 AMC 12 B 18번의 오답을 교재로 연결했다.
- 2022 AMC 12 B 12번은 두 주사위의 여사건, 2023 AMC 12 B 16번은 동전 금액의 나머지, 2022 AIME I 3번은 이등변삼각형의 밑변 중점, 2026 AIME II 6번은 원과 포물선의 접점에서 생기는 중근 차시로 연결했다. 네 교재에는 실제 풀이 방법을 가르치는 지필드 창작 예를 세 언어로 보강했다.
- 개념 교재에 직접 연결된 기출은 60회차 1,340문항 중 1,290개다. AMC 8은 191/200, AMC 10은 436/450, AMC 12는 426/450, AIME는 237/240이다. 나머지 50문항의 회차와 태그는 외장 `contest-concept-links-remaining-20261212-after-expectation.tsv`에 있다.
- 회귀 검사 225개를 통과했다. 로컬 Chrome 320px에서 세 언어의 오답·미응답 교재 열기와 복귀 21경로, 새 교재 연습과 재확인 12문항의 채점 및 내 공부 등록을 확인했다. A4 18종 126쪽을 렌더링해 문항·수식과 여백을 검사했다. 외장 `contest-conditional-expectation-20261212-*`과 `verify-contest-conditional-expectation-*-20261212.cjs`에서 재검수할 수 있다.
- 다음 AIME 3문항에는 벡터의 합·내적, 외심에서 본 수심, 정삼각형의 넓이 분해가 필요하다. 외장 `contest-aime-remaining-geometry-20261212.md`에 세 창작 예의 길이와 좌표 검산을 추가했다. 영어 원책자 4회차 11문항 대조, 번역 시험지 60회차의 게시 권한, 공식 인원 분포 9회차, Grade 7 유리수 정식 진단의 독립 승인과 학생 파일럿, SASMO·Math Kangaroo 자료 확대가 남아 있다.

- Pages 실행 `48888126026`에서 `0acda839e`를 배포했다. 공개 파일 11개의 SHA-256이 커밋과 일치했다. 공개 320px에서 세 언어의 오답·미응답 교재 열기와 같은 문항 복귀 21경로, 새 교재 연습·재확인 12문항 채점과 내 공부 등록을 확인했다. 경시 교재 21종의 세 언어·두 용도 A4 조합 126개에서 가로 넘침이 없었다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48888126026)
- 다음 「벡터의 합과 내적으로 길이 구하기」는 외장 `contest-vector-geometry-workbook-20261212.jsfrag`에 작성했다. 세 언어의 개념 2개, 이동 벡터·정삼각형 수선 그림, 연습 8문항과 재확인 4문항을 담았다. 12개 정답을 성분과 직교 조건으로 독립 검산하고, 320px 채점과 동치 소수, 학생용·교사용 A4 39쪽을 확인했다. 2020 AIME I 15번, 2023 AIME I 12번, 2026 AIME I 14번 연결 및 내 공부 등록이 남았다. AMC 8의 나머지 9문항 풀이 방법은 외장 `contest-amc8-remaining-methods-20261212.md`에 있다.
- 최근 60회차의 점수별 또는 구간별 인원 자료는 51회차에 있다. 9회차의 인원 분포가 남았고, 공식 백분위 점수 경계는 전부 28회차, 일부 20회차, 미확보 12회차다. Aside에서 본 MAA 성적표 학년도 목록은 2025–26까지다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-12 · 삼각형의 내접원과 넓이

- 「삼각형의 내접원과 넓이」를 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 2개, 연습 8문항과 재확인 4문항을 제공한다. 내심에서 세 변까지의 거리, 접점까지의 길이, 헤론 공식, 내심과 외심 사이 거리의 오일러 관계를 다룬다. 내접원과 넓이를 쓰는 기출 5문항의 결과에 교재 링크를 연결했다.
- 2025 AMC 8 24번은 코사인으로 수평 거리 구하기에 연결했다. 2026 AMC 10 A 23번과 2022 AMC 12 B 6번은 바닥 함수와 천장 함수 교재에 연결했다. 이 교재에서 연속한 정수에 든 배수의 개수를 세는 이유와 예를 세 언어로 보강했다.
- 개념 교재에 직접 연결된 기출은 60회차 1,340문항 중 1,283개다. AMC 8은 190/200, AMC 10은 436/450, AMC 12는 422/450, AIME는 235/240이다. 남은 57문항의 회차와 개념 태그는 외장 `contest-concept-links-remaining-20261212-after-incircle.tsv`에 기록했다. 회귀 검사 222건이 통과했다.

- Pages 실행 `48885264044`에서 `6094432f4`를 배포했다. 공개 파일 9개가 커밋과 일치했다. 공개 320px에서 세 언어의 기출 8문항 교재 열기·복귀 24경로와 내접원 교재 12문항의 연습·재확인을 확인했다. 로컬 A4 60쪽에서 내접원 학생용과 교사용, 바닥 함수 교재 세 언어의 예를 대조했다. 외장 `contest-triangle-centres-20261212-*`과 `contest-triangle-centres-linked-floor-pdfs`에 검수가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48885264044)
- 경시 개념 교재 20종을 세 언어의 학생용·교사용 A4 120개 조합으로 점검하니, 입체도형의 4번이 중국어에서 가로로 10.3px 벗어났다. 인쇄 시 두 문항 열의 폭을 일정하게 유지해 가로 넘침 2건이 0건이 됐다. 해당 학생용·교사용 A4 13쪽을 렌더링해 여백을 대조했다. 단원 교재 화면과 인쇄의 회귀 검사 51건을 통과했다. 검수는 외장 `audit-contest-workbook-a4-width-20261212.cjs`, `contest-workbook-a4-width-20261212-*.log`, `contest-workbook-solid-a4-width-20261212-pdfs`에 있다.
- 인쇄 열 너비 수정 커밋 `16a6d212e`는 Pages 실행 `48886069398`에서 확인했다. 공개 HTML·CSS가 커밋과 일치하고 입체도형과 내접원 교재의 세 언어·두 용도 12개 조합에서 인쇄 열과 문항 안쪽이 가로로 넘치지 않았다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48886069398)
- 다음 「조건부확률과 기댓값」은 외장 `contest-conditional-expectation-workbook-20261212.jsfrag`에 연습 8문항과 재확인 4문항을 세 언어로 작성했다. 12개 답을 실제 표본과 인접한 쌍의 경우로 검산하고, 세 언어의 320px 채점과 재확인, 학생용·교사용 A4 6종 39쪽을 확인했다. 기출 3문항 연결과 내 공부 등록이 남았다. 후보와 검수는 `contest-conditional-expectation-candidates-20261212.md`, `verify-contest-conditional-expectation-draft-20261212.cjs`에 있다. 직접 교재 연결이 남은 AIME 5문항의 중심 풀이도 `contest-aime-remaining-geometry-20261212.md`에 정리했다.

### 2026-12-12 · 오답별 교재와 원의 방멱

- 경시 결과에서 개념 교재가 연결된 오답과 미응답에 해당 교재 링크를 표시한다. 교재를 새 탭에 열어 원래 회차의 답안과 채점 결과를 보존한다. 교재에 연도·회차·학년·문항 번호와 선택 언어를 전달한다. 두 개념이 섞인 2019 AMC 8에서 11번은 포함배제 교재, 25번은 중복조합 교재로 열렸다. 연결 교재가 없는 15번에는 원본 문항·해설이 표시된다.
- 「원의 방멱과 근축」을 내 공부에 등록했다. 세 언어로 개념 2개, 연습 8문항·재확인 4문항을 제공한다. 원 안팎에서 현·할선·접선의 길이 관계를 확인하고, 두 원에 대한 방멱이 같은 직선을 구한다. 2019 AIME I 15번, 2021 AIME I 13번, 2023 AIME II 9번을 직접 연결했다.
- 60회차 1,340문항 중 1,275개가 개념 교재에 직접 연결된다. AMC 8은 189/200, AMC 10은 435/450, AMC 12는 419/450, AIME는 232/240이다. 남은 65문항은 외장 `contest-concept-links-remaining-20261212-after-circle-power.tsv`에 있다. 자동 검사 220건이 통과했다.

- 로컬 320px에서 AIME 3회차의 방멱 교재, AMC 8의 서로 다른 두 교재, AMC 10의 Geometry 지정 차시를 세 언어로 열어 18경로를 확인했다. 원래 결과 탭의 표시가 유지되고 교재의 복귀 주소에 연도·회차·문항 번호가 전달된다. 방멱 교재 학생용·교사용 A4 6종 39쪽도 대조했다. 외장 `contest-circle-power-20261212-*`와 `verify-contest-circle-power-*-20261212.cjs`에 검수 자료가 있다.
- Pages 실행 `48883974030`에서 `af84b70f5`을 배포했다. 공개 파일 10개가 커밋과 일치했다. 공개 320px에서 세 언어의 오답별 교재 열기·채점·복귀 18경로와 방멱 교재 12문항의 연습·재확인 채점을 검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48883974030)
- 다음 「삼각형의 내접원과 넓이」는 외장 `contest-triangle-centres-workbook-20261212.jsfrag`에 세 언어로 작성했다. 내접원 반지름, 같은 꼭짓점에서 그은 접선의 길이, 헤론 공식, 내심과 외심 사이 거리를 다룬다. 연습 8문항과 새 재확인 4문항을 검산하고, 320px 세 언어의 채점·재확인과 소수 1.5, 내접원 그림, 학생용·교사용 A4 6종 39쪽을 검수했다. 내 공부 등록과 실제 풀이를 대조한 5문항의 연결이 남았다. 후보와 검수 파일은 `contest-triangle-centres-candidates-20261212.md`, `verify-contest-triangle-centres-draft-20261212.cjs`에 있다.

### 2026-12-12 · 포함배제와 두 가지 방법으로 세기

- 「포함배제와 두 가지 방법으로 세기」를 내 공부에 등록했다. 세 언어로 개념 2개, 연습 8문항과 재확인 4문항을 제공한다. 집합의 겹침을 벤 다이어그램으로 표시하고, 모임별 인원 수와 한 사람마다 참여한 모임 수를 더하는 두 방법을 연결한다. 실제 풀이를 대조한 기출 5문항을 이 교재에 연결했다.
- 2020 AMC 10 A 14번은 두 근의 거듭제곱 합을 구하는 점화식, 2021년 봄 AMC 10 A 24번은 평행선 사이 수직 거리, 2021년 봄 AMC 12 B 3번은 여러 연산이 겹친 유리방정식을 거꾸로 푸는 차시에 연결했다. 세 연결에 맞춰 같은 방법으로 푸는 예를 한국어·영어·싱가포르 중국어로 보강했다. 개념 교재 직접 연결은 60회차 1,340문항 중 1,272개다. AMC 8은 189/200, AMC 10은 435/450, AMC 12는 419/450, AIME는 229/240이다. 남은 68문항은 외장 `contest-concept-links-remaining-20261212-after-overlaps.tsv`에 기록했다.
- 로컬 320px에서 기출 5회차의 세 언어 교재 열기와 같은 문항으로 복귀 15경로를 확인했다. 새 권장 링크 8개, 새 교재 12문항 채점·재확인, 학생용·교사용 A4 6종 39쪽을 검수했다. 회귀 검사 164건이 통과했다. 외장 검수 파일은 `contest-overlapping-counts-20261212-*`, `verify-contest-overlapping-counts-*-20261212.cjs`다.

- Pages 실행 `48882076112`에서 `5650b427f`를 배포했다. 공개 파일 14개의 SHA-256이 커밋과 일치한다. 공개 320px에서 세 언어의 기출 5회차 교재 열기와 복귀 15경로, 교재 12문항 채점·재확인, 새 권장 링크 8개를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48882076112)
- 보강한 점화식·평행선·유리방정식 차시가 세 언어 A4 9종 81쪽에 들어가는지 확인했다. 외장 `contest-overlapping-counts-linked-lesson-pdfs`와 `verify-contest-linked-lesson-prints-20261212.cjs`에 검수 자료가 있다.
- 다음 「원의 방멱과 근축」은 외장 `contest-circle-power-workbook-20261212.jsfrag`에 개념 2개, 연습 8문항과 재확인 4문항을 세 언어로 작성했다. 12개 답을 거리 제곱과 근축 방정식으로 검산하고, 임시 교재에서 세 언어의 320px 채점·재확인과 동치 소수 4.4·음수 답, 근축 그림, 학생용·교사용 A4 6종 39쪽을 확인했다. `contest-circle-power-candidates-20261212.md`의 실제 풀이 3건을 연결하고 내 공부에 등록할 수 있다.
- 여러 영역에 오답이 있을 때 결과 상단의 개념 교재 링크는 가장 많이 연결되는 개념 하나를 연다. 오답 목록에는 원본 링크가 있다. 같은 시험의 여러 오답에서 서로 다른 지필드 교재를 곧바로 열 수 있도록 문항별 복습 링크를 추가할 범위를 확인했다.

### 2026-12-12 · 같은 것이 있는 순열과 중복조합

- 「같은 것이 있는 순열과 중복조합」을 내 공부에 등록했다. 세 언어로 개념 2개, 연습 8문항과 재확인 4문항을 제공한다. 같은 것의 자리를 고르고, 칸막이로 양의 몫과 0개를 허용하는 몫을 구별한다.
- 실제 풀이를 대조해 기출 7문항을 새 교재와 연결했다. 2021년 가을 AMC 12 B 18번(보관 코드 D)은 반복해서 제곱하는 점화식, 2022 AMC 10 B 24번은 상한을 구하고 달성하는 예, 2026 AMC 8 23번은 같은 반지름의 호를 한 바퀴로 모으는 설명에 연결했다. 60회차 1,340문항 중 개념 교재에 직접 연결된 문항은 1,264개다. AMC 8은 186/200, AMC 10은 432/450, AMC 12는 418/450, AIME는 228/240이다. 남은 76문항에서도 문항별 판서와 유사문제를 볼 수 있다.
- 새 권장 링크 10건을 확인했다. AMC 8·10·12·AIME 4회차에서 320px 세 언어로 오답→교재 채점→같은 회차·문항 복귀 12경로를 확인했다. 세 언어의 새 교재 12문항 채점과 재확인, A4 6종 39쪽과 학생용·교사용 해설 구분을 대조했다. 회귀 검사 162건이 통과했다. 검수 파일은 외장 `boarding-school-similar-practice/contest-multisets-20261212-*` 및 `verify-contest-multisets-*-20261212.cjs`다.

- Pages 실행 `48880527999`에서 `7232e39fc`를 배포했다. 공개 파일 11개의 SHA-256이 커밋과 일치했다. 공개 320px에서 세 언어의 기출→교재 채점→기출 복귀 12경로, 교재 12문항 채점·재확인과 새 권장 링크 10개를 확인했다. 직접 연결이 남은 76문항의 회차와 개념 태그는 외장 `contest-concept-links-remaining-20261212.tsv`에 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48880527999)
- 다음 「포함배제와 두 가지 방법으로 세기」는 외장 `contest-overlapping-counts-workbook-20261212.jsfrag`에 초안을 남겼다. 연습 8문항과 재확인 4문항의 정답을 집합과 연결 관계를 직접 세어 대조했다. 임시로 교재를 열어 세 언어의 320px 채점과 재확인, 벤 다이어그램, 학생용·교사용 A4 6종 39쪽을 확인했다. 실제 풀이를 확인한 기출 후보 5문항과 기존 교재 보강 후보는 `contest-overlapping-counts-candidates-20261212.md`에 있다. 검수는 `verify-contest-overlapping-counts-draft-20261212.cjs`로 재현할 수 있다. 내 공부 등록, 기출 연결과 정식 배포가 남았다.

### 2026-12-12 · 점화식으로 수열과 경로 구하기

- 「점화식으로 수열과 경로 구하기」를 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 2개, 연습 8문항과 재확인 4문항을 제공한다. 처음 값과 앞 항을 써서 다음 항을 구하고, 마지막 이동을 기준으로 경로 수를 센다. 경로 그림에는 지나갈 수 없는 좌표를 표시했다.
- 실제 풀이에서 점화식을 쓰는 기출 9문항을 이 교재와 연결했다. 나머지 기출 6문항은 짝짓기, 약수의 쌍, 피타고라스 정리, 고리의 넓이, 코사인으로 수평 거리 구하기에 연결했다. 기존 기하 교재에는 세 언어로 계산 예와 설명을 보강했다. 최근 60회차 1,340문항 중 1,254개가 개념 교재로 직접 연결된다. AMC 8은 184/200, AMC 10은 429/450, AMC 12는 416/450, AIME는 225/240이다. 남은 86문항에서도 문항별 판서와 유사문제를 볼 수 있다.
- 2020 AMC 8 21번, 2026 AMC 10 B 24번, 2021 AIME II 8번, 2020 AIME II 6번에서 320px 세 언어의 기출→교재 채점→같은 회차·문항 복귀 12경로를 확인했다. 새 기출 권장 링크 15건, 세 언어의 교재 12문항 채점과 동치 분수, 학생용·교사용 A4 6종 39쪽도 확인했다. 회귀 검사 160건이 통과했다. 검수 파일은 외장 `boarding-school-similar-practice/contest-recurrence-20261212-*` 및 `verify-contest-recurrence-*-20261212.cjs`다.

- Pages 실행 `48878613873`에서 `c93da1167`을 배포했다. 공개 파일 11개의 SHA-256이 커밋과 일치한다. 공개 320px에서 기출 복귀 12경로와 세 언어의 교재 12문항 채점·재확인을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48878613873)
- 다음 「같은 것이 있는 순열과 중복조합」의 세 언어 교재 초안과 실제 풀이를 대조한 기출 후보 7문항을 외장에 보관했다. 연습 8문항·재확인 4문항을 순열과 정수해 직접 나열로 검산했다. 임시로 교재를 열어 세 언어 320px 화면의 채점·재확인과 칸막이 그림, 학생용·교사용 A4 6종 39쪽을 확인했다. 내 공부 등록, 기출 연결과 배포가 남았다. 외장 원고는 `contest-multisets-workbook-20261212.jsfrag`, 후보는 `contest-multisets-candidates-20261212.md`, 검수는 `verify-contest-multisets-draft-20261212.cjs`에 있다.

### 2026-12-12 · 짝을 지어 계산하고 경우 세기

- 「짝을 지어 계산하고 경우 세기」를 내 공부에 등록했다. 한국어·영어·싱가포르 중국어로 개념 2개, 연습 8문항, 재확인 4문항을 제공한다. 항을 묶어 합을 구하는 방법과, 함께 고를 수 없는 수를 짝지어 가능한 개수의 상한을 찾는 방법을 연습한다. 관련 기출 10문항을 풀이와 대조하여 이 교재에 연결했다.
- 기출 10문항을 기존 교재에 더 연결했다. 연산 순서와 식 대입 4개, 반복 시행의 점화식 2개, 원호·입체 대각선·삼각함수 항등식·음수 뺄셈 각 1개다. 60회차 1,340문항 중 개념 교재 직접 연결이 1,219개에서 1,239개로 늘었다. AMC 8은 181/200, AMC 10은 424/450, AMC 12는 412/450, AIME는 222/240이다. 남은 101개도 문항별 판서와 유사문제를 볼 수 있다.
- 새 교재 12문항을 검산했다. 2025 AMC 8 15번, 2019 AMC 12 B 8번, 2023 AMC 8 3번, 2026 AMC 12 B 7번에서 오답→교재 채점→같은 기출 복귀를 320px 세 언어 12경로로 확인했다. 짝짓기 연습과 재확인, 세로 분수, 내 공부 추가도 확인했다. 학생용·교사용 A4 6종 39쪽을 검수했으며 회귀 검사 153건이 통과했다. 외장 자료는 `boarding-school-similar-practice/contest-pairing-20261212-*`다.

- 새 기출 권장 링크 20건을 회차와 문항을 바꿔 가며 열어 모두 대조했다. Pages 실행 `48876942766`에서 `cd6a02f0b`를 배포했다. 공개 파일 7개의 SHA-256 일치, 공개 320px의 세 언어 기출 복귀 12경로, 짝짓기 교재의 세 언어 연습 8문항과 재확인 4문항 채점을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48876942766)
- 다음 「점화식으로 수열과 경로 구하기」는 외장 `contest-recurrence-workbook-20261212.jsfrag`에 세 언어 초안을 보관했다. 실제 풀이에서 점화식을 쓰는 기출 후보 9문항과 제외 근거는 `contest-recurrence-candidates-20261212.md`에 있다. 12문항을 검산하고 `verify-contest-recurrence-draft-20261212.cjs`로 기존 교재에 임시 연결해 세 언어의 320px 채점·재확인, 동치 소수 4.5, 금지 지점 격자와 A4 6종 39쪽을 확인했다. 내 공부 등록, 기출 오답 연결과 정식 배포가 남았다.

### 2026-12-12 · 평행이동·회전·대칭이동과 삼각형의 각

- 지필드 교재 「평행이동·회전·대칭이동」과 「삼각형의 내각·외각과 이등변삼각형」을 내 공부와 기출 복습에 추가했다. 각각 세 언어로 개념 2개, 연습 8문항, 재확인 4문항을 담았다. 대칭 격자에서 고정되는 칸과 새로 칠할 칸을 구분하고, 이등변삼각형 그림에는 주어진 40° 각과 같은 길이의 두 변을 표시했다.
- 기출 풀이에서 실제로 좌표·도형을 이동하는 10문항과 내각·외각 또는 이등변삼각형 각을 구하는 6문항에 직접 교재를 연결했다. 회차와 문항 번호로 연결점을 제어해 ‘대칭’이 붙은 게임이나 대수 문항에 도형 교재가 자동으로 붙지 않는다. 모의고사를 여는 경로의 기존 문항 분류와 회차·문항 정보도 확인했다.
- 최근 60회차 1,340문항 중 직접 교재 연결은 1,203개에서 1,219개로 늘었다. AMC 8은 172/200, AMC 10은 417/450, AMC 12는 408/450, AIME는 222/240이며 남은 121문항에도 문항별 판서와 유사문제가 있다.
- 2023 AMC 8 2번, 2021년 봄 AMC 12 B 5번, 2023 AMC 10 B 7번, 2020 AIME I 1번을 한국어·영어·싱가포르 중국어의 320px에서 채점하고 같은 기출로 복귀했다. 새 문항 24개 정답을 검산하고, 학생용·교사용 A4 12종 78쪽에서 그림과 여백을 확인했다. 공용 각 표시 검사 결과는 0건이다. 수정본 회귀 검사 151건이 통과했다. 외장 검수 자료는 `boarding-school-similar-practice/contest-plane-geometry-20261212-*`다. 교수설계, 지필드 각도 표시·교재 디자인, Aside, PDF 스킬을 사용했다.
- 다음은 짝을 지어 식을 정리하는 문항과 두 수를 한 쌍으로 묶어 선택의 상한을 구하는 문항이다. 지문에 ‘짝짓기’가 있어도 풀이에서 쓰는 이유가 다르면 별도 교재로 연결한다. 기존 풀이에서 후보 9문항을 확인했다.

- 일반 삼각형과 삼각함수의 각의 합 힌트가 같은 이름을 써서 기존 힌트를 덮는 문제를 배포 전에 고쳤다. 수정 커밋 `ff5181794`는 Pages 실행 `48875214417`에서 배포했다. 변경된 공개 파일 9개의 SHA-256, 공개 320px의 기출 복귀 12경로, 세 언어의 오답 힌트 6개와 A4 78쪽을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48875214417)
- 다음 「짝을 지어 계산하고 경우 세기」는 외장 `boarding-school-similar-practice/contest-pairing-workbook-20261212.jsfrag`에 세 언어 초안을 보관했다. 연습 8문항·재확인 4문항 정답을 독립 계산과 경우 나열로 검산했다. `verify-contest-pairing-draft-20261212.cjs`에서 임시로 기존 교재에 넣어 320px의 세 언어 채점·재확인, 세로 분수, 학생용·교사용 A4 6종 39쪽을 확인했다. 기출 오답과 내 공부 연결 및 정식 배포가 남았다.

### 2026-12-12 · 입체도형의 부피·구의 단면과 전개도

- 지필드 교재 「입체도형의 부피와 구의 단면」, 「전개도와 오일러의 다면체 공식」을 내 공부와 기출 오답에 연결했다. 각각 세 언어로 개념 2개, 연습 8문항, 재확인 4문항을 담았다. 구의 단면에는 중심에서 자른 평면까지의 수선과 직각 표시를, 전개도에는 정육면체의 면 번호를 넣었다. 정사각형의 대각선을 그려 교점과 안쪽 영역을 센다. 팩토리얼 교재의 인명은 ‘르장드르’로 맞췄다.
- 최근 60회차 1,340문항에서 지필드 개념 교재와 연결되는 문항이 1,186개에서 1,203개로 늘었다. AMC 8은 171/200, AMC 10은 410/450, AMC 12는 402/450, AIME는 220/240이다. 137문항은 직접 교재 연결이 남았으며 문항별 판서와 유사문제를 이용할 수 있다. 다음 후보는 선대칭·회전·이동, 삼각형 내각과 이등변삼각형, 항목을 짝지어 세는 방법이다. 폭넓은 태그는 문항의 풀이를 확인한 뒤 연결한다.
- 2026 AMC 10 B 3번, 2024 AIME I 14번, 2023 AMC 8 17번, 2023 AMC 10 A 18번의 오답에서 지필드 교재를 열고 답을 확인한 뒤 같은 기출로 복귀했다. 320px 세 언어 12개 경로와 내 공부 등록, 학생용 인쇄 시 해설 숨김을 확인했다. 신설 24개 정답을 별도 계산으로 대조했고, 회귀 검사 147개가 통과했다. A4 학생용·교사용 12종 78쪽의 여백을 검사하고 구의 단면·전개도·교점 그림 배치를 확인했다. 검수는 외장 `boarding-school-similar-practice/contest-solids-20261212-*`에 있다. 교수설계, UX Writing, 지필드 각도 표시·교재 디자인, Aside, PDF 스킬을 적용했다.

- Pages 실행 `48872491828`에서 `652dca903`을 배포했다. 공개 파일 8개의 SHA-256이 커밋과 일치했고 공개 320px의 세 언어 기출→교재 채점→같은 기출 복귀 12경로를 재검수했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48872491828)
- 메인 메뉴·경시 학습·SASMO 공개 진입·회차별 분포 추가 검사 27개가 통과했다. 외장 작업본의 부분 체크아웃에 추적 중인 PDF.js 파일 두 개를 포함한 뒤 다른 회차 PDF와 채점팩의 차단을 확인했다. SASMO 비공개 원본이 필요한 6개 검사는 이 검수에 포함하지 않았다.
- 남은 범위는 직접 교재 연결 137문항, 번역 시험지 60회차의 공개 권한 확인, 영어 원책자 4회차 11문항 대조, 응시 인원 분포 9회차, Grade 7 유리수 정식 진단의 독립 승인과 인증 응시·학생 파일럿, SASMO·Math Kangaroo의 기출 기반 학습 확대다. MAA 공개 점수표의 학년도 선택 목록은 2025–26까지 표시된다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-12 · 자릿값·진법과 소수·약수·팩토리얼

- 「자릿값과 진법」, 「소수·약수와 팩토리얼」을 내 공부와 기출 오답에 연결했다. 교재마다 세 언어로 개념 2개, 연습 8문항, 새 재확인 4문항이 있다. 각 자리의 숫자와 자릿값을 나란히 읽는 표, 약수의 지수 선택, 팩토리얼의 끝에 붙는 0과 소인수의 지수를 다룬다.
- 최근 60회차 1,340문항 중 직접 교재 연결은 1,158개에서 1,186개로 늘었다. AMC 8은 169/200, AMC 10은 404/450, AMC 12는 397/450, AIME는 216/240이다. 자릿값·진법 10개, 소수·약수 12개, 팩토리얼 6개가 새로 연결됐고 154문항의 직접 교재 연결이 남았다.
- 2025 AMC 8 2번, 2024 AIME II 6번, 2023 AMC 8 4번, 2026 AMC 8 24번에서 세 언어의 320px 채점·교재 복귀를 검수했다. 24개 정답은 진법 변환·경우 나열·팩토리얼 직접 계산으로 대조했다. A4 12종 78쪽을 렌더링해 자릿값 표, 풀이 영역과 교사용 설명의 여백을 확인했다. 검수 자료는 외장 `boarding-school-similar-practice/contest-number-factors-20261212-*` 및 `verify-contest-number-factors-20261212.cjs`다. 교수설계, UX Writing, 지필드 교재 디자인, Aside, PDF 기준을 사용했다.
- Pages 실행 `48870591566`에서 `7fa237f6b`를 배포했다. 공개 파일 8개의 SHA-256이 배포 커밋과 일치했고, 공개 320px에서 세 언어의 기출→교재 채점→기출 복귀 12개를 확인했다. 최종 회귀 검사 145개가 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48870591566)
- 다음 「입체도형의 부피와 구의 단면」 초안 `contest-solid-measurement`는 외장 `learning/contest-foundations-workbooks.js`에 있다. 12문항 정답을 별도 계산하고 320px 세 언어 채점·재확인 열기를 확인했다. `volume`과 `sphere` 태그로 직접 연결할 수 있는 기출은 11문항이다. 학습 목록과 기출 연결, 단면 그림, 인쇄 검수가 남았다. 팩토리얼 교재의 인명 표기는 외장 원고에서 ‘르장드르’로 맞췄으며 다음 코드 배포에 포함한다. [르장드르 표기](https://worddb.net/%EB%8B%A8%EC%96%B4/%EB%9C%BB/%EB%A5%B4%EC%9E%A5%EB%93%9C%EB%A5%B4)

### 2026-12-12 · 삼각함수 항등식과 삼각형의 사인·코사인법칙

- 지필드 경시 개념 교재 「삼각함수의 항등식과 덧셈정리」와 「사인법칙과 코사인법칙」을 추가했다. 각각 한국어·영어·싱가포르 중국어로 개념 설명 2개, 연습 8문항과 새 재확인 4문항을 담았다. 삼각함수 분수 답은 음수와 동치 소수를 입력할 수 있다. 코사인법칙 그림의 60° 각호와 점 이름은 지필드 공용 그림 도구로 제작했다.
- 특수 직각삼각형은 Geometry의 삼각비 차시를 연결하고 두 특수삼각형의 변의 비와 이유를 세 언어로 보강했다. 항등식, 사인·코사인법칙, 특수 직각삼각형에 해당하는 기출을 연결했다. 최근 60회차 1,340문항 중 직접 교재로 이어지는 문항은 1,137개에서 1,158개로 늘었다. AMC 8은 164/200, AMC 10은 395/450, AMC 12는 390/450, AIME는 209/240이다. 182문항의 직접 교재 연결이 남았다. 삼각함수로만 폭넓게 분류된 기출은 적용할 개념과 차시를 문항별로 확인해야 한다.
- 2024 AMC 12 A 10번·B 22번과 2025 AMC 10 B 13번에서 세 언어로 교재를 열고, 320px 화면에서 해당 기출로 복귀했다. 새 문항 24개를 좌표·각 계산으로 검산했고 회귀 검사 143개가 통과했다. 세 언어 학생용·교사용 A4 교재 12종 78쪽과 Geometry 특수 직각삼각형 차시의 A4 세 언어 출력을 확인했다. 지필드 각 표시·교재 디자인, 교수설계, UX Writing, Aside, PDF 스킬을 적용했다. 재검수는 외장 `boarding-school-similar-practice/contest-trig-20261212-*`와 `verify-contest-trig-20261212.cjs`를 사용한다.
- Pages 실행 `48868528831`에서 `d734a7377`을 배포했다. 공개 파일 11개의 SHA-256이 배포 커밋과 일치했다. 공개 320px의 세 언어에서 두 교재의 음수 답 채점, 특수 직각삼각형 차시, 같은 기출로 복귀하는 경로 9개를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48868528831)
- 다음 「자릿값과 진법」 초안 `contest-place-value`를 외장 작업본 `learning/contest-foundations-workbooks.js`에 남겼다. 12문항 정답을 진법 변환과 경우 나열로 검산했고, 세 언어의 320px에서 채점과 재확인 열기를 확인했다. `place-value`, `number-base`에 해당하는 미연결 기출 10문항의 복습 경로와 내 공부 등록, 인쇄 검수가 남았다.

### 2026-12-12 · 바닥·천장 함수와 반복 시행 확률 복습

- 내 공부의 경시 주제와 기출 오답에서 「바닥 함수와 천장 함수」, 「반복 시행과 확률의 점화식」을 연다. 수직선에서 음수의 내림·올림을 확인하고 구간 끝값을 부등식으로 다룬다. 확률 교재는 시작 상태로 되돌아오는 경우와 현재 위치별 다음 확률을 구분하며, 한 단계의 상태 변화를 표로 제시한다. 각 교재에 세 언어로 개념 설명 2개, 연습 8문항, 재확인 4문항을 실었다.
- 최근 60회차 1,340문항 중 직접 교재로 이어지는 문항이 1,118개에서 1,137개로 늘었다. AMC 8은 164/200, AMC 10은 393/450, AMC 12는 377/450, AIME는 203/240이다. 직접 교재 연결 203문항이 남았다.
- 2025 AMC 10 B 1번과 2022 AMC 8 25번 오답에서 교재를 열어 음수와 동치 소수를 채점하고, 같은 회차·문항으로 돌아오는 동작을 320px와 세 언어로 확인했다. A4 학생용·교사용 12종 78쪽의 수직선, 분수, 표와 쪽 여백을 확인했다. 24개 정답은 별도 계산과 경우 나열로 대조했다. 외장 `boarding-school-similar-practice/contest-floor-recursive-20261212-*`와 `verify-contest-floor-recursive-20261212.cjs`에 검수 근거가 있다. 교수설계, UX Writing, 지필드 교재 디자인, Aside, PDF 스킬을 적용했다.
- Pages 실행 `48865683748`에서 `580a3d584`를 배포했다. 공개 파일 9개의 SHA-256과 두 경로의 공개 320px 세 언어 채점·복귀를 확인했다. 회귀 검사 141개, 수직선과 음수 입력 수정 후 관련 검사 67개가 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48865683748)
- 다음 삼각함수 범위에는 직접 연결이 없는 기출 31문항이 있다. 특수각과 삼각비, 삼각함수 항등식, 사인·코사인법칙에 해당하는 문항을 나누어 교재와 연결한다. 외장 작업본 `learning/contest-foundations-workbooks.js`에 항등식·덧셈정리 초안 `contest-trig-identities`를 남겼다. 12개 정답을 별도 계산으로 확인했고, 기출·내 공부 연결과 인쇄 검수가 남았다.

### 2026-12-12 · 넓이로 구하는 확률과 최댓값·최솟값 복습

- 지필드 경시 개념 교재 두 권을 한국어·영어·싱가포르 중국어로 추가했다. 확률 교재는 전체 영역과 조건을 만족하는 부분의 넓이, 두 독립 선택의 좌표 표현과 여사건을 다룬다. 최댓값·최솟값 교재는 부등식으로 상한·하한을 찾고 허용된 값이 그 한계에 도달하는지 확인한다. 각 교재에 개념 설명 2개, 연습 8문항, 새 재확인 4문항을 담았다.
- 최근 60회차 1,340문항 중 직접 교재로 연결되는 문항은 1,075개에서 1,118개로 늘었다. AMC 8은 163/200, AMC 10은 387/450, AMC 12는 368/450, AIME는 200/240이다. 남은 222문항은 기존 문항별 유사문제를 계속 사용할 수 있다.
- 2024 AMC 10 A 4번과 B 14번의 오답에서 교재를 열고, 답을 채점한 뒤 같은 연도·회차·문항으로 돌아오는 경로를 390px에서 세 언어로 확인했다. 두 교재를 내 공부에 담을 수 있다. 확률에서는 동치인 분수를 채점하고 풀이의 분수를 세로로 표시한다.
- 정답 24개를 별도 계산으로 대조했다. 회귀 검사 139개가 통과했고 Aside 브라우저에서 확률 그림의 설명과 답 입력을 확인했다. 세 언어의 학생용·교사용 A4 12종 78쪽을 렌더링해 문항과 그림의 배치를 검수했다. 검수 스크립트·로그·PDF는 외장 `boarding-school-similar-practice/contest-area-extrema-20261212-*` 및 `verify-contest-area-extrema-20261212.cjs`에 있다. 교수설계, UX Writing, 지필드 교재 디자인, Aside, PDF 스킬을 적용했다.
- Pages 실행 `48863601366`에서 `06759b1ad`를 배포했다. 공개 파일 8개의 SHA-256이 배포 커밋과 일치했다. 공개 390px 화면에서 2024 AMC 10 A 4번과 B 14번의 정답 확인과 기출 복귀를 세 언어로 다시 검수했다. 로컬 320px에서는 새 재확인 문항이 열리고 해설이 숨는 것을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48863601366)

### 2026-12-12 · 제곱의 차와 입체도형 복습 연결

- Algebra 2의 인수분해 차시에 두 제곱의 차를 합과 차의 곱으로 나타내고 전개해 검산하는 설명을 세 언어로 추가했다. Geometry에서는 원의 넓이·부채꼴·호의 길이와 각기둥·원기둥의 부피·겉넓이를 가르치는 기존 차시를 연결했다. 도형 종류를 알 수 없는 부피 태그는 직접 연결하지 않았다.
- 최근 1,340문항 중 교재와 연결된 문항이 1,044개에서 1,075개로 늘었다. AMC 8은 158/200, AMC 10은 373/450, AMC 12는 351/450, AIME는 193/240이다. 직접 교재로 이어지는 경로가 남은 문항은 265개다.
- 2025 AMC 8 23번, 2018 AMC 8 15번, 2019 AMC 8 9번의 오답에서 해당 차시와 복귀 경로를 확인했다. 새 인수분해 설명은 한·영·싱가포르 중국어 A4에도 들어가며, 외장 `contest-foundations-20261212-pdfs/updated-algebra2`에 세 언어 검수 PDF와 해당 차시 화면이 있다.
- Pages 실행 `48860471309`에서 `57ad8c6af`를 배포했다. 변경한 공개 파일 12개의 해시가 커밋과 일치했다. 공개 390px 화면에서 두 새 교재의 오답·연습·복귀 경로 4개와 인수분해·측정 차시 복귀 경로 3개를 세 언어로 확인했다. 경시 주제 목록에서 AIME를 고르고 교재를 내 공부에 담는 동작도 확인했다. 관련 자동 검사 87건과 기존 교과 워크북 검사 50건이 통과했다. 외장 `contest-additional-links-20261212-tests.log`, `contest-foundations-20261212-core-workbook-tests.log`, `verify-contest-foundations-20261212.cjs`에서 재검수할 수 있다. 앞선 실행은 최초 적용 시간 초과 후 최신본으로 대체됐다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48860471309)

### 2026-12-12 · 나머지와 경우의 수 오답 복습

- 「나머지와 합동식」은 음수의 나머지, 합동식을 이용한 계산, 거듭제곱 나머지의 주기를 다룬다. 「곱의 법칙과 순열·조합」은 단계마다 남은 선택, 조건이 있는 배열, 순서 없는 선택을 다룬다. 미국 교과 기준·학년 표시와 구분되는 지필드 경시 개념 교재이며, 각 교재에 개념 설명 2개, 연습 8문항, 새 재확인 4문항이 있다. 한국어·영어·싱가포르 중국어를 제공한다.
- 최근 60회차 1,340문항 중 직접 교재에 연결된 문항이 958개에서 1,044개로 늘었다. AMC 8은 154/200, AMC 10은 358/450, AMC 12는 342/450, AIME는 190/240이다. 296문항은 직접 교재 연결이 남아 있다. 중국인의 나머지 정리, 이항정리, 같은 원소가 있는 순열 태그는 해당 주제의 교재가 생길 때 연결한다.
- 내 공부의 경시 주제에서 두 교재를 담을 수 있다. 연습 화면에서 문제별 풀이를 열 수 있고, 재확인은 처음 보는 문항을 풀도록 풀이를 감춘다. 원래 회차·문항과 언어로 돌아가는 기존 경로를 사용한다.
- 24개 답을 직접 계산과 경우 나열로 검산했다. 390px Aside에서 나머지 주기 풀이를 확인했고, 세 언어의 학생용과 교사용 A4 12개를 렌더링해 78쪽의 문항·수식·여백을 확인했다. 학생용 인쇄에는 화면에서 펼친 풀이가 실리지 않는다. 검수 자료는 외장 `boarding-school-similar-practice/contest-foundations-20261212-pdfs`에 있다. 교수설계, UX Writing, Aside, PDF 스킬을 적용했다.

### 2026-12-12 · 기초 확률 오답에서 지필드 단원으로 연결

- Grade 7 「확률과 결과의 목록」에 지필드 창작 개념 설명 2개, 연습 8문항과 새 재확인 4문항을 한국어·영어·싱가포르 중국어로 추가했다. 같은 가능성의 결과, 두 결과의 순서쌍 표, 카드를 되돌려놓지 않을 때 제외하는 칸, ‘한 번 이상’을 여사건으로 세는 방법을 다룬다. 범위는 7.SP.C.7a와 7.SP.C.8a–b다. [Grade 7 확률 기준](https://www.thecorestandards.org/Math/Content/7/SP/)
- Grade 7 단원 목록과 내 공부에 추가했다. AMC 8·10·12·AIME 복습에서 기초 확률과 여사건 태그를 교재에 연결했다. 기존과 같은 방식으로 회차·문항·학년을 보존하고, 교재에서 언어를 바꿨을 때 돌아가는 링크에도 그 언어를 적용한다. 최근 60회차 1,340문항 중 교재로 직접 이어지는 문항은 924개에서 958개로 늘었다. AMC 8은 140/200, AMC 10은 331/450, AMC 12는 319/450, AIME는 168/240이며 382문항은 직접 교재 연결이 남았다.
- 12문항의 답과 분모를 각각 검산했다. 학생용 문제에는 교사용 답안이 표시되지 않는다. 세 언어의 학생용 7쪽·교사용 6쪽 A4를 렌더링해 총 39쪽의 표, 수식, 문항과 페이지 경계를 확인했다. 390px Aside에서 복원하지 않는 뽑기의 표와 입력을 확인했다. PDF 검수본은 외장 `boarding-school-similar-practice/probability-20261212-pdfs`에 있다. 교수설계, UX Writing, Aside, PDF 스킬을 적용했다.
- 관련 회귀 검사 75건이 통과했다. Pages 실행 `48855223295`에서 `ce651382e`를 배포했고, 공개 파일 12개의 SHA-256이 배포 커밋과 일치했다. 390px 공개 화면에서 2022 AMC 8 12번과 AMC 10 B 12번의 채점 결과를 새 단원에 연결했다. 세 언어로 순서쌍 표를 읽고 분수를 입력한 뒤, 언어를 바꿔 복귀하고 같은 회차를 다시 열었다. 외장 `probability-20261212-tests-final.log`, `verify-probability-20261212.cjs`에 재검수 근거가 있다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48855223295)

### 2026-12-12 · 약수·배수, 대칭이동, 내접 사각형과 유리방정식 복습

- 최대공약수·최소공배수는 Grade 6 수와 연산 학생용 교재, 대칭이동과 원에 내접하는 사각형은 Geometry, 유리방정식은 Algebra 2의 해당 차시를 연다. 도형 밖에서도 쓰이는 `symmetry`와 `transformation` 태그는 도형의 대칭이동에 공통으로 연결하지 않았다.
- 최근 60회차 1,340문항의 실제 시험지 형식과 문항 태그를 대조했다. 적어도 한 교재 경로가 있는 문항은 924개, 직접 연결이 남은 문항은 416개다. AMC 8은 135/200, AMC 10은 315/450, AMC 12는 310/450, AIME는 164/240이다. 나머지와 합동식, 기초 확률, 순열·조합·곱의 법칙 태그가 붙은 미연결 문항은 중복을 빼면 96개다. 학생용 개념 차시가 마련되는 순서로 연결한다. 스킬지도의 순서 없는 선택과 조건에 따른 배열 설명을 확인했으며, 연구 후보를 학년 기준이나 확정 선수 관계로 쓰지 않는다.
- 채점 결과에서 최대공약수(2024 AMC 8 23번), 대칭이동(2022 AMC 8 4번), 내접 사각형(2022 AMC 10 A 15번), 유리방정식(2026 AMC 10 B 4번)을 열어 학생용 교재와 정확한 차시를 확인했다. 390px에서 한국어·영어·싱가포르 중국어를 순환해 원래 회차와 문항으로 돌아왔다. 관련 회귀 검사 49건이 통과했다. 외장 검수 로그는 `report-workbook-geometry-20261212.log`다.
- Pages 실행 `48852451618`이 `5db304ed1`을 배포했다. 공개 파일 11개의 SHA-256을 커밋과 대조했다. 390px 공개 화면에서 세 언어로 채점에서 학생용 교재를 열고 같은 회차·문항·학년으로 돌아오는 경로 8종을 확인했다. 844×390 공개 화면에서는 2025 AMC 10 A 영어, AMC 12 A 싱가포르 중국어, AIME I 한국어로 기출 2번의 판서에서 유사문제를 채점한 뒤 같은 판서 단계로 돌아왔다. 앞선 `fdf658d60`은 Pages 적용 시간 초과 후 이 배포로 대체됐다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48852451618)

### 2026-12-12 · 경시 오답에서 지필드 교재 차시로 연결

- 연립방정식·거듭제곱·이차방정식은 Algebra 1, 로그·수열·복소수는 Algebra 2, 중심각과 원주각은 Geometry의 해당 차시를 연다. 평균과 중앙값은 Grade 6 자료와 통계 학생용 교재를 연다. 닮음과 도형 분해는 기존에 가르치는 항목과 같은 뜻의 기출 태그를 연결했다.
- 채점 결과에서 반복된 개념을 먼저 열고, 해당 개념을 보여 주는 문항 번호만 교과 경로에 표시한다. 후속 경시 연습에는 검토 문항 전체를 전달한다. 단원 교재에서 돌아올 때 사라지던 개념·학년·언어·회차·문항 정보도 복원한다.
- 최근 1,340문항 중 교과 경로 태그가 하나 이상 일치하는 문항이 686개에서 906개로 늘었다. AMC 8은 132/200, AMC 10은 309/450, AMC 12는 308/450, AIME는 157/240이다. 나머지 434문항은 현재 교과 그래프에 직접 대응하는 태그가 없다.
- 390px 로컬 Chromium에서 연립방정식 4·7번, 로그 2번, 복소수 8번과 수열·원주각·통계 등 6가지 기출 연결이 해당 학생용 차시나 교재를 열고 원래 경로로 돌아오는지 세 언어로 확인했다. 단원 교재·개념 경로 검사 59건이 통과했다. 교수설계와 UX Writing 스킬을 적용했다. 외장 검수 로그는 `report-workbook-routes-20261212-final.log`에 있다.

### 2026-12-12 · 경시 채점 결과에서 풀이와 연습으로 이동

- 오답·미응답 목록은 실제 문항별 유사문제 또는 관련 개념 연습이 있는 경우에 맞춰 안내한다. 최근 AMC 10·12·AIME의 유사문제를 개념 연습으로만 안내하던 문구를 교체했다. 풀이, 개념 경로, 모의고사와 후속 연습으로 이동할 때 선택한 한국어·영어·싱가포르 중국어를 유지한다.
- 844×390 로컬 Chromium에서 2025 AMC 10 A 영어, AMC 12 A 싱가포르 중국어, AIME I 한국어의 2번을 채점 결과에서 열었다. 해당 문항의 그림에 표시를 더하고 유사문제를 풀어 채점한 뒤 같은 판서 단계로 돌아왔다. 회귀 검사 118건이 통과했다. UX Writing 스킬을 사용했다. 재검수는 외장 `verify-report-learning-links-20261212.cjs`와 `report-learning-links-20261212-final.log`에 있다.
- 최근 60회차 1,340문항의 문항별 유사문제 연결과 별도로, 출처 개념 태그가 현재 보딩 교과 개념 경로의 태그와 일치하는 문항을 계산했다. AMC 8 106/200, AMC 10 238/450, AMC 12 214/450, AIME 128/240이다. 654문항은 그래프에서 직접 대응하는 태그가 없다. 연립방정식·로그·복소수·확률 등 해당 교재가 이미 있는 개념부터 연결을 넓힐 수 있다.

### 2026-12-12 · 경시 점수분포 출처 링크 점검

- 2019 AMC 10 B 점수분포는 검수 사본과 SHA-256이 같은 PDF 주소로 연결했다. 2019·2021 AIME I은 기사에서 내려받아 검수한 미국 점수표 이미지로 직접 연결했다. 기본 채점 결과와 저장한 시험지의 인원표에 같은 주소를 쓴다. 2021 AIME I은 0점과 결시를 분리할 수 없어 기존 1–15점 4,610명 자료를 사용한다. [AMC 10 B 보고서](https://mathcontest.org/sites/default/files/AMC10B-2019-Score-Distribution.pdf) · [AIME I 점수표](https://img.jingsailian.com/wp-content/uploads/2022/02/1644128800-7-1644128800.png)
- 최근 60회차 중 점수별 인원 근거는 51회차다. 2019 AMC 10 A 전국 자료를 재검색했으나 원보고서는 찾지 못했다. 당시 AIME 공지의 미국 기준점과 MAA 지부의 세계 응시 인원은 집계 범위가 달라 결합하지 않았다. 2022 AIME I의 별도 공개 평균 4.98은 다른 보존 자료의 4.82와 다르다. 둘의 표본을 확인할 수 없어 현행 중앙값 4만 표시한다. [2019 당시 공지](https://ivyleaguecenter.org/2019/03/06/2019-aime-qualification-scores/) · [2022 AIME I 자료](https://m.x-newedu.com/n/202402/17759.html)
- 출처 주소와 2019 AMC 8의 앞서 바꾼 보존 주소를 전체 자료 목록에도 반영했다. 점수·저장 기록·세 언어 브라우저 검사 53건과 전체 자료 목록 재생성 검사가 통과했다. Aside에서 AIME 점수표가 열리는 것을 확인했다. 데이터 품질 검수와 Aside 스킬을 사용했다.
- Pages 실행 `48838841056`에서 `4ece896c3`을 배포했다. 공개 HTML과 점수분포 스크립트 두 개의 SHA-256이 일치했다. 390px 공개 화면에서 세 회차의 동점 인원과 출처 링크를 한국어·영어·싱가포르 중국어로 확인했다. 두 출처 파일이 Aside에서 직접 열렸다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48838841056)

### 2026-12-12 · Grade 7 유리수 진단 수직선과 고대비 검수

- 최신 비공개 검수본을 macOS WebKit으로 캡처했다. 한국어·영어·싱가포르 중국어와 320·390px의 6개 조합에서 수직선 네 개와 각 화살표 네 개가 실제로 그려졌다. 48개 그림 영역의 픽셀과 가로 넘침을 검사했고, 같은 보기에 속한 수직선과 화살표의 배율이 일치했다. 320px 가로 이동 문제는 이전 검수본에서 해결된 상태였다.
- Chromium의 기본·강제 고대비 색을 더한 12개 조합에서 상자 크기와 그림의 선, 키보드로 응답 선택·지우기, 답안 확인 열기·닫기와 초점 복귀를 확인했다. 원고와 그림 세 개의 해시가 일치했으며 원고는 잠금 상태다. 재검수 명령과 결과는 외장 비공개 `grade7-nsa-layout-20261211/native-diagram-check`에 있다. 지필드 공용 디자인과 UI/UX Pro Max 스킬을 적용했다.
- 공개 모의고사, 언어 전환, 진단 잠금, 교사 검토와 학생용·교사용 보고서 관련 회귀 검사 58건이 통과했다. 인증된 응시와 채점은 18개 문항의 독립 검토 및 승인 후 검증한다. 스크린리더를 사용하는 학생의 검수와 실제 학생 파일럿도 남았다.

### 2026-12-12 · 경시 복습 자료 선택 로딩

- 기출 복습과 독립 학습 화면에서 선택한 연도·회차의 유사문제 파일만 읽는다. 독립 학습 화면은 문항을 열 때 해당 회차의 판서를 읽으며, 회차별 판서 파일 목록을 질문 도우미와 공유한다. 이미 읽은 파일은 페이지에서 재사용한다. 회차 변경 뒤 늦게 도착한 응답은 새 화면을 덮지 않는다.
- 2022 AIME II의 동일 경로에서 로컬 Chromium 새 세션으로 스크립트 요청을 비교했다. 기출 15번 복습은 108→59건, 독립 학습 첫 화면은 153→23건, 독립 15번 판서 바로가기는 154→30건이다. 원본 답안·채점과 기기 내 오답노트 저장 방식은 기존 경로를 사용한다. 요청별 기록은 외장 `contest-load-20261212`에 있다.
- 60회차를 순차 선택해 유사문제 파일 52개가 한 번씩 읽히고 1,340문항의 연결이 유지되는지 확인했다. 2026 AMC 10 A를 나중에 열어도 이전 AIME 유사문제가 등록 목록에서 사라지지 않도록 보완했다.
- Pages 실행 `48835784041`에서 `3f0f6ab73`을 배포했다. 공개 파일 10개가 커밋과 일치했고 회귀 검사 109건이 통과했다. 공개 Chromium에서 844×390의 채점·기록·풀이 왕복을 검수했고, 공개 WebKit의 667×375에서 세 언어와 두 학습 경로 모두 그림·입력칸과 풀이가 함께 보이는지 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48835784041)

### 2026-12-12 · 2022 AIME II 15번 유사문제

- 공식 판서와 같은 프톨레마이오스 정리와 사다리꼴 넓이를 연습하는 지필드 문항을 추가했다. 정답은 좌표와 신발끈 공식으로 별도 검산했다. 풀이를 열면 수선, 직각 표시, 높이가 그림에 더해진다.
- 질문 도우미와 독립 문항 풀이의 휴대폰 가로 화면에서 그림과 지문, 답 입력칸을 나란히 배치했다. 풀이를 열면 첫 설명으로 이동하고 그림이 같은 화면에 있다. 한국어·영어·싱가포르 중국어, 화면 4종, 학습 경로 2종의 24개 조합을 확인했다. 가로 667×375와 844×390에서는 그림·지문·입력칸·44px 채점 버튼이 첫 화면에 모두 들어온다. 검수 기록과 캡처는 외장 `trapezoid-practice-20261212`에 보관했다. 교수설계와 지필드 공용 디자인·UI/UX Pro Max 스킬을 적용했다.
- 이전 15번 연습 기록과 오답 메모를 보존한다. 새 유사문제는 새 답이 맞았을 때만 완료되고 두 학습 화면에 같은 완료 기록이 표시된다.
- Pages 실행 `48831545201`이 `6d5755c42`를 배포했다. 변경된 공개 파일 9개의 SHA-256이 배포 커밋과 일치하며 회귀 검사 34건이 통과했다. 공개 macOS WebKit에서 세 언어·가로 화면 두 종·학습 경로 두 종의 12개 조합으로 답 입력과 풀이 표시를 다시 확인했다. 공개 Chromium 반복 검사는 GitHub Pages 요청 제한 화면에서 중단됐으며, 두 화면 간 완료 기록과 기존 메모는 로컬 Chromium 24개 조합에서 대조했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48831545201)
- MAA 공개 성적표의 최신 학년도는 2025/26이다. 2026년 가을 AMC 10·12 네 회차의 점수별 인원 자료는 공개 표에서 확인되지 않았다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-12 · Grade 7 유리수 진단 WebKit 검수

- 잠긴 revision 11의 검수 HTML을 macOS WebKit에서 한국어·영어·싱가포르 중국어와 320·390·1280px의 9개 조합으로 확인했다. 선택 지우기와 초점 복귀, 검토·제출, 가로 넘침을 검사했다. 18문항, 객관식 보기 40개, 직접 입력 8개, 그림 3개, MathML 분수 40개가 모두 확인됐다. 외부 요청 0건이며 가상 답안만 사용했다.
- 외장 `grade7-nsa-layout-20261211/webkit-response-check`에 잠긴 원고 해시, 검사 명령, 결과를 보관했다. 독립 교사 2인 승인, 실제 스크린리더 사용자 확인, 인증 응시·채점과 학생 파일럿은 남았다.

### 2026-12-12 · 2022 AIME II 15번 그림 판서

- MAA 공식 해설에 맞춰 위쪽 사각형을 대칭이동한 뒤 육각형의 넓이를 사다리꼴과 두 삼각형의 넓이로 구한다. 프톨레마이오스 정리, 사다리꼴의 높이, 양옆 삼각형의 넓이, 전체의 넓이를 각각 그린다. 원래 조건과 계산 결과를 좌표와 신발끈 공식으로 검산했다. [MAA 공식 해설 15–16쪽](https://hdgmvietnam.org/wp-content/uploads/2024/05/De-thi-kem-dap-an-chinh-thuc-ky-thi-Toan-hoc-Hoa-Ky-AIME.pdf#page=26)
- 질문 도우미와 독립 풀이 화면에서 언어 3종과 화면 크기 3종의 18개 조합을 확인했다. 이전 단계로 돌아갈 때 마지막 답이 숨는지 확인했고, 모바일 가로에서 원 전체와 수식이 판서 안에 들어오도록 조정했다. 검수 캡처는 외장 `english-booklet-candidates-20261211/source-review-20261212`에 있다.
- Pages 실행 `48826931974`에서 `221666929`를 배포했다. 공개 파일 11개가 커밋과 일치했다. 공개 화면의 세 언어와 세 화면 크기에서 18개 조합을 다시 검사했으며, 가로 화면에서 이어서 보기·일시정지·다음 단계와 각 표시를 확인했다. 회귀 검사 18건이 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48826931974)
- 2019 AMC 12 B의 보존 페이지에서 MAA 표지와 시행일을 읽을 수 있었다. 공개 다운로드가 PDF를 반환하지 않아 영어 본문과 보기까지 확인할 수 없었다. 2020 AMC 12 A와 2021년 봄 AMC 10 B·12 B의 추가 후보는 재편집판 또는 접근 불가 상태였다. 따라서 영어 원책자 직접 대조는 4회차 11문항이 남았다.

### 2026-12-12 · 배포 확인과 남은 보딩 수학 작업

- GitHub Pages 실행 `48824724899`가 `627a66526`을 배포했다. 공개 파일 11개의 내용이 배포 커밋과 일치했다. 휴대폰에서 기출 저장 기록 5종의 세 언어·출처·예상 점수 범위·새로고침·회차 다시 열기를 검수했다. 2020 AOIME 15번 판서는 공개 화면에서 18개 조합을 다시 확인했고, 2022 AIME II 해설이 같은 회차에 연결됐는지 세 언어로 확인했다. 최종 회귀 검사 126건이 통과했다. [Pages 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48824724899)
- 세 언어 A4 편집형 60회차는 검수본에 있다. 공개 등록에는 MAA의 번역·게시 허가가 필요하다. 영어 원책자 직접 대조 4회차 11문항과 점수별 또는 구간별 인원 9회차도 남았다. MAA 공개 통계 메뉴의 최신 학년도는 2025/26이다. 허가와 자료 문의는 외장에 초안을 보관 중이다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- Grade 7 유리수 정식 진단 18문항은 독립 교사 2인 승인, 실제 보조기술 검수, 인증 응시·채점 및 학생 파일럿이 남았다. 공개 모의고사는 사용할 수 있다.

### 2026-12-12 · 2020 AOIME 15번 그림 판서

- MAA 풀이의 순서를 지필드 설명과 손글씨 판서에 적용했다. BC의 중점과 직각삼각형을 먼저 표시하고, 같은 원 위의 점을 확인한 뒤 평행사변형의 두 대각선 MT와 XY를 그린다. 마지막에 구할 대각선 XY와 계산 결과를 강조한다. [MAA 공식 해설 9–10쪽](https://www.isinj.com/mt-aime/2020AOIME-IISolutions.pdf#page=9)
- 한국어·영어·싱가포르 중국어, 데스크톱·휴대폰 가로·세로, 질문 도우미·독립 풀이 화면의 18개 조합에서 네 단계의 글과 그림을 대조했다. 이전 단계로 돌아가면 마지막 답이 숨고, 손글씨 수식이 그림 영역에 들어온다. 844×390 캡처에서 각 표시와 단계 설명을 직접 확인했다. 2020 AIME I·AOIME의 그림 순서와 유사문제 회귀 검사 5건이 통과했다. 지필드 그림 판서 기술서와 각도 표시 스킬을 적용했다. 검수 자료는 외장 `saved-cohort-review-20261212`에 보관했다.

### 2026-12-12 · 2022 AIME II 공식 해설 연결

- 보존 PDF 5쪽의 문제지와 11쪽의 MAA 공식 해설 표지에서 대회명과 시행일을 확인했다. 영어 지면의 문항 순서와 공식 해설의 정답 15개를 확인했고, 정답은 현재 채점표와 모두 일치했다. 공식 해설 링크는 11쪽으로 연결하고, 답안이 포함된 보존 PDF는 응시나 시험지 인쇄 경로에 쓰지 않는다. 검수 근거는 외장 `saved-cohort-review-20261212/2022-aime-ii-official-check.json`에 있다. [공식 해설 보존본](https://hdgmvietnam.org/wp-content/uploads/2024/05/De-thi-kem-dap-an-chinh-thuc-ky-thi-Toan-hoc-Hoa-Ky-AIME.pdf#page=11)

### 2026-12-12 · 기출 저장 기록의 회차별 점수 비교

- 저장한 시험지와 누적 진단의 회차별 목록에 공개 기준 구간, 낮은 점수·동점·높은 점수 인원, 자료 출처를 함께 표시한다. 2021 AIME I은 0점 인원이 확인되지 않아 1점 이상 인원만 쓴다. 2020 AOIME의 보존 평균·중앙값은 별도 요약으로 표시한다. 같은 시험지의 기록에서 해당 연도·회차를 다시 열 수 있다. 자동으로 붙은 시험지 제목은 메모에서 숨기고 직접 입력한 메모를 보존한다.
- 2019 AMC 8의 원래 출처 URL이 404를 반환했다. 보존 자료 4쪽에서 20점 동점 918명, 20점보다 높은 인원 2,040명, 미국·캐나다 응시자 94,634명을 확인하고 링크를 교체했다. 2026 AIME I 10점의 검사 기대값은 이미 배포된 보정값인 낮은 점수 3,807–3,812명, 동점 264–265명, 높은 점수 671–676명으로 맞췄다. [2019 AMC 8 점수표](https://web.archive.org/web/20210121214419id_/https://www.99cef.org.tw/userfiles/2019AMC8Report.pdf#page=4) · [2026 AIME I 보고서](https://maa.edvistas.com/eduview/report.aspx?view=1561&mode=6&r500=&schoolyear=2026&amccomp=81061&viewClicked=true)
- AIME 2020 I 원본 문제지와 2019 I·2021 I·2020 AOIME 공식 해설의 표지와 시행일을 대조했다. 확인한 문제지와 해설만 해당 링크에 지정했다. 2020년 II로 저장했던 온라인 시험은 학습 화면과 기록에서 2020 AOIME로 표시한다. 원본 사본과 비교 화면은 외장 `saved-cohort-review-20261212`에 있다. 데이터 품질 검수, UX Writing, Aside와 PDF 스킬을 적용했다. [AIME 원책자·해설 보존 목록](https://www.isinj.com/mt-aime/) · [2020 AOIME 공식 해설](https://www.isinj.com/mt-aime/2020AOIME-IISolutions.pdf#page=1)
- 스캔 해설 두 개는 Apple Vision, 2021 AIME I은 PDF 텍스트를 사용했다. 세 회차의 공식 해설에 나온 정답 45개가 현재 채점표와 일치했다. 회차 변경, 새로고침, 세 언어, 범위 계산·누적 진단과 원본형 인쇄를 포함해 검사 117건이 통과했다.

### 2026-12-12 · 미국 수학 교재 표지와 판본 이름

- Pre-Algebra, Algebra 1, Algebra 2, Geometry, Precalculus의 전체 교재 표지와 브라우저 제목에 선택한 언어를 적용했다. 판본은 영어 Student edition·Teacher edition과 싱가포르 중국어 学生版·教师版으로 표시한다. 단원을 고르면 단원 제목을 사용하며, 언어와 판본은 다시 열어도 유지된다.
- 다섯 교재의 세 언어와 학생용·교사용을 조합한 A4 PDF 30종에서 각 첫 4쪽, 총 120쪽의 규격과 제목을 대조했다. 표지와 첫 연습·해설 페이지 60쪽을 렌더링해 잘림과 글자 표시를 눈으로 확인했다. 검수 기록은 외장 `workbook-localization-20261212`에 있다. PDF와 UX Writing 스킬을 적용했다.
- 로드맵·교재 회귀 검사 40건이 통과했다. Algebra 2의 세 언어, 판본 변경, 단원 변경과 새로고침 시 제목도 검사한다.
- Pages 실행 `48819530942`가 초트 과목 안내와 교재 변경을 포함한 `046d1ebc7`을 배포했다. 공개 파일 9개가 배포 커밋과 일치했다. 공개 320px에서 초트 안내의 세 언어와 중국어 Algebra 2 연결, 교재 5종의 중국어 표지·판본 제목을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48819530942)

### 2026-12-12 · 초트 과목 순서와 졸업 요건

- 현재 온라인 과목 안내에서 Algebra II 속진반과 심화반의 선수 과목을 열어 확인했다. 속진반은 Algebra I·Geometry, 심화반은 Algebra I·Geometry Honors를 먼저 이수해야 하고, 두 반 모두 수학과 승인이 필요하다. 2026–27 학교 자료의 Algebra II 졸업 요건도 보딩 로드맵에 추가했다. [초트 과목 안내](https://www.choate.edu/academics/curriculum/courses) · [초트 2026–27 학교 자료](https://resources.finalsite.net/images/v1759157056/choate/xot0zloyj9ckufbdd8qj/College-Profile-25-26.pdf#page=2)
- 320px에서 세 언어의 교과 안내·공식 링크, 44px 링크 높이, 가로 넘침과 중국어 Algebra 2 교재 연결을 확인했다. Aside와 UX Writing 스킬을 적용했다.
- 로드맵과 경시 복습 브라우저 회귀 검사 91건이 통과했다.
- 학교 진학 상담 페이지가 연결하는 2026–27 자료와 로드맵의 PDF 링크를 내려받아 대조했다. 두 URL의 파일 내용과 SHA-256이 일치했다. [초트 진학 상담](https://www.choate.edu/academics/college-counseling) · [현재 학교 자료](https://resources.finalsite.net/images/v1791298289/choate/xot0zloyj9ckufbdd8qj/College-Profile26-27.pdf#page=2)

### 2026-12-12 · 2023 AMC 8 원본형 인쇄와 그림 재확인

- 최근 60회차의 LIVE 영어 PDF가 응답하고 GFIELD 화면에서 읽을 수 있도록 교차 출처 헤더를 제공한다. 영어 원책자 직접 대조가 남은 네 회차와 2026 AIME II는 실제 공개 PDF를 열어 지정한 쪽을 A4로 출력하고 390px의 답안을 새로고침 뒤 복원했다. 영어 원책자 직접 대조 범위는 4회차 11문항이다.
- 2023 AMC 8은 LIVE PDF와 기존 검수 사본의 SHA-256이 일치한다. 공식 문제지와 그림이 있는 14문항 및 2번의 그림 보기 5개를 렌더링해 확인했다. 7번·15번 그림은 LIVE PDF 6·13쪽에 있다. 기존 기록의 그림 누락은 PDF 전체가 아닌 당시 편집에 사용한 그림 목록의 누락이었다. 원본형 인쇄를 다시 열고, 공식 문제지와 회차 자료 메뉴에서도 응시·답안 입력으로 이어지게 했다. 확인 기록은 외장 `english-booklet-candidates-20261211/live-access-20261212`에 있다. [LIVE 인쇄용 PDF](https://live.poshenloh.com/images/past-contests/pdf/amc8-2023-exam.pdf) · [MAA 공식 문제지](https://maa.org/resource/sample-competition-2023-amc-8/)
- 실제 LIVE PDF 6·13쪽을 A4 2쪽으로 출력했다. 편집형 25문항을 펼쳐 7번 좌표 격자와 15번 통학로 그림을 확인했다. 세 언어의 인쇄·응시·복원과 교사 원고를 포함한 집중 검사 8건이 통과했다. Aside, PDF와 UX Writing 스킬을 적용했다.
- 최종 회귀 검사 68건이 통과했다. Google Drive에서 남은 네 회차와 이름이 같은 PDF 4개를 찾아 머리말의 편집 출처를 확인했다. 모두 LIVE가 재조판한 사본이다. 2021년 봄 AMC 10 A 원책자는 기존에 검수한 A형이며 B형과 별개다. 영어 원책자 직접 대조 범위는 4회차 11문항이다.
- Pages 실행 `48815298894`가 `e8ef42731`을 배포했다. 공개 HTML과 스크립트 3개가 배포 커밋과 일치했다. 공개 390px 화면에서 2023 AMC 8 시험지 렌더링과 인쇄 버튼, 2026 AIME II의 2027년 시험 안내 세 언어를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48815298894)
- 이어 공개 390px 화면에서 최근 60회차의 선택 연도·회차와 시험지 첫 쪽·마지막 쪽 렌더링을 확인했다. 인쇄와 답안 입력 버튼이 전 회차에서 활성화됐고 페이지 가로 넘침이 없었다. 회차별 검수 언어를 한국어·영어·싱가포르 중국어로 순환했으며, 외장 `live-access-20261212/all-round-reader-audit.json`에 결과를 남겼다.
- 최근 60회차 각각에서 본문 한 쪽을 실제 인쇄 기능으로 A4 PDF에 출력하고 렌더링을 확인했다. 답안 한 개를 입력해 같은 탭을 새로고침한 뒤 복원했고, AIME의 선행 0도 유지됐다. 2026 AMC 12 B 첫 검사에서 PDF 검사 명령이 시간 제한에 걸려 파일 입력으로 재검수했다. 최종 근거는 외장 `live-access-20261212/all-round-print-and-draft-final.json`과 15쪽씩 모은 이미지 4개다.

### 2026-12-12 · AIME 기출 연습 시간과 2027년 공식 시험

- AIME 화면에 기출 타이머의 180분과 미국·캐나다 2027년 공식 시험의 두 90분 구간을 안내했다. 공식 시험에서는 첫 구간에 8문항, 둘째 구간에 7문항을 푼다. 과거 기출 타이머와 회차 선택은 기존 형식을 사용한다. 세 언어와 2026 AIME II 선택 상태를 검수했다. [MAA 공식 안내](https://maa.org/maa-invitational-competitions/)
- `c07ea44c6`의 로드맵·기출·언어 전환 검사 63건이 통과했다. 이 커밋은 `main`에 반영됐다. Pages 실행 `48810548372`의 첫 실행은 `syncing_files`에서 시간 제한에 걸렸고, 두 번째 실행은 같은 배포 ID를 반환한 뒤 취소 상태로 종료됐다. 2023 AMC 8을 다시 검증하며 이전 조합 배포 `48814493034`를 취소했다. [AIME 안내 배포](https://github.com/docssam1/lete-on/actions/runs/48810548372)

### 2026-12-11 · 기출 시험지·정답·해설 메뉴

- 회차 자료 메뉴에서 영어 원본 PDF, 영어 시험지 PDF, 정답표, 공식 해설 또는 해설, 웹 시험지의 역할을 세 언어로 표시했다. 메뉴가 이미 알려 주는 안내 문구는 줄였다. 2016 AMC 10 B 18번의 외부 인쇄 답안 오기 안내는 해당 회차에만 표시한다.
- 390px에서 2021년 봄 AMC 10 A와 B를 번갈아 선택하며 세 언어 버튼과 시험지·해설 링크를 대조했다. 2023 AMC 8 인쇄·답안 입력, 2016 AMC 10의 A/B 정정 안내, 채점·학년 지도 언어 회귀 검사도 통과했다. Aside, UX Writing, PDF 스킬을 적용했다.
- Pages 실행 `48808146349`가 성공했다. 공개 HTML·스크립트 3개가 `baa6c3a0b`와 일치했다. 390px에서 2021년 봄 AMC 10 A의 세 언어 메뉴, 2021년 봄 B의 일반 해설 링크, 2016년 B의 18번 오기 안내를 확인했다. [기출 메뉴 배포](https://github.com/docssam1/lete-on/actions/runs/48808146349)
- Gonit의 2019 AMC 12 B, 2020 AMC 12 A, 2021년 봄 AMC 12 B PDF 세 개는 LIVE 웹 인쇄본이다. Ivy League Education Center의 2021년 봄 AMC 10·12 B는 자체 편집 PDF다. 2019 AMC 12 B 중국어·영어 미리보기는 재편집판으로 확인했다. 외장 `english-booklet-candidates-20261211/source-review-round2/sources.json`에 해시와 판본 확인을 남겼다. 영어 원책자 직접 대조는 4회차 11문항이 남았다. [Gonit 목록](https://gonit.app/amc-past-papers/) · [Ivy League 보존 목록](https://ivyleaguecenter.org/2021/02/02/2021-amc-10b-12b-problems-and-answers/) · [2019 중·영 미리보기](https://amc12.org.cn/news/302.html)

### 2026-12-11 · Grade 7 유리수 진단 접근성 검수

- 비공개 revision 11의 객관식 문항에서 선택을 지울 수 있게 했다. 선택을 지우면 키보드 초점이 해당 문항으로 돌아가고 답안 확인·제출에서 미응답으로 집계된다. 분수의 분자·분모와 순환소수의 순환마디가 세 언어의 접근성 이름으로 전달되도록 했다.
- 320·390px에서 세 언어 키보드 응시·검토·제출을 검수했다. 320·390·1280px의 Chromium 접근성 트리에서 객관식 40개 보기, 응답 입력 8개, 그림 3개와 MathML 구조를 확인했다. 인쇄 규격 A4·Letter에서는 세 언어 6개 PDF가 각각 18쪽이다. 자동 채점 14건과 가상 교사 검토 4건도 언어별로 다시 확인했다. 외장 비공개 검수 폴더 `grade7-nsa-layout-20261211/submission-to-grading`에 기록했다. 교수설계, 지필드 디자인 시스템, UI/UX Pro Max와 UX Writing 스킬을 적용했다.
- 잠긴 원고와 공개 학생 화면의 상태를 확인했다. 원고 SHA-256은 기존 값과 일치한다. 실제 스크린리더 사용자 검수, 독립 교사 2인 승인, 인증 환경에서의 실제 응시·채점과 학생 파일럿이 남았다.

### 2026-12-11 · 2020 AMC 12 A 학년 비교 정정

- 99CEF 보존 PDF 인쇄 14쪽을 이미지로 확인했다. 한 학년씩 밀려 있던 미국·캐나다 Grade 7–12 여섯 행을 수정했다. Grade 7은 32명·69.61점, Grade 10은 1,582명·62.94점, Grade 12는 10,075명·61.83점이다. 대만 통계 다섯 행도 원자료 CSV에서 바로잡았다. 13학년과 6학년 이하 합산 행은 CSV에 보존했다. [원본 표](https://web.archive.org/web/20210121212429id_/https://www.99cef.org.tw/userfiles/2020AMC10A12AReport.pdf#page=15)
- 학년 평균 보고서의 미국·캐나다 합계는 27,416명이고, 별도 MAA 점수 빈도표의 합계는 27,418명이다. 빈도표에서 10·11학년이 각각 한 명 더 많으며, 점수별·학년별 위치와 과거 평균은 각각 해당 출처로 계산한다. 인원·평균과 삼언어 390px 채점 화면의 회귀 검사를 추가했다.
- MAA 공개 점수 보고서에서 최신 학년도가 2025–26인 것을 재확인했다. 2026년 가을 AMC 10·12 네 회차를 포함한 최근 9회차의 점수별 인원 자료는 여전히 미확보다. 데이터 품질 검수, PDF, Aside 스킬을 사용했다. [MAA 공개 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

- Pages 실행 `48803314981`에서 학년 데이터를 배포했다. 공개 HTML과 스크립트가 `bda7053da`와 일치했고 390px 공개 채점 화면에서 세 언어와 7–12학년 여섯 행을 확인했다. 채점과 분포 회귀 검사 75건을 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48803314981)
- 결과 표에서 선택 학년과 같은 시험지의 학년별 평균을 세 언어로 다듬었다. 평균 차이는 해당 학년을 명시하고 높고 낮은 방향을 각 언어로 검수했다. UX Writing 스킬을 적용했다. 브라우저 검사 64건을 통과했다. Pages 실행 `48804463468`의 공개 HTML·스크립트 세 파일이 `160129bb6`와 일치했다. 공개 390px 화면에서 90점과 60점을 각각 채점해 7학년 평균보다 20.39점 높고 9.61점 낮다고 세 언어로 표시되는지 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48804463468)
- 2022-12-09 MAA 옛 보고서 메뉴에서 2022 AIME I(95)·II(96)와 2019 AIME II(81), 2019 AMC 10/12 A(78)를 대조했다. 보존 메뉴에 선택된 통계표 본문이 없고 CDX에서 해당 표의 별도 보존 주소를 확보하지 못했다. 2020 AIME II 메뉴는 3월 원래 일정을 표시하므로 6월 AOIME의 분포 출처로 쓰지 않는다. [MAA 옛 보고서 메뉴](https://web.archive.org/web/20221209122712/http://amc-reg.maa.org/reports/generalreports.aspx)

### 2026-12-11 · 2019 AMC 12 B 16번 판서

- 연잎 2번에 도착하는 두 경우(0→2, 1→2)를 색이 다른 화살표와 세로 분수식으로 연결했다. 마지막 단계에서 같은 방법을 10번 연잎(8→10, 9→10)에 적용한다.
- 회차별 질문 도우미와 독립 학습 화면 모두에서 이전·다음 단계의 화살표와 설명이 맞물리는지 세 언어로 확인했다. 모바일 가로 844×390에서 분수와 설명이 겹치지 않았다. 회귀 검사 20건을 통과했다.

- Pages 실행 `48799444812`의 공개 파일 4개가 `af9e35b3e`와 일치했다. 844×390 공개 화면에서 질문 도우미와 학습 화면의 세 언어와 이전·다음 단계 전환을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48799444812)
- 질문 도우미의 시작 전 그림 오류 문구를 제거했다. 그림을 그리는 중 오류가 나도 현재 풀이 설명을 읽고 다음 단계로 이동할 수 있다. 그림 재생 오류를 재현한 경우를 포함해 최종 브라우저 검사 5건을 통과했다. 직전 판서·학습 화면과 A4 인쇄의 통합 검사 130건도 통과했다. Pages 실행 `48800604458`에서 배포했고, 공개 HTML과 스크립트가 `6497be221`과 일치했다. 공개 휴대전화 가로 화면에서 시작 안내와 세 언어의 단계 전환을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48800604458)

### 2026-12-11 · AMC·AIME 회차별 응시 인원 범위

- 2023~2026 AIME I 네 회차의 MAA 공식 엑셀에서 총인원과 소수점 여섯 자리 평균을 확인했다. 그래프의 막대 범위와 공식 평균·표준편차를 함께 적용해 내 점수보다 낮거나 높은 인원 구간 86개를 좁혔다. 예를 들어 2026 AIME I에서 8점보다 낮은 인원은 3,146~3,151명, 동점은 376~378명, 높은 인원은 1,218~1,224명이다. AIME 학년별 분포는 사용하지 않는다. [MAA 2026 AIME I 보고서](https://maa.edvistas.com/eduview/report.aspx?view=1561&mode=6&r500=&schoolyear=2026&amccomp=81061&viewClicked=true)
- 같은 방식으로 2023~2026 AMC 8 네 회차의 144개 인원 범위를 좁혔다. 2026 AMC 8에서 20점보다 낮은 인원은 74,328~74,468명, 동점은 1,904~1,936명, 높은 인원은 4,595~4,735명이다. 108개 누적 인원 경계와 원래 막대 구간 104개를 대조했고, 390px 채점 화면을 포함한 통합 검사 67건을 통과했다. 계산 근거는 외장 `distribution-recheck/amc8-export-bound-verification.json`에 있다. [MAA 2026 AMC 8 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2026&amccomp=81060&viewClicked=true)
- 2022~2025 AMC 10·12 A/B의 16개 공식 엑셀과 각 회차 그래프를 대조해 내 점수보다 낮거나 높은 인원 구간 2,063개를 좁혔다. 그래프에 눈금이 없는 막대도 가능한 점수와 정렬 조건을 적용해 합계에 포함했다. 화면은 점수가 확인된 막대만 표시한다. 2025 AMC 10 B에서 90점보다 낮은 인원은 22,780~22,883명, 동점은 146~152명, 높은 인원은 2,173~2,274명이다. AMC 10 B·AMC 12 A의 90점 화면을 포함해 검사 68건을 통과했다. 회차별 검수 기록은 외장 `distribution-recheck/amc-upper-division-export-bound-verification.json`에 있다. [MAA 공개 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 2022 AIME II의 보존 자료에는 평균 4.40과 4.83이 각각 실려 있다. 어느 응시자 집단인지 확인되기 전까지 채점 화면은 중앙값 4를 보여 준다. 공개 MAA 목록의 최신 AMC 10·12는 2025년 가을이고 2026년 네 회차를 포함해 점수별 또는 구간별 인원이 미확보인 회차는 9개다. [AoPS 보존 자료](https://artofproblemsolving.com/wiki/index.php/AMC_historical_results#AIME_II_2) · [별도 보존 자료](https://amcaime.org.cn/fsx)
- 390px에서 8점 결과와 세 언어 문구를 확인했고 채점·분포 검사 66건을 통과했다. 공식 엑셀과 68개 누적 인원 경계·64개 막대 구간을 대조한 기록은 외장 `distribution-recheck/aime-i-export-bound-verification.json`에 있다. 데이터 품질 검수와 스프레드시트, Aside, UX Writing 스킬을 적용했다.

- Pages 실행 `48797724041`에서 세 커밋을 함께 배포했다. 공개 HTML과 스크립트 네 개의 해시가 `ae0942ab6`과 일치했다. 390px 공개 화면에서 2026 AIME I 세 언어, 2026 AMC 8 한국어, 2025 AMC 10 B 영어·AMC 12 A 싱가포르 중국어 범위를 확인했다. 2022 AIME II는 영어에서 중앙값만 표시됐다. 앞선 실행 `48795600022`의 동기화 시간 제한 뒤 최신 커밋 배포에 성공했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48797724041)

### 2026-12-11 · 2019 AMC 12 B 16번 점프 조건

- 2019 AMC 12 B 16번의 영상과 보존본에서 매번의 점프가 앞선 점프와 독립이라는 조건을 확인했다. 이 조건을 한국어·영어·싱가포르 중국어 편집형 시험지와 질문 도우미 풀이에 반영했다. 가능한 이동 경로를 모두 세어 기존 정답과 일치함을 확인했다. [문항 화면 28:33](https://www.youtube.com/watch?v=j3nBg9HgXzM&t=1713s) · [ZIML 보존본 11쪽](https://ziml.areteem.org/zimlresources/AMC12/ZIML_Download_2019_AMC_12B.pdf#page=11)
- 세 언어 A4 6종 69쪽에서 25문항·보기 125개·그림 3개를 확인했다. 모바일 가로 844×390에서 세 언어의 해설과 판서 2단계가 함께 표시됐다. 정답표·판서·인쇄 검사 18건과 경시 채점·학습 화면 추가 검사 79건을 통과했다. 최신 비공개 원고 60회차, A4 360종 3,874쪽의 규격과 문항 순서·정답도 다시 확인했다. 비공개 판본은 외장 `2019-amc12-b/jump-independence-review-20261211`에 있다.
- 같은 회차 12번의 직각 표시·변 길이·보기와 2020 AMC 12 A 22번의 수식·보기도 당시 풀이 영상으로 확인했다. 표지와 본문을 함께 대조할 영어 원책자 네 회차 11문항과 번역본 게시 권한은 계속 확인 중이다. [2019 12번 화면](https://www.youtube.com/watch?v=j3nBg9HgXzM&t=194s) · [2020 22번 화면](https://www.youtube.com/watch?v=vMPm-hbkJZs&t=812s)

- 2021년 봄 AMC 10 B 10·12·18·19번과 AMC 12 B 3·6·7·12번의 영문 조건·수식·A–E 보기 순서를 학교 수학팀 보존본에서 대조했다. 8문항의 정답을 직접 계산해 현재 원고와 일치함을 확인했다. 두 원본 대조 항목은 유지했고, 보존본의 검수 기록은 외장 `english-booklet-candidates-20261211/secondary-index-20261211/sem-spring-2021-b-cross-check.json`에 남겼다. [AMC 10 B 보존본](https://semamc.club/Exams/2021-AMC-10B.pdf) · [AMC 12 B 보존본](https://semamc.club/Exams/2021-AMC-12B.pdf)

- Pages 실행 `48791253762`에서 `a84853f08`을 배포했다. 공개 풀이 JSON과 메인 파일의 해시가 일치했다. 캐시를 비운 844×390 공개 화면에서 한국어·영어·싱가포르 중국어의 16번 풀이와 2단계 그림 표시를 모두 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48791253762) · [2019 AMC 12 B 풀이](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=amc12&year=2019&form=B&view=solutions)

### 2026-12-11 · AMC 12 영어 원책자 두 회차 대조

- 2020 AMC 12 B 7·20·22번과 2021년 가을 AMC 12 B 12·23번을 ELPC Global이 보관한 MAA 영어 원책자로 대조했다. 표지 시행일, 지문, 수식, 보기 순서와 정답을 확인했다. 별도로 내려받은 2021 AMC 10 B는 11월 16일 가을 책자로 확인했고, 기존 학교 보존본과 SHA-256이 같다. [2020 AMC 12 B 원책자 보존 게시물](https://t.me/elpcolympiad/16951?single=) · [2021 가을 AMC 12 B 원책자 보존 게시물](https://t.me/elpcolympiad/16957)
- 영어 철자와 문장부호 각 한 곳을 맞추고 두 회차의 한국어·영어·싱가포르 중국어 A4 12종 140쪽을 다시 출력했다. 풀이 공간과 25문항·보기 125개를 인쇄 방식별로 확인했다. 고친 영어 쪽은 두 인쇄 방식에서 직접 확인했다. 새 판본을 포함한 60회차 1,340문항과 A4 360종 3,874쪽의 순서·규격·정답도 다시 검사했다. PDF·지필드 시험지 제작·Aside 스킬과 Apple Vision을 적용했다. 최신 비공개 원고와 검수 기록은 각 회차의 `elpc-booklet-review-20261211`에 있다.
- 영어 원책자 직접 대조는 2019 AMC 12 B 12·16번, 2020 AMC 12 A 22번, 2021년 봄 AMC 10 B 10·12·18·19번과 AMC 12 B 3·6·7·12번이 남았다. 네 회차 11문항을 외장 검수 목록과 MAA 문의 초안에 반영했다. 번역 시험지는 게시 권한 확인 대기 상태다.

### 2026-12-11 · AMC 채점 결과의 회차별 응시 인원

- AMC 8·10·12 채점 결과에서 해당 회차의 점수별 응시 인원표를 바로 열 수 있다. 전체 표가 있으면 내 점수보다 낮은 인원, 같은 점수 인원, 높은 인원을 표시한다. 일부 점수만 남아 있는 성적표와 그래프에서 읽은 인원 범위는 각 자료의 범위를 함께 표시한다.
- 2019 AMC 10 A는 42,101명과 평균 51.66점이 있는 회차 통계로 연결하고, B는 23,832명 자료에서 점수별 인원 범위를 연다. 2020 AMC 10 A에서 90점의 아래·동점·위 인원 합이 자료 표본 36,010명과 일치했다. 세 언어, 회차 전환, 키보드로 인원표 열기와 관련 자동 검사 52건이 통과했다.
- MAA 규정은 2026 AMC 10·12 성적 확정과 AIME 초대를 12월 중순 일정으로 안내한다. 중국·대만의 개인 성적 조회 공지와 공개 통계 목록을 대조했다. 점수별 인원 또는 인원 범위를 확보한 회차는 최근 60개 중 51개다. [MAA 규정 2쪽](https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf#page=2) · [중국 주관처 공지](https://amcclub.org.cn/news/4698/) · [대만 주관처 공지](https://www.99cef.org.tw/16438/)
- Pages 실행 `48786291735`에서 `1d043fb7a`를 배포했다. 공개 HTML·스크립트 3개의 해시가 일치했다. Aside의 390px 화면에서 2019 AMC 10 A·B형의 자료 열기와 B형의 싱가포르 중국어 표시를 확인했다. 원본 응시·누적·유사문제 추가 검사 54건도 통과했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48786291735)

### 2026-12-11 · Grade 9–12 학교별 과목 순서 비교

- 보딩 로드맵에서 앤도버·엑서터·초트의 과목 순서와 선수 조건을 비교할 수 있다. 앤도버의 대수·기하 통합과 배치 평가, 엑서터 Math 3 이후 선택 과목, 초트의 Algebra I·Geometry·Algebra II 순서를 각 학교 문서에 대조했다. 초트는 확인한 2025–26 과정표를 표시한다. [앤도버 2026–27 과정표](https://d2e3a5v56wj8r4.cloudfront.net/files/CourseOfStudy.pdf#page=60) · [엑서터 수학 과정](https://exeter.edu/academics/departments/mathematics/) · [초트 2025–26 과정표](https://resources.finalsite.net/images/v1741789384/choate/j6zwjfc6frnfrwof05dq/Choate-Rosemary-Hall--Course-Catalogue-25-26--optimized.pdf#page=67)
- 한국어·영어·싱가포르 중국어 안내와 관련 지필드 교재를 연결했다. 320px에서 바로가기의 넘침을 확인했고, 휴대전화 화면에서 학교 비교 열기, 언어 전환, 같은 언어로 교재 열기를 확인했다. 로드맵·언어 전환·모의고사·공식 점수 자료 검사 78건이 통과했다. 교수설계, UX Writing, Aside, PDF 스킬을 적용했다.
- Grade 7 공개 모의고사의 삼언어 비례식·분수 계산·화폐 단위 설명을 맞췄다. 원점 문항에는 주어진 점의 비례상수를 넣고, 표 비교 문항에는 x가 0이 아닐 때의 비를 사용했다.
- Pages 실행 `48783491879`에서 배포했다. 공개 파일 9개가 `742b5c09a`와 일치했고, 공개 390px 화면에서 세 언어 전환과 싱가포르 중국어 Precalculus 교재 열기를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48783491879)

### 2026-12-11 · 보딩 수학 잔여 작업 확인

- 최근 60회차 1,340문항의 세 언어 판서·유사문제 연결을 확인했다. 판서와 유사문제, Grade 7 진단 계약 관련 자동 검사 60건이 통과했다. 학생용 시작 화면이 공개 서버에서 열렸다.
- 비공개 편집형 시험지 60회차의 세 언어 A4 360종을 검수했다. 영어 기출을 공개에서 인쇄할 수 있으며, 번역 시험지는 60회차 모두 공개 등록 전이다. 이후 추가 검수로 영어 원책자 직접 대조가 필요한 범위는 4회차 11문항까지 줄었다. 번역·게시 허가와 미확보 자료 문의 초안은 발송 대기다.
- 최근 60회차의 점수별 또는 구간별 인원 자료는 51회차에 있다. 미확보 9회차는 2019 AMC 10 A, 2026 AMC 10·12 A/B, 2019 AIME II, 2020 AOIME, 2022 AIME I/II다. 공식 백분위 점수 경계는 전 구간 28회차, 일부 20회차, 미확보 12회차다.

### 2026-12-11 · Grade 7 유리수 정식 진단 서명 검토

- 비공개 revision 11의 18문항을 기존 서명 계약의 검토 항목 168개에 연결했다. 세 언어의 문항 검토와 그림 3개의 시각 자료·권리 검토를 포함한다. 원고 또는 문항 버전이 다르거나 중복된 기록은 거부한다.
- 검토 목록과 담당자 안내는 외장의 비공개 교사 검토 묶음에 있다. 독립 교사 2명의 검토, 문항 승인, 인증 환경에서 응시·채점 검증과 동의된 학생 파일럿이 남았다. 공개 14문항 모의고사는 열 수 있다.

### 2026-12-11 · 2021년 봄 AMC 12 B 인쇄 검수와 AIME 배포

- 2021년 봄 AMC 12 B 3번의 한국어·싱가포르 중국어에서 분수식과 문장을 각각 배치했다. 겹분수·보기·정답이 유지됐으며 세 언어 A4 6종 71쪽을 다시 출력했다. 문항 25개, 보기 125개, 그림 4개, 풀이 공간, A4 규격을 확인하고 수정한 부분을 직접 봤다. 외장 `2021-amc12-b/editorial-punctuation-review-20261211`이 최신 비공개 판본이다. 별도 중국어 미리보기의 분모에는 오기가 있으며, 현재 수식은 MAA 허가 아카이브와 독립 검산에 일치한다. 개정판을 포함한 60회차 1,340문항, A4 360종 3,874쪽의 규격·문항 순서·정답 대조도 통과했다. [문항과 풀이](https://live.poshenloh.com/past-contests/amc12/2021B/problem/3)
- 2021년 봄 AMC 10 B 10·12·18·19번은 중국어·영어 보존본에서 영어 조건과 보기 순서가 일치했으며 정답을 각각 검산했다. 작성 경로가 확인되지 않은 보존본이므로 영어 원책자 대조 범위는 6회차 16문항으로 유지한다. 외장 `english-booklet-candidates-20261211/paired-form-manuscript-matches.json`에 근거를 남겼다. MAA 문의 초안에 영어 원책자 6회차, 분포 미확보 9회차, 번역 시험지 게시 범위를 반영했다. 발송 전 상태다. [보존본](https://pdfcoffee.com/-11316-pdf-free.html) · [MAA 대회 연락처](https://maa.org/contact/)
- AIME 결과 화면 `53bce51cd`의 Pages 배포 세 건은 패키지 업로드 뒤 시간 제한에 걸렸다. 같은 화면을 포함한 `f67a73702`의 새 실행은 배포에 성공했다. 공개 HTML·스크립트 4개 해시가 작업본과 일치했고, 배포된 2025 AIME I의 기준점, 390px 2020 AIME I·AOIME의 세 언어와 회차 변경, 키보드로 인원 표 열기를 확인했다. [성공한 배포](https://github.com/docssam1/lete-on/actions/runs/48780674135) · [공개 채점 화면](https://lete-on.gfieldacademy.net/boarding-school-math/competition-paper-review.html?program=aime&year=2020&form=I)

### 2026-12-11 · AIME 회차별 점수 비교

- AIME 채점 결과 상단에서 해당 회차의 응시자 자료를 바로 연다. 점수별 인원이 있으면 표가 열리고, 평균이나 중앙값만 확보한 회차는 그 수치와 보존 자료를 표시한다. 표본의 범위를 함께 표시하며 AIME에는 동학년 비교 영역을 두지 않는다.
- 최신 MAA 공개 보고서에서 AMC 10·12가 2025년 가을까지 제공됨을 확인했다. 2009–2019년 MAA 데이터를 쓴 Bahar 연구의 2019 AMC 10 A 표본 40,703명은 기존 MAA 지부 보고서의 42,101명과 다르다. 연구에는 점수별 인원이 실려 있지 않다. 두 표본을 합치지 않았으며 60회차 중 점수별 인원 또는 범위 자료가 있는 회차는 51개다. [MAA 공개 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [Bahar 연구 표 3](https://doi.org/10.1177/0016986220960453) · [MAA 지부 보고서](http://sections.maa.org/michigan/newsletters/Vol46no1_Fall_2019.pdf#page=19)
- 390px에서 2020 AIME I과 AOIME를 전환하고, 한국어·영어·싱가포르 중국어로 점수·표본 설명이 함께 바뀌며 키보드로 인원 표가 열리는지 확인했다. 점수 범위·회차별 인원·채점 화면을 포함한 검사 91건을 통과했다. Aside 브라우저·데이터 품질 검수·UX Writing 스킬을 적용했다.

### 2026-12-11 · AMC 10 영어 원책자 다섯 회차 연결

- 2021년 봄 AMC 10 A의 영어 원책자 2쪽과 MAA 공식 해설 3쪽을 외장 편집 원고 6번에 대조했다. 지문·보기 순서·정답이 일치했다. 영어 원책자 직접 대조가 남은 범위는 6회차 16문항이다. 이 중 2문항은 MAA 디지털 원문으로 이미 확인했다. 원책자와 편집 원고의 해시는 외장 `english-booklet-candidates-20261211/2021-amc10-a-q6-verification.json`에 있다. [원책자](https://drive.google.com/file/d/1R1Z3utrq_DOufr2T2bFJawHMBOjO5QKM/view) · [공식 해설](https://www.isinj.com/mt-amc10/2021-AMC-10A-Solutions%28spring%29.pdf#page=3)
- 2021 봄 AMC 10 A, 2021 가을 AMC 10 A·B, 2022 AMC 10 A·B의 영어 원책자를 채점 화면에서 새 탭으로 연다. 2021 봄·가을 A와 2022 A는 공식 해설도 연다. 두 B형은 기존 전문 풀이를 제공한다. 원책자는 외부 호스트의 공개 파일에서 읽고 답안은 선택한 회차에 기록한다. [2021 가을 학교 보관본](https://www.isinj.com/mt-amc10/) · [MAA 2022 A 문제지와 해설](https://maa.org/resource/sample-competition-2022-amc-10-a/)
- 다섯 회차의 원책자·정답표·해설 연결, 2021 봄 B로 이동했을 때의 원래 경로, 모바일에서 원책자를 연 뒤 시험 시작을 확인했다. 관련 자동 검사 82건을 통과했다. PDF와 Aside 브라우저 스킬을 적용했다.

### 2026-12-11 · Grade 7 유리수 진단 파일럿 집계 검수

- 외장 비공개 검수 폴더 `grade7-nsa-layout-20261211/pilot-readiness`에서 기존 채점 코드로 파일럿 제출을 집계한다. 원고·양식 해시와 18개 계획 슬롯을 묶고 중복 응시·학습자·교사 검토와 다른 버전을 거부한다. 교사 검토 4개를 마친 제출만 문항별 집계에 들어간다. 미응답, 응답 후 0점, 부분점수와 만점을 구분하며 기록에는 학생·교사 ID와 원문 응답이 들어가지 않는다.
- 비공개 revision 11의 세 언어 브라우저 가상 제출 3건을 원래 채점 경로로 분석했다. 54개 응답 기회에서 만점 36개, 미응답 6개, 응답 후 0점 12개가 일치했다. 가상 제출·채점·집계 검사와 집계 단위 검사 6건, 진단 계약 검사 28건이 통과했다. 기존 원고 SHA-256과 잠금 상태를 확인했다. 교수설계와 데이터 품질 검수 스킬을 적용했다.
- 실제 학생을 대상으로 도구를 쓰려면 독립 교사 문항·채점 검토, 승인된 응시·채점 기록을 생성하는 인증 환경, 학교가 승인한 학생 파일럿이 필요하다. 현재 집계 결과는 가상 검수 기록이다.

### 2026-12-11 · 2026 AMC 10·12 연습 점수와 AIME 등록 기준

- 2026년 A·B형 채점 결과에서 MAA가 공지한 미국·캐나다의 2027 AIME 등록 점수 기준을 표시한다. 공식 기준은 AMC 10 100점, AMC 12 85점이다. 정답 6점과 미응답 1.5점을 적용하면 AMC 10의 연습 점수 구간은 0–99점과 100.5–150점, AMC 12는 0–84점과 85.5–150점이다. 기준 미만일 때 가능한 최소 충족 점수까지의 차이를 표시한다. [MAA 2027 AIME 공지](https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/)
- MAA 공개 성적표의 최신 AMC 10·12는 2025년 가을이다. 2026년 네 회차의 집단 점수분포와 백분위는 미확보이며, 최근 60회차 중 점수별 인원 또는 인원 범위가 있는 회차는 51회다. 국제 참가자의 등록 기준은 해당 지역 주관 기관에서 확인한다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561) · [MAA 초청 대회 안내](https://maa.org/maa-invitational-competitions/)
- 세 언어와 390px에서 2026년 네 회차의 기준 직전·직후 점수, 과거 회차의 표시 분리를 확인했다. 관련 검사 90건이 통과했다. `288510348`의 첫 두 배포는 Pages 시간 제한에 걸렸고, 같은 변경을 포함한 `f7d7ed601`은 배포에 성공했다. 배포 파일 5개를 작업본과 대조하고 네 회차의 공개 결과를 다시 확인했다. 외장 부분 복제본으로는 전체 Git 이력의 비공개 표시 감사를 완료할 수 없었다. 이 변경의 배포 파일에 비공개 원고가 없음을 확인했다. [성공 배포 기록](https://github.com/docssam1/lete-on/actions/runs/48770522783)
- 최신 외장 원고 60회차는 세 언어 A4 출력 검수를 마쳤고 공개 등록은 게시 권한 확인을 기다린다. 원책자 직접 대조는 7회차 17문항이 남았다. 이 중 2021년 가을 AMC 12 B 12·23번은 MAA 디지털 원문에서 지문과 보기가 일치했다. 추가로 확인한 7개 PDF는 웹 재조판이었다. Grade 7 `7.NS.A` 정식 진단 18문항은 독립 교사 검토, 실제 학생 파일럿, 인증 배포가 남았다.

### 2026-12-11 · Grade 7 단원 모의고사 문항별 복습

- 공개 7.NS.A 유리수 연산과 7.RP.A 비례 관계 모의고사 28문항에 관련 연습을 연결했다. 기존 워크북 15문항과 새 화면 연습 13문항을 문항의 연산, 표현과 상황에 맞춰 선택했다. 예를 들어 축척 문제는 지도와 실제 거리의 비례 관계로, 증가율 문제는 처음 수를 기준으로 증가분을 구하는 연습으로 이어진다.
- 오답·미응답의 `관련 연습 풀기`에서 해당 문항을 열고, 워크북에서 `모의고사 결과로 돌아가기`를 누르면 같은 결과와 문항으로 복귀한다. 제출 답은 현재 탭의 임시 저장소에만 보관한다. 로드맵 요약에는 기존처럼 문항별 답을 저장하지 않는다. 탭 저장을 사용할 수 없는 경우 워크북이 새 탭에서 열린다.
- 기존 한국어·영어·싱가포르 중국어와 학생용 워크북 형식을 적용했다. 새 화면 연습은 원래 36문항의 진도나 A4 인쇄에 합산하지 않는다. 두 단원·세 언어의 A4 39쪽에서 원래 진입과 모의고사 복습 진입의 문구와 렌더링이 일치했다. 정식 7.NS.A 진단은 외장 검토 묶음의 독립 심사 상태를 따른다.
- 유리수와 비례 관계 모의고사의 세 언어를 대조해 기온 변화, 표의 비율, 인쇄 쪽수, 순환소수 등에서 전해지던 표현을 수학 문맥에 맞게 고쳤다. 스킬지도에 등록된 교수설계·UX Writing·지필드 교재 기준을 확인했다.

### 2026-12-11 · 2023 AMC 8 공식 시험지 연결

- 원본형에 MAA 공식 9쪽 시험지로 바로 가는 버튼을 넣었다. MAA 문제지의 4쪽·6쪽에서 7번과 15번 그림을 볼 수 있다. 회차 자료에는 MAA 공식 해설도 연결한다. 공개 서버는 외부 링크만 제공한다. [MAA 공식 문제지와 해설](https://maa.org/resource/sample-competition-2023-amc-8/)
- MAA PDF는 대상 브라우저의 새 탭에서 열리고 인쇄 메뉴를 제공한다. GFIELD에서는 같은 회차의 답안과 선택 타이머를 사용할 수 있다. 화면용 재조판은 별도로 유지하고, 그림 누락 사실을 표시하며 그 재조판에는 인쇄 버튼을 두지 않았다.
- Aside로 MAA PDF의 브라우저 열기와 GFIELD 출처의 교차 사이트 읽기 실패를 확인했다. PDF와 UX Writing 스킬을 적용했다. 한국어·영어·싱가포르 중국어는 현재 화면 안내에 적용된다. 번역 시험지 공개 등록은 게시 권한 확인을 기다린다.

### 2026-12-11 · 미국 교과 진단에서 해당 차시 복습으로 이동

- Algebra 1·Algebra 2·Geometry·Precalculus 과정 진단의 85문항을 기존 교재 차시와 대조했다. 오답·미응답 문항의 복습 링크는 같은 언어의 학생용 교재에서 관련 차시를 열며, 바로 뒤에 차시 연습을 볼 수 있다. 단원별 결과의 링크는 단원 전체로 연결한다.
- 제출한 답안만 현재 탭에 보관한다. 교재의 돌아가기 링크로 동일한 결과와 문항을 열고, 교재에서 바꾼 언어도 가져온다. 다시 풀기를 누르면 해당 기록을 지운다. 교재 인쇄에는 돌아가기 링크를 숨긴다. 학생 답안을 서버로 전달하지 않는다.
- 교수설계와 UX Writing 스킬을 적용했다. 공개 연습과 정식 진단은 별도의 과정이다.

### 2026-12-11 · AMC 10·12 그림 표기와 원본 색 보존

- AMC 10·12 그림에서 확인한 7문항의 격자 변환, 기울기 표, 경로 그림, 부채꼴 색 이름을 한국어와 싱가포르 중국어로 바꿨다. 이 중 2025 AMC 10 B 16번과 AMC 12 B 13번의 색 표기는 원래 부채꼴과 같은 배경색을 사용한다. 외장 A4 42종 521쪽에서 문항·보기 순서, 그림 수치와 색을 대조했다.
- 52회차에서 공통 그림 127개를 Apple Vision으로 읽고 후보를 눈으로 대조했다. 확인 목록과 해당 문항의 검수 기록은 외장 `catalogue-rehearsal/upper-contest-figure-language-queue/visual-review.json`에 있다. 확인한 그림 표기 범위만 반영했다. 삼언어 시험지의 공개 등록은 게시 권한 확인을 기다리고 있다.

### 2026-12-11 · AMC 8 그림 보기의 한국어·싱가포르 중국어 표기

- 편집형 PDF의 본문 그림과 A–E 그림 보기에 같은 표기 기능을 사용한다. 2019·2020·2022·2025·2026 AMC 8의 15문항에서 27개 그림에 적용했고, 그중 15개는 그림 보기다. 축, 단위, 범례와 조건 문구를 번역하면서 원본 이미지와 보기 순서를 보존했다.
- 외장 비공개 원고의 세 언어 A4 30종 399쪽과 60회차 전체 원고·PDF 해시를 검증했다. 그래프 격자와 선을 보존하기 위해 2020년 11번의 이름, 2022년 1번의 로고, 2026년 19번의 공원 간판은 원본에 두었다. 지문에서 해당 이름이나 의미를 확인할 수 있다. 이번 AMC 8에서 확인한 그림 목록의 판정과 예외는 외장 `catalogue-rehearsal/amc8-figure-language-queue/visually-confirmed.json`에 기록했다.
- 공개 번역 목록은 게시 권한 확인을 기다리고 있다.

### 2026-12-11 · 경시 편집형 시험지 인쇄와 그림 표기 검수

- 최근 60회차의 비공개 원고를 배포 코드와 같은 원고 불러오기 경로에 연결했다. 390px 또는 1440px에서 한·영·싱가포르 중국어, 쪽당 최대 2·3문항의 360개 인쇄 화면을 확인했다. 각 문항·보기·그림·풀이 공간과 원본형 복귀를 확인했다. 검수 연결은 격리 브라우저에서만 사용했다.
- 2023 AMC 8 편집형의 8번 표, 9번 그래프 축, 13번 출발·결승선과 급수대, 15번 학교 표기를 한국어와 싱가포르 중국어로 바꿨다. 영어 그림을 보존하고, 편집형의 레이블을 화면과 A4 인쇄에 같은 글자로 표시한다. 6종 79쪽을 출력해 확인한 최신 원고는 외장 `2023-amc8/diagram-label-review-20261211`에 있다.
- 공개 2023 AMC 8 원본형은 LIVE의 영어 재조판을 펼친다. 당시 편집용 그림 목록에서 빠졌던 7번과 15번은 비공개 편집형에 들어 있다. 12월 12일 PDF 자체를 재검수해 7번과 15번 그림이 LIVE 재조판 6·13쪽에 있음을 확인했다. 공개 번역 등록과 영어 인쇄 원책자 대조는 별도 확인이 남았다. [MAA 공식 시험지](https://maa.org/resource/sample-competition-2023-amc-8/) · [LIVE 재조판](https://live.poshenloh.com/past-contests/amc8/2023)

### 2026-12-11 · 저장한 문항의 오답노트로 바로 이동

- 질문 도우미에서 링크를 열면 선택한 번호의 메모가 화면 안에 들어오고 키보드 초점이 문항 제목으로 간다. 기출 다시 풀기와 유사문제에서 같은 메모로 돌아온다. 기존 오답노트 버튼을 사용하고 중복 버튼을 제거했다. 문구에는 UX writing 스킬을 적용했다.
- 844×390 화면에서 25문항을 담고 24번 링크를 열어 메모, 제목 초점, 기출 다시 풀기와 유사문제 복귀를 확인했다. 한국어에서 싱가포르 중국어로 전환한 뒤 같은 메모가 열렸다. 학습 화면·질문 도우미·채점 화면 브라우저 검사 86건이 통과했다.
- 영어 원책자 확인 대상 7회차의 중·영 재조판 미리보기 35쪽을 Apple Vision으로 읽었다. 미리보기에서 보이는 9문항의 지문과 A–E 보기를 현재 원고에 대조해 일치를 확인했다. 2021년 가을 AMC 12 B 원책자 형태의 공개 미리보기에는 필요한 3·6쪽이 빠져 있다. 직접 대조 대상 17문항은 외장 `source-approval-check/hanlin-preview-review-20261211/verification.json`에 남겼다. [2021년 봄 AMC 12 B 재조판](https://amc12.org.cn/news/259.html) · [2021년 가을 AMC 12 B 책자 미리보기](https://www.studocu.com/en-us/document/southeast-new-mexico-college/ap-calculus-ab/amc-12b-2021-american-mathematics-competition-instructions-and-problems/159621480)

### 2026-12-11 · 질문 도우미에서 오답노트 열기

- 최근 기출 질문 도우미의 `더 보기`에서 현재 문항을 기존 오답노트에 담는다. 저장한 문항은 같은 시험·연도·시험형·번호의 오답노트를 새 창으로 열고, 원래 창의 판서 단계를 유지한다. 유사문제를 맞히면 같은 문항의 오답노트에 완료가 표시된다.
- 한국어·영어·싱가포르 중국어 버튼을 확인했다. Aside의 844×390 가로 화면에서 2023 AMC 8 7번을 담고, 같은 문항의 오답노트가 열리며 메모가 저장되는 것을 확인했다. 채점 화면·질문 도우미·학습 화면의 브라우저 검사 85건이 통과했다. 문구는 UX writing 스킬을 적용했다.

### 2026-12-11 · 최근 8년 편집형 시험지 최신 인쇄본 대조

- 외장 목록에 연결된 60회차 최신 원고 1,340문항을 정답표와 대조했다. 한국어·영어·싱가포르 중국어 A4 360종 3,874쪽에서 회차, 문항 번호와 순서, 쪽당 최대 2·3문항 설정을 확인했다. 외장 `source-approval-check/release-readiness-20261211/selected-edition-audit.json`에 선택한 파일과 해시를 기록했다.
- 영어 원책자 대조가 남은 7회차의 Drive PDF는 외장에 이미 있는 LIVE PDF와 SHA-256이 일치했다. 이 7회차의 17문항은 영어 원책자 확인을 기다리고 있다. 공개 번역 목록은 0/60회차이며 게시 권한 확인이 남았다. [LIVE 기출 아카이브](https://live.poshenloh.com/past-contests)

### 2026-12-11 · 2019~2024 AMC 10·12 답안 안내 수정

- 외장 편집본에서 남은 답안 형식 안내 37문항을 세 언어로 수정했다. 2021년 봄 AMC 10 A 23번은 격자의 네 꼭짓점에 있는 칸임을 분명히 했다. 2024년 국제판의 문항 번호가 미국판과 다를 때는 지문과 A–E 보기를 대조했다. 해당 문항은 미국판 기준 AMC 10 B 10·21번과 AMC 12 A 19번이다. [2021 봄 AMC 10 A 자료](https://www.thethinkacademy.com/blog/wp-content/uploads/2025/10/2021-AMC-10A-Spring.pdf) · [2024 AMC 10 B 보존본](https://www.scribd.com/document/916531003/Amc10b-%C4%90%E1%BB%81-Thi-Ta-Tv-%C4%90a-2024) · [2024 AMC 12 A 보존본](https://www.scribd.com/document/934832364/2024-Amc-12a-Paper)
- 15회차의 공개 정답표 375개와 일치했다. 한국어·영어·싱가포르 중국어 A4 90종 1,052쪽에서 문항 순서, 보기, 그림, 풀이 공간과 페이지 규격을 확인했다. 2021년 봄 A형 두 회차에서 추가 문구에만 들어 있던 기약비 수식도 제거했다.
- 답안 안내 후보 37문항의 수정과 인쇄 검수가 끝났다. 그중 재조판 또는 번역본으로 교차 검토한 7회차 17문항은 영어 원책자 직접 대조가 남았다. 외장 `source-approval-check/booklet-text-review-20261211/answer-format-audit-candidates.json`의 확인 목록을 갱신했다. 번역본 공개 등록은 게시 권한 확인 대기 상태다. [2019 AMC 12 B 번역 보존본](https://www.scribd.com/document/537998851/2019-AMC12B-De-thi-TA-TV-Dap-an) · [2020 AMC 12 A 재조판](https://www.stemivy.com/2020-AMC%2012A%20Problems.pdf#page=5) · [2021 가을 AMC 12 B 대조본](https://shsmathteam.com/wp-content/uploads/2021/11/fall_2021_amc_12_b_solutions.pdf#page=1)

### 2026-12-11 · 2025·2026 AMC 10·12 답안 안내 및 A4 인쇄 검수

- AMC 10·12 A/B 여덟 회차에서 객관식 원책자에 없는 답안 형식 안내 44건을 세 언어 시험지에서 제거했다. 2025 AMC 12 B 12번의 반올림 조건과 수직면 가정, 2025 AMC 10 A 13번과 AMC 12 A 5번에 공통으로 실린 정사각형의 올바른 변 길이 비를 유지했다. [2025 AMC 10 A 보존본](https://www.scribd.com/document/1015253383/G8jH8Z1-1) · [2025 AMC 12 B 보존본](https://www.scribd.com/document/951384619/AMC-12B-2025-olyemp) · [2026 AMC 12 B 보존본](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12B-Paper.pdf)
- 채점에 쓰는 정답 199개를 MAA 허가 아카이브와 대조했고 2025 AMC 12 A 25번의 무효 처리를 유지했다. A4 48종 600쪽에서 문항 순서·보기·그림·풀이 공간을 확인했다. 외장 비공개 목록은 각 회차의 `official-text-review-20261211`을 가리킨다. [2025 AMC 12 A 25번 정정 기록](https://live.poshenloh.com/past-contests/amc12/2025A/problem/25)
- 답안 안내 후보는 15회차 37문항으로, AMC 10 9문항과 AMC 12 28문항이 남았다. 번역 시험지의 공개 등록은 게시 권한 확인 대기 상태다.

### 2026-12-11 · AMC 10·12 열다섯 회차의 답안 안내 대조

- 2021년 가을 AMC 10 A/B, 2023년 AMC 10 A/B, 2024년 AMC 10 A의 원책자 보존본에서 원문에 없는 답안 안내 22건을 확인했다. 스캔은 Apple Vision, 학교 보존본은 페이지의 색인 본문을 사용했다. 2023년 AMC 10 A 8번의 화씨 단위도 `°F`로 바로잡았다. [2021 가을 A형](https://www.isinj.com/mt-amc10/2021-AMC-10A-Problems%28fall%29.pdf) · [2021 가을 B형](https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf) · [2023 A형](https://crsouth.crsd.org/uploaded/AMC_10A_2023.pdf#page=2) · [2023 B형](https://www.thethinkacademy.com/blog/wp-content/uploads/2025/10/2023AMC10B-1.pdf) · [2024 A형](https://crsouth.crsd.org/uploaded/AMC_10A_2024.pdf#page=6)
- AMC 12에서 같은 시행일의 AMC 10 원책자 문항과 영문 지문·보기 순서·정답이 일치한 22문항에 같은 수정을 적용했다. 15회차의 정답 375개를 MAA 허가 아카이브에 대조했고, 세 언어 A4 90종 1,057쪽에서 문항과 그림·규격을 확인했다. 외장 비공개 목록은 `official-text-review-20261211`과 `shared-item-text-review-20261211`의 최신 판본을 가리킨다.
- 답안 안내 대조 후보는 AMC 10 31문항, AMC 12 50문항이 남았다. AMC 12에서 같은 문항으로 대조한 회차는 해당 회차의 원책자 전체 대조가 남아 있다.

### 2026-12-11 · AMC 8 최근 8회 답안 형식과 막대그래프 번역

- 2018·2019·2020·2022·2023·2024·2025·2026 AMC 8의 답안 형식 안내 32개를 원책자와 대조했다. 세 언어에서 원문에 없는 지시를 제거하고, 2018년 8번의 반올림 조건은 유지했다. 같은 문항의 막대값 7개를 보존해 한국어와 싱가포르 중국어 축 이름을 넣었다. 2023년 23번은 예시 그림 안내를 원책자와 맞췄다.
- 스캔본은 Apple Vision으로 문구를 찾고 책자 페이지를 대조했다. MAA 허가 아카이브 정답 200개와 일치했다. 최신 삼언어 A4 48종 630쪽에서 문항 순서, A–E 보기와 그림, 인쇄 여백을 확인했다. 외장 비공개 검수 목록은 회차별 `official-text-review-20261211` 판본을 가리킨다. 번역 시험지의 공개 등록은 게시 권한 확인 대기 상태다. [2018 AMC 8 책자](https://www.isinj.com/mt-amc8/2018-AMC8-Problems.pdf#page=4) · [2023 AMC 8 정답표](https://live.poshenloh.com/past-contests/amc8/2023/answers) · [2026 AMC 8 정답표](https://live.poshenloh.com/past-contests/amc8/2026/answers)
- 답안 형식 대조 후보는 AMC 10의 53문항과 AMC 12의 72문항이다. 외장 `source-approval-check/booklet-text-review-20261211/answer-format-audit-candidates.json`에 회차·문항별로 기록했다.

### 2026-12-11 · AMC 10 여섯 회차의 답안 형식 문구 검수

- 2019·2020·2022 AMC 10 A/B의 원책자에서 답안 형식을 따로 지정하지 않은 19문항을 확인했다. 세 언어 원고에서 분수·소수·비·정수로 답하라는 추가 문장을 제거하고 문항 순서와 A–E 보기·그림은 유지했다. 2020 AMC 10 A 1번 한국어·싱가포르 중국어에서는 질문 다음에 분수식이 나오도록 배치를 바로잡았다. [2019 A형 책자](https://www.isinj.com/mt-amc10/2019-AMC-10-A-Problems.pdf) · [2019 B형 책자](https://www.isinj.com/mt-amc10/2019-AMC-10-B-Problems.pdf) · [2020 A형 책자](https://www.isinj.com/mt-amc10/2020-AMC-10-A-Problems.pdf) · [2020 B형 책자](https://www.isinj.com/mt-amc10/2020-AMC-10-B-Problems.pdf) · [2022 A형 책자](https://maa.org/wp-content/uploads/2024/08/2022_AMC10A-Problems.pdf) · [2022 B형 책자](https://www.isinj.com/mt-amc10/2022-AMC-10B-Problems.pdf)
- MAA 허가 아카이브로 정답 150개를 대조했다. A4 36종 434쪽을 출력하고 전체 문항 순서, A4 규격, 언어와 그림을 검사했다. 외장 비공개 검수 목록은 회차별 `official-text-review-20261211` 판본을 가리킨다. [2020 AMC 10 A 정답표](https://live.poshenloh.com/past-contests/amc10/2020A/answers) · [2022 AMC 10 B 정답표](https://live.poshenloh.com/past-contests/amc10/2022B/answers)
- 현재 원고의 답안 형식 안내 후보 157문항을 회차별로 기록했다. AMC 8 32문항, AMC 10 53문항, AMC 12 72문항이며 각 문구가 원책자에 있는지 직접 대조해야 한다. 외장 `source-approval-check/booklet-text-review-20261211/answer-format-audit-candidates.json`에 있다.

### 2026-12-11 · 질문 도우미 연습 진도와 편집형 시험지 대조

- 오답·미응답 중 실제로 열 수 있는 연습문제만 진도에 집계한다. 연결된 연습이 한 건도 없으면 진도 줄을 숨긴다. 질문 도우미는 해설과 힌트를 계속 제공한다.
- AMC 8·10·12와 AIME의 문항별 유사문제, 연결된 개념 연습, 준비 중 상태를 한국어·영어·싱가포르 중국어로 구분해 검사했다. 문항별 판서를 불러올 수 없을 때 공통 손글씨 풀이가 모바일 가로 화면에서 여러 부분으로 나뉘고, 설명이 유지되는지 확인했다. 질문 도우미, 채점, 누적 진단과 시험지 선택 검사 81건을 통과했다.
- 2020 AIME I 9번의 복원추출 조건과 2022 AMC 10 B 2·16·19번의 그림 안내·문구를 공식 책자 보존본과 대조했다. 외장 비공개 원고의 삼언어 A4 12종 111쪽에서 문항 순서와 A4 규격을 확인했다. 판본은 각 회차의 `booklet-review-20261211`에 있으며 공개 등록은 권한 확인 대기 상태다. [2020 AIME I 책자](https://www.isinj.com/mt-aime/2020AIME-IProblems.pdf) · [2022 AMC 10 B 책자](https://www.isinj.com/mt-amc10/2022-AMC-10B-Problems.pdf)
- 2019·2020 AMC 10 A/B 네 회차도 공식 책자 보존본의 본문 그림 9개와 세 언어의 출력 PDF 24종 283쪽을 대조했다. 두 해의 책자에 대한 Apple Vision 추출문과 문항별 그림 위치는 외장 비공개 기록에 있다. 전체 문구·수식의 추가 대조는 남아 있다.
- Pages 실행 `48738084607`에서 배포했고 공개 HTML과 도우미 스크립트가 `6aeccd69`와 일치한다. Aside의 844×390 화면에서 2023 AMC 8 7번의 그림과 설명이 함께 바뀌고, 2025 AMC 8 6번은 유사문제에서 돌아와도 보던 풀이 단계가 유지됨을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48738084607)

### 2026-12-11 · AMC 8 최근 8회 책자 그림 및 AMC 10 A 원본 대조

- MAA 책자 보존본과 대조해 2022 AMC 8 25번의 귀뚜라미 그림, 2025 AMC 8 22번의 옷걸이 그림을 세 언어에 추가했다. 2025년 그림은 원책자와 같은 구성을 필기 없는 재조판 자료에서 확인했다. 수정분 A4 12종 169쪽과 최근 8회차의 선택 A4 48종 631쪽에서 문항 순서 및 규격을 확인했다. 2019년은 표지·문항을 대조해 동명 링크에서 내려오는 2018년 책자를 식별했다. 외장 비공개 기록은 `source-approval-check/amc8-booklet-coverage.json`에 있다. [2022 책자](https://www.isinj.com/mt-amc8/2022-AMC8-Problems.pdf#page=11) · [2025 옷걸이 그림 대조본](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/12/AMC8_2025_Problems_ThinkAcademy.pdf#page=12)
- 2022 AMC 10 A의 공식 문제지 본문 그림 5개·보기 125개와 공식 풀이의 정답 25개를 확인했다. 8문항의 표현과 수식 문장부호를 보완해 A4 6종 79쪽을 재출력했다. 외장 해당 회차의 `booklet-review-20261211`에 보관한다. [공식 문제지](https://maa.org/wp-content/uploads/2024/08/2022_AMC10A-Problems.pdf) · [공식 풀이](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf)
- Aside에서 2023 AMC 8 MAA 자료 페이지의 문제지 링크를 확인했다. 해당 PDF 요청은 검수 브라우저에서 HTTP 403을 반환했다. 이 작업은 외장 원고와 출력 검수, 인수인계 반영까지다.

### 2026-12-11 · Algebra 2 공개 확인과 AMC 8 그림 보완

- Pages 실행 `48733472075`가 성공했다. 공개 파일 5개가 `4049a510`과 일치한다. 공개 390px 화면에서 영어로 시작해 한국어로 바꿔도 답이 유지됐고, 싱가포르 중국어로 제출해 40문항 결과와 같은 언어의 단원 교재를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48733472075)
- 2024 AMC 8 공식 책자의 13번·19번, 2026 AMC 8 공식 책자의 17번·19번 그림을 비공개 검수 원고의 세 언어에 추가했다. 외장에서 두 회차의 A4 12종 156쪽을 재출력해 문항 순서와 규격, 그림 표시를 확인했다. 2023·2024·2026의 개정 출력은 각 회차의 `source-review-20261211`에 있다. [2024 책자 보존본](https://www.isinj.com/mt-amc8/2024-AMC8-Problems.pdf) · [2026 책자 보존본](https://ojhmathteam.org/wp-content/uploads/2026/02/2026-amc-8-.pdf)

### 2026-12-11 · 2023 AMC 8 공식 문제지 그림 재대조

- 2023 AMC 8 세 언어의 25문항과 보기 125개를 원본과 대조해 6문항의 표현을 보완했다. 당시 편집용 목록에서 빠졌던 7번 좌표 그림과 15번 통학로 그림은 MAA 공식 문제지 4·6쪽과 대조한 보존본에서 가져왔다. 본문 그림 14개, 그림 보기 5개, 공개 정답표 25개가 연결된다. [MAA 공식 문제지](https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf) · [정답표](https://live.poshenloh.com/past-contests/amc8/2023/answers)
- 외장 비공개 검수 자료의 `2023-amc8/source-review-20261211`에서 두 가지 문항 배치로 A4 6종 79쪽을 재출력했다. 문항 순서·쪽 규격·인쇄 여백과 복원된 그림이 들어간 쪽을 확인했다. 공개 번역 시험지는 재사용 권한 확인 대기 상태다.

### 2026-12-11 · 보딩 Algebra 2 과정 진단

- 미국 교과의 Algebra 2 과정 진단을 보딩 안에서 연다. GFIELD 워크북의 다항식, 이차함수와 방정식, 유리식과 유리함수, 지수·로그함수, 수열과 복소수에서 각각 8문항을 새로 작성했다. 같은 지문과 풀이를 한국어·영어·싱가포르 중국어로 선택한다. 행렬은 워크북에서 선택 확장으로 공부할 수 있다.
- 제한 시간 없이 풀고 1–5단원 버튼으로 이동한다. 제출하면 전체 정답 수, 단원별 정답과 미응답, 문항별 풀이를 보며 같은 언어의 교재로 이어진다. 점수의 기준은 이번 40문항이다.
- Mac 외장 작업본에서 교수설계와 UX 문구 스킬로 작업했다. 40문항의 정답·보기·단원 연결을 검산했고, 교과·보딩 로드맵·내 공부·Grade 7 워크북 관련 검사 65건을 통과했다. Aside의 390px 화면에서 단원 이동, 수평 분수선, 응답을 보존하는 세 언어 전환, 중국어 결과 및 교재 열기를 확인했다.

### 2026-12-11 · 중국어 웹 시험지 60회 연결

- MAA 허가를 받아 운영하는 LIVE 아카이브의 중·영 병기 웹 시험지를 같은 연도·시험형에 연결한다. 시험지 언어 옆에서 열 수 있다. 문항 풀이의 중국어 보기에서도 같은 시험형과 문항 번호를 가진 LIVE 페이지를 연다. 제한 시간 응시 중에는 외부 시험지 링크를 숨긴다. [LIVE 중국어 기출](https://live.poshenloh.com/zh/past-contests)
- 최근 60회차 중국어 웹 페이지에서 1,340문항의 번호와 중국어 지문을 확인했다. 무효 1문항을 제외한 정답 1,339개가 등록 정답표와 일치했다. 연결된 PDF는 영어 원본이며, GFIELD의 한국어·싱가포르 중국어 A4 시험지 공개 등록은 권한 확인이 남았다.
- 외장 `source-approval-check/maa-permission-inquiry-draft.md`에 2023 AMC 8부터 60회차까지의 영문 문의 초안을 보관했다. 문의는 작성 상태다. MAA는 대회 관리자 포털에서 간체 중국어 시험지를 제공한다고 안내한다. 과거 회차 제공 범위와 공개 재사용 조건을 함께 확인할 항목으로 남겼다. [MAA FAQ](https://maa.org/maa-amc-registration-faq/) · [MAA 이용 안내](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf#page=1)
- 시험지·응시·문항 복습 검사 72건과 질문 도우미 검사 2건이 통과했다. 390px에서 언어와 2021 A/B 회차 변경, 제한 시간 동안 링크 숨김, 복습의 같은 문항 연결을 확인했다. `3cec9fd3` 배포 후 공개 파일 7개를 대조하고, 2023 AMC 8·2021 AMC 10 가을 B·2022 AIME II와 2023 AMC 8 12번에서 화면의 중국어 연결을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48731772531)

### 2026-12-11 · 2022 AIME I 중앙값과 남은 점수 분포

- 2022 AIME I의 보존 성적 기록 두 곳에서 중앙값 4점이 일치한다. 평균 표기가 달라 회차 채점 결과에는 내 점수와 중앙값을 표시한다. 응시 인원·지역 범위가 확인되기 전에는 점수별 인원·백분위와 합치지 않는다. [AoPS 회차 기록](https://artofproblemsolving.com/wiki/index.php/AMC_historical_results#AIME_I_2) · [회차별 성적 표](https://en.wikipedia.org/wiki/American_Invitational_Mathematics_Examination#Historical_results)
- 2019 AMC 10A는 공개 기관의 상위 기준점과 MAA 지부의 전체 인원 자료를 다시 확인했다. MathDash는 전체 분포 미확보로 표시하고 자체 사용자 점수를 제공한다. MAA 공개 포털의 최신 학년도는 2025/2026이며, 최신 AMC 10·12는 2025년 가을이다. 최근 60회차의 점수별 인원 근거는 51회다. [MAA 지부 보고서](http://sections.maa.org/michigan/newsletters/Vol46no1_Fall_2019.pdf#page=19) · [MathDash](https://mathdash.com/official/2019-amc-10a) · [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- Aside로 원래 표를 대조했다. 한국어·영어·싱가포르 중국어에서 I/II 회차 구분, 전체 채점 전 표시 보류, 390px 화면을 확인했다. 회차별 자료 목록이 기존 근거와 일치하며 관련 검사 75건이 통과했다. `4ca7fa23`의 공개 파일 3개가 메인과 일치했고, Aside로 공개 390px 화면에서 채점 후 세 언어를 전환해 중앙값 표시를 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48729433722)

### 2026-12-11 · Grade 7 유리수 진단 교사 채점 연습

- 교사 채점 네 문항에 만점과 동등한 다른 풀이, 필수 근거 부족, 미응답의 합성 답안 16개를 만들었다. 세 언어 검토지, 빈 독립 채점 기록, 담당자 대조표를 Mac 외장 비공개 검수 폴더의 `teacher-calibration`에 보관한다.
- 비공개 응답 화면에서 320px 한국어·390px 영어·1280px 싱가포르 중국어로 가상 답안 12회 제출을 재현했다. 교사 기록 48건과 미응답 12건의 연결, 마지막 검토 전 점수 보류, 원고 해시 유지, 브라우저 저장·외부 요청 0건을 확인했다. 진단·교사 검토·보고서 코드 검사 18건도 통과했다.
- 이 검사는 합성 답안의 검토 흐름이다. 실제 독립 교사 두 명의 채점과 의견 조율, 정식 문항 심사, 승인된 전달 환경에서의 파일럿은 대기 상태다.

### 2026-12-11 · 같은 학년 점수 경계와 문항 풀이의 회차 이름

- 2021 AMC 10·12 풀이 화면과 A4 해설지, 학년별 점수 경계에서 같은 봄·가을 회차 이름을 표시한다. 보관 코드와 정답·분포 자료 연결은 기존 값을 사용한다.
- 같은 학년의 백분위 경계에 점수가 정확히 닿으면 경계와 같은 점수로 표시한다. 2021년 가을 AMC 12 A의 12학년 75점과 79.5점으로 동점·초과 안내를 확인했다. 한국어·영어·싱가포르 중국어에서 회차 표시와 기준점 문구를 확인했다. 채점·풀이·원본 목록 검사 46건과 2021년 인쇄·판서 검사 5건이 통과했다.
- 앞선 메인 커밋의 Pages 배포는 두 번 시간 초과됐고, 변경을 포함한 `64c8219f`의 배포는 성공했다. 공개 파일 23개가 메인과 일치한다. 공개 390px 화면에서 내 공부의 2021년 가을 AMC 10 B 열기와 세 언어 채점, 2021년 가을 AMC 12 A의 75점 경계 및 편집형 해설지 쪽 넘침을 확인했다. [배포 기록](https://github.com/docssam1/lete-on/actions/runs/48727801912)

### 2026-12-11 · 2021 AMC 10·12 봄·가을 회차 이름 통일

- AMC 10·12 모두 A형·B형을 봄과 가을로 구분한다. 내 공부, 기출 응시·채점, 같은 회차의 분포와 해설지 인쇄는 같은 회차 이름을 세 언어로 표시한다. 저장된 답안과 기존 링크는 같은 시험지에 이어진다.
- 원본 PDF 링크 8개와 공개 정답표의 정답 200개를 각각 해당 회차에 대조했다. 회차, 내 공부, 진단, 질문 도우미 검사 106건과 회차별 인쇄·판서 검사 15건이 통과했다. [AMC 10 원본 목록](https://live.poshenloh.com/past-contests/amc10) · [AMC 12 원본 목록](https://live.poshenloh.com/past-contests/amc12)
- 최근 60회차에 점수별 인원 또는 범위가 있는 회차는 51개다. 미확보 9개는 2019 AMC 10 A, 2026 AMC 10·12 A/B 네 회차, 2019·2020 AIME II와 2022 AIME I·II다. 공식 백분위 점수 경계는 전 구간 28개, 일부 20개, 미확보 12개다.
- 시험지의 한국어·싱가포르 중국어 편집본 공개 등록은 번역·게시 권한 확인이 남았다. Grade 7 유리수 정식 진단 18문항은 독립 심사·실제 학생 파일럿·인증 배포가 남았다.

### 2026-12-11 · 내 공부 완료 표시와 Grade 7 진단 안내

- 교과와 경시를 한 목록에서 담고 순서를 유지한다. 자료를 열면 ‘열어 봄’, 회차별 채점이 완료되면 ‘시험 완료’, 단원 워크북을 풀어 완료 기록이 생기면 ‘워크북 완료’를 지금 공부와 목록에 표시한다. 기존 학습 기록을 읽고 목록 저장 형식은 그대로 사용한다.
- Grade 7의 공개 모의고사는 바로 열고 내 공부로 돌아올 수 있다. 별도 정식 유리수 진단은 18문항 독립 검수 대기로 안내하며 공개 단계는 준비 중이다.
- Mac 외장 작업본에서 UX 문구 스킬을 적용했다. 별도 Chrome 창을 사용해 AMC 8 2023 답안 채점, Grade 7 유리수 워크북 36문항, 다른 회차 구분, 다른 탭과 새로고침, 세 언어, 순서 보존을 확인했다. 관련 검사 58건이 통과했다.

### 2026-12-11 · Grade 7 유리수 진단 제출·채점 연결 검수

- 제출한 빈 답안은 총점에 0점으로 반영하고, 오류 유형과 개념별 관찰 수에서는 제외한다. 두 문항을 모두 비운 평가 요소에는 정답률 대신 추가 확인이 필요한 상태를 남긴다. 서술형 미응답도 교사가 해당 제출의 검토 기록을 확인해야 한다. 진단 보고서의 미응답 표시는 한국어·영어·싱가포르 중국어를 지원한다.
- 외장 비공개 검수 화면에서 revision 11의 18문항에 가상 답안을 입력했다. 선택형 답은 보기의 실제 ID로, 수치형 답은 정확한 유리수로 대조했다. 자동 채점 14건과 교사 검토 기록 4건을 단원 진단 엔진에 넘겨 빈 답안 2건, 12/18점, 7.NS.A.1a 관찰 0건을 확인했다. 320px 한국어·390px 영어·1280px 싱가포르 중국어에서 같은 결과였다. 외부 요청, 브라우저 저장, 비공개 원고 변경은 없었다. 공개 코드 계약 검사 82건과 교과 브라우저 검사 7건도 통과했다.
- 정식 진단은 독립 심사·문항 승인·파일럿·인증 배포 전 잠금 상태다. 이번 검수는 제출·채점·보고서 코드와 가상 답안에 대한 오프라인 검사다. 현재 공개할 보딩 파일 전체와 이 변경의 파일 7건은 비공개 자료 경계 검사를 통과했다. 부분 복제의 누락 객체로 저장소 전체 과거 이력 검사는 끝나지 않았다.

### 2026-12-11 · 과거 AIME 세 회차 성적 요약

- 2019 AIME II 6.47점·6점, 2020 AOIME 6.13점·6점, 2022 AIME II 4.40점·4점의 평균·중앙값을 같은 회차의 채점 결과에 표시한다. 원자료에서 응시 인원과 지역 범위를 확인할 수 없어 점수별 인원, 백분위, 학년 비교, 예상점수 계산에는 사용하지 않는다. [AoPS 회차별 성적 기록](https://artofproblemsolving.com/wiki/index.php/AMC_historical_results) · [2019·2020 수치 보존본](https://www.ivytrack.org/forum.php?mod=viewthread&tid=19383)
- 2022 AIME I 평균은 AoPS 기록 4.83점, 위키백과 4.82점, 다른 재게시 자료 4.98점으로 갈린다. 동일한 응시 집단인지 확인될 때까지 그 회차 요약은 표시하지 않는다. 최근 60회차의 점수별 인원 또는 인원 범위 51회, 공식 백분위 경계 전 구간 28회·일부 20회는 그대로 집계한다. [AoPS 2022 AIME I](https://artofproblemsolving.com/wiki/index.php/AMC_historical_results#AIME_I_2) · [재게시 자료](https://www.jingsailian.com/news/662619.html)
- Mac 외장 작업본에서 Aside로 자료를 대조했다. 390px 화면에서 한국어·영어·싱가포르 중국어, 부분 입력 시 숨김, 2022 I/II 구분, 공식 기준 및 인원표와의 분리를 확인했다. 관련 자동 검사 73건과 회차별 자료 목록 검사가 통과했다.

### 2026-12-11 · Grade 7 유리수 정식 진단 교사 채점 흐름 검수

- 가상 답안으로 자동 채점 14문항과 교사 검토 4문항을 재현했다. 교사 검토가 하나라도 빠지면 분석 버튼이 비활성화되며, 네 건이 모이면 기존 진단 엔진과 교사용 보고서 코드로 분석을 미리 볼 수 있다. 검토를 수정하면 이전 분석을 지운다. 별도 학생 화면에는 검토 수와 결과 공개 대기 상태만 표시한다.
- 한국어·영어·싱가포르 중국어와 320px·390px·1280px 조합 9개에서 검토 기록, 분석, 학생 상태와 새로고침 초기화를 확인했다. 네트워크·브라우저 저장은 0건이었다. 공용 진단 및 문항 서명 검증 41건도 통과했다. 공식 문항과 정답, 정식 승인 상태는 그대로다.
- 검수 화면은 외장 비공개 경로에 보관한다. 독립 심사와 문항 승인 이후 정식 교사 권한, 학생 소유권, 제출·채점 기록의 연결 검수와 파일럿이 남았다.

### 2026-12-11 · Grade 7 유리수 정식 진단 답안 확인·제출 검수

- 기존 비공개 검수 화면에 응답·미응답 수, 번호별 문항 이동과 제출 확인을 추가했다. 한국어·영어·싱가포르 중국어와 320px·390px를 조합한 6개 키보드 흐름에서 18문항 접근, 빈 답안 이동, 취소, 제출 확인과 새로고침 초기화를 확인했다. 320px에서도 확인 창의 18개 번호가 두 열로 표시된다.
- Chrome 접근성 트리에서 세 언어 각 18문항의 입력 이름과 설명을 확인했다. 기존 그림 대체 설명과 단답형 안내·서술형 지시문을 각각 관련 입력에 연결했다. 외부 요청은 0건이었다. A4·Letter 6개 인쇄본 108쪽은 이전 비공개 검수본과 72dpi에서 일치한다. Grade 7 진단 관련 공용 코드 검사 27건도 통과했다.
- 원고 18문항과 승인 상태는 그대로다. 실제 보조기술 검수, 실물 인쇄, 독립 심사, 학생 파일럿과 공개 승인이 남았다. 검수 화면·자료는 Mac 외장 비공개 경로에 보관한다.

### 2026-12-11 · 2019 AMC 10A 응시 인원과 만점자

- MAA 미시간 지부의 2019년 11월 소식지 PDF 19쪽에서 2019 AMC 10A 세계 응시자 42,101명과 학교 1,920곳을 확인했다. 공개 요약 자료 두 곳의 평균 51.66점이 일치했다. 만점자 22명은 두 기관의 공개 자료가 일치한다. 기존 상위 기준점과 함께 회차별 진단 요약에 표시하고, 출처도 연결했다. [MAA 지부 보고서](http://sections.maa.org/michigan/newsletters/Vol46no1_Fall_2019.pdf#page=19) · [TestDaily](https://www.testdaily.cn/amc-20200310/) · [Think Matrix](https://www.think-matrix.com/math_planet/awards_setting_and_historical_result) · [Ivy League Education Center](https://ivyleaguecenter.org/2020/02/08/amc-10-12-prep-for-rising-7th-to-12th-graders-summer-weekend-course-starting-june-20/) · [美藤国际](https://www.mt100edu.com/h/576.html)
- 2019 AMC 10A의 점수별 인원표와 원 MAA 성적 보고서는 미확보다. 응시 인원·만점자 수를 학년별 비교나 개별 점수 백분위에 사용하지 않는다. MAA EduView의 최신 학년도는 2025/2026이어서 2026년 11월 AMC 10·12 네 회차는 계속 미확보다. 최근 8년의 점수별 인원 비교는 51/60회차다. 2019 AMC 10A와 2019 AMC 12 A/B를 골라 세 언어와 자료 범위를 확인했다.

### 2026-12-11 · 원본 PDF와 편집형 시험지 연결 검수

- 공개로 등록된 편집형 시험지는 영어 원본 PDF를 불러올 수 없어도 열기·인쇄·시간을 재는 응시가 가능하다. 응시 중 새로고침하면 시작한 편집형 언어, 답안과 마감 시간이 유지된다. 문항·선지와 정답표가 해당 연도·회차와 일치하고 공개 검수 조건을 모두 충족하는 원고만 학생 화면에 표시한다.
- 외장의 2023·2025 AMC 8 실제 원고로 로컬에서 등록 경로를 재현했다. 원본 PDF 연결을 차단한 상태에서 문항 번호, 보기 125개, 전체 그림과 풀이 칸을 확인했다. 세 언어와 쪽당 최대 2·3문항 조합의 A4 출력 12개를 기존 비공개 인쇄본과 72dpi로 대조해 모두 일치했다. 공개 카탈로그의 번역 등록은 권한 확인 대기 상태다.
- 공개 적용은 Pages 실행 `48715828766`에서 확인했다. 공개 2023 AMC 8의 영어 편집형 1–25번과 공개 전 두 언어의 준비 상태를 확인했다. 성적 검사는 2019 AMC 12A/B의 각 자료, 2019 AMC 10A의 미확보 상태, 2021 AMC 10A의 봄과 가을 분포를 회차별로 대조하도록 갱신했다. AIME도 2021 I의 양의 점수 15행과 2022 II의 미확보 상태를 별도로 확인한다.

### 2026-12-11 · 기출 인쇄본 60회 재검수 및 2025 AMC 8 번역 보완

- 외장에 보관한 60회차의 편집 원고 1,340문항을 현재 편집형 검증 코드와 등록 정답표에 대조했다. 기존 세 언어 A4 출력 360개 3,868쪽의 규격, 문항 번호와 풀이 칸을 확인했다. 원본 PDF 60개가 보관 목록의 SHA-256과 일치했고, 그중 최근 5개년 AMC 8·10·12 25개는 기존 Drive에 있다.
- 2025 AMC 8은 원본과 세 언어를 재대조해 접는 조건, 통로 배정 예시, 경로 그림 설명 등을 포함한 9문항의 표현을 수정했다. 정답 25개와 보기 125개를 원래 순서로 확인했고, 세 언어 A4 PDF 6개를 새로 검수했다. 검수 원고와 PDF는 외장 비공개 자료로 보관한다. [원본 답안과 시험지](https://live.poshenloh.com/past-contests/amc8/2025/answers)

### 2026-12-11 · 2021 AIME I 미국 표본의 1–15점 비교

- 공개 미국 점수표의 1–15점 누적 비율 15개를 두 자리 버림 규칙으로 역산했다. 원본 비율마다 가능한 정수 인원은 하나였으며 4,610명, 만점 6명이다. 나머지 1,335명은 0점 응시자와 결시자로 나눌 근거가 없어 0점 행을 표시하지 않는다. 같은 점수와 더 높은 점수의 인원만 원본의 미국 표본에서 비교한다. [원본 표와 범위 설명](https://www.jingsailian.com/news/36883.html)
- 2021 AIME I의 부분 범위를 회차별 근거 목록에 추가했다. 최근 60회차 중 51회차에 점수별 인원 또는 인원 범위 자료가 있다. 공식 백분위 점수 경계 확보 현황은 그대로다. 390px 화면의 세 언어에서 0점과 8점을 채점해 표시 범위와 출처를 확인했다. 관련 자동 검사 73건을 통과했다.

### 2026-12-11 · Grade 7 유리수 정식 진단 비공개 화면·인쇄 검수

- 320px·390px에서 네 보기의 수직선 바로 아래에 각 이동 화살표를 표시했다. 두 그림 영역을 같은 비율로 읽을 수 있고 접근성 트리에는 한 그림으로 표시된다. 원본 문항·보기·대체 설명을 세 언어에서 모두 대조했으며 기존 그림 세 개의 해시와 revision 11 원고 해시를 재확인했다.
- 세 언어의 모바일·A4·Letter 12개 조합에서 각 18문항을 검수했다. 인쇄 PDF 여섯 건 108쪽의 추출 문구가 기존과 일치하며 A4 54쪽은 72dpi 픽셀 비교도 일치한다. Letter는 612 × 792pt 정규 규격으로 맞췄다. 검수 파일은 Mac 외장 비공개 작업 경로에 있다.
- 18문항 원고, 정답, 채점 및 승인 상태는 기존의 잠금 상태다. 실제 보조기술·실물 인쇄와 독립 심사, 학생 파일럿 및 정식 공개 승인이 남아 있다.

### 2026-12-11 · 질문 도우미 판서 검사 갱신

- 이전 검사는 공통 손글씨 판서가 나타나는 것을 전제로 해 전용 그림 판서가 추가된 회차에서 다섯 건이 실패했다. AMC 10·12와 AIME 52회차의 1,140문항·11,556개 언어별 단계를 전용 그림으로 다시 확인했다. 전용 파일을 불러오지 못하는 경우의 공통 손글씨, 여러 부분으로 나뉘는 풀이, 재생과 정답 열기도 별도로 검사했다.
- 질문 도우미·유사문제·모바일 가로 화면 검사 30건을 통과했다. 기존 공개 화면의 코드는 그대로 검증했다.

### 2026-12-11 · 2021년 봄 AMC 10·12 네 회차 및 2020 AIME I 전체 인원

- 2021년 3월 25~26일자 MAA 보고서 네 장에서 상위 25·50·75% 기준과 표준편차, 점수별 인원 범위를 추가했다. AMC 10B 응시 인원을 원본의 19,719명으로 바로잡았다. AMC 10A는 24,817명, AMC 12A는 16,887명, AMC 12B는 13,677명이다. 404개 점수 막대를 읽고 회차별 총원·평균·표준편차·분위 경계와 양립하는 서로 다른 두 분포를 검산했다. [MAA 보고서 보존본](https://www.sohu.com/a/473124616_121049721)
- 2020 AIME I은 4,239명의 MAA 전체 성적표에서 0–15점 인원을 확인했다. 16개 점수 행에서 인원 합과 누적 비율이 모두 일치했다. 기존 미국 표본 4,124명은 별도 근거로 보존했다. AIME은 같은 점수와 함께 낮은 점수·높은 점수 인원을 표시한다. [2020 AIME 전체 성적표](https://p2.itc.cn/images01/20210620/0528b7d9f176420da01b2482ad9d4b96.jpeg)
- 최근 60회차 중 점수별 인원 근거가 있는 회차는 50개다. 지역이 다른 수치를 합치지 않았다. 진단·점수 분포 자동 검사 76건과 390px 화면에서 세 언어로 진행한 여섯 회차 실채점 흐름을 통과했다. 같은 날 이전 2019 AMC 12A 추가분도 공개 사이트에서 검수했다.
- Grade 7 유리수 정식 진단은 기존 18문항의 구조·계산 검사와 세 그림 연결을 재확인했다. 독립 심사와 공개 승인 대기 상태다.

### 2026-12-11 · 2019 AMC 12A 점수별 인원 범위

- 2020-03-10 기준의 MAA 보고서 보존본에서 1.5점 단위의 막대를 읽어 응시자 34,476명의 점수별 인원 범위를 추가했다. 질문 도우미와 연결된 기출 진단의 결과 화면에서 2019 AMC 12A 점수에 대해 낮은 점수, 동점, 높은 점수의 인원 범위를 확인한다. 만점자 23명은 인쇄 표에 적힌 수를 썼다. [보고서 보존본](https://www.testdaily.cn/12172/)
- 800 × 475 픽셀 이미지에서 표시 오차를 감안했으며, 원본 평균·표준편차·상위 점수 경계·총원과 양립하는 서로 다른 두 인원 분포를 검산했다. 회차별 현황 CSV 및 감사 명령에 그래프 인원 범위와 출처를 추가했다.
- 2019 AMC 12 A/B 시험을 390px 모바일 화면에서 각각 모의 채점해 회차별 인원 범위와 세 언어 전환을 확인했다. 진단과 점수 분포 관련 자동 검사 74건이 통과했다.
- 최근 60회차 중 점수별 인원 근거가 있는 회차는 46개다. 2026년 12월 11일 MAA 공개 점수표에서 최신 AMC 10·12 항목은 2025년 가을 회차였다. 2026년 가을 네 회차의 공개 성적표는 확인되지 않았다. [MAA 공개 성적표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)

### 2026-12-11 · 2020 AMC 8 전체·학년별 상위 점수표

- MAA 보존 점수표에서 12–25점의 14개 행을 찾았다. 표시 구간은 전체 21,036명이며 학년 열의 합이 모든 점수 행의 전체 인원과 일치한다. 답안을 채점한 뒤 전체와 선택 학년 그룹에서 동점 인원과 더 높은 점수를 받은 인원을 확인할 수 있다. [MAA 학년 점수표 보존본](https://www.testdaily.cn/52247)
- 누적 백분율에 맞는 전체 분모는 56,095–56,101명이다. 별도 요약과 문항 응답표의 참가자 수를 합치지 않았다. 18–25점 인원은 공개 Honor Roll 및 Distinguished Honor Roll의 점수별 집계와도 일치한다. [Honor Roll](https://ivyleaguecenter.org/wp-content/uploads/2020/12/2020-amc-8-honor-roll.pdf) · [Distinguished Honor Roll](https://ivyleaguecenter.org/wp-content/uploads/2020/12/2020-amc-8-dist-honor-roll.pdf)

### 2026-12-11 · 2020 AMC 10B·12B 점수별 인원표

- Sohu에 보존된 MAA 점수표에서 AMC 10B 100.5점 이상 30행·1,575명, AMC 12B 85.5점 이상 41행·2,363명을 확인했다. Apple Vision을 사용하고 원본 이미지의 숫자와 누적 비율을 대조했다. 결과 화면은 보존 범위 안에서 동점자 수와 더 높은 점수를 받은 인원을 보여 준다. [MAA 점수표 보존본](https://www.sohu.com/a/403665922_120086105)
- 인원표의 누적 비율이 가리키는 분모는 AMC 10B 26,389–26,390명, AMC 12B 20,789–20,792명이다. 전체 점수 요약에 실린 26,553명·20,800명과 달라 서로 합치지 않았다. 글자가 보존된 구간만 표시하고 하위 인원은 계산하지 않는다.
- 2019 B형 2회차와 최근 AMC·AIME 24회차의 범위는 `343af26c`의 Pages 실행 `48707269664`로 배포됐다.

### 2026-12-11 · 최근 AMC·AIME 24회차의 공개 그래프 인원 범위

- MAA 공개 보고서에서 2023–2026 AMC 8 네 회차와 2022–2025 AMC 10·12 A/B 열여섯 회차, 2023–2026 AIME I 네 회차를 확인했다. 해당 회차의 그래프를 근거로 입력 점수보다 낮은 인원, 동점 인원, 높은 인원 범위를 진단 화면에 표시한다. [MAA 공개 점수표](https://maa.edvistas.com/eduview/report.aspx?mode=6&view=1561)
- 그래프의 1,679개 막대를 점수 눈금과 대조했다. AMC 8의 0–25점과 AIME I의 0–15점은 모두 확인됐다. AMC 10·12는 막대와 점수를 하나로 대응할 수 있는 경우만 점수별 표에 연결한다. 위치가 불명확한 막대도 범위 합계 계산에 포함한다.
- 그래프의 픽셀 단위 오차를 범위에 반영하고, MAA 총원·평균·표준편차와 함께 가능한 인원 구성이 있는지 확인했다. 실제 응시 인원과 기존 공식 상위 구간은 MAA 자료의 값을 유지한다.

### 2026-12-11 · 2019 AMC 10B·12B 점수별 인원 범위

- 두 MAA 보고서의 원래 히스토그램에서 1.5점 간격의 점수별 인원 범위를 계산했다. 결과의 「점수별 응시 인원 범위」에서 낮은 점수, 동점, 높은 점수 인원 범위를 각 회차 전체 응시자 기준으로 확인할 수 있다. 보고서의 만점자는 각각 9명과 10명으로 확정한다. [2019 AMC 10B 보고서](https://www.mathcontest.org/sites/default/files/AMC10B-2019-Score-Distribution.pdf) · [2019 AMC 12B 보고서](https://mathcontest.org/sites/default/files/AMC12B-2019-Score-Distribution.pdf)
- 막대와 눈금의 픽셀 오차를 허용해도 보고 총원·평균·표준편차와 동시에 일치하는 분포가 두 개 이상이었다. 정확한 점수 빈도 확보 현황에는 포함하지 않았다. 한·영·싱가포르 중국어, 모바일, 시험형 전환을 포함해 31건을 검사했다.

### 2026-12-11 · 2021년 가을 AMC 10·12 같은 학년 점수 비교

- AMC 10·12 A/B 네 회차의 같은 학년에서 입력 점수보다 높은 인원과 동점 인원을 추가했다. 공개 시험지 보관 코드 C/D에 연결한다. AMC 10B는 54점, 나머지 세 회차는 52.5점부터 보존돼 있다. 화면의 학년별 인원은 이 구간에 기록된 인원이다.
- Apple Vision, 원본 이미지 대조, 누적 비율 검산을 사용했다. 251개 점수행 중 9개에서 원본의 학년별 합이 표에 적힌 전체 인원보다 1명씩 적었다. 원본의 두 수치를 각각 보존했으며 학년 비교에는 해당 학년 열을 사용했다. 백분위 경계 2개를 다시 확인해 바로잡았다. [MAA 점수표 보존본](https://www.testdaily.cn/55839/)
- 2020 AMC 10A·12A의 메인 커밋은 `d42efd16`이다. Pages 실행 `48704515588`이 성공했고 실제 사이트에서 네 파일을 대조했다.

### 2026-12-11 · 2020 AMC 10A·12A 같은 학년 점수 비교

- AMC 10A 7–10학년과 AMC 12A 7–12학년에서 입력 점수보다 낮은 인원, 동점 인원, 높은 인원을 결과 화면에 표시한다. 한국어·영어·싱가포르 중국어로 확인할 수 있다.
- Apple Vision으로 MAA 보존 등재표를 읽고 불명확한 셀을 원본 이미지에서 대조했다. 양쪽 188개 점수행 합계가 별도 MAA All Students 표(36,010명·27,418명)와 일치한다. 학년별 누적 비율이 목표에 처음 닿는 점수를 다시 찾아 기존 경계 8개를 바로잡았다. [MAA 학년 점수표 보존본](https://www.testdaily.cn/12172/)
- 검증은 대상 두 회차와 학년별 0–150점, 한·영·중 언어 전환, 모바일, 다른 회차 전환을 포함한다. 다른 회차의 빈도는 해당 회차 자료가 있어야 표시할 수 있다.

### 2026-12-11 · 이전 AIME 점수 분포 보존 자료

- 2019·2020 AIME I은 공개 자료의 미국 표본 2,730·4,124명에서 점수별 인원을 환산했다. 2021 AIME II의 AoPS 재전사 1,551명은 점수 빈도와 문항별 정답 수 합계 8,413개 및 평균 5.42가 일치한다. 진단 화면은 세 자료의 표본과 출처를 표시하고 공식 백분위 기준에는 포함하지 않는다.
- 2021 AIME I 자료는 0점에 결시가 포함됐을 수 있고 다른 자료의 평균과도 달라 보류했다. 2019–2022 공식 원본 분포는 계속 미확보다. 2023–2026 AIME I의 EduView 막대, 총원, 평균, 표본 표준편차에 동시에 부합하는 분포가 회차마다 두 개 이상인지 산술 검증했다. 점수별 인원은 공식 표가 확인될 때까지 보류한다.
- AIME 성적 화면에서 해당 시험과 관계없는 AMC 8·10·12 채점 안내 링크가 표시되던 문제를 수정했다.

### 2026-12-11 · AMC 응답분포와 점수별 인원

- 2009 AMC 8 MAA 보고서 표 8의 인쇄 161쪽을 확보했다. Apple Vision과 원본 이미지로 3·4·9·12·17번을 채웠고, 25문항의 정답표와 응답률 합계를 확인했다. 표 8의 151,367명과 한국 표본 741명은 진단에서 각각 선택할 수 있다. 같은 해 AMC 10·12 A/B 100문항의 기존 수치도 MAA 보존 PDF 269~272쪽과 일치했다.
- 2020 AMC 10A·12A는 점수별 전체 인원을 추가했다. 2021년 가을 AMC 10·12 네 회차는 보존된 52.5점 또는 54점 이상에서 동점·상위 점수 인원만 표시한다. 두 자료 모두 MAA 보존본의 표를 썼으며 집계 규모가 다른 수상 점수 보고서는 그대로 유지했다. 최근 60회차의 전체 점수 빈도는 9회차, 일부 구간 빈도는 4회차다.
- 성적표와 표본 범위를 데이터 검증 스킬로 확인했다. 원본 시험지 번역은 공개 사용 권한 확인이 남아 있다.

### 2026-12-11 · AMC 편집형 시험지 선지 조판

- 편집형 시험지의 A–E 선지에도 MathML을 사용한다. 분수, 근호, 첨자가 있는 선지를 번호와 함께 보여 주고 같은 레이아웃으로 A4에 인쇄한다. 가져온 원고는 선지별 수식 수와 정답표를 검증한다.
- 원본의 그림 선택지와 공개 해설지는 기존 경로를 사용한다. 원본 문항의 번역 원고와 A4 검수본은 외장 드라이브의 비공개 검수 기록에서 관리한다.

### 2026-12-11 · 편집형 시험지 수식

- 편집 원고에서 분수·근호·첨자·여러 줄 수식을 MathML로 인쇄할 수 있다. 원고의 수식 수와 인쇄할 수식 수를 검증하고, 같은 브라우저 조판으로 화면과 A4를 출력한다. 시험 화면에서 외부 조판 서비스를 호출하지 않는다.
- AIME I·II의 한·영·중 인쇄에서 수식, 그림과 풀이 영역을 확인했다. 원본 번역 원고와 검수 PDF는 비공개 작업본에 보관한다.

### 2026-12-11 · 편집형 시험지 그림 보기

- 그림 선택지가 포함된 편집 원고에는 A–E 그림을 개별로 배치할 수 있다. 같은 레이아웃이 화면과 A4에 적용되며 숫자·문자 선택지는 기존 형식을 사용한다. PNG/JPEG 다섯 개가 온전한 원고만 이 형식을 사용한다.
- 검사용 원고와 실제 A4 검수에서 A–E 순서, 다섯 그림의 표시, 분수 렌더링, 쪽 경계를 확인했다. 원본 기출 번역 원고와 검수 PDF는 공개 저장소에 포함하지 않았다.

### 2026-12-11 · AIME II 점수별 응시 인원

- 2023–2026 AIME II의 MAA 공식 회차별 그래프에서 0–15점의 인원을 환산해 추가했다. 눈금의 한 명당 픽셀 배율은 차례로 2.8125, 1.875, 1.875, 6.25다. 각 막대 높이에 2px 인셋을 더했을 때 반올림 오차 범위에 들어가는 정수 인원은 막대마다 하나였다. 회차별 총원·평균·표본 표준편차가 공식 표와 일치했다.
- 같은 회차 진단에 낮은 점수 인원과 동점 인원을 각각 표시하고, 점수별 표와 해당 회차 MAA 링크를 추가했다. 일반·브라우저 검사 18건 통과. AIME I의 막대는 해상도상 여러 인원에 대응해 그대로 유지했다.
- 최근 60회차 중 점수별 인원을 확보한 회차는 AMC 8 3회와 AIME II 4회다. 백분위 기준 확보 현황 28회 전체, 20회 일부, 12회 미확보는 그대로다.

### 2026-12-11 · 미국 교과 과정 진단

- Algebra 1·Geometry·Precalculus에 각 15문항을 연결했다. 기존 워크북의 5개 단원마다 3문항을 내고, 한국어·영어·싱가포르 중국어로 문제와 풀이를 제공한다. 시간 제한 없이 풀고, 제출 뒤 단원별 정답·미응답과 문항별 풀이를 확인한다.
- 교과 과정 목록에서 진단을 열고, 결과의 각 단원 링크로 같은 언어의 워크북을 연다. 답안과 점수는 화면에서만 사용한다. Grade 7 두 진단과 기존 Algebra 2 연결은 그대로 검증했다.
- 45문항의 정답과 단원 연결을 검산했다. 세 과정과 세 언어를 조합한 9번의 브라우저 흐름에서 언어를 바꿔도 답이 유지되고, 정답·오답·미응답이 분리되며, 네 화면 폭에서 가로 넘침이 없었다. 교과 및 관련 기존 진단 검사 27건이 통과했다. instructional-design과 ux-writing을 사용했다.

### 2026-12-11 · A4 해설지 분수 표기 검수

- 2019 AMC 10B와 2020 AMC 12A 인쇄에서 분수선으로 바뀌지 않는 식을 찾았다. 최근 8년 해설의 나머지 식도 확인해 11회차에서 곱·삼각함수·거듭제곱을 포함한 분자와 분모를 각각 분수선 안에 맞췄다.
- 2021년 가을 AMC 12A 질문 도우미는 기출 링크 대신 화면의 원본 펼치기로 해당 문항을 연다. 이 동작을 검사하도록 고쳤다. 해설과 유사문제 검사 241건이 통과했다.

### 2026-12-11 · 최근 8년 그림 판서 배포 검수

- AMC 8·10·12와 AIME 60회차의 1,340문항, 한·영·싱가포르 중국어 13,068단계가 모두 기존 두 복습 화면의 전용 판서와 연결되는지 확인했다. 양쪽 화면에서 단계가 이동하고 유사문제에서 돌아왔을 때 보던 단계가 유지된다.
- 같은 문항을 사용한 2021년 가을, 2023년 및 2026년 AMC 10·12 번역 풀이의 일부 문구를 맞췄다. 시험지별 원본 링크와 문항 번호는 각 회차의 것을 사용한다. 예전 검사에서 필수로 보던 판서 안내 문구를 실제 렌더러의 선택 항목 규칙에 맞게 고쳤고, 판서의 모든 풀이 단계에서 그림 표식이 새로 나타나는 검사는 유지했다. 해설 및 문항별 유사 연습 검사 240건이 통과했다.
- 2019년 네 회차를 각각 커밋했다. 최신 메인의 홈페이지 공지 커밋을 반영한 뒤 이 네 회차와 공통 해설 검수를 함께 공개 배포한다.
- 공개 원본 시험지는 영어 PDF로 인쇄할 수 있다. 공식 문제 전체의 한국어·싱가포르 중국어 인쇄본은 원고와 번역·게시 권한을 확보해야 한다. 최근 60회차의 공식 점수 구간은 전 구간 28회, 일부 20회, 미확보 12회다.

### 2026-12-11 · 2019 AMC 12B 그림 판서 및 최근 8년 전체 확인

- 기존 13문항을 유지하고 같은 AMC 10B 문항의 판서 9개를 연결했다. 함수의 대칭과 교대합, 로그와 삼각형 성립 조건, 근과 계수 집합이 같은 이차다항식에 판서 3개를 추가했다. 정답 25개를 공개 정답표에 대조했고 새 3문항은 독립 계산했다. [2019 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2019B/answers)
- Hermes Luna 리뷰를 반영해 9번에서 정수 조건을 명시했다. 21번은 두 근이 서로 다르고 계수와 근의 관계에 맞는지 확인하는 내용을 보강했다.
- 두 복습 화면에서 세 언어 80단계, 가로 화면 480장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 두 문항을 다시 검수했고 A4 해설지 6개를 출력해 확인했다.
- 전체 60회차의 1,340문항을 대상으로 세 언어의 그림 판서 13,068단계를 검사했다. 그중 일치하는 판서가 누락된 단계는 없었다. 전체 회귀 검사에서 발견한 과거 회차의 공통 문구 차이와 판서 검사 기준은 별도 커밋에서 맞춘다.

### 2026-12-11 · 2019 AMC 12A 그림 판서 25문항

- 기존 11문항을 유지하고 같은 AMC 10A 문항의 판서 7개를 연결했다. 원 넓이의 변화율, 백분율, 로그의 합과 곱, 복소수 근, 홀수 제곱의 합, 세 근의 거듭제곱 합, 로그의 소거에 판서 7개를 추가했다. 정답 25개를 공개 정답표에 맞췄고 새 7문항은 독립 계산했다. [2019 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2019A/answers)
- Hermes Luna 검토와 원본을 대조해 15번의 제곱하는 수가 3 이상의 홀수임을 명시했다. 17번에서 문제에 주어진 점화식의 계수와 도출한 계수를 직접 비교했다. 1번 원 그림을 수정하고 재검수했다.
- 두 복습 화면의 세 언어 79단계, 가로 화면 474장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 수정한 문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 41건을 통과했다.
- 2020 AMC 12 A/B의 공개 파일 7개를 최신 메인과 대조했다. 공개 복습 화면 4개에서 그림과 설명이 함께 넘어가는 것을 확인했다. 외장 작업본 판서는 1,328/1,340문항이다. 남은 12문항은 2019 AMC 12B에 있다.

### 2026-12-11 · 2019 AMC 10B 그림 판서 25문항

- 기존 8문항을 유지하고 판서 17문항을 추가했다. 물의 부피, 반례, 백분율, 최소공배수, 내림과 절댓값, 삼각형의 높이, 진법, 자리 조건, 게임의 확률과 점화식을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조했고 새 17문항은 독립 계산했다. [2019 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2019B/answers)
- Hermes Luna 리뷰를 반영해 15번의 두 직각삼각형 넓이를 비교하는 근거를 명시했다. 21번은 원본을 다시 확인해 마지막 두 결과가 앞면이라는 요구를 풀이 첫 단계에 넣었다.
- 두 복습 화면의 세 언어 78단계, 가로 화면 468장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 2문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 40건을 통과했다.
- 최신 메인에는 별도 홈페이지 공지 커밋 `1e8e0519`가 포함됐고 Pages 실행 `48686206981`이 성공했다. 외장 작업본 판서는 1,314/1,340문항이다. 남은 26문항은 2019 AMC 12 A/B에 있다. 다음은 2019 AMC 12A다.

### 2026-12-11 · 2019 AMC 10A 그림 판서 25문항

- 기존 8문항을 유지하고 판서 17문항을 추가했다. 거듭제곱, 계승과 자릿값, 나이, 색상별 보장 개수, 연속 정수, 원에 내접한 사각형, 달력 자료, 진법, 구의 평면 단면, 부분분수 등을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조했고 새 17문항은 독립 계산했다. [2019 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2019A/answers)
- Hermes Luna 리뷰로 6번을 보기에서 세 번째로 조건을 만족하는 도형이라고 표현했다. 8·25번 영어 풀이의 가로 화면 잘림을 수정했다.
- 두 복습 화면의 세 언어 75단계, 가로 화면 450장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정한 세 문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 39건을 통과했다.
- 2020 AMC 12 A/B는 메인 `01be1bcf`에 있다. 직후 별도 홈페이지 공지 커밋이 배포를 시작하면서 Pages 실행 `48685891904`가 취소됐다. 최신 메인 `1e8e0519`의 Pages 실행 `48686206981`이 2020 AMC 12 A/B를 포함한다. 외장 작업본의 판서는 1,297/1,340문항이다. 남은 43문항은 2019 AMC 10B 17개와 AMC 12 26개다.

### 2026-12-11 · 2020 AMC 12B 그림 판서 25문항

- 기존 12문항을 유지하고 같은 AMC 10B 문항의 판서 7개를 연결했다. 홀수 합과 제곱수, 제곱의 차, 경기 수, 계승의 약분, 역수 관계인 로그, 완전제곱식의 최댓값에 판서 6개를 만들었다. 정답 25개를 공개 정답표에 대조했고 새 6문항은 독립 계산했다. [2020 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2020B/answers)
- Hermes Luna 리뷰를 반영해 22번 함숫값이 도달하는 구간과 23번에서 문제 조건이 복소수의 중복을 허용한다는 점을 명시했다. 5번 그림의 글자 표시 오류와 20·25번 모바일 가로 풀이 잘림을 수정했다.
- 두 복습 화면의 세 언어 80단계, 가로 화면 480장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정한 4문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 38건을 통과했다.
- 2020 AMC 10 A/B의 Pages 실행 `48685021572`이 성공했다. 공개 파일 7개를 대조하고 두 복습 화면에서 단계 이동을 확인했다. 외장 작업본의 판서는 1,280/1,340문항이다. 남은 60문항은 2019 AMC 10 34개와 AMC 12 26개다. 다음은 2019 AMC 10A다.

### 2026-12-11 · 2020 AMC 12A 그림 판서 25문항

- 기존 15문항을 유지하고 같은 AMC 10A 문항의 판서 5개를 연결했다. 남은 양의 백분율, 겹로그, 겹근호, 최대공약수와 최소공배수, 복소수 등비급수에 판서 5개를 추가했다. 정답 25개를 공개 정답표에 맞췄고 새 5문항은 독립 계산했다. [2020 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2020A/answers)
- Hermes Luna 리뷰를 반영해 22번에서 n = 0 항의 허수부가 0인 점과 25번의 더 큰 근을 제외하는 이유를 적었다. 25번 한·영 설명의 가로 화면 잘림을 수정했다.
- 두 복습 화면의 세 언어 81단계, 가로 화면 486장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 2문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 37건을 통과했다.
- 2020 AMC 10 A/B를 메인 `e81d7a73`에 반영했다. Pages 실행은 `48685021572`다. 외장 작업본의 판서는 1,267/1,340문항이다. 남은 73문항은 AMC 10 34개와 AMC 12 39개다. 다음은 2020 AMC 12B다.

### 2026-12-11 · 2020 AMC 10B 그림 판서 25문항

- 기존 7문항을 유지하고 판서 18문항을 추가했다. 비, 정육면체의 부피, 소수, 같은 색 타일, 회문수, 책 목록의 공통 원소, 자리 복원, 원 위의 짝짓기, 공을 되돌려 넣는 확률, 순서를 구분하는 인수분해 등을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조했고 새 18문항은 독립 계산했다. [2020 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2020B/answers)
- Hermes Luna 리뷰를 반영해 17번은 지름의 양 끝에 있는 두 사람을, 18번은 뽑은 공과 같은 색 공을 함께 되돌려 넣는 과정을 명시했다. 25번은 순서가 다른 경우를 별도로 센다고 설명했다. 17번 영어 풀이의 가로 화면 잘림을 수정했다.
- 두 복습 화면의 세 언어 76단계, 가로 화면 456장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 8문항을 수정 후 다시 검수했고 A4 해설지 6개와 회귀 검사 36건을 통과했다.
- 2021년 봄 네 회차 공개 파일 11개를 메인과 대조했고, 공개 복습 화면 8개에서 다음 단계로 이동할 때 그림과 설명이 함께 바뀌었다. 외장 작업본의 판서는 1,257/1,340문항이다. 남은 83문항은 AMC 10 34개와 AMC 12 49개다. 다음은 2020 AMC 12A다.

### 2026-12-11 · 2020 AMC 10A 그림 판서 25문항

- 기존 9문항을 유지하고 판서 16문항을 추가했다. 통분, 평균, 부호, 단위율, 자릿값, 중앙값, 거듭제곱, 약수, 이진수, 내림과 최대공약수를 단계별로 표시했다. 정답 25개를 공개 정답표에 대조했고 새 16문항은 독립 계산했다. [2020 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2020A/answers)
- Hermes Luna 리뷰로 11번 중앙값의 중복 항과 17번 다항식의 양 끝 근을 설명에 명시했다. 22번에서 n = 1을 세지 않는 이유와 3으로 나누어떨어지지 않는 조건을 분명히 했다. 13·25번의 가로 화면 풀이를 줄여 잘림을 수정했다.
- 두 복습 화면의 세 언어 77단계, 가로 화면 462장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 수정한 6문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 35건을 통과했다.
- 2021년 봄 네 회차의 메인 커밋은 `f3172bce`이며 Pages 실행 `48684006106`이 성공했다. 외장 작업본의 판서는 1,239/1,340문항이다. 남은 101문항은 AMC 10 52개와 AMC 12 49개다. 다음은 2020 AMC 10B다.

### 2026-12-11 · 2021년 봄 AMC 12B 그림 판서 25문항

- 기존 14문항을 유지하고 같은 AMC 10B 문항의 판서 5개를 연결했다. 로그의 밑 변환, 두 수의 곱, 역수를 근으로 하는 다항식, 복소수의 절댓값, 다항식의 나머지, 등간격 상자의 확률에 판서 6개를 추가했다. 정답 25개를 공개 정답표에 대조했고 새 6문항을 독립 계산했다. [2021년 봄 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2021B/answers)
- Hermes Luna 리뷰를 반영해 16번은 c > 1일 때 근이 0이 될 수 없음을 설명했다. 18·20번의 한·중 수식 표현과 23번의 세 공과 상자를 일대일로 배정하는 설명을 명확히 했다.
- 두 복습 화면의 세 언어 86단계, 가로 화면 516장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 수정한 5문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 34건을 통과했다.
- 외장 작업본의 판서는 1,223/1,340문항이다. 남은 117문항은 AMC 10 68개와 AMC 12 49개다. 다음은 2020 AMC 10A다.

### 2026-12-11 · 2021년 봄 AMC 12A 그림 판서 25문항

- 기존 판서 11개를 유지하고 같은 AMC 10A 문항의 판서 8개를 연결했다. 지수, 제곱근 등식, 카드 분포, 로그 합, 합창단 선택, 일곱제곱근과 코사인 근의 다항식에 판서 6개를 새로 만들었다. 정답 25개를 공개 정답표에 대조했고 새 6문항은 독립 계산했다. [2021년 봄 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2021A/answers)
- Hermes Luna 리뷰 및 원본을 확인해 22번의 abc가 세 계수의 곱임을 명시했다. 24번 영어 풀이의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 84단계, 가로 화면 504장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 22·24번을 수정 후 세 언어로 다시 검수했고 A4 해설지 6개와 회귀 검사 33건을 통과했다.
- 2021년 가을 AMC 12 A/B의 Pages 실행 `48682323841`이 성공했다. 공개 파일 7개를 메인과 대조했고 공개 복습 화면 4개에서 단계별 그림과 설명이 함께 바뀌는 것을 확인했다. 외장 작업본의 판서는 1,212/1,340문항이다. 남은 128문항은 AMC 10 68개와 AMC 12 60개다. 다음은 2021년 봄 AMC 12B다.

### 2026-12-11 · 2021년 봄 AMC 10B 그림 판서 25문항

- 시험지 보관 코드 2021B의 기존 11문항을 유지하고 판서 14문항을 추가했다. 수직선, 절댓값, 인원 비와 평균, 약수, 자릿값, 역수 합, 카드 점수, 조건부확률과 포함배제를 단계별로 표시했다. 정답 25개를 공개 정답표에 맞췄고 새 14문항은 독립 계산했다. [2021년 봄 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2021B/answers)
- Hermes Luna 리뷰와 원본을 함께 확인했다. 13번에서 미지의 숫자 d가 6진법 수 11d1에도 쓰임을 명시했다. 16번은 0이 첫 자리에 올 수 없는 이유를, 18번은 앞서 본 두 짝수의 반복을 제외한 뒤의 확률을 설명했다. 23~25번 모바일 설명의 잘림을 수정했다.
- 두 복습 화면에서 세 언어 87단계, 가로 화면 522장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 6문항을 수정 후 다시 검수했고 A4 해설지 6개와 회귀 검사 32건이 통과했다.
- 외장 작업본의 판서는 1,198/1,340문항이다. 남은 142문항은 AMC 10 68개와 AMC 12 74개다. 다음은 2021년 봄 AMC 12A다.

### 2026-12-11 · 2021년 봄 AMC 10A 그림 판서 25문항

- 시험지 보관 코드 2021A의 기존 9문항을 유지하고 판서 16문항을 추가했다. 괄호와 부호, 비, 등차수열, 평균, 속력, 순환소수, 제곱의 차, 진법, 근과 계수, 중앙값, 경우의 수 등을 단계별로 표시했다. 정답 25개를 공개 정답표에 맞췄고 새 16문항은 독립 계산했다. [2021년 봄 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2021A/answers)
- Hermes Luna로 8문항을 교차 검토했다. 14번 양의 정수 근 조건, 18번 f(1)의 값, 20번 부등호 반전과 좌우 순서의 대응을 설명에 명시했다. 25번 영어 풀이 두 단계의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 81단계, 가로 화면 486장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정한 네 문항을 다시 검수했고 A4 해설지 6개와 회귀 검사 31건이 통과했다.
- 2021년 가을 AMC 12 A/B는 메인 `27440032`에 반영했다. Pages 실행은 `48682323841`이다. 외장 작업본 판서는 1,184/1,340문항이다. 남은 156문항은 AMC 10 82개와 AMC 12 74개다. 다음은 2021년 봄 AMC 10B다.

### 2026-12-11 · 2021년 가을 AMC 12B 그림 판서 25문항

- 시험지 보관 코드 2021D에 기존 10문항을 유지하고 AMC 10B의 같은 문항 8개를 연결했다. 약수와 몫, 사인의 주기와 부호, 중근을 갖는 다항식, 최대공약수, 제곱으로 바뀌는 점화식, 켤레복소수, 이웃한 두 수의 기댓값에 판서 7개를 만들었다. 정답 25개를 공개 정답표에 대조하고 새 7문항을 독립 계산했다. [2021년 가을 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2021D/answers)
- Hermes Luna 리뷰를 반영해 16번에서 두 수씩 서로소인 최대공약수 세 쌍의 후보를 모두 적고 제외 근거를 보강했다. 9번 원 그림과 16번 영어 설명의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 86단계, 가로 화면 516장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 문항은 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 30건이 통과했다.
- 2021년 가을 AMC 10 A/B의 Pages 실행 `48681304012`이 성공했다. 파일 7개를 메인과 대조했고 공개 복습 화면 4개에서 단계별 그림과 설명이 함께 바뀌는 것을 확인했다.
- 외장 작업본의 판서는 1,168/1,340문항이다. 남은 172문항은 AMC 10 98개와 AMC 12 74개다. 다음은 2021년 봄 AMC 10A(보관 코드 2021A)다.

### 2026-12-11 · 2021년 가을 AMC 12A 그림 판서 25문항

- 시험지 보관 코드 2021C에 기존 10문항을 유지하고 같은 AMC 10A 문항의 판서 9개를 연결했다. 최소공배수, 겉넓이와 로그, 이항전개의 유리수 계수, 켤레복소수, 두 종류 컴퓨터의 연결, 사인값의 일치에 새 판서 6개를 만들었다. 정답 25개를 공개 정답표에 대조했고 새 6문항은 독립 계산했다. [2021년 가을 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2021C/answers)
- Hermes Luna로 8문항을 확인하고 원본 시험지와 다시 대조했다. 8번에 추가하는 정수는 32부터 40까지로 확인했다. 19번의 실수 해를 먼저 적고 올림값 13을 구하게 했다. 23번 영어 설명의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 81단계, 가로 화면 486장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 수정한 문항을 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 29건을 통과했다.
- 2021년 가을 AMC 10 A/B는 메인 `9ee5a637`에 반영했다. Pages 실행은 `48681304012`다. 외장 작업본의 판서는 1,153/1,340문항이다. 남은 187문항은 AMC 10 98개와 AMC 12 89개다. 다음은 2021년 가을 AMC 12B(보관 코드 2021D)다.

### 2026-12-11 · 2021년 가을 AMC 10B 그림 판서 25문항

- 시험지 보관 코드 2021D에 기존 판서 8문항과 새 판서 17문항을 연결했다. 자릿값, 기약분수, 반사, 확률, 다각형의 교점, 정육면체의 회전, 정사각형에 내접한 직사각형의 넓이를 단계별로 표시했다. 정답 25개를 공개 정답표에 맞췄고 새 17문항을 독립 계산했다. [2021년 가을 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2021D/answers)
- Hermes Luna로 7문항을 확인했다. 7번의 중복 선택과 10번에서 서로 다른 수를 뽑는 조건을 더 명확하게 썼다. 11번 그림과 18·21·23·25번 설명의 모바일 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어로 87단계, 가로 화면 522장면과 유사문제 왕복 75건을 검수했다. 수정 문항을 재검수했고, 세로 화면 12건, A4 해설지 6개, 회귀 검사 28건을 통과했다.
- 2022년 네 회차의 Pages 실행 `48679910586`이 성공했다. 공개 파일 11개를 메인과 맞추고, 공개 복습 화면 8개에서 그림과 설명이 같은 단계로 이동하는 것을 확인했다.
- 외장 작업본 판서는 1,138/1,340문항이다. 남은 202문항은 AMC 10 98개와 AMC 12 104개다. 다음은 2021년 가을 AMC 12A(보관 코드 2021C)다.

### 2026-12-11 · 2021년 가을 AMC 10A 그림 판서 25문항

- 시험지 보관 코드 2021C에 기존 7문항과 새 판서 18문항을 연결했다. 부피 비교, 구간별 속력, 확률과 가중 평균, 상대속력, 원의 지름, 점대칭, 격자 색칠과 정육면체 모서리 조건을 단계별로 표시했다. 정답 25개를 공개 정답표와 맞췄고 새 18문항은 독립 계산했다. [2021년 가을 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2021C/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 반영해 16번 중국어의 내림 용어와 18번의 작물 제한 두 쌍을 명시했다. 20번 그림과 24·25번 영어 설명의 가로 영역 잘림을 수정했다.
- 두 복습 화면에서 세 언어 80단계, 가로 화면 480장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 변경 문항은 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 27건이 통과했다.
- 2022 AMC 10A Pages 실행 `48677996836`은 파일 동기화 단계에서 제한 시간을 넘겼다. 2022년 네 회차를 모두 포함하는 메인 커밋 `3326a81f`로 Pages 실행 `48679910586`을 시작했다. 회차별 커밋 4개를 유지했다.
- 외장 작업본의 판서는 1,121/1,340문항이다. 남은 219문항은 AMC 10 115개와 AMC 12 104개다. 다음은 2021년 가을 AMC 10B이며 시험지 보관 코드는 2021D다.

### 2026-12-11 · 2022 AMC 12B 그림 판서 25문항

- 기존 13문항을 유지하고 같은 문항의 AMC 10B 판서 8개를 연결했다. 등차수열의 최소 항, 켤레복소수의 세제곱, 주사위 네 개의 여사건, 로그와 지수 방정식에 새 그림 4개를 만들었다. 정답 25개를 공개 정답표에 대조하고 새 4문항을 별도로 검산했다. [2022 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2022B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 바탕으로 9번에서 원본 수열이 a₀부터 시작함을 다시 확인하고 풀이에 명시했다. 16번의 확인 질문을 실제 풀이에서 사용한 양수 조건에 맞췄다. 17번 영어 판서와 25번 영어 풀이의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 88단계, 가로 화면 528장면, 유사문제 왕복 75건과 세로 화면 12건을 검수했다. 수정 문항을 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 26건을 통과했다.
- 외장 작업본의 공통 판서는 1,103/1,340문항이다. 남은 237문항은 AMC 10 133개와 AMC 12 104개다. 다음은 2021년 가을 AMC 10A이며 시험지 보관 코드는 2021C다.

### 2026-12-11 · 2022 AMC 12A 그림 판서 25문항

- 기존 8문항을 유지하고 답과 풀이가 같은 AMC 10A 판서 10문항을 더 연결했다. 중첩된 세제곱근, 로그 수직선, 세제곱의 합, 제곱삼각수, 코사인 방정식, 다항식의 인수와 단위분수의 공통분모에 판서 7문항을 새로 만들었다. 정답 25개를 공개 정답표에 대조했고 새 7문항은 독립 계산으로 확인했다. [2022 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2022A/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`) 검토로 14번의 한국어에 혼입된 중국어 문장을 찾아 제목, 풀이, 확인 질문을 고쳤다. 이 회차의 세 언어를 모두 검사했다. 13번 그림의 경계와 25번 영어 풀이의 가로 화면 잘림을 수정했다.
- 두 복습 화면에서 세 언어 81단계, 가로 화면 486장면, 유사문제 왕복 75건, 세로 화면 12건을 검수했다. 수정한 세 문항은 다시 확인했다. A4 해설지 6개와 회귀 검사 25건이 통과했다.
- 외장 작업본의 판서는 1,091/1,340문항이다. 남은 249문항은 AMC 10 133개와 AMC 12 116개다. 다음 콘텐츠 작업은 2022 AMC 12B다.

### 2026-12-11 · 2022 AMC 10B 그림 판서 25문항

- 기존 8문항에 판서 17문항을 추가했다. 절댓값, 자리별 홀짝, 약수 쌍, 단위분수의 소거, 최빈값, 대우, 부분합, 연립방정식과 이진수 자릿값을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조하고 새 17문항은 독립 계산으로 확인했다. [2022 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2022B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 10·14·15·18·21·25번을 교차 검토했다. 18번에서 서로 겹치지 않는 성분의 계수가 모두 1이 되는 이유를 세 언어에 명시했다. 16~23번의 긴 설명은 해당 단계에서 읽을 수 있도록 줄였다.
- 두 복습 화면의 세 언어 89단계, 가로 화면 534장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 문항은 세 언어로 다시 검수했다. A4 해설지 6개와 회귀 검사 24건이 통과했다.
- 외장 작업본의 공통 판서는 1,074/1,340문항이다. 남은 266문항은 AMC 10 133개와 AMC 12 133개다. 2022 AMC 10A `a8657696`은 메인에 올렸고 Pages 실행은 `48677996836`이다. 다음은 2022 AMC 12A다.

### 2026-12-11 · 2022 AMC 10A 그림 판서 25문항

- 기존 3문항에 판서 22문항을 추가했다. 겹분수, 단위 환산, 자료의 평균, 구역 색칠, 각의 이등분선, 원에 내접한 사각형, 등차·등비수열, 그릇 입구의 팔각형과 격자점 등을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조하고 새 22문항을 독립 계산했다. [2022 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2022A/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 13·20·21·22·24·25번을 교차 검토했다. 20번에서 양의 공비 조건으로 음의 분자 후보를 제외하는 근거를 명시했다. 25번은 원본 그림과 조건을 다시 대조해 S의 84열과 R의 7열이 y축의 한 열을 공유한다고 적었다. 23번 첫 그림의 단계 표시를 연결했다.
- 두 복습 화면의 세 언어 73단계, 가로 화면 438장면, 유사문제 왕복 75건과 세로 화면 12건을 확인했다. 20·21·23·24·25번은 수정 후 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 23건이 통과했다.
- 2023 AMC 12A `4ca7ffb7`의 Pages 실행 `48676814293`, 12B `8f7c23d8`의 실행 `48677301390`이 성공했다. 공개 파일을 각 5개 대조하고 두 복습 화면에서 각각 6번과 7번의 단계 이동을 확인했다.
- 이 회차를 포함한 공통 판서는 1,057/1,340문항이다. 남은 283문항은 AMC 10 150개와 AMC 12 133개다. 다음은 2022 AMC 10B다.

### 2026-12-11 · 2023 AMC 12B 그림 판서 25문항

- 기존 9문항을 유지하고 답과 풀이가 같은 AMC 10B 판서 5문항을 더 연결했다. 로그 분수식의 부호, 조건에 맞는 부분집합, 사다리꼴의 최대 넓이, 복소수의 실수·허수 부분, 동전 금액, 가중 평균, 주사위 곱과 최대공약수에 판서 11문항을 새로 만들었다. 정답 25개를 공개 정답표에 대조하고 새 11개 답을 독립 계산했다. [2023 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2023B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 7·14·16·18·22·23·24번을 검토했다. 7번의 정수 조건과 로그의 진수 조건을 구분하고, 18번에서 두 학생이 두 학기 모두 퀴즈를 치렀다는 근거를 명시했다. 21번 영어의 최단 경로 근거를 정리했다.
- 두 복습 화면의 세 언어 85단계, 가로 화면 510장면, 유사문제 왕복 75건, 세로 12건을 확인했다. 수정 문항 세 개는 다시 검수했다. A4 해설지 6개와 회귀 검사 22건이 통과했다.
- 2023 AMC 10B `bc46c9df`의 Pages 실행 `48676101939`이 성공했다. 공개 파일 5개와 두 복습 화면의 1번을 확인했다. 2023 AMC 12A `4ca7ffb7`은 메인에 올렸고 Pages 실행은 `48676814293`이다.
- 외장 작업본의 판서는 1,035/1,340문항이다. 남은 305문항은 AMC 10 172개와 AMC 12 133개다. 다음은 2022 AMC 10A다.

### 2026-12-11 · 2023 AMC 12A 그림 판서 25문항

- 기존 11문항을 유지하고 풀이와 답이 같은 AMC 10A 판서 8문항을 더 연결했다. 로그 그래프의 중점, 양수 해의 선택, 이웃한 세제곱, 로그 방정식의 두 해, 소수 거듭제곱의 약수 합, 산술평균과 기하평균의 등호를 새 판서 6문항으로 만들었다. 정답 25개를 공개 정답표에 대조했다. [2023 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2023A/answers)
- 새 판서 6개는 독립 계산과 Hermes Luna(`gpt-6-luna`, `openai-api`)로 확인했다. 22·24번 영어는 가로 화면에 맞게 줄인 뒤 세 언어로 재검수했다.
- 두 복습 화면에서 세 언어 81단계, 가로 화면 486장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. A4 해설지 6개와 회귀 검사 21건을 통과했다.
- 외장 작업본의 공통 판서는 1,019/1,340문항이다. 남은 321문항은 AMC 10 172개와 AMC 12 149개다. 직전 2023 AMC 10B `bc46c9df`의 Pages 실행은 `48676101939`다. 다음 콘텐츠 작업은 2023 AMC 12B다.

### 2026-12-11 · 2023 AMC 10B 그림 판서 25문항

- 기존 10문항에 판서 15문항을 더했다. 네 잔의 분수, 할인과 세금, 두 원의 넓이, 정수 제곱수, 점화식의 홀짝, 순서쌍, 소인수 지수의 홀짝, 숫자의 순서, 서로소, 내림과 등차수열을 단계별로 표시했다. 공개 정답표 25개를 대조했고 새 판서의 15개 답을 독립 계산했다. [2023 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2023B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 14·15·16·18·22·23번을 교차 검토했다. 18번의 한국어 확인 질문과 23번의 세 언어 약수 비교를 맞췄다. 10번 판서와 21·24번 영어 설명의 가로 화면 잘림을 수정하고 24번 첫 그림을 단계에 연결했다.
- 두 복습 화면의 세 언어 76단계, 가로 화면 456장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 문항은 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 20건이 통과했다.
- 2024 AMC 12B `2df849e8`의 Pages 실행 `48674707388`이 성공했다. 공개 파일 6개와 두 복습 화면의 8번을 확인했다. 2023 AMC 10A `2273a306`의 실행 `48675396227`도 성공했다. 공개 파일 5개와 두 화면의 1번을 확인했다.
- 이 회차를 포함한 공통 판서는 1,005/1,340문항이다. 남은 335문항은 AMC 10 172개와 AMC 12 163개다. 다음은 2023 AMC 12A다.

### 2026-12-11 · 2023 AMC 10A 그림 판서 25문항

- 기존 9문항에 판서 16문항을 더했다. 속력과 만나는 위치, 분수의 차이, 자릿값, 주사위의 누적합, 날짜의 홀짝, 온도 눈금, 경기 수, 정수 변을 가진 직각삼각형, 수직이등분선, 다항식의 근을 단계별로 표시했다. 공개 정답표 25개를 대조했고 새 판서의 16개 답을 독립 계산했다. [2023 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2023A/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 반영해 16번 영어에서 오른손잡이끼리 하는 경기 한 번마다 오른손잡이 집단에 1승이 추가됨을 명시했다. 24번의 한국어와 영어에서 오른쪽 블록 꼭짓점부터 x축에 닿기까지를 짧게 정리했다.
- 두 복습 화면에서 세 언어 83단계, 가로 화면 498장면, 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 문항 두 개는 세 언어로 다시 확인했다. A4 해설지 6개와 회귀 검사 19건이 통과했다.
- 외장 작업본의 공통 판서는 990/1,340문항이다. 남은 350문항은 AMC 10 187개와 AMC 12 163개다. 2024 AMC 12B 커밋 `2df849e8`은 메인에 올렸으며 Pages `48674707388` 실행을 확인 중이다. 다음 콘텐츠 작업은 2023 AMC 10B다.

### 2026-12-11 · 2024 AMC 12B 그림 판서 25문항

- 기존 8문항을 유지하고 풀이와 결론이 같은 AMC 10B 판서 9문항을 연결했다. 5진법, 로그의 밑 변환, 완전제곱식, 좌표로 구하는 삼각형 넓이, 정수근, 피타고라스 삼조, 두 배 각의 변 길이, 내접원에 새 판서 8문항을 만들었다. 25개 답을 공개 정답표에 대조했고 새 판서의 8개 답은 독립 계산으로 확인했다. [2024 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2024B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 15·17·21·22·24번의 조건, 해설, 세 언어를 교차 검토했다. 22·25번 영어 설명을 줄여 가로 화면에서 읽기 쉽게 했다.
- 복습 화면 두 곳의 한·영·싱가포르 중국어 86단계, 가로 화면 516장면과 유사문제 왕복 75건을 확인했다. 공부 화면의 가로 모드에서 그림을 풀이와 함께 보도록 높이를 조정했다. 680×320에서도 그림은 화면에 들어오며 긴 해설은 오른쪽에서 스크롤한다. 세로 화면 12건, A4 해설지 6개 및 회귀 검사 18건을 확인했다.
- 2024 AMC 12A 커밋 `e7abb005`의 Pages 실행 `48673940317`이 성공했다. 공개 파일 5개를 대조하고 두 복습 경로에서 1번의 단계 이동을 확인했다.
- 이 회차를 포함한 판서는 974/1,340문항이다. 남은 366문항은 AMC 10 203개와 AMC 12 163개다. 다음은 2023 AMC 10A다.

### 2026-12-11 · 2024 AMC 12A 그림 판서 25문항

- 기존 그림 5문항을 유지하고 한국어·영어·싱가포르 중국어 풀이가 같은 AMC 10A 판서 9문항을 연결했다. 새로 만든 11문항에는 로그와 지수 그래프, 코사인 법칙과 프톨레마이오스 정리, 사면체 전개도와 직육면체 구성 등을 단계별로 표시했다. 정답 25개를 공개 정답표에 대조했고 새 11문항을 별도로 검산했다. [2024 AMC 12A 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2024A/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 19·21·23·24·25번의 풀이와 번역을 교차 검토했다. 원본과 다시 대조해 19번 내접사각형의 마주 보는 각, 21번 제곱합 이하의 최대 정수, 24번 넓이의 하한 비교를 해당 언어에 명시했다.
- 두 복습 화면에서 세 언어 74단계, 가로 화면 444장면과 유사문제 왕복 75건, 세로 화면 12건을 확인했다. 수정 문항은 두 화면에서 세 언어로 다시 확인했다. A4 해설지 6개 및 회귀 검사 17건이 통과했다.
- Pages 실행 `48672482166`이 성공했다. 2025 AMC 12B와 2024 AMC 10A 공개 파일 7개를 커밋과 대조하고 두 복습 경로의 단계 이동을 확인했다. 2024 AMC 10B `ea00300e`의 실행 `48673180170`도 성공했다. 공개 파일 5개와 1번의 두 복습 경로를 확인했다.
- 이 회차를 포함한 공통 판서는 957/1,340문항이다. 남은 383문항은 AMC 10 203개와 AMC 12 180개다. 다음은 2024 AMC 12B다.

### 2026-12-11 · 2024 AMC 10B 그림 판서 25문항

- 기존 6문항에 새 판서 19문항을 추가했다. 순서대로 세기, 계승과 나머지, 최솟값, 비둘기집과 조합, 평균과 중앙값, 달팽이 순위, 신발 배열, 피보나치 수열을 문항별로 도식화했다. 25개 정답을 공개 정답표에 맞췄고 새 19문항은 별도 계산으로 확인했다. [2024 AMC 10B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2024B/answers)
- 두 복습 화면의 세 언어 77단계, 가로 화면 462장면과 유사문제 왕복 75건을 확인했다. 세로 화면 12건과 A4 해설지 6개, 회귀 검사 16건이 통과했다. 15·20번 영어 풀이를 줄이고 19·25번 기존 그림은 첫 단계부터 표시되도록 정리했다.
- 2025 AMC 12B 커밋 `7b490e28`의 Pages 실행 `48670387837`은 파일 동기화 단계에서 제한 시간을 넘겼다. 2024 AMC 10A 커밋 `8ec98476`을 메인에 올렸으며, 두 회차를 포함한 Pages 실행 `48672482166`을 진행 중이다. 실행이 끝나면 공개 파일과 두 복습 화면을 대조한 뒤 2024 AMC 10B를 메인에 반영한다.
- 2024 AMC 10B까지 포함한 외장 작업본의 판서는 937/1,340문항이다. 남은 403문항은 AMC 10 203개와 AMC 12 200개다. 다음 콘텐츠 작업은 2024 AMC 12A다.

### 2026-12-11 · 2024 AMC 10A 그림 판서 25문항

- 기존 7문항에 새 판서 18문항을 더했다. 합과 차의 세제곱, 두 기록을 이용한 시간 계산, 인접 교환, 경우의 수, 나머지, 정수 해, 확률을 단계별 그림과 식으로 나타냈다. 25개 정답을 공개 정답표에 맞췄고 새 18문항의 결과를 별도 계산으로 검산했다. [2024 AMC 10A 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2024A/answers)
- 두 복습 화면의 세 언어 73단계, 가로 화면 438장면과 유사문제 왕복 75건, 세로 화면 12건을 확인했다. A4 해설지 6개와 회귀 검사 15건을 검수했다. 14·21·22·25번 영어 풀이와 기존 그림 안내를 줄여 가로에서 그림과 풀이를 볼 수 있게 했다.
- 이 회차를 포함한 판서는 918/1,340문항이다. 남은 422문항은 AMC 10 222개와 AMC 12 200개다. 다음은 2024 AMC 10B다.

### 2026-12-11 · 2025 AMC 12B 그림 판서 25문항

- 기존 판서 12문항에 세 언어 풀이와 결론이 같은 AMC 10B 문항 8개를 연결했다. 복소수 곱, 양의 정수 방정식, 켤레근, 거듭제곱의 끝 두 자리, 약수의 합에 모두 5개의 새 판서를 만들었다. 25개 정답을 공개 정답표에 대조했다. 새 문항은 독립 계산과 Hermes Luna(`gpt-6-luna`, `openai-api`)로 검토했다. [2025 AMC 12B 공개 정답표](https://live.poshenloh.com/past-contests/amc12/2025B/answers)
- 5번은 양의 정수 조건과 나머지 비교를 명시했다. 10·24번에서 작은 가로 화면을 벗어나는 문장을 줄이고, 24번 그래프의 중복 안내를 제거했다.
- 두 복습 화면의 한·영·싱가포르 중국어 79단계, 가로 화면 474장면과 유사문제 왕복 75건, 세로 화면 12건을 검수했다. A4 해설지 6개 및 회귀 검사 13건을 확인했다.
- 직전 2025 AMC 12A 커밋 `0b037e98`의 Pages 실행 `48669704560`이 성공했다. 공개 파일 5개와 두 복습 화면의 7번 단계 이동을 확인했다.
- 2025·2026 AMC 10·12 A/B 200문항의 판서를 전수 검사했다. 공통 판서 900/1,340문항 중 남은 440문항은 AMC 10 240개와 AMC 12 200개다. 다음은 2024 AMC 10A다.

### 2026-12-11 · 2025 AMC 12A 그림 판서 25문항

- 기존 판서 13문항을 유지하고 세 언어 풀이와 결론이 같은 AMC 10A 문항 8개를 연결했다. 7번 로그와 지수, 18번 세 정수의 곱, 19번 삼차방정식의 근과 계수, 21번 등비급수의 판서를 새로 만들었다. 새 4문항은 독립 계산과 Hermes Luna(`gpt-6-luna`, `openai-api`)로 검토했다. 18번에서 세 수가 양의 정수라는 조건을 한국어와 영어에도 명시했다. [2025 AMC 12A 공개 시험지](https://live.poshenloh.com/past-contests/amc12/2025A)
- 공개 정답표의 첫 24문항과 일치한다. 25번은 그 정답표의 E 표기와 달리 무효로 처리된 문항이다. 답과 무관하게 6점을 주는 채점과 학습용 계산 결과 8을 유지했고, 인쇄와 두 복습 화면에서 검증했다. 가로에서 길었던 영어 풀이와 판서 안내를 줄였다.
- 두 복습 화면의 한·영·싱가포르 중국어 80단계와 가로 화면 480장면, 유사문제 왕복 75건, 세로 화면 12건, A4 해설지 6개와 회귀 검사 12건을 확인했다.
- 직전 2025 AMC 10B 커밋 `332054e5`의 Pages 실행 `48669098040`이 성공했다. 공개 파일 5개와 두 복습 화면의 1번 단계 이동을 확인했다.
- 공통 판서는 887/1,340문항이다. 남은 453문항은 AMC 10 240개와 AMC 12 213개다. 다음 회차는 2025 AMC 12B다.

### 2026-12-11 · 2025 AMC 10B 그림 판서 25문항

- 기존 10문항에 새 판서 15문항을 추가했다. 2번은 제곱의 일의 자리 주기, 9번은 세 정수의 홀짝과 합, 15번은 두 칸 차이나는 항의 소거, 21번은 이웃한 칸의 색과 회전·반사로 같은 배치를 표시한다. 25개 정답을 공개 정답표와 맞췄고 새 15문항을 독립 계산했다. [2025 AMC 10B 정답표](https://live.poshenloh.com/past-contests/amc10/2025B/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 8문항을 검토했다. 8번은 36이 30(1 + B)를 나누는 조건으로 풀이와 판서를 정리했다. 21번의 네 배치는 원본의 색 조건과 회전·반사 조건을 그대로 적용해 전수 조사한 결과와 대조했다.
- 두 복습 화면의 세 언어 79단계, 가로 화면 474장면과 유사문제 왕복 75건을 확인했다. 세로 12건, A4 해설지 6개, 회귀 검사 10건이 통과했다. 13·21번의 가로 설명과 8번 수정도 세 언어로 다시 검사했다.
- 직전 2025 AMC 10A 커밋 `46925931`의 Pages 실행 `48668245119`가 성공했다. 공개 파일 5개와 두 복습 화면의 1번 단계 이동을 확인했다.
- 공통 판서는 875/1,340문항이다. 남은 465문항은 AMC 10 240개와 AMC 12 225개다. 다음 회차는 2025 AMC 12A다.

### 2026-12-11 · 2025 AMC 10A 그림 판서 25문항

- 기존 10문항에 새 판서 15문항을 더했다. 거리 그래프, 혼합물의 성분 비율, 이등변삼각형의 두 경우, 학생·교사 평균, 두 나머지의 최대공약수, 수열, 좌표 기하를 문항별로 표시한다. 25개 정답을 공개 정답표에 대조하고 새 15문항을 별도 계산으로 검산했다. [2025 AMC 10A 정답표](https://live.poshenloh.com/past-contests/amc10/2025A/answers)
- Hermes Luna(`gpt-6-luna`, `openai-api`)로 7문항의 계산과 번역을 교차 확인했다. 조건을 재확인해야 한다는 지적은 영어 원본의 0 제외, 동전 배치, 19번 배열 생성 규칙과 대조했다.
- 두 복습 화면의 세 언어 78단계, 가로 화면 468장면과 유사문제 왕복 75건, 세로 화면 12건, A4 해설지 6개, 회귀 검사 8건을 확인했다. 1번 시각 표시는 2단계에서 나타나고, 23번 기울기는 세로 분수로 표시한다.
- 직전 2026 AMC 12B 커밋 `cd9d195b`의 Pages 실행 `48667462671`이 성공했다. 공개 파일 5개와 두 복습 화면의 5번 단계 이동을 확인했다.
- 공통 판서는 860/1,340문항이다. 남은 480문항은 AMC 10 255개와 AMC 12 225개다. 다음 회차는 2025 AMC 10B다.

### 2026-12-11 · 2026 AMC 12B 그림 판서 25문항

- 기존 판서 13문항을 유지했다. AMC 10B와 세 언어 풀이 및 결과가 일치하는 7문항을 연결했다. 5번 밑 변환, 9번 양의 정수 해, 15번 사인 대칭, 21번 삼각수 급수, 23번 나머지의 마지막 세 자리 판서를 새로 그렸다. 25개 정답을 공개 정답표와 대조했다. [2026 AMC 12B 정답표](https://live.poshenloh.com/past-contests/amc12/2026B/answers)
- 새 5문항은 별도 계산과 Hermes Luna(`gpt-6-luna`, `openai-api`)로 검토했다. 21번은 연속한 항의 비로 수렴을 설명하고, 23번은 마지막 나머지가 앞 조건을 만족한다는 근거를 세 언어에 넣었다.
- 두 복습 화면에서 세 언어 89단계, 가로 화면 534장면과 유사문제 왕복 75건을 검수했다. 세로 화면 12건과 A4 해설지 6개, 회귀 검사 6건을 확인했다. 18번 펼친 리본 그림의 안내 문구를 줄여 가로 화면에서 전체 그림이 들어오도록 했다.
- 직전 2026 AMC 12A 커밋 `104b9d3d`의 Pages 실행 `48666594322`가 성공했다. 공개 파일 5개와 두 복습 화면의 7번 단계 이동을 확인했다.
- 공통 판서는 845/1,340문항이다. 남은 495문항은 AMC 10 270개와 AMC 12 225개다. 2026 AMC 10·12 A/B는 100문항을 검수했다. 다음은 기존 판서 10문항이 있는 2025 AMC 10A다.

### 2026-12-11 · 2026 AMC 12A 그림 판서 25문항

- 기존 판서 10문항을 유지했다. AMC 10A와 세 언어 풀이 단계와 결론이 일치하는 7문항의 판서를 연결하고, 7·8·9·12·13·15·23·25번 판서 8개를 새로 제작했다. 새 문항의 정답은 계산, 경우의 수 전수 조사 등 별도 방법으로 대조했다. [2026 AMC 12A 공개 해설](https://live.poshenloh.com/past-contests/amc12/2026A/solutions)
- 두 복습 화면에서 한국어·영어·싱가포르 중국어 84단계, 가로 화면 504장면과 유사문제 왕복 75건을 검수했다. 세로 화면 12건, A4 해설지 6개와 회귀 검사 5건을 통과했다. 가로 화면에서 길었던 16·24·25번 영어 풀이를 줄여 다시 검사했다.
- 직전 2026 AMC 10B 커밋 `710f5706`의 Pages 실행 `48665896669`은 성공했고, 공개 파일 5개와 두 복습 화면에서 1번의 단계 이동을 대조했다.
- 이번 회차를 포함하면 공통 판서는 833/1,340문항이다. 남은 507문항은 AMC 10 270개와 AMC 12 237개다. 다음은 2026 AMC 12B다. 기존 판서 13문항, AMC 10B와 풀이 단계가 일치하는 7문항, 새 판서 5문항으로 나눴다.

### 2026-12-11 · 2026 AMC 10B 그림 판서 25문항

- 기존 판서 9문항에 16문항을 추가했다. 시험지 복습과 내 공부에서 같은 77단계가 표시된다. 1번은 지수법칙과 약분, 6번은 각의 이등분선과 접선, 17번은 직선 위 점까지의 거리 제곱, 25번은 회전한 직사각형의 폭을 다룬다. [2026 AMC 10B 공개 해설](https://live.poshenloh.com/past-contests/amc10/2026B/solutions)
- 새 판서 16문항의 결론을 독립 계산으로 대조했다. 세 언어, 두 복습 화면에서 가로 462장면과 유사문제 왕복 75건을 확인했다. 세로 표본은 12건을 검수했다. 25문항이 들어 있는 세 언어 A4 해설지 6개와 2026 AMC 10·12 A/B 회귀 검사 4건도 통과했다.
- 25번의 중복 안내를 걷어 내고 그림이 가로 화면에 들어오는지 다시 확인했다. 2026 AMC 10A 커밋 `ca21f223`의 Pages 실행 `48664719868`은 성공했고, 공개 파일 5개와 두 복습 화면의 25번 단계 이동을 확인했다.
- 공통 판서는 818/1,340문항이다. 남은 522문항은 AMC 10 270개와 AMC 12 252개다. 다음은 2026 AMC 12A다. 기존 10문항, 10A와 풀이 단계가 같은 7문항, 새 판서가 필요한 8문항을 구분했다.

### 2026-12-11 · 2026 AMC 10A 그림 판서 25문항

- 기존 판서 7문항에 18문항을 추가해 시험지 복습과 내 공부에서 총 79단계가 표시된다. 8번은 거리·시간 범위, 12번은 양말 배열의 끝 세 자리, 20번은 소인수의 배정, 25번은 두 창고씩 짝짓는 배치를 보여 준다. [2026 AMC 10A 공개 해설](https://live.poshenloh.com/past-contests/amc10/2026A/solutions)
- 새 판서의 18개 결과를 계산으로 확인했다. 19번과 21번 영어 풀이를 줄여 가로 화면에서 마지막 줄까지 보이도록 했고, 새 수식에 쓰이는 변수와 기호가 판서에 모두 표시되도록 했다.
- 한국어·영어·싱가포르 중국어로 두 화면의 474장면과 유사문제 왕복 75건, 세로 보기의 대표 4문항과 유사문제 왕복 12건을 검사했다. A4 해설지 6종에 25문항씩 들어갔으며, 2026년 AMC 10·12의 공통 판서 회귀 검사 3개를 통과했다.
- 이 회차를 포함하면 공통 판서는 802/1,340문항이다. 남은 538문항은 AMC 10 286개와 AMC 12 252개다. 다음은 2026 AMC 10B이며 영어 원문·공개 해설을 확인했고, 기존 판서 9문항에 더할 1–4번의 초안을 외장에 작성했다.

### 2026-12-11 · 2019 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에 공통 판서 62단계를 연결했다. 6번은 수선과 닮음, 11번은 내·방접원과 중심 거리, 13번은 두 원의 공통현과 원주각, 15번은 접선과 현의 중점을 그림·표·식으로 설명한다. [2019 AIME I 공개 해설](https://live.poshenloh.com/past-contests/aime/2019I/solutions)
- 공식 정답과 15개 독립 검산이 모두 일치했다. Hermes Luna의 13·15번 검토에서 제시한 각과 곱의 해석을 좌표 계산으로 다시 확인했다. 13번에는 두 원 안에 놓이는 교점과 원주각의 근거를, 15번에는 중점 양쪽 거리의 곱을 명시했다.
- 세 언어 가로 보기 372장면과 유사문제 왕복 45건, 세로 보기 대표 4문항의 유사문제 왕복 12건, A4 해설지 6종을 확인했다. 문항별 그림이 로드되지 않을 때 기본 글씨 판서가 작동하는지도 시험했다.
- 이 회차를 포함하면 AIME I·II 16회차 240문항의 판서가 갖춰진다. 발표 범위의 공통 판서는 784/1,340문항이며 남은 556문항은 AMC 10 304개, AMC 12 252개다. 다음 회차인 2026 AMC 10A의 기존 판서 7문항을 확인하고 1·2·4·5·7번 초안을 외장에 작성했다.
- 커밋 `8ed1a3ec`의 Pages 실행 `48663463058`가 성공했다. 공개 파일 5개와 두 화면의 15번 단계를 확인했다. 확장 회귀 검사 176개가 통과했다.

### 2026-12-11 · 2019 AIME II 그림 판서 15문항

- 시험지 복습과 내 공부에 공통 판서 58단계를 연결했다. 5번은 원형 좌석의 연속 구간, 11번은 두 원의 접선과 닮음, 13번은 정팔각형의 넓이와 법선, 14번은 우표 금액의 나머지별 시작값, 15번은 수선의 발과 두 현의 곱을 그림·표·식으로 설명한다. [2019 AIME II 공개 해설](https://live.poshenloh.com/past-contests/aime/2019II/solutions)
- 15개 정답을 공식 정답표와 독립 검산으로 확인했다. Hermes Luna로 14번의 나머지 조건과 15번의 현 순서 및 식 소거를 교차 검토했다.
- 두 화면에서 세 언어 가로 보기 348장면과 유사문제 왕복 45건, 세로 보기에서 대표 4문항의 유사문제 왕복 12건을 확인했다. A4 해설지 6종에서 문항 15개와 쪽 넘침 여부를 확인했다.
- 이 회차를 포함하면 공통 판서는 769/1,340문항이다. 남은 571문항은 AMC 10 304개, AMC 12 252개, AIME 15개다. 다음 회차인 2019 AIME I은 원문·공개 해설 및 1–4번의 세 언어 해설과 판서 초안을 외장에 확보했다.
- 커밋 `e70968f6`의 Pages 실행 `48662023787`가 성공했다. 공개 파일 5개와 두 복습 화면의 15번 단계 이동을 확인했다. 회귀 검사 175개가 통과했다.

### 2026-12-11 · 2020 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에 같은 판서 59단계를 연결했다. 1번은 이등변삼각형의 밑각과 외각, 6번은 평판 위 구의 단면, 13번은 두 외접원의 호 중점, 14번은 합성방정식의 두 해 쌍, 15번은 현과 수심으로 찾는 밑변과 높이를 그림·표·식으로 설명한다. [2020 AIME I 공개 원문](https://live.poshenloh.com/past-contests/aime/2020I)
- 15개 정답을 독립 검산으로 공식 정답표와 대조했다. 13번은 좌표로 각의 이등분선과 AD의 수직이등분선 교점을 계산했고, 14번은 두 복소계수 다항식에서 네 근을 직접 확인했다. Hermes Luna에서 13·14번 별해를 받아 검산했으며 수치 오류가 있어 독립 검산된 풀이를 적용했다.
- 두 복습 화면의 가로 보기에서 한국어·영어·싱가포르 중국어 354장면과 유사문제 왕복 45건을 확인했다. 세로 보기에서는 대표 4문항의 유사문제 왕복 12건을 확인했다. A4 해설지 6종과 판서·기본 풀이 글씨 회귀 검사 2개가 통과했다.
- 이 회차를 포함하면 공통 판서는 754/1,340문항이다. 남은 586문항은 AMC 10 304개, AMC 12 252개, AIME 30개다. 다음 회차인 2019 AIME II의 영어 원문과 공개 해설을 확인했고, 1–4번의 세 언어 단계 초안을 외장에 작성했다.
- 커밋 `8f663c2f`의 Pages 실행 `48659853778`가 성공했다. 공개 파일 5개를 대조하고 시험지 복습과 내 공부에서 15번의 단계 이동을 확인했다.

### 2026-12-11 · 2020 AIME II 그림 판서 15문항

- 시험지 복습과 내 공부에 공통 판서 56단계를 연결했다. 7번은 평면의 법선으로 찾는 최단 거리, 8번은 0을 넣었을 때 수열의 가능한 위치, 12번은 두 반올림 값이 같은 홀수 구간, 15번은 접선과 원에 내접하는 사각형을 그림·표·식으로 설명한다. [2020 AIME II 공개 원문](https://live.poshenloh.com/images/past-contests/pdf/aime-2020II-exam.pdf)
- 정답 15개를 별도로 계산해 공식 정답표와 일치함을 확인했다. Hermes Luna 검토와 독립 계산을 바탕으로 7번의 부호별 평면, 8번의 구간 양 끝, 12번의 제외값, 15번의 수선의 발 위치를 명확히 했다.
- 두 복습 화면에서 한국어·영어·싱가포르 중국어로 가로 화면 336장면과 유사문제 왕복 45건, 세로 화면에서 대표 4문항과 유사문제 왕복 12건을 확인했다. A4 해설지 6종에 각각 15문항이 들어갔으며 회귀 검사 173개가 통과했다.
- 이 회차를 포함하면 공통 판서는 739/1,340문항이다. 남은 601문항은 AMC 10 304개, AMC 12 252개, AIME 45개다. 다음 2020 AIME I의 세 언어 해설 초안은 외장에 작성했다.
- 커밋 `95183057`의 Pages 실행 `48658851012`가 성공했다. 공개 파일 5개를 대조하고 두 복습 화면의 15번 단계 이동을 확인했다.

### 2026-12-11 · 2021 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에 공통 판서 58단계를 연결했다. 2번은 두 직사각형의 겹친 넓이, 8번은 절댓값 그래프와 두 높이, 12번은 개구리의 간격에 따른 상태 전이, 15번은 포물선의 교점과 반지름 조건을 그림·표·식으로 설명한다. [2021 AIME I 공개 원문](https://live.poshenloh.com/images/past-contests/pdf/aime-2021I-exam.pdf)
- 정답 15개를 별도 계산과 정답표로 확인했다. Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 반영해 14번의 위수 판정과 15번의 작은 k 제외 근거를 보강했다. 한국어·영어·싱가포르 중국어 가로 화면에서 348장면과 유사문제 왕복 45건, 세로 화면에서 대표 4문항의 12개 유사문제 왕복을 확인했다. 세 언어 A4 해설지 6종과 회귀 검사 172개가 통과했다.
- 메인 반영 후 공통 판서는 724/1,340문항이다. 남은 616문항은 AMC 10 304개, AMC 12 252개, AIME 60개다. 다음 회차인 2020 AIME II는 15문항의 한국어·영어·싱가포르 중국어 해설 초안을 외장 작업 폴더에 작성했다.
- 커밋 `fffd092e`의 Pages 실행 `48656432077`가 성공했다. 공개 파일 5개와 두 복습 화면의 15번 판서·풀이 단계 이동을 확인했다.

### 2026-12-11 · 2021 AIME II 그림 판서 15문항

- 시험지 복습과 내 공부에 같은 판서 57단계를 연결했다. 8번은 정육면체의 직전 이동 방향에 따른 상태 전이, 10번은 두 평면에 접하는 구의 단면, 12번은 사각형의 대각선과 넓이, 14번은 외심과 무게중심에서 생기는 각을 그림·표·식으로 보인다. [2021 AIME II 공개 원문](https://live.poshenloh.com/images/past-contests/pdf/aime-2021II-exam.pdf)
- 정답 15개를 별도 계산으로 검산했다. Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 반영해 10번은 거리와 분자·분모의 합을 구분하고, 14번은 좌표식의 분모가 0이 아닌 근거를 넣었다. 한국어·영어·싱가포르 중국어 가로 화면에서 342장면과 유사문제 왕복 45건을 검사했다. 세 언어 A4 해설지 6종에 각 15문항이 들어갔다.
- 공통 판서는 709/1,340문항이다. 남은 631문항은 AMC 10 304개, AMC 12 252개, AIME 75개다. 다음 회차인 2021 AIME I은 15문항의 세 언어 해설 초안을 외장 작업 폴더에 작성했다.
- 커밋 `44584a6a`의 Pages 실행 `48654585632`가 성공했다. 공개 파일 5개의 내용과 두 복습 화면에서 14번의 판서·설명 단계 이동을 확인했다.

### 2026-12-11 · 2022 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에 공통 판서 57단계를 연결했다. 4번은 복소수의 편각과 나머지, 8번은 세 작은 원의 교점, 11번은 접선 길이와 평행선 사이 거리, 14번은 둘레를 반으로 나누는 선, 15번은 각의 합으로 찾은 두 조합을 그림·식·표로 보여 준다. [2022 AIME I 공개 원문](https://live.poshenloh.com/images/past-contests/pdf/aime-2022I-exam.pdf)
- 정답 15개를 독립 계산했다. Hermes Luna(`gpt-6-luna`, `openai-api`)와 대조해 14번의 두 경우와 정수 후보 범위, 15번의 각 조합과 분자·분모의 합을 명확히 했다. 가로 화면에서 한국어·영어·싱가포르 중국어로 342장면과 유사문제 왕복 45건을 확인했다. 세 언어 A4 해설지 6개에 각각 15문항이 들어갔다.
- 공통 그림 판서는 694/1,340문항이다. 남은 646문항은 AMC 10 304개, AMC 12 252개, AIME 90개다. 2021 AIME II의 원문을 확인했고, 15문항의 세 언어 단계별 해설 초안을 외장 작업 폴더에 작성했다.
- 커밋 `4facfd40`의 Pages 실행 `48652506373`가 성공했다. 공개 파일 5개의 내용과 두 복습 화면에서의 11번 단계 이동을 확인했다.

### 2026-12-11 · 2022 AIME II 그림 판서 15문항

- 시험지 복습과 내 공부에 같은 판서 49단계를 연결했다. 9번은 교점과 선분을 나누어 영역을 세고, 13번은 나머지 조건으로 지수를 줄인다. 14번은 96장과 97장으로 만들 수 있는 금액, 15번은 원에 내접하는 두 사각형의 넓이를 비교한다. [2022 AIME II 공개 원문](https://live.poshenloh.com/images/past-contests/pdf/aime-2022II-exam.pdf)
- 정답 15개를 별도 계산으로 검산했다. Hermes Luna(`gpt-6-luna`, `openai-api`) 검토를 반영해 14번의 장수 하한과 15번의 호 순서·변 길이 근거를 보강했다. 한국어·영어·싱가포르 중국어 가로 화면에서 총 294장면과 유사문제 복귀 45건을 검사했다. A4 해설지 6개에서 문항 15개와 인쇄 영역을 확인했다.
- 반영 후 두 화면 공통 그림 판서는 679/1,340문항이다. 남은 661문항은 AMC 10 304개, AMC 12 252개, AIME 105개다. 다음 회차는 2022 AIME I이다. 공개 원본과 정답 15개를 대조할 준비를 마쳤다.
- 커밋 `a32ce9da`의 Pages 실행 `48650147562`가 성공했다. 공개 파일 5개의 내용과 두 복습 화면에서의 15번 단계 이동을 확인했다.

### 2026-12-11 · 2023 AIME I 그림 판서 15문항

- 15문항의 그림 판서를 시험지 복습과 내 공부에 공통으로 연결했다. 6번은 카드 상태별 기대값, 8번은 마름모의 내접원, 10번은 내림 전 분자 합과 나머지 주기, 12번은 정삼각형의 세 투영, 14번은 시계 상태의 한 바퀴를 단계별로 보인다. [2023 AIME I 공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2023I)
- 외장 작업본에서 정답 15개를 독립 검산하고 11–15번은 Hermes Luna(`gpt-6-luna`, `openai-api`)로 교차 검토했다. 한·영·싱가포르 중국어 가로 화면 두 경로에서 348장면과 유사문제 복귀 45건을 확인했다. A4 해설지 6개에 각 15문항이 들어갔고, 회귀 검사 168개가 통과했다.
- 두 화면 공통 그림은 664/1,340문항이다. 남은 676문항은 AMC 10 304개, AMC 12 252개, AIME 120개다. 다음 회차는 2022 AIME II다. 한·중 원문 인쇄본과 공식 점수분포 12회차도 남아 있다.
- 커밋 `90e79f88`의 Pages 실행 `48648493219`가 성공했다. 공개 파일 5개의 내용을 작업본과 대조했다. 내 공부와 시험지 복습의 12번에서 다음 단계와 그림 표시가 함께 바뀌었다.

### 2026-12-11 · 2023 AIME II 그림 판서 15문항

- 시험지 복습과 내 공부에서 15문항 모두 같은 그림 판서를 연다. 6번의 빠진 정사각형과 중점, 9번의 두 원과 공통 접선, 12번의 두 예각, 14번의 물 위 사면체를 단계별로 보여 준다. [2023 AIME II 공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2023II)
- 외장 작업본에서 정답 15개를 독립 검산하고 11–15번은 Hermes Luna(`gpt-6-luna`, `openai-api`)로 교차 검토했다. 한국어·영어·싱가포르 중국어 가로 화면의 두 경로에서 348장면과 유사문제 복귀 45건을 확인했다. 두 가지 문항 배치의 A4 해설지 6개에 각 15문항이 들어간다.
- 두 화면 공통 그림은 649/1,340문항이다. 남은 691문항은 AMC 10 304개, AMC 12 252개, AIME 135개다. 다음 회차는 2023 AIME I이다. 한·중 원문 인쇄본과 공식 점수분포 12회차도 남아 있다.
- 회귀 검사 167개가 통과했다. 공개 응답 5개가 배포 커밋 `7df7c532`와 일치하고, 공개 시험지 복습과 내 공부에서 12번의 다음 단계가 그림과 설명을 함께 바꾸는지 확인했다. [공개 배포](https://github.com/docssam1/lete-on/actions/runs/48646593842)

### 2026-12-11 · 2024 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에 같은 판서 15개를 연결했다. 5번은 두 직사각형과 수직이등분선, 8번은 접하는 원의 두 끝, 10번은 접선과 현, 11번은 정팔각형의 회전, 12번은 함수 그래프와 모서리의 교점, 14·15번은 입체의 수선과 공간대각선을 단계별로 보인다. [2024 AIME I 공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2024I/solutions)
- 외장 작업본에서 답 15개를 독립 검산하고, 11–15번은 Hermes Luna(`gpt-6-luna`, `openai-api`)로 추가 검토했다. 12번 교점의 모서리 구간과 15번 최댓값 존재 근거를 보강했다. 한·영·싱가포르 중국어 384개 가로 화면 장면, 유사문제 일치 및 단계 복귀 45건, 회귀 검사 166개, A4 해설지 6개를 확인했다. 다른 AIME 회차에도 남아 있던 중국어 제목·개념의 한국어 토막을 고치고 240문항 언어 검사를 추가했다.
- 두 화면 공통 그림 판서는 634/1,340문항이다. 남은 706문항은 AMC 10 304개, AMC 12 252개, AIME 150개다. 다음은 2023 AIME II다. 한·중 원문 인쇄본과 공식 점수분포 12회차도 남아 있다.
- GitHub Pages에서 2024 AIME I·II 공개 반영을 확인했다. 공개 파일 6개가 배포 커밋 `224d3fde`와 일치하고 학생 화면에서 I형 12번과 II형 15번의 다음 단계가 그림과 설명을 함께 바꾼다. [공개 배포](https://github.com/docssam1/lete-on/actions/runs/48644583157)

### 2026-12-11 · 2024 AIME II 그림 판서 15문항

- 두 복습 화면에 같은 15문항 판서를 연결했다. 8번은 원환면과 구의 단면, 10번은 내심과 외심, 11번은 세 직선 위의 정수점과 공통점, 12번은 한 점에서 만나는 선분, 15번은 정십이각형의 두 현 묶음을 단계별로 보여 준다. [2024 AIME II 공개 풀이](https://live.poshenloh.com/past-contests/aime/2024II/solutions)
- 정답 15개를 별도 계산으로 확인했으며 11–15번에 Hermes Luna(`gpt-6-luna`, `openai-api`) 교차 검토를 사용했다. 15번은 각 방향에서 현을 두 개씩 고르는 조합을 전수 계산해 315개를 확인했다. 세 언어 366장면을 844×390에서 두 경로로 확인했고 유사문제 복귀까지 검수했다. 회귀 검사 164개, 세 언어 A4 해설지 6개가 통과했다.
- 공통 그림 판서는 619/1,340문항이다. 남은 721문항은 AMC 10 304개, AMC 12 252개, AIME 165개다. 다음은 2024 AIME I이다. 한·중 원문 시험지와 공식 점수분포 12회차도 남아 있다.

### 2026-12-11 · 2025 AIME I 그림 판서 15문항

- 시험지 복습과 내 공부에서 같은 문항별 판서를 쓴다. 1번 한국어 풀이의 약수 범위를 수정했다. 8번 두 접선, 11번 톱니 그래프와 포물선, 13번 원에서 현이 교차하는 순서, 14번 점 F와 두 원의 관계, 15번 세제곱 나머지를 단계별로 표시한다. [2025 AIME I 공개 풀이](https://live.poshenloh.com/past-contests/aime/2025I/solutions)
- 외장 Mac 작업본에서 15개 정답을 별도 계산으로 검산했다. 마지막 다섯 문항을 Hermes Luna(`gpt-6-luna`, `openai-api`)로 교차 검토했다. 두 복습 화면의 세 언어 384개 판서 장면을 844×390에서 검수했고, 문항별 유사문제에서 돌아오면 같은 단계가 유지된다. 회귀 검사 163개가 통과했다. 세 언어, 두 배치의 A4 해설지 6개는 각 15문항이고 페이지 넘침이 없었다.
- 공통 그림 판서는 604/1,340문항이다. 남은 736문항은 AMC 10 304개, AMC 12 252개, AIME 180개다. 다음은 2024 AIME II다. 한·중 원문 시험지와 공식 점수분포 12회차도 남아 있다.

### 2026-12-11 · 2025 AIME II 그림 판서 15문항

- 15문항 전부 시험지 복습과 내 공부에 같은 그림 판서를 연결했다. 5번의 원주각과 보조원, 6번의 내접 직사각형, 11번의 홀짝 순환, 12번의 열한 변 다각형, 14번의 넓이 분할, 15번의 두 최솟값을 실제 기하·함수 조건에 맞춰 표시한다. [2025 AIME II 공개 풀이](https://live.poshenloh.com/past-contests/aime/2025II/solutions)
- 외장 작업본에서 15개 정답을 별도 계산으로 확인했다. Hermes Luna(`gpt-6-luna`, `openai-api`)로 11–15번의 풀이를 교차 검토했다. 가로 화면에서 두 경로의 한·영·싱가포르 중국어 354개 장면, 문항별 유사문제 왕복, 회귀 검사 162개를 확인했다. 세 언어와 두 배치의 A4 해설지 6개에 각 15문항이 들어가고 잘림이 없음을 확인했다.
- 2026 AIME I·II의 `5c71e029` 공개 배포를 완료했다. 공개 HTML과 판서 파일을 커밋과 대조하고 I형 10번과 II형 15번의 다음 단계 동작을 확인했다. [Pages 배포](https://github.com/docssam1/lete-on/actions/runs/48632435708)
- 두 화면 공통 판서는 589/1,340문항이다. 남은 751문항은 AMC 10 304개, AMC 12 252개, AIME 195개다. 다음은 2025 AIME I이다. 한·중 원문 시험지와 공식 점수분포 12회차도 남아 있다.

### 2026-12-11 · 2026 AIME I·II 그림 판서 30문항

- 2026 AIME I 15문항의 시험지 복습과 내 공부를 같은 실시간 그림 판서에 연결했다. 1번의 이동 시간, 2번의 홀수 자릿수 근거, 3번의 접점을 바로잡았다. 10번에서 회전 후 두 점의 위치를 비교하고, 11번과 15번에서는 실제 격자 배치가 식의 최댓값과 경우의 수를 설명한다. [2026 AIME I 공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2026I)
- 2026 I·II 전 문항의 한국어·영어·싱가포르 중국어 그림 판서와 유사문제 복귀를 확인했다. AIME I의 15문항을 별도 계산으로 검산했다. 두 회차의 세 언어 A4 해설지 총 12개에 각 15문항이 들어갔다. 회귀 검사 197개를 통과했다.
- 두 화면 공통 문항별 그림은 574/1,340이다. 남은 766문항은 AMC 10 304개, AMC 12 252개, AIME 210개다. 다음 AIME 회차는 2025 II다. 원문 번역 시험지 공개와 12회차의 공식 백분위 구간표가 별도로 남아 있다.

### 2026-12-11 · 2026 AIME II 그림 판서 15문항

- 1번은 수직선에서 두 거리와 공차를 비교한다. 11번은 부호가 반대인 합을 묶고 복소평면에 일곱 점을 찍는다. 12번은 사면체에 두 구의 중심, 꼭짓점까지의 거리, 면까지 내린 수선을 표시한다. 14번은 앞부분 합의 홀짝에 따라 구간을 나눠 세고, 15번은 곱에 들어가는 세 위치와 교점이 만드는 세 변의 경로를 잇는다. [2026 AIME II 공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2026II)
- 시험지 복습과 내 공부에서 15문항 모두 한국어·영어·싱가포르 중국어로 같은 그림 판서와 유사문제를 연다. 1번의 기존 공부 링크도 공통 판서로 열린다. 마지막 다섯 문항은 독립 검산과 가로 화면의 78개 장면 검사를 했고, 세 언어 해설지 A4 6개에 15문항이 전부 들어갔다.
- 공통 그림 판서는 559/1,340이다. 남은 781문항은 AMC 10 304개, AMC 12 252개, AIME 225개다. 다음 AIME 회차는 2026 I다. 원문 번역 시험지 공개 및 12회차의 공식 백분위 구간표 확보가 남아 있다.

### 2026-12-11 · 2026 AIME II 8·10·13번 그림 판서

- 8번은 내접원의 접점에서 직각삼각형을 잡고 둘레의 비에서 정수 길이를 찾는다. 10번은 각의 이등분선과 두 할선을 색으로 구분하고 밑변의 최댓값을 확인한다. 13번은 한 칸씩 띄운 수에서 가능한 네 가지 짝 집합을 직접 표시한다. [8번 공개 풀이](https://live.poshenloh.com/past-contests/aime/2026II/problem/8) · [10번 공개 풀이](https://live.poshenloh.com/zh/past-contests/aime/2026II/problem/10) · [13번 공개 풀이](https://live.poshenloh.com/past-contests/aime/2026II/problem/13)
- 시험지 복습과 내 공부에 한국어·영어·싱가포르 중국어로 연결했다. 길이 조건 두 문제와 짝짓기 개수의 최솟값을 별도 계산으로 검산했다. 844×390 가로 화면에서 39개 판서 장면의 표시 범위를 검사하고, 세 언어와 두 배치의 A4 해설지에 15문항이 모두 들어가는지 확인했다.
- 두 화면 공통 문항별 그림은 554/1,340이다. 남은 786문항은 AMC 10 304개, AMC 12 252개, AIME 230개다. 2026 AIME II에서 1·11·12·14·15번이 남아 있다. 1번은 내 공부 전용 그림이 있다.

### 2026-12-11 · 2026 AIME II 7·9번 판서와 해설지 인쇄 언어

- 7번은 동전이 더 필요한 상태를 표에 나타내고, 표의 이웃 칸에서 마지막 확률을 구한다. 9번은 지수별로 더해지는 항을 짚고, 소수 부분이 1보다 작음을 확인한 뒤 끝 세 자리의 계수를 구한다. 두 화면에서 세 언어와 같은 문항 유사문제 복귀를 검수했다.
- 한국어, 영어, 싱가포르 중국어 해설지 링크가 선택한 언어로 바로 열린다. 한·영·중 각각 두 문항 및 최대 세 문항 배치로 A4 PDF 6개를 출력했다. 모두 15문항이 들어가며, 더 긴 영어 풀이를 담은 세 문항 배치는 일곱 쪽으로 나뉜다.
- 현재 두 화면 공통 그림은 AIME 7/240이다. AMC 8 200/200, AMC 10 146/450, AMC 12 198/450을 합쳐 551/1,340문항이다. 공통 그림이 남은 문항은 789개다. [7번 공개 풀이](https://live.poshenloh.com/past-contests/aime/2026II/problem/7) · [9번 공개 풀이](https://live.poshenloh.com/past-contests/aime/2026II/problem/9)

### 2026-12-11 · 2026 AIME II 3–6번 그림 판서

- 3번은 좌표로 두 후보를 비교한 뒤 오각형 넓이와 나머지 조건을 계산한다. 4번은 진법에 따른 자릿값과 자릿수별 개수를 표로 비교한다. 5번은 공을 뽑는 두 경우와 다섯 개의 최소 합계를 표시한다. 6번은 작은 원의 두 접점과 큰 원이 포물선의 꼭짓점과 만나는 접점을 표시한다.
- 시험지 복습과 내 공부에서 4·5·4·4단계가 한국어, 영어, 싱가포르 중국어 설명과 맞는다. 844×390 Chrome에서 그림과 현재 설명을 함께 확인했고, 세 언어의 멈춘 판서 51장에 대한 SVG 범위를 검사했다. 유사문제에 갔다가 마지막 판서로 돌아오는 동선도 검수했다.
- 원본 문제는 연결된 출처에서 본다. 공개 풀이의 근거를 대조했고 좌표 넓이, 모든 자연수의 진법값, 조합 수, 접선과 반지름의 내적으로 네 답을 독립 검산했다. [3번](https://live.poshenloh.com/past-contests/aime/2026II/problem/3) · [4번](https://live.poshenloh.com/past-contests/aime/2026II/problem/4) · [5번](https://live.poshenloh.com/past-contests/aime/2026II/problem/5) · [6번](https://live.poshenloh.com/past-contests/aime/2026II/problem/6)
- 공통 그림은 AMC 8 200/200, AMC 10 146/450, AMC 12 198/450, AIME 5/240이다. 두 화면에 공통 그림 판서가 더 필요한 문항은 791개다. 공식 백분위 표는 28회차 전 구간, 20회차 일부 구간을 확보했다. 12회차는 공식 기준표가 필요하며, 점수별 인원 집계는 3회차에 있다.

### 2026-12-11 · 기출 정답표 전수 대조와 내 공부 판서 연결

- 최근 8년 60회차의 공개 답안 페이지와 저장된 정답 1,340개가 전부 일치했다. Chrome에서 같은 1,340문항의 원문 주소·정답·세 언어 해설과 직접 유사문제 연결을 조회했다. 보관본의 정답과 실제 채점에서 적용하는 무효 문항은 구분한다.
- 내 공부에서 AMC 10·12와 AIME의 단계별 해설을 손글씨 판서와 함께 열 수 있다. 문항별 그림이 있으면 같은 문제·단계인지 확인한 뒤 표시한다. 긴 판서는 쪽을 넘길 수 있고, 유사문제에서 돌아오면 해설 단계가 유지된다. 844×390 가로 화면에서 판서와 현재 단계가 첫 화면에 함께 보이는 것을 확인했다.
- 2026 AIME II 2번은 원문 조건과 답안 243을 확인한 뒤 열 칸 중 세 칸에서 서로 다른 경로 선택을 보여 주는 판서를 제작했다. 다음 단계에서 열 칸의 선택을 곱해 제곱근을 구한다. 시험 복습과 내 공부에서 해당 번호와 판서가 연결된다. Hermes Luna 검토에 따라 양끝의 세로 변도 예시 경로와 세 언어 설명에 표시했다. [공개 원문과 풀이](https://live.poshenloh.com/past-contests/aime/2026II/problem/2)
- Chrome에서 60회차 각각 정답·오답·미응답을 입력하고 원점수, 오답 목록, 해당 연도·시험형의 연습 링크를 확인했다. Geometry·Precalculus 교재 검사는 현재 접근성 이름과 삼각비 용어로 갱신했다.
- 커밋 `c8fdd05f`의 Pages 실행 `48616641092`가 성공했다. 공개 파일 7개가 작업본과 일치하고, 844×390에서 2026 AIME II 2번의 다음 단계가 판서와 설명에 함께 반영됐다. [공개 내 공부](https://lete-on.gfieldacademy.net/boarding-school-math/prototypes/study-desk.html?program=aime&year=2026&form=II&number=2&locale=ko&board=review&explain=1)
- 두 화면에 공통으로 연결된 문항별 그림은 AMC 8 200/200, AMC 10 146/450, AMC 12 198/450, AIME 1/240이다. 나머지 AMC 10 304, AMC 12 252, AIME 239문항에는 검토된 해설을 단계별로 쓰는 손글씨 판서가 연결돼 있다. AIME II 1번은 내 공부에 수열 전용 그림도 있다.
- 원본의 한국어·싱가포르 중국어 인쇄본 공개(현재 등록 0/60), MAA 공식 전체 점수분포 12회차 확보, 개별 그림 795문항 제작 및 전체 학생 동선 검수가 남아 있다. AIME 분포는 전체 응시자 기준이다.

### 2026-12-11 · 영어 기출 편집형 60회차 실제 PDF 검수

- 최근 8년 60회차 영어 PDF로 편집형을 열었다. 해설 링크 전용 마지막 페이지와 큰 그림 선지 묶음 때문에 멈췄던 18회차를 수정했다. 수정판에서 60회차 문항 번호와 A4 페이지 넘침을 확인했다.
- 원본 번역 시험지 공개와 2019–2022 AIME 전체 분포, 2026 AMC 10·12 전체 분포의 출처 추가 확인이 남아 있다.

### 2026-12-11 · Grade 7 단원 진단 언어 전환과 기출 자료 잔여 검수

- 7.NS.A·7.RP.A 단원 진단의 한국어·영어·싱가포르 중국어 버튼을 검수했다. 응답을 선택한 상태에서 언어를 바꾸고, 채점·해설·같은 언어 교재까지 확인했다. 미국 교과의 Pre-Algebra에서 두 단원 진단을 열 수 있으며 교재 링크도 선택 언어를 보존한다.
- AIME I/II 최근 16회 240문항 해설의 정답표 일치와 세 언어 인쇄 데이터가 확인됐다. 2026 AIME II 화면의 해설지 인쇄와 문항별 유사문제 연결도 검사했다.
- 2026 AMC 10·12 A/B의 진출 기준은 MAA 2027 AIME 규정으로 확인했다. 공식 전체 점수분포는 EduView에서 아직 확인되지 않았다. 공개 삼언어 시험지 원고는 출판 허가와 원본 대조를 거쳐 등록한다.
- 미국 수학 교재 5종 배포는 Pages 실행 `48610013091`에서 확인했다. 공개 교재 HTML과 번역 파일의 응답이 커밋 `2a9280aa`와 일치했다.

### 2026-12-11 · 미국 수학 교재 5종 삼언어 검수

- Pre-Algebra, Algebra 1, Geometry, Algebra 2, Precalculus 5개 과정의 109차시와 218개 연습문제를 학생용·교사용으로 제공한다. 한국어·영어·싱가포르 중국어를 선택해 A4로 출력할 수 있다. Pre-Algebra를 내 공부에서 담을 수 있다.
- 새로 번역한 원문 문자열 896개를 Hermes Luna로 교차 검토했다. 세 언어에서 수식과 수치를 대조하고, Geometry 삼각비의 세로 분수와 Precalculus 최고차항 조건을 수정했다.
- 각 과정에서 학생용·교사용과 세 언어를 조합해 A4 PDF 30개를 검사했다. 390px 학습 화면에서 언어, 단원과 교재 유형, 내 공부 복귀를 확인했다.
- **남은 작업**. 교과 진단까지 언어를 확장한다. 최근 8년의 기출 60회차에서 원본 번역 인쇄본이 공개 목록에 등록된 회차는 0개다. 2023 AMC 8부터 출판 권한과 문항·선지·그림·정답표를 대조한 뒤 A4와 질문 도우미를 검수한다. AMC 10·12 2026 A/B의 동일 회차 점수분포는 추가 확인이 필요하다.

### 2026-12-11 · Algebra 1 교재 언어 전환

- 교재에서 한국어·영어·싱가포르 중국어 버튼을 제공한다. 5개 단원 32차시의 예제, 연습, 교사용 정답과 풀이가 바뀌며 선택한 단원과 판본을 유지한다.
- 390px 화면에서 언어 변경 및 내 공부 복귀를 확인했다. 학생용·교사용 세 언어의 A4를 70쪽씩 출력해 쪽 넘침과 언어 혼재를 검사했다. 대표 인쇄 페이지에서 풀이 칸 괘선과 글꼴을 확인했다.
- Pre-Algebra, Geometry, Algebra 2, Precalculus 교재 번역과 교과 진단의 언어 확장이 남아 있다.

### 2026-12-11 · 경시 유사문항 1,340개 연결 완료

- AMC 12 2021년 가을 A/B(보관 코드 C/D)의 창작 유사문항 50개를 Hermes Luna로 제작하고 별도 계산으로 정답을 확인했다. 한국어·영어·싱가포르 중국어 문제·힌트·풀이를 시험 복습 화면과 공부 화면에 연결했다.
- 최근 8회 AMC 8 200문항, AMC 10·12 각 450문항, AIME 240문항의 직접 연결과 정답 입력을 전수 검사했다. 수치 채점이 되지 않던 과거 20문항은 질문과 정답 형식을 함께 바로잡았다.
- 다음은 미국 교과 교재의 언어 전환 및 A4 확인이다. 경시 원본 시험지의 삼언어 A4, 공식 풀이 기반 판서, 회차별 진단 출처 검수는 남아 있다. 상세 내용은 [인수인계](boarding-school-math/docs/CONTINUATION_HANDOFF_2026-12-07.md)에 정리했다.

### 2026-12-11 · AMC 10 2021 가을 A/B 창작 유사문항

- 시험 원본 코드 C/D에 해당하는 유사문항 50개를 한·영·싱가포르 중국어로 연결했다. Hermes Luna로 검토하고 50개 답의 별도 계산, Node 회귀 57개, Chrome 공부 화면 2개를 통과했다.
- 기존 AMC 10·12 A/B와 AIME 1,040개를 포함해 1,090/1,140문항이다. 남은 유사문항은 AMC 12 2021년 가을 C/D 50개다.
- 시험 진단의 점수 범위·누적 약점·출처 일치와 2009년 네 형식의 문항별 분포를 포함한 검사 48개를 통과했다.

### 2026-12-11 · AMC 12 2019 A/B 유사문항과 기존 목표 1,040문항 완료

- AMC 12 2019 A/B에 지필드 창작 유사문항 50개를 한국어·영어·싱가포르 중국어로 추가했다. 독립 계산 50/50, 두 학습 화면 등록 및 채점 회귀 57개를 통과했다.
- 2019–2026 AMC 10·12 A/B와 AIME의 기존 목표는 1,040/1,040이다. 다음은 2021년 가을 C/D 네 회차의 100개다.
- 앞선 AMC 12 2020·2021 A/B는 커밋 `ddec9398`의 Pages 실행 `48603011836`에서 공개 확인했다. 복습 화면과 공부 화면 및 네 문항 파일이 HTTP 200이며 작업본과 일치했다.

### 2026-12-11 · AMC 12 2020 A/B 유사문항과 AMC 8 판서 검수

- AMC 12 2020 A/B에 GFIELD 창작 유사문항 50개를 한국어·영어·싱가포르 중국어로 추가했다. 같은 문항의 복습 경로와 공부 화면 경로를 연결했다.
- Hermes Luna 검토 후 독립 계산 50/50, Node 회귀 57개, Chrome 공부 화면 2개를 확인했다. 별도로 AMC 8 최근 8회차 판서 매트릭스 43개와 8회차 첫 문항의 세 언어 유사문제 복귀를 검수했다.
- 기존 A/B 목표 990/1,040문항. AMC 12 2019 A/B 50문항과 2021 가을 C/D의 추가 100문항이 남아 있다.

### 2026-12-11 · AMC 12 2021 A/B 유사문항과 공부 화면 연결

- GFIELD 창작 유사문항 50개의 문제, 힌트, 풀이를 한국어·영어·싱가포르 중국어로 추가했다. 시험 복습과 공부 화면에서 같은 문항을 열고 채점할 수 있다.
- Hermes Luna 제작·검토 후 별도 계산으로 50개 답을 확인했다. 문항 연결과 언어 구조를 포함한 Node 회귀 57개, Chrome 공부 화면 검사 2개를 통과했다. AMC 10·12와 AIME 기존 문항별 연습도 공부 화면에서 직접 연다.
- 기존 A/B 목표 940/1,040문항. 남은 회차는 AMC 12 2020 A/B 및 2019 A/B다. 2021 가을 C/D 100문항은 A/B 목표 밖에 있다.

### 2026-12-10 · AMC 10 2019B 창작 유사 학습팩

- 25개 문항별 개념에 맞춘 새 연습문제·힌트·단계 풀이를 한국어·영어·싱가포르 중국어로 작성하고, 원문 문제 복습의 같은 문항에서 직접 열리게 연결했다. 원문 시험지/공식 풀이와 구분되는 GFIELD 창작 자료다.
- Hermes Luna (`gpt-6-luna`, `openai-api`) 검수에서 Q1 중국어 표현, Q17 세 언어의 동률 조건 표현을 고쳤다. 독립 산술 대조에서 Q12의 최대 상한 계산을 495에서 447로 바로잡았다. 답은 496이다.
- 별도 검산은 조건·정답·번역, 원문 태그 25/25, 세 언어별 내용, 학습 도우미 직접 연결을 포함한다. 2019–2026 AMC 10·12/AIME 유사 연습 coverage는 890/1,040이며, 다음은 AMC 12 2021A/B다. 60개 회귀 테스트 통과. 코드 커밋 `b07756d5`, Pages run `48553267016` 성공, 공개 복습 페이지와 문항 JS 모두 HTTP 200. 실제 원본 시험 전체 번역·공식 풀이 판서 완성도는 별도 추적한다.

### 2026-12-07 · Boarding School Math continuation handoff

- End-to-end project status, 2019–2026 item-practice coverage breakdown (680/1,040), remaining original-paper/translation/handwriting scope, verification workflow, and next sequence are consolidated in [`boarding-school-math/docs/CONTINUATION_HANDOFF_2026-12-07.md`](boarding-school-math/docs/CONTINUATION_HANDOFF_2026-12-07.md).
- First next item-practice target: 2020 AIME I. Code baseline was `8756ff73`, clean and synced with `origin/main`; 2021 AIME II commit `d64f7560` is in the successful Pages deployment.

### 2026-12-06 · 2021 AIME II 문항별 유사 연습팩

- Claude Code Sonnet으로 15개의 새 문항별 유사 문제·힌트·풀이를 한국어·영어·싱가포르 중국어로 만들었다. 원문 복제 대신 연도별 개념 인벤토리 태그를 각 문항과 연결하고, 학습 도우미의 문항 직접 경로에 등록했다.
- Sonnet 독립 검수 5회에서 15문항의 답·조건·풀이와 세 언어 동등성을 확인했다. 첫 평균 문제는 AIME 답안 범위에 맞도록 세 자리 회문수 문제로 정정했다. 최종 답: 550, 264, 80, 130, 588, 872, 12, 66, 420, 26, 61, 84, 23, 7, 16.
- 공식 2021 AIME II 답안 키, 원본 인쇄 경로, 공식 해설 경로와 15/15 직접 연습 연결을 확인했다. AIME 전체 회귀 및 분수 렌더링 테스트 32/32 통과, `node --check`, `git diff --check` 통과.
- 유사 연습 coverage는 680/1,040이다. 이 변경은 GFIELD 창작 유사문항이다. 공식 원문 번역, 원문 공식 풀이, 손글씨 판서의 완성을 뜻하지 않는다. 이번 커밋·배포 뒤 coverage gap을 다시 산출해 다음 회차를 정한다.

### 2026-12-06 · 2021 AIME I 문항별 유사 연습팩

- Claude Code Sonnet으로 15개의 새 문항별 유사 연습, 힌트, 풀이를 한국어·영어·싱가포르 중국어로 작성하고 원문 개념 태그를 연결했다. 2021 AIME I 문제 리뷰에서 각 문항의 공식 해설과 질문 도우미의 직접 연습 경로로 이어지도록 등록했다.
- Sonnet 독립 검토에서 Q1–15의 정답과 풀이를 확인했다. 중국어 제목 중복, Q2의 삼각형 분리 설명, Q7의 질문 표현, Q11 닮음 대응, Q13 할선 존재성 설명, Q14 난이도 문제를 수정했다. Q14는 24개 약수 중 위수가 12인 약수 합을 분류하는 문제로 보강했다. 별도 정수·경우 계산 및 라우팅/분수 렌더링 검사를 포함해 63/63 통과, `git diff --check` 통과.
- 유사 연습 coverage는 665/1,040. 기능 커밋 `17238a50`을 main에 반영했고 GitHub Pages run `47624727624`가 성공했다. 다음 대상은 2021 AIME II. 이 팩은 공식 원문 번역·풀이 또는 손글씨 판서 완료를 뜻하지 않는다.

### 2026-12-06 · 2022 AIME II 문항별 유사 연습팩

- Claude Code Sonnet으로 15문항의 새 유사 문제, 힌트, 단계별 풀이를 한국어·영어·싱가포르 중국어로 작성하고 별도 검토했다. 문항별 원문 개념 태그를 연결했으며, 문제 리뷰에서 원문 공식 해설 및 질문 도우미의 문항별 연습으로 이어지도록 등록했다. Q7 영어 표현과 Q11 한국어 표기를 다듬었다.
- 독립 계산 및 전수 검산으로 15개 정답을 확인했다. 검수 대상은 세 언어의 문제·힌트·풀이, 입력 정답, 직접 연결, 세로 분수 렌더링이다. AMC 2022 10A/B·12A/B 유사 연습과 공식 풀이 테스트를 합쳐 59/59 통과했고 `git diff --check` 통과. 기능 커밋 `f12143c2`를 main에 반영했고 GitHub Pages run `47615597329`가 성공했다.
- 유사 연습 coverage는 650/1,040. 다음 AIME 대상은 2021 AIME I. 이 연습팩은 공식 원문 번역·풀이 및 손글씨 판서 완료를 의미하지 않는다.

### 2026-12-06 · 2022 AIME I 문항별 유사 연습팩

- Claude Code Sonnet 5.5(Max 계정)로 15문항의 새 유사 문제, 힌트, 단계별 풀이를 한국어·영어·싱가포르 중국어로 작성했다. 원문 인벤토리 개념 태그 15/15를 연결하고, 문제 리뷰에서 원문 공식 해설과 문항별 연습·도우미로 이어지도록 등록했다.
- Sonnet에 15문항 수학 및 3개 언어를 별도 검토시켜 이슈 없음 판정을 받았다. 검토 응답은 스크립트 실행이 제한되었다고 명시했다. 별도로 Q2 5진수 문자열을 전수 계산(324), Q4 모듈러 거듭제곱(624), Q13 기약분수 분자 합(575), Q14 약수쌍과 BC² 합(995)을 독립 계산했고 회차별 기존 공식 풀이 번역 연결 및 답 입력 검사를 확인했다.
- 검수: 전체 AIME 회차 테스트 19/19, 2022 AMC 10A/B·12A/B 연습/공식 풀이 포함 회귀 테스트와 합산 53/53 통과. 인벤토리 태그, 3개 언어, paper-review 등록, 원문 학습 연결, 연습팩 direct route 확인. `git diff --check` 통과. 기능 커밋 `cbdf50b3`을 main에 푸시했고 GitHub Pages run `47612972380` 성공.
- 이 연습팩을 포함한 현재 문항별 유사 연습 coverage는 635/1,040. 다음 대상은 자료 인벤토리에 문항 태그가 있는 2022 AIME II. 원문 공식 해설과 손글씨 판서 완료 여부는 이 유사 연습 coverage와 별도로 관리한다.

### 2026-12-06 · 2022 AMC 12B 문항별 유사 연습팩

- Claude Code Sonnet으로 AMC 12B 각 문항의 개념에 맞춘 신규 유사 연습문제와 단계별 풀이를 만들었다. 25문항 모두 원문 개념 태그에 연결되고, 한국어·영어·싱가포르 중국어 설명과 풀이를 제공한다. 문제 리뷰·질문 도우미에서 각 문항의 연습팩으로 직접 이동한다.
- 12번 주사위 확률은 독립 계산으로 1/12가 확인되어 초안 답을 유지했다. 첫 재검산에서 내가 주사위의 다른 세 면을 누락해 5/108이라고 잘못 판단했던 것을 바로잡았다. 22번은 두 날짜의 네 도착 시각이 모두 서로 독립이라는 조건을 세 언어 문항에 명시했다.
- 검수: AMC 12B 독립 수학 검산, 답 입력 호환, 25/25 태그, 3개 언어, direct routing, 공식 원문 해설 테스트를 확인했다. 2022 AMC 10A/B·12A/B 연습팩·공식 해설 포함 회귀 검사 34/34 통과. 커밋 `3b1ac325` 푸시 완료, GitHub Pages 배포 run `47611260735` 성공.
- 이 회차 반영 시점의 유사 연습 coverage는 620/1,040. 다음 대상은 자료 인벤토리에 문항이 있는 2022 AIME I이었으며, 현재는 바로 위 최신 인수인계의 AIME I 작업으로 이어졌다. 원문 시험 풀이 및 손글씨 판서 작업은 별도 진척이다.

### 2026-12-06 · 2022 AMC 12A 문항별 유사 연습팩

- Claude Code의 Sonnet 모델로 2022 AMC 12A 25문항에 연결되는 새 문제와 단계별 풀이를 만들었다. 원문 표현을 복사하지 않고 개념 태그를 원문 인벤토리와 맞췄으며, 한국어·영어·싱가포르 중국어로 제공한다. 20번은 무리수 답안을 답안 입력기가 채점하지 못하는 것을 확인해, 같은 풀이로 정수 답을 받도록 질문을 바꾸었다.
- 25문항의 조건·정답을 직접 산술 및 유한 경우 검산과 비교했다. continued fraction, 타일 면적, 정수점, 제한순열, 로그, 3차원 중선, 복소수 단위근, 사다리꼴 최적화, 내접원 반지름 분류를 확인했다.
- 검수: 12A 연습팩/공식 풀이 테스트 및 10B 연습팩 테스트 12/12 통과. 태그 25/25, 세 언어의 문제·힌트·풀이, 답안 입력 호환, 문제 리뷰/질문 도우미 direct route 확인. `git diff --check` 통과. 기능 커밋 `12ab4bdf`을 main에 푸시했고 GitHub Pages run `47609787459` 성공.
- 목표 coverage는 595/1,040. 앞서 반영한 2022 AMC 10B 배포는 성공했다. 다음 연습팩은 2022 AMC 12B다. 유사 연습팩 진척과 공식 원문 풀이 또는 손글씨 판서 진척은 별도로 본다.

### 2026-12-06 · 2022 AMC 10B 문항별 유사 연습팩

- Claude Code의 Sonnet 모델로 2022 AMC 10B의 25개 문항에 연결되는 새 연습문항과 단계별 풀이를 만들었다. 원문 문항을 복사하지 않고 개념 태그를 유지했으며, 한국어·영어·싱가포르 중국어를 제공한다. 문제 리뷰와 질문 도우미가 25문항 모두에서 해당 연습으로 연결된다.
- 별도 풀이 검산에서 16번 사다리꼴 전체 넓이는 192, 22번 동심원 조건의 넓이 합/π는 170으로 확인했다. 24번은 상한 33과 그 값이 가능한 양의 정수 부분비용 함수 구성을 풀이에 포함했다. 생성된 태그는 원문 개념 인벤토리의 25개 태그에 다시 맞췄다.
- 검수: 2022 AMC 10A/B의 유사 연습 및 원문 풀이 테스트 15/15 통과, 문항별 개념 태그·세 언어 텍스트·직접 연결 확인, `git diff --check` 통과. 직전 main 커밋(ad887f0f)의 GitHub Pages 배포는 성공했다. 이 새 10B 팩의 배포는 다음 커밋 후 확인한다.
- 목표 coverage는 570/1,040으로 갱신된다. 다음 연습팩은 2022 AMC 12A다. 이 항목은 유사 연습팩 작업이며, 공식 원문 풀이·손글씨 판서 작업 완료를 의미하지 않는다.

### 2026-12-06 · 2022 AMC 10A 문항별 유사 연습팩 정정 및 반영 준비

- 2022 AMC 10A 25문항 전부에 연결된 GFIELD 유사 연습을 한국어·영어·싱가포르 중국어로 보완했다. 문항별 태그와 tutor direct routing을 유지했고, Q18은 변환 규칙을 바꿔 답 179, Q23은 톨레미 정리를 쓰는 별도 등변사다리꼴 문제로 바꿔 답 73으로 정정했다.
- Claude Sonnet 5.5로 Q1–13과 Q14–25 콘텐츠를 각각 수정했다. 최초 Opus 검수에서 나온 문제 목록을 기준으로 수정했고, Sonnet 실행 자체는 저장소의 외부 임시 검수 JSON을 읽지 못했다고 보고했다. 따라서 이를 Sonnet의 독립 검수라고 기록하지 않는다. 이후 정답 계산, 언어·조건·태그 및 study/tutor 연결은 코드 테스트와 별도 산술 점검으로 확인했다.
- Q1 복합분수는 인라인 분수 렌더러에서 중첩된 slash가 그대로 남는 문제를 확인해, 중첩된 1/2를 ½로 바꾸고 렌더러 DOM 결과가 세로 분수로 구성되는 회귀 검사를 추가했다.
- 검수: AMC 10A 팩 테스트와 분수 렌더러 테스트 9/9 통과. 다른 paper-study routing 테스트도 통과. 브라우저 테스트 두 파일은 Playwright 모듈이 없어 실행할 수 없었고, 로컬 file URL 브라우저 열기도 보안 정책에서 차단되어 시각 확인은 미실행이다.
- 현재 2019–2026 목표의 문항별 유사 연습 coverage는 545/1,040. 다음은 2022 AMC 10B. 이 기록은 바로 아래 2023 AMC 12B entry의 당시 520/1,040 및 다음 작업 표기를 갱신한다. 공식 원문·정답·해설과 점수분포/등급 자료는 별도 계층으로 유지한다.

### 2026-12-06 · 2023 AMC 12B 문항별 유사 학습팩 추가

- AMC 12B 25문항에 대응하는 지필드 유사 연습을 작성하고 문제 리뷰/질문 도우미에 연결했다. 원문 개념 태그는 25/25 일치하고, 문제·힌트·단계별 풀이를 한국어·영어·싱가포르 중국어로 제공한다.
- 작성·대조 중 답 입력 범위를 벗어난 4자리 정답은 단위 선택을 바꿔 54로 수정했다. Q14 정수근 경우 나누기, Q19 홀짝 단위근 필터, Q23 주사위 곱의 소인수 지수 세기, Q24 쌍별 최소공배수 지수 복원 등을 별도로 산술 검토했다.
- 검수: 2023 AMC 10A/10B 및 12A/12B 대상 Node 테스트 10/10 통과, 언어 필드/정답 형식/원문 개념/도우미 직접 연결 대조, `git diff --check` 통과. Claude API 사용량이 소진되어 이 12B 팩은 수동 작성이며 Claude 검수라고 표시하지 않는다.
- 2019–2026 목표 중 현재 문항별 유사 연습 coverage는 520/1,040이다. 12B main 반영 후 다음은 2023 AIME I이다. 기존 공식 원문·정답·풀이와 점수 분포/등급 연결은 이 유사 연습층과 별도 데이터로 유지한다.

### 2026-12-06 · 2023 AMC 10A/10B 배포 및 AMC 12A 유사 학습팩 추가

- 2023 AMC 10A와 10B의 문항별 유사 연습팩을 main에 반영했다. 각 폼 25문항, 원문 개념 태그 연결, 한·영·싱가포르 중국어 문제/힌트/풀이를 paper review와 질문 도우미에 연결했다. 10B GitHub Pages 배포 실행은 성공으로 끝났다.
- 2023 AMC 12A도 동일한 구조로 25문항을 작성하고 연결했다. 제작 중 한국어 필드의 중국어 혼입, Q2 조건/풀이 불일치, Q8 평균 조건 표현, Q9 닮음비 유리화 오류를 찾아 수정했다. Q15 투영 관계와 Q22 곱셈성 풀이를 명시적으로 정리했다.
- 검수: 원문 개념 인벤토리의 25/25 태그 일치, 세 언어 각각 25개 문항 고유 문장, 정답 목록, 답안 입력 형식, tutor의 25/25 direct routing을 확인했다. AMC 10A/B 및 AMC 12A 전용 Node 테스트 7/7, `git diff --check` 통과.
- Hermes의 Claude 사용량 제한으로 12A는 수동 작성했으며 Claude 검수를 받은 것으로 표시하지 않는다. 이 배치 후 현재 작성된 문항별 유사 연습은 495/1,040. 다음은 2023 AMC 12B다. 원본 시험지/정답/해설과 통계 자료 연결은 기존 출처 자료를 유지한다.

### 2026-11-05 · 웹에서 2010 AMC 10/12 문항 응답표 확인 및 전사 정정

- MAA-authored 61st Annual AMC 10/12 Results Summary의 Table IX를 웹 검색으로 찾아 네 폼 응답표와 LIVE 정답 키를 대조했다. AMC 12A/B는 인쇄 p.195, AMC 10A/B는 p.196. 검색 가능한 제3자 미러를 사용했으며 출처 호스트는 MAA가 아니다.
- 2010 AMC 10A 23번 E 선택 비율을 3.52%에서 원표의 3.32%로 바로잡았다. 다섯 선택지·공란·판독불가 비율 합이 100.00%가 되어 coverage가 24/25에서 25/25로 바뀌었다. 10B 8·17번, 12B 3번은 원표 합계가 각각 99.91%, 99.92%, 99.88%여서 비교에서 제외한 상태를 유지한다.
- 갱신: 런타임 참조, 2010 원자료 CSV, 연도/폼 coverage manifest, 연구 노트, `historical-amc-grade/README.md`. 2009 전국 문항 응답표는 이번 검색에서도 못 찾았다. 학교별 보고서는 학교 표본으로 남기며 전국·학년 비교에 합치지 않는다.
- 확인: CSV 열 수, 10A 2010 Q23 정정값, coverage 상태를 정적으로 대조하고 `git diff --check`를 진행한다. 별도 테스트는 실행하지 않는다. `raw_youtube.txt`는 사용자 파일로 유지한다.

### 2026-11-05 · 연도별 응답자료 coverage 재대조 및 2009 출처 검색 갱신

- 현재 `amc-item-response-coverage-by-paper.csv`를 다시 집계했다. 2008 AMC 10A/B·12A/B는 각각 25/25, 2006은 AMC 10A 24/25, 10B 25/25, AMC 12A 25/25, 12B 24/25다. 2006 AMC 10B의 25행은 57th Annual Report의 잘못 표시된 AIME-qualifier 표가 아니라 MAA 발행 *Contest Problem Book VIII* p.170에서 회수한 별도 응답 패턴이며, 응시자 수/지역 범위 미공개이므로 전국 norm으로 해석하지 않는다.
- 2009 AMC 10/12 A/B의 MAA 전국 문항 응답표는 이번 웹 검색에서도 찾지 못했다. 2009B 학교별 결과 PDF 3건(Temasek n=89, Anglo-Chinese 10B n=31/12B n=1, Changkat Changi n=10)을 찾았으나 학교 코호트라 국가·등급 비교에 합치지 않았다. 2009 연도별 grade mean은 MAA 2010 report의 retrospective table에 이미 연결돼 있다.
- 연구 노트의 앞선 2006/2008 `not-found` 문장은 회수 전 시점 기록임을 명시하도록 고쳤다. 다음은 다른 미회수 연도·폼의 MAA 연례보고서/공개 원자료를 계속 찾아, 응답 분포와 grade comparison의 모집단을 분리해 채운다.
- 검수는 coverage CSV의 연도·폼 행과 기존 README/연구노트 서술을 대조하는 정적 확인으로 진행한다. `raw_youtube.txt` 사용자 파일은 그대로 둔다. 로컬 커밋 가능, push·배포·Drive 동기화 없음.

### 2026-11-05 · 2006 AMC 10/12 response tables recovered

- Added MAA 57th annual report item-response tables for 2006 AMC 10A, 12A, and 12B to the runtime reference, raw CSV, and year/form coverage manifest. Source PDF is the Internet Archive copy of the MAA-authored annual report; all 75 answer markers were cross-checked against LIVE keys.
- 10A Q9 and 12B Q18 response shares do not sum to 100% (90.98% and 109.00%); retained source values but excluded those questions from response comparison. 12B respondent count is printed `xxx,xxx` in Table X; manifest/runtime use 50,147 from Table VI. The 10B table in this report is explicitly 2005 and remains unassigned to 2006.
- Static validation still required before commit: check the CSV/runtime values, exclusions, response counts, manifest uniqueness and `git diff --check`. `raw_youtube.txt` is user-owned and remains unstaged. No tests, push, deployment, or Drive sync.
- Follow-up web search found 2009 grade means already stored in the MAA 2010 four-year comparison tables, but Table IX pp.195–196 is for 2010 item responses; 2009 local B-form PDFs are school/venue samples. Keep 2009 response coverage `not-found`.
- A separate 2006 AMC 10B AIME-qualifier Table IX (printed p.309) was found in the MAA report, but its answer stars repeatedly conflict with LIVE and an independent key (first three MAA marks A/D/D vs C/A/A) and the displayed response rates do not fit an AIME-qualifier cohort. Do not import; keep 2006 10B item-response coverage `not-found` until a corrected, verifiable table is found. This is distinct from the all-official Table X 2005 10B table.
- Continue year-by-year searches for other response-table gaps; never reassign years or populations.

### 2026-11-05 · MAA AMC 10/12 점수분포 연도별 원문 교차확인

- 웹 검색 후 MAA K–12 EduView 공개 보고서에서 2022–2025 AMC 10/12 A/B 16개 회차의 점수분포 행을 확인했다. 전체 점수선, 평균·표준편차, 학생/학교 수와 회차별 원문 URL을 `boarding-school-math/competition/historical-amc-grade/amc10-12-score-distribution-2022-2025-maa.csv`에 정리했다.
- 이 데이터는 `amc-score-distribution-reference.js`에 이미 쓰이는 수치와 일치하므로 기존 화면 값의 출처 추적성을 보강한다. 전체 응시 코호트 비교자료이며 Grade별 분포가 아니므로 학년 등급이나 배치 예측으로 해석하지 않는다. 2022/23–2025/26 AMC 8 CSV와도 서로의 모집단/시험을 합치지 않는다.
- README와 출처 연구 기록에 범위와 제한을 적었다. CSV 16행의 11개 런타임 공통 필드, 연도·회차 키, MAA 보고 URL 매개변수를 대조했고 `git diff --check`를 통과했다. 별도 테스트는 실행하지 않았다. `raw_youtube.txt`는 그대로 보존한다. 로컬 변경만 커밋 가능하며 push·배포·Drive 동기화는 하지 않는다.

### 2026-11-05 · 연도별 AMC 10/12 성과 연구 및 MAA 보고 경로 추가 확인

- 웹 검색으로 2007–2011 AMC 10/12 문항 정답률을 다룬 UWF 고교생 연구와 현재 MAA EduView 연도·회차별 전체 점수분포 화면을 확인했다. 연구 표본은 Northwest Florida 시험센터 970명(AMC 10 응시 Grade 9–10 n=487, AMC 12 응시 Grade 11–12 n=483)이며 전국 자료가 아니다. 웹 PDF 도표 텍스트가 열/소수점 일부를 손상시켜 모든 문항 수치를 전사하지 않았다.
- MAA EduView는 2022/23–2025/26의 AMC 10/12 A/B 및 AMC 8 회차별 전체 참가자 점수선·평균·표준편차·응시자/학교 수를 제공하지만, 공개 화면에 학년별 분포나 문항별 정답률은 없다. 옛 `generalreports.aspx` grade-percentile 보고서는 경로를 확인했으나 현재 원문 호스트가 HTTP 521을 반환했다.
- 조사 내용과 직접 출처는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다. UWF의 지역 표본은 전국·학생 진단에 사용하지 않으며, 한국 school/host report는 모집단이 일치하는 경우에만 추후 별도 검토한다. 검색에서 확인된 개인 식별 자료는 저장하지 않는다.
- 변경은 검색 근거 기록뿐이다. `raw_youtube.txt`는 그대로 두고, 아직 원문 grade-percentile 표나 새 숫자 데이터는 추가하지 않았다. `git diff --check` 후 로컬 커밋을 진행한다. Push, 배포, Drive 동기화는 하지 않는다.

### 2026-11-05 · 2016 AMC 8 whole-cohort summary extended

- Web search recovered the correct BEAM result post dated 2017-02-25, which identifies the prior November contest as 2016 and reports n=108,295, median 9, and top-quartile boundary 12. These align in population with the MAA Michigan Section Spring 2017 newsletter, which reports 108,295, 1,875 schools, mean 9.36, and top-1% boundary 22.
- Added median/top-25 markers and precise source provenance to the AMC score reference and README/research note. Kept the alternate 99CEF U.S./Canada n=108,227 row separate. This still is not a 0–25 frequency table, and it does not provide Grade 7 national averages.
- `git diff --check` passed and the 2016 reference entry was reviewed against the two cited posts; fields added (`top25`, `top50`) already exist in the reference schema. The system has no `node` executable, so no runtime/test command was run. Preserve `raw_youtube.txt`; do not infer full frequencies or substitute the Bard local sample for national grade data.

### 2026-11-05 · AMC 8 2002–2004 frequency-table search

- Searched web archives for 2002/2003 national AMC 8 score frequencies and inspected the MAA-authored 56th annual report's 2004 AMC 8 section. The accessible 2004 section prints cohort totals, perfect score count, overall/grade means and award recipients, but no 0–25 frequency table was found there. A 2002 result search returned an MAA-branded problems/solutions pamphlet, not statistics.
- Logged the bounded search and source links in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. Existing 2002–2004 cohort summaries remain averages/counts only; do not derive score distributions from them. Continue searching alternate annual-result archives or contemporaneous reports.
- No new numeric data imported. `raw_youtube.txt` remains untouched.

### 2026-11-05 · Recent AMC 8 MAA score distributions fetched directly

- Retrieved the official MAA K-12 EduView score distribution pages for AMC 8 2023–2026 and saved the full visible summary rows (percentile boundaries, mean, SD, student/school counts) in `boarding-school-math/competition/historical-amc-grade/amc8-score-distribution-2023-2026-maa.csv`. Direct report URLs and the data are documented in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md` and the data README.
- The direct MAA values confirm 2025 average 11.74 / n=79,524 and 2026 n=80,983; search snippets and secondary tables disagree slightly. Keep MAA report values separate from other cohorts and use only as whole-cohort score-report references.
- `raw_youtube.txt` remains untouched and unstaged. No tests, push, deployment, or Drive sync. Next: keep recovering year/form data from annual MAA reports, especially missing AMC8 score-frequency years and AMC10/12 recorded-grade comparisons; do not infer score distributions from summary averages.

### 2026-11-05 · 2003–2004 AMC 10/12 grade tables located on the web

- Web search found the MAA-authored [56th Annual AMC report copy](https://doczz.net/doc/1401277/56th-annual---american-mathematics-competitions). Its printed Table II provides recorded-grade participant counts and average scores for AMC 10/12 A/B across 2002–2005, so 2003–2004 grade comparison data exist in a source report.
- The web-indexed text extraction scrambles multi-column cells; the report-viewer page triggered a Cloudflare check, and the web screenshot API cannot render this HTML copy as a PDF. I recorded the source and transcription blocker in the coverage manifest/evidence note, but deliberately did not import ambiguous figures. The exact 2003/2004 AMC 10/12 comparison is still unfinished until the printed page 8 is readable and its grade counts/weighted means reconcile to form totals.
- Next: locate an accessible report PDF or mirror/page image; transcribe 2003 and 2004 A/B grade tables, then continue year-by-year historical source recovery. Preserve `raw_youtube.txt`; no push/deployment/Drive sync.

### 2026-11-05 · 2005 AMC 10/12 grade means recovered from annual report comparison tables

- Web search located a MAA-authored 2008 High School Summary copy with four-year comparison tables that reproduce the 2005 AMC 10A/B and AMC 12A/B recorded-grade participant counts and means. Transcribed 22 grade-group rows into `boarding-school-math/competition/historical-amc-grade/amc10-12-grade-means-2005-2011.csv` and connected them to `amc-historical-grade-reference.js` for exact year/form/grade matching. The grade-group counts sum to each form's official-participant total, and weighted rounded averages reconcile to the published form-wide means (10A 74.7; 10B 77.9; 12A 78.7; 12B 83.4). Updated the 2005 and 2006 AMC 10/12 paper rows in the grade coverage manifest and the source evidence note.
- Source copies: [56th 2005 AMC annual report](https://doczz.net/doc/1401277/56th-annual---american-mathematics-competitions) and [59th 2008 AMC High School Summary](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions). Both are third-party hosted MAA-authored publications; grade tables do not distinguish domestic from international participants. These are historical descriptive means, not current norms, percentile ranks, or skill levels.
- Next: run `git diff --check`; review the exact changed coverage rows and reference entries; verify the four published means and no cross-year/form collisions. Then continue annual report search for missing year/form grade tables; 2003–2004 remain unverified in the early AMC 10/12 coverage. Preserve `raw_youtube.txt`; no push, deployment, or Drive sync.

### 2026-11-05 · AMC 8 grade data cross-checked against annual reports

- Repository: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`, local HEAD `05f260a0e` (`Cross-check 2004 AMC 8 grade reference`). No push/deploy/Drive sync. Preserve the untracked user file `raw_youtube.txt` unchanged and unstaged.
- Web search found MAA-authored 56th and 57th annual AMC report copies. The 56th report independently confirms the existing 2004 AMC 8 recorded-grade counts and means: ≤5 1,496/8.15; Grade 6 15,248/8.51; Grade 7 51,679/9.55; Grade 8 84,399/10.48. The 57th report confirms the same 2004 row and the existing 2005 row: Grades 4–5 2,014/8.05; Grade 6 14,268/8.16; Grade 7 48,418/9.37; Grade 8 76,877/10.52. Coverage manifest and source research note now record the added checks and cohort caveat; no runtime values changed.
- The same report lists 2005 AMC 10/12 grade averages and whole-cohort item-difficulty tables, but web text extraction interleaves the table cells. Do not import those numbers without readable pages and row-by-row verification. Search did not surface a readable PDF; next step is to locate page images or another scan, then transcribe only clearly verified cells. The 2004 AMC 8 response table remains 24/25 usable rows; Q1 is suppressed because its published shares sum to 99.74%.
- The 56th report lists 2005 AMC 10/12 recorded-grade averages and item-difficulty tables, but its web text extraction interleaves columns. No readable report PDF was surfaced; do not add figures until they can be transcribed from readable pages. `git diff --check` passed before the source-note commits. No tests were added or run. Latest commits: `05f260a0e` (grade-source cross-check), `008127446` (handoff), with one new source-documentation commit pending.

### 2026-11-04 · 2020 AMC 8 item-response data recovered from web image

- Repository: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`, local HEAD `d319388d` (`Add 2020 AMC 8 item response diagnostics`). The 2020 work is committed; the only untracked file is user-owned `raw_youtube.txt`, which must not be staged or removed. No push/deploy/Drive sync.
- Web source: TestDaily article https://www.testdaily.cn/52247/ reproduces a 2020 MAA-labelled overall item difficulty image (n=52,517) and a Contest Score Report image (n=56,136, scope not stated). Apple Vision OCR was visually checked; all 25 answer markers match LIVE's key https://live.poshenloh.com/past-contests/amc8/2020/answers. A separate existing grade image uses n=56,099; preserve each population separately.
- Added `competition/historical-amc-grade/amc8-2020-overall-item-response.csv` and connected 2020 into `competition/amc8-item-response-reference.js`, so the existing AMC8 review panel can show historical correct/distractor/omission rates for wrong or blank items. Added a distinct 2020 whole-cohort summary row and connected visible award cutoff / mean / SD / n summary to `competition/amc-score-distribution-reference.js`. Do not calculate an individual percentile: no exact score-frequency table was recovered.
- Updated source README and research evidence. Follow-up search found no 2016 overall item-response chart; 2017 report has exact score-frequency and item response for its own cohort but is not a substitute for 2016. Next: continue year-by-year source search for exact AMC8 score-frequency/item-response reports and comparable AMC10/12 grade results; add only source-supported tables. 2020 item rows and score-reference lookup were checked via local Node REPL; `git diff --check` passed. No tests were added or run.

### 2026-11-04 · 현재 AMC8 원점수 통계 작업 상태

- 저장소: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, 브랜치 `codex/boarding-g7-nsa-mac-20261017`. 로컬 커밋 `89f7d3a4f`(2012), `becb223ab`(2013–2015), `ead2ca673`(2017–2022), `9543a55bd`(보고서 페이지 정정). 원격 push/배포/Drive 동기화 없음.
- 결과 화면은 완료 채점 후 연도별 Global·美加 또는 원자료 표본의 평균과, 점수별 빈도표가 확보된 연도는 동점 제외·strictly-lower share를 표시한다. 2014 분모 차이, 2017 가중평균 차이, 2018 PDF 제목 오기, 2022 지역 범위 미확인을 표시한다. 2019 점수 위치는 99CEF 美加 분포 n=94,634와 같은 출처 연례 평균을 사용하며, 다른 MAA grade-group 집계 n=94,620은 별도 보존한다. 이 비율은 공식 백분위·학년 등급이 아니다.
- 로컬 Node REPL에서 2012, 2013, 2014, 2015, 2017, 2018, 2019(99CEF), 2022 참조·원문 링크를 확인했다. CSV는 각 집단 26행, 0–25점, 누적 인원 계산을 검사했다. 2020·2023–2026의 full-score-frequency 표는 공개 원자료를 회수하지 못해 점수별 위치 계산을 연결하지 않았다. 2016은 연례 요약만 회수했으며 전체 빈도표 미확인.
- 작업본에 남은 미추적 파일은 사용자 원본 `raw_youtube.txt` 하나이며 수정/staging 금지. 다음에는 2020/2023 이후 공식 score reports와 공개 분포 이미지 경로를 계속 검색하고, 정확한 빈도표가 있는 회차만 추가한다.

### 2026-11-04 · 웹 검색 후속: 2016/2020 AMC 8 원자료 대조

구 MAA 보고서 ID 63(2016), 87(2020)을 현행 EduView endpoint에 직접 대입했으나, 옛 연도/회차가 현재 선택지에 없어 두 링크 모두 기본 n=673, 평균 6.55, 최고 15 표본을 돌려줬다. 이는 해당 AMC 8 연도 자료가 아니므로 저장하지 않는다. 웹 검색으로 별도 회수한 2020 U.S. 수상 컷 21/18과 수상 인원(Top 1% 664, Top 5% 1,942, Achievement Roll 1,671, 만점 53)은 Ivy League Education Center의 2차 요약에 한정한다. 같은 기관의 별도 페이지는 worldwide Top 1% 714, Top 5% 2,099, 완벽 점수 57을 보고하므로 지역 범위를 분리해 둔다. 평균 10.00은 Think Academy의 반올림 2차 자료이며, MAA Wisconsin Section의 기존 10.01과 별도로 둔다. Bard Math Circle Grade 7 평균 12.3은 35명 현장 표본이어서 전국 학년 규준에서 제외한다. Rootmaths의 2016 이미지 경로는 회수 실패; 정확한 점수 빈도표는 여전히 미확인이다. 자세한 링크와 근거는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다.

원본 AMC/AJHSME 시험지·정답·전문 해설은 기존 연도/폼별 LIVE 카탈로그에 연결되어 있다. 이번 검색에는 점수빈도 데이터 행 추가 없음. `raw_youtube.txt` 미수정. 로컬 문서만 갱신했으며 push·배포·Drive 동기화 없음.

### 2026-11-04 · 2019 AMC 8 원점수표를 같은 출처 기준으로 정렬

99CEF 2019 AMC 8 PDF의 web-indexed printed p.3에서 美加·Taiwan 각 26개 점수 빈도와 누적표를 회수했다. 美加 n=94,634, 가중평균 9.43094, Taiwan n=8,451, 평균 13.07798로 보고서 요약 9.43/13.08에 맞는다. 새 `amc8-2019-99cef-global-taiwan-score-counts.csv`에 저장했고, whole-cohort lookup의 2019 분포를 기존 동일 출처 연례 요약(美加 n=94,634)과 맞췄다. 기존 MAA Overall grade aggregation n=94,620 파일은 다른 표본으로 별도 유지한다. PDF는 직접 다운로드가 404였고 웹 인덱스 텍스트로 표를 대조했으므로 로컬 시각 검수·OCR 자료로 표시하지 않는다. 2019 통계 CSV/런타임 출처는 업데이트했으며 문제·해설 본문 복사는 없다. `raw_youtube.txt` 미수정; push·배포·Drive 동기화 없음.

### 2026-11-04 · AMC 8 2019/2022 전체 점수 분포 연결

기존 원자료를 재사용해 점수별 합계를 추가했다. 2019는 MAA Overall 보고서의 학년 그룹(미기재 포함) 원점수 0–25 빈도를 합쳐 n=94,620, 평균 9.4312, 만점 151, 20점 이상 2,958이다. 99CEF 회고 연례 요약은 참가자 94,634명으로 14명 차이가 나며, 분포 계산은 MAA 표에 기록된 분모 94,620을 사용한다. 2022는 MAA Overall 학년 그룹 다섯 개를 합산해 n=71,017, 평균 9.6927, 만점 131, 20점 이상 2,404이며 모든 점수 행이 이미지의 All 열과 일치한다. 지역 범위는 2022 이미지에서 확인되지 않는다.

2019/2022 전체 합계 CSV 및 lookup 화면을 연결했다. 출처·그룹·합계 차이를 문서화했고, 다음 원자료 후보 연도 탐색은 계속한다.

### 2026-11-04 · AMC 8 2017–2018 연도별 점수 분포 확보

99CEF의 2017/2018 AMC8 보고서에서 Global 또는 美加(미국·캐나다)와 Taiwan의 0–25점별 인원표를 웹 검색으로 회수했다. 2017 북미 81,386명과 대만 8,001명은 보고서 표와 일치하나 북미 가중평균 9.064와 보고서 요약 9.05는 서로 다르다. 2018 미국·캐나다 98,389명/대만 7,906명과 평균·20점 이상·만점은 보고서 요약과 맞는다. 단 2018 PDF 내부 제목/파일 메타데이터는 2009로 잘못 붙어 있고, 본문은 2018 34회로 명시하므로 이 불일치를 근거 문서·화면에 고지한다. 2016은 검색으로 전체 요약 n=108,227/mean=9.36/20+=3,104/perfect=268만 회수했고 점수별 분포는 미회수 상태로 둔다.

`amc8-2017-global-taiwan-score-counts.csv`, `amc8-2018-global-taiwan-score-counts.csv` 및 비교 런타임, README, 출처 조사 노트를 갱신했다. 2017·2018·2019·2022 각 모집단은 26개 점수 행, score 0–25, 누적 인원, 합계 및 가중평균을 Node REPL/CSV 교차검토로 확인했다. 2017 가중평균 차이와 PDF 제목 오기를 유지했다. 다음: 원점수 표가 공개된 연도를 계속 탐색하고, 점수 빈도표가 없으면 평균/수상선/학년표 등 다른 근거를 다른 종류의 데이터로 유지한다.

### 2026-11-04 · AMC 8 2013–2015 원점수 분포 웹 검색 연결

웹 검색으로 99CEF의 [2013 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2013AMC8Report.pdf), [2014 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2014AMC8Summary.pdf), [2015 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2015AMC8Report.pdf)에서 연도별 Global/Taiwan 0–25점 인원표를 확인했다. 2013 두 모집단 합계는 각각 보고서 n(149,709 / 9,811)과 일치하며 Global 가중평균 10.70, 만점 369, 20점 이상 6,531도 보고서 요약과 일치한다. 2014 Taiwan 빈도는 n=9,199로 맞지만 Global 점수 빈도 합계는 144,177, 보고서 전체 참가자는 144,737이고 560명 차이가 난다. 2014 분포 빈도 가중평균은 11.4620, 보고서 요약은 11.44다. 원표를 보정하지 않고 결과 화면은 2014 score-frequency 분모 144,177로 엄격히 낮은 점수 비율을 계산하며 두 분모 차이를 고지한다. 2015는 Global n=149,844와 가중평균 8.5545(보고 8.55), Taiwan n=9,017 모두 빈도와 요약이 일치한다.

`amc8-2013-global-taiwan-score-counts.csv`, `amc8-2014-global-taiwan-score-counts.csv`, `amc8-2015-global-taiwan-score-counts.csv`, 전체 코호트 lookup, 검수 화면 문구, README 및 `AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`를 갱신했다. 다음 단계는 다른 연례 보고서의 score-frequency 표를 이어서 찾아 연도별 CSV로 누적하는 것. OCR은 쓰지 않았다. `raw_youtube.txt`는 수정/staging하지 않는다.

### 2026-11-04 · AMC10B 2013 글로벌 학년표 회수 및 AMC12B 출처 검수

Internet Archive에서 2013 GEMT AMC10B/AMC12B 보고서 PDF를 회수했다. 현재 게시 URL은 2014년 파일로 이동하므로 2013 보존본을 출처로 쓴다. Apple Vision OCR과 시각 대조로 AMC10B p.4 및 AMC12B p.13 표를 확인했다. 신규 AMC10B Grade 7/8/9/10: n=1,342/2,593/11,239/17,726, 평균 75.93/81.63/67.23/73.74. 학년 그룹 합은 34,738, 보고서 전체는 34,740으로 차이 2명을 그대로 기록한다. 대만 자료는 분리했다.

`amc10b-grade-means-2013-global.csv`, `amc12b-grade-means-2013-2014.csv`, `amc-historical-grade-reference.js`, coverage manifest, README와 evidence를 갱신했다. 다음: 2013 AMC10B Grade 7–10 조회 매칭과 CSV/manifest 검수 후 로컬 커밋. `raw_youtube.txt`는 계속 보존한다.

### 2026-11-04 · 2012 AMC10A Global Grade Means

웹 검색에서 99CEF 2012 AMC10A/12A 분석 보고서의 전체(Global) 학년별 점수와 표본 수를 회수했다. Grade 7 1,810명/78.83, Grade 8 3,948명/81.72, Grade 9 25,498명/69.16, Grade 10 36,206명/74.25. 전체 Global 학년 묶음은 73,703명으로 보고서 참가자 수와 일치한다. 대만 열은 별도 모집단이고 `<=6`, unknown은 exact grade 비교에 사용하지 않는다.

신규 CSV `boarding-school-math/competition/historical-amc-grade/amc10a-grade-means-2012-global.csv`, 화면 조회 `boarding-school-math/competition/amc-historical-grade-reference.js`, coverage manifest, README와 증거 노트를 갱신했다. 조회 모듈에서 Grade 7–10의 네 매칭과 참가자 수를 확인했다. MAA의 2012 archived ReportViewer 본문은 회수되지 않았으며, 학년 비교는 99CEF 국제 참가자 보고서에 한정된다. `raw_youtube.txt`는 미추적 상태로 보존한다.

### 2026-11-04 · 웹 검색: AMC 8 2016 공개 통계 출처 재확인

2016 AMC 8 전국 학년 평균/점수표와 전국 문항응답 보고서를 MAA 보고서명·Item Difficulty 문구로 다시 검색했으나 검수 가능한 전국 원표는 찾지 못했다. 2015 MAA Teacher Manual 사본은 참가 학교별 Item Difficulty 표를 제공한다고 설명한다. 이는 학교 코호트 결과 기능이지, 전국 표본은 아니다. 2016년 상태를 `no-grade-table-recovered`로 유지하고 학교 통계를 전국 비교에 섞지 않는다. 근거: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.

### 2026-11-04 · 웹 검색: AMC 8 2005 문항 통계 출처 구분

2005 AMC 8 실제 시험·정답·해설은 MAA 허가를 명시하는 LIVE 연도 아카이브에서 제공된다. MAA 2006 AMC 8 결과 보고서는 2006 회차의 Item Difficulty 표와 2005/2006 전체·학년 평균을 함께 싣지만, item table은 2006 시험 결과다. 2007 MAA 보고서의 표에는 2005 학년별 참가자 수와 평균이 포함된다. 기존 학년 평균 자료와 연도별 시험 카탈로그는 이 값을 이미 별도 연결하고 있다.

검색한 공개 MAA 보고서·색인에서 2005 AMC 8 A–E 선택률 전체 표는 확인되지 않았다. 학교별/국가별 결과를 전국 응답표로 대체하지 않았고 2006 문항 비율을 2005에 복사하지 않았다. 2005의 학년 평균 비교와 문항별 선택률 진단은 출처·용도가 다른 레이어로 유지한다. `raw_youtube.txt` 미수정; push·배포·Drive 동기화 없음.

### 2026-11-04 · 웹 검색: 2004 AMC 8 문항응답표 원자료 확인

2004 AMC 8 인쇄 시험지·정답·전문 풀이를 LIVE의 MAA 허가 아카이브에서 확인하고, 154,590명 응답표를 공개 뷰어의 표 이미지에서 직접 행별 전사했다. LIVE 정답 25개와 전부 대조했으며 Q1 응답률 합계 99.74%는 원문 그대로 보존하고 비교에서 숨겼다. 나머지 24행은 100%±0.15%p에 든다. CSV와 런타임 레지스트리, 기존 테스트, 조회 캐시, README와 근거 기록을 갱신했다. 2004 학년 평균은 이미 있는 파일을 그대로 쓴다. 집중 Node 테스트 1/1 통과. 브라우저 자동 테스트는 이 실행 환경의 프로젝트 Node 경로에서 Playwright를 찾지 못해 미실행이며, 로컬 브라우저에서 2004 결과 화면을 수동 확인했다. `git diff --check` 통과. `raw_youtube.txt`는 미수정이다. Push·배포·Drive 동기화 없음.

### 2026-11-04 · 실제 연도별 AMC 원본 연결 및 대회 경로 정리

사용자 요청에 따라 웹에서 실제 AMC 기출 아카이브와 MAA의 현행 대회 범위·자격 정보를 다시 확인했다. LIVE는 266개 회차, 6,500개 문제, 77개 연도를 제공하고, AMC 8은 1985–2026년(2021년 미수록) 41회, AMC 10은 2000–2025년 52개 A/B·가을 폼, AMC 12/AHSME는 1950–2025년 102회로 색인한다. 각 회차에 인쇄 PDF·정답표·전문 풀이·온라인 문항 복습이 있으며, 자료가 MAA의 공식 법적 허가 아래 사용된다고 아카이브가 명시한다. GFIELD에는 문항/풀이를 복사하지 않고 정확한 연도·시험형 선택 후 출처로 연결한다.

로드맵의 두 임시 MAA 샘플 링크를 제거하고, AMC 연도별 문제 복습으로 가는 내부 링크로 교체했다. 선택한 회차의 실제 원본 PDF를 인쇄하고 답안을 입력해 채점·동일 시험형 기준 비교·원문 해설 확인을 이어가는 구조다. AIME는 MAA 안내로, Math Kangaroo는 선택 학년에 맞는 공식 PDF 시험지/풀이 페이지로 연결한다. Grade 7 복습 선택지에 AMC 8/10/12/AIME가 나타나더라도 공식 응시 자격이나 학교 배치 판정이 아니라 연습용 문항 복습이며, 공식 자격 확인 링크는 MAA 페이지로 분리했다. MAA는 AMC 8의 학년/연령 제한과 AMC 10·12의 학년 및 연령 제한을 각각 제시한다.

검수: 기존 266회 AMC 인벤토리의 연도·폼·인쇄 PDF·정답·풀이 URL 무결성은 이전 검수에서 확인된 상태다. 이번 변경은 브라우저에서 Grade 7 경로를 확인해 샘플 링크가 사라지고 AMC 연도별 복습, Grade 7 Math Kangaroo 자료, AMC 결과 입력 경로가 각각 올바른 프로그램으로 가는지 확인했다. 2018 AMC 8 선택에서 25문항 입력, 인쇄 PDF·정답·전문 풀이 링크 및 Grade 7 복습 선택지를 확인했다. `git diff --check` 통과.

출처: [LIVE 실제 연도별 AMC/AIME 원본 아카이브·인쇄본·권한 안내](https://live.poshenloh.com/past-contests), [MAA 현행 AMC 범위·학년/연령 자격](https://maa.org/student-programs/amc/), [Math Kangaroo 연도별 실제 PDF 시험지](https://mathkangaroo.org/mks/practice/pdf-exams/), [Math Kangaroo 실제 시험 풀이](https://mathkangaroo.org/mks/practice/pdf-solutions/). `raw_youtube.txt`는 사용자 파일로 보존했다. 변경은 로컬 전용이며 push·배포·Drive 동기화는 없다.

### 2026-11-04 2018 AMC10A/12A 응답표 복구 및 연결

웹 검색으로 99CEF 2018 분석 보고서와 LIVE 공식 허가 아카이브의 2018 A형 원본·정답을 대조했다. 99CEF live URL이 2016 파일로 잘못 이동해 Internet Archive 저장본에서 2018 PDF를 회수했다. PDFKit 텍스트와 인쇄 p.11/p.22 이미지로 AMC10A·12A 각 25문항 응답표를 검수했다. 표본은 미국·캐나다 각각 40,839명 / 32,795명이다. AMC10A Q18 원문 답표에 키 표시가 없어 LIVE 키를 사용했다. 일부 행 합계가 어긋나는 문항은 수치를 고치지 않고 CSV에 보존하면서 앱 비교 조회에서 제외했다.

연도별 CSV 2개, 런타임 비교 레지스트리, 캐시 버전, 역사자료 README 및 증거 노트를 수정했다. 런타임 검증에서 정답 25개/폼과 분모·모집단을 확인했고, 이상 합계 문항은 null로 억제됨을 확인했다(AMC10A 표시 21문항, AMC12A 표시 20문항). `git diff --check` 통과. 변경은 로컬에만 있다. `raw_youtube.txt`는 건드리지 않았고 push·배포·Drive 동기화는 하지 않았다.

### 2026-11-04 2015 AMC10A/12A 글로벌 문항응답 자료 추가

웹 검색으로 99CEF의 2015 AMC10A/12A 분석 보고서를 찾고, 현행 원본 URL이 2016 보고서로 잘못 연결되는 문제를 확인했다. Internet Archive의 2016-04-06 보존 PDF를 회수해 macOS PDFKit으로 표를 추출했다. AMC10A p.11, AMC12A p.24의 글로벌 A–E 선택·미응답·판독불가율 25문항씩을 연도별 CSV와 조회 데이터에 반영했다. 같은 보고서의 점수분포 섹션에서 글로벌 표본 수 66,591 / 55,432를 대조하고, 정답 50개는 LIVE A형 키와 확인했다. 99CEF 원본 및 보존 URL, 검증 한계는 데이터 README에 기록했다.

`competition-paper-review.html`의 응답 데이터 캐시 버전을 올렸다. 변경 파일: `amc10-12-item-response-reference.js`, 2015 AMC10A/12A CSV 2개, `competition-paper-review.html`, 역사자료 README 및 이 인수인계. 양식별 25행·표본 수·응답률 합계를 확인하고 CSV 50행을 런타임 레지스트리 값과 대조했다. Node REPL에서 두 폼의 25개 조회·정답·정답 응답률을 검증했고 모두 통과했다. `git diff --check`도 통과. 로컬 커밋 완료. `raw_youtube.txt`는 건드리지 않는다. push·배포·Drive 동기화 없음.

### 2026-11-04 AMC12B 2013/2014 grade comparison added

GEMT annual AMC10B/AMC12B report text indexed by web search contained the AMC12B Global grade tables (printed p.13 in 2013 and p.12 in 2014). Added `amc12b-grade-means-2013-2014.csv`, exact-grade runtime lookup, and annual coverage rows. The PDF was not downloaded/rendered locally, so the data status and result-panel note explicitly identify it as web-indexed text, distinct from visually verified PDF tables. Taiwan values remain excluded. The 2014 Grade 11 count indexed as `17.303` was normalized to 17,303 after category counts reconciled with total n=33,247. 2013 group counts reconcile to total n=30,249, while the count-weighted subgroup mean 64.56 differs from printed overall mean 64.08; both are preserved and the mismatch appears in the result source note.

Grade 7/12 year/form-matched lookups are available; these are historical cohort means, not current level or percentile judgments. Focused runtime and browser validation passed for both 2013 and 2014 AMC12B Grade 11 result panels (2013 n=15,365; mean 63.47; 2014 n=17,303; mean 67.92 /150); 2013 source discrepancy is logged. Evidence is in `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. Local commit `b31451b73`; no push, deployment, or Drive sync. Web search now confirms the 2012 AMC12B original exam and MAA solutions are available, but has not recovered a national grade-mean table; see the latest search note in the evidence file. Preserve the untracked user file `raw_youtube.txt`.

### 2026-11-04 공식 웹 검색으로 연도별 AMC 원본 아카이브 재대조

사용자 지시에 따라 AMC 샘플 예시가 아니라 LIVE by Po-Shen Loh의 실제 기출 아카이브를 웹에서 확인했다. 아카이브는 MAA의 공식 법적 허가를 받아 실제 시험을 싣는다고 명시하고, 무료 인쇄용 PDF·온라인 풀이·문항별 professional solution을 제공한다. 웹 색인에는 AMC 8 41회(1985–2026, 2021 없음), AMC 10 52회(2000–2025), AMC 12 102회(1950–2025), AIME 71회(1983–2026)로 총 266회가 표시된다.

기존 `amc-original-source-catalog.csv`를 LIVE 색인과 재대조했다. 같은 266개 레코드가 있고 대회별 회차 수·연도 범위가 웹 색인과 일치한다. 중복 키 0개, 온라인 회차·인쇄 PDF·정답표·전문 풀이 링크 누락 0개다. 학년별 평균·점수 분포 자료는 별도 레이어이며, 원본 기출 보유량과 같은 뜻으로 취급하지 않는다.

로컬 문제 복습 화면의 연도 선택도 확인했다. AMC 12를 선택하면 1950–2025년, A/B 폼과 해당 회차의 시험지 PDF·정답표·전문 풀이·온라인 회차 링크가 표시되고, 문항별로 LIVE 원본 해설·개념 링크가 연결된다. 원본 답안 입력 후 GFIELD 창작 후속 모의고사로 이동하는 기존 흐름도 유지된다. 웹 원본의 문항·PDF는 복사하지 않고 권한이 표시된 LIVE 페이지로 연결한다.

출처: [LIVE 실제 AMC/AIME 원본 아카이브와 권한·회차 수](https://live.poshenloh.com/past-contests), [2025 AMC 8 인쇄 PDF·정답·문항별 해설 예시](https://live.poshenloh.com/past-contests/amc8/2025), [2025 AMC 10A 인쇄 PDF·정답·전문 풀이·문항별 해설 예시](https://live.poshenloh.com/past-contests/amc10/2025A), [MAA 대회 범위·형식·학년 자격](https://maa.org/student-programs/amc/). 검수는 공개 색인 대조와 로컬 브라우저의 2022 AMC 12 A 연도 선택/링크 표시를 포함한다. 로컬만 반영; push·배포·Drive 동기화 없음.

### 2026-11-04 MAA AMC 10·12 영역별 보충 세트 연결 및 연도 원본 목록 재점검

MAA 공식 Problem Sets 허브는 AMC 10과 AMC 12 각각 Algebra, Geometry, Probability, Functions, Number Sense & Theory의 5개 단원별 세트를 싣고, 각 상세 페이지에는 문제·풀이·확장 연습이 첨부되어 있다. AMC 8은 전략별 세트 8종이다. 오답 원인으로 개념/접근 아이디어를 선택했을 때 AMC 10·12는 해당 문항에 기록된 영역의 MAA 세트만 결과 화면에 보여 주도록 연결했다. 이는 오답 문항의 정답 풀이를 자동 분류한 것이 아니라고 분명히 안내한다. AMC 8은 접근 아이디어 오답에만 8개 전략 자료를 제안한다. AIME·다른 대회에는 이 AMC 자료를 표시하지 않는다.

연도 카탈로그를 구조적으로 다시 확인했다: AMC 8 41회(1985–2026, 2021 회차 없음), AMC 10 52개 A/B 원본(2000–2025), AMC 12/AHSME 102개 원본(1950–2025), AIME 71개 원본(1983–2026). 시험지·정답표·전문 풀이 URL 누락과 중복 키가 없다. 연도 수, 폼, 점수표 표본을 섞어 일반화하지 않는다.

수동 브라우저 검수: AMC 8 2022 접근 아이디어 오답 → 8개 전략 링크, AMC 10 2022 개념 오답 → 기록 영역에 맞는 Number Sense & Theory 링크 1개, AMC 12 2022 개념 오답 → AMC 12 영역별 세트 링크를 각각 확인했다. 기존 LIVE 연도별 시험지 인쇄·답안·전문 풀이 및 지필드 후속 모의고사 링크가 유지된다. `git diff --check` 통과. 테스트 스위트는 실행하지 않았다.

MAA 허브와 상세 페이지는 문제·풀이·확장 연습이 실린다고 표시하며, PDF 다운로드 전에 저작권 약관 동의를 요구한다. 파일을 복사하지 않고 공식 링크로 연결한다. 출처: [MAA Problem Sets 허브](https://connect.maa.org/viewdocument/problem-sets?CommunityKey=23b1e210-33fb-4cc6-b294-019eb20eba58&tab=librarydocuments), [AMC 10 Algebra 문제·풀이·확장](https://connect.maa.org/viewdocument/amc-10-algebra?CommunityKey=23b1e210-33fb-4cc6-b294-019eb20eba58&tab=librarydocuments). 로컬 변경만, push·배포·Drive 동기화 없음.

### 2026-11-04 MAA 공식 전략 세트를 AMC 8 오답 복습에 연결

MAA 공식 AMC 8 전략별 문제 세트 8종을 `competition-paper-review.html` 결과 화면에 연결했다. AMC 8에서 오답 이유를 ‘접근 아이디어’로 표시했을 때만 접을 수 있는 자료 영역을 보여 준다. 제목·원문 링크만 제공하고, 어떤 전략이 특정 문항의 풀이인지 자동 판정하지 않는다. 다른 대회 결과에는 AMC 8 전략 세트를 섞지 않는다.

수동 브라우저 검수: 2022 AMC 8에서 접근 아이디어 오답을 표시하면 8개 전략 링크가 보이고, 2022 AMC 10 같은 조건에서는 표시되지 않는 것을 확인했다. 기존 원본 시험지·정답·전문 풀이 링크와 GFIELD 창작 후속 연습도 같은 복습 흐름에서 유지된다. `git diff --check` 통과. 테스트 스위트는 실행하지 않았다.

코드: `boarding-school-math/competition/amc-maa-strategy-resources.js`, `boarding-school-math/competition-paper-review.html`, `boarding-school-math/competition-paper-review.js`, `boarding-school-math/competition-paper-review.css`. 외부 MAA PDF는 복사하지 않고 공식 페이지로 연결한다. 커밋 뒤 push·배포·Drive 동기화는 하지 않는다.

### 2026-11-04 MAA AMC 문제 세트 원문 검색·학습 연결 자원 목록

사용자 요청에 따라 웹에서 MAA Math Club Resource Hub를 검색해 AMC 8 전략별 문제 세트 8종을 찾았다: Work Backwards, Casework, Find a Pattern, Guess and Check, Make an Ordered List, Solve a Simpler Problem, Use Symmetry, Write an Equation. 각 MAA 항목은 문제 세트 PDF와 별도 해설 PDF가 첨부된 것으로 표시한다. 개별 공식 라이브러리 항목 URL은 `boarding-school-math/competition/amc-maa-strategy-resources.js`에 저장했다. MAA 자료실의 AMC 10/12는 Algebra, Geometry, Probability, Functions, Number Sense & Theory 내용별 세트도 함께 안내한다.

이 자료는 연도별 공식 시험지 목록과 구분한다. 실제 AMC 기출은 기존 `amc-original-source-catalog.csv`의 연도·폼·인쇄 PDF·정답·전문 풀이 인덱스를 계속 사용한다. 새 MAA 전략 자료는 오답 진단 뒤 전략 연습을 연결할 후보이며, 특정 과거 문항의 공식 태그/정답 근거로 보지 않는다. MAA 라이브러리에서 첨부파일 다운로드 전에 저작권 약관 동의를 요구하므로 이번에는 파일을 복사하지 않고 공식 항목 링크만 보관했다.

추가 웹 검색에서 AMC 8 2023–2026 전체 참가자 평균·컷은 확인되지만 최근 학년별 전국 평균표는 공개 검색으로 회수되지 않았다. 2024년 중국 지역 성적 자료는 별도 응시집단이고, 지역별 평균 또는 시험학원 표본을 미국 MAA 학년 기준으로 전환하지 않는다. 2022 `Location: Overall` 학년표와 오래된 연례 보고서의 기록 학년군 자료는 기존 모집단·연도 주의를 유지한다. MAA의 현행 AMC 설명은 AMC 8이 25문항·40분이며 비례 추론, 기하, 확률/조합, 그래프와 표 등 중학교 수학 범위라고 설명한다.

확인 출처: [MAA AMC 8 전략 자료실](https://connect.maa.org/viewdocument/amc-8?CommunityKey=23b1e210-33fb-4cc6-b294-019eb20eba58&tab=librarydocuments), [MAA AMC 문제 세트 색인](https://connect.maa.org/viewdocument/problem-sets?CommunityKey=23b1e210-33fb-4cc6-b294-019eb20eba58&tab=librarydocuments), [MAA AMC 8 공식 범위·형식](https://maa.org/student-programs/amc/), [연도별 실제 시험지 원본 아카이브 안내](https://live.poshenloh.com/past-contests). 링크와 첨부 표시를 수동 대조했다. 로컬 자료 목록만 추가, 원본 PDF 미복사; push·배포·Drive 동기화 없음.

### 2026-11-04 AMC 8 2022 MAA 학년 평균 이미지 회수·연도별 비교 연결

2022년 `Grade and Gender Average AMC 8 2022`의 `Location: Overall` 표 이미지를 川观新闻/南方窗 재게시 기사에서 회수했다. Apple Vision OCR 전사와 이미지 픽셀을 대조했다. Grade 5–8의 평균은 8.98 (n=3,231), 8.78 (n=14,258), 9.57 (n=22,493), 10.38 (n=29,236). `<=4` 및 `UNK`를 포함한 6개 표본 합계 71,017, 가중 평균은 9.69097로 보고서 전체 평균 9.69와 반올림 일치한다. 이미지가 `Overall`로만 범위를 표시하고 지리적 범위를 정의하지 않아 현재 미국·캐나다 규준이라고 하지 않는다. 불완전한 성별 합계는 사용하지 않는다.

Grade 5–8을 [`amc8-grade-means-2022-maa-overall.csv`](boarding-school-math/competition/historical-amc-grade/amc8-grade-means-2022-maa-overall.csv)와 `amc-historical-grade-reference.js`에 추가하고, 2022 AMC 8 coverage를 갱신했다. 결과 화면 cache key도 올렸다. 근거·OCR 원본 링크: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. `raw_youtube.txt`는 보존한다.

브라우저에서 2022 AMC 8 Grade 7을 열고 Q1에 임시 정답 A를 넣은 뒤 공개 정답표와 대조했다. 결과 화면에 응시 점수 1/25, 학년 평균 9.57점·참가자 22,493명, `Location: Overall` 범위, 재게시 출처와 모집단 주의가 함께 표시되는 것을 확인했다. 미응답 24문항은 복습 대상에 각 원본 문항·정답·개념 링크가 붙었고, 3문항 미만 영역 비율은 보류됐다. 이 입력은 브라우저 화면 임시 상태이며 저장하지 않았다. 연도별 시험지·정답·전문 풀이 링크도 선택 화면에서 확인했다. `git diff --check` 통과; 실제 문항 분석·브라우저 클릭 검수 외 테스트 suite는 실행하지 않았다.

### 2026-11-04 AMC 8 2016 보고서 본문·2022 학년 자료 재검색

2016 MAA 통계 메뉴의 AMC 8 보고서 ID 63은 확인했지만, 보존 페이지의 ReportViewer 본문은 복구되지 않았다. 99CEF 연도 요약 PDF와 MAA Michigan Section 뉴스레터는 전체 평균만 싣고 학년별 행은 제공하지 않는다. 이 두 출처의 2016 응시자 수(108,227 / 108,295)가 달라 그대로 분리한다. Bard Math Circle 2016 결과는 지역 행사 n=35라 전국 학년 비교에서 제외한다.

2022년 단일 Grade 5 인용값과 모집단 불명 상태를 먼저 확인했지만, 다음 검색에서 동일 기사에 임베드된 MAA `Overall` grade-average 이미지가 연결된 것을 찾아 회수·전사했다(상단 기록 참조). 로컬 변경만; `raw_youtube.txt`는 기존 미커밋 파일로 보존한다.

### 2026-11-04 AMC 8 연도별 학년 통계 웹 검색 추가 확인

AMC 8 2012–2016의 전국 학년별 평균을 검색했다. 2014·2015·2016 결과로 보이는 Bard Math Circle 게시물은 해당 행사/연계 프로그램 응시자 평균(예: 2016 n=35)으로 확인되어 국가·글로벌 학년 기준에 넣지 않았다. 2015 SchoolReport PDF 검색 결과도 개별 싱가포르 학교 보고서라 제외한다. MAA Michigan Section 뉴스레터는 2015(전체 평균 8.55, 참가자 149,277)와 2016(전체 평균 9.36, 참가자 108,295)의 전체 응시 요약을 싣지만 학년별 평균은 없다. 기존 99CEF 연도표의 참가자 수(2015 149,844; 2016 108,227)와 차이가 있어 각 출처 숫자는 해당 출처의 값으로 보존하고 임의로 합치지 않는다.

검색 출처: [Bard 2014](https://www.bardmathcircle.org/p/2014-amc-8), [Bard 2015](https://www.bardmathcircle.org/p/2015-amc-8), [Bard 2016](https://www.bardmathcircle.org/p/2016-amc-8-results-are-in), [MAA Michigan 2015 report](https://sections.maa.org/michigan/newsletters/Vol42no2_Spring_2016.pdf), [MAA Michigan 2016 report](https://sections.maa.org/michigan/newsletters/Vol43no2_Spring_2017.pdf). 개별 학교/행사 표본과 전체 참가자 요약은 전국 학년별 비교에 대용하지 않는다. 이 조사에서 2011–2016 AMC 8 전체 학년별 국가 평균표는 회수되지 않았다. 원본 시험지의 연도별 카탈로그와 학년 기준 데이터 범위는 기존 상태를 유지하며, 새 통계 행은 추가하지 않았다. `raw_youtube.txt` 보존; 로컬 변경만, 외부 동기화 없음.

### 2026-11-04 AMC 8 2011 MAA 보고서 경로 재검색

재검색한 MAA 보존 페이지 제목은 `2011 General Statistics`이며, report/location 선택 메뉴에 Overall, Grade and Gender Average, Contest Score Grade Report with Percentile가 있었다. 다만 Internet Archive CDX에서 2011 `statestatistics` 산출물 경로를 전체 검색한 결과, 보존된 Overall 파일은 Achievement Roll과 School Honor Roll뿐이었고 Grade and Gender Average 및 score-by-grade-percentile PDF는 회수되지 않았다. 그래서 AMC 8 2011 전국/글로벌 평균이나 학년 percentile을 만들지 않고 coverage 상태 `no-grade-table-recovered`를 유지한다. 검색에 나타난 개별 학교 성적표는 n=50 등 학교 표본이라 전체 학년 비교에 합치지 않는다. 메뉴의 navigation text에는 `2010 Statistics`도 남아 있으나 본문 `2011 General Statistics`와 구별한다.

근거 페이지: [MAA 2011 통계 페이지 보존본](https://web.archive.org/web/20130204052822/http://amc.maa.org/amc8/2011/stats/2011-amc8stats.shtml). 이어서 회수 가능한 MAA global report 또는 전체 보고 집단 score-by-grade 자료를 연도별 검색한다. 로컬 문서 기록만; 통계 데이터 추가 없음. `raw_youtube.txt` 보존.

### 2026-11-04 AMC 8 2010 MAA 학년 평균 연결

Internet Archive의 MAA 원래 호스트 보존본에서 2010 AMC 8 `General Statistics` 페이지의 전체 평균(9.98), 응시자 153,211명, 결과 제출 학교 2,342곳과 5–8학년 평균·인원을 확인했다. 4개 학년 표본 수는 150,616명이고 2,595명은 표의 학년 구간에 배정되지 않는다. 네 행을 `amc8-grade-means-2010.csv`와 `amc-historical-grade-reference.js`에 연결해 원본 점수 입력 후 같은 시험연도·기록 학년의 평균 비교를 열 수 있게 했다. 이 자료는 학년별 평균이지 점수별 분포나 백분위표가 아니다. AMC 8 2011 글로벌 학년 기준 자료는 아직 회수되지 않았다.

자료 출처: [MAA 2010 AMC 8 통계 페이지 보존본](https://web.archive.org/web/20130707194038/http://amc.maa.org/amc8/2010/stats/2010-amc8stats.shtml). Focused Node 검증 6/6 통과: 2010 exact-grade 조회, 참가자 합계, 2010 전체 요약 및 source URL. 2010 결과 패널의 브라우저 테스트는 추가했으나, 현재 셸의 Node 환경에 Playwright 모듈이 없어 실행하지 못했다. localhost에서 2010 원본 연도 선택과 답안 입력 화면은 열리는 것을 확인했지만, 결과 패널의 실제 렌더 검수는 남아 있다. `raw_youtube.txt`는 보존한다. Local only; no push, deployment, or Drive sync.

### 2026-11-04 · 2011 AMC 10/12 MAA 원본 통계 회수

- 웹 검색에서 당시 MAA 경로의 [2011 AMC 10/12 Grand Statistics PDF](https://web.archive.org/web/20130124025158/http://amc.maa.org/amc1012/2011/stats/11AMC1012-grandstats.pdf)를 찾아 원본 호스트의 Internet Archive 보존 여부를 확인했다. 내려받은 2쪽 PDF에서 Apple PDFKit 텍스트 추출로 전체 평균·공식 응시자 수·학년별 평균과 표본 수를 확인하고, 기존 Scribd 사본의 4개 시험형 22개 행과 대조했다.
- 2011 AMC 10 A/B 평균은 67.7/72.2, AMC 12 A/B는 66.8/64.9. 공식 응시자 수는 각각 70,919 / 33,723 / 74,665 / 30,846명이며 보고서의 비공식 응시자는 합산하지 않았다. 기존 같은 연도 학년별 평균 22행의 출처를 MAA 원본 호스트 보존본으로 갱신했고, 결과 참조에 전체 평균 4개 행도 추가했다. 새로 확인한 자료는 시험연도 통계뿐이므로 학년별 점수 등급이나 백분위로 바꾸지 않는다.
- 검수는 PDF 추출 텍스트와 CSV·참조 모듈을 대조하는 범위로 수행한다. AMC 8 2010–2011 글로벌 점수×학년 상세표는 이번 검색으로 확보하지 못했다. 2010 일부 행이나 초기 집계는 전국/최종 결과표로 승격하지 않았다. 기존 `raw_youtube.txt`는 보존한다. 로컬 변경만; push, 배포, Drive 동기화 없음.

### 2026-11-04 AMC 웹 조사 후속 · 연도별 기준선 앱 반영

2012–2016 AMC 10/12 A/B 20개 회차의 평균·상위 1% 기준을 [IvyTrack 연도별 결과표](https://www.ivytrack.org/forum.php?action=printable&mod=viewthread&tid=19383)와 [Math Gold Medalist AMC 10](https://mathgoldmedalist.com/competitions/amc-10)/[AMC 12](https://mathgoldmedalist.com/competitions/amc-12) 연도표에서 교차 확인해 `amc-score-distribution-reference.js`에 연결했다. 2018 AMC 12 B는 처음 보류했으나 추가 표에서 DHR 126·Top5 99·평균 57.85가 일치해 포함했다. 서로 값이 섞인 AMC 10 B 수치는 적용하지 않았다.

2021 가을 AMC 10/12는 출처 충돌이 있는 평균을 앱에서 제외했다. AMC 12 B DHR도 재인용 값이 130/130.5로 달라 비워 두고, 맞는 Top5 값만 표시했다. 이 2012–2021 행은 MAA 원본 결과표 파일을 직접 회수한 상태가 아니라 제3자 연도별 재인용이다. 표본·학교 수·표준편차를 만들지 않았고, 학년별 규준이나 개인 등급으로 부르지 않는다. 결과 화면에서 재인용 범위와 가능한 교차 출처 링크를 노출한다.

검증: 번들 Node REPL에서 AMC 10/12 2012–2016 양식 각 10행, 2007–2010 MAA 전체 평균 16개, 2018 AMC 12 B, 2021 가을 충돌 필드의 부재와 83개 데이터 행의 알려진 기준점 순서를 검사했다. 모두 통과했고 `git -c core.whitespace=cr-at-eol diff --check`도 통과. 브라우저에서 2016 AMC 10 B 원본 선택을 확인해 PDF·정답표·전문 풀이·문항별 풀이 링크를 대조했다. 결과 보기 상호작용 후 통계 패널 표시는 이번 검수에서 확인되지 않아, 연도별 기준 비교의 화면 렌더 검수는 남아 있다. `raw_youtube.txt`는 미추적 상태로 보존. 다음: 2000–2006 AMC10/12 통계의 MAA 연례 보고서 값과 재인용표를 연도별로 대조하고, 2021 가을 충돌은 MAA 원본 리포트가 확보될 때 재검토한다. AMC 원본 시험지 카탈로그는 [266회 인벤토리](boarding-school-math/competition/amc-original-source-catalog.csv)에 연도·폼·인쇄 PDF·정답표·전문 풀이 링크로 기록돼 있다.

커밋·배포 상태는 아래 Git 로그/현재 상태를 확인한다. 로컬 변경만이며 push, 배포, Drive 동기화 없음.

### 2026-11-04 AMC 8 2018–2019 score reports added to year-specific review

Web search recovered the 2018 MAA AMC 8 Contest Score Report PDF and a 2019 MAA score-report image reproduced by IvyTrack. Added the printed top 1/5/25/50/75% cut scores and report sample statistics for both years; no top 2.5% or top 10% values were invented. The 2019 report is dated 2020-01-01 and a separate reproduction reports a slightly different participant count, so the product keeps the 94,675 count attributed to the MAA report copy and clearly labels third-party reposts. Neither row is called a grade-level norm.

The AMC 8 comparison now has 2018, 2019, 2022–2026 report rows. 2022 only shows the five thresholds printed in its report image. Updated asset versions because the modified reference and UI scripts retained old cache keys. In the browser, selected 2022 and entered its LIVE answer key (25/25); the panel showed its five cut lines, 71,143 report sample, 1,759 schools, date, secondary-source note, and source link. Then selected 2019 and used LIVE's published answer key to verify the same five-boundary flow, the 94,675 / 1,869 sample values, average 9.43, SD 4.46, report date, and year-specific repost label. Reset all test marks; no diagnostic was saved. Node REPL assertions verified 2018/2019/2022 values, report samples, dates, and absent thresholds. `git diff --check` passed; committed locally as `4ff5a2cd`.

Evidence and source scope: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. Next: continue web search by contest year and form; keep score-distribution report rows, grade-specific samples, and award cutoffs in distinct categories. Local only; no push, deployment, or Drive sync.

### 2026-11-04 AMC 8 2010 문항 응답 통계 검색·진단 연결

웹에서 AMC Study의 2010 AMC 8 난도표 게시물을 확인했다. 표가 MAA 공개 자료라고 명시하고 153,211명 응답의 A–E 선택·공란·판독불가·정답률을 제시한다. Apple Vision OCR 후 원본 이미지와 대조하고 LIVE 공개 정답 키의 25개 답을 교차 검증했다. `amc8-2010-item-response-percent.csv`와 `amc8-item-response-reference.js`를 추가했으며, 2010 AMC 8에서만 복습 목록의 오답/미응답 옆에 해당 집단 정답률과 학생이 입력한 오답 선택지의 집단 비율 또는 최다 오답을 표시한다. 표의 빨간 예측 표시와 사교육 기관의 적중 주장 데이터는 가져오지 않았다. 출처는 MAA 원본이 아닌 제3자 재게시이며, 전체 응시자 문항 통계이지 학년별 비교·현재 규준·학생 등급이 아니다. 연구 근거와 제한: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. 검수: 번들 Node REPL에서 25개 CSV/lookup 행 일치, 응답 비율 합계(반올림 오차 ±0.12% 이내), 2010 외 연도·26번 경계 거부, Q3의 오답 B 20.97% 및 정답률 64.41%를 확인했다. 로컬 브라우저에서 실제 Q3 답 B·오답 처리 후 결과 화면에 집계와 원본 풀이 링크가 함께 뜨는 것을 확인했고, 테스트 입력은 새로고침해 지웠다. `git diff --check` 통과. 전체 Playwright suite는 이 작업에서 실행하지 않았다. Local only; no push, deployment, or Drive sync.

### 2026-11-04 한국 AMC 8 학년 평균 결과 화면 연결

- 앞선 웹 검색의 [2009 한국 AMC 8 결과](https://www.amcstudy.net/43), [2011 한국 AMC 8 결과](https://www.amcstudy.net/79) 표를 연도별로 재확인했다. Grade 5–8의 평균·응시 인원은 해당 페이지가 보고한 한국 응시집단으로만 보존한다. MAA 2009 연례 보고서의 국제 범위가 혼합된 보고학교 집계와 섞지 않는다.
- `competition/amc8-korea-grade-mean-reference.js`를 추가하고 원본 시험 결과에 같은 연도·학년 한국 평균과 점수 차이를 표시한다. 2009/2011 외 연도와 Grade 4 이하는 매칭하지 않는다. 전체 741/899명과 학년표 737/894명의 차이 4/5명은 화면에 명시한다. 비교는 과거 집단 평균이며 능력 등급이나 현재 규준이 아니다.
- `competition-paper-review.html/js`에서 출처 링크 및 패널을 연결했다. 브라우저에서 2011 AMC 8 Grade 7 Q1의 답 E를 넣고 공개 정답표와 대조한 뒤 결과 화면에서 한국 Grade 7 평균 13.92, 표본 315, 입력 점수와 차이, 미기재 5명과 출처 링크를 확인했다. 이후 페이지를 새로고침해 테스트 답을 초기화했으며 복습 요약을 저장하지 않았다.
- 추가 웹 검색은 MAA 2009 25주년 보고서 사본의 Table 2가 2003–2009 기록 학년군 평균표임을 재확인했다. 이는 기존 `amc8-grade-means-2001-2009.csv`에 이미 반영된 별도 MAA 보고학교 집계이고, 첫 그룹은 4–5학년 묶음이다. 2009 결과표는 분포 인원이 연례 보고서와 교차 확인되지만 한국 결과는 별도 코호트다. 이 조사로 신규 전국 행을 추가하지 않았다.
- `git diff --check` 및 결과 UI의 실제 답안 대조·렌더 검수 완료. `raw_youtube.txt`는 사용자 파일로 보존한다. 로컬만 수정; push/배포/Drive 동기화 없음.

# Current handoff — 2026-11-04

### 2026-11-04 web-recovered 2009 AMC 8 global grade score distribution

Web search located a full 2009 AMC 8 score-by-grade table transcribed from the MAA result report in a contemporaneous forum thread. Added all 104 score×grade-group cells (0–25 for grades 4–5, 6, 7, 8) to `boarding-school-math/competition/historical-amc-grade/amc8-2009-global-grade-score-counts.csv`. The MAA annual-report sample counts and averages independently reconcile for every group: 3,874/9.45, 20,688/9.17, 50,218/10.08, 73,220/10.82. The source's first `5th Grade` heading is labeled 4–5 in the product because its count matches the MAA annual report's grouped 4–5 row; it is never split into invented Grade 4 and Grade 5 values.

The original-paper review now has a distinct 2009 MAA all-reporting-schools reference panel, separate from the Korea-cohort panels. It shows the fraction of that recorded-grade group with strictly lower scores, derived from the score counts; it is not presented as an official percentile, present-day norm, or ability level. It only returns for grades 4–8 and the 2009 AMC 8. Sources, scope, and transcriptions are recorded in `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.

Validation: all 104 counts sum to the published grade totals and all four weighted means reproduce the annual report; Grade 7 score 21 returns 49,598/50,218 (98.77% strictly lower). Grade 3 and unsupported years return no result. The focused Node test command could not launch because shell `node` is absent; the reference module and CSV checks were run in the bundled Node REPL. The current localhost review screen was opened and inspected; the initial screen correctly shows the actual 2009 paper PDF, answer key, and solutions links. Full answer-entry/result panel browser QA remains to be repeated after rendering a completed review. Local only; no push, deployment, or Drive sync.

### 2026-11-04 AMC 8 historical-statistics web search follow-up

Searched for the missing 2010–2011 AMC 8 grade statistics and cross-checked the actual 2010 MAA AMC 8 paper PDF (25 items, 40 minutes, no calculator). Recovered the old MAA 2011 stats-page and Grade and Gender Average PDF paths; the archived score page is described by a contemporaneous secondary citation as an early sample (~1,300 schools, ~84,000 participants), and the current MAA host returns 403. The old PDF body / full grade-by-grade score table could not be retrieved and verified in this pass. The complete Korea-only 2011 grade mean table (899 students; 5 unrepresented in listed grade groups) was confirmed at `amcstudy.net/79`; it was already staged as a separate Korea cohort. No Korea or school-level table was substituted for a national norm. Likewise, partial 2010 grade-by-score rows were not extrapolated. Evidence, source links, and boundaries are recorded in `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. No statistical coverage row was promoted; 2010/2011 AMC 8 still need a retrievable, complete source table. Local only; no push, deployment, or Drive sync.

### 2026-11-04 retrieved 2010 AIME grade score distributions

Web search recovered the MAA-authored 2010 AMC 10/12 annual summary copy. Table XIII gives 0–15 score counts by grade for AIME I and II. Added a separate exact-grade lookup for Grade 8–13, checked every grade-column total against the report participant totals (3,618 for I; 2,904 for II), and connected a same-year/form/grade historic comparison to completed AIME paper review. The displayed derived value is only the share with a strictly lower score; ties are shown separately and it is not labeled a reported percentile, present-day norm, ability rank, or qualification. Grouped `≤7` is not split into invented exact grades. Source and boundaries: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. Unit checks pass 3/3; the full contest review browser suite passes 31/31. Coverage manifest retains 266 paper rows. `git diff --check` passes. The report copy is hosted at Scribd, not verified on a primary MAA host. Local only; no push, deployment, or Drive sync.

### 2026-11-04 AMC original-paper result-to-explanation link

The year/form catalog continues to point to the MAA-authorized LIVE archive for printable original papers, answer keys, and professional solutions. A reviewed AMC 8 2024 paper page exposes question-level concepts, hints, and written/video solutions. The review form already linked each numbered response to its source question; the result's wrong/blank list now repeats a direct source link for each missed question, so the learner can move from diagnosis to the original explanation without searching for the number again. It preserves the year/form/question route and then retains the GFIELD-authored similar-practice action. No original prompt or solution is stored locally.

Web-search audit for grade comparison: MAA-authored summary copies already staged contain national/combined cohort grade means for AMC 8 2001–2009 and AMC 10/12 2007–2011. Search results for 2013–2015 AMC 8 grade means surfaced individual school/Math Circle reports, including records with student names; those are not national grade norms and were not imported. The national AMC 8 grade-mean gap after 2009 remains open. Keep exact-year competition score references, grade means, Korean participant cohorts, and individual school samples separate. Sources reviewed: [LIVE AMC 8 2024](https://live.poshenloh.com/past-contests/amc8/2024), [MAA AMC 8 2009 annual report copy](https://pdfcoffee.com/maa-amc-8-25-annual-pdf-free.html), [2015 AMC 8 school report example](https://asiamathsalliance.com/2015/amc8/03057F.pdf), [Bard Math Circle 2014 result](https://www.bardmathcircle.org/p/2014-amc-8).

Verification: the targeted Chromium test `yearly AMC originals expose print, answer entry, and local self-marking` passes 1/1 and now asserts the missed Q1 result links to the matching 2023 AMC 8 original explanation route. `git diff --check` passes. No student answer is saved with these links. Local only; no push, deployment, or Drive sync.

### 2026-11-04 web-researched AMC year-by-year original-source catalog

The LIVE by Po-Shen Loh archive was searched and reconciled against the app's route builder. Added `boarding-school-math/competition/amc-original-source-catalog.csv` with 266 individual contest routes and companion URLs for each original exam PDF, answer page, and solutions page: AMC 8 41, AMC 10 52, AMC 12 102, and AIME 71. The matching scope, route exceptions, product flow, and citations are in `boarding-school-math/docs/AMC_YEARLY_SOURCE_CATALOG.md`.

The contest review page now has separate year/form-specific links for printable source paper, answer key, professional solutions, and the online contest page. Each numbered item still opens that year's source explanation/concept page; the result can pass marked wrong/unanswered items into a GFIELD-authored practice route. Copy now says “public answer key/solutions” rather than mislabeling LIVE's curated professional solutions as MAA-authored. No contest question, answer key, or worked solution is copied into GFIELD.

Verification: parsed the current LIVE index and matched all 266 contest route IDs exactly to the CSV. The route model was checked in the Node REPL for all four archive totals, 266 total sessions, companion URLs, invalid forms, and representative paper URLs. The existing localhost G·MAP review page opened in the browser and displayed the 2025 AMC 10 A-specific print/answer/solutions/online actions and numbered explanations. Six representative PDF/answer/solution endpoint sets across AMC 8, AMC 10, AMC 12/AHSME, and AIME returned HTTP 200. `git -c core.whitespace=cr-at-eol diff --check` passed. The automated Playwright suite could not be launched from the shell because its `node` executable is unavailable there; no full test suite is claimed. Existing untracked `raw_youtube.txt` is preserved. Local only; no push, deployment, or Drive sync.

Next: investigate recoverable MAA legacy grade-report bodies, year/form by year/form. Keep the report-type inventory separate for grade means/counts, per-score grade percentiles, and all-participant thresholds; do not convert older means into grade ranks.

### 2026-11-04 historical AMC grade data retrieved from web sources

Corrected the prior blanket wording about historical grade comparisons. MAA-authored annual reports contain actual grade-specific results: the 2008 and 2009 AMC 8 summaries give participant counts and mean scores for recorded Grades 4–5, 6, 7, and 8 across contest years 2001–2009; the 2010 AMC 10/12 summary gives 2007–2010 AMC 10 A/B and 2010 AMC 12 A/B grade-specific mean/counts, plus AIME I/II grade score distributions. MAA's archived legacy statistics page defines a per-score grade report with grade counts and percentile ranks. Contemporary Korean result reproductions now supply one complete 2011 AMC 8 South Korea score-by-grade percentile table and 2009 score-by-grade counts. 2011 counts reconcile (72/252/315/255; five additional participants had unknown grade); 2009 counts reconcile to 737 grade-recorded of 741 total. Both are secondary transcriptions; do not expose in student-facing comparisons until primary MAA source and calculation method are confirmed. The interactive legacy report bodies remain unrecovered for a complete year/form inventory. Full tables and provenance are in `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md` and `boarding-school-math/competition/historical-amc-grade/`.

The exact year/form original-paper inventory is complete for the public LIVE index. Historic score-statistics inventory remains separate: record each source as `grade mean/count`, `grade score distribution/percentile`, or `all-participant distribution`; do not derive or display student grade bands from AMC 8 annual means. For same-grade AMC percentile comparisons, first recover each complete legacy per-contest grade report and confirm its scope/denominator. Original AMC problem material remains linked to the LIVE archive; do not copy its questions/solutions into GFIELD.

Repository: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`. The map-stop readability and G·MAP palette updates are committed locally. No push, deployment, or Drive synchronization has occurred.

### 2026-11-03 Grade 9 annual resource-route verification

Commit `296bb8a56` adds Grade 9 links for GFIELD Algebra 2, Geometry, AMC 10, SAT foundation review, College Board SAT practice, and GFIELD Precalculus. The existing annual-plan note keeps the route school-dependent and asks families to match each resource to the learner's current course and prerequisites. AMC 10 and SAT return paths preserve Grade 9. The initial broader browser run caught a stale assertion that Grade 9 must have no links; it now asserts the actual route list and school-course note instead.

Verification: the Grade 3–12 roadmap/model, roadmap browser, SAT foundation, and workbook browser suites pass 109/109 on bundled Mac Node, Playwright, and Chrome. Direct local Chrome renders at 1440px and 390px show the four annual stages, all seven linked resources, the school-course caveat, no horizontal overflow, and no page errors. Screenshots are in `/tmp/gfield-grade9-desktop.png` and `/tmp/gfield-grade9-mobile.png`. The shared renderer presents mathematical fractions as stacked numerator, bar, and denominator; slash notation remains for rates and units. No private candidate content was opened. Local only; no push, deployment, or Drive sync.

Follow-up: from the 390px Grade 9 AMC 10 practice view, clicking the visible in-content “별도 복습 경로” opens manual paper review with Grade 9 and AMC 10 selected. The Grade 9 back-to-roadmap route is preserved. The browser assertion also documents why this uses the in-content link: the mobile header hides the desktop review link.

Follow-up: the Grade 9 growth-map stages now link the same original AMC 10/SAT resources as its annual plan, plus the current official MAA/College Board references. The final “next course” stage opens GFIELD Precalculus with a prerequisite check. Model/browser assertions and direct Chrome renders at 1440px/390px confirm all links, the school-course caveat, no page overflow, and no browser errors. The mobile view wraps every link inside the stage card.

### 2026-11-03 Grade 7 `7.NS.A` public contract regression

Revalidated only the public diagnostic/workbook contracts after the roadmap updates; private candidate content was excluded. The diagnostic remains answer-free, locked, non-placement, and dependent on four bound teacher reviews before a score projection. The public student workbook continues to provide its separate 36-item practice plus eight-item recheck.

Verification: nine public Node test files pass 65/65, covering the shared diagnostic engine, immutable release references and gates, granular focus analysis, report projections, teacher-review readiness, the Grade 7 workbook's exact rational/decimal checks, and the learning-delivery boundary. No private item file or student record was opened. Local only; no push, deployment, or Drive sync.

The Grade 7 learner plan and public course path also pass 22/22 focused browser/model checks. The student action opens the released `7.NS.A` workbook; the teacher action opens its separate teacher edition; the plan does not fabricate a learner score, weakness, or diagnosis while the private screener remains unreleased. The Pre-Algebra concept flow retains the six requested Unit 1 ideas in curriculum language and uses the shared stacked-fraction renderer.

### 2026-11-03 public contest review and analysis regression

Verification: six focused contest-profile, original-practice, paper-review browser/model, and AMC score-history suites pass 52/52. The Grade 9 AMC 10 path returns to the selected grade; manual paper review separates item/domain evidence, requires enough classified responses before comparing areas, and keeps reported score references distinct from official qualification. The original GFIELD practice remains explicitly non-diagnostic. Local only; no contest question bank or answer key was added or copied.

### 2026-11-03 GFIELD SAT Math foundation review for Grades 6–10

Added `boarding-school-math/sat-foundation-practice.html` with twenty original questions sampling all four College Board SAT Math domains: Algebra, Advanced Math, Problem-Solving and Data Analysis, and Geometry and Trigonometry. The set includes unit rates/proportions, percentages, linear and nonlinear relationships, measures of center, probability, sample claims, angles, area, circles, and volume. Each question includes five choices, a hint, worked reasoning, and a transfer question; the four Advanced Math questions are marked as optional extension. Grade 6 and Grade 7 annual SAT stages link this bridge before official practice. Grades 8–10 also link it as foundation review, preserve the selected grade on return, and continue to College Board practice. Grade 9 annual links label Algebra 2, Geometry, Precalculus, AMC 10, and SAT material as optional references matched to an inferred plan and school prerequisites; the original AMC 10 and SAT review routes retain Grade 9 when returning. Grade 10 AIME practice and MAA eligibility references sit in the 4–6 month AIME stage; the 7–9 month SAT stage links GFIELD review, Precalculus, Khan Academy, Bluebook, and the Student Question Bank. Domain filters, answer retries, and reset work without storing learner records. This samples selected skills only; it is not an official SAT form, complete course, diagnosis, score, readiness, or placement decision. No official questions were copied. References: College Board [content domains](https://satsuite.collegeboard.org/practice/content-domains), [SAT Math overview](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview), and [Student Question Bank](https://satsuite.collegeboard.org/practice/student-question-bank/math).

Design note: `boarding-school-math/docs/SAT_FOUNDATION_PRACTICE_DESIGN.md` records the learner need, observable outcomes, intended platform, scope, boundaries, and evaluation plan. The shared fraction renderer shows numerator/fraction-bar/denominator forms in prompts, choices, hints, and solutions. A mobile title wrap found in the first screenshot was corrected; 1440px and 390px captures show all questions, no horizontal overflow, and no browser errors.

Verification: bank answer/scope contract, Grade 6/7 route, fractions, interaction, and roadmap link tests pass. The full relevant Grade 3–12 roadmap/model + browser suite and SAT bridge suite passes 59/59 using bundled Mac Node, Playwright, and Chrome. `git -c core.whitespace=cr-at-eol diff --check` is used for the CRLF `package.json`. No private item or learner data was opened. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Grade 7 contest branch follows the selected program

Replaced the fixed AMC 8 optional card with a program-aware card. Grade 7 selection now routes Math Kangaroo to its official Grade 7–8 practice PDFs, AMC 8 to the existing GFIELD 10-item practice, AMC 10 to the original GFIELD 12-item topic practice, and SASMO to its materials page. Changing the competition selector updates the card immediately. Each destination is labeled as official source material or GFIELD-authored practice, without treating it as a score diagnosis or level placement. The shared math renderer on the roadmap and workbooks continues to show numeric fractions as a stacked numerator, fraction bar, and denominator; `/` remains for unit rates and program labels such as AMC 10/12.

Verification: bundled Mac Node syntax checks pass. The Grade 7–12 roadmap browser suite passes 44/44, including the Grade 7 program-switch behavior and existing stacked-fraction rendering; the grade roadmap model passes 12/12. A follow-up test passes for a direct `?grade=7&program=kangaroo` visit, and local Chrome screenshots of the new card at 1440px and 390px show the correct official Grade 7–8 URL and no document overflow. The `git diff --check` for the first commit passed; follow-up test/doc edits remain local. No private candidate material opened, no push, deployment, Drive sync, or external API call.

### 2026-11-03 roadmap fraction typography

Connected the roadmap’s remaining learner-facing lesson, annual-plan, course-comparison, and algebra example text to the shared math-text renderer. Numeric fractions now use a stacked numerator and denominator with a horizontal rule instead of slash notation wherever those strings are rendered. A live local Chrome check of the Grade 7 roadmap’s Algebra 1 content found two stacked fractions (`8/3` and `14/3`) and no remaining numeric slash-fraction text in that section. A separate renderer spot check confirmed `1/2` and `3/4` render as inline grids while unit rates (`km/h`, `달러/회`) and `AMC 10/12` remain unchanged. No browser errors. Local only; no push, deployment, or Drive sync.

### 2026-11-03 roadmap and Pre-Algebra regression follow-up

Updated the roadmap browser assertions to match the current four-unit Pre-Algebra route: 14 student/teacher workbook links, 27 lessons and practice pages, and 27 teacher answer pages. The A4 check now restores screen media before changing the edition selector, because that control is correctly hidden in print media. This is test maintenance only; curriculum and item data did not change.

Verification: the selected grade-roadmap model/browser, Pre-Algebra course/pathway, and teacher-paper suites pass 75/75 using bundled Mac Node, Playwright, and Chrome. The browser coverage includes cross-grade comparisons, MAP norm-matched percentile rules, same-date/same-paper contest comparisons, Math Kangaroo's grade-band restriction, Grade 7 checkpoint/workbook routes, mobile widths, stacked fractions, A4 page fit, and separate teacher answers. `git diff --check` passes. Local only; no private candidate content opened, no push, deployment, or Drive sync.

### 2026-11-03 Grade 7 learning plan opens its current GFIELD workbook

The Grade 7 student's primary action now opens the released GFIELD 7.NS.A student workbook directly; the teacher view opens its teacher guide. The plan and notice say the personal diagnostic and result-based level comparison are under review; the selected study topic is explicitly learner-chosen and does not imply a weakness or grade level. Corrected the Korean topic sentence so labels ending in “빼기” do not receive the wrong subject particle. The shared workbook display was rechecked in Chrome: numeric fractions appear stacked, with zero slash-form fractions in student content.

Verification: the full learning-plan browser suite passes 10/10 using bundled Node, Playwright, and installed Chrome; student and teacher CTA destinations are asserted separately. A fresh live 1280px render shows the direct student-workbook link, review-status copy, corrected selected-topic sentence, and no horizontal overflow. Existing diagnostic and level comparison remain gated. Local only; no private candidate content opened, no push, deployment, or Drive sync.

### 2026-11-03 GFIELD Pre-Algebra Unit 3 · rational-number operations

Extended the original GFIELD Pre-Algebra workbook to three units: 20 lessons and 40 practice prompts. The new Grade 7 `7.NS.A.1–3` unit covers additive inverses and number-line models; rational addition, subtraction, multiplication, and division (including the zero-divisor restriction); terminating/repeating decimal representations; and signed-rational word problems. The public route links to the original student workbook and separate teacher solutions. Course counts, scope, route, README, and browser/contract expectations now match. It remains instructional material, not a diagnostic, mastery claim, or grade placement.

During answer review, corrected a subtraction practice key: the distance from −3 to −8 is 5, not 8. Added a regression assertion for the corrected key. The focused Node REPL contract run passes 8/8 across the Pre-Algebra course, course pathway, and shared fraction renderer. Local Chrome shows the 20 lesson and 20 practice pages in student edition, 20 answer pages in teacher edition, and zero overflowing A4 page cards. Student pages show stacked numerator/fraction-bar/denominator forms, no slash-form numeric fractions, and zero visible numeric-fraction matches in text pages. A student A4 screenshot was reviewed; a physical PDF export was not generated. No push, deployment, Drive sync, or external transmission.

### 2026-11-03 GFIELD Pre-Algebra Unit 4 · ratios and proportional relationships

Added seven lessons and fourteen practice prompts for Grade 7 `7.RP.A.1–3`: ratio meaning and order, equivalent ratios, unit rates, unit conversions, proportional tables/equations/graphs, percent applications, and nonproportional models. The unit is linked from the Pre-Algebra route alongside the existing reviewed 7.RP.A unit workbook. Course comparison, public resource counts, workbook selectors, and cache versions now report four authored units, 27 lessons, and 54 practice prompts. Updated the shared fraction boundary so a numeric fraction may begin next to Korean text correctly while a Korean-labeled unit rate such as `2.50달러/병` remains plain text; numeric fractions stay stacked. Regression test checks `km/h`, `AMC 10/12`, `2.50달러/병`, and `300원/개` preservation alongside real stacked fractions.

Focused Node REPL contract run passes 9/9. Local Chrome confirms the full student workbook shows 27 lesson and 27 practice pages, the teacher edition shows 27 answer pages, all page cards fit their A4 bounds, and neither edition leaves slash-form numeric fractions. The ratio unit's teacher pages retain horizontal unit-rate text. No physical PDF was generated. Changes remain local; no push, deployment, Drive sync, or external transmission.

### 2026-11-03 GFIELD Pre-Algebra Unit 2 · equations and inequalities

Extended the original Pre-Algebra workbook from one to two authored units: 12 lessons and 24 practice prompts. Unit 2 sequences substitution to check equation/inequality solutions, one-step addition and multiplication equations in the nonnegative-rational Grade 6 scope, contextual equations, inequality constraints on number lines, and explicitly labeled Grade 7 multi-step equation/inequality connections. References are CCSS 6.EE.B.5–8 and 7.EE.B.4. Updated the route, course comparison counts, workbook counts, tests, cache versions, and README. The path now reports two GFIELD units/12 lessons; it still states that the course is not complete and does not diagnose or place a learner.

Checked examples and answer keys manually; corrected a contradictory practice answer before verification. The Node REPL test runner passes the Pre-Algebra contract (3), course-pathway contract (3), and shared fraction-renderer contract (1): 7/7. A live local browser check now shows both units and 12 lesson/12 exercise pages in student mode and 12 answer pages in teacher mode. The student view has 12 stacked fractions and no slash-form numeric fractions; the teacher view has 17 stacked fractions and no slash-form numeric fractions, including the sentence-final `p=11/3.` case. Computed styles show inline-grid numerator/denominator and a visible 1px fraction bar. Actual PDF export was not generated; the pages use the existing A4 print renderer. No release, push, deployment, Drive sync, or external transmission.

### 2026-11-03 GFIELD Pre-Algebra Unit 1 and stacked fractions

Added `boarding-school-math/prealgebra-workbook.html` with an original GFIELD Unit 1: six lessons and twelve practice prompts covering variable expressions and values, exponents/order of operations, translating verbal relationships, operation properties, distribution, and combining like terms. Objectives and terminology follow the Common Core 6.EE scope; the course record links 6.EE and 7.EE references. The student route now includes the new unit and a separate teacher answer/solution route. The course comparison teacher link also opens the GFIELD workbook. Pre-Algebra remains a partial course prototype, not a diagnostic or placement result.

The workbook uses the existing A4 renderer and shared math formatting. Fractions such as 3/2, 9/4, and (s+12)/2 show a stacked numerator, horizontal bar, and denominator in both screen and print stylesheet structure; units, ratios, and counts are not reformatted as fractions. The request-specific six-step pathway uses curriculum terms such as “변수식으로 나타내고 식의 값 구하기,” “연산 성질,” and “동류항을 결합해 식을 정리하기.”

Verification: the local Chrome student view shows the fractions stacked in the worked square-area example, and accessibility output exposes them as Korean fraction readings; teacher mode also exposes stacked forms in answers. The course object reports 1 unit, 6 lessons, and 12 practice prompts in the available Node REPL. Course contract and browser regression tests were added, but the shell test runner was unavailable in this session; no suite pass is claimed. The Pre-Algebra route AX review confirms both student and teacher links, the six ordered concept labels, and current resource counts. `git diff --check` passes. Changes are local only; no push, deployment, Drive sync, or external API call.

### 2026-11-03 course comparison cards and fraction display check

The learner-selected previous/current/next course comparison now links each card directly to its GFIELD material. Algebra 1 availability matches the authored course: five units, 32 lessons, and 64 practice prompts. Grade 7 no longer shows the stale “first lesson available / next units in progress” status. This remains a learner-selected course path; the grade does not infer the course or placement.

Checked the requested fraction presentation against the rendered materials: workbook math uses stacked numerator/bar/denominator output, and the Grade 7 AMC 10 practice browser check confirms stacked fractions. Slash notation is retained for units and rates. The course pathway and roadmap browser suites pass 44/44, including course links and mobile layout. A separate broader workbook run was not clean: the checkout's Playwright default headless browser binary is missing, so no claim is made for those extra tests. `git diff --check` passes. Changes remain local; no push, deployment, Drive sync, or API call.

The contest grade-comparison copy now names its actual match key: the selected contest plus the learner-entered date and paper memo. It explicitly says that matching text does not verify the underlying paper or difficulty, and does not yield a grade, growth, or skill-level judgment. This is especially relevant when a saved label happens to match across two records. Focused AMC 8 and Math Kangaroo comparison browser checks pass 2/2; underlying comparison behavior and paper-band guard remain unchanged.

Replaced the generic Pre-Algebra card destination with a dedicated GFIELD study route. It sequences four strands—rational-number operations, ratios/proportions, expressions/relationships, and geometry/data—and links exactly ten public Grade 6 concept lessons, six reviewed Grade 6 workbooks, and two reviewed Grade 7 bridge workbooks. Four unreviewed Grade 6 workbook drafts are excluded. The Grade 7 items link to their released workbooks, not the Grade 6 concept lesson page. The route ends with a school-dependent link to the original GFIELD Algebra 1 workbook; it is a curated public-material path, not a complete placement course or diagnostic.

Course metadata now reports the 10 concept lessons and eight reviewed workbooks and links the student comparison card to the new path. Contract tests pass 3/3; focused course-pathway/Pre-Algebra browser tests pass 2/2 and check all ten concept cluster IDs, all eight workbook IDs, successful local resource responses, Algebra 1 bridge, and 390/1280px no-overflow. Manual Chrome screenshots were reviewed at both widths; initial header collapse was corrected before final screenshots. `git diff --check` passes. Changes remain local; no push, deployment, Drive sync, or API call.

### 2026-11-03 Precalculus polar-coordinate enrichment and fraction display

Added a GFIELD-authored optional lesson that converts polar coordinates to Cartesian coordinates and back, with a worked example and two practice prompts. It is explicitly labeled 선택 심화 because school sequencing varies; the course summary and A4 workbook metadata now report five units, 16 lessons, and 32 practice prompts. Fractions in the new example and practice are rendered with a visible numerator, horizontal bar, and denominator in both student and teacher workbook views; the displayed math does not leave slash-form fractions. The current AMC 10 practice route was also checked and already renders its simple numeric fractions as stacked fractions.

Verification: Precalculus workbook browser check confirms the new lesson/practice pages, stacked `3π/2` and `π/3`, zero visible slash-form fractions in the polar practice page, teacher answer pages, and responsive 320/390/1280px widths. The complete focused course-pathway/Precalculus/roadmap browser suite passes 45/45. `git diff --check` passes. Local only; no push, deployment, Drive sync, or API call.

### 2026-11-03 original Algebra 2 course + fraction notation

Added the GFIELD-authored Algebra 2 workbook at `boarding-school-math/algebra2-workbook.html`, reusing the existing student/teacher A4 workbook renderer. It contains five units, 18 lessons, and 36 original practice prompts with examples, explanations, answers, and feedback. Its scope is polynomial structure, quadratics, rational expressions/functions, exponential/logarithmic models, and sequences. Complex numbers and matrices are marked as optional extensions; it does not replace a school's Geometry course or establish a Grade 8/9 placement. Grade 8 optional enrichment and the inferred Grade 9 bridge now link to this local GFIELD workbook; external AoPS/FlippedMath Algebra 2 links were removed from those stages. Course metadata and resource counts now match the authored material.

The shared fraction renderer now displays numeric fractions and parenthesized algebraic fractions—including one level of nested factors—with a horizontal bar and an accessible Korean reading label. Non-mathematical unit notation such as `km/h` remains unchanged. The same renderer version is loaded by the roadmap, Algebra 1/2 workbooks, and teacher paper builder.

Verification: directly rendered the Algebra 2 workbook in the local browser at 320px, 390px, and 1280px with no horizontal overflow or page errors; confirmed 5 unit pages, 18 lesson pages, 18 practice pages, and 42 A4 page cards. The student edition contains no answer pages; the teacher edition contains 18 answer pages. Numeric and nested algebraic fractions show horizontal bars (including `75/8` and `(2x+2)/(x(x+2))`), while `km/h` remains slash notation. The Grade 8 route links to `./algebra2-workbook.html` in the same tab. Course data counts and representative worked answers were checked in the Node REPL. The repository test runner could not be invoked from this shell because `node` is not on PATH; targeted browser checks were performed manually, not claimed as a suite run. `git diff --check` is recorded after final edits. Changes remain local; no push, deployment, Drive sync, or API call.

Next: continue source-matched review of grade-to-grade course comparisons and contest-diagnostic evidence. The AIME manual-review path is now included, with same-date/same-paper comparison and no score or eligibility claims. Keep school course choice separate from inferred grade examples; do not convert contest results into placement claims. Grade 7 private diagnostic and contest candidates remain behind independent review, pilot, and release gates.

### 2026-11-03 original Geometry course

Added `boarding-school-math/geometry-workbook.html` and a GFIELD-authored course map with five units, 16 lessons, and 32 practice prompts. The sequence links coordinate transformations with congruence, construction and proof; similarity with right-triangle reasoning and trigonometric ratios; circle relationships; coordinate geometry; then measurement and modeling. Official Common Core Geometry codes are used to scope units; lesson text, examples, solutions, prompts, and feedback are original. The Grade 8 school-course check and Grade 9 inferred bridge now point to the internal Geometry workbook. Grade 8 annual resources no longer send learners to AoPS Geometry or Geometry Revisited; AMC guidance remains separate. The workbook reuses the existing student/teacher A4 renderer and displays fractions with the shared horizontal-bar notation.

Verification in the local browser: confirmed the student workbook renders 5 units, 16 lessons, and 16 practice pages. Numeric, Greek-letter, parenthesized, and Korean-labeled fractions render as numerator/denominator elements with a horizontal rule; common unit rates such as `km/h` remain inline. The current page exposed the revised HSG-CO standards list and no visible load failure. Earlier CUA inspection confirmed teacher mode exposes 16 answer pages. Grade 8 and Grade 9 route links resolve to `./geometry-workbook.html`; Grade 9 remains labeled as school-course confirmation, not placement. Responsive checks at 320/390/1280px and the new symbolic-fraction assertions are encoded in browser tests but were not executed in this environment. The shell has no Node binary, and the available Node REPL cannot import the installed Playwright bundle; the course-data contract test is also pending. No JavaScript console-error or horizontal-overflow claim is made. This section records local verification only. No push, deployment, Drive sync, or external API call.

Next: keep the high-school curriculum comparison aligned with each GFIELD workbook's actual scope and official standards. The earlier Precalculus external-link replacement is complete; Grade 9 remains an inferred bridge, and no grade label should be treated as course placement.

### 2026-11-03 G·MAP illustration palette update

Reworked the roadmap's wide map illustration to align with the GFIELD brand: deep plum `#482378`, violet `#7545D9`, lilac `#C7A5FF`, pale lavender `#EDE4FB`, and warm ivory `#FFF9F2`. Preserved the four floating-island learning sequence and winding route, reduced cyan/green, and left interface text/markers out of the artwork. The new optimized asset is `boarding-school-math/assets/roadmap/mathematics-learning-world-gmap-v2.webp` (1983×793, about 148 KB); the prior image remains untouched. The page and mobile layout now load v2 with updated cache keys. Generated with the built-in image tool from the existing local map image; prompt summary: recolor/refine the wide four-island G·MAP route into the stated GFIELD palette, keep the route composition and marker space, and omit text, logo, interface, people, and markers.

Verification after the asset/CSS update: roadmap model and browser suites pass 46/46. Fresh local renders at 1440×960 and 390×844 show the v2 asset returning HTTP 200 at both widths (151,418 bytes); mobile document width remains 390/390. Desktop prompt and route markers remain legible, and the phone layout keeps the map above the vertical stage list. No learner data or assessment items were used. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Grade 7 NS.A wording review preparation

Visually revisited the existing answer-free revision-11 mobile/A4 renders. The repeating-decimal open-response prompt remains dense, so a private review memo now offers two Korean/English/Simplified-Chinese alternatives: A keeps six labeled response fields; B asks for the same key evidence without a semicolon/six-field format. By character count, A is 40% shorter in Korean, 43% in English, and 29% in Chinese; B is 64%, 64%, and 59% shorter. These are length comparisons only, not readability or validity results. Reran the existing local calculation/contract check against revision 11: 18/18 calculation slots, three diagram mappings, 18 immutable plan slots, and the 14/4 automatic/teacher split passed. Public Grade 7 NS.A workbook, diagnostic-engine, release, scoring, report, and authoring contract tests now pass 88/88; these test public code and release boundaries, not private item validity. The candidate JSON remains unchanged at SHA-256 `476dc1c201a0ac07c6d6888db986ec7c1892604885c40d59d421fe7a7420e732`. This is a reproducible local check, not a new independent human review or a validity study. The memo distinguishes candidate-specific evidence from the narrower official `7.NS.A.2d` expectation and flags learner burden for independent review. Independent math and language review is still required before candidate revision or rerender. A read-only Claude Max review of option A is awaiting user approval; no candidate text has been transmitted. The screener remains locked; nothing from the proposal was copied into the public repository.

Follow-up: reran the private copy-proposal browser check with bundled Node/Playwright and installed Chrome. All nine language/width combinations (Korean, English, Simplified Chinese × 320/390/1280px) passed overflow checks; the prototype made zero network requests and persisted no responses. This verifies the local proposal UI only and does not approve wording, math, translation, accessibility, or candidate revision.

## Public roadmap and comparison work

The Grade 3–12 G·MAP boarding-school roadmap now contains the branded route illustration, supplied Grades 6–8 and 10 annual-plan examples, a clearly labeled inferred Grade 9 bridge, curriculum examples for grade comparison, student-entered external assessment comparison, and manual same-paper contest review. Grade 6 and Grade 7 plans link their stage-matched references. These records do not become placement decisions or unsupported cross-grade mastery bands. Public AMC/Kangaroo review remains bounded to entered marks, matching contest/date/paper, official score-report values, and descriptive evidence.

Current local regression evidence: roadmap model/browser `46/46`; contest practice, competition-source/profile, diagnostic-engine, and public Grade 7 NS.A plan/authoring/analysis/report/scoring/release/workbook tests `80/80`; competition paper-review browser `18/18`. Total `144/144`. Chrome rendered Grades 6, 7, and inferred Grade 9 at 1280px and true 390px device widths; all had four annual-plan stages, expected link/no-link behavior, G·MAP art, and no horizontal overflow. Commits `0c476d08f` (Grade 6–7 resource links), `4f0f2e424` (installed Chrome test override), and `fa44b6179` (metadata-only QA search record) are local.

## Two distinct private candidate gates

**Grade 7 `7.NS.A` screener:** revision-11 current answer-free visual QA artifacts already exist for Korean, English, and Simplified Chinese at 320px, 390px, A4, and Letter; the recorded pack hash matches `476dc1c201a0ac07c6d6888db986ec7c1892604885c40d59d421fe7a7420e732`. Known QA notes include horizontal pan for the initial 320px number-line view, diagram typography/print-label alignment, and dense repeating-decimal wording. These current captures/PDFs do not satisfy independent math/language/rights/accessibility review, pilot, immutable item release, or release authorization. Do not ask the user for another screenshot set for this unchanged `7.NS.A` revision.

**Separate Grade 7 AMC 8 R6 candidate:** this is the 42-item contest workbench, not the 18-slot `7.NS.A` screener. Current workbench/order files are dated 2026-10-30; available desktop/390px/320px screenshots and A4 PDF are dated 2026-10-29 and stale. Drive metadata searches on 2026-11-03 found no current replacements. Its project QA rule prohibits alternate/indirect rendering routes. Current visual review needs owner-provided current screenshots/PDF or an explicitly supported browser route. Even after visual review, independent content/rights/accessibility review, pilot, report validation, and release approvals remain separate gates. Keep it locked.

Continue public product work that does not require the private candidate contents. If the user supplies current AMC R6 QA artifacts or a supported route, review those specific artifacts; do not conflate that request with `7.NS.A`. No Claude review is claimed: Claude Code CLI reported `Not logged in` in the last recorded attempt.

- **유아 2차 디자인 패스 + R0 배너** (9bfc0815) — 오답 소리·😅표정을 공용 shake()
  한 곳에 연결(유닛 id N-* 게이트 — young 밴드는 A-*에도 걸려 과적용 위험), 색 대비
  30화면 스캔 후 8건 토큰 보정, young 밴드 공통 UI 확대(.nm-back은 유닛 바 스코프),
  N-15 최초 완료 시 R0 추천 오버레이(1회성·잠금 없음, S.seenR0Banner).

### 2026-11-03 G·MAP route stop readability

Kept the existing G·MAP violet, lavender, and ivory map artwork. Put selectable stage cards in a cream band below the panorama and left only neutral numbered markers over the illustrated route. Selecting a marker moves focus to the matching card; all stages keep equal visual weight, and selection does not imply completion or learner position. On phones the taller panorama remains above the text-first vertical stage list; the compact Grade 7 prompt stays clear of the markers.

Claude Max Opus 5.5 gave a read-only critique from a generic description of the artwork and layout; no source code, screenshots, assessment content, or learner data were sent. The Code workspace's whole-repository trust prompt was declined, and Claude reviewed only the supplied non-confidential design summary. Its key recommendation—move cards off the illustration and use linked, neutral markers—was implemented.

Rendered and inspected the Grade 7 page at 1440px and 390px. Verification covers the full Grade 3–12 roadmap browser/model suites after the layout update, plus `node --check boarding-roadmap.js` and `git diff --check`. Local only; no push, deployment, or Drive sync.


## 2026-10-30 learner roadmap presentation follow-up

Used the signed-in Claude Code CLI with the Claude Max Opus subscription for a read-only review of the public roadmap UI source. This is Max-subscription use, not an Anthropic API-key call. No private assessment items or student records were provided. Claude identified that pathway selection, measured position, and next-route choice were visually separated; its suggestions were used to add a responsive SVG dotted learning path, a prominent “not yet assessed” status, and a next-concept preview/action beside the path. The selected node is explicitly a preview, not a measured level. The Grade 7 prompt now describes selecting a concept; the unmeasured status lives in the adjacent panel. Mobile navigation keeps all three links visible.

Verification on the bundled Mac Node runtime: grade roadmap data and browser suites passed 16/16; changed roadmap JS passed `node --check`; `git diff --check` passed. HTTP-rendered 390px and 1280px views were visually inspected, and a 320px capture confirmed the navigation links remain visible. No horizontal overflow at 320, 390, or 1280px. This UI work remains local; no push or deployment.

Assessment and contest evidence flows have now been reviewed, and the roadmap shows grade-matched user-entered course evidence. The contest link now names both item-level review and AMC cycle records. A grade comparison now places the matching learner-selected course route beside the selected comparison-grade plan. Next: connect reviewed diagnostic focus evidence when a release-approved version exists, keeping numeric bands distinct from official placement and contest qualification. Do not derive public levels from the locked Grade 7 screener or unvalidated AMC cross-paper comparisons.

## 2026-10-30 Grade 11–12 roadmap bridge

Extended the public boarding roadmap from Grades 3–10 to Grades 3–12. Grade 11 and Grade 12 are explicitly labeled inferred examples because no grade-specific source plan was supplied. Their stages and annual plans begin with the learner's actual transcript, school course catalog, and prerequisites; they do not assume all students follow Precalculus → Calculus or another fixed order. Optional SAT and contest practice remains separate from school-course evidence. The AMC selector correctly presents AMC 12, not AMC 10, for Grades 11–12; families still need to verify current age/grade eligibility with MAA.

The inferred high-school content is limited to Common Core's conceptual categories (number and quantity, algebra, functions, modeling, geometry, statistics and probability), which do not define one grade-by-grade course sequence. Sources checked: [Common Core high school math standards](https://www.thecorestandards.org/wp-content/uploads/Math_Standards.pdf) and [MAA AMC program and eligibility](https://maa.org/student-programs/amc/). The 2026–27 MAA enrollment guide specifies grade and age limits, so the UI links families to current official rules rather than inferring eligibility from grade alone.

Verification on the bundled Mac Node runtime: `boarding-grade-roadmap.test.cjs` passed 7/7 and `boarding-roadmap-browser.test.cjs` passed 15/15, including Grade 11–12 inference/source labels, AMC 12-only option, 390px no-overflow, Grade 10 vs. 12 plan comparison, and existing Grade 7 interactions. Both changed JavaScript files passed `node --check`; `git diff --check` passed. Claude Max Opus read-only review was attempted twice on the public source/diff but returned no response and was interrupted; no Claude review approval is claimed. All changes remain local.

## 2026-10-30 high-school course comparison follow-up

The assessment-entry course selector now includes school-dependent Calculus, Statistics, and Discrete Mathematics options. It records only the chosen current and target courses; no middle course is auto-inserted and no fixed course sequence is implied. The copy now makes that boundary explicit. Grade 6 domain values retain their 6.* cluster mapping for the existing verified-material route; other grades keep only the learner-entered broad domain label and value without a Grade 6 cluster ID. Local v2 record storage accepts the nullable cluster marker, and old records with no selected target fall back to their current course when rendered.

Verification: external evidence engine, assessment-entry browser, and local-record suites passed 30/30. Grade 12 Algebra 2→Statistics selection, optional Calculus/Statistics choices, endpoint-only route, Grade 6-only cluster IDs, local persistence, ISEE restoration, and existing MAP/domain behavior are covered. No external score norm, learner level band, or school placement is inferred. Claude Max review remains unavailable in this run: both read-only CLI attempts returned no response; no independent review is claimed. Local only.

### Level-comparison evidence audit

The Algebra 2 screen uses its own 40-item test and GFIELD-internal reporting rules: a total band after at least 15 graded items (70% core target, 88% advanced target), with separate domain indicators. These are not validated boarding-school or cross-grade cut scores and must not be copied as if they were common norms. The Grade 7 `7.NS.A` screener contract explicitly excludes score cutoffs, mastery/strength/weakness thresholds, automatic assignment, and public execution; two reserved observations per focus are a blueprint minimum, not mastery evidence. The contest paper-review engine suppresses domain rates below three attempted items and compares only domains with enough evidence within that paper; its AMC history groups raw scores by contest and does not infer growth or readiness across papers. The next learner-comparison design should therefore preserve source, grade, diagnostic/form version, and denominators; compare observed domain/focus evidence only when the underlying item set is comparable; and label thin evidence as insufficient. Numeric grade bands remain out until a grade-specific approved policy and pilot evidence exist.

## 2026-10-30 private R6 workbench source repair

The private R6 teacher workbench generator was updated and rebuilt locally. Source fixes cover native button-group semantics, focus visibility/clipping, disclosure markers, English language tags, mobile instruction copy, short-viewport scrolling, long-string wrapping, and print generation on `beforeprint` with clearer non-distribution marking and pagination rules. Inline JavaScript syntax check passed. The private manifest now correctly marks rendered browser and current A4 visual QA as pending; Oct 29 browser/PDF captures are stale for R6.

Claude Max Opus UI-source review was attempted using sanitized HTML/CSS only (no candidate data). The first CLI call returned `Execution error`; a retry produced no output and was interrupted. No AI UI-review approval is claimed. R33 applies to the separate pilot-plan text only. Candidate content remains private and locked. Next work is still inspection of current R6 at desktop/390px and a fresh A4 export; the browser rejected the private `file://` route, so use user-supplied captures/PDF rather than a workaround.


Historical R4 desktop/390px screenshots were re-opened for reference. They show the intended list/preview flow but predate R6 and do not count as current visual QA. The old screen-visible watermark has been made print-only in source. Current browser/A4 evidence remains outstanding.

## 2026-10-30 roadmap and contest feature audit

Current source evidence: the roadmap's grade comparison places two grade-plan examples side by side and labels Grade 9 as inferred; it does not compare a learner's measured score/grade or assign placement. The competition-paper review accepts manually entered O/X/blank marks and optional domain/error labels for an already-scored external paper. It reports raw counts and cautious within-paper review cues; it has no answer key, official score, readiness/award/AIME estimate, learner history, or automatic course decision. The Grade 6 AMC 8 set remains topic practice, while the separate private Grade 7 42-candidate set remains locked pending human review and pilot approval.

Verification on 2026-10-30 with the bundled Mac Node runtime: roadmap and paper-review core tests passed 8/8. The associated browser test files could not load because `playwright` is not installed in this checkout; no browser-test pass is claimed. Current private R6 visual browser/A4 QA also remains pending under the recorded CUA security restriction.

## 2026-10-30 Grade 7 NS.A private-draft recheck

The external-root Grade 7 NS.A preflight was rerun against the existing private 18-slot pack: 14 automatic and 4 teacher-reviewed items; state remains `draft-pending-independent-review`, delivery locked, and both independent approval and mathematics verification false. Its separate exact-rational checker matched all 18 slots, the immutable plan contract, and three asset mappings. These are local structural/calculation checks, not independent human item review, rights approval, or release authorization. The Oct 29 revision-11 rendered QA notes remain current: initial 320px number-line arrows require horizontal pan; some asset typography and printed label alignment need review; the dense repeating-decimal prompt needs a separately reviewed content revision if changed. No candidate wording/assets changed during this recheck.

## 2026-10-30 Grade 7 AMC and NS.A continuation

The private R6 teacher workbench received Claude Max Opus R3–R7 sanitized-source reviews and repairs. The key defects included an incorrectly escaped whitespace search regex and a list-render index error; both are fixed, along with keyboard focus/state, validation order, and visible/printable failure handling. Generator and emitted script syntax checks and focused source assertions pass. R8 returned `Execution error`, so it is not treated as review evidence. The form remains 42 items, six per axis, private and locked. Current browser/A4/assistive-technology QA remains pending; CUA denied the private `file://` page under browser navigation policy.

Fresh Mac verification on 2026-10-30: six focused roadmap/competition/NS.A screener test files passed 26/26; the private AMC draft preflight passed (42 items, seven axes, six per axis); the private NS.A authoring preflight passed (18 slots, 14 automatic/four teacher, still locked and unapproved); and its exact-rational checker passed all 18 slots against the immutable plan/assets. These checks do not grant content, rights, human, or learner-use approval. The public roadmap still compares grade-plan examples rather than assigning measured grade placement; competition review summarizes teacher-entered scores and domain evidence without an official score or benchmark band.

## 2026-10-30 annual roadmap continuation

Added a grade-selected 12-month plan section to the public roadmap. Grades 6, 7, 8, and 10 show the four-stage plans and resource examples supplied in the conversation. Grade 9 has a distinct inferred label in its heading, note, and every period. Grades 3–5 keep their concept stages and explicitly say monthly plans were not supplied. The grade-comparison section and competition review retain their existing boundaries: planned grade examples and manually entered paper evidence only, with no learner placement or official competition level.

Claude Code CLI (Opus, Claude Max subscription, read-only diff review) flagged visitor-facing wording, an unused plan title, weak Grade 9 headings, and missing Grade 9 range assertions. Wording/headings and tests were updated; Claude also confirmed the hidden-state and responsive-border CSS behavior in the diff. It could not compare plan fidelity because the original plan text was not included in the review payload; source fidelity was checked against the user's messages in this conversation. Local Node verification passed six focused files, 27/27; both edited JS files passed `node --check`; `git diff --check` passed. Current browser visual verification remains unavailable under the recorded browser file-URL restriction, so no visual QA is claimed.

Follow-up: the existing grade comparison now includes annual-plan titles and each period's topic/description in both columns, with Grade 9 periods still marked inferred and Grades 3–5 explicitly showing no month-based plan. It also links to the existing external-evidence entry with the selected grade prefilled; this form can compare school Placement, MAP, CTP, SSAT, and ISEE evidence to current/target courses while keeping official placement to school policy. Browser tests were extended for the grade plan comparison and selected-grade link. Focused data/engine tests passed 34/34; JS syntax and `git diff --check` passed. Playwright is available through the bundled Node dependency path (set `NODE_PATH` to the bundled node_modules directory), and later continuation runs verified the roadmap browser suite. A read-only primary-source check found MAA's 2026–27 contest format and AIME qualification criteria are cycle-dependent; do not derive general learner grade bands from raw AMC counts. Current official reference: https://maa.org/student-programs/amc/ and https://maa.org/maa-invitational-competitions/ .

## 2026-11-02 Math Kangaroo past-paper route

Added a second official-source link to the roadmap's contest panel: after selecting Math Kangaroo, users can open the organizer's prior-year PDF exam archive alongside the existing test-rules page. It is hidden for other contests and opens in a separate tab with `noopener noreferrer`; no exam content is copied into GFIELD. The official archive describes prior exams as viewable/printable and provides a Grades 7 and 8 section: https://mathkangaroo.org/mks/practice/pdf-exams/ .

Verification: the Grade 3–12 roadmap model/browser suites pass 37/37, including the exact archive URL, selection visibility, switching back to AMC, and external-link protections. The bundled Node runtime passed syntax checking for the changed roadmap script; `git -c core.whitespace=cr-at-eol diff --check` passed. Local-only; no upload, sync, push, publication, or deployment. The private Grade 7 AMC 8 R6 candidate's current screen/A4 review gate remains open as documented in the continuation handoff.

## 2026-11-02 R6 structural recheck

Rechecked the private AMC candidate's nonvisual gates without changing the item pack: `validate-draft.cjs` reports 42 items, seven axes with six each, 14 per intended-difficulty label, four choices, English/Korean content, and locked delivery. The current generated review workbench's one executable inline script passes syntax parsing. File metadata confirms the prior screen captures/PDF still predate the Oct 30 current workbench rebuild. This does not close responsive browser, A4 visual, screen-reader/device, independent human math/language, rights/similarity, pilot, reporting-validation, or learner-authorization gates. No candidate content was sent externally or changed; no student use, sync, publication, or deployment.

The prepared R6 human-review packet and its separate temporary-ID mapping also pass a local consistency check: 42 unique temporary IDs are represented, no permanent candidate IDs or answer/key fields occur in the packet/mapping, and the mapping order matches the R6 form order. This confirms packet readiness only; no packet was transmitted and no human review is recorded.

## 2026-11-02 Math Kangaroo source-registry sync

The official prior-year PDF exam archive is now listed both in the K–12 competition profile and the shared program catalog, with the profile source marked verified on 2026-11-02. This keeps the in-app Grade 7/8 archive link aligned with the source-of-record and preserves the existing metadata-and-links-only rights boundary. Combined Grade 3–12 roadmap, browser, comparison, competition-profile, and question-bank suites pass 50/50; both changed JavaScript modules pass syntax checks and the CRLF-aware diff check passes. Local-only; no exam content was copied.

## 2026-10-30 AMC raw-score reference continuation

The public manual contest-paper review now shows a clearly labeled reference raw score only when all 25 marks are entered for AMC 8/10/12. AMC 8 uses correct-count out of 25; AMC 10/12 use 6 points per correct and 1.5 per blank, with wrong answers 0. Other contests, partial inputs, and non-25-question tests do not produce this score. It is not an official score, contest level, award/AIME prediction, or school placement; the report links to the current 2026–27 MAA scoring policy and tells users to follow the selected test's instructions. MAA's 2026–27 policy PDF (updated Oct. 30, 2026) confirms these formulas for U.S./Canada administration; international participants should follow their local organizer's instructions. MAA overview/teacher pages describe AMC age caps as “under” a half-year threshold, while the new 2026–27 policy PDF says “or younger”; the UI now tells families to confirm the age boundary in current MAA guidance rather than imply a resolved cutoff.

The Claude Max Opus read-only diff review flagged the JS cache-busting version, ambiguous blank-response label, stale module comment, and “unanswered” metric copy; all are fixed. The result boundary was narrowed so it does not imply that every contest receives a raw-score estimate. Focused Node verification on the Mac runtime passed 38/38 tests, three JS syntax checks and `git diff --check`. With the bundled Playwright dependency exposed using `NODE_PATH`, the Grade 7 paper-review and roadmap browser suites passed 14/14; desktop and 390px screenshots were reviewed, including the estimate card and mobile layout. The browser's existing `file://` restriction remains; tests use a local temporary HTTP server. This score-reference change is local and uncommitted as of this handoff update; do not push or publish.

## 2026-10-30 AMC attempt-history comparison

Added a separate session-only AMC 8/10/12 score-record comparison to the public paper-review screen. It accepts a cycle, form, date, and manually transcribed score-report raw score, groups and sorts entries within the same contest, and supports a validated JSON export/import so families can keep a file without server or browser persistence. The archive excludes student names and item responses, rejects unknown fields, duplicate IDs, invalid contest scales/forms/dates/cycles, and is capped at 100 records / 100KB. It deliberately shows no cross-paper score deltas, level, growth, difficulty adjustment, school placement, award, or qualification verdict.

For 2026–27 AMC 10/12, the form displays the MAA fixed AIME threshold (AMC 10: 100/150; AMC 12: 85/150) and minimum-age-13 condition only after the user explicitly selects the US/Canada MAA route. Selecting International AMC instead shows the official International Group Leader guidance without a threshold. The actual saved score records do not infer region or attach a qualification result. AMC 8 has no AIME threshold context. The older manual-item score estimate remains a separately labeled historical formula reference; the actual paper instructions govern.

Updated `docs/AMC_COMPETITION_DIAGNOSTIC_GATES_2026-10-29.md` to distinguish descriptive score records and region-selected official cycle context from the still-locked GFIELD diagnostic bands and predictions. Claude Max Opus read-only review found and prompted fixes for duplicate-import messaging, region-specific threshold display, keeping form selections between entries, primary-button contrast, print scope, and live-region verbosity. Unit tests passed 9/9, paper-review + roadmap browser tests passed 15/15 (including 320px overflow, import/export, duplicate imports, region gating, and AIME context), JS syntax checks and `git diff --check` passed. Desktop and 390px rendered screens were visually inspected. Source checks: MAA 2027 AIME announcement https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/ , current invitational eligibility https://maa.org/maa-invitational-competitions/ , and AMC International guidance https://maa.org/amc-international/ . This feature is local and not yet committed; no push or deployment.

### Accessibility follow-up (2026-10-30)

Success announcements now use a separate polite status region with green styling; validation failures stay in the alert region. Deleting a history entry clears stale announcements and returns focus to the next entry or section title. Official cycle context is only rebuilt when its content changes. If the optional score-history module is unavailable, the original paper-review tool remains usable and the history section is hidden. The AIME link label now names the 2027 MAA announcement explicitly. MAA's 2027 AIME announcement confirms AMC 10 ≥100 and AMC 12 ≥85 to register, subject to other eligibility requirements including age 13+; the invitational policy page confirms fixed thresholds and separate IGL policy for international participants. References: https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/ and https://maa.org/maa-invitational-competitions/ .

Latest local verification on 2026-10-30: focused Node tests 43/43; paper-review + roadmap browser tests 17/17, including status/focus behavior, print scope, 320px–844px overflow, and graceful operation when score history is unavailable. Changed JS syntax checks and `git diff --check` passed. Claude Code CLI Opus via the existing Claude Max subscription performed a read-only review; its actionable notes about separating success/error messages and restoring focus were addressed. One Claude run claimed test results without executing them, so only local test commands above are relied on. Committed locally as `f46bc477`; no push or deployment.

## 2026-10-30 cross-grade concept-flow map

Added the four concept progressions supplied in the conversation to the public Grade 3–10 roadmap: arithmetic to AMC 10 algebra manipulation; ratio/rate to coordinate geometry; parity to AMC/AIME combinatorics; and sequences to AIME number theory. Each path is an ordered five-step example, rendered once as an accessible ordered list. The copy explicitly says this is a concept-connection reference, not a learner position or mastery result. At widths up to 1100px, the map uses one card column; on phones, each path stacks vertically. Claude Max Opus read-only review identified mid-width card compression, mobile arrow alignment, and two test-scope/style improvements; these were fixed and coverage now includes 320, 390, 900, and 1280px plus title/note non-overlap. Latest roadmap checks passed: data tests 7/7 and browser tests 8/8; JS syntax and `git diff --check` passed. Committed locally on the current branch; no push or deployment.

## 2026-10-30 external-score comparison safety update

Reworked the public school-assessment result so it records the reported metric and comparison context, then shows the user-selected current-to-target course path. Removed internal score bands, confidence labels, the arbitrary 70% domain cutoff, and score-derived weeks/day/problem prescriptions. School Placement comparison now reports only whether the entered school cutoff was met; school policy still determines actual course placement. Domain values are displayed in ascending order as entered report values, not diagnosed weaknesses. ISEE Quantitative Reasoning and Mathematics Achievement stanines remain separate; no averaged stanine is calculated. Assessment-linked learning plans use the learner-selected study priority rather than deriving one from this external score.

This follows primary-source interpretation guidance: NWEA says RIT is grade-independent and does not itself imply a grade-level achievement label; NWEA and ERB percentiles are tied to their stated norm/reference groups. Sources: https://connection.nwea.org/s/article/Comparing-RIT-scores-across-grade-levels , https://www.nwea.org/map-growth-norms/ , https://www.erblearn.org/ctpscorereporthelp/ . External-evidence storage schema is now v2. A safe v1 migration restores only recoverable score-report input fields for user verification; old readiness labels, course recommendations, weak-domain rankings, and study prescriptions are discarded. Legacy ISEE averages are not restored into either stanine field. No scores or student records were sent to Claude.

Claude Max Opus read-only review was attempted on the public engine source but produced no output for over a minute and was interrupted; no review findings are claimed. The code was changed against official source descriptions and tested locally. Focused engine/storage and assessment-entry/learning-plan/roadmap browser tests passed 44/44. Four changed JavaScript files passed `node --check`; `git -c core.whitespace=cr-at-eol diff --check` passed. Local only; no push or deployment.

### Legacy score-summary restoration follow-up (2026-10-30)

The assessment-entry page now detects a saved v1 external score summary and pre-fills only report values that can be recovered. It does not regenerate or show a comparison until the user verifies the evidence and submits again; the screen asks them to confirm or supply missing season/norm group, current/target course, and domain values. Old course/readiness/weakness/study-plan outputs are omitted. A v1 ISEE summary had combined two stanines, so neither ISEE stanine is guessed from that average. Added unit and browser coverage. One adjacent test had an obsolete expected empty-state string; its assertion now matches the current UI label `진단 결과 없음`.

Focused Mac verification passed 62/62 across external-score engine/storage, assessment entry, learning-plan, Grade 3–10 roadmap, AMC score history, and competition review suites. Both edited JavaScript files passed `node --check`; CRLF-aware `git diff --check` passed. Claude Max Opus authentication is active, but the sanitized-source code review attempt produced no output for 30 seconds and was interrupted; no finding is claimed for that review. A later narrow Claude geometry check did return a response. Official MAA search did not identify a general AMC 8 score cutoff or grade-level award band suitable for learner comparison. Keep AMC 8 at descriptive historical/raw score and item-evidence level; do not add inferred grade labels or readiness bands. Local only; no push or deployment.

### R6 independent AI solve cross-check (2026-10-30)

Codex independently solved the private R6 blind packet and matched 42/42 mapped keys. Forty were genuinely solved before the private ID/key map was loaded; two keys were exposed during initial workspace inspection and are explicitly marked non-blind. A separate Claude Max Opus read-only review of the only flagged geometry interpretation found the stem determinate as written and no required edit. The private report is stored outside Git in the candidate folder. These are AI checks only; the item ledger's independent human math/language, age-fit, distractor, rights/similarity, current R6 browser/A4, and pilot gates remain pending. Form remains locked.

## 2026-10-30 comparison and contest-review usability follow-up

Claude Max Opus reviewed a sanitized description of the public grade-comparison and contest-review interactions. It identified two actionable clarity gaps: optional domain/error tags did not show their evidence denominator, and mobile grade comparisons put complete grade plans one after another. The Grade 3–10 comparison now pairs corresponding topics and periods in each mobile row while retaining the two-column desktop view; Grade 9 inference context appears once in the mobile comparison. Contest results now show how many questions had a domain and error reason assigned, explain why an incomplete AMC paper has no reference raw score, and distinguish unentered questions from unanswered ones. No diagnostic bands, readiness or placement predictions were added.

The focused roadmap, paper-review, and browser suites passed 30/30. Updated scripts passed `node --check`; `git diff --check` passed. Desktop and 390px captures were visually reviewed; the mobile comparison keeps both grades visible per row, and the result screen shows the denominators and incomplete-score explanation. This work remains local; no push or deployment.

Follow-through verification also passed the existing assessment-entry and learning-plan browser suites 13/13. An additional 390px browser sweep checked every ordered pair among Grades 3–10 (56 comparisons): no horizontal overflow, each row retained both grade values, and all comparison periods/categories rendered without generic fallback headings.

The public-exposure audit was also run, but did not complete its full-history scan: the local partial clone is missing a promisor object and lazy fetch is disabled. No historical privacy-audit pass is claimed; no fetch or remote sync was initiated.

Separately, Codex recorded a second blind-solve review of the private Grade 7 NS.A revision-11 candidate outside Git. All 14 auto-scored keys matched; the four teacher-scored responses were checked against their open-response requirements. The exact-rational checker and locked-state preflight pass. This is AI cross-check evidence only and does not replace human review, rights review, current pilot acceptance, or release approval. The candidate remains locked.

## 2026-10-30 assessment evidence on boarding roadmap

Connected the existing local external-assessment record to the roadmap's learner panel. For an exact grade match, the panel displays the user-selected assessment source, test date, and manually selected current-to-target course route. It does not repeat raw scores, derive grade bands, infer placement, or show a record from another grade. Malformed, legacy, missing, and other-grade records use the empty state. The comparison form remains the place to inspect source-specific score details. No candidate/private diagnostic data are read or sent.

Mac verification passed 41/41 across roadmap, external-assessment, local-record, and grade-data unit/browser suites. A real local browser flow entered a school Placement result and Pre-Algebra → Algebra 1 route, saved it, and confirmed the Grade 7 panel display; switching to Grade 8 correctly returned to the empty state. JS syntax and CRLF-aware whitespace checks passed. The empty state was visually inspected at 390px and 1280px with no overflow. Claude Code CLI using the signed-in Claude Max Opus subscription was invoked for a read-only sanitized UI review, but returned no findings before the attempt was interrupted; no Claude review approval is claimed. Committed locally as `ab448820`; no push or deployment.

## 2026-10-30 assessment route beside grade-plan comparison

The Grade 3–10 comparison view now adds a paired panel below the two grade plans. Its left side reads only the locally saved external-assessment record that exactly matches the selected current grade and shows the user-selected current → target course route, assessment source, and date. Its right side shows the selected comparison grade's roadmap title and core plan. With no matching assessment it shows an input link instead; changing the current grade cannot carry the previous grade's record into the comparison. It does not expose the raw test score, infer course fit, or assign a grade band. The comparison label works for any selected grade pair, not only the next grade.

The end-to-end browser test entered and saved a school Placement result, compared Grade 7's route with the Grade 8 plan, then changed the current grade and confirmed the Grade 7 evidence was not reused. The assessment-entry, local storage, roadmap browser, grade-data, and external-score unit suites passed 41/41; changed JavaScript syntax and CRLF-aware diff checks passed. Visual captures of the populated comparison at 390px and 1280px showed both columns readable and stacked on mobile. This remains local; no push or deployment.

## 2026-10-30 assessment history continuation

Expanded the single local external-assessment slot into a bounded history of 30 sanitized records. Each record keeps its own source, grade, test date, reported score units, norm/season when supplied, domain entries, and manually selected course route. Saving the same source + grade + test date updates that entry instead of duplicating it. A previously saved modern single record is migrated into history on first read; legacy summaries are not migrated into comparison history, and legacy input restoration is limited to the matching grade when no modern history exists. The entry page lists records newest first, labels device-local storage, and provides one action to clear history. Opening the page with a grade restores only that grade's newest record; the roadmap also selects evidence from the requested grade's history.

Assessment entry and roadmap browser tests cover Grade 7/8 record separation, previous-record migration, grade-specific restore, route loading on the roadmap, and clear behavior at 390px. The focused final suite passed 44/44; the three changed JavaScript files passed `node --check`; `git diff --check` passed. Read-only Claude Code CLI Opus review was attempted using the signed-in subscription, but did not return findings during the review window, so no Claude review approval is claimed. The changes remain local pending commit; no push or deployment.

The comparison panel now reads an independent saved record for each selected grade. When both grades have evidence, it displays each assessment source, date, and user-selected course route side by side; when one side has no record, it continues to show that grade's roadmap plan and offers a grade-prefilled assessment link. The 11-case roadmap browser suite passed after this change, including the two-record route comparison and mobile-width checks. No score normalization, readiness band, or placement inference was introduced.

## 2026-10-30 saved AMC diagnostic connection

The item-level contest review now offers an explicit “save summary to this device” action after the user enters an exam date and reviews results. The bounded local history stores grade, contest, date, paper memo, aggregate outcome counts, domain-level correct/attempted/blank counts, and user-selected error-reason counts. It strips question-level answers and does not retain raw-score estimates. The roadmap shows only the newest diagnostic matching both its selected grade and contest; domain rates remain suppressed below three attempted questions. A single saved record can be removed from that roadmap card. The UI keeps contest diagnosis separate from awards, AIME qualification, score normalization, and course placement.

Focused storage, review, roadmap, evidence-engine, and grade-roadmap checks passed 50/50, including save opt-in, answer-free persistence, exact grade matching, and a 390px no-overflow assertion. Changed JavaScript files passed `node --check`; `git diff --check` passed. Data remains local; no API sync or publication was performed.

The contest review page now also lists saved diagnostic summaries chronologically, with domain denominators and per-record deletion. The page shows rates only when at least three questions were attempted in that domain, and does not align scores across papers. Browser coverage confirms the list appears after opt-in save, can be deleted, and remains within 390px. The README's entry-point descriptions were updated to match local storage and comparison behavior.

## 2026-10-30 MAP grade comparison and ISEE persistence repair

Claude Max Opus read-only reviews identified an ISEE persistence defect and clarified that MAP Growth Math RIT is the only current external metric with a documented cross-grade vertical scale in this UI. ISEE Quantitative Reasoning and Mathematics Achievement stanines are now retained separately by the evidence engine and local-storage sanitizer; saved records restore their source-specific inputs, course route, season, and domains. Older ISEE records with no separate values display em dashes rather than `null` or `undefined`. The MAP season field now starts as “not confirmed from report” rather than silently defaulting to Fall.

The Grade 3–10 plan comparison now reads each grade's latest MAP record independently of the grade's latest other-source record. If both grades have MAP Growth Math RIT values, it shows dates, explicitly reported seasons, both RIT values, and their arithmetic difference. It does not calculate percentile differences, expected growth, mastery, or placement; mixed-source values are not combined. The comparison keeps the user-entered course routes alongside the score evidence.

Focused Mac browser and unit coverage passed 41/41 across assessment entry, grade roadmap, evidence engine, and local-record suites. This includes ISEE save/history/reload, MAP RIT same-scale comparison, mixed-source suppression, unknown season, and 390px overflow. Changed JavaScript passed syntax checks and `git diff --check`. Official NWEA source checked: the RIT scale is grade-independent, while test content differs across grade forms; this supports comparing the numeric scale while explicitly avoiding claims about untaught content or grade-level mastery. Claude Max Opus performed two read-only code reviews; its actionable findings were fixed and the second review found no blockers. This remains local; no API key, cloud sync, publication, or push was used.

## 2026-10-30 contest diagnostic record comparison

Added a side-by-side view of the two newest date-confirmed AMC/contest diagnostic records for the exact grade and contest selected on the roadmap. Each record keeps its own paper label/date, correct/wrong/blank/unmarked counts, classification denominator, and domain correct/attempted counts. Domains with no attempts show “미측정”; attempt rates remain withheld below three. Date-missing records are excluded from this pair so save time cannot make them look like a dated test. Cards identify recent vs previous and are labelled for assistive technology. Copy explains that paper difficulty is not adjusted and differences are not growth or skill level.

Claude Max Opus review confirmed the interpretation and denominator fixes, then found an undated-record ordering edge case and asked for stronger responsive column assertions. Storage now sorts dated assessment records before undated records; the latest dated result stays primary even if an undated entry was saved later. The pair view also lists each paper's classified error reasons beside its domain counts. Expanded browser coverage includes two dated AMC 8 papers plus a synthetic undated record with a later save timestamp; it checks answer/blank/domain denominators, reason counts, low-sample suppression, exact-grade filtering, card accessibility labels, 1/2-column layouts at 390/768/1280px, and no overflow at all three widths. The long paper-label test exposed a mobile overflow in the latest-record metadata, fixed with wrapping. Focused competition-review, roadmap and local-record suites passed 38/38. Claude Max read code but did not run tests; Codex ran the browser/unit suite. No push, deployment, cloud sync, or private-item access.

## 2026-10-30 contest-path eligibility wording

The grade menu's AMC choices are learning-path suggestions, not an MAA eligibility check. The selected AMC guidance now tells families to confirm that cycle's age and grade rules at MAA; other contests point families to the organizer's current rules. The manual grouped summary now states that domain counts are entered by the user and that its rates cannot establish a grade band, eligibility, award, or qualification.

The official MAA AMC overview was checked 2026-10-30 for current grade/age eligibility language: https://maa.org/student-programs/amc/ . Focused grade-roadmap unit and browser suites passed 22/22; `git diff --check` passed. Claude Max Opus was invoked twice for read-only review: the first session could not access the local files, and the supplied-excerpt attempt returned no review. No Claude review approval is claimed. Local only; no push, publication, or private-item access.

## 2026-10-30 roadmap section navigation

The Grade 3–12 page now has a sticky, keyboard-accessible shortcut bar for Growth Map, Monthly Plan, Grade Comparison, and Contest Records. It follows the current section while scrolling and uses scroll offsets so sticky navigation does not cover the destination. The quick links preserve the existing single-page content and screen-reader structure.

Visual review used the actual Grade 7 page at 1280×900 and 390×844; the shortcut bar fit both widths and page width matched the viewport. Existing GFIELD design rules and the local UI/UX Pro Max responsive/accessibility guidance were consulted. The reference `math-skill-map` research page is a separate repo and was not changed. `boarding-grade-roadmap.test.cjs` plus `boarding-roadmap-browser.test.cjs` passed 23/23, including section hash, active state, destination offset, mobile overflow, and prior navigation flows. Changed HTML/JS/CSS whitespace checks pass. Local only; no publish or deployment.

## 2026-11-02 Math Kangaroo Grade 7–8 paper comparison

Connected Math Kangaroo manual review summaries to the answer-safe local diagnostic store, which previously accepted AMC/SASMO IDs but rejected `kangaroo`. The roadmap comparison now names the official grade-specific ranking boundary while comparing only same-date, same-paper-memo raw review summaries. It does not calculate grade equivalence or growth. A browser scenario saves the same 30-question Grades 7–8 paper for both grades and verifies paired cards, denominators, the grade-specific rank note, and no mobile overflow. Official basis: https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/ .

Verification: roadmap browser, local-record, competition-profile, and question-bank suites pass 60/60. All work remains local; no original contest questions or student data were added. Private R6 visual and human-review gates remain open in the continuation handoff.

## 2026-11-02 Math Kangaroo official paper-band guard

The official archive groups prior student papers into paired grade bands (including Grades 7–8, 9–10, and 11–12). Math Kangaroo cross-grade review now requires the selected grades to belong to the same official paper band as well as matching date and paper memo. A 7-vs-9 test with identical date and memo is rejected with an explanation; 7-vs-8 remains comparable. Official sources: https://mathkangaroo.org/mks/practice/pdf-exams/ and https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/ .

Verification: Grade 3–12 roadmap model, roadmap browser, and answer-safe local-record suites pass 56/56. Mobile and desktop comparison views were visually inspected with sample records. Claude Max CLI review could not run because the local CLI session is not logged in; no Claude review is claimed. Local-only; private R6 and human-review gates remain open.

Cache-busting versions were also bumped on every HTML page that loads the updated shared diagnostic store, roadmap options, or comparison renderer. The same 56/56 suites were rerun after those HTML changes; CRLF-aware whitespace checks pass.

## 2026-11-02 user-provided Prealgebra reference check

Reviewed the user's private Prealgebra concept-companion PDF through Drive. Its PDF text layer is readable and its Unit 1 concept sequence corroborates the existing optional Prealgebra-to-Algebra 1 flow. No OCR was needed; no original lesson text, exercises, answers, or Drive link were copied into the public repository. No roadmap edit was needed from this source check.

### 2026-11-02 Grade 6 Prealgebra concept bridge follow-up

Made the supplied Grade 6 roadmap connection more explicit: the optional Prealgebra-to-Algebra 1 bridge now names substitution, exponents, and order of operations before operation properties, distribution, and combining like terms. The Grade 6 first-quarter example also names variable expressions and powers alongside its existing number, geometry, and data foundations. This remains an illustrative concept path, not a placement result or fixed pace.

Verification: Grade 3–12 roadmap model/browser tests pass 38/38. The flow was visually inspected at 390px and 1280px; all five stages remain readable without clipping. Changed JS passes `node --check`; CRLF-aware `git diff --check` passes. Local-only; no push or deployment. Current private R6 visual review, independent human math/language and rights review, pilot, reporting validation, and student-use approval remain open.

### 2026-11-02 roadmap preview button styling

Connected the existing journey-preview button class in the roadmap markup. This restores the already-defined G·MAP plum button treatment and visible keyboard focus styling; no new palette or interaction was added. The full Grade 6 and Grade 7 roadmap pages were visually reviewed at mobile width, with the Grade 6 control also checked at 1280px. No horizontal overflow was observed.

Verification: the roadmap model/browser suites pass 38/38, including the button's computed color and 42px target height. `boarding-roadmap.js` passes `node --check`; CRLF-aware `git diff --check` passes. Local-only; no push or deployment.

### 2026-11-02 Grade 7 NS.A public contract recheck

Re-ran the public `7.NS.A` diagnostic engine, locked screener plan, authoring/release manifests, analysis, role-separated report projections, and four-teacher-review readiness checks on the current branch. All 50 tests pass. They confirm the 18-slot plan remains answer-free and locked, the hypothetical report path cannot gain placement authority, and partial teacher review does not release a score. This verifies public contracts only; it does not inspect or approve private candidate items or authorize operational delivery.

Next required work remains independent formal review and release evidence for the separate private `7.NS.A` candidate before the authenticated 18/4 delivery adapter can be implemented. Keep the diagnostic locked. No private candidate content or student data was accessed; no remote sync or deployment occurred.

### 2026-11-02 public roadmap and contest comparison regression

Re-ran the Grade 3–12 roadmap model/browser, contest paper-review model/browser, answer-safe local learning record, and official K–12 contest profile suites on the current local branch: 88/88 pass. Coverage includes same-paper Math Kangaroo comparison for paired grade bands, grade-specific official ranking boundaries, unmatched-paper suppression, domain/error summaries, local answer-free saves, and grade-plan comparisons that do not infer placement. This is public functionality verification only; it does not make a contest diagnostic valid or unlock the private `7.NS.A` screener. No private item content or student record was accessed.

### 2026-11-02 roadmap and public diagnostic continuation

The Grade 10 roadmap now links MAA's current 2027 AIME entry notice and Invitational Competitions overview. The concept-flow section also gives the supplied AMC/AIME study sequence (concepts → topic practice → mixed problems → timed past papers) and advises adjusting pace when interest drops. At the time of this 11/2 entry, Grade roadmap model/browser tests passed 40/40 and the new sequence was checked at 320/390/900/1280px with 16px mobile body text, but screenshot review had not yet occurred. The 11/3 visual follow-up below completes public-roadmap screenshot review via a temporary localhost preview; no private file route or alternate surface was used.

Fresh regression on the current branch passes 76/76 across the public 7.NS.A screener/workbook contracts, AMC/contest review analysis and browser flows, and teacher paper-builder/A4 flows. This confirms public behavior and locked-state contracts only. A subsequent 81/81 public Grade 7 workbook/diagnostic contract run passed across the engine, answer-safe workbook, plan, analysis, report/readiness, release and projection checks; it does not inspect either private candidate. The private Grade 7 AMC 8 R6 candidate remains locked pending current screen/A4 artifacts, human math/language and rights review, pilot, reporting validation, and release gates. The separate private Grade 7 `7.NS.A` screener has its own independent gates. See `boarding-school-math/docs/CONTINUATION_HANDOFF_2026-09-09.md` for details. Latest roadmap map/UI implementation checkpoint: `b3461cfb7` (G·MAP palette refresh, mobile map strip, and mobile comparison/contest readability); local only, no push, deployment, or Drive sync.

### 2026-11-03 AMC/AIME roadmap visual QA

Served the public roadmap from the existing local worktree over a temporary localhost preview and visually inspected the new AMC/AIME study sequence and concept-flow cards. Desktop (1280×900), mobile (390×844), and narrow mobile (320×780) remain legible; mobile body text is 16px. At 320px, inspection found the global header-nav gap from `academy-ui.css` overrode the roadmap's original mobile gap, extending the navigation 2px beyond the content viewport. Added a more specific ≤360px gap rule and bumped the roadmap CSS cache version. After the fix, document scroll width equals client width at 320px (305px due to the visible scrollbar) and 390px (375px); the narrow view has no horizontal page scroll. Also visually checked the Grade 7/8 comparison at 1280px and 390px: two plan columns on desktop, readable stacked comparison on mobile, and an unmeasured grade is labelled as a plan example. Separately inspected the AMC 8 item-review screen at 390px and 320px: unmarked rows stay compact; marking a response wrong reveals both concept-domain and error-reason inputs on mobile, and the 320px document has no horizontal overflow. This was an unsaved synthetic mark in a temporary browser tab; no learner record was stored. This preview covered public UI only. No private candidate content was opened; no release, sync, or deployment occurred.

### 2026-11-03 public regression and private review access

The non-browser roadmap, contest-analysis, local-record, and competition-profile suites pass 41/41 on the bundled Mac Node runtime. A combined browser regression emitted 90 passing tests and no assertion failures, but both browser suites remained pending in teardown; the run was stopped after 261 seconds and is not counted as a complete browser-suite pass. Opening the local `file://` route in the in-app browser was rejected by its URL security policy; no alternate route or rendering workaround was attempted. Current-version desktop/mobile captures and A4 PDF from an authorized path are still needed to inspect the private Grade 7 AMC 8 R6 workbench (42-item contest candidate). The supplied roadmap mockups are design references, not current candidate QA evidence. This is separate from the private Grade 7 `7.NS.A` unit screener (18 slots, 14 automatic/four teacher-reviewed), which has its own independent content, rights, pilot, reporting, and release gates. Both candidates remain locked. No OCR, private content access, external API call, sync, push, or deployment occurred.

The separate 18-item private `7.NS.A` revision-11 pack does have its own answer-free render QA set. Its current SHA-256 matches the pack hash in `private-layout-qa-revision11-20261029.md`, which documents Korean/English/Simplified-Chinese 320px/390px/A4/Letter inspection and six 18-page PDFs. Findings and remaining independent human, rights, screen-reader, pilot, and release gates are recorded in the detailed continuation handoff. Do not conflate these current-for-pack unit-screener artifacts with the stale AMC 8 R6 workbench captures.

### 2026-11-03 Grade 10 aspirational score goals

The Grade 10 roadmap now includes the supplied AMC 12 130+ and Digital SAT Math 800 goals as optional personal challenges, with explicit wording that the roadmap does not predict scores or AIME/USAMO selection. The plan distinguishes AIME entry from USAMO selection and keeps USAMO-style proof practice optional. MAA's current 2027 AIME notice and Invitational FAQ were checked; both describe the current AMC-to-AIME entry thresholds and the 2027 AIME-score-based Olympiad selection framework. Sources: https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/ and https://maa.org/maa-invitational-competitions/ .

Verification: Grade roadmap model suite passes 10/10; changed roadmap data and the browser-test file pass Node syntax checks; `git diff --check` passes. The updated browser assertion was not run in this continuation; no current screenshot or print review was performed for this public copy change. Local only; no push or deployment.

### 2026-11-03 Grade 8 advanced topic coverage

Expanded the provided Grade 8 annual example to name Algebra 2 topics from the supplied roadmap: quadratics, exponential/logarithmic functions, and optional complex numbers, sequences/series, and matrices. The Geometry stage now explicitly keeps the school course in sequence and names trigonometry, circles/ellipses, transformations, and proof. The focus track keeps AMC 10/12 and AIME-style work optional; Algebra 2 extension is conditioned on readiness. This preserves the source's content without implying these topics are required for every Grade 8 student.

Verification: roadmap model suite passes 11/11; roadmap data and both test files pass Node syntax checks; `git diff --check` passes. Mobile browser assertions were updated but not run; visual layout for this longer copy remains unverified. Local only; no push or deployment.

### 2026-11-03 Grade 7 annual plan specificity

The Grade 7 year plan now makes the supplied tracks concrete: Algebra 1 names variable expressions, linear equations, inequalities, and explaining equality properties; school Geometry remains on the regular course path; AMC 10 is introduced as a readiness-based option; and SAT practice connects advanced algebra/geometry word problems with data interpretation. The final period asks learners to time only prepared-scope AMC/SAT-style practice and record whether a concept, idea, or calculation caused difficulty. It remains a learning example, not a placement result.

Verification: roadmap model suite passes 12/12; changed roadmap data and both test files pass Node syntax checks; `git diff --check` passes. Mobile assertions were added but not executed, so rendered layout remains unverified. Local only; no push or deployment.

### 2026-11-03 Grade 7 plan boundary clarification

Clarified that the Grade 7 annual-plan example does not assess a learner's current level or assigned course. The note now explicitly separates the roadmap example from diagnostic placement.

Verification: Grade roadmap model suite passes 12/12; changed roadmap data syntax check and `git diff --check` pass. Browser/visual and print checks were not run. The private R6 current captures/A4 request refers to evidence needed for visual review of the locked workbench; none was supplied, so that review remains open. This entry's commit contains the implementation and handoff update; local only, no push or deployment.

### 2026-11-03 roadmap and contest diagnostic browser regression

Enabled the competition paper-review browser suite to use the same optional `GFIELD_CHROME_EXECUTABLE` override already supported by the roadmap suite. The Mac has Playwright's Chromium revision 1234 but this checkout requested revision 1200; the installed Chrome executable was used for this run. Updated one Grade 8 browser expectation to match the current displayed course copy (“Geometry는 학교 과정에서 이어가요”).

Verification: roadmap model/browser and paper-review analysis/browser suites pass 69/69 in a single run, including grade comparisons, MAP same-scale handling, same-paper competition comparison, Math Kangaroo paired-grade links, and mobile reflow checks. Public Grade 7 NS.A workbook/screener-plan/authoring-manifest/analysis/report/scoring/release contracts pass 61/61. Changed tests pass syntax checks and `git diff --check`. This is automated public regression only; it is not a fresh screenshot or print review of private R6. Candidate remains locked; local only, no push/deployment.

### 2026-11-03 teacher paper builder mobile list flow

On phones, the 36-row question list and selected-question list now grow with the page instead of creating nested scroll areas. The fixed selection-count shortcut to paper settings remains available. The builder's browser test can use `GFIELD_CHROME_EXECUTABLE` when the Playwright-pinned Chromium revision is absent.

Verification: teacher paper-builder browser suite passes 11/11, including all 12 public unit worksheets, answer-key separation, A4 pagination, mobile/tablet width checks, and the new assertion that all 36 rows remain in normal page flow at 390px. Rendered and inspected the current mobile page; all 36 rows appear in sequence, page width equals viewport width, and no clipping was visible. Print source was unchanged; browser A4 generation tests passed. Local only; no push or deployment.

### 2026-11-03 A4 print sample visual review

Generated a temporary A4 student-paper sample from three selected public Grade 7 workbook items with the formal cover. The PDF contains one cover and two numbered question pages. Rendered and inspected every page: title, date/time/points, question visuals, choices, margins, watermark, and page numbers are legible; no overlap, clipping, blank page, or missing glyph was observed. The temporary PDF and page renders are removed after QA. This validates the public paper builder's print route only; it does not provide visual evidence for the separate private Grade 7 AMC 8 R6 workbench or the private 7.NS.A screener.

### 2026-11-03 private candidate identity and QA artifact recheck

Corrected an earlier handoff association: the private R6 `review-workbench.html`, `candidate-form-order.json`, and requested desktop/mobile/A4 visual QA belong to the 42-item Grade 7 AMC 8 contest candidate at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-amc8-20261029`. They do not belong to the separate 18-slot private Grade 7 `7.NS.A` unit screener at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-nsa-20261017`.

Metadata-only check on 2026-11-03 confirms the AMC candidate's desktop, 390px and 320px screenshots and A4 PDF are still timestamped 2026-10-29 22:24:17, while its current review workbench is timestamped 2026-10-30 02:59:31. They predate the current workbench and cannot close its visual gate. No private item content was opened. The AMC R6 candidate and the 7.NS.A screener both remain locked pending their own independent review and release requirements; no user file delivery or approved browser route was received in this turn.

### 2026-11-03 Math Kangaroo official within-grade percentile comparison

Math Kangaroo review now accepts the nationwide percentile copied from the official score report, stores it with the answer-free local review summary, and shows it beside each grade's same-date/same-paper review card. When both paired Grade 7/8 records have official percentiles, the roadmap reports the difference in percentile points and states that this compares relative position within each grade cohort; it is not a growth or math-skill comparison. Inputs outside 0–100 are rejected, and the field is hidden for other contests. Official scoring basis: https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/ (grades receive separate state and nationwide rankings/percentiles; verified 2026-11-03).

Verification: public browser flow on a local preview saved synthetic Grade 7 (72.5%) and Grade 8 (81%) records for the same date/paper, displayed +8.5 percentile points and the interpretation boundary, and suppressed no matching information. Checked the form at 390px; document width matched the viewport. Confirmed the field hides for AMC and rejects 100.1. No browser console errors. `git diff --check` requires CRLF-aware handling for `learning-plan.html`; all authored content changes are tracked in the intended one-line cache-version update. The repository Node/Playwright test suite could not run because this Mac execution environment has no Node/Bun binary. Synthetic records were entered only in the localhost preview origin and the two test records were removed after review; no real learner data or contest items were used. Local only; no push, publication, Drive sync, or deployment.

### 2026-11-03 verification follow-up after Math Kangaroo percentile source refresh

Found and fixed a stale source-freshness assertion that still expected every Math Kangaroo source to use the older general verification date. The scoring-page reference is now explicitly accepted at its 2026-11-03 verification date, while the prior-paper archive and MAA entries retain their separate dates.

Verification: Grade 3–12 roadmap, contest review analysis, local diagnostic storage, and competition-profile model suites pass 36/36. Public Grade 7 NS.A/workbook contracts pass 81/81. A first browser run found an optional-percentile helper passing `undefined` for Grade 9; the helper now skips that optional input. The full roadmap and contest-review browser suites pass 49/49 with Playwright 1.62.1 restored under `/tmp` from the lockfile using verified package integrity and the already-installed Chrome executable. `git diff --check` and changed-test syntax checks pass. No project dependencies or lockfiles changed. Private candidate state remains locked and untouched; local only.

### 2026-11-03 G·MAP branded learning map refresh

Recolored the shared learning-world illustration to G·MAP's violet/lavender and cream palette while preserving the connected study islands and math landmarks. Added an optimized 1800×720 version at `boarding-school-math/assets/roadmap/mathematics-learning-world-gmap.webp`; the original remains available. The Grade 7 guidance prompt now sits inside the illustrated map without obscuring route stops. Phone layouts retain their text-first vertical path.

Verification: the Grade roadmap browser suite passes 31/31, including branded map use across Grades 3–12, Grade 7 prompt placement and overlap checks, and responsive widths. Rendered and inspected the 1280px desktop preview; `git diff --check` passes. No private candidate content or learner data accessed; local only, no push or deployment.

The next map pass placed each grade's scenic route before the curriculum-detail cards, so the new branded artwork appears earlier on desktop. The Grade 8 desktop preview now shows the map before the school/contest/SAT detail and concept bridge; this does not change any grade content or learner-status claims. The same 31/31 browser suite now asserts this ordering across Grades 3–6 and 8–12, alongside the existing mobile and map checks.

### 2026-11-03 mobile map-label readability

Raised selectable route labels to 16px and stop numbers to 14.4px on phone layouts. The Grade 3–12 roadmap browser suite passes 31/31, including the mobile type-size assertion, keyboard selection, all-grade branded-map use, and responsive layout. Inspected Grade 7 at 390px and 320px; labels are 16px and the document has no horizontal overflow at either width. Local only; no push or deployment.


### 2026-11-03 G·MAP map palette and phone presentation

Replaced the shared route artwork with a higher-contrast G·MAP version: deep-violet path, ivory island surfaces, lavender math forms, and restrained sage trees. The image was created with the built-in image tool from the previous map composition, has no labels or logo, and is optimized as a 1983×793 WebP (186 KB). Desktop keeps route stops over the islands; phones show the panorama as a 2.5:1 strip above the vertical route. Mobile grade-comparison descriptions and contest guidance/domain labels were also enlarged.

Verification: the Grade 3–12 roadmap browser suite passes 33/33, including map coverage for all grades, mobile map-strip asset/size, comparison text size, contest guidance size, and 320px/390px no-overflow. Local renders were visually reviewed at 1280px, 390px, and 320px; stop cards remain legible over the art and route names remain in vertical flow on phones. `git diff --check` passes. Code and asset were committed locally as `b3461cfb7`; no push, deployment, or Drive sync.

### 2026-11-03 shared Pre-Algebra reference integrated

Read the user-provided `AmysMathConcepts_Prealgebra_Complete_Unit1.pdf` through its embedded text; it was not a scan, so OCR/Apple Vision was unnecessary. Updated the optional concept-flow example to follow its Unit 1 progression: build/evaluate variable expressions → exponents and order of operations → translate words into expressions → operation properties → distributive property → combine like terms. The note identifies this as a source-informed example, not a grade placement or diagnostic result. No exercises or answer keys were copied.

Verification: Grade roadmap model tests pass 12/12 and Grade 3–12 roadmap browser tests pass 33/33, including the 320px/390px/tablet/desktop concept-flow layout. `git diff --check` passes. This applies only to the public learning map; the separate locked private candidates remain under their recorded independent review gates. Local only; no push, deployment, Drive sync, or external API call.

### 2026-11-03 contest review and official-source recheck

Rechecked MAA's current AMC overview and 2026–27 Invitational guidance. The public manual paper review still limits itself to user-entered marks, self-selected domains/error reasons, descriptive within-paper comparisons shown only when each compared domain has at least three attempted items, and a conditional raw-score reference; the three-item display rule is not a validated diagnostic threshold. It does not infer an AMC/AIME level or placement. Current AMC source verification dates are updated to 2026-11-03. The 2027 AIME score thresholds remain cycle-specific and require age 13 plus other eligibility; the UI only displays threshold progress for matching US/Canada MAA contest, form, date, and cycle records and does not decide eligibility.

Verification: current roadmap/contest/profile/model suites pass 34/34, browser suites pass 51/51, and current source/catalog contract suites pass 16/16. A synthetic AMC 8 review was also rendered at 1440px and 390px; mobile page width remained 390/390 and the temporary entry left local storage empty. The skip link seen in full-page capture was offscreen in the actual viewport, with focus on the result heading. `git diff --check` passes. A requested read-only Claude review could not start because Claude Code CLI reports `Not logged in`; no Claude findings are claimed. No private candidate or student data was read. Local only; no push or deployment.

### 2026-11-03 Grade 6–7 annual-plan resource links

Added source-matched online links to each of the four Grade 6 and Grade 7 annual-plan stages. Grade 6 links point to AoPS Prealgebra, Khan Academy Pre-algebra, AMC 8 practice, Beast Academy 5D, Khan Academy Digital SAT, and College Board SAT question-bank/practice pages. Grade 7 links point to AoPS Introduction to Algebra, FlippedMath Grade 7 geometry, MAA AMC information, Khan Academy Digital SAT, and College Board SAT practice. Resource names remain alongside the original plan examples; links open in a new tab with `noopener noreferrer`. Link styling uses the existing G·MAP violet and has visible keyboard focus. No resource links were inferred for Grade 9.

Primary source checks: AoPS textbook pages describe the Prealgebra and Introduction to Algebra scope; Khan Academy labels its Digital SAT prep as an official College Board partnership; College Board's Student Question Bank provides SAT Math questions; Beast Academy lists its 5D book; MAA provides AMC program information. AMC practice archive link is AMC Trainer, a third-party archive, and is labeled as practice rather than an official MAA resource.

Verification: the changed data module imports successfully in the Node REPL and focused assertions confirm all 8 Grade 6–7 stages have titled HTTPS resources while Grade 9 remains unlinked. The roadmap renderer parses through its safe early-return path. Opened the local page in headless Chrome and inspected Grade 7 at 1280px and true 390px device emulation; desktop and mobile annual-plan links render in the G·MAP violet style, three of seven Grade 7 links appear in the first mobile viewport, and `scrollWidth` equals `clientWidth` at 390px. Chrome's rendered DOM confirms four linked stages for each of Grades 6 and 7. Scoped `git diff --check` passes. The standard Node and Playwright test suites were not run because the shell has no `node` binary and the in-app browser automation API returned `browser.user is unavailable`; test assertions are present but pending execution. No candidate data or private assessment items were accessed. Local only; no push or deployment.

### 2026-11-03 follow-up: bundled runtime regression and cross-grade rendering

Found the Mac Node and Playwright bundled with the ChatGPT app and used the installed Google Chrome through `GFIELD_CHROME_EXECUTABLE`. The Grade 3–12 roadmap model/browser suites pass 46/46. Competition practice, competition original-link contract, contest profile, placement engine, and public Grade 7 NS.A plan/authoring/analysis/report/scoring/release/workbook suites pass 80/80. Competition paper-review browser tests pass 18/18. Total related regressions: 144/144.

The broader run exposed that `competition-practice-browser.test.cjs` did not accept the installed Chrome override and failed to start Playwright's absent pinned Chromium 1200. Added the same optional executable override used by the other browser suites and guarded cleanup after startup failure; its six browser checks now pass. This changes test startup only, not the contest practice product. A direct Chrome protocol sweep rendered Grades 6, 7, and inferred Grade 9 at 1280px and true 390px widths: every Grade 6–7 stage has secure HTTPS links, Grade 9 receives no invented resource links, G·MAP artwork is present at both breakpoints, and document scroll width equals content width.

`node --check` and scoped `git diff --check` pass. Private Grade 7 `7.NS.A` and AMC R6 item candidates remain locked; the public suites validate release boundaries and do not satisfy independent item, rights, accessibility, pilot, or release approvals. No private item content or learner records were accessed. Local only; no push/deployment.

Metadata-only Google Drive recheck searched for the AMC R6 desktop/mobile captures, its current A4 review PDF, and the Grade 7 NS.A revision-11 review record; all four searches returned no results. No files were downloaded or opened. Current candidate evidence and approval state remain unchanged.

### 2026-11-03 GFIELD Precalculus course and horizontal fraction rendering

Added the original GFIELD Precalculus student/teacher A4 workbook and pathway entry. The course has five units, 15 lessons, and 30 original practice prompts: function structure/transformations; polynomial and rational graphs; exponential/logarithmic and sequence models; unit-circle trigonometry; vectors, complex numbers, and model selection. It is scoped to named Common Core high-school function, algebra, vector, and complex-number standards. Grade placement and sequence remain school-dependent; limits and calculus are not taught.

Updated the shared inline math renderer to stack symbolic numerator and denominator content on a horizontal rule. It now handles Greek/Korean labels, π-variable products, radicals, absolute-value factors, and parenthesized products such as `x(x+2)`. It preserves rate notation (`km/h`, `m/s`) and contest names (`AMC 12/AIME`) as literal slash text. All six HTML consumers load cache version `20261103-11`.

Verification: 18/18 focused course/pathway/roadmap model assertions pass. Three focused Chrome workbook checks pass for Geometry, Algebra 2, and Precalculus; these confirm horizontal-bar CSS, the `2π/|B|`, `πt/6`, `−√3/2`, Korean trig ratio, and nested algebraic denominator cases, plus student/teacher page counts. A separate 11/11 focused roadmap browser check passes for grade comparison, same-paper Math Kangaroo records, high-school route comparison, and course links. The full roadmap browser suite was not rerun to completion. No print-to-PDF review was performed. No private item data was opened. Local-only; no push or deployment.

### 2026-11-03 Grade 7 course links use GFIELD originals

Replaced the Grade 7 Algebra 1 and Geometry checkpoint materials that previously linked to external course pages with the matching GFIELD-original A4 workbooks. The annual-plan references now point to these same courses. Common Core standard references and MAA competition guidance remain separate source links; no course order or grade placement is inferred.

Verification: Grade 3–12 roadmap model tests pass 12/12; focused Chrome checks for the Grade 7 checkpoint links and Grade 6–7 annual-resource links pass 2/2. Internal course links open in the same tab and use the existing keyboard-visible link treatment. No private item data was opened; local only, no push or deployment.

### 2026-11-03 Grade 6 Pre-Algebra path uses GFIELD learning material

Updated the optional Grade 6 annual example to lead with GFIELD's 10 original concept lessons, six reviewed public Grade 6 unit-workbook topics, and the separate 10-question GFIELD AMC 8 practice set. The remaining four Grade 6 workbook drafts are still pending independent review and are not linked as public resources. The SAT foundation stage links to GFIELD ratio/problem-solving concepts and the College Board's official Math question bank. MAA and College Board references remain labeled as sources, not GFIELD-authored material. Replaced displayed AoPS/Beast Academy/PWN labels in the Grade 6 example; the optional enrichment plan stays separate from school placement. Grade 10's final stage still uses the existing generic “proof practice · selected contest problems” resource description; it has not been replaced by a GFIELD workbook claim.

Verification: Grade 3–12 roadmap model tests pass 12/12, including assertions that Grade 6 resources resolve to GFIELD concepts/workbooks and original AMC 8 practice. A focused Chrome annual-plan check passes 1/1; it follows the 6.EE.A concept link and AMC 8 practice link to their actual pages. Local-only; no push, deployment, or Drive sync.

### 2026-11-03 Roadmap grade and contest comparisons rechecked

Rechecked grade-route comparison, manual AMC 10 domain-entry diagnosis, same-paper/same-date contest-record comparison, Math Kangaroo Grade 7–8 paired-paper comparison, upper-grade planning boundaries, and mobile contest labels. Updated two stale browser assertions so they match the current Grade 9 roadmap wording and browser-rendered line breaks; no private diagnostic content was opened.

Verification: focused Chrome checks pass 5/5; roadmap model tests pass 12/12. This verifies the current comparison and manual-diagnostic flows, not a calibrated readiness/placement score. Local-only; no push, deployment, or Drive sync.

### 2026-11-03 Correct Grade 6 public-workbook count and route

Audited the Grade 6 annual-plan wording against the current release inventory. The earlier “10 topic workbooks” label counted private drafts as public resources. Replaced it with the ten public concept lessons and the reviewed public `6.EE.A` workbook (36 items), and linked the lesson and workbook separately. The four unreleased Grade 6 workbook drafts remain pending review and are not offered as public material. Updated the README to state this boundary.

Verification: Grade 3–12 roadmap model tests pass 12/12. Focused Chrome annual-resource check passes 1/1; it follows the 6.EE.A concept link to its lesson, the workbook link to the public unit workbook, and the AMC 8 practice link to its page. `node --check` and CRLF-aware `git diff --check` pass. Local only; no private item data opened, no push, deployment, or Drive sync.

### 2026-11-03 Recheck full roadmap browser suite

The full Grade 3–12 roadmap browser suite exposed one stale course-link test: it expected the Grade 7 Algebra 1 annual-plan link to navigate to the roadmap's inline course section, while the current link correctly opens the standalone GFIELD A4 workbook. Updated the test to verify the actual workbook page and then separately verify the inline course overview. No application behavior changed.

Verification: the full Grade 3–12 model and browser suites pass 51/51. This includes Grade 6 released-material links, Grade 7 Algebra 1/Geometry original workbooks, grade/contest comparisons, contest-record boundaries, mobile layouts, and the 7.NS.A public workbook route. No private diagnostic candidate was opened or modified. Local only; no push, deployment, or Drive sync.

Additional release-boundary check: competition paper-review and practice model/browser suites pass 36/36. The Grade 7 `7.NS.A` public workbook, screener plan/analysis, authoring and release manifests, teacher reports, and scoring-readiness suites pass 61/61. The public contracts continue to show the unit screener as locked and non-placement with teacher reviews pending. This does not inspect, approve, or release private item candidates.

### 2026-11-03 Reconcile Grade 6 public-resource counts across home and course views

Updated the home page, Grade 6 skill map, Pre-Algebra course card, and diagnostic QA notice to distinguish ten public concept lessons from the six reviewed public unit workbooks. The four unreleased workbook drafts are no longer counted as available materials. The diagnostic notice now distinguishes those public study resources from diagnostic-driven assignment, which remains locked. Updated the course-map test for the five Algebra 2 areas and its original workbook route, and made the browser harness use the installed Chrome override with safe cleanup after launch failure.

Verification: course-path model tests pass 2/2 and the full home/SASMO browser suite passes 7/7, including Grade 6 availability copy, direct course links, accessibility, and mobile overflow. The 51/51 Grade 3–12 roadmap suite and 36/36 competition review/practice suite remain passing from the same working version. No private diagnostic item candidate was opened or changed. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Stack fractions in roadmap checkpoint text

The shared fraction renderer was already used by the GFIELD course workbooks and roadmap's `setText` helper, but Grade 7 checkpoint prompts were inserted with `textContent`, leaving any `a/b` math as a slash. Route those checkpoint prompts through the shared renderer so the numerator and denominator stack over a fraction bar; the accessible fraction label remains available. The course workbook browser check also confirms Algebra 1's rational coordinate values render as stacked fractions.

Verification: the full roadmap browser suite passes 39/39, including Algebra 1, Algebra 2, Geometry, Precalculus, Grade 7 checkpoint, and responsive layout checks. Local only; no private candidate data accessed, no push or deployment.

### 2026-11-03 Prealgebra Unit 1 Korean learning objectives

Aligned the optional Prealgebra Unit 1 flow with curriculum wording: “문자를 사용해 대수식을 나타내고,” “식의 값,” “동치인 식,” “대수식 전개,” and “동류항을 결합.” This keeps the six supplied concept steps while making the student-facing labels explicit about the mathematical action and object.

Verification: Grade 3–12 roadmap model suite passes 12/12; the four-viewport (320, 390, 900, 1280px) concept-flow browser check passes 1/1. No placement or diagnostic claim added. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Keep mathematical fractions distinct from counts

Visual review of the full Grade 9 roadmap exposed that the shared math formatter was turning stage progress `1 / 4` into a stacked fraction. Keep stage progress and competition classified/attempted summaries as ordinary count text. Preserve the contest label `AMC 10/12` as slash notation while retaining stacked rendering for actual fractions. Bumped the shared renderer and roadmap script cache keys on all six consumers so open browser tabs fetch the updated code.

Verification: all 39 roadmap browser checks pass, including the 320/390/900/1280px concept flow, stage count, competition count summaries, AMC 10/12 label, and stacked fractions in Algebra 1/2, Geometry, and Precalculus. The roadmap checkpoint routing check passes 1/1 after the new AMC-label assertion. A local 390px Chrome render confirms stage text `단계 1 / 4`, zero fraction nodes in that label, and no horizontal overflow. No private item content was used. Local only; no push or deployment.

### 2026-11-03 Fraction rendering in teacher paper output

The teacher paper-builder regression check revealed that the shared renderer rejected `3/2x` in a coefficient context because it treated the following variable as part of a word boundary. It now renders the unambiguous trailing single-variable form as a stacked `3/2` followed by `x`; explicit compound denominators still use parentheses. Updated the answer-key browser assertion to check accessible fraction readings and preserved units instead of the source slash string, which is no longer visible after formatting. All six shared-renderer consumers now load cache version `20261103-13`.

Verification: teacher paper-builder browser suite passes 12/12, including question search/selection, actual stacked answer choices, separate answer-key fractions, A4 page fitting, and mobile/tablet overflow. No diagnostic candidate content or learner records were used. Local only; no push or deployment.

### 2026-11-03 Stack fractions in Grade 7 rate diagrams

Extended the fraction-bar treatment into the Grade 7 `7.RP.A.1` unit-rate diagram. Its distance and time quantities now use stacked numerator/denominator markup, matching the prompt and answer choices; the `km/h` unit label remains conventional slash notation. Updated the public workbook cache keys and added a browser regression assertion for the printed question diagram.

Verification: teacher paper-builder browser suite passes 12/12. A print-media A4 render of the public `g7rpa-w01` item visually confirms both diagram fractions are stacked and legible without clipping. Local only; no private diagnostic content used, no push, deployment, or Drive sync.

### 2026-11-03 Preserve multi-character units in shared fraction rendering

Cross-course A4 visual review found the shared fraction renderer splitting the Algebra 1 unit rate `달러/km` after the first denominator letter, producing a misleading stacked fragment. Restricted the optional trailing-variable case to numeric or parenthesized denominators; `3/2x` remains a stacked coefficient while unit text stays intact. Bumped all six HTML consumers to math-renderer cache version `20261103-14` and added a regression case for `달러/km`.

Verification: Grade 3–12 roadmap, teacher paper builder, Algebra 1, Geometry, Algebra 2, and Precalculus model/browser suites pass 59/59. Print-media A4 samples across the four original course workbooks show stacked fractions without page overflow; a fresh Algebra 1 teacher page confirms `달러/km` stays intact and coordinates render as stacked fractions. Local-only; no private item content used, no push, deployment, or Drive sync.

### 2026-11-03 Math fraction display and 2027 AIME reference

Routed concept-flow headings and steps through the shared math-text renderer, so actual numeric or algebraic fractions use a stacked numerator, fraction bar, and denominator instead of slash text. Existing labels such as AMC 10/12 and stage counts remain ordinary text. The Grade 8 and Grade 10 AIME practice stage now links to the official MAA 2027 eligibility page and distinguishes AIME-style study from exam eligibility; the note is explicitly tied to the 2027 U.S./Canada rules and directs other years/regions to their organizer.

Verification: Grade 3–12 roadmap model tests pass 12/12 and browser tests pass 39/39, including Grade 7 fraction checkpoints, AMC 10/12 notation, concept flows, and responsive layouts. `node --check` and CRLF-aware `git diff --check` pass. Local only; no push, deployment, or Drive sync.

### 2026-11-03 live Grade 7 fraction and Grade 9 route check

Opened the current local Grade 7 `7.NS.A` student workbook in Chrome at 390×844. The page rendered MathML fractions with stacked numerator and denominator (`mfrac` elements present), preserved the progress count as `0 / 36`, reported no page errors, and stayed at 390/390 document width. Opened the inferred Grade 9 route at 1280×900 and 390×844: both sizes retained the “학교 과목 확인” label and school-sequence note, with no horizontal overflow or page errors. This is a live screen render, not a saved-PDF review.

Checked Claude Code authentication after the prior review attempt: the CLI remains logged out. No candidate content was sent. The Grade 7 private diagnostic and AMC R6 independent-review gates remain open.

### 2026-11-03 Grade 7 NS.A roadmap now opens GFIELD material

Removed the two FlippedMath lesson links from the Grade 7 `7.NS.A` checkpoint now that GFIELD's own student workbook is available. Kept the Common Core source link for standards scope; the separate student action opens the GFIELD 36-question workbook in Korean with A4 selected. The external FlippedMath lesson pages remain source examples in the handoff only and are not the learner destination.

Verification: roadmap model tests pass 12/12 and browser tests pass 39/39. In a live 390×844 Chrome session, the checkpoint exposed only the official standards link plus the local GFIELD workbook action; opening it loaded all 36 questions at 390/390 document width with no page errors. `git diff --check` passes. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Grade 7 AMC 10 manual-diagnostic path

Ran the public Grade 7 AMC 10 flow in a temporary 390px Chrome session with synthetic domain counts only. The selector exposes AMC 10, renders separate Algebra, Number Theory, Geometry, and Combinatorics rows, produces a descriptive partial result, and the item-review link opens `competition-paper-review.html?grade=7&program=amc10`. The report states that entered domain rates do not yield an official score, skill level, eligibility, qualification, or course decision. Document width stayed 390/390; no browser errors occurred. No learner record or private candidate content was used, and no input was saved.

### 2026-11-03 Grade 7 AMC 10 concept practice and stacked fractions

Added a GFIELD-authored AMC 10 topic-practice page and linked it from the Grade 7 optional 4–6 month enrichment route. The 12 original questions cover algebra, number theory, geometry, counting, and probability; each includes a hint, worked solution, and a question about the reasoning. The page separates concept/type/connection practice from official-paper timing, links MAA for the published AMC scope, and states that the practice does not determine skill, placement, score, or qualification. No contest questions were copied. Fraction answers and worked calculations render with stacked numerator, fraction bar, and denominator; literal progress counts and unit/contest slash text remain unchanged.

Verification: live local browser shows all 12 questions and 60 choices, and computed fraction layout includes a visible 1px numerator rule. Screenshot review confirms stacked probability choices. A wrong answer leaves remaining choices available; a correct retry updates progress; the topic filter works and answered state persists after returning to all topics. The current browser layout had no horizontal overflow at 1265px desktop and 375px mobile. Added a browser regression assertion for the fraction bar. Automated Node tests were not run because Node/npm/bun are unavailable in this Mac shell. No private candidate content was opened. Local only; no push, deployment, or Drive sync.

Follow-up verification on this Mac supersedes the runner note above: the bundled ChatGPT Node 24 and Playwright 1.62.1 were found and used with the installed Chrome executable. The current full roadmap model/browser suite passes 53/53.

### 2026-11-03 Original AIME-style practice path

Added `boarding-school-math/aime-practice.html` with 12 original GFIELD-created short-response problems across Algebra, Number Theory, Geometry, and Counting. The concept → type → connection sequence is labeled as a study structure, not an AIME level. Each prompt has a 0–999 integer answer field, retryable self-check, hint, worked solution, and connection question. Actual fractions in worked solutions use the shared stacked numerator/bar/denominator renderer. Domain and stage filters work; attempt state stays in memory only and is not a learner record. Grade 8 AIME enrichment and Grade 10 AIME-preparation course stages now open this local page. MAA is linked only for the published response format and contest/eligibility information; this page does not reproduce official timing or question count and cannot diagnose ability, placement, or eligibility.

The answer sum for multiples of 3 or 5 was caught during solution review and corrected to 2,418 before final validation. Browser checks confirm all 12 expected answer values, input bounds, retry, filters, hint/solution disclosures, fraction display, and desktop/mobile overflow. The full Grade 3–12 roadmap model/browser and AIME page browser suites pass 53/53. A fresh 1280px render was visually inspected; the 390px render and no-overflow behavior were checked in browser automation. No private Grade 7 candidate content or learner records were opened. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Preserve grade context across contest-practice routes

The AMC 10 original practice route now carries the learner's selected Grade 7 or 8 context into its roadmap and item-review links. The shared AIME-style practice page carries Grade 8 or 10 context and switches its related AMC link to AMC 10 topic practice or Grade 10 AMC 12 paper review accordingly. Annual and stage links now pass the selected grade explicitly; the practice bank remains shared across grades without implying placement or readiness.

Verification: tested all four grade contexts, related links, and return labels. A stale browser expectation for the Grade 7 query string was corrected. The full Grade 3–12 roadmap model/browser plus AIME page browser suite passes 54/54. `node --check` and `git diff --check` pass. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Show AIME practice fractions with a fraction bar

The AIME practice page loaded the shared math-text renderer but omitted its stylesheet, so fractions did not receive the stacked numerator, bar, and denominator presentation. Added the shared fraction CSS and browser assertions for both inline-grid stacking and a visible numerator border.

Verification: the AIME practice browser test passes 1/1, including actual rendered fraction styles, answer validation, filters, explanations, and responsive layout. `git diff --check` passes. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Add manual AIME paper review and same-paper grade comparison

Added an optional 15-item AIME review choice to Grade 8+ contest diagnostics, based on the current MAA question/response format. The entry is for a user-marked AIME or personal practice set; the interface links the official MAA page and explicitly does not decide invitation, eligibility, or selection. It uses the existing four-area review taxonomy, stores only aggregate marks, and produces no AIME score or level. Grade comparisons require same date and paper memo and remain unadjusted descriptive summaries. Local-record validation accepts AIME only for Grade 8+ and retains no response-level data.

Verification: roadmap, paper-review analysis, and local-record model tests pass 40/40. Competition paper-review browser suite passes 19/19, including Grade 8/9 same-date/same-paper comparison, no AIME score estimate, MAA source visibility, and answer-free saved summaries. Official format reference checked at https://maa.org/maa-invitational-competitions/ on 2026-11-03. No private diagnostic items or learner records were used. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Current high-school course and comparison audit

Rechecked the active public routes after the local Algebra 2, Geometry, and Precalculus workbooks were added. Grade 8 optional Algebra 2/Geometry, inferred Grade 9 Algebra 2/Geometry/Precalculus, and Grade 10 Precalculus resources now resolve to GFIELD-authored workbooks; remaining outside links are official standards, assessment practice, or contest organizer references. Grade-to-grade comparison keeps inferred plans labeled, compares MAP RIT only on the same vertical scale, keeps CTP/SSAT/ISEE source values separate, and requires a matching date and paper memo for contest marks. No numeric grade band or course-placement verdict is derived from those records.

Verification: the full roadmap, high-school course model, and course-pathway/browser suites pass 59/59 on the current Mac worktree, including Algebra 2/Geometry/Precalculus workbook routes and comparison behavior. The AIME-specific competition browser suite independently passes 19/19. No private diagnostic candidates or student records were accessed. Local only; no push, deployment, or Drive sync.

### 2026-11-03 Review stacked fractions in A4 workbook output

Visually reviewed fresh Chromium print-media captures from the public Pre-Algebra student workbook cover and a fraction lesson, plus the matching teacher solution page. Fractions display with a stacked numerator, visible horizontal bar, and denominator in student prompts and teacher explanations. Text is legible with no clipping or overlapping in the sampled pages. The cover retains the name/class/date fields and standards note. This was a visual sample of the rendered pages, not a saved or distributed PDF; the lesson page has generous unused writing area by design.

Verification: captures `/tmp/gfield-prealgebra-a4-student-page1.png`, `/tmp/gfield-prealgebra-a4-student-fraction.png`, and `/tmp/gfield-prealgebra-a4-teacher-fraction.png` reviewed individually. The relevant current roadmap, Pre-Algebra, course-pathway, and paper-builder browser/model suite passes 75/75; JavaScript syntax and `git diff --check` pass. No private diagnostic items or learner records were used. Local only; no push, deployment, or Drive sync.

Follow-up: created temporary Chromium A4 PDFs for the Pre-Algebra student and teacher editions and rendered page 5 from each. Both are true A4 (594.96 × 841.92 pt), 59 pages, with stacked fractions and their bars intact on the printed lesson and worked solution; the text is legible and the page number is present. These are QA outputs in `/tmp`, not publication files. Also re-ran the updated Grade 3–12 roadmap model/browser, learning-plan browser, and course-pathway suites: 68/68 pass. Fresh 390px screenshots of the Grade 7, 8, and 10 annual-plan sections show the revised copy and linked materials without card overflow or browser errors; the page-width assertions remain zero-overflow. No private candidate content or learner records were used.

### 2026-11-03 Check public contest review against current organizer rules

Compared the published competition profiles and learner-facing review flow against the current official MAA 2026–27 rules (updated 2026-10-30), MAA AMC overview, and Math Kangaroo USA's format and scoring pages. The current model matches AMC 8/10/12 question counts, durations, age/grade limits, topic scope, and scoring; the AIME progress note remains cycle- and region-specific. Math Kangaroo keeps paired question-paper bands separate from official per-grade rankings and accepts a reported within-grade percentile instead of manufacturing a GFIELD percentile. No model change was needed.

The targeted contest and route regression initially found one stale AIME browser assertion: it expected an older comparison sentence. Updated the test to assert the current, more explicit message that records are paired by entered date/memo and that same paper identity, difficulty adjustment, and growth/level are not verified or inferred.

Verification: competition-paper-review browser, contest-analysis, AMC-score-history, competition-profile, and competition-practice suites pass 48/48 on current Chrome. Official references: https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf (2026–27 MAA rules, updated 2026-10-30), https://maa.org/student-programs/amc/, https://mathkangaroo.org/mks/faqs/about-the-test/, and https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/. No private item content or learner record was accessed. Local only; no external API, push, deployment, or Drive sync.

Revalidated the public Grade 7 `7.NS.A` assessment and learning contract on the same branch: diagnostic engine, learning-delivery and item-release contracts, screener plan/authoring/analysis/report/scoring/readiness/release manifests, and the student unit workbook pass 80/80. The tests keep the 18-slot diagnostic locked and answer-free, require bound teacher review, reject automatic placement, and verify the separate public workbook. Private revision-11 content was not opened or changed; independent review, pilot, and release authorization remain open.

Additional print QA on the released public Grade 7 `7.NS.A` workbook generated temporary Korean A4 student and teacher PDFs in `/tmp`. The student PDF has 12 pages; the teacher edition has 20. Rendered page 4 from each: signed fractions in prompts, choices, diagrams, and worked teacher solutions retain stacked numerator/bar/denominator layout with no clipping or page overflow. The full unit-workbook browser suite passes 50/50, including all three locales, both audiences, A4/Letter print layout, and checks for slash-form numeric fractions. These are disposable QA files, not distribution copies.

### 2026-11-03 Grade-comparison display audit

Used synthetic, unsaved MAP Growth examples to inspect the Grade 7/8 plan and evidence comparison at 1280px and 390px. The screen keeps the side-by-side course roadmap separate from the entered results; it shows same-scale RIT difference and only shows percentile-point difference when norm year, season, and instructional week match. The copy asks the family to verify that both records belong to the same learner and says the comparisons do not determine expected growth, mastery, level, or course placement. Other assessment sources and contest records remain separate panels. Both widths had no page overflow or browser errors; no learner data was entered or persisted.

### 2026-11-03 Grade 10 proof-writing workbook

Added an original GFIELD proof-writing workbook for the Grade 10 10–12 month stage and linked it from that annual-plan period. The student and teacher editions share eight prompts covering direct proof, inequality reasoning, contrapositive, divisibility, counterexample, triangle congruence, coordinate geometry, and contradiction. Student responses are not saved or scored. The teacher edition presents one model explanation per prompt; it is not a unique required solution. The roadmap now names the stage “주장을 근거로 설명하기” and describes its focus using claim, evidence, counterexample, and proof strategy language.

Verification: Grade roadmap model tests pass 12/12 and the full Grade 3–12 browser suite passes 44/44 (56/56 total across model and browser suites). The annual-plan link, student/teacher switch, five stacked mathematical fractions, and no page overflow at 1280px or 390px are covered. Student and teacher A4 PDFs both render as 3 pages; the student edition has writing space and the teacher edition shows solutions. Printed coordinate midpoint and rational-number examples use stacked fractions. Visual review at desktop, mobile, and PDF found no clipping; print layout uses two questions on page one and four on page two. No learner assessment or private candidate content was used. Local only; no push, deployment, Drive sync, or external API use.

Follow-up math review: made the nonzero-divisor condition explicit in the divisibility claim and model proof (“0이 아닌 정수 d”). Grade roadmap model tests still pass 12/12 and the focused student/teacher workbook browser test passes 1/1.

Open project gates remain unchanged: the private Grade 7 7.NS.A diagnostic is locked pending independent review, pilot, immutable release, and release authorization; the private Grade 7 AMC 8 R6 candidate remains locked pending its independent-review path. Continue public roadmap and original learning-resource work without opening or sending private candidate text.

### 2026-11-03 Grade 10 growth-map SAT links and Grade 7 fraction display

Connected the Grade 10 growth-map stage “필요한 실전 연습” to the same SAT resources shown in the Grade 10 annual plan: GFIELD SAT foundation practice, the original Precalculus workbook, Khan Academy Digital SAT, College Board Bluebook, and the College Board question bank. Kept the MAA AIME and invitational references and the eligibility note in that stage. Added model and browser regressions for matching destinations and mobile overflow. Confirmed the opened Grade 7 roadmap already displays its two mathematical fractions as stacked numerator/bar/denominator; count text such as `0 / 36` remains count notation.

Verification: Grade roadmap model/browser suites pass 56/56. A 390px Chrome render of Grade 10 stage 3 shows all seven references and the AIME eligibility note without page overflow or browser errors. The current Grade 7 `?grade=7&program=kangaroo` screen has no visible slash-form numeric fractions; its fraction nodes are stacked, and the fraction suite passes. JavaScript syntax and CRLF-aware `git diff --check` pass. Local only; no private diagnostic content accessed, no push, deployment, Drive sync, or external API call.

Follow-up: aligned the Grade 8 AMC 10 map step with the MAA's official AMC scope page, and the Grade 10 AIME map step with the same AIME eligibility and invitational references used in its annual plan. The mobile reference test verifies the labels, destinations, external-link handling, and no-overflow behavior. Grade roadmap model tests pass 12/12 and the targeted map browser test passes 1/1. Local only; no push or deployment.

Follow-up: added the GFIELD Algebra 2 workbook as an optional “필요한 단원 선택” resource beside Geometry in the inferred Grade 9 map, matching the annual-plan links while keeping the school-course-order note. Grade roadmap model tests pass 12/12 and the targeted mobile map browser test passes 1/1. Local only; no push or deployment.

### 2026-11-03 AMC reflection prompts

Added an optional “풀이 뒤에 한 번 더 생각하기” panel to the GFIELD AMC 10 and AIME-style practice pages, using the supplied coaching prompts about choice of method, alternate approaches, changing a condition, and changing the numbers. The panel is closed by default and does not record responses. It complements the existing item-specific connection questions and keeps “개념 → 유형 → 연결 → 실전” visible.

Verification: the targeted AMC 10 roadmap/practice test and AIME browser test pass 2/2, including prompt contents, disclosure behavior, stacked fractions, answers, and 390px no-overflow. Fresh mobile captures of both opened reflection panels show legible single-column prompts and no page errors. Local only; no private candidate content, push, deployment, or external API use.

### 2026-11-03 Contest-practice visual alignment and fraction check

Aligned the AMC 10 and AIME practice screens with the GFIELD growth-map plum/lilac palette. Styled the roadmap return link as a clear button, added matching keyboard-focus and selected-state colors, and corrected the AMC mobile intro so the title and source note use a single column. Korean text now wraps at word boundaries on narrow screens, and the AMC answered-count stays on one line. Kept green/red feedback colors for answer status.

The user's fraction-format request was verified against the rendered Grade 7 AMC practice: mathematical fractions use stacked numerator, horizontal bar, and denominator; a mobile viewport capture confirms the fraction form. Progress values such as `0 / 12` remain count notation. The existing shared renderers also cover the GFIELD Algebra 1, Pre-Algebra, Algebra 2, Geometry, Precalculus, workbook, and A4 views.

Verification: the targeted Grade 7 AMC browser test and AIME browser test pass 2/2, including fraction-bar, palette, focus, route, answer, and mobile layout assertions. Captures `/tmp/gfield-amc10-fraction-inline.png`, `/tmp/gfield-amc10-mobile-toolbar.png`, and `/tmp/gfield-amc10-desktop.png` reviewed. `git diff --check` passes. No private assessment item content or learner data was used. Local only; no push, deployment, Drive sync, or external API use.

Follow-up: connected AMC 10's item, answer-choice, hint, and explanation text to the shared math-text renderer. Mathematical fractions keep a stacked numerator, fraction bar, and denominator, with a Korean accessible label; question-progress counts retain slash count notation. The fallback remains escaped text if the shared renderer is unavailable. No item content changed. Verification on this refactor: the Grade 7 roadmap-to-AMC practice browser test passes 1/1; `/tmp/gfield-amc10-fraction-current.png` shows all five probability choices as actual stacked fractions in Chrome. Local code syntax and diff checks pass; no private content was used.

### 2026-11-03 Pre-Algebra expression wording

Replaced the Unit 1 lesson label “문장을 변수식으로 번역하기” with “문장으로 제시된 상황을 대수식으로 나타내기” in the GFIELD course, Grade 6–7 pathway, and roadmap flow. The new label describes the student action in the Common Core 6.EE.A.2/.2.a wording: read/write expressions and record operations with numbers and variables. The task examples still ask learners to identify the quantities and relationship, write the expression, and evaluate it; no item scope or answer changed. Source: https://www.thecorestandards.org/Math/Content/6/EE/ .

Verification: Pre-Algebra course plus Grade 3–12 roadmap model tests pass 17/17. The mobile Pre-Algebra route browser test passes 1/1, including the synchronized six-step labels, resource links, no horizontal overflow, and no browser errors. No private diagnostic content or learner data was accessed. Local only; no push, deployment, Drive sync, or external API use.

### 2026-11-03 Teacher question-bank visual alignment

Aligned the question-finding and A4 paper-builder interface with the GFIELD plum/lilac palette. Kept the Tabler/Carbon-inspired desktop layout: filters, searchable list, live item preview, and paper settings remain visible together. On phones, the detailed topic list starts collapsed with its current selection and count visible; applying a topic filter closes the list and moves keyboard focus to the results heading. Resizing between phone and desktop restores the appropriate default state. The named “블루 라인” printed-cover option remains blue; default UI and the geometry-cover variant use the brand accent.

Verification: the full paper-builder browser suite passes 12/12, including the mobile filter interaction, accessible focus transition, A4 answer separation and pagination. Fresh 1440px and 390px captures `/tmp/gfield-paper-builder-plum-desktop.png`, `/tmp/gfield-paper-builder-plum-mobile.png`, and `/tmp/gfield-paper-builder-plum-mobile-filters.png` were reviewed. Print-media captures of the geometry cover, a two-question A4 sheet, and the separate one-page answer key were also reviewed; all pages fit their A4 boxes without overflow, fractions remain stacked, and brand accents render in plum. No page errors or horizontal overflow; public item count and private-diagnostic exclusion are unchanged. No private candidate or learner record was accessed. Local only; no push, deployment, Drive sync, or external API use.

### 2026-11-03 Contest review palette alignment

Aligned the contest-paper review and score-history accents with the GFIELD plum/lilac tokens: active navigation, section labels, mark numbers, source notes, actions, score estimates, domain summaries, saved review values, and keyboard focus. Correct/incorrect and success/error colors retain their meanings. The markup and diagnostic/scoring logic are unchanged.

Verification: inspected Chromium renders at 1440×960 and 390×844. The `competition-paper-review-browser.test.cjs` suite passes 19/19, covering marking, result summaries, local save/history, mobile rows, keyboard focus, score-history import/export, and no horizontal overflow. `git diff --check` passes. No private item content or learner result was used; no publishing or external sync.

### 2026-11-03 School assessment comparison visual alignment

Aligned the external score and course comparison screen with GFIELD plum/lilac: replaced the residual blue and green kicker colors, moved the hero to deep plum, changed its oversize serif headings to the page sans-serif, and softened the form/result surfaces with rounded cards and inputs. Focus indicators and actions use the brand accent; reported-score success/error meanings remain semantic. Form fields, comparison logic, and local record behavior did not change.

Verification: inspected Chromium renders at 1440×960 and 390×844; the mobile heading stays in two readable lines. The `assessment-entry-browser.test.cjs` suite passes 10/10, including saved-result handling, school-placement boundaries, high-school course selection, MAP context, ISEE reporting, mobile layout, and print restrictions. Captures `/tmp/gfield-assessment-final-desktop.png` and `/tmp/gfield-assessment-final-mobile.png` reviewed. No student record or private candidate content used; local only.

### 2026-11-03 Keep the grade-comparison bridge out of fraction rendering

The Grade 7→8 comparison bridge joined two grade descriptions with `/`. The shared math renderer interpreted the Korean word before the separator and the next grade number as a fraction, so the 8 appeared stacked under the preceding text. Replaced the separator with a centered dot and added a browser assertion that this curriculum bridge contains no mathematical-fraction node.

Verification: Grade 3–12 roadmap/model tests pass 12/12; the full roadmap browser suite passes 44/44, including desktop/mobile grade comparison, matched-source assessment records, and the Math Kangaroo Grade 7–8 paper comparison. Fresh 1440px and 390px renders show both grade paths legibly, no injected fraction node, no page overflow, and no browser errors. Captures `/tmp/gfield-grade-comparison-fixed-1440.png` and `/tmp/gfield-grade-comparison-fixed-390.png` reviewed. No student data or private candidate content was used. Local only; no push, deployment, Drive sync, or external API use.

### 2026-11-03 Roadmap assessment flow uses GFIELD materials

Removed the roadmap's calls to enter school Placement Test, MAP Growth, CTP, SSAT, or ISEE results. The learner card and Grade 3–12 comparison now link only to available GFIELD-authored workbooks and practice sets; grades without released in-house material say so. Kept contest-paper review in its separate competition section. Existing external-score entry code remains outside this roadmap flow and is no longer linked from it. The current linked resources are practice materials, not a full timed mock exam or a normed grade comparison.

Verification: Grade 3–12 roadmap model tests pass 12/12; the complete roadmap browser suite passes 37/37. The new browser regression checks the Grade 7/8 GFIELD resource lists, absence of school-score links/labels, and the honest empty state for Grade 3. Fresh local Chrome renders at 1440px and 390px show the side-by-side GFIELD resources with no overflow or page errors. Captures `/tmp/gfield-grade-comparison-own-practice-1440.png` and `/tmp/gfield-grade-comparison-own-practice-390.png` reviewed. No student records or private diagnostic content were used. Local only; no push, deployment, Drive sync, or external API use.

Next: author and independently verify the first GFIELD timed mock exam and its answer/skill report before adding result history or cross-grade score comparisons. Do not reuse the locked Grade 7 private screener or claim a grade rank from an uncalibrated mock.

### 2026-11-03 GFIELD Grade 7 `7.NS.A` unit mock, first version

Responding to the clarification that families should take GFIELD's own mock exam rather than enter school results, added `grade7-ns-a-mock-exam.html` and its original 14-item bank. The 40-minute session samples rational-number addition/subtraction including number-line movement, multiplication/division and fraction-to-repeating-decimal conversion, plus multi-operation contexts under `7.NS.A.1–3`; answers and explanations stay hidden until submission. Results show this attempt's raw correct count, standard-tag counts, each response, and worked reasoning, then offer a direct link to the matching GFIELD unit workbook. The mock requests no name, school, or school score and stores no attempt. The roadmap's Grade 7 lead action now opens this mock. The grade-pair panel lists it as a GFIELD resource and says results are comparable only after a shared, reviewed basis exists. The mock links the official [Common Core Grade 7 Number System standard](https://www.thecorestandards.org/Math/Content/7/NS/) as the scope reference.

This is a unit mock prototype, not a full Grade 7 placement exam, calibrated level comparison, or release-approved diagnostic. The private `7.NS.A` screener and its items were not opened or reused. No learner or school result was used. Independent educator/content review and a pilot remain before interpreting scores beyond this form.

Verification: original item/answer/standard contract and browser flows pass 3/3; the complete Grade 3–12 roadmap browser suite passes 37/37. Local Chrome renders at 1440px and 390px were reviewed for start, exam, and results states: stacked fractions render as actual numerator/fraction-bar/denominator forms; page widths are 1440/1440 and 390/390; no browser errors. The final scope additions are covered by the rerun mock suite. `git diff --check` passes. Local only; no external API, publishing, push, or cloud sync.

Next: independent review of the public mock's math, language, answer choices, and age fit; then define reviewed same-scope mock forms before adding cross-grade score comparison. Build competition diagnosis as its own GFIELD assessment path with a separate reviewed item bank; do not call existing topic practice a mock or use contest scores as school-grade placement.

### 2026-11-04 GFIELD mock results feed the roadmap

Removed the home-screen school/admissions-score entry as the diagnostic call to action. Selecting Grade 7 opens the GFIELD-authored `7.NS.A` mock; other grades open their GFIELD roadmap materials. Submitting the mock stores up to 20 local summaries on this browser/device: raw correct/answered counts, the three `7.NS.A` standard counts, and labels for concepts to review. It does not store a learner name, school score, or selected item answers. The roadmap now shows the latest attempt, per-standard counts, up to three review concepts, and a clear-history control. If the same form is retaken, it may show the raw change with an explicit memory-effect caveat; it does not convert that change to a grade, rank, or mastery claim. The result page links back to this record and the matching GFIELD workbook. Existing external assessment code remains outside the home and boarding-roadmap diagnostic path; it is not used by this mock.

Verification: mock content, persistence sanitization, result-to-roadmap mobile flow, and incomplete responses pass 24/24 focused tests. The home directory's Grade 7 mock route and related course links pass the focused browser test; the Grade 3–12 roadmap test for GFIELD-authored practice routes passes. JS syntax checks and `git diff --check` pass. A stale course-link assertion in the home test was updated to the current Pre-Algebra route and current workbook count. `raw_youtube.txt` is user data and remains untracked/untouched. Local only; no API, push, sync, or deployment.

Next: build the next GFIELD-authored timed mock from the current curriculum roadmap, then add cross-grade level comparisons only after parallel forms have been independently reviewed and share a defensible score scale. Competition diagnosis remains a separate deliverable with its own GFIELD-written, reviewed item bank.

### 2026-11-04 GFIELD Grade 7 proportional mock and mock-only roadmap

Added a second original Grade 7 timed form for Common Core `7.RP.A.1–3` (unit rates, proportional relationships, and multistep percent contexts): 14 multiple-choice items, 40 minutes, answer explanations, and topic tags. The shared Grade 7 mock runner and local aggregate record now accept both `7.NS.A` and `7.RP.A`; the roadmap identifies the exam title and only compares retakes of the same form. No name, school result, outside contest result, or selected response is collected. Results remain local to the device.

The boarding roadmap no longer presents the direct-entry form or saved comparison for outside contest-paper results. Its Grade 7 mock catalog links the two GFIELD unit mocks and labels the separate 10-item AMC 8 set as topic practice, not as a mock exam or an AMC score diagnostic. Other grades see an empty state until their own GFIELD exams are prepared; the roadmap does not request school or contest scores as a substitute. The separate assessment/review tools remain outside this boarding-roadmap mock flow.

Verification: prior focused local-record and mock browser runs passed 27/27 before the latest UI copy change. In this turn, the Mac shell had no Node CLI, so the full repository test command could not be launched. Used the available Playwright runtime against the live localhost preview to verify Grade 7 catalog links, zero visible score-entry fields, hidden old comparison panels, Grade 9 empty state, 390px/1280px no-overflow, the 14-item `7.RP.A` form, stacked fractions, a complete 14/14 submission, local aggregate save, and display of the saved result on the roadmap. No browser errors. Changed JavaScript and browser-test files pass `vm.Script` syntax checks; `git diff --check` passes. No external API, push, deployment, or Drive sync.

Next: independently review both public mock banks for mathematical accuracy, language, and age fit; then create a separate GFIELD-authored AMC 8 diagnostic form. Keep results descriptive until comparable forms are reviewed and a score scale is calibrated. Do not reuse the locked private `7.NS.A` screener or imply school placement, contest rank, AMC qualification, or AIME selection from these forms.

### 2026-11-04 GFIELD Grade 7 AMC 8 style mock and mock-only competition flow

Added an original 25-question, 40-minute Grade 7 AMC 8-style GFIELD mock across five areas: number/ratio, algebra/patterns, geometry/coordinates, counting/probability, and integers/data. The form follows the public AMC 8 question-count/time format as a reference, but uses GFIELD-written questions and is not an official AMC paper. It reports only the learner's raw result on this form and five domain counts; it does not convert those results to an AMC score, contest rank, school grade, AMC 10 qualification, or AIME eligibility. Results are saved as an answer-safe aggregate in the local device record. A separate ten-item GFIELD topic set remains labeled as practice rather than a mock.

The Grade 7 roadmap now links both unit mocks, the new competition-style mock, and the separate practice set. At this checkpoint, the old external contest score-entry and comparison panels were hidden in this roadmap; the 2026-11-04 mock-only correction below removes them entirely. Other grades see the own-material preparation state rather than a score-entry substitute. The mock runner supports a per-form next-study link so this competition result leads to GFIELD AMC 8 practice.

Verification: the focused result-storage suite passes 22/22, the combined Grade 7 unit/AMC 8 mock suite passes 8/8, and the two changed roadmap-browser checks pass 2/2. Tests ran with the ChatGPT-bundled Node/Playwright runtime and installed Chrome; the full repository suite was not run. Changed JavaScript and test files pass `vm.Script` syntax checks; `git diff --check` passes. A separate local browser pass completed all 25 items at 25/25 and a partial mobile attempt at 4/25 from five answered items; both showed the five domain summaries and saved only an aggregate. The saved summary appeared on the Grade 7 roadmap. At 390px and 1280px the mock/roadmap have no horizontal overflow; Grade 9 hides the Grade 7 mock catalog; no visible school/contest result fields or browser errors were found. `raw_youtube.txt` is untracked user data and was left untouched. No Claude/API calls, Drive sync, push, publication, or deployment.

Next: educator review of the GFIELD AMC 8-style items and their age/difficulty fit; then author another independent form and pilot both before building any comparable level bands. A single 25-item form can describe this attempt by topic, but cannot support cross-grade ranks or contest-readiness claims. Continue the same GFIELD-mock-only flow for later AMC 10/AIME paths using separate original banks and review gates.

### 2026-11-04 AMC 8 style mock, second form and format correction

Reviewing the first GFIELD competition mock against MAA's public AMC 8 format exposed two differences: it had four choices instead of five and kept each topic in one consecutive block. Kept the first attempt's local history valid under its original form ID, and authored a separately versioned second form rather than silently changing the meaning of the first score. Form 2 has 25 new GFIELD-written items, five A–E choices per item, 40 minutes, five domain totals, and a planned easy-to-challenging sequence with domains interleaved. It adds estimation, proportional reasoning, Pythagorean geometry, spatial visualization, probability/counting, and three accessible data tables. Its results remain raw GFIELD mock results, not AMC scores, ranks, qualification, school placement, or calibrated grade bands. Official format/topic reference: https://maa.org/student-programs/amc/ and MAA 2023 AMC 8 sample PDF https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf.

The shared mock runner now supports five choices and accessible tables. The result sanitizer uses the v2 form's explicit item-to-domain map, while retaining the v1 map and historical summaries. The roadmap card identifies Form 2. No external school or contest score entry was reintroduced.

Verification: local-record suite 22/22, Grade 7 mock suite 8/8, and the two changed roadmap browser checks 2/2 pass. Chromium renders show A–E, data tables, stacked fraction notation, the results-by-domain view, and no page errors. Mobile at 390px and desktop at 1280px show no horizontal overflow. JavaScript/test syntax checks and `git diff --check` pass. The full repository suite was not run. `raw_youtube.txt` remains untouched and untracked. Local only; no API, Drive sync, push, publication, or deployment.

Next: independently review the two public GFIELD mock forms for mathematical accuracy, Korean language, age fit, and intended item difficulty; pilot the second form before interpreting its difficulty bands. The bands are authoring structure only and are not reported as calibrated difficulty. Cross-grade competition comparisons still need same-form evidence across grades and an explicit reference population; do not infer percentiles or qualification from this local mock history.


### 2026-11-04 Roadmap diagnosis is GFIELD-mock-only

After the user clarified that learners should take GFIELD-created mocks rather than enter school or outside contest results, removed the old roadmap score-entry form, external score-summary panel, and cross-grade contest record/percentile comparison implementation. The competition section now presents the GFIELD mock catalog and saved GFIELD mock summaries only. Grade comparison remains a side-by-side curriculum path; its note says score-band comparisons will appear only for GFIELD mocks reviewed on a common basis. The Grade 11–12 roadmap examples now refer to GFIELD mock results for concept checks rather than transcripts. Updated navigation from “경시 기록” to “모의고사.”

Verification: combined focused tests pass 67/67 (`grade7-ns-a-mock-exam`, `gmap-local-learning-record`, and `boarding-roadmap-browser`) using the ChatGPT-bundled Node/Playwright runtime and installed Chrome. Browser coverage confirms the mock catalog, saved mock flow, cross-grade curriculum comparison, no assessment input controls, and mobile layouts. A full repository suite was not run. `raw_youtube.txt` remains untracked and untouched. This is local only; no API, Drive sync, push, publication, or deployment.

Remaining for calibrated grade/competition bands: author GFIELD mock forms for the other grades and relevant pathways, independently review item accuracy and age fit, pilot forms, and establish a common rubric/reference population before assigning comparative bands. Current results describe the learner's performance on the specific GFIELD mock and identify review topics; they are not grade ranks, school placement, AMC qualification, or AIME predictions.

### 2026-11-04 Competition roadmap starts from official original papers

The user clarified the competition sequence: use an original official paper first because a timed attempt against the actual contest format and its official standards is a meaningful level signal; follow with GFIELD mocks to locate concepts to review. Updated the roadmap sequence and added official source links for the 2023 AMC 8 paper/solutions, 2022 AMC 10 A paper/solutions, current AMC scope/eligibility, AIME current invitation/qualification guidance, and official Math Kangaroo Grade 7–8 past papers. The links open at the source; original problems and solutions are not copied into GFIELD. GFIELD mock results remain separate and local. No school transcript or outside score-entry form was added.

MAA's currently published AIME qualification criteria for the 2027 cycle list 100+ on AMC 10 and 85+ on AMC 12, with other eligibility requirements; the link opens the current MAA page because thresholds and administration can change. AMC 8/10 format and sample-paper links come from MAA; Math Kangaroo grade-band past papers link to its official practice page.

Verification: roadmap browser suite 37/37 passes, including mobile/desktop overflow and link/order assertions for official paper first then GFIELD mock. Fresh Chromium captures `/tmp/gfield-official-first-desktop.png` (1280px) and `/tmp/gfield-official-first-mobile.png` (390px) were visually reviewed; source links render as three columns on desktop and one column on mobile, with no clipping, page errors, or horizontal overflow. `git diff --check` passes. No original paper content was downloaded, OCRed, stored, or copied into the app. Local only; no API, Drive sync, push, publication, or deployment. `raw_youtube.txt` remains untracked and untouched.


### 2026-11-04 AMC original-paper study flow

The user clarified the intended learning loop: print a real past paper, take it under its timed format, enter answers, review the result and explanations, locate sticking points, then continue with GFIELD-authored similar practice. The earlier two-link sample list did not meet the request. Replaced it with a year/form picker backed by LIVE by Po-Shen Loh's AMC archive, whose page states MAA granted official permission and which offers contest-year pages with printable PDFs, timed interactive attempts, answer keys, concepts, hints, video and written solutions. The archive lists 41 AMC 8 exams (1985–2026; no 2021 event), AMC 10 exams from 2000–2025, and AMC 12 archive entries from 1950–2025; recent years include A/B forms and 2021 also has C/D routes. Verified sample destination routes on the hosted archive. No MAA questions, PDFs, keys, or solutions are copied into GFIELD.

Added A–E selection to each AMC review row. Learners first use the archive's timed answer checking and official solution, then manually mark the checked outcome and optionally classify domain/error reason in GFIELD. The result shows original-paper raw scoring when all 25 are marked, performance by question ranges, wrong/unanswered question numbers, selected responses, and a route to GFIELD-authored follow-up practice. Selected responses remain only in the open page and are excluded from saved summaries. GFIELD has not added cross-year rank/grade/qualification estimates; raw contest score and displayed question ranges describe only that attempt.

Manim was reviewed as a possible renderer for GFIELD-authored concept demonstrations. It is a Python animation framework, not a browser learning widget; no Manim scene or dependency was added. The authorized LIVE archive already supplies explanations for original contest questions. If local rendered concept videos are later authored, use Manim for original GFIELD examples and keep source-paper content at its authorized provider. `manim` is not installed in the current Mac shell.

Verification: archive/analysis tests 12/12 and focused Chromium review tests 3/3 pass using the ChatGPT bundled Node/Playwright. Browser checks verify the 41-year AMC 8 selector, selected year route, A–E answer entry, local answer-free summary, AMC 10 2021 A/B/C/D selector and direct D route. JS syntax and `git diff --check` pass. At 390px and 1280px, the page has no horizontal overflow or browser errors; latest captures `/tmp/gfield-amc-archive-desktop-final.png` and `/tmp/gfield-amc-archive-mobile-final.png` reviewed. The full repository/browser suite was not run; an older broad competition browser test still expects removed `#competition-select` roadmap controls. Local only; no API call, push, publication, Drive sync or deployment. `raw_youtube.txt` remains untracked and untouched.

Next: connect each diagnosed misconception/domain to an independently authored GFIELD similar question with a reviewed worked explanation. Consider a local Manim concept clip after those explanations are authored and reviewed. Do not copy the MAA/LIVE question, key, or worked solution into the GFIELD bank.

### 2026-11-04 Original-paper results now open targeted GFIELD practice

Connected AMC 8 Grade 7 and AMC 10 paper-review outcomes to the GFIELD-authored practice banks. When learners mark wrong or blank questions and choose their domains, the report carries those domain IDs, source year/form, and item numbers into the follow-up page. AMC 8 now has an independent topic-practice view backed by the existing 25-item GFIELD Grade 7 bank; it groups authored prompts into algebra, number/proportion, geometry, counting/probability, and graph/table practice and exposes worked explanations. AMC 10 starts with the matching authored domains from its 12-item concept bank. Learners can still change filters; progress uses the visible subset. AMC 8 question source/year details link back to LIVE. No original contest prompt, option, answer key, or explanation is copied. Practice attempts are ephemeral and do not change the original-paper diagnostic or persist to local records.

Verification: focused Chromium flows assert classification-to-practice routing for AMC 8 and AMC 10, preserved year/form/question context, correct filtered bank sizes, answer feedback/solution reveal, matching progress counts, and no mobile horizontal overflow. The AMC archive/analysis suite passes 12/12; five focused review-browser tests pass. JavaScript syntax checks and `git diff --check` pass. Mobile AMC 8 topic-practice and desktop AMC 10 targeted-practice captures were visually inspected (`/tmp/gfield-amc8-target-mobile.png`, `/tmp/gfield-amc10-target-desktop-final.png`). Full legacy competition browser suite still includes obsolete roadmap selectors and comparison assertions removed from the current roadmap; do not treat the focused suite as full-suite coverage.

Remaining: build independently authored, reviewed targeted banks for AMC 12/AIME and other requested grade/course paths; validate the mapping from each AMC 8/10 diagnostic domain to authored topics; and establish an evidence-backed interpretation if grade/competition-level comparison is required. Current AMC original-paper summaries are raw, within-paper observations and are not a calibrated grade rank, AMC award prediction, or AIME eligibility decision. Raw score entry/answer choices do not auto-grade against hosted keys; learners check the official key at the authorized host and mark the outcome here.

### 2026-11-04 AIME annual original-paper and targeted-practice flow

Web-verified the LIVE archive's AIME index: 71 official-permission archive entries spanning 1983–2026. The index lists one paper per year for 1983–1999 and I/II papers from 2000–2026. Directly checked the 1983 and 2026 II pages: each provides a printable PDF, timed attempt, answer key, problem concepts, hints, and worked solutions; LIVE states the MAA authorized use. GFIELD stores only year/form routes and does not copy prompts, keys, or solutions. Reference: https://live.poshenloh.com/past-contests.

Extended the shared archive selector to AIME, with year selection, I/II selection (where available), and correct legacy single-paper routes through 1999. The 15 review rows now accept AIME integer responses 0–999 as ephemeral inputs. After manual comparison with LIVE's key, the complete-paper summary reports only raw correct count out of 15; wrong/blank question numbers and manually chosen domain/error reasons remain visible. The answer values do not enter saved summaries. No grade rank, percentile, AIME invite/eligibility prediction, or score auto-grading is claimed.

The AIME review now routes selected error domains, source year/form, and question numbers into the separately authored GFIELD AIME-style bank. The follow-up opens only the selected topic set, shows the linked LIVE paper and return route, and tracks progress against the visible subset. The GFIELD bank is independent original practice; its attempts are not added to the source-paper result or stored.

Current-cycle distinction: the archive currently ends at 2026, when I/II past papers exist. MAA's 2027 AIME page says the upcoming event is a single registration window with two 90-minute parts, 8 then 7 questions, no return to part one, a minimum age of 13, and current AMC 10 ≥100 / AMC 12 ≥85 invitation thresholds subject to other eligibility rules. The historical PDF flow must not be described as the 2027 administration format. References: https://maa.org/maa-invitational-competitions/ and https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/.

Verification: archive and manual-analysis Node suites pass 12/12; JavaScript syntax checks and `git diff --check` pass. The existing browser-test file cannot run from the shell because this checkout has no installed `playwright` module; it fails at module loading, before executing tests. Direct local in-app-browser checks at 1280px and 390px verified AIME 2026 II and 1999 routes, 15 numeric answer inputs, a complete 13/15 raw summary, wrong/blank item routing to seven matching GFIELD items, source year/form/question context, and no horizontal overflow. A first manual check found the practice toolbar still said 12 items under a 7-item filter; fixed by updating visible count after every filter render and rechecked at 7/7. No AIME response was saved during browser verification. `raw_youtube.txt` remains untouched and untracked. Local only; no API, Drive sync, push, publication, or deployment.

Next: extend independently authored, reviewed error-targeted banks to AMC 12 and the next grade/course routes. For any future grade comparison, first obtain an actual grade-specific public cohort; do not turn the current all-grade AIME distribution into a grade rank. Keep raw score, same-paper cohort thresholds, official eligibility, and awards as separate claims.
### 2026-11-04 · AIME 원본 연도별 복습과 공개 점수 분포 비교

- LIVE의 MAA 허가 AIME 아카이브를 1983–2026년으로 연결했다. 1983–1999는 단일 시험지, 2000–2026은 I/II형으로 선택하며 PDF 인쇄·온라인 응시·정답·문항별 해설은 원본 제공처에서 연다.
- AIME 문항 복습은 답을 0–999 정수로 화면에서 입력하고 원본 답안 대조 결과를 표시한다. 원문이나 정답은 저장·재배포하지 않고, 오답·미응답은 연도·회차·문항 번호와 영역을 붙여 지필드 창작 연습으로 보낸다.
- MAA K-12 EduView 공개 Score Distribution 보고서에서 2023–2026년 AIME I/II별 상위 1·2.5·5·10·25·50·75% 기준점과 평균·표준편차·응시자·학교 수를 확인해 결과에 추가했다. 보고서는 학년별 분포가 아니므로 같은 시험지 전체 코호트 기준 비교로만 제공한다. 동점 처리 때문에 개인의 정확한 백분위, 학년 등급, AIME 응시 자격을 산출하지 않는다.
- 출처: [LIVE AIME archive](https://live.poshenloh.com/past-contests), [MAA K-12 EduView Score Distribution](https://maa.edvistas.com/eduview/report.aspx?view=1561&mode=6), [MAA Invitational Competitions](https://maa.org/maa-invitational-competitions/).
- UI 검수: 2025 AIME I에 10/15 수동 표시하여 상위 10% 기준(10점)을 충족, 상위 5% 기준(11점)은 미달로 표시되는 것과 cohort 통계/출처를 확인했다. 복습 정답과 답안은 화면에서만 사용했다.
- 테스트: JS syntax checks, AIME 분포·원본 아카이브·복습 분석 13건 통과, 직접 브라우저 UI 검수. `competition-paper-review-browser.test.cjs` 전체는 체크아웃에 Playwright 패키지가 없어 실행하지 못함.

### 2026-11-04 AMC 12 yearly papers, historical scoring, and targeted GFIELD practice

- Web-checked the LIVE by Po-Shen Loh annual AMC archive, which lists MAA-authorized original AMC papers (1950–2025 at the time checked), and MAA's current AMC contest information. The page stores year/form links only; GFIELD does not copy original prompts, keys, PDFs, or solutions. Sources: [LIVE AMC past contests](https://live.poshenloh.com/past-contests), [MAA AMC program](https://maa.org/student-programs/amc/).
- Added year-aware AMC 12 paper metadata and review behavior. Historical labels, item counts, time guidance, scoring and score display follow the published AHSME/AMC history: 50 items (1950–59; scoring varied, so only raw correct count), 40 (1960–67; raw count), 35 (1968–73; raw count), 30 with 5R-W / 80 minutes (1974–76), 30 with 30+4R-W / 90 minutes (1977–85), 5R+2B / 90 minutes (1986–99), 6R+2B (2000–01), 6R+2.5B (2002–06), and 6R+1.5B (2007 onward). Changing the year refreshes paper link, item rows, and directions; historical partial formats that cannot be scored reliably show raw count only. Reference: [MAA/AMS Contest Problem Book IX, historical format preface](https://www.toomates.net/biblioteca2/contestproblembooks/TheContestProblemBook9.pdf).
- Added a separate 15-item original GFIELD AMC 12 concept-practice bank across algebra, functions/trigonometry, number theory, geometry, and counting. AMC 12 diagnosed error areas can open matching authored practice and worked explanations. Grade 8–12 roadmaps link it as optional practice; this is not an AMC placement or score prediction.
- Checked MAA's public AMC 12 B Fall 2025 K–12 cohort report (16,432 participants): average 65.96, SD 28.66; Top 50/25/10/5/2.5/1% score thresholds 45/58.5/81/109.5/127.5/145.5. These are whole-form, all-grade reference thresholds, not grade-specific bands. No grade rank or calibrated readiness claim was added. Source: [MAA K–12 Score Distribution report](https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561).
- Verification: focused local unit suite passed 30/30; syntax checks and `git diff --check` pass. Manual Chromium checks covered 1950 (50 questions; no unsupported duration/score projection), 1975 (30, 80 min, 5R-W), year-switch to 1977 (30, 90 min, 30+4R-W), and live response entry/results. The shell browser runner cannot load because `playwright` is not installed in this checkout; manual local-browser checks were used. No API, push, publication, Drive sync, or deployment. `raw_youtube.txt` remains untracked and untouched.

Next: independently review/pilot the AMC 12 authored bank and add grade-specific comparison only if a public or locally piloted grade-specific reference cohort is defensible. Existing AMC 12 public cohort thresholds are aggregate-only; keep them clearly distinguished from AIME cohort bands and official invitation rules.

### 2026-11-04 AMC same-form score references for original-paper review

- Queried MAA's public K–12 EduView Score Distribution report directly for each listed AMC 8, AMC 10, and AMC 12 form. Added per-year/per-form reference data for AMC 8 (2023–2026) and AMC 10/12 A and B (2022–2025), including Top 1/2.5/5/10/25/50/75% thresholds, average, standard deviation, report sample size, school count, and a direct source link. The MAA report exposes school-year and competition filters, not grade-specific cohorts; the UI labels these as same-exam report-sample thresholds and explicitly avoids individual percentile, grade rank, qualification, and cross-year claims. Score distributions for 2026 AMC 10/12 are not yet available in the report; current MAA dates list the A contests for Nov. 5 and B for Nov. 13, 2026. Sources: [MAA AMC dates and formats](https://maa.org/student-programs/amc/), [MAA K–12 Score Distribution report](https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561).
- Complete AMC 8/10/12 answer-marking results now show matching year/form reference thresholds when the selected form has a verified MAA report. Incomplete attempts and unavailable year/form reports keep the comparison hidden. AIME's existing independent cohort panel remains unchanged.
- Verification: new AMC score-reference contract tests and the focused archive/analysis/bank/roadmap suites pass 33/33. JS syntax checks and `git diff --check` pass. Manual local-browser checks at 390px verified AMC 12 B 2025 (114/150; displayed same-form Top 10% threshold 109.5 reached, Top 5% 127.5 not reached, source report link and 16,432 report count) and AMC 8 2026 (19/25; Top 10% threshold 19 reached, source link and 80,983 report count). Screenshot review confirmed the score cards fit the existing results column. The shell Playwright test runner is unavailable in this checkout; browser tests were added but direct local-browser checks were used. No API, upload, push, publication, or deployment. `raw_youtube.txt` remains untracked and untouched.

Next: connect the AMC 12 original-paper outcome to a complete GFIELD AMC 12 mock/parallel-form stage, then independently review and pilot the authored mock before adding any GFIELD-only performance bands. Keep MAA sample cohort references separate from grade-specific norms.

### 2026-11-04 AMC yearly archive → GFIELD AMC 12 mock → targeted practice

- Web search verified the LIVE authorized annual index: AMC 8 currently lists 41 years (1985–2026, with no 2021 contest), AMC 10 lists 2000–2025, and AMC 12 lists 1950–2025. The AMC 12 index names each recent A/B paper and historical single papers; 2021 has A–D routes. LIVE says MAA granted permission and each paper page provides printable PDFs, answer keys, and solutions. GFIELD stores only metadata/routes and never copied the contest items. Sources: [LIVE AMC past-contest index](https://live.poshenloh.com/past-contests), [2025 AMC 12 B destination](https://live.poshenloh.com/past-contests/amc12/2025B), [MAA AMC 12 description and scope](https://maa.org/student-programs/amc/).
- Added a complete original GFIELD AMC 12-scope form: 25 items, 75 minutes, five choices each, five topic totals with five items per area. It follows AMC 12's scope through trigonometry and excludes calculus; learners practice without calculators to match MAA's stated rules. This is a GFIELD form, not an official AMC form or score scale.
- Rewired the AMC 12 original-paper result CTA to open the full GFIELD form first, carrying selected grade, source year/form, flagged areas, and question numbers. After submission, the follow-up goes to the matching 15-item GFIELD concept bank. The Grade 10 roadmap now lists the AMC 12 form. Historical year-specific paper review and same-year/form MAA report comparison remain separate steps/data.
- Verification: all 25 answer choices were checked against independently calculated expected values; bank/route/source tests pass 23/23. Focused browser checks pass 1/1 for original review → timed GFIELD form → filtered concept bank and 1/1 for the Grade 10 roadmap entry. Direct local-browser check shows 25 questions, 75:00, the original source label/return route, and no horizontal overflow. Syntax checks and `git diff --check` pass. A combined run of the full two browser suites was interrupted after it ran beyond one minute; do not claim full-suite success. The focused browser flows above are the verified scope.
- Current form is a first authored diagnostic draft; educator review, difficulty review, and a pilot are still needed before showing any GFIELD level bands or comparing students. MAA's public score cohort remains same-paper/all-grade and cannot substitute for grade-specific norms. Sources: [MAA current AMC 12 format](https://maa.org/student-programs/amc/), [MAA official competition policies](https://maa.org/student-programs/amc/maa-american-mathematics-competitions-policies/), [AMC 10/12 exam materials policy](https://maa.org/wp-content/uploads/2024/09/2024-25-AMC-10-AMC-12-Teachers-Manual-FINAL.pdf).
- Local only; no API, Drive sync, push, publication, or deployment. `raw_youtube.txt` remains untracked and untouched.

Next: have an independent educator review the 25-item AMC 12 form for mathematical accuracy, language, topic balance, and intended difficulty; then pilot the form before building GFIELD-only performance bands. Keep the source paper's actual same-year/form MAA comparison distinct from a grade-specific learner comparison.

### 2026-11-04 AMC 12 authored-form review and outcome-driven follow-up

- Compared the current GFIELD form to the public metadata for the 2025 AMC 12 B: its 25-question/75-minute format and an increasing difficulty range across problem numbers. LIVE's displayed difficulty ratings begin around 890–1,200 in early questions, reach approximately 1,580–1,840 in the middle, and rise above 2,000 in later questions. This was used only as a broad pacing/scope reference; no original prompt, answer, or solution was copied. Source: [LIVE 2025 AMC 12 B](https://live.poshenloh.com/past-contests/amc12/2025B).
- Revised several overly routine GFIELD mock items to require combined reasoning (gcd/lcm, digit restrictions, constrained divisors, trig symmetric expressions, Heron/circumradius, interpolation, power residues, and constrained lattice paths). Choice uniqueness is now asserted for all 25. The form still has no measured GFIELD difficulty scale, grade rank, or cross-form comparison.
- Fixed a consequential route issue: after the GFIELD AMC 12 form, targeted practice now filters from the wrong/blank areas of that form, rather than reusing only the prior official-paper labels. The original year/form and question numbers remain explicitly separate and are carried along as context. The AMC 12 D 2021 archive context remains accepted. The shared runner now returns AMC/competition results to the competition section and Grade 7 unit results to the unit-practice section.
- Claude Code Opus read-only review was attempted with the existing CLI, but it returned `Not logged in · Please run /login`; no Claude/independent reviewer approval is claimed. Human educator review remains required before interpreting this form as an AMC level diagnostic or creating GFIELD performance bands.
- Verification: authored bank, archive, MAA cohort, and paper-analysis tests pass 23/23; Grade 7 shared-runner regression passes 8/8; focused browser flow passes 1/1 for official AMC paper → GFIELD mock → the mock's actual weak domain → worked practice. Syntax and `git diff --check` pass. No push, Drive sync, publication, or deployment. `raw_youtube.txt` remains untouched and untracked.

Next: continue constructing the AMC 10 full-form route after original-paper review (current AMC 10 path still opens topic practice directly), then obtain educator review and a small pilot for the AMC 12 form before adding any GFIELD performance bands.

### 2026-11-04 AMC 10 original-paper review → GFIELD mock → targeted practice

- Web search rechecked MAA's current AMC 10 specification: 25 multiple-choice questions in 75 minutes; elementary algebra, basic geometry, area/volume, elementary number theory, and probability; advanced trigonometry/algebra/geometry excluded. LIVE's public year-by-year index lists 52 AMC 10 forms, 2000–2025, including A/B each year and 2021 A–D; the year/form route opens the authorized paper page with printable exam, answers, and worked solutions. Sources: [MAA AMC details and current dates](https://maa.org/student-programs/amc/), [LIVE annual past-contest index](https://live.poshenloh.com/past-contests), [2025 AMC 10 A solutions and permission notice](https://live.poshenloh.com/past-contests/amc10/2025A/solutions).
- Added `amc10-gfield-mock-bank.js` and a complete 25-item, 75-minute GFIELD AMC 10-scope exam page. These are newly authored questions; no official paper items were copied. The Grade 9 competition panel links the form. Original AMC 10 review results route to it while preserving year/form, source question numbers, and reviewed domains. The shared runner routes results to competition diagnostics and carries original-paper context separately from mock wrong/blank question numbers and domains.
- After submission, topic practice uses the mock's actual missed domains (including probability) while showing original source paper metadata separately. Direct original-review → topic-practice links continue to work.
- Verification: new AMC10 bank/format/answer tests and archive/scoring analysis suites pass 21/21; focused browser chain for original review → 25-question timed form → mock-domain-filtered practice and direct paper-to-practice route passes 2/2; Grade 9 roadmap catalog route passes 1/1; JavaScript syntax checks pass. Browser chain asserts 390px no overflow and no runtime errors. Local only; no API, Drive sync, push, publication, or deployment. `raw_youtube.txt` is untouched/untracked.
- The GFIELD form is a first authored practice/diagnostic draft, not an AMC equivalent, level band, grade rank, qualification predictor, or calibrated comparison. Have an educator review wording, answer validity, balance, and intended difficulty, then pilot it before adding GFIELD cross-student bands. MAA's same-year/form report remains aggregate-all-grade context, not grade-specific norms.

Next: educator review/pilot both AMC 10 and AMC 12 authored forms; improve AMC10's intended difficulty progression using original-paper metadata without reproducing copyrighted questions. Only then consider GFIELD performance bands. Preserve original-paper MAA cohort thresholds as distinct from any future grade-specific pilot data.

### 2026-11-04 AMC 10 C/D source-context preservation

- Followed a 2021 AMC 10 D result through the full original review → GFIELD mock → targeted practice chain. The mock preserved 2021/D and original question numbers; AMC10 practice had accepted only A/B, which dropped C/D in its source note and return path.
- The practice page now accepts A–D and exposes a direct link to that exact LIVE original paper page for the printable paper, answer key, and worked solutions. The return-to-review route preserves the selected year/form too.
- Verification: focused Chrome chain passes 2/2 at 390px, including AMC 10 D 2021 preserved through all stages, official source URL `.../2021D`, no overflow, and no runtime errors. Local only; no remote changes.
- MAA's currently published 2025 AMC 10 A/B reports are transcribed in `competition/amc-score-distribution-reference.js` and confirmed by web search against the report entries: A top-10 threshold 94.5/150 (31,600 students); B top-10 threshold 87/150 (25,204 students). These remain same-form, all-grade cohort references; the public report does not provide a grade filter, so no grade-specific rank is inferred. Source: [MAA K–12 score distribution](https://maa.edvistas.com/eduview/report.aspx?mode=6&r631=&view=1561).

### AMC 10 same-form score comparison UI regression

- Added a Grade 9 browser check against the MAA 2025 AMC 10 A report: completed 150/150 result displays the matching top-1% threshold, 31,600-student / 1,956-school sample and direct MAA report link. The interface explicitly states this does not give grade-specific rank or grade-level classification.
- Verification: focused mobile Chrome run passes 1/1, with 390px width and no runtime errors. This confirms the cohort comparison belongs to the original AMC paper review; it is not a GFIELD mock score band.

### 2026-11-04 AMC 8 yearly paper → GFIELD mock → topic diagnosis

- Rechecked the LIVE annual index on the web. It lists 41 AMC 8 exams from 1985 through 2026; 2021 is absent. The index states that MAA authorized the archive, and each year page provides a printable PDF, answer key, and worked solutions. The GFIELD year selector stores only this route metadata and does not copy original contest questions, answer keys, or solutions. Sources: [LIVE annual archive](https://live.poshenloh.com/past-contests), [2023 AMC 8 printable exam](https://live.poshenloh.com/images/past-contests/pdf/amc8-2023-exam.pdf), [MAA AMC format and eligibility](https://maa.org/student-programs/amc/).
- AMC 8 original-paper review now routes through the complete GFIELD-authored 25-question / 40-minute mock before moving into filtered concept practice. Original year and question numbers stay separate from GFIELD mock wrong-item numbers; mock results select the actual follow-up domains. The 6th- and 8th-grade roadmaps now expose the same AMC 8-scope route with their selected grade preserved; Grade 7 retains its existing mock entry.
- Verification: focused Chromium browser checks pass 3/3 across the original→mock→targeted-practice chain, Grade 6/8 catalog links, and Grade 7 mock summary. AMC mock contract tests pass 2/2. Archive, paper-analysis, and MAA score-reference unit tests pass 18/18. Changed JavaScript syntax checks and CRLF-aware `git diff --check` pass. A full browser suite was not run; this verification is limited to the focused flows.
- The GFIELD form is not an official AMC paper, same-score substitute, rank, or grade-level comparison. It is a separate practice and domain diagnostic; educator review and pilot are still required before creating any GFIELD performance bands. The original AMC 8 reference remains its own same-form MAA cohort comparison when that public report exists.
- Local only; no API, Drive sync, push, publication, or deployment. `raw_youtube.txt` remains untouched and untracked.

### AMC 8 GFIELD mock content pass

- Independently worked through all 25 current AMC 8 mock items and rechecked keyed answers, stated solutions, choice uniqueness, five-area balance, and coverage against MAA's listed AMC 8 topics. The calculations and intended answers agree. This is a code/content pass, not an educator review or a difficulty calibration; the `difficultyBand` values do not support score-to-level comparisons.
- MAA's 2025–26 teacher manual says calculators are prohibited in the administered contest. The GFIELD mock start instructions now ask learners to complete this practice without a calculator. The 25-question/40-minute format and topic list also match the public MAA description. Sources: [MAA AMC overview](https://maa.org/student-programs/amc/), [MAA 2025–26 AMC 8 Teacher Manual](https://maa.org/wp-content/uploads/2025/06/2025-26-AMC-8-Teachers-Manual.pdf).
- The LIVE archive explicitly states that MAA granted permission to LIVE to host the archived papers; that statement does not establish a GFIELD license to reproduce them. Keep the original paper, key, and explanation at LIVE, including for printing. MAA's teacher manual says discussing or disseminating problems/solutions before the competition window closes violates its rules. Sources: [LIVE archive permission notice](https://live.poshenloh.com/past-contests), [MAA 2025–26 AMC 8 Teacher Manual](https://maa.org/wp-content/uploads/2025/06/2025-26-AMC-8-Teachers-Manual.pdf).
- Verification after the instruction update: AMC 8 mock-result browser test 1/1 and original→mock→targeted-practice browser test 1/1; JavaScript syntax and diff whitespace checks pass.

### AMC 10 authored-form correction pass

- Independently checked every AMC 10 and AMC 12 keyed answer against its prompt and worked solution. Found and corrected an AMC 10 sequence item that asked for the position of 100 in `4, 9, 14, 19, ...`; 100 is not a term. It now asks for 99, which is the 20th term, and the explanation shows the calculation. Bumped the internal AMC 10 form version to `2026-11-04-v2` and the page's bank cache key so prior attempts stay distinguishable.
- Verification: AMC 10 and AMC 12 bank/answer/form unit suites pass 8/8. Exact focused Chromium checks for the AMC 10 and AMC 12 original-review→mock→practice routes pass 2/2. An earlier invocation with a nonmatching test-name pattern stalled before executing assertions; it was replaced by these exact-name checks. `node --check` and CRLF-aware `git diff --check` pass.
- Review is a direct mathematical pass only. AMC 10/12 forms still need a separate educator review and pilot before any GFIELD-only performance band or level comparison.

### 2026-11-04 · AMC 학년별 모의고사 결과 저장 보완

- 웹에서 LIVE의 MAA 허가 연도별 자료실을 재확인했다. 현재 목록은 AMC 8 41회(1985–2026, 2021 제외), AMC 10 52개 시험지(2000–2025, 2021 A–D 포함), AMC 12 102개 시험지(1950–2025, 최근 A/B 및 2021 A–D 포함)다. 각 원본은 LIVE에서 인쇄·응시·정답·풀이를 제공한다. 지필드는 연도/회차 링크와 자체 제작 문항만 사용한다. 출처: [LIVE annual archive](https://live.poshenloh.com/past-contests), [MAA AMC format and scope](https://maa.org/student-programs/amc/).
- 저장 검증기가 모든 GFIELD 모의고사 결과를 7학년으로 고정해, AMC 8 6·8학년과 AMC 10 9학년, AMC 12 10학년의 완료 기록을 버리는 문제를 수정했다. 각 AMC 프로그램에 허용 학년 범위를 지정하고 제출 학년을 그대로 기록하며, 기존 7.NS.A·7.RP.A 학년 제한은 유지한다. AMC 12는 영역별 5문항씩이지만 실제 문항 순서는 영역이 섞여 있어 25개 문항의 영역 순서를 명시했다.
- 관련 HTML의 공용 저장 모듈 캐시 키를 `20261104-4`로 올렸다. `raw_youtube.txt`는 변경·추적하지 않았다.
- 검증: 로컬 기록 테스트 23/23, AMC 8 6·8학년 브라우저 기록 경로 1/1, AMC 10 9학년 및 AMC 12 10학년 기록 경로 2/2 통과. `node --check`와 CRLF-aware `git diff --check`도 통과. 이 범위는 로컬 수정만이며, 학년별 등급/백분위나 모의고사 간 등급 비교를 추가하지 않았다.
- 이 검수와 변경 커밋은 다음 업데이트에서 완료했다. 원본 연도별 시험지 페이지는 LIVE를 열고, GFIELD 안에는 원문/정답/풀이 PDF를 복사하지 않는다.

### 2026-11-04 · AMC 10 지필드 자체 폼 문항 흐름 보완

- LIVE의 실제 2025 AMC 10A 페이지에서 25문항·75분 형식과 게시된 문항별 난도 표기를 확인했다. LIVE 표기는 초반 Q1 860, Q2 980, Q3 1,130, 중간 Q12 1,560, 후반 Q25 2,600으로 폭이 넓다. 이는 LIVE가 붙인 참고 난도값이며 MAA의 공식 척도가 아니다. 원문은 복사하지 않고 형식·범위 참고로만 사용했다. 출처: [LIVE 2025 AMC 10A](https://live.poshenloh.com/past-contests/amc10/2025A), [MAA AMC format and scope](https://maa.org/student-programs/amc/).
- 지필드 AMC 10 자체 문항을 v3로 다시 구성했다. 다섯 영역이 5문항씩 균형을 유지하면서 영역별 묶음이 반복되지 않도록 5개씩 섞었고, 비율 모델·삼각형 부등식·나머지·제약 순열·비복원 확률에서 시작해 경로 세기·원형 배열·합동식·비인접 선택·포함·배제로 이어지도록 내용을 보완했다. 이 순서는 학습용 편성이고 난도 보정이나 성적 척도는 아니다.
- AMC 10의 기존 v2 저장 결과를 계속 읽을 수 있게 이전 폼 버전을 허용하고, 결과 영역 분류는 25문항 순서에 맞춰 지정했다. 은행 스크립트 캐시 키는 `20261104-3`이다. 실제 AMC 답안과 GFIELD 모의고사 결과는 서로 다른 기록·채점으로 유지한다.
- 검산: AMC 10 은행 계약 3/3, 저장 규칙 23/23, AMC 8 및 Grade 7 브라우저 회귀 9/9, AMC 10 원본→모의고사→실제 오답 영역 연습·원본 점수 결과 4/4, AMC 12 원본→모의고사→영역 연습 1/1. 별도 완전탐색으로 AMC 10 문항 3, 4, 9, 14, 18, 19, 23, 24, 25를 검산해 답 29, 48, 156, 26, 67(mod 77), 72, 33, 56, 266개를 확인했다. 남은 전체 점검은 문법/공백 및 최종 diff 확인이다.
- 다음: AMC 12 자체 폼도 문항 흐름과 난도 구성이 실제 AMC 범위와 잘 맞는지 같은 기준으로 검토한다. AMC 10·12의 GFIELD 등급 비교는 교육자 검토와 파일럿 결과가 쌓일 때까지 만들지 않는다. 실제 원본 시험 점수의 MAA 동일 연도·회차 기준 비교는 별도로 유지한다.

### 2026-11-04 · AMC 연도별 원본 아카이브 재확인 및 AMC 12 문항 개정

- 사용자가 요청한 대로 웹에서 MAA 공식 범위·형식과 LIVE 연도별 자료실을 재검색했다. LIVE는 MAA의 공식 사용 허가를 명시하고, 원본 시험마다 인쇄용 PDF·정답·전문 풀이를 제공한다. 현재 공개 색인: AMC 8 41회(1985–2026, 2021 제외), AMC 10 52개(2000–2025; 2021 A–D, 2000·2001 단일형), AMC 12 102개(1950–2025; 2000·2001 단일형, 2002년 이후 주로 A/B, 2021 A–D). 1950 AMC 12 페이지는 당시 형식대로 50문항/75분으로 표시된다. AMC 10/12 2026은 2026–27 MAA 일정상 2026-11-05/13 예정이므로 아직 과거 시험지 색인 범위에 넣지 않는다. 출처: https://live.poshenloh.com/past-contests, https://live.poshenloh.com/past-contests/amc12/1950, https://live.poshenloh.com/past-contests/amc12/2021D, https://maa.org/student-programs/amc/.
- 현재 `competition-paper-review`의 연도 선택기는 이미 연도·시험형 링크를 만들며, AMC 8 2026/2021 제외, AMC 10/12 2021 A–D와 이전 단일 시험지, AMC 12 1950–1999 AHSME의 문항 수/과거 배점, 실제 원본 답안 입력·수동 채점·동일 연도/회차 MAA 비교·오답 영역별 GFIELD 자체 연습 연결을 지원한다. 원문/답/풀이 파일을 GFIELD에 복사하지 않고 허가된 LIVE 페이지에서 인쇄·응시·해설을 연다.
- AMC 12 자체 창작 폼의 마지막 5문항을 치환 실근 수, 삼각방정식, 거듭제곱 나머지, 두 원의 공통현, 정12각형의 예각삼각형 확률로 개정했다. formVersion을 v2로 올리고 이전 v1 결과를 계속 읽도록 저장 규칙을 보완했다. 이는 AMC 점수/등급으로 환산되지 않는 GFIELD 개념 진단이다.
- 검증: AMC 12/아카이브 단위 테스트 6/6, 로컬 진단 저장 테스트 23/23, 원본 연도별 종이→채점 브라우저 2/2, AMC 12 원본→자체 모의고사→약점 연습 브라우저 2/2, 변경 JS 문법 및 `git diff --check` 통과. 시스템 기본 `node` 명령은 설치되지 않아 ChatGPT 앱 번들 Node로 단위·브라우저 검사를 실행했다. 로컬 작업만; push/게시/배포/Drive 동기화 없음. `raw_youtube.txt`는 미추적 상태로 그대로 두었다.
- 다음: 원본과 자체 폼을 섞지 않는 경계를 유지하면서 AMC10·12 자체 문항을 교육자 리뷰/파일럿에 넘길 수 있도록 문항별 개념·풀이·오류분류 기준을 정돈한다. 실제 등급/백분위 비교는 MAA의 동일 회차 공개 분포로만 제공하고 GFIELD 점수에는 부여하지 않는다.

### 2026-11-04 · AMC 10 진단 분류 교정 및 교사 검토표

- 창작 AMC 10 3번은 이등변삼각형의 삼각형 부등식과 정수 길이 경우 나누기가 핵심인데, 초기 분류가 `정수론`이었다. 자체 모의고사 결과에서 약점 영역이 잘못 표시되는 문제라 이를 `기하`로 옮기고 focus도 “삼각형 부등식과 정수 경우 나누기”로 구체화했다. 현재 영역별 문항 수는 대수 5, 정수론 4, 기하 6, 경우의 수 5, 확률 5로 표시하며, 진단 분류의 정확성을 맞추기 위해 영역 수를 억지로 동일하게 유지하지 않는다.
- AMC 10 폼을 v4로 올렸다. 저장기는 v4 분류(3번 기하), 이전 v3 분류(3번 정수론), 이전 v2 단원별 묶음 순서를 각각 이해해 옛 결과와 오답 포커스를 보존한다. 문제 복습→GFIELD 자체 모의고사→후속 연습 흐름을 브라우저에서 확인해, 원본 paper에 수동 입력한 영역 태그가 mock 영역 결과를 덮지 않고 mock의 3번 기하 오답이 기하 연습으로 이어지는 것을 검증했다.
- AMC 10/12 창작 폼 50문항을 영역·개념·정답 및 교사 검토란으로 정리한 `boarding-school-math/docs/AMC10_AMC12_GFIELD_FORM_REVIEW.md`를 추가했다. 외부 교육자 검토와 파일럿 전인 내부 검토표로 표시했고, 점수 난도·학년 등급 비교 기준은 포함하지 않았다. 자동 계약 테스트가 두 폼의 25문항 개수, 영역, 정답을 이 표와 동기화한다.
- 검증: AMC10/12 은행·저장·검토표 테스트 30/30, AMC10 원본→mock→기하 약점 연습과 AMC12 원본→mock→약점 연습 브라우저 2/2, 변경 파일 문법 및 `git diff --check` 통과. local only; no push, publication, Drive sync, or deployment. `raw_youtube.txt` unchanged/untracked.
- 오답 선택지별로 관찰 가능한 오류 가설을 50문항 검토표에 덧붙였다. 이는 교사의 풀이 확인을 돕는 검토 가설이며 선택지만으로 학생 오개념을 진단하지 않는다. 문항별 실응답 지표는 파일럿 전까지 비워 둔다.
- 다음: 교사 검토 결과와 파일럿 자료를 회차·폼 버전이 연결된 검토 기록으로 수집할 절차를 설계한다. 현재 결과는 영역·문항 focus·풀이·해당 영역 GFIELD 창작 연습으로 이어지지만, GFIELD 점수는 AMC 등급이 아니다. 실제 점수 비교는 원본 AMC의 동일 연도·회차 MAA 분포만 쓴다.

### 2026-11-04 · 웹에서 AMC 연도별 원본·학년 비교 자료 확인

- MAA가 실제 AMC 원본 사용을 허가했다고 밝힌 LIVE 자료실에서 전체 연도·회차 색인을 확인했다. 현재 공개 자료는 AMC 8 41회(1985–2026, 2021 제외), AMC 10 52개(2000–2025, 2021 A–D 및 2000/2001 단일형), AMC 12 102개(1950–2025, 2021 A–D 및 2000/2001 단일형)이며, 시험지마다 인쇄 PDF·답안·풀이가 연결된다. 2026 AMC 10/12는 MAA의 2026–27 일정상 11월 5일/13일 시행 예정이므로 과거 기록으로 취급하지 않는다. 출처: https://live.poshenloh.com/past-contests, https://maa.org/student-programs/amc/.
- 2026–27 MAA 공식 정책(PDF, 2026-10-30 개정)에서 현재 형식·응시 학년/나이·채점을 재확인했다. AMC 8은 Grade 8 이하/25문항/40분, AMC 10은 Grade 10 이하/25문항/75분, AMC 12는 Grade 12 이하/25문항/75분이다. 출처: https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf.
- MAA 공개 K–12 EduView 점수분포의 AMC 10 A 2025 보고서는 Top 1%, Top 2.5%, Top 5%, Top 10%, Top 25%, Top 50%, Top 75%, 평균, 표준편차, 표본 학생/학교 수를 제공하지만 학년 필터는 보이지 않는다. 따라서 현재는 선택한 Grade와 같은 연도·폼의 전체 응시자 기준을 함께 표시하고, Grade별 순위·백분위·등급으로 오해하지 않도록 문구를 바꿨다. 출처: https://maa.edvistas.com/eduview/report.aspx?mode=6&r832=&view=1561.
- 연도별 원본에는 원문/답/풀이 파일을 복사하지 않는다. 기존 연도 선택에서 LIVE 원본으로 연결하고, 사용자가 표시한 원본 답안의 점수·오답·개념을 로컬에서 진단한 뒤 GFIELD 창작 모의고사와 후속 연습으로 연결한다. MAA 공개 점수분포가 없는 연도는 비교 패널을 표시하지 않는다.
- 검증: `competition-paper-review-browser.test.cjs` 및 `amc-score-distribution-reference.test.cjs` 통과. AMC 8/10/12 연도 색인, 1950 AHSME 단일 시험, 2021 AMC10 D, 원본 점수 입력, AMC 9학년/10학년과 전체 응시자 MAA 기준의 분리 표시를 확인했다. 로컬 작업만; push/배포/Drive 동기화 없음. `raw_youtube.txt` 미추적 파일은 그대로 둔다.

### 2026-11-04 · AMC 원본 검토 브라우저 회귀 기준 갱신

- `8f6712b68 Keep boarding roadmap diagnostics GFIELD mock only`에서 의도적으로 제거된 옛 학년 지도 대회 선택기·원본 성적 비교 UI를 기대하던 브라우저 테스트를 현재 동작에 맞췄다. 저장된 원본 답안 복습 요약은 시험 검토 화면 안에 유지하고, 학년 지도에서 지필드 모의고사 진단으로 오인하거나 서로 다른 원본 시험 성적을 학년별 등급으로 비교하지 않는 경계를 검증한다. Grade 선택/뒤로가기 테스트는 실제 `grade`·`program` URL 복원과 검토 화면 링크를 확인한다. 누락된 기능은 되살리지 않았다.
- 현재 문구와 표시값에 맞춰 부분 채점 안내, 입력하지 않은 답을 포함한 오답 문항, AMC 8 원점수 라벨, AIME 정수 답안 요약의 테스트 기대값도 정리했다.
- 검증: 전체 `competition-paper-review-browser.test.cjs` + `amc-score-distribution-reference.test.cjs` 32/32 통과. `git diff --check` 통과. 코드 기능 변경은 없으며, 2026-11-04 커밋 `ec93604e` 이후의 테스트 기준만 갱신했다. `raw_youtube.txt` 미추적 파일은 그대로 보존한다.

### 2026-11-04 · 웹 검색으로 원본 기출·비교 근거 재확인

- 사용자가 요청한 실제 연도별 AMC 자료를 웹에서 다시 확인했다. MAA 학생 자료 페이지의 “Sample Competition”은 일부 예시 회차다. 전체 연도별 원본은 MAA가 공식 법적 허가를 명시한 LIVE 공개 색인을 사용한다. 색인은 AMC 8 41회, AMC 10 52회, AMC 12 102회, AIME 71회(총 266회; 77년)를 제공하고, 회차별 인쇄 PDF·답안·전문 풀이로 연결한다. [LIVE 연도별 전체 색인](https://live.poshenloh.com/past-contests), [MAA K–12 자료 페이지](https://maa.org/audience/students-k-12/).
- MAA가 직접 공개한 [2022 AMC 10 A 원본 PDF](https://maa.org/wp-content/uploads/2024/08/2022_AMC10A-Problems.pdf)로 원본 시험의 25문항·75분 형식, 점수 규칙 및 종료 전 문제 공개 제한을 확인했다. 이 자료를 시험 종료 뒤 학습·복습에 쓰고, 원문·답안·해설은 LIVE 원본 호스트에서 열도록 하는 기존 구조를 유지한다.
- 점수 비교는 MAA 공개 EduView의 같은 연도·폼 전체 응시자 기준점으로 제한한다. 공개 보고서는 AMC 8 2023–2026 및 AMC 10/12 2022–2025 A/B를 제공하지만, 학년 필터 규준은 확인되지 않았다. 따라서 선택 Grade 맥락과 cohort 기준은 함께 볼 수 있어도 동학년 순위나 학년 능력 등급을 주장하지 않는다.
- 추가로 LIVE 회차 페이지에는 각 실제 문항의 개념 태그, 힌트, 해설과 LIVE 자체 난도 rating이 별도 페이지에 있음을 확인했다. MAA 공식 척도가 아닌 LIVE rating을 진단 등급으로 삼지 않고, 연도·시험형·문항에 맞춘 풀이 링크를 채점 행마다 둔다. 출처 예시: [2025 AMC 10 A Q1](https://live.poshenloh.com/past-contests/amc10/2025A/problem/1), [2026 AIME I Q1](https://live.poshenloh.com/past-contests/aime/2026I/problem/1), [1950 AHSME Q1](https://live.poshenloh.com/past-contests/amc12/1950/problem/1).
- `competition/amc-original-paper-library.js`에 원본 문항 링크 생성 함수를 추가하고, 각 AMC/AIME 답안 행의 “원본 풀이·개념” 링크가 외부 원문 페이지에서 정답·개념·해설을 열도록 했다. 저장소는 문제·답·풀이 콘텐츠를 저장하지 않는다.
- 웹에서 2023 AMC 8 Q1, 2025 AMC 10 A Q1, 2026 AIME I Q1, 1950 AHSME Q1의 실제 LIVE 문항별 URL을 열어 경로 규칙을 검증했다. MAA 사용 허가 표기와 각 페이지에 제공되는 개념 태그, LIVE 난도 rating 및 해설도 확인했다.
- 검증: `amc-original-paper-library.test.cjs` + `competition-paper-review-browser.test.cjs` 32/32 통과. 390px 모바일, 2021 AMC 10 D, AHSME 1950 50번 경계, AIME I/II, 잘못된 폼·문항 번호, 저장 데이터에 원문 응답이 포함되지 않는 경로를 확인했다. `git diff --check` 완료 후 현재 변경을 커밋한다. 사용자 미추적 `raw_youtube.txt`는 그대로 둔다.

### 2026-11-04 · AMC 성적 기록에 공개 동회차 기준 연결

- MAA 전체 응시자 분포가 공개된 연도만 AMC 회차별 기록에 연결했다. AMC 8 기록은 학년도 시작+1년의 1월 시험, AMC 10/12는 시작 연도의 11월 시험으로 매핑하고, AMC 10/12 A·B형을 각각 다른 분포에 연결한다. 공개 분포가 없는 회차는 cohort 값을 만들지 않는다.
- 기록에는 “전체 응시자 기준 · 상위 경계점 이상”과 원점수 경계를 표시하고 해당 MAA EduView 보고서로 링크한다. 사용자 Grade는 함께 유지하지만 같은 학년 백분위·등급으로 변환하지 않는다. 회차별 분포 없는 미래 시험도 빈 기준/가짜 점수로 채우지 않는다.
- 검증: MAA AMC history, score distribution, paper review 브라우저 묶음 41/41 통과. 추가로 AMC 10 A/B 및 AMC 8 연도 대응을 포함한 새 경로 모바일 폭 390px 테스트 1/1 통과. 새 UI/날짜 매핑 회귀 검수를 마친 뒤 커밋한다. 원문·점수 응답은 서버나 로컬 저장에 추가하지 않는다.

### 2026-11-04 · MAA 수상자 명단과 학년 비교 경계 재검증

- MAA의 현행 Student Awards 페이지와 AMC policy 페이지를 웹에서 확인했다. YWMAC 안내는 대회별 최고 점수 참가자와 MAA Section별 상위 참가자를 기리는 별도 수상 프로그램이며, 이름 공개는 동의한 사람만 포함한다. 공개 명단에는 전체 응시자의 점수·분모·학년별 분포가 없으므로 AMC 학년별 등급, 순위, 백분위의 자료로 쓰지 않는다. 오래된 Achievement Roll/Honor Roll 요약이나 제3자 컷 점수도 시즌별 현행 MAA 기준이 직접 확인되기 전에는 제품 기준으로 넣지 않는다.
- 같은 날짜 LIVE 색인의 현황을 대조했다: AMC 8 41회, AMC 10 52회, AMC 12 102회, AIME 71회(총 266회/6,500문항/77년). 연도별 원본·인쇄 PDF·정답·전문 풀이 링크는 LIVE에서 열고, GFIELD에는 회차 metadata와 source routes만 둔다.
- 수상 명단과 전체 응시자 코호트 비교의 차이 및 원본 연도 범위 근거를 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가했다. 시험 점수의 MAA 전체 응시자 기준과 현재 GFIELD 학년별 모의고사 원점수 진단은 별도다.
- 출처: [MAA Student Awards](https://maa.org/student-programs/youth-program-awards-winners/), [MAA current AMC policies](https://maa.org/student-programs/amc/maa-american-mathematics-competitions-policies/), [LIVE complete yearly archive](https://live.poshenloh.com/past-contests).
- 추가 웹 조사에서 과거 MAA AMC 8 결과·수상 보고서(2008)의 학년군별 평균과 recorded-grade 응시 수 표를 찾았다. 2008 표의 Grade 4–5/6/7/8 평균은 각각 10.75/9.88/11.18/12.07, 표본은 2,698/19,726/48,889/75,002다. 이 보고서는 AMC 8에 established norms가 없고 수업·배치 시험과 비교할 수 없다고 직접 경고한다. 따라서 학년 맥락에 관한 역사적 기술통계이지 학생 레벨/등급 기준이 아니다. Stanford 연구자의 연례 보고서 아카이브는 1985–2022 중학교 결과책을 디지털화했다고 설명하지만 제3자 보관소이므로, 제품 데이터에 넣으려면 각 연도의 원본 PDF·표·표본 정의를 추가 검수해야 한다.
- 검증: AMC 원본 라이브러리·MAA 동회차 점수표·원본 검토 브라우저 테스트 36/36 통과, 현행 MAA·LIVE·수상 페이지와 2008 AMC 8 MAA 보고서의 grade summary 문단 열람, `git diff --check` 통과. 원본 문제·답안·해설은 복사하지 않는다.
- 후속 조사: historical grade summary reports의 AMC8 및 high-school report coverage(1980–2010), score reports/percentile breakdowns(2011–2022), 최신 MAA student/school reports의 공개 범위와 정의를 연도별로 inventory한다. 출처별 라이선스·응시자 분모·학년 누락·국제 포함 여부를 기록한 뒤, 근거가 완전한 것만 진단 화면에 고려한다.

### 2026-11-04 · 웹 조사 AMC 학년별 연례 통계 원자료 스테이징

- 사용자의 “웹 검색으로 가져와” 요청에 따라 AMC 연도별 학년 비교 근거를 검색하고 수치 원문을 대조했다. MAA 작성 2009 AMC 8 annual report의 표 2에서 2003–2009 기록 학년군별 참여 수·평균 28행을 대조했다. 보고서는 참여·학년 정보가 기록된 결과만 집계하며, 이 표에서 국내/국제 포함 범위를 따로 나누지 않는다. AMC 8에 확립된 규준이 없고 교실/배치 평가와 비교할 수 없다고 명시한다. 출처 사본: https://pdfcoffee.com/maa-amc-8-25-annual-pdf-free.html.
- MAA 작성 2010 AMC 10/12 annual report의 2007–2010 표 I/II와 2011 AMC 10/12 Grand Statistics 표 사본을 열어 폼 A/B와 학년군별 평균·참여 수를 회수했다. 2007–2011 AMC 10 40행과 AMC 12 70행, 총 110행을 `boarding-school-math/competition/historical-amc-grade/amc10-12-grade-means-2005-2011.csv`에 전사했다. 2010 annual report mirror: https://www.scribd.com/document/51428451/2010-HS-summary. 2011 Grand Statistics copy: https://www.scribd.com/document/990470105/USA-AMC-10-2011-Statistic. 이 문서들은 MAA 작성 통계의 제3자 호스팅 사본이므로 원본 MAA 호스트 회수는 미완료 상태로 기록했다.
- 자료 README와 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 출처·시험연도·폼·학년 정의·모집단·한계를 연결했다. 한국 AMC 8 결과와 보고서 사본의 미국/MAA 참여 통계는 섞지 않는다. 회차별 원본 문제는 266개 연도·시험형 경로를 연결하고 원문·정답·풀이 파일을 복사하지 않는다.
- 이번 변경에서 검수된 과거 학년 평균을 시험 복습 화면에 연결했다. AMC 8 2001–2009, AMC 10/12 2007–2011 A/B 중 시험연도·대회·시험형·정확한 Grade가 일치하고 모든 답을 채점 확인한 경우에만 과거 응시 집단 평균, 표본 수, 원자료 보고서를 보여준다. `4–5`, `8학년 이하`, 미기입 등 합산 학년군은 개별 학년과 매칭하지 않는다. 과거 평균을 현재 능력 등급·백분위·AIME 진출·학교 배치로 해석하지 않는다.
- 검수: 375px 모바일 뷰포트에서 AMC 10 2011 A Grade 9 비교 표시(24,410명, 평균 62.40)와 가로 넘침 없음 확인; 같은 시험의 Grade 7은 학년 묶음 자료만 있어 숨김. AMC 8 2009 Grade 7 표시(50,218명, 평균 10.08)는 앞선 UI 점검에서 확인. 모듈 검증에서 AMC 10/12 A/B 폼별 일치, 미지원 연도, 학년군 매칭 차단을 확인했다. `git diff --check` 통과.
- 다음 수집: 연도별 원본 MAA 학년 보고서/점수-학년 백분위가 더 회수되는 범위를 조사하되, 출처 호스트와 모집단이 확정되기 전에는 이번 비교 데이터에 추가하지 않는다. 로컬 전용이며 push/배포/Drive 동기화 없음. `raw_youtube.txt`는 그대로 미추적 보존.

### 2026-11-04 · AMC 학년 통계 후속 웹 조사

- [Ian Calaway의 AMC Archive](https://sites.google.com/view/ian-calaway/amc-archive/)에서 AMC 8 요약책 1985–2022, 고교 요약 1980–2010 및 2011–2022 디지털 결과가 보관되었다는 조사 경로를 찾았다. 비공식 연구자 아카이브이며 회차별 보고서의 grade 표를 아직 대조하지 않았으므로 데이터 CSV에는 추가하지 않았다.
- 2013·2016 Bard AMC 8 연례 공개 페이지와 일부 MAA 모양의 학교 결과 PDF에서 학년 평균은 확인되지만 학교/센터 집단 통계다. 전국 집단 통계가 아니므로 기준치로 쓰지 않는다. 자료: https://www.bardmathcircle.org/p/2013-amc-8, https://www.bardmathcircle.org/p/2016-amc-8-results-are-in.
- 2016 사용자 포럼에서 구 MAA `Contest Score Grade Report with Percentile` 메뉴의 존재를 확인했으나 현재 연도별 본문 데이터는 검색·열람에서 재생되지 않았다. 원자료 확보로 기록하지 않는다.
- 후속: Calaway 아카이브의 원본 요약 보고서에서 학년별 평균/분포가 실린 회차를 회차·폼·참가 범위와 함께 전사하고 검수한다. 원문 기출은 LIVE 허가 색인 266회 전체 경로 유지. 현재 학생용 정확 Grade 평균 범위는 AMC 8 2001–2009, AMC 10/12 2007–2011 A/B로 제한한다.

### 2026-11-04 · AMC 8 연도별 학년 평균 근거 범위 확장

- 추가 웹 검색에서 [2008 MAA AMC 8 Results & Awards 보고서 사본](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america)의 표 2를 확인했다. 기존 보고서에 있는 2003–2008 행에 더해 2001–2002년의 기록 학년군별 응시 수·평균 8개 셀을 확인해 [`amc8-grade-means-2001-2009.csv`](boarding-school-math/competition/historical-amc-grade/amc8-grade-means-2001-2009.csv)에 넣었다. 근거가 늘어난 것은 2개 시험연도이며, 점수·학년 등급을 새로 만들거나 기존 매칭 규칙을 바꾸지는 않았다.
- [`amc-grade-reference-coverage-by-paper.csv`](boarding-school-math/competition/historical-amc-grade/amc-grade-reference-coverage-by-paper.csv)는 원본 아카이브 266개 회차·폼마다 학년 평균표의 회수 상태, 정확·묶음 학년군, 원본 시험 경로, 통계 보고서 주소를 기록한다. 29개 회차가 평균표와 연결되어 있으며, 그 외 표시는 이번 조사에서 완전한 전국 학년 평균표를 회수하지 못했다는 뜻이지 자료 부재의 증명은 아니다. AIME는 평균표 수집 범위 밖으로 표시했다.
- AMC 8 평균 참조 모듈을 CSV와 재동기화하고 2001–2002 비교 검증을 추가했다. MAA 작성 보고서의 제3자 사본이라는 상태와 모집단 범위 한계는 그대로 유지한다.
- 학교/센터별 평균과 전국 평균 자료를 분리했다. 개별 학교 결과표는 전국 단위 비교에 사용하지 않았다. MAA 구형 학년별 점수 백분위 보고서 본문은 여전히 회차별로 회수되지 않았다.
- 검수 완료: Python 대조에서 catalog 266행과 coverage 266행의 `(program, year, form)` 키가 전부 일치하고 중복·누락이 없음을 확인했다. 평균 원자료 146행 중 29개 회차가 manifest에서 `historical-grade-mean-staged`로 정확히 연결됐다. Node 참조 검사 5/5, `git diff --check` 통과. 로컬 AMC 8 Grade 7·2001 선택 화면에서 LIVE의 인쇄 PDF/답안/해설·문항 해설 링크와 결과 패널의 평균 9.49·표본 58,271명이 노출되는 것도 확인했다. 원본 시험·정답·풀이 파일은 복사하지 않았다. 로컬 수정만; push/배포/Drive 동기화 없음. `raw_youtube.txt`는 미추적 그대로 둔다.

### 2026-11-04 · 한국 AMC 8 학년 평균 원자료 추가 조사

- 웹에서 [2009 AMC 8 한국 결과표](https://www.amcstudy.net/43)와 [2011 AMC 8 한국 결과표](https://www.amcstudy.net/79)를 직접 열어 학년별 응시 수·평균을 확인했다. 각각 한국 참가집단 741명·899명이라고 보고한다. Grade 5–8 평균/인원은 `competition/historical-amc-grade/amc8-korea-grade-means-2009-2011.csv`에 모집단을 `South Korea reported cohort`로 분리해 기록했다. 2011 표의 `<=4` 구간도 따로 보존했다.
- 2009 학년별 응시 수 합은 737/741, 2011 표시 학년별 응시 수 합은 894/899라서 학년 표에 나타나지 않은 4명/5명을 임의 배분하지 않고 각 행의 coverage note에 남겼다. 이는 전국 AMC 8 평균표와 다른 별도 한국 코호트 연구자료이며 현행 제품의 미국/전세계 학년 규준이나 성적 등급으로 연결하지 않는다.
- 검수: 전사 CSV에서 연도별 원문 학년수 합계와 보고된 총 응시자 수 차이를 대조했다. 2011 페이지의 학년 평균 원문: Grade 5 13.16 (68명), Grade 6 11.67 (252명), Grade 7 13.92 (315명), Grade 8 14.20 (255명). 2009 원문: 각각 Grade 5 14.37 (70명), Grade 6 13.11 (158명), Grade 7 15.17 (262명), Grade 8 13.65 (247명). 개인 이름·학교·점수 기록은 옮기지 않았다. `git diff --check` 후 로컬 저장소에만 둔다.

### 2026-11-04 · AMC 8 연도별 문항 응답 집계 연결

- 웹에서 2009 AMC 8 한국 결과표(741명), 2010 MAA 보고 응답표(153,211명), 2011 AMC 8 한국 결과표(899명)를 확인했다. 2009·2011은 한국 참가자 집단이고 2010은 MAA 표의 별도 전체 응답 집단이므로 코호트를 합치거나 Grade 기준선으로 해석하지 않는다. 출처: [2009 AMC 8 결과·문항표](https://www.amcstudy.net/43), [2010 AMC 8 문항표](https://www.amcstudy.net/71), [2011 AMC 8 결과·문항표](https://www.amcstudy.net/79).
- AMC 8 응답 참조에 2009·2011년 25문항씩을 추가하고, 결과의 다시 볼 문항에 그 회차·문항 응답 분포와 원문 출처를 표시한다. 2009년 12번은 LIVE 정답표가 D로 안내하지만 AMC Study의 MAA 응답 표에서는 D와 E 모두 Correct Response 별표가 있어, 문제별 답 키는 D로 유지하고 집단 응답률 계산에는 D+E(65.18%)를 합산한다. 출처 대조: [LIVE 2009 정답표](https://live.poshenloh.com/past-contests/amc8/2009/answers).
- 응답 출처 링크 버그를 수정한 뒤 브라우저 검수를 다시 완료했다. 2009 Q3 A 오답에서 한국 741명 집단·정답률 90.28%·A 선택 7.42%와 원본 풀이/응답 출처 링크, 2011 Q4 A 오답에서 899명 집단·정답률 59.96%·A 선택 14.57%와 출처 링크를 확인했다. 한 문항 제출에서는 전체 시험 비율을 보류한다.
- 검증: AMC 응답 참조 단위 테스트(2009·2010·2011 총 75개 문항 합계/정답률 포함), `node --check`, `git diff --check`. 미추적 `raw_youtube.txt`는 제외한다. 로컬 변경만; push·배포·Drive 동기화 없음.
- 추가 웹 검색으로 2013 MAA 생성 학교 성적표 Grade 7(n=63)·Grade 8(n=55), 2015 싱가포르 학교 성적표 Grade 7(n=10)의 문항 응답표를 찾았다. 두 CSV에는 각각 50행·25행의 선택지/공란/판독불가 비율을 보존한다. LIVE 공식 답안과 대조했고, 결과 화면은 연도·Grade가 정확히 일치할 때만 표시하며 전국 기준이 아닌 특정 학교 집단이라고 고지한다. 2015 Q8에서 답 C 오답 예시로 정답 응답 60%, C 선택 30% 및 표본 고지의 화면 출력을 확인했다. 단위 검사(2009–2011, 2013, 2015)와 2015 CSV↔모듈 25행 대조, `git diff --check` 완료. 후속은 AMC 연도별 MAA 전체/Grade 성적표 검색과 확보 범위 확장이다. 없는 학년·연도 값은 채우지 않는다.

### 2026-11-04 웹 검색 추가: 2019 AMC 8 MAA Overall 학년별 점수 분포

- Beijing XDF의 2019 성적 분석 페이지에서 MAA `Location: Overall` Grade Report의 이미지 3장을 찾았다. Apple Vision OCR 및 시각 대조로 점수 0–25 × 5개 그룹(≤5, 6, 7, 8, unknown) 130 빈도 셀을 [`amc8-2019-global-grade-score-counts.csv`](boarding-school-math/competition/historical-amc-grade/amc8-2019-global-grade-score-counts.csv)에 전사했다. `unknown`은 csv에 보존하지만 학생의 학년 비교에 사용하지 않는다.
- 전체 학년 그룹 수 합계 94,620이 이미지 요약 총계와 맞는다. 보고서 반올림 평균도 ≤5 8.48, Grade 6 8.50, 7 9.35, 8 10.06, unknown 8.09로 맞는다. 단, XDF 기사 본문은 전체 응시 수를 94,675로 달리 적어 내장 MAA 보고 이미지 기준을 썼고 이 불일치를 근거 문서에 기록했다.
- AMC 8 2019 복습 결과에서 Grade 6–8, 5학년 이하 그룹만 같은 표본 점수 위치에 연결했다. Grade 4/5를 나누지 않았고, 엄격히 낮은 점수 비율은 빈도표에서 계산해 공식 percentile·현재 규준·능력 등급으로 부르지 않는다. 특정 연도만 조회된다.
- `amc8-global-grade-score-reference.test.cjs`에 총계·평균·점수 구간·차단 연도 검증을 추가했다. 번들 Node REPL 산술 검증 130셀 통과, 2009 기존 경로 회귀 및 2018 차단 확인. browser UI에서 2019 AMC 8 Grade 7·24/25 예시와 99.65% strict-lower 출력 및 표본/출처 라벨 확인 후 임시 답안을 지웠다. 추가 검색으로 2018 AMC 8 전체 점수 보고서(평균/전체 컷)는 확인했지만 학년별 분포는 없어 연도별 학년 비교에 넣지 않았다. `git diff --check` 완료; node:test 실행은 REPL 하위 프로세스가 결과를 반환하지 않아 미확인. Local only; no push, deployment, Drive sync. 다음 검색은 2010–2020에서 같은 형태의 MAA Overall grade table을 더 찾고, 표본·회차·누적 정의가 대조되는 경우만 추가한다.
- 이어진 2022 자료 검색에서 Think Matrix가 AMC 8 2022 “Contest Score Grade Report” 이미지를 인용하는 것을 확인했다. 그러나 Shimo 이미지의 서명 링크가 만료되어 원수치 대조가 불가능했다. 커버리지 상태를 `grade-report-image-unavailable`로 추가해 완전한 학년 표와 찾았으나 열 수 없는 자료를 구분했다. 수치를 전사하거나 비교 화면에는 연결하지 않았다.
### 2026-11-04 AMC 10/12 전체 평균 자료 확장 · 2002–2006

- 웹 검색으로 MAA 작성 2005 AMC 10/12 연례 보고서의 Table I과 2008 고교 연례 보고서 Table I/II를 확인해 2002–2006 회차별 전체 응시 평균을 기존 비교 참조에 추가했다. AMC 10 2002A, 2003–2006 A/B 및 AMC 12 2002–2006 A/B가 반영됐다.
- 2002 AMC 10 B는 MAA 2005 보고서 텍스트 전사에서 평균 68.5로 읽히지만 공개 역사표는 74.9로 표시해 충돌한다. 정확한 인쇄 표를 확인하기 전까지 해당 폼을 보류했다. 2000–2001 평균은 뒤이은 검색에서 2차 통계표로 확인해 평균만 추가하고 원보고서 독립 검증 제한을 화면에 표시했다.
- 자료 링크는 MAA 저작물의 제3자 보관본이다. 전체 응시 평균만 기록하고, 연도별 상위 백분위나 학년 규준은 생성하지 않았다. 2010 보고서의 학교 우승자 평균 역사표는 혼합하지 않았다.
- 검수 범위: 참조 테스트에 2006 A/B, 2005 A/B, 2002 AMC 12 A/B 및 2002 AMC 10 B 미연결을 추가했다. 브라우저 결과 화면 렌더 QA는 아직 미완료다. `raw_youtube.txt`는 미추적 상태로 보존한다. 로컬 변경만, 원격 동기화/배포 없음.
- 후속 웹 검색에서 AMC 10 2000/2001 평균 64.2/67.8과 AMC 12 2000/2001 평균 64.9/56.6을 찾았다. Math Gold Medalist가 MAA 역사 통계를 출처로 들지만 일부 항목은 원보고서와 독립 검증하지 못했다고 밝혀, 평균 한정·2차 출처로 저장하고 percentile·학년 기준은 추가하지 않았다. 2001 AMC 10 공식 문제지·풀이와 AMC 12 공식 풀이 PDF는 MAA 호스팅 링크를 확인했다. 시험지 텍스트는 복제하지 않고 LIVE 허가 아카이브를 계속 사용한다. 출처 필수값 테스트가 기존 AMC 8 보고서 사본 3행의 누락 라벨도 발견해 채웠고, 참조 테스트 3개 통과·`git diff --check` 완료. 브라우저 화면 렌더 검수는 별도다.

### 2026-11-04 · LIVE 원본의 AMC 8 문항 개념 태그 연결

- LIVE 2010 AMC 8 solutions를 웹에서 열어 25문항 전체의 Concepts, difficulty rating, 문제별 해설 경로를 확인했다. 페이지는 문제를 MAA의 공식 법적 허가로 사용한다고 명시한다. [전체 풀이](https://live.poshenloh.com/past-contests/amc8/2010/solutions) · [Q20 개별 개념·풀이](https://live.poshenloh.com/past-contests/amc8/2010/problem/20).
- 원본 태그·rating·문항 경로를 `competition/historical-amc-grade/amc8-2010-item-concepts.csv`에 전사하고, GFIELD 다섯 진단 영역과 한국어 개념 설명을 `competition/amc-original-item-concept-reference.js`에 연결했다. 화면에서 추천 영역을 직접 바꿀 수 있으며 결과가 원본 태그 분류/수동 수정으로 나뉜다. LIVE difficulty rating은 가져왔지만 지필드 학년/등급/진단점수로 쓰지 않는다. 원문·정답·힌트·해설은 저장하지 않는다.
- 회귀검사: source-reference·연도별 1,025행 inventory·paper-review-analysis 단위 검사 16/16 통과, JS 구문 검사 및 `git diff --check` 통과. Playwright 브라우저 자동 테스트는 bundled Node에서 `MODULE_NOT_FOUND`로 미실행이며, IAB에서 2010 AMC8 화면의 25/25 개념 추천/문항 출처 링크 및 인쇄 PDF·답안·전문 풀이 링크 렌더를 확인했다. 결과 제출 UI 상호작용은 미확인.
- 같은 형식의 LIVE AMC 8 모든 연도 페이지를 직접 조회해 1985–2026(2021 제외) 41회, 1,025문항의 개념 태그·rating·문항 URL을 `competition/historical-amc-grade/amc8-item-concept-source-inventory.csv`에 수집했다. 이어 175개 고유 태그를 `amc8-gfield-concept-crosswalk.csv`로 GFIELD 5개 영역에 연결하고, 2010년 문항별 검토값은 유지했다. 다른 연도는 LIVE 태그에 따른 수정 가능한 영역 제안이며, 실제 문항 내용을 독립적으로 검토한 완전한 진단 분류나 학년 수준 판단은 아니다.
- 이어서 기존 연도 선택기로 1985/2026 등 과거·최신 회차를 열어 영역 제안과 출처 링크, 오답 결과, 맞춤형 GFIELD 연습 연결을 실제 화면에서 검증한다. 오분류/복합 태그를 정정한 뒤 AMC 10/12·AIME의 전체 회차/폼 태그 수집과 크로스워크를 이어간다. 원문·답·풀이 미복사. `raw_youtube.txt` 미추적 파일 보존.
- 로컬 전용, 원격 반영·배포·Drive 동기화 없음.

### 2026-11-04 · AMC 8/10/12/AIME 원본 개념자료 전 회차 수집

- 웹에서 [LIVE 전체 연도별 시험지 아카이브](https://live.poshenloh.com/past-contests)와 [문항별 개념 색인](https://live.poshenloh.com/past-contests/concepts)을 확인했다. LIVE 페이지는 원문 문제의 MAA 공식 사용 허가를 명시한다. 실제 문항·보기·답·힌트·풀이 텍스트는 복사하지 않고, 문항 번호/원본 태그/공개 difficulty rating/원본 문항·해설 링크만 로컬 CSV에 저장했다.
- `boarding-school-math/competition/amc-item-concept-source-inventory.csv`: 266회, 6,500문항 (AMC 8 1,025 / AMC 10 1,300 / AMC 12 3,110 / AIME 1,065). 별도 `amc-live-concept-taxonomy.csv`: 현행 LIVE 개념 분류 256개. `amc-gfield-concept-crosswalk-all.csv`: 전체 원본 태그 911개의 GFIELD 진단 영역 제안. 현행 개념 목록에 없는 655개 태그는 slug 이름 분석 기반으로 자동 제안하고 교사 검토 필요를 기록했다. AMC 8 기존 2010 교사 검토 매핑과 기존 연도별 태그 매핑은 보존했다.
- `amc-original-item-concept-reference.js`가 이제 네 대회의 전 회차를 조회하며, paper review 영역 선택은 AMC 8/10/12/AIME 모두 여섯 영역(식과 대수 관계 / 수와 정수의 성질 / 기하 도형과 측정 / 경우의 수와 확률 / 자료와 통계 / 함수와 그래프)을 지원한다. 답안에 따라 오답·미응답, 원본 해설 링크와 GFIELD 유사 연습으로 이어지는 UI에 태그 영역 제안을 연결했다. LIVE rating을 학년·점수·숙달도 기준으로 쓰지 않는다.
- 재현: `python3 boarding-school-math/scripts/fetch_live_amc_item_inventory.py` (LIVE 공개 페이지에서 원본 메타데이터 새로 수집), 이후 `python3 boarding-school-math/scripts/build_amc_item_concept_reference.py` (전체 CSV crosswalk와 JS 참조 모듈 재생성). 현재 시험지 인쇄/답안/해설은 원본 호스트 링크를 사용한다.
- 검증: LIVE 메타데이터 재생성 후 6,500문항/266폼/911 태그/256 현행 분류 집계 확인. `amc-original-item-concept-reference`와 `paper-review-analysis` 검사 17/17 통과, JS 구문 3개 및 Python `py_compile`, `git diff --check` 통과. IAB에서 2025 AMC 10 A 원본 PDF·정답표·전문 풀이·문항별 출처 링크, 25개 답안/영역 입력 필드를 확인했다. 결과 제출 패널의 최신 화면 렌더와 655개 태그 교사 검수는 남아 있다. Playwright는 이번 추가분에서 실행하지 않았다.
- 로컬 커밋 `Index year-by-year AMC and AIME source concepts`에 포함. 카탈로그의 266개 인쇄 PDF 링크를 모두 HEAD 확인해 사용 가능 응답을 받았다. Push/배포/Drive 동기화 없음. `raw_youtube.txt` 미추적 원본은 스테이징·커밋하지 않았다. 655개 현행 색인 밖 태그의 자동 분류는 실제 문제의 교사별 개념 검토가 아니다.
- 후속 교차표 검수에서 태그 부분 문자열 충돌(예: `derangements`의 `range`)을 찾아 전체 911 태그를 LIVE 원분류 우선으로 재분류했다. AMC 8/전체 크로스워크와 6,500개 모듈을 다시 생성했고, 해당 충돌 사례 회귀검사를 추가했다. 재검증 17/17 통과. 보정분까지 포함해 커밋은 로컬에만 보관한다.

### 2026-11-04 · AMC 10/12/AIME 원본 오답에서 개념별 GFIELD 창작 연습 연결

- 웹 조사에서 [LIVE AMC/AIME 연도별 아카이브](https://live.poshenloh.com/past-contests)가 MAA 허가를 밝히고 266개 시험지·6,500문항의 인쇄본, 답안, 풀이, 문항별 개념/난이도 링크를 제공하는 것을 확인했다. 대표 경로: [2026 AMC 8](https://live.poshenloh.com/past-contests/amc8/2026), [2025 AMC 10 B 정답](https://live.poshenloh.com/past-contests/amc10/2025B/answers), [1950 AMC 12](https://live.poshenloh.com/past-contests/amc12/1950), [1983 AIME 풀이](https://live.poshenloh.com/past-contests/aime/1983/solutions). MAA의 [AMC 10A 공식 풀이 PDF](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf)는 교육 목적 공유와 수익 목적 복제를 구분하므로, 앱은 원문을 복사하지 않고 허가 아카이브의 직접 링크를 유지한다.
- 이미 연결된 AMC 10에 이어 AMC 12와 AIME 복습에서 오답/미응답 원본 문항의 개념 태그를 지필드 자체 모의고사 및 개념 연습으로 전달한다. 직접 태그가 일치하는 GFIELD 창작 문항을 먼저 보여 주고, 해당 개념 연습이 없는 경우 선택 영역 문항으로 넓힌다. 원본 연도·폼·문항과 진단 맥락을 후속 화면까지 보존한다. 지필드 문제은행의 실제 문제와 풀이를 사용하며 AoPS 등 외부 교재로 보내지 않는다.
- AMC 12 창작 연습 15문항 및 AIME 창작 연습 12문항에 각 문항이 실제 다루는 개념 태그를 부여했다. UI는 LIVE 개념 태그를 원문 풀이에서 발견한 신호로 표시하며, 공식 정답/등급/학년 예측 또는 동등 난도 증거라고 주장하지 않는다. 시험 성적과 원본 개념 분류는 별도 유지된다.
- 수동 브라우저 검수: 2025 AMC 10 원본 답안 대조에서 Q1 오답을 잡고 정답표, 풀이, 출처 개념을 표시했으며, 후속에 지필드 창작 문항 3개가 연결됐다. AMC 12 직접 개념 링크는 일치하는 창작 문항 1개를 보였다. 2025 AIME I Q1·2 선택 흐름은 나머지/경우 나누기 개념에 맞는 창작 문항 3개를 표시했다. 연도/폼/문항 메타데이터 전달은 코드 경로를 확인했다.
- `git diff --check` 통과. 이 셸에서 `node`, `bun`, `deno` 실행 파일을 찾지 못해 JS 구문 CLI 검사는 미실행; 별도 브라우저에서 페이지를 열고 기능을 확인했다. `raw_youtube.txt`는 미추적 원본으로 그대로 제외한다. 로컬 전용; push/배포/Drive 동기화 없음.
- 다음 진행: AMC 8 태그별 창작 연습에도 같은 연결 UX를 적용한 뒤, 911개 교차표 태그 중 자동 분류로 생성된 태그를 교사 검토 큐로 나누고 정리한다. 원본 자료의 연도별 인쇄/답안/해설 경로는 전 회차 연결된 상태다.

### 2026-11-04 · AMC 8 연도별 원본 → 지필드 창작 학습 연결 마감

- 추가 웹 검색으로 [LIVE의 MAA 허가 연도별 AMC 원본 아카이브](https://live.poshenloh.com/past-contests), [문항 개념 색인](https://live.poshenloh.com/past-contests/concepts), [MAA AMC 공식 안내](https://maa.org/student-programs/amc/)를 재확인했다. 전체 연도별 원본은 인쇄용 PDF·답안·해설로 연결하고, GFIELD는 실제 시험 문구를 복제하지 않는다. 기존 로컬 색인은 AMC 8/10/12/AIME 266회·6,500문항이며 시험 연도별 원본 경로를 이미 포함한다.
- AMC 8 복습의 오답/미응답 개념을 자체 모의고사까지 전달하고, 모의고사 결과는 원본 출처 개념과 분리한 `mockConcepts`로 후속 연습에 넘긴다. 25개 지필드 창작 연습 문항에는 각 문항의 실제 풀이 개념 태그를 부여했다. 후속 학습은 원본 또는 모의고사 오답 개념과 일치하는 지필드 창작 문항을 먼저 골라 보여 주고, 개념을 연결하지 못할 때만 선택한 영역 전체로 넓힌다. 원문 출처는 연도·폼·문항을 유지한다.
- AMC 8 태그 175개의 한국어 표시 이름을 crosswalk에서 로드하고, 개념 표시는 4개 뒤 `외 N개`로 접는다. 문항 선택 수가 길게 나열되지 않게 요약하며, 원본/모의고사 태그가 같은 창작 문항을 두 번 세지 않는다. 긴 AMC 8 오답 목록을 전달한 수동 브라우저 점검에서 한국어 문구·25개 연결 연습 렌더·연도별 원본/결과 돌아가기 링크 및 콘솔 오류 없음 확인.
- `git diff --check` 통과. 별도 자동 테스트는 추가하거나 실행하지 않았다. AMC 8 전체 미응답 QA 흐름은 이전 수동 점검 중 로컬 집계형 지필드 모의고사 결과 요약 1건을 이 기기에 생성했다(개별 답안·이름·학교 기록 없음). 이 기록은 다른 사용자 데이터와 분리 확인할 방법이 없어 지우지 않았다. `raw_youtube.txt`는 원본 미추적 파일로 보존·스테이징 제외.
- 변경은 Mac 로컬 저장소에만 있다. push·배포·Drive 동기화 없음. 후속으로 원본 개념 매핑 중 LIVE 자동 제안을 교사 검토 대상으로 나누고, 대회 원본의 연도별 학년/집단 비교는 회수 가능한 해당 연도 출처에 한해서 확장한다. 보유한 전체 참가자 점수분포와 학년별 평균/분포를 혼동하지 않는다.

### 2026-11-04 · AMC 8 benchmark web search follow-up

Searched 2016–2024 AMC 8 MAA Overall grade score reports and recent cutoffs. Search results reconfirmed the existing 2018 whole-contest report row, and the 2023–2026 all-participant report figures already staged from MAA score reports. No new publicly accessible MAA overall grade-by-score table was recovered. The 2020 Bard Math Circle result is a participating circle's local summary (e.g., one grade average), not a national cohort; excluded it from the comparison dataset. Keep the existing same-year/matching-cohort rules and do not convert contest marks into a school grade equivalent. Web search sources reviewed: https://mathcontest.org/sites/default/files/AMC8-2018-Score-Distribution.pdf ; https://www.bardmathcircle.org/p/2020-amc-8 .

### 2026-11-04 · AMC 10A Grade 7 연도별 통계 보충

- 사용자가 요청한 웹 검색으로 [Archimedean Schools 2019 AMC 10A 게시물](https://www.archimedean.org/amc-grade-7-student-sailalitha-kodukula-makes-history/)을 확인했다. 해당 페이지는 Grade 7 참가자 1,982명, 평균 59.72/150을 보고한다. MAA 원본 통계 PDF는 회수하지 못했으므로 학교가 공개한 2차 보고로 분류했다.
- 정확히 AMC 10A · 2019 · Grade 7에서만 결과에 노출하도록 통계 CSV/참조 모듈/coverage manifest를 연결했다. 화면에서 출처의 2차 성격과 제한을 명시한다. 백분위·현재 능력 등급·타 연도 비교로 확장하지 않는다.
- 구현 파일: `boarding-school-math/competition-paper-review.html`, `boarding-school-math/competition-paper-review.js`, `boarding-school-math/competition/amc-historical-grade-reference.js`, `boarding-school-math/competition/historical-amc-grade/` 하위 CSV/README; 근거 기록은 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.
- 수동 브라우저 확인: AMC 10 A 2019, Grade 7에서 LIVE 정답표 대조 후 결과에 기록 학년 참가자 1,982명·평균 59.72/150·학교 2차 출처 안내 및 링크가 표시된다. 인쇄/PDF 링크와 25개 문항의 답안·원본 풀이 링크가 선택되는 상태도 확인했다. 검수용 입력은 저장하지 않고 새로고침으로 초기화했다. CSV coverage 266행 및 신규 원자료 1행 확인, `git diff --check` 통과.
- 다음 작업: 다른 AMC 연도·학년의 공개 학년 통계와 보고서를 웹에서 더 찾아 회차/폼/모집단이 검증된 원문만 같은 방식으로 추가한다. 현재 2019 A/Grade 7 외의 연도/폼에 이 평균을 확대하지 않는다. `raw_youtube.txt`는 미추적 원본이며 이번 변경에서 제외한다. 원격 push·배포·Drive 동기화 없음.

### 2026-11-04 · MAA 연도별 Grade Report 메뉴 인덱스 추가

- MAA의 2022-02-04 Internet Archive 페이지 정적 HTML에서 39개 AMC 8/10/12 통계 메뉴 ID를 회수했다. 목록은 AMC 8 2010–2020, AMC 10/12 2009–2020 및 2021 봄·가을 A/B이며, MAA 메뉴가 Grade Average와 점수별 Grade Report를 설명한다. `maa-historical-report-menu-2022-02-04.csv`에 ID·날짜·레이블을 기록했다.
- 266행 coverage CSV에 보존 메뉴 ID·레이블·캡처 URL·본문 회수 상태 열을 추가했다. 67개 AMC8/10/12 원본 항목에 ID가 대응하지만 Internet Archive의 ReportViewer 본문은 보존되지 않았다. 이 ID 매핑은 연도별 원자료 회수 인덱스이며 통계값은 아니다. 2013 AMC 10A 미국 위치 Grade 7–10 표와 2019 AMC 10A Grade 7 전국 학년 평균 외에 새 수치는 추가하지 않았다.
- 검증: coverage 행 266개 유지, CSV 파싱 overflow 0, MAA 메뉴 ID 39개 고유, 2021 A/B vs C/D가 각각 88/89 및 93/94로 정확히 분리됨. 다음 단계는 이 보고서 ID로 원본/동시대 사본의 실제 본문·점수표를 회수하는 것이다.
- 현재 브랜치 `codex/boarding-g7-nsa-mac-20261017`; 이전 데이터/UI 커밋 `beb6e8b4`, 검색·인수인계 커밋 `82d8c517`; 이번 메뉴 인덱스 작업은 아직 미커밋. `raw_youtube.txt`는 미추적 사용자 파일로 보존한다. push·배포·Drive 동기화 없음.

### 2026-11-04 · AMC 연도별 학년 자료 웹 검색 후 모집단 재분류

- 연도별 검색에서 AMC 8 2013/2014/2016, AMC 10/12B 2015–2022의 Bard Math Circle 행사 보고와 2015 싱가포르 학교 성적 PDF를 확인했다. 모두 해당 행사·학교 응시자 집단 결과여서 전국 Grade Report 값으로 합치지 않는다. 2019 AMC 10A 전국 Grade 7 평균(59.72, 1,982명)처럼 전국 집단과 회차·학년이 일치하는 기존 행만 비교 자료로 유지한다.
- 2011 AMC 8 한국 MAA 결과 재게시에는 학년 평균, 점수별 학년 빈도/백분위, 문항별 응답률이 함께 있다. 이 자료는 기존 한국 집단 CSV에 이미 전사되어 있어 중복 수치를 추가하지 않았고, 개인 수상자 명단은 가져오지 않았다.
- 검색 근거·범위는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`의 `연도별 AMC 8/10 현지 보고서 구분` 절에 기록했다. 새로운 전국 학년 행은 없으며 MAA 메뉴 ID에 대응하는 원 보고서 본문 확보를 다음 검색 작업으로 유지한다.
- `git diff --check` 완료 후 이 문서 기록을 별도 로컬 커밋으로 보관한다. `raw_youtube.txt` 미추적 원본은 건드리지 않았다. push·배포·Drive 동기화 없음.

### 2026-11-04 AMC 8 학년 평균 연도자료 추가

웹에서 99CEF의 2013·2014 AMC 8 분석 보고서 원문을 찾아 Global·Taiwan의 Grade 5–8 평균·인원을 분리 전사했다. 원 CSV에는 두 모집단과 `<=4` 묶음값을 모두 보존하고, 복습 화면 lookup에는 Global 정확 Grade 5–8만 연결했다. 2013 Global 학년 행은 146,766명/전체 149,709명, 2014는 141,795명/전체 144,737명이며 각각 학년 미기재 2,943명과 2,942명을 할당하지 않았다. 대만 표본은 각 연도 전체와 합계가 일치한다.

검증: 두 연도 각각 원 CSV 10행, 모집단별 인원 합계, runtime lookup Grade 5–8 4행, coverage CSV 266행을 정적 확인했고 `git diff --check` 통과. JavaScript 엔진 CLI가 이 실행 환경에 없어 실제 JS 실행은 미실시. 브라우저는 기존 localhost 경로에서 이 checkout을 제공하지 않았고, file URL은 브라우저 보안 정책이 차단해 화면 상호작용 검수는 보류. 현재 연도별 공개 AMC8 grade-mean lookup에는 2013–2014 빈칸이 채워졌고, 2015–2016은 표본에 근거한 전체 학년 보고서가 더 확보될 때까지 미등록으로 둔다. 변경은 로컬 커밋; push·배포·Drive 동기화 없음. `raw_youtube.txt`는 미추적 사용자 파일로 제외.


### 2026-11-04 AMC 8 2015 연도 자료 추가

추가 웹 검색에서 99CEF 2015 AMC 8 분석 보고서를 회수했다. Global·Taiwan 학년별 인원/평균을 모두 원 CSV에 남기고, Global Grade 5–8 평균만 해당 연도 lookup에 연결했다. Global 전체와 기록 학년 표 차이는 2,454명으로 명시한다. 보고서의 25문항 Global·Taiwan 선택률·공란·판독불가 비율도 별도 CSV로 보존했고, 정답 표식 25개를 LIVE 답안표와 대조했다. 화면에는 전체 Global 반응률만 제공한다.

정적 검증: 2015 평균표 10행, 문항반응표 50행(두 모집단 × 25문항), Global 응답 lookup 25행, 퍼센트 합계 허용오차, 답안키 대조 및 coverage CSV 266행을 검사한다. 실제 브라우저 상호작용은 이 checkout의 localhost 경로를 확보하지 못해 계속 보류. 이 다음은 추가 AMC8 2016/이전 보고서 원문 검색과 2011–2020 MAA report-body 복구 탐색이다.


### 2026-11-04 · AMC 8 2012/2015 웹 원자료 후속 반영

- 검색으로 99CEF의 2012 상세 보고서와 2015 보고서를 다시 확인했다. 2012/2015 Global 정확 Grade 5–8 평균을 연도별 lookup에 넣고, Taiwan·묶음학년·unknown 행은 별도 CSV로 보존했다. 원본 LIVE 답안표에 각 연도 25개 정답을 대조했고 2012/2015 Global 문항 응답 자료를 lookup으로 연결했다. 2012의 Global·Taiwan 반응률 50행과 2015의 50행을 각각 CSV로 보관한다.
- 2012 상세 보고서 전체(151,117/평균10.64)와 별도 연도표(150,360/10.66)는 서로 다른 보고 수치라 구분해 남겼다. coverage/근거 문서에 차이를 명시했다. 2016 검색에서 확인한 Bard 행사 표본(35명)은 전국 기준에 사용하지 않았다.
- 검수: Node REPL에서 AMC 8 2012/2015 Grade 5–8 reference 8개를 로드하고 2012 Global, 2015 Grade 6/7 모두 Global 반응표을 확인했다. 2012/2015 Global 25개 answer key가 LIVE와 일치한다. 반응률 총합은 2012 Global과 2015 Global/Taiwan에서 100%±0.06 안에 든다. 2012 Taiwan Q12 text extraction은 95.01%로 합계 불일치해 미검증 표시했고 앱은 Global만 쓴다. `git -c core.whitespace=cr-at-eol diff --check` 통과. 웹 화면 브라우저는 현재 checkout을 제공하는 localhost 경로를 확인하지 못했으므로 UI 검수를 주장하지 않는다.
- 작업 위치: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`, parent commit `ee14f04f4`. 로컬 변경 미커밋. `raw_youtube.txt` 사용자 원본 제외. push/deploy/Drive sync 없음. 다음은 정적 검수 후 추가 연도별 원문 검색(AMC 8 2016, 2011 및 MAA legacy report body)이다.


### 2026-11-04 · AMC 8 2013·2014 전체 응답률 웹 자료 추가

- 사용자 요청에 따라 웹 검색에서 99CEF AMC 8 2013·2014 원 보고서의 Global 및 Taiwan 문항별 선택·공란·판독불가 비율을 확보했다. 전체 인원은 각 모집단 2013 Global 149,709/Taiwan 9,811, 2014 Global 144,737/Taiwan 9,199이다. 정답 표식은 LIVE의 각 연도 키와 확인했다. 자료는 `amc8-2013-global-taiwan-item-response.csv`, `amc8-2014-global-taiwan-item-response.csv`에 50행씩 들어간다.
- 런타임은 2013·2014 Global 전체집단 분포를 모든 선택 학년에 공통으로 보여준다. 2013 MEC 63명/55명 학년별 학교 표본은 provenance로만 두어 Global 응답 테이블을 덮지 않게 했다. 2015 단일 학교 표본도 기존에 Global 우선 처리되어 있다. cache query `20261104-10`으로 갱신했다.
- 기존 Node 회귀 검사 파일의 2013/2015 학교 표본 기대값을 Global runtime에 맞춰 변경했다. bundled Node REPL에서 수정 모듈을 불러 2012–2015 연도별 25문항, 2013/14 50개 키, 표본수, 연도별 런타임 참조 및 2013 Global Q20 자동 제외를 확인했고 이상 없음. Node CLI는 이 셸에 없어 `.cjs` 전체 테스트는 직접 실행하지 못했다. CSV 100행은 각 모집단에서 25개씩 확인했고 비율 합계는 2013 Global Q20만 99.59%로 불일치, Taiwan Q25는 원 보고서 B 선택 52.17%로 교정 후 합계 허용오차 통과; Q20은 원자료 보존 및 runtime 제외. `git -c core.whitespace=cr-at-eol diff --check` 통과. 2013/14 원 PDF 링크는 웹 도구로 본문 확인했으나 terminal HTTP는 404를 반환했고 UI 검수는 아직 하지 않았다.
- 다음: 검증 후 이 추가분을 커밋. 이어 AMC 8 2016 및 MAA legacy report body를 웹에서 계속 찾는다. `raw_youtube.txt` 미추적 파일은 건드리거나 스테이징하지 않는다. push/deploy/Drive sync 없음.

### 2026-11-04 · AMC 8 2016·2020 학년 통계 검색 후속

- 웹에서 MAA 과거 report 메뉴의 2016 AMC 8 ID 63과 LIVE 2016 원본 답안 페이지를 확인했으나 MAA ReportViewer 본문/전국 학년표는 확보하지 못했다. 발견된 Bard 2016 집단은 35명 행사 표본이며, Ivy League 게시물도 준비반·지역 인원 통계라 전국 Grade mean으로 쓰지 않았다.
- 2020도 Bard 행사 학년 평균만 찾았고, MAA 공개 전국 학년표는 회수하지 못했다. Think Academy 2차 안내의 전체 평균·컷오프는 학년별 Grade Report로 오인하지 않는다. 기존 coverage는 2016/2020 `no-grade-table-recovered`를 유지한다. 탐색 및 출처 판단은 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 남겼다.
- 다음은 AMC 8 2016/2020의 MAA Grade Report 원문 본문 또는 독립적으로 확인 가능한 연도별 전체 점수분포를 검색하고, 확인되는 범위에서 해당 모집단만 별도 비교에 추가한다. 원본 모집단·연도·학년이 불명확한 학원 표본은 전국 규준으로 확대하지 않는다. 2013/14 문항응답 업데이트는 커밋 `627c10c6`; `raw_youtube.txt`는 미추적 사용자 파일로 그대로 둔다.

### 2026-11-04 · AMC 8 2011 MAA 학년표 웹 재조사

- 웹 검색으로 당시 MAA 결과 요약 보존본, 전국 `Grade_and_Gender_Average.pdf` 경로를 인용한 동시대 게시물, 2011 참가 규모를 제시한 Connecticut 교육 자료를 확인했다. 보고서의 전체 전국 학년표/PDF는 회수되지 않았다. 검색 색인상의 초기 25·24점 학년 건수는 잠정 부분 집계이므로 규준으로 추가하지 않았다.
- 추가한 것은 커버리지 표의 직접 보고서 경로·회수 상태와 증거 문서의 출처·분모 주의사항이다. 한국 2011 학년 평균 n=899는 기존 별도 한국 모집단 CSV에 이미 있으며 전국 통계와 섞지 않는다. CT 자료의 총원 153,485와 99CEF 최종 전체 요약의 152,745가 달라 전국 학년 평균을 역산하지 않는다.
- 변경 파일: `boarding-school-math/competition/historical-amc-grade/amc-grade-reference-coverage-by-paper.csv`, `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. 다음은 2016·2020 및 MAA legacy report body의 공개 원자료 검색을 이어간다. `raw_youtube.txt` 미추적 원본은 보존·제외.

### 2026-11-04 · AMC 8 2016·2020 보고 경로 재검증

- 웹에서 AMC Summary of Results and Awards 인쇄 아카이브의 2010 종점과 MAA Historical Statistics 온라인 ID 63/87을 교차 확인했다. 상세 `Contest Score Grade Report with Percentile`을 선택할 수 있었으나 2022년 보존본에는 실제 보고 표가 없다.
- 2016·2020 전국 학년별 점수표는 미회수 상태로 유지했다. MAA 지역 뉴스레터의 2016 평균도 확인했으나 참가수 108,295가 99CEF 분석의 108,227과 달라 별도 보고값으로 보존한다. 2020 Wisconsin 보고는 미국 전체 평균 10.01만 제공하고 학년/분모는 없다.
- 자료 상태 및 경로를 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 기록. 다음은 ID 63/87 report body 복구를 계속하거나, 학년별 점수표가 실제 공개된 다른 회차/지역 보고서의 모집단을 분리 추가한다. `raw_youtube.txt`는 제외.


### 2026-11-04 · 웹 검색 회수: 2020 AMC 8 학년 평균표

- TestDaily에 재게시된 MAA `Grade and Gender Average AMC 8 2020 · Location: Overall` 이미지를 웹에서 직접 회수했다. Apple Vision OCR과 이미지 셀 대조로 Grade 5–8 응시 인원/평균을 확인하고 연도별 자료 CSV·비교 lookup·coverage에 등록했다. `<=4`와 `UNK`는 그룹 상태로 보존한다.
- MAA 보고 이미지의 `All`은 n=56,099·평균 10.00이다. MAA Wisconsin Section의 미국 평균 10.01과 모집단/보고값이 달라 합치지 않는다. 2016 Grade Report는 아직 미회수. 근거: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.
- `raw_youtube.txt`는 미추적 사용자 파일로 보존·제외.


### 2026-11-04 · AMC12A 연도별 학년 평균 보고서 회수

- 웹 검색으로 99CEF AMC12A 연례 분석 보고서의 2012, 2013, 2014, 2015, 2016, 2018 A형 학년별 인원·평균표를 회수했다. Global 모집단(2012–2016)과 미국·캐나다(2018)를 분리하고 Taiwan 통계는 혼합하지 않았다. PDFKit 텍스트 및 렌더한 표 페이지 이미지로 확인했다.
- 정확 학년 평균 7–13(2016은 14 포함)을 paper review lookup에 등록했다. `<=6`, unknown은 원 CSV에만 그룹으로 남겨 특정 학년에 매칭하지 않는다. 학년 수와 평균은 같은 AMC12A 연도에만 비교한다. report-level overall 평균과 2014 weighted subgroup mean 차이(64.00 vs 64.02)는 원문 값을 유지하고 기록했다.
- 변경: `amc12a-grade-means-2012-2018.csv`, `amc-historical-grade-reference.js`, grade coverage manifest, README 및 `AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`. JavaScriptCore에서 2012–2018 매칭 표본을 확인하고 CSV의 참가자 수 합계와 `git diff --check`를 점검했다.
- 다음: 연도별 원본 시험 문제·정답·해설 워크플로는 LIVE 자료 인벤토리에 이미 연결되어 있다. 추가 학년 비교표는 AMC12 B형, AMC10 2017/2019 및 2017/2019 AMC12A의 연도별 원문을 계속 검색한다. 과거 평균은 학년 등급 예측으로 쓰지 않는다. `raw_youtube.txt`는 제외했고 원격 push/배포/Drive 동기화 없음.


### 2026-11-04 · AMC12B 2012 및 후속 연도 통계 웹 검색

사용자가 연도별 실제 AMC 자료를 웹 검색으로 확보하도록 요청해 2012 AMC12B 원시험지, MAA 해설지, 학년별 통계 보고서를 각각 검색했다. LIVE의 2012B 원본 페이지는 인쇄 PDF·정답·전문 풀이를 제공하며 MAA의 교육용 재사용 허가를 명시한다. MAA 작성 2012 해설지 사본도 검색됐고 해설지 자체에 시험문항/해설의 교육용 복제 허가 문구가 포함되어 있다. 기존 원본 카탈로그는 2012B 인쇄/답/풀이 링크를 이미 갖고 있어 중복 항목을 만들지 않았다.

2012B grade 통계로 검색된 결과는 전체 평균 70.08, AIME cutoff 99, DHR 114 등 전체집단 값뿐이다. College Confidential의 당시 글은 MAA 2012B 통계 메뉴로 이어지는 경로와 상위 5% 미포함 당시 상태를 언급하지만 학년별 표를 제공하지 않는다. MAA 보존 메뉴에는 `AMC 10/12 B 02/22/2012` 결과 항목이 남아 있으나 ReportViewer 본문은 보존되지 않은 상태다. Grade 11/12 등 전국 학년 평균 숫자는 새로 만들지 않았다. 2015–2017 검색에서는 2015–2017 Bard Math Circle 행사 소표본만 확인되어 전국 수치에서 제외했고, MAA 2016 교사 매뉴얼은 2015 요약 자료가 당시 게시됐다고만 확인해 준다.

출처: [LIVE 2012 AMC12B 원시험지·정답·풀이](https://live.poshenloh.com/past-contests/amc12/2012B), [MAA 2012 AMC12B 해설지 사본](https://www.isinj.com/mt-amc12/2012AMC12-Bsolutions.pdf), [당시 MAA 통계 페이지를 가리키는 2012 대회 토론](https://talk.collegeconfidential.com/t/official-amc-12-2012-discussion-thread/1242057?page=14), [2012B 전체 평균 등 2차 연도 통계표](https://mathgoldmedalist.com/competitions/amc-12), [2016 MAA 교사 매뉴얼 검색본](https://studylib.net/doc/8764350/amc-10-12-teachers--manual---mathematical-association-of-...). 연도별 학년표 발견과 전체 평균 발견을 서로 다른 데이터 상태로 유지한다.

### 2026-11-04 · 2014 AMC10B 학년 평균 웹 검색·연도 조회 연결

GEMT 2014 AMC10B/12B 연례 보고서에서 2014 AMC10B Global 학년별 행을 추가 확인했다. Grade 7 (n=1,511, mean 77.36), 8 (3,178, 79.36), 9 (12,551, 64.14), 10 (22,389, 73.76)을 기존 exact-year/form/grade 결과 참조에 넣었다. `<=6` 및 미기재 학년은 집계 파일에 보존하되 개인 학년 조회와는 매칭하지 않는다. Taiwan 행은 제외했다.

출처 내부 집계가 일치하지 않는다. 학년 행 인원 합은 41,675이며, 보고서 p.3 요약표는 전체 n=42,032, p.4 점수 구간표는 n=41,682다. 하위행의 인원 가중 평균은 71.38, p.3 인쇄 전체 평균은 71.45다. 어떤 숫자도 보정하지 않았고 이 차이를 각 행의 주석과 coverage manifest에 남겼다. 자료는 웹 인덱스 텍스트에서 전사했으며 로컬 PDF 페이지 렌더는 확인하지 않았다.

검증은 CSV 행·연도별 그룹합과 런타임 lookup을 대조한다. 출처와 제한은 [AMC 학년 비교 근거](boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md) 및 [GEMT 2014 보고서](https://www.gemt.org.tw/wp-content/uploads/2013/10/2014AMC10B12B%E5%88%86%E6%9E%90%E5%A0%B1%E5%91%8A0415.pdf)에 기록했다. `raw_youtube.txt`는 수정하지 않는다. Local only; no push, deployment, or Drive sync.

같은 보고서 p.8의 AMC10B 문항별 Global 응답표 A–E/무응답/판독불가 비율 25행도 연도·폼 정확히 묶어 item-response reference에 연결했다. LIVE answer key와 25개 정답을 교차 확인했다. 사용 화면은 학생이 선택한 오답 비율 또는 최다 오답 비율을 과거 집단 맥락으로만 보여주며, 개별 오개념 판정이나 학년 기준은 아니다. CSV `amc10b-2014-item-response-percent.csv`와 증거 문서에 출처·n 및 p.3 전체 인원(42,032) 대 p.4 response denominator (41,682) 차이를 남겼다. PDF는 웹 인덱스 텍스트로 전사했고 로컬 페이지 이미지 검수는 하지 않았다.

웹 검색에서 추가 확보한 2016 AMC10A/12A 99CEF 보고서 Global 문항별 응답표(p.11, p.22) 50행을 각각 문항 폼 일치로 연결했다. 전 선택지·무응답·판독불가 비율이며 모집단 n은 65,999 및 55,279다. 정답키는 LIVE와 대조했다. 마지막 행의 깨진 판독불가 숫자는 텍스트 중복 부분에서 클린 값 0.01%/0.02%를 채택하고 CSV 노트에 명시했다. 참조/CSV/근거/README가 갱신됐고 브라우저는 `?program=amc10&year=2016&form=A` 또는 `?program=amc12&year=2016&form=A`로 확인할 수 있다. PDF 원페이지 이미지 검수는 미실시. Local only; no push, deployment, or Drive sync.
### 2026-11-04 2014 AMC10A/12A 글로벌 문항응답 자료 추가

웹 검색으로 99CEF 2014 AMC10A/12A 분석 보고서를 확인하고, 현재 99CEF URL이 다른 연도 보고서를 반환해 Internet Archive의 2015-09-08 원본 보존본을 내려받아 PDFKit으로 추출했다. Global 표본 수 61,325 / 55,400을 보고서 점수 분포 페이지와 대조했다. 10A p.11, 12A p.24의 선택률·미응답·판독불가율을 각각 25문항 기록했고, 정답 50개를 LIVE 2014 A형 키와 대조했다. 12A 25번 원본 표는 미응답 8.49%로 인쇄되어 행 합계가 26.99%가 된다. 원문값을 그대로 보존하고 이 문항만 런타임 비교에서 제외했으며, 수치를 추정 보정하지 않았다. CSV 50행과 JS 원본 레지스트리, 정답키, 응답률 합계를 대조했다. 런타임은 10A 25문항, 12A 24문항을 반환하고 12A 25번은 숨기는 것을 확인했으며 `git diff --check`도 통과했다. 추가된 CSV 2개, 런타임 등록과 제외 처리, 브라우저 캐시 갱신 및 데이터 README 반영이 변경사항이다. `raw_youtube.txt`는 사용자 파일로 보존한다.

### 2026-11-04 2013 AMC10A/12A 글로벌 문항응답 자료 추가

웹 검색으로 99CEF 2013 AMC10A/12A 보고서를 찾아 Internet Archive 2015-09-08 보존 PDF로 내려받았다. PDFKit으로 AMC10A p.11과 AMC12A p.24를 추출하고 LIVE answer key와 각각 25개 정답을 대조했다. AMC12A 전체 n=66,525는 점수분포 누계와 일치한다. AMC10A 요약표 전체 n=69,653과 점수분포 누계 69,392는 서로 다르므로 수치를 조정하지 않고 두 수치의 차이를 README/CSV/runtime 메모에 남겼다. 2013 A형 CSV 2개, lookup 등록, 캐시 버전 및 README가 갱신됐다. CSV·JS 레지스트리 50개 문항·정답을 대조하고 전체 응답률 검산, 런타임 lookup 및 `git diff --check`를 통과했다. 로컬 커밋 완료. `raw_youtube.txt`는 staging 대상에서 제외한다.

### 2026-11-04 2012 AMC10A/12A 글로벌 문항응답 자료 추가

웹 검색으로 99CEF 2012 AMC10A/12A 전체 분석 보고서를 찾아 Internet Archive의 2014-10-05 보존본에서 내려받았다. PDFKit으로 AMC10A p.10 및 AMC12A p.22 Global 표를 추출했다. 총인원 73,703 / 72,238은 각각 점수분포 합계와 일치한다. 10A 키는 LIVE와, 12A 키는 원본 보고서 정답 표시 및 AoPS 키와 확인했다. 2012 A형 CSV 2개, runtime 조회, 캐시 버전, README를 갱신했다. CSV·레지스트리 50문항 행을 정확히 일치시키고 응답률 합계, 50개 정답, 런타임 lookup을 검수했으며 `git diff --check`도 통과했다. 로컬 커밋 완료. `raw_youtube.txt`는 staging 대상에서 제외한다.

### 2026-11-04 2011 AMC10A/12A 글로벌 문항응답 자료 추가

웹 검색으로 99CEF 2011 AMC10/12 분석 보고서를 찾고, 현재 99CEF 경로가 2010 보고서로 리다이렉트되어 Internet Archive의 2014-10-05 원본 PDF를 확보했다. PDFKit으로 AMC10 글로벌 응답표(인쇄 p.10)와 AMC12 글로벌 응답표(p.22)를 추출하고 페이지 이미지를 육안 대조했다. 보고서는 시험형식에 A/B 접미사를 표기하지 않으나, 글로벌 응시자 수 70,919 / 74,665와 50개 정답 별표가 각각 LIVE 2011A 코호트·정답키와 일치해 A형으로 등록했다. 두 표의 인원수는 각 점수구간 합계와도 일치한다. 대만 응답표를 글로벌 자료에 혼합하지 않았다. 2011 A형 CSV 2개와 런타임 참조를 추가하고 데이터 README 및 브라우저 캐시 버전을 갱신했다. CSV와 런타임 50개 문항, 정답키, 응답률 행 합계를 검수한 뒤 로컬 커밋한다. `raw_youtube.txt`는 staging 대상에서 제외한다.

2010 99CEF AMC10/12 보고서도 공식 사이트 검색 색인에서 찾아 Global 응답표를 수집했다. 원본 PDF URL은 직접 다운로드 시 404를 반환해 웹 색인의 PDF 텍스트를 사용했고, 이 한계를 CSV·런타임·README에 명시했다. 보고서의 A/B 미표기 표본 수 62,254 / 67,155가 MAA 2010 A형 공식 응시자 수와 맞고, 각 25문항 정답 별표가 LIVE 2010A 키와 일치한다. 2010 AMC10A Q23은 원문 선택지·미응답·판독불가 합이 100.20%여서 인쇄값은 보존하고 해당 문항만 화면 비교에서 숨긴다. 2010 A형 CSV 2개, 런타임 연결, README, 캐시 버전을 갱신했다. 화면 lookup·정답·합계 검수 후 로컬 커밋한다. `raw_youtube.txt`는 staging 대상에서 제외한다.
## 2026-11-04 웹 검색 반영: 2019 AMC 10B·12B cohort report

- `amc-score-distribution-reference.js`의 2019B AMC10/12 행에 공개된 MAA 형식 점수보고서 사본의 공식 표기 점수 경계, 평균, 표준편차, 인원수, 학교수를 연결했다. 문제풀이 페이지의 데이터 캐시 버전도 갱신.
- 출처: `https://mathcontest.org/sites/default/files/AMC10B-2019-Score-Distribution.pdf`, `https://mathcontest.org/sites/default/files/AMC12B-2019-Score-Distribution.pdf`. 검수: PDFKit 추출 텍스트를 웹 PDF 본문과 수치 대조.
- 이 점수보고서는 전체 코호트 통계이며 학년 분포가 없다. 2019 AMC10A Grade 7 평균은 Archimedean Schools의 2차 게시 통계(59.72, n=1,982)로 계속 별도 취급.
- 관련 한계와 출처는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md` 및 historical-amc-grade README에 기록.
- 런타임에서 두 연도·폼 lookup의 score boundary, 평균, 표준편차, 인원수, 학교수, 출처 URL을 직접 확인했고 `git diff --check` 통과.
- `raw_youtube.txt` untouched. Local-only; no push, deployment, Drive sync. Next: find more year/form official score-report copies and pursue missing primary grade-level tables without mixing overall and grade cohorts.

## 2026-11-04 AMC 8 오답 개념 연결용 창작 연습 추가

- 기존 AMC 8 개념 교차표에서 자주 출현하지만 GFIELD 자체 연습 문항과 겹치지 않던 분수, 경우 나누기, 최적화, 자릿값, 속력, 논리 추론, 홀짝성, 삼각형·원의 넓이 개념에 창작 문항 9개를 추가했다. 고정된 25문항 시간제 모의고사와 데이터는 유지하고, 별도 개념 연습 은행으로 연결했다.
- 원본 개념 교차표 기준으로 연결되는 AMC 8 문항은 1,025개 중 601개에서 843개로 늘었다. 이는 태그가 하나라도 겹치는 수를 센 것이다. 교차표가 제안하는 개념 라벨을 사용한 연결 범위이며, 문항 분류의 독립 검증이나 진단 정확도·성취 수준을 뜻하지 않는다.
- 각 창작 문항의 고유 ID, 보기·정답 인덱스, 풀이, 개념 태그 존재를 확인했다. 로컬 브라우저의 원본 복습 진입 경로에서 연습 후보가 필터링되고, 분수는 쌓은 분수꼴로 표시되는 것을 확인했다. 새 은행 9개 중 선택된 오답 개념 조건에서 7개가 표시됐다.
- 추가 웹 검색에서 LIVE가 2025·2026 AMC 8 인쇄용 원본 시험지, 답안, 풀이 링크를 현재 제공하고 MAA 공식 사용 허가를 명시하는 것을 재확인했다. 연도별 카탈로그에 두 연도 자료가 이미 있어 중복 레코드는 만들지 않았다. [2025 AMC 8](https://live.poshenloh.com/past-contests/amc8/2025), [2026 AMC 8](https://live.poshenloh.com/past-contests/amc8/2026), [전체 LIVE 과거 시험 아카이브](https://live.poshenloh.com/past-contests).
- 변경: `boarding-school-math/amc8-concept-practice-bank.js`, `boarding-school-math/amc8-topic-practice.js`, `boarding-school-math/amc8-topic-practice.html`. `raw_youtube.txt`는 사용자 파일로 보존·제외. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AMC 10 원본 개념 태그 후속 창작 연습

- 기존 AMC 10 창작 문항 은행 12개에 새 문항 13개를 추가했다. 주제는 비와 비례, 좌표거리, 평균, 백분율 변화, 홀짝·배수, 등차수열, 이차식, 원의 넓이, 부피, 정수 최적화, 정수해, 정삼각형 넓이, 분수식이다. 25문항 모두 GFIELD 자체 연습이며 AMC 원문이나 공식 모의고사가 아니다.
- 새 문항 13개가 사용하는 `sourceConcepts`는 원본 아카이브의 AMC 10 태그 목록과 모두 일치한다. 옵션 중복·누락 필드가 없고, 25문항 전체 정답 위치가 A–E 각 5개로 분포한다. 각 문항의 계산을 직접 점검했다. 연도별 원본 태그와 하나라도 겹치는 원본 문항은 1,300개 중 788개에서 1,073개로 늘었다. 이 수는 교차표 태그 범위일 뿐 분류 정확도나 진단 성능을 보증하지 않는다.
- localhost 학습 화면에서 쿼리의 13개 개념을 연결한 결과, 신규 13문항이 실제로 모두 렌더링되고 표기된 태그 라벨·힌트·풀이 접기·선택지가 표시된다. 숫자 분수는 위아래 분수꼴로 보인다. 정답표 제출, 원본 카탈로그는 변경하지 않았다.
- 변경: `boarding-school-math/competition/amc10-concept-practice-bank.js`, `boarding-school-math/amc10-practice.js`, `boarding-school-math/amc10-practice.html`, 본 인수인계. `raw_youtube.txt`는 수정·스테이징하지 않는다. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AMC 12 원본 개념 태그 후속 창작 연습

- 기존 AMC 12 창작 개념 은행 15문항에 신규 14문항을 더해 29개로 확장했다. 좌표기하, 정수 경우 나누기, 닮음과 넓이비, 로그 정의역, 부등식, 대칭식 치환, 나머지 조건, 직각삼각형, 등차수열, 연속 증가율, 복소수, 근호, 정삼각형, 분수 계수 일차방정식을 추가했다. 모두 GFIELD 창작 연습이다.
- MAA 공식 안내는 AMC 12가 고등학교 수학 전체 범위를 포함하고 삼각함수·고급 대수·기하를 다루며 미적분은 제외한다고 명시한다: https://maa.org/student-programs/amc/. 문항별 sourceConcept 태그는 기존 AMC12 원본 아카이브의 태그 목록에 모두 존재한다. 정답과 풀이, 선택지 중복, 필수 필드 및 정답 인덱스를 확인했고, 정답 위치는 A–E에 6/6/6/6/5개다.
- 태그 교차표에서 연습 은행과 연결되는 AMC12 원본은 3,110개 중 1,460개에서 2,325개로 증가했다. 이는 태그 교집합 참고치이고 문항 분류 검증·진단 성능·수준 판정이 아니다.
- localhost AMC 12 화면에 신규 14문항 전체를 렌더링해 태그 요약·힌트·풀이·선택지를 확인했다. 분수는 쌓은 분수 형태로 표시된다. 문제은행에 실제 AMC 원문은 복사하지 않았다.
- 변경: `boarding-school-math/competition/amc12-concept-practice-bank.js`, `boarding-school-math/amc12-practice.js`, `boarding-school-math/amc12-practice.html`, 본 인수인계. `raw_youtube.txt`는 수정·스테이징하지 않는다. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AIME 원본 개념 태그 후속 창작 연습

- 기존 정수 입력 AIME형 연습 12문항은 유지하고 별도 확장 은행에 GFIELD 창작 문항 16개를 추가해 총 28개를 연결했다. 좌표기하·연립식·삼각함수 항등식·최적화·복소수·로그·확률·닮음·디오판토스 방정식·이차식·점화식·대칭·코사인 법칙·입체기하·등차/등비수열을 다룬다.
- 신규 항목 16개는 원본 AIME 개념 태그 사전에 모두 연결되고, ID가 중복되지 않으며, 정답은 입력 허용 범위 0–999 안이다. 필수 문항/힌트/풀이/연결 문구도 모두 확인했다. AIME 원본 문제나 풀이를 복제하지 않는다.
- 개념 태그가 하나라도 일치하는 원본은 1,065개 중 528개에서 906개로 늘었다(85.1%). 이 교차표 수치는 검색·후속연습 연결 범위이지 진단 정확도나 수학적 분류 검증이 아니다.
- 브라우저에서 2025 I 원본 복습 조건을 넣고 기존 영역 필터와 함께 확인했다. 태그에 맞는 창작 문항이 선택 영역에 따라 필터링되고, 0–999 정수 입력과 힌트·풀이가 표시된다. 분수는 세로 분수 형태로 렌더링된다.
- 변경: `boarding-school-math/competition/aime-concept-practice-extension.js`, `boarding-school-math/aime-practice.js`, `boarding-school-math/aime-practice.html`, 본 인수인계. `raw_youtube.txt`는 수정·스테이징하지 않는다. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AMC 8 연도별 원본 웹 자료 확인 및 개념 연습 확장

- 웹 검색으로 LIVE by Po-Shen Loh의 연도별 실제 AMC/AIME 자료를 확인했다. LIVE 아카이브는 MAA의 공식 사용 허가를 명시하고, 인쇄 가능한 원본 시험지·정답·전문 풀이를 연도별로 제공한다. 예: [2025 AMC 8 원본](https://live.poshenloh.com/past-contests/amc8/2025), [전체 AMC/AIME 과거 시험 아카이브](https://live.poshenloh.com/past-contests). MAA는 AMC 8·10·12의 공식 안내·범위를 별도로 제공한다: https://maa.org/student-programs/amc/.
- 기존 `competition/amc-original-paper-library.js`가 위 호스트의 원본 링크를 프로그램·연도·폼별로 이미 연결한다(AMC 8 1985–2026 중 2021 제외, AMC 10/12 A/B, AIME I/II). 원문을 로컬에 중복 복사하지 않고 기존 인쇄·답안·풀이 URL 생성 경로를 유지한다.
- 이전 AMC 8 창작 연습 9문항에 10개를 더했다: 체계적 나열, 중점 정사각형 넓이, 할인 후 세금, 평균과 중앙값, 약수 개수, 소수 곱, 역순 풀이, 정육면체 겉넓이, 완전제곱수, 짝짓기 합. 전체 연습 연결은 AMC 8 원본 개념 인벤토리 1,025문항 중 843개에서 917개로 늘었다. 이 값은 LIVE 태그 교차 범위이지 분류 정확도나 진단 성능이 아니다.
- 신규 10문항의 태그는 원본 175개 태그 사전에 모두 존재한다. 정답·보기·필수 필드·고유 ID를 확인했다. localhost에 2025 AMC 8 Q1 복습 조건을 열어 신규 10개 전부가 표시되는 것과 연도·문항 원본 링크, 선택지 응답, 정답 피드백, 풀이 표시를 확인했다.
- 변경: `amc8-concept-practice-extension.js`, `amc8-topic-practice.js`, `amc8-topic-practice.html`, 본 인수인계. 고정 AMC 8 모의 25문항과 원본 시험 데이터는 수정하지 않았다. `raw_youtube.txt`는 사용자 파일로 보존·제외. Local only; no push, deployment, or Drive sync.

## 2026-11-04 연도·폼별 원본 출력 및 해설 경로 대조

- 웹 검색으로 2024 AMC 10A, 2019 AMC 12B, 2025 AIME I의 LIVE 연도·폼 페이지 및 해설 페이지를 각각 확인했다. LIVE 페이지는 실제 원본 문항과 답안·풀이로 연결된다. 2025 AMC 8은 별도 인쇄 시험지 PDF와 인쇄 풀이 PDF가 직접 검색된다.
- `amc-original-paper-library.js`의 생성 경로를 위 네 사례로 실행해 시험지 PDF, 정답, 해설 URL이 LIVE 실제 연도·폼 주소와 일치하는 것을 대조했다. 예시: `amc10-2024A-exam.pdf`, `amc12/2019B/solutions`, `aime/2025I/solutions`, `amc8-2025-solutions.pdf`.
- 확인된 출처: [2024 AMC 10A](https://live.poshenloh.com/past-contests/amc10/2024A), [2019 AMC 12B 풀이](https://live.poshenloh.com/past-contests/amc12/2019B/solutions), [2025 AIME I 풀이](https://live.poshenloh.com/past-contests/aime/2025I/solutions), [2025 AMC 8 인쇄 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc8-2025-exam.pdf), [2025 AMC 8 인쇄 풀이](https://live.poshenloh.com/images/past-contests/pdf/amc8-2025-solutions.pdf).
- 로컬 카탈로그 코드는 수정할 필요가 없었다. 검증은 경로 생성 확인이며 모든 과거 PDF를 한꺼번에 다운로드하거나 시각 검사했다는 뜻은 아니다.

## 2026-11-04 웹 검색 반영: 2021 AMC 봄·가을 폼 표기

- LIVE 연도별 원본 페이지에서 2021 AMC 10/12의 네 회차를 확인했다. 저장 코드 A/B는 봄 A/B, C/D는 가을 A/B다. 각 LIVE 페이지에 인쇄 PDF·답안표·전문 풀이 링크가 있고, MAA 공식 사용 허가 문구가 표시된다: [10A 봄](https://live.poshenloh.com/past-contests/amc10/2021A), [10B 봄](https://live.poshenloh.com/past-contests/amc10/2021B), [10A 가을](https://live.poshenloh.com/past-contests/amc10/2021C), [10B 가을](https://live.poshenloh.com/past-contests/amc10/2021D), [12A 가을](https://live.poshenloh.com/past-contests/amc12/2021C), [12B 가을](https://live.poshenloh.com/past-contests/amc12/2021D). 전체 연도별 목록은 [LIVE past contests](https://live.poshenloh.com/past-contests)에서 확인했다.
- 기존 카탈로그는 네 시험지를 모두 보유하지만 화면에 단순히 “A형/B형/C형/D형”으로만 표시했다. `formLabel`을 추가해 봄/가을의 실제 시험 이름과 LIVE 자료 코드를 함께 표시하고, 링크 제목에도 동일한 이름을 넣었다. 원본 문항·PDF는 계속 LIVE 제공처에서 연다.
- 검증: JS 런타임에서 2021 AMC 10 네 선택지 표기, AMC 12 가을 D 연결, 다른 연도의 기존 폼 표기, 단일 AMC 8 표기를 확인했다. 전체 연도별 경로 개수 266, review 스크립트 문법, `git diff --check` 통과. localhost는 현재 연결되지 않아 화면 브라우저 검수는 못 했다.
- 관련 파일: `boarding-school-math/competition/amc-original-paper-library.js`, `boarding-school-math/competition-paper-review.js`, 해당 라이브러리 테스트. `raw_youtube.txt`는 사용자 원자료로 제외한다. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AMC 8 학년 비교 자료 추가 검색

- 빠진 2015–2016 AMC 8 전국 학년 비교표를 찾기 위해 MAA 통계, 99CEF 연례 보고서, 학년별 평균 검색을 다시 확인했다. 검색된 2015·2016 Bard Math Circle 값은 해당 시험장 45명·35명 참가자의 학년별 평균이고 전국 코호트가 아니다 ([2015](https://www.bardmathcircle.org/p/2015-amc-8), [2016](https://www.bardmathcircle.org/p/2016-amc-8-results-are-in)). 이 값은 전국 학년 비교나 보딩 로드맵 수준 판단에 추가하지 않는다.
- [2015 99CEF AMC 8 보고서](https://www.99cef.org.tw/userfiles/2015AMC8Report.pdf)는 Global 학년 행과 Global 전체 연도별 표를 포함한다. 학년 행은 이미 `amc8-grade-means-2015-99cef.csv`에 연결되어 있다. [2019 보고서](https://www.99cef.org.tw/userfiles/2019AMC8Report.pdf)의 US/Canada 학년 점수빈도와 문항 응답 자료도 기존 참조 CSV/화면에 있어 중복 추가하지 않는다.
- 2009–2018 참가자의 성별·상위권 분포를 분석한 논문 검색 결과는 학년별 평균·등급표가 아니므로 개인 학년 비교 기준으로 쓸 수 없다. 2015·2016 정확한 MAA grade table은 공개 검색으로 새 자료를 확보하지 못했다. MAA 과거 ReportViewer의 본문 보존본을 찾아야 다음 진전을 기대할 수 있다.
- 이 검색은 새 수치 입력을 만들지 않았다. 공식 전국 학년 자료와 특정 학교 표본을 구분하는 근거만 기록한다. 현재 데이터 커버리지 표와 정확 학년 연결 정책을 유지한다.

## 2026-11-04 웹 검색: AMC 회차 자료와 현행 일정 재확인

- 사용자가 요청한 대로 AMC 원본 자료를 연도·폼 기준으로 웹에서 확인했다. 기존 카탈로그/CSV는 이미 AMC 8 1985–2026(2021 제외), AMC 10 2000–2025, AMC 12/AHSME 1950–2025, AIME 1983–2026의 266 회차에 실제 시험지·정답·풀이 경로를 둔다. 2024 AMC 8 페이지에서 25문항·40분, 인쇄 PDF·답·풀이·문항별 연결과 MAA 허가 표시를 재확인했다. 원문을 저장소로 복제하지 않는다.
- MAA 현행 페이지의 2026–27 날짜: AMC 10A/12A 2026-11-05, AMC 10B/12B 2026-11-13, AMC 8 2027-01-21–27. 시험 전에 2026 AMC 10/12 문제 레코드를 만들지 않고, LIVE 공개 후 실제 공개된 회차에만 추가한다. 일정과 범위 요약은 `boarding-school-math/docs/AMC_YEARLY_SOURCE_CATALOG.md`에 반영했다.
- MAA 공개 점수분포 페이지는 대회 전체 통계(점수 구간, 평균·표준편차, 전체 학생·학교 수)를 보여준다. 이번 검색에서 새로 확인된 페이지는 2026 AIME II였고, 학년별 평균표는 제공하지 않았다. 따라서 이를 학년 등급이나 AMC8 20점 수준의 학년 비교에 섞지 않는다.
- 링크: [MAA AMC 연도·범위 및 일정](https://maa.org/student-programs/amc/), [MAA 현행 등록 일정](https://maa.org/amcreg/), [MAA 공개 점수분포 보고서](https://maa.edvistas.com/eduview/report.aspx?mode=6&r832=&view=1561), [2024 AMC 8 원본과 허가 표기](https://live.poshenloh.com/past-contests/amc8/2024).
- 로컬 변경: `boarding-school-math/docs/AMC_YEARLY_SOURCE_CATALOG.md`, 본 인수인계. 원본 문항·답·풀이는 추가 복사하지 않았고 점수 레퍼런스 숫자도 새로 넣지 않았다. `raw_youtube.txt`는 보존·제외한다. Local only; no push, deployment, or Drive sync.

## 2026-11-04 AMC 연도별 링크 전수 접근 확인

- 연도별 출처 CSV 266행에서 온라인 회차, 인쇄 PDF, 정답표, 전문 풀이 URL 총 1,064개를 HEAD로 확인했다. 모두 HTTP 2xx: AMC 8 164개, AMC 10 208개, AMC 12/AHSME 408개, AIME 284개. 따라서 저장된 연도·폼 라우트의 공개 접근은 현 시점 전부 확인됐다.
- 이는 접근 가능 여부 검사이며 PDF를 내려받거나 인쇄 레이아웃을 266개 모두 시각 검수한 것은 아니다. 연도별 카탈로그 문서에 동일한 범위/한계를 기록했다. `raw_youtube.txt` untouched. Local only; no push, deployment, or Drive sync.

## 2026-11-04 후속 검색: 2016 AMC 8 MAA grade-report 보존본

- Internet Archive CDX에 2016 AMC8 stats/report로 추정되는 네 URL 패턴을 조회했으나 일치 캡처가 없었다. 이 경로들에서 못 찾았다는 범위로만 기록하며 다른 경로 자료까지 없다고 단정하지 않는다. 학년 평균 값은 새로 추가하지 않았고 `no-grade-table-recovered`를 유지했다.
- 세부 검색 패턴과 자료 상태는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`의 같은 날짜 항목에 남겼다.

## 2026-11-04 · 사용 요청에 따른 AMC 자료 웹 재검색

- 사용자가 “웹 검색으로 가져와”라고 요청해 AMC 원본과 학년 비교 자료를 직접 검색·대조했다. LIVE의 MAA 허가 아카이브에는 AMC 8/10/12 및 AIME가 연도·폼별로 실제 시험지 PDF, 정답표, 전문 풀이로 정리되어 있다. 기존 CSV에 있는 266개 회차/6,500문항 메타데이터 링크를 확인했고, 원문 문항은 저장소에 복사하지 않았다.
- AMC 8 2016 비교자료 검색에서 [99CEF 2018 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2018AMC8Report.pdf)의 2016 미국·캐나다 전체 평균 9.36점(n=108,227)과 Taiwan 전체 평균 14.60점(n=7,115)을 재확인했다. 이 보고서는 2016 학년별 평균을 싣지 않는다. 학교·학원 결과는 전국 학년 통계에서 제외하고 기존 모집단 구분을 유지했다.
- [MAA 점수분포 화면](https://maa.edvistas.com/eduview/report.aspx?mode=6&r832=&view=1561)은 전체 응시자 통계이며 이번 조회에서 학년표를 제공하지 않았다. 2016 MAA grade-report 이미지 경로는 서명 만료로 열리지 않았다. 기존 2016 전체 평균 외의 새 Grade 7/학년 점수는 임의 보충하지 않고 미회수 상태로 두었다. 검색 근거는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가했다.
- 대상 파일: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`, 본 인수인계. `git diff --check` 후 로컬 커밋 예정. `raw_youtube.txt`는 미추적 원본으로 제외한다. Push·배포·Drive 동기화 없음.

## 2026-11-04 후속 웹 검색: AMC 8 최근 회차 점수분포

- 2023–2025 AMC 8 학년별 수치를 웹에서 추가 검색했으나, 검색으로 재확인한 MAA 공개 score distribution은 전체 응시자 데이터이고 새로 검수 가능한 학년표는 찾지 못했다. 최근 수상 기준선을 또래 학년 비교로 오인해 표시하지 않는다.
- 2025: 보고서 사본은 Top 1%=23, Top 5%=19, 평균 11.74를 기록한다. 참가자 수는 사본 79,511과 별도 MAA표 재게시 79,524가 13명 차이다. 2024도 컷오프/평균은 같지만 참가자 수가 한 출처는 80,685, 다른 출처는 80,725로 차이 난다. 차이를 해결하지 못해 신규 CSV나 공식 기록에 넣지 않았다.
- 공개 MAA EduView는 전체 cohort 통계만 노출한다. 연도별 학년 benchmark를 보강하려면 과거 회차 보고서 식별자와 정확 학년 원표 회수가 남았다. 상세 검색 기록과 직접 출처는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가했다.
- 이번 작업은 문서만 수정했으며 데이터·앱 로직은 변경하지 않았다. `raw_youtube.txt` untouched; local only; no push, deployment, or Drive sync.

## 2026-11-04 후속 웹 검색: AMC10/12 2017·2019 학년표 원본 경로

- 2017·2019 AMC10A/12A 99CEF 분석 PDF와 2017 GEMT AMC10B/12B 보고서를 연도·파일명·학년 통계 키워드로 검색했으나 원문을 회수하지 못했다. 검색 결과의 2018 PDF 링크를 열자 2016 본문으로 리다이렉트되는 사례도 있어 파일명/snippet만 믿지 않도록 기록했다.
- 2017 MAA General Reports 메뉴 ID 64/65는 보존돼도 ReportViewer 본문은 없다. 2019 AMC10A Grade 7 n=1,982·평균 59.72는 학교 게시 페이지에 인용된 단일 secondary 행이며, 원 MAA 표와 다른 학년 행은 찾지 못했다. 2019 AMC12A/B와 이를 전국 학년 비교표로 확장하지 않았다.
- 상세 출처/검색 결과는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 남겼다. 다음 단계는 MAA ReportViewer 본문 경로 또는 공식 운영기관 연례 PDF의 원문 회수다. `raw_youtube.txt` unchanged; local only; no push/deploy/Drive sync.

## 2026-11-04 MAA 보존 보고서 본문 재확인

- MAA Wayback `generalreports.aspx`에서 2017 AMC10/12 A·B 메뉴 ID 64/65는 확인되지만 ReportViewer의 저장 HTML은 `ReportAreaContent.None`으로 비어 있다. 구형 MAA 호스트는 HTTP 404/521이라 동적 보고서 선택을 다시 요청할 수 없었다. 이는 보존된 메뉴가 수치 데이터 본문을 보존하지 않았다는 확인이며, 보고서 부재를 뜻하지 않는다.
- 이번 검색에 다시 나온 99CEF 2020 A형 미국·캐나다 학년별 표는 기존 CSV/화면에 이미 수록되어 중복 추가하지 않았다. 전체 cohort 점수분포와 학년 표본은 계속 별도 표시한다.
- 다음 검색은 원문 PDF가 남아 있는 운영기관 연도별 분석 자료 중심으로 이어간다. `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 상세 근거를 추가했다. `git diff --check` 통과; 로컬 문서 수정만, no push/deploy/Drive sync. `raw_youtube.txt` untouched.

### 2026-11-04 · AMC 8 2023–2024 웹 검색 근거 보강

사용자 요청 “웹 검색으로 가져와”에 따라 연도별 AMC 8 점수 자료의 학년 범위를 확인했다. MAA Wisconsin Spring 2023 뉴스레터는 2023 AMC 8 직후 일반 데이터가 당시 아직 공개되지 않았다고 기록한다. Spring 2024도 당시 개인정보 제약과 일반 통계 미공개를 언급하며, Fall 2024는 MAA Historical Statistics에 2023–24 자료가 없었고 AMC 8 참가 약 81,000명이라는 전체 수만 제공한다. 이후 수치 공유는 학생/보호자 동의를 조건으로 한다는 설명도 있다. 이 발행 당시 상태를 현재에도 보고서가 없다는 말로 일반화하지 않는다.

2023 AMC 8 점수 보고서의 재게시 사본은 전체 응시자 분포 요약만 보이고 학년 breakdown이 없다. 이를 학년 평균이나 Grade 7 수준으로 추정하지 않았다. `amc-grade-reference-coverage-by-paper.csv`의 2023·2024 행에는 출처와 시점 한계를 기록하고 상태 `no-grade-table-recovered`를 유지했다. 상세 근거: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.

검증: coverage CSV를 266개 회차로 파싱했고, 행별 14개 필드·2023/2024 출처 연결을 확인했다. `git diff --check` 통과. 이번 변경은 근거 문서/출처 인벤토리만이며 결과 비교 로직과 원본 시험 콘텐츠는 바꾸지 않았다. `raw_youtube.txt` 보존·제외. 로컬 전용, push·배포·Drive 동기화 없음.

출처: [MAA-WI Spring 2023](https://www.wisconsin.maa.org/s/MAA-WI-Newsletter-2023-01-Spring.pdf), [MAA-WI Spring 2024](https://www.wisconsin.maa.org/s/MAA-WI-Newsletter-2024-01-Spring.pdf), [MAA-WI Fall 2024](https://www.wisconsin.maa.org/s/MAA-WI-Newsletter-2024-02-Fall.pdf), [2023 AMC 8 whole-cohort report repost](https://www.scribd.com/document/853921825/Contest-Score-Report-2023-AMC8).

### 2026-11-04 · AMC 8 2000 MAA 통계 아카이브 경로 확인

AMC 8 2000 통계 공백을 위해 Internet Archive CDX에서 `amc.maa.org/amc8/2000/*`를 조회했고 빈 목록을 받았다. `.../stats/*` 하위 경로는 Archive 서버 503으로 확인할 수 없었다. 이 검색 경로에서 보존 캡처를 못 찾았다는 한계로만 기록하고, 해당 보고서가 없다고 단정하지 않았다. AMC grade coverage CSV에는 검색 범위/결과를 적되 2000은 `no-grade-table-recovered` 상태로 유지한다. 상세: `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`.

검증: coverage CSV 266행·14필드 파싱과 2000 note 필드를 확인했고 `git diff --check` 통과. `raw_youtube.txt` untouched. 로컬 전용; push/deploy/Drive sync 없음.

## 2026-11-04 웹 검색: AMC 8 2006 문항 응답 진단 자료 추가

- 웹에서 MAA authored 2006 report copy를 확인: 147,210 cohort의 item response percentage table 및 2006 AMC 8 grade score means. Grade 5–8 mean/counts 8.21/1,853; 8.51/6,639; 9.82/48,479; 10.75/78,038는 기존 `amc8-grade-means-2001-2009.csv`에 이미 있었다.
- 25-item response table을 `boarding-school-math/competition/historical-amc-grade/amc8-2006-item-response-percent.csv`로 옮기고 AMC 8 response lookup에 2006 데이터를 연결했다. LIVE answer key와 25개 키를 대조했다. Report가 unreadable percentage를 별도 제공하지 않아 CSV는 빈칸으로 둔다. 총 8문항이 응답률 합계 불일치로 런타임에서 숨겨지고, Q18/19도 복수 correct markers가 인쇄돼 있다.
- 갱신 파일: response lookup JS, lookup script cache version, item-response CSV, coverage CSV, historical-data README, evidence doc, this handoff. `raw_youtube.txt` 보존/제외. 검증은 CSV row/value reconciliation, lookup test, `git diff --check` 후 local commit 예정. 원본 AMC 문항·풀이 복사는 없음. No push/deploy/Drive sync.

출처: [2006 response table](https://www.judymlevine.com/uploads/5/4/6/7/5467082/2006_amc_8_ws-25.pdf), [LIVE 2006 answer key and solutions](https://live.poshenloh.com/past-contests/amc8/2006/answers), [MAA 2006 annual report copy](https://studylib.net/doc/28486602/618492772-2006-amc-8-summary).

### 다음 연도 웹 자료 조사 포인터

- 2007·2008 MAA AMC 8 Summary of Results and Awards 재게시본에 전체 cohort `Item Difficulty` 표가 있고, grade mean/count 표도 있다. 보고된 item cohorts: 2007 n=150,618; 2008 n=148,731. 참고: [2007 report copy](https://studylib.net/doc/8198991/2007-amc-8-summary-of-results-and-awards), [2008 report copy](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america).
- 2007은 MAA 연례 보고서 Table 5의 전국 응답률 25문항을 `amc8-2007-item-response-percent.csv`와 lookup에 추가했다. n=150,618. 25개 키는 LIVE와 대조했다. 15, 19–23번은 선택률+무응답 합계가 런타임 0.15%p 허용치와 맞지 않아 결과 비교에서 숨긴다. 학년 평균·표본 수는 기존 2001–2009 MAA 표를 계속 사용한다.
- 2008은 MAA 연례 보고서 Table 5에 전국 응답표가 있다. 재게시본의 D/E 선택지 값 묶음을 분리해 정답 별표와 LIVE 정답 25개에 대조했고, 5개 불일치 합계 문항(18,19,22–24)은 런타임에서 숨겼다. 보고서는 Q12 accepted answers를 C/D/E로 집계하고 LIVE key는 C로 표기하므로 accepted set과 공식 표시 정답을 별도 보존한다. 다음은 2009 MAA 전국 표를 웹에서 찾되 기존 2009 한국 응시단 자료와 구분한다.

### 2026-11-04 웹 검색: 2009 AMC 8 전국표 자료 충돌 메모

- MAA 작성 2009 AMC 8 연례 보고서 사본의 Table 8은 문항 응답 표본을 151,367명으로 적지만, 같은 보고서의 Table 1/score summary는 answer forms received / number of participants를 150,733명으로 적는다. [PDFCoffee 재게시본의 Table 8](https://pdfcoffee.com/maa-amc-8-25-annual-pdf-free.html)과 [MAA 통계 재인용](https://www.scribd.com/doc/58090065/2010-AMC-HS-Summary)을 찾았다.
- 기존 2009 AMC Study 표본은 한국 참가자 741명이며 또 다른 모집단이다. 세 수치/표를 서로 대체하거나 합치지 않는다. 전국 Table 8의 모집단 차이는 원본 보고서 안의 충돌로 유지한다. 재게시 PDF 뷰어 사본은 열리지 않아 표 이미지를 Vision OCR로 교차확인할 수 없었다. 그래서 추출본의 숫자 흐름이 끊기거나 열 수가 맞지 않는 Q3·4·9·12·17은 보류하고, 나머지 20문항만 별도 CSV와 선택 가능한 대체 모집단 조회에 추가했다. 현재 UI 기본값은 한국 741명 자료이며 전국 코호트를 한국값과 섞지 않는다.

### 2026-11-04 웹 검색: AMC 8 2007 전국 문항 응답률 추가

- MAA 작성 2007 AMC 8 Results and Awards Summary의 Table 5에서 전국 응답 분포를 회수했다: 150,618명, 25문항, A–E 선택률과 무응답률. 표는 MAA 원문 보고서의 재게시본에서 읽었다.
- LIVE 2007 정답표와 25개 정답 문자를 대조했다. 선택률+무응답률이 런타임 허용치에 들지 않는 6개 문항(15, 19–23)은 자동으로 결과 비교에서 제외한다. unreadable 열은 보고서가 제공하지 않아 비워 두었다.
- `amc8-item-response-reference.js`와 연도별 CSV에 2007을 연결했고, 문제 복습 화면의 데이터 캐시 버전을 갱신했다. MAA 학년 평균/counts는 별도 출처의 기록 학년 통계로만 유지한다. 2007 응답률은 전국 참가자 전체의 역사적 분포이며 학생 개인의 오개념이나 현재 기준으로 해석하지 않는다.
- 검수: 25문항·25개 정답 대조·응답률 합계 및 대표 문항 오답 선택률 테스트, 기존 item response contract, `git diff --check`. 원문 문제를 복사하지 않는다. `raw_youtube.txt`는 보존/제외. 로컬 변경만, push·배포·Drive sync 없음.

### 2026-11-04 웹 검색: AMC 8 2008 전국 문항 응답률 추가

- MAA 작성 2008 AMC 8 Results and Awards Summary Table 5에서 전국 응답률을 가져왔다: n=148,731. D/E columns are combined by the text extractor; the 25 D values followed by 25 E values were separated and the resulting correct-answer markers were verified against all 25 LIVE keys. The annual report's accepted answers for item 12 are C/D/E; the app keeps that set for historical response shares while LIVE's answer key remains C.
- 25문항을 CSV와 response lookup에 추가했다. 합계가 허용 범위를 벗어난 5개 문항(18, 19, 22–24)은 사용자 비교에서 제외한다. unreadable 비율은 별도 열로 보고되지 않아 빈칸이다. grade means/counts는 이미 확보한 MAA 2008 기록 학년 통계와 별개 자료로 유지한다.
- 검수: 공식 LIVE 정답 25개·Q12 accepted set·대표 응답률·5개 suppression assertions, response contract, CSV row count and reconciliation, `git diff --check`. 원문 시험 문항은 복사하지 않는다. 로컬 변경만; push·배포·Drive sync 없음.

출처: [MAA 2008 연례 보고서 Table 5 재게시본](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america), [LIVE 2008 정답표](https://live.poshenloh.com/past-contests/amc8/2008/answers), [LIVE 2008 시험지·해설](https://live.poshenloh.com/past-contests/amc8/2008).

출처: [MAA 2007 연례 보고서 Table 5 재게시본](https://studylib.net/doc/8198991/2007-amc-8-summary-of-results-and-awards), [LIVE 2007 정답표](https://live.poshenloh.com/past-contests/amc8/2007/answers), [LIVE 2007 시험지·해설](https://live.poshenloh.com/past-contests/amc8/2007).

### 2026-11-04 웹 검색: 2009 AMC 8 MAA 전국 문항 응답률 추가

- [MAA 25th Annual AMC 8 Summary 재게시본](https://pdfcoffee.com/maa-amc-8-25-annual-pdf-free.html)의 검색 색인에 Table 8 전체 항목 응답 텍스트가 잡힌다. Table 8은 151,367명을 적지만, 같은 보고서 Table 1은 answer forms received 150,733명을 적는다. 불일치를 그대로 보존했고 어느 쪽도 임의로 정정하지 않았다.
- 보고서 PDF viewer는 손상/유효하지 않은 PDF 오류로 열리지 않았다. Apple Vision OCR 시각 대조는 진행할 수 없었으므로 추출 셀 배열이 깨진 3, 4, 9, 12, 17번을 제품 조회에서 제외했다. 나머지 20문항을 `amc8-2009-maa-national-item-response-percent.csv`에 기록하고 LIVE 2009 답안표와 대조했다.
- 런타임은 `responseFor(2009, question, answer, grade, "maa-national")`로 이 MAA 전국 코호트를 명시적으로 선택할 수 있다. 기존 2009 기본 조회는 한국 n=741 그대로다. 2009 AMC 8 원본 선택 화면에 한국 741명 / MAA Table 8 모집단 선택을 연결했다. MAA 전국 표본 선택 시 결과 영역에 보고서 내부 숫자 차와 제외 문항 수를 함께 알린다.
- 검수: 20개 CSV 행의 퍼센트 합계(0.15%p 허용), 정답 비율, 연도별 25개 질문 인덱스, 제외 문항 null 응답, 한국 기본값 보존을 확인했다. 기존 전체 CJS 테스트 실행기는 이 쉘에 없어서 전체 contract 파일 실행은 못했고, 핵심 lookup 검증은 node_repl에서 별도로 돌렸다. `git diff --check` 통과.

### 2026-11-04 웹 검색 대조: AMC 8 2011 한국 응답 코호트

- 사용자의 “웹 검색으로 가져와” 요청에 따라 2011 AMC 8 자료를 다시 원출처와 대조했다. AMC Study의 MAA 결과 재게시에는 한국 응시자 899명과 문항 1–25의 선택지별 응답률이 있으며, 25개 정답이 LIVE의 MAA 허가 답안표와 전부 일치한다.
- 해당 25개 행은 이미 `amc8-2010-item-response-percent.csv`와 AMC 8 문항 복습 조회에 반영돼 있었다. 한국 표본으로 정확히 표시되어 있어 중복 행이나 별도 선택지를 추가하지 않았다. MAA Wayback 통계 디렉터리도 확인했으나 회수된 문항 난도 PDF는 California 표본이었고, 이 디렉터리 경로에서는 전체/미국 문항 응답표를 찾지 못했다. 이를 한국 응답률과 합치지 않는다.
- 검색 기록·범위는 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가했다. AMC 시험지/답/전문 풀이는 이미 연도별 LIVE 원본 카탈로그에서 인쇄/학습으로 연결되어 있으므로 복사해 저장하지 않는다.
- 검증: `amc8-item-response-reference.test.cjs` 전체 contract를 node_repl에서 실행해 통과. `git diff --check` 확인 후 로컬 문서 변경만 커밋 예정. `raw_youtube.txt` untouched; no push, deployment, or Drive sync.

## 2026-11-04 · AMC 8 과거 학년별 결과 비교표

- 웹 재검색 근거를 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가했다: 2009 MAA 보고서 사본, 2019 MAA Overall score report 이미지 재게시, 2022 MAA Overall score-grade report 재게시.
- 구현: `competition/amc8-global-grade-score-reference.js`에 동일 연도별 `comparisonFor` 추가, `competition-paper-review.html/js/css` 결과 영역에 학년 그룹별 점수 이하 비율·표본 수 표 추가. 선택한 학년 행에는 “입력 학년”을 텍스트로 표시한다. 2009의 4–5학년, 2019/2022의 5학년 이하 원자료 그룹은 분리하지 않는다. 학년 미상 행은 비교하지 않는다. 공식 percentile이나 현재 실력 등급으로 표현하지 않는다.
- 검수: node_repl에서 9개 데이터 assertion 통과. 시스템 쉘에 Node가 없어 `node --test`를 실행하지 못했다. CUA 브라우저 탭 접근이 URL 정책에서 차단되어 실제 화면 수동 QA는 보류다. HTML 구조·JS 연결·CSS overflow fallback·캐시 버전·`git diff --check`를 검사한다.
- 현재 작업 브랜치 `codex/boarding-g7-nsa-mac-20261017`, head 당시 `4421e9ab4`. `raw_youtube.txt`는 미추적 사용자 파일로 그대로 두고, 이번 커밋에는 프로젝트 파일만 포함한다. 로컬 수정만; push·배포·Drive 동기화 없음.

## 2026-11-04 · AMC 8/10/12 학년 평균 교차 비교

- 기존에 근거 등록한 학년 평균 데이터 238개 정확 학년 레코드에, 같은 회차의 보고 학년 그룹 평균을 결과표로 연결했다. 새 점수 통계는 추가하지 않았다.
- `amc-historical-grade-reference.js`의 비교 API는 프로그램·연도·시험형·선택 기록의 source URL/status와 모집단 범위를 맞춰 그룹만 반환한다. `<=8`, `4–5` 등의 원자료 그룹을 그대로 표시하고 unknown을 제외한다. 결과 화면은 점수 평균과 표본 수를 비교표에 넣고, 기존 응시 점수 대 해당 학년 평균을 유지한다.
- 확인: Node REPL에서 238개 정확 학년 레코드 provenance/group assertions 통과. 로컬 브라우저에서 2009 AMC 8과 2011 AMC 10A 결과표 행을 실제 렌더링해 확인. `node --test`는 쉘 Node 없음으로 미실행. 브라우저 자동 테스트 사양에 2009 AMC 8·2011 AMC 10A 표를 추가했다.
- 이전 커밋 `46156641b`; 이번 변경은 별도 로컬 커밋 예정. `raw_youtube.txt` untouched. No push/deployment/Drive sync.

## 2026-11-04 · 웹 검색으로 경시 원본 연도와 시험명 정리

- LIVE의 연도별 AMC/AIME 아카이브에 연결된 266개 회차에서 인쇄 시험지, 답안, 풀이 경로가 모두 존재하는지 확인했다. 원문은 저장소로 복사하지 않고 출처 링크와 연도별 메타데이터로 연결한다.
- 검색으로 MAA의 명칭 전환 자료를 확인했다. AMC 8 전신 AJHSME는 1985–1998, AMC 8은 1999부터다. 1985–1998 `amc8` archive titles를 `AJHSME`로 바로잡고, 진단 화면의 해당 연도 표기도 원시험명으로 출력한다. 경로, 연도별 답 입력과 채점은 바꾸지 않았다.
- 지속 문서: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. 자료 권리는 MAA의 공식 교육 공유 안내와 수익 목적 복제 제한을 함께 기록했다.
- 확인: 266개 행과 필수 링크 4종, 14개 AJHSME 제목, JS syntax 경로와 `git diff --check`. `raw_youtube.txt` 보존·제외. 로컬 변경만; push·배포·Drive 동기화 없음.

출처: [MAA FOCUS 1999 명칭 전환](https://old.maa.org/sites/default/files/pdf/pubs/focus/past_issues/FOCUS_19_6.pdf), [MAA FOCUS 2004 AHSME 개편](https://old.maa.org/sites/default/files/pdf/pubs/mar04.pdf), [LIVE 연도별 공식 허가 아카이브](https://live.poshenloh.com/past-contests), [MAA 2024 AMC 8 풀이 PDF의 이용 안내](https://981338.fs1.hubspotusercontent-na1.net/hubfs/981338/Blogs/AMC%208%20Problems%20and%20Solutions/AMC%208%20Solutions%202024.pdf).

## 2026-11-04 · AMC 8 원본 개념과 지필드 창작 연습 연결 확장

- 웹 검색 결과에서 “2024 AMC Performance Report” PDF를 검토했지만, 본문은 Australian Mathematics Competition 보고서이며 MAA AMC 8 자료가 아니어서 사용하지 않았다.
- LIVE AMC 8 원본 인벤토리 1,025문항의 개념 태그를 지필드의 AMC 8 timed mock 및 창작 연습 은행과 대조했다. 직접 태그가 하나 이상 이어지는 원본 문항은 979/1,025 (95.5%)다. 태그 발생 수 기준 겹침은 1,579/1,921 (82.2%)다. 이는 검색·선별용 편집 crosswalk 범위이며 진단 타당도나 학습 효과를 뜻하지 않는다.
- `amc8-concept-practice-extension.js`에 12개 독립 창작 문항을 추가해 연산 순서, 소수·자릿값, 부피·단위변환, 날짜와 나머지, 새 연산 기호, 여집합 세기, 각도 추론, 극단 원리, 등비수열, 좌표 거리, 닮음비·넓이비, 사다리꼴 넓이를 연결했다. 총 창작 개념 연습은 39문항이다. 기존 원본 문항이나 풀이를 복사하지 않는다.
- 검수: JavaScriptCore로 파일을 실행해 extension 22개 전체를 읽었고, 선택지 배열/정답 인덱스/source tag 검사에서 오류 0개. `git diff --check` 통과. 새 항목의 산술 풀이를 직접 재검산했다. Node 런타임이 이 Mac shell PATH에 없어 자동 테스트는 실행하지 않았다.
- 수정: extension bank, 해당 HTML cache key, README. 로컬만; `raw_youtube.txt` 미수정. push·배포·Drive 동기화 없음.

## 2026-11-04 웹 검색: AMC 8 2007–2008 학년별 점수분포 연결

- 연례 보고서 웹 검색 결과 2007/2008 MAA `Summary of Results and Awards`의 Table 7에는 4–5, 6, 7, 8학년별 점수 0–25의 빈도가 있다. 이를 GFIELD의 과거 AMC 8 학년 비교기에 연결해 2007/2008 점수 입력 시 같은 연도·학년 그룹 비교가 가능하도록 했다. 0점의 attempted/unattempted 구간은 답안 기록 모델상 합산했다.
- 8개 연도/학년그룹 분포 각각의 26개 빈도를 원문 요약 표본 수와 대조했고, 가중평균도 보고된 평균과 소수 둘째 자리까지 일치함을 확인했다. 데이터 파일은 `boarding-school-math/competition/historical-amc-grade/amc8-2007-2008-global-grade-score-counts.csv`; 런타임 lookup은 `boarding-school-math/competition/amc8-global-grade-score-reference.js`.
- 이 자료는 당시 MAA 보고서에 기록된 학년 코호트로, 현재 기준·공식 개인 percentile·능력 등급이 아니다. 4–5학년은 원자료 묶음 유지. 보고서 사본은 제3자 호스팅이라 그 제한을 근거 문서에 남겼다. 출처: [2007 report](https://studylib.net/doc/8198991/2007-amc-8-summary-of-results-and-awards), [2008 report](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america).
- 다음: 문제 풀이 경로에서 새 연도를 실제 선택해 결과 UI의 범위 문구와 cross-grade 표를 브라우저로 확인하고, AMC 8 연도별 grade evidence를 계속 확장한다. `raw_youtube.txt` unchanged; no push/deployment/Drive sync.

## 2026-11-04 웹 검색: 2006 AMC 8 학년별 분포 연결

- MAA 작성 2006 AMC 8 연례 보고서 Table 5에서 4–5, 6, 7, 8학년 점수 0–25 빈도를 추가했다. 표본 수 및 평균이 보고서의 기록 학년 요약과 일치한다. 0점 attempted/unattempted는 입력 점수와 맞추기 위해 합쳤고, 4–5학년과 모집단 범위는 보고서 원형대로 설명한다.
- 데이터: `boarding-school-math/competition/historical-amc-grade/amc8-2006-global-grade-score-counts.csv`; 조회 모듈: `boarding-school-math/competition/amc8-global-grade-score-reference.js`; UI note/cache/test도 연결했다.
- 출처: [2006 MAA 보고서 사본, Table 5](https://studylib.net/doc/28486602/618492772-2006-amc-8-summary). 제3자 보관 사본이며 현재 규준/공식 percentile/능력 등급이 아니다.
- 검수: CSV 104개 행, 네 그룹 모두 표본 합계와 가중 평균 일치, 비교 함수의 2006년 교차 그룹 결과를 node_repl contract assertion으로 확인했고 `git diff --check` 통과. CUA는 `file:` URL 정책으로 막혀 브라우저 화면 검수는 하지 않았다(정책상 우회 금지). `raw_youtube.txt` untouched; no push/deployment/Drive sync.

### 2026-11-04 웹 검색: 2005 AMC 8 원본·학년 통계 범위 확인

- LIVE의 MAA 허가 페이지에서 2005 실제 시험 25문항, 인쇄 PDF, 답안, 전문 풀이를 확인했다. 연도별 원본 카탈로그에 이미 등록된 자료와 일치한다.
- MAA 2007 요약 보고서 Table 1–2는 2005년 전체 평균과 4–5, 6, 7, 8학년별 참가자 수/평균을 제공하지만, 해당 보고서에서 0–25 학년별 점수 빈도는 확인되지 않았다. 평균을 점수 분포나 percentile로 만들어내지 않고 기존 평균 비교 레이어에만 둔다.
- 출처: [LIVE 2005 AMC 8 시험·출력·정답·전문 풀이](https://live.poshenloh.com/past-contests/amc8/2005), [MAA 2007 보고서의 2005 요약표](https://www.scribd.com/document/618492777/2007-AMC-8-Summary-of-Results-and-Awards-PDFDrive). 상세 검색 결론은 `boarding-school-math/docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 기록했다. `raw_youtube.txt` 보존; push·배포·Drive 동기화 없음.

## 2026-11-04 웹 검색: 최근 AMC 8 비교자료 공개 범위와 결과 안내

- 재검색 출처: [MAA AMC 학생 포털 가이드](https://maa.org/wp-content/uploads/2025/06/Guide-to-the-AMC-Student-Portal.pdf), [MAA 2024–25 AMC 8 교사용 매뉴얼](https://maa.org/wp-content/uploads/2024/09/2024-25-AMC-8-Teachers-Manual-FINAL.pdf), [2025 AMC 8 전체 점수 요약 재게시본](https://www.scribd.com/document/853921775/Contest-Score-Report-2025-AMC8), [2022–2026 연도별 요약](https://beyondgradestem.com/competitions/amc-8/scores/). MAA 포털은 학생 본인의 2022–23 이후 과거 성적을 제공하며, 교사용 매뉴얼은 호스트의 학생 점수 보고 흐름을 설명한다. 웹에서 회수한 이 자료들은 공개 전국 학년×점수 표와 다르다.
- 2025 제3자 점수 요약은 평균 11.74, 다른 제3자 요약은 11.75를 기재한다. 차이를 조정해 단일값으로 만들지 않고, 학년 분포나 백분위도 추론하지 않는다. `amc-grade-reference-coverage-by-paper.csv`의 2025·2026 출처/coverage note를 갱신했고, 두 연도는 계속 `no-grade-table-recovered`로 관리한다. 이는 현재 검색에서 표를 회수하지 못했다는 상태지, 다른 곳에도 없다는 단정이 아니다.
- 완료된 AMC 결과에서 정확히 같은 연도·시험형·학년의 비교 데이터가 연결되지 않으면 설명 문구를 결과 패널에 표시한다. 브라우저에서 2026 AMC 8 Grade 7에 25/25 입력 후 문구 표시를 확인했고, 2022 AMC 8의 기존 Grade 7 평균 비교가 나타날 때는 문구가 숨겨지는 것을 확인했다. 레이아웃은 1280px 폭에서 가로 넘침 없이 표시됐다.
- `git diff --check` 통과. 자동 Playwright 테스트는 Node CLI 부재로 돌리지 않았다. CUA 브라우저 검수로 두 데이터 경로를 수동 확인했다. 기존 untracked `raw_youtube.txt`는 그대로 두며 stage하지 않는다.

## 2026-11-04 웹 검색: 2011 AMC 8 세계 학년 평균 추가

- 99CEF의 [2011 AMC 8 Summary PDF](https://www.99cef.org.tw/userfiles/2011AMC8Summary.pdf)에서 `27th AMC8 2011` 세계 표를 회수했다: <=4 n=938 / 8.31, Grade 5 n=3,456 / 9.30, Grade 6 n=22,879 / 9.33, Grade 7 n=50,176 / 10.66, Grade 8 n=72,230 / 11.45. 이는 MAA 호스팅 원본이 아닌 국제 주관자 보고서로, 현재는 웹 색인의 PDF 표 텍스트에서 전사했다.
- 등재 학년 표본은 149,679명, 전체 152,745명보다 3,066명 적다. 누락 학년을 보정하지 않았다. 전체 cohort 평균 10.76과 비교 가능한 과거 Grade 7 평균은 표시하되, 이를 학년별 점수 분포·백분위라고 부르지 않는다. 한국 AMC Study n=899 자료는 별도 모집단이다.
- `amc8-grade-means-2011-99cef.csv`, `amc-historical-grade-reference.js`, 연도별 coverage CSV, README와 근거 문서를 갱신했다. Grade 4 이하 그룹은 그룹 그대로 두고 개별 학년 조회에 쓰지 않는다. 다음은 2012 이후의 빠진 공개 학년표 추적이다.

## 2026-11-04 웹 검색: AMC 원본과 학년 규준 분리

- MAA의 [2023 AMC 8 공식 공개 페이지](https://maa.org/resource/sample-competition-2023-amc-8/)에서 [문제 PDF](https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf)와 [풀이 PDF](https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf)를 직접 열어 시험 연도, 25문항·40분, 저작권/보안 안내를 확인했다. 연도별 출처 카탈로그의 2023 AMC 8 행을 이 공식 MAA 링크로 보강했고, 답안표는 기존 LIVE 링크를 유지했다. 원문은 복사하지 않았다.
- 2023 AMC 8 전체 점수 요약은 제3자 재게시본에서 평균 10.26, n=74,380으로 검색되지만 다른 공개 요약값과 차이가 해소되지 않아 런타임 자료로 넣지 않았다. 공식 문제·풀이 페이지에는 학년별 점수표가 없다.
- 2012 AMC 10/12 학년 평균 검색은 등록/교사용 매뉴얼과 시험 자료만 회수했고, 국가 단위 학년별 성적 표는 회수하지 못했다. 2016 AMC 8 Bard 결과는 지역 학원 35명 표본이며 학년별 n도 없어 전국 비교에서 제외했다.
- 확인: 연도별 출처 카탈로그 266행 유지, 2023 AMC 8 다섯 링크 HTTPS 확인, CSV 파싱, diff whitespace 검사(카탈로그는 저장소의 CRLF 형식 예외 확인). raw_youtube.txt 그대로 미추적 보존; push·배포·Drive 동기화 없음.
- 다음: 아직 미회수인 2012 이후 AMC 8 학년표와 AMC 10/12 연도별 통계를 출처별로 계속 검색한다. 평균만 발견되면 평균 지표에만, 학년 그룹의 표본과 모집단이 명시된 경우에만 학년 비교에 연결한다.

## 2026-11-04 웹 검색: 2016 AMC 8 및 지역 성적표 통계

- 2016 AMC 8 검색에서 99CEF의 연례 회고 표에 기반한 US/Canada 평균 9.36 (n=108,227)과 Michigan Section–MAA 뉴스레터 수치 9.36 (n=108,295)를 재확인했다. 두 참여자 수는 서로 다르므로 별개의 출처 기록으로 유지한다.
- [Bard Math Circle 2016 결과](https://www.bardmathcircle.org/p/2016-amc-8-results-are-in)는 전체 현장 응시자 35명의 Grade 4–8 평균만 제공한다. 지역 현장 표본이고 학년별 표본 수를 명시하지 않아 전국 학년 비교 데이터로 쓰지 않는다.
- [99CEF AMC 공식 안내/FAQ](https://www.99cef.org.tw/maa-amc/)는 참가자 개인 성적표에 Taiwan 응시자 기준 평균 및 점수 구간이 있다고 안내한다. 이는 대만 지역 코호트의 참고치이며 전체 참가자 또는 미국·캐나다 학년 규준과 분리해야 한다. GFIELD에는 실제 연도별 성적표 값이 확보될 때 별도 지역 출처로 다룬다.
- MAA 보고서와 99CEF 2023/2024 자료 검색에서 공개 전국 Grade 7 분포/평균을 추가 회수하지 못했다. no-grade-table-recovered는 이번 검색의 회수 상태다. 출처에 자료가 존재하지 않는다는 뜻은 아니다.
- 근거는 boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md에도 기록했다. 다음은 공개 MAA historical reports/AMC 10·12 결과 통계를 연도·폼 단위로 계속 검색한다.

## 2026-11-04 · 2012 AMC 8 전체 코호트 점수 분포 연결

- 99CEF의 2012 AMC 8 상세 보고서에서 Global·Taiwan 각 점수(0–25) 빈도를 웹 검색 결과의 표 전사로 확보해 `amc8-2012-global-taiwan-score-counts.csv`에 기록했다. Global n=151,117, 평균 10.64; Taiwan n=12,550, 빈도 가중 평균 15.4662(보고서 반올림 15.5). 26개 빈도 합과 가중평균이 보고서와 일치한다.
- 결과 화면의 2012 전체 코호트 참고에 Global 점수보다 낮은 응시자 비율을 연결했다. 동점 제외 빈도 계산이며, 공식 percentile이나 Grade 7 등급은 아니다. 2012 당해 보고서와 99CEF 2019 회고표의 Global n/mean 차이(151,117/10.64 대 150,360/10.66)를 보존하고 화면에서 고지한다.
- `competition-paper-review.html/js`, `competition/amc8-overall-cohort-reference.js`, 데이터 CSV, README 및 근거 문서를 수정했다. `raw_youtube.txt`는 미추적 원본 상태로 보존. no push/deploy/Drive sync. 다음: 원문 표 이미지 확인 가능 여부 조사 후 출처 상태를 보강하고, AMC 연도·폼별 점수/학년 통계 원자료를 계속 검색한다.

### 2026-11-04 · MAA 웹 원문 재확인: 2020 및 2023–2026 AMC 8 통계

- MAA Wisconsin Section 2021 가을 보고서에서 2020 AMC 8 미국 평균 10.01을 재확인했다. 전국 인원과 점수별 정확한 인원표는 없다. 제3자 페이지의 2020 참가자 합계는 MAA 원문과 대조되지 않아 런타임에 추가하지 않았다.
- MAA K-12 EduView의 2023–2026 연도별 Score Distribution을 열어 기존 요약값(참가자 수, 평균, 학교 수, 백분위 컷)을 확인했다. 페이지의 0–25 그래프는 막대 높이만 공개하고 정확한 점수별 인원표는 제공하지 않아, 해당 연도는 전체 요약까지만 비교한다.
- 2022 보고서 n=71,143과 학년 그룹 빈도 합 n=71,017의 차이는 해소되지 않았다. 두 출처를 분리해 유지한다.
- 원문 링크와 회수 범위는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 “2020 and recent MAA AMC 8 score statistics checked from the web”에 추가했다. `raw_youtube.txt`는 보존, push·배포·Drive 동기화 없음.

### 2026-11-04 · 2016 AMC 8 공개 요약 추가 대조

- 웹에서 MAA Michigan Section 2017 뉴스레터(108,295명, 평균 9.36, 학교 1,875, 상위 1% 경계 22), 99CEF 회고 수치(미국·캐나다 108,227명, 평균 9.36), BEAM의 당시 게시물(전국 149,277명, 중앙값 8, 상위 25% 경계 11, 만점 90)을 추가 확인했다. 지역·모집단 정의가 일치하지 않아 합치지 않았다.
- 0–25점 정확한 빈도표는 이번에도 찾지 못했다. 2016년은 요약 통계만 표시하고 점수별 위치는 미연결로 유지한다. 근거 링크와 출처 구분은 조사 기록에 추가했다.

### 2026-11-04 · Internet Archive에서 MAA 과거 통계 포털 인덱스 회수

- 2021-02-04 저장된 [MAA AMC Historical Statistics 포털](https://web.archive.org/web/20210204011131/http://amc-reg.maa.org/reports/GeneralReports.aspx)을 확인했다. 선택 목록에 2020 AMC 8(ID 87), 2016 AMC 8(ID 63)이 있고, 페이지 설명은 score-distribution, 학년·성별 평균, 문항 난도 보고서 종류를 안내한다. 시스템 이전 중 최신 연도만 공개한다고도 적혀 있다.
- 보존된 화면은 시험 선택 전이라 해당 표의 데이터는 포함하지 않는다. 구 포털 현재 주소는 404이며, 보존 폼 제출은 Internet Archive HTTP 429로 결과표를 받지 못했다. 이 인덱스를 통계값 증거로 사용하지 않고, 후속 검색은 보존된 ReportViewer 응답/PDF 또는 재게시된 MAA 표를 대상으로 한다.

## 2026-11-05 · AMC 2025 공식 컷의 별도 기관 교차 확인

- 99CEF의 2025 AMC10/12 award notice에서 AMC 10A의 DHR 136.5, Top 5% 112.5, Top 10% 94.5, Top 25% 69, AIME 105를 확인했다. 나머지 10B/12A/12B 컷도 MAA K–12 EduView에 표시된 분포 컷 또는 별도 AIME threshold와 대조했다. 이는 2025 시험 전체의 수상·분포 확인이며 학년별 norm은 아니다.
- 99CEF 안내는 해당 기관이 발급하는 중국어 성적표에 Taiwan 지역 평균·점수 구간이 포함된다고 설명한다. 지역 모집단 자료는 전체/global 및 미국·캐나다 표와 구분해야 한다. 새 웹 검색에서도 2021–2025 AMC10/12 공개 학년별 global 표는 회수하지 못해 coverage CSV의 `no-grade-table-recovered` 상태를 유지했다.
- 근거: [99CEF 2025 award notice](https://www.99cef.org.tw/12784/), [99CEF score report scope FAQ](https://www.99cef.org.tw/maa-amc/). 기존 런타임 점수값 변경은 없으며, 최신 AMC 10A 컷은 앞선 커밋 `469bdc709`에서 MAA 원문과 일치하도록 수정됐다.

## 2026-11-05 웹 검색: 2005 AMC 8 점수 빈도 연결

- MAA 작성 2006 AMC 8 Summary의 Table 6(인쇄 p.160)을 searchable report text에서 회수했다. 2005년 0–25점 26개 빈도를 새 `boarding-school-math/competition/historical-amc-grade/amc8-2005-overall-score-counts.csv`에 기록했다. 합계 143,428명, 점수 20+ 2,548명, 만점 77명으로 Table 1과 일치한다. 빈도 가중평균 9.8451은 Table 1의 9.835와 0.0101점 다르므로 숫자를 수정하지 않고 화면에 분리 고지한다. 점수 위치는 빈도표로, 평균은 보고서 요약으로 표시한다.
- `amc8-overall-cohort-reference.js`, paper review 결과 문구, 전체 코호트 README와 조사 노트를 갱신했다. source status는 MAA 원보고서의 제3자 rehost에서 온 web-indexed transcription이며 인쇄 이미지 Apple Vision 대조는 아직 안 됐다. 2005 학년별 점수분포는 복구된 것이 아니며 기존 grade mean과 별개다.
- 검색 출처: [Scribd의 MAA 2006 보고서 본문](https://www.scribd.com/document/618492772/2006-Amc-8-Summary), [StudyLib 대체 본문](https://studylib.net/doc/28486602/618492772-2006-amc-8-summary). 수동 합계·가중평균 계산과 브라우저 로직의 샘플 조회를 확인하고 `git diff --check`를 실행한다. `raw_youtube.txt`는 보존. Push·배포·Drive 동기화 없음.

### 이어서 검색: 2007–2008 AMC 8 분포

- MAA 2008 AMC 8 연례 보고서 Table 8(인쇄 p.226)에서 2007·2008 점수 0–25 빈도를 확인했다. 2007은 n=150,618, 평균 9.8736→9.87, 20+ 3,593, 만점 129로 요약과 맞는다.
- 2008 Table 8 빈도 합은 148,478이고, 보고서는 문제를 하나도 풀지 않은 253명을 별도 기재한다. 이 253명을 0점에 포함하면 n=148,731, 평균 11.4480→11.45, 20+ 8,575, 만점 334로 Table 1과 맞아 이 계산 근거를 UI에 밝혔다.
- `amc8-2007/2008-overall-score-counts.csv`, 전체코호트 조회, paper review 결과 안내, 통계 README와 조사 기록을 갱신했다. 출처는 MAA 작성 보고서의 third-party rehost이며 인쇄 이미지 OCR은 하지 않았다. 웹 검색 원문: [2008 AMC 8 report](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america). 이 변경도 diff 검수 후 별도 커밋한다.


## 2026-11-05 웹 검색: 2009 AMC 8 전체 점수 빈도표 연결

- MAA 작성 2009 AMC 8 연례 요약의 Table 5(인쇄 p.155)에서 0–25점 빈도표를 회수했다. 원표의 0점은 `0^` 일부 문항을 푼 학생 27명과 `0$` 한 문제도 시도하지 않은 212명으로 나뉘어 있어 CSV에는 별도 행으로 보존하고, 점수 비교 lookup에서만 0점으로 합산했다. 빈도는 n=151,367, 가중평균 10.2769(10.28로 반올림), 20점 이상 3,452, 만점 163이다.
- 같은 MAA 보고서 Table 1은 답안지 150,733장·평균 10.28을 적지만 Table 5와 문항 응답 Table 8은 151,367명을 적는다. p.155 요약 블록은 다시 150,733명·평균 10.25라고 표기하고, 99CEF 요약의 20점 이상 수는 MAA 빈도 합보다 2명 적다. 결과 화면에서는 점수 위치를 빈도표 분모로, 평균을 Table 1 값으로 분리해 설명한다. 수치를 조정해 일치시키지 않는다.
- `amc8-2009-overall-score-counts.csv`와 `amc8-overall-cohort-reference.js`에 원표 빈도를 연결했고, 결과 주석·README·캐시 버전을 갱신했다. MAA report copy는 웹 색인 텍스트로 확인했으며 PDF 페이지 이미지/Apple Vision 확인은 아직 하지 않았다. 점수 위치는 공식 percentile·학년 규준·능력 등급이 아니다.
- 출처: [MAA 2009 AMC 8 Annual Summary copy, Table 1, Table 5, Table 8](https://pdfcoffee.com/maa-amc-8-25-annual-pdf-free.html), [MAA-authored 2009 exam PDF copy](https://www.stemivy.com/2009%20AMC8.pdf). Table 2의 MAA 4–5, 6, 7, 8학년별 표본/평균과 기존 학년별 빈도 파일도 확인했으며, 해당 비교는 이미 화면에 연결되어 있다.


## 2026-11-05 웹 검색: 2010 AMC 8 세계 점수 분포 연결

- 99CEF의 [2010 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2010_AMC8_Report.pdf)에서 세계·대만 점수별 빈도표(pp.6)를 찾았다. direct PDF 다운로드는 웹 접근 차단 페이지로 응답해 Internet Archive 보존본을 회수했다. 인쇄 p.6을 렌더링해 Apple Vision OCR과 이미지 육안 대조로 점수 및 빈도를 확인했다. 대만 코호트는 별도 열로 보존하고 앱의 세계 비교와 합치지 않았다.
- 세계 0–25점 빈도 26개 합은 153,211명이며 가중평균 9.9827→9.98, 만점 499명으로 요약표와 맞는다. 다만 20–25 각 점수 빈도를 합한 5,840명은 같은 보고서 누적표 및 연도 요약의 5,849명보다 9명 적다. 점수별 인쇄 행은 수정하지 않고, UI에서 분포 계산과 요약값의 차이를 표시한다.
- `amc8-2010-overall-score-counts.csv`와 조회 모듈에 연결하고, 2010 결과 문구 및 연구 문서를 갱신했다. score-location은 해당 연도 Global 분포에서 동점 제외 낮은 점수 비율이며 공식 percentile·학년 순위·현재 규준·실력 등급이 아니다.


## 2026-11-05 웹 검색: 2011 AMC 8 세계 점수 분포 연결

- 99CEF의 [2011 AMC 8 분석 보고서](https://www.99cef.org.tw/userfiles/2011AMC8Summary.pdf)에서 27회 대회의 세계·대만 점수 분포표를 찾았다. Internet Archive 보존 PDF의 인쇄 p.6을 렌더링해 Apple Vision OCR과 육안으로 숫자를 대조했다.
- 세계 점수별 26개 빈도 합은 152,745명, 가중평균 10.7565→10.76, 20점 이상 6,709명, 만점 284명으로 보고서 요약과 모두 맞는다. 대만 빈도는 별도 모집단으로 두고 GFIELD 세계 응시자 비교에는 연결하지 않았다.
- `amc8-2011-overall-score-counts.csv`와 전체코호트 lookup/결과 안내를 갱신했다. 결과의 점수 위치는 점수보다 낮은 세계 응시자의 과거 비율이며 공식 percentile·학년 순위·현재 규준·능력 등급이 아니다.

## 2026-11-05 웹 검색: 2003–2004 AMC 8 만점자 수 정정

- MAA 작성 2006 AMC 8 연례 보고서의 Table 1에서 연도별 perfect papers 값 `293 79 50 192 126`이 인접 연도 열과 웹 텍스트에서 합쳐져 `50192126`으로 추출됐다. 이전에는 이를 잘못 2004=501, 2003=92로 입력했다. 표의 열 순서(2006→2002)를 따라 2004=50, 2003=192, 2002=126으로 바로잡았다.
- 2004=50은 MAA 작성 2005 연례 보고서의 `Table III: 2004 AMC 8 National Statistics`에서 154,590개 답안지·평균 9.94와 함께 직접 교차 확인한다. 2002–2004 전체 점수 빈도는 이번 검색에서도 회수되지 않아 점수 백분위/분포 진단은 만들지 않는다.
- 수정 파일: `boarding-school-math/competition/historical-amc-grade/amc8-overall-cohort-summary-2002-2020.csv`, `boarding-school-math/competition/amc8-overall-cohort-reference.js`, `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. 출처: [MAA 2006 AMC 8 report, Table 1](https://studylib.net/doc/28486602/618492772-2006-amc-8-summary), [MAA 2005 annual report, 2004 AMC 8 Table III](https://doczz.net/doc/1401277/56th-annual---american-mathematics-competitions).
- 검수: Python으로 CSV와 런타임의 2002–2004 perfect-paper 값 일치(126/192/50)를 확인했고 `git diff --check` 통과. `raw_youtube.txt` untouched; no push/deployment/Drive sync. 다음: AMC 8 2002–04의 전체 점수 빈도와 미회수 연도 통계를 계속 검색하고, 공개 자료로 확인되지 않은 값은 제품에 추정 입력하지 않는다.

## 2026-11-05 웹 검색: 2013–2015 AMC 8 세계·대만 점수표 회수

- 99CEF 원보고서에서 2013 Table III(p.7), 2014 Table III(p.8), 2015 Table III(p.9)의 점수 0–25 빈도를 회수했다. 이 연도는 기존 런타임에 배열만 있었으므로 `amc8-2013-2015-global-taiwan-score-counts.csv`에 Global과 Taiwan 행을 모두 분리해 원자료화했다. score lookup은 Global 배열만 사용한다.
- 2013 Global n=149,709, 가중평균 10.69755, 20+=6,531, 만점 369. 본문 narrative는 만점 364라고도 적지만 detailed score table 및 후향 연도표는 369여서 score table 수치를 유지했다. 2015 Global n=149,844, 가중평균 8.55448; Taiwan n=9,017, 가중평균 11.42376.
- 2014 Global 빈도 합은 144,177로 요약 전체 n=144,737보다 560 적고, 빈도가중평균은 11.46204인데 보고서 평균은 11.44다. 원자료는 수정하지 않고 유지했으며 결과 안내에 분모와 평균 차이를 추가했다. 대만 점수표 합은 보고된 대만 n=9,199와 일치한다.
- 수정: `amc8-overall-cohort-reference.js` 주석, `competition-paper-review.js`의 2014 결과 고지, 전체코호트 README, 조사 기록, CSV. 출처: [2013 보고서](https://www.99cef.org.tw/userfiles/2013AMC8Report.pdf), [2014 보고서](https://www.99cef.org.tw/userfiles/2014AMC8Summary.pdf), [2015 보고서](https://www.99cef.org.tw/userfiles/2015AMC8Report.pdf).
- 검수 완료: 3개 연도 × 2개 모집단 score 0–25 행 완비, 각 모집단별 합계·가중평균·20+·만점 재계산, Global 2013–2015 배열과 CSV 완전 일치, 2014 결과 고지 수치 확인, `git diff --check` 통과. 연도별 원본 시험지 카탈로그도 LIVE 공개 색인과 대조해 266 회차 및 각 회차의 온라인 문제·인쇄 PDF·정답표·풀이 링크를 확인했다. MAA 공개 안내에 따라 수익 목적 원문 재배포에는 별도 서면 허가가 필요하다고 조사 문서에 기록했다. AMC 8 점수 빈도 미회수 연도는 2016, 2020, 2023–2026으로 좁혔다. `raw_youtube.txt`는 계속 보호한다.

### 추가 검색 · 2016 AMC 8 점수 분포 자료 범위

- 99CEF 2017 분석 보고서의 연도별 표는 2016 AMC 8에 대해 North America/US-Canada 모집단 n=108,227, 평균 9.36, 만점 268, 20점 이상 3,104만 제공합니다. 0–25점별 인원표는 검색 가능한 해당 표와 MAA Michigan Section 2017 뉴스레터에서 찾지 못했다. 따라서 summary 값만 유지하고 점수별 누적비율이나 학생의 위치는 계산하지 않는다. 출처: [99CEF 2017 report](https://www.99cef.org.tw/userfiles/2017AMC8Report.pdf), [MAA Michigan 2017 newsletter](https://sections.maa.org/michigan/newsletters/Vol43no2_Spring_2017.pdf).
- 2020의 전체점수 빈도도 아직 회수되지 않았다. 기존 기록에 있는 2020 MAA-labelled item response와 별도 score/grade report는 서로 다른 분모로 보존한다. 다음 조사는 2020 exact score frequency와 2023–2026 공개 분포 원표에 한정하며, award cutoffs는 점수 구간 빈도로 재구성하지 않는다.

### 2026-11-05 웹 검색 후속 · 2016 AMC 8 연도 혼동 제거

- 검색 결과에 나온 BEAM의 2016-01-29 “AMC 8 Results” 게시물은 본문상 11월에 치른 시험 결과만 말하며 2016 대회를 특정하지 않는다. MAA 과거 보고서 선택 목록은 2016 AMC 8을 2016-11-15로 표기하고, 2015 Teacher Manual은 직전 대회일을 2015-11-17로 확인한다. BEAM의 149,277명/중앙값 8/상위 25% 경계 11/만점 90은 2016 대회 기준으로 사용하지 않고, 일치하는 원자료를 확인하기 전까지 2015에도 옮겨 넣지 않는다. 이 때문에 조사 문서의 종전 2016 통계 단락을 바로잡았다.
- LIVE의 [2016 AMC 8 원본 페이지](https://live.poshenloh.com/past-contests/amc8/2016)를 열어 25문항·40분, 인쇄 PDF·정답표·전문 풀이, 문항별 개념·힌트·풀이, MAA 허가 고지를 확인했다. 이는 연도별 학습 자료 출처이며 학년 규준 자료는 아니다.
- 2016 결과를 다룬 Ivy League Education Center 글은 2016-11-15 대회를 명시하지만 208,137 worldwide / 196,019 USA, 평균 9.35를 보고해 99CEF 108,227 및 MAA Michigan 108,295와 크게 다르다. 표본 범위를 설명할 원본 MAA 표를 회수하지 못해 이 secondary claim은 충돌 메모에만 남기고 런타임 비교 수치로 쓰지 않았다.
- 검색 확인 범위와 정정은 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다. 정확한 2016 점수 빈도와 전국 Grade 7 norm은 아직 미회수이며, 출처 충돌이 해소될 때까지 기존 2016 전체 요약도 소스별로 구분한다. `raw_youtube.txt`는 보호하고, 변경은 로컬 전용이다.
- 2016 결과 화면에는 99CEF·MAA Michigan·Ivy의 참가자/평균 수치를 하나의 norm처럼 합치지 않는 출처 충돌 주석을 추가했다. 결과 렌더링 중 주석의 `textContent`가 내부 출처 링크를 제거하던 DOM 구조도 바로잡았다. 로컬 화면에서 25개 답 대조 후 25/25 결과, Grade 7 전국 기준 미확인 문구, 해당 연도 통계 원문 링크가 함께 보이는 것을 확인했다. `git diff --check` 통과; 테스트 실행·push·배포·Drive 동기화 없음.

## 2026-11-05 후속 검색 · AMC 10/12B Grade 7 비교자료 범위

- 2017 AMC 10/12B 검색에서 Bard Math Circle의 지역 결과만 찾았다: Grade 7 n=3 평균 64.5, Grade 8 n=5 평균 82.2. 표본이 작고 단일 지역 행사이므로 전국 Grade 7 규준·등급 비교에 쓰지 않는다.
- MAA Wisconsin Section의 2021 가을 뉴스레터는 2017년 Wisconsin 전체 응시자 수(AMC 10 n=540, AMC 12 n=690)와 별도 주 전체 평균(10B 55.32, 12B 61.59)을 제공하지만 학년별 값은 없다. 지역 전체 평균으로만 구분한다.
- 조사 근거를 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 추가했다. 2017 B형 전국 학년 표는 여전히 미회수이며, 런타임에는 소표본 지역값을 넣지 않았다. 다음: 공개 MAA/지역별 원자료를 연도·폼·모집단 기준으로 계속 조사하고 확인된 범위만 기능에 연결한다. `raw_youtube.txt` 보호; push·배포·Drive 동기화 없음.

### 2026-11-05 웹 검색 · 2017 AMC 10/12 연도별 전체 코호트

- 2017 A/B의 전체 참가자 수와 평균은 Think Matrix 역사표에서 확인했다: AMC 10A/B n=53,169/25,919, 평균 59.33/66.56; AMC 12A/B n=44,915/23,439, 평균 56.99/58.35. 이는 학년별 평균이 아니다.
- AIME 초청 경계는 10A/B 112.5/120, 12A/B 96/100.5. 전 연도 경계표와 A형 당해 공지를 대조했다. 개인의 학년 등급이나 국가 내 학년 percentile로 해석하지 않는다.
- MAA report 메뉴 캡처에는 2017 A/B 보고서 항목이 있지만 생성 보고서 본문은 보존되지 않았다. 2017 B형에서 검색된 Bard의 Grade 7 n=3, Grade 8 n=5 수치는 지역 표본이므로 국가 학년 비교에 제외했다. MIT 연구의 1999–2007 9개년 학년별 평균 역시 2017 연도/폼 값을 복원하지 못하므로 연도별 기준으로 쓰지 않는다.
- 조사 상세를 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다. 런타임 학년 진단 자료는 추가하지 않았고, 미회수 표를 계속 웹 검색한다. 출처: [Think Matrix](https://www.think-matrix.com/math_planet/awards_setting_and_historical_result/), [AIME 경계표](https://ivyleaguecenter.org/2016/01/23/1487/), [MIT-hosted study](https://economics.mit.edu/sites/default/files/publications/08.2018_dynamics_of_the_gender_gap_in_high_math_ac.pdf).

### 2026-11-05 · AMC 원본 통계 결과집 아카이브 경로 및 2001–2007 대조

- 웹에서 [Ian Calaway AMC Archive](https://sites.google.com/view/ian-calaway/amc-archive)를 확인했다. 설명상 중등 결과집 디지털 아카이브는 1985–2022, 고등 결과집은 1980–2010 전체와 2011–2022 디지털 결과다. 이는 결과집 회수 경로이지 모든 해의 점수 분포표가 확보됐다는 뜻은 아니다.
- [MAA 작성 2007 AMC 8 결과집 사본](https://www.scribd.com/document/618492777/2007-AMC-8-Summary-of-Results-and-Awards-PDFDrive)의 기록 학년별 인원·평균(2001–2007)과 2007 학년별 점수 빈도, 2005–2007 전체 점수 비교를 기존 데이터와 대조해 일치함을 확인했다. 중복 행은 추가하지 않았다.
- 이 보고서는 당시 AMC 8 성적에 확립된 norm이 없으며 수업·배치고사와 비교할 수 없다고 밝힌다. 진단 화면은 같은 해의 대회 참가 코호트 참고로 제한한다.
- 2002–2004 점수별 빈도표는 이번 검색에서도 새로 확인되지 않았다. 상세 근거와 다음 검색 범위는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 “연도별 MAA 결과집 아카이브 경로 확인”에 남겼다.

### 2026-11-05 · 2016 AMC 8 MAA 점수 보고서 이미지 회수

- Rootmaths 기사에 포함된 “Contest Score Report - AMC 8 2016” 이미지를 찾아 Apple Vision OCR과 시각 대조를 마쳤다. Top 1/5/25/50/75% 경계 22/18/12/9/6, 최고점 25, 만점자 268명, 평균 9.36을 확인해 점수 요약 조회에 연결했다. MAA Michigan 뉴스레터의 참가자·학교 수와 BEAM의 중앙값도 별도 출처로 대조했다.
- 이미지의 점수별 그래프는 막대만 표시해 정확한 0–25 빈도는 복원할 수 없다. 워터마크로 가려진 표준편차·전체 인원·학교 수는 미기록이다. 전국 Grade 7 norm도 미확인으로 유지한다. 결과 화면에서 기사, MAA 교차 확인 자료, 점수 보고서 이미지를 각각 열 수 있다. 조사 기록: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 “2016 AMC 8 MAA score-report image recovered”.
- 다음은 2020 AMC 8의 MAA 점수 보고서와 2016 이미지처럼 막대만 있는 통계자료를 대상으로 정확한 점수 도수표 또는 학년별 표가 별도로 있는지 계속 검색한다. 보호된 `raw_youtube.txt`는 건드리지 않는다.

### 2026-11-05 · 2020 AMC 8 MAA 점수 이미지 대조

- TestDaily 재게시 MAA 점수 보고서 이미지를 Apple Vision OCR 및 시각 대조했다. 상위 1/5/25/50/75% 경계 21/18/13/10/7, 최고점 25, 만점 57, 평균 10.00, 표준편차 4.69, 응시자 56,136명, 학교 1,408곳이 기존 런타임 기록과 일치했다. 화면의 보고서 이미지 직접 링크를 추가했다.
- 그래프는 정확한 점수별 인원수를 보여주지 않는다. 56,136명 점수보고서 모집단은 별도 응답률표 52,517명 및 학년별 이미지 56,099명과 계속 분리한다. 근거는 조사 기록의 “2020 AMC 8 MAA score-report image OCR cross-check”.

### 2026-11-05 · AMC 8 연도별 문제·학년통계 커버리지 연결

- 웹에서 [LIVE AMC archive](https://live.poshenloh.com/past-contests)를 확인했다. MAA 사용 허가를 명시하고 AMC 8/10/12 및 AIME 원본을 연도·폼별로 제공한다. 현재 목록은 총 266회차(AMC 8 41, AMC 10 52, AMC 12 102, AIME 71)이고, 실제 시험지 PDF·정답표·전문 풀이 링크를 제공한다. 2021 AMC 8은 시행되지 않아 목록에 없다. [MAA 2023 원본](https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf)과 [MAA AMC 개요](https://maa.org/student-programs/amc/)도 시험 형식과 연례 운영을 대조했다.
- `amc-grade-reference-coverage-by-paper.csv`에 AMC 8 2004–2026 연도별 행 22개를 더했다. 기존 `amc8-grade-means-*.csv`의 보고서 링크·정확 학년·묶음 학년을 연결한 해는 2004–2015, 2017–2020, 2022다. 묶음 학년은 개별 학년 평균으로 간주하지 않는다.
- 2016 및 2023–2026은 전체 응시자 점수 요약만 확인되어 학년별 평균은 미회수 상태로 유지했다. 2017–2019는 미국·캐나다 응시자 표이므로 US-only라고 표시하지 않는다. 관련 근거는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록.
- 원본 자료 페이지는 시험지 인쇄본·답 입력용 정답표·전문 풀이뿐 아니라 개별 문항 링크, 개념 태그, 난도 평정, 힌트도 제공한다. 예: [2004 AMC 8](https://live.poshenloh.com/past-contests/amc8/2004), [2003 AMC 10A](https://live.poshenloh.com/past-contests/amc10/2003A). 저장소의 연도·폼별 원본 카탈로그와 답안/개념 색인은 이미 이 266회차를 연결한다. 미매칭 원본 문항은 지필드 자체 유사문항 뱅크의 범위 보완 대상으로 남긴다. 원문과 전문 풀이는 복제하지 않고 출처로 연결하며, 지필드가 만든 진단 결과·학습 추천·유사문항은 별도 레이어로 유지한다.
- 다음에는 AMC 10/12/AIME 문항별 응답률과 역사적 학년 기준을 교차 확인해 원본 개념 태그에서 지필드 진단·유사문항으로 이어지는 미연결 항목을 줄인다. `raw_youtube.txt` 보존; 푸시·배포·Drive 동기화 없음.

## 2026-11-05 · 경시 원본 태그 공백에 지필드 창작 연습 추가

- 6,500개 원본 문항의 공개 개념 태그와 지필드 후속 연습 은행을 다시 대조했다. 최소 한 태그가 연결되는 문항은 AMC 8 971/1,025 (94.7%), AMC 10 1,179/1,300 (90.7%), AMC 12 2,514/3,110 (80.8%), AIME 972/1,065 (91.3%)다. 이는 태그 교집합 수치이며 같은 난도·같은 문항 구조나 학년 수준을 보증하지 않는다.
- 원본에서 자주 나타나면서 후속 은행에는 없던 개념에 대해 각 대회별 창작 문항 2개를 추가했다: AMC 8 최소공배수·제한된 자리수 세기, AMC 10 이차 부등식의 정수 범위·부채꼴 넓이, AMC 12 점화식·도형 넓이 분해, AIME 벡터 내적·제약 배열. 각 문항에 힌트, 풀이 단계, 다음 사고 연결 질문을 넣었다. AMC 8 25문항 시간제 모의고사는 별도이며 후속 은행 카운트에 포함하지 않는다.
- 수정: `amc8-concept-practice-extension.js`, `competition/amc10-concept-practice-bank.js`, `competition/amc12-concept-practice-bank.js`, `competition/aime-concept-practice-extension.js`, `competition/historical-amc-grade/README.md`. 원본 문제·선택지·정답·해설은 복사하지 않았다. 확인: 원본 인벤토리 6,500행 재집계와 태그 교집합 산출, 여섯 문제의 답·산술을 직접 검산. 테스트는 실행하지 않는다. 이어서 남은 원본 개념 태그 중 빈도가 높은 항목과 각 연도별 진단표본을 계속 보완한다. `raw_youtube.txt` 보호; push·배포·Drive 동기화 없음.

### 후속: 다음 빈도 태그 묶음

- AMC 8에 자릿값을 이용한 연립식, 정삼각형의 높이·넓이 문항을 추가했다. AMC 10에는 표 가격 연립식과 두 원의 공통 외접선, AMC 12에는 합이 고정된 정수 곱 최적화와 보트 왕복 속력, AIME에는 바닥 함수 합의 범위 좁히기와 제곱의 나눗셈 조건 문항을 추가했다. 모두 지필드 창작이며 힌트·풀이·연결 질문을 포함한다.
- 갱신된 태그 교집합은 AMC 8 976/1,025 (95.2%), AMC 10 1,186/1,300 (91.2%), AMC 12 2,552/3,110 (82.1%), AIME 978/1,065 (91.8%)다. 후속 은행의 창작 문항 수는 각각 43, 37, 43, 38개다. 해당 백분율은 단일 태그 공유 여부만 센다.
- 수정: 위 네 대회 practice bank 파일, 각 연습 페이지의 캐시 키, `competition/historical-amc-grade/README.md`, 이 인수인계. 수치·개수는 6,500행 원본 인벤토리와 현행 연습 bank 태그를 재집계했다. 문제 풀이를 손으로 대조하고 `git diff --check`만 실행; tests 미실행. 다음 상위 공백은 AMC 8 net/3D geometry·tiling, AMC 10 regular polygon/rectangle, AMC 12 difference of squares/place value/angle chasing, AIME number base/tangent-circle geometry다. 계속 진행한다. `raw_youtube.txt` 보호; push·배포·Drive 동기화 없음.

### 2026-11-05 · 웹 원본 재확인 및 AMC 8 개념 공백 보완

- LIVE 연도별 아카이브와 MAA AMC 안내를 웹에서 다시 확인했다. LIVE는 MAA의 사용 허가를 명시하며, 현재 AMC 8 41회·AMC 10 52회·AMC 12 102회·AIME 71회, 총 266개 연도/형식 시험지를 열거한다. 각 종목 페이지에서 실제 시험지 PDF·정답표·전문 풀이와 문항별 개념·힌트·풀이 링크를 확인했다. `amc-original-source-catalog.csv`의 266행은 각 행에 인쇄 PDF, 정답, 전문 풀이 링크가 모두 채워져 있다. 출처 확인: [LIVE 아카이브](https://live.poshenloh.com/past-contests), [MAA AMC 형식 안내](https://maa.org/student-programs/amc/), [2004 AMC 8 회차](https://live.poshenloh.com/past-contests/amc8/2004), [2003 AMC 10A 회차](https://live.poshenloh.com/past-contests/amc10/2003A).
- AMC 8 후속 연습에 정육면체 전개도와 체스판 도미노 타일링 불변량 문항을 추가했다. 저장소는 원본 시험 텍스트를 복제하지 않고 회차별 원문/인쇄/정답/해설 출처를 연결하며, 이 두 문항은 지필드가 새로 쓴 후속 연습이다.
- 현재 후속 bank는 AMC 8 45, AMC 10 37, AMC 12 43, AIME 38문항이다. 최소 한 원본 개념 태그가 연결되는 원본 문항은 각각 983/1,025 (95.9%), 1,186/1,300 (91.2%), 2,552/3,110 (82.1%), 978/1,065 (91.8%)다. 태그 일치만 잰 수치로 난이도 동등성이나 학년 판정은 뜻하지 않는다. 두 새 문항의 답과 설명을 직접 점검했고 `git diff --check`를 실행했다. 테스트는 실행하지 않았다.
- `raw_youtube.txt`는 보존한다. 로컬 커밋만 가능하며 푸시·배포·Drive 동기화는 하지 않았다. 다음 작업은 가장 자주 남은 원본 개념 태그에 맞춰 새 문제를 보완하고, 실제 회차 페이지의 선택·답 입력·해설·연습 연결 흐름을 이어 검토한다.

### 2026-11-05 · AMC 10/12 및 AIME 원본 개념 후속 연습 보완

- 원본 개념 빈도 상위에서 AMC 10 정다각형·직사각형, AMC 12 제곱차·자릿값·각도 추적, AIME 진법·공통 내접선을 골라 지필드 창작 문항 7개를 추가했다. 문항마다 힌트, 단계별 풀이, 생각을 확장하는 연결 질문을 넣었다. 모든 `sourceConcepts`는 해당 대회 원본 인벤토리에 존재하는 태그인지 확인했다.
- 갱신한 원본 문항-후속 bank 태그 겹침은 AMC 8 983/1,025 (95.9%), AMC 10 1,192/1,300 (91.7%), AMC 12 2,599/3,110 (83.6%), AIME 986/1,065 (92.6%)다. 은행 수는 AMC 8 45, AMC 10 39, AMC 12 46, AIME 40이다. 겹침률은 원본 한 문항에서 bank 태그 하나 이상이 맞는지 센 값이며 난이도나 학년을 판정하지 않는다.
- 다음 태그 공백은 AMC 8 counting-integers-in-a-range / circumference / transformation; AMC 10 cube-geometry / prime / systematic-listing / dice-probability; AMC 12 angle-chasing / distance-formula / volume / logical-deduction; AIME distance-formula / incircle-incenter-and-inradius / complementary-counting / volume 순으로 남아 있다. 이어서 빈도 상위부터 보완한다.
- 수정: AMC 10/12/AIME bank, 세 연습 페이지 캐시 키, historical AMC README, 이 인수인계. 원본 인벤토리 6,500행을 기준으로 태그 중첩을 재집계하고 새 문항의 답과 풀이를 직접 계산해 대조했다. `git diff --check` 실행; 테스트는 실행하지 않는다. `raw_youtube.txt` 보호; 로컬 커밋만 허용, push·배포·Drive 동기화 없음.

### 2026-11-05 · 다음 원본 개념 공백 보완

- AMC 8에 정수 범위의 배수 개수·원둘레, AMC 10에 정육면체 공간 대각선·약수의 소인수 세기, AMC 12에 각 이등분·등거리 좌표, AIME에 원 위 격자점·13-14-15 삼각형 내접원 반지름을 추가했다. 전부 지필드가 작성한 연습 문항이며 원본 문항 본문은 포함하지 않는다.
- 커버리지 집계: AMC 8 987/1,025 (96.3%), AMC 10 1,205/1,300 (92.7%), AMC 12 2,633/3,110 (84.7%), AIME 995/1,065 (93.4%). bank 문항 수는 각각 47, 41, 48, 42개다. 한 원본 문항의 공개 개념 태그 중 하나 이상이 bank와 겹치는지를 센 수치다.
- 이어서 남는 높은 빈도 태그: AMC 8 transformation·permutations·telescoping; AMC 10 systematic-listing·dice-probability·difference-of-squares·recursion; AMC 12 volume·logical-deduction·tangent-line·perfect-square; AIME complementary-counting·volume·tangent-line·greatest-common-divisor. 해당 개념으로 계속 확장한다.
- 수정: AMC 8 extension과 페이지 캐시 키, AMC 10/12/AIME bank, historical AMC README, 이 인수인계. 새 태그를 원본 인벤토리와 대조하고 풀이·정답을 직접 검산했다. `git diff --check` 실행; 테스트는 실행하지 않는다. `raw_youtube.txt` 보호; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 경시 원본 태그 연결 추가 보완

- AMC 8 좌표 회전·순열, AMC 10 체계적 목록·두 주사위 확률, AMC 12 원기둥/원뿔 부피·참거짓 논리, AIME 이진 수열의 여집합 세기·최대공약수 조건 순서쌍 문항을 추가했다. 모두 지필드 새 연습이다.
- 커버리지: AMC 8 990/1,025 (96.6%), AMC 10 1,217/1,300 (93.6%), AMC 12 2,681/3,110 (86.2%), AIME 1,006/1,065 (94.5%). bank 49/43/50/44문항. 전체 사용 태그가 해당 대회의 원본 문항 태그 인벤토리에 존재하는 것도 확인했다.
- 다음 고빈도 공백: AMC 8 telescoping·cryptarithm·dice-probability; AMC 10 difference-of-squares·recursion·right-triangle; AMC 12 tangent-line·perfect-square·money; AIME volume·tangent-line·equilateral-triangle·chord. 계속 보완한다.
- 수정: AMC 8/10/12/AIME 연습 bank, AMC 8·10·12·AIME 연습 페이지 캐시 키, historical AMC README, 인수인계. `git diff --check`와 원본 태그/문항 중첩 재집계 실행; 별도 테스트는 실행하지 않는다. 새 문항 답과 풀이를 직접 계산해 확인했다. `raw_youtube.txt` 보호; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 빈도 상위 개념 연습 추가

- AMC 8에는 암호식과 호의 길이, AMC 10에는 제곱차와 점화식, AMC 12에는 접선으로 만든 사각형의 넓이와 완전제곱 배수, AIME에는 원기둥·원뿔 부피와 원의 접선 방정식 문항을 넣었다. 연습 문항은 지필드가 새로 작성했다.
- 원본 한 문항당 태그가 하나라도 맞는 연습 은행 문항은 AMC 8 991/1,025 (96.7%), AMC 10 1,226/1,300 (94.3%), AMC 12 2,687/3,110 (86.4%), AIME 1,012/1,065 (95.0%)다. bank 크기는 51/45/52/46. 모든 bank 태그는 해당 대회 원본 태그 인벤토리에서 확인했다. 이 지표는 교집합만 세며 실력·학년·난도 판정값이 아니다.
- 다음 우선 공백은 AMC 8 망원합·주사위확률·길이/넓이/부피 배율, AMC 10 직각삼각형·계승·이등변삼각형, AMC 12 화폐 문제·이등변삼각형·코사인 법칙, AIME 정삼각형·현·극값 논증이다. 이 태그별 문항 연결을 계속 확장한다.
- 수정: AMC 8/10/12/AIME bank, 네 연습 페이지 캐시 키, historical AMC README, 인수인계. 새 문항의 정답·풀이를 직접 계산했고 원본 태그 인벤토리 및 전체 중첩을 재집계했다. `git diff --check` 실행; 별도 테스트는 실행하지 않았다. `raw_youtube.txt` 보존; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 경시 연습의 수열·기하·수론 연결 보완

- AMC 8 망원합·주사위 확률, AMC 10 직각삼각형 내접원·계승의 끝자리 0, AMC 12 할인율·이등변삼각형, AIME 정삼각형 넓이·원의 현 거리를 다룬 지필드 문항 8개를 추가했다. 분수는 기존 연습 화면의 세로형 렌더러를 사용한다.
- 최신 태그 교집합: AMC 8 992/1,025 (96.8%), AMC 10 1,231/1,300 (94.7%), AMC 12 2,695/3,110 (86.7%), AIME 1,014/1,065 (95.2%). 은행은 53/47/54/48문항. 추가된 출처 태그는 각 대회 원본 인벤토리에 있음을 확인했다.
- 다음 상위 공백: AMC 8 길이·넓이·부피 배율 및 중복 세기; AMC 10 이등변삼각형·근호·기하확률; AMC 12 코사인 법칙·정다각형·접원; AIME 극값 논증·변환·순열·사인 법칙. 이어서 보완한다.
- 수정: AMC 8/10/12/AIME bank, 연습 페이지 캐시 키, historical AMC README, 인수인계. 새 풀이를 직접 검산했고 `git diff --check`와 태그 중첩 집계를 실행했다. 별도 테스트는 실행하지 않는다. `raw_youtube.txt` 보존; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 도형 비율·조합·극값 연습 추가

- AMC 8에는 정육면체 부피 배율과 악수 중복 세기, AMC 10에는 이등변삼각형 넓이와 근호 정리, AMC 12에는 코사인 법칙과 정다각형 대각선, AIME에는 최대값 하한과 제한 배열을 다룬 지필드 문항을 추가했다.
- 최신 은행 크기는 AMC 8 55, AMC 10 49, AMC 12 56, AIME 50문항. 하나 이상의 원본 개념 태그가 대응된 회차 문항은 각각 995/1,025 (97.1%), 1,237/1,300 (95.2%), 2,715/3,110 (87.3%), 1,018/1,065 (95.6%)다. 새 태그는 원본 인벤토리와 대조했다.
- 다음 잔여 공백 상위는 AMC 8 complementary-probability·mode·summation; AMC 10 geometric-probability·unit-conversion·transformation; AMC 12 tangent-circles·triangle-inequality·pattern-recognition; AIME transformation·law-of-sines·pattern-recognition·trapezoid다.
- 수정: 네 연습 bank, 페이지 캐시 키, historical AMC README, 인수인계. 문항 계산을 직접 점검하고 `git diff --check` 및 태그 중첩 집계를 실행했다. 별도 테스트 미실행. `raw_youtube.txt` 보존; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 확률·변환·삼각법 연습 연결

- AMC 8 여사건 확률·최빈값, AMC 10 원 안의 기하확률·속력 단위 변환, AMC 12 공통 내접선·정수 삼각형 부등식, AIME 사인 법칙으로 구한 외접원 반지름·이등변사다리꼴 넓이 문항을 추가했다.
- 갱신된 은행은 AMC 8 57, AMC 10 51, AMC 12 58, AIME 52문항이다. 태그 하나 이상이 원본과 겹치는 문항은 AMC 8 997/1,025 (97.3%), AMC 10 1,242/1,300 (95.5%), AMC 12 2,729/3,110 (87.7%), AIME 1,026/1,065 (96.3%)다. 모든 은행 태그가 해당 대회 원본 인벤토리에 있는지 확인했다.
- 다음 우선 공백은 AMC 8 합계·시계·평행사변형; AMC 10 변환·각 추적·중앙값; AMC 12 패턴 찾기·기울기·진법; AIME 변환·패턴 찾기·순서쌍 세기·이항정리다.
- 수정: AMC 8/10/12/AIME bank, 연습 페이지 캐시 키, historical AMC README, 인수인계. 풀이를 직접 점검했고 태그 중첩을 다시 집계했다. `git diff --check`를 실행하고 별도 테스트는 실행하지 않았다. `raw_youtube.txt` 보존; 로컬 커밋만, push·배포·Drive 동기화 없음.

### 2026-11-05 · 웹에서 연도별 AMC/AIME 원본 확인 및 태그 연습 추가

- 사용자가 “웹 검색으로 가져와”라고 요청해 LIVE의 연도별 아카이브와 MAA 원본 자료를 열어 확인했다. 아카이브가 실제 MAA AMC 시험을 허가 받아 제공하며 266회(AMC 8 41, AMC 10 52, AMC 12 102, AIME 71), 77개 연도, 6,500문항을 연도/형식별로 나열한다. 회차 페이지에서 PDF 인쇄·정답·전문 풀이·문항별 개념/힌트/풀이로 이어진다. 2025 AMC 8 회차와 인쇄 PDF·정답표·전문 해설, 2025 AMC 12A 및 2026 AIME I 회차를 브라우저에서 확인했다. MAA가 직접 호스팅하는 2023 AMC 8 PDF도 별도 공식 링크로 카탈로그에 기록되어 있다. 저장소에는 원문을 복제하지 않고 연결 주소/메타데이터만 둔다.
- 카탈로그의 266개 인쇄 PDF 주소에 HTTP HEAD를 확인했다: 265개는 200 PDF, 2023 AMC 8의 MAA 호스팅 PDF 1개는 자동 HEAD 요청에 403을 반환했다. 해당 링크는 MAA 공식 사이트의 웹 검색/문서 인덱스에서 원본 PDF로 확인되었으므로 제거하지 않았고, 일반 브라우저에서 열리는지 별도 직접 다운로드 검증은 미완료로 남긴다.
- 개념 후속 은행에 AMC 8 합계·시계 각도, AMC 10 좌표 반사/이동·평행선 동위각, AMC 12 수직선 기울기·제2차 차분 수열, AIME 이항계수·홀짝 순서쌍 문항을 추가했다. 답은 각각 240, 10°; (1,−6), x=20; 2/3, 48; 240, 100으로 풀이를 대조했다.
- 은행 크기 59/53/60/54. 태그 교집합 기준 연결은 AMC 8 1,002/1,025 (97.8%), AMC 10 1,246/1,300 (95.8%), AMC 12 2,735/3,110 (87.9%), AIME 1,030/1,065 (96.7%). 태그 전부 원본 인벤토리에 존재하고 중복 ID는 없다. 연습 페이지의 캐시 키를 갱신했다.
- 수정: 네 연습 bank와 HTML 캐시키, historical AMC README, 이 인수인계. 정적 태그 교집합·문항 수 재집계 및 `git diff --check` 수행. 별도 테스트는 실행하지 않는다. `raw_youtube.txt` 보존; 로컬 커밋 가능, push·배포·Drive 동기화 없음. 다음은 연도 카탈로그의 사용자 흐름과 비어 있는 문항-학습 연결을 계속 다룬다.

### 2026-11-05 · 원본 태그 상위 공백 추가 보완

- AMC 8에 제곱수 차·최대공약수, AMC 10에 중앙값·최소공배수·자리값, AMC 12에 기하확률·진법·공간 대각선·숫자 중복 없는 코드 세기, AIME에 복소평면 변환·수열의 차분·정다각형·망원합 연습을 추가했다. AIME 답 입력 범위와 맞도록 복소수 문항은 허수부 절댓값을 묻는다. 분수 표기는 화면의 세로형 분수 렌더러가 처리한다.
- 현재 은행은 AMC 8 61, AMC 10 56, AMC 12 64, AIME 58문항. 태그 겹침 기준 원본 연결은 AMC 8 1,005/1,025 (98.0%), AMC 10 1,251/1,300 (96.2%), AMC 12 2,760/3,110 (88.7%), AIME 1,035/1,065 (97.2%). 새 출처 태그는 인벤토리에 모두 있고 중복 ID는 없다.
- 다음 큰 공백은 AMC 8 계승·바닥/천장 함수·격자점·중점·평행사변형; AMC 10 역으로 풀기·여사건 세기·추정·극값·바닥 함수; AMC 12 중선·단위원·단위 변환·반례·고도; AIME 점의 거듭제곱·단위원·그래프 이론·대수적 대칭·각 추적이다.
- 새 문항의 답과 풀이를 직접 계산해 대조했고 원본 태그/문항 연결을 재집계했다. git diff --check만 수행하고 테스트는 추가하거나 실행하지 않는다. raw_youtube.txt 보존; 커밋은 허용된 로컬 범위이며 push·배포·Drive 동기화 없음.

### 2026-11-05 · 조합·수론·원기하 공백 후속 연결

- AMC 8에는 25! 끝자리 0 개수와 격자 선분의 정수 점 개수, AMC 10에는 0이 포함된 세 자리 수의 여집합 세기와 역산, AMC 12에는 단위근 합·소수 다항식 반례·시간 단위 변환, AIME에는 점의 거듭제곱·단위근·정규 그래프 차수·대칭식·원 내접 사각형 각 문항을 추가했다. 모두 새 창작 문제이며 AIME 답 규격에 맞춰 정수 입력으로 검토했다.
- 은행은 AMC 8 63, AMC 10 58, AMC 12 67, AIME 63문항이다. 원본 태그 교집합은 AMC 8 1,009/1,025 (98.4%), AMC 10 1,253/1,300 (96.4%), AMC 12 2,769/3,110 (89.0%), AIME 1,040/1,065 (97.7%)이다. 새 태그 존재와 ID 중복을 확인했다.
- 다음 빈도 상위 공백은 AMC 8 floor/ceiling·중점·평행사변형·피타고라스 삼쌍; AMC 10 추정·극값·바닥 함수·진법·치환; AMC 12 삼각형 중선·고도·포물선·중점·변환; AIME 여집합 세기·근호·각 이등분선·조건부 확률·헤론 공식이다.
- 새 답/풀이를 직접 검산하고 정적 집계 및 git diff --check를 수행했다. 테스트는 추가하거나 실행하지 않았다. raw_youtube.txt 보존; 커밋 가능 범위는 로컬이며 원격 반영·배포·Drive 동기화 없음.

### 2026-11-05 · AIME 학년별 원자료 표 목록 확인

- 웹 검색으로 2008 MAA High School Results and Awards Summary의 목차를 확인했다. AIME I의 학년별 점수분포는 인쇄 261쪽, AIME II는 262쪽에 있다고 나와 있다. 공개 StudyLib 미러의 실제 본문은 그 표 페이지 전에서 끝나므로 행별 수치를 읽거나 재검산할 수 없다.
- 보고서 본문에서 두 시험 합계 공식 응시자 8,584명, I 평균 4.77, II 평균 5.27은 확인했다. 이 값은 학년별 점수 빈도표를 대신하지 않으므로 2008 AIME 비교 진단에는 연결하지 않는다.
- 2008 AIME I/II의 범위표 상태를 `aime-grade-table-located-not-transcribed`로 바꿔 “아직 조사하지 않음”과 “표 위치는 확인했으나 표 본문을 못 구함”을 구분하고, 두 회차 행에 출처 URL과 제한사항을 기록했다. 2010 AIME 학년별 분포는 기존 검증 데이터로 유지한다.
- 출처: [2008 MAA 보고서 공개 미러](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions), [LIVE 연도별 AIME 원본](https://live.poshenloh.com/past-contests). 다음 단계는 MAA 보고서의 261–262쪽 원본을 확보해 표 행·학년합계·전체 평균을 서로 대조하는 것이다.

### 2026-11-05 · 웹 검색으로 AIME 학년별 비교표 재대조

- 요청에 따라 웹에서 연도별 AMC/AIME 원본과 결과 자료를 다시 찾았다. LIVE의 MAA 허가 아카이브는 실제 회차 266개(AMC 8 41, AMC 10 52, AMC 12 102, AIME 71)를 연도·형식별로 제공하고 시험지 인쇄 PDF·정답표·전문 풀이·문항별 개념/힌트/풀이를 연결한다. 이 경로는 `amc-original-source-catalog.csv`에 이미 들어 있다.
- 2010 MAA *AMC 10/12 Summary of Results and Awards*의 Scribd 공개 미러에서 AIME I/II 학년별 점수표(인쇄 pp.201–202)를 찾아 기존 전사를 다시 집계했다. I는 3,618명, 가중 평균 4.1235(보고서 4.12); II는 2,904명, 가중 평균 5.9098(보고서 5.91)로 일치한다. 정확한 학년 8–13에만 진단 비교를 제공하며 `unknown`과 `<=7`은 묶음 범주로 유지한다.
- 2008 AIME 학년별 표는 다른 검색에서도 목차와 수치만 노출되고 인쇄 pp.261–262의 행은 회수되지 않았다. College Sidekick 결과는 3쪽짜리 일부 미리보기라 표가 없고, 이를 2008 점수분포 원자료로 취급하지 않는다. 상태와 기존 데이터는 바꾸지 않는다.
- 갱신: `boarding-school-math/competition/historical-amc-grade/README.md`. 원본 기출은 출처 링크로 남기며 문항·풀이를 복제하지 않는다. 화면도 확인했고 7학년 지도에서 펼친 학년 선택 영역이 비어 있음을 다시 확인했으나, 실행 중인 localhost는 lete-on 작업본을 가리키고 그 작업본에는 광범위한 사용자 미커밋 변경이 있어 이 분기에서는 수정하지 않았다. 다음은 사용자 변경 보존 범위를 확인한 뒤 해당 화면의 학년 선택 렌더링을 바로잡는 것이다.
- 출처: [LIVE 연도별 원본](https://live.poshenloh.com/past-contests), [MAA 2010 결과 요약 공개 미러](https://www.scribd.com/document/51428451/2010-HS-summary), [2008 MAA 보고서 공개 미러](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions). `raw_youtube.txt` 보존; push·배포·Drive 동기화 없음.

### 2026-11-05 · 브라우저 연도별 진단 흐름 확인 및 인수인계 정정

- 앞 항목의 localhost 경로에 관한 설명을 정정한다. 개발 서버 PID 41588의 작업 디렉터리는 `/Users/docssam/Developer/GFIELD/continuations/boarding-school`이며, `:8765`는 이 continuation 작업본의 `boarding-school-math`를 제공한다. 빈 학년 선택 영역은 코드 누락이 아니라 이전 브라우저 문서/스크립트 캐시였다. 현재판으로 다시 불러오자 10개 학년 선택지가 렌더링됐다. 따라서 lete-on의 미커밋 변경과 충돌해 수정하지 못했다는 앞 설명은 부정확하며, 해당 파일은 수정하지 않았다.
- 현재 브라우저에서 AMC 8, 2008을 열어 확인했다: 연도별 PDF 인쇄·정답표·전문 풀이·문항별 출처 링크, 답 입력, 공개 정답표 자동 대조, 결과 진단까지 작동한다. 화면의 25문항에 임시로 A를 입력해 흐름만 확인한 뒤 결과를 저장하지 않았다. 이 임시 5/25는 실제 학습자 점수나 예시 진단으로 사용하지 않는다.
- 결과 화면은 문항 번호 구간, 과거 MAA 전체 응시자 수상 기준선, 2008 기록 학년별 분포(Grade 7 포함), 전체 응시자 점수 분포, 문항별 개념/응답 자료, 오답 이유 입력, 지필드 후속 연습 링크를 보여 줬다. 기준선은 그 시험의 과거 모집단 자료이며 공식 percentile·현재 규준·능력 등급 또는 학년별 수상 판정이 아니라고 화면에 구분되어 있다. 답·이름은 복습 기록에 저장되지 않는다.
- 2008 AIME 분포 재검색에서는 결과·수상 보고서 디지털화 컬렉션을 만든 연구자의 AMC archive를 찾았다. 본인 페이지는 1980–2010 고교 요약집을 모두 수집했다고 설명하지만, 공개된 “Full Text” 링크는 1968 자료만 열어준다. StudyLib의 2008 보고서 본문도 전체 추출 텍스트가 통계부 인쇄 p.261–262에 닿기 전에 끝난다. 따라서 2008 AIME I/II 행별 표는 여전히 확인 불가이며 데이터는 추가하지 않았다.
- 연도 색인을 정적으로 대조했다: 266개 회차 키가 모두 고유하고, 모든 행에 인쇄 PDF·정답표·전문 풀이 주소가 있다. 구성은 AMC 8 41, AMC 10 52, AMC 12 102, AIME 71. 학년 비교 커버리지 파일도 같은 266회차를 갖고 있으며, 비교 자료가 없는 연도를 빈 규준으로 두지 않고 명시 상태로 구분한다.
- 이 점검으로 문서만 갱신했다. `git diff --check`를 수행했고 테스트는 실행하지 않았다. `raw_youtube.txt` 보존; 로컬 커밋만 가능하며 push·배포·Drive 동기화 없음. 다음은 기존 연도 색인의 회차별 커버리지와 공식 통계가 있는 해/폼만 비교 지표가 표시되는지 계속 감사하고, 누락된 실제 원자료를 검색한다.
- 출처: [LIVE 연도별 공식 AMC/AIME 시험지·답안·풀이 아카이브](https://live.poshenloh.com/past-contests), [2008 MAA AMC 8 결과 보고서 공개 사본](https://studylib.net/doc/8198989/maa-amc-8---mathematical-association-of-america), [AMC 통계 보고서 디지털 아카이브 설명](https://sites.google.com/view/ian-calaway/amc-archive/), [2008 고교 요약집 공개 미러](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions).
### 2026-11-05 · 2011 대만 문항 반응표와 LIVE 답안키 불일치

- 웹에서 회수한 [99CEF 2011 AMC 8 보고서](https://www.99cef.org.tw/userfiles/2011AMC8Summary.pdf)의 세계 점수분포와 Grade 7 평균(n=50,176; 10.66)은 해당 모집단의 별도 연도 통계로 유지한다. 그러나 보고서 p.10 대만 응답표(n=9,896)의 정답 표시가 [LIVE 2011 정답표](https://live.poshenloh.com/past-contests/amc8/2011/answers)와 일치하지 않는다(Q1 A/E, Q2 C/E). 표가 다른 폼/응답코드인지 또는 오류인지 공개 자료만으로 판단할 수 없어, 대만 응답을 LIVE 문항에 연결하지 않는다.
- 롤백: 임시 대만 응답 CSV와 런타임 선택기/표시를 제거했다. README와 조사 기록에 불일치·제외 사유를 남겼다. `raw_youtube.txt`는 그대로 보호했다.
- `git diff --check`로 문서 변경을 확인한다. 별도 테스트는 실행하지 않았다. 로컬 변경만 유지하며 push·배포·동기화는 하지 않는다.

### 2026-11-05 · 2008 AIME 학년표 웹 검색 후속

- MAA 작성 2008 고교 결과집의 목차는 AIME I/II 학년별 점수 분포가 인쇄 pp.261–262에 있다고 확인하지만, 공개 검색 미러에서 해당 표 행은 노출되지 않는다. 보고서 본문이 확인해 주는 것은 두 회차 합계 8,584명 및 I 평균 4.77, II 평균 5.27이다.
- 검색 결과의 상세 학년표(총 3,618/2,904명, 평균 4.12/5.91)는 2010 AIME이며 기존 데이터와 일치한다. 2008로 잘못 옮기지 않았고, coverage 상태는 `aime-grade-table-located-not-transcribed`로 유지한다. 상세 검색 기록은 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 있다.
- 출처: [2008 MAA 고교 결과집 미러](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions), [2010 MAA 고교 결과집 미러](https://www.scribd.com/document/51428451/2010-HS-summary), [연구자 AMC archive](https://sites.google.com/view/ian-calaway/amc-archive/).
### 2026-11-05 · MAA EduView recent AMC 8 values rechecked

- Reopened MAA's public score-distribution report for AMC 8 school years 2022/23–2025/26. All 12 values per year (percentile cut scores, maximum, mean, standard deviation, student count, and school count) match `boarding-school-math/competition/historical-amc-grade/amc8-score-distribution-2023-2026-maa.csv`; the report's `.00` integer formatting was normalized for numeric comparison.
- Confirmed this public report is overall-cohort only: it has no grade-by-grade or item-response rows. Keep these as year-specific overall comparisons, not grade ranks, placement, or skill levels. Evidence and exact links are in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`.
- `git diff --check` to be run. Preserve `raw_youtube.txt`; no push, deployment, or Drive sync.

### 2026-11-05 · 2008 AMC 10/12 item-statistics table located

- The MAA 2008 high-school results report table of contents locates all-official-student item-difficulty tables for AMC 12A/12B and AMC 10A/10B on printed pages 252–255. The accessible web text does not expose the table cells, so no response percentages were entered; those four manifest rows remain `not-found` pending a readable scan/page image.
- Evidence and source link recorded in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. Preserve `raw_youtube.txt`; no push, deployment, or Drive sync.
### 2026-11-05 · 2008 AMC 10/12 grade cohort cross-check

- Web search surfaced the 2008 MAA *High School Results & Awards Summary* and its published Table I/II. Cross-checked the previously staged 2008 grade-group rows against the four report-wide official-participant totals and means: AMC 10A 68,101 / 58.1; 10B 34,803 / 66.6; AMC 12A 78,560 / 65.6; 12B 41,609 / 68.9. Each grade-group count sum and count-weighted mean (using the published one-decimal grade means) reconciles to the report-wide values.
- The 2008 report's item-difficulty tables are confirmed at printed pp. 252–255, but searchable copies expose their titles/contents page rather than legible option-response rows. StudyLib's direct page presents a Cloudflare verification screen; do not work around it or transcribe guessed values. The four item-response coverage rows remain `not-found` pending a readable public copy/page image.
- Sources: [2008 MAA-authored report mirror](https://studylib.net/doc/8366398/2008-high-school-summary---american-mathematics-competitions); [2010 MAA-authored report mirror with 2008 four-year comparison tables](https://www.scribd.com/document/51428451/2010-HS-summary). Exact check is recorded in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`.
### 2026-11-05 · 2014 AMC 12B 원문 응답률 추가

- 공개 GEMT 2014 AMC10B/12B 보고서에서 AMC12B Global 전 문항 선택률을 가져와 `amc10-12-item-response-reference.js`와 문항 응답 커버리지 표에 추가했다. 25개 정답은 LIVE 답안표와 일치하고, 표본은 Global n=33,247로 한정했다. 대만 1,886명 표는 섞지 않았다. 복습 화면 데이터 스크립트의 캐시 버전도 올렸다.
- 기존 2014 AMC12B 학년별 집계의 Global 표(인쇄 p.13)와도 대조했다. Grade 11의 PDF 텍스트 표기 `17.303`은 학년별 합계 33,247명과 일치하는 17,303으로 유지했다. 원보고서 총 평균은 68.08이다.
- 응답률 표는 웹에서 읽은 PDF 텍스트에서 전사했으며 로컬 이미지/OCR 확인은 하지 않았다. README와 연구 기록에 이 한계, 출처, 응답 통계의 해석 범위를 적었다. 이어서 연도별 AMC 10/12 원자료의 빈 구간을 웹에서 찾아 수집한다.
- `raw_youtube.txt`는 사용자 소유 파일로 그대로 두고 미스테이지 상태를 유지한다. 로컬 변경만 한다. push·배포·Drive 동기화는 하지 않는다.
### 2026-11-05 · 2013 AMC 10B/12B 문항 응답률 추가

- GEMT 2013 보고서의 Global 응답표(AMC10B p.9, AMC12B p.18)를 기존 시험지 복습 진단에 연결했다. 두 회차 모두 25개 정답이 LIVE 답안표와 일치한다. 응시 집단은 10B 34,740명, 12B 30,249명이며 Taiwan 표는 섞지 않았다.
- 10B 학년표의 응시자 합계는 전체보다 2명 적어 원문 불일치를 그대로 보존했다. 응답률은 색인된 PDF 텍스트에서 전사했으며, 페이지 이미지 OCR은 못 했다. README와 출처 연구 파일에 표본·한계·출처를 적었다. 복습 데이터 스크립트의 캐시 버전을 올렸다.
- `raw_youtube.txt`는 변경하지 않고 미스테이지로 유지한다. push·배포·Drive 동기화는 하지 않는다.

### 2026-11-05 · 웹 검색: 2005 AMC 10/12 원자료 경로

- MAA 작성 56th Annual AMC 보고서의 목차에서 2005년 전체 참가자 응답표 위치를 확인했다: AMC12A/B pp.330/332, AMC10A/B pp.334/336; AIME qualifying-only 표는 pp.326–329. 2005 AMC12B의 공식 참가자 44,303명·평균 83.4점 및 1–10번 평균 정답 6.54개도 확인했다. 요약·학년 자료는 기존 파일에 있어 중복 추가하지 않았다.
- Doczz 본문은 통계 표 셀을 제공하지 않았지만, Internet Archive가 보존한 원본 MAA PDF를 회수해 2005 AMC 10A/B·12A/B 네 표(pp. 330, 332, 334, 336)를 읽었다. Apple Vision OCR 결과를 페이지 이미지와 대조하고 100개 정답 표식을 LIVE의 해당 연도·폼 정답 키와 전부 대조했다.
- 네 폼의 25문항 응답률을 `boarding-school-math/competition/historical-amc-grade/amc10-12-2005-item-response.csv`와 런타임 참조에 연결했다. Table I 분모는 10A 67,074명, 10B 34,070명, 12A 83,728명, 12B 44,303명이다. 원문 반올림 비율을 그대로 보존했고 별도 unreadable 비율이 없어 미상으로 둔다. 상세 출처와 확인 경로는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 갱신했다.

### 2026-11-05 · 2010 AMC 10B/12B 전체 응답률 추가

- MAA 작성 2010 결과집 Table IX(pp.195–196)의 전체 공식 응시자 선택지별 응답률을 검색 가능한 본문에서 전사해 `amc10-12-2010b-item-response.csv`와 기존 복습 진단 lookup에 연결했다. AMC10B/12B 각각 n=40,750이며, LIVE 정답표와 25개 키를 모두 대조했다. AIME 진출자 표와 혼동하지 않았다.
- 응답률 합계가 99.91%·99.92%·99.88%인 10B 8·17번과 12B 3번은 원문 값은 보존하되 비교 UI에서 제외했다. 자료는 3자 호스팅 MAA 보고서의 web-indexed text 전사이며 페이지 이미지 OCR은 아니다. 출력용 원시험지·답안·해설 링크는 기존 year/form catalog를 사용한다.
- 현재 HEAD에는 앞서 커밋한 2005 출처 조사 기록 `73459532e`가 있다. 사용자 파일 `raw_youtube.txt`는 수정/stage 금지. 이번 2010 데이터 변경은 아직 미커밋이며, 다음은 25행·키·합계·coverage 및 lookup 연결을 확인하고 커밋한다.
- 후속 검색에서 PDFCoffee의 공개 2010 보고서 미러를 추가 확인했다. 2010 AMC10B 25문항의 다섯 선택률·무응답률과 정답 별표가 staged CSV와 모두 일치한다. 출처 링크를 이 미러로 갱신했고 조회 스크립트 캐시 버전을 올렸다. Q8/Q17은 표본-share 합계 문제 때문에 계속 비교에서 제외한다.

### 2026-11-05 · 2011 AMC 10/12 B형 문항 응답표 검색

- 웹에서 MAA 2011 Grand Statistics 보존 PDF를 확인했다. 전체 참가 수·평균·기록 학년 평균/인원은 제공하지만, 회수 가능한 2쪽 보고서에는 25문항 선택지 응답률이 없다. 기존 2011A 응답표(Global n=70,919/74,665)는 99CEF 자료로 이미 연결돼 있고, B형 행은 coverage에서 `not-found`로 유지한다.
- 2012 MAA 교사용 안내서는 2011 결과 요약이 온라인에 있다고 안내한다. 동시대 연구 논문은 옛 MAA 통계 페이지를 인용하며 10B #13 및 12B #14 등 네 문항의 정답률/무응답률을 수록한다. 하지만 전체 선택지 분포·응답 인원·오답 선택지를 제공하지 않으므로 진단 표에 옮기지 않았다.
- 연구자 AMC archive는 2011–2022 디지털 결과를 모았다고 설명하지만, 페이지의 유일한 Full Text 링크는 1968년 파일을 연다. 다음은 전체 2011 Results Summary 또는 `11-HS-StateStats.shtml` 자산을 읽을 수 있는 공개 경로로 찾고, 모든 정답 표시와 분모를 LIVE 형식별 정답키·MAA Grand Statistics와 대조하는 일이다.
- 근거/검색 범위: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. 수치 데이터 변경 없음; `raw_youtube.txt` 보존; 로컬 문서만, push·배포·Drive 동기화 없음.
### 2026-11-05 · 웹 검색: 2012 AMC 10B 일부 문항 응답 분포 연결

- Illustrative Mathematics/OpenCurriculum의 AMC 적응 수업 자료에서 2012 AMC 10B #3, #5–8, #12–13, #16, #19–20의 문항별 A–E 선택·공란률을 회수했다. 페이지들은 해당 시험의 전체 응시자 n=35,086을 표시한다. 각 별표 정답을 LIVE 연도/폼 정답키와 대조했다.
- `amc10b-2012-global-item-response-partial.csv`와 응답 reference에 10문항을 추가하고 coverage에 `partial`/10을 기록했다. 일부 퍼센트는 정수 반올림이며 unreadable 응답률을 따로 보고하지 않아 미상으로 저장한다. 문항별 출처 URL을 원자료 표에 보존했다. 2012 AMC 10B 15문항 및 12B는 아직 미확인이다.
- 미검증: 점수 분포 또는 exact-grade Grade 7 비교는 이번 검색에서 추가로 발견되지 않았다. 전역 문항 응답 분포를 학생의 학년 등급·개념 결손으로 해석하지 않는다. 원본 인쇄·정답·풀이 링크는 기존 연도/폼 카탈로그 그대로다.
- 관련 문서: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`; source/data coverage 및 README 갱신. 다음은 2012 AMC 12B와 나머지 2012 10B 문항의 연례 보고서/결과 통계를 찾는다. No push, deployment, or Drive sync.
### 2026-11-05 · 연도별 AMC 응답표 웹 검색 후속

- 웹에서 2012 AMC 10B/12B 및 2016 AMC 8 자료를 다시 조사했다. 2012 AMC 10B는 이미 확보한 문항 외에 같은 35,086명 코호트 응답률의 재게시/검색 인덱스 결과만 확인됐고, 새 독립 문항·표본은 나오지 않았다. 2012 AMC 12B 전체 응시자 문항별 표도 찾지 못했다. 학년별 문항 응답은 페이지에서 제공되지 않으므로 전체 응답률을 7학년 진단처럼 해석하지 않는다.
- 2008 MAA 고교 결과집은 AMC 12A/B·AMC 10A/B 전체 응시자 응답표의 인쇄 페이지(252–255)를 특정하지만, 접근 가능한 미러에 읽을 수 있는 선택지 행이 없다. 수치를 추정하지 않고 해당 폼은 미확인으로 유지한다. 2016 AMC 8도 이번 검색에서 국가 문항 응답률/Grade 7 표는 추가로 회수하지 못했다.
- 상세 검색 경로와 제외 사유: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. 새 숫자 데이터는 추가하지 않았다. `raw_youtube.txt` 보존. 다음은 연도·폼별로 실제 읽을 수 있는 MAA 보고서 표/공개 이미지가 있는 경로를 더 찾고, 원본 시험·키·풀이 카탈로그와 통계 커버리지를 계속 분리해 메운다.


### 2026-11-05 · 2005 AMC 10/12 네 회차 응답 통계 회수

- 2005 AMC 10A/B 및 AMC 12A/B의 전체 100개 문항 응답 분포를 Internet Archive 보존 원본 MAA PDF에서 회수했다. Apple Vision OCR을 페이지 이미지와 대조했고 모든 정답 표식을 LIVE 키와 교차 확인했다.
- CSV, 런타임 참조, 연도별 coverage, 조사 노트, 데이터 README를 갱신했다. 원본 퍼센트 정밀도와 분모를 유지했고 학년별 성취도/백분위로 환산하지 않았다.
- 검수 완료: 4폼×25문항이 각 LIVE 정답표와 전부 일치하고, 런타임 조회 100개·코호트 분모·coverage 25/25·원문 반올림 편차(최대 0.05%p)·미제공 unreadable=null을 확인했다. 중복 말미 행으로 빠져 있던 2010B의 23/25·24/25 coverage를 해당 연도 폼 행에 합쳐 매니페스트도 런타임과 맞췄다. 로컬 변경만; `raw_youtube.txt` 미추적 파일은 보존한다.

### 2026-11-05 · 추가 검색: 2008/2006 AMC 10/12 문항 응답표

- 2008 MAA 고교 결과집의 검색 가능한 목차는 전체 응시자 응답표 위치(pp. 252–255)를 확인해 주지만, 표의 A–E/공란 수치는 노출하지 않는다. StudyLib 직접 회수는 HTTP 403으로 끝났으며 우회하지 않았다.
- Ian Calaway 공개 아카이브의 “Full Text Available Here”는 2008 책자가 아닌 1968 샘플로 연결된다. MAA 2010 보고서의 2008 값은 과거 점수·학년 요약이며, 같은 보고서의 문항응답 Table IX는 2010 시험이므로 섞지 않는다. 2006년으로 추정한 Internet Archive URL은 404, CDX 정확 URL 검색은 빈 결과였다.
- 2006/2008 통계값은 추가하지 않았고 coverage는 `not-found` 유지. 다음에는 실제 페이지 스캔을 공개하는 다른 저장소/문서 ID를 찾은 후 정답 키와 분모를 확인한다. 상세 근거는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 추가했다.

### 2026-11-05 · AMC 10/12 연도별 원본 링크 검증

- LIVE by Po-Shen Loh의 AMC 10/12 2000–2025 연도·폼 104개에 대해 인쇄 PDF·정답·해설 총 312개 주소를 확인했고 모두 HTTP 200이었다. 2000–2001 단일 폼과 2021 A–D 폼 예외를 포함한다. 2006 AMC 10A 해설 페이지에는 MAA의 공식 이용 허가 문구와 문제지·답안·해설 링크가 있다.
- 이 연도/폼 선택과 원본 외부 링크는 기존 문제은행에 이미 연결돼 있다. 원문·해설을 복사하지 않고 LIVE의 허가된 링크와 연동한다. 2008 MAA 연례보고서 웹 텍스트로 2006 AMC 10/12 학년별 기록 평균 표도 기존 CSV의 2006행과 대조 확인했다. 코호트 평균은 당시 기록 학년 집계이며 현재 규준·백분위가 아니다.
- 2006/2008 전체 응시자 문항별 A–E/공란 응답표 수치는 여전히 회수되지 않아 coverage `not-found` 유지. 다음 검색은 이 표의 실제 스캔을 찾는 데 집중한다. 검색 근거와 경계는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`.

### 2026-11-05 · 웹 검색으로 2016/2017 응답표 커버리지 재확인

- 99CEF 2016 AMC 10A/12A 보고서의 색인 텍스트에서 Global 문항응답표(pp. 11, 22)를 확인했다. 10A n=65,999와 12A n=55,279, 각 25문항은 기존 런타임 및 coverage에 이미 들어 있고 LIVE 연도·폼 정답표와 대조 기록도 있다. 직접 PDF 요청은 현재 404이므로 중복 전사 없이 기존 등록분을 유지한다. 이 보고서는 2016 B폼 표의 근거가 아니다.
- 2017 AMC 10/12 A/B의 인쇄 시험·정답 검색 결과는 기존 연도/폼 카탈로그 링크와 중복이고, 전국 전체 응답표는 회수하지 못했다. 별도 487명 연구 표본은 2007–2011 기간 자료라 2017 연도별 규준으로 쓰지 않는다. 2008 MAA 보고서 검색 텍스트도 pp. 252–255 표 위치만 보여주며 응답 셀은 여전히 읽히지 않는다. 미회수 응답표에 수치는 추가하지 않았다.
- 상세 출처와 검색 한계는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 “2026-11-05 web search: 2016 response tables and 2017 gaps”. 이어서 다른 연도·폼의 원본 응답표를 검색한다. `raw_youtube.txt` 보존, push·배포·Drive 동기화 없음.

### 2026-11-05 · 2016 AMC 10B 인쇄 정답표 오기 보정

- 웹 대조에서 LIVE의 2016 AMC 10B 인쇄용 정답 PDF는 18번을 B로 표시하지만, LIVE 공개 정답 페이지·전문 풀이와 MAA 저작 2016 AMC 10B 해설 미러는 E로 표시하는 충돌을 확인했다. 문제의 양의 연속 정수 표현도 7개라 E가 맞다. GFIELD 자동 채점 참조는 이미 E였다.
- 문제 복습 화면에서 2016 AMC 10B를 선택하면 인쇄용 PDF의 18번 오기를 알리는 안내를 보이게 했고 스크립트 캐시 버전을 갱신했다. 브라우저에서 A형 화면에서 B형으로 바꿀 때 안내가 갱신되지 않는 점을 찾아 `formSelect.onchange`에도 안내 갱신을 연결했다. 수정 후 새로고침한 화면 검수는 남았다.
- 2016 AMC 10B/12B 공개 지역 결과 n=27/7은 전국 규준·문항응답 자료로 섞지 않았다. 연도 검색에서도 2008/2017 전국 문항응답 비율은 확보하지 못했다. 2010 AMC 10/12 응답표와 2008 AMC 12 평균/컷오프는 이미 기존 자료에 들어 있어 중복 추가하지 않았다. 근거와 직접 링크는 연구 노트의 “2016 AMC 10B key erratum and cohort boundary”, “annual summary search”. `raw_youtube.txt` 보존, push·배포·Drive 동기화 없음.

### 2026-11-05 · 2007 AMC 10/12 원 보고서 원문 대조

- Internet Archive에서 MAA 58th Annual High School Results and Awards 보고서 PDF를 회수했다. Apple Vision OCR과 인쇄 p.257 Table VII 페이지 이미지로 2007 AMC 10/12 A/B의 학년별 평균·인원수를 재확인했고, 기존 네 폼 CSV와 런타임 출처를 원 보고서로 바꿨다.
- 원문 대조 수정: AMC 10A ≤8/unknown 인원 3,659/8,207로 정정; AMC 10B 11학년 n=2, 평균 39.8 행 추가 및 grade coverage 업데이트; AMC 12B 9학년 평균을 인쇄값 76.9로 정리. 네 폼 학년 집단 n 합계가 공식 인원과 맞고 가중 평균이 폼 평균(67.9, 61.5, 66.8, 73.1)에 반올림 일치함을 확인했다.
- 보고서 인쇄 pp.262–265에 네 폼 전체 응시자 문항응답표가 있어 원문을 회수했다. 100개 문항 비율 전사와 LIVE 키 교차검증은 다음 단계이며 아직 runtime/csv에 넣지 않았고 response coverage는 계속 0/25다. 근거: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 2007 section.
- `git diff --check` 통과, CSV/런타임 JSON의 2007 표본수·평균·원문 출처를 대조했다. `raw_youtube.txt`는 사용자 미추적 파일로 보존. 로컬 변경만, push·배포·Drive 동기화 없음.


### 2026-11-05 · 2007 AMC 10/12 문항별 응답분포 추가

- MAA의 58th annual report Table IX(pp.262–265)에서 AMC 10A/B·12A/B 네 폼의 문항별 A–E 선택률과 공란률을 연도·폼별로 전사했다: `boarding-school-math/competition/historical-amc-grade/amc10-12-2007-item-response.csv` (100행). Runtime reference와 paper coverage manifest를 연결해 네 폼 모두 25/25로 표시한다.
- 100개 별표 정답을 LIVE 해당 연도·폼 answer key와 대조했다. A–E 및 공란 비율은 원문 그대로 보존했으며 합계는 인쇄 반올림에 따라 99.93–100.07%다. 보고서에 별도 unreadable 비율은 없어 빈 값으로 둔다. 공식 응시자 cohort n: AMC12A 93,179; AMC12B 33,489; AMC10A 73,769; AMC10B 24,008. 이 응답률은 폼 전체의 과거 선택 경향이지 학년별 규준이나 단독 개인 진단 판정이 아니다.
- README와 출처 연구 기록을 갱신했다. `raw_youtube.txt`는 손대지 않는다. 다음 연도는 MAA 연례 원문을 계속 검색해 year/form coverage에 추가하고, 원문 응시분포와 답안 키가 일치할 때만 진단 자료로 연결한다.


### 2026-11-05 · 2008 AMC 10/12 문항별 응답분포 추가

- MAA 59th annual report의 Table IX(pp.252–255)에서 2008 AMC 10A/B·AMC 12A/B 전 문항 선택률과 공란률을 전사해 `amc10-12-2008-item-response.csv`에 저장했다. 100개 별표 정답을 LIVE 키와 대조했고 runtime 및 year/form coverage를 네 폼 각각 25/25로 갱신했다.
- MAA 공식 응시자 수와 맞춘 분모: AMC10A 68,101; AMC10B 34,803; AMC12A 78,560; AMC12B 41,609. 인쇄 비율은 그대로 유지하고 별도 미판독률은 보고서에 없어 비웠다. 이 자료는 폼 전체의 역사적 응답 경향이며 학년별 규준은 아니다.
- manifest의 2007·2008 네 폼이 각각 중복 없이 한 행씩 있고 연도순으로 들어가는지, runtime/CSV의 2008 100행과 문항 순서를 확인한다. 기존 `raw_youtube.txt`는 그대로 둔다. 다음은 MAA 연례보고서에서 2009 이후 연도를 이어 찾는다.


### 2026-11-05 · 2009 AMC 10/12 item-response source search

- MAA annual-summary search confirms the 2010 report contains 2009 AMC 10/12 grade/score summary rows, but its Table IX item-response distributions are for 2010. Found 2009B response tables embedded in school-result reports for Temasek and Barker College; their local cohorts are not interchangeable with the national official-student cohort. Did not import them or label them national. Research note has sources and search boundary.
- Next: search for a 2009 form-level all-official response table or a well-documented regional report whose population can be labeled honestly; keep AMC original exam, answer, solution, and item-diagnostic sources attached by year/form.

### 2026-11-05 · 2009 AMC 10/12 web-source follow-up

- Web search found multiple 2009 AMC 10/12 B school-result PDFs on Math Oasis. The Temasek AMC 10B table is n=89 (grades 9–10); other opened school reports show n=16 or n=1. These are local school cohorts, not national annual distributions, so no rates were copied into the diagnostic reference.
- The 2010 MAA annual summary search result again exposed the already-staged recorded-grade means for 2008–2009. No new national table was recovered. The 2009 form-level item-response coverage stays `not-found`; evidence and source links are recorded in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`.
- Next: continue year/form web search for national published response tables and usable primary scans. Keep school/venue samples separate from national results. Preserve `raw_youtube.txt`; no external sync or publishing.
# Progress update · 2026-11-05

### 2026-11-08 · 2019 AMC 12A overall score report recovered

- The 2020 TestDaily article links a distinct 2019 AMC 12A `Contest Score Report` image. Apple Vision OCR and visual inspection verified the printed score boundaries, mean 49.22, SD 20.80, 34,476 students, 1,872 schools, high score, and perfect-score count. Added the whole-cohort fields to the AMC score lookup and a source row to `amc12a-2019-maa-score-distribution.csv`; this is not grade-level evidence and the image does not state geographic scope.
- Static CSV/runtime/source cross-check passed for all report fields; `git diff --check` passed. The paper-review display and script cache version were updated to surface the report's perfect-score count and data-as-of date when present. No browser QA or broader tests were run. Preserve untracked `raw_youtube.txt`; no push, publishing, or Drive sync.

### 2026-11-08 · 2021 Spring AMC participant totals from web research

- Web-opened the TestDaily 2021 Fall MAA-statistics analysis and verified Spring totals in its contest-count sections: AMC 10A/B 24,817/19,179 and AMC 12A/B 16,887/13,677. Added them to the corresponding 2021A/2021B whole-cohort score-reference rows, with a linked corroborating source and a note that geographic scope is unspecified.
- These totals are not grade samples. They add cohort-size context only; 2021 Spring exact-grade charts and item-response tables remain unrecovered. 2020 B exact-grade charts also remain an open search target. Fall 2021 C/D grade and item-response data stay separate.
- Validation: focused source-row assertions passed for all four counts and their TestDaily link; CSV coverage assertions confirmed Spring A/B remain `no-grade-table-recovered` while Fall C/D remain staged; `git diff --check` passed. Follow-up web queries for 2021 Spring grade reports and 2020 B grade charts returned no qualifying source. Preserve untracked `raw_youtube.txt`; only commit relevant tracked files. No push, publishing, or Drive sync.
- A second focused search for 2020 AMC10B/12B grade-percentile and item-response charts returned original-paper/answer/solution pages, score summaries, and the already-recovered 2020 A grade charts, but no complete B-form cohort tables. The research note now records this search boundary; 2020 B grade and item-response coverage remains open.

- Recovered the 57th MAA annual report from the Internet Archive and cross-checked every 2006 AMC 10/12 grade-group count and mean (22 records across 10A/B and 12A/B) against original Tables I–II. Counts sum to each published U.S. National Statistics total, and weighted means reconcile to the printed overall mean. Updated the data and coverage source links to the MAA report.
- Web search reconfirmed the 2004 AMC 8 item response table in a MAA-attributed Scribd scan. The LIVE key matches all 25 starred answers. Its Q1 rates sum to 99.74%, so that item remains excluded from runtime comparisons; the remaining eligible items are year-matched cohort context. MAA's 56th Annual report independently confirms the 154,590 cohort and recorded-grade averages, but does not include the item-choice table. The question-level source stays labeled as a secondary scan.
- Search notes and provenance distinctions are recorded in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md` and the historical AMC README.
- Validation performed: direct row/count/weighted-mean checks and `git diff --check`. No tests or browser review were run in this pass. No external sync or publishing was performed.
- Next: continue web search for primary national response tables in missing AMC years/forms (especially 2002–2004 AMC 10/12 and 2009), keep local/school cohorts separate, and add exact source/reconciliation notes before importing any found values.

### 2026-11-05 · 2004 AMC 10/12 response data from web archive

- Recovered the MAA-authored 56th annual report from Internet Archive. Added all 25 U.S. official-student response rows for AMC 12A (n=103,237, published mean 73.9) and AMC 10A (n=81,122, mean 69.1); OCR/page-image checks, LIVE key matches, response row sums, and implied means were reconciled.
- Found but rejected nearby bad source tables: AMC 10B's option shares total about 10% per row and fail the annual mean cross-check; a report table titled “2003 AMC 12B” has answer-key conflicts. Both are recorded as source-found-rejected in coverage. 2009 local school PDFs are not national cohorts; do not import them as whole-contest diagnostics.
- Search/evidence details in `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. Static data validation and local commit remain. Preserve untracked user file `raw_youtube.txt`; no push, deployment, or Drive sync. Continue year-by-year web search, especially early 2000s and 2009.
- New search lead: MAA's published AMC 10 Volume VIII and AMC 12 Volume IX cover 2000–2007 and include submitted-answer frequency tables (MAA review/catalog confirms this). These are copyrighted works; no third-party book scan was used. Obtain an authorized copy or continue seeking equivalent public annual-report tables before transcribing those years.
- Follow-up source audit: Table XI-B's “2003 AMC 12B” title and its response rates do not produce usable data: only 5/25 marked keys match LIVE, and applying LIVE's actual key produces 48.91 versus MAA Table I's 76.6 mean. The rejected-source note and manifest now record this stronger contradiction; no rates were imported.

### 2026-11-05 · 2002 AMC 12A 인쇄 정답 오류 채점 반영

- MAA/AMS *Contest Problem Book VIII* 웹 원문 후기가 2002 AMC 12A에서 오답 선택지 `N < 1`이 `N > 1`로 인쇄되어 정답이 둘이 됐다고 명시한다. LIVE 키와 MAA/AMS 풀이의 canonical answer는 D지만, 인쇄본에서 A도 참이므로 답안 입력 A/D 모두 정답 처리.
- 연도·폼·문항 범위의 정오표 CSV를 추가하고 생성기에서 canonical 키 D와 추가 인정 답 A를 따로 저장하도록 했다. 종이 시험 리뷰의 자동채점 및 문항 상세가 A/D 인정과 인쇄 오류 표시를 따른다. 과거 점수 규준/응답률 자료는 수정하지 않았다.
- 생성기를 실행해 6,500개 답안/266개 폼의 브라우저 참조를 재생성했다. `git diff --check` 통과. 테스트는 요청되지 않아 실행하지 않았다. `raw_youtube.txt` 보존; 변경은 로컬만이며 push·배포·Drive 동기화 없음.
- 근거: https://www.ams.org/books/prb/019/prb019-endmatter.pdf 및 https://live.poshenloh.com/past-contests/amc12/2002A. 다음: MAA 원 연례보고서의 2009 이후 문항별 응답분포와 2002–2004 누락 폼을 연도·폼 단위로 계속 검색.


### 2026-11-05 · 웹 검색으로 2002 AMC 12A/B 응답표 회수

- MAA 발행 *Contest Problem Book IX*에서 2002 AMC 12A/B의 25문항 선택지 응답률을 웹 검색으로 찾아 CSV, lookup, coverage manifest에 추가했다. 책 인쇄면 77/85; 읽을 수 있는 PDF는 제3자 호스트라 출처 상태에 그대로 표시한다. 원표에는 분모와 지역 범위가 없어 UI에서도 응답자 수 미공개로 표기한다.
- 50행 모두 비율 합계가 반올림 오차 내 100%이고, LIVE 답안키 50개와 대조했다. 2002 채점 방식으로 분포에서 얻은 평균은 12A 72.6742, 12B 80.8003으로 MAA 보고 평균 72.7/80.8에 일치한다. 12A 14번은 문항 오탈자 정오표에 따라 A/D 둘 다 정답률에 포함하되 공식 canonical key D는 유지한다. 분모 미공개 자료에서도 review 화면이 오류 없이 표시되도록 전체 응답자 수 표시를 조건화했다.
- 관련 README·연구 노트를 갱신했다. 코드 테스트는 실행하지 않았고 `git diff --check`와 수동 집계/답안대조만 남았다. `raw_youtube.txt`는 보존, 로컬 변경만 유지한다. 다음 작업: 2003–2007 AMC12 A/B를 같은 권의 표와 교차검증해 연도별로 연결하고 AMC10 Volume VIII 및 2009 누락 폼을 웹에서 계속 찾는다.
- 자료: [MAA book announcement](https://old.maa.org/sites/default/files/pdf/pubs/apr08web.pdf), [third-party searchable Volume IX](https://www.toomates.net/biblioteca2/contestproblembooks/TheContestProblemBook9.pdf), LIVE 2002 [12A](https://live.poshenloh.com/past-contests/amc12/2002A/answers) / [12B](https://live.poshenloh.com/past-contests/amc12/2002B/answers).

### 2026-11-05 · 2003 AMC 12A/B 응답표 연도별 자료 추가

- 같은 MAA 발행 *Contest Problem Book IX*에서 2003 AMC 12A/B 문제별 선택률 표를 확인해 `amc10-12-2002-2003-item-response.csv`로 연도 구분 저장했다 (인쇄 pp.94,105). 제3자 호스트 검색 가능한 사본이라는 출처 범위와 분모·지역 비공개를 기록했다.
- 50개 비율 합계와 LIVE 정답키를 확인했다. 분포에서 계산한 점수평균은 12A 77.786, 12B 76.535이며 기록 학년별 MAA 평균 가중값 77.762/76.599와 0.07점 이내로 맞는다. 2004 연례보고서의 잘못된 2003B 표는 계속 거부 상태이고, 이번 건은 독립된 책의 표다.
- 기존 README·출처 연구 노트·coverage manifest를 갱신했다. 다음은 Volume IX의 2004–2007 AMC12와 Volume VIII의 AMC10을 연도별로 확인한다. 이 패스는 코드 테스트 없이 원문 전사, 키/합계/평균 대조 및 `git diff --check`만 수행한다. `raw_youtube.txt` 미수정, 외부 동기화·게시 없음.


### 2026-11-05 · 2004 AMC 12B 응답분포 복구

- MAA *Contest Problem Book IX* 인쇄 p.125의 올바르게 제목 붙은 2004 AMC 12B 표를 찾아 25문항 원응답률을 별도 `amc12b-2004-bookIX-item-response.csv`와 런타임에 저장했다. 앞서 2004 연례보고서에서 거부한 잘못된 “2003 AMC 12B” 표와 다른 자료다. 이전 표는 계속 rejected; 이번 표는 LIVE 키 25개가 맞는다.
- 응답률 합계는 100% 이내 반올림 오차, 분포에서 나온 평균 84.451과 MAA 기록 학년평균 가중값 84.495는 0.05점 차이다. 책에 응답자 수/지역 범위가 없어 미공개 처리했다. Coverage 2004 12B를 25/25 complete로 갱신하고 provenance/주의 문구를 보강했다.
- 다음은 같은 책의 2005–2007 AMC12 A/B 원표를 웹에서 회수한다. `git diff --check`만 실행했으며 테스트 스위트 미실행. `raw_youtube.txt`는 보존한다.

### 2026-11-05 · 2005 AMC 12A/B 응답분포 추가

- MAA *Contest Problem Book IX* p.134/144에서 2005 AMC 12A/B 문항별 응답률 50행을 찾아 `amc12-bookIX-item-response-2002-2007.csv`, lookup, coverage manifest에 추가했다. 표본 분모와 지리 범위는 미공개다. 정답키 50개가 LIVE와 일치하고 비율합은 반올림 범위에서 100%다.
- 문항률 점수 평균 78.800/83.390, MAA 기록 학년별 가중 평균 78.720/83.382로 거의 일치한다. 이 대조는 신뢰도 보조 확인이며 동일 표본이라는 뜻은 아니다.
- README/연구 기록 추가. 2006–2008은 더 나은 MAA 연례보고서 원자료가 있어 book 중복은 추가하지 않는다. 계속 2002–2009의 남은 AMC10/12 폼을 검색한다. 테스트 미실행, `git diff --check` 예정, `raw_youtube.txt` 보존.

### 2026-11-05 · 2009 AMC 원문 통계 및 2001–2002 AMC 8 응답표 재검색

- MAA 작성 2010 AMC 10/12 Results Summary에서 2009 A/B의 전체 평균과 기록 학년 통계는 확인되지만, 문항별 응답표는 2010 폼만 싣는다. 2009 AMC10/12 문항응답 coverage는 `not-found`로 유지하고 학년 평균 데이터만 기존 회차 자료로 쓴다. 2009 학교별 성적 문서는 전국 집단과 섞지 않는다.
- 2001–2002 AMC 8 검색에서도 원본·정답·풀이만 확인했고 국가 문항 응답률 표는 새로 찾지 못했다. 세부 출처·범위는 `AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md` 마지막 절에 기록.
- 다음: 문항 응답 coverage manifest에서 남은 미회수 연도·폼을 연도순으로 조사한다. 실제 응답표를 찾으면 원문 회차, 키, 퍼센트 합계, 가능한 경우 기대 평균을 모두 대조한 뒤 런타임에 추가한다. `raw_youtube.txt` 보존; push·배포·Drive 동기화 없음.

### 2026-11-05 · 2021 AMC 10/12 문항응답 분포 재검색

- 2021 AMC 10/12 A/B에 대해 전국 A–E/공란 응답표를 검색했다. 공개 답·풀이와 전체 점수/AIME 기준 링크는 확인됐지만 보기별 참가자 응답률은 회수하지 못했다. 해설 문구나 총점 분포를 문항 오답률로 취급하지 않는다.
- 네 2021 폼은 원본 시험지 학습 링크가 완비된 상태이고, 문항별 비교는 data coverage상 미회수다. 자세한 검색 범위와 링크는 `AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 2021 절.
- 다음은 coverage manifest의 미회수 폼을 연도순 조사한다. 실제 표 발견 시 원문·정답·비율합·기대평균을 검증한 뒤 추가. `raw_youtube.txt` 보존, push·배포·Drive 동기화 없음.

### 2026-11-08 · AMC 연도/회차 통계 연결 오류 수정 및 웹 재검색

- 2021 Fall MAA grade-score percentile 표가 LIVE canonical 2021 C/D(가을 공개 A/B)만을 대상으로 함을 TestDaily 원문과 LIVE 연도별 페이지로 재확인했다. Coverage manifest에서 AMC 10/12의 봄 A/B를 `no-grade-table-recovered`로 고쳤고, 가을 C/D 표는 유지했다. 런타임 percentile rows와 item-response manifest는 이미 canonical C/D로 정확히 연결되어 있었다.
- 2021 가을 보고서는 봄 회차의 전체 응시자 수/일부 평균을 함께 언급하지만 학년별 점수표는 아니다. 별도 웹 검색 결과, 2020 B형은 AIME/전체 점수선 및 Bard 소규모 학교 표본만 재확인했고 국가 단위 학년별 차트는 찾지 못해 미회수 상태를 유지했다. 검색·범위는 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다.
- 검증: `git diff --check`; 2021 AMC 10/12 A/B coverage에 grade percentile 출처가 없고 C/D만 TestDaily 출처를 갖는지 CSV assertion 통과. 테스트 스위트와 브라우저 검수는 이번 변경에서 실행하지 않았다. `raw_youtube.txt`는 그대로 두고, 다음 단계는 미회수된 2021 봄 학년별 자료 및 2020 B 전국표를 계속 찾은 뒤 다른 해의 회차별 응답/학년 자료를 연도순 조사하는 것이다.
### 2026-11-08 · AMC 2020 A/B score reports transcribed; annual paper routes rechecked

- Web search rechecked the existing 266-row AMC 8/10/12/AIME source catalog. Each listed year/form has separate routes for printable paper, answer key, and solutions. LIVE states MAA permission for its archive; GFIELD links rather than copying complete papers.
- Transcribed all four 2020 AMC 10A/10B/12A/12B MAA score report charts reproduced by TestDaily and Sohu using Apple Vision OCR and visual review. Data are in `amc10-12-2020-maa-score-distribution.csv` and the runtime reference.
- The 10A/10B charts print 103.5/102 beneath `Top 2.5%`; 12A/12B print 87/87 beneath `Top 5%`. Cutoff sources identify these as AIME cutoffs, distinct from actual Top 5% distinctions 105/103.5/100.5/97.5. Runtime excludes the four cutoffs from percentile comparison while CSV audit columns retain the printed fields. Reports do not state geography and are not grade norms.
- Static validation confirms both CSV rows/fields, the 266-row source catalog's printable/key/solution routes, runtime values, and cache versions; `git diff --check` passes. Browser QA remains unverified; no push, deploy, or Drive sync. Keep `raw_youtube.txt` unstaged.
### 2026-11-08 · 웹 검색: 2017 AMC 전체 응시자 수 추가

- Think Academy/Think Matrix 공개 역사표에서 2017 AMC 10A/B·12A/B 전체 참가자 수 53,169 / 25,919 / 44,915 / 23,439명을 확인해 점수 참조 런타임에 반영했다. AMC 10 평균 및 DHR은 MT100 연도표와 교차 확인했다. 해당 표의 지리적 범위는 따로 설명되지 않아 지역 미상 전체 회차 참고로 표기한다.
- 2017 AMC 12A 평균은 기존 공개 표 56.99 대 60.32 충돌이 있어 계속 숨긴다. 참가자 수는 평균 충돌을 해소하지 않으며, 학년별·문항별 데이터로 전용하지 않았다. 상세 출처/제한은 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`.
- `git diff --check`와 네 연도·폼 참조 값 대조만 수행. 사용자 미추적 `raw_youtube.txt` 보존. 로컬 변경만, push·배포·Drive 동기화 없음.

### 2026-11-08 · 웹 검색: 2025 AMC 8 학교별 문항 결과

- Strath Haven Middle School의 2025 MAA Grade Report 공개 재게시본을 웹에서 확인했다. 전체 학교 코호트 n=46, 평균 12.37/25, 문항별 정답 인원 25개를 CSV로 따로 저장했다. 원문 LIVE 정답키 25개와 대조했고 표시된 정답 인원 평균은 12.37로 보고서 평균과 맞는다.
- 데이터: `boarding-school-math/competition/historical-amc-grade/amc8-2025-strath-haven-school-item-correct.csv`. README와 검색 기록에 출처/제한 추가. 이는 단일 학교, 학년 미분리, 선택지별 오답 분포 미제공 자료라 전국 규준·학년 비교·개별 오개념 판정으로 사용하면 안 된다. AMC 연도별 인쇄 시험·정답·해설은 기존 266행 연도/폼 카탈로그의 LIVE 허가 링크에 정리돼 있다.
- MAA overall 2025 점수 참조는 이미 79,524명/평균 11.74로 들어 있다. Scribd 재게시 요약의 79,511명은 불일치라 대체하지 않았다. 다음: 구 MAA score-report의 학교별/학년별 데이터가 공개 검색 가능한 경우에만 같은 코호트 경계를 유지해 누적하고, AMC10/12 원본의 연도·폼별 회차 카탈로그와 overall/grade/item coverage를 별도로 보강한다.

### 2026-11-08 · 2026 AMC 10A·12A 화면 연결

- 공개 웹 자료를 연도별 시험 선택기와 인쇄/정답/풀이 액션에 연결했다. MAA 일정의 11월 5일 A형, 11월 13일 예정 B형을 반영해 2026은 현재 A만 노출한다. 10A·12A 자료 페이지, 문제 PDF, 키 이미지가 모두 HTTP 200이다.
- 공개 키 이미지를 Apple Vision OCR 후 시각 대조해 각각 25개 답안을 등록했다. JavaScriptCore 확인에서 시험 선택, 출처 표시, 자동 채점 키 길이, PDF·풀이 링크를 확인했다. Third-party 자료임을 분명히 적고 LIVE 공식 아카이브로 잘못 부르지 않는다. 2026 개별 문항 LIVE 경로는 없으므로 통합 풀이 자료를 연다.
- 추가 확인 중 `archiveRoute`와 `problemRoute`의 2026 분기에서 `selectedYear`가 선언되지 않은 참조 오류를 발견해 수정했다. 웹 화면용 답안 안내도 출처가 바뀌어도 맞도록 “해당 회차 공개 답안 키”로 고쳤다. `git diff --check` 통과. 실제 브라우저·프린트 미리보기 검수는 미실행.
- 변경 경로: `boarding-school-math/competition/amc-original-paper-library.js`, `amc-original-answer-key-reference.js`, `competition-paper-review.js/.html`, `docs/AMC_YEARLY_SOURCE_CATALOG.md`, `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. 사용자 자료 `raw_youtube.txt`는 그대로 둔다. 다음: 2026B가 공개되면 등록 후 연결, 그리고 2026A 학년별/전국 진단 비교 자료가 공개되는지 연도별로 조사한다.

### 2026-11-08 · 2026 AMC A형 문항 개념 crosswalk

- Random Math Wiki 공개 2026 AMC 10A/12A 문제·풀이 색인을 참고해 GFIELD 편집자 작성 개념 태그 50개를 연결했다. 문항 문장·선지·풀이 과정은 저장하지 않는다. 문제 리뷰 결과에는 third-party source label과 교사 검토 필요 표시가 뜬다.
- 기존 AMC 10 창작 후속 연습은행에서 exact `sourceConcepts` 태그가 확인되는 문항은 10A 24/25, 12A 22/25다. 네 문항은 선택된 수학 영역의 일반 연습으로 이어진다. 이 비율은 연습 태그의 분류 연결 상태이며 진단 타당도/실력 등급이 아니다.
- 파일: `competition/amc-original-item-concept-reference.js`, `competition-paper-review.js/.html`, `boarding-school-math/README.md`, `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`. JavaScriptCore에서 10A/12A 각각 25문항 모두 reference lookup, source URL, domain, label 연결을 확인했다. 정적 점검에서 exact authored-tag match는 24/25와 22/25이며, 미래 B 폼은 계속 빠져 있고 2025 참조도 그대로다. `git diff --check` 통과. 브라우저·인쇄 미리보기는 별도 미검수. 사용자 자료는 보존한다.
- 이어서 연도/폼 선택기에서 불러오는 268회 전부(6,550문항)의 문항 개념, 공개 답안 키, 문제 형식별 문항 수를 JavaScriptCore에서 전수 대조했다. 누락 0건. 이는 메타데이터 연결 완전성을 뜻할 뿐 진단 분류의 타당성을 뜻하지 않는다. `docs/AMC_YEARLY_SOURCE_CATALOG.md`와 출처 조사 기록에 남겼다.

### 2026-11-08 · 웹 검색: 2021 Spring AMC 10/12 학년별 결과 재조사

- 2021 봄 10A/10B/12A/12B의 MAA 연례 보고서·성적표 검색어, MAA `generalreports.aspx`, 공개 역사 통계를 다시 조사했다. 검색으로 회수한 Think Academy·Hanlin 자료는 회차 전체 평균 및 컷/수상 기준이며, 정확한 학년별 표본 수·평균·백분위가 아니다. MAA 보존 메뉴의 해당 봄 A/B 항목은 본문 보고서가 저장되지 않았다.
- Grade percentile 차트는 2021 가을(C/D)로 명시되어 있어 봄(A/B)에 전용하지 않았다. 네 봄 회차의 `no-grade-table-recovered` 상태를 유지하고 근거/검색 범위를 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 남겼다.
- 회차별 문제지·정답·풀이 연결은 학년 자료 공백과 별도로 유지된다. 다음 우선순위는 공개된 원보고서/통계의 추가 회수이며, 지역·학교 표본을 전국 또는 학년 규준으로 합치지 않는다. 사용자 원자료 `raw_youtube.txt`는 보존한다.


### 2026-11-08 · 웹 검색: 2026 AMC 10A·12A 원본 학습자료 링크 추가

- MAA 일정에서 AMC 10A/12A 시행일(2026-11-05), 10B/12B 예정일(2026-11-13)을 확인했다. 11월 6일 게시된 Think Academy의 2026 AMC 10A/12A 페이지와 PDF를 열어 각 문제지가 25문항임을 확인했다. 각 페이지는 문제 PDF와 정답 키 이미지, 풀이 PDF를 연결한다. 12A 풀이 자료는 Q1–15와 Q16–25 두 PDF로 나뉜다.
- 연도별 카탈로그에 2026 AMC 10A와 AMC 12A 두 행을 추가했다. 아직 MAA/LIVE 공식 과거 시험 아카이브에 올라온 자료로 확인하지 못했으므로 제3자 재게시로 출처를 명시하고 공식 페이지가 생기면 바꿀 후속 항목으로 기록했다. 전체 PDF/문항 텍스트는 저장소에 복사하지 않았다.
- README·연도별 카탈로그 문서·검색 기록을 갱신했다. 남은 작업은 11월 13일 B회차 시행 뒤 원본·정답·풀이를 찾아 10B/12B 추가, 그리고 2026 회차의 공개 MAA 점수·학년·문항 응답 자료를 모집단을 구분해 보강하는 일이다. 원본 링크와 연도별 이력은 `boarding-school-math/competition/amc-original-source-catalog.csv`, `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 있다.
- 268행 카탈로그 CSV 파싱 및 중복 회차 검사를 통과했다. 일곱 PDF/키 URL 모두 HTTP 200이며 CRLF CSV를 고려한 `git -c core.whitespace=cr-at-eol diff --check`가 통과했다. `raw_youtube.txt`는 보존하고 이번 커밋에서 제외한다.

### 2026-11-08 · 웹 검색: AMC 8 최신 학년별 비교 출처 확인

- 2023–2026 MAA AMC 8 whole-cohort score report 경로를 확인했다. 연도별 전체 분포·참가자 수는 런타임 데이터에 이미 있지만, 공개 재조회에서 학년별 전국 평균·백분위 표는 회수하지 못했다. 학년별 비교 공백은 `no-grade-table-recovered`로 유지한다.
- 2026 SMO Malaysia 수상자 목록은 이름·학년·점수가 공개된 선택형 명단이라 전체 응시자 규준으로 쓸 수 없다. 2025 Strath Haven 자료는 단일 학교 n=46의 문항별 정답수이며 grade split·오답 선택지 분포가 없다. 두 모집단을 전국/학년 자료와 혼합하지 않는다.
- 출처 및 범위 판단을 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 기록했다. 다음 작업은 AMC 8/10/12/AIME 원본 카탈로그와 별개로 item-response coverage 미회수 연도를 순서대로 검색하고, 온전한 연도·시험형 전체 표를 발견한 경우만 대조·등록하는 것이다. `raw_youtube.txt`는 건드리지 않고 push·배포·Drive 동기화는 하지 않는다.

### 2026-11-08 · 2010 MAA High School Summary 채점·진단 대조

- MAA 2010 AMC 10/12 High School Summary의 Table I/II 점수·학년 평균, Table IX 전체 공식 응시자 응답, Table XI AIME 진출자 응답의 범위를 구분했다. Table XI는 고득점 선택 표본이며 전체 또는 학년 규준이 아니다. 2010 응시에서 정답 6점, 공란 1.5점, 오답 0점 배점과 연도별 정답키를 적용한다. 사용자 답을 채점한 점수, MAA 전체 평균·기록 학년 평균, 당시 AIME 기준점은 서로 다른 정보로 보여준다. 개념 태그는 MAA 응답표가 아니라 LIVE 문항 crosswalk에서 온다.
- Table XI 네 폼을 보기에 따라 집단 선택기로 연결했다. 보기 분포에는 표본 수와 출처 범위를 보이고, 개인 개념 원인이나 AIME 진출 가능성 판단에 사용하지 않는다고 명시한다. 점수 요약/문항 구간, 문항 영역, 표시한 오답·공란, GFIELD 창작 AMC 연습 연결까지 화면에서 확인했다.
- 원문과 LIVE 답안키 전수 대조에서 2010 AMC 12B Q24 오답키/응답률 오기재를 발견해 C 정답 및 A/B/C/D/E = 2.59/3.79/9.42/2.21/0.63%, 공란 81.37%로 고쳤다. 네 폼 100개 문항이 모두 정답키와 일치하고 25행씩 연결된다. 표에 인쇄된 반올림 응답률은 총합 100%에서 최대 0.20%p 차이가 있다.
- 로컬 브라우저에서 2010 AMC 12B 입력 흐름을 실행했다. 23정답·1오답·1공란은 역사적 채점 공식으로 139.5/150으로 계산됐고, Table XI 표본 n=3,270, 전체 평균 59.8, Grade 10 평균 63.1(n=3,210), AIME 기준점 88.5가 분리 표시됐다. 오답/공란은 Q14/Q24 응답분포·문항 개념·G·MAP 창작 연습으로 연결됐다. 학습자 기록은 저장하지 않았다. `git diff --check`와 JavaScriptCore 100문항 키/행/응답률 대조 통과. Node.js 부재로 테스트 스위트는 실행하지 않았다.
- 로컬 작업만 수행. `raw_youtube.txt`는 보존·미추적 상태이며 커밋 제외. push·배포·Drive 동기화 없음. 다음은 HS Summary 자료가 있는 다음 연도/시험형을 연도별로 찾아 전체 응답/진출자 응답·점수/학년 요약을 모집단 구분과 함께 더 연결하는 일이다.

### 2026-11-08 · 2011 MAA AMC 10/12 통계 PDF 재확인

- 예전 `2026-11-05 · 2011 AMC 10/12 B형 문항 응답표 검색` 항목의 “응답표 미회수”는 현재 상태와 맞지 않아 이 결과로 대체한다. Internet Archive에 보존된 MAA 2011 통계 페이지가 [Item Difficulty PDF](https://web.archive.org/web/20130121072809id_/http://amc.maa.org/amc1012/2011/stats/11AMC1012-itemdiff.pdf)와 [Score Distribution PDF](https://web.archive.org/web/20130121074149id_/http://amc.maa.org/amc1012/2011/stats/11AMC1012-scoredist.pdf)를 연결한다. 당시 페이지의 실제 링크도 확인했다.
- Apple Vision OCR와 PDF 페이지 이미지로 Item Difficulty 표 네 폼을 다시 확인했다. 런타임 응답표 100행은 LIVE 정답키 100개와 일치한다. 보기·공란·판독 불가 비율 합계의 최대 차이는 인쇄 반올림 기준 0.02%p다. 재구성 평균은 AMC 10A 67.6968, 10B 72.2124, 12A 66.8274, 12B 64.9398로 MAA Grand Statistics의 반올림 평균 67.7, 72.2, 66.8, 64.9에 맞는다.
- B형 Item Difficulty 표는 “All Participants”라고만 하고 응답 분모를 밝히지 않는다. Grand Statistics의 공식 학생 수 33,723/30,846명을 문항별 분모로 넣지 않는다. 기존 런타임·coverage에는 B형 25문항이 이미 들어 있다. Score Distribution PDF는 발견했으나 이번에는 그래프 수치를 새로 전사하지 않았다. 브라우저 검수는 Mac 잠금으로 진행하지 않았고, 정적 JavaScriptCore 키·표본·합계·평균 대조만 했다.
- 출처 조사 세부사항: `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 2011 절. 이 확인에서는 코드 데이터 변경이 없으며 사용자 파일 `raw_youtube.txt`는 그대로 보존한다.

### 2026-11-08 · 2013 AMC 10B/12B Taiwan response cohorts

- Added the Taiwan item-response tables printed in the GEMT 2013 analysis report, kept as separate populations beside the existing Global tables: AMC 10B n=1,396 (printed p.10) and AMC 12B n=1,194 (printed p.19), 25 questions each. Added the runtime selector entries and export CSV `boarding-school-math/competition/historical-amc-grade/amc10-12-2013b-taiwan-item-response.csv`; updated the review-page cache version and coverage notes.
- Runtime verification against the AMC answer-key reference found 25/25 matching keys for each form. A–E, omitted and unreadable rates summed to 100% within source rounding. Response-derived means were 86.88/150 and 70.77/150, matching the GEMT report values 86.9 and 70.77. The data are a Taiwan cohort, not U.S. or grade-specific norms.
- Rechecked the 2010 AMC 12B HS Summary interpretation: 23 correct, Q24 A incorrect, Q25 blank gives 139.5/150 under the 6/0/1.5 scoring. Q24 distribution separates the 40,750 all-official-student cohort from the 3,270 AIME-qualifier cohort. Grade 10 mean 63.1 (n=3,210), overall mean 59.8, and AIME qualifying score 88.5 are historical report context, not a current grade-level prediction. Concept-domain tags are a GFIELD crosswalk; the report's response distribution cannot establish an individual misconception. Diagnostic area rates require at least three attempted tagged questions, and any selected error reason is learner-entered.
- `git diff --check` passes. No browser visual audit performed in this pass. Preserve the untracked user file `raw_youtube.txt`; do not include it in a commit.

### 2026-11-08 · 2009 AMC 10/12 item-response source search

- Re-searched the missing 2009 AMC 10A/10B and AMC 12A/12B national item-response tables. The 2010 MAA summary provides prior-year aggregate statistics but its detailed item-response tables are for 2010. The 2008 annual report is for 2008, even though it lists February 2009 as the next contest dates.
- Search found 2009 B school reports with item tables for cohorts such as Temasek SS (n=89), Madrasah Al-Irsyad (n=16), Anglo-Chinese (n=31), and Changkat Changi (n=10). These are local venue/school samples and are not used as national response distributions. Coverage stays `not-found`; source search and rationale are in `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`, and manifest notes are updated.
- `git diff --check` passes. `raw_youtube.txt` remains untracked and untouched; no push, deploy, or Drive sync.


### 2026-11-08 · 2014 AMC 12A Q25 원문 불일치의 투명한 처리

- 원본 99CEF PDF의 렌더링 페이지에서 Q25의 인쇄 미응답률 `8.49%`를 재확인했다. A–E 선택률과 판독불가율의 합은 `18.50%`라 행 전체가 `26.99%`만 설명한다.
- CSV와 런타임은 원문 `8.49%`를 그대로 보존하고 `runtime_inferred_omitted_percent=81.50`을 별도 파생 필드로 저장한다. 이 값은 100%에서 인쇄된 A–E 및 판독불가 비율을 뺀 잔여율이다.
- 진단 요약은 해당 문항을 표시할 때 원문 값과 계산값을 함께 알린다. 정답 키 B와 다른 응답률은 수정하지 않았다. README와 연구 노트에 계산 방식 및 한계를 기록했다.
- 검수: Node REPL에서 Q25 정답 B, 원문 8.49%, 계산 미응답 81.50%, 선택률+미응답+판독불가 합 100%, 두 모집단 선택지를 확인했다. CSV는 25행/18열과 원문·파생 필드를 확인했고 `git diff --check`를 통과했다. 브라우저 UI는 요약 문구 정적 대조까지 진행했다. 변경은 로컬에서만 커밋한다. `raw_youtube.txt`는 그대로 둔다.


### 2026-11-08 · 2015 AMC 10A Taiwan 응답 코호트 연결

- 99CEF 2015 분석보고서 보존본에서 p.12 Taiwan 응답표 25문항을 확보했고 p.6에서 n=5,087, 보고 평균 84.52를 확인했다. 현재 원본 주소가 2016년 보고서로 이동해 Internet Archive 2016-04-06 PDF를 사용했다.
- 25개 정답표시를 LIVE 답안키와 대조했다. 6/0/1.5 채점으로 응답률에서 계산한 평균은 81.46035로 보고 평균보다 3.06점 낮다. Taiwan을 별도 응답집단으로 추가하되, 화면에 평균 불일치 안내를 표시하고 점수 규준으로 사용하지 않는다.
- 검수: Node REPL에서 25개 정답을 LIVE 키와 각각 대조하고, 런타임·CSV 수치 및 행 합계를 확인했다. 계산 평균은 81.46035, 선택 목록은 Global n=66,591과 Taiwan n=5,087이며, Taiwan 집단 평균 불일치 경고가 포함된다. CSV는 25행, `git diff --check` 통과. 로컬 화면에서 25/25=150점, 24/25=144점 채점과 오답 25번 응답분포·개념·원본해설·지필드 후속 링크를 확인했다. Taiwan으로 전환 시 별도 n 및 불일치 경고와 응답률이 표시된다. raw_youtube.txt 보존. 로컬 커밋만.


### 2026-11-08 · 2015 AMC 10A 점수 참고 평균 출처 차이

- 브라우저 검수에서 점수 카드 평균 73.39와 99CEF 2015 연례보고서 p.6 Global 평균 73.59가 다름을 확인했다. 73.39는 2차 역사표 값이며 MAA 원통계와 해당 모집단 범위는 확보되지 않았다.
- 점수 카드 설명을 수정해 출처별 참고값으로 분리하고, 두 평균을 같은 집단 값으로 합치거나 Grade 7 규준으로 보지 않도록 안내했다. 99CEF 표와 2차 연도별 표를 각각 연구노트에 기록했다. `git diff --check` 후 커밋한다. `raw_youtube.txt`는 제외.

### 2026-11-08 · 2018 AMC 10B/12B 평균 출처 불일치 처리

- 웹에서 확인한 2018 AMC 10B 재인용 평균은 57.81(Think Matrix/Ivy Track) 또는 57.82(Hanlin/MT100)다. AMC 12B는 57.81(Think Matrix), 57.85(Ivy Track/Math Gold Medalist), 57.86(Hanlin/MT100)으로 갈린다. MAA 원 점수보고서는 회수하지 못했다.
- 두 B형의 active score reference에서 disputed average를 제거하고, 확인 가능한 컷·상위 경계는 유지했다. 각 설명에 평균 보류 및 출처 한계를 표시했다. 출처 비교와 후속 검색 기록은 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`에 남겼다.
- 검수: `git diff --check` 통과. Node.js가 없어 브라우저 테스트는 실행하지 않았다. `raw_youtube.txt`는 보존하고 커밋에서 제외한다.

### 2026-11-08 · 2008 AIME I/II grade-by-score source recovered and connected

- Researched the open 2008 AIME grade-table gap. Internet Archive CDX returned four preserved captures of the original MAA PDF. Downloaded the 2024 replay and extracted PDF pages 263–264 with macOS PDFKit; printed page labels identify the tables as pp. 261–262.
- Transcribed the 16 score rows × 8 grade groups for each form into `boarding-school-math/competition/aime-historical-grade-distribution-reference.js`. Exact grades 8–13 remain distinct; unknown and `<=7` stay grouped. Both forms are now available to the existing paper-review comparison by exact year/form/grade.
- Reconciliations: AIME I = n 5,468, weighted mean 4.774→4.77; AIME II = n 3,116, weighted mean 5.273→5.27. Combined n 8,584 matches the report narrative. Updated the coverage manifest and historical-source README/research notes.
- The 2008 values describe that year's recorded-grade cohort only; they are not current norms, predictions, or student ability labels. Original PDF source: `https://web.archive.org/web/20240107095913id_/https://maa.org/sites/default/files/pdf/AMC/d-publication/d1-pubarchive/2007-8pub/Summary,2008HS.pdf`.

### 2026-12-20 · KMO junior full-question concept crosswalk and authored lessons

- Mapped every question in the publicly available KMO junior archive for 2019–2026: 237 questions across 16 year/form records in 15 released papers. The 2026 second-round junior paper is not listed yet and remains pending. Current published archive checked at https://www.kmo.or.kr/kmo/sub07.html.
- Added `boarding-school-math/competition/kmo-question-map.js` and 27 Claude Sonnet-authored, original Korean / English / Simplified Chinese concept lessons in `kmo-skill-lessons.js`; together with the existing lessons, the picker now has 36 entries. Exam-table rows and missed/blank diagnosis links open the exact concept and question reference. Every lesson has its own solved example, independently authored similar problem with answer checking, and Korean / English / Chinese handwriting lines.
- Function graphs, coordinate-intercept diagrams, trapezoids, altitudes, grids, number lines, rings, and circles now gain localized highlights/handwritten annotations step by step; the original KMO scan is never altered or embedded. This keeps the learning material separate from the organizer-owned test paper.
- Corrected 2021 round 2 from the erroneous 8-question / 2-session setup to six 7-point questions, 42 points, one 120-minute session. The archive links to original papers and the answer/score entry remains local.
- Claude Sonnet checked all 24 initial lessons and recomputed each worked and similar answer; two additional inequality lessons and the coordinate-geometry lesson received separate reviews. No math errors were found. Three language/wording inconsistencies in the first audit were corrected; the display test caught and fixed untranslated board lines. KMO's notice dated 2026-09-29 prohibits copying, translating/reworking, and commercial publication of original questions/derived solutions; no official question wording, answer, diagram, or solution is included in the public crosswalk. The new lessons are independent examples only. See https://www.kmo.or.kr/board/list.html?code=kmo_notice01&num=26255.
- Verification on the original worktree passed the changed-module syntax checks, `git diff --check`, and both targeted test files (11/11). After integrating on latest `origin/main` (091f44837), rechecked changed-module syntax, `git diff --check`, and `kmo-question-map.test.cjs` (2/2). Browser automation could not be rerun in the release worktree because the local Node runtime has no `playwright` installation; no browser failure was observed. KMO release pushed to `main` as code commit `08d83e837`; GitHub Pages workflow `50558284968` completed successfully in 3m21s. Live Korean, English, and Simplified Chinese lesson pages were opened; the trapezoid midsegment lesson shows diagram overlays and handwriting progressing together. Browser automation of the release worktree was unavailable because its Node runtime had no `playwright` package.
