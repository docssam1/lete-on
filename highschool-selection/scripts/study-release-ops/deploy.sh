#!/usr/bin/env bash
set -euo pipefail
umask 077
repo=$PWD
ops="$repo/highschool-selection/scripts/study-release-ops"
project=fgahqumaldheqettmvqg
endpoint="https://api.supabase.com/v1/projects/$project"
public="https://$project.supabase.co/functions/v1/highselect-exams"
approved_sha=3188c00931167fb6dd7294ff1e044115be495923083b7773d6e5e5e0514704f1
base_sha=f7472e0ba81ec2550c7212cacba2dd50a898c477c932f036b0008b8b15ff4048
[[ "$DRAFT_ID" =~ ^[0-9]+$ && "$ASSET_ID" =~ ^[0-9]+$ && "$ENCRYPTED_SHA" =~ ^[0-9a-f]{64}$ ]]
test -n "$TRANSPORT_KEY"
tmp=$(mktemp -d "$RUNNER_TEMP/highselect-study.XXXXXXXX")
trap 'rm -rf "$tmp"' EXIT
get_meta() { curl -fsS --max-time 30 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" "$endpoint/functions/highselect-exams" -o "$tmp/meta.json"; }
guard_initial() {
  get_meta
  jq -e --arg hash "$base_sha" '.status == "ACTIVE" and .version == 55 and .verify_jwt == false and .ezbr_sha256 == $hash' "$tmp/meta.json" >/dev/null
}
public_meta() { curl -fsS --max-time 30 "$public?action=status" | jq -cS .; }
deploy() { supabase functions deploy highselect-study --project-ref "$project" --workdir "$1" --use-docker --no-verify-jwt; }
guard_initial
echo "Existing exam function verified at version 55."
gh api "repos/$GITHUB_REPOSITORY/releases/$DRAFT_ID" | jq -e --argjson asset "$ASSET_ID" '.draft == true and any(.assets[]; .id == $asset and .name == "study-release.enc")' >/dev/null
gh api "repos/$GITHUB_REPOSITORY/releases/assets/$ASSET_ID" --header 'Accept: application/octet-stream' > "$tmp/study-release.enc"
printf '%s  %s\n' "$ENCRYPTED_SHA" "$tmp/study-release.enc" | sha256sum -c --status
openssl enc -d -aes-256-cbc -pbkdf2 -iter 250000 -md sha256 -pass env:TRANSPORT_KEY -in "$tmp/study-release.enc" -out "$tmp/approved.zip"
unset TRANSPORT_KEY
printf '%s  %s\n' "$approved_sha" "$tmp/approved.zip" | sha256sum -c --status
unzip -p "$tmp/approved.zip" '자료/private-pack.json' > "$tmp/pack.json"
unzip -p "$tmp/approved.zip" '문항별_검수_체크섬.json' > "$tmp/approvals.json"
unzip -p "$tmp/approved.zip" '판본_대조_보류.json' > "$tmp/holds.json"
jq -e 'length == 2550' "$tmp/approvals.json" >/dev/null
echo "Approved archive checksum verified."
public_meta > "$tmp/public-before.json"
node "$repo/highschool-selection/scripts/build-protected-study-release.mjs" \
  --live "$tmp/public-before.json" --pack "$tmp/pack.json" --approvals "$tmp/approvals.json" --holds "$tmp/holds.json" --dest "$tmp/release"
node "$ops/check-staged.mjs" "$tmp"
mkdir -p "$tmp/stage/supabase/functions/highselect-study" "$tmp/stage/supabase/functions/highselect-exams"
cp "$repo/supabase/functions/highselect-study/"{handler.mjs,index.ts} "$tmp/stage/supabase/functions/highselect-study/"
cp "$repo/supabase/functions/highselect-exams/"{study.mjs,storage-assets-core.mjs} "$tmp/stage/supabase/functions/highselect-exams/"
cp "$tmp/release/study-private.json" "$tmp/stage/supabase/functions/highselect-study/study-private.json"
printf 'project_id = "highselect-study-release"\n[functions.highselect-study]\nverify_jwt = false\n' > "$tmp/stage/supabase/config.toml"
source "$ops/load-runner-key.sh"
echo "Uploading private content-addressed study objects."
node "$repo/highschool-selection/scripts/upload-protected-study-assets.mjs" --dir "$tmp/release" | tee "$tmp/storage.json"
jq -e '.verified == 2550' "$tmp/storage.json" >/dev/null
guard_initial
cmp "$tmp/public-before.json" <(public_meta)
deploy "$tmp/stage"
curl -fsS --max-time 30 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" "$endpoint/functions/highselect-study" -o "$tmp/study-meta.json"
jq -e '.status == "ACTIVE" and .version >= 1 and .verify_jwt == false' "$tmp/study-meta.json" >/dev/null
for attempt in 1 2 3 4 5; do
  if cmp -s "$tmp/public-before.json" <(public_meta) && node "$ops/live-smoke.mjs"; then
    guard_initial
    jq -c '{version,status}' "$tmp/study-meta.json"
    exit 0
  fi
  sleep 3
done
echo 'Study verification failed. The existing exam function has not been changed.'
exit 1
