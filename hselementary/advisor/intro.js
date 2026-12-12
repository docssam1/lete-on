/* 메인 화면 「프로그램 소개」: 한 문제가 6장면(문제 고르기 → 힌트 → 풀이 → 유사문제 → 오답 모으기 → 오답노트 만들기)을 따라간다.
   장면 길이는 각 figure의 data-dur. 화면에 보일 때만 돌고(안 보이면 그 자리에서 멈춤), 번호를 누르면 그 장면부터, ❚❚로 멈추고 다시 이어 간다.
   모션 줄이기 설정이면 자동으로 넘기지 않고, 장면마다 끝 모습만 보여 준다(CSS). */
(function () {
  'use strict';
  const root = document.getElementById('programIntro'); if (!root) return;
  const scenes = [...root.querySelectorAll('.pi-scene')], tabs = [...root.querySelectorAll('.pi-tab')], pauseBtn = root.querySelector('.pi-pause');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const durOf = i => Number(scenes[i].dataset.dur) || 6250;
  let index = 0, timer = 0, startedAt = 0, left = durOf(0), paused = false, visible = false, seenOnce = false;

  function show(n) {
    const prev = scenes[index];
    index = (n + scenes.length) % scenes.length;
    const cur = scenes[index];
    if (prev !== cur && prev.classList.contains('on')) {   // 꺼지는 장면은 사라지는 동안만 계속 움직인다
      prev.classList.remove('on'); prev.classList.add('was');
      setTimeout(() => prev.classList.remove('was'), 375);
    }
    cur.classList.remove('on', 'was'); void cur.getBoundingClientRect(); cur.classList.add('on');
    scenes.forEach(el => el.setAttribute('aria-hidden', String(el !== cur)));
    root.style.setProperty('--dur', durOf(index) + 'ms');
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle('is-on', on);
      if (on) { tab.setAttribute('aria-current', 'step'); const bar = tab.querySelector('.pi-prog'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      else tab.removeAttribute('aria-current');
    });
    left = durOf(index);
  }
  function stop() { if (!timer) return; clearTimeout(timer); timer = 0; left = Math.max(0, left - (performance.now() - startedAt)); }
  function run() {
    stop(); if (reduce || paused || !visible) return;
    startedAt = performance.now();
    timer = setTimeout(() => { timer = 0; show(index + 1); run(); }, left);
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => { stop(); show(i); run(); }));
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    root.classList.toggle('is-paused', paused);
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? '소개 애니메이션 다시 재생' : '소개 애니메이션 멈추기');
    paused ? stop() : run();
  });

  show(0);
  if (reduce || !('IntersectionObserver' in window)) { visible = true; run(); return; }
  root.classList.add('is-away');
  new IntersectionObserver(entries => {
    const seen = entries.some(e => e.isIntersecting); if (seen === visible) return;
    visible = seen; root.classList.toggle('is-away', !seen);
    if (!seen) return stop();
    if (!seenOnce) { seenOnce = true; show(index); }   // 처음 보일 때는 첫 장면을 처음부터
    run();
  }, { threshold: .3 }).observe(root);
})();
