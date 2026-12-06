// 개념 영상 굽기: 영상 페이지를 ?capture=1로 열어 FILM.seek(t) → 무대 한 장씩 찍어 ffmpeg로 MP4.
//   node fields-classic/question-bank/tools/concept-film/render.cjs <영상 주소> <출력.mp4> [fps=30] [res=1] [from] [to]
//   가로 화면: SIZE=1920x1080 (기본 1080x1920 세로)
//   찍기만: STILLS="3,12.5,40" 이면 그 시각의 PNG만 <출력 폴더>에 남긴다.
// 서버는 저장소 뿌리에서 python3 -m http.server 8794 (주소 예 http://localhost:8794/fields-classic/question-bank/concept-film/sss.html)
const { chromium } = require("/opt/node22/lib/node_modules/playwright");
const { spawn } = require("node:child_process");
const fs = require("node:fs"), path = require("node:path");
(async () => {
  const [url, out, fps = "30", res = "1", from = "0", to = ""] = process.argv.slice(2);
  const scale = Number(res);
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const [vw, vh] = (process.env.SIZE || "1080x1920").split("x").map(Number);
  const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: scale });
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await page.goto(`${url}${url.includes("?") ? "&" : "?"}capture=1&res=${scale}`);
  await page.waitForFunction(() => window.FILM, null, { timeout: 60000 });
  const dur = await page.evaluate(() => window.FILM.duration);
  const stage = await page.$("#stage");
  if (process.env.STILLS) {
    fs.mkdirSync(out, { recursive: true });
    for (const t of process.env.STILLS.split(",").map(Number)) {
      await page.evaluate((x) => window.FILM.seek(x), t);
      await stage.screenshot({ path: path.join(out, `t${String(t).padStart(5, "0")}.png`) });
    }
  } else {
    const ff = spawn("ffmpeg", ["-y", "-f", "image2pipe", "-framerate", fps, "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", "-movflags", "+faststart", out], { stdio: ["pipe", "ignore", "inherit"] });
    const end = to ? Number(to) : dur, n = Math.round((end - Number(from)) * Number(fps));
    for (let i = 0; i <= n; i += 1) {
      await page.evaluate((x) => window.FILM.seek(x), Number(from) + i / Number(fps));
      const buf = await stage.screenshot({ type: "png" });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (i % 60 === 0) process.stderr.write(`frame ${i}/${n}\n`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r));
    // 독쌤 목소리: 대사마다 제 시각에 놓아 섞고 영상에 붙인다
    const voice = await page.evaluate(() => window.FILM.voice || []);
    const use = voice.filter((v) => v.at >= Number(from) && v.at < end);
    if (use.length) {
      const tmp = out.replace(/\.mp4$/, "") + ".video.mp4";
      fs.renameSync(out, tmp);
      const args = ["-y", "-v", "error", "-i", tmp];
      for (const v of use) args.push("-i", v.src);
      const parts = use.map((v, i) => { const ms = Math.round((v.at - Number(from)) * 1000); return `[${i + 1}:a]adelay=${ms}|${ms}[a${i}]`; });
      const mix = `${parts.join(";")};${use.map((_, i) => `[a${i}]`).join("")}amix=inputs=${use.length}:normalize=0,apad[aout]`;
      args.push("-filter_complex", mix, "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out);
      await new Promise((r, j) => spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "inherit"] }).on("close", (c) => (c ? j(new Error("ffmpeg mux")) : r())));
      fs.unlinkSync(tmp);
      console.error(`voice lines: ${use.length}`);
    }
  }
  console.log(errs.length ? `ERRORS\n${errs.join("\n")}` : "RENDER_OK");
  await browser.close();
})();
