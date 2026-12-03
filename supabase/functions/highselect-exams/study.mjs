export function selectStudy(pack, exams, report = null, { preview = false } = {}) {
  const versions = new Map(exams.map(exam => [exam.id, exam.version]));
  const wrong = report ? new Set((report.items || [])
    .filter(item => item.state === 'wrong' && Number.isSafeInteger(item.number))
    .map(item => item.number)) : null;
  const families = new Map();
  for (const family of pack?.exams || []) {
    const version = versions.get(family.examId);
    if (!version || family.version !== version) continue;
    if (!preview && (family.approved !== true || family.candidate)) continue;
    const number = family.original?.number;
    if (!Number.isSafeInteger(number) || number < 1) continue;
    if (preview && (!family.twin || !family.transfer)) continue;
    if (report && (family.examId !== report.exam?.id ||
      family.version !== report.exam.version || !wrong.has(number))) continue;
    const key = family.examId + ':' + number;
    const { examId, title, scope, candidate, original } = family;
    if (!families.has(key)) families.set(key, {
      id: key, examId, version, title, scope, candidate: Boolean(candidate),
      original: { number, unit: original.unit },
    });
  }
  const available = new Set([...families.values()].map(family => family.examId));
  const catalog = exams.filter(exam => available.has(exam.id))
    .map(({ id, title, scope, programId }) => ({ id, title, scope, programId }));
  const covered = new Set([...families.values()].map(family => family.original.number));
  return {
    catalog, exams: [...families.values()],
    review: report ? {
      title: report.exam.title,
      count: wrong.size,
      unavailable: [...wrong].filter(number => !covered.has(number)).sort((a, b) => a - b),
    } : null,
  };
}

export function selectStudyEntry(pack, exams, report, target, options) {
  const item = selectStudy(pack, exams, report, options).exams.find(
    match => match.examId === target.examId && match.original.number === target.number,
  );
  if (!item) return null;
  const source = pack.exams.find(match => match.examId === item.examId &&
    match.version === item.version && match.original.number === item.original.number &&
    (options?.preview || match.approved === true && !match.candidate));
  return { item, source };
}

export function studyFamily(entry, content) {
  if (content.examId !== entry.examId || content.version !== entry.version ||
      content.original?.number !== entry.original.number ||
      !content.original?.prompt || !content.twin?.prompt || !content.transfer?.prompt) return null;
  const studentItem = ({ prompt, answer, hints, hint, board, figure }) => ({
    prompt, answer, hints, hint, board, figure,
  });
  return {
    ...entry,
    original: { ...entry.original, ...studentItem(content.original) },
    twin: studentItem(content.twin),
    transfer: studentItem(content.transfer),
  };
}
