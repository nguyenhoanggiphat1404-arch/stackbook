// Freefall is an app without a SKILL.md, so its scene is written by hand from its README.
// The logo and pointer are the project's own files (MIT licence). Everything else here is a drawing: no microphone, no screen capture, no real commands.
(()=>{
const SOURCE='https://github.com/walidboulanouar/freefall#how-it-works';
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#1b2740',SUN='#ff9a5c';
const haze=(x,y,rx,ry,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="url(#ff-haze)" opacity="'+o+'"/>';
const text=(x,y,s,size=16,more='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" '+more+'>'+s+'</text>';
const win=(i,title,body)=>'<g class="ff-win ff-w'+i+'"><rect x="70" y="50" width="420" height="246" rx="14" fill="#081226" opacity=".28"/>'+
 '<rect x="70" y="42" width="420" height="246" rx="14" fill="#fbfaf5"/><path d="M70 72V56a14 14 0 0 1 14-14h392a14 14 0 0 1 14 14v16Z" fill="#e6e8ee"/>'+
 '<circle cx="88" cy="57" r="5" fill="#f0776c"/><circle cx="104" cy="57" r="5" fill="#f2bd4e"/><circle cx="120" cy="57" r="5" fill="#66c17a"/>'+
 text(280,63,title,15,'text-anchor="middle" font-weight="600" fill="#4b566c"')+body+'</g>';

function markup(v,esc){
 const people=[['Minh','#7aa7f7'],['Lan','#f39a72'],['Huy','#5fbf9f'],['Trang','#b695ef']];
 const lines=(y,n)=>Array.from({length:n},(_,i)=>'<rect x="98" y="'+(y+i*17)+'" width="'+[340,360,318,350,240][i%5]+'" height="7" rx="3.5" fill="#d5d9e2"/>').join('');
 const article=win(0,v('Bài viết','Article'),'<g clip-path="url(#ff-clip)"><g class="ff-page">'+text(98,108,v('Nhảy dù lần đầu','A first skydive'),24,'font-weight="700" fill="'+INK+'"')+lines(126,4)+
  '<rect x="98" y="202" width="364" height="110" rx="10" fill="#a9cdf3"/><path d="M98 290q60-46 122-14t118-20 124 18v38H98Z" fill="#5a8cc4"/>'+lines(330,5)+
  text(98,448,v('Trước khi nhảy','Before you jump'),22,'font-weight="700" fill="'+INK+'"')+lines(464,8)+'</g></g>');
 const contacts=win(1,v('Danh bạ','Contacts'),'<rect class="ff-field" x="94" y="86" width="372" height="34" rx="9" fill="#fff" stroke="#c6ccd9" stroke-width="1.5"/>'+
  '<text class="ff-query" x="110" y="109" font-size="16"></text>'+
  people.map(([name,color],i)=>'<g class="ff-row'+(name==='Lan'?' ff-lan':'')+'"><rect x="94" y="'+(130+i*38)+'" width="372" height="34" rx="9" fill="'+(name==='Lan'?'#ffe9dc':'#fbfaf5')+'"/><circle cx="114" cy="'+(147+i*38)+'" r="11" fill="'+color+'"/>'+text(136,152.5+i*38,name,17,'font-weight="600" fill="'+INK+'"')+'</g>').join(''));
 const mail=win(2,v('Thư mới','New message'),text(98,102,v('Tới: Lan','To: Lan'),17,'font-weight="600" fill="'+INK+'"')+'<path d="M98 116H462" stroke="#d5d9e2" stroke-width="1.5"/>'+
  '<text class="ff-body" x="98" y="146" font-size="19" fill="'+INK+'"></text>'+
  '<g class="ff-send"><rect x="366" y="240" width="96" height="34" rx="10" fill="#1f62d6"/>'+text(414,263,v('Gửi','Send'),17,'text-anchor="middle" font-weight="650" fill="#fff"')+'</g>'+
  '<g class="ff-sent"><circle cx="280" cy="166" r="40" fill="#1f8f6b"/><path d="m262 167 13 13 24-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+text(280,234,v('Đã gửi','Sent'),19,'text-anchor="middle" font-weight="650" fill="'+INK+'"')+'</g>'+
  // What Freefall draws on top of the screen in Guide mode.
  '<g class="ff-ink" fill="none" stroke="'+SUN+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M462 238c-30-18-104-15-109 17-4 30 104 38 121 7 7-15-8-29-30-31"/><path pathLength="1" d="M236 206c36 34 66 43 102 47m-20-17 21 17-23 13"/></g>'+
  '<g class="ff-note"><rect x="112" y="166" width="190" height="38" rx="12" fill="'+SUN+'"/>'+text(207,191,v('Bấm vào đây nhé','Click right here'),17,'text-anchor="middle" font-weight="650" fill="#1c1206"')+'</g>');
 const bars=[9,17,25,14,21,11].map((h,i)=>'<rect x="'+i*6+'" y="'+-h/2+'" width="3.5" height="'+h+'" rx="1.75" style="--i:'+i+'"/>').join('');
 const mark='<image href="anatomy-freefall-mark.png" width="34" height="34"/>';
 const screen='<svg viewBox="0 0 560 360" aria-hidden="true"><defs><linearGradient id="ff-sky" x2="0" y2="1"><stop stop-color="#7ea3e6"/><stop offset=".34" stop-color="#b4c9ec"/><stop offset=".58" stop-color="#efe8ea"/><stop offset=".78" stop-color="#f6c9ae"/><stop offset="1" stop-color="#f59a77"/></linearGradient><radialGradient id="ff-haze"><stop stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="ff-glow"><stop offset=".3" stop-color="#ff7a4a" stop-opacity=".42"/><stop offset="1" stop-color="#ff7a4a" stop-opacity="0"/></radialGradient><clipPath id="ff-clip"><path d="M70 72H490V274a14 14 0 0 1-14 14H84a14 14 0 0 1-14-14Z"/></clipPath></defs>'+
  '<rect width="560" height="360" fill="url(#ff-sky)"/><g class="ff-cam"><g class="ff-clouds">'+haze(80,190,210,42,.8)+haze(470,175,200,46,.85)+haze(280,238,260,34,.7)+haze(110,430,230,60,.9)+haze(450,520,240,70,.9)+haze(200,640,260,60,.8)+haze(430,740,220,60,.8)+'</g>'+
  article+contacts+mail+'<image class="ff-title" href="anatomy-freefall-logo.png" x="130" y="126" width="300" height="62"/>'+
  [3,2,1].map(i=>'<g class="ff-cursor ff-ghost" style="--g:'+i+'">'+mark+'</g>').join('')+
  '<g class="ff-cursor"><g class="ff-halo"><circle cx="17" cy="17" r="30" fill="url(#ff-glow)"/><circle class="ff-pulse" cx="17" cy="17" r="25" fill="none" stroke="#ff7a4a" stroke-width="1.5"/></g><circle class="ff-ring" r="16" fill="none" stroke="'+SUN+'" stroke-width="4"/>'+mark+'</g></g>'+
  '<rect width="560" height="26" fill="#0d1c3d"/><circle cx="18" cy="13" r="4.5" fill="'+SUN+'"/>'+text(30,18,v('Màn hình → model bạn chọn','Screen → the model you pick'),13,'fill="#fff"')+
  '<g class="ff-pill"><rect x="50" y="306" width="460" height="42" rx="21" fill="#0d1c3d"/><g class="ff-bars" transform="translate(70 327)" fill="#ffb36b">'+bars+'</g><text class="ff-say" x="116" y="332.5" font-size="16" font-weight="550" fill="#fff"></text></g></svg>';
 return '<section class="ff-stage"><h2>'+v('Bạn còn đang nói, Freefall đã bấm','Still talking? Freefall is already clicking')+'</h2>'+
  '<div class="ff-asks" role="group" aria-label="'+v('Chọn câu lệnh','Pick a request')+'"><button type="button" data-film aria-pressed="false">'+v('Phim 3D','3D film')+'</button>'+takes(v).map((a,i)=>'<button type="button" data-ask="'+i+'" aria-pressed="false">'+esc(a.name)+'</button>').join('')+'</div>'+
  '<div class="ff-screen">'+screen+'<video class="ff-film" src="anatomy-freefall-film.mp4" muted playsinline preload="auto" aria-hidden="true" hidden></video><div class="ff-confirm" role="group" aria-label="'+v('Freefall hỏi lại','Freefall asks first')+'" hidden><strong>'+v('Gửi thư này cho Lan?','Send this to Lan?')+'</strong><div><button type="button" data-answer="no">'+v('Không gửi','Don’t send')+'</button><button type="button" data-answer="yes">'+v('Gửi','Send')+'</button></div></div></div>'+
  '<div class="ff-live" aria-hidden="true"><div><span>'+v('Màn hình','Screen')+'</span><span>'+v('Giọng nói','Voice')+'</span><span>'+v('Lệnh','Commands')+'</span></div><canvas></canvas></div>'+
  '<p class="ff-cap" role="status"></p>'+
  '<div class="ff-foot"><button type="button" class="ff-play"></button><button type="button" class="ff-esc"><kbd>Esc</kbd><kbd>Esc</kbd> '+v('Dừng hết','Stop everything')+'</button><a href="'+SOURCE+'" target="_blank" rel="noopener noreferrer">'+v('Theo README','From the README')+' ↗</a></div></section>';
}

// One take = one spoken request. Times are seconds from the first word, so speech and actions overlap.
// cmd: [text, seconds, kind]; kind is ok, fast (no model call), ask or no.
function takes(v){
 const typed=(from,key,s,gap)=>Array.from(s,(_,i)=>({t:from+i*gap,[key]:s.slice(0,i+1)}));
 const body=v('Họp lúc 3 giờ nhé!','Meeting at 3, ok?');
 return [
 {name:v('Cuộn trang','Scroll'),win:0,start:[330,150],say:v('Cuộn xuống giúp mình','Scroll down for me'),steps:[
  {t:.75,cmd:['scroll 280 180 0 340',1.7,'fast'],cap:v('Mới nghe “cuộn xuống” là chạy luôn. Lệnh ngắn không cần gọi model.','It runs on “scroll down”. Short requests need no model call.')},
  {t:.95,fx:'scrolled',press:true},{t:3.3}]},
 {name:v('Chỉ chỗ bấm','Show me where'),win:2,start:[180,130],say:v('Muốn gửi thư thì bấm ở đâu?','Where do I click to send this?'),steps:[
  {t:0,body},
  {t:1.2,cmd:['circle 414 257 60',1.6,'ok'],cap:v('Chế độ hướng dẫn: Freefall vẽ thẳng lên màn hình, không bấm thay bạn.','Guide mode: Freefall draws on your screen and never clicks for you.')},
  {t:1.4,at:[352,232],fx:'ink',zoom:[1.2,310,215]},
  {t:3,cmd:['arrow 236 206 339 253',1.8,'ok'],at:[326,216]},
  {t:5.6,zoom:null},{t:6.2}]},
 {name:v('Tìm rồi nhắn','Find and message'),win:1,start:[400,210],say:v('Tìm Lan trong danh bạ, rồi nhắn cô ấy họp lúc 3 giờ','Find Lan in Contacts, then tell her we meet at 3'),steps:[
  {t:.7,cmd:['click 200 103',1.35,'ok'],at:[210,102],fx:'focus',press:true,zoom:[1.25,220,120],cap:v('Bạn chưa nói hết câu, con trỏ đã tới ô tìm kiếm.','You are mid-sentence and the pointer is already at the search box.')},
  {t:2.2,cmd:['type "Lan"',1.2,'ok']},...typed(2.3,'query','Lan',.13),
  {t:2.75,fx:'focus found'},
  {t:3.55,cmd:['click 150 147',1.3,'ok'],at:[190,146],press:true,cap:v('Màn hình thay đổi tới đâu, model thấy tới đó rồi viết lệnh tiếp.','The model sees every change on screen and writes the next command.')},
  {t:4.3,win:2,zoom:null,fx:''},
  {t:5,cmd:['type "'+body+'"',2.1,'ok'],at:[270,152],zoom:[1.18,220,150]},...typed(5.15,'body',body,.075),
  {t:7.4,cmd:['click 414 257',1.25,'ask'],at:[404,250],zoom:null,cap:v('Gửi rồi thì không rút lại được, nên nó dừng và hỏi bạn. Bạn chọn đi.','A sent message can’t be undone, so it stops and asks. Your call.')},
  {t:8.7,wait:true}],
  yes:[{t:.1,cmd:['click 414 257',1.3,'ok'],press:true},{t:.45,fx:'sent',cap:v('Bạn đồng ý, thư được gửi.','You agreed, so the message is sent.')},{t:2}],
  no:[{t:.1,cmd:[v('đã chặn','blocked'),1.1,'no'],cap:v('Thư vẫn nằm đó, chưa gửi cho ai.','The message stays a draft. Nothing was sent.')},{t:1.6}]}];
}

// The live strip: screen frames, voice and commands all scroll past one "now" line.
function drawLive(canvas,now,log){
 const box=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),W=box.width,H=box.height;
 if(!W)return;
 if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
 const c=canvas.getContext('2d'),speed=118,edge=W*.86,row=H/3,x=t=>edge-(now-t)*speed;
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 c.fillStyle='#16244a';for(let i=0;i<3;i++){c.beginPath();c.roundRect(0,i*row+3,W,row-6,8);c.fill()}
 c.save();c.beginPath();c.rect(0,0,edge,H);c.clip();
 for(let k=Math.floor(now/.5);k>=0;k--){ // one frame every half second
  const l=x(k*.5);if(l<-60)break;
  const h=row-16,w=46;
  c.fillStyle='#6f94d6';c.beginPath();c.roundRect(l,8,w,h,4);c.fill();
  c.fillStyle='#fbfaf5';c.beginPath();c.roundRect(l+7,13,w-14,h-10,2);c.fill();
  const act=log.cmds.some(([t])=>t<=k*.5+.25&&t>k*.5-.25);
  if(act){c.fillStyle=SUN;c.beginPath();c.arc(l+w/2,8+h/2,4,0,7);c.fill()}
 }
 c.fillStyle='#ffc79c';
 for(let k=Math.floor(now/.055);k>=0;k--){
  const t=k*.055,l=x(t);if(l<-4)break;
  const loud=log.talk.some(([a,b])=>t>=a&&t<=b),n=Math.abs(Math.sin(k*2.31)*Math.sin(k*.73+1));
  const h=loud?5+n*(row-22):2;
  c.globalAlpha=loud?1:.45;c.fillRect(l,row*1.5-h/2,2.6,h);
 }
 c.globalAlpha=1;c.textBaseline='middle';c.font='600 13px ui-monospace,Menlo,Consolas,monospace';
 for(const [t,d,s,kind] of log.cmds){
  const l=x(t),r=Math.min(x(t+d),edge);if(r<0||r-l<3)continue;
  c.fillStyle={ok:SUN,fast:'#7fe3c4',ask:'#ffd66b',no:'#ff8d8d'}[kind];
  c.beginPath();c.roundRect(l,row*2+7,r-l,row-14,7);c.fill();
  c.save();c.clip();c.fillStyle='#1c1206';c.fillText({ok:'✓ ',fast:'⚡ ',ask:'? ',no:'✕ '}[kind]+s,Math.max(l,0)+9,row*2.5);c.restore();
 }
 c.restore();
 c.fillStyle='#fff';c.fillRect(edge-1,0,2,H);c.beginPath();c.arc(edge,4,4,0,7);c.fill();
}

window.freefallAnatomy=function(root,v,esc){
 const lang=v('vi','en'),old=root.querySelector(':scope>.ff-stage');
 if(old?.dataset.lang===lang)return; // the page re-renders while loading: keep the scene playing
 root.classList.remove('sr-expanded');
 root.innerHTML=markup(v,esc);
 const stage=root.firstElementChild,$=s=>stage.querySelector(s),list=takes(v);
 const canvas=$('canvas'),play=$('.ff-play'),stop=$('.ff-esc'),confirm=$('.ff-confirm'),cap=$('.ff-cap'),film=$('.ff-film');
 stage.dataset.lang=lang;
 let ask=0,queue=[],mode='idle',tour=true,lastEsc=0,clock=0,last=0,raf=0,log={cmds:[],talk:[]}; // mode: idle, film, film-pause, run, pause, wait, end

 function setMode(next){
  mode=next;
  play.textContent=['run','film'].includes(next)?v('Ⅱ Tạm dừng','Ⅱ Pause'):['pause','film-pause'].includes(next)?v('▶ Tiếp tục','▶ Resume'):next==='idle'?v('▶ Chạy thử','▶ Play'):v('↻ Xem lại','↻ Replay');
  stop.disabled=!['film','film-pause','run','pause','wait'].includes(next);
  $('[data-film]').setAttribute('aria-pressed',String(next.startsWith('film')));
  stage.toggleAttribute('data-paused',next==='pause');
  confirm.hidden=next!=='wait';
  cancelAnimationFrame(raf);
  if(next==='run'){last=0;raf=requestAnimationFrame(frame)}
 }
 function show(s){
  if('win' in s)stage.dataset.win=s.win;
  if('fx' in s)stage.dataset.fx=s.fx;
  if('say' in s)$('.ff-say').textContent=s.say;
  if('query' in s){const q=$('.ff-query');q.textContent=s.query||v('Tìm tên','Search');q.classList.toggle('on',!!s.query)}
  if('body' in s)$('.ff-body').textContent=s.body;
  if('talk' in s)stage.toggleAttribute('data-talk',s.talk);
  if('rest' in s)stage.toggleAttribute('data-rest',s.rest);
  else if(s.at||s.press)stage.removeAttribute('data-rest');
  if('zoom' in s){const z=s.zoom,cam=$('.ff-cam');cam.style.transform=z?'translate('+(280-z[1]*z[0])*.6+'px,'+(170-z[2]*z[0])*.6+'px) scale('+(1+(z[0]-1)*.6)+')':''}
  if(s.cap)cap.textContent=s.cap;
  if(s.at)stage.querySelectorAll('.ff-cursor').forEach(g=>{g.style.transform='translate('+s.at[0]+'px,'+s.at[1]+'px)'});
  if(s.cmd)log.cmds.push([clock,s.cmd[1],s.cmd[0],s.cmd[2]]);
  if(s.press&&!still())$('.ff-ring').animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.3},{opacity:0,transform:'scale(1.9)'}],{duration:520,delay:s.at?330:0});
 }
 function frame(ts){
  if(!stage.isConnected||mode!=='run')return;
  raf=requestAnimationFrame(frame);
  if(!stage.offsetParent){last=0;return} // another tab is open: hold the scene
  if(last)clock+=Math.min((ts-last)/1000,.1);
  last=ts;
  let moved=false;
  while(queue.length&&queue[0].t<=clock){
   const s=queue.shift();moved=true;show(s);
   if(s.wait){setMode('wait');break}
  }
  if(!still()||moved)drawLive(canvas,clock,log);
  if(mode==='run'&&!queue.length){
   if(tour&&ask<list.length-1)begin(ask+1);
   else{setMode('end');show({rest:true})}
  }
 }
 const later=(steps,from)=>steps.map(s=>({...s,t:s.t+from}));
 function begin(i,intro=false){
  ask=i;
  const take=list[i],words=take.say.split(' '),pace=.24,wake=clock+(intro?2.5:.7),end=wake+words.length*pace+.1;
  stage.querySelectorAll('[data-ask]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  const reset={say:'',query:'',body:'',talk:false,rest:true,zoom:null,cap:v('Bạn nói, Freefall vừa nghe vừa nhìn màn hình.','You talk. Freefall listens and watches the screen.')};
  log.talk.push([wake,end]);
  queue=[
   ...(intro?[{t:clock,...reset,win:'',fx:'dive',at:[138,136]},{t:clock+2,win:take.win,fx:'',at:take.start}]:[{t:clock,...reset,win:take.win,fx:'',at:take.start}]),
   ...words.map((_,n)=>({t:wake+n*pace,say:words.slice(0,n+1).join(' '),...(n?{}:{talk:true})})),
   {t:end,talk:false},...later(take.steps,wake)].sort((a,b)=>a.t-b.t);
  setMode('run');
 }
 // The opening film is a Blender render: the drop falls, opens its parachute and lands on Send.
 function playFilm(){
  tour=true;queue=[];clock=0;log={cmds:[],talk:[]};
  stage.querySelectorAll('[data-ask]').forEach(b=>b.setAttribute('aria-pressed','false'));
  show({win:'',fx:'',say:'',query:'',body:'',talk:false,rest:true,zoom:null});
  film.getAnimations().forEach(a=>a.cancel());
  film.hidden=false;film.currentTime=0;
  setMode('film');filmCap();drawLive(canvas,0,log);
  rollFilm();
 }
 function rollFilm(){film.play().catch(()=>{if(mode==='film')restart(0,true)})} // no film, no problem: go straight to the scene
 function filmCap(){
  const s=film.currentTime<4?v('Bạn nói một câu, Freefall lao xuống màn hình.','You say one sentence and Freefall dives to your screen.'):v('Nó đáp đúng nút cần bấm, việc xong.','It lands on the right button. Done.');
  if(cap.textContent!==s)cap.textContent=s;
 }
 function leaveFilm(){
  if(film.hidden)return;
  film.pause();
  if(still()){film.hidden=true;return}
  film.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'}).onfinish=()=>{film.hidden=true};
 }
 film.ontimeupdate=()=>{if(mode==='film')filmCap()};
 film.onended=()=>{if(mode==='film')restart(0)};
 film.onerror=()=>{if(mode==='film')restart(0,true)};
 function restart(i,intro){
  leaveFilm();
  clock=0;log={cmds:[],talk:[]};begin(i,intro);
 }
 stage.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if('film' in b.dataset)playFilm();
  else if(b.dataset.ask){tour=false;restart(Number(b.dataset.ask))}
  else if(b.dataset.answer){queue=later(list[ask][b.dataset.answer],clock);setMode('run');play.focus({preventScroll:true})}
  else if(b===stop)halt();
  else if(b===play){
   if(mode==='run')setMode('pause');
   else if(mode==='pause')setMode('run');
   else if(mode==='film'){film.pause();setMode('film-pause')}
   else if(mode==='film-pause'){setMode('film');rollFilm()}
   else if(tour&&!still())playFilm();
   else if(mode==='idle'||tour){tour=true;restart(0,true)}
   else restart(ask);
  }
 });
 stage.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||stop.disabled)return;
  e.stopPropagation(); // Anatomy also uses Esc to close its panels
  if(e.timeStamp-lastEsc<1000)halt();
  lastEsc=e.timeStamp;
 });
 function halt(){
  const hadFocus=stage.contains(document.activeElement);
  queue=[];leaveFilm();
  log.talk.forEach(p=>{p[1]=Math.min(p[1],clock)});
  log.cmds.forEach(c=>{c[1]=Math.min(c[1],clock-c[0])});
  setMode('end');
  show({talk:false,rest:true,zoom:null,cap:v('Bấm Esc hai lần là mọi việc dừng ngay.','Press Esc twice and everything stops at once.')});
  if(hadFocus)play.focus({preventScroll:true});
 }
 if(still()){
  show({win:0,fx:'',query:'',at:list[0].start,rest:true,cap:v('Bấm Chạy thử để xem Freefall làm gì.','Press Play to see what Freefall does.')});
  setMode('idle');requestAnimationFrame(()=>drawLive(canvas,0,log));
 }else if(old)restart(0); // language switched: no need to see the film again
 else playFilm();
};
})();
