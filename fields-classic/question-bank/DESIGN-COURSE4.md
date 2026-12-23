# 4과정 설계 — 3과정과 같은 틀

> 원장 2026-12-06 「4과정은 1개만 있을 거야 구글 드라이브 확인」 → 「1」(판 선택). 4과정 작업은 여기부터 읽는다. 틀·화면·인쇄 규칙은 `DESIGN-COURSE2.md`·`DESIGN-COURSE3.md`와 같고, 이 문서는 다른 점과 진행 상태만 적는다.

## 1. 기준

- **원본 위치**: 드라이브 폴더 「4과정」(id `1AOltWYyBKUHFA2JNiPVTlfWFFpIN22PJ`) 아래 G1·G2·G3·G4·A1·A2·A3·A4 하위 폴더. 권마다 「수업용_더클래식_…」 교재 PDF, 「교사용지도서」 PDF, 권별 테스트(pptx·pdf)가 있다. 맨 위의 「필즈 1과정 1.pdf」는 4과정 것이 아니라 쓰지 않는다.
- **신판 = 권마다 가장 늦은 판**(원장 2026-12-06 「1」 — 3과정의 「N20 통일」과 다르다). G4·A3·A4는 N20과 N21이 함께 있어 **N21**, 나머지 다섯 권은 N20뿐이다. 옛 판(N10·N11·「Plus」)은 기준으로 삼지 않는다.
- 교재 문항·수·문장·배치는 옮기지 않는다. 교재는 **단원·활동·번호 구조와 문제 꼴**을 읽는 데만 쓰고, 문제는 생성기가 새 수·새 그림으로 낸다. 교재 원문(PDF·뽑은 글)은 저장소에 넣지 않는다.
- 정답이 있는 시험(권별 테스트)은 비공개 표 `fields_unit_test_answer_keys`(book_id `course-04-<권>`, 제약을 넓혀야 한다)에만.

## 2. 권 — 8권

| 권 | 제목 | 신판(PDF) | 교재 파일 id | 교사용지도서 |
|---|---|---|---|---|
| G1 | 삼각형의 성질과 닮음 | N20 (220224) | `1MGT_2u7Qf03_Nry5POw6o5-d9ywB7aey` | 있음 |
| G2 | 경우의 수와 확률 | N20 (220119) | `1CUJSoTHmsUsAJ3dINB_I2tJjn24QoX7y` | 있음 |
| G3 | 무리수와 삼각비 | N20 (211109) | `1_YAkDk8VFA86FRFEaqW03J2jNyhLJ8Df` | 있음 |
| G4 | 원과 비례 | **N21** (211019) | `1y3INyJe4G10seRfJp-AIVhaGkRRhwQ1H` | 있음(N20) |
| A1 | 일차함수와 연립방정식 | N20 (210706) | `1DhdYKN4USfw83Ww3SCENVLnwNHGWasyS` | 있음 |
| A2 | 부등식과 방정식의 활용 | N20 (220608) | `1OD568ND5tzouMjg-LSD-rG-OiGqVciui` | 있음 |
| A3 | 인수분해와 포물선 | **N21** (211019) | `1bpC4Kw1u3PHwsvzntBOxSirQQ53XKYmL` | 있음 |
| A4 | 이차방정식과 이차함수 | **N21** (211019) | `1AMJl5pwV6rPrNsReqmo9pdS8EckHSKfb` | 있음 |

- 교재 PDF는 드라이브 도구 `read_file_content`로 글을 읽을 수 있다(1~2MB, 수식 글자는 깨져 나오고 그림은 안 나온다 — 번호 구조와 문제 꼴을 읽는 데는 충분). 교사용지도서(25~50MB)는 읽지 않는다.
- 단원 수는 권마다 4단원 + 리뷰(3과정과 같다고 보이나 **G1 말고는 아직 확인 못 했다** — 권마다 차례를 읽어 적는다).
- **수업 차례(진도표)**: 3과정 A4 다음에 4과정 8권을 G1 → A1 → G2 → A2 → G3 → A3 → G4 → A4로 잇는다(3과정과 같은 번갈아). 서버 권 목록(`FIELDS_BOOKS` 28권 → 36권)은 2026-12-07 원장 「배포」로 `fields-auth` v21·`fields-members` v14에 반영했다(관리자 「GM 회원」도 4과정 권을 고를 수 있다).

## 3. G1 구조(2026-12-06 N20 본문 읽음)

차례: 01 삼각형의 외심 · 02 삼각형의 내심 · 03 사영정리와 닮음 · 04 무게중심과 사다리꼴 · 05 리뷰 문제.

- 단원마다 활동(증명·개념) → 확인문제 → 연습·도전 꼴. 01 외심은 원주각·접선·접현각·내접사각형 각도 구하기가 중심(중심각 = 원주각 2배, 두 원이 만나는 점, 접선과 현이 이루는 각), 02 내심은 내접원 반지름·접선 길이·넓이·내심과 외심의 각 관계, 03은 AA 닮음·모래시계 닮음·접선과 할선(`PT² = PA × PB`)·사영정리, 04는 무게중심과 사다리꼴 중점연결.
- 문제 꼴은 「각 x를 구하여라」 · 「길이·넓이를 구하여라」 · 「증명하여라」가 섞여 있다. 증명은 **그림 논증**(`course2-proofs/`)으로 낸다 — 아직 4과정 책 열쇠는 없다.

## 4. 만들 것과 순서

3과정과 같은 일을 같은 순서로 한다 — 기하 G1 → G4, 그다음 대수 A1 → A4.

1. 권마다: 교재 차례·번호 구조 읽기 → 번호표 `C4_<권>_UNITS`(`source-data.js`, `c2Unit` 그대로) → 생성기 `course4-<권>-generators.js`(유형 id `c4-…`, 공용 도구는 `course3-kit.js`를 이어 쓰거나 `course4-kit.js`) → 개념 꾸러미 `course4-concepts/<권>.js`(`course2-concepts/packs.js` 등록, 덱 열쇠 `c4<권>`) → 권별 테스트(`course4-test-originals/`).
2. 화면 붙이기: 권 id `course-04-<g|a><n>`, `course: 4`, 목록 `source-data.js COURSE4_CURRICULUM`, 시작 화면 과정 탭 4과정, 사고력 문제은행 과정 탭 4과정(`similar.js COURSES`·`course2-list.js`), 잠금(`fields-access.js` 권 이름 정규식), 관리자 권 이름(`teacher-admin.js bookName`).
3. 검사기 `tools/check-course4.mjs`(3과정 `check-course3.mjs`와 같은 틀), 대수 권은 답을 처음부터 다시 세는 `check-course4-a<n>.mjs`.
4. 음성(독쌤 대사 `fcs-`·논증 영상 `fcf-c4…`)은 러너 `omnivoice-docssam-deck.yml`.

## 5. 진행 상태(2026-12-06)

| 권 | 번호표 | 생성기 | 꾸러미(차시) |
|---|---|---|---|
| G1 | `C4_G1_UNITS` 4단원(외심·내심·사영정리와 닮음·무게중심과 사다리꼴, 2·2·3·3차시) | `course4-g1-generators.js` 16유형(`c4-…`) + 3과정 G1 닮음 유형 3개 이어 씀 | 17개(10차시) `course4-concepts/g1.js`, 연습 게임 17곳(`drill-recipes.js course-04-g1/…`) |
| G2 | `C4_G2_UNITS` 4단원(피타고라스의 정리와 넓이·경우의 수와 순열·파스칼 삼각형과 조합·확률과 기대값, 3·3·3·3차시) | `course4-g2-generators.js` 20유형(`c4-…`, 경우의 수·확률 답은 늘어놓아 직접 센 값) | 16개 `course4-concepts/g2.js`, 연습 게임 20곳(`course-04-g2/…`) |
| G3 | `C4_G3_UNITS` 4단원(무리수와 인수분해·삼각비·사인법칙과 코사인법칙·파푸스의 정리와 입체도형, 3·3·3·3차시) | `course4-g3-generators.js` 16유형(`c4-…`, 모든 답을 식으로 다시 계산해 검산, 연습 게임 답은 숫자 꼴로 묻는다) | 16개 `course4-concepts/g3.js`, 연습 게임 16곳(`course-04-g3/…`) |
| G4(N21) | `C4_G4_UNITS` 4단원(원과 직선·공통접선과 원주각·원과 비례·수열의 합, 2·2·3·2차시) | `course4-g4-generators.js` 13유형(`c4-…`, 검산·숫자 꼴 답) | 14개 `course4-concepts/g4.js`, 연습 게임 14곳(`course-04-g4/…`) |
| A1 | `C4_A1_UNITS` 4단원(도형의 평행이동·일차함수·대칭과 정점·연립방정식, 3·3·3·3차시) | `course4-a1-generators.js` 13유형(`c4-…`, 모든 답을 식으로 다시 계산해 검산, 글은 `tidy`로 「+ 1y」「-3」 다듬음) | 13개 `course4-concepts/a1.js`, 연습 게임 13곳(`course-04-a1/…`) |
| A2 | `C4_A2_UNITS` 4단원(부등식과 해석기하·부등식의 활용·농도와 비율·평균속력과 상대속도) | `course4-a2-generators.js` 13유형 | 13개 `course4-concepts/a2.js`, 연습 게임 13곳 |
| A3 (N21) | `C4_A3_UNITS` 4단원(제곱근과 무리수·전개공식과 변형공식·인수분해·포물선과 도형의 이동) — PDF 목차는 이 이름이고 옛 메모의 「인수분해와 포물선」은 틀렸다 | `course4-a3-generators.js` 17유형(제곱근표 문제는 정수 답으로) | 17개 `course4-concepts/a3.js`, 연습 게임 17곳 |
| A4 (N21) | `C4_A4_UNITS` 4단원(이차방정식과 판별식·근과 계수와의 관계·이차함수와 그래프·최댓값과 최솟값, 마지막 단원은 4차시) | `course4-a4-generators.js` 13유형 | 12개 `course4-concepts/a4.js`, 연습 게임 14곳 |

- **G1 번호표는 교재 쪽 수 + 번호마다 유형 이음**: 교재 번호 구조(단원마다 활동·확인·도전·연습 수)는 N20 PDF를 쪽별로 세어 옮겼고, 번호를 어느 유형에 잇는지는 문제 꼴을 읽고 정했다(두 원이 만나는 점 꼴은 같은 생성기가 없어 가장 가까운 「원 밖에서 만나는 각」에 이었다 — 다시 대조할 몫).
- **원본 PDF 읽는 법**: 드라이브 `read_file_content`는 앞쪽만 오고 길면 잘린다. `download_file_content`로 PDF를 받아(결과가 파일로 저장됨) PyMuPDF(`pip install pymupdf`, `python3 -m pip`)로 쪽별 글을 뽑으면 번호(01…)가 쪽 단위로 나온다. 이 PDF에는 답안 쪽이 들어 있다 — **답은 읽지도 옮기지도 않는다.**
- **논증**: `course2-proofs/c4g.js`(책 열쇠 `c4g`) 일곱 — 두 접선의 길이(G1 1/2) · 내심에서 본 각(G1 2/1) · 직각삼각형의 사영정리(G1 3/2) · 무게중심은 중선을 2 : 1로(G1 4/2) · 선분의 수 n(n − 1) ÷ 2(G2 조합) · 30°·60°·90° 변의 비(G3 특수각) · 두 현의 곱(G4 방멱). 꾸러미에서 `["c4g/<id>", 제목]`, 그 밖에 2·3과정 논증을 「권/논증」 꼴로 빌림. 논증을 더하면 꼬리표 셋(`proof.js` BOOKS c4g · `course2-deck.js` PROOF_TAGS · `proof-film-script.js` PROOF_TAGS)을 함께 올린다.
- **붙인 곳**: `source-data.js COURSE4_CURRICULUM`(만든 권만)·`GM_PATH`(진도표) · `fields-question-bank-adapter.js` · 문제은행 `app.js`(과정 4) · 시작 화면 과정 탭 4과정(`start.js`) · 사고력 문제은행 4과정 탭(`similar.js`·`course2-list.js course4Html`, 권별 테스트 없음) · `course2-deck.js shortBook`(`c4g1`) · `course2-pack.js packFile` · `fields-access.js`(열린 권 이름표).
- **아직 안 한 것**: ① (끝: 서버 권 목록 36권 배포 2026-12-07) ② 권별 테스트·정답(`course-04-<권>`) ③ 독쌤 음성(덱 대사 `fcs-`·논증 영상 `fcf-c4g-…`) ④ 영상 ⑤ (끝: 대수 A1~A4와 기하 G1~G4 모두 번호표·생성기·꾸러미·연습 게임까지 2026-12-07). A2~A4는 브라우저 덱 확인을 못 했다(검사기·연습 게임 점검까지만).
- **G2 번호표의 쪽 수**: 교재(N20 PDF) 쪽별 글에서 번호를 세어 옮겼다. 경우의 수·순열 단원(2단원)과 파스칼 단원(3단원)은 확인·활동 번호가 쪽을 넘어 이어져 몇 개는 어림값이다 — 다시 대조할 몫. 교재 리뷰 문제(5절 리뷰)는 앞 과정 내용이라 번호표에 넣지 않았다. 도메인 이름은 기존 네 가지(geometry·logic·number·pattern) 중 logic을 쓴다.
- **G3 번호표의 쪽 수·번호 이음은 G2와 같은 어림값이다**(교재 리뷰 문제는 앞 과정 내용이라 뺌). 중요한 연습 게임 규칙: 연습 게임은 숫자판이라 답이 숫자 꼴이어야 한다(`drill-audit` 난이도마다 20개 중 10개 넘게) — 근호가 나오는 답은 「□√3에 알맞은 수」「R²의 값」처럼 숫자로 묻는다.
- 검사: `node fields-classic/question-bank/tools/check-course4.mjs`(생성기·번호표), 생성기는 그림 좌표로 각·길이를 다시 재어 어긋나면 던진다(`guard`).
