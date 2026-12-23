// 대회 준비 장(#/contests) — REDESIGN-20261223 2단계(원장 「복도 없애고 바꾸기」).
// 예전 실험실 첫 화면(검은 복도)을 대신한다. 대회 카드 셋(실제 3D 장면 캡처 · 무엇을 내나 · 심사 비중 · 대회 날 모의)
// → 대회마다 연습할 곳(실험 · 자연관찰 세트 · 발명 세트). 안쪽 화면은 실험실(../#/…)에서 그대로 연다.
// 관찰·발명 세트 목록은 3D 표본 모듈을 함께 불러오므로 화면을 먼저 그리고 뒤에 채운다.
import { CONTESTS, ORDERED, DOMAINS, domainOf, levelOf, contestsOf } from '../data/curriculum.js';
import { CONTEST_GUIDE } from '../data/contests.js';
import { ic } from '../icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LAB = '../#/';            // 실험실(v1) 안쪽 화면
const A = '../assets/';
// 밝은 바탕에서 읽히는 대회 색(CONTEST_GUIDE.color는 검은 화면용 옅은 색)
const THEME = { inquiry: '#2f6fb3', nature: '#3a7f37', invent: '#6f48b8' };
const MOCK = { nature: { href: `${LAB}mock`, label: '대회 날 모의 · 120분' }, invent: { href: `${LAB}imock`, label: '대회 날 모의 · 면담' } };
const FIRST = { inquiry: '실험 시작', nature: '공원 지도로', invent: '발명 연습 시작' };
const done = () => { try { return JSON.parse(localStorage.getItem('sciLab.v1') || '{}'); } catch (_) { return {}; } };
const firstSentence = (s) => (String(s).match(/^.*?요\./) || [s])[0];

function judgeHtml(rows) {
  const n = rows.map((r) => parseFloat(r[1]) || 0), sum = n.reduce((a, b) => a + b, 0) || 1;
  return `<ul class="cp-judge" aria-label="심사에서 보는 것">${rows.map((r, i) => `<li><span>${esc(r[0])}</span><i style="--w:${(n[i] / sum) * 100}%"></i><b>${esc(r[1])}</b></li>`).join('')}</ul>`;
}

function card(c, counts) {
  const G = CONTEST_GUIDE[c.id], t = THEME[c.id], m = MOCK[c.id];
  const first = c.id === 'inquiry' ? `${LAB}u/${ORDERED[0].id}` : c.id === 'nature' ? `${LAB}field` : '#cp-invent';
  return `<article class="h-lab cp-card" style="--t:${t}">
    <a class="h-lab-img" href="${LAB}contest/${c.id}" aria-label="${esc(c.title)} 대회 안내">
      <img src="${A}thumbs/contest-${c.id}.webp" alt="${esc(c.title)} 연습 3D 장면" width="960" height="540" loading="eager">
    </a>
    <div class="h-lab-body">
      <p class="h-kicker">${ic(G.icon)}${esc(c.sub)}</p>
      <h3><a href="${LAB}contest/${c.id}">${esc(c.title)}</a></h3>
      <p class="cp-lead">${esc(firstSentence(G.lead))}</p>
      ${judgeHtml(G.judge.rows)}
      <p class="cp-count">${counts}</p>
      <div class="h-lab-go">
        <a class="h-btn solid" href="${LAB}contest/${c.id}">대회 안내</a>
        ${m ? `<a class="h-btn" href="${m.href}">${ic('timer')}${esc(m.label)}</a>` : `<a class="h-btn" href="${first}">${esc(FIRST[c.id])}</a>`}
      </div>
    </div>
  </article>`;
}

const tags = (cs) => cs.map((c) => `<span class="cp-tag" style="--t:${THEME[c.id]}">${esc(c.short)}</span>`).join('');
const lvl = (id, title) => `<span class="cp-lv ${id}">${esc(title)}</span>`;

function unitRows(rec) {
  return DOMAINS.map((d) => {
    const us = ORDERED.filter((u) => domainOf(u) === d);
    if (!us.length) return '';
    return `<div class="cp-group"><h3>${esc(d.title)} <small>${us.length}가지</small></h3><ol class="cp-list">${us.map((u) => `<li><a href="${LAB}u/${u.id}">${lvl(levelOf(u).id, levelOf(u).title)}<b>${esc(u.title)}</b><span>${esc(u.activity.title)}</span>${tags(contestsOf(u))}${(rec[u.id]?.quizBest ?? 0) >= 2 ? '<em class="cp-done">확인 끝</em>' : ''}</a></li>`).join('')}</ol></div>`;
  }).join('');
}

function setRows(sets, kind) {
  return `<ol class="cp-list">${sets.map((s) => `<li><a href="${LAB}${kind}/${s.id}">${lvl(s.level, s.level === 'mid' ? '중등' : '초등')}<b>${esc(s.title)}</b><span>${esc((s.steps || []).slice(0, 3).join(' → '))}</span></a></li>`).join('')}</ol>`;
}

export function pageContests($app) {
  const rec = done();
  const nUnits = (id) => ORDERED.filter((u) => contestsOf(u).some((c) => c.id === id)).length;
  $app.innerHTML = `<div class="h cp">
    <header class="h-top"><div class="h-wrap">
      <a class="h-brand" href="#/"><img src="${A}docssam-A1-mouth-closed.webp" alt="" width="28" height="42"><span>지필드 <b>사이언스 랩</b></span></a>
      <nav class="h-nav" aria-label="바로 가기"><a href="#/">교과 실험</a><a class="h-keep" href="#/contests" aria-current="page">대회 준비</a><a href="#/bank">문제은행</a><a class="h-intro" href="../intro/">교재 소개</a></nav>
    </div></header>

    <section class="cp-hero"><div class="h-wrap">
      <p class="h-eyebrow">과학탐구 · 자연관찰 · 발명</p>
      <h1>대회 준비</h1>
      <p class="h-lede">대회마다 무엇을 내고 심사에서 무엇을 보는지 먼저 봐요. 그다음 같은 꼴로 연습하고, 대회 날처럼 시간을 재 봐요.</p>
    </div></section>

    <main>
      <section class="h-sec cp-first"><div class="h-wrap">
        <div class="cp-cards">${CONTESTS.map((c) => card(c, c.id === 'inquiry' ? `실험 ${nUnits('inquiry')}가지` : c.id === 'nature' ? '<span data-n="observe">연습 세트</span> · 공원 지도' : '<span data-n="invent">연습 세트</span> · 서류 양식 셋')).join('')}</div>
      </div></section>

      <section class="h-sec alt" id="cp-inquiry"><div class="h-wrap">
        <header class="h-sec-head"><p class="h-num">01</p><div><h2>실험 ${ORDERED.length}가지</h2><p>변인을 하나만 바꾸는 실험을 3D로 보고, 탐구보고서까지 써요. 과학탐구대회 연습이 중심이고, 자연관찰·발명 연습이 되는 실험에는 따로 표시했어요.</p></div></header>
        <div class="cp-groups">${unitRows(rec)}</div>
      </div></section>

      <section class="h-sec" id="cp-nature"><div class="h-wrap">
        <header class="h-sec-head"><p class="h-num">02</p><div><h2>자연관찰 연습</h2><p>대회 날 받는 과제와 같은 꼴로 3D 표본과 실사 사진을 관찰하고, 예시 보고서를 따라 써요.</p></div></header>
        <a class="cp-park" href="${LAB}field"><img src="${A}park/park-wide.webp" alt="" loading="lazy" width="1600" height="900"><span><b>${ic('map')}공원 지도로 걷기</b><small>대회장처럼 장소를 옮겨 다니며 관찰해요</small></span></a>
        <div class="cp-groups" data-fill="observe"><p class="cp-wait">연습 세트를 불러오는 중이에요…</p></div>
      </div></section>

      <section class="h-sec alt" id="cp-invent"><div class="h-wrap">
        <header class="h-sec-head"><p class="h-num">03</p><div><h2>발명 연습</h2><p>생활 속 불편한 장면에서 시작해 내 생각을 먼저 쓰고, 발명 기법으로 바꿔 보고, 설명서와 3분 설명까지 해요. 주제는 모두 연습 주제예요.</p></div></header>
        <div class="cp-groups" data-fill="invent"><p class="cp-wait">연습 세트를 불러오는 중이에요…</p></div>
      </div></section>
    </main>
    <footer class="h-foot"><div class="h-wrap"><p><b>지필드 사이언스 랩</b> · 대회 준비</p><p>대회 요강은 해마다·시도마다 바뀌어요. 대회 안내의 출처와 해를 함께 확인하세요.</p></div></footer>
  </div>`;

  let alive = true;
  const fill = (key, html, n) => {
    if (!alive) return;
    const $g = $app.querySelector(`[data-fill="${key}"]`); if ($g) $g.innerHTML = html;
    const $n = $app.querySelector(`[data-n="${key}"]`); if ($n) $n.textContent = `연습 세트 ${n}개`;
  };
  const fail = (key) => fill(key, `<p class="cp-wait">목록을 불러오지 못했어요. <a href="${LAB}contest/${key === 'observe' ? 'nature' : 'invent'}">대회 폴더</a>에서 열어요.</p>`, '');
  import('../data/observe-sets.js').then(({ OBSERVE_SETS, STAGES }) => fill('observe', Object.entries(STAGES).map(([k, st]) => {
    const sets = OBSERVE_SETS.filter((s) => s.stage === k);
    return sets.length ? `<div class="cp-group"><h3>${ic(st.icon)}${esc(st.title)} <small>${esc(st.sub)}</small></h3>${setRows(sets, 'observe')}</div>` : '';
  }).join(''), OBSERVE_SETS.length)).catch(() => fail('observe'));
  import('../data/invent-sets.js').then(({ INVENT_SETS }) => fill('invent', `<div class="cp-group"><h3>${ic('bulb')}연습 세트 <small>불편 찾기 → 내 생각 → 발명 기법 → 시험 → 설명서</small></h3>${setRows(INVENT_SETS, 'invent')}</div>`, INVENT_SETS.length)).catch(() => fail('invent'));
  return () => { alive = false; };
}
