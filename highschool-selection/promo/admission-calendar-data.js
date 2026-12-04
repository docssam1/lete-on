(function () {
  'use strict';
  const blog = (channel, post) => `https://blog.naver.com/${channel}/${post}`;
  const hwangsoTransfer = blog('sharpedu', '224490137775');
  const hwangsoSpring = blog('sharpedu', '224128258159');
  const hwangsoWinter = blog('sharpedu', '224439024904');
  const dolpaElementary = blog('dpmath', '224426273445');
  const dolpaZero = blog('dpmath', '224426268104');
  const dolpaMiddle = blog('dpmath', '224486234102');
  const wonMiddle21 = blog('wonmath563', '224495081082');
  const wonAlgebra = blog('wonmath563', '224440523829');
  const edenElementary = blog('edenmath', '224494980005');
  const edenMiddle = blog('edenmath', '224477060089');
  const deepBooking = 'https://apply.dailystudy.com/entrance-test/info/?academy=master';
  const saengsuPlacement = blog('won1934', '224484046937');
  const sh = (date, grades, detail = '') => ({date: '2027-' + date, grades, detail});
  const entry = (date, grades = [], detail = '') => ({date, grades, detail});
  const shTransfer = (label, events) => ({label, type: '편입', url: hwangsoTransfer, events});
  const walkIn = (from, grades, detail, through = '') => ({from, through, grades, detail});
  const rows = {
    'SH:elementary-entry': {
      label: '초등 시작반', type: '신입', url: hwangsoWinter, grades: ['초2','초3'],
      events: [{...entry('2026-02-01'), url: hwangsoSpring}, entry('2026-11-01')]
    },
    'SH:middle-entry': {
      label: '중등 시작반', type: '신입', url: hwangsoWinter,
      grades: ['초3','초4','초5'],
      events: [{...entry('2026-01-31', [], '초5는 프라임'), url: hwangsoSpring}, entry('2026-10-31', [], '초5는 프라임')]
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
      walkIn: walkIn('2026-11-14', ['초3','초4','초5','초6','중1'], '월~토 14~18시 · 반별 결원 확인', '2026-12')
    },
    'DP:middle1': {type: '신입', url: dolpaElementary},
    'DP:zero-placement': {
      label: '제로관 입반', type: '입반', url: dolpaZero,
      walkIn: walkIn('2026-11-14', ['초3','초4','초5','초6','중1'], '월~토 14~18시 · 반별 결원 확인', '2026-12')
    },
    'DP:common1-basic': {type: '신입', grades: ['초6'], url: blog('dpmath', '224407474293')},
    'DP:middle11-transfer': {type: '편입', url: dolpaMiddle},
    'DP:middle-transfer': {type: '편입', url: dolpaMiddle, walkIn: walkIn('', [], '월~토 15~18시 · 방문 전날 결원과 범위 확인')},
    'WM:middle21-basic': {
      type: '신입', url: wonMiddle21,
      match: /중2\s*[-·]\s*1\s*기본/,
      events: [
        entry('2026-12-23'),
        {...entry('2026-03-23'), url: blog('wonmath563', '224197030556')},
        {...entry('2026-06-17'), url: blog('wonmath563', '224286803269')},
        {...entry('2026-09-30'), url: blog('wonmath563', '224393421982')}
      ]
    },
    'WM:middle22-basic': {type: '편입', url: blog('wonmath563', '224470731361'), match: /중2\s*[-·]\s*2\s*기본/, events: [entry('2026-12-02')]},
    'WM:middle31-basic': {type: '편입', match: /중3\s*[-·]\s*1\s*기본/},
    'WM:middle2-dual': {type: '편입', match: /중2\s*[-·]?\s*심화\s*듀얼/, url: blog('wonmath563', '224429755520'), events: [entry('2026-11-04')]},
    'WM:middle-transfer': {type: '편입'},
    'WM:common1-basic': {
      type: '신입', match: /공(?:통수학|수)\s*1\s*기본/, url: blog('wonmath563', '224443076138'),
      events: [entry('2026-11-14'),entry('2026-11-15')]
    },
    'WM:common2-basic': {type: '편입', match: /공(?:통수학|수)\s*2\s*기본/, url: blog('wonmath563', '224391221213'), events: [entry('2026-10-05'),
      {...entry('2026-03-25'), url: blog('wonmath563', '224190940477')},
      {...entry('2026-07-08'), url: blog('wonmath563', '224304961348')}]},
    'WM:high-dual': {type: '편입', match: /실력\s*공(?:통수학|수).*듀얼/, url: blog('wonmath563', '224392477146'), events: [entry('2026-10-05')]},
    'WM:algebra-basic': {type: '편입', url: wonAlgebra, events: [entry('2026-11-11', ['중1'], '초등도 응시 · 세부 학년 문의')]},
    'WM:algebra-direct': {type: '편입', url: wonAlgebra},
    'ED:middle1': {type: '입반', url: edenElementary, match: /(?:중1\s*시작|1\s*-\s*1\s*신규)/},
    'ED:high-advance': {
      type: '입반', grades: ['초5','초6'], match: /공(?:통수학|수)\s*1\s*기본/,
      url: blog('edenmath', '224434054175'), events: [{...entry('2026-11-29'), url: blog('edenmath', '224459090480')}]
    },
    'DG:elementary-placement': {label: '초등부 입학테스트', type: '입반', url: deepBooking, feedGrades: ['초4','초5','초6']},
    'DG:middle1': {
      type: '신입', grades: ['초6'], url: 'https://www.youtube.com/watch?v=EcR_vnhV8g0',
      events: [entry('2025-11-02')]
    },
    'DG:level-entry': {label: '중·고등부 레벨 입학', type: '입반', url: deepBooking, feedGrades: ['중1','중2','중3','고1','고2','고3']},
    'DG:pre-high1': {
      type: '신입', grades: ['중3'], url: 'https://www.dailystudy.com/branches/a_daechi/notice/board/1/303563',
      months: [{year: 2026, month: 11}]
    },
    'SM:common1-basic': {
      type: '입반', grades: ['초6'], url: blog('won1934', '224469466415'),
      events: [entry('2026-11-28'), entry('2026-11-29')]
    },
    'SM:common2': {type: '입반', url: saengsuPlacement},
    'SM:regular-transfer': {
      label: '정규반 입반·편입', type: '편입', url: saengsuPlacement,
      walkIn: walkIn('', [], '수시 응시 · 진도와 결원은 상담실 확인')
    }
  };

  globalThis.HIGHSELECT_ADMISSION_CALENDAR = {
    rows,
    publicationDates: {[hwangsoTransfer]: '2026-11-24', [wonMiddle21]: '2026-11-27'},
    channels: {
      SH: blog('sharpedu',''), DP: dolpaMiddle, WM: blog('wonmath563',''),
      ED: edenMiddle, DG: deepBooking, SM: saengsuPlacement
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
