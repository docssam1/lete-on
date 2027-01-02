(function (root) {
  'use strict';
  // Only actual released editions belong to a course; academy identity alone
  // must never attach a paper from another level or an unprepared course.
  const courseByExam = {
    'sh-selection-r01':'SH:high-selection', 'sh-selection-r02':'SH:high-selection',
    'sh-selection-r03':'SH:high-selection', 'sh-selection-r04':'SH:high-selection',
    'sh-selection-r05':'SH:high-selection',
    'dp-11-a-entry-r01':'DP:middle1',
    'dp-11-s-entry-r01':'DP:middle1',
    'dp-11-a-entry-r02':'DP:middle1',
    'dp-11-s-entry-r02':'DP:middle1',
    'dp-11-a-entry-r03':'DP:middle1',
    'dp-11-s-entry-r03':'DP:middle1',
    'dp-11-a-entry-r04':'DP:middle1',
    'dp-11-a-entry-final':'DP:middle1',
    'dp-11-s-entry-r04':'DP:middle1',
    'dp-11-s-entry-final':'DP:middle1',
    'dp-11-a-transfer-r02':'DP:middle11-transfer',
    'dp-11-s-transfer-r02':'DP:middle11-transfer',
    'dp-11-a-transfer-r03':'DP:middle11-transfer',
    'dp-11-s-transfer-r03':'DP:middle11-transfer',
    'dp-11-a-transfer-r04':'DP:middle11-transfer',
    'dp-11-s-transfer-r04':'DP:middle11-transfer',
    'dp-11-a-transfer-final':'DP:middle11-transfer',
    'dp-11-s-transfer-final':'DP:middle11-transfer',
    'dp-middle22-transfer-r01':'DP:middle-transfer',
    'dp-middle22-transfer-r02':'DP:middle-transfer',
    'dp-middle22-transfer-r03':'DP:middle-transfer',
    'dp-middle22-transfer-r04':'DP:middle-transfer',
    'dp-middle22-transfer-final':'DP:middle-transfer',
    'dp-common1-v14-pilot':'DP:common1-basic', 'dp-common1-r02':'DP:common1-basic', 'dp-common1-r03':'DP:common1-basic', 'dp-common1-r04':'DP:common1-basic', 'dp-common1-final':'DP:common1-basic',
    'wm-middle21-basic-mixed-r01':'WM:middle21-basic', 'wm-middle21-basic-mixed-r02':'WM:middle21-basic',
    'wm-middle21-basic-mixed-r03':'WM:middle21-basic', 'wm-middle21-basic-mixed-r04':'WM:middle21-basic',
    'wm-middle21-basic-final':'WM:middle21-basic',
    'wm-middle22-basic-r01':'WM:middle22-basic', 'wm-middle22-basic-mixed-r02':'WM:middle22-basic', 'wm-middle22-basic-mixed-r03':'WM:middle22-basic', 'wm-middle22-basic-mixed-r04':'WM:middle22-basic', 'wm-middle22-basic-mixed-final':'WM:middle22-basic',
    'wm-middle31-basic-r01':'WM:middle31-basic', 'wm-middle31-basic-r02':'WM:middle31-basic', 'wm-middle31-basic-r03':'WM:middle31-basic', 'wm-middle31-basic-r04':'WM:middle31-basic', 'wm-middle31-basic-final':'WM:middle31-basic',
    'wm-common1-basic-r01':'WM:common1-basic', 'wm-common1-basic-r02':'WM:common1-basic',
    'wm-common1-basic-r03':'WM:common1-basic', 'wm-common1-basic-r04':'WM:common1-basic',
    'wm-common1-basic-final':'WM:common1-basic',
    'ed-middle1-authored-r01':'ED:middle1', 'ed-middle1-authored-r02':'ED:middle1', 'ed-middle1-authored-r03':'ED:middle1', 'ed-middle1-authored-r04':'ED:middle1', 'ed-middle1-authored-final':'ED:middle1',
    'ed-common1-basic-r01':'ED:high-advance', 'ed-common1-basic-r02':'ED:high-advance', 'ed-common1-basic-r03':'ED:high-advance', 'ed-common1-basic-r04':'ED:high-advance',
    'ed-common1-basic-final':'ED:high-advance',
    'dg-pre-high1-r01':'DG:pre-high1', 'dg-pre-high1-r02':'DG:pre-high1', 'dg-pre-high1-r03':'DG:pre-high1', 'dg-pre-high1-r04':'DG:pre-high1', 'dg-pre-high1-final':'DG:pre-high1',
    'dg-middle1-entry-r01':'DG:middle1', 'dg-middle1-entry-r02':'DG:middle1', 'dg-middle1-entry-r03':'DG:middle1', 'dg-middle1-entry-r04':'DG:middle1',
    'sm-pre-middle-common1-r01':'SM:common1-basic', 'sm-pre-middle-common1-r02':'SM:common1-basic', 'sm-pre-middle-common1-r03':'SM:common1-basic', 'sm-pre-middle-common1-r04':'SM:common1-basic', 'sm-pre-middle-common1-final':'SM:common1-basic', 'dg-middle1-entry-final':'DG:middle1'
  };
  function examsFor(program, course, exams) {
    return exams.filter(e => e.programId === program &&
      courseByExam[e.id] === program + ':' + course && ['released','pilot'].includes(e.mode));
  }
  function coursesFor(program, exams) {
    return program.courses.map(course => ({...course, exams:examsFor(program.code,course.id,exams)}))
      .sort((a,b) => Number(b.exams.length > 0) - Number(a.exams.length > 0));
  }
  function roundLabel(exam) {
    const round = exam.title.includes('최종') ? '최종(마무리)' : exam.title.match(/\d+회$/)?.[0] || exam.title;
    const edition = exam.id.match(/^dp-11-([as])-(?:entry|transfer)-/i)?.[1];
    if (edition === 'a') return `${round} A판 · 쉬운 단계`;
    return edition ? `${round} ${edition.toUpperCase()}판` : round;
  }
  function selectionForExam(id){const value=courseByExam[id];if(!value)return null;const [program,course]=value.split(':');return {program,course};}
  root.HIGHSELECT_PROMO_NAV = Object.freeze({examsFor,coursesFor,roundLabel,selectionForExam});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.HIGHSELECT_PROMO_NAV;
})(typeof window !== 'undefined' ? window : globalThis);
