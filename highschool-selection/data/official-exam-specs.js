(function (root) {
  "use strict";
  // Official intake facts are scoped by branch, course and cohort. They do not
  // change releases, student grants, answer keys or automatic pass decisions.
  root.HIGHSELECT_OFFICIAL_EXAM_SPECS = {
    checkedAt: "2026-11-15",
    editions: {"dg-pre-high1-r01": {"branch": "대치", "cohort": "보유 예비고1 1회", "scope": "공통수학1 + 공통수학2 도형의 방정식", "scopeState": "source-paper", "durationMinutes": 90, "questionCount": 30, "durationState": "official", "sourceUrl": "https://www.dailystudy.com/branches/a_daechi/guide/contents/4", "note": "1회 보유 시험지 범위"}, "wm-middle22-basic-mixed-r02": {"branch": "대치", "durationState": "official", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "교시 사이", "totalWindowMinutes": 160, "officialRestRowMinutes": 10, "unlabelledInterSectionMinutes": 10, "scope": "중2-1 대수 기본형 / 중1-2 기하 심화형 · 통계 제외", "sourceUrl": "https://blog.naver.com/wonmath563/224470731361", "checkedAt": "2026-11-16", "note": "2026년12월 편입 공지의 시작·종료 시각과 교시간격을 적용. 교시간격20분은 공식 휴식행10분과 구분한다."}, "wm-middle22-basic-mixed-r03": {"branch": "대치", "durationState": "official", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "교시 사이", "totalWindowMinutes": 160, "officialRestRowMinutes": 10, "unlabelledInterSectionMinutes": 10, "scope": "중2-1 대수 기본형 / 중1-2 기하 심화형 · 통계 제외", "sourceUrl": "https://blog.naver.com/wonmath563/224470731361", "checkedAt": "2026-11-16", "note": "최신 공식 교시 시각을 기준으로 각70분·교시 사이20분·총160분을 적용. 원문휴식행10분과미설명10분을 구분한다."}, "wm-middle22-basic-mixed-r04": {"branch": "대치", "durationState": "official", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "교시 사이", "totalWindowMinutes": 160, "officialRestRowMinutes": 10, "unlabelledInterSectionMinutes": 10, "scope": "중2-1 대수 기본형 / 중1-2 기하 심화형 · 통계 제외", "sourceUrl": "https://blog.naver.com/wonmath563/224470731361", "checkedAt": "2026-11-16", "note": "최신 공식 교시 시각을 기준으로 각70분·교시 사이20분·총160분을 적용. 원문휴식행10분과미설명10분을 구분한다."}, "wm-middle22-basic-mixed-final": {"branch": "대치", "durationState": "official", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "교시 사이", "totalWindowMinutes": 160, "officialRestRowMinutes": 10, "unlabelledInterSectionMinutes": 10, "scope": "중2-1 대수 기본형 / 중1-2 기하 심화형 · 통계 제외", "sourceUrl": "https://blog.naver.com/wonmath563/224470731361", "checkedAt": "2026-11-16", "note": "최신 공식 교시 시각을 기준으로 각70분·교시 사이20분·총160분을 적용. 원문휴식행10분과미설명10분을 구분한다."}, "wm-middle31-basic-r02": {"branch": "대치", "cohort": "2026년 10월 중3-1 기본반 편입", "scope": "중2-1 대수 심화형 / 중2-2 기하 심화형 · 확률 포함", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "휴식", "totalWindowMinutes": 160, "durationState": "official", "scopeRevisedAt": "2026-09-03", "sourceUrl": "https://blog.naver.com/wonmath563/224397883830", "checkedAt": "2026-11-17", "note": "2026년10월 WM31 공식 수정범위·각70분/휴식20분을 본문과 포스터로 재확인. 다음모집날짜는미확정."}, "wm-middle31-basic-r03": {"branch": "대치", "cohort": "2026년 10월 중3-1 기본반 편입", "scope": "중2-1 대수 심화형 / 중2-2 기하 심화형 · 확률 포함", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "휴식", "totalWindowMinutes": 160, "durationState": "official", "scopeRevisedAt": "2026-09-03", "sourceUrl": "https://blog.naver.com/wonmath563/224397883830", "checkedAt": "2026-11-17", "note": "11월17일 확인한2026년10월 WM31 공식 수정범위·각70분/휴식20분자료를바탕으로제작. 다음모집날짜는미확정."}, "wm-middle31-basic-r04": {"branch": "대치", "cohort": "2026년 10월 중3-1 기본반 편입", "scope": "중2-1 대수 심화형 / 중2-2 기하 심화형 · 확률 포함", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "휴식", "totalWindowMinutes": 160, "durationState": "official", "scopeRevisedAt": "2026-09-03", "sourceUrl": "https://blog.naver.com/wonmath563/224397883830", "checkedAt": "2026-11-17", "note": "11월17일 확인한2026년10월 WM31 공식 수정범위·각70분/휴식20분자료를바탕으로제작. 다음모집날짜는미확정."}, "wm-middle31-basic-final": {"branch": "대치", "cohort": "2026년 10월 중3-1 기본반 편입", "scope": "중2-1 대수 심화형 / 중2-2 기하 심화형 · 확률 포함", "durationMinutes": 140, "questionCount": 50, "sectionCounts": {"ALG": 25, "GEO": 25}, "sectionMinutes": {"ALG": 70, "GEO": 70}, "breakMinutes": 20, "pauseLabel": "휴식", "totalWindowMinutes": 160, "durationState": "official", "scopeRevisedAt": "2026-09-03", "sourceUrl": "https://blog.naver.com/wonmath563/224397883830", "checkedAt": "2026-11-17", "note": "11월17일 확인한2026년10월 WM31 공식 수정범위·각70분/휴식20분자료를바탕으로제작. 다음모집날짜는미확정."}},
    courses: {
      "SH:high-selection": {
        branch: "대치", cohort: "2026년 고등과정 시작반 편입",
        scope: "중등 1~3과정", durationMinutes: 110, questionCount: null,
        durationState: "owner-confirmed", durationConfirmedAt: "2026-11-06", mockDurationMinutes: 110,
        sourceUrl: "https://blog.naver.com/sharpedu/224086447021",
        note: "대치 고등 시작반 · 110분"
      },
      "DP:middle-entry": {
        branch: "대치 초등관", cohort: "중1 시작 대비 연습 세트",
        scope: "초등 5·6학년 누적", scopeState: "practice",
        durationMinutes: null, mockDurationMinutes: 150, questionCount: null,
        durationState: "practice", sourceUrl: "https://blog.naver.com/dpmath/224426273445",
        checkedAt: "2026-12-03", note: "150분은 연습용 타이머이며 공식 시험 시간이 아닙니다."
      },
      "DP:middle11-transfer": {
        branch: "대치 중등관", cohort: "중1-1 중간 편입 연습 세트",
        scope: "중1-1 · 회차별 연습 범위 확인", scopeState: "practice",
        durationMinutes: null, mockDurationMinutes: 150, questionCount: 30,
        durationState: "practice", sourceUrl: "https://blog.naver.com/dpmath/224408399028",
        checkedAt: "2026-12-03", note: "150분은 연습용 타이머입니다. 실제 반의 모집 범위·시험 시간은 지원 시점의 대치 공지에서 확인하세요."
      },
      "DP:middle-transfer": {
        branch: "대치 중등관", cohort: "중2-2 편입 대비 보유 원본 재구성",
        scope: "중1-1~중2-1 전 범위(일차함수까지)", scopeState: "source-paper",
        durationMinutes: null, mockDurationMinutes: 150, questionCount: 30, durationState: "practice",
        sourceUrl: "https://blog.naver.com/dpmath/224408399028",
        note: "이 원본 재구성 시험의 150분은 연습용 시간입니다. 공식 시험 시간과 실제 입반 범위는 지원 시점의 대치 공지에서 확인하세요."
      },
      "DP:common1-basic": {
        branch: "대치 중등관", cohort: "현 초6 · 2026년 12월 10일 개강",
        scope: "중2·중3 전 과정", durationMinutes: 150, questionCount: 30,
        durationState: "official",
        sourceUrl: "https://blog.naver.com/dpmath/224407474293",
        note: "대치 중등관 · 현 초6 · 12월 개강"
      },
      "WM:middle21-basic": {
        branch: "대치", cohort: "2026년 10월 개강",
        scope: "중1 대수·기하 · 통계 제외", durationMinutes: 140,
        questionCount: 50, sectionCounts: { ALG: 25, GEO: 25 },
        sectionMinutes: { ALG: 70, GEO: 70 }, breakMinutes: 20,
        durationState: "official",
        sourceUrl: "https://blog.naver.com/wonmath563/224393421982",
        note: "대치 · 2026년 10월 개강 기준 · 휴식 20분 별도"
      },
      "WM:middle22-basic": {
        branch: "대치", cohort: "2026년 9월 중2-2 기본반 편입",
        scope: "중2-1 대수 기본형 / 중1-2 기하 심화형 · 통계 제외",
        durationMinutes: 140, questionCount: 50,
        sectionCounts: { ALG: 25, GEO: 25 }, sectionMinutes: { ALG: 70, GEO: 70 }, breakMinutes: 10,
        durationState: "official", checkedAt: "2026-11-15",
        sourceUrl: "https://blog.naver.com/wonmath563/224364373777",
        note: "대치 · 2026년 9월 편입전형 기준 · 휴식 10분 별도"
      },
      "WM:middle31-basic": {
        branch: "대치", cohort: "2026년 10월 중3-1 기본반 편입",
        scope: "중2-1 대수 심화형 / 중2-2 기하 심화형 · 확률 포함",
        durationMinutes: 140, questionCount: 50,
        sectionCounts: { ALG: 25, GEO: 25 }, sectionMinutes: { ALG: 70, GEO: 70 }, breakMinutes: 20,
        durationState: "official", checkedAt: "2026-11-15", scopeRevisedAt: "2026-09-03",
        sourceUrl: "https://blog.naver.com/wonmath563/224397883830",
        note: "대치 · 2026년 10월 편입전형의 수정 범위 · 휴식 20분 별도"
      },
      "WM:common1-basic": {
        branch: "대치", cohort: "2026년 12월 개강",
        scope: "중2-1·중3-1 대수 / 중2-2·중3-2 기하 · 확률 포함",
        durationMinutes: 180, questionCount: 50,
        sectionCounts: { ALG: 25, GEO: 25 }, sectionMinutes: { ALG: 90, GEO: 90 }, breakMinutes: 20,
        durationState: "official",
        sourceUrl: "https://blog.naver.com/wonmath563/224443076138",
        note: "대치 · 2026년 12월 개강 기준 · 중2-1 입반 시험과 구분"
      },
      "ED:middle1": {
        branch: "대치 초등관", cohort: "보유 중1(1-1) 신규 시작반 대비",
        scope: "초5·초6 전 과정", durationMinutes: 100, questionCount: 30,
        durationState: "official", checkedAt: "2026-11-15",
        sourceUrl: "https://blog.naver.com/edenmath/224367798692",
        note: "초등관 1-1 신규 개강 안내 기준"
      },
      "ED:high-advance": {
        branch: "대치", cohort: "2026년 12월 공통수학1 기본반 개강",
        scope: "중2·중3 전 과정", durationMinutes: 100, questionCount: 30,
        sectionCounts: { ALG: 20, GEO: 10 }, durationState: "official",
        sourceUrl: "https://blog.naver.com/edenmath/224434054175",
        note: "대치 · 2026년 12월 공통수학1 기본반 기준"
      },
      "DG:pre-high1": {
        branch: "대치", cohort: "2027 예비고1",
        scope: "공통수학1 + 공통수학2 전 범위", scopeState: "official", checkedAt: "2026-11-26", durationMinutes: 90, questionCount: 30,
        durationState: "official",
        sourceUrl: "https://apply.dailystudy.com/entrance-test/info/?academy=master&grade=H1",
        durationSourceUrl: "https://www.dailystudy.com/branches/a_daechi/guide/contents/4",
        note: "대치 · 2027 예비고1 기준"
      },
      "DG:middle1": {
        branch: "대치 초등관", cohort: "보유 중1 시작반 1·2회 및 최종회",
        scope: "초5·초6 누적", scopeState: "source-paper",
        durationMinutes: 70, questionCount: 30, durationState: "official",
        sourceUrl: "https://www.dailystudy.com/branches/a_daechi/guide/contents/4",
        note: "초등관 보유 시험지 기준 · 2027 예비중1 A·B형과 구분"
      },
      "SM:common1-basic": {
        branch: "대치 본관", cohort: "2026년 10월 예비중1 공통수학1 기본반 개강",
        scope: "중2-2·중3-1·중3-2", durationMinutes: 180, questionCount: 30,
        durationState: "official",
        sourceUrl: "https://blog.naver.com/won1934/224405763544",
        note: "대치 본관 · 예비중1 공통수학1 기본반 기준"
      }
    },
    branchChecks: [
      { programId: "DP", branch: "분당", scope: "공통수학1 기본반: 중2-1~중3-2 · 다른 반은 진도표·종료 단원별 확인", durationMinutes: 150,
        durationScope: "중2-1부터 대수까지 · 미적분1 포함 시험은 180분",
        sourceUrl: "https://blog.naver.com/dpmath/224416048124" },
      { programId: "DG", branch: "분당", scope: null, durationMinutes: null,
        state: "no-published-range", sourceUrl: "https://apply.dailystudy.com/entrance-test/info/?academy=bundang",
        note: "예비고1(현재 중3) 공식 범위 조회에 등록값 없음 · 대치 수치를 분당에 적용하지 않음" }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
