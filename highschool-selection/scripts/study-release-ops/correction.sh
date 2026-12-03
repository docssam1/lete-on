#!/usr/bin/env bash
set -euo pipefail
umask 077
repo=$PWD
ops="$repo/highschool-selection/scripts/study-release-ops"
project=fgahqumaldheqettmvqg
management="https://api.supabase.com/v1/projects/$project/functions/highselect-catalog"
base="https://$project.supabase.co/functions/v1/"
tmp=$(mktemp -d "$RUNNER_TEMP/study-board-fix.XXXXXXXX")
trap 'rm -rf "$tmp"' EXIT
expected='a653afe20b0216bd03e54c903cccc3e609fa3b8a5a02d714f65e59b22f1e473b'
payload_sha='79730a10e2f518119b5527cd58bdf5f5bdbc2d247c41f7aea49177bef6d15d5d'
[[ "$DRAFT_ID" =~ ^[0-9]+$ && "$ASSET_ID" =~ ^[0-9]+$ && "$ENCRYPTED_SHA" =~ ^[0-9a-f]{64}$ ]]
get_meta() { curl -fsS --max-time 25 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" "$management" -o "$tmp/meta.json"; }
guard() { get_meta; jq -e --arg hash "$expected" '.version==8 and .status=="ACTIVE" and .verify_jwt==false and .ezbr_sha256==$hash' "$tmp/meta.json" >/dev/null; }
status() { curl -fsS --max-time 20 "${base}highselect-exams?action=status" | jq -cS .; }
deploy() { supabase functions deploy highselect-catalog --project-ref "$project" --workdir "$1" --use-docker --no-verify-jwt; }
guard
status > "$tmp/public-before.json"
gh api "repos/$GITHUB_REPOSITORY/releases/$DRAFT_ID" | jq -e --argjson asset "$ASSET_ID" '.draft and any(.assets[]; .id==$asset and .name=="study-correction.enc")' >/dev/null
gh api "repos/$GITHUB_REPOSITORY/releases/assets/$ASSET_ID" --header 'Accept: application/octet-stream' > "$tmp/change.enc"
printf '%s  %s\n' "$ENCRYPTED_SHA" "$tmp/change.enc" | sha256sum -c --status
openssl enc -d -aes-256-cbc -pbkdf2 -iter 250000 -md sha256 -pass env:TRANSPORT_KEY -in "$tmp/change.enc" -out "$tmp/correction.json"
unset TRANSPORT_KEY
printf '%s  %s\n' "$payload_sha" "$tmp/correction.json" | sha256sum -c --status
curl -fsS --max-time 70 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" -H 'Accept: multipart/form-data' \
 -D "$tmp/catalog.headers" -o "$tmp/catalog.body" "$management/body"
python3 "$ops/prepare-correction.py" "$tmp" "$repo"
source "$ops/load-runner-key.sh"
node "$ops/merge-correction.mjs" "$tmp"
guard
deploy "$tmp/stage"
get_meta
jq -e '.version>8 and .status=="ACTIVE" and .verify_jwt==false' "$tmp/meta.json" >/dev/null
released=$(jq -er '.ezbr_sha256' "$tmp/meta.json")
for i in 1 2 3 4; do
 if cmp -s "$tmp/public-before.json" <(status) && node "$ops/correction-smoke.mjs"; then
   jq -c '{version,status}' "$tmp/meta.json"
   exit 0
 fi
 sleep 3
done
get_meta
test "$(jq -er '.ezbr_sha256' "$tmp/meta.json")" = "$released"
deploy "$tmp/before"
echo 'Restored the previous catalog after a failed correction check.'
exit 1
