// StackBook's own scene, shown when Anatomy opens without a chosen skill: a short film in four shots.
// Every picture is worked out from the clock, so a shot can be paused, skipped or played again.
// The same few thousand lights are the stream, the turning disc, the edges of the shelves and the last ring.
(()=>{
const {sin,cos,min,max,abs,exp,sqrt,floor,round,PI}=Math;
const ink='#14263f',paper='#fff6df',tints=['#ffc58a','#8fbdfd','#8fe3c2'],rose='#ff9494';
// Six skills on each shelf, 48 units wide. Only the first and the last chart match: those two do the same job.
const bars='M-15 13V1H-7V13ZM-4 13V-13H4V13ZM7 13V-5H15V13Z';
const glyphs=[[
 'M-16-5a8 8 0 1 0 16 0a8 8 0 1 0-16 0ZM-3 13L8-6L19 13Z','M-14-14H14V14H-14ZM-7-7V7H7V-7Z','M-9-14L13 3L3 4L8 14L2 17L-3 7L-9 12Z',
 'M-12-7a6 6 0 1 0 12 0a6 6 0 1 0-12 0ZM2-7a6 6 0 1 0 12 0a6 6 0 1 0-12 0ZM-12 8a6 6 0 1 0 12 0a6 6 0 1 0-12 0ZM2 8a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z',
 'M-4-14H4L15 14H8L6 8H-6L-8 14H-15ZM-4 2H4L0-9Z','M-15-13H15V-5H-15ZM-15-1H-3V13H-15ZM2-1H15V13H2Z'],[
 bars,'M-2-11V2H11A13 13 0 1 1-2-11ZM3-15A13 13 0 0 1 15-3H3Z','M-15 14V8L-5-2L2 4L15-11V-3L2 13L-5 6Z','M-15-13H15V-6H-15ZM-15-2H-4V4H-15ZM0-2H15V4H0ZM-15 8H-4V14H-15ZM0 8H15V14H0Z',
 'M-15-13H15L4 2V14L-4 10V2Z',bars],[
 'M-14-11H14V-6H-14ZM-14-2H14V3H-14ZM-14 7H4V12H-14Z','M-14 10V-1Q-14-11-4-11V-6Q-8-6-8-1H-3V10ZM3 10V-1Q3-11 13-11V-6Q9-6 9-1H14V10Z','M-15 15L-12 4L5-13L13-5L-4 12Z',
 'M-15-11H15L0 2ZM-15-6L0 7L15-6V12H-15Z','M-15-13H15V7H0L-8 15V7H-15Z','M-15-13h7v7h-7ZM-4-12H15V-7H-4ZM-15-3h7v7h-7ZM-4-2H15V3H-4ZM-15 7h7v7h-7ZM-4 8H15V13H-4Z']];
const long=[4.4,5.6,4.1,5.6]; // seconds in each shot: the pile, the sorting, the look-alikes, the handbook
const mix=(a,b,k)=>a+(b-a)*k,span=(t,a,b)=>min(1,max(0,(t-a)/(b-a)));
const ease=k=>k*k*k*(k*(k*6-15)+10),settle=k=>1-(1-k)**4,snap=k=>1+2.3*(k-1)**3+1.3*(k-1)**2;
const rnd=n=>{n=sin(n*127.1+31.7)*43758.5453;return n-floor(n)};
const blend=(a,b,k)=>{const o={};for(const n in b)o[n]=mix(a[n]??b[n],b[n],k);return o};

// A tile, sharp first and then three softer copies for whatever the lens leaves out of focus.
const pad=.3;
const sprite=(tint,d)=>{
 const sheet=n=>{const c=document.createElement('canvas');c.width=c.height=n;return [c,c.getContext('2d')]};
 const [c,g]=sheet(224),body=new Path2D(),shine=g.createLinearGradient(-12,-24,14,24);
 g.translate(112,112);g.scale(224/48/(1+2*pad),224/48/(1+2*pad));body.roundRect(-24,-24,48,48,10);
 shine.addColorStop(0,'#ffffff80');shine.addColorStop(.42,'#ffffff00');shine.addColorStop(1,'#14263f38');
 g.fillStyle=tint;g.fill(body);
 if(d!==null){g.fillStyle=shine;g.fill(body);g.save();g.clip(body);g.strokeStyle='#ffffffa0';g.lineWidth=1.6;g.stroke(body);g.restore()}
 if(d){g.fillStyle=ink;g.fill(new Path2D(d),'evenodd')}
 const halves=[c];
 while(halves.length<5){const from=halves.at(-1),[to,q]=sheet(from.width/2);q.drawImage(from,0,0,to.width,to.width);halves.push(to)}
 return [c,2,3,4].map(n=>{
  let from=n===c?c:halves[n];
  while(n!==c&&from.width<112){const [to,q]=sheet(from.width*2);q.imageSmoothingQuality='high';q.drawImage(from,0,0,to.width,to.width);from=to}
  return from;
 });
};
const spark=color=>{
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=48;const f=g.createRadialGradient(24,24,0,24,24,24);
 for(const [k,v] of [[0,'255,255,255,1'],[.13,'255,255,255,.95'],[.24,color+',.62'],[.5,color+',.15'],[1,color+',0']])f.addColorStop(k,'rgba('+v+')');
 g.fillStyle=f;g.fillRect(0,0,48,48);return c;
};
// Turn a point of an object into a point of the room.
const place=(o,x,y,z=0)=>{
 let c=cos(o.rz),s=sin(o.rz);[x,y]=[x*c-y*s,x*s+y*c];
 c=cos(o.rx);s=sin(o.rx);[y,z]=[y*c-z*s,y*s+z*c];
 c=cos(o.ry);s=sin(o.ry);[x,z]=[x*c+z*s,z*c-x*s];
 return [x+o.x,y+o.y,z+o.z];
};
const rounded=(w,h,r,cx=0,cy=0)=>[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([a,b,q])=>
 Array.from({length:7},(_,i)=>[cx+a*(w/2-r)+cos((q+i/6)*PI/2)*r,cy+b*(h/2-r)+sin((q+i/6)*PI/2)*r]));
// The camera follows its marks in one smooth move, with no stop in between.
const track=(keys,u)=>{
 const n=keys.findIndex(k=>k[0]>u);if(n<0)return keys.at(-1);if(!n)return keys[0];
 const a=keys[n-1],b=keys[n],p=keys[n-2],q=keys[n+1],h=b[0]-a[0],k=(u-a[0])/h,j=k*k,l=j*k;
 return a.map((v,i)=>(2*l-3*j+1)*v+(l-2*j+k)*(p?(b[i]-p[i])/(b[0]-p[0])*h:0)+(3*j-2*l)*b[i]+(l-j)*(q?(q[i]-v)/(q[0]-a[0])*h:0));
};

const film=(stage,s,t)=>{
 const box=stage.querySelector('.sbf'),cv=box.querySelector('canvas'),g=cv.getContext('2d',{alpha:false});
 const key=box.querySelector('.sbf-key'),line=box.querySelector('output'),picks=[...box.querySelectorAll('.sbf-pick')],hold=box.querySelector('.sbf-hold'),marks=[...box.querySelectorAll('.sbf-reel b')];
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,font=getComputedStyle(stage).fontFamily;
 const skills=glyphs.flatMap((row,n)=>row.map((d,j)=>({n,j,i:n*6+j,img:sprite(tints[n],d),twin:n===1&&(j===0||j===5)?(j?1:-1):0})));
 const edge=['#b98654','#5a83bd','#5aa88a'].map(c=>sprite(c,null)),red=sprite(rose,bars),redEdge=sprite('#b85d62',null),white=sprite('#ffffff',null),dark=sprite('#040a14',null),grey=sprite('#6f8093',bars);
 const names=[t('Thiết kế','Design'),t('Dữ liệu','Data'),t('Viết','Writing')];
 const said=[t('Cài nhiều skill quá thì khó nhớ cái nào nằm ở đâu.','Install enough skills and you forget what is where.'),
  t('Mỗi skill về đúng ngăn theo đầu việc.','Every skill lands on the shelf for its job.'),
  t('Hai skill làm cùng một việc sáng lên, bạn chọn giữ cái nào.','Two skills that do the same job light up. You pick which to keep.'),
  t('Còn 17 skill gọn trong một sổ tay.','17 skills left, all in one handbook.')];
 const orders=['/stackbook',t('Tìm skill trùng','Find look-alikes'),'',t('Xem lại','Watch again')];
 const hues=['222,236,255','112,172,255','255,190,122','140,188,255','130,226,188'],sparks=hues.map(spark); // ice, blue, then one for each shelf
 const lights=Array.from({length:4200},(_,i)=>{
  const [a,b,c,d,e,f]=[1,2,3,4,5,6].map(n=>rnd(i*.7548+n*19.19));
  return {a,b,c,d,f,arm:i%3,hue:e<.4?2+i%3:e<.7?1:0,z:c*11.5-7.5,size:d>.985?.017+.02*f:.0042+.0095*f**3,shine:.45+.55*d};
 }).sort((x,y)=>x.hue-y.hue),count=lights.length;
 const sx=new Float32Array(count),sy=new Float32Array(count),sr=new Float32Array(count),sa=new Float32Array(count),ahead=new Uint8Array(count);
 const lens=Object.assign(document.createElement('canvas'),{width:128,height:128}).getContext('2d');
 let W=0,H=0,dpr=1,slow=0,few=1,crowd=count,wide=true,unit=100,m=s.mode||0,T=0,t0=s.seen?-long[m]:0,from=null,view=null,cam={},ox=0,oy=0,raf=0,last=0,on=calm,stopped=false,told=-1,px=0,py=0,lookX=0,lookY=0;

 // ---- the set ----
 const SZ=()=>wide?.74:.6,sides=n=>wide?n-1:0;
 const shelf=(n,time)=>{
  const u=time-t0,up=m>1?1:m<1?0:ease(span(u,2.3+n*.14,3.7+n*.14)),fold=m<3?0:ease(span(u,1.05+n*.1,2.6+n*.1)),shut=m<3?0:snap(span(u,2.55,3.1));
  const level=wide?n-1:1-n,side=sides(n);
  return {x:side*3.06*(1-fold),y:mix(wide?0:1.45-n*1.5,level*mix(.92,.52,shut)-.15,fold)-(1-up)*1.3,z:abs(side)*.62*(1-fold)-(1-up)*1.2,
   rx:-PI/2*fold+(1-up)*.5,ry:-side*(.36+(1-up)*.7)*(1-fold),rz:0,up,fold,level,w:mix(wide?2.72:4.36,2.7,fold),h:mix(wide?2.5:1.34,2.7,fold)};
 };
 const slot=(j,fold)=>{const a=[(j%3-1)*.86,j>2?-.72:.14],b=[(j-2.5)*.7,-.2];return wide?a:[mix(b[0],a[0],fold),mix(b[1],a[1]+.28,fold)]};
 const home=(k,time)=>{const p=shelf(k.n,time),[x,y,z]=place(p,...slot(k.j,p.fold),.07);return {x,y,z,rx:p.rx,ry:p.ry,rz:0,size:1,alpha:p.up,on:1,hot:0,gone:0}};
 const pile=(i,time)=>{
  const a=i*2.4,r=sqrt((i+.6)/18);
  return {x:cos(a)*r*(wide?4.2:1.75)+sin(time*.31+i)*.16,y:sin(a)*r*(wide?1.38:2.1)+.28+sin(time*.47+i*1.7)*.18,z:(rnd(i)-.5)*4.6,
   rx:cos(time*.26+i)*.42,ry:sin(time*.33+i*2)*.62,rz:(rnd(i+40)-.5)*1.1+sin(time*.21+i)*.16,size:1,alpha:1,on:0,hot:0,gone:0};
 };
 // The stream of light that opens the film: from the lens, across the room, into the distance.
 const stream=q=>wide?[mix(-6.4,6.6,q),-1.05+2.3*q-1.05*sin(q*2*PI),mix(3.6,-3,q)]:[1.45*sin(q*2*PI+.5),mix(-3.7,3.6,q),mix(2.6,-2.6,q)];
 const born=q=>.4+2.5*q**.72;
 const swirl=u=>-(u*.55+.34*u*u);
 const disc=(R,arm,u)=>{const a=arm*2*PI/3+R*1.12+swirl(u);return [cos(a)*R*(wide?1.3:.6),0,sin(a)*R*(wide?1:1.1),a]};
 const orbit=(k,u)=>{const [x,,z,a]=disc(.85+k.j*.44,k.n,u);return {x,y:.12+sin(a*2)*.08,z,rx:-.42,ry:-cos(a)*.35,rz:sin(a)*.12,size:1,alpha:1,on:0,hot:0,gone:0}};
 const start=k=>2.35+(k.j*3+k.n)*.075;
 const lifted=(k,time)=>({x:k.twin*(wide?1.12:.82),y:wide?.06:.3,z:wide?2.7:1.7,rx:sin(time*1.1+k.twin)*.05,ry:-k.twin*.24+sin(time*.8)*.07,rz:-k.twin*.04,size:wide?1.35:1.6,alpha:1,on:0,hot:1,gone:0});
 const scan=u=>mix(wide?-5.2:3,wide?5.2:-3,span(u,.25,1.75));
 const passes=k=>{const p=home(k,1e9);return .25+1.5*(wide?(p.x+5.2)/10.4:(3-p.y)/6)};
 // Where one skill is, and how it looks, at any moment of the film.
 const pose=(k,time)=>{
  const u=time-t0,i=k.i;
  if(m===0){ // a skill settles out of the light as the stream goes by
   const p=pile(i,time),q=min(.97,max(.03,wide?(p.x+5.4)/10.8:(p.y+3)/6)),[x,y,z]=stream(q),life=u-born(q)-.1-rnd(i+9)*.25,w=ease(span(life,0,2));
   Object.assign(p,{x:mix(x,p.x,w),y:mix(y,p.y,w),z:mix(z,p.z,w),rz:p.rz+(1-w)*1.5,ry:p.ry+(1-w)*1.1,size:mix(.15,1,settle(span(life,0,1.2))),alpha:span(life,0,.35),lit:life>0?exp(-life*3):0});return p;
  }
  if(m===1){
   const at=start(k),push=sin(PI*span(u,.04,.9)),w=span(u,at,at+1.05),end=home(k,time);
   let p=pile(i,time);p.x*=1+push*.16;p.y+=push*.2;p.z+=push*.5;
   p=blend(p,orbit(k,u),ease(span(u,.25+rnd(i)*.25,1.95+rnd(i)*.2)));end.alpha=1;
   p=blend(p,end,ease(w));p.z+=sin(PI*w)*.9;p.y+=sin(PI*w)*.35;p.on=w>.85?(w-.85)/.15:0;return p;
  }
  const p=home(k,time);
  if(m===2){
   if(!k.twin)p.alpha=mix(1,.4,span(u,1.75,2.7));
   else return {...blend(p,lifted(k,time),ease(span(u,1.95+(k.twin>0)*.14,3.15+(k.twin>0)*.14))),hot:span(u,passes(k),passes(k)+.25)};
   return p;
  }
  if(!k.twin)p.alpha=mix(.4,1,span(u,.1,.9));
  else{
   const l=lifted(k,time),stays=k.twin===(s.keep||-1);
   if(!stays)return {...l,gone:span(u,.05,1.1),x:l.x+k.twin*ease(span(u,.1,1.2))*.5,y:l.y-span(u,.1,1.3)**2*.7,rz:l.rz-k.twin*ease(span(u,0,1.2))*.5,alpha:1-ease(span(u,.25,1.05)),hot:1-span(u,0,.3)};
   Object.assign(p,blend(l,p,ease(span(u,.2,1.25))),{hot:1-span(u,.15,.7)});
  }
  if(shelf(k.n,time).level===1)p.alpha*=1-span(u,2.35,2.75);
  return p;
 };

 // ---- the camera ----  [second, distance, turn, tilt, shift right, shift down, plane in focus, blur]
 const shots=()=>{
  const y=wide?-.115:-.1,near=from||[0,7,.4,-.06,0,y,1.5,.8];
  return [
   [[0,7.2,.46,-.1,0,y,1.6,.7],[2.2,8.3,.16,.02,0,y,.6,.55],[4.4,9,0,.05,0,y,.2,.5]],
   [near,[.5,8.5,-.03,.04,0,y,.3,.5],[2.05,9.7,.34,wide?.74:.6,0,wide?-.05:y,0,.22],[4.1,9.35,-.07,.07,0,y,0,.18],[5.6,9.05,0,.035,0,y,0,.16]],
   [near,[.9,8.8,.15,.03,0,y,0,.2],[1.85,8.7,-.11,.03,0,y,0,.25],[3.2,7.7,.02,.01,0,y+.01,2.7,1],[4.1,7.5,0,.01,0,y+.01,2.7,1.05]],
   [near,[1.1,9.1,.05,.1,0,y,0,.3],[2.8,9.4,-.6,.46,wide?-.21:0,wide?-.075:-.17,0,.1],[5.4,wide?8.9:8.6,-.785,.52,wide?-.21:0,wide?-.075:-.17,0,.1]]][m];
 };
 const shoot=([x,y,z])=>{
  let c=cos(cam.turn),q=sin(cam.turn);[x,z]=[x*c+z*q,z*c-x*q];
  c=cos(cam.tilt);q=sin(cam.tilt);[y,z]=[y*c-z*q,y*q+z*c];
  const d=max(.35,cam.far-z),k=unit*8.35/d;return [ox+x*k,oy-y*k,k,d];
 };
 const flat=(a=1)=>{g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=a};
 const outline=pts=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath()};
 const tile=(k,p,fog,soft=0)=>{
  if(p.alpha*fog<.012)return;
  const h=p.size*SZ()/2,c=shoot([p.x,p.y,p.z]),X=shoot(place(p,h,0)),Y=shoot(place(p,0,h)),Z=shoot(place(p,0,0,-.13*p.size));
  const ax=X[0]-c[0],ay=X[1]-c[1],bx=c[0]-Y[0],by=c[1]-Y[1],back=ax*by-ay*bx<0,R=1+2*pad;
  const L=min(3,max(soft,abs(c[3]-cam.focus)*cam.blur-.12)),lo=floor(L),a=p.alpha*fog;
  const put=(set,alpha,dx=0,dy=0,n=lo)=>{g.globalAlpha=alpha;g.setTransform(ax*dpr,ay*dpr,bx*dpr,by*dpr,(c[0]+dx)*dpr,(c[1]+dy)*dpr);g.drawImage(set[n],-R,-R,2*R,2*R)};
  const both=(set,alpha,dx,dy)=>{put(set,alpha,dx,dy);if(L-lo>.04&&lo<3)put(set,alpha*(L-lo),dx,dy,lo+1)};
  if(p.on)put(dark,a*.4*p.on,0,c[2]*.07,2);
  const rim=p.hot>.5?redEdge:edge[k.n];
  const thin=abs(ax*by-ay*bx)<.4*(ax*ax+ay*ay+bx*bx+by*by)/2?6:2; // seen from the side, a tile needs a solid edge
  for(let e=thin;e>0;e--)both(rim,a,(Z[0]-c[0])*e/thin,(Z[1]-c[1])*e/thin);
  both(back?rim:k.img,a);
  if(p.hot)both(back?redEdge:red,a*p.hot);
  if(p.gone)both(grey,a*min(1,p.gone*3));
  if(p.lit>.02){g.globalCompositeOperation='lighter';put(white,a*p.lit*.6,0,0,1);g.globalCompositeOperation='source-over'}
 };
 const type=(p,x,y,text,size,fill,align,alpha)=>{
  const c=shoot(place(p,x,y,.03)),X=shoot(place(p,x+.5,y,.03)),Y=shoot(place(p,x,y-.5,.03)),z=dpr/50;
  g.globalAlpha=alpha;g.setTransform((X[0]-c[0])*z,(X[1]-c[1])*z,(Y[0]-c[0])*z,(Y[1]-c[1])*z,c[0]*dpr,c[1]*dpr);
  g.font='650 '+size*100+'px '+font;g.textAlign=align;g.fillStyle=fill;g.fillText(text,0,0);
 };
 const plate=(n,time,fog)=>{
  const p=shelf(n,time),u=time-t0,a=p.up*fog;if(a<.01)return;
  const pts=rounded(p.w,p.h,.3),face=z=>pts.map(([x,y])=>shoot(place(p,x,y,z)));
  const front=face(0),top=shoot(place(p,0,p.h/2)),low=shoot(place(p,0,-p.h/2)),first=p.level===1&&p.fold;
  flat(a);
  for(let e=8;e>0;e--){outline(face(-e*mix(.012,.032,p.fold)));g.fillStyle=first?'#1c3f9c':e===8&&!p.fold?'#0b1626':'#14283f';g.globalAlpha=a*(p.fold?1:.35);g.fill()}
  outline(front);g.globalAlpha=a;
  const fill=g.createLinearGradient(top[0],top[1],low[0],low[1]);fill.addColorStop(0,'#2c4c70c7');fill.addColorStop(1,'#101f33c7');g.fillStyle=fill;g.fill();
  if(p.fold){
   const solid=g.createLinearGradient(top[0],top[1],low[0],low[1]);solid.addColorStop(0,first?'#86b5ff':'#34557a');solid.addColorStop(1,first?'#2f66e4':'#213c5a');
   g.globalAlpha=a*p.fold;g.fillStyle=solid;g.fill();
  }
  g.globalAlpha=a*mix(.5,.75,p.fold);g.strokeStyle=first?'#cfe2ff':'#8fb9dd';g.lineWidth=1.1;g.stroke();
  // light runs over the shelf when its last skill has landed
  const sweep=m===1?span(u,4.5+n*.16,5.5+n*.16):m===3?span(u,3.05,3.9)*(p.level===1):0;
  if(sweep>0&&sweep<1){
   g.save();outline(front);g.clip();const x0=shoot(place(p,mix(-p.w,p.w,sweep),0)),w=unit*.7,ray=g.createLinearGradient(x0[0]-w,x0[1]-w*.4,x0[0]+w,x0[1]+w*.4);
   ray.addColorStop(0,'#fff0');ray.addColorStop(.5,'#ffffff59');ray.addColorStop(1,'#fff0');g.globalAlpha=a;g.globalCompositeOperation='lighter';g.fillStyle=ray;g.fillRect(0,0,W,H);g.restore();
  }
  const words=a*(1-span(p.fold,0,.35))*(m===2?mix(1,.45,span(u,1.75,2.7)):m===3?mix(.45,1,span(u,.1,.9)):1);
  if(words>.01){
   const have=skills.filter(k=>k.n===n&&(m!==1||u>start(k)+.95)).length-(m===3&&n===1&&u>.6);
   type(p,-p.w/2+.27,p.h/2-(wide?.44:.4),names[n],wide?.3:.27,tints[n],'left',words);
   type(p,p.w/2-.27,p.h/2-(wide?.44:.4),have,wide?.26:.24,paper,'right',words*.62);
  }
  const logo=first?span(u,2.5,3):0;
  if(logo){flat(a);g.fillStyle='#fff';for(const [x,y,w,h,o] of [[2,4,6,6,.6],[4,13,6,6,.82],[14,3,8,18,1]]){
   outline(rounded(w/13,h/13,.09,(x+w/2-12)/13,(12-y-h/2)/13).map(([a,b])=>shoot(place(p,a,b,.012))));g.globalAlpha=a*o*logo;g.fill()}}
 };
 const glow=(x,y,r,color,alpha)=>{ // a round light; colour as "r,g,b"
  if(alpha<.004||r<.5)return;const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,'rgba('+color+','+alpha+')');c.addColorStop(.4,'rgba('+color+','+alpha*.42+')');c.addColorStop(1,'rgba('+color+',0)');
  g.fillStyle=c;g.fillRect(x-r,y-r,2*r,2*r);
 };
 const ring=(r,z,y,color,w,alpha)=>{outline(Array.from({length:56},(_,i)=>shoot([cos(i/28*PI)*r,y,z+sin(i/28*PI)*r])));g.globalAlpha=alpha;g.strokeStyle=color;g.lineWidth=w;g.stroke();g.globalAlpha=1};
 const dot=(x,y,r,hue,alpha)=>{g.globalAlpha=min(1,alpha);g.drawImage(sparks[hue],x-r*3.4,y-r*3.4,r*6.8,r*6.8)};
 const moods=[[30,66,116],[28,84,112],[128,48,72],[36,92,200]],night=[3,5,11],rgb=['255,197,138','143,189,253','143,227,194'];

 // Walk along the edge of a shelf, once around for q from 0 to 1.
 const brim=(p,q)=>{
  const l=q*2*(p.w+p.h),x=p.w/2,y=p.h/2,[a,b]=l<p.w?[l-x,y]:l<p.w+p.h?[x,y-(l-p.w)]:l<2*p.w+p.h?[x-(l-p.w-p.h),-y]:[-x,l-2*p.w-p.h-y],c=abs(a)-x+.3,d=abs(b)-y+.3;
  if(c<0||d<0)return [a,b];const k=.3/sqrt(c*c+d*d);return [(x-.3+c*k)*(a<0?-1:1),(y-.3+d*k)*(b<0?-1:1)]; // round the corners
 };
 // Where every light is right now.
 const light=u=>{
  const ct=cos(cam.turn),st=sin(cam.turn),ci=cos(cam.tilt),si=sin(cam.tilt),drift=T*.016,cf=cos(drift),sf=sin(drift),beam=m===2&&u<2?scan(u):null,shelves=m===1?[0,1,2].map(n=>shelf(n,T)):0,whirl=swirl(u);
  for(let i=0;i<count;i++){
   sa[i]=0;if(i*.618%1>=crowd/count)continue;
   const p=lights[i],a0=wide?(p.b-.5)*19:(p.a-.5)*10,z0=p.z;
   let x=a0*cf+z0*sf,z=z0*cf-a0*sf,y=(wide?(p.a-.5)*10:(p.b-.5)*13)+sin(T*.17+p.f*9)*.08,lum=p.shine*(.68+.32*sin(T*(.6+p.a*1.7)+p.f*40));
   if(m===0){
    const life=u-born(p.b)-p.a*.14;if(life<0)continue;
    const w=ease(span(life,0,1.7+p.c*2.2));
    if(w<1){const [X,Y,Z]=stream(p.b);x=mix(X+(p.a-.5)*.4,x,w);y=mix(Y-p.d**2.4*1.5*min(1,.2+life*.7)+(p.f-.5)*.1,y,w);z=mix(Z+(p.c-.5)*1.3,z,w)}
    lum*=1+3.4*exp(-life*1.5);
   }else if(m===1){
    const edge=p.f<.42,out=edge?ease(span(u,2+p.b*1.1,3.1+p.b*1.1)):0,free=ease(span(u,(edge?4.4:2.5)+p.c,(edge?6.2:5)+p.c)),into=ease(span(u,.1+p.c*.5,1.9+p.c*.4))*(1-free);
    if(into){
     const R=.2+3.3*p.a**.75,a=p.arm*2*PI/3+R*1.12+whirl+((p.d-.5)*2)**3*.95;
     let X=cos(a)*R*(wide?1.3:.6),Y=(p.b-.5)*.42,Z=sin(a)*R*(wide?1:1.1);
     if(out){const s=shelves[p.arm],[ex,ey]=brim(s,p.b),e=place(s,ex,ey,.02);X=mix(X,e[0],out);Y=mix(Y,e[1],out);Z=mix(Z,e[2],out)}
     x=mix(x,X,into);y=mix(y,Y,into);z=mix(z,Z,into);lum*=1+1.1*into+.9*out*into;
    }
   }else if(m===2){
    if(beam!==null)lum*=1+3.4*exp(-((((wide?x:y)-beam)/.5)**2));
    lum*=mix(1,.7,span(u,1.8,2.8));
   }else{
    lum*=mix(.7,1,span(u,.2,1.2));
    const w=p.f<.6?ease(span(u,1.3+p.c,3.7+p.c)):0;
    if(w){const R=(wide?2.35:2.1)+1.25*p.a**1.6,a=p.b*2*PI+T*(.1+.05*p.d),X=cos(a)*R,Z=sin(a)*R,Y=(p.d-.5)*.12;x=mix(x,X*.99-Y*.14,w);y=mix(y,Y+X*.13+Z*.1-.2,w);z=mix(z,Z,w);lum*=1+.8*w}
   }
   const x1=x*ct+z*st,z1=z*ct-x*st,y1=y*ci-z1*si,z2=y*si+z1*ci,d=cam.far-z2;if(d<.6)continue;
   const k=unit*8.35/d,r=k*p.size,soft=abs(1/d-1/cam.focus)*unit*.24;
   sx[i]=ox+x1*k;sy[i]=oy-y1*k;if(sx[i]<-20||sx[i]>W+20||sy[i]<-20||sy[i]>H+20)continue;
   sr[i]=r+soft;sa[i]=lum*(r/(r+soft))**1.3;ahead[i]=z2>0;
  }
 };
 const sparkle=front=>{
  let hue=-1;
  for(let i=0;i<count;i++){
   if(sa[i]<.012||ahead[i]!=front)continue;const p=lights[i],r=sr[i];
   if(r<.62){if(p.hue!==hue){hue=p.hue;g.fillStyle='rgb('+hues[hue]+')'}g.globalAlpha=min(1,sa[i]*r*1.7);g.fillRect(sx[i]-.6,sy[i]-.6,1.2,1.2)}
   else dot(sx[i],sy[i],r,p.hue,sa[i]);
  }
 };
 const flare=(x,y,r,a)=>{ // one bright star, drawn out sideways by the lens
  if(a<.01)return;glow(x,y,r*.55,'176,210,255',.8*a);dot(x,y,r*.09,0,a);
  g.globalAlpha=1;for(const [w,h,o] of [[1,.011,1],[.011,.3,.7]]){g.save();g.translate(x,y);g.scale(w,h);glow(0,0,r*2.4,'205,226,255',a*o);g.restore()}
 };

 // ---- one frame ----
 const draw=()=>{
  const u=T-t0,rest=u-long[m];
  view=track(shots(),u);
  const sway=calm?0:1;
  cam={far:view[1],turn:view[2]+sway*(sin(T*.23)*.05+lookX*.09)+(m===3&&rest>0?sway*sin(rest*.3)*.3:0),tilt:view[3]+sway*(sin(T*.19)*.02+lookY*.05),blur:view[7]};
  cam.focus=cam.far-view[6];ox=W*(.5+view[4]);oy=H*(.5+view[5]);
  flat();g.globalCompositeOperation='source-over';
  const mood=moods[m].map((c,i)=>m?mix(moods[m-1][i],c,span(u,.3,1.8)):c*ease(span(u,.6,4))),tone=k=>'rgb('+night.map((c,i)=>round(mix(c,mood[i],k)))+')',back=g.createRadialGradient(ox,H*.42,0,ox,H*.42,W*(wide?.6:1));
  back.addColorStop(0,tone(.5));back.addColorStop(.42,tone(.18));back.addColorStop(1,tone(0));g.fillStyle=back;g.fillRect(0,0,W,H);
  light(u);
  g.globalCompositeOperation='lighter';sparkle(0);
  const thud=m===3?span(u,2.78,3.75):0;
  if(thud>0&&thud<1)ring(1.5+settle(thud)*4.5,0,-.72,'#a9caff',1.6,(1-thud)**2*.7);
  g.globalAlpha=1;g.globalCompositeOperation='source-over';

  const cast=[];
  for(let n=0;n<3;n++){const p=shelf(n,T);if(p.up)cast.push([shoot([p.x,p.y,p.z])[3],()=>plate(n,T,m===2?mix(1,.62,span(u,1.75,2.7)):m===3?mix(.62,1,span(u,.1,.9)):1)])}
  const beam=m===2?scan(u):null;
  for(const k of skills){
   const p=pose(k,T),d=shoot([p.x,p.y,p.z])[3],own=shelf(k.n,T);
   if(beam!==null&&u<1.9)p.lit=exp(-((((wide?p.x:p.y)-beam)/.42)**2));
   if(m===1){const since=u-start(k)-.98;if(since>0)p.lit=max(0,1-since/.5)*.7}
   const old=calm?p:pose(k,T-.017),a=shoot([p.x,p.y,p.z]),b=shoot([old.x,old.y,old.z]),speed=(a[0]-b[0])**2+(a[1]-b[1])**2;
   cast.push([p.on?mix(d,shoot([own.x,own.y,own.z])[3]-.06-.001*k.j,p.on):d,()=>{
    if(speed>20)for(let e=5;e>0;e--)tile(k,{...pose(k,T-e*.014),lit:0},.15*(1-e/6),1.6);
    tile(k,p,p.on?1:min(1,1.25-(d-cam.far+2.5)*.07));
   }]);
  }
  cast.sort((a,b)=>b[0]-a[0]);
  for(const [,put] of cast)put();

  // ---- light in front ----
  flat();g.globalCompositeOperation='lighter';sparkle(1);g.globalAlpha=1;
  if(m===0&&u<4.2){ // the star that leads the stream
   const q=span(((max(0,u-.4))/2.5)**1.39,0,1.08)*1.08,c=shoot(stream(q));flare(c[0],c[1],unit*(.5+c[2]/unit*.5),min(span(u,.4,.9),1-span(u,2.9,4)));
  }
  if(m===1){
   const wave=span(u,.02,1.3);
   if(wave<1)ring(settle(wave)*7,1.6,-1.6,'#bfe6ff',2,(1-wave)**1.6*.7);
   const core=ease(span(u,.7,1.9))*(1-span(u,2.3,3.6)),c=shoot([0,0,0]);glow(c[0],c[1],unit*1.9,'170,214,255',.42*core);
   for(const k of skills){
    const since=u-start(k)-.96;if(since<0||since>.8)continue;
    const p=home(k,T),b=shoot([p.x,p.y,p.z+.1]),left=1-since/.8;glow(b[0],b[1],b[2]*(.5+since*.7),rgb[k.n],.36*left);
    for(let i=0;i<9;i++){const a=i*.7+k.i,r=since*(1.1+rnd(k.i*9+i))*(1.5-since),q=shoot([p.x+cos(a)*r,p.y+sin(a)*r-since*since*.7,p.z+.25]);dot(q[0],q[1],q[2]*.013*(.4+left),2+k.n,left)}
   }
   g.globalAlpha=1;
  }
  if(beam!==null&&u<1.95){
   const fade=min(span(u,.15,.4),1-span(u,1.65,1.95)),a=shoot(wide?[beam,2.2,.9]:[-2.6,beam,.5]),b=shoot(wide?[beam,-2.2,.9]:[2.6,beam,.5]),w=unit*.62;
   for(const [thin,o] of [[1,.22],[.12,.55],[.022,1]]){g.save();g.translate((a[0]+b[0])/2,(a[1]+b[1])/2);const l=wide?(b[1]-a[1])/2:(b[0]-a[0])/2;g.scale(wide?w*thin/l:1.1,wide?1.1:w*thin/l);glow(0,0,l,'150,226,255',o*fade);g.restore()}
  }
  if(m>1){
   const pair=skills.filter(k=>k.twin).map(k=>{const p=pose(k,T);return [p,shoot([p.x,p.y,p.z])]}),warm=m===2?span(u,2.3,3.2):1-span(u,0,.35);
   for(const [p,c] of pair)glow(c[0],c[1],c[2]*1.25,'255,110,120',.34*warm*p.alpha*(.85+.15*sin(T*2.4)));
   const tie=m===2?settle(span(u,3.05,3.55)):1-span(u,0,.25);
   if(tie){
    const [a,b]=pair.map(x=>x[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,r=unit*(wide?.27:.24)*tie;
    g.globalCompositeOperation='source-over';g.globalAlpha=tie;g.fillStyle=paper;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#a8323f';for(const e of [-1,1])g.fillRect(x-r*.46,y+e*r*.24-r*.09,r*.92,r*.18);
    g.globalAlpha=1;g.globalCompositeOperation='lighter';
   }
   const lost=m===3?span(u,.15,2.1):0,k=skills.find(k=>k.twin&&k.twin!==(s.keep||-1));
   if(lost>0&&lost<1)for(let i=0;i<150;i++){const p=pose(k,T),a=rnd(i)*7,r=(rnd(i+30)*.6)*(1+lost*2.2),q=shoot([p.x+cos(a)*r+lost*k.twin*(.4+rnd(i+90)),p.y+sin(a)*r*.8+lost*(rnd(i+50)*1.5-.3),p.z+(rnd(i+70)-.5)*1.4*lost]);dot(q[0],q[1],q[2]*(.007+.012*rnd(i+11)**3),i%3?0:2,(1-lost)*min(1,lost*7)*(.5+.5*rnd(i+4)))}
   if(m===3&&u>2.7){ // the stack closes: one glint, then it only twinkles
    const p=shelf(wide?2:0,T),c=shoot(place(p,-p.w*.46,p.h*.46,.03)),hit=max(0,u-2.8);
    glow(...shoot([0,.2,0]).slice(0,2),unit*(1.3+hit*2),'110,170,255',.5*exp(-hit*2.6)*span(u,2.7,2.85));
    flare(c[0],c[1],unit*1.15,span(u,2.75,2.9)*(exp(-hit*1.3)*.95+.24*(.7+.3*sin(T*1.7))));
   }
   g.globalAlpha=1;
  }
  g.globalCompositeOperation='source-over';
  if(m===3&&u>2.9){
   const size=wide?min(W*.082,84):W*.135,x0=wide?W*.5:W/2,y0=H*(wide?.445:.66);flat();g.font='700 '+size+'px '+font;g.textAlign='left';
   try{g.letterSpacing=-size*.045+'px'}catch{}
   let x=wide?x0:x0-g.measureText('StackBook').width/2;const shine=x+mix(-.4,1.5,span(u,3.9,5.5))*size*5,ray=g.createLinearGradient(shine-size,0,shine+size,0);
   ray.addColorStop(0,'#ffffff');ray.addColorStop(.5,'#9cc4ff');ray.addColorStop(1,'#ffffff');g.fillStyle=ray;
   [...'StackBook'].forEach((c,i)=>{const k=settle(span(u,2.95+i*.07,4+i*.07));g.globalAlpha=k;g.fillText(c,x,y0+(1-k)*size*.35);x+=g.measureText(c).width});
   try{g.letterSpacing='0px'}catch{}
  }
  flat();g.drawImage(lens.canvas,0,0,W,H);
 };

 // ---- running it ----
 const board=()=>{ // what the page around the picture shows
  const u=T-t0,ready=u>=long[m],tell=u>long[m]*.36;
  if(tell&&told!==m){told=m;line.textContent=said[m]}
  box.classList.toggle('told',tell);
  if(ready!==box.classList.contains('ready')){
   box.classList.toggle('ready',ready);key.textContent=orders[m];
   const ask=ready&&m===2,held=document.activeElement===key;picks.forEach(b=>b.hidden=!ask);key.hidden=ask;
   if(ask){under();if(held)picks[0].focus({preventScroll:true})}
  }
  marks.forEach((b,i)=>b.style.transform='scaleX('+(i<m?1:i>m?0:span(u,0,long[m]))+')');
 };
 const under=()=>skills.filter(k=>k.twin).forEach((k,i)=>{ // the two choices sit still below the floating tiles
  const p=lifted(k,0),c=shoot([p.x,p.y-p.size*SZ()*.5,p.z]);picks[i].style.transform='translate('+round(c[0]-picks[i].offsetWidth/2)+'px,'+round(c[1]+unit*.2)+'px)'});
 const show=()=>{if(W){draw();board()}};
 const tick=now=>{
  raf=0;if(!cv.isConnected)return seen.disconnect();if(!on||stopped||calm)return;
  const gap=(now-last)/1000;T+=min(.08,gap);last=now;
  slow=gap>.034?slow+1:max(0,slow-2);if(slow>14&&(dpr>1||few<2)){slow=0;few*=1.35;fit(max(1,dpr*.75))} // a slow machine gets fewer dots, not fewer frames
  lookX+=(px-lookX)*.05;lookY+=(py-lookY)*.05;show();raf=requestAnimationFrame(tick);
 };
 const wake=()=>{if(calm)show();else if(!raf&&on&&!stopped){last=performance.now();raf=requestAnimationFrame(tick)}};
 const go=n=>{if(view)from=[0,...view.slice(1)];s.seen=1;m=s.mode=n;t0=T;if(calm)t0=T-long[n]-9;box.classList.remove('ready','told');key.hidden=false;picks.forEach(b=>b.hidden=true);if(stopped)pause();wake()};
 const pause=()=>{stopped=!stopped;hold.classList.toggle('off',stopped);hold.setAttribute('aria-label',stopped?t('Phát tiếp','Play'):t('Tạm dừng','Pause'));wake()};
 const seen=new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()},{threshold:.15});
 const fit=fine=>{
  if(!cv.isConnected||!cv.clientWidth)return;W=cv.clientWidth;H=cv.clientHeight;dpr=fine;cv.width=W*dpr;cv.height=H*dpr;
  // darker corners, and a dark foot for the words
  lens.setTransform(128/W,0,0,128/H,0,0);lens.clearRect(0,0,W,H);const v=lens.createRadialGradient(W/2,H*.45,min(W,H)*.42,W/2,H*.5,max(W,H)*.68),foot=lens.createLinearGradient(0,H*.7,0,H);
  v.addColorStop(0,'rgba(2,4,9,0)');v.addColorStop(1,'rgba(2,4,9,.6)');lens.fillStyle=v;lens.fillRect(0,0,W,H);foot.addColorStop(0,'rgba(2,4,9,0)');foot.addColorStop(1,'rgba(2,4,9,.8)');lens.fillStyle=foot;lens.fillRect(0,H*.7,W,H*.3);
  wide=W>H*1.2;unit=wide?min(W/9.9,H/4.75):W/4.75;crowd=(wide?count:count*.6)/few;show();if(m===2)under();
 };
 new ResizeObserver(()=>fit(min(2,devicePixelRatio||1))).observe(cv);
 if(calm){t0=-long[m]-9;hold.hidden=true}
 seen.observe(cv);key.textContent=orders[m];
 stage.onclick=e=>{
  const b=e.target.closest('button');
  if(b===hold)return pause();
  s.touched=true;
  if(T-t0<long[m]&&!calm){t0=T-long[m];if(stopped)pause();return show()} // a tap during a shot goes straight to its end
  if(b===key)go((m+1)%4);
  else if(picks.includes(b)){s.keep=b===picks[0]?-1:1;go(3);key.focus({preventScroll:true})}
 };
 stage.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=cv.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1};
 stage.onpointerleave=()=>px=py=0;
};
window.addAnatomyScene?.('stackbook',/sorted by job, with look-alikes flagged/,({s,t})=>[
 t('Đống skill này dùng để làm gì?','What are all these skills for?'),t('Chạm phím bên dưới để xếp chúng vào từng ngăn.','Tap the key below to sort them onto shelves.'),
 '<div class="sbf"><canvas aria-hidden="true"></canvas><div class="sbf-reel" aria-hidden="true">'+'<i><b></b></i>'.repeat(4)+'</div>'+
 '<button type="button" class="sbf-key" data-act="next"></button>'+['create-viz','dataviz'].map(n=>'<button type="button" class="sbf-pick" hidden>'+t('Giữ ','Keep ')+n+'</button>').join('')+
 '<output></output><button type="button" class="sbf-hold" aria-label="'+t('Tạm dừng','Pause')+'"></button></div>',
 /sorted by job/,null,stage=>film(stage,s,t)]);
document.head.insertAdjacentHTML('beforeend',`<style>
.ai-stage:has(>.sbf){padding:0;background:#03050b}
.sbf{position:relative;aspect-ratio:2/1;overflow:hidden;color:${paper};touch-action:manipulation}
.sbf canvas{position:absolute;inset:0;width:100%;height:100%}
.sbf output{position:absolute;inset:auto 20px 22px;text-align:center;font-weight:560;color:#a9f0d6;text-wrap:balance;text-shadow:0 1px 12px #000c;transition:opacity .45s,translate .45s}
.sbf:not(.told) output{opacity:0;translate:0 10px}
.ai-stage .sbf-key{position:absolute;left:50%;bottom:66px;translate:-50% 0;min-width:230px;padding:11px 30px 12px;border:0;border-radius:13px;background:${paper};color:${ink};font-weight:650;font-size:20px;line-height:1.3;white-space:nowrap;box-shadow:0 6px 0 #c98a4b,0 20px 36px #000a;transition:opacity .3s,translate .3s,box-shadow .12s}
.ai-stage .sbf-key:hover{transform:none;box-shadow:0 7px 0 #c98a4b,0 22px 44px #000c}
.ai-stage .sbf-key:active{translate:-50% 5px;box-shadow:0 1px 0 #c98a4b,0 8px 16px #000a}
.sbf:not(.ready) .sbf-key{opacity:0;translate:-50% 5px;box-shadow:0 1px 0 #c98a4b;transition:opacity .22s .14s,translate .08s,box-shadow .08s}
.ai-stage .sbf-pick{position:absolute;left:0;top:0;padding:8px 16px;border:0;border-radius:99px;background:${paper};color:${ink};font-weight:600;font-size:15px;white-space:nowrap;box-shadow:0 8px 22px #0009;transition:background .2s;animation:sbfIn .4s}
.ai-stage .sbf-pick:hover{background:#fff}
.sbf-reel{position:absolute;left:20px;top:20px;display:flex;gap:5px}
.sbf-reel i{width:26px;height:3px;border-radius:3px;background:#ffffff2e;overflow:hidden}
.sbf-reel b{display:block;height:100%;background:#ffffffc4;transform:scaleX(0);transform-origin:left}
.ai-stage .sbf-hold{position:absolute;right:10px;top:10px;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:none;display:grid;place-items:center;opacity:.7}
.ai-stage .sbf-hold:hover{opacity:1;transform:none;box-shadow:none;background:#ffffff14}
.sbf-hold:before{content:"";width:10px;height:12px;border:solid ${paper};border-width:0 3px}
.sbf-hold.off:before{width:0;height:0;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent ${paper};margin-left:3px}
.sbf [hidden]{display:none!important}
@keyframes sbfIn{from{opacity:0;translate:0 8px}}
@media(max-width:640px){.sbf{aspect-ratio:5/7}.sbf output{inset:auto 16px 18px;font-size:15px}.ai-stage .sbf-key{bottom:74px;font-size:18px;min-width:200px}.ai-stage .sbf-pick{font-size:13px;padding:8px 12px}.sbf-reel{left:16px;top:18px}}
</style>`);
})();
