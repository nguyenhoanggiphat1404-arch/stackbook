// Each illustration is scoped to a reviewed Community entry. All data is illustrative.
(() => {
const scenes=new Map();
const register=(ids,fn)=>ids.forEach(id=>scenes.set('community:'+id,fn));
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
const appear=el=>{if(motion())el.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})};
const replay=t=>'<button class="st-rewind" type="button">↺ '+t('Làm lại','Reset')+'</button>';
register(['gh:anthropics/skills/xlsx','document-processing/xlsx'],(el,t)=>{
 const names=t(['Cà phê','Trà đào','Ca cao'],['Coffee','Peach tea','Cocoa']);
 const prices=[32,45,38],qty=[5,2,3];
 const money=n=>new Intl.NumberFormat('vi-VN').format(n*1000)+' ₫';
 el.innerHTML='<h2>'+t('Tạo bảng tính tự cập nhật kết quả khi số liệu thay đổi','Build a spreadsheet that recalculates as values change')+'</h2><div class="st-book"><div class="st-fx"><b>D5</b><em>ƒx</em><code>=SUM(D2:D4)</code></div><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><th>1</th>'+t(['Đồ uống','Số ly','Đơn giá','Thành tiền'],['Drink','Cups','Unit price','Sales']).map(x=>'<td>'+x+'</td>').join('')+'</tr>'+names.map((name,i)=>'<tr><th>'+(i+2)+'</th><td>'+name+'</td><td><input aria-label="'+name+'" min="0" max="999" type="number" value="'+qty[i]+'"></td><td>'+money(prices[i])+'</td><td><output></output></td></tr>').join('')+'<tr><th>5</th><td colspan="3">'+t('Tổng doanh thu','Total sales')+'</td><td><output></output></td></tr></tbody></table></div><p>'+t('Sửa ô màu xanh. Bảng nhân số ly với đơn giá rồi cộng ba dòng.','Edit a blue cell. The sheet multiplies cups by price and adds the three rows.')+'</p>';
 const out=el.querySelectorAll('output'),fields=el.querySelectorAll('input');
 function update(i){
  const value=fields[i].valueAsNumber;
  if(!fields[i].validity.valid||!Number.isInteger(value)){out[i].textContent='—';out[3].textContent=t('Kiểm tra số ly','Check cups');return}
  qty[i]=value;out[i].textContent=money(value*prices[i]);
  if([...fields].every(f=>f.value!==''&&f.validity.valid))out[3].textContent=money(qty.reduce((sum,n,k)=>sum+n*prices[k],0));
  appear(out[3]);
 }
 fields.forEach((f,i)=>{f.oninput=()=>update(i);update(i)});
});
register(['productivity/invoice-organizer'],(el,t)=>{
 const fields=t(['Ngày mua','Cửa hàng','Mặt hàng'],['Date','Vendor','Item']);
 const vals=['18/12/2026','Mây Studio',t('Giấy A4','A4 paper')],parts=['2026-12-18',vals[1],vals[2]];
 const chosen=new Set();
 el.innerHTML='<h2>'+t('Biến ảnh hóa đơn thành tệp dễ tìm','Give a scanned receipt a searchable name')+'</h2><div class="st-desk"><div class="st-slip"><small>IMG_4821.pdf</small><strong>'+t('HÓA ĐƠN','RECEIPT')+'</strong>'+fields.map((x,i)=>'<button><span>'+x+'</span><b>'+vals[i]+'</b></button>').join('')+'<hr><b>'+t('Tổng','Total')+'　86.000 ₫</b><div class="st-barcode"></div></div><div class="st-archive"><div class="st-folder">2026 / 12</div><output></output><p aria-live="polite"></p>'+replay(t)+'</div></div>';
 const rows=el.querySelectorAll('.st-slip button'),out=el.querySelector('output');
 function refresh(){
  rows.forEach((b,i)=>b.setAttribute('aria-pressed',chosen.has(i)));
  out.textContent=chosen.size?parts.map((s,i)=>chosen.has(i)?s:'___').join(' · ')+'.pdf':'IMG_4821.pdf';
  if(chosen.size===3)out.textContent=parts[0]+' '+parts[1]+t(' - Hóa đơn - ',' - Invoice - ')+parts[2]+'.pdf';
  el.querySelector('p').textContent=chosen.size===3?t('Đã đặt tên theo hóa đơn và xếp vào tháng 12.','Named from the receipt and filed under December.'):t('Chạm vào ngày, cửa hàng và mặt hàng trên hóa đơn.','Tap the date, vendor and item on the receipt.');
  const folder=el.querySelector('.st-folder');
  folder.textContent=chosen.has(0)?'2026 / 12':t('Chưa rõ ngày','Date unknown');
  folder.classList.toggle('filed',chosen.size===3);appear(out);
 }
 rows.forEach((b,i)=>b.onclick=()=>{chosen.has(i)?chosen.delete(i):chosen.add(i);refresh()});
 el.querySelector('.st-rewind').onclick=()=>{chosen.clear();refresh()};refresh();
});
register(['productivity/file-organizer'],(el,t)=>{
 const labels=t(['Tải xuống','Ảnh','Tài liệu'],['Downloads','Photos','Documents']);
 const files=t(['hoàng-hôn.jpg','ghi-chú.pdf','hoàng-hôn (1).jpg','kế-hoạch.docx'],['sunset.jpg','notes.pdf','sunset (1).jpg','plan.docx']);
 el.innerHTML='<h2>'+t('Dọn thư mục mà vẫn giữ bản trùng','Tidy the folder without losing duplicates')+'</h2><div class="st-files">'+labels.map((s,i)=>'<div><strong>'+s+'</strong><div class="st-bin">'+(i?'':files.map((f,j)=>'<button data-file="'+j+'"><i>'+(j%2?'Aa':'◒')+'</i>'+f+'</button>').join(''))+'</div></div>').join('')+'</div><p aria-live="polite"></p><button class="st-accept"></button>';
 const bins=el.querySelectorAll('.st-bin'),items=[...el.querySelectorAll('[data-file]')],ok=el.querySelector('.st-accept'),msg=el.querySelector('p');
 let sorted=false;
 function hint(i){
  items.forEach((b,j)=>b.setAttribute('aria-pressed',j===i||(i%2===0&&j%2===0)));
  msg.textContent=i%2===0?t('Hai ảnh giống hệt nhau. Giữ cả hai và chuyển vào Ảnh?','Two identical photos. Keep both and move them to Photos?'):t('Tệp này sẽ chuyển vào Tài liệu. Chưa có gì được di chuyển.','This file belongs in Documents. Nothing has moved yet.');
 }
 items.forEach((b,i)=>b.dataset.kind=i%2?'doc':'photo');
 items.forEach((b,i)=>b.onclick=()=>{if(!sorted)hint(i)});
 function move(){
  const prev=items.map(b=>b.getBoundingClientRect());sorted=!sorted;
  items.forEach((b,i)=>{bins[sorted?1+i%2:0].append(b);b.disabled=sorted;b.setAttribute('aria-pressed',false)});
  items.forEach((b,i)=>{const pos=b.getBoundingClientRect();if(motion())b.animate([{transform:'translate('+(prev[i].left-pos.left)+'px,'+(prev[i].top-pos.top)+'px)'},{transform:'none'}],{duration:520,delay:i*65,fill:'backwards',easing:'ease-in-out'})});
  msg.textContent=sorted?t('Đã xếp 4 tệp. Hai ảnh vẫn còn nguyên.','Four files sorted. Both photos are still here.'):t('Chọn một tệp để xem đề xuất trước khi duyệt.','Select a file to preview its destination.');
  ok.textContent=sorted?t('↶ Hoàn tác','↶ Undo'):t('Duyệt và xếp 4 tệp','Approve and move 4 files');
 }
 ok.onclick=move;ok.textContent=t('Duyệt và xếp 4 tệp','Approve and move 4 files');hint(0);
});
register(['creative-design/algorithmic-art'],(el,t)=>{
 el.innerHTML='<h2>'+t('Tạo tranh bằng các quy luật toán học','Generate art from mathematical rules')+'</h2><div class="st-ink"><svg viewBox="0 0 800 310" role="img" aria-label="'+t('Sóng màu','Colour waves')+'"></svg><div><button aria-label="'+t('Mẫu trước','Previous seed')+'">←</button><output></output><button aria-label="'+t('Mẫu sau','Next seed')+'">→</button><label>'+t('Độ uốn','Bend')+' <input type="range" value="54" min="0" max="90"></label></div></div><p>'+t('Kéo trên tranh để uốn sóng. Quay lại cùng số mẫu và độ uốn để dựng lại đúng bức tranh.','Drag across the artwork to bend the waves. Return to the same seed and bend to reproduce the drawing.')+'</p>';
 const svg=el.querySelector('svg'),slider=el.querySelector('input'),buttons=el.querySelectorAll('button');
 let seed=42;
 function paint(){
  let k=seed;const rnd=()=>((k=Math.imul(k,1664525)+1013904223>>>0)/4294967296);
  const phase=rnd()*90,freq=85+rnd()*85,hue=Math.floor(rnd()*360),bend=Number(slider.value);
  svg.innerHTML=Array.from({length:68},(_,i)=>{
   let line='';
   for(let x=-10;x<=810;x+=5){const y=58+i*2.9+bend*.62*(.68*Math.sin(x/freq+i*.045+phase)+.32*Math.sin(x/52-i*.04+phase));line+=(x===-10?'M':'L')+x+' '+y.toFixed(1)}
   return '<path d="'+line+'" stroke="hsl('+((hue+i*1.8)%360)+' 85% 70%)"/>';
  }).join('');
  el.querySelector('output').textContent=t('Mẫu ','Seed ')+seed;
 }
 function drag(e){const b=svg.getBoundingClientRect();slider.value=Math.round(90*(e.clientX-b.left)/b.width);paint()}
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);drag(e)};
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))drag(e)};
 slider.oninput=paint;
 buttons.forEach((b,i)=>b.onclick=()=>{seed=Math.max(1,seed+(i?1:-1));paint();appear(svg)});paint();
});
register(['gh:anthropics/skills/pptx'],(el,t)=>{
 el.innerHTML='<h2>'+t('Tìm phần chữ bị cắt trên trang chiếu','Spot the clipped text on the slide')+'</h2><div class="st-slide"><small>01 / 05　•　'+t('BÁO CÁO QUÝ','QUARTERLY REPORT')+'</small><strong>'+t('Doanh thu tháng 3 cao nhất','Sales peaked in March')+'</strong><button aria-expanded="false">'+t('Doanh thu tăng 32% so với tháng 2 nhờ khách quay lại.','Sales rose 32% from February as more customers returned.')+'</button><div>'+[42,65,85.8].map((n,i)=>'<i style="height:'+n+'%"><b>'+[420,650,858][i]+'</b><span>'+t('Tháng ','Month ')+(i+1)+'</span></i>').join('')+'</div></div><p aria-live="polite"></p>';
 const box=el.querySelector('button'),msg=el.querySelector('p');
 function check(fixed){
  box.setAttribute('aria-expanded',fixed);
  msg.textContent=fixed?t('Đã nới khung chữ. Kiểm tra lại bản trình chiếu để đảm bảo cả câu hiện đủ và không che biểu đồ.','The text box is larger. Check the rendered slide for clipping and chart overlap.'):t('Bấm vào dòng bị cắt để nới khung mà vẫn giữ nguyên cỡ chữ.','Click the clipped sentence to enlarge its box without shrinking the type.');
 }
 box.onclick=()=>check(box.getAttribute('aria-expanded')!=='true');check(false);
});
register(['gh:nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max','creative-design/ui-ux-pro-max'],(el,t)=>{
 el.innerHTML='<h2>'+t('Rà soát và cải thiện giao diện ứng dụng','Review and improve an app interface')+'</h2><div class="ux-audit"><div class="st-phone"><div class="st-ear"></div><small>'+t('THƯ VIỆN','LIBRARY')+'</small><div class="st-album playing"></div><button class="ux-title" aria-pressed="false">'+t('Mưa đầu mùa','First rain')+'</button><div class="st-player"><span>◀</span><button class="playing" aria-label="'+t('Tạm dừng','Pause')+'">Ⅱ</button><span>▶</span></div><output></output><label>'+t('Kích thước nút','Button size')+'<input type="range" min="22" max="64" value="28"></label></div><aside><b></b><div></div><div></div></aside></div><p aria-live="polite"></p>';
 const btn=el.querySelector('.st-player button'),size=el.querySelector('input'),msg=el.querySelector('p'),title=el.querySelector('.ux-title'),checks=el.querySelectorAll('aside div');
 function draw(){
  const n=Number(size.value),clear=title.getAttribute('aria-pressed')==='true';
  btn.style.width=btn.style.height=n+'px';
  el.querySelector('output').textContent=n+' × '+n+' px';
  el.querySelector('aside b').textContent=(Number(clear)+Number(n>=44))+' / 2 '+t('điểm đã sửa','issues fixed');
  checks[0].textContent=clear?t('✓ Tên bài hát dễ đọc','✓ Legible song title'):t('Chữ mờ. Chạm vào tên bài hát để tăng độ tương phản.','Low contrast. Tap the song title to brighten it.');
  checks[1].textContent=n>=44?t('✓ Nút đủ lớn để chạm','✓ Large enough to tap'):t('Nút nhỏ. Kéo thanh dưới nút phát lên ít nhất 44 px.','Small target. Drag the slider below Play to at least 44 px.');
  msg.textContent=clear&&n>=44?t('Thử bấm nút giữa để dừng và phát lại đĩa.','Try the middle control to stop and restart the record.'):t('Sửa trực tiếp trên máy nghe nhạc.','Make changes directly on the player.');
  el.querySelector('.st-phone').classList.toggle('st-ready',n>=44);
 }
 title.onclick=()=>{title.setAttribute('aria-pressed',title.getAttribute('aria-pressed')!=='true');draw()};
 btn.onclick=()=>{const on=btn.classList.toggle('playing');btn.textContent=on?'Ⅱ':'▶';btn.setAttribute('aria-label',on?t('Tạm dừng','Pause'):t('Phát thử','Try play'));el.querySelector('.st-album').classList.toggle('playing',on)};
 size.oninput=draw;draw();
});
register(['media/image-enhancer'],(el,t)=>{
 const landscape='<svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="320" fill="#f7b891"/><circle cx="522" cy="125" r="70" fill="#ffedbc"/><path fill="#bc7776" d="M0 105L193 154 362 98 510 190 690 86 800 119V320H0Z"/><path fill="#804966" d="M0 133L166 93 361 211 596 177 800 138V320H0Z"/><path fill="#432f54" d="M0 157Q221 284 546 218L800 160V320H0Z"/>'+Array.from({length:67},(_,i)=>{const x=i*13,y=258-46*Math.cos(i/11),h=22+(i*37%66);return '<path fill="#202338" d="M'+x+' '+(y-h)+'l-15 '+h+'h30ZM'+(x-2)+' '+(y-6)+'h4v80h-4Z"/>'}).join('')+'<path fill="#202338" d="M0 208Q390 390 800 206V320H0Z"/></svg>';
 el.innerHTML='<h2>'+t('Tăng độ nét và làm rõ chi tiết ảnh','Sharpen images and bring out detail')+'</h2><div class="st-wipe"><div>'+landscape+'</div><div>'+landscape+'</div><span>'+t('Ảnh mờ','Blurred')+'</span><span>'+t('Nét hơn','Sharper')+'</span><b>↔</b><input type="range" min="0" max="100" value="46" aria-label="'+t('So sánh độ nét','Compare sharpness')+'"></div><p>'+t('Nhìn viền cây và mặt trời. Hình minh họa cho thấy tác dụng của việc làm nét, không phục hồi dữ liệu ảnh đã mất.','Compare the tree line and sun. This illustration shows sharpening, without recovering missing image data.')+'</p>';
 const slider=el.querySelector('input');slider.oninput=()=>slider.parentElement.style.setProperty('--cut',slider.value+'%');
});
register(['business-marketing/email-sequence'],(el,t)=>{
 const mail=t([['Ngay khi đăng ký','Bộ từ đầu tiên của bạn','Mở bộ 5 từ và nghe cách đọc từ đầu tiên.'],['Ngày 2','Ôn nhanh trong 2 phút','Thử nhớ 3 từ hôm qua trước khi lật thẻ.'],['Ngày 4','Vì sao mỗi ngày chỉ có 5 từ?','Chúng mình làm bộ thẻ ngắn để bạn có thể học trên xe buýt.'],['Ngày 6','Lan đã giữ thói quen thế nào?','Lan đặt giờ ôn ngay sau bữa sáng. Bạn muốn thử giờ nào?']], [['On signup','Your first word pack','Open five cards and listen to the first word.'],['Day 2','A two-minute review','Recall three words before flipping the cards.'],['Day 4','Why only five words a day?','We built short sessions for the bus ride home.'],['Day 6','How Lan kept going','Lan reviews after breakfast. What time works for you?']]);
 el.innerHTML='<h2>'+t('Soạn chuỗi email tự động sau khi đăng ký','Plan an automated welcome email sequence')+'</h2><div class="st-post"><div class="st-envelopes">'+mail.map(([day],i)=>'<button><i><b>'+(i+1)+'</b></i>'+day+'</button>').join('')+'</div><article aria-live="polite"></article></div><p>'+t('Mở từng phong bì để đọc bốn thư đầu của chuỗi chào mừng minh họa. Không có thư thật được gửi.','Open the first four welcome emails. No real messages are sent.')+'</p>';
 const list=el.querySelectorAll('button'),letter=el.querySelector('article');
 function open(i){
  list.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  letter.innerHTML='<small>'+mail[i][0]+'　·　'+t('Gửi bạn','To you')+'</small><strong>'+mail[i][1]+'</strong>'+mail[i][2];
  appear(letter);
 }
 list.forEach((b,i)=>b.onclick=()=>open(i));open(0);
});
const anthropic=(name,aliases,render)=>register(['gh:anthropics/skills/'+name,...aliases.map(a=>a+'/'+name)],render);
anthropic('slack-gif-creator',['creative-design','enterprise-communication'],(el,t)=>{
 const face='<svg viewBox="0 0 128 128" aria-hidden="true"><ellipse cx="64" cy="115" rx="29" ry="5" fill="#171329" opacity=".25"/><g><path fill="#ffcd55" stroke="#532637" stroke-width="3" d="M19 42Q18 7 43 30Q64 22 85 30Q111 7 109 42C129 104 0 104 19 42Z"/><path d="M42 51v6m44-6v6M54 62q10 15 20 0" stroke="#532637" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M30 62h9m50 0h9" stroke="#ef8158" stroke-width="6" stroke-linecap="round"/></g></svg>';
 el.innerHTML='<h2>'+t('Tạo ảnh GIF động để gửi trên Slack','Create animated GIFs for Slack')+'</h2><div class="gif-cut"><button class="gif-main">'+face+'<b></b></button><div>'+Array.from({length:8},(_,i)=>'<button aria-label="'+t('Xem tư thế ','Inspect pose ')+(i+1)+'">'+face+'</button>').join('')+'</div><label>128 × 128 px · <output></output><input aria-label="'+t('Tốc độ phát','Playback rate')+'" type="range" min="10" max="30" value="20"></label></div><p>'+t('Chạm vào một tư thế để xem kỹ. Bấm hình lớn để chạy tiếp, kéo thanh để đổi tốc độ.','Inspect a pose, tap the large image to resume or drag to change playback speed.')+'</p>';
 const main=el.querySelector('.gif-main'),rate=el.querySelector('input'),frames=[...el.querySelectorAll('.gif-cut div button')];
 const poses=frames.map((b,i)=>{const y=Math.sin(Math.PI*i/8),s=1.25-.32*y,transform='translate(64px,'+(113-67*y)+'px) scale('+s+','+(1/s)+') translate(-64px,-88px)';b.querySelector('g').style.transform=transform;return {transform}});
 const anim=main.querySelector('g').animate([...poses,poses[0]],{duration:1600,iterations:Infinity,easing:'steps(32)'});
 function display(){main.querySelector('b').textContent=anim.playState==='paused'?'▶':'Ⅱ';main.setAttribute('aria-label',anim.playState==='paused'?t('Phát','Play'):t('Tạm dừng','Pause'))}
 frames.forEach((b,i)=>b.onclick=()=>{anim.pause();anim.currentTime=i*200;display()});
 main.onclick=()=>{anim.playState==='paused'?anim.play():anim.pause();display()};
 rate.oninput=()=>{anim.playbackRate=rate.value/20;el.querySelector('output').textContent=rate.value+t(' khung/giây · ',' fps · ')+(32/rate.value).toFixed(2).replace('.',t(',','.'))+t(' giây',' s')+(rate.value<=10?t(' · vượt 3 giây',' · over 3 seconds'):'')};
 if(!motion())anim.pause();display();rate.oninput();
});
anthropic('canvas-design',['creative-design'],(el,t)=>{
 el.innerHTML='<h2>'+t('Thiết kế áp phích bằng hình khối và khoảng trống','Design a poster using shapes and negative space')+'</h2><div class="print-art"><svg viewBox="0 0 600 360" aria-hidden="true"><rect width="600" height="360" fill="#f6ebd5"/><path fill="#dfbc8a" d="M0 245Q120 97 285 212T600 132V360H0Z"/><circle cx="405" cy="118" r="62" fill="#df522d"/><path fill="#427578" d="M0 165Q190 290 340 208T600 196V360H0Z"/><path fill="#12384a" d="M0 283Q152 185 290 263T600 223V360H0Z"/>'+Array.from({length:16},(_,i)=>'<path transform="translate(0 '+(i*6)+')" d="M0 296Q152 198 290 276T600 236" stroke="#efd396" opacity=".56" fill="none"/>').join('')+'<text x="34" y="62" fill="#12384a" font-size="41" font-family="Georgia">'+t('Lặng','Still')+'</text><text x="36" y="88" fill="#12384a" font-size="11" letter-spacing="5">01 / 03</text></svg><button aria-label="'+t('Di chuyển mặt trời','Move the sun')+'"></button></div><p>'+t('Kéo mặt trời hoặc dùng phím mũi tên. Thử hạ nó sau dãy núi để bầu trời rộng hơn.','Drag the sun or use arrow keys. Lower it behind the ridge to open up the sky.')+'</p>';
 const poster=el.querySelector('.print-art'),sun=poster.querySelector('circle'),handle=poster.querySelector('button');
 let x=405,y=118;
 function move(a,b){x=Math.max(194,Math.min(530,a));y=Math.max(68,Math.min(209,b));sun.setAttribute('cx',x);sun.setAttribute('cy',y);handle.style.left=x/6+'%';handle.style.top=y/3.6+'%'}
 handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId);
 handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId)){const r=poster.getBoundingClientRect();move((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*360/r.height)}};
 handle.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(x+12*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y+12*((e.key==='ArrowDown')-(e.key==='ArrowUp')))}};
 move(x,y);
});
anthropic('brand-guidelines',['enterprise-communication'],(el,t)=>{
 el.innerHTML='<h2>'+t('Áp dụng màu và kiểu chữ thương hiệu Anthropic','Apply Anthropic brand colors and typography')+'</h2><div class="brand-proof"><button aria-label="'+t('Đổi màu hoa','Recolor flower')+'"><svg viewBox="0 0 200 200">'+Array.from({length:14},(_,i)=>'<ellipse cx="100" cy="57" rx="12" ry="42" transform="rotate('+i*360/14+' 100 100)" fill="currentColor"/>').join('')+'</svg></button><small>ANTHROPIC　/　01</small><button>'+t('Ngày hội AI','AI Open Day')+'</button><button>'+t('Cùng tìm hiểu cách AI học.','Explore how AI learns.')+'</button></div><p aria-live="polite"></p>'+replay(t);
 const bits=[...el.querySelectorAll('.brand-proof button')],msg=el.querySelector('p');
 function update(){const n=bits.filter(b=>b.classList.contains('inked')).length;msg.textContent=n+' / 3 · '+(n===3?t('Cam đất, tiêu đề không chân và nội dung có chân đã đồng bộ.','Terracotta, a sans heading and serif body now match.'):t('Chạm vào hoa, tiêu đề và dòng mô tả để áp dụng từng quy tắc.','Tap the flower, headline and description to apply each rule.'))}
 bits.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.classList.toggle('inked'));appear(b);update()});
 el.querySelector('.st-rewind').onclick=()=>{bits.forEach(b=>{b.classList.remove('inked');b.setAttribute('aria-pressed','false')});update()};update();
});
anthropic('internal-comms',['enterprise-communication'],(el,t)=>{
 const notes=t(['Thứ Sáu mở đăng ký','Thiếu một người trực','Đã đặt hội trường'],['Registration opens Friday','One volunteer needed','Venue booked']);
 const labels=t(['Tiếp theo','Vướng mắc','Đã làm'],['Plans','Problems','Progress']);
 el.innerHTML='<h2>'+t('Từ ghi chú rời thành bản tin tiến độ','Turn loose notes into a team update')+'</h2><div class="memo-fold"><header>✉　'+t('Cập nhật tuần này','This week’s update')+'</header>'+notes.map((n,i)=>'<button><b>↳</b> '+n+'</button>').join('')+'</div><p aria-live="polite"></p>'+replay(t);
 const rows=[...el.querySelectorAll('.memo-fold button')];
 function arrange(i){const b=rows[i],before=rows.map(r=>r.getBoundingClientRect().top);b.style.order=[2,3,1][i];b.querySelector('b').textContent=labels[i];b.disabled=true;
 rows.forEach((r,j)=>{if(motion())r.animate([{transform:'translateY('+(before[j]-r.getBoundingClientRect().top)+'px)'},{transform:'none'}],{duration:460,easing:'ease-out'})});
 if(rows.every(r=>r.disabled))el.querySelector('p').textContent=t('Bản tin đã đủ ba phần. Cả nhóm biết việc đã xong, kế hoạch và chỗ cần giúp.','The team can see progress, plans and problems at a glance.')}
 function reset(){rows.forEach((b,i)=>{b.style.order=5;b.disabled=false;b.querySelector('b').textContent='↳';b.onclick=()=>arrange(i)});el.querySelector('p').textContent=t('Chạm từng ghi chú để đưa vào đúng mục trong thư.','Tap each note to file it in the right part of the email.')}
 el.querySelector('.st-rewind').onclick=reset;reset();
});
anthropic('theme-factory',['creative-design'],(el,t)=>{
 const styles=[['Ocean Depths','103249','93e5df'],['Sunset Boulevard','60203c','ffa877'],['Forest Canopy','163e30','c9df88'],['Modern Minimalist','252728','f2f2ef'],['Golden Hour','572917','ffd061'],['Arctic Frost','dcedfa','245676'],['Desert Rose','f8dcce','8a3945'],['Tech Innovation','171948','57edfd'],['Botanical Garden','e8efce','326648'],['Midnight Galaxy','201442','c9abff']];
 const viNames=['Biển sâu','Hoàng hôn','Tán rừng','Tối giản','Nắng vàng','Băng cực','Hồng cát','Công nghệ','Vườn cây','Ngân hà'];
 styles.forEach((entry,i)=>entry[0]=t(viNames[i],entry[0]));
 el.innerHTML='<h2>'+t('Phối màu và kiểu chữ cho cả bộ trang chiếu','Style a slide deck with coordinated colors and fonts')+'</h2><div class="theme-wheel"><div>'+styles.map(([name,a,b],i)=>'<button aria-label="'+name+'" style="--a:#'+a+';--b:#'+b+';--r:'+i*36+'deg"></button>').join('')+'<output></output></div><button class="theme-page"><small>01　/　03</small><strong>'+t('Một năm nhìn lại','Year in review')+'</strong><span>▂ ▃ ▅ ▄ ▆ ▇</span><em></em></button></div><p>'+t('Chọn một cánh màu để xem thử. Bấm lên trang chiếu để áp dụng cho cả bộ minh họa.','Pick a petal to preview. Tap the slide to apply it to the illustrated deck.')+'</p>';
 const page=el.querySelector('.theme-page'),petals=[...el.querySelectorAll('.theme-wheel div button')];
 const captions=t(['Một năm nhìn lại','Số người tham gia','Kế hoạch năm tới'],['Year in review','Participants','Plans for next year']);
 let slide=0;
 function showSlide(){page.querySelector('small').textContent='0'+(slide+1)+'　/　03';page.querySelector('strong').textContent=captions[slide];page.querySelector('span').textContent=['▂ ▃ ▅ ▄ ▆ ▇','124 → 356','+ 25%'][slide];appear(page)}
 function preview(i){slide=0;showSlide();const [name,a,b]=styles[i];el.querySelector('output').textContent=name;page.style.background='#'+a;page.style.color='#'+b;page.style.fontFamily=i%2?'Arial, sans-serif':'Georgia, serif';page.classList.remove('bound');page.querySelector('em').textContent=t('Áp dụng cho 3 trang ↗','Apply to 3 slides ↗');petals.forEach((p,k)=>p.setAttribute('aria-pressed',k===i))}
 petals.forEach((p,i)=>p.onclick=()=>preview(i));page.onclick=()=>{page.classList.add('bound');slide=(slide+1)%3;showSlide();page.querySelector('em').textContent=t('✓ Đã áp dụng · Xem trang tiếp →','✓ Applied · Next slide →')};preview(0);
});
anthropic('web-artifacts-builder',['development','utilities'],(el,t)=>{
 el.innerHTML='<h2>'+t('Ghép các phần thành một trang web dùng được','Assemble a working web page')+'</h2><div class="art-bundle"><div>'+t(['Nội dung','Màu sắc','Thao tác'],['Content','Colors','Controls']).map((s,i)=>'<button><b>'+['Aa','◐','☝︎'][i]+'</b>'+s+'</button>').join('')+'</div><section><small>● ● ●　　 <output>…</output></small><button disabled aria-label="'+t('Bật hoặc tắt đèn','Toggle light')+'"><svg viewBox="0 0 240 160"><path d="M120 0v50" stroke="currentColor" stroke-width="3"/><path d="M75 79L20 160H220L165 79Z" fill="#ffe28c" opacity=".6"/><circle cx="120" cy="78" r="15" fill="#fff7b2"/><path d="M70 80Q84 37 120 43Q156 37 170 80Z" fill="#dc7150"/></svg><span>'+t('Đèn đọc sách','Reading lamp')+'</span></button></section></div><p></p>'+replay(t);
 const parts=[...el.querySelectorAll('.art-bundle div button')],lamp=el.querySelector('.art-bundle section button'),msg=el.querySelector('p');
 function draw(){const ready=parts.every(b=>b.disabled);lamp.disabled=!ready;lamp.classList.toggle('paint',parts[1].disabled);lamp.querySelector('span').hidden=!parts[0].disabled;el.querySelector('output').textContent=ready?'index.html':parts.filter(b=>b.disabled).length+' / 3';msg.textContent=ready?t('Đã gói cả ba phần vào một tệp. Bấm đèn để thử bật và tắt.','All three parts are in one file. Tap the lamp to test the switch.'):t('Bấm từng tờ giấy để ghép vào trang web.','Tap each sheet to build the page.')}
 parts.forEach(b=>b.onclick=()=>{b.disabled=true;draw();appear(lamp)});lamp.onclick=()=>lamp.setAttribute('aria-pressed',lamp.classList.toggle('on'));el.querySelector('.st-rewind').onclick=()=>{parts.forEach(b=>b.disabled=false);lamp.classList.remove('on');lamp.setAttribute('aria-pressed','false');draw()};draw();
});
anthropic('mcp-builder',['development'],(el,t)=>{
 const books=t(['Vũ trụ','Đại dương','Rừng xanh'],['Space','Oceans','Forests']);
 el.innerHTML='<h2>'+t('Kết nối trợ lý AI với nguồn dữ liệu của bạn','Connect an AI assistant to a data source')+'</h2><div class="mcp-lib"><div><svg viewBox="0 0 140 130" aria-hidden="true"><path d="M70 42V15" stroke="currentColor" stroke-width="5"/><circle cx="70" cy="14" r="8" fill="#ffa477"/><rect x="8" y="35" width="124" height="84" rx="37" fill="#97bbf9"/><rect x="20" y="46" width="100" height="58" rx="27" fill="#17263a"/><path stroke="#b0f9db" stroke-linecap="round" stroke-width="9" d="M49 69v10m42-10v10"/></svg><output aria-live="polite"></output></div><button class="mcp-plug" aria-pressed="false"><i></i><b></b><span></span></button><div class="mcp-shelf">'+books.map(n=>'<button>'+n+'</button>').join('')+'</div></div><p></p>';
 const plug=el.querySelector('.mcp-plug'),out=el.querySelector('output'),msg=el.querySelector('p');
 function connect(on){plug.setAttribute('aria-pressed',on);plug.querySelector('span').textContent=on?t('Ngắt kết nối','Disconnect'):t('Cắm dây','Connect');out.textContent=on?t('Sẵn sàng tra cứu','Ready to search'):t('Chưa có dữ liệu','No data yet');msg.textContent=on?t('Chạm vào gáy sách để thử công cụ tra cứu vừa kết nối.','Tap a spine to test the connected lookup tool.'):t('Bấm đầu dây để nối AI với công cụ tra cứu của thư viện.','Click the plug to connect AI to the library lookup tool.')}
 plug.onclick=()=>connect(plug.getAttribute('aria-pressed')!=='true');connect(false);
 el.querySelectorAll('.mcp-shelf button').forEach((b,i)=>b.onclick=()=>{if(plug.getAttribute('aria-pressed')==='false'){appear(plug);msg.textContent=t('AI chưa đọc được kho sách. Hãy cắm dây trước.','Connect the cable before searching.');return}
 out.textContent=books[i]+' · '+[3,0,7][i]+t(' cuốn',' copies');appear(out);msg.textContent=i===1?t('Sách đã hết. Công cụ trả về 0 để AI trả lời đúng.','Out of stock. The tool returns zero so AI can answer accurately.'):t('AI lấy số lượng từ thư viện qua công cụ vừa tạo.','AI gets the count from the library through the new tool.');if(motion())b.animate([{transform:'translateY(-16px)'},{transform:'none'}],{duration:550})});
});
// Small, self-contained demonstrations. No external actions are performed.
const illustrate=(id,render)=>register(['gh:'+id],(el,t)=>{
 const show=(vi,en,body,hint,tip)=>{
  el.innerHTML='<h2>'+t(vi,en)+'</h2>'+body+'<p aria-live="polite">'+t(hint,tip)+'</p>'+replay(t);
  el.querySelector('.st-rewind').onclick=()=>{const tag=el.firstElementChild;render(el,t,show,find,all,say);el.prepend(tag)};
 };
 const find=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)],say=(vi,en)=>{find('p').textContent=t(vi,en)};
 render(el,t,show,find,all,say);
});
illustrate('blader/humanizer/humanizer',(el,t,show,find,all,say)=>{
 const edits=t([['Điều đáng chú ý là nhóm','Nhóm'],['đã tiến hành thử nghiệm','đã thử'],['Trong bối cảnh hiện tại, chúng tôi','Chúng tôi']],[['It is worth noting that the team','The team'],['conducted a trial of','tested'],['At this point in time, we','We']]);
 const word=i=>'<button aria-pressed="false">'+edits[i][0]+'</button>';
 show('Viết gọn mà vẫn giữ đúng ý','Trim the prose, keep the meaning','<article class="sb-prose">'+word(0)+' '+word(1)+t(' mẫu mới với 12 người. Có 8 người thấy dễ dùng hơn. ',' the new design with 12 people. Eight found it easier to use. ')+word(2)+t(' chưa biết kết quả có đúng với nhóm đông hơn không.',' still don’t know if a larger group would agree.')+'<footer></footer></article>','Bấm cụm được gạch chân để sửa. Bấm lại để so với câu gốc.','Tap underlined words to edit. Tap again to compare.');
 const words=all('article button'),count=()=>find('article').innerText.trim().split(/\s+/).length,initial=count();
 function update(){const footer=find('footer');footer.textContent='';footer.textContent=initial+' → '+count()+t(' từ  ·  Giữ nguyên số liệu và điều chưa chắc chắn',' words  ·  Numbers and uncertainty preserved')}
 words.forEach((b,i)=>b.onclick=()=>{const n=+(b.getAttribute('aria-pressed')==='false');b.textContent=edits[i][n];b.setAttribute('aria-pressed',!!n);appear(b);update()});update();
});
illustrate('obsidianmd/obsidian-skills/defuddle',(el,t,show,find,all,say)=>{
 show('Giữ bài viết, bỏ phần gây nhiễu','Keep the article, clear the clutter','<button class="sb-reader"><span>☰　'+t('Trang chủ　Tin mới　Đăng ký','Home　News　Subscribe')+'</span><strong>'+t('Vì sao lá đổi màu?','Why do leaves change color?')+'</strong><i>'+t('Quảng cáo','Advertisement')+'</i>'+t('Khi diệp lục phân hủy, màu vàng vốn có trong lá trở nên dễ thấy hơn.','As chlorophyll breaks down, yellow pigments in leaves become easier to see.')+'<span>'+t('Đọc tiếp　·　Chia sẻ　·　Bình luận','Related stories　·　Share　·　Comments')+'</span></button>','Bấm vào bài báo để lấy phần văn bản sạch cho ghi chú.','Click the article to extract clean notes.');
 find('.sb-reader').onclick=e=>{const clean=e.currentTarget.classList.toggle('clean');say(clean?'Đã chuyển thành Markdown. Bấm lại để xem trang gốc.':'Bấm vào bài báo để bỏ quảng cáo và thanh điều hướng.',clean?'Converted to Markdown. Tap to restore the page.':'Tap to remove ads and navigation.')};
});
illustrate('cloudflare/security-audit-skill/security-audit',(el,t,show,find,all,say)=>{
 show('Phát hiện tài liệu bị chia sẻ quá rộng','Detect overly broad document access','<div class="sb-access"><strong>▤　'+t('Báo cáo nội bộ','Internal report')+'</strong><div>'+t('Nhóm dự án','Project team')+'<b>✓</b></div><button>'+t('Bất kỳ ai có liên kết','Anyone with the link')+'<b>✓</b></button><output></output></div>','Kiểm tra quyền chia sẻ bằng cách bấm vào dòng người ngoài nhóm.','Review the sharing setting by tapping the public access row.');
 const b=find('.sb-access button');b.onclick=()=>{const closed=b.classList.toggle('closed');b.querySelector('b').textContent=closed?'×':'✓';find('output').textContent=closed?t('Kiểm tra lại · Chỉ nhóm dự án đọc được','Rechecked · Team members only'):t('Phát hiện · Người ngoài nhóm vẫn đọc được','Finding · Outsiders can still read it');say(closed?'Đã thu hẹp quyền trong ví dụ. Thành viên nhóm vẫn đọc được.':'Liên kết này cho phép người ngoài đọc tài liệu nội bộ.',closed?'Access narrowed in this example. The team can still read the file.':'This link exposes an internal document.');appear(find('output'))};find('output').textContent=t('Phát hiện · Người ngoài nhóm vẫn đọc được','Finding · Outsiders can still read it');
});
illustrate('browser-use/browser-use/browser-use',(el,t,show,find,all,say)=>{
 show('Cho AI tìm và chọn thông tin trên trang web','Let AI find and select information on a website','<div class="sb-rail"><header>● ● ●　　 '+t('Tìm chuyến sau 09:00, đến sớm nhất','Leave after 09:00, arrive earliest')+'</header><button>⌕　Melbourne → Geelong</button><div hidden>'+['08:42 → 09:50','09:12 → 10:14','09:30 → 10:42'].map(s=>'<span>'+s+'</span>').join('')+'</div><output></output></div>','Bấm tuyến đường để AI mở bảng giờ, đọc từng chuyến và kiểm tra kết quả.','Tap the route to have AI open the timetable, read it and check the result.');
 find('.sb-rail button').onclick=()=>{find('.sb-rail div').hidden=false;all('.sb-rail span').forEach((b,i)=>{if(motion())b.animate([{background:'#ffda8b',transform:'translateX(8px)'},{transform:'none'}],{duration:510,delay:i*410})});find('output').textContent=t('✓ Chọn 09:12 · Đến lúc 10:14','✓ Selected 09:12 · Arrives at 10:14');if(motion())find('output').animate([{opacity:0},{opacity:1}],{delay:1300,duration:350,fill:'backwards'});say('Giờ tàu minh họa. Chuyến đầu đi quá sớm, chuyến cuối đến muộn hơn.','Illustrative times. The first train leaves too early and the last arrives later.')};
});
const hf=(name,fn)=>illustrate('heygen-com/hyperframes/'+name,fn);
hf('hyperframes',(el,t,show,find,all,say)=>{
 show('Biến chữ và hình thành một đoạn phim','Animate type and shapes on a timeline','<div class="sb-orbit"><b>'+t('V','O')+'</b><strong>'+t('ÒNG','RBIT')+'</strong><i></i></div><label class="sb-time"><output></output><input aria-label="'+t('Thời điểm','Time')+'" type="range" min="0" max="300" value="180"></label>','Kéo qua từng thời điểm để xem hình tròn và tiêu đề ghép lại.','Scrub through time to see the circle and title converge.');
 const range=find('input'),draw=()=>{const x=+range.value/300;find('.sb-orbit b').style.transform='translateX('+(-180*(1-x)**3)+'px) rotate('+(-320*(1-x))+'deg)';find('.sb-orbit strong').style.opacity=Math.min(1,x*2);find('.sb-orbit i').style.transform='rotate('+(x*360)+'deg)';find('output').textContent=(3*x).toFixed(2)+' s'};range.oninput=draw;draw();
 if(motion()){
  const play=()=>{const start=performance.now();let running=true;
   const stop=()=>{running=false};
   range.onpointerdown=range.onkeydown=stop;
   range.oninput=()=>{stop();draw()};
   function tick(now){if(!running||!range.isConnected)return;range.value=Math.min(300,Math.max(0,((now-start)%4600-400)/10));draw();requestAnimationFrame(tick)}
   requestAnimationFrame(tick)
  };play()
 }
});
hf('hyperframes-cli',(el,t,show,find,all,say)=>{
 show('Bắt lỗi chữ bị cắt trước khi xuất phim','Catch clipped text before export','<div class="sb-proof">'+[1,2,3].map(i=>'<button><small>00:0'+i+'</small><b>'+t('Mùa hè','Summer')+'</b></button>').join('')+'</div>','Bấm khung hình bị cắt chữ để đưa tiêu đề về vùng an toàn.','Tap the clipped frame to move its title inside the safe area.');
 all('.sb-proof button').forEach((b,i)=>b.onclick=()=>{if(i===1)b.classList.add('fixed');say(find('.fixed')?'Đã kiểm tra lại 3 khung. Tiêu đề nằm trọn trong hình, sẵn sàng xem trước.':'Khung này đủ chữ. Kiểm tra lại giây thứ hai.',find('.fixed')?'All three frames checked. The title fits and is ready to preview.':'This one fits. Check the second frame.')});
});
hf('media-use',(el,t,show,find,all,say)=>{
 show('Để nhạc nền nhường chỗ cho lời kể','Make room for the voice over music','<div class="sb-mix">'+t(['Lời kể','Nhạc nền'],['Narration','Music']).map((name,j)=>'<label>'+name+'<div>'+Array.from({length:70},(_,i)=>'<i style="height:'+(14+Math.abs(Math.sin(i*.34+j)*Math.cos(i*3.1))*83)+'%"></i>').join('')+'</div><input type="range" min="0" max="100" value="'+(j?85:65)+'"></label>').join('')+'</div>','Kéo thanh âm lượng để cân bằng hai đường sóng.','Adjust the levels to balance both waveforms.');
 const sliders=all('input');function mix(){sliders.forEach(s=>s.previousElementSibling.style.transform='scaleY('+s.value/100+')');say(+sliders[0].value>+sliders[1].value?'Lời kể nổi hơn nhạc nền. Đây là minh họa không phát âm thanh.':'Nhạc có thể lấn giọng. Thử hạ thanh dưới. Minh họa không phát âm thanh.',+sliders[0].value>+sliders[1].value?'Narration leads. Silent illustration.':'Music may mask speech. Lower the bottom slider. Silent illustration.')}sliders.forEach(s=>s.oninput=mix);mix();
});
hf('hyperframes-registry',(el,t,show,find,all,say)=>{
 show('Lấy hiệu ứng có sẵn rồi chỉnh ngay trên phim','Reuse an effect and edit it on the film','<div class="sb-stock"><button>＋　'+t('Chèn tiêu đề chuyển động','Insert animated title')+'</button><input hidden aria-label="'+t('Nội dung tiêu đề','Title text')+'" maxlength="18" value="'+t('SÓNG','WAVES')+'"></div>','Chạm để thêm tiêu đề từ thư viện hiệu ứng.','Tap to add a title from the effects library.');
 const field=find('input');find('.sb-stock button').onclick=e=>{e.currentTarget.hidden=true;field.hidden=false;field.focus();field.select();say('Gõ tên mới trực tiếp trên phim. Chuyển động vẫn được giữ.','Type a new title on the film. The motion stays intact.')};
});
hf('remotion-to-hyperframes',(el,t,show,find,all,say)=>{
 show('Chuyển video từ Remotion sang HyperFrames và so khung hình','Convert Remotion to HyperFrames and compare frames','<div class="sb-register"><i></i><b></b></div><label class="sb-time"><output></output><input aria-label="'+t('Độ lệch khung hình','Frame offset')+'" type="range" min="-10" max="10" value="6"></label>','Vòng trắng là bản gốc. Kéo bản màu cam đến khi hai hình khớp nhau.','Align the orange conversion with the white original.');
 const s=find('input');s.oninput=()=>{find('.sb-register b').style.left=50+s.value*3+'%';find('output').textContent=+s.value?t('Lệch ','Offset ')+Math.abs(s.value)+t(' khung',' frames'):t('✓ Trùng khớp ở khung này','✓ This frame matches');find('.sb-register').classList.toggle('aligned',+s.value===0)};s.oninput();
});
hf('slideshow',(el,t,show,find,all,say)=>{
 show('Tạo bài trình chiếu có thể chọn hướng kể','Build a presentation with branching paths','<div class="sb-coast"><strong>'+t('Một ngày ở vịnh','A day on the bay')+'</strong><button>● '+t('Rừng','Forest')+'</button><button>● '+t('Biển','Sea')+'</button></div>','Chọn một địa điểm để đi thẳng đến phần đó trong bài thuyết trình.','Pick a location to jump to its part of the talk.');
 all('.sb-coast button').forEach((b,i)=>b.onclick=()=>{const map=find('.sb-coast');map.style.backgroundPosition=i?'100% 100%':'0% 0%';find('.sb-coast strong').textContent=i?t('03 / Đời sống dưới biển','03 / Underwater life'):t('02 / Dưới tán rừng','02 / Under the canopy');appear(find('.sb-coast strong'));say('Bấm điểm còn lại để chuyển nhánh mà không cần lật từng trang.','Tap the other point to switch branches without paging through.')});
});
hf('reverse-any-video',(el,t,show,find,all,say)=>{
 show('Tách một cảnh phim thành các lớp chỉnh được','Rebuild a shot as editable layers','<button class="sb-peel"><i></i><b></b><strong>'+t('BÌNH MINH','DAYBREAK')+'</strong></button>','Bấm vào phim để tách nền, mặt trời và dòng chữ.','Tap the shot to separate sky, sun and type.');
 find('.sb-peel').onclick=e=>{const apart=e.currentTarget.classList.toggle('apart');e.currentTarget.setAttribute('aria-pressed',apart);say(apart?'Ba lớp có thể chỉnh riêng. Bấm lại để ghép và đối chiếu với cảnh ban đầu.':'Cảnh đã ghép lại. Bấm để xem từng lớp.',apart?'Three editable layers. Tap to reassemble and compare with the original.':'Reassembled. Tap to inspect the layers.')};
});
hf('style-sampling',(el,t,show,find,all,say)=>{
 show('Đổi chủ đề, giữ phong cách cả loạt phim','New episode, same visual language','<div class="sb-zine"><button aria-label="'+t('Đổi tập','Change episode')+'"><small></small><b></b><i></i></button></div>','Bấm tấm áp phích để đổi tập. Giấy cắt, kiểu chữ và nhịp chuyển động vẫn nhất quán.','Tap to change episodes. Cut paper, type and motion stay consistent.');
 let i=0;const flip=()=>{find('.sb-zine small').textContent=t('TẬP 0','VOL. 0')+(i+1);find('.sb-zine b').textContent=t(['MẶT TRĂNG','MẶT TRỜI','TRÁI ĐẤT'],['MOON','SUN','EARTH'])[i];find('.sb-zine i').className='planet'+i;appear(find('.sb-zine b'));i=(i+1)%3};find('.sb-zine button').onclick=flip;flip();
});
illustrate('vercel-labs/agent-skills/vercel-react-best-practices',(el,t,show,find,all,say)=>{
 show('Tăng tốc trang React bằng cách tải dữ liệu song song','Speed up React pages by loading data in parallel','<button class="sb-load"><span>'+t('Ảnh sản phẩm','Product photo')+'</span><span>'+t('Đánh giá','Reviews')+'</span><output></output></button>','Bấm vào biểu đồ để tải ảnh và đánh giá cùng lúc. Thời gian chỉ để minh họa.','Tap the chart to load both together. Times are illustrative.');
 const b=find('.sb-load');function paint(){const on=b.classList.contains('parallel');find('output').textContent=on?t('Cùng lúc · 2 giây','Parallel · 2 seconds'):t('Lần lượt · 3 giây','Sequential · 3 seconds');b.setAttribute('aria-pressed',on)}b.onclick=()=>{b.classList.toggle('parallel');paint()};paint();
});
illustrate('vercel-labs/agent-skills/web-design-guidelines',(el,t,show,find,all,say)=>{
 show('Kiểm tra giao diện và cách báo lỗi trên trang web','Check web interfaces and form errors','<div class="sb-review"><b>'+t('Nhận bản tin','Newsletter')+'</b><button>linh@example</button><output>!</output></div>','Chạm vào địa chỉ bị đánh dấu để xem góp ý về cách báo lỗi.','Tap the flagged address to review its error feedback.');
 const field=find('.sb-review button');field.onclick=()=>{const fixed=field.classList.toggle('reviewed');find('output').textContent=fixed?t('Ví dụ địa chỉ đầy đủ · linh@example.com','Example address · linh@example.com'):'!';say(fixed?'Có lời giải thích ngay cạnh ô nhập. Người đọc không cần đoán ý của viền đỏ.':'Chạm vào ô để xem hướng dẫn cụ thể.',fixed?'A nearby explanation makes the red outline understandable.':'Tap the field to see the suggestion.');appear(find('output'))};
});
illustrate('vercel-labs/skills/find-skills',(el,t,show,find,all,say)=>{
 const items=[['PDF','pdf'],[t('Bảng tính','Spreadsheet'),'xlsx'],[t('Bài thuyết trình','Presentation'),'pptx']];
 show('Tìm skill phù hợp với việc bạn cần làm','Find a skill for your task','<div class="sb-finder">'+items.map(([label],i)=>'<button><i>'+['¶','▦','◧'][i]+'</i>'+label+'</button>').join('')+'<output></output></div>','Chọn loại tài liệu bạn muốn làm để xem một gợi ý trong danh mục.','Choose a document to get a suggestion from the catalog.');
 all('.sb-finder button').forEach((b,i)=>b.onclick=()=>{all('.sb-finder button').forEach(k=>k.setAttribute('aria-pressed',k===b));find('output').textContent='anthropics/skills → '+items[i][1];appear(find('output'));say('Bạn có thể xem nguồn trước khi quyết định cài. Ví dụ này không cài gì.','Review the source before installing. This example installs nothing.')});
});
illustrate('vercel-labs/agent-browser/agent-browser',(el,t,show,find,all,say)=>{
 show('AI đọc biểu mẫu rồi điền đúng ô','AI reads and fills the right fields','<div class="sb-pass"><small>✈　MEL ───── SYD</small><button>'+t('Họ tên','Full name')+'</button><button>'+t('Ghế','Seat')+'</button><output></output></div>','Chạm từng chỗ trống trên vé để xem AI nhận diện, điền rồi đọc lại thông tin.','Tap the blanks on the ticket to identify, fill and verify each field.');
 const fields=all('.sb-pass button');fields.forEach((b,i)=>b.onclick=()=>{b.textContent+=i?'　12A':'　AN NGUYEN';b.disabled=true;appear(b);if(fields.every(x=>x.disabled)){find('output').textContent='✓ AN NGUYEN　·　12A';say('Đã đọc lại cả hai ô. Đây là vé minh họa, không có giao dịch.','Both fields checked. This sample ticket makes no booking.')}});
});
const workspace=(id,fn)=>illustrate('googleworkspace/cli/gws-'+id,fn);
workspace('drive',(el,t,show,find,all,say)=>{
 show('Đưa tài liệu vào đúng thư mục','Put files in the right folder','<div class="gw-files"><button>▤<small>'+t('Ghi chú.pdf','Notes.pdf')+'</small></button><button>▥<small>'+t('Chi phí.xlsx','Costs.xlsx')+'</small></button><div><b>'+t('Dự án','Project')+'</b><output></output></div></div>','Chạm từng tệp để chuyển vào thư mục dự án mẫu.','Tap each file to move it to the sample project folder.');
 const folder=find('.gw-files div'),out=find('output');all('.gw-files button').forEach(b=>b.onclick=()=>{const x=b.getBoundingClientRect(),y=folder.getBoundingClientRect();b.disabled=true;const done=()=>{b.style.visibility='hidden';out.textContent+=b.querySelector('small').textContent+' ';if(all('.gw-files button:disabled').length===2)say('Cả hai tệp đã nằm trong cùng thư mục mẫu.','Both files are in the same example folder.')};if(motion())b.animate([{transform:'none'},{transform:'translate('+(y.left-x.left)+'px,'+(y.top-x.top)+'px) scale(.2)',opacity:0}],{duration:500,easing:'ease-in'}).onfinish=done;else done()});
});
workspace('gmail',(el,t,show,find,all,say)=>{
 const rows=t([['Lan','Lịch họp','Họp lúc 10 giờ ở phòng B.'],['Minh','Bản nháp','Mình đã thêm phần kết luận.'],['An','Ảnh sự kiện','Ảnh đã có trong thư mục chung.']],[['Lan','Meeting','Meet at 10 in room B.'],['Minh','Draft','I added the conclusion.'],['An','Photos','The photos are in the shared folder.']]);
 show('Xem nhanh thư chưa đọc','Triage unread mail','<div class="gw-mail"><output></output>'+rows.map(([name,subject,body],i)=>'<button aria-expanded="false"><b>'+name+'</b>'+subject+'<time>09:2'+i+'</time><span hidden>'+body+'</span></button>').join('')+'</div>','Mở từng thư để đọc và theo dõi số thư chưa xem.','Open messages and watch the unread count change.');
 const mail=all('.gw-mail button'),update=()=>find('output').textContent=t('Chưa đọc','Unread')+' · '+mail.filter(b=>!b.classList.contains('seen')).length;
 mail.forEach(b=>b.onclick=()=>{b.classList.add('seen');const body=b.querySelector('span');body.hidden=!body.hidden;b.setAttribute('aria-expanded',!body.hidden);appear(body);update()});update();
});
workspace('gmail-send',(el,t,show,find,all,say)=>{
 show('Từ bản nháp đến thư đã gửi','From draft to sent mail','<div class="gw-send"><label>'+t('Đến','To')+'　linh@example.com</label><strong>'+t('Hẹn gặp chiều nay','See you this afternoon')+'</strong><textarea maxlength="240" aria-label="'+t('Nội dung thư','Message body')+'">'+t('Hẹn Linh lúc 3 giờ nhé!','See you at 3, Linh!')+'</textarea><button>'+t('Gửi thử','Simulate send')+'　➤</button></div>','Sửa lời nhắn rồi bấm máy bay giấy. Ví dụ này không gửi email thật.','Edit the note and tap the paper plane. No real email is sent.');
 const draft=find('textarea'),send=find('.gw-send button');draft.oninput=()=>send.disabled=!draft.value.trim();send.onclick=()=>{send.disabled=true;draft.readOnly=true;if(motion())send.animate([{transform:'none'},{transform:'translate(180px,-120px) rotate(-24deg)',opacity:0}],{duration:630});send.textContent=t('✓ Đã gửi thử','✓ Simulated');say('Thư mẫu đã chuyển sang trạng thái đã gửi. Không có email nào rời trình duyệt.','The example is marked sent. Nothing left the browser.')};
});
workspace('calendar',(el,t,show,find,all,say)=>{
 show('Chọn giờ họp không trùng lịch','Schedule a meeting without a clash','<div class="gw-day">'+[9,10,11,12].map(h=>'<button><time>'+('0'+h).slice(-2)+':00</time><span>'+(h===10?t('Đã có lịch','Busy'):'+')+'</span></button>').join('')+'</div>','Bấm vào một khung giờ để đặt cuộc họp mẫu kéo dài một tiếng.','Tap a slot to add a one-hour sample meeting.');
 const slots=all('.gw-day button');slots.forEach((b,i)=>b.onclick=()=>{if(i===1){say('10 giờ đã có lịch. Chọn giờ khác để tránh trùng.','10 am is booked. Choose a different hour.');appear(b);return}slots.forEach((k,j)=>{if(j!==1){k.classList.toggle('reserved',i===j);k.querySelector('span').textContent=i===j?t('Họp nhóm','Team meeting'):'+'}});appear(b.querySelector('span'));say('Đã đặt lịch mẫu lúc '+(9+i)+' giờ. Chạm giờ khác để dời lịch.','Sample meeting at '+(9+i)+':00. Tap another time to move it.')});
});
workspace('workflow',(el,t,show,find,all,say)=>{
 const action=t('Gửi bảng chi phí trước thứ Sáu','Send the budget before Friday');
 show('Biến yêu cầu trong thư thành việc cần làm','Turn an email into a task','<div class="gw-task"><div>✉　Minh<br><button>'+action+'</button></div><output></output></div>','Chạm dòng yêu cầu để chuyển từ Gmail sang danh sách việc cần làm.','Tap the request to copy it from Gmail to Tasks.');
 const source=find('.gw-task button'),dest=find('output');source.onclick=()=>{source.disabled=true;dest.innerHTML='<label><input type="checkbox"> '+action+'</label>';appear(dest);say('Đã thêm một việc mẫu. Đánh dấu khi làm xong, thư gốc vẫn còn.','Added a sample task. Tick it when done. The original email stays in place.');find('input').onchange=e=>dest.style.textDecoration=e.target.checked?'line-through':'none'};
});
workspace('sheets',(el,t,show,find,all,say)=>{
 show('Thêm dữ liệu vào bảng tính Google Sheets','Append data to Google Sheets','<div class="gw-sheet"><table><thead><tr><th></th><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>'+t('Xe buýt','Bus')+'</td><td>12</td></tr><tr><td>2</td><td>'+t('Bữa trưa','Lunch')+'</td><td>18</td></tr></tbody></table><button>＋　'+t('Thêm hóa đơn cà phê','Append coffee receipt')+'　$5</button><output></output></div>','Bấm hóa đơn để thêm vào dòng trống kế tiếp và xem tổng tiền thay đổi.','Tap the receipt to append it to the next row and update the total.');
 const out=find('output');out.textContent='Σ　$30';find('.gw-sheet button').onclick=e=>{const row=find('tbody').insertRow();['3',t('Cà phê','Coffee'),'5'].forEach(v=>row.insertCell().textContent=v);e.currentTarget.disabled=true;out.textContent='Σ　$35';appear(row);say('Dòng 3 đã được thêm. Hai dòng trước vẫn nguyên vẹn.','Row 3 added. Both previous rows are untouched.')};
});
// Interactive examples use fictional, local data only.
const googleScene=(name,fn)=>illustrate('google/skills/'+name,fn);
illustrate('browser-use/video-use/video-use',(el,t,show,find,all,say)=>{
 show('Cắt video bằng cách sửa lời thoại','Edit video through the transcript','<div class="lx-cut"><div><b>01</b><b>02</b><b>03</b></div><output></output><section>'+t('Hôm nay, ','Today, ')+'<button>'+t('ờ… để mình xem…','um… let me see…')+'</button>'+t(' ta sẽ học vẽ.',' we’ll learn to draw.')+'</section></div>','Bấm vào lời ngập ngừng để cắt đúng đoạn phim tương ứng.','Tap the hesitation to trim the matching footage.');
 const cut=find('.lx-cut'),b=find('.lx-cut button'),out=find('output');out.textContent='00:08';b.onclick=()=>{const trimmed=cut.classList.toggle('trimmed');out.textContent=trimmed?'00:06':'00:08';b.setAttribute('aria-pressed',trimmed);say(trimmed?'Đã bỏ hai giây. Bấm phần gạch ngang để khôi phục.':'Lời thoại và thời lượng đã trở lại như cũ.',trimmed?'Two seconds removed. Tap the struck text to restore.':'Original speech and duration restored.')};
});
illustrate('composiohq/composio/composio',(el,t,show,find,all,say)=>{
 show('Cho trợ lý dùng đúng ứng dụng','Give the assistant the right app','<div class="lx-wire"><b>AI</b><i></i><div><button>✉　Gmail</button><button>▦　Calendar</button><button>＃　Slack</button></div></div><output></output>','Bạn muốn xem lịch ngày mai. Chạm ứng dụng phù hợp để nối với trợ lý mẫu.','You want tomorrow’s agenda. Connect the relevant app to the sample assistant.');
 all('.lx-wire button').forEach((b,i)=>b.onclick=()=>{find('.lx-wire').style.setProperty('--tilt',[-13,0,13][i]+'deg');all('.lx-wire button').forEach(x=>x.setAttribute('aria-pressed',x===b));find('output').textContent=i===1?t('09:30　Họp nhóm　·　14:00　Gặp khách','09:30　Team sync　·　14:00　Client meeting'):t('Ứng dụng này không chứa lịch hẹn.','This app does not hold the appointments.');appear(find('output'));say(i===1?'Trợ lý đọc lịch mẫu. Bạn không cần cấp quyền cho hai ứng dụng kia.':'Thử chọn ứng dụng lưu lịch hẹn.',i===1?'The sample assistant needs calendar access only.':'Try the app that holds your schedule.')});
});
googleScene('sign-in-with-google-web',(el,t,show,find,all,say)=>{
 show('Cho phép đăng nhập bằng tài khoản Google','Add Google sign-in to a website','<div class="lx-id"><span>AN</span><strong>An Nguyen</strong><small>an@example.com</small><button>'+t('Chọn hồ sơ mẫu','Choose sample profile')+'</button></div>','Đây là minh họa đăng nhập. Không cần nhập mật khẩu hay kết nối tài khoản.','Simulated sign-in. No password or account connection required.');
 const b=find('.lx-id button');b.onclick=()=>{const ok=find('.lx-id').classList.toggle('ok');b.textContent=ok?t('✓ Đã xác minh · Thoát','✓ Verified · Sign out'):t('Chọn hồ sơ mẫu','Choose sample profile');say(ok?'Trang web kiểm tra xác nhận do Google cấp rồi mới mở phiên cho An.':'Đã thoát khỏi phiên mẫu.',ok?'The site verifies Google’s credential before starting An’s session.':'Sample session ended.');appear(find('.lx-id span'))};
});
googleScene('finding-google-skills',(el,t,show,find,all,say)=>{
 const options=t(['phân tích đơn hàng','đọc nội dung ảnh','đưa ứng dụng lên mạng'],['analyze orders','read an image','deploy an app']);
 show('Chọn công cụ Google theo việc cần làm','Pick a Google tool by task','<div class="lx-sentence">'+t('Mình cần ','I need to ')+'<select aria-label="'+t('Việc cần làm','Task')+'">'+options.map(x=>'<option>'+x+'</option>').join('')+'</select>.<output></output></div>','Đổi phần gạch chân để xem gợi ý trong danh mục.','Change the underlined phrase to browse suggestions.');
 const s=find('select');s.onchange=()=>{find('output').textContent=['BigQuery · bigquery-basics','Gemini · gemini-api','Cloud Run · cloud-run-basics'][s.selectedIndex];appear(find('output'))};s.onchange();
});
googleScene('retrieving-developer-knowledge',(el,t,show,find,all,say)=>{
 show('Tra cứu tài liệu kỹ thuật chính thức của Google','Look up official Google developer guides','<div class="lx-cite">'+t('Có thể gửi cả ảnh và chữ cho Gemini ','Gemini accepts images and text ')+'<button>[1]</button> '+t('và yêu cầu kết quả theo các trường định sẵn ','and can return predefined fields ')+'<button>[2]</button>.<output></output></div>','Chạm số chú thích để xem phần tài liệu liên quan trong ví dụ.','Tap a footnote to inspect its example source.');
 all('.lx-cite button').forEach((b,i)=>b.onclick=()=>{find('output').textContent=[t('① Gemini API · Hiểu hình ảnh — đặt ảnh và câu hỏi trong cùng yêu cầu.','① Gemini API · Image understanding — combine an image and a question.'),t('② Gemini API · Kết quả có cấu trúc — định nghĩa các trường muốn nhận.','② Gemini API · Structured output — define the fields to return.')][i];appear(find('output'))});
});
googleScene('bigquery-bigframes',(el,t,show,find,all,say)=>{
 show('Nhóm và tổng hợp dữ liệu lớn trong BigQuery','Group and summarize large datasets with BigQuery','<div class="lx-orders">'+[12,9,18,6,14].map((n,i)=>'<button data-side="'+i%2+'">'+(i%2?t('Nam','South'):t('Bắc','North'))+'<b>$'+n+'</b></button>').join('')+'</div><output></output>','Bấm một đơn để gom và cộng tất cả đơn cùng khu vực.','Tap an order to group and sum its region.');
 const orders=all('.lx-orders button');orders.forEach((b,i)=>b.onclick=()=>{let total=0;orders.forEach((k,j)=>{const same=i%2===j%2;k.classList.toggle('picked',same);if(same)total+=Number(k.querySelector('b').textContent.slice(1))});find('output').textContent=(i%2?t('Miền Nam','South'):t('Miền Bắc','North'))+' · $'+total;appear(find('output'))});
});
googleScene('spanner-relational-to-graph',(el,t,show,find,all,say)=>{
 show('Biến các bảng dữ liệu thành sơ đồ quan hệ','Turn tables into a graph of relationships','<button class="lx-links"><svg viewBox="0 0 500 210" aria-hidden="true"><path d="M75 105L250 45L425 105M75 105L250 165" fill="none" stroke="currentColor" stroke-width="2"/></svg><b>An</b><b>Mai</b><i>Atlas<em>, Mộc</em></i><i><em>Atlas</em><u>Mộc</u></i></button>','Chạm bảng để biến quan hệ giữa người và dự án thành đường nối.','Tap the table to turn memberships into connections.');
 const b=find('.lx-links');b.onclick=()=>{const graph=b.classList.toggle('graph');b.setAttribute('aria-pressed',graph);say(graph?'An và Mai cùng làm Atlas. Chỉ An tham gia Mộc. Chạm lại để xem bảng.':'Tên và dự án là hai cột. Chạm để xem quan hệ.',graph?'Both work on Atlas. Only An works on Mộc. Tap to return.':'People and projects occupy two columns. Tap to connect them.')};
});
googleScene('bigquery-optimization',(el,t,show,find,all,say)=>{
 show('Giảm lượng dữ liệu cần đọc khi truy vấn BigQuery','Reduce how much data a BigQuery query reads','<div class="lx-part">'+Array.from({length:12},(_,i)=>'<button aria-label="'+t('Tháng ','Month ')+(i+1)+'">'+(i+1)+'</button>').join('')+'</div><output>120 GB</output>','Mỗi tháng có 10 GB dữ liệu mẫu. Chọn một tháng thay vì đọc cả năm.','Each month holds 10 GB of sample data. Pick one month to scan.');
 const parts=all('.lx-part button');parts.forEach(b=>b.onclick=()=>{parts.forEach(k=>k.setAttribute('aria-pressed',b===k));find('output').textContent='120 GB → 10 GB';say('Bộ lọc ngày giúp bỏ qua 11 phần dữ liệu còn lại.','A date filter skips the other 11 partitions.')});
});
googleScene('gemini-api',(el,t,show,find,all,say)=>{
 show('Dùng Gemini để trích xuất dữ liệu từ hình ảnh','Extract structured information from images with Gemini','<div class="lx-bill"><div><strong>CAFE 27</strong><small>18 / 12</small><button>'+t('Trà đào','Peach tea')+'　× 2</button><button>'+t('Tổng','Total')+'　84.000 ₫</button></div><output></output></div>','Chạm từng dòng trên hóa đơn mẫu để lấy tên món, số lượng và tổng tiền.','Tap receipt lines to extract the item, quantity and total.');
 const values=[t('Món · Trà đào × 2','Item · Peach tea × 2'),t('Tổng · 84.000 ₫','Total · 84,000 VND')];all('.lx-bill button').forEach((b,i)=>b.onclick=()=>{b.disabled=true;const row=document.createElement('div');row.textContent=values[i];find('output').append(row);appear(row)});
});
googleScene('earth-engine-basics',(el,t,show,find,all,say)=>{
 show('Kiểm tra điều kiện sử dụng Google Earth Engine','Check Google Earth Engine setup requirements','<div class="lx-earth"><div></div><section>✓ '+t('Đã cài công cụ','Client installed')+'<br>✓ '+t('Đã xác minh tài khoản','Account verified')+'<button>＋ '+t('Đăng ký dự án mẫu','Register demo project')+'</button></section></div>','Bổ sung điều kiện còn thiếu để khởi tạo kết nối mẫu.','Complete the missing prerequisite to initialize the demo.');
 find('.lx-earth button').onclick=e=>{e.currentTarget.disabled=true;e.currentTarget.textContent=t('✓ Dự án đã đăng ký','✓ Project registered');find('.lx-earth').classList.add('online');say('Giờ công cụ có thể khởi tạo với đúng dự án. Đây chỉ là minh họa.','The client can now initialize with the registered project. This is a simulation.')};
});
googleScene('bigquery-basics',(el,t,show,find,all,say)=>{
 show('Lọc dữ liệu trong BigQuery theo điều kiện','Filter BigQuery records by conditions','<div class="lx-query"><label>'+t('Giá trị tối thiểu','Minimum order')+'　$<output></output><input type="range" min="0" max="100" value="30"></label><table><tbody>'+[15,42,70,95].map((v,i)=>'<tr><td>#10'+i+'</td><td>$'+v+'</td></tr>').join('')+'</tbody></table></div>','Kéo ngưỡng để lọc các dòng trong bảng mẫu.','Drag the threshold to filter the sample rows.');
 const r=find('input');r.oninput=()=>{find('output').textContent=r.value;let n=0;all('tr').forEach(row=>{row.hidden=Number(row.cells[1].textContent.slice(1))<+r.value;if(!row.hidden)n++});say(n+' đơn đạt ngưỡng.',n+' matching orders.')};r.oninput();
});
googleScene('datalineage-summary',(el,t,show,find,all,say)=>{
 show('Truy tìm nguồn gốc số liệu trên báo cáo','Trace a report back to its data sources','<div class="lx-trace"><button><b>$120</b>'+t('Doanh thu','Revenue')+'</button><ol></ol></div>','Bấm số tiền để lần ngược từng bước đến các đơn gốc.','Tap the figure to trace each step back to the orders.');
 const steps=t(['Báo cáo lấy tổng từ bảng bán hàng.','Bảng bán hàng đã trừ $10 hoàn tiền.','Hai đơn gốc · $80 + $50 = $130.'],['The report reads the sales table.','The table subtracts a $10 refund.','Source orders · $80 + $50 = $130.']);
 find('.lx-trace button').onclick=e=>{const li=document.createElement('li');li.textContent=steps.shift();find('ol').prepend(li);appear(li);if(!steps.length){e.currentTarget.disabled=true;say('Đã lần tới nguồn. $130 trừ $10 còn $120.','Source found. $130 minus $10 gives $120.')}};
});
googleScene('gemini-live-api',(el,t,show,find,all,say)=>{
 show('Trò chuyện trực tiếp và ngắt lời Gemini','Talk to Gemini with live interruptions','<button class="lx-live" aria-label="'+t('Chuyển lượt nói','Switch speaker')+'">'+Array.from({length:35},(_,i)=>'<i style="--d:-'+i*71+'ms;height:'+(10+64*Math.abs(Math.sin(i*.6)*Math.sin(i*.095)))+'%"></i>').join('')+'</button><output>'+t('AI đang nói…','AI is speaking…')+'</output>','Chạm sóng âm để ngắt lời. Không dùng micro hay âm thanh thật.','Tap the waveform to interrupt. No microphone or audio is used.');
 find('.lx-live').onclick=e=>{const user=e.currentTarget.classList.toggle('speaking');find('output').textContent=user?t('Đến lượt bạn','Your turn'):t('AI trả lời tiếp','AI responds');say(user?'Phần trả lời đang phát đã dừng. Chạm lại để chuyển lượt cho AI.':'Cuộc trò chuyện tiếp tục trong cùng phiên mẫu.',user?'Playback stopped. Tap again to hand the turn back to AI.':'The conversation continues in the same sample session.')};
});
googleScene('cloud-monitoring-chart-generation',(el,t,show,find,all,say)=>{
 const data=[13,18,9,25,32,28,20];
 show('Vẽ biểu đồ từ dãy số đo','Plot measurements over time','<div class="lx-chart"><svg viewBox="0 0 420 150" aria-hidden="true"><path d="M20 130H400M20 80H400M20 30H400" stroke="currentColor" opacity=".2"/><polyline points="'+data.map((v,i)=>(30+i*60)+','+(130-v*3.4)).join(' ')+'" fill="none" stroke="#59ba9e" stroke-width="4" pathLength="1"/></svg><button>'+data.join('　')+'</button></div>','Chạm dãy số để vẽ lượng yêu cầu mỗi phút.','Tap the readings to chart requests per minute.');
 find('.lx-chart button').onclick=()=>{const on=find('.lx-chart').classList.toggle('drawn');say(on?'Phút thứ 5 cao nhất với 32 yêu cầu.':'Bấm dãy số để vẽ lại.',on?'Minute 5 peaks at 32 requests.':'Tap the readings to plot again.')};
});
googleScene('cloud-monitoring-metric-anomaly',(el,t,show,find,all,say)=>{
 const data=[22,24,21,25,23,54,24,26,21,23];
 show('Phát hiện số đo bất thường theo thời gian','Detect unusual changes in metrics','<div class="lx-spike">'+data.map((n,i)=>'<button aria-label="'+t('Lần ','Reading ')+(i+1)+' · '+n+'" style="--v:'+n*1.45+'%"><b>'+n+'</b></button>').join('')+'</div>','Dải xanh là vùng dự kiến từ 18 đến 28. Chạm vào cột bạn muốn kiểm tra.','The expected range is 18 to 28. Inspect a bar.');
 all('.lx-spike button').forEach((b,i)=>b.onclick=()=>{all('.lx-spike button').forEach(k=>k.setAttribute('aria-pressed',b===k));say(i===5?'54 vượt vùng dự kiến. Hai điểm liền kề vẫn bình thường nên đây là một đỉnh ngắn.':data[i]+' nằm trong vùng dự kiến.',i===5?'54 is above the band. Normal neighbors suggest a brief spike.':data[i]+' is inside the expected band.')});
});
googleScene('google-analytics-data-api-basics',(el,t,show,find,all,say)=>{
 const names=t(['Điện thoại','Máy tính','Máy tính bảng'],['Mobile','Desktop','Tablet']),counts=[620,300,80],colors=['#8bb6fe','#fbb077','#7bd6b3'];
 let start=0;
 const point=n=>[110+83*Math.sin(n*Math.PI/500),110-83*Math.cos(n*Math.PI/500)].join(' ');
 const arcs=counts.map((n,i)=>{
  const path='M'+point(start+2)+' A83 83 0 '+(n>500?1:0)+' 1 '+point(start+n-2);
  start+=n;
  return '<path d="'+path+'" fill="none" stroke="'+colors[i]+'" stroke-width="38" tabindex="0" role="button" aria-label="'+names[i]+'"/>';
 }).join('');
 show('Phân tích lượt truy cập bằng Google Analytics','Analyze traffic with Google Analytics','<div class="lx-donut"><svg viewBox="0 0 220 220">'+arcs+'<text x="110" y="119" text-anchor="middle" fill="currentColor" font-size="28">1.000</text></svg><div>'+names.map((name,i)=>'<button style="--dot:'+colors[i]+'">'+name+'</button>').join('')+'<output></output></div></div>','Chạm từng lát màu để xem tỷ lệ trong 1.000 lượt truy cập mẫu.','Tap a slice to see its share of 1,000 sample visits.');
 const rings=all('.lx-donut path'),labels=all('.lx-donut button');
 function pick(i){rings.forEach((r,j)=>{r.setAttribute('aria-pressed',i===j);labels[j].setAttribute('aria-pressed',i===j)});find('text').textContent=counts[i];find('output').textContent=names[i]+' · '+counts[i]/10+'%';appear(find('output'))}
 rings.forEach((r,i)=>{r.onclick=labels[i].onclick=()=>pick(i);r.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pick(i)}}});
 find('text').textContent=t('1.000','1,000');
});
googleScene('google-mobile-ads-rewarded',(el,t,show,find,all,say)=>{
 show('Thêm quảng cáo có thưởng vào ứng dụng','Add rewarded ads to an app','<div class="lx-reward"><output>★ 0</output><button>'+t('Xem thử để nhận 1 sao','Watch demo for 1 star')+'</button><progress max="100" value="0"></progress></div>','Bạn có thể dừng giữa chừng. Đây là minh họa không có quảng cáo thật.','Stop early if you like. This preview contains no real ad.');
 const b=find('.lx-reward button'),bar=find('progress');let run=0;b.onclick=()=>{if(run){cancelAnimationFrame(run);run=0;bar.value=0;b.textContent=t('Xem lại','Watch again');say('Bạn dừng sớm nên chưa nhận sao.','Stopped early. No reward earned.');return}
 b.textContent=t('Dừng xem','Stop watching');const start=performance.now();function tick(now){if(!b.isConnected)return;bar.value=(now-start)/35;if(bar.value<100){run=requestAnimationFrame(tick);return}b.disabled=true;b.textContent=t('Đã xem xong','Completed');find('output').textContent='★ 1';appear(find('output'));say('Đã nhận tín hiệu đủ điều kiện. Một sao được cộng đúng một lần.','The reward event credits one star exactly once.')}run=requestAnimationFrame(tick)};
});
illustrate('greensock/gsap-skills/gsap-core',(el,t,show,find,all,say)=>{
 show('Điều chỉnh tốc độ chuyển động trong hoạt ảnh','Control acceleration in an animation','<button class="lx-race"><span>'+t('Đều','Linear')+'<i></i></span><span>'+t('Chậm dần','Ease out')+'<i></i></span><span>'+t('Lấy đà','Ease in')+'<i></i></span></button>','Bấm đường chạy để xuất phát lại. Cả ba viên bi về đích cùng lúc.','Tap the track to replay. All three finish together.');
 const balls=all('.lx-race i');function launch(){balls.forEach((b,i)=>{b.getAnimations().forEach(a=>a.cancel());if(motion())b.animate([{left:'1%'},{left:'92%'}],{duration:2400,easing:['linear','ease-out','ease-in'][i],fill:'forwards'});else b.style.left=b.style.left==='92%'?'1%':'92%'})}find('.lx-race').onclick=launch;launch();
});
illustrate('greensock/gsap-skills/gsap-timeline',(el,t,show,find,all,say)=>{
 show('Điều khiển cả cảnh bằng một thanh thời gian','Scrub a whole sequence together','<div class="lx-rise"><i></i><b>'+t('Ngày mới','New day')+'</b><span>⌁　⌁</span></div><label class="sb-time"><output></output><input type="range" min="0" max="60" value="42" aria-label="'+t('Thời gian','Time')+'"></label>','Kéo qua lại để thấy mặt trời lên, đàn chim bay và tiêu đề hiện dần.','Scrub to see sunrise, birds and lettering overlap.');
 const r=find('input'),phase=(start,len)=>Math.min(1,Math.max(0,(+r.value-start)/len));r.oninput=()=>{find('.lx-rise i').style.bottom=phase(0,32)*65-24+'%';find('.lx-rise span').style.left=phase(12,48)*115-22+'%';find('.lx-rise b').style.opacity=phase(26,25);find('output').textContent=(r.value/10).toFixed(1)+' s'};r.oninput();
});
illustrate('google-labs-code/stitch-skills/remotion',(el,t,show,find,all,say)=>{
 show('Biến các màn hình thiết kế thành video giới thiệu','Turn app designs into a walkthrough video','<div class="lx-tour"><button><small>01 / 03</small><b></b><span></span></button></div><output></output>','Chạm màn hình để chuyển cảnh và xem chú thích.','Tap the screen to advance the narrated walkthrough.');
 const names=t(['Khám phá','Vườn lá','Đã lưu'],['Explore','Leaf garden','Saved']),labels=t(['Chọn một bộ sưu tập','Xem chi tiết chiếc lá','Tìm lại trong thư viện'],['Choose a collection','Inspect a leaf','Find it in the library']);let i=0;
 function frame(){find('.lx-tour small').textContent='0'+(i+1)+' / 03';find('.lx-tour b').textContent=names[i];find('output').textContent=labels[i];find('.lx-tour span').style.transform=['scale(.88)','scale(1.6) rotate(14deg)','scale(.62) rotate(-14deg)'][i];appear(find('output'));i=(i+1)%3}find('.lx-tour button').onclick=frame;frame();
});
const larkScene=(id,fn)=>illustrate('larksuite/cli/lark-'+id,fn);
larkScene('slides',(el,t,show,find,all,say)=>{
 show('Chỉnh sửa từng trang chiếu trên Lark','Edit individual Lark slides','<div class="lx-pages">'+t(['Mở đầu','Kết quả','Kế hoạch'],['Overview','Results','Plans']).map((s,i)=>'<label>0'+(i+1)+'<input aria-label="'+t('Trang ','Slide ')+(i+1)+'" maxlength="18" value="'+s+'"></label>').join('')+'</div>','Bấm tiêu đề bất kỳ và nhập nội dung mới ngay trên trang.','Click any title and type directly on the slide.');
 all('input').forEach((r,i)=>{r.onfocus=()=>r.select();r.oninput=()=>say('Đã sửa trang '+(i+1)+'. Hai trang kia được giữ nguyên.','Edited slide '+(i+1)+'. The other two are unchanged.')});
});
larkScene('attendance',(el,t,show,find,all,say)=>{
 const days=['08:52 · 17:05','09:01 · 17:20','08:48 · 17:03','08:59 · 17:15','09:02 · 16:56'];
 show('Xem giờ chấm công theo ngày trên Lark','Review daily attendance on Lark','<div class="lx-week">'+days.map((_,i)=>'<button>'+t('Thứ '+(i+2),['Mon','Tue','Wed','Thu','Fri'][i])+'<b>'+(14+i)+'</b></button>').join('')+'</div><output></output>','Chọn một ngày để xem bản ghi chấm công mẫu của bạn.','Pick a day to read your sample attendance record.');
 const week=all('.lx-week button');week.forEach((b,i)=>b.onclick=()=>{week.forEach(k=>k.setAttribute('aria-pressed',k===b));find('output').textContent=t('Vào → Ra　','In → Out　')+days[i];appear(find('output'))});
});
larkScene('okr',(el,t,show,find,all,say)=>{
 show('Đo tiến độ mục tiêu bằng kết quả thực tế','Track an objective with a measurable result','<div class="lx-goal"><strong>'+t('Phỏng vấn 20 khách hàng','Interview 20 customers')+'</strong><output></output><input aria-label="'+t('Số khách đã phỏng vấn','Customers interviewed')+'" type="range" min="0" max="20" value="8"></div>','Kéo số khách đã phỏng vấn để cập nhật tiến độ.','Drag the interview count to update progress.');
 const r=find('input');r.oninput=()=>{find('output').textContent=r.value+' / 20　·　'+r.value*5+'%';find('.lx-goal').style.setProperty('--done',r.value*5+'%')};r.oninput();
});
larkScene('markdown',(el,t,show,find,all,say)=>{
 show('So bản nháp với tài liệu trên Lark','Compare a local draft with Lark','<article class="lx-diff"><strong># '+t('Kế hoạch nhóm','Team plan')+'</strong><br>'+t('Hạn nộp ','Due ')+'<button>'+t('thứ Sáu','Friday')+'</button><br>'+t('Phụ trách · Mai','Owner · Mai')+'</article>','Chạm ngày nộp để xem phần thay đổi trong bản nháp.','Tap the deadline to inspect the proposed change.');
 find('.lx-diff button').onclick=e=>{const b=e.currentTarget,on=b.classList.toggle('diff');b.innerHTML=on?t('<del>thứ Sáu</del> <ins>thứ Năm</ins>','<del>Friday</del> <ins>Thursday</ins>'):t('thứ Sáu','Friday');say(on?'Bản nháp đổi hạn sớm một ngày. Tài liệu trên Lark chưa thay đổi.':'Đang xem bản trên Lark trong ví dụ.',on?'The draft is due one day earlier. The Lark file is unchanged.':'Showing the sample Lark version.');appear(b)};
});
window.studioExample=(root,remote,listing,t)=>{
 const fn=scenes.get(remote?.id);
 if(!fn||listing.tree?.files?.length>1&&!listing.path)return false;
 const key=remote.id+'-'+t('vi','en');
 if(root.firstElementChild?.dataset.studio===key)return true;
 root.classList.remove('sr-expanded');
 const el=document.createElement('div');el.className='st-example';el.dataset.studio=key;
 root.replaceChildren(el);fn(el,t);
 const tag=document.createElement('small');tag.textContent=t('Ví dụ tương tác','Interactive example')+' · '+remote.name;el.prepend(tag);
 return true;
};
})();
