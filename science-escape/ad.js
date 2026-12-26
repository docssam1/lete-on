// 소개 페이지: 영상 장면 단추 · 방마다 사건 이름 · 게임 그림 · 보일 때만 도는 짧은 영상. 장면 시각은 tools/film/cue.js 와 같다
import { ROOMS, ALL, gamesOf } from "./units.js?v=34";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], V = "?v=34", film = $("#film"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SCENES = [[0, "책 속 사건", "book"], [12.3, "사건 마을", "town"], [14.8, "커튼 사건", "case"], [31.4, "더 많은 미션", "more"], [39.3, "탐구보고서", "sheet"], [46.95, "주사위 섬", "isle"]];
$("#scenes").innerHTML = SCENES.map(([t, n, id]) => `<button type="button" data-at="${t}"><img src="./ad/scene-${id}.webp${V}" alt="" width="320" height="180"><b>${n}</b></button>`).join("");
const tabs = $$("#scenes button");
const now = () => { let k = -1; if (film.currentTime || !film.paused) SCENES.forEach((s, i) => { if (film.currentTime >= s[0] - 0.05) k = i; }); tabs.forEach((b, i) => b.setAttribute("aria-current", String(i === k))); };
const playAt = (t) => { const go = () => { film.currentTime = t; film.play().catch(() => {}); }; if (film.readyState) go(); else { film.addEventListener("loadedmetadata", go, { once: true }); film.load(); } };
tabs.forEach((b) => b.addEventListener("click", () => playAt(Number(b.dataset.at))));
["timeupdate", "seeked", "play"].forEach((e) => film.addEventListener(e, now));
/* 소개 영상은 늘 소리가 켜진 채로 시작한다(원장 2026-12-26). 보는 사람이 끄면 그 화면에서는 그대로 둔다 */
const loud = () => { film.defaultMuted = false; film.muted = false; film.volume = 1; };
loud(); addEventListener("pageshow", loud);
/* 누르기 전에는 조작 줄이 제목을 가리지 않게 단추만 둔다 */
const big = $("#play"); film.controls = false; big.addEventListener("click", () => playAt(0)); film.addEventListener("play", () => { big.hidden = true; film.controls = true; });
$("#again").addEventListener("click", () => { $(".film").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); playAt(0); });

/* 방마다 사건 열 개. 넓은 화면은 늘 펼치고, 좁은 화면은 누르면 펼친다 */
const wide = matchMedia("(min-width: 860px)"), rooms = $("#rooms");
rooms.innerHTML = ROOMS.map((r) => `<details class="is-${r.id}"><summary><img src="./assets/fr-${r.friend}.webp" alt="" width="72" height="72"><b>${r.name} 방</b><span>사건 10개</span></summary><ol>${r.missions.map((m) => `<li>${m}</li>`).join("")}</ol></details>`).join("");
const fold = () => $$("#rooms details").forEach((d, i) => { d.open = wide.matches || i === 0; });
fold(); wide.addEventListener("change", fold);
rooms.addEventListener("click", (e) => { if (wide.matches && e.target.closest("summary")) e.preventDefault(); });

$("#wall").innerHTML = ALL().flatMap((m) => gamesOf(m)).filter((_, i) => i % 5 === 1).map((g) => `<img src="./assets/pick-${g.id}.webp?v=34" alt="${g.name}" loading="lazy" width="360" height="220">`).join("");

/* 짧은 영상: 화면에 들어오면 받아서 돌리고, 나가거나 소개 영상이 돌 때는 멈춘다 */
const loops = $$("video[data-loop]"), seen = new Set();
const run = () => loops.forEach((v) => { if (seen.has(v) && film.paused && !calm) { if (!v.src) v.src = `./ad/${v.dataset.loop}.mp4${V}`; if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); });
const io = new IntersectionObserver((list) => { list.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); run(); }, { threshold: 0.3 });
loops.forEach((v) => { v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.poster = `./ad/${v.dataset.loop}.webp${V}`; v.width = 960; v.height = 540; io.observe(v); });
["play", "pause", "ended"].forEach((e) => film.addEventListener(e, run));
