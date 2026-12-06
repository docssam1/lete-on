# 사진 읽기 서버 (질문하기)

학생이 올린 문제 사진을 글자로 옮겨 주는 작은 서버다. **풀이는 하지 않는다.** 글자를 받으면 브라우저(Advisor)가 문제은행에서 같은 문제를 찾아 검증된 풀이를 보여 준다.

- 사진·결과는 저장하지 않는다. 날짜별 호출 횟수만 `usage.json`에 센다(사진 없음, IP는 해시).
- 하루 한도: IP당 20회(`DAILY_PER_IP`), 전체 400회(`DAILY_TOTAL`). 넘으면 429.
- 정해 둔 사이트(`ALLOWED_ORIGINS`)에서 온 요청만 받는다.
- **아직 어디에도 배포하지 않았다.** 아래는 사용자가 서버에서 직접 하거나, 승인해 준 뒤 진행한다.

## 필요한 것
1. 서버에 Node 18 이상.
2. 서버 주소에 붙일 하위 도메인(예: `advisor-api.gfieldacademy.net` → 서버 IP) 와 HTTPS. (GitHub Pages 는 https 라서 http 주소로는 부를 수 없다.)
3. OpenAI API 키와 사용할 비전 모델 이름(글자 읽기용이라 mini 급이면 충분하다. 최신 이름은 OpenAI 대시보드의 모델 목록에서 확인한다. 추론형 모델이면 `OPENAI_REASONING_EFFORT=low` 를 env 파일에 추가해 읽기 속도를 높인다). **키는 사용자가 서버에서 직접 입력한다. 저장소·채팅·화면에 넣지 않는다.** OpenAI 대시보드에서 월 사용 한도도 함께 걸어 둔다.

## 실행(서버에서)
```bash
sudo useradd -r -s /usr/sbin/nologin advisorphoto
sudo mkdir -p /opt/advisor-photo && sudo cp photo-api.mjs /opt/advisor-photo/ && sudo chown -R advisorphoto /opt/advisor-photo
sudo install -m 600 -o root /dev/null /etc/advisor-photo.env      # 키 파일: root 만 읽음
sudo nano /etc/advisor-photo.env                                  # 아래 4줄을 직접 입력
```
```
OPENAI_API_KEY=여기에_본인_키
OPENAI_MODEL=사용할_모델_이름
ALLOWED_ORIGINS=https://lete-on.gfieldacademy.net
IP_SALT=아무_긴_임의_문자열
```
`/etc/systemd/system/advisor-photo.service`:
```
[Unit]
Description=Advisor photo reader
After=network.target
[Service]
User=advisorphoto
WorkingDirectory=/opt/advisor-photo
EnvironmentFile=/etc/advisor-photo.env
Environment=USAGE_FILE=/opt/advisor-photo/usage.json
ExecStart=/usr/bin/node /opt/advisor-photo/photo-api.mjs
Restart=on-failure
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
```
```bash
sudo systemctl daemon-reload && sudo systemctl enable --now advisor-photo
```

## HTTPS (Caddy 예시)
```
advisor-api.gfieldacademy.net {
    reverse_proxy 127.0.0.1:8787
}
```
DNS 에 `advisor-api` A 레코드를 서버 IP 로 추가한 뒤 Caddy 를 다시 읽으면 인증서가 자동 발급된다. 이미 nginx 를 쓰면 `proxy_pass http://127.0.0.1:8787;` + 기존 인증서 방식으로 같은 일을 한다.

## 화면 연결
`hselementary/advisor/photo-config.js` 의 `endpoint` 를 `https://advisor-api.gfieldacademy.net/read` 로 바꾼다. (`anonKey` 는 비워 둔다. 이 서버는 키 없이 출처·횟수로 막는다.)

## 점검
```bash
curl -s -X POST https://advisor-api.gfieldacademy.net/read -H "Content-Type: application/json" \
     -H "Origin: https://lete-on.gfieldacademy.net" -d '{"image":"data:image/jpeg;base64,..."}'
```
정상이면 `{"text":"..."}`, 출처가 다르면 403, 한도 초과는 429.

## 현재 상태 (2026-12-07)
사용자 결정으로 **질문하기(사진) 기능은 화면에서 뺐다.** `index.html` 에서 배너·버튼·`photo.js`/`photo-config.js` 로드만 제거했고 코드와 서버는 그대로 남겨 두었다.
다시 켤 때: 커밋 `eabf0649f` 이후 `index.html` 의 해당 변경을 되돌리고(또는 배너 버튼 `data-ask-photo` 와 두 스크립트 줄을 복원), 위 서버 설치를 진행한다.
