/* 메인 화면 「프로그램 소개」: 6장면을 차례로 보여 준다. 화면에 보일 때만 돌고, 누르면 그 장면부터, ❚❚로 멈춘다. */
(function () {
  'use strict';
  const root = document.getElementById('programIntro'); if (!root) return;
  const scenes = [...root.querySelectorAll('.pi-scene')], tabs = [...root.querySelectorAll('.pi-tab')], pauseBtn = root.querySelector('.pi-pause');
  const DUR = 7000, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.style.setProperty('--dur', DUR + 'ms');
  let index = 0, timer = 0, paused = reduce, visible = false;
  function show(n) {
    index = (n + scenes.length) % scenes.length;
    scenes.forEach((el, i) => { el.classList.remove('on'); if (i === index) { void el.getBoundingClientRect(); el.classList.add('on'); } });
    tabs.forEach((tab, i) => { const on = i === index; tab.classList.toggle('is-on', on); on ? tab.setAttribute('aria-current', 'step') : tab.removeAttribute('aria-current'); if (on) { const bar = tab.querySelector('.pi-prog'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } });
  }
  function schedule() { clearTimeout(timer); if (paused || !visible) return; timer = setTimeout(() => { show(index + 1); schedule(); }, DUR); }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => { show(i); schedule(); }));
  function setPaused(value) {
    paused = value; root.classList.toggle('is-paused', paused); pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? '소개 애니메이션 다시 재생' : '소개 애니메이션 멈추기');
    if (!paused) show(index); schedule();
  }
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  if (reduce) { root.classList.add('is-paused'); pauseBtn.setAttribute('aria-pressed', 'true'); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { const seen = entries.some(e => e.isIntersecting); if (seen === visible) return; visible = seen; root.classList.toggle('is-away', !seen); if (seen && !paused) show(index); schedule(); }, { threshold: .25 }).observe(root);
  } else { visible = true; schedule(); }
})();
