#!/usr/bin/env bash
# bash tools/look.sh 13 → 두 무대의 사진 열한 장씩(room · c1~c4 · cut1~4 · cover · 처음 화면)을 한 장으로: $SHOTS/Mbook13.png · Mstory13.png
M=$1; D=$(cd "$(dirname "$0")"; pwd); export SHOTS=${SHOTS:-/tmp/shots}; L="globalThis.LK=n=>{const [v,o={}]=P.look[n];o.pre?.();L.snap(v,{burn:o.burn??1,keep:o.keep})}"
for k in ${2:-book story}; do node $D/snap.cjs $k$M L$k$M 640 440 "$L;LK('room')" "LK('c1')" "LK('c2')" "LK('c3')" "LK('c4')" "LK('cut1')" "LK('cut2')" "LK('cut3')" "LK('cut4')" "LK('cover')" "await L.scene('cover')"; F=""; for i in 0 1 2 3 4 5 6 7 8 9 10; do F="$F $SHOTS/L$k$M-$i.png"; done; node $D/mont.cjs $SHOTS/M$k$M.png 420 4 $F; done
