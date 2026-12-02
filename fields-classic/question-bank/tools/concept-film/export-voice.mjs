// 개념 영상 대사 → 독쌤 목소리 목록(data/voice/concept-film.voice.json). 영상 대사(concept-film/*-script.js)를 고치면 다시 돌린다.
//   node fields-classic/question-bank/tools/concept-film/export-voice.mjs
// 음성은 scripts/omnivoice-docssam.py(러너 omnivoice-docssam-deck.yml)가 science-lab/audio/docssam/ 에 만든다.
import { writeFileSync } from "node:fs";
const FILMS = ["sss", "pb", "ab"];
const lines = [];
for (const f of FILMS) {
  const { CUES } = await import(new URL(`../../concept-film/${f}-script.js`, import.meta.url));
  for (const c of CUES) lines.push({ id: c.id, text: c.say });
}
// 그림 논증 영상(proof-film): 2과정 G1~G5 논증마다(작도 셋은 위 영상)
const { buildProofFilm, PROOF_TAGS, CUSTOM_FILMS } = await import(new URL("../../concept-film/proof-film-script.js", import.meta.url));
for (const b of Object.keys(PROOF_TAGS)) {
  const { PROOFS } = await import(new URL(`../../course2-proofs/${b}.js`, import.meta.url));
  for (const pr of PROOFS) if (!CUSTOM_FILMS[`${b}/${pr.id}`]) for (const c of buildProofFilm(b, pr).cues) lines.push({ id: c.id, text: c.say });
}
const out = new URL("../../data/voice/concept-film.voice.json", import.meta.url);
writeFileSync(out, JSON.stringify({ voice: "docssam-omnivoice", note: "개념 영상(concept-film) 독쌤 말. 손으로 고치지 말고 tools/concept-film/export-voice.mjs 로 다시 만든다. 음성 파일은 science-lab/audio/docssam/ (scripts/omnivoice-docssam.py).", lines }, null, 1) + "\n");
console.log(`concept-film.voice.json: ${lines.length}줄`);
