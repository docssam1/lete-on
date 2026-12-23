(function (root) {
  'use strict';
  const dates = root.HIGHSELECT_ADMISSION_DATES;
  const gradeList = ['초1','초2','초3','초4','초5','초6','중1','중2','중3','고1','고2','고3'];
  const keyFor = (year, month) => `${year}-${String(month).padStart(2, '0')}`;
  const colors = {SH:'#64d5a2', DP:'#f7d447', WM:'#618df3', ED:'#f39bb9', DG:'#b5a0ee', SM:'#fa9a68', DK:'#91cfce'};
  const monthsInYear = 12;
  const earliestMonth = -3;
  const latestMonth = 0;
  function estimatePeriod(month, records) {
    const segments = new Set(records.map(record => {
      const day = Number(record.date.slice(8));
      return !day ? '' : day <= 10 ? ' 초순' : day <= 20 ? ' 중순' : ' 하순';
    }));
    return `${month}월${segments.size === 1 ? [...segments][0] : ''}`;
  }

  const sortedGrades = grades => gradeList.filter(grade => grades.includes(grade));
  const hrefFor = (academy, course = '') => '#' + new URLSearchParams({academy, ...(course ? {course} : {})});

  function applicantNotice(item, config) {
    const cycle = config.bookingCycles?.find(record =>
      record.sourceId === item.sourceId && item.eventDate?.startsWith(record.month));
    if (!cycle) return item;
    const grades = item.grades || [];
    const label = grades.map(grade => cycle.grades[grade] ? '예비 ' + grade : grade).join('·');
    return {...item, grades: sortedGrades(grades.map(grade => cycle.grades[grade] || grade)),
      title: label ? label + ' 입학테스트' : item.title};
  }

  function makeRows(programs, config, feed) {
    const unique = new Map([...(feed?.calendarItems || []), ...(feed?.items || [])].map(item => [item.id, item]));
    const notices = [...unique.values()]
      .filter(item => item.branch === '대치' && item.category === 'test')
      .map(item => applicantNotice(item, config));
    return programs.map(program => {
      const prefix = program.code + ':';
      const knownCourses = new Map(program.courses.map(course => [course.id, course.label]));
      const configured = Object.entries(config.rows).filter(([key]) => key.startsWith(prefix)).map(([key]) => key.slice(prefix.length));
      const ordered = [...new Set([...configured, ...knownCourses.keys()])];
      const rows = ordered.map(id => {
        const row = config.rows[prefix + id] || {};
        const fixed = (row.events || []).map(event => ({...event, url: event.url || row.url}));
        const live = [];
        const fallbackPattern = ['DP','ED'].includes(program.code) &&
          root.HIGHSELECT_COURSE_ADMISSIONS?.forCourse(program.code, id)?.pattern;
        const pattern = row.match || (fallbackPattern ? new RegExp(fallbackPattern, 'i') : undefined);
        for (const notice of notices) {
          if (notice.academy !== program.code || !dates.officialUrl(notice.url)) continue;
          const grades = row.feedGrades ? (notice.grades || []).filter(grade => row.feedGrades.includes(grade)) : (notice.grades || []);
          const matches = row.feedGrades ? grades.length : notice.courseId === id || pattern?.test(notice.title);
          if (!matches) continue;
          live.push(...dates.eventDates(notice).map(date => ({date, url: notice.url, grades, publishedAt: notice.publishedAt})));
        }
        const revised = new Set(live.map(event => event.url));
        const fixedByDate = new Map(fixed.filter(event => !revised.has(event.url) ||
          live.some(current => current.url === event.url && current.date === event.date)).map(event => [event.date, event]));
        const records = new Map(fixedByDate);
        for (const event of live) {
          // Only deduplicate individual dates. Keep verified grade and class labels on overlapping posts.
          const previous = records.get(event.date);
          const reviewedGrades = fixedByDate.get(event.date)?.grades;
          const grades = reviewedGrades?.length ? reviewedGrades :
            sortedGrades([...(previous?.grades || []), ...(event.grades || [])]);
          records.set(event.date, previous ? {
            ...event,
            ...previous,
            // Curated rows sometimes use [] as “not specified”. Do not let that
            // placeholder erase or prevent combining grades from official notices.
            grades,
            publishedAt: event.publishedAt || previous.publishedAt
          } : {...event, grades});
        }
        return {
          id, academy: program.code, label: row.label || knownCourses.get(id), type: row.type || '',
          url: row.url || config.channels[program.code], course: !program.infoOnly && knownCourses.has(id) ? id : '',
          grades: row.grades || [], walkIn: row.walkIn, months: row.months || [],
          starts: (row.starts || []).map(record => ({...record, url: record.url || row.url || config.channels[program.code]})),
          feature: row.feature, regular: row.regular, openingCycles: row.openingCycles || [],
          events: [...records.values()].sort((a, b) => a.date.localeCompare(b.date))
        };
      });
      return {...program, rows};
    });
  }

  function walkInForMonth(row, month) {
    const record = row.walkIn;
    if (!record || (record.from && record.from.slice(0, 7) > month.key) ||
        (record.through && record.through < month.key)) return null;
    return {state: 'walk-in', from: record.from?.startsWith(month.key) ? record.from : '', record};
  }

  function monthCell(row, month) {
    const records = row.events.filter(event => event.date.startsWith(month.key));
    if (records.length) return {state: 'dated', records};
    const walkIn = walkInForMonth(row, month);
    if (walkIn) return walkIn;
    const previous = keyFor(month.year - 1, month.month);
    const monthly = (year, numericMonth) => row.months.some(record => record.year === year && record.month === numericMonth);
    if (monthly(month.year, month.month)) return {state: 'month', year: month.year, records: []};
    if (row.regular?.months.includes(month.month)) return {state: 'regular', source: row.regular.url};
    const past = row.events.filter(event => event.date.startsWith(previous));
    if (past.length || monthly(month.year - 1, month.month)) {
      return {state: 'reference', year: month.year - 1, records: past};
    }
    return {state: 'empty'};
  }

  function upcomingFromCalendar(groups, date, feed, config) {
    const limit = dates.afterMonths(date, 2);
    const indexed = new Map((feed?.items || []).map(notice => [notice.url, notice]));
    return groups.flatMap(group => group.rows.flatMap(row => {
      if (row.feature === false || row.academy === 'DG' && ['level-entry','elementary'].includes(row.id)) return [];
      const events = row.events.filter(event => event.date >= date && event.date <= limit);
      if (!events.length) return [];
      return events.map(event => {
        const source = indexed.get(event.url);
        return {
          academy: row.academy, courseId: row.id, branch: '대치', url: event.url || row.url, category: 'test',
          title: `${row.label.replace(/\s+(?:신입|입학|입반|편입)$/, '')} ${row.type === '편입' ? '편입' : row.type === '입반' ? '입반' : '입학'}테스트`,
          eventDate: event.date,
          publishedAt: event.publishedAt || source?.publishedAt || config.publicationDates?.[event.url],
          grades: event.grades?.length ? event.grades : row.grades, detail: event.detail
        };
      });
    }));
  }

  function mount(config, programs, feed, day = dates.today()) {
    const view = document.getElementById('admission-calendar');
    if (!view) return;
    const esc = dates.escape;
    const groups = makeRows(programs, config, feed);
    const grid = view.querySelector('.calendar-grid');
    const period = view.querySelector('.calendar-period');
    const monthJump = view.querySelector('.calendar-month-jump select');
    const previous = view.querySelector('[data-period="-1"]');
    const next = view.querySelector('[data-period="1"]');
    const expand = view.querySelector('.calendar-expand');
    const filters = view.querySelector('.calendar-grades');
    view.querySelector('.calendar-academy-count').textContent = `대치 ${groups.length}개 학원`;
    const gradeButton = (value, label) => `<button type="button" data-grade="${value}" aria-pressed="${!value}">${label}</button>`;
    filters.innerHTML = gradeButton('', '전체 학년') + gradeList.map(grade => gradeButton(grade, grade)).join('');
    let offset = -1;
    let selectedMonth = '';
    let selectedGrade = '';
    let expanded = false;

    function infoLink(eventUrl, text, aria, modifier = '') {
      const url = dates.officialUrl(eventUrl);
      return url ? `<a class="calendar-mark ${modifier}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(aria)} · 새 창">${text}</a>` : '';
    }

    function renderCell(row, month, cell) {
      const fullLabel = `${row.label} ${month.year}년 ${month.month}월`;
      const relevant = event => !selectedGrade || (event.grades?.length ? event.grades : row.grades).includes(selectedGrade);
      const records = cell.records?.filter(relevant) || [];
      if (cell.state === 'dated' && records.length) {
        const allGrades = sortedGrades(records.flatMap(event => event.grades?.length ? event.grades : row.grades));
        const labels = records.map(event => `${month.month}/${Number(event.date.slice(8))}`);
        const description = records.map((event, index) =>
          [labels[index], (event.grades?.length ? event.grades : row.grades).join('·') || '대상 학년 문의', event.detail].filter(Boolean).join(' ')).join(', ');
        const details = records.length === 1 && records[0].detail ? [records[0].detail] : [];
        if (records.every(event => event.date < day)) details.push('시험 종료');
        const list = details.length ? `<small>${esc(details.join(' · '))}</small>` : '';
        const content = `<strong>${esc(labels.length > 3 ? labels.slice(0, 2).join(' · ') + ` 외 ${labels.length - 2}일` : labels.join(' · '))}</strong>${allGrades.length && !selectedGrade ? `<small>${esc(allGrades.join('·'))}</small>` : ''}${list}`;
        const links = [...new Set(records.map(event => event.url))];
        if (links.length === 1) return infoLink(links[0], content, `${fullLabel} 시험 일정 · ${description}`, 'calendar-confirmed');
        return records.map((event, index) => infoLink(event.url, `<strong>${labels[index]}</strong>`, `${fullLabel} · ${description}`, 'calendar-confirmed')).join('');
      }
      if (cell.state === 'walk-in' && relevant(cell.record)) {
        return infoLink(cell.record.url || row.url, `<strong>${cell.from ? `${month.month}/${Number(cell.from.slice(8))}부터` : '수시 응시'}</strong><small>${esc(cell.record.through && row.type === '신입' ? '결원에 한해 추가 시험' : '시험 가능 여부 확인')}</small>`,
          `${fullLabel} 수시 응시 · ${cell.record.detail}`, 'calendar-walk-in');
      }
      if (cell.state === 'month' && relevant({})) {
        return infoLink(row.url, '<strong>시험이 있었던 달</strong><small>공식 안내</small>', `${fullLabel} 공식 안내`, 'calendar-reference');
      }
      if (month.key < day.slice(0, 7)) return '';
      if (cell.state === 'regular' && relevant({})) {
        return infoLink(cell.source, `<strong>${month.month}월 중순 시험 예상</strong><small>학원 정례 일정</small>`,
          `${fullLabel} 시험 예상 · 학원 정례 일정`, 'calendar-reference');
      }
      if (cell.state === 'reference' && (records.length || !cell.records.length && relevant({}))) {
        return infoLink(records[0]?.url || row.url, `<strong>${estimatePeriod(month.month, records)} 시험 예상</strong><small>${cell.year}년 시험 기준</small>`,
          `${fullLabel} 시험 예상 · ${cell.year}년 시험 공지`, 'calendar-reference');
      }
      return '';
    }

    function renderStarts(row, month) {
      const recordGrades = record => record.grades?.length ? record.grades : row.grades;
      const eligible = row.starts.filter(record => !selectedGrade || recordGrades(record).includes(selectedGrade));
      const confirmed = eligible.filter(record => record.date.slice(0, 7) === month.key);
      const previous = eligible.filter(record => record.date.slice(0, 7) === keyFor(month.year - 1, month.month));
      const records = confirmed.length ? confirmed : (month.key > day.slice(0, 7) ? previous : []);
      if (!records.length) {
        const cycle = row.openingCycles.find(([first]) => first === month.month);
        if (!cycle || month.key <= day.slice(0, 7) || selectedGrade && !row.walkIn?.grades.includes(selectedGrade)) return '';
        const [first, last] = cycle;
        const lead = `${first}~${last}월 개강 예상`;
        return infoLink(row.url, `<strong>${lead}</strong><small>학원 정례 일정</small>`,
          `${row.label} ${lead} · 학원 정례 일정`, 'calendar-reference');
      }
      const reference = !confirmed.length;
      const groups = new Map();
      for (const record of records) {
        if (!groups.has(record.url)) groups.set(record.url, []);
        groups.get(record.url).push(record);
      }
      return [...groups].map(([url, group]) => {
        const dateLabels = [...new Set(group.map(record => dates.validDate(record.date) ?
          `${Number(record.date.slice(5, 7))}/${Number(record.date.slice(8))}` : `${month.month}월`))];
        const details = [...new Set(group.map(record => record.detail).filter(Boolean))];
        const gradeLabel = sortedGrades(group.flatMap(recordGrades)).join('·');
        const summary = reference ? `${estimatePeriod(month.month, group)} 개강 예상` : `개강 ${dateLabels.join(' · ')}`;
        const detail = reference ? `${month.year - 1}년 개강 기준` :
          details.join(' · ') || (!selectedGrade ? gradeLabel : '') || '시험일은 학원 확인';
        return infoLink(url, `<strong>${esc(summary)}</strong>${detail ? `<small>${esc(detail)}</small>` : ''}`,
          `${row.label} ${summary} · ${detail}${gradeLabel ? ' · ' + gradeLabel : ''}`,
          reference ? 'calendar-reference' : 'calendar-opening');
      }).join('');
    }

    function render() {
      const months = Array.from({length: monthsInYear}, (_, index) => dates.monthAt(day, offset + index));
      const first = months[0];
      const last = months.at(-1);
      const cols = months.length + 1;
      const scrollLeft = grid.scrollLeft;
      period.textContent = first.year === last.year
        ? `${first.year}년 ${first.month}–${last.month}월`
        : `${first.year}년 ${first.month}월–${last.year}년 ${last.month}월`;
      monthJump.innerHTML = months.map(month =>
        `<option value="${month.key}">${month.year}년 ${month.month}월</option>`).join('');
      monthJump.value = selectedMonth || first.key;
      previous.disabled = offset === earliestMonth;
      next.disabled = offset === latestMonth;
      filters.querySelectorAll('[data-grade]').forEach(button =>
        button.setAttribute('aria-pressed', String(button.dataset.grade === selectedGrade)));
      let hidden = 0;
      const bodies = groups.map(group => {
        const rows = group.rows.flatMap(row => {
          const grades = sortedGrades([...row.grades, ...(row.walkIn?.grades || []), ...[...row.events, ...row.starts].flatMap(event => event.grades || [])]);
          if (selectedGrade && !grades.includes(selectedGrade)) return [];
          const cells = months.map(month => {
            const cell = monthCell(row, month);
            const walkIn = cell.state === 'dated' && walkInForMonth(row, month);
            return renderCell(row, month, cell) + renderStarts(row, month) +
              (walkIn ? renderCell(row, month, walkIn) : '');
          });
          const hasSchedule = cells.some(Boolean);
          if (!hasSchedule && !row.grades.length && !expanded) {
            hidden++;
            return [];
          }
          const label = esc(row.label);
          const course = row.course ? `<a href="${esc(hrefFor(row.academy, row.course))}">${label}</a>` : label;
          const metadata = [row.label.includes(row.type) ? '' : row.type, grades.length ? grades.join('·') : '대상 학년 문의'].filter(Boolean).join(' · ');
          return `<tr><th scope="row" class="calendar-class"><div>${course}</div><small>${esc(metadata)}</small></th>${cells.map(cell => `<td>${cell || '<span class="calendar-dash" aria-label="표시할 일정 없음">—</span>'}</td>`).join('')}</tr>`;
        });
        if (!rows.length && selectedGrade) return '';
        const headingUrl = group.infoOnly ? dates.officialUrl(config.channels[group.code]) : hrefFor(group.code);
        const external = group.infoOnly ? ' target="_blank" rel="noopener noreferrer"' : '';
        const heading = `<tr class="calendar-academy-row"><th scope="rowgroup" colspan="${cols}"><a href="${esc(headingUrl)}"${external} style="--calendar-academy:${colors[group.code]}">${esc(group.publicName)}</a></th></tr>`;
        const empty = `<tr><td colspan="${cols}" class="calendar-group-empty"><span>이 기간에 확인된 일정 없음</span></td></tr>`;
        return `<tbody>${heading}${rows.length ? rows.join('') : empty}</tbody>`;
      }).join('');
      expand.hidden = !expanded && !hidden;
      expand.setAttribute('aria-expanded', String(expanded));
      expand.textContent = expanded ? '일정 있는 과정만 보기' : (selectedGrade ? '대상 학년이 확인된 다른 과정 보기' : '일정 미정인 과정도 보기');
      const headers = months.map(month => `<th scope="col" data-month="${month.key}"${month.key === selectedMonth ? ' class="calendar-picked-month"' : ''}><small>${month.year}년</small>${month.month}월</th>`).join('');
      const empty = `<tbody><tr><td colspan="${cols}" class="calendar-group-empty"><span role="status">이 학년의 공개 일정이 없습니다.</span></td></tr></tbody>`;
      grid.innerHTML = `<table><caption class="sr-only">대치 학원별 응시 학년과 12개월 시험 일정</caption><thead><tr><th scope="col">학원 · 반 <small>응시 학년</small></th>${headers}</tr></thead>${bodies || empty}</table>`;
      grid.scrollLeft = scrollLeft;
    }

    monthJump.addEventListener('change', () => {
      selectedMonth = monthJump.value;
      const headers = grid.querySelectorAll('[data-month]');
      const target = [...headers].find(header => header.dataset.month === selectedMonth);
      if (!target) return;
      const fixed = grid.querySelector('thead th:first-child');
      grid.scrollLeft += target.getBoundingClientRect().left - fixed.getBoundingClientRect().right;
      headers.forEach(header => header.classList.toggle('calendar-picked-month', header === target));
    });

    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-grade]');
      if (!button) return;
      selectedGrade = button.dataset.grade;
      expanded = false;
      render();
    });
    view.querySelector('.calendar-period-controls').addEventListener('click', event => {
      const button = event.target.closest('[data-period]');
      if (!button) return;
      offset = Math.max(earliestMonth, Math.min(latestMonth, offset + Number(button.dataset.period)));
      selectedMonth = '';
      grid.scrollLeft = 0;
      render();
      if (button.disabled) (button === previous ? next : previous).focus();
    });
    expand.addEventListener('click', () => { expanded = !expanded; render(); });
    render();
  }

  const api = {makeRows, monthCell, upcomingFromCalendar, applicantNotice, mount};
  root.HIGHSELECT_ADMISSION_CALENDAR_UI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
