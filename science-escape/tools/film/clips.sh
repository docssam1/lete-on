# 광고 재료 다시 찍기: bash clips.sh (서버: 저장소 루트에서 python3 -m http.server 8199). 장마다 jpg 로 남긴다 → $OUT/<이름>/
cd "$(dirname "$0")"; s(){ node story.cjs "$@"; }
(s burn story 3.7 4.4; s sam story 14.3 3; s c1 story6 1.6 3.2; node mission.cjs lab; node game.cjs arc launch) &
(node mission.cjs end; node mission.cjs key; s c2 story12 9.5 1.8; s c3 book28 6.3 1.8; node game.cjs arc magnet; node game.cjs duel) &
(s c4 book 4.2 1.8; s c5 story20 7.3 1.8; s c6 story25 8.2 1.8; node game.cjs dice; node game.cjs arc crank) &
wait
# 미니게임은 놀이판만 오린다
O=${OUT:-/home/user/lete-on/.film}
for g in launch magnet crank; do mkdir -p $O/gc-$g; ffmpeg -v error -y -i $O/g-$g/%04d.jpg -vf crop=1208:590:356:340 -q:v 2 $O/gc-$g/%04d.jpg; done
echo 끝
