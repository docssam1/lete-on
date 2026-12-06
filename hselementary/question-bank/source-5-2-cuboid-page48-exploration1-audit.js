"use strict";
const assert = require("node:assert/strict");
const api = require("./source-5-2-cuboid-page48-exploration1.js");
const item = api.build();
assert.equal(item.automaticGrading, false);
assert.equal(item.publisherKeyVerified, false);
assert.equal((item.prompt.match(/<li>/g) || []).length, 6);
// 2026-11-30 원본 비율(세로로 긴 상자)·면 음영으로 다시 그려 숨은 모서리 좌표가 바뀜(ㄹ-ㅇ, ㅁ-ㅇ, ㅇ-ㅅ 세 모서리 점선은 그대로).
assert.ok(item.prompt.includes('stroke-dasharray="4 3" d="M85 25 V160 M35 210 L85 160 H205"'));
for (const answer of ["ㄱㄹㅇㅁ", "ㄹㄷㅅㅇ", "ㅁㅂㅅㅇ", "ㄹㅇ", "ㅇㅅ", "ㅇㅁ", "ㄱㅁㅇㄹ", "ㄱㄴㄷㄹ", "8개", "12개", "6개", "12−5=7개"]) assert.ok(item.solution.includes(answer));
const type = {id: api.sourceItemId, sourceItemId: api.sourceItemId, generatorKey: api.generatorKey, sourceVerified: true, reviewLocked: false};
assert.ok(api.resolves(type));
assert.ok(!api.resolves({...type, reviewLocked: true}));
assert.ok(!api.resolves({...type, sourceVerified: false}));
console.log("PASS: six questions, hidden edges, source answers, manual grading and release guard");
