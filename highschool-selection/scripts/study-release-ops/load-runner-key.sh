# Runner only. Keep the existing project key inside this job.
project=fgahqumaldheqettmvqg
HIGHSELECT_STUDY_STORAGE_KEY=$(
  curl -fsS --max-time 30 -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" \
    "https://api.supabase.com/v1/projects/$project/api-keys?reveal=true" |
    jq -er '.[] | select(.name == "service_role") | .api_key'
)
test -n "$HIGHSELECT_STUDY_STORAGE_KEY"
printf '::add-mask::%s\n' "$HIGHSELECT_STUDY_STORAGE_KEY"
export HIGHSELECT_STUDY_STORAGE_KEY
