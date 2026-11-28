#!/bin/bash
# ============================================================
#  독쌤 목소리 — 개념 영상 대사(fcf-) 만들기 (맥판, 2026-11-28 원장 「맥미니에서 옴니보이스로 만들어」)
#  쓰는 법: 더블클릭. ① 저장소를 최신으로 받고 ② 빠진 개념 영상 대사만 만들고 ③ 다 되면 GitHub 에 올릴지 묻는다.
#  녹음은 다운로드 폴더의 「녹음 2026-09-24 045754.mp4」(덱·판서 대사와 같은 참조). 없으면 끌어다 놓으라고 묻는다.
#  대사 목록: fields-classic/question-bank/data/voice/concept-film.voice.json (tools/concept-film/export-voice.mjs 로 만듦)
# ============================================================
cd "$(dirname "$0")/../.." || exit 1
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "  [받기] 저장소를 최신으로…"
  git pull --ff-only || { echo "  [!] git pull 실패 — 위 메시지를 Claude 에게 주세요."; read -r; exit 1; }
fi
cd scripts/local || exit 1
./omnivoice-docssam.command "${1:-$HOME/Downloads/녹음 2026-09-24 045754.mp4}" --prefix fcf- || exit 1

cd ../.. || exit 1
python scripts/omnivoice-docssam.py --manifest-only
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo
  printf "  듣기.html 에서 들어 보고 괜찮으면 y 를 누르세요 — GitHub 에 올립니다 (y/n): "
  read -r yn
  if [ "$yn" = "y" ]; then
    git add science-lab/audio/docssam
    git commit -m "독쌤 목소리: 개념 영상 대사(맥미니 OmniVoice)" && git push && echo "  올렸습니다. Claude 에게 「독쌤 음성 올렸어」라고 말해 주세요."
  fi
fi
read -r
