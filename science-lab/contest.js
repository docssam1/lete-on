// 대회 폴더 — #/contest/<대회>. 첫 화면에서 대회를 누르면 맨 앞 장(대회 안내 카드)에서 이리로 온다.
// 한 폴더 = 이 대회가 무엇인지 · 대회 날 하는 일 · 심사에서 보는 것 · 여기서 연습하는 법 · 자주 나온 과제 · 나가기 전에 · 근거 자료 + 이 대회로 연습할 곳(연습 세트·실험).
// 내용은 data/contests.js(근거와 「확인 못 함」까지 그 파일에 적는다).
import { CONTESTS, ORDERED, contestsOf, levelOf, domainOf } from './data/curriculum.js';
import { CONTEST_GUIDE } from './data/contests.js';
import { OBSERVE_SETS, STAGES, setsOf } from './data/observe-sets.js';
import { INVENT_SETS } from './data/invent-sets.js';
import { PREP_STEPS, blankPackHtml, journalHtml, priorHtml, summaryHtml, printDoc } from './invent-docs.js';
import { ic } from './icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function renderContest($app, { topbar, footer }, id) {
  const C = CONTESTS.find((c) => c.id === id) || CONTESTS.find((c) => c.id === 'nature'), G = CONTEST_GUIDE[C.id];
  const units = ORDERED.filter((u) => contestsOf(u).includes(C)), sets = C.id === 'nature' ? OBSERVE_SETS : [];
  const pct = G.judge.rows.every((r) => /%$/.test(r[1]));
  let n = 0; const sheet = (title, body, cls = '') => `<section class="ct-sheet ${cls}"><h2><span>${String(++n).padStart(2, '0')}</span>${esc(title)}</h2>${body}</section>`;
  const dl = (rows, cls = '') => `<dl class="ct-dl ${cls}">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  const unitLi = (u) => `<li><a href="#/u/${u.id}"><span class="lv">${esc(levelOf(u).title)}</span><b>${esc(u.title)}</b><small>${esc(domainOf(u).title)} · ${esc(u.activity.title)}</small></a><a class="rp" href="#/u/${u.id}/report?ct=${C.id}">보고서 →</a></li>`;
  const setLi = (x) => `<li><a href="#/observe/${x.id}"><span class="lv">${x.level === 'mid' ? '중등' : '초등'}</span><b>${esc(x.title)}</b><small>표본 ${x.mod.SPECIMENS.length}종 · ${esc(x.steps.slice(0, 3).join(' → '))} …</small></a></li>`;
  $app.innerHTML = `${topbar('#/')}
  <main class="opened contest-page ct-${C.id}" style="--ct:${G.color}">
    <div class="wrap unit-head folder-label ct-head"><span class="label-tab">${ic(G.icon)}대회 폴더</span>
      <nav class="ct-folders" aria-label="대회 폴더">${CONTESTS.map((c) => `<a href="#/contest/${c.id}" class="${c.id}" aria-current="${c.id === C.id}">${ic(CONTEST_GUIDE[c.id].icon)}${esc(c.title)}</a>`).join('')}</nav>
      <h1>${esc(C.title)}</h1>
      <p class="ct-sub">${esc(C.sub)}</p>
      <p class="sub">${esc(G.lead)}</p>
      <div class="ct-jump">${C.id === 'invent' ? INVENT_SETS.slice(0, 1).map((x) => `<a href="#/invent/${x.id}">${ic('bulb')}발명 연습 세트 ${INVENT_SETS.length}개</a>`).join('') : ''}${sets.length ? Object.entries(STAGES).map(([k, st]) => { const xs = sets.filter((x) => x.stage === k); return `<a href="#/observe/${xs[0].id}">${ic(st.icon)}${esc(st.title)} ${xs.length}개</a>`; }).join('') : ''}${units.length ? `<a href="#/contest/${C.id}" data-scroll="ct-practice">이 대회로 연습할 실험 ${units.length}개</a>` : ''}</div>
    </div>
    ${C.id === 'invent' ? `<section class="wrap ct-park" aria-label="발명대회 대회 날 모의"><a class="ct-mock" href="#/imock"><b>${ic('timer')}대회 날 모의 — 면담 심사</b><small>내 발명품을 들고 심사위원 3명 앞에 앉아요. 3분 동안 설명하고, 10분 동안 질문에 답한 뒤 심사 기준 네 가지로 돌아봐요.</small><i>면담실로 ▶</i></a></section>` : ''}${C.id === 'nature' ? `<section class="wrap ct-park" aria-label="자연관찰 탐험"><a class="ct-explore" href="#/field"><img src="./assets/park/park-wide.webp" alt="" loading="lazy"><span><b>${ic('map')}자연관찰 탐험 시작</b><small>공원 지도가 화면 가득 열려요. 「다음」만 눌러도 장소마다 관찰하고, 예시 보고서를 보며 인쇄한 양식에 따라 그려요.</small><i>시작 ▶</i></span></a><a class="ct-mock" href="#/mock"><b>${ic('timer')}대회 날 모의</b><small>그날 처음 받는 과제(봉투)로 120분 · 60분 · 30분 안에 관찰하고 보고서를 내요. 도중에 심사위원이 묻고, 끝나면 심사 기준으로 스스로 점검해요.</small><i>봉투 열기 ▶</i></a></section>` : ''}
    <div class="wrap ct-grid" id="ct-guide">
      <div class="ct-main">
        ${sheet('이 대회는', `${dl(G.names, 'names')}${dl(G.facts)}`)}
        ${G.pre ? sheet('사전 탐구보고서(대회 전)', `<p class="ct-p">${esc(G.pre.lead)}</p>${dl(G.pre.rows)}<p class="ct-src">기준: ${esc(G.pre.src)}</p>
          <ul class="ct-list">${setsOf('report').map((x) => `<li>${esc(x.title)} <a class="ct-go" href="#/observe/${x.id}">연습 세트 →</a></li>`).join('')}</ul>`, 'pre') : ''}
        ${sheet('대회 날 하는 일', `<ol class="ct-steps">${G.day.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`)}
        ${sheet('심사에서 보는 것', `${pct ? `<div class="ct-bar">${G.judge.rows.map(([k, v]) => `<span style="flex:${parseFloat(v)}"><b>${esc(v)}</b>${esc(k)}</span>`).join('')}</div>` : ''}
          <table class="ct-table"><thead><tr><th>영역</th>${G.judge.rows.some((r) => r[1]) ? '<th>비중</th>' : ''}<th>보는 것</th></tr></thead><tbody>${G.judge.rows.map(([k, v, w]) => `<tr><th>${esc(k)}</th>${G.judge.rows.some((r) => r[1]) ? `<td class="num">${esc(v)}</td>` : ''}<td>${esc(w)}</td></tr>`).join('')}</tbody></table>
          <p class="ct-src">기준: ${esc(G.judge.src)}</p>${G.judge.note ? `<p class="ct-note">${esc(G.judge.note)}</p>` : ''}`)}
        ${sheet('그래서 여기서는 이렇게 연습해요', `<ul class="ct-train">${G.train.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul>`, 'train')}
        ${C.id === 'invent' ? sheet('내 발명품 준비 순서와 서류', `<p class="ct-p">연습 세트는 이 순서를 한 번 따라가 보는 거예요. 내 발명품도 같은 순서로 준비해요. 세트마다 서류 예시가 있어요(세트 화면 「예시 발명 설명서」 아래 줄).</p>
          <ol class="ct-prep">${PREP_STEPS.map((x) => `<li><b>${esc(x.t)}</b><span>${esc(x.d)}</span><em>${esc(x.doc)}</em></li>`).join('')}</ol>
          <div class="ct-forms"><button type="button" data-form="pack">${ic('print')}빈 양식 세 장 한꺼번에</button><button type="button" data-form="journal">탐구일지</button><button type="button" data-form="prior">선행 기술 조사표</button><button type="button" data-form="summary">작품요약서</button><a href="#/imock">${ic('timer')}대회 날 모의</a></div>
          <p class="ct-note">연습 양식이에요. 대회에 낼 때는 그해 요강의 서식을 써요.</p>`, 'prep') : ''}
        ${G.tasks ? sheet('자주 나온 과제', `<p class="ct-p">${esc(G.tasks.lead)}</p><ul class="ct-list">${G.tasks.rows.map(([t, set]) => `<li>${esc(t)}${set ? ` <a class="ct-go" href="#/observe/${set}">연습 세트 →</a>` : ''}</li>`).join('')}</ul>`) : ''}
        ${sheet('나가기 전에', `<ul class="ct-list warn">${G.cautions.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}
        ${sheet('근거 자료', `<ul class="ct-list src">${G.src.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="ct-note">요강은 해마다, 시·도마다 바뀌어요. 이 안내는 연습을 위한 정리이고, 대회에 나갈 때는 그해 요강이 기준이에요.</p>`)}
      </div>
      <aside class="ct-side" id="ct-practice" aria-label="이 대회로 연습할 곳">
        ${sets.length ? Object.entries(STAGES).map(([k, st]) => `<div class="ct-box"><h3>${ic(st.icon)}${esc(st.title)} <small>${esc(st.sub)}</small></h3><ol class="ct-links">${sets.filter((x) => x.stage === k).map(setLi).join('')}</ol></div>`).join('') : ''}
        ${C.id === 'invent' ? `<div class="ct-box"><h3>${ic('bulb')}발명 연습 세트 <small>불편 찾기 → 내 생각 → 발명 기법으로 바꿔 보기(3D) → 같은 방법으로 시험 → 설명서 · 3분 설명</small></h3><ol class="ct-links">${INVENT_SETS.map((x) => `<li><a href="#/invent/${x.id}"><span class="lv">${x.level === 'mid' ? '중등' : '초등'}</span><b>${esc(x.title)}</b><small>연습 주제 · 기법 ${Object.values(x.mod.DESIGNS).filter((d) => d.tech).length}가지 · ${esc(x.steps.slice(0, 3).join(' → '))} …</small></a></li>`).join('')}</ol></div>` : ''}
        <div class="ct-box"><h3>${ic('flask')}${C.id === 'nature' ? '사전 탐구보고서 주제로 해 볼 실험' : '이 대회로 연습할 실험'} <small>「보고서 →」는 ${esc(C.title)} 양식으로 열려요(처음 쓸 때)</small></h3><ol class="ct-links">${units.map(unitLi).join('')}</ol></div>
      </aside>
    </div>
  </main>${footer()}`;
  // 자연관찰 폴더는 공원 지도부터(원장 2026-10-25) — 지도는 전체 화면 탐험(#/field)으로 연다(원장 2026-10-27 「맵도 전체 페이지」)
  // 같은 쪽 안에서 내려가기(해시 라우터라 #아이디 링크를 쓰지 않는다)
  $app.querySelectorAll('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById(a.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }); }));
  const FORMS = { pack: blankPackHtml, journal: () => journalHtml(null, false), prior: () => priorHtml(null, false), summary: () => summaryHtml(null, false) };
  $app.querySelectorAll('[data-form]').forEach((b) => b.addEventListener('click', () => printDoc(FORMS[b.dataset.form]())));
  return { destroy() {} };
}
