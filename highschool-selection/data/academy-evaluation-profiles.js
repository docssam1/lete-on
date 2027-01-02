(function (root, factory) {
  "use strict";
  const api = factory();
  root.HIGHSELECT_ACADEMY_EVALUATION_PROFILES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const profiles = Object.freeze({
    SH: Object.freeze({
      programId: "SH",
      displayName: "황소 고등",
      paperStyle: "중등 전 범위를 한 회차에 누적 배치하는 40문항 선발형",
      defaultDuration: "110분 · 우리 판매용 모의고사",
      difficultyFlow: "기본 정확도에서 복합 조건·도형 추론까지 누적 변별",
      reportTitle: "황소 고등 선발 진단",
      primaryAxes: Object.freeze(["중등 누적 영역", "학년·학기·단원", "세부유형", "난이도", "취약 유형 우선순위"]),
      evaluationCriteria: Object.freeze([
        "40문항 전체의 문항별 정확도와 풀이 구조 안정성을 함께 평가",
        "수·식, 함수·좌표, 평면·입체도형, 경우의 수·확률의 누적 균형을 평가",
        "편입은 기존 반의 결원을 채우는 시험이므로 지점·월·대상 과정의 현재 진도 범위를 각각 확인",
        "고등과정 배정은 기본정석 Light·기본정석 Plus·실력정석을 구분하되 동일 회차의 배정 근거가 있을 때만 표시",
        "공개 레벨 컷은 지점·과정·회차가 일치해 별도 승인된 경우에만 판정에 사용"
      ]),
      decisionPolicy: "현재 1회는 진단 우선이며 외부 레벨 컷을 자동 적용하지 않음"
    }),
    DP: Object.freeze({
      programId: "DP",
      displayName: "돌파",
      paperStyle: "입학·편입 종료 단원에 맞춘 30문항 과정별 시험형",
      defaultDuration: "회차별 실제 공지·원본 시간 분리",
      difficultyFlow: "초반 계산 정확도, 후반 조건 분기·그래프·조합 결합 변별",
      reportTitle: "돌파 입학·편입 진단",
      primaryAxes: Object.freeze(["지원 과정", "종료 단원 도달도", "전·후반 난도", "세부유형", "취약 유형 우선순위"]),
      evaluationCriteria: Object.freeze([
        "지원 과정명을 가장 먼저 확정하고 중1 과정, 공통수학1·2 기본/실력, 대수 기본, 중간 편입을 서로 다른 시험으로 평가",
        "초5·초6·중1 등의 응시 가능 학년은 자격 조건으로만 기록하고 문항 범위와 유형 분류에는 사용하지 않음",
        "편입형은 시작 학기명이 아니라 시험 범위가 끝나는 단원으로 관리",
        "공통수학1·2 기본, 공통수학1·2 실력, 대수 기본을 실제 과정별로 분리",
        "노동현 실력 모의고사는 원장반·상위 심화에 우선 사용하는 문항 풀로 두고 구과정 단원 매핑·정답 검수 후 다른 심화 세트에도 공유"
      ]),
      decisionPolicy: "실제 회차의 기준이 일치하고 승인된 경우에만 합격 판정"
    }),
    WM: Object.freeze({
      programId: "WM",
      displayName: "원수학",
      paperStyle: "지원 과정에 맞춰 대수와 기하를 분리하는 입학·승급형",
      defaultDuration: "과정별 공개 규격 분리",
      difficultyFlow: "기본 정석 안정성과 두 영역의 누적 공백을 독립 확인",
      reportTitle: "원수학 대수·기하 진단",
      primaryAxes: Object.freeze(["대수 수행률", "기하 수행률", "영역별 과락 위험", "단원·세부유형", "누적 공백"]),
      evaluationCriteria: Object.freeze([
        "전체 점수와 대수·기하 영역 점수를 분리 평가",
        "2026년 10월 중2-1 신입은 25+25·각70분, 12월 공통수학1 입학은 25+25·각90분으로 구분",
        "영역 최소 기준은 승인된 동일 회차에서만 표시"
      ]),
      decisionPolicy: "동일 과정·회차의 원본과 기준이 확인되기 전 합격 판정 잠금"
    }),
    ED: Object.freeze({
      programId: "ED",
      displayName: "이든",
      paperStyle: "공통수학1 기본반 입반은 중2·중3 전 과정의 대수 20문항·기하 10문항 서술형",
      defaultDuration: "100분 · 공식 공통수학1 기본반 입반 공지",
      difficultyFlow: "중등 대수·기하의 계산과 서술 과정을 함께 확인",
      reportTitle: "이든 공통수학1 기본반 입반 진단",
      primaryAxes: Object.freeze(["학년별 정답 수", "학기별 수행률", "단원 공백", "심화 연결", "재도전 우선순위"]),
      evaluationCriteria: Object.freeze([
        "중1 시작반은 초5·초6 전 과정의 서술형 30문항·100분으로 별도 평가",
        "공통수학1 기본반 입반은 중2·중3 전 과정, 대수 20·기하 10을 구분",
        "공식 FAQ의 대수 기본반 범위 예시는 공통수학1·2 실력이며 현재 중등 범위 2회와 구분",
        "익명 결과의 불합격 점수는 공식 커트라인으로 추정하지 않음"
      ]),
      decisionPolicy: "공식 공지의 서술 과정 검토·영역 균형 기준은 자동 합격 판정으로 바꾸지 않음"
    }),
    DG: Object.freeze({
      programId: "DG",
      displayName: "깊생",
      paperStyle: "대치 2027 예비고1 공통수학1·공통수학2 전 범위 입학 시험",
      defaultDuration: "대치 초등관70분 · 중고등90분",
      difficultyFlow: "이차함수와 여러 가지 부등식의 연결, 도형의 방정식까지 심화",
      reportTitle: "깊생 심화 연결 진단",
      primaryAxes: Object.freeze(["과정별 수행률", "개념 연결", "복합 조건", "세부유형", "심화 난도"]),
      evaluationCriteria: Object.freeze([
        "대치 2027 예비고1은 공통수학1과 공통수학2 전 범위로 평가",
        "여러 가지 부등식과 함수 해석의 연결 구조를 별도 평가",
        "원본 시험·답안 확보 전에는 공식 레벨 판정을 만들지 않음"
      ]),
      decisionPolicy: "대치 공식 문항 수·시간과 공개 범위를 사용하고 레벨 컷은 별도 확인"
    }),
    SM: Object.freeze({
      programId: "SM",
      displayName: "생수",
      paperStyle: "중2-2·중3-1·중3-2의 대수·기하를 다루는 30문항 입반 대비",
      defaultDuration: "180분 · 공통수학1 기본 입반",
      difficultyFlow: "2022 구판 모의 참고지의 유형 구조를 유지하되 조건 결합·풀이 단계·역추론을 강화",
      reportTitle: "생수 공통수학1 입반 진단",
      primaryAxes: Object.freeze(["대수 수행률", "기하 수행률", "학년·학기", "단원·세부유형", "난이도", "유사문제 준비도"]),
      evaluationCriteria: Object.freeze([
        "중2-2·중3-1·중3-2 범위를 연결하는 연습 구성을 점검",
        "2022 구판 모의 참고지 2회는 현행 공식 기출과 구분하고 범위 밖 문항은 대표본에서 제외",
        "현재 시험이 구판보다 어렵다는 사용자 직접 관찰은 제작 난도 보정에만 쓰고 학원 공식 발표로 표시하지 않음"
      ]),
      decisionPolicy: "2026년 10월 예비중1 공통수학1 기본반은 전체 응시생 성적순 선발이며 고정 20/30 기준을 적용하지 않음"
    })
  });

  const examOverrides = Object.freeze({
    "sh-selection-r01": Object.freeze({ scope: "중등 누적 40문항", duration: "110분", paperVariant: "황소 고등 선발 1회" }),
    "dp-middle1-entry": Object.freeze({ scope: "중1 과정 입학 · 초5-1~초6-2 누적", duration: "2시간 공개 사례", paperVariant: "돌파 중1 과정 입학" }),
    "dp-11-a-entry-r02": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 시작 대비 2회" }),
    "dp-11-s-entry-r02": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 시작 대비 2회" }),
    "dp-11-a-entry-r03": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 시작 대비 3회" }),
    "dp-11-s-entry-r03": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 시작 대비 3회" }),
    "dp-11-a-entry-r04": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 시작 대비 4회" }),
    "dp-11-a-entry-final": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 시작 대비 최종회" }),
    "dp-11-s-entry-r04": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 시작 대비 4회" }),
    "dp-11-s-entry-final": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 시작 대비 최종회" }),
    "dp-11-a-entry-r01": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 시작 대비 1회" }),
    "dp-11-s-entry-r01": Object.freeze({ scope: "초등 5·6학년 누적", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 시작 대비 1회" }),
    "dp-11-a-transfer-r02": Object.freeze({ scope: "중1-1 · 소인수분해~일차방정식 활용", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 중간 편입 대비 2회" }),
    "dp-11-s-transfer-r02": Object.freeze({ scope: "중1-1 · 소인수분해~일차방정식 활용", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 중간 편입 대비 2회" }),
    "dp-11-a-transfer-r03": Object.freeze({ scope: "중1-1 · 소인수분해~일차방정식 활용", duration: "연습시간 150분", paperVariant: "돌파 1-1 A 중1 중간 편입 대비 3회" }),
    "dp-11-s-transfer-r03": Object.freeze({ scope: "중1-1 · 소인수분해~정비례·반비례", duration: "연습시간 150분", paperVariant: "돌파 1-1 S 중1 중간 편입 대비 3회" }),
    "dp-middle2-2-transfer": Object.freeze({ scope: "중1-1~중2-1 전 범위(일차함수까지)", duration: "현재 회차 확인 필요", paperVariant: "돌파 중2-2 입반 대비" }),
    "dp-common1-entry-202405": Object.freeze({ scope: "중2-1~중3-2", duration: "회차 확인 필요", paperVariant: "돌파 공통수학1 입학" }),
    "wm-middle21-basic-entry-r01": Object.freeze({ scope: "중1 대수 20 + 중1 기하 20 · 통계 제외", duration: "각 50분 · 전체 전형 창 120분", paperVariant: "원수학 2026년 7월 중2-1 기본반 구 구성안 · 현행 50문항과 구분" }),
    "wm-algebra-geometry-diagnostic": Object.freeze({ scope: "중등대수 25 + 중등기하 25 목표", duration: "대수90분·기하90분 + 휴식20분 · 2026년 12월 공지", paperVariant: "원수학 대수·기하" }),
    "ed-middle1-entry": Object.freeze({ scope: "초5·초6 전 과정 · 서술형 30문항", duration: "100분", paperVariant: "이든 중1 시작" }),
    "ed-high-advance-entry": Object.freeze({ scope: "중2·중3 전 과정 · 대수 20 + 기하 10", duration: "100분", paperVariant: "이든 공통수학1 기본반 입반 대비" }),
    "sm-common1-entry": Object.freeze({ scope: "중2-2·중3-1·중3-2", duration: "180분", paperVariant: "생수형 공통수학1 입반 대비 추정 구성" })
  });

  function resolve(examId, programId) {
    const profile = profiles[String(programId || "")];
    if (!profile) return null;
    return Object.freeze({ profile, exam: examOverrides[String(examId || "")] || null });
  }

  return Object.freeze({ updatedAt: "2026-11-06", profiles, examOverrides, resolve });
});
