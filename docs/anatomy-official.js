// One picture per official skill: what you hand over on the left, what comes back on the right.
// Every example is made up. Nothing in a source document is executed.
(()=>{
const paper='#fff5dc',sky='#8dbffd',sun='#ffc58a',sea='#8de3c6',rose='#ff988f',ink='#142842',soft='#d9cfb4';
const R=(x,y,w,h,c,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
const C=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const P=(d,c=ink,w=3)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-linecap="round" stroke-width="'+w+'"/>';
const S=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
const M=(html,i=0,k='slide')=>'<g class="mov37 '+k+'37" style="animation-delay:'+(250+i*170)+'ms">'+html+'</g>';
const xml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// Text sizes itself to the room it has. The page font is about .56 em wide.
const wide=(s,size)=>[...s].reduce((n,c)=>n+(/[MWmw@%]/.test(c)?.9:/[iljtf.,:;'| ]/.test(c)?.32:/[A-ZĐ0-9]/.test(c)?.68:.575),0)*size;
const T=(x,y,s,w,{c=ink,size=15,at='start',bold=600}={})=>{while(size>9.5&&wide(s,size)>w)size-=.5;return '<text x="'+x+'" y="'+y+'" text-anchor="'+at+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+c+'">'+xml(s)+'</text>'};
const wrap=(s,w,size,max)=>{const out=[''];for(const word of s.split(' ')){const next=(out.at(-1)+' '+word).trim();if(wide(next,size)>w&&out.at(-1)&&out.length<max)out.push(word);else out[out.length-1]=next}return out};
const para=(x,y,s,w,max,o={})=>{const size=o.size||15;return wrap(s,w,size,max).map((l,i)=>T(x,y+i*(size+4),l,w,o)).join('')};
const mark=(x,y,k)=>k==='+'?C(x,y,9,sea)+P('M'+(x-4)+' '+y+'l3 4 6-8',ink,2.5):k==='-'?C(x,y,9,rose)+P('M'+(x-4)+' '+(y-4)+'l8 8m0-8l-8 8',ink,2.5):k==='!'?C(x,y,9,sun)+P('M'+x+' '+(y-5)+'v5m0 4v.5',ink,2.5):R(x-8,y-8,16,16,paper)+P('M'+(x-7)+' '+(y-7)+'h14v14h-14z',ink,2);
const sign=s=>/^[+!-]/.test(s)?[s[0],s.slice(1).trim()]:[' ',s];

// ---- left: 12..158 ----
const X=12,W=146,Y=40,H=188;
const IN={
 chat:([s])=>C(34,204,11,sun)+S('M16 228q0-14 18-14t18 14z',sun)+R(X,Y+4,W,128,paper,10)+S('M34 170h22l-16 16z',paper)+para(X+10,Y+30,s,W-20,6),
 doc:([h,...l])=>{const two=wrap(h,W-34,15,2).length>1?16:0;return R(X+6,Y+2,W-12,H-4,paper)+para(X+18,Y+26,h,W-34,2,{size:15,bold:800})+'<g transform="translate(0 '+two+')">'+(two?[0,1,2]:[0,1,2,3]).map(i=>l[i]?para(X+18,Y+54+i*34,l[i],W-34,2,{size:13}):P('M'+(X+18)+' '+(Y+50+i*34)+'h'+[104,88,98,70][i]+'m-'+[104,88,98,70][i]+' 12h'+[84,102,64,92][i],soft,4)).join('')+'</g>'},
 notes:l=>l.slice(0,4).map((s,i)=>{const h=l.length>3?41:l.length>2?56:84,x=X+(i%2?14:0),y=Y+i*(H-2)/l.length;return R(x,y,W-14,h,[sun,sky,sea,rose][i])+para(x+9,y+(l.length>3?17:22),s,W-32,l.length>3?2:l.length>2?2:4,{size:l.length>3?13:14})}).join(''),
 table:l=>R(X,Y+2,W,H-4,paper)+l.slice(0,6).map((r,i)=>{const c=r.split(','),w=(W-8)/c.length;return (i?'':R(X,Y+2,W,30,sky))+c.map((v,j)=>T(X+8+j*w,Y+23+i*30,v.trim(),w-8,{size:13,bold:i?600:800})).join('')+(i?P('M'+(X+6)+' '+(Y+2+i*30)+'h'+(W-12),soft,1.5):'')}).join(''),
 code:l=>R(X,Y+2,W,H-4,ink)+[rose,sun,sea].map((c,i)=>C(X+14+i*13,Y+16,4,c)).join('')+l.slice(0,5).map((s,i)=>T(X+10,Y+48+i*28,s,W-18,{c:[paper,sun,sky,paper,sea][i],size:13})).join(''),
 mail:([h,...l])=>R(X,Y+22,W,140,paper)+P('M'+(X+3)+' '+(Y+25)+'l70 44l70-44',ink,3)+para(X+12,Y+90,h,W-24,3,{size:15,bold:800})+para(X+12,Y+92+19*wrap(h,W-24,15,3).length,l.join(' '),W-24,2,{size:13}),
 web:([h,...l])=>R(X,Y+2,W,H-4,paper)+R(X,Y+2,W,24,sky)+[0,1,2].map(i=>C(X+12+i*12,Y+14,3.5,ink)).join('')+para(X+10,Y+50,h,W-20,2,{size:16,bold:800})+l.slice(0,3).map((s,i)=>R(X+10,Y+80+i*34,W-20,28,[sun,sea,sky][i])+T(X+18,Y+99+i*34,s,W-36,{size:13})).join(''),
 file:l=>l.slice(0,3).map((s,i)=>{const y=Y+4+i*62;return S('M'+(X+4)+' '+y+'h30l12 12v40h-42z',[paper,sky,sun][i])+P('M'+(X+12)+' '+(y+22)+'h24m-24 9h24m-24 9h16',ink,2)+para(X+56,y+24,s,W-64,2,{c:paper,size:14})}).join(''),
 audio:([s])=>R(X,Y+24,W,96,ink)+[14,34,58,26,70,44,62,20,48,30,54,16].map((h,i)=>R(X+12+i*10.6,Y+72-h/2,6,h,i%3?sky:sun)).join('')+para(X+4,Y+146,s,W-8,2,{c:paper}),
 data:([s,...v])=>R(X,Y+2,W,130,paper)+[62,20,84,40,96,30,70,52].map((h,i)=>C(X+18+i*16,Y+122-h,5,[sky,rose,sea,sun][i%4])).join('')+P('M'+(X+10)+' '+(Y+12)+'v110h'+(W-20),ink,2)+para(X+4,Y+154,s,W-8,2,{c:paper}),
 img:([s])=>R(X,Y+2,W,130,sky)+C(X+108,Y+38,17,sun)+S('M'+X+' '+(Y+132)+'v-30l44-46l34 34l26-22l42 42v22z',sea)+para(X+4,Y+154,s,W-8,2,{c:paper}),
 dna:([s])=>R(X,Y+2,W,130,ink)+Array.from({length:12},(_,i)=>{const a=i*.62,y1=Y+67+38*Math.sin(a),y2=Y+67-38*Math.sin(a),x=X+14+i*10.8;return P('M'+x+' '+y1.toFixed(1)+'V'+y2.toFixed(1),soft,2)+C(x,+y1.toFixed(1),4.5,sky)+C(x,+y2.toFixed(1),4.5,sun)}).join('')+para(X+4,Y+154,s,W-8,2,{c:paper}),
 mol:([s])=>R(X,Y+2,W,130,ink)+P('M'+(X+44)+' '+(Y+50)+'l28-16l28 16v32l-28 16l-28-16zM'+(X+100)+' '+(Y+50)+'l24-14M'+(X+44)+' '+(Y+82)+'l-22 14',paper,3)+[[44,50,sky],[72,34,sun],[100,50,sky],[100,82,rose],[72,98,sky],[44,82,sun],[124,36,sea],[22,96,sea]].map(([x,y,c])=>C(X+x,Y+y,8,c)).join('')+para(X+4,Y+154,s,W-8,2,{c:paper})
};
// ---- right: 214..470 ----
const x=214,w=256;
const base=(c=paper)=>R(x,Y+2,w,H-4,c);
const OUT={
 doc:([h,...l])=>base()+R(x,Y+2,8,H-4,sea)+T(x+20,Y+29,h,w-32,{size:18,bold:800})+P('M'+(x+20)+' '+(Y+40)+'h'+(w-36),ink,2)+l.slice(0,4).map((s,i)=>M(para(x+20,Y+63+i*(l.length>3?33:42),s,w-32,2,{size:l.length>3?14:15}),i)).join(''),
 flag:l=>base()+l.slice(0,4).map((s,i)=>{const [k,t]=sign(s),h=(H-10)/Math.min(4,l.length),y=Y+5+i*h;return M(R(x+6,y+2,w-12,h-5,{'+':'#d8f3e6','-':'#ffdcd6','!':'#ffe9cd',' ':paper}[k])+mark(x+24,y+h/2,k)+para(x+42,y+h/2+(wrap(t,w-60,15,2).length>1?-4:5),t,w-60,2),i,'pop')}).join(''),
 check:l=>base()+l.slice(0,5).map((s,i)=>{const [k,t]=sign(s),h=(H-16)/Math.min(5,l.length),y=Y+8+(i+.5)*h;return M(mark(x+24,y,k)+T(x+44,y+5,t,w-56),i,'pop')}).join(''),
 rank:l=>base()+l.slice(0,4).map((s,i)=>{const [t,n,v]=s.split(','),h=(H-12)/Math.min(4,l.length),y=Y+8+i*h;return T(x+14,y+17,(i+1)+'. '+t.trim(),w-84)+T(x+w-14,y+17,(v??n).trim(),62,{at:'end',bold:800})+R(x+14,y+24,w-28,9,soft)+M(R(x+14,y+24,(w-28)*Math.min(100,+n)/100,9,i?sky:sea),i,'grow')}).join(''),
 table:l=>{const rows=l.slice(0,6).map(r=>r.split(',').map(v=>v.trim())),n=rows.length,h=(H-4)/n,cols=rows[0].map((_,j)=>Math.max(30,...rows.map(r=>Math.min(150,wide((r[j]||'').replace(/^[+!-]/,''),14)+16)))),sum=cols.reduce((a,b)=>a+b),left=cols.map((_,j)=>x+8+cols.slice(0,j).reduce((a,b)=>a+b,0)*(w-10)/sum);
  return base()+rows.map((c,i)=>{const row=(i?'':R(x,Y+2,w,h,sky))+c.map((v,j)=>{const [k,t]=/^[+!-]/.test(v)?sign(v):['',v],cw=cols[j]*(w-10)/sum,room=cw-(k&&i?14:8),two=h>36&&wide(t,14)>room&&t.includes(' ')?wrap(t,room,13,2).length>1:false,o={size:two?13:14,bold:i?600:800};return (k&&i?R(left[j]-4,Y+5+i*h,cw-4,h-6,{'+':sea,'-':rose,'!':sun}[k]):'')+(two?para(left[j]+1,Y+h/2-1+i*h,t,room,2,o):T(left[j]+1,Y+h/2+7+i*h,t,room,o))}).join('');return i?M(row,i-1):row}).join('')},
 bars:l=>{const n=l.length,b=(w-40)/n;return base()+P('M'+(x+16)+' '+(Y+150)+'h'+(w-32),ink,2)+l.map((s,i)=>{const [t,v,lab]=s.split(','),h=+v*1.12,cx=x+20+i*b;return M(R(cx+6,Y+150-h,b-12,h,[sky,sun,sea,rose,sky][i%5]),i,'grow')+T(cx+b/2,Y+144-h,(lab??v).trim(),b,{at:'middle',size:14,bold:800})+T(cx+b/2,Y+170,t.trim(),b-2,{at:'middle',size:13})}).join('')},
 line:([v,h,...l])=>{const a=v.split(',').map(Number),px=i=>x+22+i*(w-48)/(a.length-1),py=n=>Y+150-n*1.02;return base()+P('M'+(x+16)+' '+(Y+34)+'V'+(Y+154)+'H'+(x+w-14),ink,2)+M(P(a.map((n,i)=>(i?'L':'M')+px(i).toFixed(0)+' '+py(n).toFixed(0)).join(''),sky,5),0,'dash')+a.map((n,i)=>i===a.length-1||n===Math.max(...a)||n===Math.min(...a)?C(px(i),py(n),6,n===Math.min(...a)?rose:sun):'').join('')+T(x+14,Y+24,h||'',w-28,{size:16,bold:800})+T(x+14,Y+174,l.join(' · '),w-28,{size:13})},
 bins:l=>{const n=l.length,b=(w-6*(n-1))/n;return l.map((s,i)=>{const [t,r='']=s.split(':'),bx=x+i*(b+6);return R(bx,Y+2,b,H-4,paper)+R(bx,Y+2,b,30,[sea,sun,rose,sky][i])+T(bx+b/2,Y+22,t.trim(),b-8,{at:'middle',size:14,bold:800})+r.split(',').filter(Boolean).slice(0,3).map((c,j)=>M(R(bx+5,Y+40+j*48,b-10,42,'#efe4c6')+para(bx+10,Y+58+j*48,c.trim(),b-18,2,{size:12.5}),i+j,'drop')).join('')}).join('')},
 flow:l=>{const n=Math.min(5,l.length),h=(H-4-(n-1)*12)/n;return l.slice(0,5).map((s,i)=>{const y=Y+2+i*(h+12);return M((i?S('M'+(x+w/2-7)+' '+(y-11)+'h14l-7 9z',sun):'')+R(x,y,w,h,i===n-1?sea:paper)+C(x+19,y+h/2,11,i===n-1?paper:sky)+T(x+19,y+h/2+5,String(i+1),18,{at:'middle',size:14,bold:800})+T(x+40,y+h/2+5,s,w-50),i,'drop')}).join('')},
 time:l=>base()+P('M'+(x+22)+' '+(Y+20)+'V'+(Y+H-20),soft,4)+l.slice(0,4).map((s,i)=>{const k=s.indexOf(','),h=(H-16)/Math.min(4,l.length),y=Y+8+(i+.5)*h,[g,t]=sign(s.slice(k+1).trim());return M(C(x+22,y,8,{'+':sea,'-':rose,'!':sun,' ':sky}[g])+T(x+40,y-3,s.slice(0,k),w-52,{size:14,bold:800})+T(x+40,y+14,t,w-52,{size:14}),i,'pop')}).join(''),
 say:([s,src])=>R(x,Y+2,w,src?134:H-4,paper,10)+M(para(x+16,Y+38,s,w-32,5,{size:19}),0,'sweep')+(src?M(R(x,Y+146,w,38,sky)+S('M'+(x+12)+' '+(Y+155)+'h12l5 5v15h-17z',paper)+T(x+38,Y+170,src,w-48,{size:14}),2,'pop'):''),
 mail:([h,...l])=>base()+R(x,Y+2,w,34,sea)+P('M'+(x+12)+' '+(Y+12)+'h20v14h-20zl10 8l10-8',ink,2)+T(x+42,Y+25,h,w-52,{size:16,bold:800})+l.slice(0,4).map((s,i)=>M(para(x+14,Y+58+i*(l.length>3?32:42),s,w-28,2),i)).join(''),
 web:([h,...l])=>base()+R(x,Y+2,w,24,sky)+[0,1,2].map(i=>C(x+13+i*13,Y+14,4,ink)).join('')+M(R(x+10,Y+34,w-20,58,sun)+para(x+20,Y+58,h,w-40,2,{size:18,bold:800}),0,'drop')+l.slice(0,3).map((s,i)=>{const n=Math.min(3,l.length),b=(w-20-8*(n-1))/n;return M(R(x+10+i*(b+8),Y+100,b,76,[sea,sky,'#efe4c6'][i])+para(x+17+i*(b+8),Y+124,s,b-14,3,{size:14}),i+1,'pop')}).join(''),
 app:([h,...l])=>R(x+68,Y,120,H,ink,14)+R(x+74,Y+10,108,H-20,paper,6)+T(x+128,Y+32,h,98,{at:'middle',size:15,bold:800})+l.slice(0,4).map((s,i)=>M(R(x+81,Y+42+i*32,94,27,[sun,sky,sea,rose][i])+T(x+128,Y+60+i*32,s,86,{at:'middle',size:13}),i,'pop')).join(''),
 code:l=>base(ink)+[rose,sun,sea].map((c,i)=>C(x+14+i*13,Y+16,4,c)).join('')+l.slice(0,5).map((s,i)=>{const k=/^[+-] /.test(s)?s[0]:'';return M((k?R(x+4,Y+33+i*28,w-8,24,k==='+'?'#1f5f4c':'#6d3034'):'')+T(x+14,Y+50+i*28,s,w-26,{c:k?paper:[paper,sun,sky,paper,sea][i],size:14}),i)}).join(''),
 vs:l=>l.slice(0,2).map((s,i)=>{const k=s.indexOf(':'),t=s.slice(0,k),b=(w-8)/2,bx=x+i*(b+8);return R(bx,Y+2,b,H-4,paper)+R(bx,Y+2,b,32,i?sea:rose)+T(bx+b/2,Y+24,t.trim(),b-10,{at:'middle',size:15,bold:800})+s.slice(k+1).split(',').slice(0,3).map((c,j)=>M(para(bx+9,Y+58+j*46,c.trim(),b-16,2,{size:14}),i*2+j)).join('')}).join(''),
 hub:([h,...l])=>{const p=[[54,34],[202,34],[54,154],[202,154],[128,20]].slice(0,l.length);return p.map(([a,b],i)=>M(P('M'+(x+128)+' '+(Y+94)+'L'+(x+a)+' '+(Y+b),sky,4),i,'dash')).join('')+p.map(([a,b],i)=>M(R(x+a-54,Y+b-17,108,36,[paper,sun,sky,sea,rose][i])+T(x+a,Y+b+6,l[i],100,{at:'middle',size:14}),i,'pop')).join('')+R(x+58,Y+70,140,48,sea)+para(x+128,Y+(wrap(h,128,16,2).length>1?90:100),h,128,2,{at:'middle',size:16,bold:800})},
 big:([n,h,...l])=>base()+M(T(x+w/2,Y+78,n,w-30,{at:'middle',size:54,bold:800}),0,'pop')+T(x+w/2,Y+110,h,w-24,{at:'middle',size:17,bold:800})+l.slice(0,2).map((s,i)=>M(R(x+12,Y+122+i*30,w-24,26,i?sky:sea)+T(x+w/2,Y+140+i*30,s,w-36,{at:'middle',size:14}),i+1)).join(''),
 same:l=>{const n=Math.min(4,l.length),h=(H-34)/n;return base()+R(x,Y+2,w,28,sky)+l.slice(0,5).map((r,i)=>{const [a,b,k]=r.split(',').map(s=>s.trim());if(!i)return T(x+12,Y+21,a,104,{size:14,bold:800})+T(x+w-12,Y+21,b,104,{size:14,bold:800,at:'end'});const y=Y+32+(i-.5)*(H-36)/(l.length-1);return M(T(x+12,y+5,a,92)+T(x+w-12,y+5,b,92,{at:'end'})+mark(x+w/2,y,k||'+'),i,'pop')}).join('')},
 slides:l=>l.slice(0,4).map((s,i)=>{const k=s.indexOf(':'),sx=x+(i%2)*130,sy=Y+2+Math.floor(i/2)*94;return M(R(sx,sy,126,88,paper)+R(sx,sy,126,26,[sun,sky,sea,rose][i])+T(sx+8,sy+18,k<0?s:s.slice(0,k),110,{size:14,bold:800})+para(sx+8,sy+46,k<0?'':s.slice(k+1).trim(),112,2,{size:14}),i,'drop')}).join('')
};
// Drawings for ideas a card cannot show. Each fills the frame above its caption.
const G=(d,c=sky,w=3)=>M(P(d,c,w),0,'dash');
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const dust=i=>((Math.sin(i*127.1+3.7)*43758.5)%1+1)%1;
const ART={
 swirl:()=>many(9,i=>M(P('M'+(x+128)+' '+(Y+68)+Array.from({length:16},(_,k)=>{const a=k*.42+i*.7,r=k*4.2;return 'L'+(x+128+r*1.7*Math.cos(a)).toFixed(0)+' '+(Y+68+r*.95*Math.sin(a)).toFixed(0)}).join(''),[rose,sun,sky,sea][i%4],3),i/3,'sweep')),
 clusters:()=>[[58,44,sky],[132,92,sun],[196,40,sea],[206,104,rose]].map(([a,b,c],j)=>M(many(20,i=>C((x+a+(dust(i+j*31)-.5)*62).toFixed(0),(Y+b+(dust(i*3+j*17)-.5)*50).toFixed(0),4.5,c)),j,'pop')).join(''),
 risk:()=>many(9,i=>R(x+50+(i%3)*58,Y+12+Math.floor(i/3)*38,54,34,[sun,rose,rose,sea,sun,rose,sea,sea,sun][i]))+M(C(x+50+2*58+27,Y+29,12,ink)+P('M'+(x+188)+' '+(Y+29)+'l4 4 7-8',paper,3),1,'drop')+T(x+40,Y+30,'▲',20,{at:'end'}),
 brand:()=>['#c8643c','#f3e3c8','#4d7a5a','#2b2320'].map((c,i)=>M(R(x+16+i*56,Y+14,50,46,c),i,'drop')).join('')+T(x+18,Y+100,'Aa',70,{size:38,bold:800})+M(R(x+100,Y+72,136,38,'#c8643c',16)+R(x+126,Y+88,84,6,'#f3e3c8'),4,'pop'),
 access:()=>[62,96,40].map((h,i)=>R(x+22+i*32,Y+126-h,26,h,['#a8893e','#a8893e','#a8893e'][i])).join('')+S('M'+(x+122)+' '+(Y+66)+'h12v-7l10 11l-10 11v-7h-12z',ink)+[62,96,40].map((h,i)=>M(R(x+152+i*32,Y+126-h,26,h,[sky,sun,sea][i])+(i===1?many(5,k=>P('M'+(x+152+i*32)+' '+(Y+122-k*18)+'l26-14',ink,2)):i===2?many(4,k=>C(x+159+i*32+(k%2)*12,Y+118-k*9,2.5,ink)):'')+T(x+165+i*32,Y+120-h,'ABC'[i],24,{at:'middle',size:14,bold:800}),i,'grow')).join(''),
 sankey:()=>S('M'+(x+30)+' '+(Y+16)+'C'+(x+130)+' '+(Y+16)+' '+(x+120)+' '+(Y+20)+' '+(x+220)+' '+(Y+20)+'v50C'+(x+120)+' '+(Y+70)+' '+(x+130)+' '+(Y+56)+' '+(x+30)+' '+(Y+56)+'z',sky)+M(S('M'+(x+30)+' '+(Y+86)+'C'+(x+130)+' '+(Y+86)+' '+(x+120)+' '+(Y+72)+' '+(x+220)+' '+(Y+72)+'v24C'+(x+120)+' '+(Y+96)+' '+(x+130)+' '+(Y+116)+' '+(x+30)+' '+(Y+116)+'z',sun),1,'sweep')+[[14,16,40],[14,86,30],[220,20,76],[220,106,18]].map(([a,b,h])=>R(x+a,Y+b,18,h,ink)).join(''),
 gantt:()=>[[0,2,sky],[1.6,3.4,sun],[4.6,1.6,sea]].map(([a,b,c],i)=>M(R(x+20+a*34,Y+20+i*36,b*34,26,c),i,'grow')).join('')+many(7,i=>P('M'+(x+20+i*34)+' '+(Y+10)+'v112',soft,1.5)),
 map:()=>S('M'+(x+20)+' '+(Y+30)+'l60-18 50 14 60-14 46 20v78l-56 14-60-12-54 12-46-18z',sea)+P('M'+(x+20)+' '+(Y+88)+'q60-40 110 0t110-20',sky,8)+[[92,42,20],[160,70,14],[210,36,8]].map(([a,b,r],i)=>M(C(x+a,Y+b,r,rose)+C(x+a,Y+b,3,ink),i,'pop')).join(''),
 error:()=>P('M'+(x+24)+' '+(Y+108)+'h208',ink,2)+M(P('M'+(x+92)+' '+(Y+64)+'h82m-82-14v28m82-28v28',ink,4),1,'grow')+M(C(x+132,Y+64,11,sun),0,'pop')+T(x+92,Y+36,'46%',50,{at:'middle',size:16,bold:800})+T(x+174,Y+36,'73%',50,{at:'middle',size:16,bold:800})+T(x+132,Y+100,'60%',50,{at:'middle',size:16,bold:800}),
 bars3d:()=>[[60,40,sky],[104,78,sun],[148,30,sea],[80,58,rose],[124,24,sky]].map(([a,h,c],i)=>{const by=Y+(i<3?92:120)+(i<3?i*4:(i-3)*4);return M(R(x+a,by-h,26,h,c)+S('M'+(x+a)+' '+(by-h)+'l10-8h26l-10 8z',paper)+S('M'+(x+a+26)+' '+(by-h)+'l10-8v'+h+'l-10 8z',ink),i,'grow')}).join(''),
 poster:()=>R(x+70,Y+8,116,122,sun)+C(x+156,Y+36,16,paper)+S('M'+(x+100)+' '+(Y+54)+'h44l-7 58h-30z',rose)+R(x+96,Y+48,52,9,paper)+P('M'+(x+126)+' '+(Y+48)+'l10-26',ink,4)+M(C(x+116,Y+74,6,sun)+C(x+130,Y+90,6,sun)+C(x+114,Y+98,5,paper),1,'pop')+R(x+70,Y+112,116,18,sea),
 funnel:()=>[[0,232,sky],[34,164,sun],[74,84,sea]].map(([a,b,c],i)=>M(R(x+12+a,Y+10+i*41,b,35,c),i,'grow')).join(''),
 hud:()=>R(x+10,Y+10,236,120,sky)+S('M'+(x+10)+' '+(Y+130)+'v-34q60-30 120 0t116-6v40z',sea)+[0,1,2].map(i=>M(S('M'+(x+30+i*28)+' '+(Y+42)+'l-11-11v-7h7l4 4l4-4h7v7z',i<2?rose:soft),i,'pop')).join('')+R(x+140,Y+22,94,14,ink)+M(R(x+143,Y+25,60,8,sun),2,'grow')+T(x+234,Y+58,'★ 1200',90,{at:'end',size:18,bold:800}),
 game2d:()=>R(x+10,Y+10,236,120,sky)+R(x+10,Y+106,236,24,sea)+[[96,rose],[190,rose]].map(([a])=>R(x+a,Y+76,10,30,'#3f8a63')+R(x+a-8,Y+84,8,6,'#3f8a63')+R(x+a+10,Y+80,8,6,'#3f8a63')).join('')+P('M'+(x+50)+' '+(Y+98)+'q50-90 100 0',paper,3)+M(R(x+84,Y+30,34,22,ink)+R(x+110,Y+20,18,18,ink)+S('M'+(x+110)+' '+(Y+20)+'v-8l6 8zM'+(x+128)+' '+(Y+20)+'v-8l-6 8z',ink)+R(x+120,Y+26,4,4,sun)+P('M'+(x+84)+' '+(Y+32)+'l-10-8',ink,4),1,'drop'),
 game3d:()=>R(x+10,Y+10,236,60,sky)+R(x+10,Y+66,236,64,sea)+S('M'+(x+118)+' '+(Y+66)+'h20l74 64h-168z','#5b6472')+many(3,i=>R(x+126-i*2,Y+76+i*18,4+i*3,9,paper))+S('M'+(x+40)+' '+(Y+66)+'l26-34 26 34z',paper)+S('M'+(x+176)+' '+(Y+66)+'l20-26 20 26z',paper)+M(R(x+104,Y+92,48,22,rose)+S('M'+(x+112)+' '+(Y+92)+'l6-13h20l6 13z',ink)+R(x+102,Y+112,12,10,ink)+R(x+142,Y+112,12,10,ink),1,'pop'),
 sprites:()=>many(4,i=>R(x+10+i*60,Y+34,54,66,[paper,sky,paper,sky][i])+P('M'+(x+10+i*60)+' '+(Y+34)+'h54v66h-54z',ink,2)+M(R(x+20+i*60,Y+58,28,16,ink)+R(x+40+i*60,Y+48,15,15,ink)+[[24,40],[20,44],[26,38],[22,42]][i].map((a,k)=>P('M'+(x+a+i*60)+' '+(Y+74)+'l'+[[-3,3],[4,-4],[0,0],[-4,4]][i][k]+' 14',ink,4)).join('')+R(x+48+i*60,Y+53,3,3,sun),i,'pop')),
 protein:()=>M(P('M'+(x+34)+' '+(Y+96)+'c10-70 34-70 38-14s30 50 36-8 32-60 40-2',sky,11),0,'dash')+M(P('M'+(x+148)+' '+(Y+72)+'c8 46 34 40 34 4',sea,9),1,'dash')+M(P('M'+(x+182)+' '+(Y+76)+'q10-40 38-34',rose,6),2,'dash'),
 track:()=>P('M'+(x+16)+' '+(Y+112)+'h224',ink,2)+M(S('M'+(x+16)+' '+(Y+112)+'l20-4 16-6 14-62 14 64 30 2 12-22 12 22 26 2 14-86 16 88 34 4 16-2v2z',sky),0,'grow')+R(x+62,Y+120,40,10,sun)+R(x+150,Y+120,62,10,sun),
 chrom:()=>many(9,i=>R(x+18+i*25,Y+50,i===8?20:25,34,[sky,paper,ink,paper,sky,soft,ink,paper,sky][i]))+P('M'+(x+18)+' '+(Y+50)+'h220v34h-220z',ink,2)+M(S('M'+(x+118)+' '+(Y+44)+'l-10-16h20z',rose)+R(x+112,Y+48,12,38,rose),1,'drop'),
 manhattan:()=>many(66,i=>{const h=8+dust(i)*38;return C(x+18+i*3.4,(Y+118-h).toFixed(0),3,i%22<11?sky:ink)})+P('M'+(x+14)+' '+(Y+58)+'h230',rose,2)+M(C(x+84,Y+28,6,sun)+C(x+88,Y+44,5,sun)+C(x+190,Y+36,6,sun),1,'pop'),
 volcano:()=>P('M'+(x+128)+' '+(Y+10)+'v112M'+(x+16)+' '+(Y+122)+'h224',soft,2)+many(44,i=>C((x+128+(dust(i)-.5)*90).toFixed(0),(Y+114-dust(i*7)*34).toFixed(0),3.5,soft))+M([[40,34],[54,52],[62,28],[34,60]].map(([a,b])=>C(x+a,Y+b,6,sky)).join(''),1,'pop')+M([[204,30],[190,54],[216,48],[222,22]].map(([a,b])=>C(x+a,Y+b,6,rose)).join(''),2,'pop'),
 glass:()=>R(x+30,Y+8,196,122,sky)+C(x+176,Y+40,18,sun)+S('M'+(x+30)+' '+(Y+130)+'v-30l60-50 44 40 34-26 58 50v16z',sea)+M('<rect x="'+(x+50)+'" y="'+(Y+86)+'" width="156" height="32" rx="14" fill="#ffffff" fill-opacity=".55"/>'+[0,1,2].map(i=>C(x+80+i*48,Y+102,8,i?ink:rose)).join(''),1,'drop'),
 pet:()=>[0,1,2].map(i=>M(R(x+22+i*76,Y+62,44,34,sun)+S('M'+(x+22+i*76)+' '+(Y+62)+'v-16l14 16zM'+(x+66+i*76)+' '+(Y+62)+'v-16l-14 16z',sun)+(i===1?P('M'+(x+32+i*76)+' '+(Y+78)+'h8m10 0h8',ink,3):R(x+33+i*76,Y+74,5,6,ink)+R(x+50+i*76,Y+74,5,6,ink))+R(x+41+i*76,Y+84,6,5,ink)+(i===1?T(x+64+i*76,Y+44,'z z',30,{size:16,bold:800}):i===2?P('M'+(x+20+i*76)+' '+(Y+36)+'l5 8m38-8l-5 8m-14-14v9',rose,4):''),i,'pop')).join('')
};
OUT.file=l=>base()+l.slice(0,3).map((s,i)=>{const h=(H-10)/l.length,y=Y+5+i*h+h/2-24;return M(S('M'+(x+18)+' '+y+'h30l12 12v36h-42z',[sky,sun,sea][i])+P('M'+(x+26)+' '+(y+20)+'h24m-24 9h24m-24 9h16',ink,2)+para(x+74,y+(wrap(s,w-86,16,2).length>1?20:30),s,w-86,2,{size:16}),i,'drop')}).join('');
OUT.art=([name,a,b])=>base()+ART[name]()+(b?T(x+12,Y+152,a,w-24,{size:14,bold:800})+T(x+12,Y+174,b,w-24,{size:14}):para(x+12,Y+154,a||'',w-24,2,{size:14,bold:800}));
const arrow=P('M168 132h26',sun,7)+S('M190 118l18 14l-18 14z',sun);
const split=t=>{const k=t.indexOf(':');return [t.slice(0,k).trim(),t.slice(k+1).split(';').map(s=>s.trim())]};
const SPECS=new Map();
window.addOfficialPictures=(repo,text)=>{for(const line of text.trim().split('\n')){const [name,give,get]=line.split('|');SPECS.set('community:gh:'+repo+'/'+name.trim(),[give,get])}};
window.officialPictures=SPECS;
window.officialPicture=remote=>{
 const spec=SPECS.get(remote?.id);if(!spec)return;
 return {anchor:/^/,render:({s,t})=>{
  // A sentence keeps its commas and colons; a grid is read cell by cell.
  const say=v=>{const [a,b]=v.split('¦');if(b===undefined)return v;const k=a.trim().match(/^[+!-]/)?.[0]||'';return t(a.trim(),(k&&!b.trim().startsWith(k)?k:'')+b.trim())};
  const at=(v,c,f)=>{const k=v.indexOf(c);return k<0?say(v):say(v.slice(0,k))+c+f(v.slice(k+1))},grid=v=>v.split(',').map(say).join(',');
  const cell={table:grid,rank:grid,bars:grid,same:grid,time:v=>at(v,',',say),slides:v=>at(v,':',say),bins:v=>at(v,':',grid),vs:v=>at(v,':',grid)};
  const read=v=>{const [kind,items]=split(v);return [kind,items.map(cell[kind]||say)]},[a,av]=read(spec[0]),[b,bv]=read(spec[1]);
  const what=(remote.what||remote.description||'').split(/(?<=[.!?])\s|\s—\s/)[0];
  const head=(px,wd,c,s)=>R(px,10,wd,24,c)+T(px+wd/2,27,s,wd-12,{at:'middle',size:15,bold:800});
  const left='<button data-act="again" type="button" aria-label="'+t('Xem lại từ đầu','Play again')+'" style="left:2.5%;top:16.7%;width:30.4%;height:78.3%"><svg aria-hidden="true" viewBox="12 40 146 188">'+IN[a](av)+'</svg></button>';
  const svg=head(12,146,sky,t('Bạn đưa','You give'))+arrow+head(214,256,sea,t('Bạn nhận lại','You get'))+OUT[b](bv);
  return [xml(t(remote.whatVi||what,what)),t('Ví dụ minh họa. Chạm khung bên trái để xem lại.','A made-up example. Tap the left side to play it again.'),'<div class="art36 art36-official"><div class="draw37" data-calm><svg role="img" aria-label="'+xml(av.concat(bv).join('. ')).replace(/"/g,'&quot;')+'" viewBox="0 0 480 240">'+svg+'</svg>'+left+'</div></div>',/^description:/,()=>{s.again=!s.again}];
 }};
};
})();
