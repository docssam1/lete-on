# 개념 영상 (concept-film)

클릭 없이 처음부터 끝까지 흘러가는 개념 영상. 화면은 창 전체를 채운다(세로 휴대폰 · 가로 PC 모두, 가로면 `is-landscape` 배치).
**본판은 웹 페이지 자체**(브라우저가 실시간으로 그리고 독쌤 목소리를 튼다 — 덱·사이트에 그대로 넣는다). MP4는 유튜브·카톡 공유가 필요할 때만 굽는다.
카메라는 그리는 동안 움직이지 않는다(원장 2026-11-28 「과정 완료 전 화면이 크게 움직이니 과정을 다 못 봐」) — `SHOTS`의 옮기기는 그리기가 없는 틈에만. 3D 컴퍼스·막대·자가 종이 위에서 실제로 작도하고, 그 위에 자막·수학사 카드·강의 꿀팁이 모션 그래픽으로 얹힌다.

- 영상(2과정 G4 1단원 작도 셋, 사고력 문제은행 2과정 G4 「개념 모아 보기」의 「개념 영상」 칩 — `course2-list.js FILMS`):
  - `sss.html` 세 변의 길이로 삼각형 — 『원론』 1권 명제 22(작도) · 20(두 변의 합 > 나머지) · 8(세 변이 같으면 포개어 겹침)
  - `pb.html` 선분의 수직이등분선 — 명제 1(정삼각형, 『원론』 맨 첫 문제) · 10(선분 이등분), 생활 속 「두 집에서 같은 거리」
  - `ab.html` 각의 이등분선 — 명제 9(각 이등분, 정삼각형을 씀), 각의 삼등분은 자와 컴퍼스로 불가능(방첼, 1837)
- **그림 논증 영상 45편** `proof-film.html?book=g1&id=triangle-sum`(원장 2026-11-28 「모든 개념 완성해」): 2과정 G1~G5 논증 중 작도 셋을 뺀 전부. 논증 파일(`course2-proofs/<권>.js`)을 그대로 쓰고 — 그림은 진행값 k의 순수 함수라 시간으로 바로 그린다 — SVG 그림을 3D 종이 위에 원근 행렬(matrix3d, 네 귀퉁이 비춤)로 붙인다(곱하기 섞기로 잉크만). 흐름: 제목 → (수학사) → 장면마다 그림 + 「따져 보기」 카드(주장·까닭이 쌓임, 칸에 들어가는 것만) → (강의 꿀팁) → 「다른 모양으로」 세 가지 저절로 → 정리 카드. 시간표·대사 `proof-film-script.js`(`buildProofFilm`, 읽는 글 `toSpoken`: 자모 → 기역…, ㉠ → 기역, ° → 도, ÷ → 나누기, 비 → 대, 판서의 「…를 눌러 보세요」 문장은 뺌), 수학사·꿀팁 표 `proof-meta.js`(『원론』 명제 번호는 확인한 것만). 목록 쪽 `index.html`, 문제은행 2과정 「개념 모아 보기」의 논증마다 「▶ 영상」(`course2-list.js filmHref`).
- 공용 도구 `film-kit.js`: 겹치는 글은 html의 `data-show` · `data-in` · `data-draw` · `data-fadein`에 시각을 적으면 움직인다. 컴퍼스 동작 `C.open/move/swing/turn`, 그은 만큼만 호 `arcTrace`, 자 `rulerAt`, 연필 `penAt`, 접는 판 `makeFlap`, 직각·같은 길이 표시.
- 대사는 영상마다 `<id>-script.js`(자막 sub + 독쌤 say), 논증 영상은 `proof-film-script.js`가 만든다(대사 id `fcf-<권>-<논증>-i|h|s01…|t|v|o`). 고치면 `node fields-classic/question-bank/tools/concept-film/export-voice.mjs` → 맥미니 `scripts/local/omnivoice-docssam-film.command`.
- 새 영상 = `<id>-script.js` + `<id>.html` + `<id>.js` 세 파일, `export-voice.mjs FILMS`와 `course2-list.js FILMS`에 한 줄씩.
- 엔진: `film-engine.js` — 무대(Three.js r184, `world-explorer/vendor`), 종이(결 있는 캔버스 + 연필 자국), 제도용 컴퍼스(경첩 금테·홈 파인 손잡이·바늘·흑연심, 펼친 그림 `explode`), 광택 막대, 아크릴 자, 3D 자리 이름표, 카메라 이음, 재생기.
- 모양: `film.css` — 어두운 책상 + 금색 강조, 유리 카드, 낱말마다 떠오르는 자막. 글꼴은 Pretendard(수의 마법 폴더의 가변 글꼴) + Noto Serif KR(카드 제목).

## 규칙

1. **모든 그림은 시간 t의 순수 함수**(`render(t)`). 상태를 프레임마다 쌓지 않는다 — 그래야 되감기·굽기가 같은 그림을 낸다. 연필 자국도 매 프레임 종이를 새로 그린다.
2. **호는 컴퍼스 연필 끝과 같은 시간표로 그린다**(`arcTrace` 와 `measureMoveArc` 가 같은 `T` 구간을 씀). 컴퍼스가 막대에서 길이를 잰 뒤 옮겨서 긋는다(스킬 geometry-construction-proof).
3. **주어진 길이의 색은 끝까지 같다**: a 빨강 · b 파랑 · c 초록.
4. 자막은 `CUES` 한 곳 — 나중에 독쌤 목소리로 읽힐 글이다. `{h:…}` 금색, `{r:…}{g:…}{b:…}` 길이 색.
5. 수학사·꿀팁은 확인한 것만. 『원론』 명제 번호는 1권 기준으로 적었다(명제 2 길이 옮기기, 8 SSS, 20 삼각형 부등식, 22 세 선분으로 삼각형).
6. 화면 글에 회사 이름·빗금 분수를 쓰지 않는다. 새 html에는 `../guard.js` 줄.
7. 3D 이름표는 카드 아래(z-index 1), 카드 2, 머리·자막 3.

## 굽기

저장소 뿌리에서 `python3 -m http.server 8794` 를 띄운 뒤

```
node fields-classic/question-bank/tools/concept-film/render.cjs \
  http://localhost:8794/fields-classic/question-bank/concept-film/sss.html out.mp4 30 1
# 가로(PC·유튜브) 판: SIZE=1920x1080 node …render.cjs …
# 미리보기: fps 24, res 0.5(540×960) — 101초에 약 20분(이 컨테이너, swiftshader)
# 몇 장만: STILLS="2,23.5,58" node …render.cjs <주소> <폴더> 30 0.5
```

`?capture=1` 은 재생기를 멈추고 `FILM.seek(t)` 만 연다. `?t=40` 은 그 시각부터 재생.

## 남은 일

- 독쌤 목소리: `CUES` 글로 OmniVoice 러너 → 줄마다 길이를 재어 `T`·`CUES` 시각을 목소리에 맞춘다.
- 다른 작도(수직이등분선·각의 이등분선)와 2·3과정 다른 개념으로 넓히기 — 엔진은 그대로, 영상 파일 하나씩.
