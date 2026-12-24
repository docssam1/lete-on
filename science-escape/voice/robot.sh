#!/usr/bin/env bash
# 깨끗한 녹음(raw/)에 밝고 통통 튀는 로봇 느낌을 입힌다: 목소리를 조금 높이고(말 빠르기는 거의 그대로) 짧은 쇠통 울림을 살짝.
# 번쩍이가 하는 말(PAL)은 목소리를 더 높인다. 안쌤이 하는 말(lines.json who = sam)은 로봇 느낌을 입히지 않는다.
# 말 빠르기 0.88(2026-12-23 원장 「목소리가 조금 빨라」 — 처음엔 1.03).
# 사용: bash voice/robot.sh [세기 a|b|c]  → voice/<이름>.mp3 와 list.js
set -e; cd "$(dirname "$0")"; k=${1:-b}
case $k in
  a) P=1.12; M="0.88:0.30:7:0.35";;
  b) P=1.22; M="0.82:0.42:9|14:0.42|0.24";;
  c) P=1.32; M="0.75:0.55:6|11|17:0.5|0.35|0.22";;
esac
F="aresample=48000,rubberband=tempo=0.88:pitch=$P:pitchq=quality,highpass=f=140,aecho=$M"
[ "$k" = a ] || F="$F,tremolo=f=52:d=$([ "$k" = b ] && echo 0.22 || echo 0.42)"
F="$F,equalizer=f=2600:t=q:w=1.1:g=3,loudnorm=I=-17:TP=-1.5:LRA=9"
O=${2:-.}; mkdir -p "$O"; PAL=" s6 $(cd raw; ls | sed -n "s/^\(m[0-9]*-s6\)\.mp3$/\1/p" | tr "\n" " ") "; SAM=" $(python3 -c "import json;print(*[x['id'] for x in json.load(open('lines.json')) if x.get('who')=='sam'])") "; for f in raw/*.mp3; do n=$(basename "$f" .mp3); G="$F"; [[ $PAL == *" $n "* ]] && G="${F/pitch=$P/pitch=1.52}"; [[ $SAM == *" $n "* ]] && G="aresample=48000,rubberband=tempo=0.94:pitchq=quality,highpass=f=80,loudnorm=I=-17:TP=-1.5:LRA=9"; ffmpeg -v error -y -i "$f" -af "$G" -ac 1 -ar 32000 -b:a 72k "$O/$(basename "$f")"; done
[ "$O" = . ] && { echo "// 녹음이 있는 대사 이름(voice/robot.sh 가 쓴다)"; echo "export const VOICED = new Set([$(cd raw; ls *.mp3 | sed 's/\(.*\)\.mp3/"\1"/' | paste -sd, -)]);"; } > list.js
echo "세기 $k: $(ls raw/*.mp3 | wc -l)줄"
