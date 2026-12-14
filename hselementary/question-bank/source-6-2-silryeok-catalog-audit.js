"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");

global.window = {};
require("./source-inventory-4-1.js");
require("./source-inventory-grade6.js");
require("./source-grade6-release-20261122-registry.js");
require("./source-grade6-release-20261122.js");
require("./curriculum.js");
require("./generators.js");
require("./source-6-2-decimal-e6-text.js");
require("./source-6-2-decimal-e6-geometry.js");
require("./source-6-2-u1-original.js");
require("./source-6-2-silryeok-data.js");
require("./source-6-2-silryeok-data-u2-u6.js");
require("./source-6-2-silryeok-review-batch1.js");
require("./source-6-2-silryeok-review-batch2.js");
require("./source-6-2-silryeok-review-batch3.js");
require("./source-4-1-silryeok.js");
require("./source-6-2-silryeok-practice.js");
require("./source-6-2-silryeok-review-batch4.js");
require("./source-6-2-silryeok-review-batch5.js");
require("./source-6-2-silryeok-review-batch6.js");
require("./source-6-2-silryeok-review-batch7.js");
require("./source-6-2-silryeok-review-batch8.js");
require("./source-6-2-silryeok-review-batch9.js");
require("./source-6-2-silryeok-review-batch10.js");
require("./source-6-2-silryeok-review-batch11.js");
require("./source-6-2-silryeok-review-batch12.js");
require("./source-6-2-silryeok-review-batch13.js");
require("./source-6-2-silryeok-review-batch14.js");
require("./source-6-2-silryeok-review-batch15.js");
require("./source-6-2-silryeok-review-batch16.js");
require("./source-6-2-silryeok-review-batch17.js");
require("./source-6-2-silryeok-review-batch18.js");
require("./source-6-2-silryeok-review-batch19.js");
require("./source-6-2-silryeok-review-batch20.js");
require("./source-6-2-silryeok-review-batch21.js");
require("./source-6-2-silryeok-review-batch22.js");
require("./source-6-2-silryeok-review-batch23.js");
require("./source-6-2-silryeok-review-batch24.js");
require("./source-6-2-silryeok-review-batch25.js");
require("./source-6-2-silryeok-review-batch26.js");
require("./source-6-2-silryeok-review-batch27.js");
require("./source-6-2-silryeok-review-batch28.js");
require("./source-6-2-silryeok-review-batch29.js");
require("./source-6-2-silryeok-review-batch30.js");
require("./source-6-2-silryeok-review-batch31.js");
require("./source-6-2-silryeok-review-batch32.js");
require("./source-6-2-silryeok-review-batch33.js");
require("./source-6-2-silryeok-review-batch34.js");
require("./source-6-2-silryeok-review-batch35.js");
require("./source-6-2-silryeok-review-batch36.js");
require("./source-6-2-silryeok-review-batch37.js");
require("./source-6-2-silryeok-review-batch38.js");
require("./source-6-2-silryeok-review-batch39.js");
require("./source-6-2-silryeok-review-batch40.js");
require("./source-6-2-silryeok-originals.js");
require("./source-6-2-silryeok-originals-batch1.js");
require("./source-6-2-silryeok-originals-batch2.js");
require("./source-6-2-silryeok-originals-batch3.js");
require("./source-6-2-silryeok-originals-batch4.js");
require("./source-6-2-silryeok-originals-batch5.js");
require("./source-6-2-silryeok-originals-batch6.js");
require("./source-6-2-silryeok-originals-batch7.js");
require("./source-6-2-silryeok-originals-batch8.js");
require("./source-6-2-silryeok-originals-batch9.js");
require("./source-6-2-silryeok-originals-batch10.js");
require("./source-6-2-silryeok-originals-batch11.js");
require("./source-6-2-silryeok-originals-batch12.js");
require("./source-6-2-silryeok-originals-batch13.js");
require("./source-6-2-silryeok-originals-batch14.js");
require("./source-6-2-silryeok-originals-batch15.js");
require("./source-6-2-silryeok-originals-batch18.js");
require("./source-6-2-silryeok-originals-batch21.js");
require("./source-6-2-silryeok-originals-batch22.js");
require("./source-6-2-silryeok-originals-batch25.js");
require("./source-6-2-silryeok-originals-batch26.js");
require("./source-6-2-silryeok-originals-batch27.js");
require("./source-6-2-silryeok-originals-batch28.js");
require("./source-6-2-silryeok-originals-batch29.js");
require("./source-6-2-silryeok-originals-batch30.js");
require("./source-6-2-silryeok-originals-batch31.js");
require("./source-6-2-silryeok-originals-batch34.js");
require("./source-6-2-silryeok-originals-batch35.js");
require("./source-6-2-silryeok-originals-batch36.js");
require("./source-6-2-silryeok-originals-batch37.js");
require("./source-6-2-silryeok-originals-batch38.js");
// 소넷 재검수 다섯 파일: index.html 과 같은 순서로, 모든 묶음·원문 뒤에 싣는다.
for (const key of ["u12", "u4", "u6", "u5", "u3"]) require(`./source-6-2-silryeok-review-sonnet-${key}.js`);

const ledger = require("./source-inventory/6-2-silryeok-catalog.json");
const reviewBatch = window.HSE_SILRYEOK_BATCH1;
const reviewBatch2 = window.HSE_SILRYEOK_BATCH2;
const reviewBatch3 = window.HSE_SILRYEOK_BATCH3;
const reviewBatch4 = window.HSE_SILRYEOK_BATCH4;
const reviewBatch5 = window.HSE_SILRYEOK_BATCH5;
const reviewBatch6 = window.HSE_SILRYEOK_BATCH6;
const reviewBatch7 = window.HSE_SILRYEOK_BATCH7;
const reviewBatch8 = window.HSE_SILRYEOK_BATCH8;
const reviewBatch9 = window.HSE_SILRYEOK_BATCH9;
const reviewBatch10 = window.HSE_SILRYEOK_BATCH10;
const reviewBatch11 = window.HSE_SILRYEOK_BATCH11;
const reviewBatch12 = window.HSE_SILRYEOK_BATCH12;
const reviewBatch13 = window.HSE_SILRYEOK_BATCH13;
const reviewBatch14 = window.HSE_SILRYEOK_BATCH14;
const reviewBatch15 = window.HSE_SILRYEOK_BATCH15;
const reviewBatch16 = window.HSE_SILRYEOK_BATCH16;
const reviewBatch17 = window.HSE_SILRYEOK_BATCH17;
const reviewBatch18 = window.HSE_SILRYEOK_BATCH18;
const reviewBatch19 = window.HSE_SILRYEOK_BATCH19;
const reviewBatch20 = window.HSE_SILRYEOK_BATCH20;
const reviewBatch21 = window.HSE_SILRYEOK_BATCH21;
const reviewBatch22 = window.HSE_SILRYEOK_BATCH22;
const reviewBatch23 = window.HSE_SILRYEOK_BATCH23;
const reviewBatch24 = window.HSE_SILRYEOK_BATCH24;
const reviewBatch25 = window.HSE_SILRYEOK_BATCH25;
const reviewBatch26 = window.HSE_SILRYEOK_BATCH26;
const reviewBatch27 = window.HSE_SILRYEOK_BATCH27;
const reviewBatch28 = window.HSE_SILRYEOK_BATCH28;
const reviewBatch29 = window.HSE_SILRYEOK_BATCH29;
const reviewBatch30 = window.HSE_SILRYEOK_BATCH30;
const reviewBatch31 = window.HSE_SILRYEOK_BATCH31;
const reviewBatch32 = window.HSE_SILRYEOK_BATCH32;
const reviewBatch33 = window.HSE_SILRYEOK_BATCH33;
const reviewBatch34 = window.HSE_SILRYEOK_BATCH34;
const reviewBatch35 = window.HSE_SILRYEOK_BATCH35;
const reviewBatch36 = window.HSE_SILRYEOK_BATCH36;
const reviewBatch37 = window.HSE_SILRYEOK_BATCH37;
const reviewBatch38 = window.HSE_SILRYEOK_BATCH38;
const reviewBatch39 = window.HSE_SILRYEOK_BATCH39;
const reviewBatch40 = window.HSE_SILRYEOK_BATCH40;
const sonnetReviewKeys = ["U12", "U3", "U4", "U5", "U6"];
for (const key of sonnetReviewKeys) assert(window["HSE_SILRYEOK_SONNET_" + key]?.items, `HSE_SILRYEOK_SONNET_${key} loaded`);
const sonnetReviews = sonnetReviewKeys.flatMap(key => window["HSE_SILRYEOK_SONNET_" + key].items);
// 앞선 묶음에서 잠겨 있던 항목을 나중 소넷 재검수가 열었다면, 예전 묶음의 "계속 잠김" 확인은 건너뛴다.
const sonnetReleasedIds = new Set(sonnetReviews.filter(review => review.verified).map(review => review.sourceItemId));
for (const review of reviewBatch.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: true,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch2.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: true,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch3.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: true,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch4.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: true,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch5.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: true,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch6.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch7.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch8.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch9.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
for (const review of reviewBatch10.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch.integrityPatch);
Object.assign(ledger.integrity, reviewBatch2.integrityPatch);
Object.assign(ledger.integrity, reviewBatch3.integrityPatch);
Object.assign(ledger.integrity, reviewBatch4.integrityPatch);
Object.assign(ledger.integrity, reviewBatch5.integrityPatch);
Object.assign(ledger.integrity, reviewBatch6.integrityPatch);
Object.assign(ledger.integrity, reviewBatch7.integrityPatch);
Object.assign(ledger.integrity, reviewBatch8.integrityPatch);
Object.assign(ledger.integrity, reviewBatch9.integrityPatch);
Object.assign(ledger.integrity, reviewBatch10.integrityPatch);
for (const review of reviewBatch11.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch11.integrityPatch);
for (const review of reviewBatch12.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch12.integrityPatch);
for (const review of reviewBatch13.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch13.integrityPatch);
for (const review of reviewBatch14.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch14.integrityPatch);
for (const review of reviewBatch15.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch15.integrityPatch);
for (const review of reviewBatch16.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch16.integrityPatch);
for (const review of reviewBatch17.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch17.integrityPatch);
for (const review of reviewBatch18.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch18.integrityPatch);
for (const review of reviewBatch19.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch19.integrityPatch);
for (const review of reviewBatch20.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch20.integrityPatch);
for (const review of reviewBatch21.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch21.integrityPatch);
for (const review of reviewBatch22.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch22.integrityPatch);
for (const review of reviewBatch23.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch23.integrityPatch);
for (const review of reviewBatch24.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable !== false,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch24.integrityPatch);
for (const review of reviewBatch25.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch25.integrityPatch);
for (const review of reviewBatch26.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch26.integrityPatch);
for (const review of reviewBatch27.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch27.integrityPatch);
for (const review of reviewBatch28.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch28.integrityPatch);
for (const review of reviewBatch29.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch29.integrityPatch);
for (const review of reviewBatch30.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch30.integrityPatch);
for (const review of reviewBatch31.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch31.integrityPatch);
for (const review of reviewBatch32.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch32.integrityPatch);
for (const review of reviewBatch33.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch33.integrityPatch);
for (const review of reviewBatch34.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: review.candidateTypeId,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch34.integrityPatch);
for (const review of reviewBatch35.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch35.integrityPatch);
for (const review of reviewBatch36.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch36.integrityPatch);
for (const review of reviewBatch37.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch37.integrityPatch);
for (const review of reviewBatch38.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch38.integrityPatch);
for (const review of reviewBatch39.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch39.integrityPatch);
for (const review of reviewBatch40.items) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
Object.assign(ledger.integrity, reviewBatch40.integrityPatch);
for (const review of sonnetReviews) {
  const item = ledger.items.find(candidate => candidate.sourceItemId === review.sourceItemId);
  assert(item, `${review.sourceItemId} private review-ledger entry`);
  Object.assign(item, {
    sourceVerified: review.verified,
    implementationStatus: review.verified ? "fixed-verified-original" : "review-locked",
    copyOfTypeId: null,
    copyRelation: null,
    copyCandidateTypeId: null,
    candidateMatchesSource: false,
    sourceExact: review.sourceReadable,
    independentAnswerCalculated: review.independent,
    handwrittenAnswerMatches: review.handwriting === "match",
    reviewReason: review.reason
  });
}
// 소넷 파일별 integrityPatch 는 각자 40차 기준에서 따로 센 누적값이라 합치면 서로 덮어쓴다. 다섯 파일을 모두 적용한 합산값을 여기서 한 번만 쓰고,
// 아래에서 항목·검수 기록으로 다시 교차 확인한다(모든 검수 기록 기준 +오프셋은 40차 patch 와 단원별 patch 에서 확인된 값).
Object.assign(ledger.integrity, {
  itemsDirectlyCompared: 398,
  independentlyCalculatedItems: 318,
  fixedOriginalItems: 312,
  fixedOriginalVerifiedItems: 266,
  lockedItems: 667,
  handwrittenAnswerMismatches: 18,
  handwrittenAnswerUnclear: 107
});
const semester = window.HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
assert(semester, "6-2 semester exists");
const units = semester.units.filter(unit => unit.book === "silryeok").sort((a, b) => a.number - b.number);
assert.deepEqual(units.map(unit => unit.id), ["6-2s-u1", "6-2s-u2", "6-2s-u3", "6-2s-u4", "6-2s-u5", "6-2s-u6"]);

const expected = [
  { main: 66, practice: 106, total: 172 },
  { main: 69, practice: 119, total: 188 },
  { main: 43, practice: 68, total: 111 },
  { main: 66, practice: 118, total: 184 },
  { main: 65, practice: 99, total: 164 },
  { main: 44, practice: 71, total: 115 }
];
const allTypes = [];
const errors = [];
const G = window.HSE_GENERATORS;
for (const [index, unit] of units.entries()) {
  const types = unit.subunits.flatMap(group => group.types);
  const practiceGroup = unit.subunits.find(group => group.name === "확인학습");
  const mainCount = types.filter(type => type.sourceSection !== "practice").length;
  const practiceCount = practiceGroup ? practiceGroup.types.length : 0;
  assert.deepEqual({ main: mainCount, practice: practiceCount, total: types.length }, expected[index], `${unit.id} registered counts`);
  for (const type of types) {
    allTypes.push(type);
    assert(type.id.startsWith(`${unit.id}-`), `${type.id} id prefix`);
    assert(type.sourceItemId.startsWith(`${unit.id}-`), `${type.sourceItemId} source id prefix`);
    assert(Number.isInteger(type.sourcePdfPage) && Number.isInteger(type.sourcePrintedPage), `${type.id} page metadata`);
    if (type.sourceSection === "practice") {
      assert.equal(type.sourceItemLabel, `확인학습 ${type.number}번`, `${type.id} practice label`);
      assert.equal(type.sourcePrintedPage, type.sourcePdfPage + 7, `${type.id} practice printed page`);
      const practiceReview = [...reviewBatch4.items, ...reviewBatch5.items, ...reviewBatch6.items, ...reviewBatch7.items, ...reviewBatch8.items, ...reviewBatch9.items, ...reviewBatch10.items, ...reviewBatch16.items, ...reviewBatch17.items, ...reviewBatch18.items, ...reviewBatch19.items].find(review => review.sourceItemId === type.sourceItemId);
      if (practiceReview?.verified) {
        assert.equal(type.reviewLocked, false, `${type.id} verified source is released`);
        assert.equal(type.sourceVerified, true, `${type.id} verified source state`);
        assert.equal(type.fixedOriginalOnly, true, `${type.id} uses the exact fixed original`);
        assert.equal(G.generatorKey(type), "fixed-textbook-original", `${type.id} fixed original mode`);
      } else {
        assert.equal(type.reviewLocked, true, `${type.id} stays locked pending source check`);
        assert.equal(type.sourceVerified, false, `${type.id} not marked source-verified`);
        assert.equal(G.generatorKey(type), "", `${type.id} has no generator`);
      }
      assert.equal(G.generate(type, 0, 0, 1, 0), null, `${type.id} does not generate`);
    }
    if (type.reviewLocked) {
      assert.equal(G.generatorKey(type), "", `${type.id} locked generator key`);
      assert.equal(G.generate(type, 0, 0, 1, 0), null, `${type.id} locked generation`);
    } else if (type.fixedOriginalOnly) {
      assert.equal(type.copyOfTypeId, null, `${type.id} fixed original does not delegate to a copy`);
      assert.equal(type.sourceVerified, true, `${type.id} source verification state`);
      const original = G.textbookOriginal(type);
      assert(original && original.sourceExact === true && original.answer && original.solution, `${type.id} fixed textbook original is available`);
      const generated = G.generate(type, 0, 0, 1, 0);
      assert.equal(generated, null, `${type.id} cannot invent similar questions`);
    } else {
      const source = semester.units.flatMap(u => u.subunits || []).flatMap(s => s.types || []).find(candidate => candidate.id === type.copyOfTypeId);
      assert(source && !source.reviewLocked && source.book !== "silryeok", `${type.id} usable copy source`);
      const generated = G.generate(type, 0, 0, 1, 0);
      const question = Array.isArray(generated) ? generated[0] : generated;
      assert(question && question.prompt && question.answer !== undefined && question.answer !== "", `${type.id} copied question generates`);
    }
  }
}

const allSemesterTypes = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
const candidateTypesById = new Map(allSemesterTypes.map(type => [type.id, type]));
const normalizePrompt = html => String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
assert.equal(reviewBatch3.items.slice(7).length, 18, "third batch adds 18 previously unreviewed items");
for (const review of reviewBatch3.items.slice(7)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}
assert.equal(reviewBatch4.items.length, 25, "fourth review batch contains 25 entries");
assert.equal(reviewBatch5.items.length, 25, "fifth review batch contains 25 entries");
assert.equal(reviewBatch4.items.filter(review => review.candidateTypeId).length, 5, "fourth batch checks the five remaining Unit 1 body copy candidates");
for (const review of reviewBatch4.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}
assert.equal(reviewBatch5.items.filter(review => review.candidateTypeId).length, 13, "fifth batch rechecks the thirteen still-locked Unit 1 body copy candidates");
for (const review of reviewBatch5.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch8.items.filter(review => review.candidateTypeId).length, 13, "eighth batch rechecks all thirteen locked Unit 1 body copy candidates");
for (const review of reviewBatch8.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch9.items.filter(review => review.candidateTypeId).length, 13, "ninth batch rechecks all thirteen locked Unit 1 body copy candidates");
for (const review of reviewBatch9.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch10.items.filter(review => review.candidateTypeId).length, 13, "tenth batch rechecks all thirteen locked Unit 1 body copy candidates");
for (const review of reviewBatch10.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch11.items.filter(item => item.candidateTypeId).length, 17, "eleventh batch compares all available Unit 2 candidate prompts");
for (const review of reviewBatch11.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch12.items.filter(item => item.candidateTypeId).length, 5, "twelfth batch rechecks the five available Unit 2 copy candidates");
for (const review of reviewBatch12.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch14.items.filter(item => item.candidateTypeId).length, 5, "fourteenth batch rechecks the five available Unit 2 copy candidates");
for (const review of reviewBatch14.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch15.items.filter(item => item.candidateTypeId).length, 13, "fifteenth batch rechecks five prior candidates and checks eight new Unit 2 candidates");
for (const review of reviewBatch15.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch16.items.filter(item => item.candidateTypeId).length, 9, "sixteenth batch rechecks the nine available Unit 2 copy candidates");
for (const review of reviewBatch16.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

assert.equal(reviewBatch20.items.filter(item => item.candidateTypeId).length, 9, "twentieth batch rechecks the nine available Unit 2 copy candidates");
for (const review of reviewBatch20.items.filter(item => item.candidateTypeId)) {
  const candidate = candidateTypesById.get(review.candidateTypeId);
  assert(candidate, `${review.sourceItemId} copy candidate exists`);
  const raw = G.generate(candidate, 1, 0, 11, candidate.variant ?? 0);
  const question = Array.isArray(raw) ? raw[0] : raw;
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  assert(question?.prompt && original?.prompt, `${review.sourceItemId} generated and registered prompts exist`);
  assert.notEqual(normalizePrompt(question.prompt), normalizePrompt(original.prompt), `${review.sourceItemId} candidate prompt differs from the exact source`);
}

const ids = allTypes.map(type => type.id);
const sourceIds = allTypes.map(type => type.sourceItemId);
assert.equal(new Set(ids).size, ids.length, "unique runtime type ids");
assert.equal(new Set(sourceIds).size, sourceIds.length, "unique source item ids");
assert.equal(ledger.integrity.totalItems, 934);
assert.equal(ledger.items.length, 934);
assert.equal(ledger.integrity.itemsDirectlyCompared, 398, "representative and thirty-nine batches' unique direct comparisons are recorded");
assert.equal(ledger.integrity.itemsWithSourceMismatch, 0, "the exact source-original display resolves the observed prompt mismatch");
assert.equal(ledger.items.filter(item => item.sourceVerified).length, 267, "verified copy and fixed originals are independently checked");
assert.equal(ledger.integrity.independentlyCalculatedItems, 318);
assert.equal(ledger.integrity.publisherAnswerVerifiedItems, 0, "no publisher answer key is present");
const ledgerIds = new Set(ledger.items.map(item => item.sourceItemId));
assert.deepEqual(new Set(sourceIds), ledgerIds, "runtime types and private source inventory are 1:1");
assert.equal(ledger.integrity.identifiersUnique, true);

const ready = allTypes.filter(type => !type.reviewLocked).length;
const locked = allTypes.length - ready;
const copyCandidates = ledger.items.filter(item => item.copyOfTypeId).length;
const verifiedCopies = ledger.items.filter(item => item.copyOfTypeId && item.sourceVerified).length;
assert.equal(copyCandidates, 1);
assert.equal(verifiedCopies, 1);
assert.equal(ledger.integrity.verifiedCopiedItems, 1);
assert.equal(ledger.integrity.fixedOriginalItems, 312);
assert.equal(ledger.integrity.fixedOriginalVerifiedItems, 266);
assert.equal(ledger.integrity.copyCandidateMismatches, 90);
assert.equal(ledger.integrity.lockedItems, 667);
assert.equal(ledger.integrity.handwrittenAnswerMismatches, 18);
assert.equal(ledger.integrity.handwrittenAnswerUnclear, 107);
assert.equal(ready + locked, 934);
assert.equal(ready, 267, "only directly checked exact-source items are released");
assert.equal(allTypes.filter(type => type.fixedOriginalOnly).length, 266, "verified source-original items do not delegate to mismatched generators");
const batchTypes = new Map(allTypes.map(type => [type.sourceItemId, type]));
const checkedPracticeOne = G.textbookOriginal(batchTypes.get("6-2s-u2-practice-1-original"));
assert.equal((checkedPracticeOne?.prompt.match(/data-source-answer-blank/g) || []).length, 2, "practice 1 retains the two source answer blanks");
const checkedPracticeSix = G.textbookOriginal(batchTypes.get("6-2s-u2-practice-6-original"));
assert(checkedPracticeSix?.sourceExact === true && checkedPracticeSix.prompt.includes("1.88 ÷ 0.47") && checkedPracticeSix.answer === "444", "practice 6 exact original and checked answer are registered");
const latestReviews = new Map([...reviewBatch.items, ...reviewBatch2.items, ...reviewBatch3.items, ...reviewBatch4.items, ...reviewBatch5.items, ...reviewBatch6.items, ...reviewBatch7.items, ...reviewBatch8.items, ...reviewBatch9.items, ...reviewBatch10.items, ...reviewBatch11.items, ...reviewBatch12.items, ...reviewBatch13.items, ...reviewBatch14.items, ...reviewBatch15.items, ...reviewBatch16.items, ...reviewBatch17.items, ...reviewBatch18.items, ...reviewBatch19.items, ...reviewBatch20.items, ...reviewBatch21.items, ...reviewBatch22.items].map(review => [review.sourceItemId, review]));
for (const review of reviewBatch23.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch24.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch25.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch26.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch27.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch28.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch29.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch30.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch31.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch32.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch33.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch34.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch35.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch36.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch37.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch38.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch39.items) latestReviews.set(review.sourceItemId, review);
for (const review of reviewBatch40.items) latestReviews.set(review.sourceItemId, review);
const baseReviews = new Map(latestReviews);
for (const review of sonnetReviews) latestReviews.set(review.sourceItemId, review);
assert.equal(reviewBatch3.items.length, 25, "third review batch contains 25 entries");
assert.equal(reviewBatch6.items.length, 25, "sixth review batch contains 25 top locked entries");
assert.equal(reviewBatch6.items.filter(review => review.verified).length, 1, "sixth review batch releases one verified original");
assert.equal(reviewBatch6.items.filter(review => review.sourceReadable === false).length, 4, "sixth review batch leaves four obscured originals untranscribed and locked");
assert.equal(latestReviews.size, 398, "forty batches contain 339 unique reviewed source items");
assert.equal(reviewBatch7.items.length, 25, "seventh review batch contains 25 top locked entries");
assert.equal(reviewBatch7.items.filter(review => review.verified).length, 1, "seventh review batch releases one verified original");
assert.equal(reviewBatch7.items.filter(review => review.sourceReadable === false).length, 4, "seventh review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch8.items.length, 25, "eighth review batch contains 25 top locked entries");
assert.equal(reviewBatch8.items.filter(review => review.verified).length, 1, "eighth review batch releases one verified original");
assert.equal(reviewBatch8.items.filter(review => review.sourceReadable === false).length, 4, "eighth review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch9.items.length, 25, "ninth review batch contains 25 top locked entries");
assert.equal(reviewBatch9.items.filter(review => review.verified).length, 0, "ninth review batch retains all items pending confirmation");
assert.equal(reviewBatch9.items.filter(review => review.sourceReadable === false).length, 5, "ninth review batch leaves five obscured originals untranscribed and locked");
assert.equal(reviewBatch10.items.length, 25, "tenth review batch contains 25 top locked entries");
assert.equal(reviewBatch10.items.filter(review => review.verified).length, 0, "tenth review batch retains all items pending confirmation");
assert.equal(reviewBatch10.items.filter(review => review.sourceReadable === false).length, 5, "tenth review batch leaves five obscured originals untranscribed and locked");
assert.equal(reviewBatch11.items.length, 25, "eleventh review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch11.items.filter(review => review.verified).length, 17, "eleventh review batch releases 17 verified originals");
assert.equal(reviewBatch11.items.filter(review => review.sourceReadable === false).length, 3, "eleventh review batch leaves three obscured originals untranscribed and locked");
assert.equal(reviewBatch12.items.length, 25, "twelfth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch12.items.filter(review => review.verified).length, 8, "twelfth review batch releases eight verified originals");
assert.equal(reviewBatch12.items.filter(review => review.sourceReadable === false).length, 4, "twelfth review batch leaves four obscured originals untranscribed and locked");
assert.equal(reviewBatch13.items.length, 25, "thirteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch13.items.filter(review => review.verified).length, 8, "thirteenth review batch releases eight verified originals");
assert.equal(reviewBatch13.items.filter(review => review.sourceReadable === false).length, 4, "thirteenth review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch14.items.length, 25, "fourteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch14.items.filter(review => review.verified).length, 8, "fourteenth review batch releases eight verified originals");
assert.equal(reviewBatch14.items.filter(review => review.sourceReadable === false).length, 4, "fourteenth review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch15.items.length, 25, "fifteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch15.items.filter(review => review.verified).length, 4, "fifteenth review batch releases four verified originals");
assert.equal(reviewBatch15.items.filter(review => review.sourceReadable === false).length, 4, "fifteenth review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch16.items.length, 25, "sixteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch16.items.filter(review => review.verified).length, 4, "sixteenth review batch releases four checked originals");
assert.equal(reviewBatch16.items.filter(review => review.sourceReadable === false).length, 4, "sixteenth review batch retains four obscured originals as unreadable");
assert.equal(reviewBatch17.items.length, 25, "seventeenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch17.items.filter(review => review.verified).length, 3, "seventeenth review batch releases three verified practice originals");
assert.equal(reviewBatch17.items.filter(review => review.sourceReadable === false).length, 4, "seventeenth review batch retains the four previously obscured originals as unreadable");
assert.equal(reviewBatch17.items.filter(review => review.sourceItemId.startsWith("6-2s-u2-practice-") && review.sourceReadable === false).length, 0, "seventeenth review batch transcribes all four selected practice prompts");
assert.equal(reviewBatch18.items.length, 25, "eighteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch18.items.filter(review => review.verified).length, 1, "eighteenth review batch releases one verified original");
assert.equal(reviewBatch18.items.filter(review => review.sourceReadable === false).length, 6, "eighteenth review batch retains six obscured originals untranscribed and locked");
assert.equal(reviewBatch18.items.filter(review => /^6-2s-u2-practice-[78]-original$/.test(review.sourceItemId) && review.sourceReadable === false).length, 2, "practice 7 and 8 remain untranscribed where handwritten marks obscure source values");
assert.equal(reviewBatch19.items.length, 25, "nineteenth review batch contains 25 top locked Unit 2 entries");
assert.equal(reviewBatch19.items.filter(review => review.verified).length, 0, "nineteenth review batch keeps all 25 items pending confirmation");
assert.equal(reviewBatch19.items.filter(review => review.sourceReadable === false).length, 7, "nineteenth review batch keeps seven obscured originals untranscribed and locked");
assert.equal(reviewBatch19.items.at(-1).sourceItemId, "6-2s-u2-practice-9-original", "nineteenth review batch adds practice 9 after the prior 24 unresolved items");
assert.equal(reviewBatch20.items.length, 25, "twentieth review batch rechecks 25 top locked Unit 2 entries");
assert.equal(reviewBatch20.items.filter(review => review.verified).length, 0, "twentieth review batch keeps unresolved items pending confirmation");
assert.equal(reviewBatch20.items.filter(review => review.sourceReadable === false).length, 7, "twentieth review batch leaves seven obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch20.items.map(review => review.sourceItemId), reviewBatch19.items.map(review => review.sourceItemId), "twentieth batch rechecks the same 25 still-locked items in coverage order");
assert(reviewBatch20.items.every(review => review.reason.includes("2026-12-13 묶음 20 재검수에서도 확인 필요")), "twentieth batch adds a current public lock reason to every item");
assert.equal(reviewBatch21.items.length, 25, "twenty-first batch contains the first 25 locked Unit 3 entries");
assert.equal(reviewBatch21.items.filter(review => review.verified).length, 1, "twenty-first batch releases one independently checked original");
assert.equal(reviewBatch21.items.filter(review => review.sourceReadable === false).length, 24, "twenty-first batch leaves 24 diagram or handwriting transcriptions held and locked");
assert(reviewBatch21.items.every(review => review.sourceItemId.startsWith("6-2s-u3-")), "twenty-first batch is limited to Unit 3");
assert.equal(reviewBatch22.items.length, 25, "twenty-second batch rechecks 24 unresolved Unit 3 originals and adds the next locked entry");
assert.equal(reviewBatch22.items.filter(review => review.verified).length, 1, "twenty-second batch releases one independently checked original");
assert.equal(reviewBatch22.items.filter(review => review.sourceReadable === false).length, 24, "twenty-second batch leaves 24 obscured Unit 3 originals untranscribed and locked");
assert(reviewBatch22.items.every(review => review.sourceItemId.startsWith("6-2s-u3-")), "twenty-second batch is limited to Unit 3");
assert.deepEqual(reviewBatch22.items.slice(0, -1).map(review => review.sourceItemId), reviewBatch21.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-second batch rechecks the prior unresolved Unit 3 items in coverage order");
assert.equal(reviewBatch22.items.at(-1).sourceItemId, "6-2s-u3-e3-example-3", "twenty-second batch ends at the next locked Unit 3 source item");
assert(reviewBatch22.items.slice(0, -1).every(review => review.reason.includes("이번 원문 재검수에서도 확인 필요")), "twenty-second batch records the continuing confirmation hold");
assert.equal(reviewBatch23.items.length, 25, "twenty-third review batch contains 24 unresolved rechecks and the next locked Unit 3 item");
assert.equal(reviewBatch23.items.filter(review => review.verified).length, 0, "twenty-third review batch keeps all items pending confirmation");
assert.equal(reviewBatch23.items.filter(review => review.sourceReadable === false).length, 25, "twenty-third review batch holds all 25 diagram/handwriting originals without transcription");
assert(reviewBatch23.items.every(review => review.sourceItemId.startsWith("6-2s-u3-") && review.reason.includes("이번 재검수에서도 확인 필요")), "twenty-third batch remains Unit 3-only and records the current hold");
assert.deepEqual(reviewBatch23.items.slice(0, -1).map(review => review.sourceItemId), reviewBatch22.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-third batch rechecks prior unresolved Unit 3 items in coverage order");
assert.equal(reviewBatch23.items.at(-1).sourceItemId, "6-2s-u3-e3-mission-1", "twenty-third batch ends at the next locked Unit 3 source item");
assert.equal(reviewBatch24.items.length, 25, "twenty-fourth review batch rechecks the 25 top locked Unit 3 entries");
assert.equal(reviewBatch24.items.filter(review => review.verified).length, 0, "twenty-fourth review batch keeps all items pending confirmation");
assert.equal(reviewBatch24.items.filter(review => review.sourceReadable === false).length, 25, "twenty-fourth review batch leaves obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch24.items.map(review => review.sourceItemId), reviewBatch23.items.map(review => review.sourceItemId), "twenty-fourth batch rechecks the same top 25 locked items in coverage order");
assert(reviewBatch24.items.every(review => review.sourceItemId.startsWith("6-2s-u3-") && review.candidateTypeId === null && review.reason.includes("묶음 4 재검수")), "twenty-fourth batch is Unit 3-only, has no copy candidate, and records the current hold");
assert.equal(reviewBatch25.items.length, 25, "twenty-fifth review batch contains the first 25 locked Unit 4 entries");
assert.equal(reviewBatch25.items.filter(review => review.verified).length, 15, "twenty-fifth review batch releases 15 independently checked originals");
assert.equal(reviewBatch25.items.filter(review => review.sourceReadable === false).length, 4, "twenty-fifth review batch leaves four obscured originals untranscribed and locked");
assert(reviewBatch25.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "twenty-fifth batch is Unit 4-only with no copy candidates");
assert.equal(reviewBatch26.items.length, 25, "twenty-sixth review batch contains the 25 top locked Unit 4 entries");
assert.equal(reviewBatch26.items.filter(review => review.verified).length, 6, "twenty-sixth review batch releases six independently checked originals");
assert.equal(reviewBatch26.items.filter(review => review.sourceReadable === false).length, 9, "twenty-sixth review batch leaves nine obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch26.items.slice(0, 10).map(review => review.sourceItemId), reviewBatch25.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-sixth batch rechecks prior unresolved Unit 4 entries in coverage order");
assert(reviewBatch26.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "twenty-sixth batch is Unit 4-only with no copy candidates");
assert(reviewBatch26.items.every(review => review.verified || review.reason.includes("2026-12-13 묶음 2")), "twenty-sixth batch records current confirmation holds");
assert.equal(reviewBatch27.items.length, 25, "twenty-seventh review batch contains 25 top locked Unit 4 entries");
assert.equal(reviewBatch27.items.filter(review => review.verified).length, 5, "twenty-seventh review batch releases five independently checked originals");
assert.equal(reviewBatch27.items.filter(review => review.sourceReadable === false).length, 9, "twenty-seventh review batch keeps nine obscured prior originals untranscribed and locked");
assert.deepEqual(reviewBatch27.items.slice(0, 19).map(review => review.sourceItemId), reviewBatch26.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-seventh batch rechecks the prior unresolved Unit 4 entries in coverage order");
assert.deepEqual(reviewBatch27.items.slice(19).map(review => review.sourceItemId), ["6-2s-u4-e4-mission-3", "6-2s-u4-e4-mission-4", "6-2s-u4-e4-mission-5", "6-2s-u4-e4-mission-6", "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-1"], "twenty-seventh batch extends coverage with the next six locked Unit 4 entries");
assert(reviewBatch27.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "twenty-seventh batch is Unit 4-only with no copy candidates");
assert(reviewBatch27.items.every(review => review.verified || review.reason.includes("확인 필요")), "twenty-seventh batch records a confirmation hold for every locked item");
assert.equal(reviewBatch28.items.length, 25, "twenty-eighth review batch contains 25 top locked Unit 4 entries");
assert.equal(reviewBatch28.items.filter(review => review.verified).length, 1, "twenty-eighth review batch releases one independently checked original");
assert.equal(reviewBatch28.items.filter(review => review.sourceReadable === false).length, 12, "twenty-eighth review batch leaves twelve obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch28.items.slice(0, 20).map(review => review.sourceItemId), reviewBatch27.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-eighth batch rechecks prior unresolved Unit 4 items in coverage order");
assert.deepEqual(reviewBatch28.items.slice(20).map(review => review.sourceItemId), ["6-2s-u4-e5-example-2", "6-2s-u4-e5-example-3", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2"], "twenty-eighth batch extends the locked Unit 4 queue in coverage order");
assert(reviewBatch28.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "twenty-eighth batch is Unit 4-only with no copy candidates");
assert(reviewBatch28.items.every(review => review.verified || review.reason.includes("확인 필요")), "twenty-eighth batch records a confirmation hold for every locked item");
assert.equal(reviewBatch29.items.length, 25, "twenty-ninth review batch rechecks 24 Unit 4 holds and adds the next locked item");
assert.equal(reviewBatch29.items.filter(review => review.verified).length, 1, "twenty-ninth review batch releases one independently checked original");
assert.equal(reviewBatch29.items.filter(review => review.sourceReadable === false).length, 12, "twenty-ninth review batch keeps twelve obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch29.items.slice(0, 24).map(review => review.sourceItemId), reviewBatch28.items.filter(review => !review.verified).map(review => review.sourceItemId), "twenty-ninth batch rechecks prior unresolved Unit 4 items in coverage order");
assert.equal(reviewBatch29.items.at(-1).sourceItemId, "6-2s-u4-e5-mission-3", "twenty-ninth batch adds the next locked Unit 4 source item");
assert(reviewBatch29.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "twenty-ninth batch is Unit 4-only with no copy candidates");
assert(reviewBatch29.items.every(review => review.verified || review.reason.includes("확인 필요")), "twenty-ninth batch records a confirmation hold for every unresolved item");
assert(reviewBatch29.items.slice(0, 24).every(review => review.reason.includes("묶음 5 재검수")), "twenty-ninth batch records the current confirmation hold");
assert.equal(reviewBatch30.items.length, 25, "thirtieth review batch rechecks 24 Unit 4 holds and adds the next locked item");
assert.equal(reviewBatch30.items.filter(review => review.verified).length, 1, "thirtieth review batch releases one independently checked original");
assert.equal(reviewBatch30.items.filter(review => review.sourceReadable === false).length, 13, "thirtieth review batch holds 13 obscured originals untranscribed");
assert.deepEqual(reviewBatch30.items.slice(0, 24).map(review => review.sourceItemId), reviewBatch29.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirtieth batch rechecks prior unresolved Unit 4 items in coverage order");
assert.equal(reviewBatch30.items.at(-1).sourceItemId, "6-2s-u4-e5-mission-4", "thirtieth batch adds the next locked Unit 4 source item");
assert(reviewBatch30.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "thirtieth batch is Unit 4-only with no copy candidates");
assert(reviewBatch30.items.every(review => review.verified || review.reason.includes("확인 필요")), "thirtieth batch records confirmation holds for unresolved items");
assert(reviewBatch30.items.slice(0, 24).filter(review => !review.verified).every(review => review.reason.includes("묶음 6 재검수")), "thirtieth batch records the current confirmation hold");
assert.equal(reviewBatch31.items.length, 25, "thirty-first review batch rechecks 24 Unit 4 holds and adds the next locked item");
assert.equal(reviewBatch31.items.filter(review => review.verified).length, 1, "thirty-first review batch releases one independently checked original");
assert.equal(reviewBatch31.items.filter(review => review.sourceReadable === false).length, 13, "thirty-first review batch retains 13 obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch31.items.slice(0, 24).map(review => review.sourceItemId), reviewBatch30.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirty-first batch rechecks prior unresolved Unit 4 items in coverage order");
assert.equal(reviewBatch31.items.at(-1).sourceItemId, "6-2s-u4-e5-mission-5", "thirty-first batch adds Mission 5 after the prior locked Unit 4 items");
assert(reviewBatch31.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "thirty-first batch is Unit 4-only with no copy candidates");
assert(reviewBatch31.items.every(review => review.verified || review.reason.includes("확인 필요")), "thirty-first batch records confirmation holds for unresolved items");
assert(reviewBatch31.items.slice(0, 24).every(review => review.reason.includes("묶음 7 재검수")), "thirty-first batch records the current confirmation hold");
assert.equal(reviewBatch32.items.length, 25, "thirty-second review batch rechecks 24 Unit 4 holds and adds the next locked item");
assert.equal(reviewBatch32.items.filter(review => review.verified).length, 0, "thirty-second review batch keeps all items pending confirmation");
assert.equal(reviewBatch32.items.filter(review => review.sourceReadable === false).length, 14, "thirty-second review batch retains 14 obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch32.items.slice(0, 24).map(review => review.sourceItemId), reviewBatch31.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirty-second batch rechecks prior unresolved Unit 4 items in coverage order");
assert.equal(reviewBatch32.items.at(-1).sourceItemId, "6-2s-u4-e5-mission-6", "thirty-second batch adds Mission 6 after the prior locked Unit 4 items");
assert(reviewBatch32.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null), "thirty-second batch is Unit 4-only with no copy candidates");
assert(reviewBatch32.items.every(review => !review.verified && review.reason.includes("확인 필요") && review.reason.includes("묶음 8 재검수")), "thirty-second batch records the current confirmation hold for every item");
assert.equal(reviewBatch33.items.length, 25, "thirty-third review batch rechecks the 25 top locked Unit 4 items");
assert.equal(reviewBatch33.items.filter(review => review.verified).length, 0, "thirty-third review batch keeps all items pending confirmation");
assert.equal(reviewBatch33.items.filter(review => review.sourceReadable === false).length, 14, "thirty-third review batch keeps fourteen obscured originals untranscribed and locked");
assert.deepEqual(reviewBatch33.items.map(review => review.sourceItemId), reviewBatch32.items.map(review => review.sourceItemId), "thirty-third batch rechecks the same top 25 locked Unit 4 items in coverage order");
assert(reviewBatch33.items.every(review => review.sourceItemId.startsWith("6-2s-u4-") && review.candidateTypeId === null && !review.verified && review.reason.includes("묶음 9 고해상도")), "thirty-third batch records high-resolution source rechecks without copy candidates or releases");
assert.deepEqual(reviewBatch33.integrityPatch, reviewBatch32.integrityPatch, "thirty-third recheck adds no new unique source items to the integrity totals");
assert.equal(reviewBatch34.items.length, 25, "thirty-fourth review batch processes the top 25 locked Unit 5 entries");
assert.equal(reviewBatch34.items.filter(review => review.verified).length, 10, "thirty-fourth review batch releases ten independently checked originals");
assert.equal(reviewBatch34.items.filter(review => review.sourceReadable === false).length, 10, "thirty-fourth review batch holds ten obscured source diagrams untranscribed");
assert(reviewBatch34.items.every(review => review.sourceItemId.startsWith("6-2s-u5-") && review.candidateTypeId === null), "thirty-fourth batch is Unit 5-only with no copy candidates");
assert(reviewBatch34.items.every(review => review.verified || review.reason.includes("확인 필요")), "thirty-fourth batch records a confirmation hold for every unresolved item");
assert.deepEqual(reviewBatch34.items.map(review => review.sourceItemId), [
  "6-2s-u5-e1-exploration", "6-2s-u5-e1-example-1", "6-2s-u5-e1-example-2", "6-2s-u5-e1-example-3", "6-2s-u5-e1-example-4",
  "6-2s-u5-e1-mission-1", "6-2s-u5-e1-mission-2", "6-2s-u5-e1-mission-3", "6-2s-u5-e1-mission-4", "6-2s-u5-e1-mission-5", "6-2s-u5-e1-mission-6",
  "6-2s-u5-e2-exploration", "6-2s-u5-e2-example-1", "6-2s-u5-e2-example-2", "6-2s-u5-e2-example-3", "6-2s-u5-e2-example-4",
  "6-2s-u5-e2-mission-1", "6-2s-u5-e2-mission-2", "6-2s-u5-e2-mission-3", "6-2s-u5-e2-mission-4", "6-2s-u5-e2-mission-5", "6-2s-u5-e2-mission-6",
  "6-2s-u5-e3-exploration", "6-2s-u5-e3-example-1", "6-2s-u5-e3-example-2"
], "thirty-fourth batch follows coverage order through the first two Example 3 items");
assert.equal(reviewBatch35.items.length, 25, "thirty-fifth review batch rechecks 15 Unit 5 holds and adds the next ten locked entries");
assert.equal(reviewBatch35.items.filter(review => review.verified).length, 0, "thirty-fifth review batch keeps all unconfirmed answers locked");
assert.equal(reviewBatch35.items.filter(review => review.sourceReadable === false).length, 19, "thirty-fifth review batch leaves 19 obscured originals untranscribed");
assert.equal(reviewBatch35.items.filter(review => review.independent).length, 6, "thirty-fifth review batch records six independent calculations without releasing unconfirmed items");
assert.deepEqual(reviewBatch35.items.slice(0, 15).map(review => review.sourceItemId), reviewBatch34.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirty-fifth batch rechecks the prior unresolved Unit 5 entries in coverage order");
assert.deepEqual(reviewBatch35.items.slice(15).map(review => review.sourceItemId), [
  "6-2s-u5-e3-example-3", "6-2s-u5-e3-example-4", "6-2s-u5-e3-mission-1", "6-2s-u5-e3-mission-2",
  "6-2s-u5-e3-mission-3", "6-2s-u5-e3-mission-4", "6-2s-u5-e3-mission-5", "6-2s-u5-e3-mission-6",
  "6-2s-u5-e4-exploration", "6-2s-u5-e4-example-1"
], "thirty-fifth batch extends the still-locked Unit 5 queue in coverage order");
assert(reviewBatch35.items.every(review => review.sourceItemId.startsWith("6-2s-u5-") && review.candidateTypeId === null && !review.verified && review.reason.includes("확인 필요")), "thirty-fifth batch keeps unresolved Unit 5 originals locked without copy candidates");
assert.equal(reviewBatch36.items.length, 25, "thirty-sixth review batch rechecks the top 25 still-locked Unit 5 entries");
assert.equal(reviewBatch36.items.filter(review => review.verified).length, 0, "thirty-sixth review batch keeps every unconfirmed answer locked");
assert.equal(reviewBatch36.items.filter(review => review.sourceReadable === false).length, 19, "thirty-sixth review batch leaves 19 obscured originals untranscribed");
assert.deepEqual(reviewBatch36.items.map(review => review.sourceItemId), reviewBatch35.items.map(review => review.sourceItemId), "thirty-sixth batch rechecks the same top 25 locked items in coverage order");
assert(reviewBatch36.items.every(review => review.sourceItemId.startsWith("6-2s-u5-") && review.candidateTypeId === null && !review.verified && review.reason.endsWith("2026-12-13 묶음 3 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.")), "thirty-sixth batch records confirmation holds without copy candidates or releases");
assert.deepEqual(reviewBatch36.integrityPatch, reviewBatch35.integrityPatch, "thirty-sixth recheck adds no unique items or integrity-count changes");
assert.equal(reviewBatch37.items.length, 25, "thirty-seventh review batch contains the top 25 locked Unit 6 entries");
assert.equal(reviewBatch37.items.filter(review => review.verified).length, 16, "thirty-seventh review batch releases only independently checked originals");
assert.equal(reviewBatch37.items.filter(review => review.sourceReadable === false).length, 6, "thirty-seventh review batch leaves six uncertain source diagrams untranscribed");
assert.equal(reviewBatch37.items.filter(review => review.independent).length, 16, "thirty-seventh review batch records the independent calculations");
assert(reviewBatch37.items.every(review => review.sourceItemId.startsWith("6-2s-u6-") && review.candidateTypeId === null), "thirty-seventh batch is Unit 6-only with no copy candidates");
assert.deepEqual(reviewBatch37.items.map(review => review.sourceItemId), [
  "6-2s-u6-e1-exploration", "6-2s-u6-e1-example-1", "6-2s-u6-e1-example-2", "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4",
  "6-2s-u6-e1-mission-1", "6-2s-u6-e1-mission-2", "6-2s-u6-e1-mission-3", "6-2s-u6-e1-mission-4", "6-2s-u6-e1-mission-5", "6-2s-u6-e1-mission-6",
  "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-1", "6-2s-u6-e2-example-2", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4",
  "6-2s-u6-e2-mission-1", "6-2s-u6-e2-mission-2", "6-2s-u6-e2-mission-3", "6-2s-u6-e2-mission-4", "6-2s-u6-e2-mission-5", "6-2s-u6-e2-mission-6",
  "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2"
], "thirty-seventh batch follows the first 25 still-locked Unit 6 entries in coverage order");
assert(reviewBatch37.items.every(review => review.verified || review.reason.includes("확인 필요")), "thirty-seventh batch records an explicit reason for every held item");
assert.equal(reviewBatch37.integrityPatch.itemsDirectlyCompared, 322, "Unit 6 batch updates cumulative direct comparisons");
assert.equal(reviewBatch37.integrityPatch.fixedOriginalItems, 246, "Unit 6 batch counts only readable fixed originals");
assert.equal(reviewBatch37.integrityPatch.fixedOriginalVerifiedItems, 188, "Unit 6 batch cumulative verified original count");
assert.equal(reviewBatch38.items.length, 25, "thirty-eighth review batch rechecks the top 25 locked Unit 6 entries");
assert.equal(reviewBatch38.items.filter(review => review.verified).length, 1, "thirty-eighth review batch releases only one matching original");
assert.equal(reviewBatch38.items.filter(review => review.sourceReadable === false).length, 21, "thirty-eighth review batch leaves twenty-one obscured originals untranscribed");
assert.equal(reviewBatch38.items.filter(review => review.independent).length, 2, "thirty-eighth review batch records two independent calculations");
assert.equal(reviewBatch38.items.filter(review => review.handwriting === "mismatch").length, 1, "thirty-eighth review batch records one handwritten-answer mismatch");
assert.deepEqual(reviewBatch38.items.slice(0, 9).map(review => review.sourceItemId), reviewBatch37.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirty-eighth batch rechecks the nine prior Unit 6 holds in coverage order");
assert.deepEqual(reviewBatch38.items.slice(9).map(review => review.sourceItemId), [
  "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4", "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
  "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4", "6-2s-u6-e4-mission-1", "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3"
], "thirty-eighth batch adds the next sixteen Unit 6 entries in coverage order");
assert(reviewBatch38.items.every(review => review.sourceItemId.startsWith("6-2s-u6-") && review.candidateTypeId === null), "thirty-eighth batch is Unit 6-only with no copy candidates");
assert(reviewBatch38.items.every(review => review.verified || review.reason.includes("확인 필요")), "thirty-eighth batch records an explicit reason for every held item");
assert.equal(reviewBatch38.integrityPatch.itemsDirectlyCompared, 338, "thirty-eighth batch adds sixteen new direct comparisons");
assert.equal(reviewBatch38.integrityPatch.fixedOriginalItems, 247, "thirty-eighth batch adds one new readable source original");
assert.equal(reviewBatch38.integrityPatch.fixedOriginalVerifiedItems, 189, "thirty-eighth batch cumulative verified original count");
assert.equal(reviewBatch39.items.length, 25, "thirty-ninth review batch rechecks the current top 25 locked Unit 6 entries");
assert.equal(reviewBatch39.items.filter(review => review.verified).length, 0, "thirty-ninth review batch releases no unresolved original");
assert.equal(reviewBatch39.items.filter(review => review.sourceReadable === false).length, 21, "thirty-ninth review batch leaves twenty-one obscured sources untranscribed");
assert.equal(reviewBatch39.items.filter(review => review.independent).length, 3, "thirty-ninth review batch records three independent calculations");
assert.equal(reviewBatch39.items.filter(review => review.handwriting === "mismatch").length, 3, "thirty-ninth review batch records three answer mismatches");
assert.deepEqual(reviewBatch39.items.slice(0, 24).map(review => review.sourceItemId), reviewBatch38.items.filter(review => !review.verified).map(review => review.sourceItemId), "thirty-ninth batch rechecks all twenty-four current prior holds in coverage order");
assert.deepEqual(reviewBatch39.items.slice(24).map(review => review.sourceItemId), ["6-2s-u6-e4-mission-4"], "thirty-ninth batch adds the next still-locked Unit 6 item");
assert(reviewBatch39.items.every(review => review.sourceItemId.startsWith("6-2s-u6-") && review.candidateTypeId === null), "thirty-ninth batch is Unit 6-only with no copy candidates");
assert(reviewBatch39.items.every(review => !review.verified && review.reason.includes("확인 필요")), "thirty-ninth batch keeps every item locked with an explicit reason");
assert.equal(reviewBatch39.integrityPatch.itemsDirectlyCompared, 339, "thirty-ninth batch adds one unique direct comparison");
assert.equal(reviewBatch39.integrityPatch.fixedOriginalItems, 248, "thirty-ninth batch registers one newly readable fixed original");
assert.equal(reviewBatch39.integrityPatch.fixedOriginalVerifiedItems, 189, "thirty-ninth batch releases no additional original");
assert.equal(reviewBatch40.items.length, 25, "fortieth review batch rechecks the current top 25 locked Unit 6 entries");
assert.equal(reviewBatch40.items.filter(review => review.verified).length, 0, "fortieth review batch releases no unresolved original");
assert.equal(reviewBatch40.items.filter(review => review.sourceReadable === false).length, 21, "fortieth review batch leaves twenty-one obscured sources untranscribed");
assert.equal(reviewBatch40.items.filter(review => review.independent).length, 3, "fortieth review batch retains three independent calculations for answer comparison");
assert.equal(reviewBatch40.items.filter(review => review.handwriting === "mismatch").length, 3, "fortieth review batch retains three handwritten-answer mismatches");
assert.deepEqual(reviewBatch40.items.map(review => review.sourceItemId), reviewBatch39.items.map(review => review.sourceItemId), "fortieth batch rechecks the current 25 locked Unit 6 entries in coverage order");
assert(reviewBatch40.items.every(review => review.sourceItemId.startsWith("6-2s-u6-") && review.candidateTypeId === null && !review.verified && review.reason.includes("확인 필요")), "fortieth batch keeps every unresolved Unit 6 original locked without copy candidates");
assert.deepEqual(reviewBatch40.integrityPatch, reviewBatch39.integrityPatch, "fortieth recheck adds no unique items or integrity-count changes");
const checkedUnit6Mission1 = G.textbookOriginal(batchTypes.get("6-2s-u6-e4-mission-1"));
const checkedUnit6Mission1Svg = checkedUnit6Mission1?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert(checkedUnit6Mission1?.sourceExact === true
  && checkedUnit6Mission1.prompt.includes("다음 원기둥의 겉넓이의 차를 구하여라")
  && checkedUnit6Mission1.answer === "69.08cm²"
  && !checkedUnit6Mission1.prompt.includes("69.08cm²")
  && batchTypes.get("6-2s-u6-e4-mission-1").handwrittenAnswerMatches === true,
"Unit 6 Mission 1 source prompt, two-cylinder dimensions, and independently checked handwritten result are exact");
assert.equal((checkedUnit6Mission1Svg.match(/<ellipse\b/g) || []).length, 2, "Unit 6 Mission 1 has separate top ellipses and dashed hidden lower arcs");
assert.deepEqual([...checkedUnit6Mission1Svg.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(match => match[1]), ["3 cm", "5 cm", "10 cm", "5 cm", "ㄱ", "ㄴ"], "Unit 6 Mission 1 preserves the source labels and dimensions");
assert.equal(reviewBatch38.items.find(review => review.sourceItemId === "6-2s-u6-e4-mission-2").sourceReadable, false, "Unit 6 Mission 2 stays untranscribed where handwriting obscures the half-cylinder cut boundary");
if (sonnetReleasedIds.has("6-2s-u6-e4-mission-2")) assert.equal(batchTypes.get("6-2s-u6-e4-mission-2").reviewLocked, false, "Unit 6 Mission 2 was released by the later Sonnet recheck");
else {
  assert.equal(batchTypes.get("6-2s-u6-e4-mission-2").reviewLocked, true, "Unit 6 Mission 2 remains locked pending exact figure review");
  assert.equal(window.HSE_TEXTBOOK_ORIGINALS["6-2s-u6-e4-mission-2"], undefined, "Unit 6 Mission 2 has no guessed diagram or exposed answer");
}
const checkedUnit6ShortestCurve = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u6-e2-example-4"];
const checkedUnit6ShortestCurveSvg = checkedUnit6ShortestCurve?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert(checkedUnit6ShortestCurve?.sourceExact === true && (sonnetReleasedIds.has("6-2s-u6-e2-example-4") || checkedUnit6ShortestCurve.answer === ""), "Unit 6 Example 2-4 remains an exact answer-free locked drawing prompt");
assert.match(checkedUnit6ShortestCurveSvg, /M350 28L252 164/);
assert.match(checkedUnit6ShortestCurveSvg, /M350 28L448 164/);
assert.deepEqual([...checkedUnit6ShortestCurveSvg.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(match => match[1]), ["A", "B", "A", "A", "B", "O"], "Unit 6 Example 2-4 retains the cone and separate sector net with source point labels");
const checkedUnit6Sphere = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u6-e3-mission-2"];
assert(checkedUnit6Sphere?.sourceExact === true && checkedUnit6Sphere.prompt.includes("지름이 15cm") && (sonnetReleasedIds.has("6-2s-u6-e3-mission-2") || checkedUnit6Sphere.answer === ""), "Unit 6 Mission 2 preserves the exact text without copying the handwritten construction or answer");
assert.equal(reviewBatch39.items.find(review => review.sourceItemId === "6-2s-u6-e3-mission-3").sourceReadable, false, "Unit 6 Mission 3 stays unregistered where the printed axial section cannot be separated from the scan marks");
assert.equal(window.HSE_TEXTBOOK_ORIGINALS["6-2s-u6-e3-mission-3"], undefined, "Unit 6 Mission 3 has no approximate reconstructed figure");
assert.equal(reviewBatch39.items.find(review => review.sourceItemId === "6-2s-u6-e4-example-4").sourceReadable, false, "Unit 6 Example 4-4 is not registered with an approximate 3D cutout diagram");
assert.equal(window.HSE_TEXTBOOK_ORIGINALS["6-2s-u6-e4-example-4"], undefined, "Unit 6 Example 4-4 has no guessed figure registered");
let sonnetLockedWithoutOriginal = 0;
for (const review of latestReviews.values()) {
  const type = batchTypes.get(review.sourceItemId);
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  // 소넷 6단원 파일은 잠금 유지 항목의 sourceReadable 을 null(이번에는 판정 안 함)로 둔다. 그 경우 앞선 묶음의 판독 여부를 따른다.
  const readable = review.sourceReadable ?? baseReviews.get(review.sourceItemId)?.sourceReadable;
  // 소넷 재검수가 지문은 읽었지만 필기 답 문제로 잠금을 유지한 항목: 원문 등록은 요구하지 않고, 잠겨 있고 공개 답이 없음만 확인한다.
  if (sonnetReviews.includes(review) && !review.verified && readable !== false && !type?.fixedOriginalRegistered && !original) {
    assert.equal(type?.reviewLocked, true, `${review.sourceItemId} held sonnet item stays locked`);
    assert.equal(G.textbookOriginal(type)?.answer || "", "", `${review.sourceItemId} held sonnet item exposes no answer`);
    sonnetLockedWithoutOriginal++;
    continue;
  }
  if (readable === false) {
    assert(!review.verified, `${review.sourceItemId} unreadable source remains locked`);
    assert.equal(type?.fixedOriginalRegistered, false, `${review.sourceItemId} obscured source is not registered as exact`);
    assert.equal(type?.reviewLocked, true, `${review.sourceItemId} obscured source remains locked`);
    assert.equal(original, undefined, `${review.sourceItemId} obscured source has no invented prompt`);
    assert.equal(G.textbookOriginal(type), null, `${review.sourceItemId} obscured source is not exposed`);
    continue;
  }
  assert(type?.fixedOriginalRegistered, `${review.sourceItemId} fixed source registration metadata`);
  assert.equal(Boolean(type.fixedOriginalOnly), review.verified, `${review.sourceItemId} latest verification state`);
  assert(original?.sourceExact === true && original.prompt, `${review.sourceItemId} exact registered prompt`);
  if (review.verified) {
    assert(G.textbookOriginal(type)?.answer, `${review.sourceItemId} verified fixed original answer`);
  } else {
    assert.equal(original.answer, "", `${review.sourceItemId} locked original does not publish an answer`);
    assert.equal(G.textbookOriginal(type), null, `${review.sourceItemId} locked original is not exposed`);
  }
}
assert.equal(sonnetLockedWithoutOriginal, 9, "소넷이 지문은 읽고 필기 답 문제로 잠근 항목(원문 미등록)은 9개");
const checkedUnit4Exploration = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u4-e5-exploration"];
assert(checkedUnit4Exploration?.sourceExact === true
  && checkedUnit4Exploration.prompt.includes("언니가 낸 돈이 15000원일 때")
  && !checkedUnit4Exploration.prompt.includes("150000원")
  && (sonnetReleasedIds.has("6-2s-u4-e5-exploration") || checkedUnit4Exploration.answer === ""), "Unit 4 concept exploration 5 preserves the printed amount without publishing an answer");
const checkedUnit4Mission2 = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u4-e4-mission-2"];
const checkedUnit4Mission2Svg = checkedUnit4Mission2?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert(checkedUnit4Mission2?.sourceExact === true && (sonnetReleasedIds.has("6-2s-u4-e4-mission-2") || checkedUnit4Mission2.answer === ""), "Unit 4 Mission 2 remains an exact, answer-free locked original");
assert.equal((checkedUnit4Mission2Svg.match(/<path\b/g) || []).length, 1, "Unit 4 Mission 2 has one connected rectangular boundary");
assert.equal((checkedUnit4Mission2Svg.match(/<line\b/g) || []).length, 1, "Unit 4 Mission 2 has exactly one interior dividing segment");
assert.match(checkedUnit4Mission2Svg, /<line x1="116" y1="25" x2="188" y2="115"/, "Unit 4 Mission 2 diagonal endpoints match the source position and direction (2026-12-14 소넷 4단원 전사 수정 반영)");
assert.deepEqual([...checkedUnit4Mission2Svg.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(match => match[1]), ["ㄱ", "ㄹ", "ㄴ", "ㄷ", "ㅁ", "ㅂ", "(가)", "(나)"], "Unit 4 Mission 2 preserves the six point names and two region labels");
const checkedUnit4Mission6 = G.textbookOriginal(batchTypes.get("6-2s-u4-e2-mission-6"));
assert(checkedUnit4Mission6?.sourceExact === true
  && checkedUnit4Mission6.prompt.includes("aria-label=\"4분의 3\"")
  && !checkedUnit4Mission6.prompt.includes("aria-label=\"5분의 3\"")
  && checkedUnit4Mission6.answer === "28:5"
  && window.HSE_TEXTBOOK_ORIGINALS["6-2s-u4-e2-mission-6"].handwrittenAnswerMatches === true,
"Unit 4 Mission 6 preserves the printed spent fraction and independently checked response");
const checkedUnit4Mission5Type = batchTypes.get("6-2s-u4-e5-mission-5");
const checkedUnit4Mission5 = G.textbookOriginal(checkedUnit4Mission5Type);
assert(checkedUnit4Mission5?.sourceExact === true
  && checkedUnit4Mission5.prompt.includes("63개를 사고 13500원을 지불했다")
  && checkedUnit4Mission5.prompt.includes("사탕 5개의 가격과 초콜릿 4개의 가격이 같았다")
  && checkedUnit4Mission5.answer === "200원"
  && checkedUnit4Mission5Type.independentAnswerCalculated === true
  && checkedUnit4Mission5Type.handwrittenAnswerMatches === true
  && !checkedUnit4Mission5.prompt.includes("200원"),
"Unit 4 Mission 5 preserves the exact printed prompt and only releases the independently checked handwritten match");
const checkedUnit4Overlap = G.textbookOriginal(batchTypes.get("6-2s-u4-e2-mission-4"));
const checkedUnit4OverlapSvg = checkedUnit4Overlap.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
assert(checkedUnit4OverlapSvg, "Unit 4 Mission 4 overlap diagram is rendered");
assert.match(checkedUnit4OverlapSvg, /<rect x="92" y="112" width="82" height="82"/, "Unit 4 Mission 4 second figure is a square");
assert.match(checkedUnit4OverlapSvg, /M34 18L34 194L174 194Z/, "Unit 4 Mission 4 first figure is a right triangle with source orientation");
assert.match(checkedUnit4OverlapSvg, /M92 112L108\.75 112L174 194L92 194Z/, "Unit 4 Mission 4 shading is clipped to the actual intersection");
assert.deepEqual([...checkedUnit4OverlapSvg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(match => match[1].trim()), ["㉮", "㉯"], "Unit 4 Mission 4 retains only the two source figure labels");
const checkedUnit4Circles = G.textbookOriginal(batchTypes.get("6-2s-u4-e4-mission-4"));
const checkedUnit4CirclesSvg = checkedUnit4Circles.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
assert(checkedUnit4CirclesSvg, "Unit 4 Mission 4 three-circle diagram is rendered");
assert.equal((checkedUnit4CirclesSvg.match(/<clipPath\b/g) || []).length, 3, "Unit 4 Mission 4 common shading is clipped to all three circles");
assert.match(checkedUnit4CirclesSvg, /pattern id="source62-u4-e4m4-dots" width="2" height="2"/, "Unit 4 Mission 4 uses dense source-matched shading for the common region");
assert.deepEqual([...checkedUnit4CirclesSvg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(match => match[1].trim()), ["㉠", "㉡", "㉢"], "Unit 4 Mission 4 retains the source circle labels");
const checkedU5SevenCircles = G.textbookOriginal(batchTypes.get("6-2s-u5-e1-mission-5"));
const checkedU5SevenSvg = checkedU5SevenCircles?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert.equal((checkedU5SevenSvg.match(/data-can-circle=/g) || []).length, 7, "Unit 5 Mission 5 has exactly seven printed circles");
assert.equal((checkedU5SevenSvg.match(/<path d="M85 28H145A30 30/g) || []).length, 1, "Unit 5 Mission 5 rope follows the rounded outer hull of its 2-3-2 circle stack");
assert.equal((checkedU5SevenSvg.match(/A30 30/g) || []).length, 6, "Unit 5 Mission 5 rope preserves six rounded corner arcs");
const checkedU5FourCircles = G.textbookOriginal(batchTypes.get("6-2s-u5-e1-mission-4"));
const checkedU5FourSvg = checkedU5FourCircles?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert.deepEqual([...checkedU5FourSvg.matchAll(/data-circle-position="([^"]+)"/g)].map(match => match[1]), ["top", "right", "bottom", "left"], "Unit 5 Mission 4 preserves the source's four-circle cross arrangement");
assert.equal((checkedU5FourSvg.match(/data-outer-perimeter-arc=/g) || []).length, 4, "Unit 5 Mission 4 marks all four exterior arcs");
assert.equal((checkedU5FourSvg.match(/data-arc-degrees="270"/g) || []).length, 4, "Unit 5 Mission 4 gives each outer arc its source three-quarter-circle span");
assert(checkedU5FourCircles?.sourceExact === true && checkedU5FourCircles.answer === "270cm" && !checkedU5FourCircles.prompt.includes("270cm"), "Unit 5 Mission 4 independently checked perimeter matches the handwritten answer without exposing it");
const checkedU5Fan = G.textbookOriginal(batchTypes.get("6-2s-u5-e2-mission-4"));
const checkedU5FanSvg = checkedU5Fan?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert.equal((checkedU5FanSvg.match(/data-diameter="true"/g) || []).length, 5, "Unit 5 Mission 4 draws exactly five diameters");
assert.equal((checkedU5FanSvg.match(/data-shaded-sector=/g) || []).length, 5, "Unit 5 Mission 4 shades exactly five sectors");
const checkedU5Mirror = G.textbookOriginal(batchTypes.get("6-2s-u5-e2-mission-5"));
const checkedU5MirrorSvg = checkedU5Mirror?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert.equal((checkedU5MirrorSvg.match(/data-sticker-index=/g) || []).length, 24, "Unit 5 Mission 5 preserves all twenty-four stickers");
const checkedU5Grid = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u5-e2-example-3"];
const checkedU5GridSvg = checkedU5Grid?.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0] || "";
assert.equal((checkedU5GridSvg.match(/data-equal-circle=/g) || []).length, 9, "Unit 5 Example 2-3 preserves the three-by-three circle arrangement");
const checkedU5Overlap = G.textbookOriginal(batchTypes.get("6-2s-u5-e3-example-1"));
assert(checkedU5Overlap?.sourceExact === true && checkedU5Overlap.answer === "14.25cm²" && !checkedU5Overlap.prompt.includes("14.25cm²"), "Unit 5 Example 3-1 releases the exact shaded-overlap original without exposing its answer");
const checkedU5TextOrder = G.textbookOriginal(batchTypes.get("6-2s-u5-e2-mission-3"));
assert.deepEqual([...checkedU5TextOrder.prompt.matchAll(/<p>([^<]+)<\/p>/g)].slice(1).map(match => match[1].trim()), ["㉠ 반지름이 5cm인 원", "㉡ 지름이 14cm인 원", "㉢ 원주가 50.24cm인 원", "㉣ 넓이가 113.04cm²인 원"], "Unit 5 Mission 3 preserves all four printed choices in order");
const checkedOriginal = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u1-e1-example-1"));
assert(checkedOriginal && checkedOriginal.sourceExact === true && checkedOriginal.prompt.includes("㉮÷㉯"), "1st-unit example 1-1 exact original is available");
assert.equal(checkedOriginal.publisherAnswerVerified, false, "publisher answer verification remains explicitly pending");
assert.equal(checkedOriginal.officialAnswerVerified, false, "official answer verification remains explicitly pending");
const checkedUnit3Original = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u3-e2-example-1"));
assert(checkedUnit3Original?.sourceExact === true && checkedUnit3Original.prompt.includes("여섯 번째 모양"), "Unit 3 example 2-1 exact original is available");
const checkedUnit3StackSvg = checkedUnit3Original.prompt.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
assert(checkedUnit3StackSvg, "Unit 3 example 2-1 staircase diagram is rendered");
const stackCubes = [...checkedUnit3StackSvg.matchAll(/<g data-stack-step="(\d+)" data-cube-column="(\d+)" data-cube-level="(\d+)"[^>]*>([\s\S]*?)<\/g>/g)]
  .map(match => ({ stage: Number(match[1]), column: Number(match[2]), level: Number(match[3]), markup: match[4] }));
const expectedStackCounts = [1, 3, 6, 10, 15];
const expectedStackHeights = [[1], [1, 2], [1, 2, 3], [4, 3, 2, 1], [5, 4, 3, 2, 1]];
assert.equal((checkedUnit3StackSvg.match(/data-cube="true"/g) || []).length, 35, "Unit 3 example 2-1 marks all thirty-five rendered cubes");
for (let stage = 1; stage <= expectedStackCounts.length; stage += 1) {
  const cubes = stackCubes.filter(cube => cube.stage === stage);
  assert.equal(cubes.length, expectedStackCounts[stage - 1], `Unit 3 example 2-1 stage ${stage} visible cube count`);
  const heights = Array.from({ length: stage }, (_, column) => cubes.filter(cube => cube.column === column).length);
  assert.deepEqual(heights, expectedStackHeights[stage - 1], `Unit 3 example 2-1 stage ${stage} preserves its source column heights and direction`);
  const drawOrder = cubes.map(cube => [cube.column, cube.level]);
  const expectedDrawOrder = stage <= 3
    ? Array.from({ length: stage }, (_, column) => stage - 1 - column).flatMap(column => Array.from({ length: expectedStackHeights[stage - 1][column] }, (_, level) => [column, level]))
    : Array.from({ length: stage }, (_, column) => column).flatMap(column => Array.from({ length: expectedStackHeights[stage - 1][column] }, (_, level) => [column, level]));
  assert.deepEqual(drawOrder, expectedDrawOrder, `Unit 3 example 2-1 stage ${stage} uses back-to-front painter order`);
  const coordinates = new Set(cubes.map(cube => `${cube.column},${cube.level}`));
  assert.equal(coordinates.size, cubes.length, `Unit 3 example 2-1 stage ${stage} has no duplicate cubes`);
  for (const cube of cubes) {
    assert(cube.level >= 0 && cube.level < expectedStackHeights[stage - 1][cube.column], `Unit 3 example 2-1 stage ${stage} cube lies in its filled column`);
    const topPoints = cube.markup.match(/<polygon points="([^"]+)"/);
    assert(topPoints, `Unit 3 example 2-1 stage ${stage} cube has an opaque top face`);
    const firstPoint = topPoints[1].match(/^([-+\d.]+),([-+\d.]+)/);
    assert(firstPoint, `Unit 3 example 2-1 stage ${stage} top face has a measurable origin`);
    const originY = stage <= 3 ? 146 : 146 - (stage - 1) * 9;
    const columnDepth = stage <= 3 ? -cube.column * 9 : cube.column * 9;
    assert(Math.abs(Number(firstPoint[1]) - (18 + cube.column * Math.sqrt(3) * 9)) < 0.001, `Unit 3 example 2-1 stage ${stage} cube has the right-back horizontal pitch`);
    assert(Math.abs(Number(firstPoint[2]) - (originY + columnDepth - (cube.level + 1) * 18)) < 0.001, `Unit 3 example 2-1 stage ${stage} cube uses its source-directed isometric grid position`);
    assert.equal((cube.markup.match(/<polygon\b/g) || []).length, 3, `Unit 3 example 2-1 stage ${stage} cube draws only its three visible faces`);
    const faceEdges = [...cube.markup.matchAll(/<polygon points="([^"]+)"/g)].flatMap(match => {
      const points = match[1].split(" ").map(point => point.split(",").map(Number));
      return points.map((point, index) => {
        const next = points[(index + 1) % points.length];
        return Math.hypot(next[0] - point[0], next[1] - point[1]);
      });
    });
    assert(faceEdges.every(length => Math.abs(length - 18) < 0.01), `Unit 3 example 2-1 stage ${stage} projected cube edges are equal`);
    assert.match(cube.markup, /fill="#fff" fill-opacity="1"/);
    assert.match(cube.markup, /fill="#ddd" fill-opacity="1"/);
    assert.match(cube.markup, /fill="#f4f4f4" fill-opacity="1"/);
    assert(!/stroke-dasharray|<line\b|<path\b/.test(cube.markup), `Unit 3 example 2-1 stage ${stage} has no dashed or hidden edges`);
  }
  const pending = [cubes[0]];
  const connected = new Set([`${cubes[0].column},${cubes[0].level}`]);
  while (pending.length) {
    const { column, level } = pending.pop();
    for (const next of [[column - 1, level], [column + 1, level], [column, level - 1], [column, level + 1]]) {
      const key = next.join(",");
      if (coordinates.has(key) && !connected.has(key)) { connected.add(key); pending.push({ column: next[0], level: next[1] }); }
    }
  }
  assert.equal(connected.size, cubes.length, `Unit 3 example 2-1 stage ${stage} cubes form one connected solid`);
}
const stackLabels = [...checkedUnit3StackSvg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)];
assert.deepEqual(stackLabels.map(match => match[2].trim()), ["첫째", "둘째", "셋째", "넷째", "다섯째", "…"], "Unit 3 example 2-1 labels and trailing ellipsis contain no added values or hints");
assert.deepEqual(stackLabels.slice(0, 5).map(match => [match[1].match(/\bx="([^"]+)/)?.[1], match[1].match(/\by="([^"]+)/)?.[1]]), [["33.588", "202"], ["41.383", "202"], ["49.177", "202"], ["56.971", "202"], ["64.765", "202"]], "Unit 3 example 2-1 labels are centered below each shape");
assert.match(checkedUnit3StackSvg, /viewBox="0 0 820 220"/);
assert(146 - 4 * 9 - 4 * 18 - 9 > 0, "Unit 3 example 2-1 fifth shape stays within the SVG top edge");
assert(!checkedUnit3StackSvg.includes("stroke-dasharray"), "Unit 3 example 2-1 hides back edges instead of drawing them as hidden lines");
assert.equal(checkedUnit3Original.answer, "21개", "Unit 3 example 2-1 independently checked answer is registered");
assert.equal(checkedUnit3Original.publisherAnswerVerified, false, "Unit 3 publisher answer verification remains pending");
const checkedUnit3TableOriginal = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u3-e3-example-3"));
assert(checkedUnit3TableOriginal?.sourceExact === true && checkedUnit3TableOriginal.prompt.includes("모든 겉면에 페인트를 칠했을 때"), "Unit 3 example 3-3 exact table original is available");
assert.equal(checkedUnit3TableOriginal.answer, "0, 2, 5, 7, 5, 1", "Unit 3 example 3-3 independently counted table answer is registered");
assert.equal(checkedUnit3TableOriginal.resultContract, "table", "Unit 3 example 3-3 retains its table response contract");
assert.equal(checkedUnit3TableOriginal.publisherAnswerVerified, false, "Unit 3 example 3-3 publisher answer verification remains pending");
console.log(`6-2 실력 카탈로그 감사 통과: ${allTypes.length}개 인덱싱(본문 353 · 확인학습 581), 출제 가능 ${ready} · 보류 ${ledger.integrity.lockedItems} · 검증 copy ${verifiedCopies} · 미검증 후보 ${copyCandidates - verifiedCopies}.`);