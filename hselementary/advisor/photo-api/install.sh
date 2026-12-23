#!/usr/bin/env bash
# 서버에서 root 로 한 번 실행: sudo bash install.sh advisor-api.gfieldacademy.net
# 같은 폴더의 photo-api.mjs 를 /opt/advisor-photo 에 설치하고 systemd 서비스로 등록한다.
# OpenAI 키·모델은 실행 중 직접 입력한다(화면에 보이지 않고, 파일은 root 만 읽는다).
set -euo pipefail
DOMAIN="${1:-}"
[ "$(id -u)" = 0 ] || { echo "root 로 실행하세요: sudo bash install.sh <하위도메인>"; exit 1; }
[ -n "$DOMAIN" ] || { echo "사용법: sudo bash install.sh advisor-api.gfieldacademy.net"; exit 1; }
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f "$HERE/photo-api.mjs" ] || { echo "photo-api.mjs 가 같은 폴더에 없습니다."; exit 1; }

command -v node >/dev/null || { echo "Node 가 없습니다. Node 18 이상을 먼저 설치하세요."; exit 1; }
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 18 ] || { echo "Node 18 이상이 필요합니다."; exit 1; }
NODE="$(command -v node)"

id advisorphoto >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin advisorphoto
mkdir -p /opt/advisor-photo
install -m 644 "$HERE/photo-api.mjs" /opt/advisor-photo/photo-api.mjs
chown -R advisorphoto /opt/advisor-photo

if [ ! -f /etc/advisor-photo.env ]; then
  read -r -s -p "OpenAI API 키(입력은 안 보입니다): " KEY; echo
  read -r -p "사용할 비전 모델 이름: " MODEL
  SALT="$(head -c 24 /dev/urandom | base64 | tr -d '/+=')"
  umask 077
  cat > /etc/advisor-photo.env <<EOF
OPENAI_API_KEY=$KEY
OPENAI_MODEL=$MODEL
ALLOWED_ORIGINS=https://lete-on.gfieldacademy.net
IP_SALT=$SALT
EOF
  chmod 600 /etc/advisor-photo.env; chown root:root /etc/advisor-photo.env
  unset KEY
else
  echo "/etc/advisor-photo.env 가 이미 있어 그대로 둡니다."
fi

cat > /etc/systemd/system/advisor-photo.service <<EOF
[Unit]
Description=Advisor photo reader
After=network.target
[Service]
User=advisorphoto
WorkingDirectory=/opt/advisor-photo
EnvironmentFile=/etc/advisor-photo.env
Environment=USAGE_FILE=/opt/advisor-photo/usage.json
ExecStart=$NODE /opt/advisor-photo/photo-api.mjs
Restart=on-failure
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now advisor-photo
sleep 1
systemctl --no-pager --lines=3 status advisor-photo || true

echo
if command -v caddy >/dev/null; then
  if ! grep -q "$DOMAIN" /etc/caddy/Caddyfile 2>/dev/null; then
    printf '\n%s {\n    reverse_proxy 127.0.0.1:8787\n}\n' "$DOMAIN" >> /etc/caddy/Caddyfile
    systemctl reload caddy && echo "Caddy 에 $DOMAIN 을 추가했습니다."
  else
    echo "Caddyfile 에 $DOMAIN 이 이미 있습니다."
  fi
else
  echo "Caddy 가 없습니다. 쓰는 웹서버(nginx 등)에서 https://$DOMAIN → http://127.0.0.1:8787 로 프록시를 연결하세요."
  echo "(Caddy 를 새로 설치하면 인증서가 자동 발급됩니다. 이미 80/443 을 쓰는 서비스가 있으면 충돌하니 먼저 알려 주세요.)"
fi
echo "DNS 에 $DOMAIN 의 A 레코드가 이 서버 IP 를 가리켜야 인증서가 발급됩니다."
