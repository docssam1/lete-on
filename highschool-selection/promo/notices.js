(function () {
  'use strict';
  const feed = globalThis.HIGHSELECT_ACADEMY_NOTICES;
  const programs = globalThis.HIGHSELECT_PROMO_PROGRAMS || globalThis.HIGHSELECT_ACADEMY_ENGAGEMENT.programs;
  const labels = {test:'테스트',seminar:'설명회',admission:'모집'};
  const colors = {SH:'#64d5a2',DP:'#f7d447',WM:'#618df3',ED:'#f39bb9',DG:'#b5a0ee',SM:'#fa9a68',DK:'#91cfce'};
  const dates = globalThis.HIGHSELECT_ADMISSION_DATES;
  const {escape: esc, officialUrl: safeUrl} = dates;
  const config = globalThis.HIGHSELECT_ADMISSION_CALENDAR;
  const calendar = globalThis.HIGHSELECT_ADMISSION_CALENDAR_UI;
  const calendarGroups = calendar.makeRows(programs, config, feed);
  const states = new Map();
  const admissions = globalThis.HIGHSELECT_COURSE_ADMISSIONS;
  const batchSize = 8;
  const nextDays = (item, day) => dates.eventDates(item).filter(value => value >= day);
  const dateLabel = date => date ? `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일` : '';

  function upcoming(items, day) {
    const end = dates.afterMonths(day, 2);
    const curatedDays = new Set(items.filter(item => item.courseId)
      .flatMap(item => nextDays(item, day).map(date => `${item.url}|${date}`)));
    const matches = new Map();
    for (const item of items) {
      if (item.category !== 'test') continue;
      const eligible = nextDays(item, day).filter(value => value <= end &&
        (item.courseId || !curatedDays.has(`${item.url}|${value}`)));
      if (!eligible.length) continue;
      const grades = [...(item.grades || [])].sort().join('·');
      const key = `${item.academy}|${item.url}|${item.courseId || ''}|${grades}|${item.detail || ''}`;
      const previous = matches.get(key);
      const combined = [...new Set([...(previous?.dates || []), ...eligible])].sort();
      const first = previous && previous.eventDate <= eligible[0] ? previous : item;
      matches.set(key, {...first, eventDate: combined[0], dates: combined});
    }
    return [...matches.values()].sort((a,b) => a.eventDate.localeCompare(b.eventDate) || a.title.localeCompare(b.title, 'ko'));
  }

  function markNew(item, day) {
    return dates.isNew(item.publishedAt, day) ? '<span class="news-new" aria-label="최근 일주일 이내 게시">NEW</span>' : '';
  }

  function mount(id, selectedAcademy = '', selectedCourse = '') {
    const root = document.getElementById(id);
    if (!root) return;
    const state = states.get(id) || {academy:'',category:'',course:'',limit:batchSize,urgentLimit:4};
    states.set(id,state);
    const controls = (name, choices, label) => `<div class="news-filter-group" role="group" aria-label="${label}">${choices.map(([value,text]) => `<button type="button" class="news-filter" data-filter="${name}" data-value="${esc(value)}" aria-pressed="false">${esc(text)}</button>`).join('')}</div>`;
    root.innerHTML = `<div class="news-filters">${selectedAcademy ? '' : controls('academy',[['','전체 학원'],...programs.map(p=>[p.code,p.shortName])],'학원 선택')}${controls('category',[['','전체 공지'],['test','테스트'],['seminar','설명회'],['admission','모집']],'공지 종류')}</div><label class="news-course-filter" hidden><span>과정 선택</span><select aria-label="공지 과정 선택"></select></label><div class="news-upcoming"></div><div class="news-meta"><span class="news-count" role="status" aria-live="polite"></span><span class="news-checked"></span></div><div class="news-items"></div><button type="button" class="news-more" hidden>공지 더 보기</button><details class="news-channels"><summary>학원별 공지 원문</summary><div class="news-channel-links"></div></details>`;
    function update() {
      const day = dates.today();
      const academy = selectedAcademy || state.academy;
      const program = programs.find(p=>p.code===academy);
      if (!program?.courses.some(c=>c.id===state.course)) state.course='';
      const course = selectedCourse || state.course;
      const guideLinks = program?.courses.find(entry => entry.id === course)?.admission?.links || [];
      const allowedCourses = (program?.courses || []).filter(c => admissions?.forCourse(academy,c.id) || config.rows[academy + ':' + c.id]);
      const filter = root.querySelector('.news-course-filter');
      filter.hidden = !allowedCourses.length || Boolean(selectedCourse);
      const select = filter.querySelector('select');
      select.innerHTML = '<option value="">전체 과정</option>'+allowedCourses.map(c=>`<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('');
      select.value = state.course;
      const accepts = item => safeUrl(item.url) && programs.some(p=>p.code===item.academy) &&
        item.branch === '대치' && (!academy || item.academy===academy) &&
        (item.category === 'test' || !programs.find(p=>p.code===item.academy)?.infoOnly) &&
        (!state.category || item.category===state.category) &&
        (!course || (item.courseId ? item.courseId === course :
          guideLinks.some(link=>link.url===item.url) || admissions?.matchesNotice(academy,course,item) ||
          calendarGroups.find(group=>group.code===academy)?.rows
            .find(row=>row.id===course)?.events.some(event=>event.url===item.url && dates.eventDates(item).includes(event.date))));
      const items = [...(feed?.items || []), ...config.additionalNotices]
        .map(item => calendar.applicantNotice(item, config))
        .filter(item => accepts(item) && (!dates.eventDates(item).length || nextDays(item,day).length));
      items.sort((a,b) => {
        const recent = Number(dates.isNew(b.publishedAt, day)) - Number(dates.isNew(a.publishedAt, day));
        return recent || (b.publishedAt || '').localeCompare(a.publishedAt || '') ||
          (nextDays(a,day)[0] || '9999').localeCompare(nextDays(b,day)[0] || '9999');
      });
      const curated = calendar.upcomingFromCalendar(calendarGroups, day, feed, config).filter(accepts);
      const urgent = upcoming([...curated, ...items], day);
      const nearby = root.querySelector('.news-upcoming');
      nearby.hidden = state.category === 'seminar' || state.category === 'admission';
      nearby.innerHTML = nearby.hidden ? '' : `<div class="news-upcoming-head"><h3>두 달 안에 보는 시험</h3><span>시험일 기준</span></div>${urgent.length ? `<ul class="news-upcoming-list">${urgent.slice(0,state.urgentLimit).map(item => {
        const count = dates.daysBetween(day,item.eventDate);
        const grades = item.grades?.length ? item.grades.join('·') : '학원에 확인';
        const metadata = item.detail ? `<small>${esc(item.detail)}</small>` : '';
        return `<li><a href="${esc(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer"><strong class="news-dday${count <= 7 ? ' is-close' : ''}">${count === 0 ? 'D-Day' : `D-${count}`}</strong><div><div class="news-upcoming-meta">${esc(programs.find(p=>p.code===item.academy)?.publicName)} <time datetime="${item.eventDate}">${dateLabel(item.eventDate)}</time>${item.dates.length > 1 ? ` 외 ${item.dates.length - 1}일` : ''} ${markNew(item,day)}</div><b>${esc(item.title)}</b><span class="news-applicant"><span>응시 학년</span> <strong>${esc(grades)}</strong></span>${metadata}</div><span class="news-upcoming-arrow" aria-hidden="true">↗</span><span class="sr-only">새 창에서 원문 보기</span></a></li>`;
      }).join('')}</ul>${urgent.length>state.urgentLimit ? `<button type="button" class="news-upcoming-more">다가오는 시험 더 보기 · ${urgent.length-state.urgentLimit}건</button>` : ''}` : '<p class="news-upcoming-empty">두 달 안에 시험일이 확인된 공지가 없습니다.</p>'}`;
      root.querySelectorAll('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(state[button.dataset.filter]===button.dataset.value)));
      root.querySelector('.news-count').textContent = `전체 공지 ${items.length}건`;
      root.querySelector('.news-checked').textContent = feed?.checkedAt ? `${feed.checkedAt} 확인` : '';
      root.querySelector('.news-items').innerHTML = items.length ? `<ul class="news-list">${items.slice(0,state.limit).map(item=>{
        const program=programs.find(p=>p.code===item.academy);
        const date = nextDays(item,day)[0];
        const updated = item.publishedAt ? `게시 ${item.publishedAt}` : date ? `일정 ${date}` : '';
        return `<li><a class="news-item" href="${esc(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer"><div class="news-identity"><span class="news-academy" style="--news-color:${colors[item.academy]}">${esc(program.shortName)}</span><span class="news-kind">${esc(labels[item.category]||'공지')}</span>${markNew(item,day)}</div><div class="news-content"><h3>${esc(item.title)}</h3>${item.scheduleText?`<p class="news-schedule">${esc(item.scheduleText)}</p>`:''}${updated ? `<span class="news-date">${esc(updated)}</span>` : ''}</div><span class="news-open" aria-hidden="true">↗</span><span class="sr-only">새 창에서 원문 보기</span></a></li>`;
      }).join('')}</ul>` : `<p class="news-empty">${course?'이 과정에 연결된 공지가 없습니다.':'해당 공지가 없습니다.'} 아래 학원별 원문에서 최신 모집을 확인하세요.</p>`;
      root.querySelector('.news-more').hidden = items.length<=state.limit;
      const channels = (feed?.sources||[]).filter(source=>(!academy||source.academy===academy) && ['대치','title'].includes(source.branch));
      root.querySelector('.news-channel-links').innerHTML = channels.filter(source=>safeUrl(source.url)).map(source=>`<a href="${esc(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">${esc(programs.find(p=>p.code===source.academy)?.shortName)}${source.url.includes('parent-seminar')?' 설명회':''}${source.status==='delayed'?' · 확인 지연':''}<span aria-hidden="true">↗</span></a>`).join('');
    }
    function reset() { state.limit=batchSize; state.urgentLimit=4; update(); }
    root.addEventListener('change',event=>{
      if(event.target.matches('.news-course-filter select')) {state.course=event.target.value;reset();}
    });
    root.addEventListener('click',event=>{
      const button=event.target.closest('[data-filter]');
      if(button && root.contains(button)) {
        state[button.dataset.filter]=button.dataset.value;
        reset();
      } else if(event.target.closest('.news-more')) {
        const index = state.limit;
        state.limit+=batchSize;
        update();
        root.querySelectorAll('.news-list a')[index]?.focus();
      } else if(event.target.closest('.news-upcoming-more')) {
        const index = state.urgentLimit;
        state.urgentLimit += batchSize;
        update();
        root.querySelectorAll('.news-upcoming-list a')[index]?.focus();
      }
    });
    update();
  }
  function renderAcademy() {
    const params=new URLSearchParams(location.hash.slice(1));
    const academy=params.get('academy');
    const course=params.get('course');
    const intro=document.getElementById('academy-notice-board');
    if(intro) intro.replaceWith(intro.cloneNode(false));
    if(programs.some(p=>p.code===academy && !p.infoOnly)) mount('academy-notice-board',academy,
      admissions?.forCourse(academy,course) || config.rows[academy + ':' + course] ? course : '');
  }
  mount('home-notice-board');
  calendar.mount(config, programs, feed);
  renderAcademy();
  window.addEventListener('hashchange',renderAcademy);
})();
