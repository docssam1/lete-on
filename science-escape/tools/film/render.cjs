// 소개 영상 그리기: node render.cjs            → 전체를 1초 30장으로 찍어 ad/intro.mp4 (소리는 sound.py 가 만든 /.film/sound.wav)
//                  node render.cjs still 3 9.5 → 그 순간들만 /.film/s-3.jpg 처럼
//                  node render.cjs part 31.4 39.3 → 그 토막만 다시 찍기 · node render.cjs join → 찍어 둔 장을 영상으로
// 실시간으로 녹화하지 않는다: 한 장을 다 그린 뒤 다음 시각으로 가므로 느린 컴퓨터에서도 프레임이 빠지지 않는다.
const {chromium}=require('/opt/node22/lib/node_modules/playwright'),fs=require('fs'),{execSync}=require('child_process');
const OUT=process.env.OUT||'/home/user/lete-on/.film',FPS=30,N=Number(process.env.N||4),D=OUT+'/film',AD=__dirname+'/../../ad';
const open=async()=>{const FR=Object.fromEntries(fs.readdirSync(OUT).filter(n=>fs.existsSync(`${OUT}/${n}/0001.jpg`)).map(n=>[n,fs.readdirSync(`${OUT}/${n}`).length]));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(f=>{window.__FR=f},FR);
await p.goto('http://localhost:8199/science-escape/tools/film/film.html');await p.waitForFunction(()=>window.FILM,null,{timeout:60000});await p.evaluate(()=>FILM.ready);return{b,p,shot:async(t,f)=>{await p.evaluate(t=>FILM.at(t),t);await p.screenshot({path:f,type:'jpeg',quality:95})}}};
const join=()=>{const i=`-framerate ${FPS} -i ${D}/%05d.jpg -i ${OUT}/sound.wav`,a='-c:a aac -b:a 160k -ar 48000',v=`-c:v libx264 -preset slow -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g ${FPS} -bf 2 -r ${FPS} -fps_mode cfr -movflags +faststart`,c='scale=out_color_matrix=bt709:out_range=tv';
execSync(`ffmpeg -v error -y ${i} -vf ${c} ${v} -crf 24 -maxrate 3200k -bufsize 5M -profile:v high -level 4.0 ${a} ${AD}/intro.mp4`);
execSync(`ffmpeg -v error -y ${i} -vf scale=1280:-2:flags=lanczos:out_color_matrix=bt709:out_range=tv ${v} -crf 25 -maxrate 1500k -bufsize 2500k -profile:v main -level 3.1 ${a} ${AD}/intro-720.mp4`);
for(const f of ['intro.mp4','intro-720.mp4'])console.log(f,(fs.statSync(`${AD}/${f}`).size/1e6).toFixed(1)+'MB')};
(async()=>{const [,,k,...A]=process.argv;
if(k==='join')return join();
if(k==='still'){const s=await open();for(const t of A)await s.shot(+t,`${OUT}/s-${t}.jpg`);return s.b.close()}
const end=(await import('./cue.js').catch(()=>import('data:text/javascript,'+encodeURIComponent(fs.readFileSync(__dirname+'/cue.js','utf8'))))).CUE.end,a=k==='part'?Math.round(A[0]*FPS):0,z=k==='part'?Math.round(A[1]*FPS):Math.round(end*FPS);fs.mkdirSync(D,{recursive:true});
let next=a;const T=Date.now(),CH=20;await Promise.all(Array.from({length:N},async()=>{const s=await open();while(next<z){const f=next;next+=CH;for(let i=f;i<Math.min(f+CH,z);i++)await s.shot(i/FPS,`${D}/${String(i).padStart(5,'0')}.jpg`);console.log(f,((Date.now()-T)/1000|0)+'s')}await s.b.close()}));
if(k!=='part')join()})();
