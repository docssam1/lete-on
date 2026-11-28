# stack-operation 증거 (6-2 3단원 예제 1-2·Mission 5·Mission 6 학습 그림)

대상 감사: `source-6-2-stack-operation-learner-audit.js`

## 왜 필요한가
학습 화면 그림 15장(`assets/source-6-2-operations-v3/*.png`)의 `manifest.json`은 그림을 내보낸 페이지
`source-6-2-stack-operation-review.html`(sha256 `6e4af94e…`)의 해시를 출처로 적어 두었다. 그 페이지는 Windows 작업본에만 있었고
사라졌다(저장소·Drive·Windows 어디에도 없음). 그래서 감사의 출처 확인이 늘 실패했다.

## 무엇을 했나
- 같은 이름으로 내보내기 페이지를 다시 만들었다(`../../source-6-2-stack-operation-review.html`). 같은 렌더러(`source-6-2-stack-renderer.mjs`)·모델
  (`source-6-2-stack-models.js`, `source-6-2-stack-operations.js`)을 쓰고, `manifest.json`의 `exportSettings`(640×520, pixelRatio 2,
  방향 글자 32, 기호 28)·`cameraDirection`([1.35, 2.8, 1])을 읽는다. 글꼴은 문제은행 화면과 같은 Pretendard v1.3.9 웹 글꼴(styles.css 첫 줄과 같은 jsDelivr 주소).
  - 예제 1-2: 처음 모양에 기호 ㉠~㉦(labelledColumns 순서, 각 기둥 맨 위 칸)
  - Mission 5: 처음 모양에 ㉠·㉡(쌓을 기둥), 바꾼 뒤 모양(더한 칸 포함)
  - Mission 6: 처음 모양에 검은 쌓기나무 3개, 바꾼 뒤 모양(검은 칸 뺌)
- `build.cjs`: 감사용 정적 서버(`audit-static-server.cjs`, 기본 포트 18961)로 이 페이지를 열어 15장을 다시 내보내고 저장소 그림과 비교한다.
  저장소 그림과 `manifest.json`은 읽기만 한다.
- 감사는 페이지 해시가 manifest와 다를 때(=사라진 원래 페이지가 아닐 때) 이 증거를 확인한다: 증거를 만든 때와 페이지·렌더러·모델·manifest 해시가 같은지,
  그리고 증거 폴더의 다시 내보낸 PNG 15장을 저장소 PNG와 **감사가 직접 다시 비교**(`compare.cjs`)해 아래 기준 안인지.

## 결과(2026-11-29, Mac mini, Chromium 1234 headless, SwiftShader)
- 예제 1-2 세 장: **바이트까지 같다**(sha256 일치). 이 세 장은 2026-11-23 Mac에서 같은 렌더러·같은 글꼴로 내보낸 것이다.
- Mission 5·6 열두 장: 바이트는 다르다(화소 1.0~1.35%가 다름). 원래 Windows에서 내보낸 그림이다. 차이는
  ① 모서리 선의 안티에일리어싱 농도(예: 수직 모서리가 Windows 75, Mac 134)와 ② 글자 획(Windows 그림의 글자가 더 가늘다 — 글꼴 래스터라이저 차이)뿐이다.
  쌓기나무 선 위치(2화소 안)·면 색은 모두 같고(불일치 0), 글자 자리 이동은 최대 2.5화소(1280×1040 기준, CSS 1.25px)다.
- 그래서 manifest의 페이지 해시는 바꾸지 않았다(바이트가 다른 그림이 있어 해시만으로 출처를 다시 증명할 수 없음).

## 허용 기준(`compare.cjs`의 TOLERANCE)과 근거
| 항목 | 기준 | 실제 최대 | 다른 모양일 때(대조) |
|---|---|---|---|
| 글자 칸 밖 선 잉크(밝은 채널 < 170) 한쪽에만 있음, 반경 2화소 | ≤ 100화소 | 0 | 쌓기나무 1개 차이 1,392~1,686, 그림 전체 3화소 이동 2,366 |
| 선에서 3화소 넘게 떨어진 곳 면 색 차이 > 24 | ≤ 200화소 | 0 | 쌓기나무 1개 차이 1,117~19,989 |
| 글자 잉크(밝은 채널 < 128) 무게중심 이동 | ≤ 6화소 | 2.51 | 예제 1-2 기호 자리가 바뀌면 15~27 |
| 글자 칸 안 잉크 양 비율(다시/저장소) | 0.5 ~ 2 | 0.99 ~ 1.65 | 글자가 빠지면 0, 겹치면 2 넘음 |

- 선 잉크 기준 170: 면 색 중 가장 어두운 #c5d9dc도 가장 밝은 채널이 220이라 선과 섞이지 않고, Windows·Mac 선 농도 차이(75↔134)를 같은 선으로 본다.
- 반경 2화소·이동 6화소: 글꼴·래스터라이저 차이는 흡수하고, 쌓기나무 하나(한 변 약 100~150화소)나 기호 자리 변화는 반드시 걸린다(위 대조).
- 대조값은 저장소 그림끼리(변형 0↔1/2)와 다시 내보낸 그림을 3화소 옮긴 것으로 잰 값이다.
- 글자 잉크 양 비율 1.6 안팎은 Mission 5 기호 ㉠㉡: Windows 그림의 획이 가늘어서다(manifest glyphPixels 693·695 ↔ 다시 내보낸 657·637, 둘 다 기호 둘레 49×49화소 기준).

## 실행
```sh
export NODE_PATH=/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules
export HSE_PLAYWRIGHT_PATH=$NODE_PATH/playwright
export HSE_CHROMIUM_EXECUTABLE="$HOME/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
export HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2   # 저장소 밖
node hselementary/question-bank/audit-evidence/stack-operation/build.cjs      # 서버를 18961에 띄웠다 끈다(HSE_STACK_OPERATION_BASE_URL로 바꿀 수 있음)
# → $HSE_EVIDENCE_ROOT/stack-operation/{reexport-result.json, rerendered/*.png, diff/*-diff.png}

node hselementary/question-bank/audit-static-server.cjs 18960 "$PWD" &         # 감사용 서버
cd hselementary/question-bank
node source-6-2-stack-operation-learner-audit.js --preflight
HSE_BASE_URL=http://127.0.0.1:18960/hselementary/question-bank/ node source-6-2-stack-operation-learner-audit.js
# 출력: HSE_SCREENSHOT_DIR(있으면) 또는 $HSE_EVIDENCE_ROOT/out/stack-operation-learner/
```
- 빌더는 jsDelivr의 Pretendard 글꼴을 받아야 한다(못 받으면 멈춤). 감사 본체는 외부 요청을 막는다(그림은 PNG로 이미 저장소에 있음).
- 다시 만든 페이지·렌더러·모델·manifest를 고치면 빌더를 다시 돌려야 감사가 통과한다.

## 남은 문제(2026-11-29, 고치지 않음)
감사 본체의 예제 1-2 "정답 누출" 검사(`!prompt.includes(primary.join(", ")) && !prompt.includes(secondary.join(", "))`)가 거짓 실패한다.
문제 문장이 기호 전체를 "㉠, ㉡, ㉢, ㉣, ㉤, ㉥, ㉦의 쌓기나무"로 나열하는데, 2026-11-23 원문 기호로 고친 뒤 답 (2) "㉥, ㉦"이 이 나열의 끝과 같은
글자열이 되었기 때문이다(고치기 전 답 (2) "㉡, ㉦"은 나열에 없었다). 출처·경로 검사가 아니라서 이 묶음에서 고치지 않았다.
제안: 전체 나열을 정확히 한 번 확인하고 뺀 나머지 문장에서 답 누출을 검사.
