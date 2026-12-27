# HS 어드바이저 학습도우미

> **2026-12-27 옮김:** 화면 파일은 https://hs.gfieldacademy.net/advisor/ (승인 회원만)로 옮겼습니다. 이 폴더의 `index.html`은 넘겨 주는 화면입니다. 화면·판서 파일을 이 공개 저장소에 다시 넣지 마세요.

황소 초등 문제은행의 생성기와 잠금 상태를 읽는 별도 학습 화면입니다. 일품·실력·심화 선생님을 고르고, 승인된 학년·학기의 잠금 해제 문항을 선택해 문제와 손글씨식 풀이를 볼 수 있습니다. 비슷한 문제는 같은 문제은행 생성기로 새 시드를 사용합니다.

## 로컬 미리보기

```sh
node hselementary/advisor/server.mjs
```

브라우저에서 `http://127.0.0.1:4173/`을 엽니다. 서버는 loopback 주소에만 바인딩하고 앱과 문제은행에서 참조하는 정적 파일만 허용합니다. `config.js`는 현재 작업본에서 읽습니다.

Claude Code CLI의 claude.ai 로그인으로 Sonnet 판서를 사용하려면 다음처럼 실행합니다. API 키를 만들거나 브라우저에 전달하지 않습니다.

```sh
ADVISOR_PROVIDER=claude-cli HERMES_MODEL=claude-sonnet-5-5 node hselementary/advisor/server.mjs
```

CLI는 도구를 끄고 일회성 print 요청으로만 호출합니다. 요청 기록을 로컬 세션 파일로 저장하지 않으며, 모델은 검증된 답과 풀이를 그대로 보존해 판서 단계만 나눕니다. CLI 로그인 상태는 `/api/health`에서 확인합니다.

## Hermes와 Claude

판서 요청은 브라우저가 아닌 Node 서버에서 Hermes OpenAI 호환 `/v1/chat/completions` API로 전달됩니다. 기본 모델은 `claude-sonnet-5-5`이며 `HERMES_MODEL`에는 Claude 모델만 지정할 수 있습니다. API 키는 브라우저에 전달하지 않습니다.

Hermes API 직접 연결은 `HERMES_API_URL`(기본값 `http://127.0.0.1:8642/v1/chat/completions`)과 `HERMES_API_KEY` 또는 `API_SERVER_KEY`를 사용합니다. URL은 loopback HTTP만 허용합니다. 로컬 Claude provider 설정이 있으면 `HERMES_PYTHON`과 `GFIELD_HERMES_RUNTIME`을 통해 같은 디렉터리의 `hermes-provider.py`를 `-I -B`로 호출합니다. 요청과 응답은 표준입출력 JSON이며 `--check`로 상태를 확인합니다.

모델에는 검증된 한국어 풀이를 짧은 판서 단계로 나누도록 요청합니다. 단계 텍스트를 이어 붙인 값이 저장된 풀이와 공백을 제외한 모든 문자가 일치하고, 정답도 완전히 같을 때만 결과를 반환합니다. 도구 호출은 제공하지 않습니다.

## 원자료 처리

오프라인 LEVEL-UP 폴더의 교재 원본 이미지와 별도 비공개 문제·정답 파일은 복사하지 않습니다. 문제 본문·정답·풀이·그림은 기존 문제은행 생성 결과에서만 표시합니다.
