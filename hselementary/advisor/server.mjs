import http from "node:http";
import os from "node:os";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, execFileSync } from "node:child_process";
const root=path.dirname(fileURLToPath(import.meta.url)), bankRoot=path.resolve(root,"../question-bank"), repoConfig=path.resolve(root,"../../config.js");
const host=process.env.ADVISOR_HOST||"127.0.0.1", port=Number(process.env.ADVISOR_PORT||4173), hermesUrl=process.env.HERMES_API_URL||"http://127.0.0.1:8642/v1/chat/completions", hermesKey=process.env.HERMES_API_KEY||process.env.API_SERVER_KEY||"", model=process.env.HERMES_MODEL||"claude-sonnet-5-5";
const python=process.env.HERMES_PYTHON, runtime=process.env.GFIELD_HERMES_RUNTIME, providerScript=path.join(root,"hermes-provider.py"), advisorProvider=process.env.ADVISOR_PROVIDER||"hermes", claudeCli=process.env.ADVISOR_CLAUDE_CLI||"claude";
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".ttf":"font/ttf",".woff2":"font/woff2",".png":"image/png"};
const appFiles=new Set(["/","/index.html","/app.js","/styles.css"]), boardFiles=new Set(["/board.js","/photo.js","/photo-config.js","/figure-marks.js","/boards-u2.js","/boards-s2a.js","/boards-s2b.js","/boards-s2c.js","/boards-s5.js", "/boards-o-sil2a.js", "/boards-o-sil2b.js", "/boards-o-mov.js", "/boards-o-sim2.js","/boards-o-fix3.js","/boards-o-add-a.js","/boards-o-add-b.js","/boards-o-sim-u2a.js","/boards-o-sim-u2b.js", "/boards-o-sim-u3a.js", "/boards-o-sim-u3b.js", "/boards-o-sim-u4a.js", "/boards-o-sim-u4b.js", "/boards-o-sim-u5.js",  "/boards-o-sim-u6a.js", "/boards-o-sim-u6b.js", "/boards-o-sim-u6c.js", "/boards-o-sim-u6d.js", "/boards-o-sim-u6e.js", "/boards-o-sim-u6f.js", "/boards-o-sim-u1.js", "/boards-o-62s-u1.js", "/boards-o-sim-u1b.js","/boards-o-sim-u1c.js","/boards-o-sim-u1d.js","/boards-o-sim-u1e.js","/boards-o-sim-u1f.js", "/boards-o-people.js","/boards-o-ox4a.js","/boards-o-ox4b.js","/board.css","/vivid.css","/handwriting.css","/Gaegu-Regular.ttf","/nm-lesson-hand.woff2","/splash.js","/stage.css","/paper.css","/note.css","/intro.css","/intro.js","/gfield-logo.png"]), bankFiles=new Set(["/question-bank/index.html"]);
boardFiles.add("/boards-o-62s-u2.js");
boardFiles.add("/boards-o-62s-u2b.js");
boardFiles.add("/boards-o-62s-u2c.js");
boardFiles.add("/boards-o-62s-u3.js");
boardFiles.add("/boards-o-62s-u4.js");
boardFiles.add("/boards-o-62s-u4-s.js");
boardFiles.add("/boards-o-62s-u5.js");
boardFiles.add("/boards-o-62s-u5-s.js");
boardFiles.add("/boards-o-62s-u5-p.js");
boardFiles.add("/boards-o-62s-u6-b.js");
boardFiles.add("/boards-o-62s-u3-s.js");
boardFiles.add("/boards-o-62s-u3-p.js");
boardFiles.add("/boards-o-62s-u6-s.js");
boardFiles.add("/boards-o-62s-u1-b.js");
boardFiles.add("/boards-o-62s-u1-s.js");
boardFiles.add("/boards-o-62s-u2-s.js");
boardFiles.add("/boards-o-62s-u1-p.js");
boardFiles.add("/boards-o-62s-u2-p.js");
boardFiles.add("/boards-o-62s-u6-p.js");
boardFiles.add("/boards-o-62s-u4-p.js");
boardFiles.add("/boards-o-draw-u4.js");
boardFiles.add("/boards-o-ilpum42-u4p.js");
boardFiles.add("/boards-o-ilpum42-u4.js");
boardFiles.add("/boards-o-ilpum42-u2.js");
boardFiles.add("/boards-o-ilpum42-u5.js");
boardFiles.add("/boards-o-ilpum42-u1.js");
boardFiles.add("/boards-o-ilpum42-u6.js");
boardFiles.add("/boards-o-ilpum42-u3.js");
boardFiles.add("/boards-o-draw-u2.js");
boardFiles.add("/boards-o-draw-ilpum-u2.js");
boardFiles.add("/boards-o-draw-ilpum-u4.js");
boardFiles.add("/boards-o-draw-ilpum-u5.js");
boardFiles.add("/boards-o-draw-ilpum-u6.js");
boardFiles.add("/boards-o-draw-u1.js");
boardFiles.add("/boards-o-draw-silryeok.js");
boardFiles.add("/boards-o-draw-figref.js");
boardFiles.add("/boards-o-draw-figref-batch.js");
boardFiles.add("/boards-o-draw-figref-next.js");
boardFiles.add("/boards-o-ilpum62-u124.js");
boardFiles.add("/boards-o-ilpum62-u3b.js");
boardFiles.add("/boards-o-ilpum62-u3p1.js");
boardFiles.add("/boards-o-ilpum62-u3p2.js");
boardFiles.add("/boards-o-ilpum62-u5b1.js");
boardFiles.add("/boards-o-ilpum62-u5b2.js");
boardFiles.add("/boards-o-ilpum62-u5p1.js");
boardFiles.add("/boards-o-ilpum62-u5p2.js");
boardFiles.add("/boards-o-ilpum62-u6b.js");
boardFiles.add("/boards-o-ilpum62-u6p.js");
boardFiles.add("/boards-o-ilpum62-unlock.js");
function json(res,status,value){res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"same-origin"});res.end(JSON.stringify(value));}
function loopback(value){try{const u=new URL(value);return u.protocol==="http:"&&["127.0.0.1","localhost","[::1]"].includes(u.hostname)}catch{return false}}
function localRequest(req){const h=req.headers.host;if(!h||! /^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/.test(h))return false;if(req.headers.origin){try{if(new URL(req.headers.origin).origin!==`http://${h}`)return false}catch{return false}}return true}
function readBody(req){return new Promise((resolve,reject)=>{let body="",size=0;req.on("data",c=>{size+=c.length;if(size>30000){reject(new Error("large"));req.destroy();return}body+=c});req.on("end",()=>{try{resolve(JSON.parse(body||"{}"))}catch{reject(new Error("json"))}});req.on("error",()=>reject(new Error("request")))})}
const clean=x=>String(x??"").trim(), compact=x=>String(x??"").replace(/\s/gu,"");
function runProvider(input,check=false){return new Promise((resolve,reject)=>{if(!python||!runtime)return reject(Error("provider unavailable"));const child=spawn(python,["-I","-B",providerScript,...(check?["--check"]:[])],{env:{...process.env,GFIELD_HERMES_RUNTIME:runtime},stdio:["pipe","pipe","ignore"]});child.stdin.on("error", reject);let out="";const timer=setTimeout(()=>{child.kill("SIGKILL");reject(Error("provider timeout"))},check?5000:45000);child.stdout.setEncoding("utf8").on("data",chunk=>{out+=chunk;if(out.length>500000){child.kill("SIGKILL");reject(Error("provider output too large"))}});child.on("error",e=>{clearTimeout(timer);reject(e)});child.on("close",code=>{clearTimeout(timer);if(code!==0)return reject(Error("provider failed"));if(check)return resolve(true);try{resolve(JSON.parse(out))}catch{reject(Error("invalid provider response"))}});if(!check)child.stdin.end(JSON.stringify(input));else child.stdin.end()})}
function runClaudeCli(input){return new Promise((resolve,reject)=>{const system=String(input.messages?.[0]?.content||"");const prompt=input.messages.slice(1).map(message=>String(message.content||"")).join("\n");const child=spawn(claudeCli,["-p","--model",model,"--tools","","--output-format","json","--no-session-persistence","--max-turns","1","--system-prompt",system],{cwd:os.tmpdir(),env:process.env,stdio:["pipe","pipe","ignore"]});let out="";const timer=setTimeout(()=>{child.kill("SIGKILL");reject(Error("Claude CLI timeout"))},45000);child.stdout.setEncoding("utf8").on("data",chunk=>{out+=chunk;if(out.length>500000){child.kill("SIGKILL");reject(Error("Claude CLI output too large"))}});child.on("error",error=>{clearTimeout(timer);reject(error)});child.on("close",code=>{clearTimeout(timer);if(code!==0)return reject(Error("Claude CLI failed"));try{const result=JSON.parse(out);if(result.subtype!=="success"||typeof result.result!=="string")return reject(Error("Claude CLI returned no result"));resolve({model,choices:[{message:{content:result.result}}]})}catch{reject(Error("invalid Claude CLI response"))}});child.stdin.on("error",reject);child.stdin.end(prompt)})}
function claudeCliReady(){return new Promise(resolve=>{const child=spawn(claudeCli,["auth","status"],{cwd:os.tmpdir(),env:process.env,stdio:["ignore","pipe","ignore"]});let out="";const timer=setTimeout(()=>{child.kill("SIGKILL");resolve(false)},5000);child.stdout.setEncoding("utf8").on("data",chunk=>{out+=chunk;if(out.length>32000){child.kill("SIGKILL");resolve(false)}});child.on("error",()=>{clearTimeout(timer);resolve(false)});child.on("close",code=>{clearTimeout(timer);if(code!==0)return resolve(false);try{const status=JSON.parse(out);resolve(status.loggedIn===true&&status.apiProvider==="firstParty")}catch{resolve(false)}})})}

function modelJson(content){const raw=typeof content==="string"?content:Array.isArray(content)?content.map(x=>x?.text||"").join("\n"):"";try{return JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g,""))}catch{throw Error("bad model JSON")}}
async function lesson(req,res){if(!/^application\/json(?:\s*;|\s*$)/iu.test(req.headers["content-type"]||""))return json(res,415,{error:"Content-Type must be application/json."});let b;try{b=await readBody(req)}catch(e){return json(res,e.message==="large"?413:400,{error:"요청 형식이 올바르지 않습니다."})}if(!b)return json(res,400,{});const question=clean(b.question),answer=clean(b.answer),solution=Array.isArray(b.solution)?b.solution.map(clean).filter(Boolean):[];if(b.verified!==true||!question||!answer||!solution.length||question.length>6000||answer.length>500||solution.length>8||solution.some(x=>x.length>1000))return json(res,422,{error:"문제은행의 정답·풀이가 있는 검증 문항만 판서로 만들 수 있습니다."});if(advisorProvider!=="claude-cli"&&!hermesKey&&!(python&&runtime))return json(res,503,{error:"Hermes API 키가 서버 환경에 설정되지 않았습니다."});const prompt=["Return JSON with steps (1 to 8 Korean strings) and finalAnswer.","Partition the supplied verified Korean solution into short board steps.","Copy all solution characters and math exactly in original order. Do not rewrite, paraphrase, correct, reorder, omit, add, infer or solve. Only insert step boundaries. Concatenated steps must equal concatenated source lines ignoring whitespace only.","Copy finalAnswer exactly.",`Question: ${JSON.stringify(question)}`,`Verified answer: ${JSON.stringify(answer)}`,`Verified solution lines: ${JSON.stringify(solution)}`].join("\n");try{const payload={model,messages:[{role:"system",content:"Only partition the given verified solution. Never solve or change text or math."},{role:"user",content:prompt}],temperature:0,max_tokens:900,response_format:{type:"json_object"}};let envelope;if(advisorProvider==="claude-cli")envelope=await runClaudeCli(payload);else if(python&&runtime)envelope=await runProvider(payload);else{const upstream=await fetch(hermesUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${hermesKey}`},body:JSON.stringify(payload),signal:AbortSignal.timeout(45000)});if(!upstream.ok)return json(res,502,{error:"Hermes API 요청에 실패했습니다."});envelope=await upstream.json()}if(envelope.model!==model) throw Error("model mismatch");const out=modelJson(envelope.choices?.[0]?.message?.content),steps=Array.isArray(out.steps)?out.steps.filter(x=>typeof x==="string"):[];if(out.finalAnswer!==answer||!steps.length||steps.length>8||steps.some(x=>!x.trim()||x.length>240)||compact(steps.join(""))!==compact(solution.join("")))return json(res,502,{error:"Claude 판서가 원래 풀이·정답을 보존하지 않아 보류했습니다."});return json(res,200,{steps,finalAnswer:answer,model})}catch{return json(res,502,{error:"Hermes API에 연결하지 못했거나 응답을 처리할 수 없습니다."})}}
function addHtmlAssets(html){for(const m of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/giu)){const raw=m[1].split(/[?#]/u,1)[0];if(!raw||/^(?:[a-z]+:|\/\/|#)/iu.test(raw))continue;const name=path.posix.normalize(raw.replace(/^\.\//u,""));if(name!==".."&&!name.startsWith("../"))bankFiles.add(`/question-bank/${name}`)}}
async function loadAllowlist(){addHtmlAssets(await readFile(path.join(bankRoot,"index.html"),"utf8"));for(const asset of [...bankFiles].filter(x=>x.endsWith(".css")))try{const css=await readFile(path.join(bankRoot,asset.slice(15)),"utf8");for(const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/giu)){const raw=m[1].split(/[?#]/u,1)[0];if(!raw||/^(?:[a-z]+:|\/\/|data:|#)/iu.test(raw))continue;const name=path.posix.normalize(path.posix.join(path.posix.dirname(asset.slice(15)),raw));if(!name.startsWith("../"))bankFiles.add(`/question-bank/${name}`)}}catch{/* keep failed assets excluded */}}
/* 인쇄용 명조(문제은행 CSS가 ../../fields-classic 에서 부른다). 개발 서버에서도 배포본과 같은 글꼴로 인쇄 면을 확인한다. */
const repoRoot=path.resolve(root,"../.."), printFont=/^\/fields-classic\/question-bank\/assets\/fonts\/[a-z0-9-]+\.woff2$/u;
await loadAllowlist();
const server=http.createServer(async(req,res)=>{if(!localRequest(req))return json(res,403,{error:"Local requests only."});let url;try{url=new URL(req.url,`http://${req.headers.host}`)}catch{return json(res,400,{error:"Invalid request."})}if(url.pathname==="/api/health"&&req.method==="GET"){let ready=false;if(advisorProvider==="claude-cli")ready=await claudeCliReady();else if(python&&runtime){try{await runProvider(null,true);ready=true}catch{ready=false}}else if(hermesKey)try{const r=await fetch(hermesUrl.replace(/\/chat\/completions\/?$/u,"/models"),{headers:{Authorization:`Bearer ${hermesKey}`},signal:AbortSignal.timeout(1500)});ready=r.ok}catch{}return json(res,200,{ready,model:ready?model:"",status:ready?"ready":advisorProvider==="claude-cli"?"claude-cli-not-authenticated":(!hermesKey&&!python)?"missing-server-key":"hermes-unreachable"})}if(url.pathname==="/api/lesson"&&req.method==="POST")return lesson(req,res);if(req.method!=="GET"&&req.method!=="HEAD")return json(res,405,{error:"Method not allowed"});let requested;try{requested=decodeURIComponent(url.pathname)}catch{return json(res,400,{error:"Invalid path."})}let file;if(requested==="/config.js")file=repoConfig;else if(appFiles.has(requested))file=path.join(root,requested==="/"?"index.html":requested.slice(1));else if(boardFiles.has(requested))file=path.join(root,requested.slice(1));else if(bankFiles.has(requested))file=path.join(bankRoot,requested.slice(15));else if(printFont.test(requested))file=path.join(repoRoot,requested.slice(1));else return json(res,404,{error:"Not found"});try{let data;try{data=await readFile(file)}catch(error){if(printFont.test(requested))data=execFileSync("git",["show",`HEAD:${requested.slice(1)}`],{cwd:repoRoot,maxBuffer:8000000});else{if(requested!=="/config.js")throw error;data=Buffer.from(execFileSync("git",["show","HEAD:config.js"],{cwd:path.resolve(root,"../.."),maxBuffer:64000}))}}res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"same-origin"});res.end(req.method==="HEAD"?undefined:data)}catch{return json(res,404,{error:"Not found"})}});
if(!loopback(`http://${host}`)||!Number.isInteger(port)||port<1||port>65535)throw Error("Advisor must use loopback and a valid port.");if(!loopback(hermesUrl))throw Error("Hermes endpoint must use loopback HTTP.");if(!/^claude-[a-z0-9.-]+$/iu.test(model))throw Error("HERMES_MODEL must name a Claude model.");server.listen(port,host,()=>console.log(`HS Advisor listening at http://${host}:${port}`));
