(() => {
const repo='community:gh:affaan-m/everything-claude-code';
const path=name=>'skills/'+name+'/SKILL.md';
function seo(el,t){
 const terms=t(['bánh sinh nhật quận 3','bánh sinh nhật thuần chay'],['birthday cakes district 3','vegan birthday cakes']);
 const titles=t(['Bánh sinh nhật Quận 3 · Giao trong ngày | Tiệm Mây','Bánh sinh nhật thuần chay · Không trứng sữa | Tiệm Mây'],['Birthday cakes in District 3 · Same-day delivery | May','Vegan birthday cakes · Egg and dairy free | May Bakery']);
 const desc=t(['Xem mẫu bánh và giờ giao tại Quận 3. Đặt trước 14h để nhận hôm nay.','Chọn vị sô-cô-la hoặc dâu. Xem thành phần từng mẫu bánh trước khi đặt.'],['Browse cakes and delivery times. Order by 2 pm for delivery today.','Choose chocolate or strawberry. Check ingredients before ordering.']);

 el.innerHTML='<h2>'+t('Tìm nguyên nhân trang web khó xuất hiện trên Google','Find issues that keep a website out of search')+'</h2><div class="ec-seo"><div class="ec-window"><div class="ec-address">may.example / '+t('banh-sinh-nhat','birthday-cakes')+'</div><div class="ec-cake"><i></i><i></i><i></i><b></b></div><strong>'+t('Tiệm Mây','May Bakery')+'</strong><button class="ec-access"></button></div><div class="ec-list"><label>'+t('Khách đang tìm gì?','What are customers looking for?')+'<select>'+terms.map(q=>'<option>'+q+'</option>').join('')+'</select></label><div class="ec-hit"></div></div></div><p class="ec-tip" aria-live="polite"></p>';
 const access=el.querySelector('.ec-access'), select=el.querySelector('select');
 let stage=0;
 function draw(n){
  stage=n;
  const i=select.selectedIndex;
  access.setAttribute('aria-pressed',n>0);
  el.querySelector('.ec-access').innerHTML=n?'✓ '+t('Cho phép lập chỉ mục','Indexing allowed'):'⊘ '+t('Đang chặn · Bấm để mở','Blocked · Click to allow');
  el.querySelector('.ec-access').classList.toggle('blocked',!n);
  el.querySelector('.ec-hit').innerHTML=n?'<article><small>may.example</small><button class="ec-title"><strong>'+(n===1?t('Trang chủ','Home'):titles[i])+'</strong> ✎</button><span>'+(n===1?t('Chào mừng bạn đến với Tiệm Mây.','Welcome to May Bakery.'):desc[i])+'</span></article>':'<div class="ec-missing"><b>⊘</b>'+t('Trang bánh chưa thể xuất hiện','The cake page cannot appear')+'</div>';
  if(n)el.querySelector('.ec-title').onclick=()=>draw(n===1?2:1);
  el.querySelector('.ec-tip').textContent=t(['Trang yêu cầu công cụ tìm kiếm bỏ qua nó. Đổi tiêu đề lúc này vẫn chưa giúp khách tìm thấy bánh.','Đã gỡ yêu cầu bỏ qua trang. Bấm vào tiêu đề “Trang chủ” để viết lại theo điều khách tìm.','Tiêu đề và mô tả giờ trả lời đúng điều khách tìm. Đây là bản xem trước, thứ hạng thực tế có thể khác.'],['The page asks search engines to skip it. A better title alone cannot fix that.','Indexing is allowed. Click “Home” to rewrite the title for this search.','The title and description now address the search. This preview cannot guarantee a ranking.'])[n];
 }
 select.onchange=()=>draw(stage);
 access.onclick=()=>draw(stage?0:1);draw(0);
}
function council(el,t){
 const views=t([
 ['Người lập kế hoạch','Mở cả tuần','Lịch cố định giúp khách nhớ giờ mở cửa. Nhưng tiền thuê và nhân sự sẽ tăng.'],
 ['Người chất vấn','Khách có thật sự cần?','Đông khách lúc tan học chưa chắc có nghĩa là đông khách buổi tối. Hãy đếm số người hỏi mua sau 18h.'],
 ['Người thực tế','Thử hai tối','Thứ Sáu và thứ Bảy đã có người trực. Có thể thử ngay mà chưa cần tuyển thêm.'],
 ['Người tìm rủi ro','Khoan mở thêm','Nếu nhân viên phải làm quá giờ, tiền bán thêm có thể không đủ bù chi phí.']
 ],[
 ['Architect','Open every night','Regular hours are easier to remember, but staffing and rent may rise.'],
 ['Skeptic','Is there demand?','Busy afternoons do not prove evening demand. Count requests after 6 pm.'],
 ['Pragmatist','Try two nights','Friday and Saturday already have staff available. Test without hiring.'],
 ['Critic','Wait for now','Overtime may cost more than the extra sales bring in.']
 ]);
 el.innerHTML='<h2>'+t('Để nhiều trợ lý AI đánh giá cùng một quyết định','Ask multiple AI assistants to assess a decision')+'</h2><div class="ec-table">'+views.map(([who,what],j)=>'<button style="--seat:'+['#679df2','#e79b50','#58bfa4','#b08ae7'][j]+';--lag:'+(j?'.42s':'0s')+'"><i aria-hidden="true"><svg viewBox="0 0 64 64"><path fill="var(--seat)" d="M3 63Q6 42 32 42T61 63Z"/><rect x="26" y="33" width="12" height="15" rx="6" fill="#d19977"/><ellipse cx="32" cy="26" rx="16" ry="18" fill="'+['#facba1','#cca17c','#a97155','#ffc7a1'][j]+'"/><path fill="'+['#492f24','#493b3f','#2b2024','#985540'][j]+'" d="'+['M15 28Q8 2 32 4Q54 3 49 26L43 15Q35 23 19 18Z','M16 31Q7 13 17 11Q16 0 28 5Q44 -3 47 11Q57 15 48 30L44 17Q33 20 20 16Z','M15 28Q10 4 32 5Q53 6 49 27L44 15H20Z','M15 41Q3 6 32 4Q59 3 51 43L44 39V24L32 14Q25 21 19 21V39Z'][j]+'"/><g fill="#342323"><circle cx="26" cy="27" r="1.6"/><circle cx="38" cy="27" r="1.6"/></g><path d="M28 35q4 '+[4,-1,3,-2][j]+' 8 0" fill="none" stroke="#6c3d33" stroke-width="1.6"/>'+(j===0||j===3?'<g fill="none" stroke="#332c34" stroke-width="1.5"><circle cx="25" cy="27" r="5"/><circle cx="39" cy="27" r="5"/><path d="M30 27h4"/></g>':'')+'</svg></i><span>'+who+'</span><strong>'+what+'</strong></button>').join('')+'<button class="ec-round ec-verdict"><span>☕</span><b>'+t('Kết luận','Verdict')+'</b></button></div><div class="ec-voice" aria-live="polite"></div>';
 const seats=[...el.querySelectorAll('.ec-table button:not(.ec-round)')],out=el.querySelector('.ec-voice'),verdict=el.querySelector('.ec-verdict');
 function hear(n){
  seats.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  verdict.setAttribute('aria-pressed',n===4);
  out.innerHTML=n===4?'<strong>'+t('Đổi đề xuất từ cả tuần sang thử hai tối','The proposal changes from seven nights to two')+'</strong><p>'+t('Cả nhóm muốn biết doanh thu có bù được chi phí. Ý kiến phản đối mạnh nhất là nguy cơ phải trả tiền tăng ca. Vì chưa rõ nhu cầu, chỉ thử hai tối có sẵn người trực rồi đối chiếu tiền lãi với chi phí.','Everyone wants to know if sales will cover costs. Overtime is the strongest objection. Demand is uncertain, so test two staffed evenings and compare earnings with costs.')+'</p>':'<strong>'+views[n][0]+'</strong><p>'+views[n][2]+'</p>';
 }
 seats.forEach((b,i)=>b.onclick=()=>hear(i));verdict.onclick=()=>hear(4);hear(0);
}
function demo(el,t){
 const phases=t(['Khảo sát','Chạy thử','Ghi hình'],['Discover','Rehearse','Record']);
 const tips=t(['Nhập thử một việc rồi bấm Thêm để chạy thử trước khi ghi hình.','Thử gõ và bấm Thêm. Chỉ ghi hình khi việc mới đã xuất hiện trong danh sách.','Quay lại từ đầu với con trỏ rõ ràng, dừng để người xem đọc kết quả. Đầu ra của skill là video WebM.'],['Locate the real input and Add button before recording.','Enter a task and press Add. Check that the task appears before recording.','Start from a clean screen, show the cursor and pause on the result. The skill produces a WebM video.']);
 let task=t('Mua sữa','Buy milk');
 el.innerHTML='<h2>'+t('Từ một thao tác đến video hướng dẫn','Turn a task into a walkthrough video')+'</h2><div class="ec-studio"><div class="ec-screen"></div><div class="ec-film">'+phases.map((s,i)=>'<button><small>0'+(i+1)+'</small> '+s+'</button>').join('')+'</div></div><p class="ec-tip" aria-live="polite"></p><button class="ec-next"></button>';
 const screen=el.querySelector('.ec-screen'),buttons=[...el.querySelectorAll('.ec-film button')],next=el.querySelector('.ec-next');
 function frame(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  screen.dataset.mode=i;
  screen.innerHTML='<div class="ec-time">'+[t('2 vị trí cần thao tác','2 controls found'),t('Chạy thử · Chưa ghi','Rehearsal · Not recording'),'● REC · demo.webm'][i]+'</div><div class="ec-task"><strong>'+t('Hôm nay','Today')+'</strong><div><span>'+(i?'<em></em>':t('Nhập việc cần làm','Enter a task'))+'</span><b>'+t('Thêm','Add')+'</b></div>'+(i?'<p></p><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2L21 17L13 18L17 25L12 27L8 19L2 24Z" fill="#172239" stroke="white" stroke-width="1.6"/></svg>':'')+'</div><div class="ec-track"></div>';
  if(i){
   screen.querySelector('em').textContent=task;
   screen.querySelector('p').textContent='○　'+task;
  }else{
   const field=document.createElement('input');
   field.value=task;field.maxLength=24;field.setAttribute('aria-label',t('Việc cần làm','Task'));
   const add=document.createElement('button');add.textContent=t('Thêm','Add');
   screen.querySelector('.ec-task>div').replaceChildren(field,add);
   field.oninput=()=>{task=field.value.trim()||t('Mua sữa','Buy milk')};
   add.onclick=()=>frame(1);
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)frame(1)};
  }
  el.querySelector('.ec-tip').textContent=tips[i];
  next.textContent=[phases[1]+' →',phases[2]+' →',t('↻ Xem lại cảnh quay','↻ Replay recording')][i];
  next.onclick=()=>frame(Math.min(2,i+1));
 }
 buttons.forEach((b,i)=>b.onclick=()=>frame(i));frame(0);
}
const scenes={seo,council,'ui-demo':demo};
window.eccExample=(root,remote,listing,t)=>{
 if(remote?.id!==repo)return false;
 const name=Object.keys(scenes).find(n=>path(n)===listing.path);
 if(!name)return false;
 const key=name+'-'+t('vi','en');
 if(root.firstElementChild?.dataset.ecc===key)return true;
 root.classList.remove('sr-expanded');
 root.innerHTML='<div class="ec-view"><small>'+t('Ví dụ tương tác','Interactive example')+' · '+name+'</small><div></div></div>';
 root.firstElementChild.dataset.ecc=key;
 scenes[name](root.querySelector('.ec-view>div'),t);
 return true;
};
})();
