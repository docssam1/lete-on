(function () {
  'use strict';
  const blog = (channel, post) => `https://blog.naver.com/${channel}/${post}`;
  const hwangsoTransfer = blog('sharpedu', '224490137775');
  const hwangsoSpring = blog('sharpedu', '224128258159');
  const hwangsoWinter = blog('sharpedu', '224439024904');
  const dolpaElementary = blog('dpmath', '224426273445');
  const dolpaZero = blog('dpmath', '224426268104');
  const dolpaMiddle = blog('dpmath', '224486234102');
  const dolpaRegular = blog('dpmath', '224407474293');
  const wonSpring = blog('wonmath563', '224197030556');
  const wonSummer = blog('wonmath563', '224286803269');
  const wonAutumn = blog('wonmath563', '224393421982');
  const wonMiddle21 = blog('wonmath563', '224495081082');
  const wonAlgebra = blog('wonmath563', '224440523829');
  const edenElementary = blog('edenmath', '224494980005');
  const edenMiddle = blog('edenmath', '224477060089');
  const edenCommon1Test = blog('edenmath', '224459090480');
  const dkBlog = blog('dkmath_', '').replace(/\/$/, '');
  const dkWinter = blog('dkmath_', '224446805669');
  const dkTimetable = blog('dkmath_', '224471620783');
  const deepGuide = 'https://www.dailystudy.com/branches/a_daechi/guide/contents/4';
  const deepElementary = 'https://www.dailystudy.com/branches/a_daechi/curriculum/contents/12';
  const deepRegular = 'https://www.dailystudy.com/branches/a_daechi/notice/board/1/303581';
  const deepBooking = 'https://apply.dailystudy.com/entrance-test/info/?academy=master';
  const saengsuPlacement = blog('won1934', '224484046937');
  const saengsuWinter = blog('won1934', '224469466415');
  const saengsuMiddle = blog('won1934', '224469461138');
  const wonCommon2January = blog('wonmath563', '224104171070');
  const sh = (date, grades, detail = '') => ({date: '2027-' + date, grades, detail});
  const entry = (date, grades = [], detail = '') => ({date, grades, detail});
  const start = (date, grades = [], detail = '', url = '') => ({date, grades, detail, url});
  const elementary456 = ['초4','초5','초6'];
  const elementary56 = ['초5','초6'];
  const dolpaGrades = ['초3','초4','초5','초6','중1'];
  const dolpaRegularEvents = ['2026-11-28', '2026-11-29'].map(date => entry(date, ['초6']));
  const dolpaRegularStart = [start('2026-12-10', ['초6'], '순차 개강 · 시험 11/28·29')];
  function dolpaRegularRow(label) {
    return {label, type: '신입', url: dolpaRegular, events: dolpaRegularEvents, starts: dolpaRegularStart,
      walkIn: {...walkIn('2026-12-05', ['초6'], '잔여석에 한해 추가 시험', '2026-12'), url: dolpaRegular}};
  }
  const edenStarts = (records) => records.map(([date, grades, detail]) => start(date, grades, detail, edenMiddle));
  const deepStart = (label, grade, test, begins, detail = '') => ({
    label, type: '신입', url: deepRegular, grades: [grade], feature: false,
    events: [entry(test, [grade], detail)], starts: [start(begins, [grade])]
  });
  const shTransfer = (label, events) => ({label, type: '편입', url: hwangsoTransfer, events});
  const walkIn = (from, grades, detail, through = '') => ({from, through, grades, detail});
  const rows = {
    'SH:elementary-entry': {
      label: '초등 시작반', type: '신입', url: hwangsoWinter, grades: ['초2','초3'],
      events: [{...entry('2026-02-01'), url: hwangsoSpring}, entry('2026-11-01')],
      starts: [start('2026-03-03', [], '시험 2/1', hwangsoSpring), start('2026-12-01', [], '시험 11/1')]
    },
    'SH:middle-entry': {
      label: '중등 시작반', type: '신입', url: hwangsoWinter,
      grades: ['초3','초4','초5'],
      events: [{...entry('2026-01-31', [], '초5는 프라임'), url: hwangsoSpring}, entry('2026-10-31', [], '초5는 프라임')],
      starts: [start('2026-03-03', [], '시험 1/31', hwangsoSpring), start('2026-12-01', [], '시험 10/31')]
    },
    'SH:elementary42-transfer': shTransfer('초등 4-2 시작반', [
      sh('02-13', ['초2','초3'], '일품'), sh('05-08', ['초3','초4'], '일품')
    ]),
    'SH:elementary51-transfer': shTransfer('초등 5-1 시작반', [
      sh('03-20', ['초3','초4'], '실력·심화'), sh('05-15', ['초3','초4'], '일품'),
      sh('06-12', ['초3','초4'], '실력·심화'), sh('08-14', ['초3','초4'], '일품')
    ]),
    'SH:elementary52-transfer': shTransfer('초등 5-2 시작반', [
      sh('08-07', ['초3','초4'], '일품'), sh('11-13', ['초3','초4'], '일품')
    ]),
    'SH:elementary61-transfer': shTransfer('초등 6-1 시작반', [
      sh('02-20', ['초3','초4'], '일품'), sh('07-10', ['초3','초4'], '실력·심화'),
      sh('10-16', ['초3','초4'], '실력·심화'), sh('11-06', ['초3','초4'], '일품')
    ]),
    'SH:middle-transfer': shTransfer('중등 시작반', [
      sh('01-30', ['초3','초4','초5'], '초5는 프라임'), sh('05-08', ['초4','초5'], '프라임·어드밴스'),
      sh('08-07', ['초4','초5'], '프라임·어드밴스'), sh('10-30', ['초3','초4','초5'], '초5는 프라임')
    ]),
    'SH:middle2-transfer': shTransfer('중등 2과정 시작반', [
      sh('02-20', ['초4','초5'], '프라임·어드밴스'), sh('05-22', ['초4','초5','초6'], '초6는 프라임'),
      sh('08-14', ['초4','초5','초6'], '초6는 프라임'), sh('11-13', ['초4','초5'], '프라임·어드밴스')
    ]),
    'SH:middle3-transfer': shTransfer('중등 3과정 시작반', [
      sh('01-23', ['초4','초5'], '프라임·어드밴스·에센스'), sh('04-24', ['초5','초6'], '프라임·어드밴스'),
      sh('07-17', ['초5','초6'], '프라임·어드밴스'), sh('10-23', ['초4','초5','초6'], '초6는 프라임')
    ]),
    'SH:high-selection': shTransfer('고등과정 시작반', [
      sh('02-20', ['초5'], '기본정석 LIGHT·PLUS'), sh('03-27', ['초5','초6'], '실력정석'),
      sh('05-22', ['초5','초6'], '기본정석 LIGHT·PLUS·실력정석'), sh('08-21', ['초5','초6'], '기본정석 LIGHT·PLUS·실력정석'),
      sh('11-20', ['초5','초6'], '기본정석 LIGHT·PLUS'), sh('12-18', ['초4','초5'], '실력정석')
    ]),
    'SH:high-transfer': {type: '편입', url: hwangsoTransfer},
    'DP:elementary-placement': {
      label: '초등관 입반', type: '입반', url: dolpaElementary,
      starts: [start('2026-12-03', dolpaGrades, '순차 개강 · 11/14부터 응시')],
      walkIn: walkIn('2026-11-14', dolpaGrades, '월~토 14~18시 · 반별 결원 확인', '2026-12')
    },
    'DP:middle1': {type: '신입', url: dolpaElementary},
    'DP:zero-placement': {
      label: '제로관 입반', type: '입반', url: dolpaZero,
      starts: [start('2026-12-03', dolpaGrades, '순차 개강 · 11/14부터 응시')],
      walkIn: walkIn('2026-11-14', dolpaGrades, '월~토 14~18시 · 반별 결원 확인', '2026-12')
    },
    'DP:common1-basic': dolpaRegularRow('공통수학1 기본 · 중등관'),
    'DP:common1-skill-regular': dolpaRegularRow('공통수학1 실력 · 중등관'),
    'DP:common2-advanced-regular': dolpaRegularRow('공통수학2 심화 · 중등관'),
    'DP:algebra-basic-regular': dolpaRegularRow('대수 기본 · 중등관'),
    'DP:middle11-transfer': {type: '편입', url: dolpaMiddle},
    'DP:middle-transfer': {type: '편입', url: dolpaMiddle, walkIn: walkIn('', [], '월~토 15~18시 · 방문 전날 결원과 범위 확인')},
    'WM:middle21-basic': {
      type: '신입', url: wonMiddle21,
      match: /중2\s*[-·]\s*1\s*기본/,
      events: [
        entry('2026-12-23', ['초3','초4','초5'], '예비 초4~6 · 16:00~18:40'),
        {...entry('2026-03-23', elementary456), url: wonSpring},
        {...entry('2026-06-17', ['초4','초5']), url: wonSummer},
        {...entry('2026-09-30', ['초4','초5']), url: wonAutumn}
      ],
      starts: [
        start('2027-01-04', ['초3','초4','초5'], '예비 초4~6 · 시험 12/23'),
        start('2026-04-02', elementary456, '시험 3/23', wonSpring), start('2026-04-03', elementary456, '', wonSpring),
        start('2026-07-02', ['초4','초5'], '시험 6/17', wonSummer), start('2026-07-03', ['초4','초5'], '', wonSummer),
        start('2026-10', ['초4','초5'], '시험 9/30', wonAutumn)
      ]
    },
    'WM:middle22-basic': {type: '편입', url: blog('wonmath563', '224470731361'), match: /중2\s*[-·]\s*2\s*기본/, events: [entry('2026-12-02', ['초4','초5'])],
      starts: [start('2026-12-08', ['초4','초5'])]},
    'WM:middle31-basic': {
      type: '편입', url: blog('wonmath563', '224397883830'), match: /중3\s*[-·]\s*1\s*기본/,
      events: [entry('2026-10-09', elementary456)], starts: [start('2026-10-16', elementary456)]
    },
    'WM:middle2-dual': {
      type: '편입', match: /중2\s*[-·]?\s*심화\s*듀얼/, url: blog('wonmath563', '224429755520'),
      events: [entry('2026-11-04', ['초3','초4','초5'])], starts: [start('2026-11-12', ['초3','초4','초5'])]
    },
    'WM:middle-transfer': {type: '편입'},
    'WM:common1-basic': {
      type: '신입', match: /공(?:통수학|수)\s*1\s*기본/, url: blog('wonmath563', '224443076138'),
      events: [entry('2026-11-14', elementary456), entry('2026-11-15', elementary456)],
      starts: [start('2026-12-03', elementary456, '화목반 · 시험 11/14·15'), start('2026-12-04', elementary456, '월금반')]
    },
    'WM:common2-basic': {
      type: '편입', match: /공(?:통수학|수)\s*2\s*기본/, url: blog('wonmath563', '224391221213'),
      events: [entry('2026-10-05'),
        {...entry('2026-01-08', elementary56), url: wonCommon2January},
        {...entry('2026-03-25'), url: blog('wonmath563', '224190940477')},
        {...entry('2026-07-08'), url: blog('wonmath563', '224304961348')}],
      starts: [start('2026-01-19', elementary56, '시험 1/8', wonCommon2January),
        start('2026-01-20', elementary56, '', wonCommon2January)]
    },
    'WM:high-dual': {
      type: '편입', match: /실력\s*공(?:통수학|수).*듀얼/, url: blog('wonmath563', '224392477146'),
      events: [entry('2026-10-05', [], '초등 대상'), entry('2026-10-14', ['중1'])],
      starts: [start('2026-10-12', [], '초등반'), start('2026-10-13', [], '초등반'),
        start('2026-10-23', ['중1'], '중1반'), start('2026-10-24', ['중1'], '중1반')]
    },
    'WM:algebra-basic': {
      type: '편입', url: wonAlgebra, events: [entry('2026-11-11', ['중1'], '초등도 응시 · 세부 학년 문의')],
      starts: [start('2026-11-23', [], '초등반'), start('2026-11-24', [], '초등반'),
        start('2026-12-14', ['중1'], '시험 11/11'), start('2026-12-15', ['중1'])]
    },
    'WM:algebra-direct': {
      type: '편입', url: wonAlgebra, events: [entry('2026-11-11', ['중1'], '초등도 응시 · 세부 학년 문의')],
      starts: [start('2026-12-15', ['중1'], '시험 11/11')]
    },
    'ED:middle1': {
      type: '신입', url: edenElementary, match: /(?:중1\s*시작|1\s*-\s*1\s*신규)/,
      events: [entry('2026-12-13', ['초4'], '10:00 / 12:30 / 15:00')],
      starts: ['2026-12-31','2027-01-01','2027-01-02'].map(date => start(date, ['초4'], '시험 12/13'))
    },
    'ED:middle12': {
      label: '초등관 중1-2', type: '편입', url: edenElementary,
      starts: ['2026-12-21','2026-12-22'].map(date => start(date, ['초4','초5'], '개강 전 시험은 개별 안내'))
    },
    'ED:middle21': {
      label: '초등관 중2-1', type: '편입', url: edenElementary,
      starts: ['2027-01-05','2027-01-06','2027-01-08'].map(date => start(date, ['초4','초5'], '개강 전 시험은 개별 안내'))
    },
    'ED:middle31': {
      label: '초등관 중3-1', type: '편입', url: edenElementary,
      starts: [start('2026-12-31', elementary56, '신규 개강반 · 전화 예약')]
    },
    'ED:high-advance': {
      type: '입반', grades: elementary56, match: /공(?:통수학|수)\s*1\s*기본/,
      url: edenCommon1Test, events: [entry('2026-11-29', elementary56)],
      starts: edenStarts([['2026-12-14', elementary56, '시험 11/29'], ['2026-12-15', elementary56]])
    },
    'ED:common1-skill': {starts: edenStarts([['2026-11-28',['초6']], ['2026-11-30',['초6']], ['2026-12-29',['초6']]])},
    'ED:common2-basic': {starts: edenStarts([['2026-11-30',['초6']], ['2026-12-03',['초6']], ['2026-12-05',['초6']]])},
    'ED:common2-skill': {starts: edenStarts([['2026-11-17',['초6']], ['2026-11-20',['초6']], ['2027-01-05',['중1']], ['2027-01-08',['중1']]])},
    'ED:algebra-basic': {starts: edenStarts([['2026-12-21',['초6','중1']], ['2026-12-23',['중1']], ['2026-12-29',['초6']]])},
    'ED:calculus1-skill': {starts: edenStarts([['2026-12-31',['중2']], ['2027-01-04',['중2']], ['2027-01-09',['중2']], ['2027-01-12',['중1']]])},
    'ED:algebra-calculus1-high': {starts: edenStarts([['2027-01-04',['중1']]])},
    'ED:calculus2-basic': {starts: edenStarts([['2027-01-06',['중2']], ['2027-01-07',['중2']]])},
    'ED:calculus2-high': {starts: edenStarts([['2026-12-22',['중2']]])},
    'ED:probability-integrated': {starts: edenStarts([['2027-01-01',['중2']]])},
    'DG:elementary': {
      label: '초등관 정규반', type: '신입', url: deepRegular,
      grades: elementary456, feedGrades: elementary456,
      regular: {months: [2,5,8,11], url: deepGuide},
      events: [entry('2026-11-14', ['초3','초4','초5']), entry('2026-11-15', ['초3','초4','초5'])],
      starts: [start('2026-11-30', ['초3','초4','초5'])]
    },
    'DG:middle1': {
      type: '신입', grades: ['초6'], url: deepRegular,
      events: [entry('2026-11-01', ['초6'], '13:00'), {...entry('2025-11-02'), url: 'https://www.youtube.com/watch?v=EcR_vnhV8g0'}],
      starts: [start('2026-11-30', ['초6'], '시험 11/1'),
        start('2025-12-01', ['초6'], '시험 11/2', 'https://www.youtube.com/watch?v=EcR_vnhV8g0')]
    },
    'DG:middle2-regular': deepStart('예비 중2 정규반', '중1', '2026-12-12', '2026-12-16', '12/12부터'),
    'DG:middle3-regular': deepStart('예비 중3 정규반', '중2', '2026-12-12', '2026-12-16', '12/12부터'),
    'DG:level-entry': {label: '중·고등부 레벨 입학', type: '입반', url: deepBooking, feedGrades: ['중1','중2','중3','고1','고2','고3']},
    'DG:pre-high1': deepStart('예비고1 입학', '중3', '2026-11-08', '2026-11-30'),
    'DG:high2-regular': deepStart('예비 고2 정규반', '고1', '2026-12-19', '2026-12-17'),
    'DG:high3-regular': deepStart('예비 고3 정규반', '고2', '2026-12-19', '2026-12-24'),
    'SM:common1-basic': {
      type: '신입', grades: ['초6'], url: saengsuWinter,
      events: [entry('2026-11-28'), entry('2026-11-29')],
      starts: [start('2026-12-02', [], '시험 11/28·29')]
    },
    'SM:middle-regular': {
      label: '생크 중등 정규반', type: '입반', url: saengsuMiddle,
      events: [entry('2026-11-28'), entry('2026-11-29')],
      starts: [start('2026-12-02', [], '시험 11/28·29')]
    },
    'SM:common2': {type: '입반', url: saengsuPlacement,
      walkIn: walkIn('', ['초6'], '예비 중1 정규반 · 진도와 결원 상담')},
    'SM:regular-transfer': {
      label: '정규반 입반·편입', type: '편입', url: saengsuPlacement,
      walkIn: walkIn('', [], '수시 응시 · 진도와 결원은 상담실 확인')
    },
    'DK:common1-basic': {
      type: '신입', url: dkWinter, grades: ['초6'], match: /공(?:통수학|수)\s*1\s*기본/,
      events: [entry('2026-11-29', ['초6'], '10:00 / 12:30 / 15:00')],
      starts: [start('2026-12-14', ['초6'], '월금반 · 시험 11/29'), start('2026-12-16', ['초6'], '수토반')]
    }
  };

  // Information-only entries stay outside the exam assignment catalog.
  const elementaryGuide = {
    id: 'elementary', label: '초등관', scope: '초등수학 입학테스트 · 30문항 · 70분',
    admission: {
      branch: '대치', checkedAt: '2026-12-04', level: '학년과 반별 모집 공지 확인',
      entryScope: '응시 범위는 시기별 공지로 안내',
      schedule: '2·5·8·11월 중순 · 사전 예약',
      links: [
        {label: '초등관 교육과정', url: deepElementary, note: '초등부 수학 수업 안내'},
        {label: '대치 초등관 시험 안내', url: deepGuide, note: '응시 방법 · 30문항 · 70분'},
        {label: '초등관 정규 입학 공지', url: deepRegular, note: '2027학년도 대치 정규 모집'}
      ]
    }
  };
  const dk = {
    code: 'DK', shortName: 'DK수학', publicName: 'DK수학학원', infoOnly: true,
    channel: {label: 'DK수학학원 공식 블로그', url: dkBlog, status: 'verified'},
    courses: [{
      id: 'common1-basic', label: '공통수학1 기본반', scope: '초6 신규반 · 중2·중3 대수·기하 · 30문항 · 120분',
      admission: {
        branch: '대치 중등관', checkedAt: '2026-12-04', level: '초6 신규 정규반',
        entryScope: '중2·중3 대수와 기하', schedule: '11/29 시험 · 12/14(월금반)·12/16(수토반) 개강',
        links: [
          {label: '12월 신규반 입반 안내', url: dkWinter, note: '시험일·범위·개강일 확인'},
          {label: '중등관 정규반 시간표', url: dkTimetable, note: '학년별 정규반 안내'}
        ]
      }
    }]
  };
  const programCatalog = globalThis.HIGHSELECT_ACADEMY_ENGAGEMENT?.programs;
  if (programCatalog) {
    globalThis.HIGHSELECT_PROMO_PROGRAMS = [
      ...programCatalog.map(program => program.code === 'DG' ?
        {...program, courses: [elementaryGuide, ...program.courses]} : program),
      dk
    ];
  }

  globalThis.HIGHSELECT_ADMISSION_CALENDAR = {
    rows,
    // This recruitment cycle uses the incoming grades in the booking system.
    bookingCycles: [{sourceId: 'dg-daechi-tests', month: '2026-12', grades: {
      중2: '중1', 중3: '중2', 고2: '고1', 고3: '고2'
    }}],
    publicationDates: {[hwangsoTransfer]: '2026-11-24', [wonMiddle21]: '2026-11-27', [edenElementary]: '2026-11-27'},
    channels: {
      SH: blog('sharpedu',''), DP: dolpaMiddle, WM: blog('wonmath563',''),
      ED: edenMiddle, DG: deepBooking, SM: saengsuPlacement, DK: dkBlog
    },
    additionalNotices: [
      {
        academy: 'WM', branch: '대치', category: 'seminar', url: wonMiddle21,
        title: '중2-1 기본반 사전설명회', publishedAt: '2026-11-27',
        eventDate: '2026-12-16', scheduleText: '12월 16일 오후 7시 30분 · 응시 예약자 대상'
      }
    ]
  };
})();
