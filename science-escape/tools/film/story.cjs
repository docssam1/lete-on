// node story.cjs 이름 사건 처음(초) 길이(초): 이야기 애니메이션 한 토막
const R=require('./rec.cjs');(async()=>{const[,,n,c,f,d]=process.argv,s=await R.open('#/story',{w:1280,h:720,virt:true,store:{mode:c},css:'.caption,.bar,.corner{display:none!important}.home .lab.is-full{bottom:0!important}.lab::after{opacity:.35}'});await s.skip(+f);await s.rec(n,+d);await s.close()})();
