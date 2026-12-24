# 미션 폴더 만드는 법 (5번 미션부터)

미션 하나 = `m/<번호>/` 폴더 하나. 번호는 에너지 1~10 · 물질 11~20 · 지구와 생명 21~30. **본보기는 `m/12`(갇힌 수증기)** — 새 미션은 이 폴더의 모양을 그대로 따르고 내용만 새로 짠다. 무엇을 만들지는 `m/PLAN.md`.

| 파일 | 하는 일 | 내보내는 것 |
|---|---|---|
| `data.js` | 이름 · 게임 셋 · 사건 둘 · 대사 | `default { m, chapter, rail[5], tools, ask3, games[3], cases:{book, story}, lines }` |
| `calc.js` | 셈과 문제 만들기. 그림 없음 | 문제마다 `answer`(손잡이 값의 묶음) |
| `draw.js` | 화면 카드와 탐구지가 같이 쓰는 작은 그림(SVG, `m/svg.js` 부품) | 그림 함수 |
| `rig.js` | 실험대(3D). `build(K)` → `{ root, show(이름), …, field, tick(t) }`, `belly(K, g)` 문에 걸린 작은 자물쇠의 배, `lockColor`, `poses` 게임 카드 사진 | |
| `place.js` | 무대 둘(3D). `build(K, home, story)` → `{ home, burn(k), lines, thick, at:{ look, film, clear, inside, smoke }, tick, stage }` | |
| `labs.js` | 튜토리얼 · 다섯 문제 · 미션 2~4단계. `labs(K)` → `{ teach, list, one, steps, why, lock }` | |
| `sheet.js` | 탐구지 셋 · 사건 보고서 · 대회처럼 생각해요. `sheets(K)` → `{ gens, EV, lab, labKeys, think }` | |
| `check.js` | 셈을 **다른 길로** 다시 풀어 견준다(식을 베끼지 말고 하나씩 세기 · 차례로 더하기) | `check({ add, no, O, sheets, strip })` |

공용 틀: `kit3d.js`(입체 부품) · `labkit.js`(dialLab · chooseAll · stopLab · step · missionSteps · listOf) · `sheetkit.js`(fill · pack · pair · row · cells …) · `svg.js` · `stage.js` · `film.js`(이야기 연출, `at.film`에 자리만 적는다). **공용 틀 파일은 고치지 않는다**(부족하면 미션 폴더 안에 만든다).

## 차례
1. `m/README.md`, `m/PLAN.md`의 그 미션 칸, `m/12`의 여덟 파일, `kit3d.js` · `labkit.js` · `film.js`를 읽는다.
2. `data.js` → `calc.js` → `draw.js` → `rig.js` → `place.js` → `labs.js` → `sheet.js` → `check.js`. 그다음 `m/index.js`에 import 한 줄과 `DATA`에 이름을 더한다(번호 차례).
3. 무대를 찍어 눈으로 본다: `bash tools/look.sh 13`(→ `$SHOTS/Mbook13.png`, `Mstory13.png` : room · 증거 넷 · 네 컷 · 카드 · 처음 화면).
4. 흐름: `CASE=book13 node tools/flow.cjs "ph teach-<게임>"` … 게임 셋 × `teach-` · `play-<게임>0|1|2`, `mission0|1|2`, `story`(두 사건). 화면은 pc · ph(390) · ps(360) · fd(접힌 폰 762×438). 여러 개는 `bash tools/flows.sh book13 "pc teach-a" "ph play-a1" …`(동시에 둘까지). 화면 사진은 `$SHOTS/s-*.png` — `node tools/mont.cjs 나갈파일.png 폭 칸수 사진들…`로 이어 붙여 **반드시 눈으로 본다**.
5. 그림: `M=13 node tools/render.mjs mission` → `bash tools/imgs.sh 13 게임1 게임2 게임3`으로 27장을 한 장에 모아 본다.
6. 탐구지: `CASE=book13 G=게임1,게임2,게임3 node tools/sheets.cjs`와 `CASE=story13 REP=1 node tools/sheets.cjs` → 넘침 0. `$SHOTS/w-*.png`를 눈으로 본다.
7. `M=13 node check.mjs` → 틀린 것 0.

## 지킬 것
- **책(교재)**: 책의 미션 이름과 원리만 쓴다. 책의 문장 · 그림 · 세 보기 · 사진은 옮기지 않는다. 책 이야기도 우리 말로 새로 쓴다. 세 번째 고를 거리(suspects)는 책의 보기와 달라야 한다.
- **말**: 「~해요」체, 초등 3~4학년 말. 「까닭」 ✕ → 「이유」, 「물낯」 ✕ → 「물 표면」, 나누기는 「나눠요」. 그림 글자(이모지) ✕, 회사 이름 ✕. 어려운 말은 바로 풀어 준다. 과학이 틀리면 안 된다 — 모형 값이면 「이해를 돕는 모형 값」이라고 적는다. 위험한 실험(불 · 뜨거운 것 · 약품)은 「어른과 함께」를 적는다.
- **글 길이**: 대사 74자까지 · 숫자가 든 대사는 `[화면 글, 읽는 글]`로 읽는 글에는 숫자를 쓰지 않는다(`13 → 열셋/십삼`). 게임 설명(note) 18자, 단계 이름(rail) 8자, 고른 것(memo) 7자(4자쯤이 좋다), 사건 한 줄(hook) 32자까지. 물음(quest)은 두 줄 안쪽. 스토리 제목은 `units.js` 목록과 똑같이.
- **대사 이름**: 책 `k<번호>-`, 스토리 `y<번호>-`, 둘이 같이 쓰는 것 `m<번호>-`(s5 s6 m2~m6). s6은 과학 친구(에너지 번쩍이 · 물질 보글이 · 지구와 생명 새싹이), s4 · m8 · w1~w4는 안쌤 말. 튜토리얼 대사 이름은 다른 미션과 겹치지 않게 `<번호>a1` 꼴(예 `13a1`)로 짓는다.
- **정답 자리**: 사건의 범인(suspects)에서 맞는 것의 id는 꼭 `"glass"`. 차례는 섞어 둔다.
- **빛깔**: 밝고 볼록한 광택. 갈색 화면 · 회색 쇠판 · 누런 단추 · 검정 노랑 빗금 같은 80년대 느낌 ✕. `K.col` 색 이름(pink mint yel blue orange red green purple white sky …)을 쓴다.
- **실험**: 낮은 단계는 움직일 때마다 바로 보이고(live), 보통은 먼저 생각하고 눌러 보고, 어려움은 조건이 둘이거나 「가장 적게 · 가장 오래」. 답이 하나뿐이어야 한다. 셋이 모두 손잡이면 심심하다 — 고르기 · 모두 고르기 · 차례 · 때맞춰 멈추기를 섞는다. 틀리면 왜 틀렸는지 한 줄로 알려 준다. 정답을 미리 보이지 않는다.
- **무대**: 두 무대는 서로 아주 다른 곳이어야 한다(낮/밤, 안/밖, 계절). 단서 넷은 사진만 봐도 알아볼 만큼 크게. 이유 확인(truth, x = `K.TX`)은 말 없이 봐도 원리가 보여야 한다: 왼쪽 오른쪽 견주기나 앞뒤 견주기 + 쪽지(note) 두세 장.
- **입체**: 상 윗면 · 바닥 높이를 맞춰 물건이 뜨거나 파묻히지 않게. 투명한 것 안의 물건은 재질을 `transparent: true`로 두고 `renderOrder`를 준다. 처음 한 장(tick 전)에도 자리에 있어야 한다. `burn(k)`는 언제 불러도 그 모습 그대로(순서에 기대지 않는다).
- 소스에 적는 주소는 모두 `?v=12` 꼬리표를 붙인다(지금 판과 같게). 새 html은 만들지 않는다.
- **작업 자리가 따로면**(git worktree) 입체 부품이 `world-explorer/vendor`를 부르니 그 폴더도 함께 받아 둔다.
- 본보기는 이제 셋: `m/12`(갇힌 수증기) · `m/13`(압력과 부피, 때맞춰 멈추기와 크기 차례) · `m/5`(전파와 금속, 판 고르기와 그물 구멍). 앞의 미션과 **무대 · 실험대 · 자물쇠의 모습이 겹치지 않게** 한다(부엌 · 전자레인지 · 화로 · 바닷속 · 산꼭대기 · 승강기 로비는 썼다). 보고서 첫 쪽의 번호(marks)는 증거의 얼굴이나 글자를 가리지 않는 자리에.
