// StackBook's own scene, shown when Anatomy opens without a chosen skill: a working drawing of a handbook that builds itself.
// Four shots: the drawing comes apart, the skills find their trays, the look-alikes light up, the handbook closes.
// Every picture is worked out from the clock, so a shot can be paused, skipped or played again.
(()=>{
const {sin,cos,min,max,abs,sqrt,floor,round,log2,PI}=Math;
const inks=['#e8601c','#2f7cf6','#17934f'],rose='#e8384f';
// Six skills on each shelf, drawn dot by dot: 12 rows of 12 dots, three hex digits to a row.
// Only the first and the last chart match: those two do the same job.
const bars='0f00f00f00f70f70f70f7ef7ef7ef7ef7ef7';
const glyphs=[
 [/* palette */'0f83fe673673fffcffcfcff87f87fc3fc0f0',/* image */'000fff801b09b1d83f97fbffffffff000000',/* crop */'300300ffcffc30c30c30c30c3ff3ff00c00c',/* layout */'fffffffff000f7ff7ff7ff7ff00f7ff7ff7f',/* type */'ffffffc630600600600600600600601f81f8',/* browser */'000fffabffff801801801801801fff000000'],
 [bars,/* pie */'01c01e39f79ff9ff80ffffff7fe7fe3fc0f0',/* line */'c00c03c07c0ed9cdf8db0c00c00c00ffffff',/* table */'ffffff000eefeef000eefeef000eefeef000',/* funnel */'ffffff7fe3fc1f80f00f00f00f00e00c0000',bars],
 [/* feather */'00e03f0fe1ee3de3bc37c2f81e0300600c00',/* quote */'00079efbefbefbefbe38e38e71ce38c30000',/* pencil */'00c01e03f05f0ee1f43f87f07e0dc0e80f00',/* mail */'000fff7febfddfbef7f6ff9fffffff000000',/* bubble */'0007fefffd9bd9bffffff7fe380300200000',/* doc */'7f07f87fc63e7fe6067fe6067fe61e7fe7fe']];
const long=[4.6,5.4,4.2,5.4]; // seconds in each shot
const mix=(a,b,k)=>a+(b-a)*k,span=(t,a,b)=>min(1,max(0,(t-a)/(b-a)));
const ease=k=>k*k*k*(k*(k*6-15)+10),settle=k=>1-(1-k)**4;
const rnd=n=>{n=sin(n*127.1+31.7)*43758.5453;return n-floor(n)};
const blend=(a,b,k)=>{const o={};for(const n in b)o[n]=mix(a[n]??b[n],b[n],k);return o};

// A pixel-art tile, 18 dots wide, with room around it, in four sizes so a small one stays clean.
const pad=1/18,shade=(hex,to,k)=>'#'+[1,3,5].map(i=>round(mix(parseInt(hex.slice(i,i+2),16),parseInt(to.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('');
const sprite=(tint,d)=>{
 const sheet=n=>{const c=document.createElement('canvas');c.width=c.height=n;return [c,c.getContext('2d')]},[c,g]=sheet(320);
 const box=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(16+x*16,16+y*16,w*16,h*16)},line=shade(tint,'#070b16',.82),low=shade(tint,'#0b1230',.42),side=shade(tint,'#0b1230',.2);
 box(1,0,16,18,line);box(0,1,18,16,line);box(1,1,16,16,d?tint:low); // the outline misses one dot at each corner
 if(d){
  box(1,14,16,3,low);box(1,13,16,1,side);box(1,1,16,1,shade(tint,'#ffffff',.55));box(1,2,1,11,shade(tint,'#ffffff',.25));box(16,2,1,11,side);
  const on=(x,y)=>x>=0&&y>=0&&x<12&&y<12&&parseInt(d.slice(y*3,y*3+3),16)>>(11-x)&1;
  for(let y=0;y<12;y++)for(let x=0;x<12;x++)if(on(x,y)){if(!on(x,y+1))box(3+x,3+y,1,1,low);box(3+x,2+y,1,1,on(x,y+1)?'#ffffff':shade(tint,'#ffffff',.7))}
 }
 for(const x of [1,16])for(const y of [1,16])box(x,y,1,1,line);
 const sizes=[c];while(sizes.length<4){const [to,q]=sheet(sizes.at(-1).width/2);q.imageSmoothingQuality='high';q.drawImage(sizes.at(-1),0,0,to.width,to.width);sizes.push(to)}
 return sizes;
};
// Turn a point of an object into a point of the room.
const place=(o,x,y,z=0)=>{
 x*=o.size;y*=o.size;z*=o.size;
 let c=cos(o.rz),s=sin(o.rz);[x,y]=[x*c-y*s,x*s+y*c];
 c=cos(o.rx);s=sin(o.rx);[y,z]=[y*c-z*s,y*s+z*c];
 c=cos(o.ry);s=sin(o.ry);[x,z]=[x*c+z*s,z*c-x*s];
 return [x+o.x,y+o.y,z+o.z];
};
// The camera follows its marks in one smooth move, with no stop in between.
const track=(keys,u)=>{
 const n=keys.findIndex(k=>k[0]>u);if(n<0)return keys.at(-1);if(!n)return keys[0];
 const a=keys[n-1],b=keys[n],p=keys[n-2],q=keys[n+1],h=b[0]-a[0],k=(u-a[0])/h,j=k*k,l=j*k;
 return a.map((v,i)=>(2*l-3*j+1)*v+(l-2*j+k)*(p?(b[i]-p[i])/(b[0]-p[0])*h:0)+(3*j-2*l)*b[i]+(l-j)*(q?(q[i]-v)/(q[0]-a[0])*h:0));
};

// ---- the parts, as lines ----  a line is [weight, points]; weight 2 is an edge, 1 a feature, 0 a fine detail
const PW=2.72,PH=2.1,seats=[0,1,2,3,4,5].map(j=>[(j%3-1)*.86,j>2?-.45:.45]);
const rounded=(w,h,r,cx=0,cy=0)=>[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([a,b,q])=>
 Array.from({length:6},(_,i)=>[cx+a*(w/2-r)+cos((q+i/5)*PI/2)*r,cy+b*(h/2-r)+sin((q+i/5)*PI/2)*r]));
const shut=pts=>[...pts,pts[0]],circle=(x,y,r,n=16)=>Array.from({length:n+1},(_,i)=>[x+cos(i/n*2*PI)*r,y+sin(i/n*2*PI)*r]);
const rows=(n,f)=>Array.from({length:n},(_,i)=>f(i)),bolt=(x,y)=>[[1,circle(x,y,.055,12)],[0,circle(x,y,.028,8)]];
const corners=(x,y,w,h,l)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([a,b])=>[1,[[x+a*(w-l),y+b*h],[x+a*w,y+b*h],[x+a*w,y+b*(h-l)]]]);
const logo=[[2,4,6,6],[4,13,6,6],[14,3,8,18]].map(([x,y,w,h])=>rounded(w/44,h/44,.03,-1.655+(x+w/2-12)/44,.74+(12-y-h/2)/44));
const book=rounded(3.3,2.34,.2,-.25),outer=[2,shut(book)],tabs=[-.82,0,.82];
const tray=n=>{ // a plate with six seats and an index tab
 const p=rounded(PW,PH,.16),x=tabs[n],y=PH/2;
 return {top:PH/2+.42,body:[...p.slice(0,6),[x+.4,y],[x+.36,y+.42],[x-.36,y+.42],[x-.4,y],...p.slice(6)],tab:[[x+.4,y],[x+.36,y+.42],[x-.36,y+.42],[x-.4,y]],
  lines:[[0,shut(rounded(PW-.14,PH-.14,.1))],...seats.flatMap(([a,b])=>[[0,shut(rounded(.78,.78,.05,a,b))],...corners(a,b,.41,.41,.13),[0,[[a-.09,b],[a+.09,b]]],[0,[[a,b-.09],[a,b+.09]]]]),
   ...rows(33,i=>[0,[[-1.12+i*.07,-1.05],[-1.12+i*.07,i%4?-1.01:-.985]]])]};
};
const parts=[
 {top:1.17,body:book, // the back: rings, and the index that every tray plugs into
  lines:[[0,shut(rounded(3.14,2.18,.14,-.25))],[1,shut(rounded(.96,.6,.05))],[0,shut(rounded(.84,.48,.03))],
   ...rows(9,i=>[1,[[-.4+i*.1,.3],[-.4+i*.1,.36]]]),...rows(9,i=>[1,[[-.4+i*.1,-.3],[-.4+i*.1,-.36]]]),
   ...seats.flatMap(([a,b],j)=>[[1,circle(a,b*1.6,.06,12)],...[0,1,2].map(e=>{const x=(j%3-1)*.26+(e-1)*.06,q=b>0?1:-1;return [0,[[x,q*.36],[x,q*(.44+e*.04)],[a+(e-1)*.05-(a?a/abs(a)*.14:0),q*(.5+e*.04)],[a+(e-1)*.05,q*.66]]]})]),
   ...[-.72,0,.72].flatMap(y=>[[1,circle(-1.66,y,.13)],[0,circle(-1.66,y,.07,10)],[1,rows(13,i=>[-1.66+cos(i/12*PI)*.17,y,sin(i/12*PI)*.3])]]),
   ...bolt(1.24,.98),...bolt(1.24,-.98),...rows(7,i=>[0,[[.86+i*.07,-1.08],[1+i*.07,-.94]]])]},
 tray(2),tray(1),tray(0),
 {top:PH/2,glass:1,body:rounded(PW,PH,.16), // the glass that looks for look-alikes
  lines:[[1,shut(rounded(PW-.2,PH-.2,.08))],...corners(0,0,1.12,.82,.24),[1,circle(0,0,.17)],[0,circle(0,0,.3,20)],...[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[0,[[a*.1,b*.1],[a*.44,b*.44]]]),
   ...rows(3,i=>[0,[[.34+i*.14,.95],[-.5+i*.14-.1*i,-.95]]]),...rows(25,i=>[0,[[-1.2+i*.1,-.95],[-1.2+i*.1,i%5?-.9:-.85]]]),...rows(19,i=>[0,[[-1.26,-.9+i*.1],[i%5?-1.21:-1.16,-.9+i*.1]]])]},
 {top:1.17,body:book,hole:rounded(2.5,1.9,.1), // the cover: a window, a spine and the mark
  lines:[[2,shut(rounded(2.5,1.9,.1))],[0,shut(rounded(2.6,2,.13))],[1,[[-1.38,1.17],[-1.38,-1.17]]],[0,[[-1.43,1.17],[-1.43,-1.17]]],...logo.map(p=>[1,shut(p)]),
   ...rows(12,i=>[0,[[-1.8,.36-i*.055],[-1.5,.36-i*.055]]]),...[-.5,-.72,-.94].flatMap(y=>[[1,circle(-1.655,y,.07,14)]]),[0,rounded(3.2,2.24,.16,-.25)]]}];
const guides=[ // the lines a draughtsman puts down first
 [0,[[-2.35,0],[1.85,0]]],[0,[[0,1.62],[0,-1.5]]],[0,[[-2.3,1.17],[1.8,1.17]]],[0,[[-2.3,-1.17],[1.8,-1.17]]],[0,[[-1.9,1.7],[-1.9,-1.45]]],[0,[[1.4,1.7],[1.4,-1.45]]],
 [1,[[-1.9,1.6],[1.4,1.6]]],[1,[[-1.96,1.54],[-1.84,1.66]]],[1,[[1.34,1.54],[1.46,1.66]]],[1,[[1.66,1.17],[1.66,-1.17]]],[1,[[1.6,1.11],[1.72,1.23]]],[1,[[1.6,-1.23],[1.72,-1.11]]],
 ...[[1.24,.98],[1.24,-.98],[-1.655,.74]].map(([x,y])=>[0,circle(x,y,.2,20)])];
for(const line of [outer,...parts.flatMap(p=>p.lines),...guides]){ // how far along each point is, for drawing a line bit by bit
 let far=0;const at=line[1].map((p,i,all)=>i?far+=sqrt((p[0]-all[i-1][0])**2+(p[1]-all[i-1][1])**2):0);line[2]=at.map(d=>d/(far||1));line[3]=rnd(line[1][0][0]*7+line[1][0][1]*3)}

const film=(stage,s,t)=>{
 const box=stage.querySelector('.sbf'),cv=box.querySelector('canvas'),g=cv.getContext('2d');
 const key=box.querySelector('.sbf-key'),line=box.querySelector('output'),picks=[...box.querySelectorAll('.sbf-pick')],hold=box.querySelector('.sbf-hold'),marks=[...box.querySelectorAll('.sbf-reel b')];
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,font=getComputedStyle(stage).fontFamily;
 const skills=glyphs.flatMap((row,n)=>row.map((d,j)=>({n,j,i:n*6+j,img:sprite(inks[n],d),twin:n===1&&(j===0||j===5)?(j?1:-1):0})));
 const edge=[...inks,rose].map(c=>sprite(c,'')),red=sprite(rose,bars);
 const names=[t('Thiết kế','Design'),t('Dữ liệu','Data'),t('Viết','Writing')];
 const said=[t('Cài nhiều skill quá thì khó nhớ cái nào nằm ở đâu.','Install enough skills and you forget what is where.'),
  t('Mỗi skill về đúng ngăn theo đầu việc.','Every skill lands on the shelf for its job.'),
  t('Hai skill làm cùng một việc sáng lên, bạn chọn giữ cái nào.','Two skills that do the same job light up. You pick which to keep.'),
  t('Còn 17 skill gọn trong một sổ tay.','17 skills left, all in one handbook.')];
 const orders=['/stackbook',t('Tìm skill trùng','Find look-alikes'),'',t('Xem lại','Watch again')];
 const FAR=15,SZ=.74,STEP=.17;
 let W=0,H=0,dpr=1,slow=0,wide=true,unit=100,m=s.mode||0,T=0,t0=s.seen?-long[m]:0,from=null,view=null,cam={turn:0,tilt:0,zoom:1},ox=0,oy=0,raf=0,last=0,on=calm,stopped=false,told=-1,px=0,py=0,lookX=0,lookY=0,passAt=[];

 // ---- where things are ----
 const still={rx:0,ry:0,rz:0,size:1,alpha:1};
 const shutAt=()=>({...still,x:wide?.27:.25,y:-.2,z:0,size:wide?1.1:1.08,gap:STEP});
 const apart=()=>wide?{...still,x:2.1,y:-.1,z:0,rx:.1,ry:.95,size:.88,gap:.95}:{...still,x:.06,y:1.02,z:0,rx:.1,ry:.95,size:.7,gap:.95};
 const shutEnd=u=>({...still,x:wide?-2:.15,y:wide?-.1:.8,z:0,rx:.1,ry:.6+(calm?0:sin(max(0,u-long[3])*.35)*.14),size:wide?1.12:1.04,gap:mix(.72,STEP,ease(span(u,2.1,3.5)))});
 const inStack=(b,i)=>{const [x,y,z]=place(b,0,0,(i-2.5)*b.gap);return {x,y,z,rx:b.rx,ry:b.ry,rz:0,size:b.size,alpha:1}};
 const shelf=n=>wide?{...still,x:(n-1)*3.02,y:-.08,z:abs(n-1)*.35,ry:-(n-1)*.17}:{...still,...[{x:-1.07,y:1.13},{x:1.07,y:1.13},{x:0,y:-1.07}][n],z:0,size:.74};
 const scan=u=>mix(wide?-6.6:4.6,wide?6.6:-3.6,ease(span(u,-.3,2.5)*.94+.03));
 // One part of the handbook: 0 is the back, 1 to 3 the trays, 4 the glass, 5 the cover.
 const partAt=(i,time)=>{
  const u=time-t0,n=3-i,holds=n>=0&&n<3;
  if(m===0){const k=ease(span(u,1.1,4.2)),b=blend(shutAt(),apart(),k);b.gap=mix(STEP,apart().gap,ease(span(u,1.7,4.4)));return {...inStack(b,i),cut:span(u,.95+i*.13,2.2+i*.15)}}
  if(m===1){
   const p=inStack(apart(),i);if(holds)return blend(p,shelf(n),ease(span(u,.05+n*.13,1.75+n*.13)));
   const k=ease(span(u,0,1.7));return {...p,x:p.x+(wide?6:4.5)*k,z:p.z-k*2,alpha:1-span(u,.75,1.35)};
  }
  if(m===2){
   if(holds)return {...shelf(n),alpha:mix(1,.5,ease(span(u,1.9,2.9)))};
   if(i!==4)return {...still,x:0,y:0,z:0,alpha:0};
   const at=scan(u);return {...still,x:wide?at:0,y:wide?-.08:at,z:.7,size:wide?1.1:1.55,ry:wide?.1:0,rx:wide?0:-.06,alpha:u<2.6?1:0};
  }
  const end=inStack(shutEnd(u),i);
  if(holds)return {...blend(shelf(n),end,ease(span(u,.75+n*.12,2.55+n*.12))),alpha:mix(.5,1,span(u,.2,1))};
  const k=ease(span(u,1+(i>3?(i-4)*.2:0),2.9+(i>3?(i-4)*.2:0)));return {...end,x:end.x+(i?7:-6)*(1-k),z:end.z+(i?1.5:-1)*(1-k),alpha:span(k,.02,.3)};
 };
 const seat=(k,time)=>{const p=partAt(3-k.n,time),[x,y,z]=place(p,...seats[k.j],.09);return {x,y,z,rx:p.rx,ry:p.ry,rz:0,size:p.size,alpha:1,on:1,hot:0}};
 const pile=(i,time)=>{
  const a=i*2.4+.5,r=sqrt((i+.7)/18);
  return {x:(wide?-2.6:0)+cos(a)*r*(wide?1.62:1.8)+sin(time*.5+i)*.035,y:(wide?-.05:-.98)+sin(a)*r*(wide?1.5:.9)+sin(time*.6+i*1.7)*.04,z:.8+rnd(i)*1.2,
   rx:(rnd(i+9)-.5)*.7,ry:(rnd(i+20)-.5)*.9+sin(time*.4+i)*.05,rz:(rnd(i+40)-.5)*.9,size:wide?.74:.68,alpha:1,on:0,hot:0};
 };
 const start=k=>.85+(k.j*3+k.n)*.1,leaves=k=>2.15+rnd(k.i)*.75;
 const lifted=(k,time)=>({x:k.twin*(wide?1.15:.86),y:wide?.05:.42,z:2.4,rx:sin(time*.9+k.twin)*.03,ry:-k.twin*.2+sin(time*.7)*.05,rz:0,size:wide?1.75:1.55,alpha:1,on:0,hot:1});
 const passes=k=>{const p=seat(k,1e9),at=wide?p.x:p.y;for(let u=0;u<2.6;u+=.02)if(wide?scan(u)>at:scan(u)<at)return u;return 2.6};
 const pose=(k,time)=>{ // where one skill is, and how it looks, at any moment
  const u=time-t0;
  if(m===0){const w=span(u,leaves(k),leaves(k)+1.5),a=seat(k,time),p=blend(a,pile(k.i,time),ease(w));p.z+=sin(PI*w)*.8;p.size*=settle(span(w,0,.45));p.rz+=(1-ease(w))*1.2;p.alpha=w?1:0;return p}
  const p=seat(k,time);
  if(m===1){
   const w=span(u,start(k),start(k)+1.25),e=ease(w),q=blend(pile(k.i,time),p,e);q.z+=sin(PI*w)*.7;q.y+=sin(PI*w)*.25;q.on=w<1?0:1;
   q.lit=w<1?0:1-span(u,start(k)+1.25,start(k)+1.7);q.pull=w<1?span(u,.35+k.j*.05,1.1+k.j*.05)*(1-span(w,.7,1)):0;return q;
  }
  if(m===2){
   const by=passAt[k.i];if(!k.twin){p.alpha=mix(1,.42,ease(span(u,1.9,2.9)));p.lit=max(0,1-abs(u-by)/.22)*.5;return p}
   const e=ease(span(u,2+(k.twin>0)*.1,3.3+(k.twin>0)*.1));return {...blend(p,lifted(k,time),e),hot:span(u,by,by+.2),on:e?0:1,lit:max(0,1-abs(u-by)/.3),pull:span(e,.1,.6)*.8};
  }
  if(!k.twin){p.alpha=mix(.42,1,span(u,.2,1));return p}
  const l=lifted(k,time);
  if(k.twin!==(s.keep||-1))return {...l,gone:span(u,.05,1.25)};
  const e=ease(span(u,.15,1.5));return {...blend(l,p,e),hot:1-span(u,.15,.8),on:e<1?0:1,pull:.8*(1-span(u,.1,.9))};
 };

 // ---- the camera ----  [second, turn, tilt, zoom]
 const shots=()=>{
  const near=from||[0,0,0,1];
  return [
   [[0,0,0,1.07],[1.4,.02,.02,1.03],[3.2,-.03,.09,.99],[4.6,0,.06,1]],
   [near,[1.2,.05,.09,.97],[3.3,-.03,.05,1],[5.4,0,.02,1]],
   [near,[1.4,-.05,.03,1.01],[3.2,.01,.02,1.05],[4.2,0,.01,1.06]],
   [near,[1.3,.06,.1,.98],[3.2,-.02,.08,1],[5.4,0,.06,1]]][m];
 };
 const lens=([x,y,z])=>{
  let c=cam.ct,q=cam.st;[x,z]=[x*c+z*q,z*c-x*q];c=cam.ci;q=cam.si;return [x,y*c-z*q,y*q+z*c];
 };
 const shoot=v=>{const [x,y,z]=lens(v),d=max(2,FAR-z),k=unit*cam.zoom*FAR/d;return [ox+x*k,oy-y*k,k,d]};
 // A pen that draws straight onto one part, wherever the part is.
 const pen=p=>{
  const o=lens(place(p,0,0,0)),[X,Y,Z]=[[1,0,0],[0,1,0],[0,0,1]].map(a=>lens(place(p,...a)).map((v,i)=>v-o[i])),f=unit*cam.zoom*FAR;
  return (x,y,z=0)=>{const k=f/max(2,FAR-(o[2]+x*X[2]+y*Y[2]+z*Z[2]));return [ox+(o[0]+x*X[0]+y*Y[0]+z*Z[0])*k,oy-(o[1]+x*X[1]+y*Y[1]+z*Z[1])*k]};
 };
 const flat=(a=1)=>{g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=a};
 const path=(at,pts,z=0)=>{for(let i=0;i<pts.length;i++){const q=at(pts[i][0],pts[i][1],z+(pts[i][2]||0));i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.closePath()};
 const looks=[['#8fb4ff',.8,.42],['#b8d1ff',1,.82],['#f1f6ff',1.5,1]];
 // Draw lines, all of them or only as far as the pencil has come.
 const trace=(at,lines,alpha,ink=1)=>{
  for(let w=0;w<3;w++){
   g.beginPath();
   for(const [weight,pts,far,wait] of lines){
    if(weight!==w)continue;const k=ink<1?ease(span(ink,wait*.45,wait*.45+.55)):1;if(!k)continue;
    let a=at(...pts[0]);g.moveTo(a[0],a[1]);
    for(let i=1;i<pts.length;i++){
     const b=at(...pts[i]);if(far[i]>k){const e=(k-far[i-1])/(far[i]-far[i-1]);if(e>0)g.lineTo(mix(a[0],b[0],e),mix(a[1],b[1],e));break}
     g.lineTo(b[0],b[1]);a=b;
    }
   }
   g.strokeStyle=looks[w][0];g.lineWidth=looks[w][1];g.globalAlpha=alpha*looks[w][2];g.stroke();
  }
 };
 const type=(p,x,y,text,size,fill,align,alpha)=>{
  if(alpha<.01)return;const at=pen(p),c=at(x,y,.01),X=at(x+.5,y,.01),Y=at(x,y-.5,.01),z=dpr/50;
  g.globalAlpha=alpha;g.setTransform((X[0]-c[0])*z,(X[1]-c[1])*z,(Y[0]-c[0])*z,(Y[1]-c[1])*z,c[0]*dpr,c[1]*dpr);
  g.font='650 '+size*100+'px '+font;g.textAlign=align;g.textBaseline='middle';g.fillStyle=fill;g.fillText(text,0,0);flat();
 };
 // A slanted band of light across a part, with its bright edge at height y.
 const band=(at,part,y,alpha)=>{
  const a=at(-.25,y),b=at(-.25,y+.75),l=g.createLinearGradient(a[0],a[1],b[0],b[1]);
  l.addColorStop(0,'rgba(190,222,255,.95)');l.addColorStop(.12,'rgba(120,176,255,.62)');l.addColorStop(1,'rgba(90,150,255,0)');
  g.save();g.beginPath();path(at,part.body);if(part.hole)path(at,part.hole);g.clip('evenodd');
  const q=[[-2.6,y+.19],[2,y-.17],[2,y+.6],[-2.6,y+.96]];g.beginPath();path(at,q);g.globalAlpha=alpha;g.fillStyle=l;g.fill();g.restore();
 };
 const solid=(i,p)=>{
  const part=parts[i],at=pen(p),n=3-i,holds=n>=0&&n<3,u=T-t0,a=p.alpha;
  const face=z=>{g.beginPath();path(at,part.body,z);if(part.hole)path(at,part.hole,z)};
  const body=()=>{
   const thick=part.glass?.07:.13;
   g.globalAlpha=a*(part.glass?.04:1);g.fillStyle='#0a1d55';for(let e=3;e>0;e--){face(-thick*e/3);g.fill('evenodd');if(e===3){g.strokeStyle='#b8d1ff';g.lineWidth=1;g.globalAlpha=a*.75;g.stroke();g.globalAlpha=a*(part.glass?.04:1)}}
   const hi=at(-1.3,1.05),lo=at(1.1,-1.1),fill=g.createLinearGradient(hi[0],hi[1],lo[0],lo[1]);
   if(part.glass){fill.addColorStop(0,'rgba(180,214,255,.2)');fill.addColorStop(.5,'rgba(150,196,255,.02)');fill.addColorStop(1,'rgba(180,214,255,.12)')}
   else{fill.addColorStop(0,'#2450b4');fill.addColorStop(1,'#0e2a78')}
   face(0);g.globalAlpha=a;g.fillStyle=fill;g.fill('evenodd');
   if(holds){g.beginPath();path(at,part.tab);g.fillStyle=inks[n];g.fill()}
   trace(at,part.lines,a);
   face(0);g.strokeStyle=looks[2][0];g.lineWidth=looks[2][1];g.globalAlpha=a;g.stroke();
   if(holds)type(p,tabs[n],PH/2+.265,names[n],.165,'#fff','center',a);
   if(!i)type(p,0,.01,'stackbook.json',.115,'#dfeaff','center',a*.9);
   if(i===5){const k=m===3?span(u,3.3,3.8):0;if(k){g.fillStyle='#fff';logo.forEach((q,j)=>{g.beginPath();path(at,q,.01);g.globalAlpha=a*k*[.62,.82,1][j];g.fill()})}}
  };
  flat();
  if(p.cut<1){
   if(p.cut>0){
    const y=mix(part.top+.2,-1.55,ease(p.cut)*.6+p.cut*.4);
    g.save();g.beginPath();path(at,[[-2.6,y+.19],[2,y-.17],[2,3],[-2.6,3]]);g.clip();body();g.restore();flat();band(at,part,y,1);
   }
  }else body();
  const gleam=m===1&&holds?span(u,3.6+n*.17,4.8+n*.17):m===3&&i===5?span(u,3.5,4.7):0;
  if(gleam>0&&gleam<1)band(at,part,mix(1.5,-1.9,ease(gleam)*.5+gleam*.5),.6*sin(PI*gleam));
 };
 const dots=(a,b,from,to,alpha)=>{ // a dotted line that says: this belongs there
  const x=b[0]-a[0],y=b[1]-a[1];if(alpha<.01||x*x+y*y<900)return;flat(alpha);g.setLineDash([1.2,6]);g.lineCap='round';g.lineWidth=1.8;g.strokeStyle='#dbe8ff';
  g.beginPath();g.moveTo(a[0]+x*from,a[1]+y*from);g.lineTo(a[0]+x*to,a[1]+y*to);g.stroke();g.setLineDash([]);g.lineCap='butt';
 };
 const tile=(k,p)=>{
  if(p.alpha<.012||p.size<.02)return;
  const h=p.size*SZ/2,c=shoot([p.x,p.y,p.z]),q={...p,size:1},X=shoot(place(q,h,0)),Y=shoot(place(q,0,h)),Z=shoot(place(q,0,0,-.12*p.size));
  const ax=X[0]-c[0],ay=X[1]-c[1],bx=c[0]-Y[0],by=c[1]-Y[1],turned=ax*by-ay*bx<0,R=1+2*pad,big=sqrt(max(ax*ax+ay*ay,bx*bx+by*by))*2*R*dpr,set=min(3,max(0,floor(log2(320/big)+.15)));
  const put=(img,alpha,dx=0,dy=0)=>{g.globalAlpha=alpha;g.setTransform(ax*dpr,ay*dpr,bx*dpr,by*dpr,(c[0]+dx)*dpr,(c[1]+dy)*dpr);g.drawImage(img[set],-R,-R,2*R,2*R)};
  const rim=edge[p.hot>.5?3:k.n],face=turned?rim:k.img,a=p.alpha;
  if(p.gone){ // the one you drop falls apart into its dots
   if(p.gone===1)return;const img=red[set],w=img.width/6;g.setTransform(ax*dpr,ay*dpr,bx*dpr,by*dpr,c[0]*dpr,c[1]*dpr);
   for(let i=0;i<36;i++){const x=i%6,y=floor(i/6),q=span(p.gone,rnd(i)*.25+(5-y)*.03,1),d=2*R/6;if(q===1)continue;g.globalAlpha=1-q**3;g.drawImage(img,x*w,y*w,w,w,-R+x*d+(x-2.5)*q*.5+(rnd(i+50)-.5)*q*.8,-R+y*d+q*q*3.4-q*(.5+rnd(i+80)*.9),d*(1-q*.35),d*(1-q*.35))}
   return;
  }
  for(let e=3;e>0;e--)put(rim,a,(Z[0]-c[0])*e/3,(Z[1]-c[1])*e/3);
  if(p.hot<1||turned)put(face,a);if(p.hot&&!turned)put(red,a*p.hot);
  if(p.lit>.02){g.globalCompositeOperation='lighter';put(turned?rim:p.hot>.5?red:k.img,a*p.lit*.7);g.globalCompositeOperation='source-over'}
 };
 const glow=(x,y,r,color,alpha)=>{
  if(alpha<.004)return;const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,'rgba('+color+','+alpha+')');c.addColorStop(1,'rgba('+color+',0)');flat();g.fillStyle=c;g.fillRect(x-r,y-r,2*r,2*r);
 };

 // ---- one frame ----
 const draw=()=>{
  const u=T-t0,sway=calm?0:1;view=track(shots(),u);
  cam={turn:view[1]+sway*(sin(T*.37)*.012+lookX*.08),tilt:view[2]+sway*(sin(T*.29)*.008+lookY*.05),zoom:view[3]};
  cam.ct=cos(cam.turn);cam.st=sin(cam.turn);cam.ci=cos(cam.tilt);cam.si=sin(cam.tilt);ox=W/2;oy=H*(wide?.42:.43);
  if(m===2&&!passAt.length)passAt=skills.map(passes);
  flat();g.clearRect(0,0,W,H);g.lineJoin='round';
  if(m===0&&u<4){ // the first pencil lines
   const p=partAt(5,T),at=pen(p),ink=span(u,-.35,1.8),gone=1-span(u,2.3,3.2);
   if(gone){flat();trace(at,guides,gone,ink);type(p,-.25,1.73,'18 skill'+t('','s'),.15,'#dfeaff','center',gone*span(u,.9,1.5));type({...p,rz:p.rz+PI/2},0,-1.79,t('3 ngăn','3 trays'),.15,'#dfeaff','center',gone*span(u,1.1,1.7))}
  }
  const cast=[];
  for(let i=0;i<6;i++){const p=partAt(i,T);if(p.alpha>.01&&!(p.cut===0))cast.push([shoot([p.x,p.y,p.z])[3],()=>solid(i,p)])}
  if(m===0&&u<3.1){const p=partAt(5,T),at=pen(p);cast.push([shoot([p.x,p.y,p.z])[3]-.01,()=>{flat();const l=[outer,...parts[5].lines];trace(at,l,1-span(u,2.2,3),span(u,-.3,1.9))}])}
  const from3=m===0?ease(span(u,3.4,4.5)):m===1?1-span(u,0,.35):m===3?span(u,1.9,2.3)*(1-span(u,2.8,3.3)):0;
  if(from3)for(const [x,y] of [[1.2,1],[1.2,-1],[-1.75,-1]]){const a=place(partAt(0,T),x,y),b=place(partAt(5,T),x,y),p=shoot(a),q=shoot(b);cast.push([99,()=>dots(p,q,0,from3,.75*(m===0?1:from3))])} // what lines up with what
  for(const k of skills){
   const p=pose(k,T),c=shoot([p.x,p.y,p.z]),q=partAt(3-k.n,T),d=p.on?shoot([q.x,q.y,q.z])[3]-.06-.001*k.j:c[3];
   if(p.hot&&!p.on&&!p.gone)cast.push([d+.02,()=>glow(c[0],c[1],c[2]*1.25*p.size/1.6,'255,72,98',.42*p.hot*(m===2?span(u,2,3):1-span(u,0,.5)))]);
   if(p.pull){const e=seat(k,T),b=shoot([e.x,e.y,e.z]);cast.push([d+.03,()=>dots(b,c,0,p.pull,.8*min(1,p.pull*2))])}
   cast.push([d,()=>tile(k,p)]);
  }
  cast.sort((a,b)=>b[0]-a[0]);for(const [,put] of cast)put();
  flat();
  if(m===1||m===2){ // each tray says how many it holds
   for(let n=0;n<3;n++){
    const p=partAt(3-n,T),k=m===1?ease(span(u,3.7+n*.17,4.5+n*.17)):1-span(u,1.8,2.4);if(!k)continue;const at=pen(p),y=-PH/2-.2,w=PW/2*k;
    flat();g.beginPath();for(const e of [-1,1]){let q=at(e*.42,y);if(w>.42){g.moveTo(...q);g.lineTo(...at(e*w,y));g.moveTo(...at(e*w,y-.06));g.lineTo(...at(e*w,y+.06))}}
    g.strokeStyle='#b8d1ff';g.lineWidth=1;g.globalAlpha=.8*k;g.stroke();type(p,0,y,'6 skill'+t('','s'),wide?.17:.2,'#eaf1ff','center',k);
   }
  }
  if(m>1){ // the sign between the two look-alikes
   const k=m===2?settle(span(u,3.2,3.7)):1-span(u,0,.2);
   if(k){const [a,b]=skills.filter(k=>k.twin).map(k=>{const p=lifted(k,T);return shoot([p.x,p.y,p.z])}),r=round(unit*(wide?.2:.17)/3)*3*k,x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;flat(k);g.fillStyle='#f4f8ff';g.fillRect(x-r,y-r*.8,2*r,r*1.6);g.fillRect(x-r*.8,y-r,r*1.6,2*r);g.fillStyle='#c22a40';for(const e of [-1,1])g.fillRect(x-r*.5,y+e*r*.27-r*.12,r,r*.24)}
  }
  if(m===3&&u>2.9){
   const size=wide?min(W*.088,92):W*.135,y0=H*(wide?.45:.655);flat();g.font='700 '+size+'px '+font;g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#fff';
   try{g.letterSpacing=-size*.045+'px'}catch{}
   let x=wide?W*.49:W/2-g.measureText('StackBook').width/2;
   [...'StackBook'].forEach((c,i)=>{const k=settle(span(u,3+i*.06,4.1+i*.06)),w=g.measureText(c).width;if(k){g.save();g.beginPath();g.rect(x-size*.1,y0-size,w+size*.3,size*1.28);g.clip();g.globalAlpha=min(1,k*1.5);g.fillText(c,x,y0+(1-k)*size*1.05);g.restore()}x+=w});
   try{g.letterSpacing='0px'}catch{}
  }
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
  const p=lifted(k,0),c=shoot([p.x,p.y-p.size*SZ*.5,p.z]);picks[i].style.transform='translate('+round(c[0]-picks[i].offsetWidth/2)+'px,'+round(c[1]+unit*.2)+'px)'});
 const show=()=>{if(W){draw();board()}};
 const tick=now=>{
  raf=0;if(!cv.isConnected)return seen.disconnect();if(!on||stopped||calm)return;
  const gap=(now-last)/1000;T+=min(.08,gap);last=now;
  slow=gap>.034?slow+1:max(0,slow-2);if(slow>14&&dpr>1){slow=0;fit(max(1,dpr*.75))} // a slow machine gets a softer picture, not fewer frames
  lookX+=(px-lookX)*.05;lookY+=(py-lookY)*.05;show();raf=requestAnimationFrame(tick);
 };
 const wake=()=>{if(calm)show();else if(!raf&&on&&!stopped){last=performance.now();raf=requestAnimationFrame(tick)}};
 const go=n=>{if(view)from=[0,...view.slice(1)];s.seen=1;m=s.mode=n;t0=T;passAt=[];if(calm)t0=T-long[n]-9;box.classList.remove('ready','told');key.hidden=false;picks.forEach(b=>b.hidden=true);if(stopped)pause();wake()};
 const pause=()=>{stopped=!stopped;hold.classList.toggle('off',stopped);hold.setAttribute('aria-label',stopped?t('Phát tiếp','Play'):t('Tạm dừng','Pause'));wake()};
 const seen=new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()},{threshold:.15});
 const fit=fine=>{
  if(!cv.isConnected||!cv.clientWidth)return;W=cv.clientWidth;H=cv.clientHeight;dpr=fine;cv.width=W*dpr;cv.height=H*dpr;
  wide=W>H*1.2;unit=wide?min(W/9.9,H/4.75):W/4.75;passAt=[];show();if(m===2)under();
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
.ai-stage:has(>.sbf){padding:0;background:#081a4f}
.sbf{position:relative;aspect-ratio:2/1;overflow:hidden;color:#f1f6ff;touch-action:manipulation;background:radial-gradient(75% 85% at 50% 42%,#0000,#040e33b0),repeating-linear-gradient(90deg,#86acff24 0 1px,#0000 1px 80px),repeating-linear-gradient(#86acff24 0 1px,#0000 1px 80px),repeating-linear-gradient(90deg,#86acff12 0 1px,#0000 1px 16px),repeating-linear-gradient(#86acff12 0 1px,#0000 1px 16px),#0d2870}
.sbf:after{content:"";position:absolute;inset:10px;border:1px solid #b8d1ff70;pointer-events:none}
.sbf canvas{position:absolute;inset:0;width:100%;height:100%}
.sbf output{position:absolute;inset:auto 28px 26px;text-align:center;font-weight:560;color:#dfeaff;text-wrap:balance;transition:opacity .45s,translate .45s}
.sbf:not(.told) output{opacity:0;translate:0 10px}
.ai-stage .sbf-key{position:absolute;left:50%;bottom:70px;translate:-50% 0;min-width:190px;padding:12px 32px;border:0;border-radius:4px;background:#f4f8ff;color:#0a1d55;font-weight:650;font-size:18px;line-height:1.35;white-space:nowrap;box-shadow:0 0 0 1px #0d2870,0 0 0 2px #b8d1ff8c;transition:opacity .3s,translate .3s,box-shadow .2s,background .2s}
.ai-stage .sbf-key:hover{transform:none;background:#fff;box-shadow:0 0 0 4px #0d2870,0 0 0 5px #f1f6ff}
.ai-stage .sbf-key:active{translate:-50% 2px;box-shadow:0 0 0 1px #0d2870,0 0 0 2px #f1f6ff}
.sbf:not(.ready) .sbf-key{opacity:0;translate:-50% 2px;transition:opacity .25s .08s,translate .1s}
.ai-stage .sbf-pick{position:absolute;left:0;top:0;padding:8px 16px;border:0;border-radius:4px;background:#f4f8ff;color:#0a1d55;font-weight:650;font-size:15px;white-space:nowrap;box-shadow:0 0 0 1px #0d2870,0 0 0 2px #b8d1ff8c;transition:background .2s;animation:sbfIn .4s}
.ai-stage .sbf-pick:hover{background:#fff}
.sbf-reel{position:absolute;left:26px;top:26px;display:flex;gap:5px}
.sbf-reel i{width:26px;height:3px;border-radius:3px;background:#ffffff2e;overflow:hidden}
.sbf-reel b{display:block;height:100%;background:#ffffffc4;transform:scaleX(0);transform-origin:left}
.ai-stage .sbf-hold{position:absolute;right:16px;top:16px;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:none;display:grid;place-items:center;opacity:.7}
.ai-stage .sbf-hold:hover{opacity:1;transform:none;box-shadow:none;background:#ffffff14}
.sbf-hold:before{content:"";width:10px;height:12px;border:solid #f1f6ff;border-width:0 3px}
.sbf-hold.off:before{width:0;height:0;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent #f1f6ff;margin-left:3px}
.sbf [hidden]{display:none!important}
@keyframes sbfIn{from{opacity:0;translate:0 8px}}
@media(max-width:640px){.sbf{aspect-ratio:5/7.6}.sbf output{inset:auto 24px 24px;font-size:15px}.ai-stage .sbf-key{bottom:82px;font-size:17px;min-width:180px}.ai-stage .sbf-pick{font-size:13px;padding:8px 12px}.sbf-reel{left:24px;top:26px}}
</style>`);
})();
