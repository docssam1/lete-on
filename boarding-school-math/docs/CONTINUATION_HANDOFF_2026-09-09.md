# 2023 AMC 10B analogous practice completed (2026-12-06 KST)

- Added 25 new item-specific practice questions, hints, and worked solutions in Korean, English, and Singapore Simplified Chinese. Original paper and official solution content were not changed.
- Source concept tags match the item inventory exactly; every question routes directly through the paper study and tutor matcher. Added a focused test for pack completeness and routing.
- Claude API quota was exhausted during 2023 AMC 10A. These 25 AMC 10B exercises were authored by Codex, not attributed to Claude. Numeric spot checks covered factorization, parity, counting, the floor equation, and arithmetic-sequence uniqueness.
- Regression tests for AMC 10A/B 2023, AMC 10A 2024, and paper-review analysis pass 19/19. `node --check` and `git diff --check` pass.
- Coverage advances from 445/1,040 to 470/1,040; 570 remain. Next: 2023 AMC 12A, then AMC 12B and 2022 AIME I/II.
- The 2023 AMC 10A batch is already on GitHub Pages. This AMC 10B batch is ready for main commit/push and deployment.

---

# 2023 AMC 10A analogous practice completed (2026-12-06 KST)

- Added one item-specific analogous practice question, hint, and worked solution for each of 25 questions in Korean, English, and Singapore Simplified Chinese. Original exam PDFs, answer keys, and official-solution files were not edited.
- Checked all 25 concept tags against `amc-item-concept-source-inventory.csv`; the study helper and tutor matcher route every item directly to its corresponding practice item.
- The requested Claude API returned complete authored content for Q1–7, then reported quota/billing exhaustion. Per the user's subsequent instruction to proceed directly, Q8–25 were authored by Codex; no fallback-model output was included. Checks this batch: exact source tags, 25 distinct prompts per locale, integer answer format, localized steps, focused pack/route tests, 2024 AMC 10A regression, and paper-review analysis: 17/17 passed. A few answer constructions (digit parity, grid coloring, tangency equation, and right-triangle integer distances) were explicitly enumerated/recomputed.
- Coverage advances from 420/1,040 to 445/1,040 item-specific exercises; 595 remain. Next pack: 2023 AMC 10B, then 2023 AMC 12A/B and 2022 AIME I/II.
- This note and pack are on the external-drive working copy pending main commit/push. No Google Drive sync or scratch cleanup performed.

---

# Boarding School Math continuation handoff

Updated: 2026-12-06 KST (2023 AIME II item-specific practice authored in ko/en/zh-Hans, source-method aligned, independently checked; working tree still contains the previously completed local packs)

## 2026-12-06 (ongoing goal) 2023 AIME II item-specific practice completed

- Authored 15 new analogous practice problems from the official item concepts, each with hint and worked solution in Korean, English, and Singapore Simplified Chinese. Original exam and official solutions are unchanged.
- Checked exact item concept tags against the official-source inventory and ran independent answer checks. Corrections made during review: Q9 geometry was re-derived using circle equations and the radical axis; Q12's initial right-triangle setup was replaced after catching the circumcenter/diameter issue; Q14 was adjusted to produce an AIME-range answer; Q15's inverse-residue pattern was checked by brute force for all n=1..1200. All final answers are 0–999.
- Connected `competition/aime-2023-ii-item-practice.js` to the shared question helper and added `tests/aime-2023-ii-item-practice.test.cjs` for completeness, exact tags, three locales, answer format, and direct helper precedence.
- Focused tests for this pack, 2023 AIME I, and `paper-review-study` pass 7/7. `node --check` and `git diff --check` pass. The broader `contest-practice-match` browser test could not start because this external checkout has no `playwright` module; that is an environment limitation, not a passing test.
- Coverage is now 420 / 1,040 item-specific practice questions (AMC 10: 150, AMC 12: 150, AIME: 120); 620 remain (AMC 10 and AMC 12: 2019–2023 A/B; AIME: 2019–2022 I/II). This pack is included with the current main update. Google Drive synchronization was not performed.

Next: continue the remaining forms in year order, starting with 2023 AMC 10 A/B and AMC 12 A/B, then 2022 AIME I/II.

Updated: 2026-12-06 KST (2024 AMC 10A/B and 12A/B item-specific practice added; all four forms audited and routed; 2025 AMC 10A/B and 12A/B retained; earlier browser evidence retained below)

## 2026-12-06 (ongoing goal) 2024 AMC 12B item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 new practice questions with hints, worked solutions, and Korean / English / Singapore Simplified Chinese versions. Official exam and solution records remain unchanged.
- Independent Claude review checked each answer, reasoning path, locale equivalence, exact source tags, and alignment with the official solution. Q7's initial angle condition produced no interior points; it was corrected to the right angle at V, giving a valid solution and answer 123, then re-audited. Q10's Korean term was corrected from “ordered pair” to “ordered triple” and re-audited. The other 23 questions passed without change.
- Connected `competition/amc12-2024-b-item-practice.js` directly to the question helper. `tests/amc12-2024-b-item-practice.test.cjs` checks all 25 items, exact tags, three localized prompts/hints/workings, answer keys, and direct helper routing; 2/2 pass.
- Combined regression for 2024 AMC 10A/B and AMC 12A/B, 2025 AMC 10A/B and AMC 12A/B, and 2025/2026 AIME I/II passes 24/24. `node --check` and `git diff --check` pass.
- Coverage: 360 / 1,040 target item packs; 680 remain. Work is local and uncommitted; no deployment or Drive sync.

Next: 2024 AIME I, then AIME II; continue year by year through 2019.

## 2026-12-06 (ongoing goal) 2024 AMC 12A item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 item-specific practice questions with hints, worked solutions, and Korean / English / Singapore Simplified Chinese versions. The official question and official-solution records remain unchanged.
- Independent Claude audits checked the original-method alignment, answer, algebra, and all locales. Correct solutions were retained where no better solution was needed. Q14's Chinese elimination multipliers were corrected. Q16, Q20, Q22, Q24 and Q25 were revised to practice the official solution's central counting, area-bound, marked-grid, integer-triangle/Heron, and y=x reflection methods. Final checks passed; Q4, Q14, Q16, Q20, Q22, Q24 and Q25 all pass.
- Connected `competition/amc12-2024-a-item-practice.js` directly to the study/question helper. `tests/amc12-2024-a-item-practice.test.cjs` checks all 25 items, exact source tags, three complete locales, answer bank, and direct question routing; 2/2 pass.
- Combined non-browser regression for 2024 AMC 10A/B, 2024 AMC 12A, 2025 AMC 10A/B and 12A/B, and 2025/2026 AIME I/II passes 22/22. Four existing 2026 AMC browser-oriented suites could not start because Playwright is not installed in this external-drive checkout. Syntax checks and `git diff --check` pass.
- Coverage: 335 / 1,040 target item packs; 705 remain. Work is local and uncommitted; no deployment or Drive sync.

Next: 2024 AMC 12B, then 2024 AIME I/II; continue year by year through 2019.

## 2026-12-06 (ongoing goal) 2024 AMC 10B item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 distinct practice items with hints, worked solutions, and Korean / English / Singapore Simplified Chinese wording from the exact source-concept map. Original exam and official solution files remain unchanged.
- Independent Claude audits checked answers, derivations, method alignment and all locales. Q23/Q24 Korean text was corrected; Q25 was redesigned to train the source method of comparing rearranged prism dimensions and solving the resulting linear system, then its final Korean terminology and inequality were checked. Correct, source-aligned solutions elsewhere were retained.
- Connected `competition/amc10-2024-b-item-practice.js` directly to the question helper and added exact-routing regression coverage. This pack passes completeness, answer, source-tag, locale and helper-matching checks 2/2.
- Focused regression including 2024 AMC 10A/B, 2025 AMC 10A/B and AMC 12A/B, plus 2025/2026 AIME I/II passes 20/20. `node --check` and `git diff --check` pass. A broader run also tried existing browser tests, but seven could not start because Playwright is not installed in the external-drive checkout.
- Coverage: 310 / 1,040 target item packs; 730 remain. Work is local and uncommitted; no deployment or Drive sync.

Next: 2024 AMC 12A, then AMC 12B and AIME I/II before continuing year by year through 2019.

## 2026-12-06 (ongoing goal) 2024 AMC 10A item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 distinct practice items with hints, worked solutions, and Korean / English / Singapore Simplified Chinese wording, matched to the exact 2024 AMC 10A source concepts. Official question and solution files remain unchanged.
- Independent Claude audits checked answers, derivations, source-method alignment, and all three locales. Q1 was improved to use the same sum/difference-of-cubes identities as the official solution; Q9 now practices unlabeled 2+2 team pairing; Q21 explains interpolation consistency; Q24 uses constrained cube walks; Q25 uses the official crossing/no-crossing case split. The original method was retained wherever no clearer correct alternative was found. Q21's hint was aligned with its worked solution.
- Connected `competition/amc10-2024-a-item-practice.js` to the study and question helper, with direct per-question routing. Its completeness, answer key, source tags, three locales and routing test pass 2/2.
- Focused regression of this pack plus 2025 AMC 10A/B, AMC 12A/B and 2025/2026 AIME I/II passes 18/18. `git diff --check` is clean. One broader run could not start seven browser-dependent test files because Playwright is not installed in this external-drive checkout; those are excluded from the focused total.
- Coverage: 285 / 1,040 target item packs; 755 remain. Work is local and uncommitted; no deployment or Drive sync.

Next: 2024 AMC 10B, then continue the remaining 2024 AMC 12 and AIME forms before proceeding year by year through 2019.

## 2026-12-06 (ongoing goal) 2025 AMC 12B item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 original item-specific practice questions with hints, worked solutions, and ko/en/zh-Hans wording from the source concept inventory. Official AMC paper and solution files were left untouched.
- Independent Claude audit confirmed all answers and derivations. Wording fixes were limited to genuine issues in Q7, Q9, and Q10; Q17's 66-coloring count was expanded with an elementary recurrence; Q22's English wording now correctly excludes the degenerate z=0 case. Q24's valid solution was retained because no clearer syllabus-aligned alternative was established.
- Connected `competition/amc12-2025-b-item-practice.js` to the study helper and added exact-match regression coverage. The new pack's 25 questions, answer keys, source tags, three locales, and tutor routing pass; the 2025 AMC10A/B and AMC12A/B plus 2025/2026 AIME suites pass 16/16. `git diff --check` is clean.
- Coverage: 260 / 1,040 target item packs; 780 remain. Local and uncommitted; no deployment, Drive sync, or cleanup.

Next: 2024 AMC 10A, then the remaining 2024 forms and AIME before continuing year by year through 2019.

## 2026-12-06 (ongoing goal) 2025 AMC 12A item-specific practice added

- Claude via Hermes `gfield-monthly-api` created 25 original practice items with hints, worked solutions, and ko/en/zh-Hans versions, using the exact item concept mapping. The official question and solution source files were not edited.
- Independent Claude audit recomputed all answers. Q22 was revised from a calculus-based variant to a non-calculus geometric-probability problem using tetrahedron volume, with more suitable practice tags and corrected Singapore Chinese wording; its focused re-audit passed.
- Connected `competition/amc12-2025-a-item-practice.js`; added a direct helper-routing suite. Browser verified Q22 question, answer 3, solution and localized heading in all three languages. The practice view now hides the unrelated original diagram/summary while keeping the original folded for comparison.
- Focused 2025 AMC10A/B, 2025 AMC12A, and 2025/2026 AIME I/II suites pass 14/14; `git diff --check` is clean. Coverage: 235 / 1,040 target items; 805 remain. Local, uncommitted, undeployed; no Drive sync or cleanup.

Next: author 2025 AMC 12B.

## 2026-12-06 (ongoing goal) 2025 AMC 10B item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 25 original item-specific practice problems from AMC 10B concept tags and solution summaries, each with hints, worked solutions, and ko/en/zh-Hans versions. Official problem statements and solution files remain unchanged.
- Independent Claude audit confirmed every answer and solution; it identified an untranslated English word in Q20 Chinese, which was corrected and re-audited.
- Connected `competition/amc10-2025-b-item-practice.js` and added direct-routing regression coverage. Browser verified Q20 in Korean, English, and Singapore Simplified Chinese; answer 193 scored correctly and the localized worked solution displayed.
- AMC 10A/B 2025 and AIME I/II 2025/2026 focused suites pass 12/12; `git diff --check` is clean. Coverage: 210 / 1,040 target items; 830 remain. Local, uncommitted, undeployed; no Drive sync or cleanup.

Next: author 2025 AMC 12B.

## 2026-12-06 (ongoing goal) 2025 AMC 10A item-specific practice added

- Claude through Hermes `gfield-monthly-api` authored one original practice item for each of the 25 AMC 10A questions, with exact source concept tags, hints, worked solutions, and Korean / English / Singapore Simplified Chinese versions. The original questions and official solution files remain unchanged.
- Independent Claude audit recomputed answers 1–25; all passed. It identified one mixed-script typo in the Korean Q3 prompt, which was corrected without changing the method or answer.
- Connected `competition/amc10-2025-a-item-practice.js` ahead of the study helper and added a focused direct-routing regression test. Browser verified Q3 practice in Korean, English, and Singapore Chinese, scored answer 43 as correct, and displayed the localized worked solution.
- Five focused suites (AMC 10A 2025 and AIME 2025/2026 I/II) pass 10/10; scoped `git diff --check` is clean. Coverage is 185 / 1,040 target items; 855 remain. Local, uncommitted, undeployed; no Drive sync or cleanup.

Next: author 2025 AMC 12A, then 12B.

## 2026-12-06 (ongoing goal) AIME 2025 I item-specific practice added

- Claude via Hermes `gfield-monthly-api` authored 15 new, item-matched practice problems from the local source concept tags and official solution summaries, with hints, worked solutions, and ko/en/zh-Hans text. Original exam questions and official solution packs were left untouched.
- Claude independently audited all 15 for answer, method, locale equivalence, and distinctness against the source solution reference. Audit corrections were limited to Korean clarity in Q5/Q12 and a Q7 check; the exact counting method and answers remained unchanged. The revised audit passed Q5, Q7 and Q12. Q7’s Poisson note is marked as a rough check; inclusion–exclusion remains the exact proof.
- Added `competition/aime-2025-i-item-practice.js` to the helper and `tests/aime-2025-i-item-practice.test.cjs`. Browser verified Q5 in ko/en/zh-Hans, with answer 504 graded correct; Q7 in Korean, with answer 182, rendered stacked fractions and the corrected final check.
- Verified AIME II Q14 practice answer 44 and steps in ko/en/zh-Hans. Independently corrected Q15’s endpoint case `b=6`: `a ≡ -30 ≡ 9 (mod 13)`, so `min |a|=4` and the Manhattan distance exceeds 6. Claude re-audited the total 424 and confirmed endpoints `(0,0),(-5,1),(5,-1),(1,5),(-1,-5)` with counts 400 and 6 each.
- Focused AIME I/II practice tests pass 6/6 and `git diff --check` is clean. Total item-specific packs: 145 / 1,040 across 2026 AMC 10/12 four forms, 2026 AIME I/II, and 2025 AIME I. Remaining: 895. Local only; no commit, push, deployment, Drive sync or cleanup.
- Added AIME 2025 II: Claude generated 15 new localized item-specific exercises; the independent full-pack audit confirmed all answers and methods, with one Korean Q5 arc-language correction subsequently re-audited and passed. The 2025 AIME I/II and 2026 AIME I/II focused suites pass 10/10. Browser verified 2025 AIME II Q5 answer 150 and full solution in ko/en/zh-Hans. Current total is 160 / 1,040; 880 remain.

## 2026-12-05 (ongoing goal) Item-specific practice authoring begins for AMC 10 / AMC 12 / AIME

The user clarified that concept-tag matches do not satisfy the requested similar-practice flow: each official question needs its own newly authored practice question, worked solution, hint, and ko / en / zh-Hans versions, opened from the existing question helper. Continue form by form through 2019–2026; do not mark the eight-year objective complete from this pilot.

### Completed: 2026 AMC 12B (local, uncommitted, undeployed)

- Retrieved 25 official item records from MAA-authorized LIVE by Po-Shen Loh pages and matched local source-concept tags. Hermes `gfield-monthly-api` / `claude-sonnet-5-5` authored unique, static practice questions with hints and worked solutions in ko/en/zh-Hans; original statements were not copied into the public pack.
- Claude's independent audit found and we corrected one Korean-only numeric approximation sentence in Q14; the targeted final Claude check passed. Codex independently verified the Q11 self-referential count, Q12 rotation cycle, Q13–15 probability/logarithm work, Q16 residue count, Q17 grid-path count, Q18 ribbon geometry, Q19 invariant, Q20 trig curves, Q21 series, Q22 rotated-square union, Q23 modular remainder, Q24 triangle inradius, and Q25 tower count.
- Connected all 25 items to direct question-helper practice, with numeric answer checking and worked steps. Browser check verified Q14, the stacked fraction display, corrected explanation, and three locales. The four 2026 AMC 10/12 form regression suites passed 12/12, and `git diff --check` is clean.
- At this earlier checkpoint, item-specific practice covered 160 / 1,040 target items; 880 remained. The 2025 AMC 10A section above records the latest total. Work is local, uncommitted and undeployed; no Drive sync or cleanup.

Next: author 2025 AMC 10B, then 2025 AMC 12 forms, continuing backward through 2019.

### Completed: 2026 AMC 12A (local, uncommitted, undeployed)

- Retrieved the official 25 question records from MAA-authorized LIVE by Po-Shen Loh pages and matched each to the local concept tags.
- Hermes `gfield-monthly-api` / `claude-sonnet-5-5` authored 25 unique, static practice problems, each with a hint and worked solution in Korean, English and Singapore Simplified Chinese. The originals were used as concept references and were not copied into the public pack.
- Claude's first independent review caught four defects: Q14 did not explicitly handle real dimensions, Q16 omitted an alternate tiling case, Q23 English had a malformed root-check sentence, and Q25 incorrectly generalized cyclic unit groups to powers of 2. Revisions addressed those; the follow-up review passed. A final audit caught the Q23 approximation 3.382 (should be 3.383) in all locales; it was corrected and the final Claude audit passed with no issues.
- Connected all 25 entries so item-specific practice overrides concept-level suggestions. The Q25 answer check and worked solution opened in ko/en/zh-Hans in the browser; direct routing and all three locale banks passed. Across AMC10A, AMC10B, and AMC12A, the regression suites passed 9/9; `git diff --check` is clean.
- At that checkpoint direct item-specific coverage was 75 / 1,140 target items; 1,065 remained. This work remains local, uncommitted and undeployed; no Drive sync or cleanup.

Next: author 2026 AMC 12B, then AIME I/II and continue backward through the eight years.

### Completed: 2026 AMC 10B (local, uncommitted, undeployed)

- Authored 25 distinct question-specific practice items, each with hint, worked solution, and ko / en / zh-Hans versions. Hermes `gfield-monthly-api` / `claude-sonnet-5-5` generated the pack; no fallback was used.
- Claude's independent audit initially flagged Q5, Q13, Q17 for incomplete justification and Q12 for a flawed argument despite the right answer. The explanations were revised: cyclic chord crossings/region count (Q5), chord-distance and angular probability (Q13), boundary cases in the self-referential statement (Q17), and ballot counting conditioned on the first toss (Q12). Final Claude review of Q5/Q13/Q17 passed with no issues; Q12 was independently checked by enumerating all 128 suffixes, with 35 favorable outcomes.
- Connected all 25 entries to the question helper, overriding concept-level practice. Browser verification opened Q12's item-specific practice and rendered/checks its answer and solution in all three locales. The all-question coverage/routing test and 2026 AMC 10A regression tests pass: 6/6 total.
- 2026 AMC 10A and B now have 50 of the 1,140 target items covered by newly authored specific practice. Remaining: 1,090. `git diff --check` is clean. No commit, push, deployment, Drive sync, or cleanup.

Next at this checkpoint: author 2026 AIME I, then AIME II before continuing backward through 2019. Keep generated packs separate by program/year/form and avoid changing original exam statements, answer keys, or authored solution packs.

### Completed pilot: 2026 AMC 10A (local, uncommitted, undeployed)

- Retrieved all 25 question records from the MAA-authorized LIVE by Po-Shen Loh 2026 AMC 10A question pages and matched each to the local source-concept inventory.
- Authored 25 distinct, self-contained text practice items, each with a numeric answer, hint, and worked solution in Korean, English, and Singapore Simplified Chinese. Generated by Hermes `gfield-monthly-api` / `claude-sonnet-5-5`, with no fallback; source question text and answer were used only to identify the concept and were not copied into the public practice pack.
- Claude's first independent audit passed 23 items and flagged incomplete counting explanations in Q21 and Q23. Claude revised those explanations; a second Claude API review returned `pass` with no issues. Codex independently checked Q21 by full enumeration (four first-piece cases: 3, 4, 0, 4 completions) and verified every Q23 witness interval and all 18 possible count pairs.
- Connected the authored pack to `GFIELDPaperReviewStudy` and the contest matcher; item-specific packs now override concept-level suggestions for this form. The existing question-helper practice button opens the item, checks typed numeric answers, and shows its hint and solution in all three locales.
- Tests: `tests/amc10-2026-a-item-practice.test.cjs` — 3/3 pass, including 25-item completeness/uniqueness/locale/source-tag checks, direct-bank mapping, and browser interaction in ko/en/zh-Hans. `git diff --check` clean.
- Current total for 2019–2026 AMC 10/12/AIME remains 1,140 questions; 25 have this new item-specific practice pack (2026 AMC 10A). The other 1,115 still have only the previous concept-linked exercise pending this work (at the time of the AMC 10A pilot). Most remain without bespoke figures. No commit, push, deployment, or Drive sync.

Next at the time: author 2026 AMC 10B, then continue the remaining forms. Keep generated practice items separate by program/year/form and avoid changing original exam statements, answer keys, or authored solution packs.

## 2026-12-05 (correction) Contest tutor: helper copy made program-aware (local, uncommitted, undeployed)

Pass 4, Claude (`claude-sonnet-5-5` via Hermes `gfield-monthly-api`, no fallback). Found in the current tree: the shared tutor's generic intro, the review guidance for the "concept" and "time" reasons and the progress label still said or implied "similar problem" for AMC 10/12/AIME, whose practice is concept-level only (see the pass-3 section below).

Change (`shared/paper-tutor.js`, tutor cache tag `20261205-4` in `competition-paper-review.html`)
- New `practiceKind(no)` decides from the real state of that question, not from the program name: `direct` = AMC 8 item-level pair (`isDirect`), `concept` = a linked bank exercise matched by concept tags, `none` = nothing linked. A direct claim is therefore made only where a verified pair exists for that very question; anything else takes the honest wording or the pending state.
- Intro reply: `direct` keeps the original text; `concept` says it can help with "concept practice linked to this question", chosen by overlapping concepts, not a same-type problem; `none` says no practice is linked yet. ko / en / zh-Hans.
- Review guidance (`guideFor`): only the `concept` and `time` reasons mentioned practice. `direct` keeps the originals; `concept` points to the linked concept practice and says it is not a same-type problem; `none` points to the worked steps. Other reasons unchanged.
- Progress label: all-direct set unchanged ("Similar problems solved"); concept-only set now ends with the scope (" · 겹치는 개념 기준, 같은 유형 아님" / " · by shared concept, not same type" / " · 按重叠概念，非同题型"); mixed set stays the neutral "Practice solved".
- Suggestion buttons: the ask panel's chips are only "Hint" and "Key idea"; the practice entry is already "Concept practice" / "Same-concept practice" / "Practice not ready yet" from pass 3. Now covered by tests. Answers, scoring and the matcher are untouched.

Tests (`tests/contest-practice-match.test.cjs`, +8 tests: claim detector; per AMC 10 / AMC 12 / AIME a concept-linked question and a forced-unlinked question; AMC 8 direct pair)
- Rule asserted: no string in chips, intro, practice entry, guidance or progress may contain 유사 / similar / 同类 / 类似 in a sentence that does not deny it ("not a similar problem of the same type"). Each locale's exact wording is also asserted, and AMC 8 2026 Q1 must still read the original item-level text ("유사문제" / "Similar problem" / "同类题", "Similar problems solved: 0 of 1").
- Result (Node 26.7.0, local Chrome via `GFIELD_CHROME_EXECUTABLE`, playwright via `NODE_PATH=/Users/docssam/.hermes/hermes-agent/node_modules`, concurrency 2): the 8 new tests passed alone (12.0 s). Final combined run of `contest-practice-match` + `authored-step-board` + `tutor-landscape` + `paper-review-study` + `paper-editions-browser`: 93/93 pass, 0 fail. `git diff --check` (repo root): clean, exit 0. A first background attempt failed with "Cannot find module 'playwright'" only because the background shell lacked those two environment variables; it was rerun with them, not a code failure. The heavy ink groups (`amc8-2023-ink-all`, `amc8-annual-ink`) were not run in this pass. Not mutation-checked: I did not revert the code to confirm the new tests fail on the old wording, so that is unproven.

Not done / still open
- Real iOS/Android devices and screen readers still untested (Chrome/Playwright only), as before.
- The review-report note that was misleading for AMC 10/12/AIME is corrected in pass 5 below.

## 2026-12-05 (pass 5) Review-report note made program- and locale-accurate (local, uncommitted, undeployed)

Claude (`claude-sonnet-5-5` via Hermes `gfield-monthly-api`, no fallback). Fixes the overclaim left open in pass 4. This does NOT complete AMC 10 / AMC 12 / AIME: their per-item similar-problem content and bespoke figures remain separate gaps.

Wiring found: the note is Korean source text set by `competition-paper-review.js` (`renderResult`, plus a static placeholder in `competition-paper-review.html`). `shared/boarding-content-i18n.js` translates visible Korean at runtime by looking the exact sentence (or a `__GFIELD_n__` template, or each sentence) up in `shared/boarding-content-translations.js` (rows `[English, Singapore Simplified Chinese]`). No generator script for that dictionary exists in the repo (the header calls it stored display copy; earlier commits edited it directly), so entries were added to it by hand. The page has no per-locale code of its own for this note.

Changes (all under `boarding-school-math/`)
- `competition-paper-review.js`: new `reviewPracticeCopy` + `reviewPracticeTail(program, year, form, numbers)` before `renderResult`. Availability is read per paper and per marked question (or the whole paper if none are marked), never from the program name: AMC 8 = `GFIELDAMC8ReviewPractice.forPaper("amc8", year, "")[n]`; AMC 10/12/AIME = `GFIELDPaperReviewStudy.paperFor` (study pack must exist) then `GFIELDContestPracticeMatch.bankFor(...).bank[n]` (fallback `study.bank`), the same source the question helper uses. States all / some / none. The cohort-statistics branch of the note has no practice sentence and is unchanged. Legacy SASMO/Kangaroo keep the old sentence (not examined).
- Korean copy (source): AMC 8 all linked: unchanged "…지필드 유사 유형으로 이어갈 수 있어요." Some: "각 문항의 원본 개념·힌트·해설을 확인하세요. 문항별 유사문제는 준비된 일부 문항에서만 이어서 풀 수 있어요." None: "… 이 시험지에는 문항별 유사문제가 아직 없어요." AMC 10/12/AIME all: "…확인한 뒤 문항에 연결된 개념 연습으로 이어갈 수 있어요. 연습은 문항과 겹치는 개념으로 고른 것이며, 같은 유형의 문제는 아니에요." Some: "…개념 연습이 연결된 문항에서 이어갈 수 있어요. (같은 두 번째 문장)" None: "… 이 시험지에는 연결된 개념 연습이 아직 없어요."
- `competition-paper-review.html`: static note now program-neutral ("…확인하세요."); cache tags `competition-paper-review.js?v=20261205-1`, `boarding-content-translations.js?v=20261205-1`. (Line 65 shows as changed in the diff because the whole aside is one line.)
- `shared/boarding-content-translations.js`: 8 new sentence entries (en / zh-Hans), e.g. concept-all en "…you can continue with the concept practice linked to that question. The practice is chosen by concepts it shares with the question; it is not a problem of the same type." zh "…可以继续做与该题关联的概念练习。 练习是按与题目重叠的概念挑选的，并非同一题型的题目。" Also replaced the awkward first sentence ("incorrect and non-answers you marked yourself") in the two existing whole-note entries with "These are the questions you marked wrong or left blank." / "这些是您标记为答错或未作答的题目。"; the old AMC 8 closing translations were left as they were ("similar GFIELD type" / "类似的 GFIELD类型").
- New `tests/review-report-practice-note.test.cjs` (13 tests): AMC 8 2023, AMC 10 2025 A, AMC 12 2025 A, AIME 2025 I × ko / en / zh-Hans, each on real data plus forced all / some / none (availability stubbed on the page), asserting exact per-locale wording, no Korean left in en/zh, no similar-problem wording for AMC 10/12/AIME outside the explicit denial, AMC 8 some/none not repeating the type-level claim; plus the static placeholder.

Results (Node 26.7.0, Chrome via `GFIELD_CHROME_EXECUTABLE`, playwright via `NODE_PATH=/Users/docssam/.hermes/hermes-agent/node_modules`, `--test-concurrency=2`): new file 13/13; `competition-paper-review-browser` + `boarding-content-i18n-browser` 48/48; `git diff --check` clean (exit 0). Not run: the tutor/ink groups from pass 4, mutation check of the new tests.

Known gaps found, not fixed
- Pre-existing and unrelated to this change: when a paper has public response statistics (e.g. AMC 8 2012/2017, AMC 10 2010), the whole note is NOT translated in en / zh-Hans (Korean stays) because the cohort sentences ("미국·캐나다 참가자 81,386명의 …") have no dictionary entries. Verified only in the current tree; I did not check HEAD.
- The AMC 8 partial/none states and the AMC 10/12/AIME "none" state are exercised only by stubs: today every AMC 8 2018–20/2022–26 question and every 2019–26 AMC 10/12/AIME question has something linked, and AMC 8 years outside that set have response statistics (so no practice sentence). Not checked: whether any AMC 8 year without statistics and without pairs exists besides 2021 (no contest).
- The first-draft probe used year 2021 for AMC 8, which fell back to the default year; it was not used in the tests.
- AMC 10/12/AIME still have concept-level practice only; per-item similar-problem content and bespoke figures remain open.
- No commit, push, deploy or Drive sync.

## 2026-12-05 (later) Contest tutor: honest practice tiers inside the board view + long steps written in parts (local, uncommitted)

Pass 3, run by Claude (`claude-sonnet-5-5` via Hermes `gfield-monthly-api`, no fallback model). It adds to the earlier two passes and does not make them Claude-authored. Nothing was committed, pushed, deployed or uploaded.

What was implemented
- New `shared/contest-practice-match.js` (`GFIELDContestPracticeMatch`). Links each AMC 10/12/AIME question to an existing trilingual exercise of `competition/paper-review-concept-practice.js` using only source-concept tags. Three tiers: `exact` (identical concept set AND the exercise is in `REVIEWED_EXACT`), `shared` (at least one common concept; the UI says "k of n concepts"), `unavailable` (no common concept; the UI shows "not ready", no exercise is invented). Selection: reviewed exact first, then most of the question's concepts, then rarer concepts, then tighter exercise, then bank order. Neither tier is called a "similar problem of the same type"; the ledger `amc-recent-study-item-index.csv` still marks every row "same-type review pending" and was not changed.
- Real coverage over the 52 forms / 1,140 questions: exact 21 (AMC 10: 10, AMC 12: 9, AIME: 2, 16 distinct exercises); shared 1,119 (440 / 441 / 238); unavailable 0 with the current bank. Shared coverage of the question's concepts: 1 of 1 = 25, 1 of 2 = 395, 1 of 3 = 510, 1 of 4 = 53, 2 of 2 = 28, 2 of 3 = 92, 2 of 4 = 16. So 510 questions (45%) get an exercise covering one of three concepts: that is the honest picture of concept-level practice. 104 questions now show a different exercise than the earlier rarity-only selection (coverage-first).
- The 16 reviewed exercises were re-derived in this pass (by hand, then by brute force/exact arithmetic in the test); this is an AI authoring check, not a teacher review. The AMC 10 / AMC 12 / AIME per-program banks (125 ids) are Korean-only and were NOT used, since labels/content must be ko/en/zh.
- `shared/paper-tutor.js`: `sync` now takes bank + match info from the matcher (AMC 8 keeps its own item-level pairs; if the matcher is absent the old mapping is used). The practice button on the board figure is labelled "같은 개념 연습 / Same-concept practice / 同概念练习" (exact) or "개념 연습 / Concept practice / 概念练习" (shared); the practice panel states what was matched (exact N concepts / k of n). Unavailable shows a short note ("연습 준비 중 / Practice not ready yet / 练习暂未提供") in the figure row (or step row at step 0) and asking for a similar problem answers honestly in the chosen language.
- Narrow landscape legibility: `prototypes/motion-authored-steps.js` now writes a long authored step in parts of at most 5 rows (`create(steps, stage, page)`, `pagesFor`, header "… · Part 2/7"), so the view box stays 500×275 and nothing is shrunk. Part controls (‹ 2/7 ›, 44px targets) sit in the row above the drawing with the practice button; the part resets on step change/prev/question change and is clamped on language switch. The full step stays in the explanation pane and in the SVG `<desc>`. Measured on AIME 2023 I Q15 (682-char English step), handwriting size: 844×390 4.85px → 17.15px; 568×320 3.41px → 11.52px. 6,744 authored-board step-locales (796 items × 3 languages); 1,818 (27%) need more than one part. Bespoke figure boards are unchanged.
- CSS in `shared/paper-tutor.css` (part controls, pending note, basis line); cache tags: tutor `20261205-3`, CSS `20261205-1`, authored board `20261205-3`, matcher `20261205-1`.

Changed paths (under `boarding-school-math/`): `shared/contest-practice-match.js` (new), `shared/paper-tutor.js`, `shared/paper-tutor.css`, `prototypes/motion-authored-steps.js`, `competition-paper-review.html`, `tests/contest-practice-match.test.cjs` (new, 9 tests), `tests/authored-step-board.test.cjs` (rows assertion now joins all parts; part-height/part-label/"no part beyond last" assertions; prints 6744/1818), `docs/CONTINUATION_HANDOFF_2026-09-09.md`.

Tests (Node 26.7.0, installed Playwright + Chrome, `--test-concurrency=2`): `authored-step-board` + `contest-practice-match` + `tutor-landscape` + `paper-review-study` = 38/38 pass, 0 failed. `git diff --check` was started with the heavy group and its result is not recorded. The heavy group (`amc8-2023-ink-all`, `amc8-annual-ink`, `paper-editions-browser`, `--test-concurrency=1`) was still running when this pass hit its time budget: NOT verified after the tutor change; rerun it. The new tests were not mutation-checked beyond the failures seen while writing them.

Remaining gaps (unchanged unless noted)
- Practice is still concept-level: no item-specific twin exists for any AMC 10/12/AIME question; only 21 questions share their full concept set with a reviewed exercise. Real item-level pairs (as AMC 8 has) still need to be authored and teacher-reviewed. The bank has 69 exercises; one is reused for up to ~44 questions.
- 796 questions still have no bespoke figure; AIME 240 have none. Text-step boards are not geometry drawings.
- Chinese/English concept names were not added (concept labels exist only in Korean), so the UI states counts, not concept names.
- 568×320 handwriting is 11.5px for this step: readable but small. Real iOS/Android devices and screen readers are untested; Chrome/Playwright only. The part controls were checked in screenshots at 844×390 and 568×320.

## 2026-12-05 Contest tutor: text-step handwriting board for every AMC 10 / AMC 12 / AIME question (local, uncommitted; bespoke figures NOT complete)

Status: all 1,140 questions of the recent eight years (2019–2026) open a step-synchronized handwritten board in Korean, English and Singapore Simplified Chinese, but only 344 of them (AMC 10: 146, AMC 12: 198) have an item-specific figure. The other 796 board the current authored step text alone. That is text-step coverage, not a bespoke geometry diagram, and the contest tutor is not complete against the "same experience as the Algebra 2 site" goal while the gaps listed below remain. Nothing here is committed, pushed, deployed or uploaded.

Two separate passes — keep them apart:

1. Implementation pass (earlier): authored through the GPT fallback path, per the session log noted in the pass-1 record further down. It is not Claude-authored. Its changed files, counts and its own 24/24 report are kept below under "Pass 1 record".
2. Review pass (this part): Claude, `claude-sonnet-5-5` via `gfield-monthly-api`, no fallback model. Scope: independent audit, three minimal code edits and new test assertions. It did not write the pass-1 implementation, and reviewing it does not make it Claude-authored.

### Claude review — audited scope and results

Method: scripts kept outside the repository (scratch directory, not part of this change) that drive the real page and call the app's own selectors, run against the working tree as found, before any edit.

- Corpus census through the app's selectors (`GFIELDAMCOriginalPaperLibrary.studyYearsFor/formsFor`, the `GFIELDPublicPaperEditions` solution entry, `GFIELDPaperEditionLayout.validateSolutions`): 52 forms, 1,140 items — AMC 10 18 forms / 450 items, AMC 12 18 / 450, AIME 16 / 240. All 52 packs validate with ko, en and zh-Hans; no empty or missing step; step counts equal across locales for every item; 3,466 steps per locale = 10,398 locale-steps.
- Real-UI sweep: every form opened by deep link, every item picked from the question rail, 3 locales, every step advanced — 0 problems (board stage = revealed step, authored text exact, no answer key before the answer gate, no NaN/undefined). Board kinds: 146 AMC 10 + 198 AMC 12 specific figures; 796 text-step boards (304 + 252 + 240); none unhandled; none differing by locale.
- Deep links `?program&year&form&locale#<program>-<year><form>-qN`: 156/156 exact (first, middle and last question of all 52 forms; rail shows 1..N). 4 out-of-range hashes (AIME 16 and 25, AMC 26 and 0) neither open nor error.
- Layout at 1366×768, 1024×700, 1280×656, 844×390, 667×375, 568×320 and 390×844: question rail left and content right in every landscape size (folded picker in portrait, by design); no horizontal overflow; board and Next stay in view; the similar-problem action sits on the board figure from step 1 (on fallback items it is in the step bar at step 0, before any board exists).
- Behavior, 57 checks: the helper made zero network requests; AMC answers are letters (maxlength 1), AIME answers are integers (maxlength 3); revealed keys read "정답 B · 54" / "정답 178"; the voided AMC 12 2025 A Q25 says "result"; the AIME UI has no multiple-choice wording; the practice round trip restores the step; switching language mid-step rewrites the board. No explicit answer statement appears in any step before the last one.

These audit runs were made before the edits below. The edits change only label text, highlight styling, board geometry and fraction accessible names; the full sweep was NOT re-run afterwards, the focused tests below were.

Findings fixed in the review:
- The board label was a long disclaimer on two lines ("풀이 식 판서 · 기하 그림이 아닙니다" / "Worked-equation board · not a geometry diagram" / "算式板书 · 非几何示意图"). It is now one short line per locale: `풀이 판서 · 단계 N / M`, `Worked solution · Step N / M`, `解题板书 · 步骤 N / M`. Before step 1 the placeholder reads `풀이 판서 · 시작하기`, `Worked solution · Begin`, `解题板书 · 开始`.
- The step highlight was a `#f0f7f5` tint (contrast about 1.09 against white — barely visible). It is now the palette's light teal fill (`#d9eeea`, about 1.21) with a teal outline, the same style as the specific boards, and it appears together with the step, before the first stroke is written.
- Stacked fractions carried Korean accessible names ("N분의 M") in English and Chinese prose, because `math-inline.js` hard-codes Korean. The tutor now names them in its own language ("N over M" / "M分之N"; Korean unchanged).

Code changes in the review (all under `boarding-school-math/`):
- `prototypes/motion-authored-steps.js`: labels, one-line header, highlight, geometry (25 units shorter; minimum height 275).
- `shared/paper-tutor.js`: `math()` renames fractions per tutor language; board script cache tag `20261205-2`.
- `competition-paper-review.html`: tutor script cache tag `20261205-2`.
- `tests/authored-step-board.test.cjs`: 2 new tests (labels + highlight; fraction names in all three languages) and extra assertions in the three per-program browser tests (step-0 label per locale, one-line header per locale, computed fill/outline equal to the palette, highlight and every stroke inside the visible board at 844×390).
- This handoff.

Do the new assertions bite? Run against a scratch copy with the three code edits reverted, 5 of the 9 tests failed on exactly the old labels and the Korean fraction name; a variant with only the old tint failed the highlight assertions. (Scratch copy only; the project tree was not touched by that experiment.)

Post-edit results on the real tree (Node 26.7.0, the already-installed Playwright and Chrome, no dependency changes):
- `authored-step-board` alone: 9/9.
- Three heavy files together (`amc8-2023-ink-all`, `amc8-annual-ink`, `paper-editions-browser`): 90/90, exit 0 — same grouping and count as the pre-edit baseline (90/90).
- `authored-step-board` + `tutor-landscape`: 26/26, exit 0 (pre-edit baseline 24/24; +2 new tests).
- All five files in one command with `--test-concurrency=2`: 116/116, 0 failed, 0 cancelled, exit 0.
- Caveat: the first all-five run with default concurrency (every file at once) reported 116 passing tests and 0 failures, but the runner cancelled two file wrappers (`amc8-2023-ink-all`, `paper-editions-browser`) with "Promise resolution is still pending but the event loop has already resolved" and exited 1. Each of those two files passes alone (6/6 and 47/47, exit 0) and in the three-file group. The cause was not identified (five parallel Chrome sessions are the suspect); no test or product code was changed for it. Run these files with bounded concurrency.

Corrections to the pass-1 record below, made by this review: its statement that the board labels "explicitly say this is a worked-equation board, not a geometry diagram" no longer applies (labels are now the short ones above); its cache tag `20261205-1` is now `20261205-2`; its 24/24 figure is that pass's own report, superseded by the post-edit results above.

Remaining gaps (the contest tutor is not complete):
- The text-step board is not a bespoke geometry diagram. It writes only the authored step text; no figure is drawn or implied for those items.
- 796 questions (AMC 10: 304, AMC 12: 252, AIME: 240) still have no item-specific figure; how many of them genuinely need one has not been assessed.
- AMC 10 / AMC 12 / AIME practice is concept-level (matched by concept), not an item-specific similar question; only AMC 8 has item-level pairs. This is the largest remaining difference from the Algebra 2 experience.
- Exceptionally long steps shrink in the compact board (step length: median 84 characters, p99 about 292, longest 682 — AIME 2023 I Q15, English; 185 of 10,398 steps exceeded 520 board units in the pre-edit geometry). The prose pane is unaffected.
- Real devices (iOS Safari, Android tablets) and screen readers are untested; every browser check was Chrome via Playwright.
- Post-edit screenshots were inspected separately after the Claude run: the usual AMC 10 fallback step rendered at 1366×768, 844×390 and 568×320 in Korean, and was also captured in English and Chinese at desktop and 844×390; the longest AIME 2023 I Q15 English step was captured at all three sizes. The one-line labels, teal highlight and absence of clipping were visible at each size. The 568×320 board text was small (about 7.7px for the sample step). On the longest AIME step, measured handwriting size fell to 7.4px desktop, 3.2px at 844×390 and 2.3px at 568×320; it fits without clipping but is not readable at those compact sizes. The focused browser assertions also confirmed no horizontal overflow, the step action in view, and the practice button on the board. The pre-edit full sweep was not repeated.
- No commit, push, deployment or Drive upload was performed in either pass.

### Pass 1 record — earlier implementation (GPT fallback; not Claude-authored)

Kept as the earlier pass wrote it, except where the corrections above are marked.

Scope: the current recent-eight-year inventory (2019–2026), including 2021 spring/fall AMC forms and AIME I/II. This is completion of the question helper's worked-equation/reasoning boards, NOT a claim that every question now has a bespoke geometry illustration.

Verified coverage from the actual tutor loader/selector, in Korean, English and Singapore Simplified Chinese:

| Program | Authored packs | Items | Existing specific renderers retained | Newly covered fallback items |
| --- | ---: | ---: | ---: | ---: |
| AMC 10 | 18 | 450 | 146 | 304 |
| AMC 12 | 18 | 450 | 198 | 252 |
| AIME I/II | 16 | 240 | 0 | 240 |
| Total | 52 | 1,140 | 344 | 796 |

Authored step counts per locale: AMC 10 1,425, AMC 12 1,484, AIME 557; total 3,466, or 10,398 localized steps. All 1,140 items now select either their validated specific renderer or the authored-step board. No registered specific renderer failed the existing validation in this inventory. AMC 8 is deliberately unchanged.

Exact changed files (relative to repository root):

- `boarding-school-math/prototypes/motion-authored-steps.js` (new): local SVG board using `GFIELDInk2023.write`, `GFIELDHandwriting` and `GFIELDProcessInk`. It copies only the currently revealed localized authored step, including mathematical expressions exactly as present; it does not infer/rewrite equations, create geometry, consult answer/result/check, or include future steps. The current step is highlighted with the prose and its writing uses the existing player clock. Pure reasoning steps remain reasoning, not fabricated equations. Unsupported glyphs/CJK use the core writer's existing progressively revealed typeset fallback, not invented pen strokes. Visible localized labels originally carried a long "not a geometry diagram" disclaimer; the Claude review replaced them with the short labels 풀이 판서 / Worked solution / 解题板书 (see the review section above). SVG descriptions preserve the exact authored source for accessibility.
- `boarding-school-math/shared/paper-tutor.js`: validated per-item renderers remain first priority; AMC 10/12 and AIME fall back only after local motion loading finishes. AIME now loads the shared primitives even without a per-paper motion script. Empty/missing steps keep the existing concept/text guidance and never manufacture a board. Existing step/answer controls, question lock, locales, player timing and reduced-motion behavior are retained.
- `boarding-school-math/competition-paper-review.html`: tutor cache version bumped to `20261205-1`.
- `boarding-school-math/tests/authored-step-board.test.cjs` (new): complete inventory/three-locale selector and step integrity census, absent/prose-only/unsupported-glyph cases, future-step and invalid-output checks, plus local-only browser tests for AMC 10, AMC 12 and AIME; reduced motion, language switching, answer gate, previous step, landscape viewport, exam lock, normal quick-draw/replay controls and missing-step guidance.
- `boarding-school-math/docs/CONTINUATION_HANDOFF_2026-09-09.md`: this continuation record.

Verification: 24/24 relevant tests passed (7 new tests plus the 17 existing tutor-landscape regressions); `git diff --check` passed before this documentation-only update. Command on this Mac:

`NODE_PATH=/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules GFIELD_CHROME_EXECUTABLE='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' node --test boarding-school-math/tests/authored-step-board.test.cjs boarding-school-math/tests/tutor-landscape.test.cjs`

The first attempt found no project-local Playwright; the existing installed Playwright and Chrome were used, with no dependency/package changes. Browser fallback checks abort off-origin requests; runtime has no AI/API calls. No contest problem text, choices or official solution prose was added. No commit, push, deployment, or Drive upload was performed. The initial implementation request was sent through Hermes, but the session log records Claude being rejected and GPT fallback; this is not Claude-authored work and needs a Claude-authored pass before it can be represented as satisfying that preference.

Remaining: bespoke item-specific geometry illustrations for whichever of the 796 fallback items genuinely need one, individually authored and checked against the original figure. The 796 is the equation/reasoning fallback count, NOT a geometry-question count. Those illustrations are not completed or simulated here. The standalone study-desk selector is not extended by this change; the requested coverage is in the contest question helper (`paper-tutor`).


## 2026-12-04 경시 해설 공개 범위

공개판은 지필드 작성 해설과 판서, 연습문제를 포함한다. 원 시험지와 문항 지문은 출처에서 읽는다. 공개 권한이 확인되지 않은 로컬 2023 AMC 8 문제 번역 초안은 공개 저장소에 포함하지 않았다. 전환 버튼으로 해설과 판서 언어를 바꿀 수 있다.

## 2026-12-04 최근 8개 시행 연도의 경시 단계별 해설 검수

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`)에서 AMC 8 8회차 200문항, AMC 10 18회차 450문항, AMC 12 18회차 450문항, AIME I·II 16회차 240문항을 확인했다. 브라우저의 학생용 문항 조회 기능으로 60회차 1,340문항의 번호·원문 경로·채점 기준과 한국어·영어·싱가포르 간체 중국어 풀이 4,020건을 대조했다. 그림 판서가 연결된 문항은 387개다. 76문항은 문항별 유사문제로, 1,264문항은 같은 개념의 기존 지필드 연습으로 이어진다. [회차별 시험지와 해설 자료](https://live.poshenloh.com/past-contests)

2026 AMC 10·12의 A·B형 100문항을 세 언어로 작성했다. MAA 원본 시험지와 공개 정답표를 대조하고 LIVE 풀이를 참고해 독립 계산으로 검수했다. 2025·2026년 공개 자료에서 MAA 공식 풀이 본문은 확인되지 않았다. 2026 A형 17개와 B형 22개의 판서를 390px·1360px 화면과 세 언어로 검사했다. 2026년 공통 문항은 각 원본의 번호로 연결했다. A형의 10→12 번호는 2→1, 3→2, 4→3, 5→4, 7→5, 10→6, 15→10, 16→11, 21→16, 22→17, 24→20이다. B형은 2→1, 3→2, 5→3, 6→4, 12→7, 17→11, 19→13, 20→16, 22→17, 24→19, 25→22다. [AMC 10 A 시험지와 정답](https://www.thethinkacademy.com/blog/2026-amc-10a-problems-solutions/) · [AMC 12 A 시험지와 정답](https://www.thethinkacademy.com/blog/2026-amc-12a-problems-solutions/) · [AMC 10 B 시험지와 정답](https://www.thethinkacademy.com/blog/2026-amc-10b-problems-solutions/) · [AMC 12 B 시험지와 정답](https://www.thethinkacademy.com/blog/2026-amc-12b-problems-solutions/)

AMC 44회차와 AIME 16회차의 세 언어 A4 인쇄 화면 180개에서 페이지 맞춤과 문항 수를 확인했다. AIME 48개 출력 PDF와 2026 A·B형 12개 출력 PDF의 A4 크기·회차·쪽번호를 대조했다. AIME는 기존 지필드 해설을 같은 인쇄 화면에 연결했고 점수표에 정답 1점·오답 0점·미응답 0점을 표시한다. 2023 AIME II 1·2·4번은 풀이를 단계로 나눴고 3번 중국어 해설의 넓이 계산식은 50 ÷ (1/5) = 250으로 바로잡았다. 회귀 검사 300건을 통과했다.

## 2026-12-04 2025 AMC 10 B·12 B 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`)에 두 시험의 50문항을 한국어·영어·싱가포르 간체 중국어 단계 풀이로 등록했다. 두 시험의 원본 지면과 공개 정답표를 대조하고 LIVE 해설을 검수에 사용했다. MAA 공식 해설 본문은 공개 자료에서 확인하지 못했다. 10 B → 12 B 공통 문항은 1→1, 2→2, 4→4, 8→6, 13→10, 14→11, 16→13, 17→14, 19→15, 21→17, 23→19, 24→20이다. [2025 B형 공개 정답표](https://areteem.org/blog/2025-amc-10b-amc-12b-answer-key-released/) · [AMC 10 B 검수 참조](https://live.poshenloh.com/past-contests/amc10/2025B/solutions) · [AMC 12 B 검수 참조](https://live.poshenloh.com/past-contests/amc12/2025B/solutions)

10 B 판서 10개와 12 B 판서 12개를 연결했다. 판서 단계에서 와이퍼가 움직이는 영역, 사인 함수와 로그 함수의 교점, 정사각형 경계에서의 반사와 펼친 경로를 표시한다. 390px·1360px에서 세 언어로 판서를 확인했고, A4 출력 6종의 회차명·문항 번호·용지 크기를 확인했다. 회귀 검사 275건 통과. 손글씨 소수점 표시를 추가하고 관련 검사 6건을 재실행해 통과했다.

최근 8개 시행 연도 등록 수는 AMC 8 200/200, AMC 10 400/450, AMC 12 400/450, AIME I·II 240/240이다. 남은 회차는 2026년 AMC 10·12의 A·B형이다. 2026 A형은 `/tmp/gfield-2026-a/`에 시험지와 정답표를 확보했다. 두 시험의 공개 정답을 LIVE 자료와 대조했다. [2026 AMC 10 A 원본](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10A-Paper.pdf) · [2026 AMC 12 A 원본](https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12A-Paper.pdf)

## 2026-12-04 2025 AMC 10 A·12 A 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`)에서 두 회차 각 25문항의 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 원 시험지와 공개 정답표, LIVE 검수 해설을 대조했다. MAA 공식 해설 본문은 공개 자료에서 확보하지 못했다. 공통 10문항의 10 A → 12 A 대응은 1→1, 2→2, 4→3, 8→4, 13→5, 14→6, 18→12, 21→15, 23→16, 24→23이다. [2025 AMC 10 A 시험지와 정답표](https://ivyleaguecenter.org/wp-content/uploads/2025/10/2025-amc-10a-problems-and-answers.pdf) · [2025 AMC 12 A 시험지와 잠정 정답표](https://ivyleaguecenter.org/wp-content/uploads/2025/10/2025-amc-12a-problems-and-answers-1.pdf) · [2025 AMC 12 A 25번 정정과 해설](https://live.poshenloh.com/past-contests/amc12/2025A/problem/25)

AMC 12 A 25번에는 선택지 정답을 두지 않았다. 조건을 만족하는 다항식 쌍은 13개, 식과 정의역이 서로 다른 함수는 8개임을 1,225쌍을 전수 검사해 확인했다. 해설·질문 도우미·판서에는 풀이 결과 8을 표시한다. 답안 입력에서 무효 문항임을 알리고 공식 점수에 6점을 반영하며 오답·미응답·영역 및 개념 분석에는 넣지 않는다. 새 기록은 무효 문항 수와 총점을 저장하고, 지난 기록의 총점 복원 규칙은 유지한다.

10 A 10문항, 12 A 13문항에 그림 판서를 연결했다. 10 A 6번의 각 삼등분과 25번의 두 영역, 12 A 20번의 각기둥·각뿔 분할과 25번의 열린·닫힌 끝점을 단계별로 표시했다. 화면 폭 390px와 1360px에서 총 23개 판서의 단계 이동과 세 언어를 검사했다. 6종의 A4 해설 PDF가 각 13쪽이며 용지 크기, 회차, 쪽번호를 확인했다. 다시 돌린 회귀 검사 270건 통과. 범위에 포함된 AIME 검사의 예전 학년별 분포 기대값은 사용자 기준에 맞춰 제거했고 오답 행 수 검사는 펼친 해설 안의 목록을 제외하도록 수정했다.

누적 등록은 AMC 8 200/200, AMC 10 375/450, AMC 12 375/450, AIME I·II 240/240이다. 다음은 2025년 B형 두 회차다. `/tmp/gfield-2025-b/`에 원 시험지 PDF, 공개 검수 해설, Xue 보관 PDF 두 개, 10 B 25문항 세 언어 초안 `draft-10.cjs`가 있다. 10 B 정답표는 Apple Vision으로 25개 확인했고, 12 B는 Apple Vision과 27쪽 육안 대조로 25개를 확인했다. 공통 12문항은 10 B → 12 B 기준 1→1, 2→2, 4→4, 8→6, 13→10, 14→11, 16→13, 17→14, 19→15, 21→17, 23→19, 24→20이다. 17→14는 항목 표시만 다르다. 12 B 별도 13문항과 두 회차 판서·인쇄 검수가 남아 있다. [B형 공개 정답표](https://areteem.org/blog/2025-amc-10b-amc-12b-answer-key-released/) · [10 B 검수 해설](https://live.poshenloh.com/past-contests/amc10/2025B/solutions) · [12 B 검수 해설](https://live.poshenloh.com/past-contests/amc12/2025B/solutions)

## 2026-12-04 2019 AMC 10 B·12 B 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`)에서 두 시험지 각 25문항의 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 10 B는 MAA 공식 해설의 스캔을 Apple Vision으로 읽어 풀이와 정답을 대조했다. 12 B는 원 시험지와 공개 정답표를 확인했고, MAA 공식 해설 본문은 공개 자료에서 확보하지 못해 LIVE 해설 및 독립 계산으로 교차 검수했다. 공통 13문항의 10 B → 12 B 번호는 1→1, 2→2, 6→4, 7→5, 10→6, 13→7, 17→13, 19→14, 20→15, 22→19, 23→20, 24→22, 25→23이다. 반원 그림은 두 원본 지면에서 확인했다. [10 B MAA 공식 해설](https://amc10prep.com/wp-content/uploads/2025/05/2019-AMC-10-B-Solutions.pdf) · [12 B 시험지와 공개 정답표](https://ivyleaguecenter.org/wp-content/uploads/2019/02/2019-amc-12b-problems-and-answers-1.pdf) · [12 B 검수 해설](https://live.poshenloh.com/past-contests/amc12/2019B/solutions)

10 B 8문항과 12 B 13문항에 그림 판서를 연결했다. 반원과 현으로 나눈 세 영역, 13개 도로를 지나가는 경로, 연잎에 안전하게 도착할 확률, 정육면체 꼭짓점의 복소평면 상, 무게중심으로 구한 최대 넓이를 풀이 단계마다 표시한다. 390px·1360px 화면에서 세 언어의 단계 전환과 SVG 줄 잘림을 검사했다. 각 13쪽인 A4 해설 PDF 6종의 용지 크기·시험지 이름·쪽번호를 검증했다. 도로 경로, 연잎 생존 확률, 이진 수열은 전수 계산했고 반원 넓이는 수치 적분으로 대조했다. 회귀 검사 165건 통과. 이 변경은 Mac 로컬에 있다.

누적 등록은 AMC 8 200/200, AMC 10 350/450, AMC 12 350/450, AIME I·II 240/240이다. 남은 회차는 2025·2026년 AMC 10·12 A/B형 8개다. `/tmp/gfield-2025-{a,b}/`와 `/tmp/gfield-2026-{a,b}/`에 원본 시험지와 LIVE 검수 자료를 받았다. `/tmp/gfield-2025-a/`에서 2025년 10 A·12 A 50문항의 세 언어 초안 `draft-10.cjs`, `draft-12.cjs`를 작성했다. 공통 10문항은 표기가 다른 10 A 18번 → 12 A 12번을 포함한다. `qa-drafts.cjs`가 문항·언어·분수를 점검하고 검수용 JSON을 만든다. 12 A 25번은 가능한 다항식 쌍 1,225개를 전수 검사해 조건을 만족하는 쌍 13개, 다른 함수 8개를 확인했다. 공개 자료의 잠정 답 E는 선지 13을 뜻하고, 정식 채점은 응답에 관계없이 6점이다. 기존 점수 계산에는 6점 조정이 있다. 해설 등록 전에 인쇄본·판서·질문 도우미에서 선지 E가 정답으로 노출되지 않게 검증해야 한다. 2025 A는 원본 그림 대조, 등록, 판서, 인쇄 검수가 남아 있다. [2025 10 A 시험지와 정답표](https://ivyleaguecenter.org/wp-content/uploads/2025/10/2025-amc-10a-problems-and-answers.pdf) · [2025 12 A 25번 해설과 채점 정정](https://live.poshenloh.com/past-contests/amc12/2025A/problem/25)

## 2026-12-04 2019 AMC 10 A·12 A 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`)에서 2019년 AMC 10 A와 12 A 각 25문항의 한국어·영어·싱가포르 간체 중국어 풀이를 등록했다. 10 A는 MAA 공식 해설과 25문항을 대조했고 이미지 본문은 Apple Vision으로 확인했다. 12 A 공식 해설 본문은 확인되지 않아 원 시험지·공개 정답표를 보고 독립 풀이를 작성했다. 공통 13문항의 10 A → 12 A 대응은 4→3, 5→4, 7→5, 8→6, 12→7, 14→8, 15→9, 16→10, 18→11, 20→16, 21→18, 22→20, 25→24다. 날짜 통계 문제의 빈도는 양쪽 PDF에서 대조했다. [10 A MAA 공식 해설](https://nevadamath.org/wp-content/uploads/2026/01/2019-AMC-10-A-Solutions.pdf) · [12 A 시험지와 공개 정답표](https://ivyleaguecenter.org/wp-content/uploads/2019/02/2019-amc-12a-problems-and-answers-1.pdf)

10 A 8문항과 12 A 11문항에 판서를 연결했다. 단위원 13개의 접점과 중심, 격자 대각선의 방문 칸, 대칭이동에 따른 선분 방향, 동심원 문제의 확대된 밑변, 수선의 발로 만든 삼각형의 각도 변화를 그렸다. 390px·1360px에서 세 언어로 판서 전환을 확인했다. A4 해설 PDF 6종 각 13쪽의 크기와 쪽번호를 검증했다. 계승 분수의 정수 여부 50개, 격자 홀짝 배치, 동심원에서 접선·정삼각형의 길이, 수선의 발을 만드는 15단계는 독립 계산으로 검산했다. 회귀 160건을 통과했고 판서의 마지막 조정은 두 화면 크기와 브라우저 검사에서 다시 확인했다.

누적 등록은 AMC 8 200/200, AMC 10 325/450, AMC 12 325/450, AIME I·II 240/240이다. AMC 10·12에서 2019년 B형, 2025·2026년 A/B형이 남았다. `/tmp/gfield-2019-b/`에 두 시험지, AMC 10 B 공식 해설 PDF와 Apple Vision 텍스트, 10 B 25문항 세 언어 초안 `draft-10.cjs`를 확보했다. B형 공통 13문항의 10 B → 12 B 후보는 1→1, 2→2, 6→4, 7→5, 10→6, 13→7, 17→13, 19→14, 20→15, 22→19, 23→20, 24→22, 25→23이다. 1→1에서는 첫째 용기가 작은 용기임을 풀이에 포함했고, 20→15 반원 도형은 두 원본 지면에서 대조한다. [10 B MAA 공식 해설](https://amc10prep.com/wp-content/uploads/2025/05/2019-AMC-10-B-Solutions.pdf) · [12 B 시험지와 정답표](https://ivyleaguecenter.org/2019/02/13/2019-amc-12b-problems-and-answers/)

## 2026-12-04 2020 AMC 10 B·12 B 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2020 B형 두 시험지 각 25문항에 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 두 시험지의 원문과 공개 정답표를 대조했다. 공통 12문항의 10 B → 12 B 번호는 3→3, 4→4, 9→8, 10→9, 14→11, 16→14, 17→15, 18→16, 21→18, 23→19, 24→21, 25→24다. MAA 공식 해설 본문은 공개 자료에서 확보되지 않아 시험지와 공개 정답표, LIVE 해설을 검수에 사용하고 별도로 계산했다. [2020 B 정답표와 공통 문항](https://areteem.org/blog/2020-amc-10b-amc-12b-answer-key-released/) · [10 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2020B-exam.pdf) · [12 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2020B-exam.pdf)

판서는 10 B 7문항과 12 B 12문항에 연결했다. 10 B 14번과 12 B 11번은 반원이 겹치는 여섯 영역을, 10 B 21번과 12 B 18번은 EH를 연장할 때 생기는 두 직각이등변삼각형을, 12 B 25번은 조건을 만족하는 y 구간의 길이와 a에 따라 빠지는 삼각형을 표시한다. 손필기에서 생략되던 지수 숫자와 문자·쉼표의 획을 추가했다. 390px·1360px 화면, 세 언어, B형 A4 해설지 6종을 확인했다. 모든 PDF는 13쪽이며 각 페이지의 회차와 쪽번호를 검증했다. 원형 짝짓기, 삭제 순번, 순서 있는 인수분해, 좌표변환, 회전에 따른 정육면체 색칠을 독립 계산으로 검산했다. 회귀 검사 156건 통과.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 300/450, AMC 12 300/450, AIME I·II 240/240이다. AMC 10과 AMC 12에서 2019·2025·2026년 A·B형이 남았다. 다음은 2019년 A형 두 회차다. `/tmp/gfield-2019-a/`에 두 시험지, 10 A MAA 공식 해설 PDF와 Apple Vision 텍스트, 10 A 1–6번 세 언어 초안을 확보했다. 공통 13문항은 10 A → 12 A 기준 4→3, 5→4, 7→5, 8→6, 12→7, 14→8, 15→9, 16→10, 18→11, 20→16, 21→18, 22→20, 25→24다. 12→7은 날짜 목록의 문장 표기가 달라 원본 지면을 대조한다. [MAA 2019 AMC 10 A 공식 해설](https://nevadamath.org/wp-content/uploads/2026/01/2019-AMC-10-A-Solutions.pdf) · [2019 AMC 12 A 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2019A-exam.pdf)

## 2026-12-04 2020 AMC 10 A·12 A 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). AMC 10 A와 AMC 12 A 각 25문항의 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 두 시험지 원본과 공개 답안표를 대조했다. 공통 11문항은 원 시험지별 문항 번호와 링크로 연결했다. MAA 공식 해설 본문은 공개 확인 범위에서 확보되지 않아 원본, 공개 정답표, LIVE 검수 자료에 더해 독립 검산을 적용했다. [2020 MAA 10 A 시험지](https://www.isinj.com/mt-amc10/2020-AMC-10-A-Problems.pdf) · [2020 MAA 12 A 시험지와 정답표](https://ivyleaguecenter.org/wp-content/uploads/2020/01/2020-amc-12a-problems-and-answers.pdf) · [교차 정답표](https://areteem.org/blog/2020-amc-10a-amc-12a-answer-key-released/)

판서는 10 A 9문항, 12 A 15문항에 연결했다. 개구리의 대각선 대칭과 첫 이동, 두 대각선의 내부 교점과 지름의 원, 정삼각형에서 60° 회전한 점, 두 교점 중 조건에 맞는 위치를 고르는 과정을 단계별로 표시했다. 390px·1360px 화면과 세 언어에서 판서 이동 및 레이아웃을 확인했다. 두 회차의 A4 해설지 6종을 PDF로 렌더링했다. 각 13쪽이며 쪽번호와 회차 표기를 페이지마다 대조했다. 풀이에 나타나는 분수는 분수선으로 렌더링하며 원문 순서는 유지한다. 분수 검사와 브라우저를 포함한 회귀 151건을 통과했다.

해당 시점의 누적 등록은 AMC 8 200/200, AMC 10 275/450, AMC 12 275/450, AIME I·II 240/240이다. 확인한 StemIvy의 2020 AMC 10 A 링크 아래 공식 해설은 표지 시행일이 2021년 2월 4일로, 2021년 봄 A형 자료다. [표지 시행일](https://www.stemivy.com/2020-AMC%2010A%20solutions.pdf#page=1)

## 2026-12-04 2021년 봄 AMC 10 B·12 B 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2월 10일 시행 봄 B형 두 시험지의 각 25문항에 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 공통 11문항을 해당 회차 번호로 연결했고, 오각형 도형과 마지막 격자 문항의 범위를 양쪽 시험지 지면에서 대조했다. MAA의 B형 공식 해설 본문은 공개 자료에서 확인되지 않아 두 시험지, 공개 정답표, LIVE 풀이를 대조하고 풀이를 작성했다. [봄 10 B 시험지와 검수 자료](https://live.poshenloh.com/past-contests/amc10/2021B/solutions) · [봄 12 B 시험지와 검수 자료](https://live.poshenloh.com/past-contests/amc12/2021B/solutions)

판서는 10 B 11개, 12 B 14개다. 공통 판서를 사용하는 12 B 문항은 5·6·8·15·22·25번이다. 10 B 23번은 동전 중심이 닿을 수 있는 다섯 영역을, 12 B 24번은 두 대각선의 정사영과 넓이 식을 단계별로 표시한다. 390px·1360px에서 판서 25개의 단계 이동과 언어 전환을 확인했다. A4 해설지 6종을 출력해서 문항과 분수, 쪽번호를 확인했다. 10 B 영문은 14쪽이고 나머지는 13쪽이다. 격자의 300·301번째 기울기, 벽돌 배치의 모든 가능한 수, 평행사변형의 정사영과 넓이를 독립 검산했다. 브라우저와 분수 검사를 포함한 회귀 검사 146건 통과.

최근 8개 시행 연도의 단계 해설 등록 범위는 AMC 8 200/200, AMC 10 250/450, AMC 12 250/450, AIME I·II 240/240이다. 다음은 2020년 AMC 10 A·12 A다. `/tmp/gfield-2020-a/`에 시험지 두 개, MAA 10 A 원본 스캔, LIVE 자료, 10 A 1–12번 세 언어 초안 `draft-10.cjs`가 있다. 공통 후보는 10 A → 12 A 기준 4→3, 6→4, 7→5, 10→7, 11→8, 13→11, 16→16, 20→18, 21→19, 23→20, 25→23이다. 11·13·16번은 문장 또는 수식 표기가 달라 지면에서 확인한다. [2020 MAA 10 A 시험지](https://www.isinj.com/mt-amc10/2020-AMC-10-A-Problems.pdf) · [2020 AMC 12 A 시험지와 해설](https://live.poshenloh.com/past-contests/amc12/2020A/solutions)

## 2026-12-04 2021년 봄 AMC 10 A·12 A 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2월 4일 시행 봄 A형 두 시험지의 각 25문항에 한국어·영어·싱가포르 간체 중국어 단계 풀이를 등록했다. 두 원본 시험지와 두 MAA 공식 해설의 문항 및 정답을 대조했다. 공통 11문항을 해당 회차의 번호로 연결했고, 같은 원뿔 그림은 10 A 12번과 12 A 10번의 원본 지면에서 확인했다. [MAA 봄 10 A 공식 해설](https://www.isinj.com/mt-amc10/2021-AMC-10A-Solutions%28spring%29.pdf) · [MAA 봄 12 A 공식 해설](https://www.stemivy.com/2021-AMC%2012A%20Solutions.pdf)

판서는 10 A에 9개, 12 A에 11개다. 원뿔의 수면 상승, 사다리꼴의 닮음, 개구리의 격자 이동은 공통 판서다. 12 A 24번은 원본과 같은 방향으로 두 원을 그리고, 공통현에 내린 수선과 중심 간 거리를 단계별로 표시한다. 390px·1360px에서 모든 판서의 언어 전환과 단계 이동을 확인했다. 세 언어의 A4 해설은 회차별 13쪽으로 출력했다. 영어와 중국어 표지·쪽 아래의 계절 표시를 현지화하고, 근호·지수가 들어간 분수의 분자와 분모가 온전히 쌓이도록 수정했다. 정답 대조, 분수, 인쇄, 판서, 질문 도우미를 포함한 회귀 검사 141건 통과.

최근 8개 시행 연도의 단계 해설 등록 범위는 AMC 8 200/200, AMC 10 225/450, AMC 12 225/450, AIME I·II 240/240이다. 다음은 2021년 봄 10 B·12 B(자료 코드 B)다. `/tmp/gfield-2021-spring-b/`에 두 시험지, LIVE 풀이 페이지, AMC 10 B 25문항의 세 언어 초안 `draft-10.cjs`를 저장했다. 공통 후보는 10 B → 12 B로 1→1, 4→2, 6→4, 9→5, 10→6, 12→7, 14→8, 19→12, 20→15, 24→22, 25→25다. 20→15의 열한 선분 그림과 25번의 표기 차이를 두 지면에서 확인한다. MAA 봄 10 B 공식 해설은 공개 표지를 확인했고 본문 공개 범위를 더 찾는다. 12 B는 원본과 LIVE 해설을 확보했다. [봄 10 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2021B-exam.pdf) · [봄 12 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2021B-exam.pdf)

## 2026-12-04 2021년 가을 AMC 10 B·12 B 해설과 그림 판서

Mac 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 가을 B형(자료 코드 D) 두 시험지의 각 25문항에 한국어·영어·싱가포르 간체 중국어 해설을 등록했다. 12 B의 공통 10문항은 두 시험지의 지면과 대조하여 해당 번호로 연결했다. MAA 공식 B형 해설 본문은 공개 열람이 확인되지 않아, 시험지와 공개 정답표, LIVE 해설을 대조하고 직접 풀이를 작성했다. [MAA 가을 10 B 시험지](https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf) · [가을 B형 공개 정답표](https://areteem.org/blog/2021-22-amc-10b-amc-12b-answer-key-released/) · [가을 10 B 검수 참조](https://live.poshenloh.com/past-contests/amc10/2021D/solutions) · [가을 12 B 검수 참조](https://live.poshenloh.com/past-contests/amc12/2021D/solutions)

그림 판서는 10 B 8개, 12 B 10개다. 10 B 25번은 직사각형 R이 만드는 두 배치를, 12 B 24번은 각의 이등분선과 두 원의 할선을 단계별로 그린다. 10 B 18번과 12 B 15번은 세 정사각형이 만드는 바깥 경계를 12조각으로 나누고, 12 B 22번은 접점과 두 원의 중심을 같은 좌표평면에 표시한다. 390px와 1360px에서 세 언어 전환과 판서 단계 이동을 확인했다. 회차·문항 링크, A4 편집형 해설, 정답 숨김 및 독립 검산을 포함한 회귀 검사 134건을 통과했다.

최근 8개 시행 연도의 단계 해설 등록 범위는 AMC 8 200/200, AMC 10 200/450, AMC 12 200/450, AIME I·II 240/240이다. 다음 회차는 2021년 봄 10 A·12 A(자료 코드 A)다. `/tmp/gfield-2021-spring-a/`에 두 원본 시험지와 2월 4일자 MAA 공식 해설 본문을 확보하고, 이미지로 된 공식 해설 본문은 Apple Vision으로 읽었다. AMC 10 A 25문항과 AMC 12 A의 별도 14문항을 세 언어로 작성하고, 공통 11문항을 연결해 검수용 JSON 두 개를 같은 폴더에 만들었다. 두 공개 정답표와 공식 해설의 모든 문항 답을 대조했다. 공통 문항은 10 A → 12 A 기준 3→3, 7→4, 8→5, 9→7, 10→9, 12→10, 14→12, 16→16, 17→17, 18→18, 23→23이다. 다음에는 공통 원뿔 그림을 지면에서 재확인하고 판서·인쇄를 연결한다. 12 A 24번은 반지름 7과 3, 중심 간 거리 5의 두 원을 그리고, 거리 8은 접점이 지름 선분 밖으로 나가므로 제외한다. [봄 10 A MAA 해설](https://www.isinj.com/mt-amc10/2021-AMC-10A-Solutions%28spring%29.pdf) · [봄 12 A MAA 해설](https://www.stemivy.com/2021-AMC%2012A%20Solutions.pdf)

## 2026-12-04 2021년 가을 AMC 10 A·12 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 가을 A형(자료 코드 C) 두 시험지 각각 25문항의 한국어·영어·싱가포르 간체 중국어 해설을 등록했다. 10 A는 MAA 공식 해설 14쪽과 시험지·정답표를 대조했다. 12 A는 공통 12문항을 해당 번호에 연결했고 별도 13문항은 시험지, 공개 정답표, LIVE 공개 해설로 검수했다. MAA 공식 12 A 해설 본문은 확보하지 못했다. 10 A 7번과 12 A 6번은 반평면 조건과 두 원본 그림의 점을 지면에서 확인했다. [MAA 가을 10 A 공식 해설](https://amc10prep.com/wp-content/uploads/2025/05/2021-AMC-10A-Solutionsfall.pdf) · [가을 12 A 검수 참조](https://live.poshenloh.com/past-contests/amc12/2021C/solutions)

그림 판서는 10 A 7개, 12 A 10개이며 두 회차가 공유하는 12 A 6·17·23번은 각 시험지에 맞는 번호로 열리게 했다. 10 A 22번은 구 중심의 평면과 원뿔 단면을, 25번은 합성방정식의 세 교점을 단계별로 표시한다. 12 A 14번은 오목한 육각형을, 21번은 원본 방향대로 대각선 위아래 넓이를, 25번은 나머지의 순환을 보여 준다. 390px·1360px에서 17개 판서의 단계 및 세 언어 전환을 확인했다. A4 해설, 번호 링크, 정답 숨김, 질문 도우미에서 실제 회차명과 언어별 봄·가을 표시, 개념 연습을 포함한 회귀 검사 129건 통과.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 175/450, AMC 12 175/450, AIME I·II 240/240이다. 다음 2021년 가을 B형(자료 코드 D)의 두 시험지와 AMC 10 B MAA 원본 판본을 `/tmp/gfield-2021-d/`에 확보했다. 10 B 25문항 세 언어 초안은 `draft-10.cjs`에 있다. 마지막 25번은 큰 정사각형의 좌표를 두어 가능한 직사각형 두 가지를 독립적으로 계산했다. 10 B → 12 B 공통 후보 1→1, 2→2, 4→3, 5→4, 7→5, 8→6, 14→11, 18→15, 21→19, 24→20. 7번의 문장 차이와 2·18번 그림을 지면 대조한 뒤 연결한다. [가을 10 B 원본 판본](https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf) · [가을 12 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2021D-exam.pdf)

## 2026-12-04 2022 AMC 10 B·12 B 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2022 AMC 10 B와 12 B 각 25문항의 한국어·영어·싱가포르 간체 중국어 단계별 풀이를 등록했다. 12 B는 공통 13문항의 회차별 문항 번호를 연결하고 별도 12문항을 작성했다. 공통 2번의 축척 안내, 6번의 수식 줄바꿈, 13번의 원본 그림 방향을 확인했다. 10 B 16번과 12 B 13번은 두 시험지 및 MAA 판본과 같은 방향의 정사각형을 그렸다. MAA 해설 본문은 두 B형 모두 확보하지 못해 시험지, 공개 정답표와 LIVE 풀이에 대조했다. [MAA 10 B 시험지](https://amc10prep.com/wp-content/uploads/2025/05/2022-AMC-10B-Problems.pdf) · [AMC 10 B 검수 참조](https://live.poshenloh.com/past-contests/amc10/2022B/solutions) · [AMC 12 B 검수 참조](https://live.poshenloh.com/past-contests/amc12/2022B/solutions)

10 B 판서 8개와 12 B 판서 13개를 연결했다. 12 B의 2·13·18·21·22번은 공통 문항의 판서를 사용했다. 10 B 18번과 19번은 가능한 계수행렬과 격자 배치를 512개씩 전수 계산했고, 12 B 17번은 65,536개 이진 배열을 확인했다. 12 B 25번은 원본 그림에서 외곽 정사각형의 네 모서리를 빼는 풀이를 표시하고 좌표로 넓이를 독립 검산했다. 세 언어 A4 해설, 문항 링크, 단계 이동과 정답 숨김을 포함한 회귀 검사 123건을 통과하고 판서 조정 뒤 해당 회차 검사 4건을 다시 통과했다. 390px와 1360px 화면에서 모든 판서의 세 언어 전환과 마지막 단계를 확인했다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 150/450, AMC 12 150/450, AIME I·II 240/240이다. 다음은 2021년 가을 A형(자료 코드 C)이다. `/tmp/gfield-2021-c/`에 두 시험지, 14쪽짜리 MAA 공식 10 A 가을 해설, AMC 10 A 1–16번 세 언어 초안 `draft-10.cjs`를 두었다. 공통 문항 후보는 10 A → 12 A 기준 1→1, 2→2, 4→3, 5→4, 6→5, 7→6, 10→7, 12→10, 20→17, 21→18, 23→20, 25→23이다. 1·7·21번의 표기 차이는 연결 전에 원본 지면에서 확인한다. [MAA 가을 10 A 공식 해설](https://amc10prep.com/wp-content/uploads/2025/05/2021-AMC-10A-Solutionsfall.pdf) · [2021 가을 12 A 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2021C-exam.pdf)

## 2026-12-04 2023 AMC 12 B 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2023 AMC 12 B 25문항의 한국어·영어·싱가포르 간체 중국어 단계별 풀이를 등록했다. AMC 10 B와 공통인 11문항은 12 B 시험지의 번호로 연결했다. 나머지 14문항은 시험지와 공개 풀이 및 정답을 대조했다. MAA 공식 해설 본문은 이번 검수에서 확인하지 못했다. 10번은 두 원의 방정식을 빼서 교점을 잇는 직선의 기울기 2/5를 구한다. 20번은 두 번째 도약의 착지 원에서 허용되는 두 방향의 원호를 표시한다. 21번은 전개도에서 직선이 안쪽 빈 공간을 지나는 이유를 보이고, 접선과 안쪽 원호를 이어 최단 거리를 구한다. 공통 문항 5·6·9·13·19·25번에는 검수된 10 B 판서를 연결했다. [허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2023B-exam.pdf) · [검수 참조](https://live.poshenloh.com/past-contests/amc12/2023B/solutions)

2023 AMC 10 B·12 B의 세 언어 해설, A4 인쇄용 해설, 회차·문항 번호, 판서 단계 전후 이동 및 정답 숨김을 포함한 회귀 검사 113건을 통과했다. AMC 12 B 판서 9개와 AMC 10 B 판서 10개는 390px·1360px에서 세 언어 전환과 마지막 단계까지 확인했다. 로컬 미리보기 상태다. 최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 125/450, AMC 12 125/450, AIME I·II 240/240이다.

다음 2022 AMC 10 B·12 B 시험지를 `/tmp/gfield-2022-b/`에 확보했고 AMC 10 B 1–10번 세 언어 초안을 `draft-10.cjs`에 작성했다. 두 시험지의 공통 문항 후보는 10 B → 12 B 기준 1→1, 2→2, 6→3, 7→4, 8→6, 10→7, 16→13, 17→15, 19→18, 21→20, 22→21, 23→22, 25→23이다. 2번은 축척 안내와 그림 경로, 8번은 수식 줄바꿈의 차이가 있으며 지면 대조를 마친 뒤 연결한다. [2022 AMC 10 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2022B-exam.pdf) · [2022 AMC 12 B 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2022B-exam.pdf)

## 2026-12-04 2023 AMC 10 B 해설과 그림 판서

2023 AMC 10 B 25문항의 한국어·영어·싱가포르 간체 중국어 단계별 풀이를 등록했다. MAA 판본으로 시험지의 번호와 보기를 확인했다. 확보한 MAA 공식 해설 공개 열람 범위가 표지였으므로 독립 풀이를 작성하고 공개 정답표와 LIVE 풀이에 대조했다. 회전한 정사각형, 도미노 배치, 다항식의 부호, 절댓값 영역, 직육면체 공간대각선, 개구리의 착지 범위, 구면 반원, 홀수 상자, 이동한 직사각형의 경계, 정오각형 접기에 판서를 연결했다. 25번은 꼭짓점과 중심을 잇는 선분의 수직이등분선을 접는 선으로 표시한다. [MAA 원본 시험지](https://www.thethinkacademy.com/blog/wp-content/uploads/2025/10/2023AMC10B-1.pdf) · [MAA 해설 표지](https://id.scribd.com/document/832483380/AMC-10B-solution) · [검수 참조](https://live.poshenloh.com/past-contests/amc10/2023B/solutions)

## 2026-12-04 2023 AMC 12 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2023 AMC 12 A 25문항을 한국어·영어·싱가포르 간체 중국어 단계별 풀이로 등록했다. AMC 10 A와 동일한 11문항은 12 A의 회차와 번호에 연결했다. 별도 14문항은 시험지와 정답표를 대조하고 직접 풀이를 작성했다. 공식 해설 공개 열람 범위는 표지까지였으며 별도 문항 검수에는 LIVE 공개 풀이를 참고했다. 11번은 두 번째 기울기 1/3, 15번은 arccos(5/6), 16번은 √m을 n으로 나눈 형태, 19번은 로그의 밑 7x·289x·2023x를 시험지 지면으로 확인했다. [허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2023A-exam.pdf) · [공개 정답표](https://areteem.org/blog/2023-amc-10a-amc-12a-answer-key-released/) · [검수 참조](https://live.poshenloh.com/past-contests/amc12/2023A/solutions)

11번 기울기와 끼인각, 14번 단위원, 15번 꺾인 길의 수평 이동거리, 16번 복소평면의 최대 높이, 17번 개구리의 정지점, 20번 삼각 배열, 24번 중첩 부분집합과 25번 복소수 거듭제곱에 새 판서를 작성했다. 같은 문항인 9·18·21번은 검수된 AMC 10 A 그림을 재사용했다. 390px와 1360px에서 판서 11개의 단계 이동과 세 언어 전환을 확인했다. 회귀 검사 89건을 통과했다. 16번의 경계선 표시를 보정하고 해당 브라우저 검사와 전체 판서 화면 검사를 다시 통과했다. 세 언어 A4 해설 인쇄, 번호 링크, 이전 단계, 정답 숨김을 검사했다. 로컬 미리보기 상태다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 100/450, AMC 12 100/450, AIME I·II 240/240이다. 다음 2023 AMC 10 B의 시험지와 세 언어 1–6번 초안을 `/tmp/gfield-amc10-2023-b/`에 두었다. 두 B형의 공통 문항 후보는 10 B → 12 B 기준 1–4 → 1–4, 10→5, 12→6, 13→9, 17→13, 18→15, 21→19, 25→25다. 13·18·25번은 문제와 보기의 서식·표현 차이를 확인했고, 등록 전 시험지 지면으로 다시 확인한다. [2023 AMC 10 B 허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2023B-exam.pdf) · [2023 AMC 10 B MAA 해설 표지](https://id.scribd.com/document/832483380/AMC-10B-solution)

## 2026-12-04 2023 AMC 10 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2023 AMC 10 A의 25문항을 한국어·영어·싱가포르 간체 중국어 단계별 풀이로 등록했다. 시험지와 두 공개 정답표에서 회차·조건·정답을 대조했다. MAA 공식 해설 공개 색인에서는 완전제곱수 문항의 본문을 확인했고, 전체 공식 해설 본문 확인은 남아 있다. 24번은 시험지 그림에서 접한 변을 위쪽 테두리까지 연장해 두 방식으로 교점의 좌표를 구하는 방식을 사용했다. 25번은 정이십면체 거리별 꼭짓점 5·5·1개를 설명하고 황금비 좌표로 구성한 그래프의 모든 꼭짓점에서 최단 거리를 독립 검산했다. [허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2023A-exam.pdf) · [교차 정답표](https://areteem.org/blog/2023-amc-10a-amc-12a-answer-key-released/) · [MAA 해설 공개 색인](https://www.ptsd.k12.pa.us/Downloads/AMC%2010A%20Solutions3.pdf#page=2)

4번 사다리꼴 구성, 6번 정육면체의 꼭짓점·모서리·면, 11번 내접 정사각형, 13번 외접원 지름, 15번 겹친 원의 넓이, 20번 격자 색칠, 22번 접하는 네 원, 24번 정육각형 틀의 연장선, 25번 정이십면체의 거리 판서를 연결했다. 같은 2023년이라도 AMC 8 재생 자막이 AMC 10 판서에 섞이지 않도록 회차 조건을 바로잡았다. 두 화면 폭 390px·1360px, 세 언어, A4 해설지, 문항 링크와 정답 숨김을 검수했고 회귀 검사 83건을 통과했다. 로컬 미리보기 상태다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 100/450, AMC 12 75/450, AIME I·II 240/240이다. 다음 2023 AMC 12 A는 공통 11문항과 별도 14문항을 식별했다. 인쇄용 시험지는 `/tmp/gfield-amc12-2023-a/exam.pdf`, 6·10·11·12·14번의 세 언어 초안은 `/tmp/gfield-amc12-2023-a/draft.cjs`에 있다. 11번 두 번째 기울기는 텍스트가 `13`으로 붙어 추출되어 지면의 `1/3`과 대조했다. 15번의 정답 보기는 지면에 역코사인값 arccos(5/6)로 표시되어 있고 19번은 로그 밑의 지수를 원본 지면에서 확인한다. [2023 AMC 12 A 허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2023A-exam.pdf) · [2023 AMC 12 A MAA 해설 표지](https://www.ptsd.k12.pa.us/Downloads/2023%20AMC%2012A%20Solutions.pdf#page=1)

## 2026-12-04 2022 AMC 12 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2022 AMC 12 A 25문항을 한국어·영어·싱가포르 간체 중국어 단계 풀이로 등록했다. 2022 AMC 10 A와 조건·정답이 같은 11문항은 본 시험지 번호로 연결했고, 별도 14문항은 허가 시험지와 정답표, LIVE 풀이를 참고해 독립 풀이를 작성했다. 별도 문항에 대한 MAA 해설 본문은 이번 검수에서 확인하지 못했다. 22번은 최대 넓이에서 두 계수 `±2√5`가 가능하고 두 값 모두 가장 가까운 보기가 4.5임을 설명했다. 25번은 두 가지 접선 배치, 접점이 선분 내부에 놓이는 조건 및 최소 반지름 6에서 선분 14개를 각각 확인했다. [허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2022A-exam.pdf) · [정답표](https://live.poshenloh.com/past-contests/amc12/2022A/answers) · [검수 참조](https://live.poshenloh.com/past-contests/amc12/2022A/solutions)

3번 직사각형 배열, 5번 격자점 층, 10번 짝짓기, 12번 정사면체 속 삼각형, 13번 이동하는 원판, 22번 사다리꼴의 두 방향, 25번 두 접선과 인수쌍에 새 판서를 만들고, 20번은 AMC 10 A와 같은 그림을 연결했다. 판서 8개를 390px와 1360px에서 단계 이동과 세 언어 전환으로 확인했다. 회귀 검사 78건을 통과했고, 그림의 근삿값 기호와 접선 설명을 보정한 뒤 해당 수학·브라우저 검사를 다시 통과했다. 세 언어 A4 해설의 페이지 높이, 회차·문항 링크와 정답 숨김도 확인했다. 로컬 미리보기 적용이다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 75/450, AMC 12 75/450, AIME I·II 240/240이다. 다음 2023 AMC 10 A 시험지와 1–8번 세 언어 초안을 Mac 임시 폴더 `/tmp/gfield-amc10-2023-a/`에 두었다. LIVE 문제 텍스트와 답안이 같은 2023 AMC 10 A → 12 A의 문항 11개는 1→1, 2→2, 3→3, 5→4, 7→5, 9→7, 10→8, 11→9, 16→13, 22→18, 25→21이다. Think Academy 자료는 원 시험지에 자체 풀이가 덧그려진 판이며 MAA 공식 해설로 분류하지 않는다. 학교 보관 공식 해설 공개 색인에서 21번 풀이를 찾았고 전체 본문은 추가 확인이 필요하다. [2023 AMC 10 A 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc10-2023A-exam.pdf) · [학교 보관 MAA 해설 색인](https://www.ptsd.k12.pa.us/Downloads/AMC%2010A%20Solutions3.pdf#page=2)

## 2026-12-04 2024 AMC 12 B 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2024 AMC 12 B 25문항을 한국어·영어·싱가포르 간체 중국어 단계별 풀이로 등록했다. 2024 AMC 10 B와 조건·정답이 같은 11문항의 검수 풀이를 해당 시험지 번호에 연결하고, 별도 14문항은 문제와 정답표를 바탕으로 직접 풀어 검산했다. 8번의 분자·분모는 PDF 텍스트의 순서가 실제 지면과 다르게 추출되어 렌더링한 페이지에서 확인했다. 별도 문항의 MAA 공식 해설은 확인된 공개 열람 범위가 표지여서 허가 시험지와 LIVE 풀이를 대조했다. [허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2024B-exam.pdf) · [검수 참조](https://live.poshenloh.com/past-contests/amc12/2024B/solutions)

7번 직각삼각형과 9번 원환에는 같은 AMC 10 B 문항의 판서를 연결했다. 11번 여각의 짝, 12번 복소평면의 대각선, 19번 회전한 정삼각형의 중심각과 넓이, 20번 중선과 최대 넓이, 23번 정팔각뿔의 밑면과 높이, 25번 독립 사건의 경우의 수 표에는 새 판서를 넣었다. 390px와 1360px에서 판서 8개의 단계 진행, 정답 별도 열기 전 숨김, 언어 전환을 검수했다. 73개 회귀 검사 통과. 세 언어 해설지의 A4 페이지 잘림, 문항 번호, 정답 숨김과 이전 단계 복귀를 검사했다. 정수근, 정수 변의 둘레, 높이의 역수, 공 여섯 개의 배정을 독립 계산으로 대조했다. 로컬 미리보기 상태다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 75/450, AMC 12 50/450, AIME I·II 240/240이다. 다음 2022 AMC 12 A는 허가 시험지를 `/tmp/gfield-amc12-2022-a/exam.pdf`에 확보했다. 2022 AMC 10 A → 2022 AMC 12 A 공통 문항은 1→1, 3→2, 7→4, 8→6, 9→7, 12→9, 16→15, 18→18, 22→19, 23→20, 24→24다. 8→6은 두 시험지 모두 양의 정수 조건이 있어서 같은 문제이고, 24→24는 구두점과 연결어만 다르다. 두 차이는 인쇄용 PDF로 확인했다. 3·5·8·10·11번의 세 언어 초안은 `/tmp/gfield-amc12-2022-a/draft.cjs`에 있고 아직 등록하지 않았다. [2022 AMC 12 A 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2022A-exam.pdf) · [2022 AMC 10 A MAA 공식 해설](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf)

## 2026-12-04 2024 AMC 10 B 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2024 AMC 10 B 25문항을 공식 해설과 대조해 한국어·영어·싱가포르 간체 중국어의 지필드 단계별 풀이로 작성했다. 등록 정답 25개가 공식 정답표와 일치한다. 스캔은 Apple Vision으로 읽고, 원본 그림과 수식은 PDFKit으로 페이지 이미지를 렌더링해 다시 확인했다. 임시 자료는 `/tmp/gfield-amc10-2024-b/`에 있다. [MAA 공식 해설 PDF](https://www.thethinkacademy.com/blog/wp-content/uploads/2025/07/Think-Academy-2024-AMC-10B-Problem-and-Solution-erm2vd.pdf)

10번 평행사변형 넓이비, 11번 직각삼각형 넓이, 14번 표적판과 원환, 19번 기울기와 격자점, 21번 공통 접선과 두 접촉 위치, 25번 벽돌 재배치를 판서로 연결했다. 390px와 1360px에서 판서 6개의 단계 진행, 언어 전환, 초기 정답 숨김을 확인했다. 회귀 검사 67건 통과. 수 목록의 평균과 중앙값, 거듭제곱의 나머지, 신발 배치, 원의 접촉 위치, 피보나치 합과 벽돌의 세 변을 독립 계산으로 확인했다. 로컬 미리보기에서 확인할 수 있다.

최근 8개 시행 연도의 단계 해설 등록은 AMC 8 200/200, AMC 10 75/450, AMC 12 25/450, AIME I·II 240/240이다. 다음 2024 AMC 12 B와 이번 회차의 동일 문항 11개를 MAA 허가를 명시한 시험지의 문제 텍스트 및 정답 데이터로 대조했다. 10 B → 12 B 번호는 1–5 → 1–5, 11 → 7, 14 → 9, 15 → 10, 18 → 14, 22 → 16, 23 → 18이다. 12 B 인쇄용 시험지는 `/tmp/gfield-amc12-2024-b/exam.pdf`에 있고, 공식 해설 온라인 열람에서 확인되는 범위는 표지다. [AMC 12 B 허가 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc12-2024B-exam.pdf) · [MAA 공식 해설 표지](https://www.scribd.com/document/935427547/2024-AMC12B-Solutions)

## 2026-12-04 2024 AMC 10 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2024 AMC 10 A 전체 25문항에 한국어·영어·싱가포르 간체 중국어 해설을 등록했다. AMC 12 A와 조건이 같은 11문항은 풀이를 재사용하고 AMC 10 A 시험지의 문항 번호·원문 경로에 연결했다. 나머지 14문항은 배포 시험지와 전문 풀이를 대조해 지필드 풀이를 작성했다. 확인 가능한 MAA 공식 해설은 표지 범위였고 AMC 10 A 개별 문항은 독립 풀이와 참고 해설을 대조했다. 예를 들어 22번의 밑변은 연꼴 대각선 세 개라 가정하지 않고, 원문 그림에서 두 부분의 수평 길이를 확인해 각각 3임을 보였다. [MAA 배포 시험지](https://crsouth.crsd.org/uploaded/AMC_10A_2024.pdf) · [LIVE 검수 참조](https://live.poshenloh.com/past-contests/amc10/2024A/solutions)

12번 점수 변화·14번 접선과 부채꼴·16번 닮은 직사각형·22번 연꼴의 밑변과 높이·24번 정육면체 경로를 새 판서로 작성했다. 같은 문제인 21번 등차 배열과 25번 격자 고리에는 AMC 12 A에서 검수한 판서를 재사용했다. 390px와 1360px에서 판서 7개의 단계 이동·세 언어 전환·정답 따로 열기 조건을 확인했다. 회귀 검사 63건이 통과했고 특히 25번의 자기 회차 이동과 24번 전환을 검증했다. 평균, 정수쌍, 좌표변환, 접선, 닮음비, 경기 확률, 608개 선택 및 정육면체 168경로를 별도 계산으로 확인했다.

현재 등록 상태는 AMC 8 200/200, AMC 10 50/450, AMC 12 25/450, AIME I·II 240/240이다. 다음 2024 AMC 10 B의 MAA 공식 해설 16쪽을 Mac 임시 폴더 `/tmp/gfield-amc10-2024-b/official.pdf`에 확보했다. 표지 외에는 스캔이므로 Apple Vision으로 읽어 `vision.txt`에 보관했다. 추출한 공식 정답 25개가 등록 정답표와 모두 일치한다. 1–6번은 세 언어 초안을 `draft.cjs`에 저장했고, 도형·수식의 정확한 형태는 원본 페이지로 확인한다. [2024 AMC 10 B MAA 공식 해설](https://www.thethinkacademy.com/blog/wp-content/uploads/2025/07/Think-Academy-2024-AMC-10B-Problem-and-Solution-erm2vd.pdf)

## 2026-12-04 2024 AMC 12 A 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2024 AMC 12 A 전체 25문항의 지필드 단계 해설을 한국어·영어·싱가포르 간체 중국어로 추가했다. 공식 해설 열람본의 일부 순서는 실제 배포 시험지와 달랐다. 배포 시험지의 5·6·7번은 평균·정수의 곱·벡터, 18·19번은 카드 회전·원에 내접한 사각형, 20·21·22번은 넓이 확률·수열 제곱합·격자 고리 순서다. 25개 문항을 조건과 정답으로 대조하고 배포 시험지 번호에 연결했다. [MAA 배포 시험지](https://crsouth.crsd.org/uploaded/AMC_12A_2024.pdf) · [MAA 공식 해설 본문 열람본](https://www.scribd.com/document/934832354/2024-AMC-12A-Solutions)

7번은 벡터의 합, 14번은 배열의 등차 관계, 18번은 카드의 회전과 공유 대각선, 20번은 단위 정사각형에서의 확률, 22번은 격자 고리의 두 세로선과 연결을 판서한다. 390px 및 1360px에서 다섯 판서와 세 언어 전환을 확인했다. 진법의 나머지·등비수열 최솟값·카드 회전·수열 제곱합·삼각함수·격자 고리 146개·유리함수 대칭 1292개를 독립 검산했다. 실제 시험지에서 문항별 해설, 세 언어, A4 인쇄, 22번 단계 전환을 검사했다. 회귀 검사 57건을 통과했다. 로컬 미리보기 적용이다.

등록 상태는 AMC 8 200/200, AMC 10 25/450, AMC 12 25/450, AIME I·II 240/240이다. 전체 그림 판서 집필은 남아 있다. 다음 회차인 2024 AMC 10 A에서 같은 날 AMC 12 A와 조건·보기·정답이 일치하는 문항 11개를 배포 시험지에서 확인했다. AMC 10 A→AMC 12 A 번호는 1→1, 2→2, 4→3, 5→4, 7→6, 15→9, 18→11, 19→12, 21→14, 23→17, 25→22다. 진법 문항의 2024 상한 표기는 두 PDF 추출본에서 다르게 보이지만 2024는 후보가 아니며 풀이에 그 근거를 적었다. 공유 문항의 문항별 링크와 번호는 AMC 10 A로 등록하고, 별도 문항 14개는 원본과 해법 자료를 대조해 작성한다. Mac 임시 초안 `/tmp/gfield-amc10-2024-a/draft.cjs`에는 공유 문항 연결표와 3·6·8·9·10번의 세 언어 풀이가 있다. 아직 등록하지 않았다. [2024 AMC 10 A 배포 시험지](https://crsouth.crsd.org/uploaded/AMC_10A_2024.pdf) · [MAA 편집위원회 해설지](https://www.ptsd.k12.pa.us/Downloads/2024_AMC10A_Solutions.pdf)

## 2026-12-04 AMC 8 최근 8회 해설 및 2022 AMC 10 A 해설

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 2018·2019 AMC 8 공식 해설과 등록 정답표를 대조해 각각 25문항을 한국어·영어·싱가포르 간체 중국어로 작성했다. 최근 8개 시행 연도의 AMC 8 자체 단계별 해설은 200/200문항이다. 2018년 4·15·20·22번과 2019년 2·4·6·21·24번은 공식 자료의 기하 근거를 단계별 판서로 연결했다. 세 언어, 시험지에서 문항 열기, 답안 따로 열기, A4 인쇄를 포함한 검사 48건이 통과했다. [2018 AMC 8 MAA 공식 해설](https://www.isinj.com/mt-amc8/2018-AMC8-Solutions.pdf) · [2019 AMC 8 MAA 공식 해설](https://amc8prep.com/wp-content/uploads/2025/05/2019-AMC8-Solutions.pdf)

2022 AMC 10 A 25문항을 같은 세 언어로 직접 작성했다. 공식 정답 25개, 쌍짓기·순환소수·회전과 대칭·숫자열·격자점 등은 별도 계산과 대조했다. 시험지·질문 도우미와 복습 창이 같은 연도·시험형을 사용한다. 5번은 직각이등변삼각형의 두 변과 빗변, 10번은 자르기 전후의 두 대각선, 23번은 두 밑변까지의 거리 제곱의 차를 단계별 판서로 보인다. 전체 검사 52건을 통과했고 세 판서의 세 언어 전환과 단계 이동을 390px·1360px에서 확인했다. 로컬 미리보기 적용이다. [2022 AMC 10 A MAA 공식 해설](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf)

등록 상태는 AMC 8 200/200, AMC 10 25/450, AMC 12 0/450, AIME I·II 240/240이다. 문항별 판서는 추가 제작 중이다. 다음 AMC 12 기준 자료로 [2024 AMC 12 A MAA 공식 해설](https://www.ptsd.k12.pa.us/Downloads/2024_AMC12A_Solutions.pdf)과 [본문 열람본](https://www.scribd.com/document/934832354/2024-AMC-12A-Solutions)을 식별했다. 지역 교육청의 직접 다운로드는 현재 Mac에서 응답이 끊기므로 본문 열람본의 편집위원회 표지와 해당 시험지 정답표를 대조한다.

## 2026-12-04 2020 AMC 8 해설과 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). [2020 AMC 8 MAA 공식 해설](https://www.isinj.com/mt-amc8/2020-amc8-solutions.pdf)의 스캔 본문은 Apple Vision으로 읽었다. PDFKit으로 도형과 수식이 든 원본 페이지를 띄워 확인했다. 원본 정답 25개와 등록 정답표를 대조하고 한국어·영어·싱가포르 간체 중국어 단계 해설을 자체 작성해 해설지와 복습 창에 등록했다. 반원 길이·격자 경로·케이크 조각·수 기계 역산·상 배분은 별도 계산으로 검산했다.

4·18·21·25번에는 육각형의 세 띠, 반원 속 직각삼각형, 체스판의 행별 경로 수, 사각형의 가로와 세로 분할을 그림 판서로 연결했다. 390px와 1360px에서 단계 전환과 화면 잘림을 확인했고 시험지에서 정확한 회차·문항으로 이동했다. 인쇄·복습·수학 검사 40건 통과. 표시 위치와 데스크톱 스크롤을 보정한 뒤 관련 19건을 다시 통과했다. 로컬 미리보기 상태다.

최근 8개 시행 연도 기준 AMC 8 자체 해설은 150/200문항이다. 남은 두 회차의 기준 자료는 [2019 AMC 8 공식 해설](https://amc8prep.com/wp-content/uploads/2025/05/2019-AMC8-Solutions.pdf)과 [2018 AMC 8 공식 해설](https://www.isinj.com/mt-amc8/2018-AMC8-Solutions.pdf)이다. 두 회차 공식 정답 25개씩을 등록 정답표와 대조했다. Mac 임시 검수 추출본은 `/tmp/gfield-amc2019.MyQnu5/official.txt`와 `/tmp/gfield-amc2018.oyA1CL/official.txt`에 있다. 수치와 그림은 회차 작성에 앞서 원본 페이지를 확인한다.

## 2026-12-04 2022 AMC 8 해설과 첫 그림 판서

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). [2022 AMC 8 MAA 공식 해설](https://www.isinj.com/mt-amc8/2022-AMC8-Solutions.pdf)을 PDF 스킬 기준으로 확인했다. PDFKit으로 본문을 읽고 필요한 그림은 페이지 이미지와 대조했다. 한국어·영어·싱가포르 간체 중국어 단계 풀이 25문항을 자체 작성했다. 공식 정답 25개와 등록 정답표가 일치하고, 조합·중앙값·귀환 확률을 독립 계산으로 확인했다.

1·4·19번에는 원본의 격자·대칭축·점그림을 벡터로 다시 그리고, 설명이 바뀔 때 해당 단계 표시만 추가하거나 옮기는 판서를 연결했다. 390px와 1360px 화면, 문제 목록과 정답 열기, 언어 전환을 검수했다. 인쇄·복습·수학 묶음 36건 통과 후 판서의 숫자 0과 좁은 화면의 한자 줄바꿈을 보정하고 해당 묶음 17건을 다시 통과했다. 배포 상태는 로컬 미리보기다.

최근 8개 시행 연도 기준 등록 상태는 AMC 8 125/200, AMC 10 0/450, AMC 12 0/450, AIME I·II 240/240이다. AMC 8 자체 해설 미등록은 2020·2019·2018년이며 전체 문항 그림 판서도 별도로 남아 있다. [2020 AMC 8 MAA 공식 해설](https://www.isinj.com/mt-amc8/2020-amc8-solutions.pdf)은 본문이 스캔 이미지다. Apple Vision으로 읽고 공식 정답 25개와 등록 정답표가 모두 일치함을 확인했다. Mac 임시 검수본 `/tmp/gfield-amc2020.zqWMty/vision.txt`의 식·그림은 원본에 대조해 2020 자체 풀이를 작성할 때 쓴다.

## 2026-12-04 레벨업 단계 동작과 2024 AMC 8 해설

Mac Codex 로컬 `codex/contest-entry-cards-20261203` (`f300c8afa`). 첨부 레벨업 제작 기술서를 기준으로 보딩 복습 창에서 ‘다음 단계’와 해당 단계의 설명을 함께 연다. 판서가 있으면 앞으로 갈 때 새 장면을 0.85초에 그리고, 이전 단계는 즉시 보여 준다. 동작 줄이기 설정은 완성 화면을 표시한다. ‘이어서 보기’는 마지막 풀이에서 멈추고 ‘정답 보기’로 정답 칸을 연다. 기존 한 단계 재생·시간 이동은 그림 아래에 둔다. 앞 단계의 설명은 누적된다. 그림에서 이전 표시가 유지되는 범위는 문항별 SVG에 달려 있다.

2024 AMC 8 25문항을 [MAA 편집위원회 공식 해설](https://981338.fs1.hubspotusercontent-na1.net/hubfs/981338/Blogs/AMC%208%20Problems%20and%20Solutions/AMC%208%20Solutions%202024.pdf)과 대조해 한국어·영어·싱가포르 간체 중국어로 직접 설명했다. 전체 정답표·문항 번호·원문 경로와 수록 요건을 검사했고, 경로 최솟값과 495개 좌석 배치를 포함한 경우의 수는 별도 코드로 확인했다. 기존 해설지에서 문항별 단계 화면으로 연결한다. 390px 브라우저에서 2024년 25번 연결과 초기 정답 숨김을 확인했다. 2024년에는 단계 설명이 있으며 문항별 판서는 남아 있다.

최근 8개 시행 연도를 보딩 등록 목록으로 세었다. 단계 해설은 AMC 8 100/200문항, AMC 10 0/450문항, AMC 12 0/450문항, AIME I·II 240/240문항이다. AMC 8 해설 미등록은 2022·2020·2019·2018년이다. [2022 AMC 8 MAA 해설 PDF](https://www.profved.com/wp-content/uploads/AMC8/2022-AMC8-Solutions.pdf)를 다음 원문 기준으로 확보했다. 이 수치는 해설 자료 등록 범위이며 그림 판서 완성 수치와 다르다. 범위를 넓힐 때 AMC 10·12의 기존 원문/참고 해설은 지필드 자체 풀이로 세지 않는다.

## 2026-12-03 그림 판서와 단계 풀이 동시 표시

Mac Codex, `codex/contest-entry-cards-20261203`의 `f300c8afa` 로컬 작업본. 지필드 LEVEL UP 화면의 단계 진행을 참고해 보딩 문항 복습에서 ‘다음 단계’를 누르는 즉시 해당 단계의 그림 표시와 풀이를 함께 보여 준다. 설명은 현재 단계까지 차례로 남고 이전 단계로 되돌리면 이후 설명과 정답이 가려진다. 손글씨 재생은 판서 아래에서 따로 시작할 수 있다.

2023 AMC 8 12번에서는 바깥 원과 오른쪽 작은 원의 반지름 표시를 뒤 단계에서도 같은 그림 위에 남겼다. 공통 동작에는 UI/UX Pro Max와 지필드 디자인 스킬을 적용했다. 브라우저·수학 검사 16건 통과. 1360px과 휴대폰 세로 화면 375/390px에서 2단계 그림과 설명을 한 화면에서 확인했다. 844×390 가로 화면은 스크롤로 이어 읽을 수 있다. 로컬 미리보기 상태다.

## 2026-12-03 판서 제작 도구 확인

Mac Codex에서 지필드 스킬 감별 기준으로 확인했다. Hermes의 `creative/manim-video` 1.0.0 스킬은 있으며, 현재 Python 환경에서는 Manim 패키지를 찾지 못했다. [Manim의 Write](https://docs.manim.community/en/stable/reference/manim.animation.creation.Write.html)는 수식이 써지는 해설 영상을 만드는 후보로 둔다. 실제 필순이 필요한 장면에는 획 경로를 별도로 정의한다.

[Motion Canvas](https://github.com/motion-canvas/motion-canvas)는 단계 재생과 이동, 동적 자막이 필요한 웹 판서 후보로 둔다. 확인한 로컬 스킬 경로에 전용 스킬은 없었고, 현재 보딩 작업본에서 패키지는 로드되지 않는다. 도구와 스킬 설치, 샘플 렌더링 및 현재 판서와의 속도 비교는 이번 확인 범위에 포함되지 않았다.

## 2026-12-03 손글씨 수식과 재생 시간

판서의 단계당 기본 재생 시간을 12초에서 5.5초로 줄였다. 2023 AMC 8 12번은 3.2·4.2·5.2초로 나눴다. ‘끝으로’는 해당 단계의 완성 화면으로 이동하며 자동 재생을 멈춘다. 이어 보기와 언어 전환은 재생 위치를 유지한다.

12번의 숫자, 연산 기호, 분수는 `motion-handwriting.js`의 실제 펜 획을 좌표로 그린다. 원 그림과 조건은 같은 판서 화면에 둔다. 풀이 설명에서는 공용 분수 정렬 규칙을 사용한다. 적용 범위는 Mac 로컬 미리보기다.

## 2026-12-03 본문 속 분수 세로 정렬

분수의 분자·분모 행 높이를 같게 두고 공용 CSS에서 분수선을 일반 글자 및 수식 기호의 가운데 높이에 맞췄다. 경시 시험 복습, 경시 연습과 증명 교재의 별도 하향 정렬도 해제했다. 2023 AMC 8 12번 안내의 분수선 높이를 390px와 1360px에서 각 언어별로 검사한다.

## 2026-12-03 문항 언어 버튼과 문제 위 판서

문항 풀이 창의 드롭다운을 한국어·English·简体中文 버튼으로 바꿨다. 선택 상태와 키보드 초점을 표시하고, 언어를 바꿔도 문항·단계·재생 위치가 유지된다. 화면과 터치 검수에는 ui-ux-pro-max와 지필드 디자인 규칙을 적용했다.

2023 AMC 8 25문항의 한국어·싱가포르 간체 중국어 문제와 보기를 문항 풀이 창에 추가했다. 필요한 그림은 확인한 영어 시험지에서 해당 부분만 읽으며, PDF 해시가 다르면 영어 원문 링크를 유지한다. 풀이 중에는 같은 문제의 조건을 위에 두고 단계별로 밑줄을 긋는다. 12번은 원 그림을 남겨 두고 반지름과 넓이를 그 위에 단계별로 표시한다. 적용 범위는 로컬 문항 복습 창이다. 영어 원본 시험지와 편집형 시험지의 언어 등록은 별도로 관리한다.

## 2026-12-03 2023 AMC 8 공식 풀이 대조

2023 AMC 8 전 25문항을 [MAA 공식 해설](https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf)과 대조했다. 아래 쪽수는 PDF 뷰어 기준이다. 여러 공식 풀이가 있는 경우 표에 적은 방법을 기준으로 했다. 한국어·영어·싱가포르 간체 중국어 해설은 지필드 문장과 자체 그림으로 설명한다.

| 번호 | PDF 쪽 | 지필드 해설의 근거 |
| --- | --- | --- |
| 1 | 2 | 곱셈을 먼저 한 뒤 두 괄호의 값을 뺀다. |
| 2 | 2 | 접힌 두 변이 만나는 모서리를 자르고, 두 번 펼쳐 가운데의 정사각형 구멍을 확인한다. |
| 3 | 3 | 체감 온도 식에 기온과 풍속을 대입하고 가까운 값을 고른다. |
| 4 | 3–4 | 나선을 채워 네 수를 찾은 뒤 소수인지 판별한다. |
| 5 | 5 | 표본의 송어 비율을 전체에 적용한다. |
| 6 | 5 | 0을 지수에 놓고 남은 거듭제곱 세 경우를 비교한다. |
| 7 | 6–7 | 두 직선의 방정식을 구하고 왼쪽 변에서의 높이와 기울기를 확인한다. |
| 8 | 7 | 매 라운드의 승자 두 명 중 기록에 없는 승자를 찾는다. |
| 9 | 7–8 | 높이 4, 7의 가로선을 그어 세 시간 구간을 읽는다. |
| 10 | 9 | 12등분한 파이에서 매번 먹은 조각을 빼고 남은 비율을 읽는다. |
| 11 | 9 | 195일을 200일로, 약 4,800시간을 5,000시간으로 어림하고 약 3억 마일을 나눈다. |
| 12 | 9–10 | 전체 원, 오른쪽 작은 원 세 개, 왼쪽 원에서 흰 원을 뺀 부분의 넓이를 차례로 계산한다. |
| 13 | 10 | 첫 정비소와 셋째 급수소의 위치를 통분해 두 지점의 간격이 전체의 얼마인지 구한다. |
| 14 | 12 | 전체에서 남길 금액을 구하고, 최소 몇 장을 빼야 하는지 확인한다. |
| 15 | 12 | 남은 거리와 시간을 각각 마일과 시간으로 바꿔 나눈다. |
| 16 | 13 | 셋째 열을 복사해 21열을 만든 뒤 추가한 열의 글자 수를 뺀다. |
| 17 | 15–16 | 전개도를 접으며 세 쌍의 모서리가 맞닿는 것을 확인한다. |
| 18 | 16 | 2023을 넘는 5의 배수를 살펴보며 3칸씩 되돌아올 수 있는 첫 위치를 찾는다. |
| 19 | 17 | 안쪽 삼각형의 넓이를 1로 두고 두 삼각형 사이의 넓이를 셋으로 나눈다. |
| 20 | 19 | 범위, 중앙값, 최빈값에서 두 수의 상한을 구하고 그 상한들이 함께 가능한지 확인한다. |
| 21 | 19 | 홀수 세 장으로 합이 15가 되는 두 묶음을 찾고 남은 짝수를 배정한다. |
| 22 | 20 | 여섯째 항을 거듭제곱의 곱으로 나타내고 두 소인수의 지수를 비교한다. |
| 23 | 20–21 | 마름모 중심별로 네 타일의 방향을 고정하고 자유롭게 놓을 수 있는 다섯 타일을 센다. |
| 24 | 22 | 두 색칠한 부분이 전체에서 차지하는 비율을 같게 놓고 높이를 구한다. |
| 25 | 23 | 양 끝 수의 범위에서 14개 간격의 합을 구하고 첫 수와 열넷째 수를 결정한다. |

Mac 로컬에서 수학·애니메이션·브라우저·인쇄 검사 30건을 통과했다. 수정한 장면을 390px 폭에서 세 언어로 확인했다.

## 2026-12-03 2023 AMC 8 기출 풀이 애니메이션

Mac 보딩 작업본에서 기존 문항 복습 창에 25문항, 71단계의 움직이는 풀이를 연결했다. 그림 아래에는 학생이 지금 관찰할 변화와 그 이유를 한국어·영어·싱가포르 간체 중국어로 표시한다. 7번은 직선의 기울기를 계단으로 따라간 뒤 직사각형의 왼쪽 위 꼭짓점과 아랫변의 높이를 비교한다. 17번은 정팔면체 전개도를 접어 실제로 맞닿는 두 변을 보여 준다.

- 7번을 [MAA 공식 해설의 방정식 풀이](https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf#page=7)에 맞춰 수정했다. 각 직선의 기울기와 y절편을 구해 방정식을 쓴다. 이어 x = 15를 대입하고 기울기의 부호로 직사각형의 나머지 범위를 확인한다. 한·영·싱가포르 간체 중국어 해설지와 애니메이션에 같은 풀이를 반영했다. 수업 설계는 instructional-design 스킬의 단계별 제시 기준을 적용했다.
- 학습 화면은 `prototypes/study-desk.html?program=amc8&year=2023&board=review&number=7&locale=ko&explain=1`에서 확인한다. 문항별 해설지에서도 선택한 언어로 같은 번호의 애니메이션을 연다. 인쇄용 해설지에는 재생 링크가 없다.
- 애니메이션은 학생이 풀이를 열 때 시작하며 다음 단계로 자동 이동하지 않는다. 재생·일시정지·단계 다시 보기·재생 위치 조절이 가능하다. 동작 줄이기 설정에서는 정지 화면을 먼저 표시한다. 언어를 바꿔도 현재 단계와 재생 위치가 유지된다. 응시 중인 회차는 해설과 애니메이션이 잠긴다. 외부 API는 호출하지 않는다.
- Mac Codex 작업. 그림은 `prototypes/motion-2023-*.js`, 재생은 `study-process-player.js`, 연결은 `study-board.js`에 있다. 전 단계의 실제 도형 변화와 안내 문구는 `tests/study-process-2023.test.cjs`, 문항·언어 이동과 응시 중 잠금은 `tests/study-desk-browser.test.cjs`, 해설지에서의 진입과 인쇄는 `tests/paper-editions-browser.test.cjs`로 다시 확인할 수 있다.
- 이번 적용은 2023 AMC 8 기출에 한정한다. 다른 회차와 유사문제의 풀이 형식은 기존 상태다. 로컬 미리보기에서 확인했으며 커밋·원격 배포는 하지 않았다.

## 2026-12-03 선택한 시험에서 문항 복습하기

Mac 보딩 작업본의 `prototypes/study-desk.html`은 Algebra 2에서 확인한 시험 안내, 시험지·답안, 진단 결과, 학습 로드맵 구성을 사용한다. [황소 레벨업 공개 화면](https://hs.gfieldacademy.net/levelup-public/#u2-c3-01)의 문항 선택과 판서 방식을 참고했다. 선택한 회차의 제목 아래에 해당 문항 번호만 표시한다. 번호 뒤에 내 오답노트와 선택 문항의 유사문제 풀기가 온다. 준비된 자료만 활성화하며 사용자가 적은 메모는 그대로 저장한다. 오답노트와 유사문제의 완료 표시는 브라우저에 회차별로 저장하며 공식 점수와 분리한다. 모바일에서는 문항 목록을 접고, 판서와 이전·다음 단계를 함께 본다.

- 대표 경로는 `prototypes/study-desk.html?program=amc8&year=2023&board=review&number=7&locale=ko&explain=1`이다. `locale=en`, `locale=zh-Hans`도 같은 문항을 연다. 원문이 필요한 경우 승인된 영어 PDF에서 해당 번호의 영역만 표시한다. 문항 경계를 확인하지 못하면 그 번호의 원문 링크를 제공한다.
- **2023 AMC 8 기출 25문항**의 자체 풀이를 한국어, 영어, 싱가포르 간체 중국어로 완성했다. `competition/paper-solutions/amc8-2023.json`은 기존 시험지의 문항별 해설과 시안의 단계별 설명이 함께 읽는다. 전체 25개 정답과 원문 링크를 확인했다. 7번은 직선 두 개와 직사각형의 교점을 단계에 따라 표시한다. 다른 24문항은 원문 옆에서 해설을 한 단계씩 읽는다. 그림 판서가 있는 다른 예는 2026 AMC 8 6·22번, 2026 AIME II 1번이다. 승인된 영어 원본 시험지를 한·중 번역 시험지로 등록한 것은 아니다.
- 같은 회차의 25개 유사문제·힌트·풀이도 세 언어로 작성했다. 예전의 자동 개념 연결은 7번의 실제 도형 문제에 두 자리 수 연습을 연결했었다. 새 시안은 사람이 원문과 대조한 문항별 자료만 유사문제로 사용한다. 새 문항은 `competition/amc8-2023-review-practice.js`에 있으며 기존 시험지의 질문 도우미에서도 같은 문제를 사용한다. `GFIELDStudyPaperIndex.practice`는 검수한 짝이 없으면 null을 반환한다. 이전의 일반 개념 연습은 기존 시험 도구에 남아 있다.
- 적용한 스킬은 frontend-design, ui-ux-pro-max와 그 스킬이 지정한 지필드 공용 디자인 규칙이다. 별도 스킬 설치나 실행 중 AI 호출은 없다. 시안은 운영 메뉴나 배포를 변경하지 않는다. 실제 응시 중인 회차의 복습 창은 해당 탭의 타이머 기록을 확인해 막는다.
- Mac Chrome에서 2023 AMC 8 기출 해설 25개 × 3개 언어, 유사문제의 답 입력·채점 25개 × 3개 언어를 확인했다. 세 언어 전환 후 원래 문항과 풀이 단계가 유지되는지, 오답노트 저장·복원, 다른 해의 동번호 격리, 390px 판서, 실제 영어 원문 표시와 원격 파일을 불러오지 못한 경우를 확인했다. 현재 작업은 로컬에 있으며 커밋·배포하지 않았다.

## 2026-12-03 경시 질문 도우미 확대

현행 최근 8개년 목록을 기준으로 AMC 8 8종, AMC 10 18종, AMC 12 18종, AIME 16종의 시험지 60종·1,340문항을 오답 진단에서 문항별 질문 도우미로 연결했다. 시험 상태, 회차, 시험형과 문항 번호를 함께 확인한다. AIME 2019–2026 I·II의 기존 지필드 풀이 240개를 정답표와 대조해 세 언어의 단계별 풀이로 연결했다. AMC 8 2025·2026은 기존 자체 해설과 문항별 유사문제 50개를 유지한다.

다른 AMC 8 회차 및 AMC 10·12 회차는 첫 접근과 검산 안내, 기출문제·해설 링크를 제공한다. 나머지 문항의 개념 연습은 각 기출의 분류와 공통 태그가 확인된 지필드 문항 69개를 사용한다. 한 연습문제가 여러 기출에 연결될 수 있다. 이 범위의 지필드 자체 기출 해설은 별도 집필이 남아 있다. 한국어·영어·싱가포르 중국어의 연습과 정수·분수·소수 채점은 브라우저에서 처리한다. 외부 AI API를 사용하지 않으며 운영 사이트 반영은 보류 상태다.

## 2026-12-03 채점 결과에서 질문하고 다시 풀기

보딩 경시의 학습 흐름은 실제 기출 채점 → 영역별 결과와 오답·미응답 확인 → 해당 문항에서 질문 → 같은 개념의 새 문제를 독립적으로 풀기다. Algebra 2 로컬 사이트의 영역별 진단·선수 학습 안내와 [황소 공개 레벨업](https://hs.gfieldacademy.net/levelup-public/#u2-c3-01)의 문항 목록·단계별 설명을 확인했다. 두 서비스의 점수 기준이나 문항 원문을 가져오지 않았다. GFIELD 스킬 지도의 선수·함께 사용 구분에 따라 한 번의 오답으로 선수 개념 결손을 확정하지 않는다.

- AMC 8 2025년과 2026년의 총 50문항에 문항별 질문 도우미와 지필드 유사문제 1개씩을 연결했다. 세 언어의 문제·힌트·풀이가 같은 회차와 번호를 사용한다. 직접 열기는 회차 주소에 `#amc8-2026-q22`처럼 연도와 문항 번호를 붙인다.
- 학생은 결과에서 오답·미응답과 본인이 선택한 이유를 확인하고 힌트나 풀이 단계를 열 수 있다. 질문 입력은 브라우저에서 해당 원고와 대조한다. 외부 AI 호출, 입력 내용 전송, 임의 답 생성은 없다. 해당 원고에서 찾을 수 없는 질문에는 선택지를 보여 준다. 타이머 응시 중에는 도우미를 열지 않는다.
- 연습 정답 여부는 이 브라우저에서 회차별로만 보관한다. 기출 점수와 유사문제 기록은 별도로 유지한다. 확장 현황은 위의 「경시 질문 도우미 확대」 항목을 따른다.
- Mac 기존 보딩 작업본에서 `instructional-design` 스킬을 사용했다. 문항 연결, 계산 검산, 실제 앱의 22번 진입, 인터넷 연결 없이 오답에서 유사문제 채점까지, 세 언어·모바일·시간 제한 응시 숨김을 점검했다. 학교 배치 예측이나 진단의 교육적 타당성 검증은 이 작업 범위에 없으며 미배포 상태다.

## 2026-12-03 AMC 8 문항별 해설

2026년 AMC 8 전 25문항에 한국어·영어·싱가포르 중국어 풀이와 확인 질문을 추가했다. [2026년 시험지](https://live.poshenloh.com/images/past-contests/pdf/amc8-2026-exam.pdf)와 [공개 정답표](https://live.poshenloh.com/past-contests/amc8/2026/answers)를 기준으로 검산했다. 시험지에 있는 ‘문항별 해설’로 열거나 회차 주소에 `&view=solutions`를 붙여 직접 열 수 있다. 원본 PDF를 불러오지 못해도 읽을 수 있고 응시 중에는 숨긴다.

로컬에서 데이터·수학·편집 레이아웃 검사 19건과 브라우저 검사 10건이 통과했다. 실제 앱에서도 세 언어의 마지막 문항까지 열어 확인했다. 최근 8회차 중 AMC 8 자체 해설이 등록된 것은 2025년과 2026년이다. 2026년 시험지 원문은 영어이며 이번 변경은 미배포 상태다.

## 2026-12-03 경시 메뉴 문구

한국어·영어·싱가포르 중국어 메인에서 네 경시 카드의 소개는 대회 성격과 수학 내용, 버튼은 연결 자료를 나타낸다. AMC 8·AIME는 연도별 기출, SASMO는 2019년 6학년 기출, Math Kangaroo는 5–6학년 연습으로 연결한다. 자료가 바뀌면 세 언어의 버튼을 함께 고친다.

공식 참고 자료는 [MAA AMC](https://maa.org/student-programs/amc/), [MAA AIME](https://maa.org/maa-invitational-competitions/), [SIMCC SASMO](https://sasmo.simcc.org/), [Math Kangaroo 5–6학년](https://mathkangaroo.org/mks/resources/math-kangaroo-curricula/)이다. UX writing 스킬을 사용해 수정하고 로컬 브라우저에서 세 언어의 카드 문구와 버튼을 확인했다. 이번 문구 수정은 미배포 상태다.

## AMC/AIME 웹 자료 조사 업데이트 — 2026-11-04

- 찾아낸 추가 자료: NeurIPS 2024 Easy2Hard-Bench 논문과 Hugging Face E2H-AMC 공개 데이터셋. 공식 MAA 보고서의 문항 난도와 AoPS 난도값을 함께 사용한다고 밝히지만, AMC 8 연도별 행 수가 25문항을 채우지 않는 회차가 많다. 1999–2022 중 2018만 25/25이며, AMC 10/12도 폼별 행 수가 크게 달라 전체 연도 자료로 쓰기 어렵다.
- 제품 통계로 행을 가져오지 않았다. 일부 문항만 있는 자료를 전체 시험 통계나 학생 진단·등급 비교로 노출하지 않기 위해서다. 논문은 AIME 2012–2022 일부/전체 문항 데이터를 포함하지만 이를 응시자 반응률이나 연도별 점수 기준으로 보지 않는다. 데이터셋에는 시험 문항·답·풀이 텍스트도 있어 이 저장소에는 전사하지 않았다.
- 기존 266회차 원본 카탈로그(연도/폼별 인쇄 시험지·답안·풀이 링크)는 계속 사용한다. 전체 응시자 또는 모집단이 명시된 연도별 통계만 별도 연결한다. 상세 행 수·출처·제한은 `boarding-school-math/docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`의 “공개 AMC/AIME 문항 난도 데이터셋의 연도별 완전성 확인” 절에 기록했다.
- 다음 조사: 빠진 전체 문항 응답표나 정확한 연도별 점수 분포를 직접 제공하는 MAA 연례 보고서/보존본을 연도·시험형별로 계속 찾는다. 현 MAA legacy reports endpoint는 이 환경에서 Cloudflare 521을 반환했다. 이 검색 결과 자체는 지필드 등급 비교나 경시 진단 타당도 검증이 아니다.

## Current Mac status — 2026-11-04

- Verified worktree: `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`, latest committed application change `9058fa364` (`Add sourced AMC10 grade comparison`). AMC 10 wrong/unanswered source-concept links and GFIELD-authored practice are already committed. The only untracked item is the preserved `raw_youtube.txt`; it remains untouched. Earlier relevant implementation includes `d64946adb` (`Render fractions and add Algebra 1 to paper builder`), the Grade 7 plan, contest-comparison, G·MAP artwork, and GFIELD Algebra 1 authoring work recorded below. Local only; nothing was pushed or deployed.
- The teacher paper builder now exposes 432 items from 12 public Grade 6–7 workbooks plus 64 original Algebra 1 practice items across five units. Shared numeric-fraction rendering is used in the roadmap, A4 workbook, and builder. In a local browser, the `(8/3, 14/3)` answer displayed with horizontal fraction bars in the roadmap lesson and A4 teacher key; Grade 7 ratio choices and Algebra 1 exercises also rendered. Node/Playwright are unavailable on the shell PATH, so repository browser assertions were updated but not run. A bundled Playwright runtime was used for direct local-browser verification; `git diff --check` passed before commit and the worktree is clean.
- Public practice and private diagnostic remain separate. This branch contains the original 36-item `7.NS.A` student workbook plus eight-item recheck route, separate teacher mode, and a no-placement scope notice. That local code does not prove the remote deployment contains it. The separate 18-slot `7.NS.A` candidate remains locked; no score, focus analysis, placement, or prescription is operational.
- The Grade 3–12 roadmap supports plan comparison and manually entered competition-paper summaries. Math Kangaroo comparison is limited to matching date, paper memo, item count, and official grade-paired paper band; official rank/percentile remains grade-specific. This is descriptive evidence, not a validated cross-grade diagnostic.
- Earlier scoped regression results remain recorded below and are not presented as current tests for the last commit. The last commit received interactive local-browser review only; neither that review nor earlier suite passes constitute private-item approval or student-use validation.
- Required next gate: independent formal review of the private screener and rights/similarity review, then a consented pilot, report validation, authenticated delivery and release approval. The private 18-item `7.NS.A` revision-11 pack has its own local Korean/English/Simplified-Chinese desktop/mobile/A4/Letter QA set in `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-nsa-20261017/render-qa-revision11-20261029/`; its recorded SHA-256 matches the current draft, so these captures/PDFs are current for that exact pack. Visual findings still need resolution or formal disposition, and they do not replace independent item, language, rights, screen-reader, pilot, or release review. Separately, the 42-item AMC 8 R6 workbench's Oct 29 desktop/mobile captures and A4 PDF predate its Oct 30 rebuild. The in-app browser rejects its private `file://` route; current R6 visual review needs current owner-provided artifacts or an explicitly supported route. Keep both private candidates locked until their own gates pass.
- Public UI follow-up completed after `d64946adb`: rendered both student and teacher editions for all five Algebra 1 units at a 390px viewport. All 10 views loaded without page errors or horizontal overflow; lesson/practice/key counts matched the source and all print controls stayed enabled. Unit 3 teacher pages rendered both stacked fractions. The builder's A4 student question sheet displayed four stacked fraction choices; its A4 Algebra 1 answer key showed the two fraction coordinates on one page, with no overflow and printing enabled. A formatter regression probe confirmed that a date such as `2026/11/03` stays plain text while numeric fractions and fraction coefficients render as stacked fractions. Updated the builder browser test to cover this date guard and choice rendering. The project README now records the extra 64 Algebra 1 items. These checks are UI and pagination checks only, not assessment validation. The regex/cache-bust update and documentation were committed locally as `1ed7204b`; no push or deployment.
- Claude CLI is installed but currently logged out (`claude auth status`: `loggedIn=false`). No Claude Max review was performed in this continuation, and no separately billed Anthropic API call was made.

### 2026-11-03 follow-up test and R6 review-access clarification

The public logic/model subsets for Grade 3–12 roadmap, AMC paper review, local assessment records, and competition profiles pass 41/41 using the bundled Mac Node runtime. A combined browser run produced 90 passing assertions and no assertion failures, but both browser test files remained unresolved in teardown (`Promise resolution is still pending`); the process was stopped after 261 seconds. Treat this as incomplete browser-suite verification, not a pass. Attempting to open the local `file://` route in the in-app browser was rejected because only HTTP(S) routes are allowed there. The attached roadmap mockups are not current R6 diagnostic screenshots or its A4 export. To review the current private workbench, obtain fresh desktop/mobile screenshots and A4 PDF from the authorized owner, or use an explicitly supported browser route. Continue public work meanwhile; keep the private candidate locked and do not use OCR or alternate rendering paths.

The separate Grade 7 public workbook and diagnostic contract regression passes 81/81 across diagnostic engine, workbook, screener plan/analysis/report/readiness/authoring manifests, item release contract, and report projections. It verifies public answer-safe behavior and locked release boundaries only; it does not inspect private candidate item content or constitute human approval.

### 2026-11-03 Grade 10 aspirational score goals

The Grade 10 annual plan and visible focus tracks now include the supplied AMC 12 130+ and Digital SAT Math 800 as optional personal challenges. The copy says the plan cannot predict scores or AIME/USAMO selection, separates AIME entry from USAMO selection, and presents USAMO-style proof practice as optional. The browser assertion for the visible Grade 10 copy was updated but not executed in this continuation. Model verification passes 10/10; the roadmap data and test file pass Node syntax checks; `git diff --check` passes. MAA current-cycle references were checked: [2027 AIME eligibility notice](https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/) and [AIME / Olympiad selection FAQ](https://maa.org/maa-invitational-competitions/). No exact qualification score was hard-coded. This remains a planning example and does not imply score readiness, qualification, or selection.

### 2026-11-03 Grade 7–10 responsive roadmap review

Directly checked the local roadmap for Grades 7, 8, 9, and 10 at 390px. Grades 7, 8, and 10 were also checked at 320px, 768px, and 1280px: all four annual-plan periods remained visible, page/body width matched the viewport, and no browser page errors occurred. The displayed notes preserve Grade 7/8/10 acceleration and readiness boundaries, distinguish Grade 9 as a school-dependent plan, and keep Grade 10 AMC 12 130+ and Digital SAT Math 800 as personal goals. Compared Grade 8↔9 and 10↔11 at 390px and 1280px; both labels remain paired, the mobile table has 10 rows, print retains the comparison while hiding its controls, and neither viewport overflows. Inspected the Grade 8 monthly plan and grade-comparison screenshots. Clicking the monthly shortcut and allowing its smooth scroll to finish places the title below the sticky shortcut bar.

Remaining original-content gap: Grades 8–10 still list external AoPS/Geometry resources in their annual plans, while the only complete original high-school course in this repo is GFIELD Algebra 1. Following the user's direction to build our own materials, author original GFIELD Algebra 2, Geometry, and Precalculus learning material before presenting external textbooks as the learner's course destination. Keep school course order configured and advanced topics readiness-based.

### 2026-11-03 Grade 8 advanced topic coverage

The Grade 8 annual example now names the supplied Algebra 2 topics—quadratics and exponential/logarithmic functions, with complex numbers, sequences/series, and matrices as readiness-based optional extensions. It names trigonometry, circles/ellipses, transformations, and proof in the Geometry stage, and explicitly keeps the school Geometry course in sequence. The existing accelerated-example and readiness language remains. Roadmap model tests pass 11/11; changed data and model/browser tests pass syntax checks; `git diff --check` passes. The mobile browser assertions were added but not run, so rendered layout remains unverified. No private diagnostic material was opened.

### 2026-11-03 Grade 7 annual plan specificity

The Grade 7 annual example now explicitly distinguishes Algebra 1 acceleration from the school's Geometry course, names expressions/equations/inequalities and geometry foundations, and connects prepared algebra/geometry concepts to SAT word problems and data interpretation. AMC 10 remains an optional, readiness-based introduction. Model suite: 12/12 pass. The changed data and model/browser tests pass syntax checks, and `git diff --check` passes. Mobile browser assertions were added but not run; screen layout remains unverified. No private diagnostic items were accessed.

### 2026-11-03 public roadmap and contest-review visual follow-up

The root `HANDOFF.md` contains the full visual findings. This detailed handoff records the current checkpoint: the 320px top-navigation issue in the public Grade 3–12 roadmap was caused by a more specific gap rule in `academy-ui.css`, and the page-level CSS now narrows the gap below 360px. The Grade 7/8 plan comparison was visually reviewed at desktop and mobile sizes. The competition paper-review form was visually checked at 390px and 320px; wrong responses reveal optional domain and error-reason fields, and the test did not save any record. The test used a temporary local preview of public pages and did not open the protected candidate.

The 11/2 automated regression results above remain the latest suite results; no suite was rerun after the CSS-only adjustment. `git diff --check` passed before the handoff update. Current private R6 screenshots/A4 PDF and independent human math, language, rights/similarity, pilot, report-validation, and release approvals remain pending. The private screener remains locked. No OCR, Claude review, external API, sync, push, publication, or deployment was performed.

### 2026-11-02 Pre-Algebra concept-flow completeness

Added “말을 식으로 나타내기” as a distinct bridge between reading variable expressions and evaluating them with substitution, exponents, and order of operations. This makes the optional six-step Pre-Algebra flow reflect the supplied high-level Unit 1 topic progression; no source lesson text or exercises were copied. The optional flow uses six columns at tablet/desktop widths and remains a vertical sequence on phones. Its label and scope still make clear that it is an example, not a placement or diagnostic result.

Verification: Grade 3–12 roadmap model/browser suites pass 38/38; the contest paper-review analysis/browser suites pass 26/26. Rendered the public roadmap at 390px, 900px, and 1280px; the six-step sequence remained in order, had no inner or page overflow, and fit the existing G·MAP visual style. The rendered flow widths were 356px, 850px, and 1178px respectively. `git diff --check` and `boarding-grade-roadmap.js` syntax validation pass. The private 7.NS.A screener and all release gates are unchanged. Local-only; no push, sync, upload, or deployment.

### 2026-11-02 Elementary Grade 3–5 annual pacing examples

Added four-period learning-plan examples for Grades 3–5, based only on the user-provided textbook and study-method guidance. Grade 3 keeps the five-problem daily routine and explanation habit; Grade 4 foregrounds tables, graphs, and picture models before calculating; Grade 5 uses Math Mammoth with optional IXL topic practice focused on explanation rather than a score. Because the source specifies materials and use but not a 12-month schedule, each timeline is explicitly labeled inferred, and the note says the periods are examples to adjust to school pace—not a diagnosis or new-topic assignment. Grades 3–12 now all have a visible annual pacing path.

Verification: roadmap model/browser suites pass 39/39, including inferred-state labels and 390px/1280px no-overflow checks for Grades 3–5; contest paper-review analysis/browser suites pass 26/26. Captured and inspected all three elementary plans at mobile and desktop sizes. `git diff --check` and roadmap data JavaScript syntax validation pass. Local-only; no push, sync, upload, or deployment.

### 2026-11-02 Grade comparison clarifies inferred elementary timelines

Updated desktop and mobile comparison headings so Grades 3–5 retain their supplied grade-level learning-plan label while explicitly marking the newly structured annual pacing periods as inferred. This distinguishes the user's source material from our periodization and keeps the estimate visible when two grades are compared.

Verification: roadmap model/browser suites pass 39/39; the Grade 3-versus-5 comparison asserts the distinction on desktop and phone, with no phone-width overflow. `boarding-roadmap.js` syntax and `git diff --check` pass. Local-only; no push or deployment.

### 2026-11-02 Grade 7 public screener contract recheck

Re-ran the current Grade 7 diagnostic engine, public `7.NS.A` workbook, locked plan, authoring/release manifests, focus analysis, report projections, and score-readiness suites: 61/61 pass. The result confirms the public practice stays distinct from the locked private screener, partial teacher scoring remains score-safe, report outputs do not infer mastery/placement, and the 36+8 public practice/recheck contract remains internally consistent. All private-item state remains locked; no private candidate prompts, answers, or assets were opened for this recheck.

The Grade 7 roadmap was also rendered at 390px and 1280px. Its concept path, assessment record entry, and public workbook route remain reachable, with no page-width overflow. Local verification only; no remote signer, authenticated student delivery, push, publish, or deployment is claimed.

### 2026-11-02 FlippedMath Algebra 2 reference label

Rechecked the official [FlippedMath Algebra 2 landing page](https://algebra2.flippedmath.com/). It now labels the active material as its new Algebra 2 course and states that the former Traditional and Common Core courses are no longer maintained. Updated the Grade 8 and Grade 9 resource label from “새 과정 제작 중” to “새 과정”; both still point to the current course landing page.

Verification: Grade 3–12 roadmap model/browser suites pass 39/39 after updating the source-label expectation; browser coverage checks the Grade 8 and inferred Grade 9 links. The first run exposed the stale assertion, which was corrected and retested. Local-only; no push, publication, or deployment.

### 2026-10-30 Grade 7 7.NS.A study-plan connection

Added a selectable Grade 7 · 7.NS.A goal to the learner plan. The learner can choose one of four manually selected concepts (rational addition/subtraction, multiplication/division, fraction/decimal forms, or word problems); daily concept links open the embedded 7.NS.A lesson in the public student workbook. The teacher view points to the teacher edition, 36-item workbook, and 8-item recheck. The Grade 7 learning-plan CTA on the boarding roadmap now opens this goal directly.

The 7.NS.A individual diagnostic remains explicitly “in preparation”; the Grade 7 plan rejects score predictions and hides the synthetic paper O/X pace simulator rather than treating it as evidence. Manual topic selection does not assign a weakness, rank, grade band, or competition level. The public workbook is used only for learning.

Verification on Mac: learner-plan engine + browser tests and Grade 3–12 boarding roadmap model/browser tests pass 47/47, including Grade 7 roadmap deep links. The 390px phone and 1440px desktop learning-plan views, student/teacher material separation, and no-fake-score state were visually inspected; generic “weakness” wording was removed from the learner-selected Grade 7 plan. UI rules consulted: local `ui-ux-pro-max` and `gfield-design-system` skills; hidden-state CSS was fixed after an initial failed browser check. A read-only Claude Max CLI review was attempted but the CLI returned “Not logged in”; no Claude API key/API call or Claude review is claimed. No private diagnostic material, Drive sync, push, publish, or deployment.

### 2026-10-30 locked screener infrastructure recheck

Re-ran the public Grade 7 `7.NS.A` screener plan, authoring-manifest, analysis, report-projection, and scoring-readiness suites on the current Mac branch: 27/27 pass. This verifies slot balance and official-source binding metadata, all-18 focus aggregation, student/teacher separation, trilingual generic feedback, locked score readiness until four teacher reviews, and non-placement behavior. The handoff separately reports an 18-item private `7.NS.A` draft with structural/exact-rational checks and a 42-item Grade 7 AMC 8 candidate. They are distinct assessments. No private candidate content was opened in this recheck; formal review/release for the `7.NS.A` draft and the separate AMC pilot gates remain pending, and the public screener stays locked.

### 2026-10-30 Grade 7 roadmap visual and direct-link check

Rendered the public Grade 7 roadmap at 390×844 and 1440×900 with the local Playwright Chromium server. Both views loaded without horizontal overflow; the Grade 7 heading, concept path, assessment-record comparison entry, study-direction cards, and manual contest-result entry were visible in their expected sections. Loading `?grade=7#grade-comparison` directly at 390px settled the comparison heading below the sticky section navigation. The Codex in-app browser's tab URL policy blocked direct inspection, so this was a separate local render of the public roadmap only; no private diagnostic workbench was opened. No UI change was needed.

Re-ran `boarding-grade-roadmap`, `boarding-roadmap-browser`, `paper-review-analysis`, and `competition-paper-review-browser` with the bundled Node and Playwright paths: 57/57 pass. This covers Grade 3–12 example routes and inferred upper-grade bridges, Grade/MAP comparison guards, Grade 7 filtered practice links, manual AMC 8/10 result review and history, local save/delete behavior, keyboard handling, and responsive widths. No private item content was used.

### 2026-10-30 MAA AMC cycle recheck

Rechecked the official [MAA AMC overview](https://maa.org/student-programs/amc/) and [MAA Invitational overview](https://maa.org/maa-invitational-competitions/) for the 2026–27 cycle. MAA lists AMC 10/12 A for Nov 5, 2026, AMC 10/12 B for Nov 13, 2026, and AMC 8 during Jan 21–27, 2027. The current overview confirms AMC 8/10/12 format and grade/age limits; the Invitational page confirms 2027 AIME's 100/85 AMC score thresholds and age-13 minimum. These facts agree with the existing profile and score-history behavior, which treats the threshold as a reference and leaves full eligibility to MAA. Updated the verification date only for the current MAA overview source entries; older and non-MAA source checks retain their original dates. Profile, score-history, and contest-browser suites pass 32/32. Claude Code CLI using the Claude Max subscription reviewed the exact metadata/test diff with tools disabled and found no issue; this is a source-metadata review, not diagnostic-item approval. No private question content was accessed.

This file is the short restart contract for the Boarding School Math product only. Do not mix it with `hsmiddle`, high-school selection, Geometry World, Number Magic, Fields Classic, or other repositories.

## Read first

1. The current machine storage notice and status files.
2. Repository `AGENTS.md` and `boarding-school-math/README.md`.
3. This handoff.
4. The current Git branch, working tree, `origin/main`, open pull requests, and deployment runs. Current state always outranks this dated note.

Never delete or move active sessions, source originals, Drive evidence, uncommitted work, or commits that are not on the remote. Do not spawn an agent with inherited long-chat history.

## Current Mac continuation — 2026-10-17

- Work branch: `codex/boarding-g7-nsa-mac-20261017`. The imported 39-file candidate is preserved byte-for-byte in `306c575c4b8ee182ac78fe19c9da6683b9fd51fb`, whose parent is the recorded `75cd785d8329f79995cb6cd48a6a755da1e69788` base. The historical release manifest remains unchanged; its verifier now reads that immutable snapshot, so later changes and a clean checkout are valid.
- Current scope: Grade 7 `7.NS.A` 36-item workbook plus eight recheck items, the locked 18-slot unit screener, and the paper O/X learning-plan demonstration. These are local implementation states, not a new deployed release. The roadmap demonstration currently uses Grade 6/SASMO pathways; it is not connected to an operational Grade 7 diagnostic.
- The latest read-only fetch observed `origin/main` at `9e780dc1b34e8bc771e430d03e8429c98d7c8099`. At local HEAD `3b2862d5`, this branch was 53 commits ahead and 472 behind that ref. From merge-base `75cd785d`, 64 paths changed on this branch and 4,046 on main, with no path overlap in the read-only comparison. This reduces straightforward file conflicts but does not verify behavior after integration. No merge, push, deployment, Drive synchronization, or source-chat modification was performed; review the newer main state before any integration.
- Mac execution uses the bundled Node 24.19.0 runtime and Playwright Chromium. Relevant sparse dependencies were materialized from the existing checkout. The latest Mac verification and remaining gates are recorded in `docs/GRADE7_NS_A_LOCAL_QA_2026-10-13.md`; older Windows results below are historical.
- `scripts/validate-private-grade7-ns-a-authoring.cjs` checks a draft pack supplied with `--root` pointing to an absolute directory outside every Git working tree. It preserves the exact 18-slot plan, 14 automatic / 4 teacher scoring split, trilingual content, pending independent review, and locked delivery. Its success means structural preflight only; it never approves mathematical correctness or release.
- The private draft root and local QA artifact paths are recorded in the existing external Mac continuation receipt. Do not copy private prompts, answers, rubrics, authoring scripts, or assets into this public repository. Actual reviewer/provider/model provenance must be recorded; a planned SOL/TERRA role is not evidence that that model ran.
- All 18 private item drafts and three calculated SVGs have been written. Structural preflight and a separate exact-rational check of all 18 slots pass, including asset hashes and number-line coordinates. Local review repaired mixed-language copy, negative-numerator notation, an unasked rubric condition, and repeating-decimal acceptance consistency. This is local AI review evidence, not formal item-release approval; every private review/rights flag remains pending and delivery remains locked.
- Public-exposure regression passes, and current/staged/untracked checks are clean. The new whole-repository assessment-marker history gate remains unverified because this `blob:none` partial clone lacks historical blobs. The audit fails closed without lazy network fetching. A complete local history scan is required before claiming the expanded history gate has passed.
- On 2026-10-24, private structural preflight still returned 18 slots (14 automatic, four teacher), `delivery=locked`, `independentReviewApproved=false`, and `mathematicsVerified=false`. The separate local exact-rational check passed all 18 slots and three asset mappings. The bound private JSON SHA-256 remains `109c9e0ab4803eb840d0d74c5460645f9f6e8a797026107e9a89d87930dfc703`. The public-exposure audit returned only `PRIVATE_ASSESSMENT_MARKER_HISTORY_AUDIT_UNAVAILABLE`; this is a blocked full-history check, not a clean historical audit.
- Next sequence: complete formal item/rubric/translation/rights and full trilingual item-rendering reviews, then obtain valid immutable item releases before implementing the 18/4 authenticated-delivery adapter. Generic screener comments and the teacher-confirmed next-step draft already support Korean, English, and Simplified Chinese. The private item-specific `errorSignals.rationaleByLocale` contract remains Korean/English only and is not included in public report projections; Chinese item-specific teacher feedback still needs a separately reviewed schema/content and authenticated-rendering change. Connect teacher-confirmed priorities to learning resources after those gates; automatic prescription and placement remain disabled.

2026-10-24 private layout follow-up: the bound 18-item pack remains byte-identical (`109c9e0a…dfc703`) and locked. An answer-free, offline QA harness outside Git rendered KO/EN/zh-Hans at 320/390px and A4/Letter. All six PDFs were exactly 18 pages and automated overflow/asset checks passed, but visual review found three delivery blockers: a four-row number-line graphic has roughly 6–8px phone labels, a long written/repeating-decimal response needs more than a single-line text field, and a nested MathML fraction needs display-size/accessibility review. Exact mathematical checks and structural preflight still pass; neither sets formal review flags. See the private `private-layout-qa-20261024.md` beside the draft for evidence. Do not copy the private preview, screenshots, PDFs, or prompts into Git or call the screener student-ready.

The next private-only prototype retains the original QA previews and pack. It tests a focusable sideways diagram view, a multiline written-response field, and larger nested MathML across the same 12 locale/size variants. All variants still fit without page overflow; six PDFs still have 18 pages. In the prototype's 320px Chromium view, the smallest nested prompt numeral is now about 16px and the smallest option numeral about 15px; the expression fits. Actual response capture, equivalent notation, screen-reader behavior, other browsers, and formal release remain open. See the separate prototype section in the private QA note. No private content was copied into Git.

A third private-only QA preview adds labeled response controls for the 18 slots (10 choice, four numeric, four written) without adding answers or scoring. All 12 KO/EN/zh-Hans mobile and paper variants pass the offline layout check; sample responses can be collected, cleared, and restored in memory, and disappear on reload. Six print PDFs remain 18 pages. Choice, numeric, and written mobile views were inspected at 390px. The locked pack is unchanged. This does not establish authenticated capture, persistence, equivalent-notation grading, teacher review, accessibility, or student delivery; evidence stays in the private QA note and folder.

The response QA preview now also has localized choice-group legends and valid prompt associations for choice, numeric, and written controls. Chromium keyboard checks pass for radio selection and sideways diagram movement at 320/390px in KO/EN/zh-Hans, with no layout regression across the 12 variants. The 390px Korean choice view was inspected. This is only private harness evidence; actual screen-reader behavior and the student renderer remain unverified.

The private `apply` prototype now checks all 18 records before touching current input. Missing slots and invalid control kinds are rejected without clearing sample answers in the six mobile variants; valid in-memory round trips still pass. This remains QA-only and does not change the locked item pack or deliver a student response store.

A read-only Chromium accessibility-tree pass on that private preview found 48 named form controls in each KO/EN/zh-Hans mobile variant at 320/390px; at 320px it found ten named choice groups and three named images per locale. MathML structure is present, but spoken math and actual screen-reader use remain unverified. This is harness-only evidence in the external private QA note, not a release or student-renderer accessibility approval.

## Grade 3–10 visual roadmap milestone — 2026-10-23

2026-10-25 Grade 7 phone-view pass: a direct `boarding-roadmap.html?grade=7` visit now puts the selected-grade map ahead of the general introduction and initially folds the grade switcher, so the concept path appears sooner on 320px and 390px phones. The switcher opens on request; the general introduction and expanded chooser still appear on the unqualified roadmap URL. The Grade 7 prompt and unmeasured-position copy are shorter. Selecting a stop on a phone reveals its explanation without losing focus; selected stop and detail were visually inspected together at 320px and 390px. Focused roadmap data/browser checks cover the 320px path, chooser keyboard opening, history, and unmeasured status. Screenshots are in the external Mac QA folder under `grade7-roadmap-20261025/`. This is local navigation and copy work only; the review-preview workbook, locked screener, learner placement, release, and deployment states are unchanged.

2026-10-24 Grade 7 two-dimensional path follow-up: the public roadmap's Grade 7 view now has four selectable concept stops (rational numbers, proportional relationships, expressions/equations, geometry/mixed problems) and separate optional AMC 8/10 and SAT-style branches. It defaults to “current position unconfirmed”; choosing a stop only previews its explanation, checkpoint question, and available workbook link. `7.NS.A` remains labeled a review preview, while its private 18-slot screener is not linked, scored, or used for placement. AMC still jumps to the existing unsaved manual review and never changes the school path. Grades 3–6 and 8–10 keep their prior stage UI. Grade switches use browser history and reset the preview. No learner record, level assignment, persistence, private assessment release, API, push, deployment, or Drive synchronization was added.

Local QA: roadmap data/browser suites pass 10/10, including the new unmeasured-position and browser-back checks. Foundation and learning-plan suites pass 15/15 when run sequentially; one parallel run intermittently failed the unrelated Grade 6 `6.NS.C` SVG-label-size check, which passed both its isolated rerun and the full sequential rerun. Grade 7 blank/selected 320/390/1280px views were inspected without horizontal overflow; screenshots are in the existing external Mac QA output under `grade7-roadmap-2d/`. The local `file://` Grade 7→8 switch also works without a page error. The GFIELD design-system and local UI/UX skill were used for readable path, touch, focus, and responsive decisions. This is a local visual/navigation milestone, not operational diagnosis.

2026-10-24 local learning-plan preview repair: opening `learning-plan.html` by `file://` blocks its ES module in Chromium, leaving a dark empty 3D panel. The panel now shows a four-step text path (current, stabilize, choose, target) by default and hides it only after WebGL actually renders; the canvas stays out of the accessibility tree until then. The rotation instruction is hidden while the fallback is shown. HTTP browser delivery still renders the 3D scene and hides the fallback. Local 320/390/1280px fallback views were inspected without horizontal overflow; the learning-plan browser suite passes 8/8, including local-file and HTTP cases. This is a preview/accessibility fallback, not a change to learning-plan calculation, assessment, or release state.

Visual follow-up: the actual HTTP 390px 3D scene renders, but its path labels and distant nodes are still small and low contrast. The fallback fix does not approve the 3D artwork or phone legibility. Review camera framing, label size/contrast, and a non-3D route presentation before treating the map as the final GFIELD visual roadmap.

2026-10-24 skill-map wording pass: the Grade 3–10 roadmap now opens with a plain description of what choosing a grade does. Section headings and the manual contest entry text name the action; the three learning cards still say that no student grade has been measured, and the contest result still disclaims official scores or placement. The Grade 8 blank map was visually checked at 320/390/1280px with no horizontal overflow; roadmap browser and logic checks pass 8/8. This follows the previously recorded GFIELD/Toss writing reference, not a new scoring or route feature. No push or deployment occurred.

2026-10-24 home skill-map inventory follow-up: `origin/main` contains the `6.SP.B` workbook, so the older “nine Grade 6 workbooks” text on the homepage and Pre-Algebra course card contradicted the current ten-workbook map. The first-screen status, student/teacher previews, action strip, availability panel, and course card now say ten. The public `7.RP.A` workbook and local `7.NS.A` review preview are described separately when Grade 7 is selected; its private screener remains locked. The action-strip labels are now short Korean text. Home/keyboard/course browser and course-data checks pass 12/12; 390/1280px skill-map captures had no horizontal overflow. These are local copy and inventory corrections, not a new release or deployment.

2026-10-24 selected-state wording pass: the Grade 8 route selection and AMC 10 manual-result screen were inspected at 390/1280px. The result title now says “6문제 중 4문제 정답” for a six-entry example rather than presenting `4/6` as if it were an official paper score; the summary separately shows 6 of 25 paper items entered. It gives a concrete next step for one comparable area, equal area rates, or a lower-rate area, and keeps the small-sample note explicit. The report title was rechecked at 390px with no horizontal overflow. Focused roadmap browser/logic checks pass 8/8, including the three summary branches. The result is still an unsaved manual review and cannot infer an official contest score or grade placement.

The same result view now shows only areas with at least one entered attempt; empty “입력 없음” rows no longer bury the two areas in the six-entry example. The 390px result was inspected without horizontal overflow, and the dedicated map browser suite passes 4/4. The form still keeps all four areas available for entry; this changes only the report display.

2026-10-24 contest mark-progress pass: after a contest is chosen, the problem-by-problem review shows only a compact count such as `1 / 25문제 표시` above the rows. It updates on status changes, resets with the paper, and remains hidden before a contest is selected. This is progress through manual entries, not a test score. The 390px marked state was inspected, and the focused browser/analysis checks pass 8/8. No scoring or persistence behavior changed.

2026-10-24 teacher paper-builder empty-state pass: the builder no longer renders a giant blank A4 page before a question is selected. “출력 미리보기” stays disabled until the sheet exists, then opens the real preview; clearing the selection hides it again. The inventory heading no longer calls all 12 packs released, and `7.NS.A` is marked as a review preview in the unit selector and filter note. Empty and one-item views were inspected at 390px and 1440px with no horizontal overflow. Dedicated builder browser checks pass 10/10, including A4 pagination and separate teacher key output. This does not change any item, answer, print format, access control, or deployment state. No push or deployment occurred.

2026-10-24 inventory reconciliation: the historical September/early-October lines below that say `6.SP.B` has no workbook describe an older release snapshot. Current `origin/main` (`9e780dc1…`) includes the `6.SP.B` 36-item workbook source and student renderer route; its local seven-check content suite passes and the 390px local student route loads without a page error or horizontal overflow. Live deployment was not rechecked in this pass. The Grade 6 home map now states ten concept lessons and ten workbook routes, with diagnosis still under review. `7.RP.A` is in `origin/main`; the `7.NS.A` workbook remains only on this local branch, so the Grade 7 map distinguishes one released workbook from one review preview while its 18-slot screener stays locked. The home map at 390px and focused roadmap/foundation tests passed 15/15. No push or deployment occurred.

2026-10-24 problem-by-problem contest review pass: a direct visit now asks the user to choose the contest rather than silently opening an AMC 8 paper. The item list, paper memo, related source links, and report appear only when relevant. A result requires at least one marked item, and the report is hidden again if entries change. For fewer than three attempted items, the overall and per-area report shows raw counts without a percentage; a comparison suggestion still requires at least three classified attempts in each of two areas. The report receives keyboard focus after a valid submission. Blank and selected views were inspected at 320/390/1280px without horizontal overflow; combined map and review tests pass 16/16. This remains a manual post-paper review, not automatic grading, an official contest score, or a student placement decision. No input persistence, push, or deployment occurred.

2026-10-24 Grade 8 map copy/empty-state pass: the heading and checks now name observable actions instead of repeating broad “what fits?” questions. The three learning cards are explicitly comparison criteria, not measured student levels. Before the visitor chooses a study direction, the map shows three compact choices rather than an empty explanation panel; the explanation opens only on selection. The contest report is likewise hidden until a valid manual result exists. Keyboard focus stays on the selected route and moves to the generated report. Grade 8 blank and selected views were inspected at 320/390/1280px with no horizontal overflow; focused roadmap logic/browser tests pass 8/8. This changes no placement, scoring, persistence, or private diagnostic gate. No push or deployment occurred.

2026-10-24 home introduction pass: the first-screen headline no longer promises that one diagnosis produces a lesson and plan while the 42-item diagnosis and automatic assignment remain locked. It now leads with the materials actually available, names the pending diagnosis plainly, and labels the adjacent panel as a plan example. The serif oversized headline changed to a shorter sans heading in the existing GFIELD blue, with no new layout system or image asset. Initial phone and desktop views were inspected at 320/390/1280px without horizontal overflow; focused foundation browser checks pass 2/2. This is a copy/visual hierarchy change, not a new diagnostic capability.

2026-10-24 contest-source pass: the result-entry screen now has no unrelated source links before a contest is chosen. It then shows only the chosen contest's guide: local SASMO source guidance, [Math Kangaroo USA's test FAQ](https://mathkangaroo.org/mks/faqs/about-the-test/), or the [MAA AMC overview](https://maa.org/student-programs/amc/). The Grade 6 AMC 8 starter practice link appears only when Grade 6 and AMC 8 are both selected. MAA confirms the AMC formats use 25 items, and Math Kangaroo USA confirms 24 items in Grades 1–4 and 30 from Grade 5; the SASMO 25-item setting is the paper format already documented in the local SASMO source flow, not a claim about all future editions. Grade 8 blank/Kangaroo phone views were inspected; roadmap browser tests pass 8/8. No contest content was copied or published.

2026-10-24 Grade 8 path pass: the four study steps now name the actual content/action (linear relationships and geometry check, graph/equation connection, optional extension, solution comparison). The map's stage controls read as a connected path on desktop and a vertical path on phones, rather than four identical cards. Grade 8 was visually inspected at 320px, 390px, and 1280px with no horizontal overflow; roadmap tests pass 8/8. This is a planning example, not an assigned progression or promise of Algebra 2/AMC readiness.

2026-10-24 contest-report copy pass: for an area with only one or two entered items, the visible result now shows the raw correct/attempted count and “3문제 미만 · 비교 보류” rather than a misleading percentage. The explanatory sentence about hidden rates appears only when such an area is present. Contest names in the report are now simply “AMC 10” or “AMC 12”; optional advanced paths remain marked in data and the grade tracks, not appended to a result title as “선택 탐구.” The Grade 8 phone result was inspected and the roadmap suites pass 8/8. This is still a manual review aid, not official scoring or learner placement.

2026-10-24 home skill-map accuracy pass: Grade 7's `7.NS.A` and `7.RP.A` student workbooks were already public but the home map still called the whole grade metadata-only. The grade, domain, and search views now mark exactly those two units as “워크북 공개” and link directly to the existing student workbook route (teacher mode opens the existing public teacher guide). Other Grade 7 units remain “범위만 공개”; the separate `7.NS.A` screener remains locked. The 390px Grade 7 map was visually inspected with no horizontal overflow. Full foundation browser checks passed 7/7; the domain/route/search-focused rerun, including role-switch link checks, passed 1/1. No private prompt or key was added, and no push or deployment occurred.

2026-10-24 next-learning pass: the three route examples no longer show one as preselected. The initial panel asks the visitor to pick a route; only a chosen route shows its description and prerequisite check. The grade change clears this local preview, and the route buttons now show one clear action each instead of repeating the panel description. The 390px and 1280px blank/selected states were inspected with no horizontal overflow; dedicated roadmap browser tests pass 8/8, including selection and reset. This still does not assign or save a learner path. No push or deployment occurred.

2026-10-24 competition entry pass: no contest is selected just because a grade is open. The student chooses a contest before paper memo, strand counts, or the item-by-item review link appears; changing grades clears the choice and prior local report. The Grade 6 AMC 8 starter link appears only on Grade 6. This removes an apparent automatic contest recommendation from the Grade 8 view. The manually entered comparison still does not save, grade a paper, assign a level, or predict awards/qualification. Grade 8's blank and chosen states were checked at 390px with no horizontal overflow; dedicated roadmap browser tests pass 8/8. No push or deployment occurred.

2026-10-24 learning-plan copy/UI pass: the Grade 6 student and teacher landing text now asks for the actual input (goal and time), names the resulting action (“학습 계획 보기” / “수업 자료 보기”), and uses short Korean section labels. The large dark, serif three-line hero became a smaller two-line sans heading on white, with the form immediately below on 390px. The selected audience tab now has readable white text. This follows the existing GFIELD design rules and [Toss's UX-writing principles](https://toss.tech/article/21022) on clear, short sentences; it does not import a Toss UI kit or alter planning/scoring rules. Student/teacher mobile and desktop screenshots were inspected in the external Mac QA folder. The dedicated learning-plan browser suite passes 7/7, including 390px width, teacher mode, evidence boundaries, and print styling. No push or deployment occurred.

The selected Grade 3–10 map now names the visible grade in its heading (“8학년에서 배우는 수학”), calls supplied paths “학습 예시,” keeps Grade 9 marked as inferred, and explains the three learning stages and contest-result limit in shorter Korean. The grade map was visually checked at 390px and 1280px with Grade 8 selected; the roadmap logic/browser checks pass 8/8. These wording changes do not assign a level, select a school course, or turn the manual competition comparison into an official score. No push or deployment occurred.

The existing home-page `내 스킬 지도` was also checked against the requested writing style and the GFIELD UI rules. Its oversized serif K–12 explanation, English lane labels, beige panels, and clipped horizontal grade tabs made the map hard to scan on a phone. The map section now uses a short Korean heading, larger body/secondary text, neutral paper/blue controls, and a three-column mobile grade grid so K–G8 all remain visible. The school, reasoning, and optional contest lanes keep their existing data and boundaries; the selected grade links to the separate Grade 3–10 boarding learning path when that grade is in range. Desktop and 390px captures show no horizontal overflow; the existing foundation browser suite passes 7/7, including the map and 320/390/768px controls. No other home sections or source content were changed.

The Grade 3–10 map now shows short, grade-specific focus lines alongside the concept chain: school math and problem solving in Grades 3–5, then distinct school, optional competition, and optional SAT exposure in Grades 6–10. These are descriptions of the supplied planning references, not learner assignments or fixed age-based acceleration. Grade 9 is still visibly inferred; Grade 8 Algebra 2 is conditioned on readiness. The 1280px and 390px journey panels were visually checked in the external QA folder. Roadmap browser and logic checks pass 8/8, including the track separation and no horizontal overflow.
The builder's selected-item order/remove controls, clear-selection button, and point/line inputs are now at least 44px high on mobile and desktop; its 375/390/768/1440px browser check asserts those hit-target dimensions and unchanged A4 pagination in both output modes.

On 2026-10-24, the teacher paper builder gained a separate “교사용 정답지” output mode. It reads `solveItem` and `solutionFor` only from the same 12 explicitly public workbook packs, checks that all selected source answers are present and multiple-choice IDs resolve, and prints the ordered item number, answer, explanation, and points without putting these on the student question sheet. Cover choice, mixed-unit ordering, A4 pagination, and the font/layout wait carry over. All 12 full 36-item answer keys paginate without a single-item overflow; dedicated builder browser checks pass 10/10. A four-item, three-unit formal-cover answer PDF was inspected at two A4 pages in the external QA folder (`output/pdf/mixed-teacher-answer-key.pdf`). This teacher UI has no authentication, so do not add private diagnostic keys or unreleased contest items to it. No push, deployment, or cloud sync occurred.

The next local roadmap pass made the published Grade 6 and 7 workbooks reachable from the selected grade. Grade 6 shows three immediately useful unit links and seven under “다른 단원도 보기”; Grade 7 shows its two public 36-item workbooks (`7.NS.A`, `7.RP.A`). These are student practice links into the existing `unit-workbook.html` route, not access to the locked Grade 7 screener. The Grade 7 note now says directly that the workbook is public while the diagnostic remains under review. Grades 3–5 and 8–10 have no workbook links yet. The wording pass also replaced abstract labels such as “표본 부족” with the actual threshold (“3문제 미만”) and shortened roadmap guidance. Browser checks pass 4/4, including Grade 7 route navigation and 390px expansion with no horizontal overflow; grade-roadmap logic checks pass 3/3. Local visual captures are in the same external QA folder. No push, deployment, storage, or private content release occurred.

Latest local follow-up on 2026-10-23: the teacher paper builder now reads 12 explicitly public, original Grade 6–7 workbook packs, 36 items each (432 total). Ten are Grade 6 (`6.RP.A`, `6.NS.A`, `6.NS.B`, `6.NS.C`, `6.EE.A`, `6.EE.B`, `6.EE.C`, `6.G.A`, `6.SP.A`, `6.SP.B`); two are Grade 7 (`7.RP.A`, `7.NS.A`). `7.NS.A` here means its public workbook, never its locked 18-slot screener. Grade, unit, strand, level, and current-unit text filters feed a selection that persists across unit changes. Mixed multiple-choice and written-answer items keep their original student-facing visual and answer format. Unit/rights checks fail closed. The default paper name changes to a multi-unit name when items from several units are chosen. No private diagnostic, answer key, contest paper, or source-original textbook asset was added.

The follow-on review-page UI pass replaced the English section labels and dense procedure text in `competition-paper-review.html` with direct Korean actions. On phones, each row starts with one full-width result choice; choosing O or unanswered then reveals an optional domain, and choosing X reveals both domain and wrong-answer reason with visible labels. Unmarked rows remain compact. The four dedicated browser tests pass, including a 390px progressive-field and control-width check; the three roadmap browser tests still pass. Desktop and phone screenshots were inspected. This changes only the manually entered, unsaved post-paper review; it does not add automatic scoring, official contest items, qualification predictions, or learner placement.

The 2026-10-23 wording pass shortened the public roadmap and teacher-builder copy around the action and the result; it followed [Toss's published writing principles](https://toss.tech/article/21022) as reference, not a local Toss skill. The Grade 9 bridge remains marked as an inference, and level comparison remains unmeasured without learner evidence. The UI uses the existing GFIELD design-system and problem-bank rules. A print QA run revealed that Chromium could omit the repeated header on middle pages if a newly assembled multi-unit sheet was exported immediately. Waiting for fonts and two animation frames before `window.print()` fixed the observed race; the verified PDF export was likewise taken after layout settled. Do not replace this with an immediate print call without PDF regression review.

Focused local browser checks pass: 8/8 teacher-builder tests and 3/3 boarding-roadmap tests. The builder tests cover all 432 item renderers, all 12 unit-wide A4 layouts, cross-unit selection and response formats, mobile widths, covers, pagination, and print readiness. A five-question mixed-unit sample with a formal cover exported to five A4 pages; rendered body pages, including the large Grade 6 geometry figure, were inspected for intact headers, text, answer lines, and footer numbering. QA files are under `/Users/docssam/Documents/Codex/GFIELD-Hermes/state/mac-continuation-20261017/qa-boarding-20261017/output/pdf/`. This is a local prototype commit only: no push, deploy, Drive sync, authenticated storage, answer edition, or private item release.

The 2026-10-23 teacher-tool UI pass added `teacher-paper-builder.html` and a catalog link. It uses only the public, original Grade 7 `7.RP.A` 36-item workbook. The screen has a strand filter, searchable/level-filtered item list, item preview, selection with ordering and point/working-line controls, plus a CSS-printed A4 question sheet. It excludes answers and the private `7.NS.A` diagnostic. The catalog, roadmap, and competition paper-review introductions were shortened and restyled to white/gray/blue, with direct Korean task labels; no dedicated local Toss skill file was found, so wording was checked against Toss's published writing principles rather than attributed to a nonexistent project skill. Tabler and Carbon informed the search/list/selection layout; Paged.js and Typst were reviewed but not installed because the current CSS print path rendered correctly. The tool is a prototype, not an authenticated bank or published exam service.

The follow-up local pass added three fixed, editable-text cover designs (formal exam, blue line, geometry) plus no cover, title/course/round/date/time fields, and page allocation for up to all 36 public items. A4 pagination is measured before screen scaling, so phone and desktop produce the same page boundaries. The browser print flow keeps each question and its working lines together, labels every body page, and blocks printing only if a single item itself cannot fit. The teacher can bulk-add filtered results or clear the selection. The covers are CSS and editable text, not rasterized AI-generated lettering.

Local QA: the builder/roadmap/review/international-entry browser tests pass 13/13 after this pass. Real A4 PDFs contain exactly two pages for each cover-plus-two-question sample, three pages for the six-question sample, and 18 pages for all 36 public questions; a 375px mobile run with a cover produced the expected 19-page PDF. Cover, body, and last-page renders were visually inspected. The earlier one-page, two-question sample also passed PDF inspection. Desktop and phone screenshots and PDFs are under the existing external Mac QA root. No private item, official competition question, cloud upload, push, or deployment was added. An answer edition, reviewed item permissions across other units, and teacher-authenticated persistence remain separate future work.

Follow-up local implementation on the same date: `competition-paper-review.html` provides an item-by-item, browser-only post-paper review for the existing grade/contest formats. It accepts manually checked O/X/blank marks and optional domain/wrong-answer-reason tags, keeps unmarked separate from blank, compares domains only after at least three attempted classified items in each of two domains, and states that official scoring and learner level remain unavailable. It has no contest questions, key, student identity, persistence, or course assignment. `boarding-roadmap.html` now links to the selected format's review and fixes its Grade 6 GFIELD AMC 8 foundation-practice link to `?program=amc8`; that practice is not a formal AMC diagnostic. The page was checked at desktop and 375/390/768/844px widths. Original Grade 7+ contest items and an authenticated teacher-confirmed evidence-to-route workflow remain future work after authoring/release approval. No OCR or Claude API was needed for this local implementation.

The user asked for the supplied grade-by-grade plans to become a Boarding School roadmap like the GFIELD visual references, and then asked for Algebra 2-style level comparison and competition diagnosis. `boarding-roadmap.html` now gives a public, interactive Grade 3–10 concept map with four stages per grade and a clearly labeled inferred Grade 9 bridge. It is linked from the home page and learning-plan page. The three level cards compare *criteria* (foundation repair, current-grade stabilization, optional extension); with no reviewed student evidence, the learner's level stays “unmeasured.” Selecting a learning route only previews an explanation and is not saved or assigned.

The competition panel accepts manually checked results from an external paper for SASMO, Math Kangaroo, and grade-appropriate optional AMC 8/10/12 exploration. It validates per-domain attempted/correct counts, caps the sum to the selected paper's format, and reports raw domain counts and percentages with a small-sample warning. This is browser-only, no student name, answer key, official score conversion, award prediction, AIME qualification, school placement, or automatic path change. Existing GFIELD-original Grade 6 competition practice and SASMO source guidance remain separate links; no AMC question delivery or automatic marking was created. Contest source formats were checked against the existing `competition/k8-competition-profiles.js` and the [MAA AMC overview](https://maa.org/student-programs/amc/) on 2026-10-23. The user-provided screenshots served as interaction/visual references, not copied assets or learner evidence. No OCR was needed; scanned source OCR, if later required, should use Mac Apple Vision as requested.

Local QA: six new roadmap unit/browser tests pass, including 375/390/768px and landscape overflow checks, keyboard stage selection, Grade 9 provenance, and competition count validation. Existing `learning-plan-browser.test.cjs` and `foundation-browser.test.cjs` passed 14/14 after links were added. Visual screenshots were reviewed locally. No push, deploy, cloud sync, or private Grade 7 release was performed. Remaining product work is reviewed age/grade-specific original competition assessment content and authorized result storage/teacher confirmation; these are distinct from this manual evidence-intake milestone.

## User-provided Grade 6 roadmap reference — 2026-10-21

The user supplied a 2025-02-27 `math_in_depth` post titled “Digital SAT Math 800을 목표로 한 단계별 학습법 (2) 6학년 편” as planning context. Its useful sequence is Grade 6 number/operation, early algebra, geometry, data, and word-problem foundations; explaining why a method works and trying multiple solutions; then optional AMC 8 problem-solving practice, introductory SAT-style word/data questions, and cumulative review. AoPS, Khan Academy, Singapore Math, and other named books or sites are examples from the post, not approved requirements or verified endorsements.

Use the post's four three-month blocks as a discussion example, not fixed pacing. Set time and advancement from reviewed diagnostic evidence, repeat observations, learner workload, and teacher confirmation. Keep school-course progress, AMC 8 competition work, and SAT-style exposure as distinct goals and evidence streams. Do not turn the post's predicted Grade 7 Algebra 1 mastery or SAT 800 framing into a product guarantee, placement decision, or automatic acceleration rule. No curriculum catalog, assessment, or learner-facing schedule changed from this reference alone.

## User-provided Grade 7 advanced-track roadmap — 2026-10-21

The user supplied a Grade 7 plan with Algebra 1, introductory geometry, AMC 10 problem solving, and advanced SAT Math exposure across four three-month blocks. Its useful teaching emphasis is to understand concepts thoroughly, explain reasoning, and broaden approaches to unfamiliar problems. AoPS Introduction to Algebra was a suggested external reference; it is no longer linked as the Grade 7 Algebra 1 course. Keep school-course mastery, competition exploration, and SAT exposure as separate optional goals.

For the current `7.NS.A` work, use reviewed evidence about rational-number meaning, signed operations, and explanations to identify any prerequisite repair before considering an Algebra 1 bridge. The locked 18-slot screener cannot yet assign a track; an overall score alone cannot certify Algebra 1, AMC 10, or SAT readiness. The proposed three-month blocks and prediction of easy Grade 8 Geometry mastery are illustrative, not fixed pace or outcome guarantees. Do not accelerate, assign AMC/SAT practice, or change a school course solely because of grade; require teacher confirmation, school context, and learner interest/workload. No diagnostic item, release gate, or student-facing route changed from this reference.

## User-provided concept-flow references — 2026-10-21

The user supplied a 2025-10-31 `math_in_depth` post with example bridges from multiplication/distribution to algebraic manipulation, ratio/rate to proportions and graphs, parity to casework, and sequences to number-theory reasoning. Treat this as a *living teaching map*: ask students to explain why a familiar idea still works in a new representation, compare two approaches, and identify when a connection does or does not apply. For example, proportional relationships are a special case of linear relationships, not every linear function; modular arithmetic also need not wait for closed-form sequences. The arrows are illustrative connections, not mandatory prerequisites or an ordered course catalog.

For the current `7.NS.A` unit, a possible teacher-reviewed bridge is to ask how signed rational operations support later expression evaluation or coordinate reasoning. Keep any such bridge outside the locked diagnostic's scoring and placement logic until separately authored and reviewed. The post's claim that these links will make difficult contests easy is motivational, not a demonstrated outcome or GFIELD guarantee. No assessment item, progression gate, or student-facing route changed from this reference.

The user also supplied the 2025-08-02 `math_in_depth` eight-part “AMC 준비를 위한 수학 개념 로드맵,” a fuller version of this map. It groups teaching opportunities into six strands: number structure (place value, decomposing, arrays, two meanings of division); arithmetic-to-expression/equation (like units, equality as balance); geometry/spatial reasoning (shape, measurement units, coordinates, transformations); logic/patterns (parity, factors, sequences, organized cases); word-problem modeling (units, diagrams, tables, graphs); and mathematical communication (explanation and justification). These are prompts for observing whether a learner can translate and explain an idea across representations, not six sequential placement gates or a promise of AMC/AIME success. The author also calls the roadmap a personal recommendation in the supplied comments.

For `7.NS.A`, the number-line, unit/context, and verbal-justification strands can inform future original teaching prompts after item and rights review; retain the existing standards boundary and teacher-confirmed plan. [MAA's invitational overview](https://maa.org/maa-invitational-competitions/) describes AIME as integer-answer and USAMO/USAJMO as proof-based, so proof-writing may be a valuable extension without presenting it as an AIME response requirement. No copied exercise, diagnostic item, release gate, or student-facing route changed from this additional reference.

### 2026-11-04 Year-by-year AMC/AIME originals and answer-key comparison

Responded to the user's correction that year-by-year original papers are required, not sample exams. Searched the web and used the [LIVE by Po-Shen Loh historical AMC/AIME archive](https://live.poshenloh.com/past-contests), which identifies the questions as MAA-authorized. Kept original PDFs, answer pages, full solutions, and individual question explanations on the source host. No question or solution text/PDF was copied into GFIELD, and no Claude/Anthropic API was needed.

Fetched each public answer page linked from the existing year/form catalog. The extraction script checks that every question number matches the existing item inventory for that form; incomplete or malformed forms stop output replacement. The resulting normalized CSV has 6,500 answer entries across 266 AMC 8/10/12 and AIME forms. Browser data is generated in compact per-form encoding (about 36 KB JavaScript, down from about 1.55 MB), while retaining answer-key URL and answer format; AMC accepts A–E choices and AIME accepts integer entries 0–999. The CSV retains item-level source URLs and labels for audit.

The review UI has an explicit “정답표 대조 · 빈칸은 미응답 처리” action. After it runs, “결과 보기” reports checked counts, source link, and original answer beside each missed or blank item, plus source-linked concept/solution and GFIELD follow-up. AMC/AIME manual O/X review still works without pressing the comparison action; other contest formats retain the existing manual flow. Answer input remains page-session only and is not included in saved summaries.

During live browser review, fixed a report-rendering bug in the MAA cohort section: replacing its note text had detached the source anchor before the renderer updated its URL, interrupting result display. The source anchor is now preserved when the note is refreshed.

Verification: normalized catalog integrity is 6,500 answers / 266 forms; the focused answer-key contract and existing analysis tests pass 14/14; JS syntax checks and `git diff --check` pass. Manually checked local Chrome at 390px: 2025 AMC 10 A (E/B correct, A wrong, 22 unanswered → 2/1/22; Q3 key D) and 2025 AIME I (70 correct, 999 wrong, 13 unanswered; Q2 key 588), including source-linked report output. Also checked the existing AMC 8 manual-mark path with auto-comparison unused. The Playwright browser suite was added to the test file but could not run because this checkout has no installed `playwright` package; the live CUA browser checks covered both formats. The pre-existing `raw_youtube.txt` untracked file was left untouched. Local only; no push, deployment, Drive sync, or third-party API use.

## User-provided AMC 10/12 learning reference — 2026-10-21

The user supplied a 2026-09-04 `math_in_depth` post about AMC 10/12 preparation. Treat its four stages—concept, topic-based reasoning, connections across topics, and timed practice—as a competition-path design reference. Algebra, number theory, geometry, and combinatorics are the example concept areas. Topic practice should ask why a method applies, whether another method works, and what changes when a condition changes. Mixed problems should check whether a learner can select and connect concepts without a topic label.

For later practice, record more than a mock score: time spent, concept gaps, missing ideas, calculation errors, and unnecessarily long solutions. Skipping and returning to a question and solving some problems without answer choices are useful skills to observe. Past papers and AIME-style extensions require separate source-rights and learner-readiness decisions; the post's suggested question ranges and qualification strategy are not official cutoffs or a basis for automatic routing. This reference does not change the current student-facing schedule or authorize a competition-readiness claim.

## User-provided AMC 8 learner-interest reference — 2026-10-21

The user supplied a 2026-08-10 `math_in_depth` post about strong younger AMC 8 learners who lose interest when preparation becomes repetitive formula and test-skill drilling. Treat this as a learner-experience design concern, not as evidence that any named academy causes that outcome. A high competition score by itself must not increase question volume, trigger acceleration, or label a child. During teacher review, ask what the learner enjoys, whether the current workload still feels sustainable, and whether the learner can explain and explore ideas rather than merely recall a solution pattern.

For these learners, offer choices such as explaining why a result holds, finding another method, changing a condition, or exploring a self-selected challenge. Timed practice can be one option after understanding, with room for untimed investigation and rest. The post's MOEMS/AMC/AIME ordering and numerical score comparisons are illustrative opinions, not official prerequisites, equivalencies, or placement thresholds. Any future motivation or workload observations belong in an authorized private teacher workflow, not a public static student record. No current assessment or student-facing pace rule changed from this reference.

## User-provided FlippedMath reference — 2026-10-21

The user supplied [FlippedMath](https://www.flippedmath.com/). Its [Math 7 course index](https://math7.flippedmath.com/) groups rational-number addition/subtraction in Unit 2 and multiplication/division in Unit 3, a useful comparison for the current `7.NS.A` concept sequence. A [sample lesson](https://math7.flippedmath.com/23-add--subtract-fractions.html) offers a video, packet, practice solutions, and corrective assignments. Review that teaching and recheck structure as an external example; the project's official standards audit remains the source for `7.NS.A` scope and the private diagnostic items remain original GFIELD work.

The site's [pacing guides](https://www.flippedmath.com/pacing-guides.html) assume a 180-day school year, and its [grading page](https://www.flippedmath.com/grading.html) describes its own progression thresholds. Neither is a GFIELD cutoff or an automatic pace rule. Its [terms](https://www.flippedmath.com/terms.html) allow free digital materials to be viewed, downloaded, and printed for classroom/personal use while restricting public redistribution and reposting. Keep worksheets, solutions, and videos at their source links unless permission for another use is established; do not copy them into public pages, private item packs, or GFIELD-owned question text. These pages were checked on 2026-10-21; no product route or assessment changed from this reference alone.

## User-provided Amy's Math Concepts Prealgebra Unit 1 PDF — 2026-10-21

The user supplied [this Drive PDF](https://drive.google.com/file/d/10q1KYdk6_lImgfuj8BDi8pDqOOumnplp/view), identified as *Amy's Math Concepts · Prealgebra, Complete Edition, Unit 1: Expressions & Properties* (39 pages). Its seven lessons cover variables/evaluating expressions, exponents, order of operations, translating words into expressions, operation properties, distribution, and combining like terms, followed by a unit review, answer key, and glossary. The lesson pattern uses a visual big idea, worked examples, a common-error note, graduated practice, and a strategy-labeled challenge paired with a separate drill book. This is a useful structural reference for an optional concept/review path after teacher review, especially `6.EE.A` and later `7.EE.A` connections; it is not a `7.NS.A` rational-number diagnostic or a substitute for the current unit's standards and item verification.

The PDF identifies Amy (amymath) and Nova, carries a 2026 all-rights-reserved notice, and says copying, sharing, uploading, or resale requires written permission; printed copies are limited to the buyer's household or students personally taught by that buyer. The Drive link grants access to inspect the file, not GFIELD publication rights. Do not import its text, examples, problems, answer key, diagrams, or page images into the repository or private item pack without a separate rights decision. Its same-day drill pairing is an editorial option, not a mandated daily workload or an automatic advancement rule. Only the source's scope and high-level teaching pattern were recorded here; no product content, route, or assessment changed.

## User-provided elementary textbook roadmap — 2026-10-21

The user supplied a `usamomnotes` Grade 3–6 roadmap (comments dated 2026-01-10) and a 2026-01-25 reply comparing Beast Academy with Singapore Math. Its useful common principle is to ask learners to interpret a word problem, table, graph, or diagram and explain *why* a method works before increasing pace. The examples progress from Grade 3 operations and reading word problems, through Grade 4 visual/table interpretation and Grade 5 targeted weakness practice, to Grade 6 consolidation and familiar test formats. Spectrum, Math Mammoth, Singapore Math, IXL, and Beast Academy are author-suggested resources, not verified endorsements, required purchases, or approved content sources.

Use this as a teacher conversation prompt: check which representation or explanation breaks down, and select short, sustainable practice from observed evidence. The post's five-problems-per-day suggestion and Grade 6 “no new material” advice are illustrative, not fixed GFIELD workload or placement rules. The reply describes Beast Academy as an optional reasoning challenge and Singapore Math as a concept sequence; this is one educator's experience, not a universal learner fit or a mandate to combine books. For the current Grade 7 `7.NS.A` work, preserve the locked diagnostic and teacher-confirmed learning plan; ask students to explain rational-number operations and representations when appropriate, without importing third-party exercises or automatically assigning a resource. No product route, assessment, or pace rule changed from this reference.

## User-provided Grade 8 advanced-track roadmap — 2026-10-21

The user supplied a 2025-02-27 `math_in_depth` post titled “Digital SAT Math 800을 목표로 한 단계별 학습법 (4) 8학년 편.” It describes an accelerated path through Algebra 2, deeper geometry, AMC 10/12 and AIME problem solving, and SAT/PSAT practice across four three-month blocks. The useful learning-process ideas are to connect algebra with geometry, explain why a method works, compare multiple solutions even after a correct answer, analyze errors, and practice accuracy under time limits when the learner is ready. Keep school mathematics, contest preparation, and SAT/PSAT preparation as separate goals and evidence streams.

Treat Algebra 2 in Grade 8, AIME preparation, daily/weekly schedules, ten years of past papers, and the suggested books as examples for an individually reviewed advanced path, not grade-level requirements or automatic assignments. The post's Grade 9 Pre-Calculus and AIME predictions, and its SAT 800 framing, are not outcome guarantees. Its advice about school Geometry placement is the author's recommendation, not a GFIELD placement rule; any course decision needs the actual school sequence, demonstrated prerequisites, learner interest/workload, and teacher/family review. Review rights before using third-party books or contest papers. This reference does not accelerate the current locked Grade 7 `7.NS.A` diagnostic, alter its item scope, or change any student-facing route or pace rule.

## Inferred Grade 9 bridge proposal — 2026-10-22

This is a Codex inference connecting the user's Grade 7, 8, and 10 posts, **not** a Grade 9 post supplied by the user or an official grade-level curriculum. For a learner whose prior work actually supports an accelerated path, a possible sequence is: months 1–3, review Algebra 2 functions/equations and repair geometry proof gaps; months 4–6, connect coordinate geometry, similarity, right-triangle trigonometry, and function representations; months 7–9, try mixed AMC 10/12 reasoning and, separately, introductory SAT/PSAT questions by measured domain gaps; months 10–12, use cumulative explanations, error analysis, and selected timed practice to decide with a teacher whether Pre-Calculus is appropriate. The four blocks are a planning conversation aid, not fixed durations or mandatory exam preparation.

This inference follows the Grade 8 post's proposed Algebra 2/geometry work and the Grade 10 post's proposed Pre-Calculus work. [College Board's current SAT Math overview](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview), checked on 2026-10-22, names Algebra, Advanced Math, Problem-Solving and Data Analysis, and Geometry and Trigonometry as separate tested domains; use that taxonomy only for optional SAT gap review, not to equate SAT with a Pre-Calculus course. School course sequencing, actual prerequisite evidence, learner interest/workload, and teacher/family review decide the path. AMC/AIME readiness and SAT scores cannot be inferred from age or this bridge. Nothing here changes the locked Grade 7 `7.NS.A` diagnostic, student-facing route, or progression gate.

## User-provided Grade 10 advanced-track roadmap — 2026-10-21

The user supplied a 2025-03-03 `math_in_depth` post titled “Digital SAT Math 800을 목표로 한 단계별 학습법 (9) 10학년 편.” It proposes Pre-Calculus, AMC 12/AIME, SAT Math, and later USAMO proof practice in four three-month blocks. Useful process ideas include deep understanding of functions and trigonometry, number-theory/combinatorics reasoning, proof-writing, timed practice after concept work, and review of errors. Keep school coursework, competition results, and SAT practice separate; any advanced path requires evidence of prerequisites, learner interest/workload, and teacher/family review.

The post's AMC 12 `130+`, summer SAT `800`, AIME qualification, USAMO, suggested books, and weekly volume are aspirations, not GFIELD cutoffs, promises, or automatic assignments. In the [MAA's 2026–27 US/Canada AIME guidance](https://maa.org/maa-invitational-competitions/) checked on 2026-10-21, AIME qualification comes from AMC 10/12 performance: eligible students need AMC 10 `100+` or AMC 12 `85+`, plus other eligibility conditions. Thus `130+` is the post's stretch target, not that cycle's official AIME threshold. MAA also says 2027 USAMO/USAJMO selection is primarily based on AIME scores; confirm the applicable cycle and region before any operational claim. Third-party test papers and books need rights review before reuse. This reference does not change the locked Grade 7 `7.NS.A` assessment or any student-facing route or pace rule.

## Product direction

GFIELD Math is a student/teacher system that connects diagnosis, domain analysis, concept learning, clinic practice, printable unit workbooks, rechecks, and teacher-reviewed progression. It covers US school mathematics and keeps competition pathways such as SASMO, Math Kangaroo, AMC 8, AMC 10, and AMC 12 distinct from course placement. It must not present a school-specific progression rule as an official US national cut.

Public student practice may contain original GFIELD-authored content. Private diagnostics, answer keys, student records, source originals, and restricted contest assets must not be published from the static site.

## Current release state

- Grade 6 public-learning inventory is complete as of main merge `f6979fb403ccb87908bf6975c793719814a67b3e` through pull request [#212](https://github.com/docssam1/lete-on/pull/212). The home and course map now state the exact public boundary: ten concept lessons and nine verified unit workbooks (`6.RP.A`, `6.NS.A`, `6.NS.B`, `6.NS.C`, `6.EE.A`, `6.EE.B`, `6.EE.C`, `6.G.A`, `6.SP.A`). The `6.SP.B` concept remains available, but it has no released workbook. The 42-item diagnostic and automatic assignment remain independently reviewed and are not student-operational.
- `6.NS.C`: merged to `main` in `18eabffade549c0b07721d3bbb82fa01968316ed`. Public student and teacher routes, mobile layout, A4/Letter PDFs, and completion-gated recheck were verified.
- `6.EE.A`: merged to `main` in `1c5f8c8e13a16f4d141f781c3dcc9e8b2541b67c` through pull request [#199](https://github.com/docssam1/lete-on/pull/199). The HTML generator, 390px mobile view, student Korean A4 print, teacher Simplified-Chinese Letter print, completion gate, and live routes were verified. Visible numeric fractions now render as accessible stacked MathML while slash-form response input remains accepted.
- `6.EE.B`: merged to `main` in `d05e61d84cd8e5fa260cbd83f058d5fc8f390c3d` through pull request [#200](https://github.com/docssam1/lete-on/pull/200). Pages deployment run `34358815421` succeeded. The live Korean student 390px route has 12 pages, 36 response controls, no teacher content, and no horizontal overflow; the live Simplified-Chinese teacher Letter route has 20 pages, 36 keys, no student controls, and eight solution rays. The old clinic key stays locked, while the unit key opens its eight-item recheck. Context variables remain identical across prompts and visual models, and every recheck page uses the recheck heading. Student Korean A4 (12 pages) and teacher Simplified-Chinese Letter (20 pages) browser-print exports were rendered and visually inspected with no overflow, clipping, or answer-boundary leak.
- `6.EE.C`: merged to `main` in `be0d4d46eec9bd6f0a23a98d61af0634aec1a908` through pull request [#206](https://github.com/docssam1/lete-on/pull/206). Pages deployment run `34364211182` succeeded. The live Korean student 390px route has 12 pages, 36 response controls, 12 calculated coordinate graphs, no teacher content, and no horizontal overflow; the live Simplified-Chinese teacher Letter route has 20 pages, 36 keys, no student controls, and 12 calculated graphs. The old clinic key stays locked, while the unit key opens its eight-item recheck with one graph. Student Korean A4 (12 pages) and teacher Simplified-Chinese Letter (20 pages) browser-print exports were rendered and visually inspected with no overflow, clipping, or answer-boundary leak.
- `6.G.A`: merged to `main` in `bf17ee9027dc1577c5f66e77656247e1ca7f13d1` through pull request [#209](https://github.com/docssam1/lete-on/pull/209). Pages deployment run `34366562672` succeeded. The live Korean student 390px route has 12 pages, 36 response controls, 36 calculated geometry figures, no teacher content, and no horizontal overflow; the live Simplified-Chinese teacher Letter route has 20 pages, 36 separate keys, no student controls, and 36 figures. The old clinic key stays locked, while `gfield-unit-workbook:6.G.A:v1` opens an eight-item recheck containing its own calculated figures.
- `7.RP.A`: merged to `main` in `854c5c7907e013c3509ab8456aa4bce2b161eaea` through pull request [#215](https://github.com/docssam1/lete-on/pull/215). Pages deployment `34379456747` succeeded. It is the first published Grade 7 unit: 36 original proportional-relationship items (fractional unit rates, proportionality/constant, equation/graph meaning, and multistep percent) plus a separate eight-item recheck. Live Korean student: 12 pages, 144 choice controls, no teacher content; live Simplified-Chinese teacher guide: 20 pages, 72 separate teacher method/observation blocks, no student controls; 390px has no horizontal overflow; A4 and Letter browser-print pages have no overflow. Completion key: `gfield-unit-workbook:7.RP.A:v1`.

## Verified `6.EE.A` contract

- 36 workbook items: 12 expression structure, 12 substitution/evaluation, 12 distribution/equivalence.
- 8 distinct recheck structures.
- Fixed 44-answer ledger plus independent calculation tests.
- Student: 12 pages, 36 response controls, no teacher answers.
- Teacher: 20 pages, 36 separate keys, no student controls.
- Korean, English, Simplified Chinese; A4 and US Letter; 390px mobile with no horizontal overflow.
- Completion key: `gfield-unit-workbook:6.EE.A:v1`.

## Verified `6.EE.B` contract

- 36 workbook items: 12 solution checks, 12 one-step equations, 12 inequalities.
- 8 distinct recheck structures.
- Fixed 44-answer ledger plus a separate BigInt rational recomputation.
- Student number lines show an open boundary but never the answer direction; teacher pages show the exact solution ray.
- Student: 12 pages, 36 response controls, no teacher answers or solution rays.
- Teacher: 20 pages, 36 separate keys, exact solution rays, no student controls.
- Korean, English, Simplified Chinese; A4 and US Letter; 390px mobile with no horizontal overflow.
- Completion key: `gfield-unit-workbook:6.EE.B:v1`; the old clinic key cannot unlock it.

## Verified `6.EE.C` contract

- 36 workbook items: 12 variable-and-rule items, 12 table items, 12 coordinate-graph items.
- 8 distinct recheck structures and a fixed 44-answer ledger plus independent BigInt rational calculation.
- Every graph uses declared rational point data and calculated coordinates; student graphs show given points and their relation line, never a target-answer point.
- Student: 12 pages, 36 response controls, no teacher answer or solution block.
- Teacher: 20 pages, 36 separate keys, no student controls.
- Korean, English, Simplified Chinese; A4 and US Letter; 390px mobile with no horizontal overflow.
- Completion key: `gfield-unit-workbook:6.EE.C:v1`; the old clinic key cannot unlock it.

## Verified `6.G.A` contract

- 36 workbook items: 9 composition/decomposition and area, 9 fractional-edge prism volume, 9 coordinate-plane distance/area, and 9 nets/surface-area items.
- 8 named recheck structures and a fixed 44-answer ledger plus an independent BigInt geometry calculation: shoelace area, formula area, volume, coordinate distance, and surface-area checks.
- Coordinate figures use declared point and segment models. SVG grid, axes, points, segments, and polygons are calculated through the existing shared geometry renderer; no coordinate positions are hand-drawn.
- Student: 12 pages, 36 response controls, no answer or teacher solution block.
- Teacher: 20 pages, 36 separate keys, no student controls.
- Korean, English, Simplified Chinese; A4 and US Letter; 390px mobile with no horizontal overflow.
- Completion key: `gfield-unit-workbook:6.G.A:v1`; the old clinic key cannot unlock it.

## Tests and known blockers

- Focused `6.EE.C` code/browser checks passed: 4/4 content checks and 3/3 dedicated browser checks.
- Focused `6.G.A` code/browser checks passed: 4/4 independent content/answer checks and 4/4 browser checks, including 320px/390px, student/teacher boundary, completion recheck, and print overflow.
- Full Node suite after `6.G.A`: 373 total, 364 passed, 9 failed. Its nine known failures do not overlap the unit: two stale Number Magic count assertions and seven private Grade 6 runtime checks that require the absent private authoring directory.
- The 10 observed existing failures do not overlap this workbook: two stale Number Magic count assertions and eight private Grade 6 runtime/browser checks that require the absent private authoring directory.
- The public-exposure audit still reports the existing `hsmiddle/data.js` student-record bundle. This is outside the Boarding School Math change and must not be silently edited here.
- No GitHub checks are configured for pull requests #199 or #200; local evidence is therefore required.

## Exact next sequence

1. Check `git fetch origin`, current branch, clean state, and whether `main` advanced.
2. Treat `unit-workbook.html` plus its shared data and renderer as the product source. Screen captures and any browser-print exports are QA artifacts, not separate authoring sources.
3. `6.EE.B`, `6.EE.C`, and `6.G.A` are released. Preserve their proof rather than redoing it without a code change.
4. The Grade 6 inventory is complete: nine verified 36-item workbook routes are public; `6.SP.B` has no released workbook and must remain accurately disclosed. `7.RP.A` is the only published Grade 7 workbook. `docs/GRADE7_NS_A_AUTHORING_GATE.md` is the approved pre-authoring boundary for the next cluster, `7.NS.A`; its student content remains locked until the source ledger, answer verification, representation, student/teacher, mobile, and print gates are complete. Every other Grade 7 cluster remains `locked-pending-skill-and-item-review`. Use `SOL 울트라` for original authoring and independent answer verification, then use `TERRA 높은` for integration, responsive/print QA, deployment, and live verification.

Do not call a unit complete merely because its code or pull request exists. Completion requires exact-answer verification, student/teacher separation, mobile and browser-print rendering, inspected print exports, merged remote SHA, successful deployment, and live URL checks. PDF files are QA exports from the same HTML generator, not a second authoring source or the primary product.

## 2026-10-29 Grade roadmap comparison pass

The roadmap now has an optional “두 학년의 배움 나란히 보기” comparison. It compares the selected grade’s curriculum example with another Grade 3–10 plan: the grade theme, school/contest/SAT tracks, and concept bridge. Grade 9 remains visibly marked as inferred. This is a curriculum-plan comparison only; it does not compare student scores, infer a measured grade, assign placement, or unlock the private Grade 7 screener. The comparison stacks on 390px and prints only after a second grade is selected.

Verification: `boarding-grade-roadmap.test.cjs` and `boarding-roadmap-browser.test.cjs` pass 10/10. The browser check includes grade 8 vs. inferred grade 9, no horizontal overflow at 390px, mobile stacking, and print view with the select control hidden. Manual 1440px and 390px captures were inspected at `/Users/docssam/Documents/Codex/GFIELD-Hermes/state/mac-continuation-20261017/qa-boarding-20261017/grade-comparison-20261029/`. The working tree remains local; no push, merge, or deployment occurred.

The private Grade 7 NS.A draft remains revision 11, 18 items, locked. Its separate, answer-free responsive/print QA and Claude Max visual-review record is outside Git at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-nsa-20261017/private-layout-qa-revision11-20261029.md`. This does not satisfy item-level math, rights, screen-reader, or release gates.

## 2026-10-29 AMC preparation practice follow-up

The Grade 7 optional contest link now opens the GFIELD-authored AMC 8 scope-practice set. It is a Grade 6 concept-bridge set of 10 questions, so the product calls it topic practice rather than a Grade 7 or official AMC diagnostic. Manually entered external-paper results remain a separate flow.

The student practice record now reports only counts and item-by-item first response/retry counts. The browser analyzer no longer emits axis totals, readiness bands, strength/priority axes, or misconception labels; local practice-summary sanitization also drops the obsolete percentage and band fields. The public screen does not give domain diagnosis, next-course recommendations, score conversion, award/qualification estimates, or grade placement. Teacher preview hides the student response panel. These changes keep the existing 30-item pilot-bank release gate locked.

The proposed independent AMC diagnostic gates and current MAA scope reference are in `docs/AMC_COMPETITION_DIAGNOSTIC_GATES_2026-10-29.md`. Claude Max reviewed the 10-item design and highlighted the small and uneven domain sample, Grade 6-to-7 validity gap, and absence of field-test evidence. A formal contest diagnostic remains future work: build a Grade 7 item bank, complete independent math and language review, conduct a consented pilot, set and validate reporting rules, and approve privacy/security and release controls. AMC 10/12 remain separate future item-bank work.

Verification for this follow-up: 27 focused competition-practice analysis/browser, Grade 7 roadmap, and local-record tests cover the change. The checks include the 6th-grade bridge disclosure, Grade 8 hiding, Korean/English/Chinese contest-neutral copy, two-column results at 390px and in print, teacher/student separation, local-record sanitization, and the absence of aggregate diagnosis fields. Claude Max performed an independent design critique and a read-only code re-review. Local source only; no push, merge, or deployment.

Current next step: continue review of the locked private Grade 7 AMC 8 candidate pack. The 42-item, seven-axis English/Korean draft is stored outside Git at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-amc8-20261029`; item content, keys, and review files remain private. Coverage review R9 led to redesigns addressing overlap and missing direct graph interpretation; full-bank Opus review R10 found no critical key issue and its wording/rationale/metadata findings were corrected. Follow-up R11/R12 corrected D04 pictograph terminology, team/choice label collision, symbol terminology, and ascending numeric options; D04 is now version 0.4.0-draft with key C. Static preflight passes for 42 locked items, seven axes × six, 14 items per intended difficulty, and four bilingual options per item.

The R6 teacher-review order was recalculated after D04's key position changed. It contains all 42 candidates once, with 6 per axis overall, 3 per axis per half, 2 per axis per 14-item third, and key positions A/B/C/D = 10/10/11/11 (each position occurs 3–4 times per third). The latest Claude Max sequence audit accepted the private order and noted mild patterns: four 12-item axis gaps, two G items close together near the midpoint, and C absent from the final eight items. These are not scoring or validity evidence. An audit-input improvement now binds each key to its item ID in the private order metadata; a follow-up check returned no output. Claude Max R13 re-solved D04 and found no remaining item issue. The blind review packet and separate mapping were regenerated from this R6 order and statically checked for 42 temporary IDs, 336 choices, and no keys, permanent item IDs, solutions, or rationales.

The private list-first workbench was rebuilt. Prior browser/print artifacts cover an earlier order/content version; fresh R6 visual screen and A4 print checks are still outstanding. Candidate remains locked. Human independent math and native-language review, item-level similarity/rights review, a consented pilot, and validated reporting gates remain pending. Public practice output stays item-only; do not use Grade 6 bridge results as Grade 7 evidence. No AMC score, award, qualification, readiness, or grade-placement comparison is in scope until separate validity evidence and approval exist.

## 2026-10-29 post-commit Grade 7–9 comparison and contest-review recheck

The curriculum comparison remains explicit about its scope: it compares two grade-plan examples, and marks Grade 9 as inferred; it does not compare a learner's measured grade, scores, or placement. The optional contest screen remains a manual review of externally marked paper responses, with small-sample and per-domain attempt thresholds; it does not generate an official contest score or readiness level.

Fresh verification after commit 3e84a5dec: boarding-grade-roadmap.test.cjs plus boarding-roadmap-browser.test.cjs passed 12/12, covering Grade 8 vs. inferred Grade 9 comparison, Grade 7 path, manual competition entry, keyboard use, and responsive widths. paper-review-analysis.test.cjs plus competition-paper-review-browser.test.cjs passed 8/8, covering per-item marks, blank/unmarked distinction, contest format changes, minimum classified-attempt comparison, and phone reflow. Captures of the Grade 8 / Grade 9 comparison are stored at /Users/docssam/Documents/Codex/GFIELD-Hermes/state/mac-continuation-20261017/qa-boarding-20261017/grade-comparison-20261029/grade8-vs9-1440-review.png (1440×2857) and .../grade8-vs9-390-review.png (390×4682).

The locked Grade 7 AMC candidate pack remains a separate, unvalidated assessment project. These product tests do not satisfy its independent human math/language review, rights check, pilot, or current private-workbench browser/print review.

## 2026-10-29 private AMC candidate pilot-plan preparation

The private Grade 7 AMC-topic candidate remains locked and outside Git at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-amc8-20261029`. A separate pilot-study plan draft v0.5 now outlines staged cognitive interviews, administration dry run, and a later exploratory item pilot. It does not authorize recruitment, learner administration, grading, placement, score reporting, or diagnostic use. Claude Code CLI under the user's Claude Max subscription (Opus selector; subscription usage, not a separately billed API call) reviewed v0.1–v0.4. Its findings prompted revisions to intended-use limits, translation/versioning, staged approvals, consent/privacy, independent staffing, response-state handling, prior-exposure flags, and small-cohort disclosure controls. Claude Max R5 review of v0.5 is still in progress.

Before Stage A/B, the school must assign study owners and obtain applicable privacy/legal/ethics decisions, human content/language and rights reviews, consent/assent materials, and approved data-flow and disclosure procedures. Stage C requires its own frozen bank/data dictionary, sample and analysis plan, consent, hashes, and approvals after Stage A/B. No external AI may receive learner data or private items absent separate approval. This research plan does not establish validity or permit a score, grade comparison, AMC readiness, award/qualification prediction, or placement. Fresh private workbench browser/A4 print review and independent human review remain outstanding.

## 2026-10-30 private AMC pilot-plan continuation — supersedes the Oct 29 draft status above

The private Grade 7 AMC-topic candidate remains locked outside Git at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-amc8-20261029`. Its private staged pilot methods draft is now v4.5. Claude Code CLI used the existing Claude Max subscription with Opus; this was subscription usage, not a separately billed Anthropic API call. The R23–R33 read-only review sequence closed with R33 reporting no remaining material gap in its targeted consistency audit of v4.5 against R32. This does not constitute school, legal/privacy, external ethics, rights, independent math/language, or assessment approval.

No recruitment, screening, learner administration, grading, score interpretation, contest readiness, grade comparison, placement, diagnostic reporting, or release is authorized. Do not copy item text, keys, solutions, rationales, or private reports into this repository. Before any participant contact, all named owner, consent, ethics/privacy, rights, content, language, measurement, and platform gates remain open. Fresh browser and A4 print inspection of the current private workbench/order is also outstanding; the older private QA artifacts do not cover the current order.

Next work: inspect the current private workbench in browser and A4 print, record findings privately, then continue only through the documented human approval and feasibility gates. Local-only work; no push, merge, upload, or deployment occurred.

## 2026-10-30 workbench visual-QA access note

Source inspection confirms the private review workbench and R6 manifest were rebuilt on Oct 29; the HTML labels the 42-item R6 copy private/locked and contains an A4 print template. CUA refused to open the private `file://` page under its browser security policy, which prohibited alternate-surface and indirect workarounds. No current responsive interaction or rendered A4 inspection was completed. Requested user-provided desktop/390px screenshots and A4 PDF for review. This does not change the candidate lock or any approval gate.

## 2026-10-30 Grade 11–12 roadmap extension

The public roadmap now covers Grades 3–12. Grades 11–12 have four concept stages, four explicitly inferred annual checkpoints, and side-by-side grade-plan comparison. Their content starts from the actual school transcript/course catalog and prerequisites; no universal Algebra 2 → Precalculus → Calculus order is assumed. AMC 12 appears as optional for Grades 11–12, while AMC 10 is absent; current age/grade eligibility remains subject to MAA's official cycle rules. SAT remains optional and does not produce a readiness band.

Basis: Common Core high-school conceptual categories organize content as Number & Quantity, Algebra, Functions, Modeling, Geometry, and Statistics & Probability and explicitly note that functions cross traditional course boundaries; these standards do not assign those topics to a single grade sequence. MAA official eligibility is grade- and age-based, so examples must not be mistaken for authorization. Public sources checked 2026-10-30: https://www.thecorestandards.org/wp-content/uploads/Math_Standards.pdf and https://maa.org/student-programs/amc/ .

Verification: `boarding-grade-roadmap.test.cjs` 7/7 and `boarding-roadmap-browser.test.cjs` 15/15; includes the 390px view, Grade 10 vs. 12 plan-comparison flow, source labels, and AMC 12-only choice for Grades 11–12. Syntax and whitespace checks pass. Claude Max Opus read-only review was attempted twice against public roadmap code/diff but returned no output; do not claim independent Claude approval. Local only, no push or deployment.

### High-school course comparison follow-up

The evidence-entry course chooser adds school-dependent Calculus, Statistics, and Discrete Mathematics. It preserves only the explicitly selected current/target pair and no longer disables targets based on a single linear course ordering. Grades 11–12 domain score summaries retain only the broad report-entered category/value; the Grade 6 cluster ID appears only for Grade 6. The saved-record contract accepts null cluster IDs and still restores ISEE's two reported stanines separately.

Verification: `external-math-evidence-engine.test.cjs`, `assessment-entry-browser.test.cjs`, and `gmap-local-learning-record.test.cjs` passed 30/30. Grade 12 Algebra 2→Statistics, the optional calculus/statistics choices, absence of inserted intermediate courses, Grade 6-only cluster mapping, local save, and historical behaviors pass. Current focus is still descriptive record comparison, not a standardized high-school level, readiness band, or official course-placement decision. Claude Max CLI returned no review response on two sanitized public-source attempts, so no independent review is claimed.

### Contest-record storage copy clarification

The roadmap's aggregate-entry header now says that values entered on that screen are not saved and distinguishes them from the locally stored summary created in item-by-item review. The saved-record panel names that source explicitly. No storage behavior changed; this corrects the copy where the two separate flows appeared contradictory.

Verification: focused roadmap, browser, Grade 7 workbook, screener-plan, scoring-readiness, and role-separated report tests passed 47/47; `git diff --check` passed. Browser coverage confirms aggregate entry leaves the locally stored item-review history untouched. Claude Max Opus was given the sanitized diff for read-only review but returned no response; no independent Claude sign-off is claimed. Local-only; no publication or sync.

### Roadmap visual review follow-up

Inspected Grade 7 roadmap, side-by-side grade comparison, and contest-record section in a 1440×1000 browser capture. The footer links retained browser-default blue underlines and broke the page's visual system. They now use the roadmap's muted ink color and show the GFIELD purple on hover. No navigation, comparison, or scoring behavior changed.

Verification: `boarding-grade-roadmap.test.cjs` and `boarding-roadmap-browser.test.cjs` pass 23/23, including the footer style assertion, Grade 7 path behavior, same-source MAP comparison, and mobile/tablet layouts. No horizontal overflow at 390px or 320px. `git diff --check` passed. Local-only; no publication or sync.

### Grade 7 NS.A teacher next-step draft

`assessment/grade7-ns-a-teacher-next-step-plan.js` accepts a validated teacher projection and caller-supplied `7.NS.A` focus IDs. This local draft does not authenticate the caller, assert teacher confirmation, bind to a learner attempt, or resolve a workbook resource. It labels selection provenance as unverified, includes only non-identifying blueprint metadata and locale, and emits no resource ID or URL. A sufficiently observed focus waits for authenticated teacher review; a focus below the planned two-observation minimum requests more evidence and remains unavailable. Automatic prescription, student assignment, and release stay false or locked. The authenticated server adapter, reviewed resource catalog, new screener items, and student route remain pending.

Verification: the public roadmap/workbook browser regression passed 44/44. After the Claude Max review fixes, the focused screener plan, analysis, scoring-readiness, and report-projection tests passed 22/22; `git diff --check` passed. Claude Max Opus read the sanitized public diff in read-only mode and flagged the guessable pre-auth resource identifier, caller-supplied selection being called teacher-confirmed, weak array element typing, and missing locale/blueprint context. No private diagnostic item content was sent. Local only; no upload, publication, or sync.

### Contest practice eligibility clarification

The roadmap's AMC options are age- and grade-bounded learning suggestions only; they do not evaluate official eligibility. The selected contest guidance now sends AMC users to the current MAA cycle rules (which include age requirements) and other contest users to their organizer's current rules. The manual grouped score form explains that the learner/teacher classifies items and that its descriptive rates do not determine an achievement band, eligibility, award, or qualification.

Verified against the current MAA AMC overview on 2026-10-30: https://maa.org/student-programs/amc/ . `boarding-grade-roadmap.test.cjs` and `boarding-roadmap-browser.test.cjs` passed 22/22; whitespace check passed. Claude Max Opus was attempted in read-only mode with these public excerpts supplied directly, but it returned no review; don't claim Claude review approval. Local only; no upload, publication, or private-item access.

### Grade roadmap quick navigation

Added a sticky section shortcut bar to the public Grades 3–12 roadmap: Growth Map, Monthly Plan, Grade Comparison, and Contest Records. Links jump to their section, the visible location follows scrolling, and target scroll margins account for the sticky bar. Existing sections remain in their original single-page flow.

Visual check: Grade 7 page at 1280×900 and 390×844; both fit the viewport and the new desktop/mobile top views were inspected. Existing GFIELD design rules and local UI/UX Pro Max responsive/accessibility results were applied. The separate `lete-on-voice-fcs/math-skill-map` reference repo was read-only and unchanged. Unit and browser coverage passed 23/23, including link destinations, active location, destination offset, 390px overflow, and prior grade/assessment interactions. The current local Claude Max Opus review attempt returned no output; no review approval is claimed. No publish or deployment.

### 2026-10-30 contest review and grade-plan comparison clarity

Claude Max Opus reviewed only the public roadmap and contest-paper review artifacts supplied on stdin. Its critique identified useful safeguards and UX gaps: plan examples could read as grade norms, early grades lacked an explicit contest-plan source row, paper review did not show the missed item numbers, tied domain rates selected one arbitrarily, and saved-summary copy overstated what was or was not stored. The critique was treated as advisory and checked against the full local files.

Implemented locally: the paper review lists every directly marked wrong or blank question with its selected domain and available wrong-answer reason; area-rate comparisons now retain all tied lowest areas and show correct/attempted counts, while blanks remain separate. Labels state that domain tags are user-selected and the small sample is not a learning-level decision. The report focuses the result heading without making the whole report a competing live region. Saved-summary copy now names the answer and aggregate data retained, including that AMC 8 raw score can be inferred from the saved correct count; partial entries are labeled, and a duplicate save is disabled until the report changes. Saved data still excludes item numbers and individual responses.

Grade comparison now labels Grades 7, 8, and 10 as accelerated learning examples rather than school-grade norms; Grade 9 remains explicitly inferred. Grades 3–5 comparison columns state that the source plan does not specify a contest-preparation track instead of implying contests are unavailable.

Verification: focused paper-review analysis, browser, local-record, grade-roadmap model, and roadmap browser tests passed 55/55. Desktop and 390px screenshots of the updated contest review were visually inspected; existing GFIELD colors, spacing, keyboard focus, and responsive layout were retained. `git diff --check` passed. Claude Code CLI used the existing Claude Max subscription, not a separately billed Anthropic API call. Local-only; no upload, publish, or deploy.

### 2026-10-30 blank-response review cues

The manual paper-review form now distinguishes wrong-answer reasons from self-reported blank-response reasons (time shortage, skipped, or could not start). These cues affect only the live review and item list; the saved local summary still contains only the pre-existing aggregate fields and wrong-answer reason counts. Each reason summary appears only when that response state is present. Mobile controls use a short option label and keep the domain and reason side by side; status changes update the control's visible and accessible label. Invalid status/reason combinations are rejected with a field-specific message.

Claude Max Opus reviewed the sanitized public diff and found mobile blank-row layout, storage-boundary evidence, empty-state noise, terminology, and select-label risks. The implementation was updated and regression-tested. The Claude Max re-review command then stalled without returning content and was interrupted; no second-review approval is claimed. The direct save-flow browser assertion verifies blank reason labels are absent from local storage.

Verification: paper-review analysis, contest browser, local-record, Grade 3–12 roadmap model, and roadmap browser suites passed 58/58 before the final empty-state adjustment; the focused browser suite passed again afterward. A 390px question-row capture and report-reason capture were visually inspected; the domain/reason controls sit side by side and the blank-only report no longer shows an empty wrong-reason section. `git diff --check` passed. This remains a manually entered post-paper reflection, not an ability or qualification diagnostic. Local-only; no upload, publish, or deploy.

The review report now links to the selected grade's roadmap at the grade map section. The link is populated only after a report is generated, names the selected grade, and has an accessible description clarifying that the review does not determine grade level. Changing the grade clears the current report, so it cannot leave a stale roadmap link visible. Claude Max's advisory review led to these safeguards and a request for stronger runtime link tests. Its follow-up invocation stalled and was interrupted; no re-review acceptance is claimed.

Verification after the roadmap link change: the full paper-review analysis, contest browser, local-record, Grade 3–12 roadmap model, and roadmap browser suites passed 58/58. Browser checks cover Grade 7 and Grade 9 URLs, generated link text, its accessible description, and clearing a visible result when the selected grade changes. `git diff --check` passed. Local-only; no push, upload, publish, or deploy.

A follow-up browser test now clicks the selected Grade 9 result link and confirms the roadmap opens at `#grade-map` with the Grade 9 heading. Competition and roadmap browser suites pass 31/31; the complete five-suite set previously passed 58/58 before this additional case. Local-only, no push or deployment.

The click-through check also exposed a conflicting 20px scroll margin under the 56px sticky section bar. Grade-map and route sections now reserve 72px, and the test verifies the linked heading settles below the sticky navigation. Competition and roadmap browser suites pass 31/31 after this adjustment.

## 2026-10-30 Grade 7 NS.A checkpoint refinement

The public Grade 7 roadmap now breaks 7.NS.A into four learner-explainable checks: rational addition/subtraction on a number line and additive inverses (7.NS.A.1), multiplication/division properties and division by nonzero values (7.NS.A.2), fraction-to-decimal terminating/repeating form (7.NS.A.2d), and contextual problems using all four operations (7.NS.A.3). The selected NS.A stop links to the official CCSS strand and FlippedMath Units 2–3; both links open safely in new tabs. Other roadmap stops do not show these references.

Verification: `tests/boarding-grade-roadmap.test.cjs` and `tests/boarding-roadmap-browser.test.cjs` passed 25/25 using the bundled Node.js runtime and Playwright. Coverage includes all four checks and links, 320px vertical reachability, 390px overflow, keyboard selection, and cross-grade interactions. `git diff --check` passed. Claude Code CLI review was requested through the existing Claude Max subscription in read-only mode; no review result has been received yet, so do not claim acceptance. This refines a roadmap/checkpoint, not a scored diagnostic or grade placement. Local-only; no publish, upload, or deployment.

The NS.A checkpoint list now shows the individual standard code beside each prompt (`7.NS.A.1`, `.2`, `.2d`, `.3`) so a teacher can map a response to the standard strand at a glance. Browser assertions cover the displayed codes as well as the question text. The same 25/25 roadmap model/browser tests passed after this addition; local only. Claude Max read-only review attempts returned no substantive output and are not treated as approval.

## 2026-10-30 Grade 7 workbook availability correction

The current `7.NS.A` workbook source identifies itself as an original public unit workbook with public publication rights. Its student route is linked from the roadmap as a 36-question practice workbook; prior roadmap copy incorrectly called this workbook a review preview. The selected Grade 7 roadmap and workbook section now distinguish available practice from the separate diagnostic, which remains under review. The workbook's own scope notice says it cannot determine placement or promotion. This corrects local product copy and routing only; no deployment or live release is claimed. Older handoff lines that call the workbook itself a review preview are historical and superseded for the current local branch.

Verification: Grade 3–12 roadmap model/browser suites plus the complete Grade 7 NS.A workbook contract passed 35/35. Browser coverage follows the roadmap link into the workbook and checks the no-placement scope notice. `git diff --check` passed. No private screener content was accessed or exposed.

## 2026-10-30 Standard-focused 7.NS.A practice

Each coded checkpoint on the Grade 7 roadmap now opens the existing student workbook filtered to matching standards. The workbook has an “all standards” reset, preserves the standard in the URL, recalculates visible question counts and progress for the current filter, and prints the selected subset with its standard code on the cover. Filtered practice never unlocks the full-unit recheck; that still requires all 36 workbook items to be correct. The exact public-workbook coverage is 18 items for 7.NS.A.1, 14 for 7.NS.A.2 (including .2d), four for .2d, and four for .3. These overlapping standard totals describe practice coverage, not diagnostic weight or mastery thresholds.

Verification: the Grade 3–12 roadmap, Grade 7 workbook, and shared workbook browser suites passed 82/82. Coverage follows the roadmap's .1 link into 18 matching items, solves that filtered set, confirms the full recheck stays locked, clears the filter to all 36, and checks 320px mobile plus filtered A4 output. A standard with no recheck items shows a clear empty state, hides the meaningless progress counter, disables printing, and returns to the full recheck when reset. All pre-existing Grade 6–7 workbook and print cases passed. Static query-string versions were bumped for edited scripts. No diagnostic scoring or learner placement was added.

### 2026-10-30 Claude Max follow-up review for standard-filtered practice

Claude Code CLI used the existing Claude Max subscription for read-only public-code reviews. It identified that a standard-filtered recheck could be mistaken for the complete eight-item recheck, that empty-state announcements and print affordance needed work, and that standard links lacked 44px sizing/focus treatment and route coverage. The follow-up review found that print pages did not repeat the selected standard, filtered unit practice could look like the entire unit, filtered headings displaced the original section names, and English/Chinese copy and live-region insertion needed improvement. Resolved these findings: cover and repeated practice-page labels now show the exact standard and whether the output is filtered practice or a partial recheck; section headings are retained; Korean, English, and Chinese scope labels are explicit; an already-present live status announces the empty state; the print button describes why it is unavailable; the labelled language, paper, and standard selects use their localized visible names; standard links have 44px targets and keyboard focus indication; all four roadmap links are followed into a populated matching workbook. The parent-standard suffix expression handles multi-digit numbers. Both reviews were read-only; no private diagnostic content was supplied.

The third Claude Max review found that the page-kicker CSS capitalized the lower-case `d` in `7.NS.A.2d`, and that filtered workbook concept and answer-sheet pages also needed the selected scope. A follow-up now prints a dedicated scope label with the exact standard on each filtered concept, practice, and answer-sheet page; the cover states the full scope directly after its subtitle. Standard-code case is preserved, and the original recheck section title stays with a localized partial-scope suffix. The fourth review confirmed those findings fixed and identified a late-font callback race plus a label position too close to the paper edge. Those are fixed by guarding callbacks to the latest render and moving the label into the printable page area. The fifth review found possible mobile label overlap and duplicate empty-state speech when focus moved to the main region. Mobile labels now use normal flow, empty results keep keyboard focus on the filter, and the status announces only on a real message change. The cover scope is read before its fields; page scope labels appear before the headings that follow. A CSS cascade issue that defeated the intended page-label positioning was found by real bounding-box checks; the page-child selector now wins, the Letter label is raised to clear its tighter page padding, and screen labels are verified not to overlap. The sixth review identified that 601–800px screens still used the narrower page padding and that the concept page needed to distinguish its full-unit scope from filtered practice. The screen-flow breakpoint now covers 800px, concept pages explicitly say concepts cover the full unit while only practice is filtered, and browser coverage asserts the localized explanation on an empty recheck tab. A further Claude Max review found no blocking issues and suggested checking the first width above the 800px breakpoint and Letter page overflow. Testing exposed an overflowing Letter recheck page. The Letter-specific compact layout is now limited to the actual Grade 7 NS.A recheck cards. Later review prompted explicit confirmation that Letter mode is active, a required nonempty check that the selected subset includes vertical number lines, SVG-to-container clipping checks, and separate coverage for the complete eight-item Letter recheck. These checks pass along with the 320px, 700px, 800px, 801px, and 840px layouts. Final Claude Max review then identified stale-ready and vertical-label legibility gaps: rendering now forces layout and loads the print heading font before publishing the render-complete paper marker; the browser tests also force layout before awaiting print fonts. Letter rechecks use two items per page so the vertical number-line SVG keeps a readable 55mm height; the student Letter edition gains pages only for the recheck mode. Filtered and full rechecks are measured in both Korean and English, including all eight item IDs and SVG text bounds with a minimum rendered label height. The focused Letter test passes 1/1. The final roadmap/workbook suite passes 86/86 after the print-font, accessibility, and Letter-layout changes; `git diff --check` passes. Local-only; no push, upload, publish, or deployment.

## 2026-10-30 comparison and contest-evidence review

Claude Code CLI on the existing Claude Max subscription performed a read-only review of the public academic comparison and contest evidence flows. It found and this continuation fixed three concrete issues: the Grade 6 “problem solving and reasoning” score was incorrectly tagged to CCSS `6.G.A`; a malformed practice record with `solved=true` and no responses could inflate solved totals; and legacy decimal MAP RIT values could render a long floating-point artifact in the difference. Reasoning is now left unmapped to a single CCSS cluster, “solved” requires at least one recorded response, and RIT differences are rounded to one decimal place. A follow-up also makes the user verify both RIT records belong to the same learner before interpreting their arithmetic difference. The manual contest-review ranking remains explicitly limited to answered items, with unanswered counts shown separately. No private diagnostic candidate, answer, or rubric was opened.

Verification: external assessment evidence, public competition practice analysis, and Grade 3–12 roadmap browser tests pass 32/32 using bundled Node and Playwright. `git diff --check` passes. A broader Claude invocation stalled without returning review content and was interrupted; the shorter public-code review reported no blocking issues beyond the three fixes above. Local changes only; no API key, paid API call, upload, publish, or deployment.

## 2026-10-30 Grade 7 competition diagnostic pilot gate

Added `docs/AMC8_GRADE7_PILOT_PROTOCOL_DRAFT.md` as a reviewable, pre-execution plan for moving toward a Grade 7 competition-math diagnostic. It treats MAA AMC 8 only as a public scope/format reference; GFIELD selected the Grade 7 scope and has no stated MAA affiliation or endorsement. It does not claim AMC score equivalence, qualification prediction, placement validity, or validated achievement bands. Existing private candidate items remain unopened and excluded.

The draft defines gates for pre-registration and ethics/privacy review, independent math/language/rights review, cognitive interviews, an approved field pilot, evidence-based score interpretation, and restricted release. It requires named owners, documented jurisdiction and law review, participant permission/assent decisions, data-flow and retention controls, predeclared analysis/severity/privacy thresholds, and an approval record before any student-data collection. A sample-size number or psychometric cut score is deliberately not invented; an assessment specialist must set a precision-based plan before recruitment. If comparison evidence is absent, results stay exploratory and cannot validate a score interpretation.

Claude Code CLI used the existing Claude Max subscription for a read-only review of this public draft. Its concrete corrections were incorporated: separate AMC 8 from AIME claims, clarify MAA's role and the locally selected Grade 7 scope, require ethics/privacy/legal determinations before collection, strengthen child refusal/withdrawal, coded-data and storage safeguards, and make comparator evidence a prerequisite to validation. Official references were checked against MAA's AMC overview, the 2014 testing standards, Korea's current PIPA Article 22-2, FTC COPPA guidance, U.S. FERPA guidance, and HHS Subpart D. Those sources are references for local reviewers, not a legal determination that any one regime applies.

Visual QA also inspected the Grade 7 roadmap, grade comparison, and contest-record review at desktop and 390px mobile widths; no layout defect requiring a code change was found. This turn changed documentation only; code tests were not rerun. `git diff --check` is the appropriate verification. Still required before any operational diagnostic: named independent reviewers, rights decision, responsible ethics/privacy/legal determination, approved collection protocol, actual consent process, pilot evidence, and explicit product release approval. Local-only; no item content or keys accessed, no API key or separately billed API call, no upload, publish, or deployment.

### Post-commit regression recheck

On the current Mac worktree, `tests/boarding-grade-roadmap.test.cjs` plus `tests/boarding-roadmap-browser.test.cjs` pass 27/27, and `tests/paper-review-analysis.test.cjs` plus `tests/competition-paper-review-browser.test.cjs` pass 21/21 using the bundled Node runtime and its Playwright package path. This freshly covers Grade 9's inferred-plan label, Grade 7 checkpoint routing, MAP comparison guards, mobile widths, manual paper review, history, and non-qualification wording. `git diff --check` also passes.

The public exposure audit was attempted. Its current working-tree and index checks did not report a finding, but its complete-history check could not finish: `git log -S` needs a missing object from the configured promisor remote. The repository is not shallow, but is a partial clone. No fetch or remote synchronization was initiated, so this audit is **incomplete**, not a pass. The local shell also has no `npm`; the repository tests ran directly with the bundled Node runtime and `NODE_PATH` set to the bundled Playwright package. No project files or dependencies were changed by the test run.

## 2026-10-30 public roadmap and review usability pass

Claude Code CLI on the existing Max subscription reviewed only the named public UI files in three read-only Opus passes; no separate metered API key or private candidate pack was used. Reviews found and the local patch fixes the no-grade assessment restore (`Number(null)` treated as Grade 0), repeat submissions duplicating review rows, hidden result restores scrolling past the page introduction, unavailable `href="#"` controls remaining keyboard-active, and stale assessment/contest save states after deleting an unrelated or current record. The selected contest now carries through the roadmap URL and browser Back restores both grade and contest.

Accessibility follow-up uses one assessment result status message with clear-then-frame updates, removes live announcements from rebuilt result lists, announces saved-summary changes outside the result panel when needed, returns focus to a neighboring delete control or the visible contest selector, and announces score-history add/delete/clear actions. Repeated form alerts are cleared before being announced again. Assessment-history deletion still requires confirmation and reports success only after storage clears successfully. Copy now distinguishes raw-score reconstruction for completed AMC 8/10/12 records from partial or other contest summaries, and keeps automatic course/material assignment disabled while review is pending.

Verification on the Mac worktree: assessment entry browser suite 9/9, contest analysis and review suites 24/24, and Grade 3–12 roadmap suites 27/27 (60/60 total). Node syntax checks for the edited scripts and Git whitespace checks pass. Tests use the bundled Node runtime and Playwright path; no dependency files changed. Claude's final read-only review found no blocking issues. Its remaining low-severity notes on repeated deletion announcements, storage-error feedback, and the empty-history clear control were implemented and retested.

Public-exposure history audit remains incomplete because this partial clone cannot access a historical promisor object without fetching; no fetch, push, Drive sync, publishing, or deployment was performed. Private Grade 7 candidate content, keys, rubrics, and assets remain unopened and locked. Changes are local pending the user's ongoing continuation request; they do not change diagnostic validity, pilot approval, or release status.

## 2026-10-30 cross-grade contest review comparison

Added a Grade 3–12 comparison-panel section for saved competition diagnostic summaries. When the selected grades both have a dated review for the same contest program and matching item count, the roadmap shows each grade's most recent dated summary side by side, including raw totals, domain evidence, and classified review reasons. Undated rows and grades without a matching record do not enter the comparison. The copy states that contest difficulty is not normalized and that the difference does not establish growth or a skill level. This compares review summaries only; it does not rank students, infer eligibility, or assign a course.

Verification on the Mac worktree: `boarding-grade-roadmap.test.cjs` plus `boarding-roadmap-browser.test.cjs` pass 28/28, including Grade 6/7 dated AMC 8 records, exclusion of an undated row, missing Grade 8 state, 16px card text on mobile, and 390px overflow. `paper-review-analysis.test.cjs` plus `competition-paper-review-browser.test.cjs` pass 24/24. Edited JavaScript syntax and `git diff --check` pass. The 390px and 1440px views were inspected with saved sample records; card hierarchy reads cleanly and the date remains intact on one line. A read-only review was attempted through Claude Code on the user's Max subscription for the named public files, but the CLI returned no review output and was stopped; no Claude findings are claimed. The implementation was reviewed locally. Local-only: no separate API key, private candidate pack, network synchronization, publishing, or deployment used.

### Official competition benchmark boundary

MAA's current 2026–27 materials set AIME qualification reference scores at 100+ on AMC 10 and 85+ on AMC 12, with age and other eligibility requirements; the 2027 AIME requires age 13 or older. MAA describes these as cycle-specific qualification requirements, not grade-based skill levels. Sources checked 2026-10-30: https://maa.org/maa-invitational-competitions/ and https://maa.org/student-programs/amc/ . The AMC score-history tool now stores the selected region on each record and shows score-target progress only for records explicitly tagged US/Canada MAA, AMC 10/12, cycle 2026–27, and matching official A/B exam dates. It labels the result as score-reference progress and keeps age/other eligibility separate. Version 1 JSON exports still import with unknown region; they receive no threshold interpretation until the user enters a new region-tagged score. The cross-grade review remains raw same-format evidence. No student percentile or grade rank can be inferred from the available records.

Verification for the versioned score-reference pass: `amc-score-history.test.cjs` passes 7/7 and `competition-paper-review-browser.test.cjs` passes 17/17. The 390px and 1440px record tables were visually inspected with a score below and at the current threshold; both have no horizontal overflow. Legacy v1 import, v2 region export, cycle/region/program/date matching, half-point gaps, and age/eligibility wording are covered. A read-only Claude Max review was attempted on the public diff but returned no output within 75 seconds; no Claude findings are claimed. Local-only; no external synchronization or deployment.

### 2026-10-30 grade-rank evidence check

The user wants school-grade comparison and competition diagnosis. A focused check of MAA's current AMC overview, Invitational competition guidance, current-cycle AIME announcement, and teacher/student materials found cycle-specific qualification references and participant score-report guidance, but did not find a published AMC grade-by-grade percentile or score-distribution table. This is a bounded search result, not proof that no such data exists anywhere. Do not generate a national rank, grade percentile, AMC skill level, or AIME qualification estimate from raw scores. The existing AIME score-reference progress remains narrowly limited to the exact program, cycle, MAA US/Canada region, exam form, and official date; raw manual practice reviews remain unnormalized and explicitly non-ranking.

Sources checked 2026-10-30: MAA AMC overview (https://maa.org/student-programs/amc/), MAA Invitational Competitions (https://maa.org/maa-invitational-competitions/), 2027 AIME announcement (https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/), and MAA Student AMC Enrollment Guide (https://maa.org/wp-content/uploads/2025/06/Student-AMC-Enrollment-Guide.pdf). The accessible materials describe participant score reports and eligibility/cutoff rules, not grade-normalized diagnostic bands. Continue searching for a primary, cycle-matched official benchmark only when a concrete score-to-standing feature is planned; otherwise improve the within-record evidence and learning guidance without presenting a rank.

Claude Code CLI on the existing Claude Max subscription was asked to read-only review the four named public analysis/UI files for the highest-value next implementation and correctness/test gaps. The invocation returned no review text after roughly 40 seconds and was interrupted; no review or approval is claimed. No separate paid API key was used, and no private Grade 7 screener materials were opened. Local-only; no fetch, push, Drive sync, publish, or deployment.

### 2026-10-30 matched-paper comparison guard

The cross-grade competition panel previously selected each grade's independently newest dated summary, allowing two different papers/dates to appear side by side. It now requires an exact match on contest, item count, exam date, and nonempty paper memo; it selects the newest shared match and tells users when both grades have records but no matching pair. Newer unmatched practice records no longer displace an older shared paper. This is still a raw same-record summary comparison, not difficulty normalization, growth measurement, a national grade rank, or a placement decision.

Verification: `tests/boarding-grade-roadmap.test.cjs` and `tests/boarding-roadmap-browser.test.cjs` pass 28/28. The browser test now seeds mismatched newer records and verifies that only the shared date/memo pair appears; 390px overflow remains clear. A 390px view with sample records was captured and visually inspected. `git diff --check` passes. Claude Max was asked to review the current public analysis/UI paths, but returned no review text and was interrupted; no findings are claimed. Local-only; no private content, external synchronization, publish, or deployment.

### 2026-10-30 evidence-led contest review actions

The Grade 3–12 roadmap's saved contest summary now turns the learner's manually classified evidence into a short “이번 기록에서 이어갈 복습” list. It suggests a domain focus only when at least two domains each have three or more attempted items and their recorded rates differ. It maps self-selected wrong-answer reasons (concept, approach, calculation, reading, time) and missed/unmarked counts to concrete review behaviors; it does not infer answers, assign a grade, prescribe a course, or use the locked Grade 7 screener. Small domain samples do not get a comparative focus label.

Verification on Mac: the Grade 3–12 roadmap and AMC paper-review model/browser suites pass 53/53. Coverage checks reason-to-action text, blank/unmarked follow-up, no domain comparison from one-item evidence, lower-domain guidance only with two adequate samples, responsive layouts, and no browser errors. A 390px saved-summary view was visually inspected. The Codex MCP bundle supplied Node/Playwright; system `node` is not installed. A read-only Claude Max CLI review of this diff produced no text within 60 seconds and was interrupted; no Claude review findings are claimed. No private content, external sync, publish, or deployment.

### 2026-10-30 MAP grade-norm percentile comparison

The assessment record now preserves the user-entered MAP Growth norm year (2020 or 2025) and weeks of instruction alongside the existing grade, season, RIT, and reported percentile. The roadmap compares grade-specific percentile positions only when the two selected grade records have the same known 2020/2025 norm edition, same Fall/Winter/Spring season, and same instruction week. It labels the arithmetic as percentile points and says it is a within-grade norm position, not growth, content mastery, or course placement. Missing, legacy, summer, or mismatched norm context suppresses the comparison. MAP RIT remains a separate common-scale arithmetic comparison with its existing caveat. Local assessment data stays on-device; the public 7.NS.A diagnostic remains locked and unused.

NWEA's 2025 MAP Growth technical manual provides grade/season achievement norm tables and explains the importance of instructional-week timing; its report describes the 2025 norm sample and score interpretation. NWEA's help material states that student achievement percentiles represent position relative to a nationwide norm sample for the student's grade. Sources reviewed 2026-10-30: https://www.nwea.org/resource-center/resource/2025-map-growth-norms-technical-manual/ ; https://www.nwea.org/resource-center/white-paper/88182/MAP-Growth-Norms_NWEA_Technical-Manual.pdf ; https://connection.nwea.org/articles/Knowledge/Comparing-RIT-scores-across-grade-levels ; https://connection.nwea.org/articles/Knowledge/Percentile-to-RIT-conversion-charts-and-tables . This feature compares the percentiles printed on the user's own report; it does not calculate a percentile from RIT or reproduce NWEA norms tables.

Verification: `tests/external-math-evidence-engine.test.cjs`, `tests/gmap-local-learning-record.test.cjs`, `tests/assessment-entry-browser.test.cjs`, `tests/boarding-roadmap.test.cjs`, and `tests/boarding-roadmap-browser.test.cjs` cover norm metadata validation/storage, continued reading of v2 records without inventing norm metadata, form entry, matched norm comparison, mismatched-reference suppression, and existing RIT/roadmap behavior. Claude Code CLI on the existing Max subscription was given the sanitized public diff for read-only review, but returned no findings before interruption; no Claude review approval is claimed. No paid API key, private screener content, cloud sync, publish, or deployment was used.

### 2026-10-30 Grade 7 NS.A local workbook practice progress

The public Grade 7 NS.A student workbook now stores only the IDs of items the learner marked correct and aggregate correct/total counts by standard in local browser storage. It does not store the submitted answer or response. The Grade 7 roadmap displays these counts as on-device practice activity and explicitly says “not a diagnosis”; the progress does not feed external assessment comparison, contest level, course grade, or placement. A student can clear the saved practice marks, which also re-locks the optional recheck. The clear confirmation states this effect. Other workbook clusters retain their existing reset behavior when switching between workbook and recheck modes. This only uses the public 36-item practice workbook; private Grade 7 diagnostic content remains locked and unopened.

Claude Max/Opus was asked to review only the supplied public diff with tools disabled. It flagged the cross-cluster mode-reset regression, clear-confirmation wording, pack-ID assertion, and small helper text. The reset behavior and confirmation text were corrected, a pack-ID assertion was added, and the helper text was increased to 0.75rem. Its note about saved marks not restoring the selected answer is intentional: the product records prior correctness only and does not persist an answer selection.

Verification: the Grade 7 NS.A workbook model, workbook browser, and Grade 3–12 roadmap browser suites pass 84/84. Coverage includes local-only answer-free storage, reload persistence, the visible clear action and 390px width, recheck unlock/reset behavior, matching roadmap counts and non-diagnostic labels, and existing workbook cluster behavior. JS syntax checks and `git -c core.whitespace=cr-at-eol diff --check` pass. No separate metered API key, private item content, cloud sync, publishing, or deployment was used.

### 2026-10-30 Chinese teacher-feedback projection check

The current public unit-screener report projection clones generic feedback from `assessment/diagnostic-engine.js`, where all error-type comments already have Korean, English, and Simplified Chinese text. The Grade 7 teacher-confirmed next-step draft also selects among all three locales, with authentication, attempt binding, resource resolution, and student assignment still locked. Added explicit regression coverage for those locale fields and the `zh-Hans` draft title. The focused projection, scoring-readiness, authoring-manifest, private authoring, and release-contract suites passed 61/61 after this addition; `git diff --check` also passed. This does not localize the private item-specific error rationales or authorize an authenticated teacher report. Private candidate content remains unopened and locked.

### 2026-10-30 Grade 7 AMC candidate continuation check

Re-ran the existing private draft structural preflight from the Mac bundled Node runtime. Current result: `DRAFT_PREFLIGHT_OK items=42 axes=7 axis_items=6_each difficulties=14_each choices=4 locales=EN+KO delivery=locked`. This is structural evidence only; it does not approve keys, translation, rights, measurement, student use, or release. The active browser refused the local `file://` workbench URL under its URL policy. The private QA record also prohibits alternate-surface or indirect workarounds. Therefore current R6 browser interaction, screen appearance, and A4 PDF inspection remain incomplete; the previous R4 screenshots and older-order print QA are stale and cannot substitute. On 2026-10-30, the browser inventory confirmed existing Grade 7 and Grade 8 roadmap tabs, but attempting to obtain the Grade 8 tab for visual inspection was blocked by the same `file://` browser URL policy; this supplied no visual evidence and does not authorize an alternate rendering route. Next safe step for that visual gate is review of user-provided current R6 screenshots and A4 PDF, or an explicitly supported browser route. Do not unlock candidate delivery or infer diagnostic validity from the structural preflight.

### 2026-10-30 cross-feature regression recheck

On the Mac branch after `4fb4c750`, reran the Grade 3–12 roadmap, course/MAP comparison, AMC paper review and score-history, report projection, and private authoring boundary suites: 94/94 passed. This revalidates the shipped compare/review behavior and its no-rank/no-placement labels against the current code. The visual R6 item/PDF review and all formal candidate release gates remain incomplete as recorded above.

### 2026-10-30 public mobile SVG label correction

The all-tests browser run exposed undersized signed-number-line labels at 320px and Grade 6 `6.NS.C` fraction numerals in the concept lesson. Increased mobile SVG text sizes and spaced the fraction numerator, bar, and denominator farther apart. Final focused browser checks pass: the animated signed-number-line readability test at 320/390px (1/1), and the Grade 6 concept-learning test including all lesson models, 320/390/768px label overlap and overflow checks, answer-leak checks, and deep links (1/1).

A complete `node --test tests/*.test.cjs` run before the final fraction-spacing adjustment reported 722 tests: 697 passed, 18 failed, 7 skipped. The two target readability checks were rerun individually after the adjustment and pass. Other full-suite failures are outside this boarding-roadmap change: three suites require sibling `hsmiddle`/`number_magic` trees absent from this worktree; Grade 6 private runtime tests require a protected local authoring directory not available in this checkout; private workbook/renderer guard fixtures hit the checkout's path-safety boundary; and one SASMO PDF-source rejection test timed out awaiting its remote response. Do not relax those private path guards to make these worktree-local tests pass. The separate 94/94 boarding-roadmap/AMC/MAP/report suite passed before these CSS-only changes. No publish, remote sync, or deployment.

### 2026-10-30 Grade 7 roadmap map-scene refinement

The public Grade 7 concept route now uses a compressed isometric learning-world illustration behind the four selectable stops. The image is decorative; grade concepts, selection, and explanations remain HTML. On phones the page keeps the readable vertical stop list and does not crop the landscape into a narrow strip. The selected “살펴보는 중” cue is now real DOM text instead of CSS generated content. Four desktop stop positions follow the map's winding route. The asset is `assets/roadmap/grade7-learning-world.webp` (1800 × 720, 166 KB); it was made with the built-in image-generation tool and is scoped only to the Grade 7 road map.

Claude Code CLI on the existing Max subscription reviewed only the public roadmap HTML/CSS, read-only. It could not see the supplied mockup, so its comments were code-only: check stop/route alignment, expose selected status as actual text, and improve label clarity. The first two were addressed in the implementation; desktop labels remain legible in the selected-state capture. No private diagnostic material was opened and no separate paid API key was used.

Verification: `tests/boarding-grade-roadmap.test.cjs` plus `tests/boarding-roadmap-browser.test.cjs` pass 30/30. Grade 7 captures at 390px and 1440px were visually inspected; document width equals viewport width in both, and browser inspection confirms the selected cue is DOM text with no generated `::after` content. `git diff --check` passes. Local-only; no push, upload, publish, or deployment. The private R6 item/A4 visual gate and all formal diagnostic release checks remain incomplete as recorded above.

### 2026-10-30 shared map world across Grade 3–12

Expanded the 3D learning-world backdrop from the Grade 7 view to all ten grade maps so the school roadmap reads as one coherent product. Each grade keeps its own four HTML route labels and explanations; the scene supplies shared number, balance, algebra-notebook, and geometry landmarks only. Phone widths keep the text-first vertical route and use the light route surface instead of cropping the wide artwork. The asset is now `assets/roadmap/mathematics-learning-world.webp`.

Verification: the Grade 3–12 roadmap logic/browser suites pass 31/31, including all ten grades using the common desktop scene with their own four nonempty HTML labels, mobile Grade 8 single-column layout, and viewport overflow checks. Grade 3, 8, and 12 desktop maps and Grade 8 phone map were visually inspected; document width equals viewport width in the captures. The separate AMC paper-review suites passed 25/25 immediately before this CSS-only change. Local-only; no private content, synchronization, publishing, or deployment.

Claude Max/Opus read-only review of the shared-scene diff raised two checks: that topic-specific marks not mislead other grades, and that selected-state text remain present outside Grade 7. The image was visually inspected and contains no readable numbers, equations, or labels; it uses generic blocks, a blank notebook, and geometry tools. `boarding-roadmap.js` creates the selected note for all grades, now asserted for every grade in the browser test. The AI reviewer did not see the image or inspect that JS file; these two checks were verified locally rather than treated as Claude approval.

### 2026-10-30 elementary book-roadmap reconciliation

Added the supplied Grade 3–6 textbook and study-method notes to each grade's school-math card: Spectrum Math and Math Mammoth with five daily problems and spoken reasoning in Grade 3; Spectrum Word Problems and Singapore Math Primary Mathematics with table/diagram explanation before calculation in Grade 4; Math Mammoth and IXL with explanation prioritized over the IXL score in Grade 5; and Singapore Math Primary Mathematics plus Spectrum Test Prep for deeper review of already learned material in Grade 6. The existing Grade 6 Pre-Algebra → AMC 8 → SAT 12-month sequence is now explicitly titled and described as a separate optional enrichment example, requiring prior concepts to be explained before adding new content. This keeps the school-core review route distinct from competition/SAT exploration.

Verification: Grade 3–12 roadmap model/browser suites pass 32/32, including the exact book/method guidance, the optional Grade 6 enrichment framing, and 390px overflow checks. Grade 3 and Grade 6 cards and the Grade 6 annual-plan heading/note were visually inspected at 390px. No diagnostic or score behavior changed. Local-only.

### 2026-10-30 combined roadmap and AMC verification

Strengthened the roadmap model contract with the exact four-stage title sequence supplied for Grades 6, 7, 8, and 10, while preserving Grade 9's inferred label. Re-ran the combined Grade 3–12 roadmap logic/browser plus AMC paper-review model/browser suites on the current shared-map and elementary-book changes: 57/57 pass. This covers the user-supplied annual sequence, grade comparison, the shared map and selection states, AMC small-sample behavior, answer-free saved summaries, and responsive review screens.

### 2026-10-30 AMC eligibility source refresh

Checked the current primary MAA 2026–27 AMC Rules and Policies PDF, updated 2026-10-28: U.S./Canada eligibility requires both grade and age limits (AMC 8 through grade 8 / age 15.5 or younger; AMC 10 through grade 10 / age 17.5 or younger; AMC 12 through grade 12 / age 19.5 or younger), as well as eligible U.S./Canada school enrollment/attendance. The roadmap's contest picker is still grade-filtered only as an available practice/logging path; its selected-contest note tells users that age and current-cycle eligibility must be checked through MAA. It does not decide eligibility or infer it from the school grade. The international program remains separate. Source: https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-Policies.pdf (pp. 3–5). The existing regression assertion for the age/official-guidance message passed in the 57/57 combined roadmap and AMC test run.

### 2026-10-30 continued public comparison/contest review

Rechecked the public Grade 3–12 roadmap, grade/course comparison, external assessment evidence, local MAP record comparison, AMC review/history, and locked Grade 7 NS.A plan/readiness/report boundaries on the current branch: 117/117 focused tests passed. This confirms descriptive course/score comparison and contest review behavior; it does not validate grade bands or authorize a student-facing competition diagnostic. A read-only Claude Code CLI review was attempted using the signed-in Claude Max subscription against public code only, but returned no review text before interruption; no independent Claude approval is claimed. No separate Anthropic API key, private candidate content, cloud sync, publication, or deployment was used. Current remaining high-impact gate is unchanged: obtain the current private R6 screen captures and A4 PDF through an approved route, then complete the required independent content/release reviews before any candidate diagnostic can be enabled.

### 2026-10-30 mobile problem-bank editing shortcut

The teacher paper builder now shows a fixed, safe-area-aware `시험지 편집 · N문항` action on phones after at least one public item is selected. It moves focus to the selected-items heading and hides once that heading is visible above the fixed-action region; scrolling back to the list restores it. This keeps the long item list, preview, and editor order intact while making the selected count and next action reachable without scrolling through the full list again. Desktop and print output remain unchanged.

Verification: `tests/teacher-paper-builder-browser.test.cjs` passes 11/11, covering selection/count updates, 390px fixed-action dimensions, reduced overlap, heading focus/outline, return-to-list visibility, print readiness, all 432 public items, and existing A4 pagination. The 390px selected-list and editor states were visually inspected. A real Chromium A4 PDF containing two selected Grade 7 items rendered as one A4 page; Korean text, diagrams, answer choices, work lines, watermark, and footer were visually inspected without clipping. Claude Max Opus was asked for read-only review of the public diff but returned no text before interruption; no AI review approval is claimed. No private diagnostic content was accessed.

### 2026-10-30 same-source assessment record comparison

Added a cross-grade side-by-side display for user-entered CTP, SSAT Quantitative, and ISEE source metrics when both selected grades have a saved record from that same source. It displays source date and the original entered values; CTP norm group and ISEE's two stanines remain separate. It never derives a score difference, grade band, growth claim, or course placement, and hides when a same-source pair is unavailable. MAP retains its existing separately guarded comparison; school Placement records are not paired because the stored record does not identify the specific school test.

Verification: Grade 3–12 roadmap logic/browser suites pass 34/34, including matched CTP/SSAT/ISEE display, no derived result, no pair when one grade lacks that source, existing cross-source suppression, and 390px width. After a small Korean score-label wording adjustment, the three related browser checks passed again (3/3); `git diff --check` passes. Claude Max Opus read-only review was requested on the public diff but returned no text and was interrupted; no independent review approval is claimed. No private candidate content was accessed; no push, upload, sync, publication, or deployment.

### 2026-10-30 admissions test-level context

Added an explicit SSAT/ISEE level field to score entry, validated it against the selected assessment source, preserved it in the local-only record, and display it next to each grade's raw score. The student-entered record distinguishes SSAT Elementary Grade 3/4, Middle, and Upper, and ISEE Primary 2/3/4, Lower, Middle, and Upper. The selector asks for the level on the report, not the admission grade. Official level references: [ERB ISEE grade and level guidance](https://www.erblearn.org/educators/isee-registration-educators/) and [EMA SSAT Candidate Handbook](https://ko.ssat.org/handbook). Since level match does not prove same form, norm cohort, or comparable testing conditions, the UI still reports no score delta or readiness band.

Verification: combined assessment entry browser, external math evidence engine, local record sanitizer, and Grade 3–12 roadmap logic/browser suites pass 70/70; matching/different-level display, source validation, and local persistence are covered. The mobile cross-grade panel was visually inspected at 390px with SSAT and ISEE level changes represented on separate dated cards. The saved assessment result and history also retain the selected level after reload. No private content or remote score service is accessed. Local-only.

### 2026-10-30 test-level selector correction

The SSAT/ISEE level selector now rebuilds its options for the chosen test, clears any previous level when the source changes, and links to each test's official level guide. This prevents choosing a level from the wrong assessment before the form is submitted.

Verification: `tests/assessment-entry-browser.test.cjs` passes 10/10, including source-specific options, required selection, source-switch reset, and saved ISEE level restoration. No remote score services or private data are involved.

### 2026-10-30 optional Pre-Algebra to Algebra 1 concept bridge

Added a fifth public concept-flow card, “선택형 · 변수식에서 식 정리로,” with the sequence variable/expression reading → substitution and order of operations → properties → distributive property → combining like terms. It appears first and spans the full row, with the course names only in its explanatory note. The note is visibly associated with the article for assistive technology. This is an optional concept example; it does not change Grade 7's 7.NS.A checkpoints, school course sequence, assessment entry, competition results, placement, or diagnosis.

Source basis: user-provided Drive PDF `AmysMathConcepts_Prealgebra_Complete_Unit1.pdf` (file ID `10q1KYdk6_lImgfuj8BDi8pDqOOumnplp`), whose unit covers variables/evaluating expressions, exponents, order of operations, translating words to expressions, properties, distributive property, and combining like terms. The PDF also contains an all-rights-reserved notice and limits printing to the buyer's household or students they personally teach. Only the high-level topic progression is reflected here; no lesson prose, examples, exercises, answer keys, or PDF pages are copied or exposed. This is supplementary and is not evidence for, or a substitute for, the separate Grade 7 7.NS.A roadmap.

Verification: `tests/boarding-grade-roadmap.test.cjs` and `tests/boarding-roadmap-browser.test.cjs` pass 34/34. Coverage includes the content sequence, explicit optional status, full-row placement, accessible note association, note visibility and clipping at 320/390/900/1280px, and existing roadmap behavior. Claude Max CLI was used for three read-only reviews of the public diff; the UI/accessibility suggestions were addressed, and the final review found no remaining actionable findings. Desktop and 390px mobile layouts were visually inspected. Local-only; no upload, sync, publish, or deployment.

### 2026-10-30 Grade 7 proportion, algebra, and geometry reference links

Connected the Grade 7 `식·방정식` and `기하·혼합 문제` roadmap checkpoints to corresponding FlippedMath Math 7 unit pages. Algebra links Units 4–7; geometry links Units 13–15. These are collapsed, stage-specific external reference lists; the 7.NS.A and 7.RP.A public GFIELD workbooks remain separate, and the proportional stop already has its own GFIELD workbook. The linked pages are the original provider resources and are not copied into GFIELD. The FlippedMath Math 7 course index identifies these units and their lesson scopes: https://math7.flippedmath.com/ ; https://math7.flippedmath.com/unit-4-expressions.html ; https://math7.flippedmath.com/unit-5-equations.html ; https://math7.flippedmath.com/unit-6-multiple-step-equations.html ; https://math7.flippedmath.com/unit-7-inequalities.html ; https://math7.flippedmath.com/unit-13-similarity.html ; https://math7.flippedmath.com/unit-14-angles-and-triangles.html ; https://math7.flippedmath.com/unit-15-area-and-volume.html (checked 2026-10-30).

Verification: the Grade 3–12 roadmap model/browser suites pass 35/35. Coverage confirms the per-stop unit list, exact official destinations, accessible new-tab names, 44px link and summary targets, collapsed/expanded behavior, disclosure reset on route change, removal of the empty-resource message where references exist, and no horizontal overflow at 390px. The open algebra resource list was visually inspected at 390px. Local-only; no exercise content is copied and no private diagnostic is touched.

### 2026-10-30 upper-grade FlippedMath course links

Extended the collapsed course-resource disclosure to the selected Grade 8–10 roadmap stages. Grade 8 links its geometry fundamentals checkpoint to FlippedMath Geometry and places the in-progress Algebra 2 course only at the optional advanced checkpoint. Grade 9 keeps its inferred-route caution visible and links Algebra 2 functions/equations and geometry proof/integration to the corresponding inferred stages. Grade 10 links its function/trigonometry explanation stage to FlippedMath Pre-Calculus Traditional. Algebra 2 is labeled as under development; references are optional course resources, not evidence of placement, course completion, or student level. The source pages are external and their exercises are not copied.

Claude Code CLI on the existing Claude Max subscription reviewed only the supplied public diff read-only. It identified the Grade 8 Algebra 2 link as attached to an earlier prerequisite check; this was moved to the explicitly optional advanced checkpoint and the model/browser tests were updated. The reviewer also proposed some Grade 9/10 step locations that do not match the current roadmap's actual stage text; the remaining placements were checked against the stage descriptions and retained. This is an AI code review, not independent curriculum validation or student evidence. No separate Anthropic API key, private diagnostic content, or external synchronization was used.

Verification: `tests/boarding-grade-roadmap.test.cjs` and `tests/boarding-roadmap-browser.test.cjs` pass 36/36, including Grade 8–10 destinations, Grade 9 inferred labeling, new-tab accessible names, disclosure visibility, and no 390px horizontal overflow. JavaScript syntax checks and `git diff --check` pass. A JavaScript duplicate-`const` error found during the first browser run was corrected; that failed run is superseded by the passing rerun. Local-only; no push, upload, publication, deployment, or private diagnostic release.

### 2026-10-30 AMC 8 official-scope review domains

Updated manual and marked-paper AMC 8 reviews to use five descriptive buckets aligned to the MAA overview: expression/algebra, number/proportion/estimation, geometry/spatial reasoning, counting/probability, and graph/table interpretation. AMC 10/12 and other contest reviews retain their prior four buckets. New locally saved AMC 8 summaries accept the five-bucket format; prior four-bucket contest records remain readable, including the historic AMC 8 number label. The sanitizer rejects five-bucket data attached to another contest. This remains a user's marked-paper review with small-sample cautions; it does not assign rank, grade equivalence, qualification likelihood, or diagnostic validity. Source: https://maa.org/student-programs/amc/ .

Claude Code CLI (Claude Max/Opus subscription) reviewed only the public diff, read-only. Its actionable finding was stale cache versions for the updated roadmap module and review scripts; versions were bumped in both consuming pages. Other review prompts were checked against the current analyzer and compatibility tests. The CLI could not verify test execution from its own output, so tests were run locally after the fixes.

Verification on the Mac worktree: roadmap and paper-review model/browser plus local-record suites pass 80/80; four changed JavaScript files pass `node --check`; `git -c core.whitespace=cr-at-eol diff --check` passes while preserving `learning-plan.html`'s existing CRLF format. No private diagnostic items were opened. Local-only; no API key, upload, push, publication, or deployment. The protected Grade 7 NS.A / contest screener gates and current R6/A4 visual review remain outstanding as recorded above.

### 2026-10-30 phone contest-review form spacing

Reduced vertical scanning in the manual paper-review form: on phone widths, response status and topic now share a row, and the reason appears beneath only for wrong or blank responses. Narrow-width columns preserve readable 100px controls at 320px; a stale 370px grid rule was reconciled with the new layout. Desktop/tablet row layout is unchanged.

Read-only Claude Max/Opus review of the public CSS/test diff confirmed the state layouts and noted that the first 320px assertion caught 98px controls. Narrow-screen question-number width and column gaps were adjusted; the final browser run confirms all three visible selects remain at least 100px at 320px and no page overflow occurs.

Verification: `tests/competition-paper-review-browser.test.cjs` passes 18/18. The updated phone-state browser check covers 390px and 320px widths; fresh 390px mobile and 1440px desktop captures of the review result were visually inspected. The five AMC 8 area labels remain legible. No private test items were entered or displayed; no upload, push, publication, or deployment.

### 2026-10-30 saved AMC 8 domain history layout

The saved contest-history card now records the number of displayed domains and gives five-domain AMC 8 summaries five equal desktop columns, so all official-scope buckets remain on one line. Four-domain AMC 10/12 and other contest records keep their existing four-column layout. Tablet and phone layouts retain their two-column and single-column forms.

Verification: `tests/competition-paper-review-browser.test.cjs` passes 18/18. The save-history flow asserts all five AMC 8 labels and confirms their desktop row geometry at 1440px; the existing phone checks cover 320px and 390px without overflow. The saved AMC 8 card was visually inspected at 1440px. `git diff --check` and `node --check` for the changed renderer pass. A Claude Max/Opus read-only review was started on the public diff but remained in a sleeping state for six minutes; that process was interrupted and no Claude findings or approval are claimed. Local-only; no private candidate material, upload, push, publication, or deployment.

### 2026-10-30 private R6 visual-artifact freshness audit

Rechecked the private QA artifact metadata without opening OCR output or candidate items. `qa-desktop.png`, `qa-mobile-390.png`, `qa-mobile-320.png`, and `qa-review-print.pdf` are timestamped 2026-10-29 22:24:17. The R6 order file is later (2026-10-29 22:56:35), and the current rebuilt `review-workbench.html` plus current assembled `candidate-form-order.json` are timestamped 2026-10-30 02:59:31. The private QA report likewise says the Oct 29 captures/PDF are stale for the current R6 workbench. Thus those files cannot verify the current order or current screen/print source; no newer rendered screenshot or PDF was found in the workbench folder. The browser security policy still rejects the private local route and explicitly prohibits alternate-surface or indirect workarounds. This visual gate needs current user-provided captures/PDF or a supported browser route. Candidate remains locked; no OCR, content extraction, student use, or alternate rendering was performed.

### 2026-11-02 Math Kangaroo prior-paper link

Added the organizer's prior-year PDF exam archive beside the Math Kangaroo rules link in the public roadmap's contest panel. The archive page identifies the PDFs as previous student exams and includes a Grades 7 and 8 section. The link appears only when Math Kangaroo is selected, opens a new tab safely, and does not copy exam content into the app. Official source: https://mathkangaroo.org/mks/practice/pdf-exams/ .

Verification: `boarding-grade-roadmap.test.cjs` and `boarding-roadmap-browser.test.cjs` pass 37/37. Browser coverage checks archive URL, visible state, AMC selection hiding, and `noopener`. `boarding-roadmap.js` passes Node syntax validation; CRLF-aware diff check passes. Local-only. No private candidate materials were touched; the R6 current screen/A4 and independent release gates remain open.

### 2026-11-02 R6 structural recheck

Re-ran the private AMC draft structural preflight without changing its item pack: `validate-draft.cjs` reports 42 items, seven axes with six each, 14 per intended-difficulty label, four choices, EN/KO content, and delivery locked. Parsed the current generated workbench's executable inline script separately from its embedded JSON data; syntax passes. Artifact timestamps still show the desktop/390px captures and A4 PDF were made before the Oct 30 current workbench rebuild, so they cannot verify the current list order or print template. This remains structural/source evidence only and does not replace current browser/A4 visual inspection, screen-reader/device use, independent human math/language and rights/similarity reviews, pilot, reporting validation, or student-use authorization. Candidate content and keys were not edited or sent externally.

Also rechecked the prepared blind-review packet against its separate R6 mapping and form order: all 42 unique temporary IDs are represented; permanent candidate IDs and answer/key fields are absent from the packet/mapping; and the mapped sequence matches the R6 order. This establishes only that the packet is ready for independent human review. It has not been sent, and no human approval is recorded.

### 2026-11-02 Math Kangaroo source registry sync

Added the official prior-year PDF exams archive to both the shared program catalog and the K–12 competition profile; the profile source record carries a 2026-11-02 verification date and a source description for the two-grade paper groups. The existing link and catalog rights scope remain metadata/links only. Combined Grade 3–12 roadmap, browser, comparison, competition-profile, and question-bank suites pass 50/50; both edited JavaScript modules pass syntax checks and `git diff --check` passes. Local-only; no contest content copied.

### 2026-11-02 Math Kangaroo Grade 7–8 paper comparison

Connected Math Kangaroo manual review summaries to the answer-safe local diagnostic store, which previously accepted AMC/SASMO IDs but rejected `kangaroo`. The roadmap comparison now names the official grade-specific ranking boundary while comparing only same-date, same-paper-memo raw review summaries. It does not calculate grade equivalence or growth. A browser scenario saves the same 30-question Grades 7–8 paper for both grades and verifies paired cards, denominators, the grade-specific rank note, and no mobile overflow. Official basis: https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/ .

Verification: roadmap browser, local-record, competition-profile, and question-bank suites pass 60/60. All work remains local; no original contest questions or student data were added. Private R6 visual and human-review gates remain open as documented above.

### 2026-11-02 Math Kangaroo official paper-band guard

The official archive groups prior student papers into paired grade bands (including Grades 7–8, 9–10, and 11–12). Math Kangaroo cross-grade review now requires the selected grades to belong to the same official paper band as well as matching date and paper memo. A 7-vs-9 test with identical date and memo is rejected with an explanation; 7-vs-8 remains comparable. Official sources: https://mathkangaroo.org/mks/practice/pdf-exams/ and https://mathkangaroo.org/mks/resources/math-kangaroo-scoring/ .

Verification: Grade 3–12 roadmap model, roadmap browser, and answer-safe local-record suites pass 56/56. Mobile and desktop comparison views were visually inspected with sample records. Claude Max CLI review could not run because the local CLI session is not logged in; no Claude review is claimed. Local-only; private R6 and human-review gates remain open.

Cache-busting versions were also bumped on every HTML page that loads the updated shared diagnostic store, roadmap options, or comparison renderer. The same 56/56 suites were rerun after those HTML changes; CRLF-aware whitespace checks pass.

### 2026-11-02 user-provided Prealgebra reference check

Reviewed the user's private Prealgebra concept-companion PDF through Drive. Its PDF text layer is readable and its Unit 1 concept sequence corroborates the existing optional Prealgebra-to-Algebra 1 flow. No OCR was needed; no original lesson text, exercises, answers, or Drive link were copied into the public repository. No roadmap edit was needed from this source check.

### 2026-11-02 Grade 6 Prealgebra concept bridge follow-up

Made the supplied Grade 6 roadmap connection more explicit: the optional Prealgebra-to-Algebra 1 bridge now names substitution, exponents, and order of operations before operation properties, distribution, and combining like terms. The Grade 6 first-quarter example also names variable expressions and powers alongside its existing number, geometry, and data foundations. This remains an illustrative concept path, not a placement result or fixed pace.

Verification: Grade 3–12 roadmap model/browser tests pass 38/38. The flow was visually inspected at 390px and 1280px; all five stages remain readable without clipping. Changed JS passes `node --check`; CRLF-aware `git diff --check` passes. Local-only; no push or deployment. Current private R6 visual review, independent human math/language and rights review, pilot, reporting validation, and student-use approval remain open.

### 2026-11-02 roadmap preview button styling

Connected the existing journey-preview button class in the roadmap markup. This restores the already-defined G·MAP plum button treatment and visible keyboard focus styling; no new palette or interaction was added. The full Grade 6 and Grade 7 roadmap pages were visually reviewed at mobile width, with the Grade 6 control also checked at 1280px. No horizontal overflow was observed.

Verification: the roadmap model/browser suites pass 38/38, including the button's computed color and 42px target height. `boarding-roadmap.js` passes `node --check`; CRLF-aware `git diff --check` passes. Local-only; no push or deployment.

### 2026-11-02 Grade 7 NS.A public contract recheck

Re-ran the public `7.NS.A` diagnostic engine, locked screener plan, authoring/release manifests, analysis, role-separated report projections, and four-teacher-review readiness checks on the current branch. All 50 tests pass. They confirm the 18-slot plan remains answer-free and locked, the hypothetical report path cannot gain placement authority, and partial teacher review does not release a score. This verifies public contracts only; it does not inspect or approve private candidate items or authorize operational delivery.

Next required work remains independent formal review and release evidence for the separate private `7.NS.A` candidate before the authenticated 18/4 delivery adapter can be implemented. Keep the diagnostic locked. No private candidate content or student data was accessed; no remote sync or deployment occurred.

### 2026-11-02 public roadmap and contest comparison regression

Re-ran the Grade 3–12 roadmap model/browser, contest paper-review model/browser, answer-safe local learning record, and official K–12 contest profile suites on the current local branch: 88/88 pass. Coverage includes same-paper Math Kangaroo comparison for paired grade bands, grade-specific official ranking boundaries, unmatched-paper suppression, domain/error summaries, local answer-free saves, and grade-plan comparisons that do not infer placement. This is public functionality verification only; it does not make a contest diagnostic valid or unlock the private `7.NS.A` screener. No private item content or student record was accessed.

### 2026-11-02 FlippedMath Precalculus current course link

Rechecked the official FlippedMath Pre-Calculus landing page. Grade 10's optional explanation resource previously pointed to its Traditional course page; the current AP Precalculus course is separately listed and actively maintained. Updated the Grade 10 resource to `https://precalculus.flippedmath.com/ap-precalc.html` and labelled it “FlippedMath AP Precalculus.” This is a reference to external course materials, not a placement recommendation or evidence that AP coursework is required.

Verification: Grade roadmap model and browser tests were updated to assert the current title and destination. The official current course page and old landing page were checked directly. Local-only; no external content was copied.

The Math Kangaroo roadmap link now opens the selected grade's official paired-band archive directly (for example, Grades 7–8 or 9–10), instead of requiring another grade-band selection on the archive index. The label follows the selected band. The official 7–8 and 9–10 pages were opened to confirm their current destinations. No exam content was copied.

Verification: the roadmap browser flow checks both Grade 7 → Grades 7–8 and Grade 9 → Grades 9–10 destinations. The roadmap model/browser suites pass 39/39, with syntax and whitespace checks passing. Local-only; no exam content was copied.

Expanded the Math Kangaroo browser check across every grade the boarding roadmap offers (Grades 3–12). All ten grades selected the correct paired official-paper archive; the focused browser test passes. The combined public roadmap/contest/comparison suites had passed 98/98 immediately before this added test, and this additional grade-band case passes 1/1. The Grades 3–4, 5–6, and 11–12 organizer pages were also opened directly to confirm those endpoints, alongside the previously checked Grades 7–8 and 9–10 pages. The mapping remains metadata-and-links only; no original questions were copied.

### 2026-11-02 AMC scoring policy refresh

The MAA's current 2026–27 AMC 8/10/12 policies PDF, updated Oct. 30, confirms the scoring formulas used by the paper-review reference calculation. Updated the code comment and organizer source registry, and linked the current rules directly beside the estimate. The report states that the figure is a reference for U.S./Canada administration, selected-paper instructions and official results take priority, and international participants should use their local organizer's guidance. The estimate remains hidden unless all 25 responses are classified and still does not claim an official score, award, AIME qualification, contest level, or placement. Source: https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf .

Verification: competition-profile, score-history, and scoring-analysis unit suites pass 22/22; contest-review browser flows pass 18/18, including the direct MAA policy link and geography caveat. Updated script syntax and `git diff --check` pass. Local-only; no problem text or answer key was added.

The current MAA overview and AMC 8 teacher manual use “under” the half-year age cap, while the newly posted 2026–27 policy PDF says “or younger.” Because those phrasings differ at the exact boundary, GFIELD's student-facing AMC tile now shows the official grade maximum and directs families to confirm the age rule in current MAA guidance; it no longer displays a disputed exact age cutoff.

The display-only eligibility adjustment is covered in the home browser suite; catalog, official profile, and common-contract checks pass 20/20. No eligibility calculator was added.

### 2026-11-02 public flow integrated verification

On the current commit, the Grade 3–12 roadmap model/browser suites pass 40/40; competition paper review and scoring suites pass 26/26; teacher paper-builder/A4 browser flows pass 11/11; and the public Grade 7 NS.A workbook, screener-plan, analysis, report, and scoring-readiness contracts pass 61/61. The Grade 7 private diagnostic candidate was not opened. A first test invocation could not find Node on PATH; rerunning with the Mac's bundled Node and Playwright completed the checks successfully.

Rendered and visually inspected the public Grade 7 roadmap, contest-entry page, and teacher paper-builder page at 1440px desktop and 390px phone widths. No horizontal overflow, clipped controls, or broken responsive sections appeared. The roadmap remains a long, sectioned page on phone, as its full set of comparisons and learning examples stacks vertically; the contest-entry page and question-bank controls reflow into two-column mobile forms. Current captures of the private R6 workbench and its A4 output are still unavailable, and the browser route remains unsupported. Therefore current private visual/A4 review, independent math/language and rights/similarity review, pilot, report validation, and release approval remain open. No API call, private content inspection, push, upload, publication, or deployment occurred.

### 2026-11-02 R6 current-artifact availability recheck

Rechecked the protected Mac folder using file names and modification times only. The current `review-workbench.html` and `candidate-form-order.json` remain dated 2026-10-30 02:59:31; the desktop/390px/320px screenshots and A4 PDF remain dated 2026-10-29 22:24:17. A metadata-only search of the viewed project Drive files for those QA artifact names returned no current matching screenshot or PDF. The older artifacts therefore still cannot verify the R6 rebuild. The project QA instructions continue to reject alternate-surface or indirect rendering. No OCR, candidate-content read, or rendering attempt was made. The candidate remains locked pending current artifacts via an approved route and all subsequent independent review, pilot, report-validation, and release gates.

### 2026-11-02 MAA 2027 Olympiad pathway note

Updated the current-cycle AMC score-history context to reflect MAA's 2027 rule: USAJMO/USAMO selection is based primarily on AIME scores, and AMC scores are no longer a qualification factor. The context retains the distinction between the AMC-to-AIME fixed score target and any later Olympiad selection, and explicitly says the history screen does not determine entry to either competition. The MAA Invitational Competitions page is the linked source. Verification: AMC score-history and competition-review browser/model suites pass 26/26; page/script/test syntax checks and `git diff --check` pass; 390px mobile context visually inspected and showed no clipping or horizontal overflow. Local-only; no private candidate or student data was accessed.

### 2026-11-02 Grade 10 official Olympiad reference

Added current MAA AIME entry and Invitational Competitions references to Grade 10's optional timed-practice stage, with a stage-specific note that distinguishes U.S./Canada AIME entry guidance from Olympiad selection and other-region rules. The 2027 entry announcement gives the 100 AMC 10 / 85 AMC 12 thresholds for eligible U.S./Canada participants; the Invitational page explains 2027 USAJMO/USAMO selection. This makes the AMC 12/AIME-to-Olympiad transition traceable to its official sources without turning the roadmap into an eligibility predictor. Renamed the stage resource disclosure from the FlippedMath-only label to the general “단계별 참고 자료,” since it now contains both course and competition references.

Verification: Grade roadmap model and browser suites pass 40/40, including both Grade 10 official links, their titles, the regional note, and the stage resource disclosure label. Official MAA pages were checked directly. This is public roadmap behavior only; the private Grade 7 diagnostic remains locked and was not inspected. Local-only; no remote sync or deployment occurred.

### 2026-11-02 AMC/AIME study sequence

Added the supplied competition-study method to the concept-flow section: explain concepts, practice by topic, connect concepts in mixed AMC problems, then time official past-paper practice after preparation. The mixed stage introduces answer-hidden AIME-style problems as a continuation of AMC study. A short parent note says to adjust amount and pace when interest drops, and returns to asking why or exploring another method instead of simply increasing volume. The sequence is guidance, not a score or qualification prediction.

Verification: Grade roadmap model/browser suites pass 40/40. Browser coverage checks all four steps, learner-facing copy, 320/390/900/1280px layout fit, and 16px mobile body text. Visual screenshot review remains pending: the active in-app browser rejected the local `file://` URL, and no approved current screenshot or browser route was available. No alternate browser path was attempted. No item content was copied from contest papers.

### 2026-11-02 public contract regression recheck

On the current local branch, reran the public 7.NS.A screener plan, authoring/release manifests, analysis, report projections, scoring readiness, and public workbook contracts together with AMC/contest review analysis and browser flows and the teacher paper-builder/A4 browser flows: 76/76 pass. This confirms the public workbook and local paper review still work while the separate 7.NS.A diagnostic remains answer-free and locked. These tests do not inspect or approve private candidate items, provide visual approval for the private R6 workbench, replace the pending screenshot/A4 review, or satisfy human review, pilot, and release gates. No private item content was accessed.

### 2026-11-03 Grade 7 plan boundary clarification

Clarified in the public Grade 7 annual-plan example that it does not assess the learner's current level or assigned course. This is a copy-level boundary and does not change the separate private 7.NS.A screener or its release state.

Verification: Grade roadmap model suite passes 12/12; changed roadmap data syntax check and `git diff --check` pass. Browser, current R6 visual, and A4 print checks were not run. The requested desktop/mobile captures and PDF would be current QA evidence for the locked R6 workbench; none was supplied, so that review remains open. No private candidate content was accessed; local only.

### 2026-11-03 roadmap and contest diagnostic browser regression

The competition paper-review browser test now accepts the existing `GFIELD_CHROME_EXECUTABLE` optional override, matching the roadmap browser suite. Playwright's expected Chromium revision was absent from this Mac cache; using the already-installed Chrome executable made the suite runnable without installing a browser. Corrected one stale Grade 8 comparison assertion to match the currently rendered school Geometry copy.

Verification: roadmap model/browser plus competition paper-review model/browser suites pass 69/69 in one run. Grade 7 NS.A public workbook, screener plan, authoring manifest, analysis, report projection, scoring readiness, and release manifest tests pass 61/61. Automated responsive browser checks are included; no screenshot or print review of the locked R6 candidate was performed. It remains locked pending approved current R6 evidence and independent reviews. No private item content was accessed; local only.

### 2026-11-03 teacher paper builder mobile list flow

Removed the phone-width nested scroll limits from the 36-item problem list and selected-question list. Both now follow the page's normal scroll; the fixed count shortcut still jumps to paper settings. The browser test accepts `GFIELD_CHROME_EXECUTABLE` as a local override when Playwright's pinned Chromium is missing.

Verification: the teacher paper-builder browser suite passes 11/11, covering all 12 public unit sets, separate answer keys, A4 pagination and overflow checks, mobile/tablet widths, and the 390px full-list flow. The updated 390px page was rendered and visually inspected; all 36 items appear in order and the viewport has no horizontal overflow or clipping. No print-source change was made. This is public paper-builder QA only and does not change the private R6 diagnostic gate. No private item content was accessed; local only.

### 2026-11-03 A4 print sample visual review

Generated and inspected a temporary A4 student paper from three public Grade 7 workbook items with the formal cover. The three pages are one cover plus two numbered question pages. Titles, metadata, calculated visuals, choices, answer space, watermark, and folios are readable without overlap, clipping, blank pages, or missing glyphs. Temporary PDF and page renders are removed after QA. This verifies the public teacher paper builder only; it is not visual QA evidence for either private candidate: the 42-item Grade 7 AMC 8 R6 workbench or the separate 18-slot Grade 7 `7.NS.A` unit screener. No private candidate content was accessed.

### 2026-11-03 private candidate identity and QA artifact recheck

Corrected an earlier handoff association: the private R6 `review-workbench.html`, `candidate-form-order.json`, and requested desktop/mobile/A4 visual QA belong to the 42-item Grade 7 AMC 8 contest candidate at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-amc8-20261029`. They do not belong to the separate 18-slot private Grade 7 `7.NS.A` unit screener at `/Users/docssam/Documents/Codex/GFIELD-private/boarding-school/grade7-nsa-20261017`.

Metadata-only check on 2026-11-03 confirms the AMC candidate's desktop, 390px and 320px screenshots and A4 PDF are still timestamped 2026-10-29 22:24:17, while its current review workbench is timestamped 2026-10-30 02:59:31. They predate the current workbench and cannot close its visual gate. No private item content was opened. The AMC R6 candidate and the 7.NS.A screener both remain locked pending their own independent review and release requirements; no user file delivery or approved browser route was received in this turn.


### 2026-11-03 Math Kangaroo comparison regression follow-up

Fixed the stale source-freshness assertion after verifying the official scoring page on 2026-11-03. The Grade 7/8 browser helper now omits the official-percentile input for Grade 9 records, which may legitimately lack the optional reported value. Verification on this branch: public Grade 3–12 roadmap, competition-review analysis, answer-safe local-record, and profile model suites pass 36/36; public Grade 7 NS.A/workbook contract suites pass 81/81; Grade roadmap and competition-review browser suites pass 49/49. The browser suite used Playwright 1.62.1 restored temporarily in `/tmp` from lockfile-pinned package tarballs after SHA-512 integrity checks, plus the already-installed Chrome binary. No project dependency or lockfile changed. `git diff --check` and changed-test syntax checks pass. No private item or learner record accessed; local only.

### 2026-11-03 G·MAP branded learning map refresh

Generated a branded wide illustration from the existing learning-world art, preserving its connected study islands and math landmarks while matching G·MAP's violet/lavender and warm cream palette. Saved the optimized 1800×720 image as `assets/roadmap/mathematics-learning-world-gmap.webp`; the previous asset remains intact. The Grade 7 guidance prompt now sits inside the desktop map and clears every route stop. Phones retain the text-first vertical path.

Verification: the Grade roadmap browser suite passes 31/31, including branded artwork for Grades 3–12, prompt placement and overlap checks, and 320px/390px/tablet responsive layout. Rendered and visually inspected the 1280px local preview. `git diff --check` passes. No private items or learner data accessed; local only, no push or deployment.

### 2026-11-03 map-first grade route ordering

Moved the shared route map ahead of the school/contest/SAT detail cards and concept bridge. This lets the branded G·MAP scene appear earlier for Grades 3–6 and 8–12 while keeping every grade's content, selected state, route labels, and interpretation boundary intact. Grade 7 keeps its map-specific prompt and hidden curriculum cards.

Verification: the 31/31 roadmap browser suite passes with new desktop-order assertions for every non-Grade-7 route; it also retains branded-asset checks for all grades, Grade 7 prompt bounds/no overlap, and 320px/390px/tablet responsive checks. Visually inspected the 1280px Grade 8 preview. Local only; no private item access, push, or deployment.

### 2026-11-03 private QA artifact identity clarification

The current private `7.NS.A` draft SHA-256 is `476dc1c201a0ac07c6d6888db986ec7c1892604885c40d59d421fe7a7420e732`, matching the pack hash recorded in `grade7-nsa-20261017/private-layout-qa-revision11-20261029.md`. Its local answer-free QA set therefore corresponds to the current revision-11 content: Korean, English, and Simplified Chinese at 320px, 390px, A4, and Letter; six 18-page PDFs are present. These materials were visually inspected and include documented mobile pan, diagram-label/print-alignment, dense-copy, and cosmetic equation findings. The screener remains locked and those rendered checks are not independent human, rights, accessibility, pilot, or release approval.

This evidence is separate from the private Grade 7 AMC 8 R6 workbench. The latter's current workbench source is newer than its available desktop/mobile screenshots and A4 PDF; no current R6 visual review is claimed. The local browser still rejects its private `file://` URL, and the existing notes require owner-provided captures/PDF or an explicitly supported route rather than an alternate rendering path. No OCR was needed for this metadata/hash reconciliation.

### 2026-11-03 G·MAP phone route-label readability

The map's four selectable route names were rendering at about 13px on phones. Raised them to 16px and the numbered stop labels to 14.4px so the route remains readable without changing the route copy, illustration, or learning state. Bumped the roadmap CSS cache version.

Verification: the Grade 3–12 roadmap browser suite passes 31/31, including a new assertion that mobile route labels are at least 16px, all-grade branded-map coverage, keyboard selection, and small-phone/tablet/landscape reflow. In the current local preview, inspected the Grade 7 map at 390px and 320px; all four labels compute to 16px, node labels to 14.4px, and document width equals viewport content width at both sizes (375/375 and 305/305 CSS px, respectively). The visual map and current route stops remain legible. Local only; no push or deployment.


### 2026-11-03 G·MAP map palette and phone presentation

Replaced the shared route artwork with a higher-contrast G·MAP version: deep-violet path, ivory island surfaces, lavender math forms, and restrained sage trees. The image was created with the built-in image tool from the previous map composition, has no labels or logo, and is optimized as a 1983×793 WebP (186 KB). Desktop keeps route stops over the islands; phones show the panorama as a 2.5:1 strip above the vertical route. Mobile grade-comparison descriptions and contest guidance/domain labels were also enlarged.

Verification: the Grade 3–12 roadmap browser suite passes 33/33, including map coverage for all grades, mobile map-strip asset/size, comparison text size, contest guidance size, and 320px/390px no-overflow. Local renders were visually reviewed at 1280px, 390px, and 320px; stop cards remain legible over the art and route names remain in vertical flow on phones. `git diff --check` passes. Code and asset were committed locally as `b3461cfb7`; no push, deployment, or Drive sync.

### 2026-11-03 shared Pre-Algebra reference integrated

Read the user-provided `AmysMathConcepts_Prealgebra_Complete_Unit1.pdf` via embedded text; it was not a scan, so OCR/Apple Vision was unnecessary. Reordered the optional concept-flow example to match its Unit 1 sequence: build/evaluate variable expressions → exponents/order of operations → translate words into expressions → operation properties → distributive property → combine like terms. The note labels this as a source-informed example, not a grade placement or diagnostic result. No exercises or answer keys were copied.

Verification: Grade roadmap model tests pass 12/12 and Grade 3–12 roadmap browser tests pass 33/33, including 320px/390px/tablet/desktop concept-flow layout. `git diff --check` passes. This updates public roadmap copy only; private candidates and their separate review gates remain unchanged. Local only; no push, deployment, Drive sync, or external API call.

### 2026-11-03 contest review and official-source recheck

Rechecked MAA's current AMC overview and 2026–27 Invitational guidance. The public manual paper review remains limited to user-entered marks, self-selected domains/error reasons, descriptive within-paper comparisons shown only when each compared domain has at least three attempted items, and a conditional raw-score reference. The three-item display rule is not a validated diagnostic threshold. It makes no AMC/AIME level or school-placement inference. Updated the current AMC overview source verification date to 2026-11-03. The 2027 AIME score thresholds are cycle-specific and require age 13 and other eligibility; the UI shows score-target progress only for a matching US/Canada MAA contest, form, date, and cycle, and does not determine eligibility.

Verification: current roadmap/contest/profile/model suites pass 34/34, browser suites pass 51/51, and source/catalog contract suites pass 16/16. A synthetic AMC 8 review was rendered at 1440px and 390px; the phone page width remained 390/390 and local storage stayed empty. The skip link seen in the full-page capture was offscreen in the actual viewport, with focus on the report heading. `git diff --check` passes. Read-only Claude review could not start because Claude Code CLI reports `Not logged in`; no Claude review findings are claimed. No private candidate or student data was accessed. Local only; no push or deployment.


### 2026-11-03 full grade-route and comparison recheck

Reran the Grade 3–12 roadmap model and browser suites on the current branch: 46/46 passed. Coverage includes the inferred Grade 9 bridge; side-by-side grade plans; MAP Growth comparisons gated on matching records/norm metadata; contest record pairs gated on the same program, paper date, and memo; manual contest-domain counts that report observations without assigning a skill level; official Math Kangaroo grade-band links; and mobile/tablet route and comparison layouts. Tests confirm that matching records are displayed as raw comparison evidence and are not converted into grade ranks, adjusted contest levels, predicted qualification, or course placement.

The official records and projection flows are browser-tested; this run does not constitute a full human visual review, school curriculum approval, or student validity study. The separate Grade 7 `7.NS.A` candidate remains locked, and no private candidate was accessed by these repository tests. Local only; no push or deployment.


### 2026-11-03 GFIELD Algebra 1 start and course route selector

Removed the Grade 7 annual-plan link to AoPS Introduction to Algebra and replaced it with the internal GFIELD Algebra 1 course section. Added a standards-scoped five-unit sequence, one original short application problem per unit with its worked solution and extension, and an original first lesson on preserving equality. The unit map records official Common Core High School Algebra/Functions codes for scope; the teaching text and examples are newly authored. The course now has a usable first pass across all five units; full lesson sequences and practice sets remain to be authored.

Added an explicit current-course selector showing a learner-chosen prior course, current course, and one of the available next courses. Grade alone never selects a course. Algebra 1 lets the user choose Geometry or Algebra 2; other routes expose their configured branches. The selection is view-only and does not write a learner record. Revised the optional Pre-Algebra-to-Algebra 1 bridge into curriculum language: variable representation, integer exponents, expression translation, equivalent expressions, distributive property, and like terms. Removed the visible Korean label the user prohibited while retaining internal source provenance for course-planning metadata.

Verification: manually inspected the local Grade 7 page after cache-busting, selected Algebra 1, then chose Pre-Algebra → Algebra 1 → Algebra 2. Confirmed the page has no visible AoPS Introduction to Algebra link or prohibited label, and Chrome reported no JavaScript errors. The first lesson and all five unit cards rendered. At a 390px mobile viewport (375 CSS px), the course cards stacked in one column with no horizontal overflow; the course anchor cleared the sticky navigation by 15px. `git diff --check` passes. The Node/Playwright test runner is not on this shell's PATH and no project `node_modules` is present, so automated test suites were not run. Local only; no push, deployment, Drive sync, or API call.

### 2026-11-03 Prealgebra concept-flow wording refinement

Renamed the optional concept example to “선택형 · 변수식에서 식 정리로” and aligned its six steps with curriculum language: writing/evaluating variable expressions, powers and order of operations, translating verbal relationships into expressions, equivalent expressions using operation properties, applying the distributive property, and combining like terms. Replaced the prior copy that presented this as a GFIELD learning flow with the user's requested scope note: it references the shared Prealgebra Unit 1 concept flow and is not a grade placement or diagnostic result. No grade assignment, diagnostic behavior, or lesson content was added.

Updated the model and browser assertions for the visible title, sequence, and scope note, and bumped the roadmap data script version so browsers fetch the revised copy. Confirmed in a fresh local browser tab that the six revised curriculum-language steps and the scope note render on the Grade 7 roadmap. `git diff --check` passes. Automated Node/Playwright suites could not run because Node and project dependencies are unavailable in this shell. Local only; no push or deployment.

### 2026-11-03 GFIELD Algebra 1 Unit 1 original lesson sequence

Expanded the first Algebra 1 unit from one application prompt to a seven-lesson GFIELD sequence with one worked example and two original practice questions per lesson (14 total). Lessons move from writing/evaluating variable expressions and reading terms/factors to translating verbal relationships, producing equivalent expressions, modeling and solving one-variable equations, and describing feasible ranges with inequalities. Every practice answer is hidden behind its own disclosure and includes a short reasoning cue. Updated the unit objectives and public state to indicate the Unit 1 sequence is published; Units 2–5 still have only their original unit prompts and extensions. These lessons are learning materials, not an ability diagnostic or placement rule. Scope references the official Common Core standards HSA-SSE.A, HSA-CED.A.1, and HSA-REI.A.1/B.3; all teaching text and problems are newly written.

The first unit now spans the desktop course grid so its expanded lesson sequence does not leave a blank parallel column. At phone width the first unit uses one content column, the lesson text is 15.2px, and the current rendered page measured 375px client width / 375px scroll width. Manually opened the first lesson and its answer in the local browser; the page rendered seven lessons and 14 answer disclosures with no console errors. Added model and browser regression assertions. `git diff --check` passes. Automated Node/Playwright suites were not run because Node and project dependencies are unavailable in this shell. Local only; no push, deployment, Drive sync, or external API call.

### 2026-11-03 Prealgebra concept-flow curriculum terminology

Reworded the six optional concept-flow steps with concise curriculum language: form and evaluate variable expressions; apply exponents and order of operations; translate a verbal situation into an expression; use operation properties to form equivalent expressions; apply the distributive property to expand expressions; and combine like terms to simplify. Kept the visible scope note that this is a shared Prealgebra Unit 1 reference example, not a grade placement or diagnostic result. Updated model and browser regression expectations and bumped the roadmap data cache version.

Verification: loaded the cache-busted local Grade 7 roadmap and inspected the rendered sequence; all six updated labels and the scope note appeared in order. `git diff --check` passes. Automated Node/Playwright tests could not run because Node is unavailable in this shell. Local only; no push or deployment.

### 2026-11-03 GFIELD Algebra 1 Unit 2 original lesson sequence

Expanded Unit 2, “일차 관계와 함수,” into six original lessons with two practice questions each. The sequence connects function notation and evaluation, contextual input/output domains, slope and initial value with units, table/equation/graph representations, intersections of linear relationships, and building a linear function from a situation. Each lesson includes an objective, concept explanation, worked example, and answer/feedback disclosures. Added official Common Core Functions scope links alongside the existing Algebra link; updated course status and regression assertions. No external textbook lesson text or exercises were copied.

Verification: inspected the current local Grade 7 page after cache-busting. The six Unit 2 lessons render in order, the first lesson and answer disclosure open correctly, both official standard links resolve to the intended HSA/HSF pages, the Unit 2 card spans the desktop course grid, and the browser showed no page errors. `git diff --check` passes. Automated Node/Playwright tests could not run because Node is unavailable in this shell. Phone rendering for the expanded Unit 2 sequence remains to be checked. Local only; no push or deployment.

### 2026-11-03 GFIELD Algebra 1 Unit 3 original lesson sequence

Expanded “연립방정식과 부등식” into six original lessons: interpreting a system's solution as a graph intersection; substitution; elimination and solution-preserving transformations; modeling contextual conditions; one-variable inequality solution sets; and feasible regions for systems of linear inequalities. Each lesson has an objective, concept explanation, worked example, and two practice questions with answer/feedback disclosures. Scope codes cover HSA-REI.B.3, C.5/C.6, D.10/D.12, and HSA-CED.A.3, checked against the official [Common Core HSA-REI page](https://www.thecorestandards.org/Math/Content/HSA/REI/). The first three sequence cards span the desktop grid; they use one column on narrow screens. Course status, data assertions, and browser assertions now include Unit 3.

Verification: opened the current local Grade 7 page with a cache-busting URL, expanded the Unit 3 sequence, first lesson, and its first answer. The page rendered six lessons and the answer with no browser console errors; the card spans the course grid. `git diff --check` passes. Automated Node/Playwright tests could not run because Node is unavailable in this shell. Phone rendering of the expanded Unit 3 sequence remains to be checked. Local only; no push or deployment.

### 2026-11-03 GFIELD Algebra 1 Units 4–5 and full-course lesson sequences

Completed the five-unit Algebra 1 course map with original lesson sequences for Units 4–5. Unit 4 has six lessons on exponent properties, polynomial terms and operations, the distributive property, common-factor factoring, comparing linear/exponential patterns, and interpreting exponential-model parameters. Unit 5 has seven lessons on quadratic expressions, factoring, solving by factoring and the quadratic formula, graph zeros/symmetry, vertex extrema, and contextual models. Each lesson includes an objective, concept explanation, worked example, and two original practice questions with answer and feedback disclosures. The full course now has 32 lessons and 64 practice questions across five units. The public course status reflects that all five unit sequences are authored.

Scope references were checked against official [HSA polynomial standards](https://www.thecorestandards.org/Math/Content/HSA/APR/), [HSA equation standards](https://www.thecorestandards.org/Math/Content/HSA/REI/), [HSF interpreting-functions standards](https://www.thecorestandards.org/Math/Content/HSF/IF/), and [HSF linear, quadratic, and exponential models](https://www.thecorestandards.org/Math/Content/HSF/LE/). Lesson text, examples, and questions are GFIELD-authored.

Verification: current local Grade 7 page rendered all five unit cards and all 32 lessons. Opened Unit 4 and Unit 5 sequences and lesson details at desktop width; checked the six-lesson sequences in Units 2–4, the seven-lesson Unit 1 and Unit 5 sequences, and the expanded answer data. At 390px phone width, all five cards remained one column, the page measured 375px client / 375px scroll width, and lesson headings rendered at 14.4px; browser console contained no errors. Regression assertions now cover all five units, every lesson's required content fields, answer/feedback data, desktop order, and mobile no-overflow/lesson counts. `git diff --check` passes. JavaScriptCore via `osascript` parsed all five modified JS/CJS files and checked the course data invariants (32 lessons, 64 practice questions). The full Node/Playwright suites could not run because Node is unavailable in this shell. Local only; no push or deployment.

### 2026-11-03 Unit 5 model-selection alignment

After checking the Unit 5 objectives against its lesson sequence, revised the final lesson to explicitly select an appropriate quadratic model from a table using first and second differences, make a bounded prediction, and explain why data outside the observed range is still needed. Kept the contextual domain/max-area task and added a second quadratic-table practice item. This closes the stated Unit 5 goal to choose among linear, exponential, and quadratic relationships and discuss model limits.

Verification: cache-busted local Grade 7 page shows the revised seventh lesson; opened its model explanation and first answer. No browser errors. JavaScriptCore syntax/data checks pass for the current course and test files; `git diff --check` passes. Full Node/Playwright test suites remain unavailable in this shell. Local only; no push or deployment.

### 2026-11-03 Algebra 1 A4 workbook route

Connected the GFIELD-authored Algebra 1 course to a dedicated A4 print view. The course page now links to a workbook where a learner can choose the full course or one unit and select a student edition with writing space or a teacher edition with answers and reasoning cues. Both editions read the same course data; no external textbook lessons or question text are pulled in. CSS paged media supplies A4 sheets without adding a runtime dependency. Student lesson notes and practice sheets are separate pages so each exercise gets writing room; teacher answer keys are separate pages.

Verification: the local course link opens the workbook. The full student edition renders 5 units, 32 lessons, and 64 original practice prompts; a one-unit view renders 7 lessons and 14 practice prompts. The Unit 5 quadratic teacher edition renders 7 lessons and 14 separated answer entries. All checked sheet boxes measure 297mm high and have no screen-layout overflow. The workbook UI remains 375px wide at a 390px mobile viewport, with no horizontal page overflow. Screens show the GFIELD violet palette, Korean text, A4 cover, student and teacher controls. JavaScriptCore parses both the workbook renderer and course source; `git diff --check` passes. The native print dialog and a saved PDF were not generated in this check; use the workbook's print button to open the browser's Save as PDF/print flow. Local only; no push, deployment, Drive sync, or API call.

### 2026-11-03 Prealgebra flow terminology refinement

Refined the optional six-step flow into curriculum language: represent a relationship with a variable and evaluate by substitution; apply exponents and order of operations; express a verbal relationship as an algebraic expression; use operation properties to form equivalent expressions; expand with the distributive property; and combine like terms to simplify. Kept the shared-Unit-1 source note and explicit boundary that this example is not a grade placement or diagnostic result. Updated the browser assertion and script cache version. No course placement or diagnostic behavior changed.

Verification: `git diff --check` passes. Chrome Guest displayed the cache-busted Grade 7 roadmap with all six revised terms in the intended order and the scope note intact. The Chrome Guest print preview displayed the selected Unit 1 student workbook as a 16-page document with lesson and practice content. It was not printed or saved. Node/Playwright is unavailable in this shell, so the edited browser assertion was not executed. Local only; no push or deployment.

### 2026-11-03 Numeric fraction rendering and Algebra 1 teacher-bank integration

Added a small shared math-text renderer for numeric fractions written as `numerator/denominator`. It builds accessible stacked numerator/denominator markup with a horizontal fraction bar while preserving operators, units, and non-fraction slashes. Applied it to GFIELD Algebra 1 roadmap lesson content, the A4 Algebra 1 workbook, and the teacher paper builder (question list, preview, choices, student sheet, and teacher key). The curriculum source remains readable plain text; the display layer formats the fractions. The question-bank inventory now distinguishes 432 public workbook questions from 64 GFIELD-authored Algebra 1 practice questions. All five Algebra 1 units remain available as original practice; no private diagnostic items were added.

Verification: In the local browser at `http://localhost:8765`, visually checked the Algebra 1 roadmap answer and teacher A4 answer key: `(8/3, 14/3)` displays with horizontal bars, and the accessible names read “3분의 8” and “3분의 14.” Also checked Grade 7 ratio question choices and the Algebra 1 teacher workbook. The parent geometry renderer symlink serves successfully over the existing local server (HTTP 200). `git diff --check` passes. Node/Playwright is not installed on this shell, so browser test code was updated but not executed; local interactive verification was used instead. No printing/PDF save, push, Drive sync, API use, or deployment.

### 2026-11-03 Fraction display sweep across public learning pages

During the fraction-display sweep, checked the existing Grade 7 `7.NS.A` student workbook and Grade 6 `6.NS.C` concept lesson, which already render their fractions with MathML. At both 390px and 1280px, the 36-item Grade 7 workbook rendered 258 MathML fraction bars and the concept lesson rendered 32; mathematical content showed no slash-form fractions in the checked view. Both pages had matching client/scroll widths, no page errors, and no horizontal overflow under screen and print media. The Grade 7 workbook's response/count navigation still uses slash separators intentionally as progress notation. This was direct local-browser inspection, not a test-suite or saved-PDF run. No private content was accessed; local only.
### 2026-11-04 LIVE 원본 자료 웹 검색 확인 및 AMC 10 개념 연계

사용자 요청에 따라 연도별 AMC/AIME 원본 자료를 웹에서 다시 확인했다. LIVE의 공식 연도 색인은 MAA의 법적 사용 허가를 명시하고 266개 회차·6,500문항·256개 개념을 표시한다. 로컬 연도별 문항·정답 목록도 266개 회차와 6,500문항으로 일치한다. AMC 8 2026, AMC 10 B 2025 정답표, AMC 12 1950, AIME 1983 전문 풀이, AIME 2026 I 페이지를 열어 인쇄 PDF/정답/전문 풀이/문항별 풀이 링크가 제공되는 것을 확인했다. MAA 공식 2022 AMC 10A 해설 PDF는 교육 목적 공유와 출처 표시를 허용하지만 영리 목적 복제·배포에는 서면 허가가 필요하다고 밝힌다. 이에 따라 시험지·문항·원문 해설을 GFIELD로 복사하지 않고 허가된 원본 제공처 링크를 사용한다.

AMC 10 원본 결과에서 오답·미응답 문항의 LIVE 개념 태그를 뽑아 GFIELD 자체 25문항 모의고사로 전달하고, 그 모의고사 이후에도 개념 태그가 유지되도록 연결했다. AMC 10 자체 개념 연습 12문항에 출처 태그와 편집 검토 crosswalk를 추가해 태그가 일치하는 문항을 우선 표시한다. 연결 문항이 없으면 선택된 넓은 영역 연습을 보여 준다. 이는 원본 풀이 태그와 GFIELD 창작 문항의 편집상 연결이며 검증된 진단 또는 난도 동등화가 아니다. AMC 8/12/AIME의 원본 개념에서 자체 문항까지 잇는 개념별 crosswalk와 연습은행 확장은 남아 있다.

확인: 현지 브라우저에서 2025 AMC 10 A의 인쇄 PDF, 정답표, 전문 풀이, 문항별 출처 링크를 보았고 공개 답안 대조가 25문항을 채점했다. 오답·미응답 결과에서 LIVE 개념이 연결되었으며, 후속 URL에 연도·시험형·문항·개념 태그가 포함되는 것을 확인했다. AMC 10 개념 연습에 `linear-equation,casework`를 전달했을 때 3개의 관련 GFIELD 창작 문항만 표시됐다. 추가 자동화 테스트는 실행하지 않았다. 외부 자료는 열람만 했고 로컬 저장소에 복사하지 않았다. 변경은 Mac 로컬 브랜치 `codex/boarding-g7-nsa-mac-20261017`에서 진행 중이며 아직 커밋·푸시하지 않았다. `raw_youtube.txt`는 수정하지 않았다.

출처: [LIVE AMC/AIME 연도별 원본 색인](https://live.poshenloh.com/past-contests), [2025 AMC 10 B 공개 정답표](https://live.poshenloh.com/past-contests/amc10/2025B/answers), [MAA 공식 2022 AMC 10A 해설 PDF](https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf).

### 2026-11-04 AMC 10 학년별 기준선 웹 회수

기존 연도별 점검 결과, AMC 시험 원본 라이브러리는 266개 회차 전체를 갖추고 있으며 AMC 10/12 학년별 평균은 2007–2011, 전체 모집단 평균·상위 경계는 별도 출처 범위로 이미 정리돼 있다. Grade 7 AMC 10 전국 평균은 2019 A형 1,982명·59.72가 현재 확인 가능한 정확 학년 자료다.

MAA 역사 통계의 2022 Internet Archive 화면은 2009–2021별 Grade Report 메뉴를 보여 주지만, 선택 후 보고서 표는 캡처에 없어 회수되지 않았다. 현재 원본 호스트는 521 오류를 반환했다. 2010 MAA 보고서 재게시본에는 2007–2010의 Grade 10/9/8 이하 평균이 있으나 Grade 7을 따로 나누지 않으며 기존 CSV 행과 중복된다. 2021 Grade 7 성적 수치는 포럼 재인용만 찾았으므로 제품 데이터로 옮기지 않았다. 상세 출처와 제한은 `docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`의 2026-11-04 절에 기록했다.

변경은 근거·인수인계 문서만이다. 새 통계 행은 추가하지 않았다. `git diff --check` 통과. 외부 변경, Claude API 호출, push, 배포, Drive 동기화 없음. 다음에는 보존된 MAA Grade Report 본문 또는 원본 학년별 집계를 연도·폼별로 회수해 기존 기준선과 중복 여부를 대조한다.

### 2026-11-05 AMC 10/12 학년표 재검색

MAA 56th Annual report의 [Doczz 검색 가능 보관본](https://doczz.net/doc/1401277/56th-annual---american-mathematics-competitions)에서 2002–2005 recorded grade별 참여·평균 Table II와 Table I의 전체 폼 참가 수·평균이 함께 있음을 확인했다. 오래된 UNL PDF의 [Archive-It 보존 주소](https://wayback.archive-it.org/all/20081031153754/http://www.unl.edu/amc/d-publication/d1-pubarchive/2004-5pub/2005-HSsummary.pdf)도 찾았으나 직접 열기는 세션 확인에서 멈췄다. Doczz HTML 텍스트는 다단 표 열 순서를 섞으므로 2003/04 수치를 추정하지 않았다. MAA 작성 2010 High School Summary의 Scribd 사본은 2007–2010 폼별 학년 인원/평균을 제공하지만 현재 데이터와 중복된다. 근거와 제한을 `docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 상세 기록했다.

다음 작업: 56th report의 인쇄 8쪽을 시각적으로 읽을 수 있는 허용된 사본을 더 찾거나, 원표 이미지 확보 후 Apple Vision OCR과 육안 확인을 병행한다. 행·열을 확인하고 grade-count 합계 및 weighted-mean 대조가 완료될 때까지 2003/04 grade baseline은 만들지 않는다. Branch `codex/boarding-g7-nsa-mac-20261017`; latest before this entry `03102e5f7`. Changed files are documentation only. `raw_youtube.txt` stays untracked and untouched. No remote, Drive, Claude API, paid call, test, or deployment.

### 2026-11-05 AMC 인쇄 보고서 아카이브 공개 범위 확인

[Ian Calaway의 AMC archive 안내](https://sites.google.com/view/ian-calaway/amc-archive/)는 1980–2010 고교 연례보고서의 디지털 아카이브 보유를 밝히지만, 웹 페이지에서 공개 연결된 파일은 1968년 보고서와 1990년 서문 발췌뿐이다. 검색에 나타난 연도별 `Yearbooks` Drive 폴더의 2004.pdf는 Apple Vision으로 앞부분을 확인한 결과 지역 학교 연감이었다. AMC 자료가 아니므로 제외했다. 저자의 [논문](https://icalaway.github.io/job-market-paper/Calaway_JMP.pdf)은 1980–2010을 종이 보고서에서 수집했고 상위 점수자 명단에 학년이 포함된다고 설명하지만, 이 명단이나 개인 데이터는 공개 재사용 가능한 학년 규준이 아니다. 2003/04 학년 셀은 시각 검수 가능한 연례보고서 표가 확보될 때까지 비워둔다. 상세 내용은 `docs/AMC_GRADE_COMPARISON_EVIDENCE_2026-10-30.md`에 추가.

이번 확인에서 `/tmp/AMC_Annual_Summary_2004_Calaway.pdf`는 검색 결과와 무관한 지역 고등학교 연감으로 확인되어 제품 데이터에 사용하지 않았다. PDF 검수 SKILL은 읽고 사용했으며 별도 산출 PDF는 만들지 않았다. Repo에는 두 인수인계 문서만 추가 편집한다. Branch `codex/boarding-g7-nsa-mac-20261017`, previous commit `1bf430aba`. `raw_youtube.txt`는 그대로 둔다.


### 2026-11-05 · 2014 AMC 12A Taiwan 문항응답 표 추가

- 웹에서 99CEF 2014 AMC10A/12A 보고서 p.25의 Taiwan AMC12A 표를 Apple Vision OCR 후 렌더 이미지와 대조했다. 같은 날 GEMT 2014 AMC10B/12B 보고서 p.19의 Taiwan AMC12B 표도 확인해 별도 데이터로 추가했다. 코호트는 각각 n=4,829(보고 평균 80.30), n=1,886(보고 평균 77.7)이며, 50개 문항 키와 응답률 행을 대조했다.
- 2014 AMC12A 세계 표 Q25는 26.99% 합계인 원문 인쇄 오류라 그대로 억제된다. 두 Taiwan cohort는 각 원본의 별도 모집단 표라서 오류가 있는 세계 표 값을 바꾸지 않은 채, 별도 원표의 25문항 지역 응답 비교를 선택할 수 있다. 집단 선택 UI는 각 source의 응시자 수를 동적으로 보여준다.
- 검수: 각 CSV와 런타임 25행 일치, LIVE 키 25개씩 대조, 응답률 합계 오차 최대 0.01%p(12A)·0.02%p(12B), 점수 평균 80.30·77.65/150(보고된 77.7 반올림) 확인, Global 12A Q25 억제 유지, `git diff --check` 통과. 브라우저 테스트는 Mac 잠금과 이 실행 셸의 Node 미설치로 실행하지 못했다. `raw_youtube.txt` 미수정. 변경은 로컬 전용; push·배포·Drive 동기화 없음.
- 근거와 제한은 `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`와 historical AMC README에 기록.


### 2026-11-05 · 2015 report PDF recovered; AMC10A discrepancy verified

Recovered the original [99CEF 2015 AMC10A/12A report](https://web.archive.org/web/20160406192614id_/http://www.99cef.org.tw/userfiles/2015AMC10A12AReport.pdf), rendered printed pp.6, 11, 12, 25 and checked with Apple Vision OCR plus visual review. This supersedes earlier notes that the archived PDF was inaccessible or that the 2015 AMC12A Taiwan table had only indexed-text verification. The Taiwan 12A table (n=5,419; report mean 83.17/150) was checked on p.25; all 25 keys match LIVE, and its rounded response rates imply 83.16495/150.

The AMC10A discrepancy is present in the report itself: Global n=66,591 and report mean 73.59 versus 69.47235 implied by the printed item rates; Taiwan n=5,087 and report mean 84.52 versus 81.46035 implied by its printed item rates. All 25 keys match LIVE and item rows sum within rounding. The original tables remain unchanged. Do not add the Taiwan AMC10A population. The existing Global AMC10A table remains available as item-response context, with a visible warning that it is not a score norm. These results and UI notice are recorded in the research log, coverage CSV, and historical AMC README.

2015 B-form web search recovered the LIVE original-paper and solutions pages but no full-cohort item-response report; the Bard result remains a separate local sample (AMC10B n=24, AMC12B n=6). 2016 B-form search found no full-cohort item table or exact-grade table. The contemporary results notice reports means 67.79 (10B) and 70.90 (12B), while later annual tables report 65.4 and 68.65; underlying MAA ReportViewer body is not preserved. The 10B mean was already hidden; 12B mean is now hidden as well. The AIME floors and top-1% cutoffs remain separate markers. Next: continue seeking the 2016 report body or corroborating primary dataset; then advance chronologically to 2017 response and grade tables. Keep local venue data separate from all-participant cohorts. `raw_youtube.txt` stays untracked and untouched. No push, deployment, Drive synchronization, or paid API call.

### 2026-11-07 · 2017 AMC 전체 통계 출처 교정 및 평균 충돌 보류

2017 AMC 10A/10B/12A/12B AIME cutoff CSV의 출처를 각 A/B contemporaneous notice로 바로잡았다. AMC 10A 59.33, 10B 66.56, 12B 58.35 평균은 공개 연도표 두 곳에서 일치해 평균 출처 링크를 갱신했다. AMC 12A 평균은 56.99와 60.32로 상충해 UI에서 제거했다. 2017 B 폼의 미국 내 전체 문항 응답률이나 국가 전체 학년 표는 아직 회수되지 않았다. Bard의 AMC10B n=16, AMC12B n=3 지역 결과는 URL이 연구 로그에 있으며 국가 규준·문항 응답률과 분리한다. LIVE 연도별 원본/키/풀이 링크는 종전대로 쓴다. `git diff --check` 통과. 최신 커밋은 작업 전 `e7d444aeb`; 이번 변경은 아직 미커밋. `raw_youtube.txt` 미수정·미추적 유지.

다음은 연대순으로 2017 MAA 결과표 본문과 학년/문항 응답 표를 계속 회수하고, 회수된 원본은 인구집단·시험 폼별로 독립 대조한다. 출처 간 통계가 상충하면 화면에 평균/경계를 내보내지 않고 원표를 더 찾는다. 확인 출처: [2017 AMC 10A/12A cutoff](https://ivyleaguecenter.org/2017/02/23/2017-amc-1012-a-aime-cutoff-scores/), [2017 AMC 10B/12B cutoff](https://ivyleaguecenter.org/2017/03/01/2017-amc-10b12b-aime-cutoff-scores/), [AMC10 연도별 평균](https://www.mt100edu.com/h/576.html), [AMC12 평균 교차 검토](https://www.think-matrix.com/math_planet/awards_setting_and_historical_result), [Bard 지역 결과](https://www.bardmathcircle.org/p/2017-amc-1012b-results).

### 2026-11-07 · 2018 AMC B source check

2018 A/B cutoff CSV의 네 행은 2018-03-02 결과 페이지로 연결했다. 페이지 본문의 B cutoff bullet은 형식을 A로 잘못 적지만, 바로 아래 최종 결과표가 10A 111, 10B 108, 12A 93, 12B 99로 명시한다. 두 값은 그 표를 기준으로 유지하고 CSV 메모에 오류 위치를 알렸다. 전체 평균은 제3자 표에서 0.01점 차이(10B 57.81/57.82, 12B 57.85/57.86)이며 현재 값 유지, 원 MAA 점수보고서 미회수. Bard 지역 기록 n=17 (10B; 7학년은 없음), n=1 (12B, 11학년)뿐이라 국가 학년 기준으로 쓰지 않는다. 2018 B 전체 문항 선택률은 여전히 미발견. 변경 미커밋; 다음 2019년으로 넘어가기 전에 정확한 출처 차이를 보존. `raw_youtube.txt` 보존.

### 2026-11-07 · 2019 B-score-report scope

2019 AMC10B/12B score-report copies are already recorded with counts and whole-cohort statistics (n=23,832/19,116). Web confirmation found these reports do not provide exact-grade means or item-by-item response choices; both coverage limits remain. The cutoff CSV now points all 2019 forms to the 2019 contemporaneous AIME cutoff notice. Bard 2019B grade observations are local only (10B G7 n=2, G8 n=1; 12B G11 n=7), kept separate. Commit `84efe32b7` records the source correction. `raw_youtube.txt` remains untouched and untracked.

### 2026-11-07 · 2020 AMC 10/12 coverage

Updated all four 2020 AIME cutoff citations to the contemporaneous notice reporting the MAA release: AMC10A/B 103.5/102 and AMC12A/B 87/87. Existing grade means and item response cover the 10A/12A forms with U.S.+Canada and Taiwan populations shown separately; they do not represent a single global grade baseline. The item-response CSV has only A forms. No all-participant B-form grade or item-response table was recovered in this search. Bard 2020 B grade results (10B n=9, 12B n=7) stay local-only. `git diff --check` and 2020 cutoff URL alignment are pending before commit. Next: inspect 2021 records by spring/fall administration and update only independently supported year/form sources. No push, deployment, Drive sync, API spend, or raw source-file edits.


### 2026-11-07 · 2021 Fall AMC response tables added

Web search recovered four 2021 Fall MAA Item Difficulty charts via TestDaily. Added all 100 item rows, runtime source entries, and four C/D coverage rows. Public Fall A/B labels map to LIVE canonical C/D; 2021 spring A/B item-response coverage stays not found. Chart respondent counts are 28,417 / 24,505 / 20,295 / 18,350; chart geographic scope is unstated. All marked answers were checked against LIVE and printed shares reconcile within rounding. The article contains separate grade/score charts that still require independent transcription and review before grade comparison. Cutoff citations now use the contemporaneous 2021 spring/fall notices. Next: inspect/transcribe the article’s grade-score tables with Apple Vision, check all denominators, form labels, and score totals before adding any grade-level comparison. `raw_youtube.txt` remains untracked and untouched. No push, deployment, or Drive sync.

### 2026-11-08 · grade-chart lead and 2022 response search

Identified four separate TestDaily-hosted MAA `Contest Score Grade Report with Percentile` images for 2021 Fall AMC10A/B and AMC12A/B. They show per-grade score counts and cumulative percentiles, label geography only as `Location: Overall`, and are not yet transcribed into grade-reference data because OCR cells need visual reconciliation. Keep the report's score-chart cohort counts separate from its item-difficulty chart counts and prose participation totals. Searched for 2022 AMC10/12 item-difficulty charts; no full response table recovered. MAA's 2022 AMC10A paper PDF is confirmed, and the catalog already links original paper/key/solutions. Next: finish 2021 grade-chart transcription and verification for grade comparison, then continue the year-by-year item-response search with 2022 forms. Latest data commit: `1f721d97c`. `raw_youtube.txt` remains untracked and untouched.

### 2026-11-08 · 2021 Fall AMC10/12 Grade 7 chart transcription and 2022 web search

The earlier note above is superseded for all four charts: the Grade 7 cumulative columns in TestDaily's MAA-attributed 2021 Fall AMC 10A/B and 12A/B images were visually reconciled. Five score thresholds per form now appear in paper review for completed Grade 7 AMC 10/12 papers. The display maps canonical C/D to the report's Fall A/B labels, retains printed cumulative-percentile values (students at or below each score), and states that geography/sample size are unstated. Data and limits are documented in `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md` and `competition/historical-amc-grade/amc-grade-percentile-thresholds.csv`. Exact-form web search found no 2022 full choice-response table or complete grade score chart; continue searching 2022 by report artifact and archive before moving on. No tests, push, deployment, Drive sync, API spend, or edits to `raw_youtube.txt`.

### 2026-11-08 · 2021 Fall all-grade percentile comparison connected

Continued from the original 2021 grade-chart images. Apple Vision OCR and visual review cover the upper/lower image halves for AMC10A/B and AMC12A/B. Added P50/P75/P90/P95/P99 boundaries for AMC10 Grades 7–10 and AMC12 Grades 7–12 (100 values, 20 form-grade cohorts), including each grade cohort's summed chart count. The paper-review comparison now uses the selected grade and shows its chart cohort size; cohorts under 100 are explicitly marked as sparse. The chart location remains “Overall” with geography unspecified; it is historical cohort context, not a current placement or exact student percentile. The coverage manifest and research log now describe these grade groups. 2022+ exact-grade and item-response recovery remains open. Browser visual review and tests are not recorded as complete. No push, deployment, Drive sync, paid API call, or edits to `raw_youtube.txt`.

### 2026-11-08 · 2020 A-form grade percentile charts added

Web search recovered the 2020 AMC 10A and AMC 12A MAA grade-score-percentile charts reproduced by TestDaily. Used Apple Vision OCR plus visual review on all three segments per chart. Added the five printed percentile boundaries for AMC10 Grades 7–10 and AMC12 Grades 7–12 (50 values / 10 form-grade groups), preserving chart cohort sizes and the “Location: Overall; geographic scope not stated” caveat. Paper review now loads grade thresholds for supported years and shows the selected year/form/grade. The source file and CSV have generic multi-year names. 2020 B and 2022+ grade-level tables and all-participant response charts remain open. Current validation so far is data/table structure and OCR visual review; browser QA is not complete. Next, reconcile all 2020 chart threshold cells and form/sample labels, check the UI with a browser when available, and continue year-by-year search. No push, deployment, Drive sync, paid API call, or edits to `raw_youtube.txt`.

## 2026-11-14 · 내 공부에 교과·경시 담기와 순서 조정

- User-approved Astra screen design applied to the canonical Mac boarding-roadmap.html. Default entry is now 내 공부, with 교과 opening the existing curriculum/grade map and 경시 opening the shared study picker. Existing hash deep links remain curriculum entry points. Main sections use a separate view attribute so legacy dynamic hidden states remain under the existing renderer's control.
- Added shared/boarding-study-plan.js, boarding-study.js and boarding-study.css. The browser-local versioned plan stores catalog IDs, chosen order, selected course and resource visits. It accepts only known catalog IDs, reads the latest saved state before writes, and refreshes other tabs on storage events. Removing a planned item keeps resource-visit history and all existing diagnostic/workbook records. Visits are labeled 열어 본 공부.
- Released Grade 6/7 units and Algebra 1/2, Geometry, Precalculus student workbooks can be queued alongside AMC 8/10/12/AIME archives, a specific year/form and supported topic practice. Kangaroo points to GFIELD practice. Contest years/forms reuse the existing original paper library. Grade 7 units also expose their existing public unit mock exams.
- Ordering controls support 위로, 아래로 and 먼저 하기, with keyboard focus restored to the moved item. New plan order changes the first/current and next study cards. Choosing an individual item opens its course card and persists selection.
- Verified new browser/state tests 3/3, covering mixed queue, reload, ordering, keeping visits after removal, duplicate papers, cross-tab synchronization, actual AMC topic opening, original paper year/form parameters, 320/390/768px overflow and 44px controls, and storage failures/untrusted IDs. Desktop and 390px screenshots inspected. Syntax and git diff --check passed.
- Existing roadmap browser tests now explicitly open #grade-map for curriculum assertions and check the revised 교과 navigation label. They pass 33/37. Four pre-existing expectation mismatches remain (extra AMC 12 links, Grade 9 default AMC program, expanded AMC 10 item count). The same four failures were reproduced using pre-change HEAD HTML/test in a temporary read-only mirrored site. Existing roadmap data tests pass 11/12, with a pre-existing Grade 6 competition-program expectation mismatch. These existing data and item sets were not changed by this feature.
- Preview is http://127.0.0.1:8774/boarding-roadmap.html?grade=7 from the canonical continuation. Ports 8765/8766 belong to other existing previews and were left running. Browser-local plans belong to their origin, so they are not shared between those ports. Local implementation only.
- Existing competition response-reference/coverage edits, the untracked 2009 dataset, design PDF output and raw_youtube.txt were present before this implementation and were preserved.

## 2026-11-14 · Remaining five checks repaired and learner flow verified

- Closed all five previously reported roadmap failures. Updated explicit expectations for Grade 3 AMC 8 and optional Grade 7 AIME, added AMC 12 references, Grade 9 AMC 10 default archive, current yearly-paper wording and 2021 spring/fall form labels. Removed stale fixed 12-question AMC 10 roadmap text. AMC 10 browser checks compare the expanded bank (58 items) with rendered questions, choices, topic filters and progress, and verify actual stacked fraction rendering.
- End-to-end mobile test adds Grade 7 rational-number work, AMC 8 counting practice and the 2023 original paper to one plan, moves counting first, submits an incorrect then correct response, returns, reopens the solved practice, switches to the school workbook, answers a real multiple-choice item, returns/reopens and confirms the restored answer, then opens the selected original year and returns to the same course card.
- Found and repaired an existing missing comma in competition/amc-grade-percentile-reference.js that threw a SyntaxError when opening original-paper results.
- Found and repaired original diagnostic saving. Current analysis supplies six review domains, including functions; the shared record validator only accepted older four/five-domain records. It now preserves existing formats and accepts the six-domain format. The save handler omits zero-count reasons, matching the validator. Regression coverage saves and reloads six-domain AMC 8/10/12/AIME records and keeps the older four/five-domain tests.
- AMC 8 topic attempts now use the existing GFIELDLocalLearningRecord practice storage, keyed by grade. Correct choices and previous wrong attempts restore when returning from another course. Saved visits continue to be distinct from solved questions and from diagnostic results.
- Added shared/boarding-study-return.js to existing study destination pages. Only entries opened from the plan (study=1) show an always-visible mobile-friendly return to the original grade's 내 공부. The workbook preserves this context when rebuilding settings URLs. The return bar is excluded from print.
- Final validation: 89/89 combined roadmap model/browser, study-plan browser, local-record and paper-analysis checks passed. Three targeted original-paper browser checks also passed, covering answer-key comparison, paper-year/form/print routes and diagnostic saving, and original result → complete AMC 8 mock → targeted practice with an actual correct response and explanation. Total 92 passing checks. Syntax checked all 56 distinct JS assets referenced by the four main entry pages. Diff whitespace check passed with CRLF recognized as line endings.
- Inspected 390px screenshots of the returning learner home and AMC 8 practice. Fixed the newly added save-status paragraph placement so the progress counter stays on one line. Existing responsive checks cover 320/390/768px.
- Preview remains http://127.0.0.1:8774/boarding-roadmap.html?grade=7. Changes are local. No physical printing or external deployment was performed. Existing unrelated competition response datasets and other untracked files remain untouched by this follow-up.

## 2026-11-14 · Study language selector and material-language routing

- Added the established three locales 한국어 / English / 中文（新加坡） to the boarding roadmap header. Singapore Simplified Chinese uses the existing zh-Hans identifier, alongside ko/en. New shared/boarding-study-locale.js translates the My study and competition picker navigation, queue labels, unit/topic names, ordering actions, accessible names, empty/error/status messages and year labels. Preference persists with URL locale taking precedence.
- The plan keeps the same canonical item IDs, order, selected course and chosen paper year/form when the language changes. Local study destinations receive one locale parameter, replacing the old hardcoded ko value, and the existing shared return link uses the same locale and original study grade.
- Verified the zh-Hans Grade 7 workbook really renders in Chinese and returns to the Chinese study home with the selected rational-number unit preserved. English and Chinese visible study content contains no leftover Korean. English/Chinese 320/390/768/1440px layouts have no horizontal overflow. Corrected Chinese paragraph line breaking and mobile header wrapping.
- Content boundary is explicit. Existing detailed grade-roadmap descriptions and some competition/course pages remain Korean. A non-Korean user sees the material language before opening those pages. Foreign-language curriculum view offers the existing translated student catalog while the detailed roadmap sections are correctly marked lang=ko. The existing Korean unit mock is also labeled as Korean.
- Passed 5/5 study-plan/locale browser tests, including the three-language cycle, paper-year/form preservation, queue reordering/reload, Chinese workbook and return link, plus 4/4 affected roadmap mobile/navigation checks. English and Singapore Chinese 390px screenshots were visually inspected.
- This is local preview work at port 8774. No automatic translation of original contest text is claimed.

## 2026-11-14 · Detailed roadmap and competition content localisation completed

- Added shared/boarding-content-translations.js with 4,620 display-string pairs (English and Singapore Simplified Chinese), shared/boarding-content-i18n.js and its responsive stylesheet. Applied them to 12 existing pages: boarding roadmap, original-paper review, competition type practice, AMC 8 topic practice, AMC 10/12 concept practice, AIME practice, AMC 8/10/12 GFIELD mocks, and the Grade 7 NS.A/RP.A unit mocks.
- New rendering boundary translates visible text, accessible labels, hints, solutions, feedback, instructions and dynamically generated results. Canonical bank objects, choice IDs, answers, raw scores, filters and saved record formats are unchanged. Template interpolation preserves dynamic values. Language switching preserves entered answers, solved states, course/grade selection and paper year/form.
- Extended the fraction renderer with optional translation-aware math ranges so switching languages regenerates each text range with the same fraction markup rather than flattening equations. The existing minimal fraction-renderer API is preserved when the optional localisation layer is absent. Existing fraction-specific tests pass.
- Removed the obsolete Korean-only notice for the detailed roadmap and competition materials. Existing source course workbooks beyond the Grade 6/7 multilingual unit books are outside this follow-up's detailed-roadmap/competition scope and retain their prior material-language labels.
- Navigation carries the selected locale to internal learning pages. Native language controls on competition type practice retain their existing en-SG support. The My study return bar updates both its displayed language and return URL when a learner changes language mid-practice.
- Translation authoring used a public translation service for drafts, followed by manual mathematical terminology and expression corrections. No translation API or credentials are used by the website at runtime. Claude Max CLI was attempted using its existing installation with tools disabled and no session persistence, but returned Not logged in and produced no review or translation output. No paid API fallback was configured.
- Mathematical QA compares every translation row for identical numeric tokens, interpolation tokens, superscripts, subscripts and core mathematical symbols. Corrected draft problems involving superscripts/subscripts, recurrence expressions, modular arithmetic, like terms, word problems and probability terminology. The checked-in display dictionary is formatted for editing and independent review.
- Final combined run passed 102/102 tests. Coverage includes legacy roadmap and competition-type browser tests, grade-roadmap data, My study persistence/reordering, shared records, original-paper analysis, the existing fraction renderer, and new detailed-content language tests. Actual browser tests solve AMC 8/10/12 practice, switch languages with answers retained, submit a full AMC 8 mock, enter an AIME integer with leading zeros, and save an original-paper diagnostic after switching language.
- Display audits covered both English and Chinese across all 12 pages and Grades 3–12. No visible Korean leftovers or 390px page overflow remained in those audited scenarios. Additional complete original-paper result audits for AMC 8/10/12 and AIME showed zero Korean leftovers and no horizontal overflow. Screenshots of the Chinese roadmap and English/Chinese AMC practice were visually inspected.
- Official original-paper PDFs and externally hosted original solutions continue to open at their source in their supplied language. GFIELD's display and original learning materials are localised without copying or replacing those original PDFs.
- Preview remains http://127.0.0.1:8774/boarding-roadmap.html?grade=7. Changes remain local. Pre-existing unrelated response-reference datasets and design output have been preserved.


## 2026-11-14 · Original-paper score distribution overview

- Added shared/paper-score-overview.js and .css to competition-paper-review.html. The result now opens with the matched year/form, raw score, highest published whole-cohort cutoff reached, available historical AIME entry cutoff, a comparison chart, and available same-grade statistics. Original detailed sections and their source links remain reachable below.
- The chart compares published threshold scores with the learner score; it is not a fabricated frequency histogram. Exact threshold ties count as reached. No interpolation, school-grade rank, official award or qualification is inferred. Partial answers do not produce a band. Papers without percentile cutoffs keep available historical whole-cohort comparisons instead of incorrectly saying no distribution exists. Missing comparison data is explicit.
- Same-grade summaries retain the original year/form/grade and population description. Added a localisation source-text reader so copying a translated section into a new summary does not freeze it in that language. Added sentence-level translation fallback and missing historical grade-statistic phrases; existing mathematical-token preservation checks pass.
- Desktop results now use the full content width. Inspected actual 1440px and 390px browser screenshots, saved under output/qa/20261114-paper-score-overview/. Responsive assertions pass at 320/390/768/1440px in ko/en/zh-Hans. Saved six-domain review summaries also fit in one desktop row.
- Original review browser suite: 36/36 passed, including actual AMC8/10/12 original review → full mock → targeted practice, source-year/form routes, saving, history, keyboard focus and mobile layout. Updated stale tests to current year catalog, six domains and concept-matched practice; answer/explanation interaction now uses the actual selected bank item rather than a retired fixed item.
- Integrated roadmap/study/data/practice/fraction suite initially passed 108/109; the new historical-grade multilingual assertion exposed untranslated compound sentences and population notes. These were corrected, and the final dedicated localisation/score-overview run passed 13/13, including that case and an additional English-first grading → Korean return check. The other 97 integrated checks passed. Together with the 36 original review cases, 146 distinct checks have passing evidence across the final affected suites. JS syntax and git whitespace checks pass.
- Local preview: http://127.0.0.1:8774/competition-paper-review.html?grade=7&program=amc8. No deployment, push, paid API use, cloud sync or original-data replacement in this follow-up. Existing unrelated response datasets, raw_youtube.txt and prior design output were preserved.


## 2026-11-15 · Score interval bounds and recent-paper expected range

- Worked in the existing Mac worktree `/Users/docssam/Developer/GFIELD/continuations/boarding-school`, branch `codex/boarding-g7-nsa-mac-20261017`, base HEAD `a4fdbfb72`. Used the data-quality and UX-writing skills. No subagents, paid APIs, deployment, push, cloud sync or cleanup of user files.
- Added `shared/paper-score-range.js`: pure, tested cutoff intervals and a transparent recent-score baseline. Bounds include the lower score; the next published cutoff is excluded; the maximum possible score is included. Equal cutoffs share one interval. Contradictory cutoff ordering is rejected. Unpublished intermediate cutoffs are not interpolated.
- Original-paper results show the current lower/upper score bounds, with a collapsible table of all intervals. 2021 catalog C/D is displayed as fall A/B, keeping the canonical source identity intact. Missing-scoring early papers show correct-count results without an impossible forecast CTA.
- The expected-score section uses the observed minimum and maximum from the latest 3–8 distinct papers attempted within the preceding 180 days, with the same contest, learner grade, scoring profile, item count and maximum. It is an empirical practice baseline, not a calibrated statistical prediction interval or an equated future official score. The visible note explains unadjusted difficulty and that the next score may fall outside the range. No trend bonus, interpolation or ability-grade claim is added.
- The current complete result is eligible only with a valid attempt date. Saved results persist structured original year/form and the exact adjusted score, but never individual answers or item numbers. Earlier aggregate-only records are recovered only from exact paper labels and known scoring; ambiguous labels and legacy void-item totals are excluded. New totals are checked against aggregate counts, including possible official void-item adjustments. Incomplete, future, stale and incompatible records are excluded. Repeated papers retain the earliest dated attempt, before the 180-day filter; retakes cannot extend the range. Deleting a contributing record refreshes the range immediately.
- Recovered four 2021 fall MAA score-report strips from TestDaily; Apple Vision OCR candidates plus visual comparison establish lower percentile boundaries and mean/SD/count fields. The AMC12 B top1 cutoff is now 130.5. Kept the printed AIME-line/percentile-label conflict distinct from the existing corroborated award boundaries. Details and source URLs are appended to `docs/AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md`; the transcription and reproducible 268-paper coverage CSV are under `competition/historical-amc-grade/`. Unrecovered years remain visible as data gaps rather than made-up values.
- Full affected integration run passed 114/114 (source data, translations, aggregate storage, original-paper grading/history, analysis, mixed study plan, interval engine and browser flow). Two further historical edge cases were added; the final changed engine/overview suite passed 21/21, yielding passing evidence for 116 distinct tests. It includes actual three-paper grading/save/reload, legacy metadata recovery, repeat protection, deletion, grade isolation, max/zero/tie/sparse cutoffs, void-item reconciliation and early unscored papers. Corrected a pre-existing flaky answer-leak test that matched the digits 999 inside a random UUID; it now checks answer-like values rather than incidental ID substrings. Refreshed old source-reference assertions to current documented values and source-conflict holds.
- English/Chinese switching preserves results and numbers. Open interval tables and populated forecasts have no overflow at 320/390/768/1440px. Inspected desktop and phone screenshots, including Chinese forecast text; outputs and passing logs are under `output/qa/20261115-paper-score-range/`. Syntax checks, the coverage freshness check and CRLF-aware diff whitespace check pass.
- Restarted the existing canonical preview on port 8774 after it was no longer running. URL: http://127.0.0.1:8774/competition-paper-review.html?grade=7&program=amc8. Local only. Pre-existing unrelated datasets and uncommitted work have been preserved.


## 2026-11-16 · Per-paper strengths, cumulative learning profile and practice links

- Continued in the existing Mac worktree and branch, base HEAD `a4fdbfb72`. Preserved all prior uncommitted work and unrelated datasets. No subagents, paid APIs, publishing, push, cleanup or Drive sync. No selected-environment skills were available for this follow-up.
- Added `shared/paper-learning-profile.js`, its UI module and stylesheet, and `shared/paper-concept-labels.js` reusing 193 existing reviewed GFIELD practice labels. Current results now show this paper's strengths and review areas directly below the score facts. Concept review and its criteria are expandable. Each concept links to the matching GFIELD practice route with canonical source concept/grade/year/form parameters; source answers and question text remain outside saved records.
- Every saved result now has its own raw score, same-paper distribution interval, expected range as of that attempt, and strengths/review areas. The historical expected range uses only records dated before or through that attempt, with saved order breaking same-date ties. Later results cannot change an earlier paper's expected range. Incomplete or unidentified legacy records still show domain observations but do not invent a raw score or distribution comparison.
- Added cumulative groups by contest and grade, chronological paper-score/interval/expected-range history, weighted domain counts, equally sized first/latest paper comparisons where both sides contain at least three classified questions, recurring review concepts, concepts most recently answered correctly, and explicitly selected wrong/unanswered reasons. Only identifiable, score-reconciled, fully marked, non-future original papers enter cumulative groups. Repeated papers contribute their first completed record only; later attempts remain visible per paper but do not inflate the cumulative sample.
- Strength/review criteria are practice indicators: at least three marked questions in an area, at least 80% correct for strength and at most 60% for review. Both domain calculations and saved-domain display include blanks in the denominator. The older detailed current-report table retains its explicitly labeled answered-question accuracy. This avoids labeling three correct plus seven unanswered questions as a strength. These thresholds are not school placement or a general ability grade.
- Saved records optionally preserve concept-tag aggregates `{id, correct, wrong, blank}` and chosen blank-reason counts. Sanitization checks IDs, uniqueness, bounds and totals, strips answer/question fields, and drops malformed optional profiles. Existing aggregate-only records remain readable; missing historical concept data is not reconstructed as if observed. Concepts can overlap on one item, so their counts are not summed as independent questions. Recurring review requires mistakes/blanks on at least two distinct papers and an unresolved latest observation; a later correct-only observation moves the concept to the most-recently-correct list. All recurring concepts remain available behind the expandable list, including lower-ranked tags.
- Updated Korean/English/Singapore Simplified Chinese display strings and preserved answer, grade and history behavior across language switches. Grade/program selectors open the appropriate cumulative group without mixing contests or grades. Saving/deletion refreshes cumulative counts and active review concepts immediately.
- Passed 99/99 combined tests: new profile unit tests, original-paper browser flows, historical score/range engine, record sanitization, content localisation, and mixed study plan. Browser coverage actually grades/saves three papers, checks each saved profile, adds a fourth future-in-sequence result to verify historical non-leakage, opens concept-matched practice, switches all three languages, deletes a contributing paper, and checks a partial paper with many blanks. Tested no page overflow at 320/390/768/1440px. Updated the prior test expecting blank reasons never to persist: this task now intentionally retains their aggregate counts for cumulative diagnosis.
- Inspected current, saved and cumulative desktop/phone views, including Chinese. QA screenshots and the passing log are under `output/qa/20261116-paper-learning-profile/`. The element-capture method showed an off-screen fixed skip link in a tall clipped image; a computed-style check confirms its real viewport rectangle is y=-80..-34 while unfocused, and normal viewport captures were also recorded. No skip-link behavior was changed. Syntax checks and CRLF-aware diff whitespace checks pass.
- Restarted the canonical local preview after its previous process was no longer running: http://127.0.0.1:8774/competition-paper-review.html?grade=7&program=amc8. Work remains local and uncommitted.

## 2026-11-17 · Original-paper year/form separated from attempt date and notes

- Continued on Mac in the canonical boarding-school worktree, branch `codex/boarding-g7-nsa-mac-20261017`, base HEAD `a4fdbfb72`, using the UX-writing skill. Preserved all prior uncommitted work and source datasets. No subagents, API calls, publication, push, cleanup or Drive sync.
- Current results, saved cards and cumulative timelines now separately display the canonical original year/contest/form and the actual practice attempt date. 2021 C/D source identities remain stored as C/D while the UI consistently displays fall A/B. Editable notes cannot change the original-paper title, and user notes remain verbatim across language switches.
- Added an identity-only reader independent of complete grading or score availability. Partial saved results retain validated original year/form without a score; they remain excluded from completed-paper cumulative scoring and expected ranges. Their concept-practice links retain the source year/form. Legacy exact default paper labels remain readable, while ambiguous notes do not create invented identities.
- Repaired local-history deduplication: the same grade/contest/original year/form/attempt date updates the same record even after a note edit. Different original papers attempted on the same day with the same note no longer overwrite each other. Unknown legacy identities retain the prior note-based fallback.
- Passed 97/97 affected tests covering storage, identity/range engine, profile aggregation, full original-paper browser flows and localisation. New browser coverage actually saves partial 2024/2025 papers on one date with identical notes, edits a note and reloads, then saves a completed 2021 fall paper with a misleading 2025 note and a 2026 practice date. All three languages preserve canonical identity and verbatim notes, with no overflow at 320/390/768/1440px. Existing grading, raw-score, distribution and practice flows also pass.
- Inspected desktop current/saved and phone saved/cumulative Chinese screenshots. QA evidence: `output/qa/20261117-paper-year/verified-tests.log`, `visual-check.json` and PNGs. Nine changed JS/test files passed syntax checks; CRLF-aware Git whitespace check passed. No individual answers were added to saved records.
- Restarted the existing local preview at http://127.0.0.1:8774/competition-paper-review.html?grade=7&program=amc8. Implementation remains local and uncommitted.

## 2026-11-17 · In-site original-paper reader and direct printing

- Implemented the user's requested ebook-style entry in the existing Mac boarding-school worktree and branch. Used frontend-design for the quiet GFIELD reading-desk layout and the PDF skill for source-page/print visual verification. No subagents, paid APIs, publication, push, cloud sync or cleanup. Earlier uncommitted changes and source datasets remain intact.
- `competition-paper-review.html` now offers `시험지 펼쳐보기` instead of making a PDF link the main action. Grade/program settings precede original year/form selection. Original file/key/solution links remain in an expandable supplementary menu. The original page and existing answer form sit side by side on desktop; mobile has paper/answer tabs. A detail toggle exposes the existing manual status/domain/reason controls without replacing them.
- Added `shared/paper-book-reader.js` and `.css`. Pages load from the selected source only when opened, with previous/next, direct page entry, fit width and 100/150/200 percent zoom. The canvas preserves the supplied math, diagrams and original page language. Original extracted text is available to assistive technology and excluded from display translation. The surrounding controls support Korean, English and Singapore Simplified Chinese. Page/source changes invalidate pending loads/renders and remove stale canvases.
- Vendored pinned Apache-2.0 PDF.js 6.5.438 browser/worker/renderer files, standard fonts and decoders under `vendor/pdfjs/` (about 4 MB, lazy-loaded). License/source notes are included. This version disposes documents via `loadingTask.destroy()`; the tested source-switch path uses that API. Original contest PDFs are fetched in the browser from their existing routes and are not added as repository content. Failed or restricted sources retain retry and source-opening paths; no proxy or content mirror was introduced.
- Direct print dialog supports all pages, current page, validated comma/range selections and review pages. Print preparation renders only selected original pages at scale 2.5 in an isolated A4 print frame, without site chrome or automatic downloads. Review selection accepts only a complete, sequential question-heading map and includes continuation/neighbor boundary pages conservatively; unmarked questions are excluded. Scans/ambiguous maps require explicit page selection. Print permission flags are respected; cancellation/source changes discard pending preparation. Physical printer output has not been tested.
- While using the reader, answer drafts and the last page are stored only in this tab's sessionStorage, keyed by grade/contest/original year/form and capped at 20 paper drafts. Inputs are validated on restore; AIME leading zeros are preserved. Reload restores answers without declaring them graded. Clearing marks removes the draft. Existing diagnostic summaries still omit individual answers; session drafts are distinct from permanent aggregate records. UI explains temporary tab storage. No answers are sent to the PDF source or a server.
- Passed 61/61 final tests: the new reader suite plus full original-review, score-overview and content-localisation suites. New tests use generated synthetic PDF pages to verify lazy loading, pagination/zoom, draft reload/isolation/clear, actual grading/save, no answer leakage into summaries, exact all/current/range print pages, invalid ranges, review-map rejection, retry, source switching, AIME integer drafts, three languages and 320/390/768/1440px overflow. Existing source-link text assertions now read textContent because the links are intentionally inside a closed supplementary disclosure.
- Live-source QA opened the real 2025 AMC8 paper (21 supplied pages), navigated to page 2, prepared current-page printing and review pages 1–2, kept an entered answer, and switched to the real 2021 fall AMC10 A source (catalog C, 15 supplied pages). No page errors or horizontal document overflow. Inspected desktop, Chinese mobile paper/answer views and a standalone capture of the actual print-frame page (direct screenshotting of an off-screen iframe initially captured the parent viewport; the final capture opens the same prepared print DOM in an isolated QA page). Evidence is in `output/qa/20261117-paper-book/`, including `verified-tests.log`, `live-check.json` and PNGs.
- Syntax checks, unique HTML IDs/no nested forms, and CRLF-aware diff whitespace check pass. Local preview remains http://127.0.0.1:8774/competition-paper-review.html?grade=7&program=amc8. Work is local and uncommitted.

## 2026-11-17 · Main integration preparation

- User explicitly requested main reflection after reviewing the original-paper reader. Preparing the complete boarding branch plus the reviewed local study/localisation/diagnosis/reader changes for integration into the latest `origin/main`.
- Existing main worktree contains unrelated in-progress files, including boarding app/catalog edits; it will not be switched, reset, stashed or overwritten. Integration uses a separate worktree and preserves newer main history.
- Excluded from the local feature commit: all QA output, `raw_youtube.txt`, and the pre-existing unreviewed 2009 item-response additions (`amc10-12-item-response-reference.js`, its 2009 CSV and item-response coverage CSV). Those remain in the canonical working directory. They are not required by the new reader/profile code. Main validation will run against the committed snapshot without those additions.

## 2026-11-17 · Direct main integration verification

- Continued the interrupted, staged boarding integration without changing the original feature worktree, unrelated main edits, or the excluded unreviewed 2009 response data. Publication is explicitly requested by the owner.
- Rechecked the mixed study/roadmap, source-paper reader, diagnostics, localisation, and actual current-page/review-page print preparation. The real 2025 AMC 8 source rendered 21 pages, current page 2 printed alone, review printing selected pages 1–2, and the answer draft survived. A 390px Chinese view had no overflow or page errors; the 2021 fall AMC 10 A source switched correctly (15 pages). Desktop, mobile and print DOM captures were visually inspected locally. Physical printer hardware was not tested.
- Fixed an actual AIME practice contract defect: the multiples-sum exercise now explicitly asks for the remainder modulo 1000 (418), with matching Korean/English/Chinese text; the original sum remains 2418 in the explanation. Exhaustive integer summation and browser submission independently verify the answer. All exposed AIME answers are checked against the 0–999 input range.
- Fixed one AMC 12 geometric-probability item whose undeclared domain prevented category-filter access, retaining its independently verified answer. The expanded 67-item bank now has independent expected-answer checks and declared-domain coverage. Original LIVE inventory and separately attributed 2026 A-form references remain distinct.
- Restored 40 accidentally omitted AMC 8 grade-mean rows for 2001–2010 from the earlier committed implementation, comparing every restored value and source field against the current CSVs. Grouped grades, unassigned participant notes and source limitations remain intact. New browser and CSV consistency checks cover the restored rows.
- Updated tests for intentional roadmap tabs, Mac canonical temporary directories, expanded source inventories and current source-backed labels. No publication/right/answer secrecy guard was relaxed. Number Magic source-snapshot metadata is refreshed to 193 unit references; all adapted content remains locked pending review.
- The public-exposure audit was independently executed on a complete cloud clone (no shallow history or missing objects). Its whole-repository search takes about 31 seconds, exceeding the former 30-second subprocess limit. The limit is now 180 seconds, still bounded and fail-closed; marker scope, exclusions and missing-object handling are unchanged. Full-history inspection returned no targeted legacy findings. The Mac partial clone was not expanded by downloading its 14,788 missing historical objects.
- The private Grade 6 authoring fixture is intentionally absent from this public integration checkout. The two fixture-dependent local-only suites cannot run here; no private draft was copied into Git or exposed to make those checks pass. Their separate local-QA availability must not be confused with the released public learning routes.
- Final full test invocation: 918 tests, 903 passed, 7 skipped, and exactly 8 blocked by `PRIVATE_AUTHORING_DIRECTORY_MISSING` in the two local-private Grade 6 suites described above. All public-feature and synthetic protection checks passed; this is not reported as an unconditional 918-test pass.


## 2026-11-23 · 보딩 첫 화면 여섯 과정 및 2009 응답분포 검수

- Mac Codex에서 기존 main integration 작업본 `/Users/docssam/Developer/GFIELD/continuations/boarding-main-20261117`, branch `codex/boarding-main-integration-20261117`을 최신 origin/main `c0f37b74b3f23d112c1c193241a8918615525150`까지 fast-forward한 뒤 작업했다. 원래 boarding-school 작업본과 dirty lete-on 작업본의 미커밋 파일은 보존했다. 새 API·하위 에이전트·로컬 정리는 사용하지 않았다.
- 첫 화면을 U.S. Math Curriculum, AMC, AIME, SASMO, Math Kangaroo, 보딩 로드맵 여섯 진입점으로 구성했다. 교과 카탈로그, 해당 대회 기출/연습, 보딩 지도에 직접 연결하며 기존 상세 도구는 아래에 유지했다. 영문·싱가포르 간체중문에도 같은 여섯 항목과 locale URL을 적용했다. 새 파일은 shared/program-entry.css 및 .js이다.
- 2009 AMC 10A/10B/12A/12B의 MAA 연례보고서 Table IX 100문항을 원본 수치·정답 표시와 대조했다. 인원과 당시 채점식 재구성 평균도 Table I/II와 일치한다. 문항 응답 데이터·출처·해당 네 coverage 행을 반영했고 화면의 모집단 표시는 MAA 공식 응시자 표본으로 구분했다. 정밀도·누락 처리·페이지·SHA-256 근거는 기존 AMC_ARCHIVE_SOURCE_RESEARCH_2026-11-04.md의 2026-11-23 절에 기록했다.
- 변경 범위 검사 60건 통과: 원본 시험·응답 데이터·다국어 45건, 첫 화면·접근성·교과 기존 화면·국제 진입 15건. 새 첫 화면은 320/390/768/1440px에서 가로 넘침 없이 각 항목의 터치 크기와 실제 이동을 확인했다. 한국어 데스크톱/모바일 및 영어/중문 화면을 캡처해 확인했다. 증거는 `/tmp/boarding-finish-20261123/`의 *-tests*.log, visual-home.json 및 home-*.png이다.
- 범위 정정: 이전 인수인계의 비공개 Grade 6 42문항 관련 검사 8건을 보딩스쿨 마무리 조건으로 가져온 것은 잘못이었다. 사용자가 황소 쪽 검사임을 명확히 했으므로 보딩스쿨 작업에서 제외한다. 원고 경로 요청은 철회하며, 이 채팅에서 황소 원고 탐색·검사 수리·통과 처리를 진행하지 않는다. 기존 검사와 보호 규칙은 변경하지 않았다.
- 이 절 작성 시점은 로컬 구현·검수 완료 상태이며 커밋·원격 반영·배포 결과는 아래에 별도로 기록한다.

- 배포 전 국제 진입 화면 시각 검수에서 기존 공통 CSS가 현재 언어 버튼의 흰 글자를 덮는 문제를 확인했다. 국제 화면의 선택 언어에만 흰 글자 색을 복원하고 CSS 버전을 올렸다.

- 여섯 진입점·2009 자료 구현 커밋 `18c94f674e`를 최신 main과 병합한 `98cd3a59c1`로 원격 main에 반영했다. 선택 언어 대비 수정 후 국제 진입 검사 4건을 재실행해 통과했고, 영어/중문 계산 스타일과 화면도 확인했다. Pages 배포 결과와 실서비스 확인은 해당 main Actions 및 최종 작업 응답을 함께 참조한다.


## 2026-11-23 · AMC 기출 진입과 입력 정리

- 사용자 피드백에 따라 대회 구분과 학생 학년을 분리했다. 기본 기출 선택은 AMC 8·AMC 10·AMC 12·AIME로 고정하고 학생 학년으로 기출 선택지를 제한하지 않는다. 기존 SASMO/Math Kangaroo 직접 링크는 각 대회의 문항 수 계약을 유지한다. 기본 학년 목록은 접힌 ‘학년별 비교·풀이 기록 설정’으로 이동했다. 이는 공식 응시 자격의 변경이 아니다.
- 응시지역·성적표 원점수·대회 주기 등을 다시 입력하던 수동 점수 기록 양식을 제거했다. 실제 기출 답안의 자동 채점과 기기에 저장한 회차별 결과·누적 진단은 유지한다. 이전 JSON 파일은 별도의 접힌 가져오기에서 열고 다시 저장할 수 있다. 원래 파일의 지역 등 필드는 호환성을 위해 그대로 읽고 보존하지만 새로 입력받지 않는다.
- 풀이 날짜는 한국시간 오늘로 채워지고 필요할 때만 수정한다. 반복된 원본/정답/해설 안내는 출처 펼치기 안으로 옮겼다. 기본 화면은 대회·연도·시험형과 시험지 열기에 집중한다. 한국어·영어·싱가포르 간체중문에도 변경을 적용했다.
- 비교 학년 변경 시 답안과 채점 결과를 지우지 않는다. PDF 화면을 열어 둔 경우 페이지 상태를 유지하며 바뀐 학년 맥락의 탭 임시 답안도 저장한다. 시험지를 아직 열지 않은 채 답만 입력한 경우에도 탭 답안을 복원하되 새로고침이 임의의 PDF 다운로드를 시작하지 않는다. 기기의 영구 복습 요약에 문항별 답을 넣지 않는 규칙은 유지한다.
- 원본 기출·PDF reader/인쇄·3개 언어·점수/누적 범위·legacy JSON 단위/브라우저 검사 71건 통과. 실제 자동 채점 후 날짜 입력 없이 저장, 비교 학년 변경 후 답안 유지와 새로고침 복원, 다른 대회 전환 시 새 답안 시작, 이전 기록의 가져오기/내보내기/잘못된 파일 거부/삭제 초점을 확인했다. 320–1440px 기존 화면 검사를 유지하고 데스크톱/모바일/영문/중문 캡처를 확인했다. 증거: Mac `/tmp/boarding-finish-20261123/simplified-release-tests.log`, `visual-review.json`, `review-*.png`. JS 구문과 Git 공백 검사 통과.
- 기존 main integration 작업본에서만 수정했다. 원래 boarding-school 작업본·다른 프로젝트 변경과 기존 자료를 보존했다. UX-writing 기준을 적용했으며 API·새 하위 에이전트·클라우드 동기화·정리는 사용하지 않았다.

### 2026-11-23 · 최근 기출 시험·학습 버튼과 교과 용어 정리

- 작업: Mac / Codex, 기존 `codex/boarding-main-integration-20261117` 작업본. 기준 `973e94d537`; 다른 main 변경과 원래 dirty 작업본은 보존한다. 새 유료 API, Claude API, 하위 에이전트, 원자료 클라우드 동기화는 사용하지 않았다.
- 첫 화면 U.S. Math Curriculum은 `us-math.html`로 연결한다. 기존 지필드 자료 5과정·24단원만 버튼으로 열고, 읽기 시작/직접 완료 표시를 기기에 보관한다. 완료는 성취도 판정이 아니다. 실제 Algebra 2 40문항 진단은 기존 독립 앱으로 연결하며, 다른 과정 진단과 풀이 강의는 비활성 ‘준비 중’이다.
- AMC는 최근 8개 시행 연도 44회차·1,100문항으로 정리했다. AMC 8은 2021년 시행 자료가 없으므로 2018까지 포함한다. AMC 10/12의 2021년 봄/가을 A·B는 원본 자료 코드 A/B/C/D를 유지한다. 이전 연도 직접 링크도 보존한다.
- 2026 AMC 10/12 A·B 네 회차의 공개 답안과 별도 solutions 페이지 답안을 전부 대조했다. 신규 100문항은 출처·답안·개념 태그 메타데이터만 반영했으며, 기존 6,500문항 개념 기록은 동일하다. 전체 답안·개념 메타데이터는 6,600문항/270회차다. 원문 지문·해설을 복제하지 않았다. 출처: https://live.poshenloh.com/past-contests/amc10/2026B 및 https://live.poshenloh.com/past-contests/amc12/2026B.
- 최근 AMC 44회차와 AIME 16회차의 실제 PDF 응답 60건을 확인했다. 선택 버튼은 확인된 원본·정답표가 있는 회차를 연다. 광택 버튼, 진행 색, 완료 배지, 해당 회차 점수와 공개 분포의 점수 구간을 표시한다. 분포가 없는 회차에 등급을 만들어 넣지 않는다.
- 원본 시험지를 ebook으로 펼친 뒤 실제 제한 시간으로 응시한다. AMC A–E는 OMR 버튼, AIME은 정수 답 입력이다. 실행 중 정답·분류 보조 기능과 회차 전환을 잠그고, 같은 탭 새로고침 시 답과 마감 시간을 복원한다. 시간 종료/제출 시 원본 답안으로 채점하고 회차별·누적 진단 요약을 저장한다. 이는 공식 감독 시험이 아니다. 원본 화면·선택 페이지 인쇄는 기존 reader를 유지한다.
- 진단 뒤에는 출처 개념에 연결된 지필드 연습을 직접 연다. 요청 개념에 연습이 없으면 다른 단원의 문제로 대체하지 않는다. 기존 모의고사는 보조 선택으로 남겼다. `amc-recent-study-item-index.csv`는 FC 문제은행/풀이 강의 제작용 출처 ID를 갖춘 1,100행 원장이다. 1,038개는 개념 태그로 연습이 연결되고 62개는 미연결이다. **1,100개 영역 분류는 교사 검토 전이며, 태그 연결은 문항별 유사 유형 검수 완료가 아니다. 자체 풀이 강의 제작 완료는 0개다.**
- 교과 언어: ‘변수식’→‘문자를 사용한 식’, ‘연산 성질’→‘계산법칙’, 교환법칙·결합법칙·분배법칙, 동류항, 식의 값, 사칙연산으로 정리했다. 실제 수업 내용에 맞춰 모호한 단원명을 수정하고 로드맵·교재·한영중 표시를 맞췄다. 미국 과정과 한국 학년의 일대일 대응을 선언하지 않는다. 용어 참고: EBS https://livedown2.ebs.co.kr/ebsvod/elmt/live/뉴런수학1상-3주.pdf 및 싱가포르 MOE https://www.moe.gov.sg/primary/curriculum/syllabus.
- `math-language-glossary.csv`는 70개 문맥별 한영중 용어 기준이다. 약수/인수, 중앙값/중선, 해/풀이, 이상/초과, 이하/미만, 독립/배반, 복원/비복원 조건을 구분한다. 전체 시험지 번역 완료 자료가 아니다.
- 실제 시험지 언어 선택은 UI 언어와 분리했다. 현재 원본 영어만 열리고 한국어·싱가포르 중국어는 ‘준비 중’이다. 완성 번역은 수치·보기·그림·조건·정답·교과 용어와 게시 권한 검토가 모두 승인된 버전만 열도록 계약을 두었다. 공식 중국어 번역 안내는 https://maa.org/maa-amc-registration-faq/ 참조. 화면을 중국어로 바꾼 것만으로 원본 PDF가 번역됐다고 표시하지 않는다.
- 검수 증거: `/tmp/boarding-amc-study-20261123/`. 실제 2025 AMC 8 원본 21쪽을 열고 답 입력→제출→채점→배지/점수→자동 저장을 확인했다(`real-paper-verification.json`). 320–1440px와 화면 한영중 전환, 원본 PDF 인쇄 범위, 저장 복원·삭제, 원본과 모의고사의 분리, 매칭 실패 시 빈 연습을 검수한다. 검수용 합성 PDF/네트워크 HTML/스크린샷/원문은 공개 Git에 넣지 않았다.
- 최종 검사: 주 회귀 127건에서 변경 전 문구를 기대하던 로드맵 5건을 수정한 뒤 로드맵·언어 전환 42건 재검수 모두 통과했다. 기출 응시·재응시 초기화·종료 자동 채점 2건도 최종 코드로 재통과했다. 교과 데이터·교재·경로 43건 통과, 원장/교과목록/분포 커버리지 생성물 3건 일치, JavaScript 구문·Git 공백 검사 통과. 검사는 수학 문항의 독립 정식 검토나 전체 번역 완료를 대신하지 않는다.

### 2026-11-26 · 원본형 / 지필드 편집형 시험지

- 기존 전용 Mac 작업본을 재사용하고 최신 main에서 `codex/boarding-edited-papers-20261126`으로 이어받았다. 다른 프로젝트의 변경·원자료는 수정하지 않았다. 새 하위 에이전트, 유료 API, OCR은 사용하지 않았다.
- 사용자 요청: 원본형과 편집형을 분리하고 1단 A4, 쪽당 2/3문항과 풀이 공간을 제공한다. 번역·해설을 별도 판본으로 연결한다. 원본 질문 번호/연도/회차/선택지/정답표와 실제 답안·타이머를 공유한다.
- 편집형은 일반 PDF 레이아웃 도구다. 원문 지문·그림·문항별 번역을 저장소에 복제하지 않는다. 브라우저가 기존 source PDF의 완전한 순차 문항 지도를 읽고 화면 안에서만 렌더링한다. 불완전·모호한 지도는 다른 문제로 대신하지 않고 원본형을 안내한다. 원본의 수식·그림은 raster 조각을 보존하며, 완전한 세로 A–E 목록만 가로 보기로 배치한다. 문항이 매우 길면 같은 번호의 continued 면으로 이어가고, 기존 원본 쪽 인쇄는 그대로 유지한다. 쪽당 문항 수는 최대값이며 긴 그림 문항은 한 문항만 배치될 수 있다.
- A4는 210×297mm, 본문 1단, GFIELD 표제/이름/시간/연도/회차/출처/쪽번호가 들어간다. 일반 본문은 원본 비율을 유지하고, 큰 문항은 원본 크기의 87.5% 아래로 억지로 줄이지 않는다. 넘치는 그림은 흰 여백에서 이어서 나누고 픽셀 내용을 버리지 않는다. 인쇄 전 실제 본문 넘침을 검사한다.
- 학습형 원고 계약 `gfield-paper-edition-v1`: `paper:{program,year,form}`, 정렬된 `items:[{number,answer,versions:{en,ko,"zh-Hans"}}]`. 언어별 `stem`, 객관식 `choices` 5개, 선택 `diagram`(PNG/JPEG data URL), `steps` 배열을 갖는다. 전체 문항 수와 원본 정답표가 일치해야 하고, 한 언어가 부분 작성이면 해당 언어는 완료판으로 표시하지 않는다. 해설은 모든 문항의 단계 풀이가 있을 때만 켠다. HTML/SVG 문서·실행 코드를 삽입하지 않는다.
- 교사용 원고 불러오기는 해당 회차 주소의 `authoring=1`에서만 보인다. 불러온 원고는 페이지 메모리에만 있고 서버 업로드·영구 저장·공식 번역 표시는 하지 않는다. 교사에게 JSON 작성을 요구하는 정책이 아니다. 사용자가 원본 PDF/원고를 제공하면 작성 작업자가 이 내부 형식으로 번역·해설을 제작한다. 학생 기본 화면에는 파일 형식이나 제작 설정을 노출하지 않는다.
- 시험지 언어는 화면 언어와 독립적이다. 원본형은 실제 원본 PDF 언어를 표시하며, 편집형의 번역을 선택해도 영어 PDF를 한국어·중국어 PDF처럼 표시하지 않는다. 번역 판본을 오가거나 형식을 전환해도 답안·시험 마감 시간은 유지된다. 시험 중에는 해설 판본과 원고 가져오기를 숨긴다.
- 현재 공개 번역·자체 해설 원고는 아직 없다. 원고 제공 없이 웹 아카이브 전체를 재번역·재게시하는 작업은 진행하지 않았다. 연결 Drive에서 AMC 자료 폴더를 조회했으며, 사용자가 편집 대상으로 제공할 원본 PDF의 Drive 파일 링크/Mac 경로를 질문한 상태다. 원고 수신 뒤 실제 연도·회차 전체의 번역·해설 작성과 독립 수학 검토가 필요하다. 구현 테스트용 합성 25문항은 QA fixture이며 학생용 AMC 콘텐츠가 아니다.
- 실제 2025 AMC 8 PDF의 25문항 지도를 확인하고 원본 수식/그림 보존 및 긴 문항의 계속 면 처리를 점검했다. 검수 자료/합성 PDF/캡처/출력 PDF는 `/tmp/boarding-editions-20261126/`에 두며 공개 콘텐츠로 배포하지 않는다.
- 최종 검수: 원본 읽기/인쇄·답안 유지/새로고침·타이머/자동 채점·한영중 화면/문항 언어 분리·완료 배지/저장·편집형 2/3문항 출력·파일 오류 거부·모바일 확대를 포함한 관련 검사 69건 통과. 실제 2025 AMC 8(25문항), AMC 10A(25), AMC 12A(25), AIME I(15)의 문항 번호 지도가 모두 일치했고 화면 오류/가로 넘침이 없었다. 본문 속 소수 `1.`이 문항 번호로 오인되어 지도가 끊기지 않도록 번호 열 위치를 함께 검사한다. 수식의 분자가 번호 기준선 위에 있어도 잘리지 않도록 첫 줄의 실제 글자 범위를 포함한다.
- 합성 QA 25문항 PDF로 2문항형 13쪽/3문항형 9쪽, 풀이 공간 25개와 쪽번호를 대조했다. Mac PDFKit으로 생성된 PDF의 쪽 수와 A4 크기를 읽고 첫 쪽/마지막 쪽을 렌더링하여 확인했다. 이 숫자는 인쇄 엔진 QA 결과이며 실제 기출의 고정 쪽 수를 뜻하지 않는다. 실제 기출은 큰 그림·계속 면 때문에 쪽 수가 늘 수 있다. 원고가 없는 번역/자체 해설을 테스트 자료로 대체하여 공개하지 않았다.
- `competition/paper-edition-catalog.js`의 공개 승인 원고 목록은 현재 비어 있다. 승인된 전체 원고가 추가되면 학생 화면에서 자동으로 읽도록 연결했으며, 미작성 판본은 계속 ‘준비 중’이다. 번역·해설 원고를 받으면 실제 내용을 작성하고 문항별 독립 검수 뒤 이 목록에 등록해야 한다.
- 추가 직접 진입 검사: 원본 PDF를 미리 열지 않은 상태에서도 검증된 전체 번역 원고를 선택하면 원본 회차의 준비 상태·답안·타이머로 이어진다. 추가 검사를 포함한 기능 검사 13건 통과. 기존 회귀 69건도 통과했다. 공개 번역 목록은 여전히 0건이며 이 검사에는 자체 작성 QA 문장만 사용했다.
- 지필드 인쇄 규칙 재대조: 실제 저장소의 `gfield-textbook-design`과 `design-draft/README.md`를 읽고 새 편집형의 인쇄 제목/본문은 자체 탑재 Noto Serif KR 400/600/700, 안내는 Pretendard(최대 700)로 맞췄다. 기존 `fields-classic/question-bank/assets/fonts/`를 참조하며 바이너리를 중복 복사하거나 외부 글꼴 CDN에 의존하지 않는다. 자체 머리말·선·안내는 흑백, 이중 구분선, 이름/반/날짜, 정답/오답/미응답 채점 표를 넣었다. 원본 그림/수식은 내용 보존을 위해 원본 색과 글꼴을 유지한다. 이미 사용자와 정한 보딩 화면의 버튼·지도 색 체계는 이 작업에서 통째로 바꾸지 않았다.
- 자체 탑재 글꼴의 공개 응답(200/font/woff2)을 확인하고 실제 글꼴을 불러온 A4 PDF에서 한글 명조 제목, 2/3문항, 풀이 공간, 13/9쪽, 본문 넘침 없음과 페이지 크기를 다시 확인했다. 글꼴/스타일 최종 기능 검사 13건 통과. 시험지 언어는 화면 언어에 영향을 받지 않으며, 분수의 스크린리더 읽기도 한영중에 맞춘다.
- 정정 안내 회귀: `scoreAdjustment:null`인 일반 AMC 10/12 문항에 `null points` 안내가 붙던 표시 오류를 제거했다. 유한한 실제 고정 점수가 있는 문항만 안내하며, 정정 없는 AMC 10은 안내 0개 / 2025 AMC 12A는 25번에만 6점 안내가 붙는지 추가 검증했다. 채점 엔진이나 기존 점수·저장 결과는 변경하지 않았다. 최종 기능 검사 14건 통과.
- 원격 반영/배포 확인: 구현·서식·정정 표시 커밋 `f93028c65`, `579c3ba1d`, `91ec649de`를 포함한 main `9e7de004b`의 Pages 실행 `45684144608` 성공. 실서비스 2025 AMC 10A에서 1–25번 전체, 실제 명조 글꼴 로드, 채점표 6/0/1.5, 정정 안내 0개, 편집형↔원본형 답안/마감시간 유지, 정답 1+미응답 24의 42/150 채점, 인쇄 14쪽·25개 고유 문항·본문 넘침 없음, 320/390/768/1440px 가로 넘침 없음과 페이지 오류 0건을 확인했다. 증거: `/tmp/boarding-editions-20261126/production-proof.json`. 공개 번역·자체 해설 본문은 여전히 작성 전이다.

### 2026-11-26 · 2025 AMC 8 자체 해설 25문항, 한영중

- Mac Codex에서 기존 `codex/boarding-edited-papers-20261126` 작업본을 이어받아 최신 main `9580cf1ee`까지 fast-forward한 뒤 보딩 파일만 수정했다. 다른 프로젝트 파일·원자료는 보존했다. 하위 에이전트·Claude/유료 API·OCR·Drive 쓰기는 사용하지 않았다.
- `competition/paper-solutions/amc8-2025.json`에 실제 2025 AMC 8 1–25번의 자체 수학 해설을 한국어·영어·싱가포르 간체중문으로 작성했다. 문항별 개념 제목, 정답표와 일치하는 보기, 수학 결과, 단계별 설명, 다시 생각할 질문을 담았다. 실제 문제 지문·인물·선택지·원본 그림·타사 해설 문장을 복사하거나 번역한 시험지 파일이 아니다. 11번의 배치 예시는 자체 HTML 표로 그린다.
- `gfield-paper-solutions-v1`은 질문 번역 원고와 별도 계약이다. 회차·문항 수·번호·정답표·문항별 출처 URL과 완전한 언어를 검증한다. `stem`/`choices`/원본 `diagram`을 해설 팩에 섞을 수 없다. 해설이 한국어/중문으로 준비됐다는 이유로 해당 언어의 시험지 버튼을 활성화하지 않는다. 공개 시험지 번역 원고는 여전히 0건이다.
- 선택한 원본 회차의 ‘편집형 → 해설지’에서 세 언어의 자체 해설을 읽고 A4로 인쇄한다. `view=solutions` 직접 진입도 지원한다. 시험 중에는 해설·언어 선택·기존 인쇄 프레임을 닫으며, 제출 후 오답·미응답의 ‘지필드 해설 보기’로 같은 페이지의 해당 문항에 바로 이동한다. 원본 답안·선택 회차·공식 채점 계산은 바꾸지 않는다. 다른 연도에서는 2025 해설이 노출되지 않는다.
- 출처 대조: JSON 각 문항의 `https://live.poshenloh.com/past-contests/amc8/2025/problem/<번호>` 25개를 직접 열어 실제 회차와 기존 공개 정답 키의 일치를 확인했다. 원본 도형 1/2/5/11/12/17/21/24/25를 화면으로 대조했다. 원문·스크린샷은 Git에 복제하지 않았다. 출처 응답 해시·대조 결과: `/tmp/boarding-solutions-20261126/source-checks.json`.
- 수학 검산: 사칙계산·평균·분수·구간 이동식 외에 11번의 모든 회전/반사 조각 배치, 16번 두 구간의 모든 선택, 21번 7! 학년 배치, 22번 모든 옷/빈 고리 수, 23번 네 자리 수 조건, 24번 양의 정수 변 길이, 25번 252개 경로의 넓이 합을 별도 코드로 확인했다. 12번은 중심 원의 모든 경계선 거리와 설명의 반지름 상한을 확인했다. 이는 독립 사람 검토 완료나 공식 MAA 해설을 뜻하지 않는다. 재실행 가능한 계산 검사는 `tests/amc8-2025-solutions.test.cjs`에 있다.
- 실제 출력 검수: 한영중 × 쪽당 최대 2/3문항의 6종을 출력했다. 각 25문항·본문 넘침 0건. 2문항형은 모두 13쪽, 3문항형은 한글 11쪽/영문 10쪽/중문 10쪽이다. 긴 해설은 문항을 분리하지 않고 한 쪽 문항 수를 줄였다. 자체 명조·분수·배치 표·쪽번호를 확인했다. Chromium 출력 PDF를 PDFKit으로 다시 열어 A4 크기·쪽수와 한글/중문 첫 쪽·마지막 쪽을 렌더링하여 확인했다. 출력 파일은 검수용이며 `/tmp/boarding-solutions-20261126/`에 보관했다. Poppler와 Mac PDFKit의 일부 중문 PDF 고딕 표제 렌더링 차이가 있어 Mac PDFKit 및 Chromium 화면과 대조했다.
- 사용한 기준: `instructional-design`의 개념/단계/확인 질문 정렬, 기존 `gfield-textbook-design`·design-draft의 고정 A4 흑백/명조 틀, `pdf`의 실제 렌더 검수. 출판용 원문 전체 번역이나 다른 AMC 회차의 자체 해설은 완료했다고 표시하지 않는다.
- 최종 로컬 회귀: 문항 원장/계산, 번역·해설 계약, 원본 reader/인쇄, 시험/타이머/채점/진단, 저장 상태, 분수 및 새 오답→해설 이동을 포함한 78건 모두 통과(`release-tests.log`). JS 구문과 `git diff --check` 통과. 아래 커밋·배포 상태와 구분한다.
- PDF 표제 재검수에서 글꼴 렌더 차이를 발견하여 인쇄용 고딕 400/700을 정적 WOFF2로 고정했다. 기존 OFL 원본 Git blob에서 파생하고 Reserved Font Name을 쓰지 않도록 내부 이름을 `GFIELD Print Sans`로 변경했다. 원본 variable font·다른 프로젝트·명조 본문은 그대로 두었다. 파생 파일·원 라이선스·재현 스크립트·출처는 `shared/fonts/` 및 `scripts/build-paper-print-fonts.py`에 있다. 런타임 새 API/빌드 의존성은 없다. 한영중 6종을 실제 고정 글꼴 로드 후 다시 출력해 25문항·넘침 0을 확인했고 관련 기능/계산 25건을 재통과했다. Mac PDFKit의 여러 PDF 연속 thumbnail 검사에서 생기는 글꼴 캐시 차이는 파일별 별도 프로세스와 Poppler로 다시 대조했다.
- 원격/실서비스 검수: 자체 해설 `8423ac1f5`와 인쇄 고딕 `b66416183`을 main에 반영했고 Pages `45703621369`가 성공했다. 공개 화면의 실제 2025 AMC 8 원본으로 응시→정답 1/미응답 24 제출→24개 복습 링크→21번 자체 해설에 초점 이동을 확인했다. 답안 유지·시험 중 해설 닫힘·세 언어 각 25문항/13쪽 해설 인쇄·고정 고딕 400/700 로드·320/390/768/1440px 가로 넘침 없음·페이지 오류 0건을 확인했다. 증거: `/tmp/boarding-solutions-20261126/production-proof.json`, `live-reader.png`. 학생용 문제 본문 번역은 계속 준비 중이다.

### 2026-11-26 · AMC 최근 5개년 기출 PDF Drive 보관

- 사용자 명시 요청에 따라 2022–2026년 AMC 8, AMC 10 A/B, AMC 12 A/B의 25개 영문 기출 PDF를 내려받아 기존 보딩 Drive 인수인계 폴더 아래 `AMC 기출 원본 2022-2026`에 연도별로 보관했다. AIME는 별도 대회이므로 이번 AMC 묶음에 넣지 않았다. 출처는 기존 앱과 같은 LIVE by Po-Shen Loh의 MAA 기출 문항 편집·제공본이며, 원본 파일을 변경하지 않았다. 시험지당 25문항, 431쪽, 총 4,592,793바이트이며 서로 다른 대회에 같은 문항이 있을 수 있다.
- 보관 폴더: https://drive.google.com/drive/folders/17egeJWoE9-I16Fgg8JT9yF2BRUOVZOZR . 기존 부모는 `코딩관련/codex/codex/boarding-school-math-mac-handoff-20261102`(ID `19Ox32F5eDiO0hZG93FwTr_kidP9IpQa5`)이다. 루트나 코드 payload를 새로 복제하지 않고 해당 프로젝트 위치를 재사용했다. 공유 설정 변경·기존 파일 삭제·다른 자료 정리는 하지 않았다.
- 각 PDF의 정상 종료/실제 열림, 첫 쪽 연도·시험형 및 PDF.js의 완전한 1–25번 순차 문항 지도를 확인했다. 업로드 뒤 연도별 파일 이름·크기·MIME을 확인하고 25개 모두 Drive에서 다시 받아 SHA-256과 크기가 최초 다운로드 바이트와 일치함을 검증했다. 원문 PDF나 추출 본문은 Git에 넣지 않았다.
- 파일별 Drive 링크·원 제공처·정답표·해설 링크·페이지 수·크기·SHA-256 목록: https://drive.google.com/file/d/1soVOzGu-fFgcXBGQY7UBHWsxjQDuJvHQ/view . 안내 파일은 ID `1Gjs8Bpukw0ho85Spo-4c8DgQ8i9LrAmT`이다. 루트에 연도 폴더 5개와 목록 CSV/안내 TXT를 재조회했다. 실제 PDF 25개 업로드 및 전체 바이트 재검수 완료이며 앱 본문 번역·추가 해설 제작 완료와는 구분한다.
- 로컬 작업/검증: `/tmp/boarding-amc-5years-20261126/`의 `verified.json`, `receipt.json`, `verify-question-maps.log`. 연결 도구의 임시 다운로드 URL은 인수인계나 목록에 기록하지 않았다. 코드는 변경하지 않았으며 새 유료 API·OCR·하위 에이전트는 사용하지 않았다. Google Drive 스킬의 기존 위치 재사용 및 업로드 후 읽기 검증을 적용했다.

### 2026-11-27 · 완료 로컬 작업본 정리 인수인계

- 사용자 요청으로 GitHub에 병합된 완료 작업본 `continuations/boarding-main-20261117`과 지난 보딩 임시 작업 폴더 5개를 정리 대상으로 검증했다. 코드 커밋이 원격 main에 포함됨, 미커밋/미추적/ignored 0건, 삭제 대상의 LFS 없음, 실행 중 다른 프로세스/하위 에이전트 없음과 공유 Git 의존성을 확인했다. `.git` 공용 원본·로컬 브랜치·공유 stash는 보존한다. 이전 `continuations/boarding-school`의 변경 42건은 파일별 SHA-256을 기록하고 그대로 둔다.
- 중요한 검수 자료 285개(원시 합계 22,415,845바이트)를 기존 Drive evidence 폴더에 압축 보관한 뒤 다시 내려받아 ZIP SHA-256·크기가 일치함을 확인했다. 보관본: https://drive.google.com/file/d/1BJfud-Tyeb94eU6-N9-aWEntxb5t4x-b/view . 임시 Python 글꼴 빌드 환경은 재생성 가능하며 원본/빌드 스크립트/고정 글꼴은 GitHub에 있다. AMC PDF 25개는 기존 연도별 Drive 파일을 전부 재다운로드하여 체크섬 일치를 다시 확인했다.
- 삭제 실행 전 보존 검증 완료 상태이다. 실제 정리 결과·삭제 경로·회수량·보존 파일 무변경 검증은 같은 ID의 Drive 기록에 실행 후 갱신한다: https://drive.google.com/file/d/1Wi6jiXRWTMMSmLR4WokwRRzauHKezaZT/view . 이후 보딩 코드 작업은 원격 main/기존 로컬 브랜치에서 필요한 작업본을 복원하며, 보호한 이전 dirty 작업본을 덮어쓰지 않는다.

### 2026-12-02 · 기존 스킬·교재를 활용한 보딩 개념 경로

- Mac Codex에서 최신 main `ed1ce199d7`을 기준으로 이전에 정리했던 `continuations/boarding-main-20261117` 경로를 필요한 디렉터리만 복원했다. 브랜치 `codex/boarding-concept-path-20261202`. 루트의 미커밋 보딩 파일과 이전 `continuations/boarding-school` 작업본은 수정하지 않았다. 하위 에이전트·새 유료 API·모델 설치·원본 문항 복제는 사용하지 않았다.
- 우리 저장소 조사에서 확인한 `math-skill-map`의 후보/근거 분리, Algebra 2의 선수개념 연결, HS Report의 결과→보완 학습 흐름을 기준으로 기존 보딩 기능에 연결했다. 비공개 content-map의 원문·문항·후보 관계나 HS 문항/기준을 공개 보딩 데이터로 옮기지 않았다. `agent-skill-atlas`는 작업 스킬 목록이며 학생 개념 지도와 구분한다. 실제 적용 기준은 현재 Mac의 `instructional-design`, `frontend-design`, `ux-writing` SKILL.md다. 기존 시각 수업·문제 힌트·교재 엔진은 그대로 사용한다.
- `learning/boarding-concept-paths.js`는 수와 연산, 식과 방정식, 비례와 함수, 도형과 좌표, 수의 성질과 경우의 수의 5경로·14지점·9개 명시적 연결을 제공한다. 각 지점의 한영중 제목/설명 확인 질문, 실제 공개 교재 URL, 교재 기준 코드, 기존 시각 수업, 자체 경시 문항 태그를 기록한다. 필수 선수와 도움이 되는 연결을 구분하며, 두 병렬 선수를 자동으로 서로의 선수로 연결하지 않는다. 이는 GFIELD가 작성한 학습 안내로, 학생 숙달·학년 배치·전국 공통 진도나 교사 승인 완료를 판정하는 그래프가 아니다.
- Marble `withmarbleapp/os-taxonomy`의 README·LICENSE·LICENSE-CONTENT를 조사했다(2026-12-02 확인 ref `d0e68328407b5c60a45f1e40bc0ef3a4e601284e`). 참고한 것은 관계의 구분과 관찰할 근거를 명시하는 설계 방식이다. 외부 데이터·ID·문장·표준 대응표·플레이어 코드는 수입하지 않았다. 원 저장소는 데이터베이스 ODbL 1.0, 자체 문장 CC BY-SA 4.0, 표준은 별도 원출처 조건이라고 설명한다. 향후 실제 데이터 수입은 출처와 이 조건을 함께 유지해야 한다: https://github.com/withmarbleapp/os-taxonomy . 국제 교육과정 전체 대응표나 Marble 전체 범위를 이번에 구축했다고 표시하지 않는다.
- `boarding-concept-path.js`를 기존 ‘내 공부’에 붙였다. 단원을 담거나 기출 결과의 ‘관련 개념부터 공부하기’를 누르면 지점별 확인 질문, 선수 연결 이유, 교재·시각 수업·경시 적용 버튼을 보여 준다. 자체 경시 은행에 실제 태그 일치 문항이 있는 경우만 해당 대회 연습 버튼을 제공하며, 없는 경우 ‘준비 중’으로 표시한다. 낮은 대회에서 자료가 없다는 이유로 상위 대회로 자동 이동하지 않는다. 은행별 개수는 고정 메타데이터이며 테스트에서 실제 문항 은행과 전수 대조한다.
- 기출 복습은 기존 채점/보고/누적 진단을 유지하면서 새 개념 링크만 추가했다. 선택한 대회·연도·시험형·복습 문항 번호를 연결 경로에 보존한다. 학생의 원본 답안이나 개념 숙달을 새로 저장하지 않는다. 교과와 경시 목록 및 순서는 그대로이며, 지점을 눌렀거나 자료를 열었다는 이유로 완료 표시하지 않는다. 기존 단원 엔진의 `complete-v1` 기록만 ‘단원 연습 완료’로 읽고 재확인 링크를 연다. 단원 연습 완료를 선수개념 숙달로 확대하지 않는다.
- 시각 수업에 ‘내 공부로 돌아가기’를 연결하고, 기존 돌아가기 도구에 검증된 경로 ID·지점 ID·원본 회차 메타데이터를 전달했다. 돌아올 때 선택 지점·언어·목록을 유지한다. 다른 공부를 선택하면 이전 회차 맥락을 제거한다. 기존 17개 리소스 페이지는 이 공용 도구의 캐시 버전만 갱신했다.
- 검수: 그래프·실제 공개 자료/기준·태그 일치 은행·한영중·모바일·목록 재정렬·기출 보고·기존 언어 전환·시각 수업·저장 상태·누적 진단의 관련 회귀 **80/80 통과**. 최종 태그 의미 보정 후 개념 전용 **8/8 재통과**. 실제 36개 유리수 문항의 답 버튼을 눌러 완료 기록→배지→8문항 재확인을 검증했다. 실제 2025 AMC 8 복습 표시→같은 회차/문항 번호가 남는 개념 링크→일치 태그의 창작 연습을 확인했다. 이는 원본 시험지 PDF 응시·새 해설 제작의 추가 검수를 뜻하지 않는다.
- 기존 `boarding-study-browser.test.cjs` 서버가 보딩 디렉터리만 서비스해 공용 geometry 의존성을 누락하던 것을 실제 저장소 루트 기준으로 수정했다. 중문 복귀 검사는 정적 HTML이 보이는 순간이 아니라 언어 초기화가 끝난 뒤 확인한다. 새 테스트 `boarding-concept-paths.test.cjs`, `boarding-concept-path-browser.test.cjs`; 재실행 명령 `npm run test:concept-paths`. JS 구문과 원래 CRLF를 허용한 `git -c core.whitespace=cr-at-eol diff --check` 통과. 근거 `/tmp/boarding-concept-path-20261202/`의 로그·데스크톱/390px 캡처는 확인했으며, 커밋/배포 상태는 아래 기록과 구분한다.
- 최종 이동 보정: 빈 목록에서 개념 단원을 처음 담을 때 원래 기출 회차 맥락과 선택 지점을 유지하고 지점 버튼으로 키보드 초점을 돌린다. 해당 흐름을 포함한 최종 목록/이동 검사 **9/9 통과**. 구현 커밋 `db830e56ae`, 보정 `2a173a3f73`은 [PR #1629](https://github.com/docssam1/lete-on/pull/1629)로 main `2ff4a5ab923b7b4a7c9e3a2be3834164581fd63d`에 병합했다. Pages 실행 [46856586725](https://github.com/docssam1/lete-on/actions/runs/46856586725) 성공.
- 실서비스에서 새 렌더러/경로 레지스트리의 SHA-256이 작업 코드와 일치함을 확인했다. 7.NS.A 36문항 표시→지점/목록으로 복귀, 자료 열기로 배지 생기지 않음, 한영중·320/390/768/1440px 넘침 없음, 실제 2025 AMC 8 3번의 복습 표시→회차/번호가 남는 개념 화면→태그 일치 창작 연습 10문항→같은 맥락/영어로 복귀, 페이지 오류 0건을 확인했다. 실제 기출 원문이나 새 풀이 강의를 작성한 것으로 확대하지 않는다.
- `google-drive` 스킬로 기존 evidence 폴더(ID `1xNEhsm4ngX8uRweB1X8cb3fmhIZ4MHKs`)에 검수 묶음 12개 파일을 보관했다. [보딩 개념 경로 검수 2026-12-02](https://drive.google.com/file/d/1-FTxDYpU-NeJvZcYyarYQ5FG9T51_W0m/view), ZIP 281,642바이트, SHA-256 `1e48362738156ca4e64bac02740312826b6602a806579426692de9c68441e964`. Drive에서 전체 바이트를 다시 받아 ZIP 정상 열림·크기·전체 해시·내부 파일별 해시가 모두 일치함을 확인했다. 새 루트 폴더·공유 권한 변경은 없다. 이 검수는 코드 배포와 별개로 확인한 보관 사실이다.

### 2026-12-02 · 학생 홈, 내 공부, 기출 화면

Mac의 독립 작업본에서 Codex가 `56f97eb2cd` 기준으로 반영했다. 한국어·영어·싱가포르 중국어 홈은 교과, 네 대회, 보딩 로드맵 여섯 경로를 제공한다. 기존 지필드 지도 그림이 실제 학년 지도로 연결된다. 단원·교사용 상세 디렉터리는 펼쳐 볼 수 있고 기존 북마크도 열린다.

- 참고 스킬은 `frontend-design`, `ui-ux-pro-max`, `ux-writing`이다. 지필드의 현재 위치 표시, 고등선발의 회차 목록, 수의나라 모바일 학습 순서를 함께 참고했다. 보라색과 금색 책 표식을 세 화면에 공통으로 사용했다.
- 내 공부는 첫 방문에 자료 선택, 저장한 목록이 있으면 선택한 공부와 순서를 먼저 표시한다. 단원명을 누르면 자료가 열린다. 교과·경시·주제, 학년, 대회, 연도, 시험형은 키보드로도 고를 수 있다. 과거 연도와 특수 시험형을 보존하고 목록·진도는 기존 저장 형식을 쓴다.
- 기출은 선택 가능한 회차와 등급을 목록에서, 원본과 답안표를 응시 화면에서, 해당 회차의 기준을 결과 화면에서 볼 수 있다. 학생 전용 기출 원문·정답을 새 파일에 옮기지 않았다.
- 통합 브라우저 검사 110건 통과. 기출 응시·원본 리더·편집형·인쇄 집중 검사 56건도 통과했다. 일부 검사는 중복이다. 2025 AMC 8 원본 21쪽의 표시와 A4 한 쪽 출력을 확인했다.

## 2026-12-03 · Eight-year AIME solutions complete

- Added original GFIELD Korean, English, and Simplified Chinese explanations for all 240 AIME I/II problems from 2019–2026 (16 forms × 15 problems). Every answer matches the local public answer-key reference; every entry includes a derivation and its year/form LIVE Chinese solutions page as a limited review reference. No LIVE-authored solution prose or PDFs were copied or stored.
- Corrected the 2025 AIME I review URLs to the solutions page. The review screen reports both overall and selected-form coverage, updates that status on language changes, and renders numerical fractions as stacked inline math. AIME grade-specific distribution is no longer loaded into or shown in the review screen.
- Verified all entries, answer keys, locales, per-form coverage and review URLs; `node --check` for both changed JavaScript files and `git diff --check` passed. Local browser review confirmed answer comparison, GFIELD explanation display, stacked fractions, and Korean/English/Simplified Chinese coverage labels.

### 2026-12-04 · 실제 시험지 번역 원고와 인쇄 검수

- 기준은 프로그램별 최근 개최 8개년이다. AMC 8 8회차, AMC 10 18회차, AMC 12 18회차, AIME 16회차로 총 60회차의 영문 자료 경로와 정답표 식별 정보를 정리했다. 2021년 AMC 8은 미개최, AMC 10·12의 2021년 봄과 가을은 각각 A·B형을 포함한다.
- 2023 AMC 8 한국어·싱가포르 간체 중국어 원고에서 원문과 달랐던 8번 C 보기, 빠졌던 6번 식과 8번 승패 기록 등을 바로잡았다. MAA 시험지와 공식 풀이의 정답 25개를 대조했고, 그림이 필요한 문항은 보관 시험지의 그림을 사용해 확인했다. 기존 2025 AMC 8 번역 원고를 찾아 두 회차의 세 언어 × 쪽당 최대 2·3문항을 실제 브라우저에서 A4로 출력했다. 검수용 원고와 PDF는 Mac 로컬 검수 폴더에 있다.
- 영문 편집형에서 큰 그림 보기가 중간에 잘리던 경계와 마지막 문제에 포함되던 해설 QR을 바로잡았다. 2025 AMC 12A 무효 문항은 번역 원고에서 공식 채점 기준에 맞는 null 답안만 받으며, 해설 인쇄에서 null을 정답으로 표시하지 않는다.
- 공개 발행 조건 안내는 [2023 AMC 8 공식 풀이](https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf) 첫 장에 있다. 전체 번역을 공개 저장소와 서비스에서 배포할 수 있는 근거를 확인하기 전까지 공개 원고 목록에 추가하지 않는다. 이번 변경은 시험지 인쇄·검증 코드에 한정한다.

### 2026-12-04 · LEVEL UP 방식의 경시 질문 도우미

- Mac 작업본 `codex/boarding-claude-tutor-20261204`에서 GFIELD Hermes에 설정된 Anthropic 연결로 Claude Code(Sonnet)를 실행했다. Claude가 화면과 단계 제어를 구현했고, Codex가 공유 판서의 로딩 순서, 2021 AMC 10 A 25번의 중국어 라벨, 재생 정지와 휴대폰 배치를 고친 뒤 결과를 검수했다.
- 해당 회차·번호의 지필드 해설과 기존 그림을 같은 창에 둔다. 이전·다음과 이어서 보기에서 현재 단계의 그림과 설명이 함께 이동한다. 한·영·싱가포르 간체 중국어 버튼은 문항과 단계를 유지한다. 답은 마지막 풀이 단계에서 표시한다. 기존 오답·미응답 선택, 유사문제 채점, 시험 진행 중 잠금은 유지한다. 학생 화면은 작성해 둔 자료를 사용한다.
- 연결한 SVG 함수의 최종 단계 출력과 다국어 레이블을 385문항에서 검사했다(AMC 8 41, AMC 10 146, AMC 12 198). 1360px과 390px 브라우저에서 2023 AMC 8 7·12번과 2024 AMC 10 A 24번의 그림과 문장을 확인했다. 판서가 등록되지 않은 문항은 기존 글 풀이를 사용한다.
- 시험지 화면 회귀 46건, 기존 학습 창 17건, 수학·인쇄 지면 검사 14건 통과. 휴대폰 문항 목록 접기 적용 뒤 질문 도우미 관련 검사 9건을 다시 통과했다. Mac 로컬 미리보기에 반영했고 공개 배포는 별도다.

### 2026-12-04 · 질문 도우미를 LEVEL UP 화면 구조로 변경

- Hermes에 연결한 Claude Code가 기존 질문 도우미를 문항 목록·문제 및 판서·설명 세 영역으로 재구성했다. 데스크톱은 세 영역을 나란히 두고, 휴대폰은 문제 및 판서를 설명 위에 둔다. 원문 문제는 가운데에서 펼쳐 확인한다. 공개 영문 PDF를 기존 뷰어가 표시하며 번역 원고는 포함하지 않았다.
- Codex가 2023 AMC 8 7번의 공통 좌표평면과 12번의 기본 문제 그림을 만들어 0단계에 연결했다. 해당 두 문항에서 기본 그림을 계속 유지한다. 7번은 AB 표시 위에 CD를 이어 그린 뒤 두 직선과 직사각형의 경계를 비교한다. 12번은 바깥 원에서 시작해 작은 원과 색칠 영역의 넓이를 구한다. 기존 판서가 있는 다른 문항은 해당 문항의 단계 그래픽을 사용한다.
- 복습 화면의 내 답 확인은 공식 정답표로 대조하며 기출 진단 기록을 수정하지 않는다. 마지막 설명 뒤에 정답 표시를 별도로 열 수 있다. 무효 문항은 풀이 결과로 표시한다. 세 언어 버튼, 유사문제, 시험 중 잠금을 검수했다.
- 1360px과 390px 브라우저에서 2023 AMC 8 7·12번 및 2024 AMC 10 A 24번을 확인했다. 초기 그림에 해답이 없는지, 원문이 같은 창에 열리고 단계 진행 시 원문 캔버스를 유지하는지, 7번의 AB 표시가 2단계에도 남는지 검사했다. Mac 로컬 검수본이다.
- Claude가 튜터 마무리 손질을 했다(배포 없음, 자동 테스트는 호스트가 별도 실행). `shared/paper-tutor.css` 끝에 `.tutor-current(-text)`, `.tutor-fold`/summary, `.tutor-limit`, `#tutor-board .tutor-steps`, `[data-action=next]`, `.tutor-question` 스타일을 추가했다. 보조 버튼은 테두리만 두어 눈에 덜 띄게 하고 "다음"만 채운 주 버튼이며, 터치 대상은 44px 이상, 390px에서는 단계 줄이 아래에 고정된다. `prototypes/motion-2023-last.js`의 Q20 2단계 첫 빨간 메모를 '넷째 수 9 ≠ 8'(영·중 포함)로 줄였고 일반 증명은 단계 문단에만 둔다. 세 번째 메모는 '7이면 OK'만 유지한다. Q20이 쓰는 `C.muted`, `C.blue`가 키트에 없을 수 있어 `kit()`에서 기본값을 보강했다. 브라우저 시각 검수는 아직 하지 않았다.

### 2026-12-04 · 2023 AMC 8 전 문항 그림 판서

20번 판서와 질문 도우미를 먼저 `c9e3f5af99`로 메인에 반영했다. 이후 작업은 외장 드라이브의 독립 저장소 `/Volumes/외장/GFIELD/boarding-school`에서 진행한다. 기존 작업 폴더의 미커밋 변경은 그대로 두었다.

- 20번을 기준으로 나머지 24문항의 판서를 Hermes에 연결된 Claude Code로 제작했다. 문제의 조건을 담은 그림 위에 새 표시가 쌓이고 같은 단계의 식과 설명이 함께 바뀐다. 7번과 12번은 기존 그림을 이어 쓴다. 원본 시험지 열기는 별도로 유지한다.
- 2023 AMC 8 복습 창과 학습 창에서 같은 판서를 쓴다. 학생이 한국어·영어·싱가포르 중국어로 단계를 넘기거나 질문 도우미를 쓸 때 모델을 호출하지 않는다.
- 다시 검수할 때는 `tests/amc8-2023-ink-all.test.cjs`로 세 언어의 25문항과 휴대폰 화면을 확인한다. 문항별 화면 캡처와 검수 기록은 외장 드라이브의 `GFIELD/검수/AMC8-2023`에 둔다. 원본 시험지와 비공개 번역 원고는 이 변경에 포함하지 않았다.

### AMC 8 2024 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2024에 보관한다.

### AMC 8 2025 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2025에 보관한다.

### AMC 8 2026 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2026에 보관한다.

### AMC 8 2022 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2022에 보관한다.

### AMC 8 2020 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2020에 보관한다.

### AMC 8 2019 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2019에 보관한다.

### AMC 8 2018 · 25문항 손글씨 판서

외장 보딩 작업본에서 Hermes의 Claude Code로 문항별 문제 그림과 단계별 판서를 작성하고 검토했다. 한국어·영어·싱가포르 중국어의 25문항을 브라우저에서 검사했다. 그림 표시와 현재 풀이가 같은 단계로 이동하며 학생 화면은 저장된 자료를 사용한다. 검수 기록은 외장 GFIELD/검수/AMC8-연도별/2018에 보관한다.

### 질문 도우미 가로보기와 문항 목록

외장 Mac 작업본에서 Claude로 시험지 질문 도우미와 학습 데스크의 가로 화면 배치를 변경했다. 왼쪽 번호 목록과 오른쪽 학습 영역의 스크롤을 분리했다. 좁은 세로 화면에서는 기존 문항 선택기를 사용한다. 회전해도 선택 문항과 판서 단계는 유지한다. 문항 내용과 채점에는 변경이 없다. ui-ux-pro-max와 지필드 디자인 기준을 참고했고, Codex가 Chromium에서 한국어·영어·싱가포르 중국어 및 회전, 번호 선택, 풀이 진행, 원래 시험지와 학습 데스크를 검수했다. 로컬 검사 75건 통과. 검수 자료는 외장 GFIELD/검수/질문도우미-가로보기 폴더에 있다.

### 손글씨 판서에서 연습 문제 열기

시험지 질문 도우미와 학습 데스크의 그림 오른쪽 위에 해당 문항의 연습 버튼을 배치했다. 한국어·영어·싱가포르 중국어에서 연습 문제를 열어 답을 확인하고 같은 판서 단계로 돌아오는 흐름을 검사했다. AMC 8의 문항별 유사문제는 2023·2025·2026년 75문항이며, 나머지 5회차 125문항은 연결된 개념 연습을 사용한다. 원문·풀이·채점 기준은 변경하지 않았다. 외장 Mac에서 Claude로 구현하고 Codex가 Chromium에서 확인했다. 검수 자료는 외장 GFIELD/검수/풀이-유사문제에 있다.

### 가로 화면에서 판서와 현재 풀이 함께 보기

외장 Mac 작업본에서 Hermes의 Claude Code로 시험지 질문 도우미의 가로 배치를 수정했다. 왼쪽에서 문항을 고르고 가운데에서 판서와 유사문제를, 오른쪽에서 현재 풀이와 단계 이동 버튼을 본다. 긴 문제는 ‘문제 보기’로 열고 다음 단계로 이동하면 그림이 다시 보인다. 세로 화면에서는 지문을 펼쳐 둔다. 문제 내용과 채점은 바꾸지 않았다.

Codex가 Chromium에서 2023 AMC 8 7번을 열어 첫 그림부터 3단계까지 확인했다. 768×392에서 한·영·싱가포르 중국어, 568×320·844×390·1280×656에서 한국어로 그림과 설명 마지막 줄, 이동 버튼이 각 스크롤 영역 안에 동시에 들어오는지 검사했다. 문항 선택, 회전, 키보드로 지문 열기·닫기, 질문 후 다음 단계, 유사문제 왕복까지 가로 보기 검사 16건을 통과했다. 실제 카카오톡 단말 검사는 하지 않았다. 비교 캡처와 실행 기록은 외장 GFIELD/검수/판서-한화면에 있다.

### AMC 8 최근 8개년 문항별 유사문제

2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026년 각 25문항에 연결된 별도 연습문제를 구성했다. 새 문제는 한국어·영어·싱가포르 중국어 지문, 힌트, 해설, 정답을 갖추고 기존 질문 도우미의 답 입력·채점·판서 복귀 흐름을 사용한다. 2023, 2025, 2026년 기존 자료와 AMC 원문 및 점수 기록은 유지한다.

최종 대조에서 답 입력 형식 때문에 기존 채점 함수가 읽지 못하던 17문항을 찾았다. 풀이 목표를 유지하면서 숫자 응답으로 정리했고, 답안 200개 모두 실제 채점 함수가 동일 답을 정답으로 판정하는 것을 확인했다. 독립 풀이 검토에서 발견한 2018·2019·2020·2022·2024 문항의 조건·설명·번역 오류도 바로잡았다.

최종 검수: 은행 완전성·언어·답 채점 검사 11건, 8개년 판서 검사 48건, 다국어 유사문제 왕복 브라우저 검사 17건, 시험지 인쇄·해설·질문 도우미 브라우저 검사 47건 통과. 연도 선택 뒤 2024 질문 도우미가 준비되는 시점을 기다리도록 통합 검사도 고쳤다. 실행 로그와 회차별 생성·대조 파일은 외장 GFIELD/검수/AMC8-8개년 아래에 보관한다.

### 2024 AIME I 문항별 유사문제·풀이

2024 AIME I 15문항에 문항별 유사문제를 연결했다. 각 문항은 한국어·영어·싱가포르 간체 중국어 지문, 힌트, 풀이, 정답을 갖추고 질문 도우미에서 직접 연습문제로 우선 선택된다. 문항별 개념 태그는 기출 출제 개념 목록과 대조했다.

공식 해설의 풀이 흐름을 기준으로 삼았으며, 더 나은 풀이가 확인되지 않은 문항은 해당 흐름을 유지했다. 독립 풀이·번역 검수에서 3번 중국어 힌트, 5번의 정수 답 형식, 15번 최댓값 존재 증명과 용어 문제를 고쳤다. 15번은 마지막 수정 후 Claude가 세 언어의 증명과 답 353을 다시 확인했다. 공식 답안 자체나 원기출 문항은 수정하지 않았다.

검수: 생성 묶음별 Claude 독립 검토 및 수정 문항 재검토, AIME 2024 I–2026 II 패키지·도우미 라우팅 회귀검사 10건 통과. 작업 파일은 외장 드라이브 `competition/aime-2024-i-item-practice.js`, 메인 화면은 `competition-paper-review.html`에 연결했다. 누적 문항별 연습 커버리지는 390/1040이며 650문항이 남아 있다. 아직 커밋·배포하지 않았다.


### 2024 AIME II 문항별 유사문제·풀이

2024 AIME II 15문항의 공식 해설 풀이 흐름을 기준으로 문항별 유사문제를 만들고 한국어·영어·싱가포르 간체 중국어 지문, 힌트, 풀이, 답을 연결했다. 기출 개념 태그와 15문항 전체를 대조했고, Claude 독립 검토에서 1–15번 모두 정답·풀이·언어가 통과했다.

공식 풀이법보다 낫다는 근거가 없는 경우 원래 해법을 따라갔다. 메인 `competition-paper-review.html`의 AIME 문항 도우미에서 회차별로 바로 학습하도록 등록했다. AIME 2024 I–2026 II 회귀검사 12건 통과. 누적 연습 커버리지는 390/1040이며 650문항이 남아 있다. 이 외장 작업본은 아직 커밋·배포하지 않았다.


### 2023 AIME I 문항별 유사문제·풀이

2023 AIME I 15문항의 문항별 유사문제를 구성하고 한국어·영어·싱가포르 간체 중국어 풀이를 연결했다. 공식 LIVE 해설의 접근 순서를 기준으로 작성했으며, 더 나은 엄밀한 풀이가 입증되지 않은 문항은 기존 풀이 흐름을 유지했다. 7번 정답 숫자 불일치와 15번 세 언어 힌트의 용어 정밀도를 수정했다. 최종 15문항 정답·문항 수·도우미 연결 검사는 통과했다.

파일은 `competition/aime-2023-i-item-practice.js`, `tests/aime-2023-i-item-practice.test.cjs`이며 화면에 등록했다. AIME 2023 I–2026 II 회귀검사 14건 통과. 누적 연습 커버리지는 405/1040이며 635문항이 남아 있다. 아직 커밋·배포하지 않았다.

### 2026-12-06 전체 범위 대조 및 다음 작업

현재 외장 작업본을 기준으로 2019–2026 최근 8개년의 문항별 연습 연결 상태를 전수 대조했다. AMC 10은 150/400, AMC 12는 150/400, AIME는 105/240으로 총 405/1040문항이 연결되어 있다. AMC 10·12의 2019–2023 A/B 각 25문항(500문항)과 AIME 2019–2022 I/II 및 2023 AIME II(135문항)가 남아 총 635문항이다. `forPaper` 은행 기준으로 존재하는 묶음은 모두 회차당 기대 문항 수를 갖는다.

2023 AIME II는 LIVE by Po-Shen Loh의 공식 문제·풀이 페이지와 내부 답·개념 태그 표를 대조해 공식 답 15개, 출처 링크, 문항별 풀이 방법을 정리했다. 생성 프롬프트는 외장 GFIELD `.tmp/amc-item-practice`에 두었다. Hermes의 `gfield-monthly-api` 요청은 Anthropic 계정 크레딧 부족으로 거부되었으며 Claude Code CLI도 로그아웃 상태다. 설정된 GPT 대체 호출은 중단했고 결과물을 사용하지 않았다. Claude 작성·검수가 가능해지면 이 회차부터 재개한다.


### 2026-12-10 · Hermes Luna로 2020 AIME I 문항별 유사문제 추가

- Hermes CLI의 `openai-api` 공급자와 `gpt-6-luna` 모델로 2020 AIME I의 15문항에 대응하는 지필드 창작 연습문제를 작성했다. 기출 지문을 복사·번역하지 않고 문항별 개념 태그를 기준으로 새 문제를 만들었으며, 한국어·영어·싱가포르 간체 중국어의 지문·힌트·풀이를 연결했다. 완성 데이터와 작성 프롬프트는 외장 GFIELD `.scratch/boarding-school-similar-practice/`에 보관한다.
- `competition/aime-2020-i-item-practice.js`를 학습 도우미의 문항별 직접 연습으로 등록했고, `competition-paper-review.html`에서 스크립트를 불러온다. 3번 중국어 풀이를 보강하고, 한국어에서 `monic`을 교육과정 표현으로 바꿨으며, 12번 위수 용어는 문제 안에서 정의했다.
- 정답 15개를 독립 계산·완전탐색으로 확인했다. 세 언어 문항 수·태그 순서·답안 형식·풀이 분량·도우미의 회차/문항 직접 연결 검사를 통과했다. 새 회귀검사 3/3, 전체 AIME 유사문제 회귀검사 33/33, `git diff --check` 통과. 시각적 브라우저 검수는 이번 변경에서 하지 않았다.
- `competition-paper-review.html`에서 불러오는 `forPaper` 은행을 다시 세어 현재 2019–2026 대상은 695/1,040문항이다: AMC 10 250/400(2022–2026), AMC 12 250/400(2022–2026), AIME 195/240(2020 I 및 2021–2026 I/II). 남은 345문항은 AMC 10 2019–2021 150, AMC 12 2019–2021 150, AIME 2019 I/II와 2020 II 45다. 다음 회차는 2020 AIME II다.
- 외장 작업본 변경: `boarding-school-math/competition/aime-2020-i-item-practice.js`, `boarding-school-math/tests/aime-2020-i-item-practice.test.cjs`, `boarding-school-math/competition-paper-review.html`, 이 인수인계. 아직 커밋·푸시·배포하지 않았다.

### 2026-12-10 · Hermes Luna로 2020 AIME II 문항별 유사문제 추가

- Hermes CLI `openai-api` 공급자의 `gpt-6-luna`로 2020 AIME II 15문항에 대응하는 지필드 창작 유사문제를 작성했다. LIVE 개념 태그와 난도만 참고하고 기출 지문은 복사·번역하지 않았다. 세 언어(한국어·영어·싱가포르 간체 중국어)의 지문·힌트·풀이를 구성했다. 원고, 프롬프트, 배치 결과는 외장 GFIELD `.scratch/boarding-school-similar-practice/`에 있다.
- `competition/aime-2020-ii-item-practice.js`와 문항별 학습 도우미 직접 연결을 추가하고 `competition-paper-review.html`에 스크립트를 등록했다. 7번 최적화 풀이는 미적분 대신 AM–GM으로 바꾸어 등호 조건을 설명했다. 11번 한국어 용어와 14번 파스칼 삼각형 행의 표현을 다듬었다.
- 15개 답을 독립 계산·완전탐색으로 검증했다. 세 언어, 태그, 정답 형식, 풀이 분량, 실제 회차/문항 도우미 연결 검사를 통과했다. AIME 2020 I·II 신규 검사 각각 3/3, AIME 전체 회귀 36/36, `node --check`, `git diff --check` 통과.
- 실제 페이지의 로드 스크립트에서 연도/폼별 `forPaper`를 세어 누적 커버리지를 다시 확인했다. 현재 2019–2026 목표 710/1,040문항: AMC 10 250/400(2022–2026), AMC 12 250/400(2022–2026), AIME 210/240(2020–2026). 남은 330문항은 AMC 10 2019–2021 150, AMC 12 2019–2021 150, AIME 2019 I/II 30이다. 다음은 2019 AIME I이다.
- 2020 AIME I·II 코드·검사·화면 연결·이 인수인계를 포함해 메인 반영한다. 별도 시각 브라우저 검수는 이번 변경에서 하지 않았다.

### 2026-12-10 · Hermes Luna로 2019 AIME I 문항별 유사문제 추가

- Hermes CLI의 `openai-api` 공급자와 `gpt-6-luna` 모델로 2019 AIME I 15문항 각각에 대응하는 새 연습문제를 작성했다. 한국어·영어·싱가포르 간체 중국어로 지문·힌트·풀이를 제공한다. 작업 프롬프트와 JSON 원고는 외장 GFIELD `.scratch/boarding-school-similar-practice/`에 보관한다.
- `competition/aime-2019-i-item-practice.js`를 추가해 문항별 직접 연습으로 연결하고 `competition-paper-review.html`에 등록했다. 13번 지문의 풀이와 무관한 점 조건을 제거하고 세 언어 지문을 일치시켰다.
- 정답 15개를 독립 계산 또는 완전탐색으로 확인했다. 새 검사는 3/3, 전체 AIME 유사문제 회귀검사는 39/39 통과했다. 각 언어의 문항·태그·풀이·문항별 도우미 연결도 검사했다. 시각적 브라우저 검수는 하지 않았다.
- 메인 화면이 실제로 불러오는 61개 스크립트에서 직접 연결을 세어 최근 8개년 누적 커버리지를 725/1,040으로 확인했다: AMC 10 250/400, AMC 12 250/400, AIME 225/240. 남은 315문항은 AMC 10 2019–2021 150, AMC 12 2019–2021 150, AIME 2019 II 15다. 다음은 2019 AIME II다.
- 이번 변경 파일은 `competition/aime-2019-i-item-practice.js`, 해당 회귀검사, `competition-paper-review.html`, 이 인수인계다.

### 2026-12-10 · Hermes Luna로 2019 AIME II 문항별 유사문제 추가

- Hermes CLI의 `openai-api` 공급자와 `gpt-6-luna`로 2019 AIME II 각 문항에 연결되는 새 연습문제를 만들었다. 원문 문제를 복사하거나 번역하지 않고 회차별 개념 태그를 사용했으며, 한국어·영어·싱가포르 간체 중국어의 문제·힌트·풀이를 제공한다. 전체 원고와 배치별 프롬프트·결과는 외장 GFIELD `.scratch/boarding-school-similar-practice/`에 있다.
- `competition/aime-2019-ii-item-practice.js`를 추가하고 `competition-paper-review.html`에서 불러오도록 연결했다. AIME 답 입력 규칙에 맞춰 답을 세 자리 문자열로 정규화했으며, 중국어 12번 풀이 설명을 보강했다.
- 15개 정답을 독립 계산·완전탐색으로 확인하고 공식 답안표와 대조했다. 신규 검사 3/3 통과: 15문항·3개 언어·태그·풀이 길이·직접 도우미 연결·원본 시험/공식 해설 경로·독립 답 검산. AIME 전체 회귀검사는 42건을 실행했다. 시각적 브라우저 검수는 별도로 하지 않았다.
- 현재 메인 화면 스크립트의 문항별 직접 연결은 740/1,040이다: AMC 10 250/400, AMC 12 250/400, AIME 240/240. 남은 300문항은 AMC 10 2019–2021 150, AMC 12 2019–2021 150이다. 다음은 AMC 10 2021 A형이다.
- 변경 파일: `competition/aime-2019-ii-item-practice.js`, 해당 회귀검사, `competition-paper-review.html`, 이 인수인계.

### 2026-12-10 · Hermes Luna로 2021 AMC 10A 문항별 연습 추가

- Hermes CLI `openai-api` 공급자의 `gpt-6-luna`로 AMC 10 2021 A형 각 문항의 개념 태그에 맞춘 새 연습문항 25개와 한국어·영어·싱가포르 간체 중국어 단계별 풀이를 구성했다. 원래 대회 문항을 복사하거나 번역하지 않았다. 프롬프트와 생성 원고는 외장 GFIELD `.scratch/boarding-school-similar-practice/`에 보관한다.
- `competition/amc10-2021-a-item-practice.js`를 추가하고 시험 복습 화면에 연결했다. 시간 답은 숫자로 입력하도록 단위를 답에서 분리했고, 원뿔대 부피와 정육각형 도형의 답은 각각 π·√3 계수를 묻도록 발문을 조정했다. 논리 추론 답도 다국어에서 동일하게 채점되도록 상자 번호를 요구한다.
- 전 25문항의 세 언어 지문·힌트·풀이·태그와 도우미 직접 연결을 확인했다. 수식 계산·순열 전수검사 포함 독립검사 3/3 통과. AIME 유사문제 회귀는 별도 42/42 통과. 시각적 브라우저 검수는 별도로 하지 않았다.
- 메인 화면의 직접 연습 연결은 최근 8개년 765/1,040문항이다: AMC 10 275/400, AMC 12 250/400, AIME 240/240. 미완료 275문항은 AMC 10 2019–2021의 나머지 125, AMC 12 2019–2021 150이다. 다음은 AMC 10 2021 B형이다.
- 변경 파일: `competition/amc10-2021-a-item-practice.js`, 해당 회귀검사, `competition-paper-review.html`, 이 인수인계.
