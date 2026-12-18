// Read only the instructions. Keep a 1-based source location for every decision.
(()=>{
function workflow(d){
 let depth=0,fence='',active=false;
 const list=[],parts=[],body=[],bullets=[];
 for(let i=d.end+1;i<d.lines.length;i++){
  const s=d.lines[i].trim(),mark=s.match(/^(`{3,}|~{3,})/);
  if(mark){if(!fence)fence=mark[0];else if(mark[0].startsWith(fence)&&!s.slice(mark[0].length).trim())fence='';continue}
  if(fence||!s||s.startsWith('<!--'))continue;
  const h=s.match(/^(#+)\s+(.+)/),text=(h?h[2]:s).replace(/[*`]/g,'').trim();
  if(h&&h[1].length<=depth){if(list.length||parts.length||bullets.length)depth=0;active=false}
  if(h&&!list.length&&!parts.length&&!bullets.length&&/^(?:(?:core|main|build|recommended|primary|default|autonomous ML experiment) )?(?:workflow|steps|procedure|process|quy trình|các bước)(?:$|\s*[:–—(]| chính)/i.test(text)){
   active=true;depth=h[1].length;continue
  }
  const numbered=text.match(/^(?:(?:step|phase|stage|bước|giai đoạn)\s*)?\d+[.)\s:–—-]+(.+)/i);
  const row={line:i+1,text:numbered?numbered[1]:text.replace(/^[-+]\s+/,'')};
  if(!h||numbered)body.push(row);
  if(!active)continue;
  if(h&&numbered)parts.push(row);
  else if(numbered&&!/^\s{3,}/.test(d.lines[i]))list.push(row);
  else if(/^[-*+]\s+/.test(s)&&!/^\s{2,}/.test(d.lines[i]))bullets.push(row);
 }
 return {steps:parts.length?parts:list.length?list:bullets,body};
}
window.skillWorkflow=workflow;
const actions=[
 [/\/is-valid\b/,'valid','Kiểm tra dữ liệu','Check availability','Xem bộ dữ liệu có mở được không.','Check whether the dataset is available.'],
 [/\/splits\b/,'split','Chọn phần dữ liệu','Choose a subset','Chọn bộ con và phần muốn đọc. Mỗi phần có các dòng riêng.','Choose a configuration and split. Each has its own rows.'],
 [/\/first-rows\b/,'preview','Xem vài dòng đầu','Preview rows','Nhìn tên cột và vài ví dụ trước khi đọc thêm.','Check the columns and sample values first.'],
 [/\/rows\b/,'rows','Lật trang','Browse pages','Chọn trang để đọc tiếp từ dòng kế tiếp, tối đa 100 dòng mỗi lượt.','Start at an offset and read up to 100 rows at a time.'],
 [/\/(?:search|filter)\b/,'filter','Tìm và lọc','Search and filter','Tìm theo từ hoặc lọc theo điểm. Hai thao tác trả lời hai câu hỏi khác nhau.','Search by text or filter by score. These are separate ways to narrow the rows.'],
 [/\/(?:parquet|size|statistics)\b/,'stats','Xem toàn bộ phần đã chọn','Inspect the split','Thống kê mô tả cả phần đã chọn, kể cả những dòng nằm ngoài trang vừa xem.','Statistics cover the entire selected split, including rows outside the current page.']
];
function dataset(steps){
 const a=steps.map(r=>({...r,op:actions.find(([rx])=>rx.test(r.text))}));
 return a.some(r=>r.op?.[1]==='split')&&a.some(r=>['preview','rows'].includes(r.op?.[1]))?a:null
}
window.workflowAnatomy=(root,d,t,esc,listing,remote)=>{
 const {steps,body}=workflow(d),seq=dataset(steps);
 const state=listing.workflowState??={i:0,mode:0,page:0,q:'',min:0,kind:0};
 const s=state,vi=t(true,false);
 const button=(key,label,on=false)=>'<button type="button" data-do="'+key+'" class="'+(on?'wf-on':'')+'">'+label+'</button>';
 const select=(key,options)=>'<select aria-label="'+esc(options[0])+'" data-var="'+key+'">'+options.map((o,i)=>'<option value="'+i+'" '+(s[key]===i?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>';
 const input=(key,hint)=>'<input data-var="'+key+'" aria-label="'+esc(hint)+'" placeholder="'+esc(hint)+'" value="'+esc(s[key]||'')+'">';
 let title,desc,source,art,footer='',change=()=>{};
 const find=rx=>body.find(r=>rx.test(r.text));
 function draw(){
 if(seq){
  const r=seq[s.i],op=r.op||[null,'other','Đọc hướng dẫn','Read instructions','',''],k=op[1];
  title=t('Khám phá và lọc dữ liệu trên Hugging Face','Explore and filter Hugging Face datasets');desc=t(op[2],op[3])+' · '+t(op[4],op[5]);source=r;
  if(/optionally|optional|tùy chọn/i.test(r.text))desc=t('Bước tùy chọn. ','Optional step. ')+desc;
  const names=t(['Phim hay, nhạc đẹp','Cốt truyện hơi dài','Diễn xuất hay','Kết phim bất ngờ','Nhạc phim quá lớn','Một bộ phim hay','Hình ảnh đẹp','Nhịp phim chậm','Đáng xem lại','Mở đầu hay','Kịch bản rời rạc','Cảnh cuối rất đẹp'],['Great movie and music','Story too long','Great acting','Unexpected ending','Music too loud','A great film','Beautiful shots','Slow pacing','Worth rewatching','Great opening','Uneven script','Beautiful ending']);
  const start=s.mode*6,rows=names.slice(start,start+6).map((x,i)=>[i+1,x,[5,2,4,4,1,5,4,2,5,4,2,5][start+i]]);
  const bar=(n,max)=>'<i style="--w:'+n/max*100+'%"></i>';
  const table=items=>'<table><thead><tr><th>№</th><th>'+t('Nhận xét','Review')+'</th><th>'+t('Điểm','Score')+'</th></tr></thead><tbody>'+items.map(([i,x,n])=>'<tr><td>'+i+'</td><td>'+x+'</td><td>'+bar(n,5)+n+'/5</td></tr>').join('')+'</tbody></table>'+(items.length?'':'<p>'+t('Không có dòng phù hợp','No matches')+'</p>');
  const split=t(['Huấn luyện','Kiểm thử'],['Training','Test']);
  const heading='<div class="wf-tools"><strong>▦　'+t('Đánh giá phim','Film reviews')+'</strong><span>'+t('Tiếng Việt','English')+' / '+split[s.mode]+'</span></div>';
  let view='';
  if(k==='valid')view='<div class="wf-scan">'+table(rows.slice(0,3))+'</div>'+button('verify',s.verified?t('✓ Có thể xem · 2 phần','✓ Available · 2 splits'):t('Kiểm tra khả năng xem','Check availability'))+button('next',t('Bỏ qua →','Skip →'));
  if(k==='split')view='<div class="wf-split">'+split.map((x,i)=>button('split'+i,x+' · 6',i===s.mode)).join('')+'</div>'+table(rows.slice(0,3));
  if(k==='preview')view=table(rows.slice(0,s.more?5:3))+button('more',s.more?t('Thu gọn','Collapse'):t('Xem thêm 2 dòng','Show 2 more rows'));
  if(k==='rows')view=table(rows.slice(s.page*3,s.page*3+3))+button('page','‹　'+(s.page?'4–6':'1–3')+' / 6　›')+' '+t('Bấm để lật trang','Click to turn the page');
  if(k==='filter'){
   const search=/\/search\b/.test(r.text),filter=/\/filter\b/.test(r.text);
   const result=rows.filter(([,x,n])=>(!search||x.toLowerCase().includes(s.q.toLowerCase()))&&(!filter||n>=s.min));
   view='<div class="wf-tools">'+(search?input('q',t('Tìm từ “hay”','Search “great”')):'')+(filter?select('min',Array.from({length:6},(_,i)=>i?'≥ '+i+'/5':t('Mọi mức điểm','All scores'))):'')+'<b>'+result.length+'/6</b></div>'+table(result);
  }
  if(k==='other')view=t('Xem chỉ dẫn gốc ở dòng ','See the instruction on line ')+r.line;
  if(k==='stats')view='<div class="wf-stats"><div><strong>6 '+t('dòng','rows')+'</strong><p>'+t('Số nhận xét theo điểm','Reviews per score')+'</p>'+[5,4,3,2,1].map(n=>{const count=rows.filter(x=>x[2]===n).length;return '<div>'+n+' ★ '+bar(count,3)+count+'</div>'}).join('')+'</div><div>'+button('file','↗ '+t('Xem liên kết Parquet','Show Parquet link'))+'<p>'+(s.file?'<code>…/'+(s.mode?'test':'train')+'-00000.parquet</code>':t('Tệp chứa cả 6 dòng','All 6 rows in one file'))+'</p></div></div>';
  art=heading+view;
  footer='<div class="wf-rail">'+seq.map(({op},i)=>button('step'+i,'<small>0'+(i+1)+'</small> '+(op?t(op[2],op[3]):t('Hướng dẫn','Instructions')),i===s.i)).join('')+'</div>';
  change=key=>{
   if(key.startsWith('step'))s.i=+key.slice(4);
   if(key==='next')s.i=(s.i+1)%seq.length;
   if(key.startsWith('split'))s.mode=+key.slice(-1);
   if(key==='page')s.page=1-s.page;
   if(key==='verify')s.verified=true;
   if(['file','more'].includes(key))s[key]=!s[key];
  };
 }else{
  const has=rx=>body.some(x=>rx.test(x.text));
  const toggle=(key='mode')=>{change=()=>s[key]=1-s[key]};
  const lines=(items)=>'<div class="wf-lines">'+items.map(x=>'<div>'+x+'</div>').join('')+'</div>';
  if(has(/--calendar\b/)&&has(/--tomorrow/)&&has(/--today/)){
   title=t('Xem và lọc lịch hẹn trên Google Calendar','View and filter Google Calendar events');desc=t('Chọn ngày và lịch để xem các cuộc hẹn theo giờ. Lịch gốc vẫn giữ nguyên.','Choose a day and calendar to see events in time order. Events stay unchanged.');
   source=find(s.kind?/--calendar/:s.mode?/--tomorrow/:/--today/);
   const day=t(['Hôm nay','Ngày mai'],['Today','Tomorrow']),cal=t(['Tất cả lịch','Công việc','Cá nhân'],['All calendars','Work','Personal']);
   art='<div class="wf-tools">'+select('mode',day)+select('kind',cal)+'</div>'+lines((s.mode?['08:30','11:00','18:30']:['09:00','13:00','16:30']).map((x,i)=>[x,[1,2,1][i],t(['Họp nhóm','Ăn trưa','Duyệt thiết kế','Lên kế hoạch','Khám răng','Bàn giao'],['Team sync','Lunch','Design review','Planning','Dentist','Handoff'])[s.mode*3+i]]).filter(x=>!s.kind||s.kind===x[1]).map(([time,c,x])=>time+'　<b style="color:'+(c===1?'#2250b7':'#08785e')+'">▍ '+x+'</b>　'+cal[c]));
  }else if(has(/--labels/)&&has(/is:unread/)&&has(/--query/)){
   title=t('Tóm tắt và lọc thư chưa đọc trong Gmail','Summarize and filter unread Gmail messages');desc=t('Lọc theo người gửi và bật nhãn ngay trong hộp thư. Xem tóm tắt vẫn giữ thư ở trạng thái chưa đọc.','Filter by sender and show labels without marking mail as read.');
   source=find(s.mode?/--labels/:/--query/);
   art='<div class="wf-tools">'+input('q',t('Tên người gửi','Sender'))+button('labels',t('Nhãn thư','Labels'),s.mode)+'</div>'+lines(['Mai','An','Minh'].map((x,i)=>x.toLowerCase().includes(s.q.toLowerCase())?'●　<b>'+x+'</b>　'+t(['Hóa đơn tháng này','Hẹn gặp thứ Sáu','Bản vẽ mới'],['Monthly invoice','Friday meeting','New sketch'])[i]+'　'+(s.mode?t(['[Chi phí]','[Lịch]','[Dự án]'],['[Expenses]','[Calendar]','[Project]'])[i]:'')+'　'+(9-i)+':15':'').filter(Boolean));toggle();
  }else if(has(/planKey/)&&has(/create_new_file/)&&has(/figjam/i)){
   title=t('Tạo tệp Figma trống','Create a blank Figma file');desc=t('Nếu có nhiều nhóm, bạn chọn nơi lưu, đặt tên rồi chọn loại tệp. Figma trả về mã và đường dẫn mở tệp.','Choose a team when several are available, name the file and select an editor. Figma returns a key and URL.');
   source=find(s.mode?/file_url/:/Multiple plans/);
   art='<div class="wf-tools">'+select('kind',t(['Nhóm A','Nhóm B'],['Team A','Team B']))+input('q',t('Tên tệp','Filename'))+select('editor',['Design','FigJam'])+'</div><div class="wf-canvas">'+(s.mode?'↗ '+esc(s.q)+' · '+(s.editor?'FigJam':'Design')+' · …/file/'+(s.kind?'B':'A')+'01':button('create',t('＋ Tạo tệp trống','＋ Create blank file')))+'</div>';
   change=()=>{if(s.q.trim())s.mode=1};
  }else if(has(/trackio.alert/)&&has(/Poll for alerts/)&&has(/Read metrics/)){
   title=t('Theo dõi sai số khi huấn luyện AI','Track errors during AI training');desc=t('Đặt cảnh báo trước khi chạy. Khi sai số tăng, xem lại số đo rồi thử thay đổi cách huấn luyện.','Set alerts before training. Inspect rising error, then adjust training and try again.');
   source=find(s.mode?/Iterate/:/Poll for alerts/);
   art='<b>'+t('Sai số qua từng lượt','Error across training steps')+'</b><svg viewBox="0 0 540 150" class="wf-chart"><path d="M12 80H530" stroke="#b75631" stroke-dasharray="5 6"/><path class="wf-curve" d="M12 38L80 67L150 94L225 109L300 113L380 62L450 42L520 18" stroke="#e77445"/>'+(s.mode?'<path class="wf-curve" d="M12 40L80 70L150 99L225 106L300 112L380 119L450 127L520 135" stroke="#118366"/>':'')+'</svg>'+button('run',s.mode?t('Xem lần đầu','View first run'):t('⚠ Sai số tăng · Thử lại sau khi chỉnh','⚠ Error rising · Retry after adjustment'));toggle();
  }else if(has(/paper ID/i)&&has(/arxiv.org\/abs/)&&has(/papers.*markdown/i)){
   title=t('Tìm bài nghiên cứu từ đường dẫn arXiv','Find a paper from an arXiv link');desc=t('Tách mã bài khỏi đường dẫn arXiv, rồi dùng mã đó để tìm bản văn bản trên Hugging Face nếu có.','Extract the arXiv ID and look for a Markdown copy on Hugging Face when available.');
   source=find(/arxiv.org\/abs/);
   const id=(s.q||'https://arxiv.org/abs/2602.08025').match(/(?:^|\/)(\d{4}\.\d{4,5}(?:v\d+)?)(?:$|[?#]|\.(?:pdf|md)$)/)?.[1];
   art=input('q','https://arxiv.org/abs/2602.08025')+lines(id?['↓　<b>'+id+'</b>','▤　huggingface.co/papers/'+id+'.md']:[t('Chưa nhận ra mã bài','Paper ID not recognized')]);
  }else if(has(/File Search/)&&has(/Long context/)&&has(/vector store/)){
   title=t('Chọn cách tìm thông tin trong tài liệu với Gemini','Choose a document search method with Gemini');desc=t('Lượng tài liệu và mức kiểm soát bạn cần sẽ quyết định cách tìm.','Collection size and control requirements determine the approach.');
   source=find([/small, bounded/,/Managed RAG/,/Custom chunking/][s.kind]);
   art=select('kind',t(['Ít tài liệu, đủ đọc một lượt','Muốn Google quản lý việc tìm kiếm','Cần tự chia đoạn hoặc phân quyền'],['Fits in one request','Google manages retrieval','Custom chunks or permissions']))+'<div class="wf-books">'+Array.from({length:[3,18,12][s.kind]},(_,i)=>'<i style="animation-delay:'+i*45+'ms;background:'+(!s.kind||i%4===1?'#3874de':'#b6c8e6')+'"></i>').join('')+'</div><strong>'+t(['Đưa cả tài liệu vào câu hỏi','Google lập chỉ mục và tìm đoạn liên quan','Tự lưu và tìm các đoạn gần nghĩa'],['Send the full text','Google indexes and retrieves passages','Maintain your own semantic index'])[s.kind]+'</strong>';
  }else if(has(/active goal state/)&&has(/goal.*quality bar/i)){
   title=t('Biến mục tiêu mơ hồ thành kết quả đo được','Turn vague goals into measurable outcomes');desc=t('Làm rõ yêu cầu, thêm tiêu chí kiểm chứng nếu phù hợp và kiểm tra mục tiêu đang có trước khi tạo.','Clarify the request, add a verifiable criterion where appropriate and check for an active goal first.');
   source=find(s.mode?/active goal state/:/Make it quantitative/);
   art='<p><s>'+t('Đọc thêm sách','Read more')+'</s></p><strong>'+t('Đọc ','Read ')+(s.n||10)+t(' trang mỗi ngày trong 7 ngày',' pages daily for 7 days')+'</strong><input data-var="n" aria-label="'+t('Số trang','Pages')+'" type="range" min="1" max="30" value="'+(s.n||10)+'">'+button('goal',s.mode?t('Đã có mục tiêu · Hỏi trước khi đổi','Goal exists · Ask before replacing'):t('Kiểm tra mục tiêu đang có','Check current goal'));toggle();
  }else if(has(/Sketch the command list/)&&has(/Smoke test/) && has(/doctor/)){
   title=t('Tạo công cụ dòng lệnh từ tài liệu dịch vụ','Build a command-line tool from service documentation');desc=t('Xác định chức năng, dựng công cụ và cài đặt. Thử lệnh ở thư mục khác để chắc rằng có thể gọi từ bên ngoài.','Identify functions, build and install the tool, then test from another folder.');
   source=find(s.mode?/Smoke test/:/Sketch the command list/);
   art=select('kind',t(['Xem hướng dẫn','Kiểm tra cấu hình'],['Show help','Check configuration']))+'<pre>$ tool-name '+(s.kind?'--json doctor':'--help')+'\n'+(s.mode?s.kind?'{"ok": true}':'doctor　 list　 read':'…')+'</pre>'+button('test',s.mode?t('Thử lại','Reset'):t('Chạy thử ở thư mục khác','Test in another folder'));toggle();
  }else if(!remote&&steps.length>1){
   // Compose a working sheet from supported actions, preserving their original order.
   const ops=steps.map(r=>{
    const x=r.text;
    if(/^(?:never|do not|avoid|không|đừng)/i.test(x))return;
    if(/deduplicat|remove duplicate|xóa trùng|loại.*trùng/i.test(x))return 'dedup';
    if(/average|mean\b|trung bình/i.test(x))return 'avg';
    if(/\bsum\b|tính tổng/i.test(x))return 'sum';
    if(/\bchart|\bplot|biểu đồ/i.test(x))return 'chart';
    if(/\b(?:export|save)\b|xuất tệp/i.test(x))return 'export';
    if(/\b(?:read|open|import|load)\b|đọc|nhập/i.test(x))return 'read';
   });
   if(ops.includes(undefined)||ops[0]!=='read'||!ops.some(x=>['dedup','avg','sum','chart'].includes(x))||!steps.some(x=>/\b(csv|xlsx|spreadsheet|excel|rows)\b|bảng tính/i.test(x.text)))return false;
   const labels={read:t('Đọc bảng','Read sheet'),dedup:t('Bỏ dòng trùng','Remove duplicates'),avg:t('Tính trung bình','Average'),sum:t('Tính tổng','Sum'),chart:t('Vẽ biểu đồ','Plot chart'),export:t('Xuất tệp','Export')};
   const label=i=>labels[ops[i]]+' '+(steps[i].text.match(/\b(?:csv|xlsx|pdf|png|svg|json)\b/i)?.[0]||'').toUpperCase();
   source=steps[s.i];title=label(s.i);desc=t('Thay đổi số trong bảng để xem kết quả ở bước đang chọn.','Change a value to inspect the result at the selected step.');
   footer='<div class="wf-rail">'+ops.map((op,i)=>button('step'+i,label(i),i===s.i)).join('')+'</div>';
   const values=[12,Number(s.value??24),12,36],visible=ops.slice(0,s.i+1);
   let data=values.slice();
   for(const op of visible){
    if(op==='dedup')data=[...new Set(data)];
    if(op==='avg'||op==='sum')data=[data.reduce((a,b)=>a+b,0)/(op==='avg'?data.length:1)];
   }
   art='<div class="wf-tools">12　<input type="number" min="0" max="100" data-var="value" aria-label="'+t('Giá trị dòng 2','Row 2 value')+'" value="'+values[1]+'">　12　36</div>'+lines(data.map(n=>(visible.includes('chart')?'<i style="--w:'+Math.min(100,n/Math.max(...data,1)*100)+'%"></i>':'')+'<b>'+n.toLocaleString(vi?'vi-VN':'en-US')+'</b>'));
   change=key=>{if(key.startsWith('step'))s.i=+key.slice(4)};
  }else return false;
 }
 if(!source)return false;
 root.innerHTML='<section class="wf"><div class="wf-top"><small>'+t('DỮ LIỆU MINH HỌA','SAMPLE DATA')+'</small>'+(seq?'<span>'+(s.i+1)+' / '+seq.length+'</span>':'')+'</div><h2>'+title+'</h2><p>'+desc+'</p>'+footer+'<div class="wf-paper">'+art+'</div><div class="wf-bottom"><details><summary>SKILL.md · '+t('Dòng ','Line ')+source.line+'</summary><pre>'+esc(d.lines[source.line-1])+'</pre></details>'+(seq?button('next',s.i===seq.length-1?t('Xem lại ↻','Replay ↻'):t('Tiếp theo →','Next →')):'')+'</div></section>';
 const el=root.querySelector('.wf');
 el.onclick=e=>{const b=e.target.closest('[data-do]');if(!b)return;change(b.dataset.do);draw();root.querySelector('[data-do="'+b.dataset.do+'"]')?.focus({preventScroll:true})};
 el.oninput=e=>{
  const a=e.target,key=a.dataset.var;if(!key||e.isComposing)return;
  const pos=a.selectionStart;s[key]=key==='value'?Math.max(0,Math.min(100,+a.value)):a.tagName==='SELECT'||a.type==='range'?+a.value:a.value;
  if(el.querySelector('.wf-canvas'))s.mode=0;
  if(a.type==='range'){el.querySelector('strong').textContent=t('Đọc ','Read ')+s.n+t(' trang mỗi ngày trong 7 ngày',' pages daily for 7 days');return}
  draw();const next=root.querySelector('[data-var="'+key+'"]');next?.focus({preventScroll:true});if(pos!=null)next?.setSelectionRange(pos,pos);
 };

 return true;
 }
 return draw()
};
})();
