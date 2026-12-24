// 과학 방탈출이 쓰는 소리 · 목소리 · 기록 · 작은 도구. 소리와 「딩동댕」은 연산 방탈출(../number-escape/app.js)과 같은 것이다.
import { VOICED } from "./voice/list.js?v=28";
import { TALK, PAL, SAM, lineId } from "./talk.js?v=28";
import { CASES, setCase, caseNow } from "./cases.js?v=28";
export const app = document.getElementById("app"), dialog = document.getElementById("dialog"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const later = (ms) => new Promise((ok) => setTimeout(ok, calm ? 0 : ms));
/* 기록: 이 기기에만 남는다 */
const KEY = "science-escape:v1";
export const store = { stamps: [0, 0, 0], stamps2: [0, 0, 0], mode: "book", games: {}, told: {}, name: "", lv: 0, mute: false, seen: false };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* 저장소가 막힌 기기 */ }
{ const q = new URLSearchParams(location.search).get("case"); if (CASES[q]) store.mode = q; } setCase(store.mode);
export const stamps = (id = caseNow().id) => (store[CASES[id].seal] ||= [0, 0, 0]), voiceId = (id) => lineId(id, caseNow().voice), line = (id) => TALK[voiceId(id)];
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 그대로 진행 */ } };

/* 소리: 만들어 쓰는 짧은 소리(파일 없음) */
let ac, bus; if (navigator.audioSession) try { navigator.audioSession.type = "playback"; } catch { /* 옛 기기 */ }
/* 아이폰·아이패드는 무음 스위치나 화면 전환 뒤에 소리 상자를 멈춘다 → 위에서 재생용으로 알리고, 누를 때마다 다시 깨운다 */
const wake = () => { try { if (!ac) { ac = new AudioContext(); const c = ac.createDynamicsCompressor(), e = ac.createDelay(1), f = ac.createGain(), w = ac.createGain(); bus = ac.createGain(); bus.gain.value = 1.5; c.threshold.value = -14; e.delayTime.value = 0.13; f.gain.value = 0.28; w.gain.value = 0.22; bus.connect(c); bus.connect(e); e.connect(f).connect(e); e.connect(w).connect(c); c.connect(ac.destination); } if (ac.state !== "running") ac.resume()?.catch?.(() => {}); } catch { /* 소리 없이 */ } return ac; };
const tone = (f, t = 0, d = .12, type = "triangle", g = .12, to = f) => { if (store.mute || !wake()) return; try { const o = ac.createOscillator(), a = ac.createGain(), s = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(to, s + d); a.gain.setValueAtTime(.0001, s); a.gain.exponentialRampToValueAtTime(g, s + .006); a.gain.exponentialRampToValueAtTime(.0006, s + d); o.connect(a).connect(bus); o.start(s); o.stop(s + d + .02); } catch { /* 소리 없이 */ } };
/* 유리 종소리: 바탕음 위에 빨리 사라지는 높은 울림을 얹는다 */
const bell = (f, t = 0, d = .5, g = .2) => { tone(f, t, d, "sine", g); tone(f * 2, t, d * .6, "sine", g * .35); tone(f * 2.76, t, d * .35, "sine", g * .22); tone(f * 5.4, t, d * .14, "sine", g * .12); };
/** 떨림 수 f인 소리를 sec초 동안(9번 미션) */
export const hum = (f, sec = .6) => tone(f, 0, sec, "triangle", .2);
/* 잇달아 맞히면 정답 소리가 한 음씩 올라간다 */
let streak = 0; const UP = [1, 1.122, 1.26, 1.335, 1.498];
export const snd = {
  ok: () => { const k = UP[Math.min(streak++, 4)]; tone(300, 0, .07, "sine", .3, 900); [784, 988, 1175, 1568].forEach((f, i) => bell(f * k, .04 + i * .085, i === 3 ? .75 : .32, i === 3 ? .26 : .2)); [0, 1, 2, 3, 4].forEach((i) => tone(2600 + Math.random() * 1800, .36 + i * .06, .12, "sine", .045)); },
  no: () => { streak = 0; tone(330, 0, .16, "triangle", .22, 262); tone(247, .17, .26, "triangle", .22, 185); },
  tap: () => tone(620, 0, .06, "sine", .16, 480), gem: () => bell(1500 + Math.random() * 500, 0, .16, .11),
  alarm: () => [0, .32, .64].forEach((t) => tone(620, t, .24, "square", .05, 430)), rattle: () => [0, .09, .2, .29].forEach((t) => tone(180 + Math.random() * 90, t, .06, "square", .08, 120)),
  bolt: () => { tone(150, 0, .09, "square", .12, 90); bell(660, .09, .3, .2); }, drop: () => { tone(420, 0, .1, "square", .1, 180); tone(300, .12, .08, "square", .08, 140); }, door: () => { tone(70, 0, 1.3, "sawtooth", .09, 120); tone(520, 0, 1.2, "sine", .03, 300); },
  stamp: () => { tone(150, 0, .2, "sine", .7, 46); tone(900, 0, .04, "square", .08, 200); }, win: () => { [523, 659, 784, 1047].forEach((f, i) => bell(f, i * .12, .34, .2)); [1047, 1319, 1568].forEach((f) => bell(f, .5, 1.1, .16)); }
};
Object.assign(snd, { beam: () => { tone(500, 0, .5, "sine", .09, 1900); tone(1000, .05, .5, "sine", .05, 2600); }, sizzle: () => { for (let i = 0; i < 16; i++) tone(2600 + Math.random() * 3200, i * .06, .05, "square", .018); tone(420, 0, 1.1, "sine", .1, 130); }, turn: () => { tone(260, 0, .06, "square", .06, 340); bell(1400, .05, .16, .08); } });
export function burst(el) { const r = el.getBoundingClientRect(), b = document.createElement("div"); b.className = "burst"; b.style.left = `${r.left + r.width / 2}px`; b.style.top = `${r.top + r.height / 2}px`; b.setAttribute("aria-hidden", "true"); b.innerHTML = `<b>딩동댕!</b>${calm ? "" : Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283 + Math.random() * .3, d = 60 + Math.random() * 60; return `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 300}deg;--c:var(${["--yellow", "--b-gem", "--b-spark"][i % 3]})"></i>`; }).join("")}`; document.body.append(b); setTimeout(() => b.remove(), 1100); }

/* 목소리: 정해진 말은 녹음(voice/<이름>.mp3), 나머지는 글로만. 소리 상자는 하나 — 아이폰은 손가락으로 연 상자만 나중에 말할 수 있다 */
const box = new Audio(); let speech = null, face = () => {};
addEventListener("pointerdown", () => { if (speech) return; box.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; box.play().catch(() => {}); }, { once: true, capture: true });
addEventListener("pointerdown", wake, true); addEventListener("keydown", wake, true);
export const talk = {
  face(f) { face = f; },
  stop() { if (speech) { speech.onended = speech.onerror = null; speech.pause(); speech = null; } face(false); },
  play(name) { this.stop(); const id = voiceId(name), who = SAM.includes(id) ? "sam" : PAL.includes(id) ? "pal" : "hero", read = later(700 + (TALK[id]?.length || 0) * 95); if (store.mute || !VOICED.has(id)) { face(true, who); return read.then(() => { if (!speech) face(false); }); } return new Promise((ok) => { const s = speech = box; s.src = `./voice/${id}.mp3?v=28`; s.onended = () => { face(false); ok(); }; s.onerror = () => { face(false); read.then(ok); }; s.play().then(() => face(true, who)).catch(() => read.then(ok)); }); }
};
export const speaker = () => `<button type="button" class="sound" data-sound aria-pressed="${!store.mute}">${store.mute ? "소리 켜기" : "소리 끄기"}</button>`;
document.addEventListener("click", (e) => { const b = e.target.closest("[data-sound]"); if (!b) return; store.mute = !store.mute; save(); if (store.mute) talk.stop(); b.textContent = store.mute ? "소리 켜기" : "소리 끄기"; b.setAttribute("aria-pressed", String(!store.mute)); });
export const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
