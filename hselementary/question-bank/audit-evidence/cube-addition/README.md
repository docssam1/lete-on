# cube-addition 감사 증거 (6-2 3단원 개념탐구 4: 예제 4-4, Mission 4-4·4-5·4-6)

Windows `E:/.../source-6-2-u3-e4-review-20261014`에만 있던 증거를 Mac에서 다시 만든다. 출력은 `$HSE_EVIDENCE_ROOT/cube-addition/`(저장소 밖).

## 독립 계산 (`build.cjs`, 앱 생성기·모델을 불러오지 않음)
- `example-4-4-variant-independent/result.json`: 6개 모양의 빈 면 이웃 칸을 모두 후보로 놓고, 24가지 회전으로 점 집합을 직접 겹쳐 보며 모든 쌍(i≤j, 9경우 합 1800쌍)을 비교해 모양을 묶는다. 정규형 문자열 묶음과도 대조. level 0은 7개가 처음 모양과 같은 평면.
- `mission-4-4-independent/result.json`: 4개 모양의 이웃 칸 16곳(손에 들고 붙이기), 바닥 또는 처음 쌓기나무 바로 위 10곳(자연스럽게 쌓기). 24회전 묶음 8가지, 바닥 위 회전(4가지) 묶음 10가지 → 두 해석이 달라 `source-condition-clarification-required`. 거울상과 겹치지 않아 chiral.
- `mission-4-5-6-variant-independent/oracle.json`: Mission 5는 직육면체 칸마다 색칠 칸의 수직 줄에 걸리는지 세어 남은 칸·두 방향 이상 겹친 칸을 구한다. Mission 6은 18칸의 모든 검은/유리 배치(2^18)를 만들어 위·앞 모양이 맞는 배치의 오른쪽(CFGD) 모양을 모은다(하나로 정해지는지 확인).
- `mission-4-4-render-current/render-result.json`: 렌더 측정(이 부분만 렌더러를 실제로 돌린다 — 검사 대상이 렌더러이기 때문). `render-harness.html`을 감사용 정적 서버로 열어 예제 4-4 그림 37장을 지금 렌더러와 '검토 전 렌더러'(감사가 되돌리는 세 부분을 되돌리고 manifest 해시로 확인한 것, 저장소에 파일을 만들지 않고 요청 가로채기로 줌)로 같은 브라우저에서 그려 바이트를 비교한다. Mac GPU에서는 커밋된 Windows PNG와 바이트가 같을 수 없어(화면 배율·안티에일리어싱 차이) 상태가 `passed-same-browser-differential`이다.

## 원본에서 사람이 읽은 값 (채점본 PDF `6-2 심화 (정답수정).pdf`)
- PDF 36쪽(인쇄 38쪽) 예제 4-4: 기둥 높이 1, 2, 2, 1(한 줄). 채점 답 11가지 = 계산 11.
- PDF 37쪽(인쇄 39쪽) Mission 4: 칸 (0,0,0)(0,1,0)(0,0,1)(1,0,1) — 왼쪽 2층 기둥, 오른쪽 1층, 그 사이 안쪽 연결(윗면만 보임). 채점 답 10가지 = 자연스럽게 쌓기 10.
- 같은 쪽 Mission 5: 5×4×6. 윗면 I자 8칸, 앞면 x1~3·y1~2, 오른쪽 면 y1 z1~4 + y2 z2·3(600dpi 칸 밝기로 확인). 채점 답 56 = 계산 56.
- 같은 쪽 Mission 6: (가) 뒷줄 [0,1,1] 앞줄 [1,0,0], (나) [1,0,0]/[0,1,1]/[0,1,0]. 학생 답 [1,0]/[0,1]/[0,1] = 계산.
- 원본에 없는 변형(pool 1·2)의 모양·무늬는 출제 입력으로 옮겨 적었다(답은 계산).
- 원본 쪽 그림은 `$HSE_EVIDENCE_ROOT/cube-addition/source-pages/`에만 둔다(저장소·외부로 보내지 않음).

## 실행
```sh
export NODE_PATH=/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules HSE_PLAYWRIGHT_PATH=$NODE_PATH/playwright \
  HSE_CHROMIUM_EXECUTABLE="$HOME/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" \
  HSE_EVIDENCE_ROOT=$HOME/Developer/GFIELD/audit-evidence/hselementary-6-2
node hselementary/question-bank/audit-evidence/cube-addition/build.cjs   # 정적 서버를 스스로 띄웠다 끈다(HSE_RENDER_PORT, 기본 18937). --skip-render 가능
for a in pentacube-mission4-renderer-compatibility pentacube-mission4-contracts pentacube-mission4-models cube-addition-contracts e4-final-missions-questions; do
  node hselementary/question-bank/source-6-2-$a-audit.js; done
```
`source-6-2-pentacube-mission4-contracts-audit.js`는 `mission-4-4-independent/result.json`의 sha256을 고정해 두므로, 빌더를 고쳐 출력이 바뀌면 감사의 Mac 고정값도 다시 잰다.
