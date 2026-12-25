# 첫 화면과 소개 영상 제목 글씨: 티몬 몬소리(OFL)에서 화면에 나오는 글자만 뽑는다. 문구를 고치면 다시 돌린다 → python3 tools/title-font.py
import re, subprocess, os
d = os.path.dirname(os.path.abspath(__file__)) + "/.."
t = "".join(open(f"{d}/{f}", encoding="utf8").read() for f in ("ad.html", "ad.js", "tools/film/film.js") if os.path.exists(f"{d}/{f}")) + "안쌤과 함께하는 신나는 과학 방탈출 에너지 물질 지구와 생명 방"
c = "".join(sorted(set(re.findall(r"[가-힣]", t)) | set("0123456789!?.,· ")))
subprocess.run(["pyftsubset", f"{d}/../number-escape/assets/tmon-monsori.woff2", f"--text={c}", "--flavor=woff2", f"--output-file={d}/assets/title-sign.woff2"], check=True)
print(len(c), os.path.getsize(f"{d}/assets/title-sign.woff2"))
