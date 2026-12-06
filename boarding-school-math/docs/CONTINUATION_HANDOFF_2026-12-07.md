# Boarding School Math · 작업 인수인계

**기준일:** 2026-12-07 (KST)  
**저장소:** `docssam1/lete-on`  
**기준 작업본:** `/Volumes/외장/GFIELD/boarding-school`  
**기준 코드 HEAD:** `8756ff73` (`origin/main`과 일치, 이번 문서 변경 시작 전 작업 트리 clean)

## 이어서 할 첫 작업

`2020 AIME I` 문항별 GFIELD 유사 연습 15개를 시작한다. 공식 원문을 복제하지 않고 인벤토리의 문항 개념을 유지해, 한국어·영어·싱가포르 중국어 문제·힌트·풀이를 만든다. 다음 팩은 `2020 AIME II`, `2019 AIME I`, `2019 AIME II` 순서다. 각 팩은 독립 수학 검산과 세 언어 검수를 마친 뒤 저장소의 실제 문제 리뷰/질문 도우미에 연결한다.

## 현재까지 반영한 상태

### 보딩 수학 제품과 로드맵

- 공개 시작점은 `boarding-school-math/index.html`; 코스와 경시 경로를 한 곳에서 고르게 한다. 주 학습 화면은 `boarding-roadmap.html`, 연도·회차별 원본 시험지 학습은 `competition-paper-review.html`이다.
- 구조는 별도 앱을 과정마다 새로 만드는 대신 기존 뷰어를 재사용하는 방식이다: `course → unit → skill → level → testType → resourceType`.
- 공통 교육과정은 검증된 K–8 중심이다. Grade 9–12 지도에는 예시·계획 정보와 초기 고교 과정 시안이 있으나, 전체가 학교 검증을 마친 고교 수열인 것은 아니다. 각 학교의 실제 카탈로그·선수 관계를 확인하도록 표시하며, 학년 배치·승급·대회 진출을 자동 확정하지 않는다.
- 미국 교과, 싱가포르 수학, Math Kangaroo, SASMO, AMC 8/10/12와 AIME 경로를 구분해 연결한다. Algebra 2 등 기존 과정의 설명·진단 방식을 참고하되, 보딩 로드맵은 공통 뷰어·진단 기준을 재사용한다.
- Grade 7의 Pre-Algebra `7.NS.A` 및 `7.RP.A` 워크북·진단 경로는 기존 교과 자료와 연결되어 있다. 대회 문항 진단/학습은 학교 성적과 혼동하지 않도록 별도 흐름으로 유지한다.

### 경시 문제 복습 기능

- `competition-paper-review.html`에서 연도와 회차를 골라 원본 시험지, 답안 키, 공개 해설 및 문항별 학습 경로로 이동한다. 답 입력 후 공식 채점 기준을 적용하는 흐름과 문항별 오답 분석·개념 연습 연결이 있다.
- 원본 PDF와 전체 시험 문항을 저장소에서 재배포하지 않고 공개 원본 경로를 사용한다. 출처·권리·연도·폼 구분은 `competition/amc-original-source-catalog.csv`, `competition/amc-study-paper-manifest.js`, `competition/amc-original-paper-library.js`를 기준으로 확인한다.
- 문항의 출처 개념은 `competition/amc-item-concept-source-inventory.csv`에 정리되어 있다. 직접 유사문항이 없는 문항은 도메인 연습 등 기존 폴백을 사용한다. 출처 개념 태그는 편집용 매핑이며 검증된 진단이나 학생 능력 판정으로 부르지 않는다.
- 점수 분포·등급/수상선·응답분포 자료는 출처와 모집단별로 분리한다. 전국·학년·학교 표본을 합치지 않는다. 없는 학년 분포는 추정해 채우지 말고 미확보로 유지한다.

### 문항별 유사 연습 현황

`2019–2026 AMC 10·AMC 12·AIME`의 문항별 유사 연습 목표는 **1,040문항**이다. 현재 **680/1,040**이 연결되어 있다.

| 범위 | 완료 | 남음 |
|---|---:|---:|
| AMC 10, 2022–2026 A/B | 250/250 | 0 |
| AMC 12, 2022–2026 A/B | 250/250 | 0 |
| AIME I/II, 2021–2026 | 180/180 | 0 |
| AMC 10/12, 2019–2021 A/B | 0/300 | 300 |
| AIME I/II, 2019–2020 | 0/60 | 60 |
| **합계** | **680/1,040** | **360** |

- AMC 8은 위 1,040 문항 지표에 포함되지 않는다. 현재 공개 원본 링크·개념 매핑 및 별도 GFIELD 연습 흐름이 있다. README상 1,025개 원본 문항 가운데 95.5%가 39개 개념 연습과 태그가 겹친다. 이 수치는 문항별 번역·손글씨 해설 8개년 완료율을 뜻하지 않는다.
- 최근 완료 팩은 2021 AIME I와 2021 AIME II다. 2021 AIME II의 파일 `competition/aime-2021-ii-item-practice.js`에는 15개 창작 유사문항과 세 언어 힌트·풀이가 있다. 원본 개념 태그와 전 문항 직접 도우미 경로에 연결했다.
- AIME II 팩 답은 순서대로 `550, 264, 80, 130, 588, 872, 12, 66, 420, 26, 61, 84, 23, 7, 16`이다. 공식 답안 키는 별도 메타데이터이며, 이 목록은 유사 연습 답이다.
- AIME II 전용 테스트 `boarding-school-math/tests/aime-2021-ii-item-practice.test.cjs`는 세 언어 콘텐츠, 태그, 공식 키·원본·공식 해설 연결, 15/15 직접 경로, 별도 산술·전수 검산을 확인한다.

### 별도 완료가 필요한 원본 학습 목표

유사 연습 coverage와 실제 공식 시험 콘텐츠 완성도는 별개다. 현재 확인된 AIME II 작업으로 아래 항목을 완료 처리하지 않는다.

- 최근 8개년 AMC 8/10/12/AIME 공식 원본 문제 전체를 한·영·싱가포르 중국어로 고를 수 있는지, 문항·선지·그림·수식이 원본과 일치하는지 회차별 대조
- 원본 시험지형과 GFIELD 편집형 인쇄물, A4 페이지 나눔·풀이 공간·정답 입력
- 각 회차별 공식 채점 규칙, 점수 구간 하한·상한, 응시자 점수분포·등급선의 출처와 집단 확인
- 공식 해설을 기준으로 모든 문항의 풀이 단계를 작성하고, 그림·그래프에 순차 표시되는 손글씨 판서/애니메이션 검수
- 틀린 문항의 오답노트, 개념 연결, 문항별 유사문제 학습과 저장 요약의 전체 회차 검수
- 질문 도우미에서 문제·그림판서와 풀이를 나란히 보고 질문할 수 있는 구성. 질문은 명시적으로 눌렀을 때만 사용하고, 비용 절약을 위해 검증된 로컬 해설·힌트·유사문제를 먼저 제공하며 유료 API 사용은 제한·기록한다.

위 항목은 실제 데이터·권리·원본 근거를 확인한 뒤 완료 표시한다. 공식 해설이 확인되지 않는 문항은 임의의 풀이를 공식 풀이로 표시하지 않는다.

## 앞으로의 작업 순서

1. **2020 AIME I**: 15개 문항 개념 태그와 원본 해설 근거를 확인하고, Claude Code Sonnet으로 3–5문항 단위의 창작 유사문항·힌트·풀이를 세 언어로 작성한다. 정답은 AIME 입력 형식의 000–999 범위를 맞춘다.
2. **각 배치 독립 검수**: Sonnet에 정답을 숨기거나 별도 검수 프롬프트로 수학·조건의 유일성·언어 동등성을 확인한다. 별도의 계산/전수 검사와 답 입력기를 통과시킨다. 실제 개념 태그, direct route, 영어/한국어/중국어 문장 표식을 검사한다.
3. **회차 통합**: 회차별 JS 모듈, paper-review 스크립트 등록, Node 테스트를 추가한다. 원본 해설 링크와 답안 키를 유사 연습 자료와 혼동하지 않도록 유지한다. AIME 전체 회귀·분수 렌더링도 실행한다.
4. **반영·배포**: 외장 저장소에서 상태 확인 → 테스트 → diff 확인 → 커밋한다. 공유 `main`에 다른 프로젝트 커밋이 먼저 들어올 수 있으므로 push 전에 fetch하고 변경을 확인한 다음 fast-forward/rebase 한다. Pages 실행은 GitHub Actions에서 확인하고, 경우에 따라 동시 Pages 요청으로 취소되면 이를 포함한 후속 main 배포가 성공했는지 확인한다.
5. **coverage 재산출 후 다음 순서**: 우선 AIME 2020 I/II, 2019 I/II로 AIME 목표를 채우고, 이후 AMC 10/12 2021 A/B, 2020 A/B, 2019 A/B를 완료한다. AMC 8 최근 8개년 원본·언어·판서 작업은 1,040 유사문항 표와 별도 표로 추적한다.
6. **원본·판서 작업**: 유사 연습 전체 팩과 별도로, 실제 원본 PDF/문항/정답/공식 해설과 대조하는 체크리스트를 회차별로 만든다. 먼저 한 회차에서 A4 인쇄·세 언어·답안 입력·공식풀이 기반 순차 그림 판서·유사문항·오답노트까지 end-to-end로 통과시킨 뒤 같은 기준을 연도별로 반복한다.

## 작업 환경과 운영 주의사항

- 기본 코드 작업은 `/Volumes/외장/GFIELD/boarding-school`에서 한다. 내부 드라이브의 `lete-on` 사본으로 전환하지 않는다. 외장 드라이브가 연결되지 않았으면 그곳에 새 대형 복사본을 만들지 않는다.
- 계정 인증·CLI 토큰은 Claude Max 로그인 상태를 사용한다. 이번 두 AIME 2021 팩은 `claude -p --model sonnet` 기반 Claude Code Sonnet 작성·별도 검수를 기록했다. API 사용 여부와 CLI/구독 사용을 혼동하지 않는다.
- 최신 작업 푸시 때 원격 `main`에 다른 작업 6개가 먼저 들어와 첫 push가 거절됐다. 최신 `origin/main`으로 rebase 후 커밋을 다시 올렸으며, 로컬 `main`은 이후 `8756ff73`까지 fast-forward되어 원격과 일치한다. 새 작업도 매번 fetch하고 타 프로젝트 변경을 보존한다.
- 이번 AIME II 커밋은 `d64f7560`; GitHub Pages run `47635734433`가 성공했다. 해당 정적 연습 파일은 배포 URL에서 HTTP 200을 확인했다. 후속 저장소 HEAD `8756ff73`도 같은 배포에 포함됐다.
- 기준 코드는 clean 상태에서 시작했다. 이 문서와 루트 인수인계 링크 외에는 변경하지 않았다. Google Drive 추가 업로드·동기화 및 임시 파일 삭제는 이 작업에서 하지 않았다.

## 주요 파일

- 홈·로드맵: `boarding-school-math/index.html`, `boarding-school-math/boarding-roadmap.html`
- 연도별 원본 시험지 복습: `boarding-school-math/competition-paper-review.html`
- 공식 시험지/해설/답 키 출처·카탈로그: `boarding-school-math/competition/amc-original-source-catalog.csv`, `amc-study-paper-manifest.js`, `amc-original-paper-library.js`, `amc-original-answer-key-reference.js`
- 문항 개념 태그 인벤토리: `boarding-school-math/competition/amc-item-concept-source-inventory.csv`
- 문항 연습 연결: `boarding-school-math/competition/paper-review-study.js`, `shared/contest-practice-match.js`, 각 `*-item-practice.js`
- 최근 완료물과 테스트: `boarding-school-math/competition/aime-2021-ii-item-practice.js`, `boarding-school-math/tests/aime-2021-ii-item-practice.test.cjs`
- 세부 운영 이력: 저장소 루트 `HANDOFF.md`

## 이어받기 체크

시작 전에 `COMMON_WORKFLOW.md`, 이 문서, `CLAUDE.md`, `git status`, `git log`를 확인한다. 우선 2020 AIME I의 원본 자료·태그·정답을 확인하고, 그 회차의 15문항 전체가 로컬에서 검증되기 전에는 완료나 배포로 표시하지 않는다.
