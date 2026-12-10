# Boarding School Math · 작업 인수인계

**기준일:** 2026-12-10 (KST)
**저장소:** `docssam1/lete-on`  
**기준 작업본:** `/Volumes/외장/GFIELD/boarding-school`  
**이번 팩 작업 시작 HEAD:** `f0ebd74b` (`origin/main`과 일치, AMC 10 2021B 작업 파일은 미커밋 상태)

## 이어서 할 첫 작업

`AMC 10 2020 A` 25문항 유사 연습을 시작한다. 2021 A/B 두 회차는 문항별 직접 연습까지 완료했다. Hermes Luna API를 활용해 초안을 보조하고, 답과 번역을 별도로 검수한 뒤 다음 회차에 적용한다.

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

`2019–2026 AMC 10·AMC 12·AIME` 문항별 유사 연습 목표는 **1,040문항**이다. 현재 **790/1,040**이 연결되어 있다.

| 범위 | 완료 | 남음 |
|---|---:|---:|
| AMC 10, 2022–2026 A/B | 250/250 | 0 |
| AMC 12, 2022–2026 A/B | 250/250 | 0 |
| AIME I/II, 2019–2026 | 240/240 | 0 |
| AMC 10/12, 2019–2021 A/B | 50/300 | 250 |
| **합계** | **790/1,040** | **250** |

- AMC 8은 위 1,040 문항 지표에 포함되지 않는다. 현재 공개 원본 링크·개념 매핑 및 별도 GFIELD 연습 흐름이 있다. README상 1,025개 원본 문항 가운데 95.5%가 39개 개념 연습과 태그가 겹친다. 이 수치는 문항별 번역·손글씨 해설 8개년 완료율을 뜻하지 않는다.
- 2019–2021 AIME I/II는 60/60, 2022–2026 AIME I/II는 180/180 문항별 유사 연습을 완료해 총 240/240이다. 각 회차 파일은 세 언어 힌트·풀이, 개념 태그, 문항별 직접 도우미 경로를 포함한다.
- AMC 10 2021 A/B는 50/50 문항별 유사 연습으로 연결했다. 2021B 팩 `competition/amc10-2021-b-item-practice.js`는 원본 문항과 구별되는 창작 연습 25개를 제공하며, 전체 풀이를 한국어·영어·싱가포르 중국어로 작성했다. 답 형식과 질문이 어긋났던 항목 및 Q12 계산을 바로잡았고, 정수 부등식으로 표현을 정돈했다.
- 2021B의 독립 정답 검산은 전수 계산·기하·경우의 수 확인을 포함한다. Hermes `gpt-6-luna` / `openai-api` 검수에서 Q12의 최소값 오류와 번역 일치 문제를 찾아 수정했다. 전용 테스트는 답 목록, 인벤토리 태그, 세 언어, 25문항 직접 경로를 확인한다.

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

1. **AMC 10 2020 A/B**: 문항별 개념 태그에 맞는 창작 유사문항 25개씩 만들고 세 언어 설명을 붙인다.
2. **각 배치 독립 검수**: Hermes Luna API 또는 기존 Claude 세션으로 수학과 번역을 교차 검토하되, 최종 답은 코드·계산·전수 검사로 별도 검산한다. 답 형식, 유일성, 현지 교육 용어, 언어별 질문의 동등성을 확인한다.
3. **회차 통합**: 회차별 JS 모듈, paper-review 직접 연결, Node 테스트와 인수인계를 갱신한다. 원본 해설·공식 답 키와 창작 유사 연습을 구분한다. 필요 시 AIME 회귀와 분수 렌더링 검사도 반복한다.
4. **반영·배포**: 외장 저장소에서 상태 확인 → 테스트 → diff 확인 → 커밋한다. 공유 `main`에 다른 프로젝트 커밋이 먼저 들어올 수 있으므로 push 전에 fetch하고 변경을 확인한 다음 fast-forward/rebase 한다. Pages 실행은 GitHub Actions에서 확인하고, 경우에 따라 동시 Pages 요청으로 취소되면 이를 포함한 후속 main 배포가 성공했는지 확인한다.
5. **coverage 재산출 후 다음 순서**: AMC 10 2020 A/B → AMC 10 2019 A/B → AMC 12 2021 A/B, 2020 A/B, 2019 A/B 순으로 남은 250문항을 완료한다. AMC 8 최근 8개년 원본·언어·판서 작업은 1,040 유사문항 표와 별도 표로 추적한다.
6. **원본·판서 작업**: 유사 연습 전체 팩과 별도로, 실제 원본 PDF/문항/정답/공식 해설과 대조하는 체크리스트를 회차별로 만든다. 먼저 한 회차에서 A4 인쇄·세 언어·답안 입력·공식풀이 기반 순차 그림 판서·유사문항·오답노트까지 end-to-end로 통과시킨 뒤 같은 기준을 연도별로 반복한다.

## 작업 환경과 운영 주의사항

- 기본 코드 작업은 `/Volumes/외장/GFIELD/boarding-school`에서 한다. 내부 드라이브의 `lete-on` 사본으로 전환하지 않는다. 외장 드라이브가 연결되지 않았으면 그곳에 새 대형 복사본을 만들지 않는다.
- Hermes `gpt-6-luna`를 `openai-api` provider로 호출해 2021B 풀이와 번역 검수에 사용했다. 기존 AIME 팩 작업은 Claude Code Sonnet 사용 기록이 있다. 각 도구의 API/구독·모델 사용을 실제 실행 기준으로 구분해 기록한다.
- 여러 프로젝트가 공유하는 저장소이므로 반영 전 `origin/main`을 다시 fetch하고, 원격에 들어온 변경을 보존한 뒤 push한다. 2026-12-10 현재 작업 브랜치 시작 커밋은 `f0ebd74b`이며, 로컬 `main`은 `3379b58a`로 원격과 차이가 있다.
- 직전 완료 팩은 AMC 10 2021A 커밋 `f0ebd74b`이며, 이 커밋까지 `origin/main`과 일치했다. 현재 AMC 10 2021B의 HTML script loader, 유사문항 데이터, 테스트가 수정·추가됐고 미커밋이다. 이 팩을 검수한 뒤 커밋/푸시/Pages 배포를 이어서 확인한다.
- 기준 코드는 clean 상태에서 시작했다. 이 문서와 루트 인수인계 링크 외에는 변경하지 않았다. Google Drive 추가 업로드·동기화 및 임시 파일 삭제는 이 작업에서 하지 않았다.

## 주요 파일

- 홈·로드맵: `boarding-school-math/index.html`, `boarding-school-math/boarding-roadmap.html`
- 연도별 원본 시험지 복습: `boarding-school-math/competition-paper-review.html`
- 공식 시험지/해설/답 키 출처·카탈로그: `boarding-school-math/competition/amc-original-source-catalog.csv`, `amc-study-paper-manifest.js`, `amc-original-paper-library.js`, `amc-original-answer-key-reference.js`
- 문항 개념 태그 인벤토리: `boarding-school-math/competition/amc-item-concept-source-inventory.csv`
- 문항 연습 연결: `boarding-school-math/competition/paper-review-study.js`, `shared/contest-practice-match.js`, 각 `*-item-practice.js`
- 최근 완료물과 테스트: `boarding-school-math/competition/amc10-2021-b-item-practice.js`, `boarding-school-math/tests/amc10-2021-b-item-practice.test.cjs`
- 세부 운영 이력: 저장소 루트 `HANDOFF.md`

## 이어받기 체크

시작 전에 `COMMON_WORKFLOW.md`, 이 문서, `CLAUDE.md`, `git status`, `git log`를 확인한다. 2021B는 이번 작업에서 25문항·세 언어·직접 연결·독립 수학 검산을 완료했지만 커밋/배포 전 상태다. 이를 반영한 뒤 다음은 AMC 10 2020A다.
