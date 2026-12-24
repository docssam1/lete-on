#!/usr/bin/env bash
# bash tools/imgs.sh 13 게임1 게임2 게임3 → 미션 그림 27장을 한 장으로: $SHOTS/I13.png
M=$1; shift; D=$(cd "$(dirname "$0")"; pwd); A=$D/../assets; S=${SHOTS:-/tmp/shots}; L=""; for k in book story; do L="$L $A/photo-$k$M.webp"; for i in 1 2 3 4; do L="$L $A/photo-$k$M-$i.webp"; done; for i in 1 2 3 4; do L="$L $A/cut-$k$M-$i.webp"; done; L="$L $A/pick-case-$k$M.webp"; done; for g in $@; do L="$L $A/pick-$g.webp $A/wide-$g.webp"; done; node $D/mont.cjs $S/I$M.png 330 5 $L $A/pick-mission-$M.webp
