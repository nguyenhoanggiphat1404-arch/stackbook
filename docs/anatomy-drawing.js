// Draw a single frame of the published score. Data is text, never HTML or executable code.
window.drawWalkthrough = function(record,pos,lang='vi'){
 const frames=record.drawing?.frames, f=frames?.[pos],steps=record.written?.[lang]?.steps;
 if(!f||!steps?.[pos])return '';
 const vi=(a,b)=>lang==='vi'?a:b;
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const s=steps[pos],sample=s.sample||s.body,last=steps.length-1;
 const textOf=n=>n.sample||n.body;
 const pieces=t=>t.replace(/^(?:Bản (?:xem trước|nháp)|Kết quả(?: trung gian)?|Yêu cầu|Preview|Request|Output|Artifact|Intermediate result)\s*:\s*/i,'').split(/;\s*|\n|,\s+|\s+→\s+/).filter(Boolean);
 const uniq=a=>[...new Set(a.filter(Boolean))];
 const facts=f[lang],seen=facts.filter(x=>x[1]>=0).map(x=>x[0]),fresh=facts.filter(x=>x[1]<0).map(x=>x[0]);
 const atoms=uniq([...fresh,...seen]),phrases=pieces(sample);
 const terms=atoms.length?atoms:phrases;
 const old=uniq(frames.slice(0,pos).flatMap(x=>x[lang].map(y=>y[0]))).filter(x=>!atoms.includes(x));
 const noun=f.object||f.op,op=f.op,headline=record.name;
 const blue='#95c3ff',green='#71e4bd',gold='#ffd089',pink='#ff9c90',dim='#a5bad4',ink='#eff6ff',line='#395675',bg='#102238',panel='#192f49';
 const accent=pos===last?green:pos?gold:blue;
 const cut=(val,n)=>{const a=Array.from(String(val||''));return a.length>n?a.slice(0,n-1).join('')+'…':a.join('')};
 const tx=(x,y,t,len=32,c=ink,size=15,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+c+'">'+escape(cut(t,len))+'</text>';
 const rect=(x,y,w,h,fill=panel,stroke=line,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 const circle=(x,y,r,c=accent)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const path=(d,c=line,w=2,cls='')=>'<path pathLength="1" class="'+cls+'" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
 const wire=(d,c=blue)=>path(d,c,2.5,'ink-stroke');
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const center=(y,t,n=42,c=ink,size=16)=>tx(230,y,t,n,c,size,'middle');
 const list=(items,fn,max=4)=>items.slice(0,max).map(fn).join('');
 const shade=t=>seen.includes(t)?blue:accent;
 const lines=(str,width,max=3)=>{
  const out=[];let part='';
  for(const word of str.replace(/\s+/g,' ').split(' ')){
   if(part&&(part+' '+word).length>width){out.push(part);part=''}
   part+=(part?' ':'')+word;
  }
  if(part)out.push(part);
  if(out.length>max)out[max-1]=cut(out[max-1]+' …',width);
  return out.slice(0,max);
 };
 const words=(str,x,y,width=38,num=3,color=ink)=>lines(str,width,num).map((t,i)=>tx(x,y+i*22,t,width,color)).join('');
 const value=terms[0],other=terms.slice(1);
 const title=tx(18,22,headline,36,blue,14);
 const article=(t=sample)=>lines(t,41,5).map((row,j)=>{
  const y=96+j*25;
  const mark=atoms.find(term=>term.length>1&&row.includes(term));
  const indicator=mark?circle(43,y-5,3,shade(mark)):'';
  return indicator+tx(55,y,row,41,mark?shade(mark):ink,15)
 }).join('');
 const quoted=terms.length===1&&terms[0]===sample?s.title:terms[0];
 const palette=uniq(sample.match(/#[0-9a-f]{6}\b/gi)||[]);
 const amounts=uniq(sample.match(/(?:[$€£]\s*)?\b\d+(?:[.,]\d+)*(?:%|\s?(?:USD|VND|GB|MB|ms|px|fps|km|kg)\b)?/gi)||[]);
 const percent=uniq(sample.match(/\d+(?:[.,]\d+)?\s*%/g)||[]).filter(t=>parseFloat(t.replace(',','.'))<=100);
 const dots=(x,y)=>circle(x,y,3,pink)+circle(x+11,y,3,gold)+circle(x+22,y,3,green);
 const page=(head,body)=>rect(28,39,404,183,bg)+rect(28,39,404,31,panel)+tx(45,60,head,43,accent,14)+body;
 const scan=(x,y,w)=>path('M'+x+' '+y+'h'+w,accent,2,'scan');
 const cells=sample.split('|').map(x=>x.trim()).filter(Boolean);
 const rowItems=cells.length>=3?cells:phrases.length>terms.length?phrases:terms;
 const dates=sample.match(/\b(?:\d{1,2}:\d\d|\d{4}-\d\d-\d\d|\d+[/.-]\d+[/.-]\d+|\d+ (?:ngày|tháng|tuần|giờ|days?|weeks?|months?|hours?))\b/gi)||[];

 const keyphrase=terms.find(v=>v.length>3)||value;

 let drawing='';
 // Space is computed from the actual coordinates, with rank labels only where reported.
 const points=t=>[...t.matchAll(/\((-?\d+\.\d+),\s*(-?\d+\.\d+)\)(?:[^()#]{0,36}#(\d+))?/g)];
 // Hand-composed actions where literal changes matter more than a general projection.
 if(noun==='blank-doc'){
  drawing=page('SKILL.md',tx(48,101,'name: template-skill',32,blue)+tx(48,140,'description:',18,dim)+rect(160,121,236,26,bg,pos===1?gold:line)+tx(48,183,vi('Hướng dẫn','Instructions'),20,dim)+path('M160 181H396',pos===2?gold:line,2));
 }else if(noun==='revision'){
  const filename=['doc.docx','word/document.xml','word/document.xml','An', 'out.docx','out.docx · An'][pos];
  drawing=page(filename,tx(58,115,vi('Báo giá','Quote'),17,dim)+tx(342,115,'USD',6,dim)+
   (pos===1?rect(180,87,36,39,bg,blue)+tx(193,114,'1')+rect(220,87,46,39,bg,blue)+tx(234,114,'20'):
    pos<=2?rect(180,87,85,39,bg,pos?blue:line)+tx(203,114,'120',6,ink,21):
    tx(180,114,'120',6,pink,21)+wire('M176 107H222',pink)+tx(253,114,'150',6,green,21)+wire('M252 121H295',green))+
   (pos===5?tx(58,175,vi('Đối chiếu với doc.docx','Compare with doc.docx'),38,green):path('M60 155H380 M60 177H295')));
 }else if(noun==='browser-test'){
  drawing=page('localhost',pos<2?rect(50,98,350,14,line)+rect(50,133,225,14,line)+scan(48,96,340):
   tx(54,104,pos===4?vi('Đã lưu','Saved'):vi('Biểu mẫu','Form'),26,pos===4?green:ink,20)+rect(162,134,110,43,bg)+tx(217,161,vi('Hủy','Cancel'),10,dim,15,'middle')+
   rect(285,134,110,43,pos===4?'#184c46':panel,pos>=3?green:line)+tx(340,161,vi('Lưu','Save'),10,ink,15,'middle')+(pos===3?wire('M345 195L365 168l-3 15 14-2',green):''));
 }else if(noun==='specimen'){
  const fg=pos?'#141413':ink;
  drawing=rect(27,47,406,161,pos?'#faf9f5':panel)+tx(50,100,vi('Báo cáo quý','Quarterly report'),25,fg,28)+
    (pos===3?wire('M50 118H230','#d97757'):'')+'<text x="50" y="154" fill="'+fg+'" style="font-family:'+(pos>=2?'Georgia,serif':'Arial,sans-serif')+'" font-size="17">'+vi('Doanh thu trong quý','Revenue this quarter')+'</text>'+
    tx(50,186,pos>=2?'Arial  /  Georgia':pos?'#141413  /  #faf9f5':'28 pt',30,fg,13);
  if(pos>=2)drawing=drawing.replace('font-size="28"','style="font-family:Arial,sans-serif" font-size="28"');
 }else if(noun==='render-strip'){
  drawing=tx(26,58,pos===3?'out/video.mp4':'Intro',32,accent,16);
  const n=pos<2?1:4;
  drawing+=repeat(n,j=>'<g class="sb-row" style="--i:'+j+'">'+rect(25+j*104,76,n===1?409:97,91,bg,blue,4)+tx(n===1?230:74+j*104,129,pos?'Hello':'Intro',10,ink,n===1?27:17,'middle')+'</g>');
  if(pos>=2)drawing+=wire('M26 185H433',pos===3?green:blue);
 }else if(headline==='seo-publish'&&pos>=3){
  drawing=path('M45 80H413',dim)+circle(87,80,6,blue)+tx(47,61,'main',14,dim)+wire('M87 80C132 80 118 155 170 155H345',green)+circle(172,155,6,green)+tx(146,186,'seo/review-cafe',25,green);
  if(pos>=4)drawing+=circle(250,155,8,green)+tx(250,133,'review-cafe.md',19,ink,14,'middle');
  if(pos===5)drawing+=circle(346,155,16,'#544332')+path('M341 148v14m10-14v14',gold,3)+tx(367,138,'origin',9,dim)+tx(347,205,vi('Chờ xác nhận','Pending approval'),20,gold,14,'middle');
 }else if(headline==='seo-dataforseo'&&pos===2){
  drawing=rect(45,53,370,144,bg,gold,15)+center(88,'needs_approval',30,gold,20)+center(128,vi('Chưa sử dụng tín dụng','No credits used yet'),35,ink)+path('M80 148H380')+center(176,vi('Chỉ tiếp tục khi được phép','Proceed only after approval'),36,green,14);
 }else if(headline==='seo-image-gen'&&pos>0&&pos<4){
  drawing=rect(72,41,316,178,'#e8eee9',blue,4)+tx(90,68,'16:9',6,'#224454',14);
  if(pos>=2)drawing+=repeat(3,j=>'<g class="sb-pin" style="--i:'+j+'">'+path('M'+(239+52*j)+' '+(110-j*13)+'c12 30-17 40-4 75h33c13-35-16-45-4-75Z','#196962',3)+'</g>')+tx(89,146,vi('Tiêu đề','Title'),12,'#224454',16);
  if(pos===3)drawing+=path('M89 158h102m-102 12h69','#546e64');
 }else if(headline==='seo-cluster'&&pos===1){
  drawing=repeat(45,j=>'<g class="sb-pin" style="--i:'+Math.floor(j/5)+'">'+circle(68+(j%9)*40,64+Math.floor(j/9)*29,6,blue)+'</g>')+center(214,vi('45 biến thể','45 variants'),30,green);
 }else if(headline==='seo-cluster'&&pos===2){
  drawing=repeat(5,j=>repeat(9,i=>'<g class="sb-pin" style="--i:'+j+'">'+circle(50+j*84+(i%3)*13,90+Math.floor(i/3)*15,5,[gold,blue,pink,green,'#c3acff'][j])+'</g>')+tx(63+j*84,150,j+1,2,dim,14,'middle'))+center(202,vi('5 cụm theo kết quả trùng nhau','5 groups based on result overlap'),42,green);
 }else if(headline==='seo-cluster'&&pos===5){
  drawing=repeat(6,r=>repeat(6,c=>rect(148+c*28,41+r*28,24,24,!!r!==!!c?green:panel,line,3)))+tx(42,60,vi('Trụ cột','Hub'),10,green)+tx(42,130,vi('Trang con','Spokes'),12,dim)+tx(317,61,'↔',2,green,20);
 }else if(headline==='seo-maps'&&pos===7){
  drawing=repeat(3,j=>circle(122+j*108,115,33,j===1?'#614a2c':'#174a43')+tx(122+j*108,122,['#3','#7','#2'][j],3,j===1?gold:green,21,'middle'))+center(194,vi('2 / 3 điểm  ·  66,7%','2 / 3 points  ·  66.7%'),34,green,22);
 }else if(headline==='seo-flow'&&pos===1){
  drawing=tx(45,74,'references/',36,dim)+wire('M55 83v31h22M91 124v33h28',blue)+tx(88,119,'prompts/',22,blue)+tx(130,163,'find/',15,green,20)+path('M210 154H384',green,2,'scan');
 }else if(noun==='consent'){
  const grid=headline==='seo-maps';
  drawing=rect(40,51,380,159,'#172b3c','#776947',16)+circle(79,88,18,'#594730')+path('M75 81v14M83 81v14',gold,3)+tx(111,94,s.title,34,gold,17)+
    tx(62,134,grid?vi('3 điểm × 1 từ khóa','3 points × 1 keyword'):vi('Ngân sách 5 · Dự toán 8','Budget 5 · Estimate 8'),38,ink,16)+
    tx(62,181,grid?vi('0,03 USD · Chờ đồng ý','$0.03 · Pending approval'):vi('1 trang · 3 tín dụng','1 page · 3 credits'),40,green,17);
 }else if(headline==='seo-posthog'&&pos>=2){
  const values=steps[2].sample.match(/\d+/g).map(Number),peak=Math.max(...values);
  const days=vi(['T2','T3','T4','T5','T6','T7','CN'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
  drawing=path('M25 191H435')+values.map((v,j)=>{
   const x=35+j*57,h=116*v/peak,c=v===peak&&pos===last?green:blue;
   return '<g class="sb-bar" style="--i:'+j+'">'+rect(x,191-h,40,h,panel,c,4)+tx(x+20,181-h,v,5,c,14,'middle')+'</g>'+tx(x+20,214,days[j],4,dim,14,'middle');
  }).join('')+(pos===last?tx(29,52,'Σ '+values.reduce((a,b)=>a+b),10,green,20):'');
 }else if(headline==='seo-maps'&&pos>=2&&noun==='geo'){
  const m=new Map();
  for(const st of steps.slice(0,pos+1))for(const [,lat,lon,rank] of points(textOf(st)))m.set(lat+','+lon,[+lat,+lon,rank]);
  const coords=[...m.values()];
  drawing=rect(17,37,426,179,bg)+repeat(10,j=>path('M'+(23+j*46)+' 38v177',panel,1))+repeat(5,j=>path('M18 '+(45+j*40)+'h424',panel,1));
  drawing+=coords.map(([a,b,r],j)=>{
   const x=230+(b-coords[0][1])*65000,y=128-(a-coords[0][0])*23100,c=r?(+r<=3?green:gold):blue;
   return '<g class="sb-pin" style="--i:'+j+'">'+circle(x,y,20,c+'25')+circle(x,y,6,c)+tx(x,y-16,r?'#'+r:a+', '+b,22,c,14,'middle')+'</g>'
  }).join('');
  if(pos===5)drawing+=path('M230 128L347 70M230 128L87 209',blue,2,'ink-stroke');
  if(pos===last)drawing+=tx(423,203,'SoLV 66.7%',16,green,15,'end');
 }else if(headline==='ffmpeg-skill'&&pos!==1){
  const start=pos<4?10:0,stop=pos<4?35:20,n=pos<4?60:20;
  drawing=tx(27,58,pos<4?'meeting_raw.mp4':'meeting_cut.mp4',32,ink)+tx(427,58,n+' s',9,dim,15,'end')+rect(26,78,408,61,bg)+
   rect(26+408*start/n,78,408*(stop-start)/n,61,'#1a4650',green,4)+repeat(20,j=>path('M'+(30+j*20.8)+' 81v7m0 40v7',dim,1))+
   tx(26+408*start/n,162,start+'s',6,green)+tx(26+408*stop/n,162,stop+'s',6,green,15,'end')+
   center(201,pos>=3?'25 s ÷ 1.25 = 20 s':'35 s − 10 s = 25 s',30,accent,17);
  if(pos>=4)drawing+=rect(122,101,210,21,bg,bg,4)+center(117,vi('Phụ đề','Captions'),22,ink,14);
 }else if(noun==='phone'){
  drawing=rect(37,31,108,194,panel,blue,13)+rect(43,39,96,21,'#51323c',pink)+rect(120,68,19,98,'#51323c',pink)+
   rect(43,173,96,42,'#51323c',pink)+rect(45,69,68,95,'#17493e',green)+tx(79,121,'9:16',6,green,16,'middle')+
   tx(170,74,'0–3 s',10,gold,22)+words(pos===last?sample:vi('Vùng xanh dành cho tiêu đề và phụ đề. Tránh các nút điều khiển.','Keep text inside the green area and away from the controls.'),170,108,31,5);
 }else if(noun==='dialogue'){
  drawing=circle(51,77,19,panel)+circle(51,71,5,blue)+path('M42 86q9-15 18 0',blue)+
   rect(83,47,351,164,bg,blue,16)+tx(105,79,vi('Người dùng','User'),22,blue,14)+words(sample,105,109,37,5);
 }else if(noun==='checklist'||noun==='fields'){
  const parts=sample.replace(/^.*?(?=1[.)] )/,'').split(/\s*\[[xX ✓]\]\s*|(?:^|\s)\d+[.)]\s+|[;|\n]/).map(x=>x.trim()).filter(Boolean);
  drawing=page(s.title,list(parts.length>1?parts:rowItems,(part,j)=>{
   const y=97+j*34,at=part.search(/[:=]/);
   return '<g class="sb-row" style="--i:'+j+'">'+(noun==='checklist'?circle(56,y-5,11,panel)+tx(56,y,j+1,2,accent,14,'middle')+tx(80,y,part,38,ink,14):
    at>0&&at<20?tx(46,y,part.slice(0,at),18,dim,14)+tx(200,y,part.slice(at+1).trim(),27,accent,14):tx(45,y,part,45,shade(part),14))+path('M46 '+(y+8)+'H411',line,1)+'</g>';
  }));
 }else if(noun==='delta'&&amounts.length>=2){
  const m=sample.match(/(?:from|was|từ|là)\s+(\d+(?:[.,]\d+)?)[^,;]{0,14}(?:to|sang|lên|xuống|còn|thành|đến)\s+(\d+(?:[.,]\d+)?)/i);
  if(m){
   const nums=m.slice(1).map(t=>Number(t.replace(',','.'))),mx=Math.max(...nums,1);
   drawing=path('M43 188H415')+nums.map((v,i)=>{
    const x=120+i*220,y=184-112*v/mx;
    return rect(x-42,y,84,188-y,panel,i?green:blue,5)+tx(x,y-9,m[i+1],12,i?green:blue,19,'middle')+tx(x,211,i?vi('Sau','After'):vi('Trước','Before'),10,dim,14,'middle')
   }).join('')+wire('M164 '+(184-112*nums[0]/mx)+'L296 '+(184-112*nums[1]/mx),gold)
  }else drawing=page(s.title,article());
 }else if(noun==='markup'){
  const factsInOrder=facts.filter(x=>x[0].length>1).slice(0,5);
  const text=lines(sample,44,factsInOrder.length>=5?3:4);
 
  drawing=text.map((t,j)=>tx(26,59+j*23,t,44,ink,15)).join('');
  const values=factsInOrder.length?factsInOrder:facts.slice(0,4);
  const lanes=values.length<=2?1:2;
  const width=399/lanes;
  drawing+=values.map(([term,from],j)=>{
   const x=32+j%lanes*width,y=197-(Math.ceil(values.length/lanes)-1-Math.floor(j/lanes))*26;
   const c=from>=0?blue:green;
   return '<g class="sb-row" style="--i:'+j+'">'+circle(x,y-5,4,c)+tx(x+12,y,term,lanes===1?43:21,c,14)+'</g>'
  }).join('');
  const top=197-(Math.ceil(values.length/lanes)-1)*26;
  drawing+=path('M26 '+(top-21)+'H428',line,1);
 }else if(headline==='custom-field-population'&&pos===last){
  const fields=sample.replace(/^[^:]+:\s*/,'').split(';').map(t=>t.trim().split(/:\s*/));
  drawing=page(s.title,list(fields,([k,t],i)=>tx(45,98+i*32,k,13,dim,14)+tx(164,98+i*32,t,32,shade(t),14)+path('M45 '+(106+i*32)+'H412',line,1)));
 }else if(headline==='n8n-toolkit'&&pos>=2){
  drawing=rect(20,101,98,48,panel,blue)+tx(69,130,'Typeform',12,ink,14,'middle')+wire('M118 125h46',blue)+path('M164 125l47-45 47 45-47 45Z',green)+tx(211,130,'Email?',8,green,14,'middle')+
   wire('M258 125Q283 125 283 83H319',green)+path('M258 125Q283 125 283 176H319',line)+circle(319,83,5,green)+circle(319,176,5,dim)+
   tx(332,88,vi('Hợp lệ','Verified'),15,green,14)+tx(332,181,vi('Báo lỗi','Error'),15,dim,14)+center(214,pos===last?'workflow-blueprint.md':frames[0][lang][0]?.[0],45,blue,14);
 }else if(headline==='webapp-testing'&&pos===last){
  const message=atoms.sort((a,b)=>b.length-a.length)[0]||sample;
  drawing=rect(24,39,412,177,bg)+dots(46,59)+path('M25 78H435')+circle(76,142,21,'#144b43')+wire('M65 141l8 8 14-16',green)+words(message,116,121,35,4,green);
 }else if(headline==='ebay-seo'&&pos===1){
  const original=frames[0][lang][0]?.[0]||textOf(steps[0]);
  const tags=atoms.slice(0,3).sort((a,b)=>original.toLowerCase().indexOf(a.toLowerCase())-original.toLowerCase().indexOf(b.toLowerCase()));
  drawing=center(65,original,54,ink,15)+list(tags,(tag,j)=>{
   const x=85+145*j,tone=[blue,gold,green][j];
   return wire('M230 80C230 109 '+x+' 104 '+x+' 142',tone)+circle(x,142,5,tone)+tx(x,170,tag,18,tone,14,'middle');
  });
 }else if(headline==='ebay-seo'&&pos===2){
  const original=frames[0][lang][0]?.[0]||textOf(steps[0]);
  const brand=original.match(/De.Longhi/i)?.[0],model=original.match(/ECAM\d+/i)?.[0];
  drawing=page(s.title,tx(46,109,vi('Hãng','Brand'),18,dim)+tx(220,109,brand,22,green)+path('M46 123h355')+tx(46,150,vi('Mã sản phẩm','Model'),20,dim)+tx(220,150,model,22,green)+path('M46 164h355')+tx(46,190,vi('Thông số khác','Other details'),20,dim)+tx(220,190,'…',3,gold));
 }else if(headline==='image-edit'&&/bicycle|bike/i.test(steps===record.written.en.steps?steps[0].sample:record.written.en.steps[0].sample)){
  const paint=pos<2?pink:blue;
  drawing=rect(30,40,400,180,bg)+path('M50 187H410',line,4)+[157,301].map(x=>'<circle cx="'+x+'" cy="149" r="37" stroke="'+dim+'" fill="none" stroke-width="4"/>').join('')+
   path('M157 149L208 146 187 96 157 149 208 146 275 96 187 96M301 149L265 76H284M187 96L181 82M166 82H196',paint,6)+circle(208,146,8,paint);
  if(pos===1)drawing+=path('M99 100V59h48m151 0h57v41M99 162v40h48m151 0h57v-40',gold);
  if(pos>=2)drawing+=rect(216,99,30,13,blue,blue,2)+path('M231 99l-6 7h10l-5 6',bg);
 }else if(headline==='seo-cluster'&&pos>=4){
  const topic=vi('Bóng đá chuyên nghiệp','Professional football');
  const raw=steps[2].sample;
  const n=Math.min(10,Number(raw.match(/(\d+)\s*(?:cụm|(?:main )?clusters?)/i)?.[1]||0));
  if(n){
   drawing=repeat(n,j=>{const t=j*2*Math.PI/n-1.57,x=230+152*Math.cos(t),y=133+77*Math.sin(t);
    return wire('M230 138L'+x+' '+y,j===0&&pos===4?gold:blue)+circle(x,y,15,panel)+tx(x,y+5,j+1,2,j===0&&pos===4?gold:green,14,'middle')});
   drawing+=rect(118,115,224,46,bg,blue)+center(144,topic,27,ink,15);
  }else drawing=page(s.title,article());
 }else if(headline==='humanizer'&&frames[0][lang].length){
  const edits=frames[1][lang].map(x=>x[0]);
  const original=frames[0][lang].map(x=>x[0]).sort((a,b)=>b.length-a.length)[0];
  const copy=pos<2?original:sample.replace(/^[^:]+:\s*/,'');
  drawing=rect(24,36,412,187,bg)+path('M44 52V206',pos<2?pink:green,3)+
   lines(copy,42,6).map((t,i)=>tx(59,69+i*24,t,42,edits.some(x=>t.includes(x))&&pos===1?pink:ink,15)).join('');
  if(pos===1)drawing+=list(edits,(x,i)=>tx(59,177+21*i,'− '+x,41,pink,14),2);
 }else if(headline==='markitdown'){
  const file=frames[0][lang][0]?.[0]||headline;
  if(pos<3){
   const documents=pos===2?uniq([file,...atoms]):[value];
   drawing=list(documents,(name,i)=>{const x=230-53*Math.min(documents.length,4)+106*i;
    return path('M'+x+' 59h60l24 24v87h-84Z m60 0v24h24',i===0&&pos===0?pink:green)+tx(x+42,124,pos?'# MD':'PDF',6,accent,19,'middle')+tx(x+42,197,name,documents.length>1?13:38,ink,13,'middle')});
  }else drawing=page(frames[1][lang][0]?.[0]||headline,article());
 }else if(noun==='geo'&&points(sample).length){
  const coords=new Map();
  for(const step of steps.slice(0,pos+1))for(const [,lat,lon,rank] of points(textOf(step)))coords.set(lat+','+lon,[+lat,+lon,rank]);
  const data=[...coords.values()],scale=(a,k)=>{const b=data.map(x=>x[k]);return b.length===1?.5:(a-Math.min(...b))/(Math.max(...b)-Math.min(...b)||1)};
  drawing=rect(21,38,418,185,bg)+repeat(9,i=>path('M'+(40+i*46)+' 39v182',panel,1))+repeat(5,i=>path('M22 '+(51+i*39)+'h416',panel,1));
  for(const [lat,lon,rank] of data){
   const x=98+scale(lon,1)*264,y=184-scale(lat,0)*115;
   drawing+=circle(x,y,rank?24:13,rank?'#195549':'#204269')+circle(x,y,5,rank?green:blue)+tx(x,y-13,rank?'#'+rank:lat+', '+lon,22,ink,13,'middle');
  }
 }else if(noun==='game'){
  drawing=path('M18 162H154V215M316 215V144H442',blue,4)+wire('M104 145Q225 -32 351 127',green);
  const t=pos/last,x=104+247*t,y=145*(1-t)**2-64*t*(1-t)+127*t*t;
  drawing+=rect(x-9,y-19,18,18,gold,gold,4)+path('M155 175v8h55v-8',gold)+tx(157,204,atoms.find(x=>/ms/.test(x))||s.title,20,gold);
 }else if(noun==='particles'){
  const pts=Array.from({length:26},(_,i)=>[230+175*Math.cos(i*2.4)*Math.sqrt(i/26),130+100*Math.sin(i*2.4)*Math.sqrt(i/26)]);
  drawing=pts.map(([x,y],i)=>pts.slice(0,i).map(([u,v])=>Math.hypot(x-u,y-v)<77?wire('M'+x+' '+y+'L'+u+' '+v,line):'').join('')+circle(x,y,4,i%3?blue:pink)).join('');
 }else if(noun==='listing'&&headline==='ebay-seo'){
  const original=frames[0][lang][0]?.[0]||textOf(steps[0]);
  const result=pos===last?sample.replace(/^[^:]{1,48}:\s*/,'').split('. ')[0]:original;
  const added=result.split(/\s+/).filter(t=>/[\p{L}\d]/u.test(t)&&!original.toLowerCase().includes(t.toLowerCase().replace(/[.,;]$/,'')));
  drawing=page(vi('Tiêu đề sản phẩm','Product title'),words(result,52,98,42,3)+path('M53 160h352')+tx(54,189,added.length?'+ '+added.join(' '):s.title,40,accent));
 }else if(noun==='listing'){
  drawing=rect(24,44,412,169,bg)+rect(39,63,103,130,panel)+path('M54 161l23-30 18 19 11-15 24 26Z',blue)+circle(104,103,11,gold)+words(sample,157,86,31,5);
 }else if(noun==='palette'&&palette.length){
  const w=390/Math.min(palette.length,5);
  drawing=list(palette,(t,i)=>rect(35+w*i,66,w-4,98,t,t,6)+tx(35+w*(i+.5),188,t,8,ink,14,'middle'),5);
 }else if(noun==='film'||noun==='sound'){
  const stamps=sample.match(/\b\d+(?:[.,:]\d+)*(?:s\b|\s*(?:giây|phút|seconds?|fps|frames?))/gi)||[];
  const chunks=phrases.length>1?phrases:terms;
  const strip=chunks.slice(0,5),sum=strip.reduce((n,t)=>n+t.length,0);
  let x=23;
  drawing=path('M23 175H437',line)+repeat(21,i=>path('M'+(23+i*20.7)+' 174v'+(i%5?5:12),dim,1));
  for(const t of strip){
   const w=414*(.55/strip.length+.45*t.length/Math.max(1,sum));
   drawing+=rect(x,70,w-3,80,panel,shade(t),4)+tx(x+8,112,t,Math.max(3,Math.floor((w-12)/8)),ink,14);
   x+=w;
  }
  drawing+=wire('M'+(23+414*pos/last)+' 50v130',pink)+tx(24,210,stamps.join(' · ')||s.title,46,accent);
 }else if(noun==='git'||noun==='circuit'){
  drawing=wire('M28 84H430',blue)+wire(noun==='git'?'M100 84C140 84 120 161 170 161H303Q359 161 359 84':'M28 161H430',green);
  const labels=uniq([...old,...terms]).slice(-4);
  drawing+=list(labels,(t,i)=>{const x=64+i*104,y=i===1||i===2?161:84;return (noun==='git'?circle(x,y,7,i===labels.length-1?accent:blue):rect(x-18,y-17,36,34,bg,accent,3)+tx(x,y+5,t,3,ink,14,'middle'))+tx(x,y+36,t,12,ink,13,'middle')});
 }else if(noun==='receipt'||noun==='plot'||op==='measure'&&amounts.length){
  if(percent.length&&noun!=='receipt'){
   drawing=list(percent,(t,i)=>{const y=57+42*i,n=parseFloat(t.replace(',','.'));return tx(25,y+6,t,10,green,16)+rect(116,y-6,315,13,panel,line)+rect(116,y-6,3.15*n,13,green,green,5)});
  }else if(amounts.length){
   drawing=page(s.title,list(amounts,(t,i)=>{
    const y=96+i*33,at=sample.indexOf(t),context=sample.slice(0,at).split(/[,;:\n]/).at(-1).trim().slice(-25)||sample.slice(at+t.length).split(/[,;.]/)[0].trim();
    return tx(46,y,context||s.title,26,dim,14)+tx(414,y,t,16,accent,16,'end')+path('M46 '+(y+8)+'H414',line,1)
   }));
  }else drawing=page(s.title,article());
 }else if(noun==='calendar'&&dates.length){
  const datesInOrder=uniq(dates);
  drawing=rect(26,51,408,157,bg)+path('M26 87H434M90 39v26M370 39v26',blue,4)+center(75,s.title,34,ink,14)+list(datesInOrder,(d,i)=>{
   const x=40+i*380/Math.min(4,datesInOrder.length);
   return rect(x,110,365/Math.min(4,datesInOrder.length),67,panel,blue)+tx(x+10,149,d,14,green,15);
  });
 }else if(noun==='grid'||noun==='calendar'){
  const rows=(noun==='calendar'&&dates.length?dates:rowItems).slice(0,5),slots=Math.max(1,rows.length),h=Math.min(39,155/slots);
  drawing=rect(24,42,412,34+h*slots,bg)+rect(24,42,412,34,panel)+tx(39,64,s.title,40,blue);
  drawing+=list(rows,(t,i)=>{const y=76+h*i;return path('M24 '+y+'H436M76 '+y+'v'+h,line,1)+tx(39,y+h*.67,String(i+1).padStart(2,'0'),3,dim,13)+tx(89,y+h*.67,t,38,shade(t),14)},5);
 }else if(noun==='terminal'||noun==='code'){
  const content=sample.split(/\n|;\s+/).flatMap(t=>lines(t,43,5)).slice(0,5);
  drawing=page(noun==='terminal'?'›_  '+headline:atoms.find(t=>/\.\w{1,5}$/.test(t))||s.title,
   list(content,(t,i)=>tx(44,96+25*i,noun==='terminal'?'›':i+1,3,dim,14)+tx(71,96+25*i,t,42,i===content.length-1?accent:ink,14),5)+dots(380,55));
 }else if(noun==='web'||noun==='query'){
  const field=atoms.find(x=>x.startsWith('http'))||(noun==='web'?headline:quoted);
  drawing=rect(20,37,420,183,bg)+dots(42,58)+path('M21 78h418')+rect(88,45,336,25,panel,line,12)+tx(101,62,field,39,blue,13);
  if(noun==='query')drawing+=circle(55,119,13,'none')+path('M65 129l11 11M65 119a12 12 0 1 1-24 0a12 12 0 1 1 24 0',accent,3)+words(other.join(' · ')||sample,94,118,37,4);
  else drawing+=words(terms.at(-1),42,109,42,3)+rect(42,176,Math.min(346,55+7*s.title.length),28,'#16483f',green)+tx(54,195,s.title,39,green,13);
 }else if(noun==='mail'){
  drawing=rect(25,46,408,158,bg,blue,10)+path('M26 48l203 106 202-106M26 203l126-86m279 86-126-86',line)+rect(58,61,344,117,panel,line)+words(sample,77,88,37,4);
 }else if(noun==='slides'||noun==='lens'||noun==='palette'){
  drawing=rect(52,55,356,153,panel,line,3)+path('M34 72V38h36m320 0h36v34M34 190v34h36m320 0h36v-34',accent,3);
  if(noun==='slides')drawing+=tx(76,87,s.title,33,blue,17)+path('M76 101H382')+words(sample,76,127,36,3);
  else drawing+=words(keyphrase,78,98,35,3)+tx(78,183,other.join(' • ')||s.title,35,gold,14);
 }else if(['split','join','network','tree','group','link','contrast','sort','filter'].includes(noun)||['split','join','group','filter','sort'].includes(op)){
  const labels=uniq([...rowItems,...other]).slice(0,5),n=labels.length,reverse=op==='join'||noun==='join';
  const anchor=reverse?398:58,edge=reverse?231:191,hub=reverse?390:70;
  drawing=circle(anchor,128,11,accent)+list(labels,(t,i)=>{
   const y=128+(i-(n-1)/2)*Math.min(39,151/Math.max(1,n-1));
   return wire('M'+hub+' 128C'+(hub+edge)/2+' 128 '+(hub+edge)/2+' '+y+' '+edge+' '+y,shade(t))+circle(edge,y,4,shade(t))+tx(reverse?edge-9:edge+9,y+5,t,reverse?25:28,ink,14,reverse?'end':'start')
  },5)+lines(reverse?s.title:old.at(-1)||headline,14,3).map((t,j)=>tx(reverse?390:63,160+j*16,t,14,dim,12,'middle')).join('');
 }else if(noun==='repeat'||op==='repeat'){
  drawing=wire('M73 71a56 56 0 1 1-33 92M73 71l-14-6m14 6-10 12',green)+tx(91,135,amounts[0]||'↻',7,green,21,'middle')+words(sample,176,84,30,5);
 }else if(noun==='review'||noun==='gate'||op==='gate'||noun==='pick'){
  drawing=path('M72 72l50 55-50 55-50-55Z',gold)+tx(72,137,'?',1,gold,28,'middle')+wire('M122 127H160',accent)+words(sample,175,83,31,5);
 }else if(noun==='edit'&&old.length&&fresh.length&&/replace|rename|instead of|from .+ to |thay thế|đổi tên|từ .+ sang /i.test(sample)){
  drawing=page(s.title,tx(44,105,'−',1,pink,20)+words(old.at(-1),70,105,39,2,pink)+path('M45 144H410')+tx(44,170,'+',1,green,20)+words(fresh.join(' · '),70,170,39,2,green));
 }else if(noun==='tune'||op==='tune'){
  drawing=list(rowItems,(t,i)=>{const y=62+i*44;return tx(28,y,t,48,ink,14)+path('M30 '+(y+13)+'H423',line,3)+circle(31,y+13,4,blue)+circle(423,y+13,4,accent)});
 }else if(['note','take','finish','compose','trace','seek','extract','run','edit','send','measure','link'].includes(noun)){
  const input=op==='take',out=op==='finish',inspect=['review','extract','seek','pick'].includes(op);
  const chunks=lines(sample,40,5),height=chunks.length*25+38,top=130-height/2;
  const gutter=inspect?54:42;
  drawing=rect(23,top,414,height,bg,line,10);
  if(input)drawing+=path('M40 '+(top+height)+'l-10 13 37-13',line);
  if(out)drawing+=path('M400 '+top+'v21h35',green)+path('M401 '+top+'l34 21',green);
  if(op==='send')drawing+=wire('M315 41L427 28l-27 21-10-10-75 2',blue);
  const fragments=chunks.map((t,j)=>{
   const y=top+30+j*25;
   const fields=atoms.filter(a=>a.length>1&&t.includes(a));
   const hit=fields.sort((a,b)=>b.length-a.length)[0];
   if(!hit)return tx(gutter,y,t,40,ink,15);
   const begin=t.indexOf(hit),before=t.slice(0,begin),after=t.slice(begin+hit.length);
   return '<text x="'+gutter+'" y="'+y+'" fill="'+ink+'" font-size="15">'+escape(before)+'<tspan font-weight="650" fill="'+shade(hit)+'" text-decoration="underline">'+escape(hit)+'</tspan>'+escape(after)+'</text>'+
    (inspect?circle(39,y-5,4,shade(hit)):'');
  });
  drawing+=fragments.join('');
  if(inspect)drawing+=scan(40,top+9,371);
  if(op==='compose'||op==='edit')drawing+=path('M405 '+(top+height-20)+'l15-15 5 5-15 15-9 4Z',gold);
  if(op==='run'||op==='link')drawing+=wire('M35 '+(top+height+7)+'h385',accent);
 }else{
  drawing=page(s.title,article()+(['review','extract','seek'].includes(op)?scan(48,102,355):''));
 }
 const carried=seen.filter(t=>t.length>2&&!/^(?:kết quả|yêu cầu|hệ thống|tiêu đề|tôi muốn|the user|the result|trong dự án|người dùng|the final|bản xem trước)$/i.test(t)).slice(0,3);
 const evidence=carried.length?vi('Từ bước trước','Carried forward')+' · '+carried.join(' · '):'';
 const svg='<svg data-action="'+escape(op)+'" class="sb-engraving" viewBox="0 0 460 238" role="img" aria-label="'+escape(s.title)+'">'+title+tx(441,22,(pos+1)+' / '+steps.length,8,dim,14,'end')+drawing+'</svg>';
 return svg+(evidence?'<div class="sb-evidence">'+escape(evidence)+'</div>':'');
};

// Retain the visual position of recurring evidence across adjacent steps.
window.captureDrawing = function(host){
 if(!host||!window.matchMedia('(prefers-reduced-motion:no-preference)').matches)return;
 const root=host.querySelector('.sb-engraving');
 if(!root)return;
 const old=new Map();
 const labels=svg=>svg.querySelectorAll('text:not(:nth-of-type(-n+2)), tspan');
 for(const node of labels(root)){
  const t=node.textContent.trim();
  if(t.length<3||t.includes('…'))continue;
  old.set(t,old.has(t)?null:node.getBoundingClientRect());
 }
 return ()=>{
  const next=host.querySelector('.sb-engraving');
  if(!next)return;
  for(const label of labels(next)){
   const start=old.get(label.textContent.trim());
   if(!start||!label.animate||label.children.length)continue;
   const box=label.getBoundingClientRect(),scale=next.getBoundingClientRect().width/460;
   if(!scale)continue;
   const dx=(start.left-box.left)/scale,dy=(start.top-box.top)/scale;
   if(Math.abs(dx)+Math.abs(dy)<9||Math.abs(dy)>215||Math.abs(dx)>360)continue;
   label.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:.55},{transform:'none',opacity:1}],
     {duration:490,easing:'cubic-bezier(.2,.76,.2,1)'});
  }
 };
};
