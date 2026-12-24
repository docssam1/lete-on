#!/usr/bin/env bash
# bash tools/flows.sh book13 "pc teach-a" "ph play-a1" … : 흐름을 둘씩 나란히
export CASE=$1; D=$(cd "$(dirname "$0")"; pwd); export D; shift; printf '%s\n' "$@" | xargs -P 2 -I{} sh -c 'timeout 170 node $D/flow.cjs {} 2>&1 | sed "s/^/['$CASE' {}] /"'
