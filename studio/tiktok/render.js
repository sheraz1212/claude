// node tiktok/render.js <video> <out.mp4> | --stills dir 1,2.5 | --sheet dir [step] | --info      (NODE_PATH=$(npm root -g))
const{chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),fs=require('fs');
(async()=>{const[v,out,a,b]=process.argv.slice(2);const br=await chromium.launch(),open=async()=>{const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error('PAGE ERROR',e.message);process.exit(1)});
 await p.goto('file://'+path.join(__dirname,'index.html')+'?v='+v);await p.waitForFunction('window.READY',{timeout:20000});return p};
 const pg=await open(),dur=await pg.evaluate('DUR'),shot=(p,t)=>p.evaluate(t=>{draw(t);return C.toDataURL('image/jpeg',.95).slice(23)},t).then(s=>Buffer.from(s,'base64'));
 if(out==='--info')console.log(JSON.stringify(await pg.evaluate('({dur:DUR,front:VID.front.map(x=>x[0]),back:VID.back.map(x=>x[0]),sfx:VID.sfx})')));
 else if(out==='--stills'){fs.mkdirSync(a,{recursive:true});for(const t of b.split(','))fs.writeFileSync(path.join(a,'t'+(+t).toFixed(2).padStart(5,'0')+'.jpg'),await shot(pg,+t))}
 else if(out==='--sheet'){fs.mkdirSync(a,{recursive:true});const f=await pg.evaluate('[...VID.front,...VID.back].map(x=>x[0])').then(x=>[...new Set(x)].sort((p,q)=>p-q));const mids=f.map((t,i)=>((f[i+1]||dur)-t)*.72+t);for(const t of mids)fs.writeFileSync(path.join(a,'t'+t.toFixed(2).padStart(5,'0')+'.jpg'),await shot(pg,t))}
 else{const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  for(let f=0;f<Math.round(dur*30);f++)if(!ff.stdin.write(await shot(pg,f/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await br.close()})();
