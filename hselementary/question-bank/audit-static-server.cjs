"use strict";
// 2026-11-29: 문제은행 감사용 정적 서버.
// 문제은행 한 화면은 스크립트·스타일 약 1,000개를 불러온다. `python3 -m http.server`(HTTP/1.0)는 파일마다 연결을 새로 열고 닫아,
// 감사가 화면을 연달아 열면 OS 임시 포트가 바닥나 Chromium이 net::ERR_ADDRESS_INVALID·ERR_CONNECTION_RESET으로 일부 파일을 못 받고,
// "… must be loaded first"·#worksheet 대기 시간 초과 같은 거짓 실패가 난다. 이 서버는 HTTP/1.1 연결을 이어 써서 그 문제가 없다.
// 사용: node hselementary/question-bank/audit-static-server.cjs [포트=8878] [저장소 루트=이 파일의 두 단계 위]
//   → HSE_URL=http://127.0.0.1:<포트>/hselementary/question-bank/ (감사마다 HSE_BASE_URL·HSE_BANK_URL 등 변수 이름이 다르니 파일 앞부분을 본다)
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.argv[2] || process.env.PORT || 8878);
const root = path.resolve(process.argv[3] || path.join(__dirname, "..", ".."));
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".cjs": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf",
  ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json"
};

function send(response, status, body, type = "text/plain; charset=utf-8") {
  response.writeHead(status, { "Content-Type": type, "Content-Length": Buffer.byteLength(body), "Cache-Control": "no-store" });
  response.end(body);
}

const server = http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); } catch { return send(response, 400, "bad request"); }
  let file = path.join(root, pathname);
  if (file !== root && !file.startsWith(root + path.sep)) return send(response, 403, "forbidden");
  fs.stat(file, (error, stat) => {
    if (!error && stat.isDirectory()) {
      if (!pathname.endsWith("/")) { response.writeHead(301, { Location: `${pathname}/`, "Content-Length": 0 }); return response.end(); }
      file = path.join(file, "index.html");
    }
    fs.readFile(file, (readError, data) => {
      if (readError) return send(response, 404, "not found");
      response.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Content-Length": data.length, "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : data);
    });
  });
});
server.keepAliveTimeout = 30000;
server.headersTimeout = 35000;
server.listen(port, "127.0.0.1", () => console.log(`audit static server: http://127.0.0.1:${port}/hselementary/question-bank/ (root ${root})`));
