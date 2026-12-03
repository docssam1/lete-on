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
deploy() { supabase functions deploy highselect-catalog --project-ref "$project" --workdir "$1" --use-docker --no-verify-jwt; }
catalog="https://$project.supabase.co/functions/v1/highselect-catalog"
catalog_meta() { curl -fsS --max-time 30 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" "$endpoint/functions/highselect-catalog" -o "$tmp/catalog-meta.json"; }
guard_catalog() {
  catalog_meta
  jq -e '.status == "ACTIVE" and .version == 5 and .verify_jwt == false and .ezbr_sha256 == "b58f230af3754b63456dc8fd3d30e0546ae69a2375fb8189ba8d42c3f6606fa3"' "$tmp/catalog-meta.json" >/dev/null
}
catalog_read() {
  curl -sS --max-time 30 -o "$tmp/catalog-response.json" -w '%{http_code}' "$catalog?action=status"
}
guard_catalog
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
curl -fsS --max-time 90 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" -H 'Accept: multipart/form-data' \
  -D "$tmp/catalog.headers" -o "$tmp/catalog.body" "$endpoint/functions/highselect-catalog/body"
python3 "$ops/stage-catalog.py" "$tmp" "$repo"
source "$ops/load-runner-key.sh"
node "$ops/verify-objects.mjs" "$tmp/release/study-private.json"
test "$(catalog_read)" = 401
cp "$tmp/catalog-response.json" "$tmp/catalog-response-before.json"
guard_catalog
guard_initial
cmp "$tmp/public-before.json" <(public_meta)
deploy "$tmp/stage"
catalog_meta
jq -e '.status == "ACTIVE" and .version > 5 and .verify_jwt == false' "$tmp/catalog-meta.json" >/dev/null
deployed_sha=$(jq -er .ezbr_sha256 "$tmp/catalog-meta.json")
for attempt in 1 2 3 4 5; do
  if test "$(catalog_read)" = 401 && cmp -s "$tmp/catalog-response-before.json" "$tmp/catalog-response.json" &&
      cmp -s "$tmp/public-before.json" <(public_meta) && node "$ops/live-smoke.mjs"; then
    guard_initial
    jq -c '{version,status}' "$tmp/catalog-meta.json"
    exit 0
  fi
  sleep 3
done
catalog_meta
test "$(jq -er .ezbr_sha256 "$tmp/catalog-meta.json")" = "$deployed_sha"
deploy "$tmp/before"
echo 'Study verification failed. Restored the previous protected catalog.'
exit 1
