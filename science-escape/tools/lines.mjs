// m/<번호>/data.js의 대사를 녹음 목록(voice/lines.json)에 옮긴다: node science-escape/tools/lines.mjs. 글이 바뀐 줄은 옛 녹음(raw)을 지워 다시 녹음하게 한다.
import fs from "node:fs"; import { DATA, whoOf } from "../m/index.js";
const f = new URL("../voice/lines.json", import.meta.url), L = JSON.parse(fs.readFileSync(f, "utf8")), at = new Map(L.map((x) => [x.id, x])); let add = 0, fix = 0;
for (const d of DATA) for (const [id, v] of Object.entries(d.lines)) { const [text, say = text] = [v].flat(), x = { id, text, say, ...(whoOf(id) === "sam" ? { who: "sam" } : {}) }, old = at.get(id); if (!old) { L.push(x); add++; } else if (old.say !== say) { Object.assign(old, x); fix++; for (const p of [`raw/${id}.mp3`, `${id}.mp3`]) fs.rmSync(new URL(`../voice/${p}`, import.meta.url), { force: true }); } else Object.assign(old, x); }
fs.writeFileSync(f, JSON.stringify(L, null, 1) + "\n"); console.log(`대사 ${L.length}줄 · 새로 ${add} · 고침 ${fix}`);
