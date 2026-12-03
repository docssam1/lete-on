(function (root) {
  'use strict';

  const wonRounds = {
    'middle21-basic': {
      40: 'WM-M21-BASIC-ENTRY-2026-07',
      50: 'WM-M21-BASIC-ENTRY-2026-10'
    },
    'middle22-basic': { 50: 'WM-M22-BASIC-TRANSFER-2026-09' },
    'middle31-basic': { 50: 'WM-M31-BASIC-TRANSFER-2026-07' },
    'common1-basic': { 50: 'WM-CM1-BASIC-ENTRY-2026-12' }
  };
  const readingLevels = {
    'DP:middle1': 'elementary', 'DG:middle1': 'elementary', 'ED:middle1': 'elementary',
    'DG:pre-high1': 'high'
  };
  const bookPaths = {
    elementary: [
      { title: '쎈 초등 수학', use: '먼저 해당 학기의 기본 유형을 다시 풀고, 놓친 조건에 밑줄을 긋습니다.' },
      { title: '초등 수학 교과서·수학 익힘', use: '풀이 시작이 어려운 단원은 예제에서 수와 그림을 어떻게 연결하는지 확인합니다.' }
    ],
    middle: [
      { title: '개념원리 RPM 중학수학', use: '틀린 단원의 기본 유형을 골라 식과 계산을 다시 씁니다.' },
      { title: '쎈 중등 수학', use: '같은 단원의 B단계 유형을 먼저 풀고, 풀이 근거를 말로 설명한 뒤 C단계에 도전합니다.' }
    ],
    high: [
      { title: '개념원리 공통수학 1·2', use: '틀린 단원의 예제에서 어떤 조건으로 식을 세웠는지 확인합니다.' },
      { title: '쎈 공통수학 1·2', use: '모의고사 출제 범위 안에서 같은 유형의 B단계 문제를 먼저 풉니다.' }
    ]
  };

  function sectionCount(domains, label) {
    return domains.filter(d => d.label === label).reduce((sum, d) => sum + d.total, 0);
  }

  function wonReference(exam, course, domains, publicProfile) {
    const id = wonRounds[course]?.[exam.questionCount];
    const record = publicProfile?.roundProfiles?.find(r => r.id === id);
    if (!record || exam.sectionMinutes?.ALG !== record.sectionMinutes[0] ||
        exam.sectionMinutes?.GEO !== record.sectionMinutes[1] ||
        (record.breakMinutes !== undefined && exam.breakMinutes !== record.breakMinutes) ||
        sectionCount(domains, '대수') !== record.sectionCounts[0] ||
        sectionCount(domains, '기하') !== record.sectionCounts[1]) return null;
    return {
      heading: '대치 공개 합격 기준',
      round: record.round,
      course: record.course,
      minimum: record.minimum,
      total: record.questionCount,
      sections: [
        { label: '대수', minimum: record.sectionMinimums[0], total: record.sectionCounts[0] },
        { label: '기하', minimum: record.sectionMinimums[1], total: record.sectionCounts[1] }
      ],
      note: record.reviewFrom ? '총 ' + record.reviewFrom + '개부터는 학원에서 풀이 과정도 검토합니다.' : '',
      sourceId: record.sourceIds[0]
    };
  }

  function referenceFor(exam, selection, domains, publicProfile) {
    if (selection?.program !== exam.programId) return null;
    if (selection.program === 'WM') return wonReference(exam, selection.course, domains, publicProfile);
    if (selection.program === 'ED' && selection.course === 'high-advance') {
      const record = publicProfile?.roundProfiles?.find(r => r.id === 'ED-CM1-BASIC-ENTRY-2026-12' && r.state === 'verified');
      if (record && exam.questionCount === record.questionCount && exam.durationMinutes === record.durationMinutes &&
          sectionCount(domains, '대수') === record.sectionCounts[0] && sectionCount(domains, '기하') === record.sectionCounts[1]) {
        return {
          heading: '대치 공개 합격 기준',
          round: record.round,
          course: record.course,
          minimum: record.minimum,
          total: record.questionCount,
          sections: [],
          note: '학원에서 대수·기하의 균형과 서술 과정을 함께 검토합니다.',
          sourceId: record.sourceIds[0]
        };
      }
    }
    if (selection.program === 'SM' && selection.course === 'common1-basic' && exam.questionCount === 30) {
      return {
        heading: '대치 공개 선발 방식',
        round: '2026-12',
        course: '예비 중1 공통수학1 기본반',
        note: '해당 모집에서는 전체 응시자 성적순으로 선발했습니다.',
        url: 'https://www.gangmom.kr/news/6af6d38cb6a24b759b512b48'
      };
    }
    return null;
  }

  function build(exam, domains = []) {
    const selection = root.HIGHSELECT_PROMO_NAV?.selectionForExam(exam.id);
    const profiles = root.HIGHSELECT_PUBLIC_PROFILES;
    const publicProfile = profiles?.profiles.find(profile => profile.code === exam.programId);
    const admission = selection && root.HIGHSELECT_COURSE_ADMISSIONS?.forCourse(selection.program, selection.course);
    const reference = referenceFor(exam, selection, domains, publicProfile);
    if (reference) reference.url ||= profiles?.sources[reference.sourceId]?.url;
    const level = readingLevels[selection ? selection.program + ':' + selection.course : ''] ||
      (/초[등56]|초[56]/.test(exam.scope) ? 'elementary' : 'middle');
    return {
      reference,
      officialUrl: admission?.links[0]?.url || (selection?.program === 'SH'
        ? profiles?.sources['SH-DAECHI-2026-OFFICIAL']?.url : null),
      books: (admission?.prepGuide?.strategy || bookPaths[level]).map(book => ({
        title: book.title, use: book.action || book.use
      }))
    };
  }

  function curriculum(items = []) {
    const semester = new Map();
    const unit = new Map();
    const compare = new Intl.Collator('ko-KR', { numeric: true }).compare;
    const states = new Set(['correct', 'wrong', 'blank', 'review']);
    const normalize = (value, alternate) => {
      const label = typeof value === 'string' ? value.trim() : '';
      return label && label !== '미분류' && label !== '분류 확인 중' ? label : alternate;
    };
    const count = (group, key, label, term, state) => {
      if (!group.has(key)) group.set(key, { label, term, total: 0, correct: 0, wrong: 0, blank: 0, review: 0 });
      const row = group.get(key);
      row.total += 1;
      row[states.has(state) ? state : 'review'] += 1;
    };
    for (const item of items) {
      const term = root.HIGHSELECT_SELF_CHECK_COMMENTS.academicTerm(item, '학기 분류 없음');
      const name = normalize(item.majorUnit, '단원 분류 없음');
      count(semester, term, term, term, item.state);
      count(unit, JSON.stringify([term, name]), name, term, item.state);
    }
    const untitled = term => /학기 (?:분류 없음|미분류)$/.test(term);
    const byTerm = (a,b) => Number(untitled(a.term)) - Number(untitled(b.term)) || compare(a.term,b.term);
    return {
      semester: [...semester.values()].sort(byTerm),
      unit: [...unit.values()].sort((a,b) => byTerm(a,b) || compare(a.label,b.label))
    };
  }

  const difficultyLabels = new Map([
    ['lowered', '기초'], ['standard', '표준'], ['raised', '심화'],
    ...['기초','기본','표준','심화','최상','상','중상','중','중하','하'].map(label => [label,label])
  ]);
  const difficultyRank = ['기초','기본','하','중하','표준','중','중상','상','심화','최상','미분류'];
  const difficulty = value => difficultyLabels.get(value?.trim?.()) || '미분류';
  const classified = value => typeof value === 'string' &&
    !['','미분류','분류 확인 중','단원 확인','단원 분류 없음'].includes(value.trim());
  const states = new Set(['correct','wrong','blank','review']);
  const confirmed = item => item.state === 'correct' || item.state === 'wrong';
  const byNumber = (a,b) => a.number - b.number;
  const termFor = row => root.HIGHSELECT_SELF_CHECK_COMMENTS.academicTerm(row, '');

  function topicGroups(items) {
    const groups = new Map();
    for (const item of items) {
      const detail = classified(item.detailType) ? item.detailType.trim() : item.minorUnit;
      const unit = classified(item.majorUnit) ? item.majorUnit.trim() : '';
      const label = classified(detail) ? detail.trim() : unit;
      if (!label) continue;
      const term = termFor(item), domain = item.domain || '통합';
      const key = JSON.stringify([domain,term,unit,label]);
      if (!groups.has(key)) groups.set(key, { key,label,term,unit,domain,items:[],wrong:[],correct:[] });
      const row = groups.get(key);
      row.items.push(item.number);
      if (confirmed(item)) row[item.state].push(item.number);
    }
    return [...groups.values()];
  }

  function evidence(items = []) {
    const counts = new Map();
    for (const item of items) {
      const label = difficulty(item.difficulty);
      if (!counts.has(label)) counts.set(label, {label,total:0,correct:0,wrong:0,blank:0,review:0});
      const row = counts.get(label);
      row.total++;
      row[states.has(item.state) ? item.state : 'review']++;
    }
    const topics = topicGroups(items);
    const recovery = items.filter(i => i.state === 'wrong').sort((a,b) =>
      difficultyRank.indexOf(difficulty(a.difficulty)) - difficultyRank.indexOf(difficulty(b.difficulty)) || byNumber(a,b));
    const priority = (a,b) => b.wrong.length-a.wrong.length ||
      recovery.findIndex(item => a.wrong.includes(item.number)) - recovery.findIndex(item => b.wrong.includes(item.number));
    return {
      difficulty: [...counts.values()].sort((a,b) => difficultyRank.indexOf(a.label)-difficultyRank.indexOf(b.label)),
      repeated: topics.filter(row => row.wrong.length >= 2).sort(priority),
      check: topics.filter(row => row.wrong.length === 1).sort(priority),
      strengths: topics.filter(row => row.correct.length >= 2 && row.correct.length === row.items.length)
        .sort((a,b) => b.correct.length-a.correct.length || a.correct[0]-b.correct[0]),
      recovery
    };
  }

  function cutoffPlan(report, reference, recovery) {
    if (!reference?.minimum || reference.total !== report.total ||
        report.blankCount || report.reviewCount) return null;
    const totalGap = Math.max(0,reference.minimum-report.correctCount);
    const picks = [];
    for (const section of reference.sections) {
      const domain = report.domains.find(row => row.label === section.label);
      if (!domain) return null;
      const gap = Math.max(0,section.minimum-domain.correct);
      const available = recovery.filter(row => row.domain === section.label);
      if (available.length < gap) return null;
      picks.push(...available.slice(0,gap));
    }
    const remaining = Math.max(0,totalGap-picks.length);
    picks.push(...recovery.filter(row => !picks.includes(row)).slice(0,remaining));
    if (picks.length < totalGap) return null;
    return {picks, after:report.correctCount+picks.length};
  }

  function formatKey(report) {
    const exam = report.exam;
    const selection = root.HIGHSELECT_PROMO_NAV?.selectionForExam(exam.id);
    if (!selection || !Array.isArray(report.domains)) return '';
    const sections = Object.entries(exam.sectionMinutes || {}).sort();
    const domains = report.domains.map(({label,total}) => [label,total]).sort();
    const edition = exam.id.match(/^dp-11-([as])-/)?.[1] || '';
    return JSON.stringify([selection.program,selection.course,edition,report.total,exam.durationMinutes,sections,domains,report.gradingMethod]);
  }

  function comparableAttempts(entries, current) {
    const key = formatKey(current.report);
    const targetDate = Date.parse(current.created_at);
    if (!key || !Number.isFinite(targetDate)) return null;
    const firstByExam = new Map();
    for (const row of [...entries,current].filter(row => row.report?.exam && Number.isFinite(Date.parse(row.created_at)))
      .sort((a,b) => Date.parse(a.created_at)-Date.parse(b.created_at) || String(a.id).localeCompare(String(b.id)))) {
      if (!firstByExam.has(row.report.exam.id)) firstByExam.set(row.report.exam.id,row);
    }
    const first = firstByExam.get(current.report.exam.id);
    const rows = [...firstByExam.values()].filter(row =>
      Date.parse(row.created_at) <= targetDate && formatKey(row.report) === key);
    if (rows.length < 2 && first.id === current.id) return null;
    const earlierWrong = new Set(rows.filter(row => row.report.exam.id !== current.report.exam.id)
      .flatMap(row => topicGroups(root.HIGHSELECT_SELF_CHECK_COMMENTS.prepare(row.report).items || [])
        .filter(topic => topic.wrong.length).map(topic => topic.key)));
    const repeated = first.id === current.id ? topicGroups(current.report.items || [])
      .filter(topic => topic.wrong.length && earlierWrong.has(topic.key)) : [];
    return {rows, practice:first.id !== current.id, repeated, limited: entries.length >= 30};
  }

  root.HIGHSELECT_DIAGNOSTIC_GUIDES = Object.freeze({ build, curriculum, evidence, difficulty, cutoffPlan, comparableAttempts });
})(typeof window !== 'undefined' ? window : globalThis);
