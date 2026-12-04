(function (root) {
  'use strict';
  const dayMs = 86400000;
  const kst = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const iso = date => date.toISOString().slice(0, 10);
  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value);
    return Number.isFinite(+date) && iso(date) === value;
  }
  function today(now = new Date()) {
    const parts = Object.fromEntries(kst.formatToParts(now).map(({type, value}) => [type, value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }
  function monthAt(value, offset) {
    const date = new Date(value);
    const first = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1));
    return {year: first.getUTCFullYear(), month: first.getUTCMonth() + 1, key: iso(first).slice(0, 7)};
  }
  function afterMonths(value, amount) {
    const {year, month} = monthAt(value, amount);
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return iso(new Date(Date.UTC(year, month - 1, Math.min(Number(value.slice(8)), lastDay))));
  }
  const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / dayMs;
  function isNew(published, date) {
    return validDate(published) && published <= date && daysBetween(published, date) <= 7;
  }
  function officialUrl(value) {
    try {
      const url = new URL(value);
      const allowed = ['blog.naver.com', 'apply.dailystudy.com', 'www.dailystudy.com', 'www.youtube.com'];
      return url.protocol === 'https:' && !url.username && !url.password && allowed.includes(url.hostname) ? url.href : '';
    } catch {
      return '';
    }
  }
  function eventDates(notice) {
    return [...new Set([...(notice.eventDates || []), notice.eventDate].filter(validDate))].sort();
  }
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  root.HIGHSELECT_ADMISSION_DATES = {today, validDate, monthAt, afterMonths, daysBetween, isNew, eventDates, officialUrl, escape};
  if (typeof module !== 'undefined' && module.exports) module.exports = root.HIGHSELECT_ADMISSION_DATES;
})(globalThis);
