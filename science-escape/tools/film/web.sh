# 소개 페이지에 쓰는 짧은 영상(찍어 둔 장에서) · 장면 단추 그림 · 영상 첫 그림 · 공유 그림을 ad/ 에 만든다
# bash web.sh   (clips.sh 와 render.cjs 를 먼저 돌린다)
cd "$(dirname "$0")"
O=${OUT:-/home/user/lete-on/.film}
A=../../ad
loop() { # 이름 첫장 장수
  ffmpeg -v error -y -framerate 30 -start_number "$2" -i "$O/$1/%04d.jpg" -frames:v "$3" -vf "scale=960:540:flags=lanczos" -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -g 30 -movflags +faststart -an "$A/$1.mp4"
  ffmpeg -v error -y -i "$A/$1.mp4" -frames:v 1 -c:v libwebp -quality 80 "$A/$1.webp"
}
loop burn 10 120
loop lab 1 126
loop why 1 93
loop open 1 96
loop dice 1 148
loop duel 20 130
for g in launch magnet crank; do
  ffmpeg -v error -y -framerate 30 -i "$O/gc-$g/%04d.jpg" -vf scale=960:468:flags=lanczos -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -g 30 -movflags +faststart -an "$A/g-$g.mp4"
  ffmpeg -v error -y -i "$A/g-$g.mp4" -frames:v 1 -c:v libwebp -quality 80 "$A/g-$g.webp"
done
still() { # 이름 몇째장 너비 꼴 화질
  ffmpeg -v error -y -i "$O/film/$(printf %05d "$2").jpg" -vf "scale=$3:-2:flags=lanczos" -c:v "$4" -q:v "$5" "$A/$1"; }
still scene-book.webp 22 480 libwebp 84
still scene-town.webp 420 480 libwebp 84
still scene-case.webp 525 480 libwebp 84
still scene-more.webp 1095 480 libwebp 84
still scene-sheet.webp 1290 480 libwebp 84
still scene-isle.webp 1440 480 libwebp 84
still poster.webp 1712 1280 libwebp 86
still card.jpg 1712 1200 mjpeg 3
ffmpeg -v error -y -i "$O/film/00909.jpg" -vf "crop=1400:856:500:110,scale=360:220:flags=lanczos" -c:v libwebp -quality 86 ../../assets/go-film.webp
