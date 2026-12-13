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
assert.equal(ledger.integrity.itemsDirectlyCompared, 260, "representative and thirty batches' unique direct comparisons are recorded");
assert.equal(ledger.integrity.itemsWithSourceMismatch, 0, "the exact source-original display resolves the observed prompt mismatch");
assert.equal(ledger.items.filter(item => item.sourceVerified).length, 162, "verified copy and fixed originals are independently checked");
assert.equal(ledger.integrity.independentlyCalculatedItems, 214);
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
assert.equal(ledger.integrity.fixedOriginalItems, 210);
assert.equal(ledger.integrity.fixedOriginalVerifiedItems, 161);
assert.equal(ledger.integrity.copyCandidateMismatches, 90);
assert.equal(ledger.integrity.lockedItems, 772);
assert.equal(ready + locked, 934);
assert.equal(ready, 162, "only directly checked exact-source items are released");
assert.equal(allTypes.filter(type => type.fixedOriginalOnly).length, 161, "verified source-original items do not delegate to mismatched generators");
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
assert.equal(reviewBatch3.items.length, 25, "third review batch contains 25 entries");
assert.equal(reviewBatch6.items.length, 25, "sixth review batch contains 25 top locked entries");
assert.equal(reviewBatch6.items.filter(review => review.verified).length, 1, "sixth review batch releases one verified original");
assert.equal(reviewBatch6.items.filter(review => review.sourceReadable === false).length, 4, "sixth review batch leaves four obscured originals untranscribed and locked");
assert.equal(latestReviews.size, 260, "thirty batches contain 260 unique reviewed source items");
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
for (const review of latestReviews.values()) {
  const type = batchTypes.get(review.sourceItemId);
  const original = window.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
  if (review.sourceReadable === false) {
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
const checkedUnit4Exploration = window.HSE_TEXTBOOK_ORIGINALS["6-2s-u4-e5-exploration"];
assert(checkedUnit4Exploration?.sourceExact === true
  && checkedUnit4Exploration.prompt.includes("언니가 낸 돈이 15000원일 때")
  && !checkedUnit4Exploration.prompt.includes("150000원")
  && checkedUnit4Exploration.answer === "", "Unit 4 concept exploration 5 preserves the printed amount without publishing an answer");
const checkedUnit4Mission6 = G.textbookOriginal(batchTypes.get("6-2s-u4-e2-mission-6"));
assert(checkedUnit4Mission6?.sourceExact === true
  && checkedUnit4Mission6.prompt.includes("aria-label=\"4분의 3\"")
  && !checkedUnit4Mission6.prompt.includes("aria-label=\"5분의 3\"")
  && checkedUnit4Mission6.answer === "28:5"
  && window.HSE_TEXTBOOK_ORIGINALS["6-2s-u4-e2-mission-6"].handwrittenAnswerMatches === true,
"Unit 4 Mission 6 preserves the printed spent fraction and independently checked response");
const checkedOriginal = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u1-e1-example-1"));
assert(checkedOriginal && checkedOriginal.sourceExact === true && checkedOriginal.prompt.includes("㉮÷㉯"), "1st-unit example 1-1 exact original is available");
assert.equal(checkedOriginal.publisherAnswerVerified, false, "publisher answer verification remains explicitly pending");
assert.equal(checkedOriginal.officialAnswerVerified, false, "official answer verification remains explicitly pending");
const checkedUnit3Original = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u3-e2-example-1"));
assert(checkedUnit3Original?.sourceExact === true && checkedUnit3Original.prompt.includes("여섯 번째 모양"), "Unit 3 example 2-1 exact original is available");
assert.equal(checkedUnit3Original.answer, "21개", "Unit 3 example 2-1 independently checked answer is registered");
assert.equal(checkedUnit3Original.publisherAnswerVerified, false, "Unit 3 publisher answer verification remains pending");
const checkedUnit3TableOriginal = G.textbookOriginal(allTypes.find(type => type.sourceItemId === "6-2s-u3-e3-example-3"));
assert(checkedUnit3TableOriginal?.sourceExact === true && checkedUnit3TableOriginal.prompt.includes("모든 겉면에 페인트를 칠했을 때"), "Unit 3 example 3-3 exact table original is available");
assert.equal(checkedUnit3TableOriginal.answer, "0, 2, 5, 7, 5, 1", "Unit 3 example 3-3 independently counted table answer is registered");
assert.equal(checkedUnit3TableOriginal.resultContract, "table", "Unit 3 example 3-3 retains its table response contract");
assert.equal(checkedUnit3TableOriginal.publisherAnswerVerified, false, "Unit 3 example 3-3 publisher answer verification remains pending");
console.log(`6-2 실력 카탈로그 감사 통과: ${allTypes.length}개 인덱싱(본문 353 · 확인학습 581), 출제 가능 ${ready} · 보류 ${ledger.integrity.lockedItems} · 검증 copy ${verifiedCopies} · 미검증 후보 ${copyCandidates - verifiedCopies}.`);