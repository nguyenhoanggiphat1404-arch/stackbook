// A source reader. Each node keeps its original line and never runs file content.
(function(){
const glyphs={
 input:'<rect x="12" y="12" width="96" height="48" rx="10"/><path d="m25 28 7 6-7 6m14 0h12M67 34h26"/><circle cx="96" cy="55" r="10" class="fill"/><path d="M96 59v-9m-4 4 4-4 4 4"/>',
 files:'<path d="M9 21h34l8 9h55v30H9z M17 21v-9h36l8 9h38v9"/><path class="hot" d="M27 41h61M27 49h42"/>',
 fork:'<path d="M17 36h24q8 0 8-9v-6q0-9 10-9h37M48 36h48M41 36q8 0 8 9v6q0 9 10 9h37"/><circle cx="16" cy="36" r="7" class="solid"/><rect x="86" y="5" width="26" height="14" rx="4" class="fill"/><rect x="86" y="29" width="26" height="14" rx="4" class="fill"/><rect x="86" y="53" width="26" height="14" rx="4" class="fill"/>',
 collect:'<path d="M14 12h27q10 0 10 11v26q0 11-10 11H14M14 36h76"/><circle cx="14" cy="12" r="5"/><circle cx="14" cy="36" r="5"/><circle cx="14" cy="60" r="5"/><circle class="fill" cx="93" cy="36" r="17"/><path d="m85 36 6 6 10-13"/>',
 check:'<path d="M12 19h40M12 35h29M12 51h35"/><circle cx="75" cy="31" r="21"/><path class="hot" d="m66 31 6 6 12-13m7 23 15 15"/>',
 rank:'<path d="M13 14h94L73 39v17l-25 8V39z"/><path class="hot" d="M30 24h61M43 33h33"/>',
 file:'<path d="M37 6h34l15 15v45H37zM70 6v16h16"/><path class="hot" d="M47 33h27M47 43h19M47 53h12"/><circle cx="87" cy="52" r="13" class="fill"/><path d="m81 52 4 4 8-9"/>',
 window:'<rect x="9" y="8" width="102" height="56" rx="7"/><path d="M9 22h102M18 15h1m6 0h1m6 0h1M40 23v41"/><path class="hot" d="M49 34h49M49 43h35M49 52h41M17 34h14M17 43h9"/>',
 grid:Array.from({length:15},(_,i)=>'<rect x="'+(16+i%5*18)+'" y="'+(11+Math.floor(i/5)*18)+'" width="14" height="14" rx="3" opacity="'+[.3,.6,.9,.55,.25,.5,.95,1,.9,.6,.25,.4,.7,.5,.3][i]+'" class="solid"/>').join(''),
 loop:'<path d="M23 35a25 25 0 0 1 25-23h26q23 0 24 22M98 35l-9-8m9 8 7-10M98 43Q92 60 74 60H47Q26 60 23 41m0 0-7 10m7-10 10 7"/><path class="hot" d="m51 36 7 7 13-15"/>',
 edit:'<path d="M15 16h60M15 32h42M15 48h30M15 62h85"/><path class="hot" d="m59 51 5-15 30-30 11 11-31 31zM87 13l11 11"/>',
 gate:'<path d="M8 36h23m58 0h23M60 6l30 30-30 30-30-30z"/><path class="hot" d="m50 35 8 8 13-15"/>',
 fail:'<circle cx="60" cy="36" r="26"/><path d="m50 26 20 20m0-20L50 46"/>'
};
const clean=t=>String(t||'').replace(/!?(?:\[([^\]]+)\])\([^)]*\)/g,'$1').replace(/^[\s#>*•-]+|[*`]/g,'').replace(/\s+/g,' ').trim();
const short=(s,n=110)=>s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s;
function build(d,v,heading,remote){
 const nodes=[],lines=d.lines,body=d.body,desc=d.fields.description||'',manual=d.fields['disable-model-invocation']==='true';
 let title='',parallel=false,scene='';
 const add=(icon,label,note,line)=>{if(line>0)nodes.push({icon,label,note,line})};
 const find=rx=>lines.findIndex(s=>rx.test(s))+1;
 const at=rx=>d.sections.find(([,t])=>rx.test(t))?.[0];
 const first=lines.findIndex((l,i)=>i>d.end&&l.trim())+1;
 const entry=find(/^description:/)||first;
 const item=(icon,vi,en,sub,eng,n)=>add(icon,v(vi,en),v(sub,eng),n);
 if(d.name.toLowerCase()==='adhd'&&at(/Phase 1.*Diverge/i)&&at(/Phase 2.*Focus/i)&&at(/Output shape/i)){
  scene='adhd';
  title=v('Mở rộng ý tưởng rồi lọc theo từng góc nhìn','Explore different perspectives, then narrow the field');
  item('input','Bài toán mở','Open question','Kiểm tra xem bài toán có cần nhiều hướng giải hay không.','Check whether the problem needs divergent ideas.',at(/Pre-flight/i)||entry);
  item('fork','Tách nhiều nhánh','Diverge','Mỗi nhánh nghĩ độc lập theo một góc nhìn, chưa phê bình.','Explore independent frames without criticism.',at(/Phase 1.*Diverge/i));
  item('rank','Chấm và lọc','Score and filter','Chấm điểm, gom ý tưởng gần nhau và đào sâu nhóm nổi bật.','Score, cluster and develop the strongest ideas.',at(/Phase 2.*Focus/i));
  item('collect','Danh sách chọn lọc','Shortlist','Xem các nhóm ý tưởng, điểm số và phương án nổi bật.','Review clusters, scores and top picks.',at(/Output shape/i));
 }else if(d.name==='seo-maps'&&find(/Geocode business address/)&&find(/Calculate SoLV/)){
  scene='seo-maps';
  title=v('Đo thứ hạng tìm kiếm quanh một địa điểm','Track local search rankings across a map');
  item('grid','Dựng lưới','Build a grid','Đổi địa chỉ thành tọa độ và đặt các điểm đo quanh tâm.','Geocode the address and generate nearby points.',find(/Geocode business address/));
  item('gate','Duyệt chi phí','Approve cost','Chờ xác nhận trước khi gửi truy vấn tính phí.','Wait for consent before paid queries.',find(/Display cost estimate/));
  item('check','Đo từng điểm','Check each point','Tra thứ hạng và tính tỷ lệ điểm lọt top 3.','Look up ranks and calculate the share in the top three.',find(/Fire DataForSEO/));
  item('grid','Bản đồ nhiệt','Heatmap','Hiển thị độ phủ và lưu lưới để so sánh về sau.','Show coverage and save the grid for comparison.',find(/Render ASCII heatmap/));
 }else if(d.name==='ponytail'&&at(/smallest complete change/i)&&find(/Already in this codebase/)){
  scene='ponytail';
  title=v('Dừng ở cách đơn giản nhất đáp ứng đủ yêu cầu','Stop at the simplest complete solution');
  item('check','Xác định phạm vi','Scope the change','Tìm những nơi liên quan đến yêu cầu.','Trace every affected part.',at(/Before you write/i));
  item('gate','Có cần thêm?','Is it needed?','Bỏ những tính năng ngoài yêu cầu.','Drop unrequested features.',find(/Does it need to exist/));
  item('rank','Ưu tiên dùng lại','Reuse first','Mã có sẵn → thư viện chuẩn → thư viện đã cài.','Project code → standard library → installed packages.',find(/Already in this codebase/));
  item('edit','Sửa vừa đủ','Minimal change','Chọn cách đầu tiên giải quyết trọn vẹn công việc.','Use the first option that fully works.',find(/first option that fully works/));
 }else if(d.name==='tdd'&&find(/Red before green/i)&&find(/Refactoring is not part/i)){
  scene='tdd';
  title=v('Mỗi vòng chỉ kiểm tra một hành vi','One behavior per cycle');
  item('input','Chọn hành vi','Pick one behavior','Xác định nơi kiểm tra từ bên ngoài.','Identify the public seam to test.',at(/Seams/i));
  item('fail','Viết test thất bại','Red','Xác nhận test thất bại trước khi sửa mã.','Verify the test fails first.',find(/Red before green/i));
  item('collect','Cho test qua','Green','Chỉ viết đủ mã để test thành công.','Add only enough code to pass.',find(/only enough code/i));
  item('loop','Lặp lại','Repeat','Chuyển sang hành vi kế tiếp. Tái cấu trúc ở bước review riêng.','Move on. Refactor separately during review.',find(/One slice at a time/i));
 }else if(d.name==='pptx'&&at(/Editing Workflow/i)&&at(/Creating from Scratch/i)&&at(/Verification Loop/i)){
  scene='pptx';
  parallel=true;title=v('Chọn cách làm theo tài liệu bạn đang có','Choose a route based on your source material');
  item('files','Đọc bản có sẵn','Read an existing deck','Trích nội dung hoặc xem hình thu nhỏ của từng trang.','Extract text or inspect slide thumbnails.',at(/Reading Content/i));
  item('edit','Sửa theo mẫu','Edit a template','Phân tích bố cục mẫu, sửa nội dung rồi đóng gói lại.','Inspect the layout, edit slides and repack.',at(/Editing Workflow/i));
  item('window','Tạo từ đầu','Create from scratch','Dựng bộ slide mới khi chưa có tài liệu mẫu.','Build a new deck when no template is available.',at(/Creating from Scratch/i));
  item('loop','Kiểm tra sau khi sửa','Verify changes','Xem từng trang dưới dạng ảnh, sửa lỗi rồi kiểm tra lại.','Render pages as images, fix issues and inspect again.',at(/Verification Loop/i));
 }else if(d.name==='frontend-design'&&find(/Work in two passes/)&&find(/Then review that plan/)&&at(/self-critique/i)){
  scene='frontend-design';
  title=v('Từ yêu cầu thiết kế đến giao diện hoàn chỉnh','From design brief to finished interface');
  item('input','Hiểu chủ đề','Ground the design','Chọn hướng thể hiện gắn với nội dung và đối tượng sử dụng.','Anchor choices in the subject and its audience.',at(/Ground your designs/i)||entry);
  item('edit','Phác thảo','Plan the layout','Chọn bảng màu, phông chữ và so sánh các bố cục.','Choose a palette, typefaces and compare layouts.',find(/Work in two passes/));
  item('check','Đối chiếu yêu cầu','Review the plan','Thay những lựa chọn quá chung chung trước khi viết mã.','Replace generic choices before implementation.',find(/Then review that plan/));
  item('window','Dựng và tinh chỉnh','Build and refine','Dựng giao diện, giữ điểm nhấn chính và bỏ chi tiết thừa.','Build the page and remove distractions around the focal point.',find(/When writing the code/));
 }else if(/Call the Skill tool with "grilling"/i.test(body)){
  scene='grill-me';
  title=v('Chuyển yêu cầu sang skill phỏng vấn','Delegate to the interview skill');
  item('input','Kế hoạch cần làm rõ','Plan to clarify','Gọi /grill-me để bắt đầu.','Invoke /grill-me to start.',entry);
  item('fork','Gọi công cụ Skill','Call the Skill tool','Chuyển yêu cầu sang grilling.','Pass the request to grilling.',find(/Call the Skill tool/i));
  item('loop','grilling','grilling','Các câu hỏi do skill nhận việc xử lý.','The receiving skill handles the interview.',find(/Call the Skill tool/i));
 }else{
  const rows=[];let fence='';
  lines.forEach((l,i)=>{
   if(i<=d.end)return;
   const m=l.match(/^\s{0,3}(`{3,}|~{3,})/);
   if(m){if(!fence)fence=m[1];else if(m[1].startsWith(fence))fence='';return}
   if(!fence&&l.trim()&&!/^\s*(?:<|\||!\[|https?:|---)/.test(l))rows.push([i+1,l.trim()]);
  });
  const start=at(/^(?:when to|trigger|activation|inputs?\b|khi nào|đầu vào|usage$)/i);
  const output=at(/^(?:expected |final )?(?:output\b|outputs\b|deliverables?\b|return format|results?\b|đầu ra|kết quả)/i);
  const byLine=new Map(rows);
  const details=n=>{
   for(let i=n+1;i<=n+4;i++){
    const text=byLine.get(i);
    if(!text)continue;
    if(/^#|^\d+[.)]\s/.test(text))break;
    return clean(text);
   }
   return '';
  };
  const use=v(remote?.useVi,'')||desc.match(/(?:use (?:this skill )?(?:when|for|if|on)|trigger(?:s)? (?:on|when))\b[^.!?]+/i)?.[0]||'';
  title=short(clean(v(remote?.whatVi,'')||desc.split(/(?<=[.!?])\s/)[0]||d.name),145);
  if(manual||start||use)add('input',manual?v('Gọi thủ công','Manual invocation'):v('Khi sử dụng','When to use'),short(manual?'/'+d.name:details(start)||use||desc),manual?find(/^disable-model-invocation:/):start||entry);
  const headingSteps=d.sections.filter(([,h])=>/^(?:(?:step|phase|stage|bước|giai đoạn)\s*\d+|\d+[.)]\s)/i.test(clean(h)));
  const workflow=at(/^(?:workflow|process|procedure|instructions|steps|quy trình|các bước|hướng dẫn)\b/i);
  const stop=d.sections.find(([n])=>n>workflow)?.[0]||Infinity;
  const numbered=rows.filter(([n,l])=>(!workflow||n>workflow&&n<stop)&&/^\d+[.)]\s/.test(l));
  const explicit=headingSteps.every(([,h])=>/^(step|phase|stage|bước|giai đoạn)/i.test(clean(h)));
  let seq=headingSteps.length>=2&&(explicit||workflow)?headingSteps:numbered;
  if(seq===numbered){
   const runs=[];let run=[];
   for(const r of seq){if(parseInt(r[1])!==run.length+1){run=[]}if(parseInt(r[1])===run.length+1){if(!run.length)runs.push(run);run.push(r)}}
   seq=runs.sort((a,b)=>b.length-a.length)[0]||[];
   if(seq.length){
    const previous=d.sections.filter(([n])=>n<seq[0][0]).at(-1)?.[1]||'';
    const lead=lines.slice(Math.max(d.end+1,seq[0][0]-5),seq[0][0]-1).join(' ');
    if(/example|reference|avoid|anti-pattern|option|faq|pitfall|principles|requirements|examples|rules|criteria|or choose|traits:|ví dụ|lựa chọn/i.test(previous+' '+lead)||
      (!workflow&&!/steps?|workflow|procedure|process|in order|follow these|quy trình|các bước/i.test(previous+' '+lead)))seq=[];
   }
  }
  if(seq.length<2){
   parallel=true;
   seq=d.sections.filter(([n,h])=>n!==start&&n!==output&&!/^(?:appendix|license|references|examples?|installation|resources|overview|changelog|table of contents|credits)\b/i.test(h)&&!/^#\s/.test(lines[n-1]));
   if(!seq.length)seq=rows.filter(([,l])=>!/^#/.test(l));
  }
  const icon=t=>/check|audit|review|inspect|test|validate|verify|kiểm tra/i.test(t)?'check':/if |confirm|approval|decision|nếu |xác nhận/i.test(t)?'gate':/branch|parallel|split|chia /i.test(t)?'fork':/repeat|loop|retry|lặp/i.test(t)?'loop':/read|load|files?|input|đọc /i.test(t)?'files':/write|create|build|edit|viết|tạo /i.test(t)?'edit':/filter|sort|rank|lọc/i.test(t)?'rank':'file';
  for(const [n,h] of seq){
   if(n===output||n===start)continue;
   const txt=clean(heading(h)).replace(/^(?:(?:step|phase|stage|bước|giai đoạn)\s*)?\d+[.):-]?\s*[—–:-]?\s*/i,'');
   if(!txt)continue;
   const label=short(txt,46);
   add(icon(txt),label,short(label!==txt?txt:/^\d+[.)]/.test(h)?'':details(n),100),n);
  }
  if(output)add('collect',v('Đầu ra','Output'),short(details(output)||heading(d.sections.find(([n])=>n===output)[1])),output);
  if(!nodes.length&&entry)add('file',d.name||'SKILL.md',short(desc||clean(lines[entry-1])),entry);
 }
 if(!scene&&d.name==='ui-ux-pro-max'&&['color-contrast','touch-target-size','focus-states','4.5:1','44x44'].every(x=>d.body.includes(x)))scene='ux';
 if(d.name==='image-to-ui'&&at(/Render, compare/i))scene=d.name;
 if(d.name==='recommerce-buy'&&at(/Compare complete costs/i))scene=d.name;
 if(d.name==='web-design-guidelines'&&find(/Output findings/i))scene=d.name;
 if(d.name==='brainstorming'&&find(/Lay out the approaches/)&&at(/written design/i))scene='brainstorming';
 const supported={
  'find-skills':[/Verify Quality Before Recommending/i],
  'systematic-debugging':[/^## Phase 1:/im,/^## Phase 3:/im,/^## Phase 4:/im],
  'skill-creator':[/with-skill AND baseline/i,/^## Improving the skill/im],
  'writing-plans':[/2-5 minutes/],
  'copy-editing':Array.from({length:7},(_,i)=>new RegExp('### Sweep '+(i+1)+':')),
  'launch-strategy':Array.from({length:5},(_,i)=>new RegExp('### Phase '+(i+1)+':')),
  'page-cro':[/Value Proposition Clarity/i,/CTA Placement/i,/Friction Points/i],
  pdf:[/Text and Table Extraction/i,/Text from Scanned/i,/merge pdf/i,/split.*page|split pdf/i],
  docx:[/tracked changes/i,/clean (copy|document)|Accepting Tracked/i],
  'remotion-captions':[/Displaying captions/i],
  'remotion-render':[/remotion render /,/remotion still/,/--frames=/],
  'caveman-compress':[/Preserve EXACTLY/i]
 };
 if(Object.hasOwn(supported,d.name)&&supported[d.name].every(rx=>rx.test(body)))scene=d.name;
 return {title,nodes,parallel,scene};
}
// The figure and its explanation share a single selection. Only source text is external.
function exhibit(d,model,choice,v,esc,state={}){
 let methods;
 const {nodes,parallel,title,scene}=model;
 const t=(a,b)=>v(a,b),n=choice;
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const ink='var(--ink)',muted='var(--ex-muted)',blue='var(--lab)',mint='var(--sr-teal)',amber='var(--sr-amber)',violet='var(--sr-violet)',paper='var(--surface-card)',line='var(--border-subtle)';
 const box=(x,y,w,h,fill=paper,r=8,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 const txt=(x,y,a,size=15,color=ink,weight=500,anchor='start')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+esc(String(a))+'</text>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const path=(p,color,w=1.5,fill='none',attrs='')=>'<path d="'+p+'" stroke="'+color+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round" '+attrs+'/>';
 const trace=(p,c,w=2,i=0)=>path(p,c,w,'none','class="ex-trace" pathLength="1" style="--i:'+i+'"');
 const g=(s,i=0,cls='rise')=>'<g class="ex-'+cls+'" style="--i:'+i+'">'+s+'</g>';
 const check=(x,y,c)=>path('M'+x+' '+y+'l5 5 10-12',c,2.6);
 const centered=(x,y,s,size,c)=>txt(x,y,s,size,c,600,'middle');
 const screw=(x,y)=>dot(x,y,4,'#111b29')+dot(x,y,3,'#83929f')+path('M'+(x-2)+' '+(y+1)+'l4-2','#344454',1);
 let art='',options=[],lead=title,result='',note='',lineNo=nodes[0].line,kicker=t('Ví dụ minh họa','Illustrative example'),prompt='',summary='';
 const pick=(labels,answers,notes,idx=n)=>{
  options=labels;result=answers[n];note=notes[n];lineNo=nodes[idx]?.line||lineNo;
 };
 if(scene==='find-skills'){
  lead=t('Tìm và cài skill phù hợp với công việc','Find and install a skill for a task');
  prompt=t('Chọn việc đang cần làm','Choose your task');
  options=t(['Đọc hóa đơn','Làm slide','Chỉnh hợp đồng'],['Read invoices','Make slides','Edit a contract']);
  const tools=['pdf','pptx','docx'];
  art=box(39,42,540,297,paper,18,line)+box(61,63,496,52,'var(--surface-control)',26)+
   path('M91 77a10 10 0 1 0 .1 0M98 95l9 9',muted,2)+txt(121,96,options[n],18)+
   repeat(3,i=>{const k=(n+i)%3,y=135+i*62;return g(box(62,y,494,53,i?'var(--ex-bg)':'var(--lab-wash)',9,i?line:blue)+box(73,y+8,47,37,['#b44736','#b95628','#295fa5'][k],5)+centered(96,y+31,tools[k].toUpperCase(),12,'white')+txt(138,y+32,t(['Đọc trang và bảng số liệu','Dựng bài thuyết trình','Sửa văn bản Word'],['Read pages and tables','Build a presentation','Edit Word text'])[k],16)+(i?'':check(518,y+27,blue)),i,'page')});
  result=t('Gợi ý thử ','Suggested skill · ')+tools[n];summary=t('Đây là ba công cụ ví dụ, không phải kết quả tìm kiếm trực tiếp.','Three examples, not live search results.');
  note=t('Tìm theo nhu cầu, xem công cụ phổ biến rồi kiểm tra nguồn và khả năng đáp ứng. Bạn quyết định có cài hay không.','Search by need, check popularity, then verify the source and fit. You decide whether to install.');
  lineNo=d.lines.findIndex(l=>/Verify Quality Before Recommending/i.test(l))+1;
 }else if(scene==='systematic-debugging'){
  lead=t('Tìm nguyên nhân gốc trước khi sửa lỗi','Find the root cause before fixing a bug');
  prompt=t('Thử kiểm tra từng nguyên nhân','Test one cause at a time');
  options=t(['Bật công tắc','Thử ổ điện','Cắm lại dây'],['Switch on','Check outlet','Reconnect']);
  const on=n===2;
  art=box(24,28,572,321,'#232f41',16)+box(24,291,572,58,'#8e644c',5)+path('M24 293H596','#d6a578',4)+
   box(69,132,79,103,'#dbddd6',9,'#919997')+dot(108,182,28,'#b4bfbb')+repeat(2,i=>dot(98+i*20,182,4,'#273138'))+
   (n?g(dot(108,148,5,'#169c6d')+check(161,146,'#74e7b4'),1):'')+
   path('M380 306Q332 336 218 314Q'+(on?103:166)+' 300 '+(on?108:166)+' 200','#0f1724',6)+
   ('<g data-slider="'+(on?-59:0)+'" style="transform:translateX('+(on?-59:0)+'px)">'+box(150,173,34,37,'#2f3946',6,'#101821')+(on?'':path('M157 174v-16m19 16v-16','#dfe0d3',4))+'</g>')+
   path('M398 298l75-120-104-82','#131e27',18)+path('M398 298l75-120-104-82','#e4b650',11)+dot(473,178,14,'#947032')+screw(473,178)+box(336,291,124,17,'#dbab45',8)+
   (on?'<g class="ex-lamp">'+repeat(14,i=>dot(340,153,34+i*6,'#ffe29608'))+path('M300 128L200 292H463L380 128Z' ,'none',0,'#ffd57042')+dot(340,143,24,'#ffedab')+'</g>':dot(340,143,24,'#a5adae'))+
   path('M282 144l29-64q35-31 66 0l26 64Z','#a97724',2,'#e7b344')+path('M288 142h110','#ffe19b',4)+txt(49,66,on?t('Đèn đã sáng','Light on'):t('Đèn chưa sáng','No light'),17,'#fff',600);
  result=t(['Xác nhận lỗi','Loại trừ một nguyên nhân','Tìm thấy dây bị lỏng'],['Reproduce the problem','Rule out the outlet','Found a loose plug'])[n];
  note=t(['Bật công tắc mà đèn vẫn tối. Ghi nhận hiện tượng trước khi thay bóng.','Ổ điện có nguồn. Kiểm tra tiếp điểm nối giữa đèn và ổ điện.','Cắm lại dây rồi bật đèn để kiểm chứng. Chỉ thay đổi một yếu tố nên biết cách nào đã khắc phục lỗi.'],['Reproduce the failure before replacing anything.','The outlet works. Inspect the connection.','Reconnect and test again. Changing one thing isolates the cause.'])[n];
  lineNo=d.lines.findIndex(l=>[/^## Phase 1:/i,/^## Phase 3:/i,/^## Phase 4:/i][n].test(l))+1;
 }else if(scene==='skill-creator'){
  lead=t('Tạo và kiểm tra chất lượng hướng dẫn cho AI','Create and test instructions for an AI skill');
  prompt=t('So sánh cùng một cuộc họp','Compare the same meeting');
  options=t(['Không dùng skill','Dùng bản nháp','Sau góp ý'],['Without skill','First draft','After feedback']);
  const names=t(['Việc cần làm','Người phụ trách','Hạn hoàn thành'],['Action','Owner','Deadline']);
  art=box(101,26,418,328,'#775641',18)+box(118,45,384,288,'#fffdf2',4)+box(231,13,158,48,'#87969f',8)+box(245,20,130,28,'#b7c0c4',4)+screw(254,34)+screw(366,34)+
   txt(144,105,t('Biên bản họp','Meeting record'),23,'#1d393c',680)+repeat(3,i=>g(path('M141 '+(127+i*64)+'h335','#dbd4c6')+box(146,142+i*64,23,23,'none',4,'#85928a')+(i<=n?check(151,153+i*64,'#207158'):'')+txt(185,156+i*64,names[i],13,'#646a6c')+txt(185,178+i*64,i<=n?t(['Gửi báo giá','Mai','Thứ Sáu'],['Send quote','Mai','Friday'])[i]:t('Còn thiếu','Missing'),17,i<=n?'#19302d':'#a43526',620),i*2));
  result=(n+1)+'/3 '+t('chi tiết được giữ lại','details retained');
  note=t('Dùng đúng một đầu bài để so sánh. Người đọc chỉ ra mục bị thiếu, tác giả sửa hướng dẫn rồi kiểm tra lại. Các điểm số ở đây chỉ là ví dụ.','Compare identical prompts. Review omissions, revise the instructions, then retest. Scores are illustrative.');
  lineNo=d.lines.findIndex(l=>n===2?/^## Improving the skill/i.test(l):/with-skill AND baseline/i.test(l))+1;
 }else if(scene==='writing-plans'){
  lead=t('Tách một việc lớn thành việc có thể làm ngay','Break a project into doable pieces');
  prompt=t('Xem một phần của kế hoạch','Explore a task');
  options=t(['Chuẩn bị','Thực hiện','Kiểm tra'],['Prepare','Build','Verify']);
  const labels=t(['Chọn ảnh sản phẩm','Thêm ảnh vào trang','Kiểm tra ảnh hiển thị'],['Choose a product photo','Add it to the page','Verify the image']);
  art=box(39,63,542,270,paper,14,line)+txt(69,104,t('Trang bán hàng','Product page'),23,ink,650)+
   repeat(3,i=>g(box(64,128+i*62,490,51,i===n?'var(--lab-wash)':'var(--ex-bg)',7,i===n?blue:line)+dot(95,153+i*62,14,i===n?blue:muted)+centered(95,158+i*62,i+1,14,paper)+txt(122,159+i*62,labels[i],16)+txt(469,159+i*62,[3,5,2][i]+t(' phút',' min'),14,muted),i))+g(dot(502,75,42,paper)+repeat(12,i=>dot(502+Math.sin(i*Math.PI/6)*33,75-Math.cos(i*Math.PI/6)*33,2,muted))+trace('M502 75V51M502 75l'+[16,12,20][n]+' '+[0,15,-12][n],blue,3),1);
  result=labels[n];note=t(['Đầu vào là ảnh đã duyệt. Hoàn thành khi đã chọn đúng một ảnh rõ nét.','Chỉ thay ảnh của sản phẩm cần sửa. Giữ nguyên tên và giá.','Mở trang bán hàng và so sánh với ảnh đã duyệt.'],['Start with approved photos. Choose one clear image.','Update only the image. Keep the name and price.','Open the page and compare with the approved photo.'])[n];
  summary=t('Mỗi việc nhỏ có kết quả kiểm tra được. Thời gian trên hình là ví dụ.','Each task has a checkable outcome. Times are illustrative.');lineNo=d.lines.findIndex(l=>/2-5 minutes/.test(l))+1;
 }else if(scene==='copy-editing'){
  lead=t('Biên tập nội dung quảng cáo qua từng lượt rà soát','Edit marketing copy in focused passes');
  prompt=t('Bạn đang muốn kiểm tra điều gì?','What should the editor check?');
  options=t(['Dễ hiểu','Giọng điệu','Lợi ích','Bằng chứng','Cụ thể','Cảm xúc','Rủi ro'],['Clarity','Voice','Benefit','Proof','Specificity','Emotion','Risk']);
  const edits=t(['Lưu hóa đơn','Giữ hóa đơn của bạn','Tìm lại ngay khi cần','Xem bản dùng thử','Tìm theo ngày mua','Yên tâm khi đổi hàng','Thử mà không cần thẻ'],['Save receipts','Keep your receipts','Find them when needed','See the demo','Find by purchase date','Return items with ease','Try without a card']);
  art=box(57,40,503,298,'#fff9ec',6,'#d8cbb0')+repeat(9,i=>path('M82 '+(93+i*26)+'h451','#e4dccd',1))+
   txt(94,79,'0'+(n+1)+'  /  07',14,'#756746',650)+txt(96,140,t('Giải pháp lưu trữ tối ưu','An optimal storage solution'),22,'#534937')+
   trace('M90 133q140 5 302-4','#bd5034',2.7)+g(box(91,184,401,35,'#f3df8a',3)+txt(100,210,edits[n],22,'#273e33',620),3)+
   repeat(7,i=>box(93+i*62,285,51,9,i===n?'#296a55':'#d8d2c6',4));
  result=options[n];note=t('Câu tô màu là một hướng viết thử. Chỉ giữ lời hứa nếu sản phẩm thực sự làm được điều đó.','The highlight is a possible rewrite. Keep claims only when supported by the product.');lineNo=d.lines.findIndex(l=>l.includes('### Sweep '+(n+1)+':'))+1;
 }else if(scene==='launch-strategy'){
  lead=t('Lên kế hoạch ra mắt sản phẩm','Plan a product launch');
  options=t(['Nội bộ','Nhóm nhỏ','Thử rộng','Truy cập sớm','Công khai'],['Internal','Alpha','Beta','Early access','Public']);prompt=t('Chọn đợt ra mắt','Choose a launch phase');
  const cuts=[4,10,22,40,72];
  art=box(174,26,272,54,paper,9,line)+centered(310,60,t('Bản phát hành','Release'),20,blue)+repeat(72,i=>{
   const col=i%12,row=Math.floor(i/12),x=66+col*44,y=118+row*42,c=i<cuts[n]?mint:line;
   return g(dot(x,y,7,c)+path('M'+(x-12)+' '+(y+20)+'q0-13 12-13t12 13Z','none',0,c),row+col*.23,'pop')
  });
  result=options[n];note=t(['Thử với chính nhóm làm sản phẩm, ghi lại lỗi rõ nhất.','Mời vài người phù hợp và quan sát họ dùng thử.','Mở cho nhiều nhóm hơn để tìm những tình huống còn thiếu.','Mời những người đã đăng ký sớm và theo dõi phản hồi.','Công bố rộng rãi và tiếp tục theo dõi sau ngày ra mắt.'],['Test with the team.','Invite a small group and observe.','Broaden testing to catch new cases.','Invite the waiting list and gather feedback.','Launch publicly and continue monitoring.'])[n];
  summary=t('Màu xanh biểu thị nhóm được mời. Số người chỉ để minh họa.','Green marks invited people. Counts are illustrative.');lineNo=d.lines.findIndex(l=>l.includes('### Phase '+(n+1)+':'))+1;
 }else if(scene==='page-cro'){
  lead=t('Tìm điểm khiến khách bỏ cuộc trên trang web','Find where a web page loses customers');
  prompt=t('Thử thay đổi trên trang','Try a page change');options=t(['Làm rõ lợi ích','Nút đặt lịch','Bớt câu hỏi'],['Clarify the offer','Booking button','Fewer fields']);
  art=box(73,33,474,311,paper,15,line)+box(73,33,474,43,'#215745',13)+txt(97,61,'MỘC   /   Studio',15,'#fff',650)+
   g(txt(105,117,t('Học làm gốm trong 90 phút','Make pottery in 90 minutes'),22,ink,650),1)+
   repeat(n===2?1:3,i=>g(box(104,140+i*42,412,34,'var(--surface-control)',6)+txt(117,162,t(['Email nhận lịch','Địa chỉ','Nghề nghiệp'],['Booking email','Address','Occupation'])[i],14,muted),i))+g(box(104,n===2?190:274,412,44,n?blue:'var(--surface-control)',8)+centered(310,n===2?217:301,n?t('Chọn giờ học','Choose a time'):t('Tiếp tục','Continue'),16,n?paper:ink),2);
  result=options[n];note=t(['Khách thấy ngay sẽ học gì và mất bao lâu.','Tên nút nói rõ điều gì sẽ xảy ra khi bấm.','Chỉ hỏi thông tin cần để xác nhận. Muốn biết có hiệu quả không, hãy so sánh số lượt đặt lịch.'],['Show what visitors learn and how long it takes.','Describe what happens when clicked.','Keep only essential details. Compare completed bookings to evaluate the change.'])[n];
  lineNo=d.lines.findIndex(l=>[/Value Proposition Clarity/i,/CTA Placement/i,/Friction Points/i][n].test(l))+1;
 }else if(scene==='pdf'){
  lead=t('Trích xuất và sắp xếp nội dung tệp PDF','Extract and organize PDF content');
  options=t(['Tách một trang','Ghép tài liệu','Lấy bảng số liệu','Đọc bản quét'],['Extract a page','Merge files','Extract a table','Read a scan']);
  prompt=t('Chọn công việc trên tệp PDF','Choose a PDF task');
  const page=(x,y,k,c)=>box(x+4,y+6,124,167,'#10182926',5)+box(x,y,124,167,'#fffdf7',4,'#d3cfc5')+
   box(x+12,y+12,33,14,c,3)+txt(x+16,y+23,'PDF',10,'white',700)+txt(x+93,y+23,'0'+k,12,'#575c63')+path('M'+(x+12)+' '+(y+40)+'h89m-89 7h60','#8a949c',2)+
   (k===2?repeat(4,j=>box(x+12,y+60+j*19,100,18,j%2?'#e9f1ee':'#d6e8df',0)+txt(x+16,y+73+j*19,['T1','T2','T3','T4'][j],10,'#335e50')+txt(x+78,y+73+j*19,[120,180,150,230][j],11,'#244437')):repeat(7,j=>path('M'+(x+12)+' '+(y+63+j*11)+'h'+[93,80,70,86,61,92,78][j],'#a0a8ae',2)))+txt(x+12,y+153,'MỘC  /  2026',9,'#737982');
  art=centered(149,44,t('Tài liệu gốc','Original'),15,muted)+centered(465,44,t('Bạn nhận được','Result'),15,muted)+
   page(46,84,1,'#b3543a')+page(93,103,3,'#4a689e')+page(140,123,2,'#24705b')+
   trace('M280 192h72m-10-9 10 9-10 9',blue,2,1);
  if(n===0)art+=g(page(405,104,2,'#24705b'),3,'page');
  if(n===1)art+=repeat(3,j=>g(page(371+j*34,78+j*23,j+1,'#245bb2'),j+1,'page'));
  if(n===2)art+=box(377,102,187,177,paper,10,line)+repeat(4,j=>g(txt(392,142+j*36,'T'+(j+1),14,muted)+box(421,129+j*36,[58,86,72,110][j],16,mint,3)+txt(554,142+j*36,[120,180,150,230][j],12,ink,600,'end'),j+1,'grow'));
  if(n===3)art+=g(box(377,112,199,149,paper,10,line)+txt(396,148,t('Văn bản có thể sao chép','Copyable text'),14,blue,600)+repeat(4,j=>txt(397,174+j*21,'T'+(j+1)+'    '+[120,180,150,230][j],14)),2)+path('M142 208h120',mint,3,'none','class="ex-scan"');
  result=t(['Chỉ giữ trang số 2','Một tệp gồm 3 trang','4 dòng số liệu','Chữ trong ảnh thành văn bản'],['Only page 2','One three-page file','Four data rows','Image to text'])[n];
  note=t(['Tạo bản riêng để gửi đúng trang cần thiết. Tài liệu gốc vẫn còn đủ trang.','Gộp các tệp theo thứ tự bạn chọn để người nhận chỉ cần mở một tài liệu.','Đọc từng hàng và cột. Bốn thanh bên trái giúp bạn thấy ngay tháng nào cao nhất.','Nhận dạng chữ trên bản quét. Nên đối chiếu các con số với bản gốc.'],['Keep a separate copy of page 2.','Join the files in the chosen order.','Read each row and compare the values.','Recognize the printed text, then double-check the numbers.'])[n];
  lineNo=d.lines.findIndex(l=>[/split pdf|split.*page/i,/merge pdf/i,/Text and Table Extraction/i,/Extract Text from Scanned/i][n].test(l))+1||nodes[0].line;
 }else if(scene==='docx'){
  lead=t('Chỉnh sửa tài liệu Word và theo dõi thay đổi','Edit Word documents with tracked changes');
  options=t(['Bản ban đầu','Theo dõi sửa đổi','Chấp nhận sửa'],['Original','Track changes','Accept edit']);
  prompt=t('Xem hợp đồng ở trạng thái nào?','Choose a document state');
  art=box(95,39,395,314,'#0002',4)+box(85,30,395,314,'#fffcf4',4,'#cfcac2')+
    txt(117,69,'MỘC     /     2026',12,'#48604c',700)+txt(117,118,t('Hợp đồng dịch vụ','Service agreement'),23,'#222b32',650)+path('M117 136h324','#cbc6b8')+
    txt(117,176,t('Phí mỗi tháng','Monthly fee'),16,'#3d4853')+
    (n<2?txt(117,220,'120 USD',24,n?'#af3a35':'#22323a',600):'')+
    (n===1?trace('M114 212H220','#b0443e',2.4)+trace('M360 212h75l28-29h21','#3368bc',1.5,2)+g(box(460,130,144,78,'#e1ecff',10)+txt(473,155,'An',16,'#274982',700)+txt(473,180,t('Đã sửa giá','Edited price'),14,'#274982'),4):'')+
    (n?g(txt(n===1?241:117,220,'150 USD',24,'#107151',650),2):'')+repeat(4,i=>path('M117 '+(254+i*13)+'h'+[285,313,242,144][i],'#d4d0c9',3));
  result=t(['120 USD mỗi tháng','An đề xuất 150 USD','150 USD mỗi tháng'],['120 USD monthly','An proposes 150 USD','150 USD monthly'])[n];
  note=t(['Đọc giá hiện tại trước khi sửa.','Giá cũ bị gạch đi nhưng vẫn còn trong lịch sử sửa đổi. Người đọc có thể xem và quyết định.','Bản sạch chỉ giữ giá mới sau khi chấp nhận thay đổi.'],['Read the existing amount.','Keep the previous amount visible so someone can review it.','The clean copy keeps the accepted price.'])[n];
  lineNo=d.lines.findIndex(l=>n===2?/clean (copy|document)|Accepting Tracked/i.test(l):/tracked changes/i.test(l)&&!l.startsWith('description:'))+1||nodes[0].line;
 }else if(scene==='remotion-captions'){
  lead=t('Canh thời gian phụ đề theo lời thoại','Sync captions to spoken words');
  prompt=t('Chọn một thời điểm trong video','Select a moment in the video');
  options=['00:01','00:03','00:05'];
  const captions=t(['Hôm nay','mình cùng học','một điều mới.'],['Today','let’s learn','something new.']);
  art=box(43,19,534,238,'#243c55',14)+dot(414,96,46,'#efc783')+path('M44 210l120-113 89 67 68-40 134 78 53-38 68 42v39H44Z','none',0,'#47756f')+path('M44 232l108-59 125 35 97-27 202 52v19H44Z','none',0,'#214f48')+
   g(box(155,177,310,51,'#101519df',8)+centered(310,210,captions[n],23,'#fff'),0)+repeat(114,i=>box(53+i*4.5,283-(i*17%12),2,6+2*(i*17%12),Math.floor(i/38)===n?blue:line,1))+
   repeat(3,i=>box(49+i*175,312,171,38,n===i?blue:paper,6,line)+centered(134+i*175,336,captions[i],14,n===i?paper:muted))+
   '<g data-slider="'+(134+n*175)+'" style="transform:translateX('+(134+n*175)+'px)">'+path('M0 262V355',amber,2)+dot(0,264,5,amber)+'</g>';
  result=captions[n];note=t('Mỗi câu có thời điểm bắt đầu và kết thúc. Phụ đề tương ứng hiện lên đúng lúc lời nói vang lên.','Each caption has a time range. The matching phrase appears as it is spoken.');lineNo=d.lines.findIndex(l=>/Displaying captions/i.test(l))+1;
 }else if(scene==='remotion-render'){
  lead=t('Xuất video từ dự án Remotion','Export a video from a Remotion project');
  prompt=t('Bạn cần xuất gì?','Choose the export');
  options=t(['Video đầy đủ','Một ảnh tĩnh','Một số khung hình'],['Full video','One still','Selected frames']);
  const frame=(x,y,i)=>box(x,y,149,95,'#123449',6)+dot(x+31+i*22,y+29,15,'#ffcf79')+path('M'+x+' '+(y+74)+'l48-31 52 26 26-12 23 11v25H'+x+'Z','none',0,'#49857e')+txt(x+10,y+85,'#'+[0,30,90][i],11,'#fff');
  art=repeat(3,i=>g(frame(58+i*177,47,i),i))+path('M61 160h497',line,3)+repeat(25,i=>path('M'+(61+i*20.7)+' 161v'+(i%4===0?11:5),muted,1))+
    (n===0?g(box(99,214,416,94,paper,12,line)+dot(151,261,24,blue)+path('M145 248l19 13-19 13z','none',0,paper)+txt(198,268,'video.mp4',24,ink,650)+trace('M114 292h384',mint,4,3),2):
     n===1?g(frame(235,213,1)+centered(310,338,t('ảnh-tĩnh.png','still.png'),15,blue),1,'page'):repeat(3,i=>g(frame(58+i*177,213,i)+centered(132+i*177,335,t('phần-tử-','element-')+String([0,30,90][i]).padStart(2,'0')+'.png',14,blue),i+2,'page')));
  result=options[n];note=t(['Dựng các khung hình theo thứ tự và ghép thành một video.','Chọn một khoảnh khắc để làm ảnh bìa.','Xuất riêng các ảnh cần kiểm tra trước khi dựng cả video.'],['Render frames in order into one video.','Pick a still for a cover.','Export selected frames to inspect them.'])[n];
  lineNo=d.lines.findIndex(l=>[/remotion render /,/remotion still/,/--frames=/][n].test(l))+1||nodes[0].line;
 }else if(scene==='caveman-compress'){
  lead=t('Rút ngắn hướng dẫn mà vẫn giữ điều quan trọng','Shorten instructions without losing constraints');
  options=t(['Bản gốc','Phần có thể bỏ','Bản gọn'],['Original','Removable words','Shortened']);
  prompt=t('Xem câu thay đổi thế nào','Explore the edit');
  const phrases=t(['Xin bạn vui lòng','giữ lại tệp','báo-cáo.pdf','và hãy nhớ rằng','không đổi tên tệp.'],['Would you please','keep the file','report.pdf','and remember to','never rename it.']);
  let row=0;
  art=box(94,22,430,332,'#f9f5eb',9)+txt(129,65,'NOTES.md',15,'#505652',600)+path('M129 78h356','#bbc1ba')+phrases.map((s,j)=>{
    const filler=j===0||j===3;if(n===2&&filler)return '';
    const y=122+row++*46;
    return g((j===2||j===4?box(120,y-27,322,36,'#d1ebda',5):'')+txt(131,y,s,21,filler&&n===1?'#a33835':'#222e38',j===2?650:450)+(filler&&n===1?trace('M126 '+(y-7)+'h187','#b74440',2,j):''),j);
  }).join('');
  result=t(['Có lời dẫn dài','Giữ tên tệp và điều cấm','Ngắn hơn, vẫn đủ ý'],['Long introduction','Protect file and restriction','Concise and complete'])[n];
  note=t('Tên tệp và yêu cầu không đổi tên phải được giữ nguyên. Chỉ bỏ lời dẫn không làm thay đổi ý nghĩa.','Keep the filename and the restriction intact. Drop only unnecessary phrasing.');lineNo=d.lines.findIndex(l=>/Preserve EXACTLY/i.test(l))+1;
 }else if(scene==='brainstorming'){
  lead=t('Phát triển ý tưởng thành kế hoạch cụ thể','Develop a rough idea into a concrete plan');
  prompt=t('Bạn có thời gian học lúc nào?','When can you study?');
  options=t(['Trên xe buýt','Giờ nghỉ trưa','Trước khi ngủ'],['On the bus','At lunch','Before bed']);
  const topics=t(['Nghe lại bài','Thẻ ghi nhớ','Tự kiểm tra'],['Audio lesson','Flashcards','Self-test']);
  const reason=t(['Tay đang bận, mạng chập chờn.','Chỉ có vài phút giữa hai buổi học.','Cần biết phần nào còn quên.'],['Hands busy, unreliable internet.','Only a few minutes between classes.','Find out what you forgot today.']);
  const plan=t(['Tải trước một đoạn ghi âm 5 phút.','Ôn 5 thẻ, giữ lại các từ khó.','Trả lời 3 câu, đánh dấu câu sai.'],['Download five minutes of audio.','Review five cards and save tricky words.','Answer three questions and flag mistakes.']);
  methods=topics;
  const selected=state.method??n;
  const pin=(x,y,c)=>dot(x+1,y+3,5,'#16192144')+dot(x,y,5,c)+dot(x-1,y-1,1.8,'#ffffffb0');
  art=box(15,15,590,348,'#796248',16)+box(20,20,580,338,'#c6a579',12)+box(28,28,564,322,'#b19066',8)+
    repeat(265,i=>dot(32+i*97%554,34+i*47%308,i%2?.8:1.25,i%3?'#76553444':'#f4e1be55'))+
    box(140,39,340,68,'#fff6dd',3)+centered(310,66,options[n],18,'#302c2c')+centered(310,90,reason[n],14,'#554636')+pin(310,43,'#d15a42');
  for(let j=0;j<3;j++){
   const x=111+j*199,c=['#275b9a','#734e9f','#12634b'][j];
   art+=trace('M310 107Q310 126 '+x+' 148',j===selected?'#fcf5d3':'#6c543e',j===selected?4:1.4,j);
   const picture=j===0?repeat(17,k=>path('M'+(x-48+k*6)+' '+(199-9*Math.sin(k*.7)**2)+'v'+(6+22*Math.sin(k*.7)**2),c,3)):
   j===1?repeat(3,k=>'<g transform="rotate('+(k-1)*13+' '+x+' 220)">'+box(x-24,174,48,46,'#fff9e6',4,c)+path('M'+(x-14)+' 191h28m-28 10h18',c,2)+'</g>'):
   repeat(3,k=>box(x-39,179+16*k,11,11,'none',2,c)+path('M'+(x-19)+' '+(185+16*k)+'h52',c,2)+(k<2?check(x-39,182+16*k,c):''));
   art+=g('<g transform="rotate('+[-3,1,3][j]+' '+x+' 202)">'+box(x-77,151,158,119,'#261b1833',3)+box(x-79,147,158,119,['#e1efff','#eee6ff','#e0f6e7'][j],3)+picture+centered(x,249,topics[j],16,c)+pin(x,150,c)+'</g>',j+1);
   if(j===selected)art+=trace('M'+x+' 272Q'+x+' 289 310 300','#fff6cc',3,5);
  }
  art+=g(box(90,299,440,42,'#fff9e8',4)+centered(310,325,plan[selected],16,'#2d3b36')+pin(102,309,'#b44c42'),7);
  summary=t('Gợi ý ban đầu','First suggestion')+' · '+topics[n]+' — '+reason[n];
  result=state.approved?t('Đã duyệt bản nháp trong ví dụ','Example draft approved'):t('Bản nháp để bạn duyệt','Draft for your review');
  note=options[n]+' · '+plan[selected]+(state.approved?t(' Tiếp theo, chia kế hoạch thành từng việc nhỏ.',' Next, break the plan into small tasks.'):'');
  lineNo=d.lines.findIndex(l=>state.approved?/^3\. Get .*approval/.test(l):l.includes('Lay out the approaches'))+1;
 }else if(scene==='ponytail'){
  lead=t('Tận dụng mã có sẵn và chỉ viết phần còn thiếu','Reuse existing code and write only what is missing');
  prompt=t('Bạn muốn thay đổi điều gì?','What would you like to change?');
  const drawers=t(['Bỏ phần không cần','Dùng lại phần đã có','Dùng tính năng có sẵn','Dùng công cụ đã cài','Viết một dòng dễ hiểu','Viết phần cần thiết'],['Skip extra work','Reuse project parts','Built-in features','Installed tools','One readable line','Minimal new code']);
  const tasks=t(['Thêm nút Lưu','Chọn ngày sinh','Tính phí giao hàng','Bắn pháo hoa khi lưu','Xuất báo cáo PDF','Gọn tên người dùng'],['Add a Save button','Pick a birth date','Price a delivery','Add extra effects','Export a PDF','Trim spaces']);
  const order=[1,2,5,0,3,4],stop=order[n];
  options=tasks;result=drawers[stop];
  note=t(['Trang hồ sơ đã có nút Lưu. Dùng lại nút ấy để màu sắc, thao tác và thông báo giống nhau trên cả hai trang.','Dự án chưa có ô chọn ngày. Trình duyệt đã hỗ trợ lịch, nên có thể dùng ngay mà không cài thêm công cụ.','Phí phụ thuộc vào quận và cân nặng. Khi các cách có sẵn đều không đáp ứng, chỉ viết quy tắc tính phí và kiểm tra các mốc cân nặng.','Khách chỉ cần lưu biểu mẫu. Bỏ hiệu ứng pháo hoa để tránh làm họ phân tâm.','Ứng dụng đã có công cụ tạo PDF cho hóa đơn. Dùng lại công cụ đó để xuất báo cáo.','Một thao tác ngắn có thể bỏ khoảng trắng ở hai đầu tên. Không cần làm thêm công cụ xử lý văn bản.'],['The profile page already has a Save button. Reuse it so both pages look and behave alike.','The project has no date picker. The browser already has a calendar, so no installation is needed.','Rates depend on district and weight. When existing options fall short, implement just those rules and check weight boundaries.','The customer only needs to save the form. Skip the unrequested confetti.','The app already creates PDF invoices. Use the same installed tool to export reports.','A single readable operation trims both ends of the name. No new text tool is needed.'])[n];
  lineNo=d.lines.findIndex(l=>l.startsWith((stop+1)+'. ')&&/exist|codebase|platform feature|installed dependency|one line|minimum code/i.test(l))+1||nodes[2].line;
  summary=t('Ponytail xét từ trên xuống và dừng ở cách đầu tiên làm trọn việc.','Ponytail stops at the first option that fully solves the task.');
  // Six independently translating drawers: body, rails, rear lip, paper, face, pulls, screws and status lamps.
  art='<ellipse cx="323" cy="358" rx="242" ry="17" fill="#080d16" opacity=".16"/>'+
   box(148,325,28,27,'#263341',4)+box(442,325,28,27,'#263341',4)+box(518,285,22,27,'#263341',4)+
   path('M123 57L193 19H563L493 57Z','#8394a6',1,'#8493a6')+path('M493 57L563 19V302L493 340Z','#354458',1,'#354457')+
   box(123,56,370,284,'#536376',6,'#8493a6')+box(132,66,352,264,'#152132',3)+
   path('M143 49l46-24h349l-45 24z','#a3b0be',1,'#74869c')+
   repeat(9,i=>path('M'+(376+i*13)+' 41l18-10','#43546a',3))+
   repeat(6,i=>path('M513 '+(95+i*6)+'l29-16','#1f3042',2))+screw(515,272)+screw(547,254);
  for(const j of [0,1,2,3,4,5].filter(j=>j!==stop).concat(stop)){
   const y=70+j*43,active=j===stop;
   const face=active?'#99e5cb':'#34465b',c=active?'#123b32':'#e4ebf5';
   const tray=path('M138 '+y+'l32-15h338l-32 15z','#1c2c3d',1,'#1a2635')+
    path('M476 '+y+'l32-15v37l-32 15z','#233343',1,'#627b8b')+
    repeat(3,k=>path('M'+(155+k*10)+' '+(y-k*3)+'l14-8h237l-14 8z','#b0becf',1,['#abbcd0','#e8c894','#faf3df'][k]))+
    path('M215 '+(y-8)+'h95m-85-3h45','#8191a2',1.5);
   art+=box(137,y,341,39,'#0a1623',3)+
   '<g style="transform:translate('+(active?'-32px,15px':'0px,0px')+')" class="ex-drawer" data-drawer="'+j+'" role="button" tabindex="0" aria-pressed="'+active+'" aria-label="'+esc(drawers[j])+'" data-task="'+order.indexOf(j)+'">'+
     (active?tray:'')+box(137,y,341,38,face,4,'#18283b')+path('M141 '+(y+2)+'h332',active?'#d1f8e6':'#64778e',1)+
     dot(152,y+19,4,j<stop?'#a2b4c8':active?'#0c7155':'#1e3044')+
     txt(163,y+25,'0'+(j+1),14,c,650)+txt(195,y+25,drawers[j],16,c,600)+
     box(389,y+12,71,16,'#172537',4)+box(392,y+11,65,11,'#8998a8',3)+path('M396 '+(y+13)+'h57','#dbe3ec',1.5)+screw(399,y+17)+screw(450,y+17)+'</g>';
  }
  art+=g(path('M58 '+(104+stop*43)+'h28m-7-7 7 7-7 7',mint,3),3);
 }else if(scene==='adhd'){
  lead=t('Tạo nhiều hướng giải quyết rồi chọn ý tưởng tốt nhất','Explore several approaches and select the strongest ideas');
  prompt=t('Chọn một vấn đề để khám phá','Choose a question');
  options=t(['Học từ mới','Giảm thời gian chờ','Bớt lãng phí đồ ăn'],['Learn words','Shorten queues','Waste less food']);
  const concepts=t([['Vẽ thẻ từ','Ghép hình và chữ','Ôn 2 phút','Đố nhanh mỗi ngày','Dán nhãn đồ vật','Đổi thẻ với bạn'],['Đặt chỗ bằng màu','Vé theo nhóm','Hẹn khung giờ','Báo khi sắp đến lượt','Chia hàng theo việc','Tách quầy nhận nhanh'],['Dán hạn dùng','Hộp ưu tiên ăn','Chia sẵn khẩu phần','Nấu theo số người','Đổi đồ với hàng xóm','Tặng phần dư']], [['Draw word cards','Pair words and images','Two-minute review','Daily quiz','Label objects','Trade flashcards'],['Color reservations','Group tickets','Time slots','Turn notifications','Split by service','Express pickup'],['Mark expiry dates','Eat-first box','Portion food','Cook to headcount','Swap with neighbors','Share leftovers']])[n];
  const frames=t(['Trẻ em','Người vội','Không tốn tiền'],['Child','In a hurry','No budget']);
  const best=[3,2,1][n];result=concepts[best];
  summary=t('Các nhóm nghĩ độc lập trước. Sau đó mới so sánh, gom ý giống nhau và chọn hướng đáng thử.','Generate independently first. Compare, cluster and refine later.');
  note=t(['Một câu đố ngắn mỗi sáng giúp ôn đều. Thử cho người học tự chọn các từ hay quên.','Cho khách chọn giờ đến để tránh dồn hàng. Thử trước vào khung giờ đông nhất.','Đặt thực phẩm sắp hết hạn vào hộp dễ thấy nhất trong tủ lạnh.'],['A quick morning quiz builds a routine. Let learners choose difficult words.','Let people book a slot. Start with the busiest hour.','Move food close to expiry into the most visible box in the fridge.'])[n];
  lineNo=nodes[2].line;
  art=txt(29,30,t('Góc nhìn','Perspectives'),14,muted)+txt(242,30,t('Ý tưởng độc lập','Independent ideas'),14,muted)+txt(487,30,t('Chọn lọc','Shortlist'),14,muted);
  for(let i=0;i<3;i++){
   const y=92+i*107,c=[blue,violet,amber][i];
   art+=g(box(25,y-20,148,40,paper,20,line)+dot(42,y,5,c)+txt(55,y+5,frames[i],14,ink,600),i);
   for(let k=0;k<2;k++){
    const j=i*2+k,yy=y-22+k*44;
    art+=trace('M173 '+y+'C210 '+y+' 192 '+yy+' 228 '+yy,c,1.6,i+1)+g(box(228,yy-17,194,34,paper,7,j===best?mint:line)+txt(240,yy+5,concepts[j],14),j+2)+trace('M422 '+yy+'C476 '+yy+' 452 197 517 197',j===best?mint:line,j===best?3:1.3,j+5);
   }
  }
  art+=g(dot(542,197,30,mint)+check(535,198,paper)+centered(542,252,t('Đáng thử','Try first'),14,mint),11);
 }else if(scene==='seo-maps'){
  lead=t('Kiểm tra khả năng tìm thấy cửa hàng trên bản đồ','Check local search visibility on maps');
  options=t(['Gần cửa hàng','Cả khu phố','Mở rộng khu vực'],['Nearby','Neighborhood','Wider area']);prompt=t('Thay đổi vùng đo','Change the area');
  const size=[3,5,7][n],u=288/size;let count=0;
  art=box(103,12,356,356,'#d6dece',17)+path('M110 268Q251 141 455 170','#a1cddd',28)+repeat(8,i=>path('M'+(125+i*44)+' 20l-15 335','#f8f5ea',6)+path('M114 '+(31+i*45)+'l335 12','#f8f5ea',6));
  for(let i=0;i<size*size;i++){
   const x=i%size,y=Math.floor(i/size),dist=Math.hypot(x-(size-1)/2,y-(size-1)/2),rank=1+Math.floor(dist*1.35)+(i%3);
   if(rank<=3)count++;
   art+=g(dot(137+u*(x+.5),46+u*(y+.5),Math.min(20,u*.41),rank<=3?'#096a55':'#8e5025')+centered(137+u*(x+.5),51+u*(y+.5),rank,14,'white'),Math.round(dist*2),'pop');
  }
  art+=dot(485,155,6,'#118766')+txt(500,160,t('Hạng 1–3','Top 3'),15)+dot(485,190,6,'#b36b34')+txt(500,195,t('Sau hạng 3','Below 3'),15);
  result=count+' / '+size*size+t(' điểm trong top 3',' points in the top 3');
  summary=t('Mỗi số là thứ hạng của cùng một cửa hàng khi khách tìm kiếm từ vị trí đó.','Each number is the same shop’s rank from that location.');
  note=t('Dữ liệu minh họa. Khi chạy thật, skill báo chi phí và chờ bạn đồng ý trước khi tra cứu từng điểm.','Illustrative data. A real scan estimates cost and asks permission first.');lineNo=nodes[1].line;
 }else if(scene==='tdd'){
  lead=t('Viết phép thử trước khi sửa mã','Write a test before changing code');
  prompt=t('Thử quy tắc miễn phí giao hàng từ 500.000 đ','Test free shipping from 500,000 ₫');
  options=t(['Trước khi sửa','Sửa điều kiện','Thử dưới ngưỡng'],['Before fix','Fix the rule','Below threshold']);
  const pass=n>0,fee=n===1?'0 đ':'20.000 đ',amount=n===2?'499.999 đ':'500.000 đ';
  art=box(129,29,343,316,'#ede9dd',5,'#bbb5a7')+repeat(22,i=>dot(137+i*15.5,344,4,'var(--ex-bg)'))+centered(300,66,t('PHIẾU GIAO HÀNG','DELIVERY RECEIPT'),18,'#343631')+
    repeat(3,i=>txt(153,115+i*46,t(['Đơn hàng','Phí đúng','Phí đang tính'],['Order','Expected fee','Actual fee'])[i],16,'#444641')+txt(445,115+i*46,[amount,n===2?fee:'0 đ',fee][i],17,'#232620',650,'end'))+
    path('M153 229H444','#938c7d',1,'none','stroke-dasharray="4 5"')+g('<g transform="rotate(-6 302 268)">'+box(201,246,197,49,'none',4,pass?'#12634b':'#a73230')+centered(300,277,pass?t('ĐÚNG PHÍ','PASS'):t('TÍNH SAI PHÍ','FAIL'),19,pass?'#12634b':'#a73230')+'</g>',2,'pop')+repeat(68,i=>box(180+i*3.5,311,i%3?1:2,13,'#41433d',0));
  summary=t('Đầu tiên phải thấy lỗi xuất hiện. Chỉ sửa đủ để đúng, rồi thử thêm một trường hợp.','See the failure, fix just enough, then test another case.');
  result=t(['Đúng mức vẫn mất phí','Vừa đủ là được miễn','Dưới mức vẫn tính phí'],['Threshold still charged','Exactly enough ships free','Below threshold still pays'])[n];
  note=t(['Quy định ghi “từ 500.000 đ” nhưng cửa hàng chỉ miễn khi đơn cao hơn mức đó.','Cho phép cả đơn bằng đúng mức quy định. Phí thực tế đã khớp với kỳ vọng.','Giảm giá trị đơn một đồng để kiểm tra quy tắc còn đúng ở phía bên kia.'],['The shop only waives the fee above the threshold.','Include equality. The actual fee now matches.','Lower the order by one đồng to check the other side.'])[n];lineNo=nodes[n+1].line;
 }else if(scene==='frontend-design'||scene==='pptx'){
  const slides=scene==='pptx';
  lead=slides?t('Chỉnh bài thuyết trình từ bản gốc','Work with a presentation'):t('Thiết kế bố cục và giao diện trang web','How does a layout take shape?');
  options=slides?t(['Đọc nội dung','Sửa trang chiếu','Kiểm tra bố cục'],['Read content','Edit slide','Review layout']):t(['Phác bố cục','Thêm nhận diện','Tinh chỉnh'],['Sketch','Style','Refine']);
  prompt=slides?t('Chọn việc bạn muốn làm','Choose a task'):t('Xem quyết định thiết kế','Explore design decisions');
  const x=slides?153:57,w=slides?420:510;
  art=box(31,30,568,317,paper,12,line)+dot(50,48,4,'#de7965')+dot(64,48,4,'#eab95b')+dot(78,48,4,'#6eb486')+path('M31 65H599',line);
  if(slides)art+=repeat(3,i=>g(box(48,84+i*83,86,57,['#dfb375','#467369','#2f445d'][i],4)+box(55,95+i*83,35,4,'#fff',1)+dot(107,114+i*83,15,'#ffdfad')+txt(56,130+i*83,'0'+(i+1),10,'white'),i));
  const sk=n===0&&!slides;
  art+=box(x,82,w,241,sk?'#e5e5e7':'#f6e8d0',4)+g(txt(x+23,115,slides?'01    /    03':'MỘC     •     STUDIO',12,'#364d42',700)+
   txt(x+23,176,slides?t('Mùa thu','Autumn'):t('Sống chậm','Slow living'),slides?29:32,'#203f35',680)+
   txt(x+23,203,slides?t('Bộ sưu tập mới','New collection'):t('Đồ gốm làm bằng tay','Handmade ceramics'),14,'#365347')+
   (slides?path('M'+(x+23)+' 225h108','#c77553',3):box(x+23,231,124,36,sk?'#a7a7a9':'#275743',18)+centered(x+85,254,t('Xem bộ sưu tập','Explore'),13,'#fff')),1)+
   g(dot(x+w-105,193,81,sk?'#cccdd1':'#eac594')+path('M'+(x+w-134)+' 140h58q-16 22 6 42c38 34 22 78-1 84h-68c-23-6-39-50-1-84q22-20 6-42Z','none',0,sk?'#aaaab1':'#ad5030')+path('M'+(x+w-133)+' 142h55',sk?'#888':'#6c351d',5)+repeat(5,i=>path('M'+(x+w-155)+' '+(217+i*5)+'q50 11 100 0',sk?'#ccc':'#e5a26b',1.4)),2,'pop');
  if(n===2)art+=trace('M'+(x+14)+' 94h'+(w-28)+'v214H'+(x+14)+'z','#39765a',1.6,2)+g(dot(x+w-17,98,12,'#16674c')+check(x+w-24,99,'white'),6);
  result=options[n];note=(slides?t(['Đọc chữ và xem các trang thu nhỏ để hiểu bố cục đang có.','Dùng trang mẫu và thay tiêu đề. Giữ màu và kiểu chữ của bộ slide.','Xuất từng trang thành ảnh, tìm chữ tràn hoặc vật thể chồng nhau rồi sửa và xem lại.'],['Read text and review thumbnails.','Edit the template while keeping its visual language.','Inspect rendered pages for overflow and overlap.']):t(['Xác định nội dung nào cần được nhìn thấy trước.','Lấy màu đất nung và dáng bình gốm làm điểm nhấn.','Kiểm tra khoảng trống quanh tiêu đề và nút chính trước khi hoàn thiện.'],['Prioritize the first thing readers see.','Use terracotta and a ceramic silhouette.','Review spacing around the heading and action.']))[n];
  lineNo=nodes[[0,1,3][n]].line;summary=slides?t('Mỗi việc cần một cách đọc hoặc sửa tệp khác nhau.','Each task calls for a different way of working with the file.'):t('Bắt đầu bằng nội dung thật rồi chọn chữ, màu và bố cục phù hợp.','Start with content, then choose type, color and layout.');
 }else if(scene==='image-to-ui'){
  lead=t('Soi từng khác biệt giữa ảnh mẫu và giao diện','Spot differences between the reference and the page');
  prompt=t('Chọn lớp cần kiểm tra','Inspect a layer');options=t(['Khoảng cách','Màu nền','Sau khi sửa'],['Spacing','Background','Corrected']);
  const x=n===0?142:110;
  art=box(64,38,488,300,'#f6f1e9',12,line)+box(64,38,488,49,'#253c35',10)+txt(90,69,'FORMA',18,'#fbf2da',700)+txt(437,67,'01  /  05',13,'#fff')+
    g(box(x,119,390,169,n===1?'#d1dfec':'#dfb58c',6)+dot(x+293,200,64,'#f8dfaf')+path('M'+(x+227)+' 248l71-112 59 112z','none',0,'#683d2f')+txt(x+23,179,t('Xưởng','Studio'),31,'#302823',670)+txt(x+23,206,t('Bộ sưu tập 01','Collection 01'),16,'#473c35'),1)+
    (n===0?trace('M110 105v205M142 105v205M110 307h32','#9b3131')+txt(150,315,'32 px',15,'#8c281d'):n===1?g(box(100,300,18,18,'#dfb58c',4)+txt(127,314,t('Màu gốc','Original'),14,'#483825'),1):g(dot(489,279,20,'#137556')+check(482,280,'white'),3,'pop'));
  result=t(['Lệch 32 điểm ảnh','Sai màu khối chính','Khớp bố cục mẫu'],['32 pixels off','Wrong panel color','Layout matches'])[n];
  note=t(['Hai đường đỏ đánh dấu vị trí mẫu và vị trí hiện tại. Kéo khối nội dung về bên trái.','Mẫu dùng màu đất. Giữ màu mẫu thay vì tự chọn một màu mới.','Mở giao diện đã sửa ở cùng kích thước và đối chiếu lại với ảnh gốc.'],['Move the panel left to match the reference line.','Restore the original earth tone.','Render at the same size and compare again.'])[n];
  lineNo=d.sections.find(([,h])=>/Render, compare/i.test(h))[0];
 }else if(scene==='recommerce-buy'){
  lead=t('So sánh tổng chi phí khi mua đồ đã qua sử dụng','Compare the total cost of secondhand purchases');
  prompt=t('Tính thêm khoản nào?','Which costs count?');options=t(['Giá rao','Thêm giao hàng','Tính cả sửa xe'],['List price','Add delivery','Include repairs']);
  const prices=[[90,30,35],[125,5,0]],amount=k=>prices[k].slice(0,n+1).reduce((a,b)=>a+b,0);
  art=repeat(2,j=>{
   const y=98+j*146;
   return txt(43,y-44,t('Xe ','Bike ')+(j?'B':'A'),18,ink,650)+repeat(2,i=>path('M'+(68+i*72)+' '+y+'a26 26 0 1 0 .01 0','#77818c',3))+path('M68 '+(y+26)+'l24-40 19 40H68l24-40 35 0-16 40m29 0-16-52h13m-54 5h15',j?mint:blue,3)+
    repeat(n+1,i=>{const w=prices[j][i]*2.1;return w?g(box(191+prices[j].slice(0,i).reduce((a,b)=>a+b,0)*2.1,y,w,34,[blue,amber,violet][i],2),i*2,'grow'):''})+txt(191,y-13,'$'+amount(j),21,ink,650);
  })+repeat(3,i=>dot(100+i*160,347,5,[blue,amber,violet][i])+txt(113+i*160,352,options[i].replace('Thêm ','').replace('Tính cả ',''),13,muted));
  result=t('Xe ','Bike ')+(amount(0)<amount(1)?'A':'B')+t(' rẻ hơn ',' saves ')+'$'+Math.abs(amount(0)-amount(1));
  note=t('Hai xe đều vừa người đi. Giá cuối cùng gồm tiền mua, giao hàng và sửa xe. Skill chỉ so sánh, không liên hệ người bán.','Both bikes fit. Include delivery and repairs. The skill compares options without contacting sellers.');
  lineNo=d.sections.find(([,h])=>/Compare complete costs/i.test(h))[0];
 }else if(scene==='web-design-guidelines'){
  lead=t('Từ lỗi trên trang đến đúng dòng cần xem','From a visible issue to the relevant line');
  prompt=t('Chọn vị trí cần kiểm tra','Inspect an area');options=t(['Nút đóng','Ô nhập tên','Đường dẫn'],['Close button','Name field','Link']);
  const y=[79,176,254][n];
  art=box(74,36,475,297,paper,15,line)+txt(110,88,t('Đăng ký','Sign up'),24,ink,650)+path('M482 70l16 16m0-16-16 16',ink,2)+box(110,150,395,52,'var(--surface-control)',8)+txt(127,183,t('Nhập tên','Name'),16,muted)+txt(112,260,t('Xem thêm','Read more'),16,blue)+trace('M'+[468,103,102][n]+' '+(y-33)+'h'+[46,409,124][n]+'v66H'+[468,103,102][n]+'z',amber,2)+g(dot(75,y,15,amber)+centered(75,y+5,n+1,14,paper),2);
  result=['form.html · 8','form.html · 14','form.html · 22'][n];
  note=t(['Biểu tượng đóng thiếu tên cho người dùng trình đọc màn hình.','Nhãn tên biến mất khi bắt đầu nhập. Thêm nhãn cố định cho ô này.','“Xem thêm” chưa nói rõ sẽ mở trang nào. Đặt tên theo nội dung đích.'],['Give the close icon an accessible name.','Use a persistent label above the field.','Replace “Read more” with the link destination.'])[n];summary=t('Đọc bộ hướng dẫn, kiểm tra các tệp được chọn và ghi vị trí từng phát hiện.','Read the guidelines, inspect selected files and locate each finding.');
  lineNo=d.lines.findIndex(l=>/Output findings/i.test(l))+1;
 }else if(scene==='ux'){
  lead=t('Kiểm tra xem giao diện có dễ sử dụng không','Check an interface for usability problems');
  prompt=t('Thử kiểm tra một chi tiết','Check a design detail');
  options=t(['Độ tương phản','Vùng bấm','Dùng bàn phím'],['Contrast','Target size','Keyboard']);
  
  art=box(79,32,466,306,paper,16,line)+dot(101,51,4,'#e78372')+dot(115,51,4,'#efbe6b')+dot(129,51,4,'#78b992')+path('M79 69H545',line)+
   txt(107,112,t('Đặt bàn tối nay','Dinner reservation'),24,ink,650)+txt(107,143,t('2 người   ·   Khu vực ngoài trời','2 guests   ·   Terrace'),16,muted)+
   repeat(3,i=>box(107+136*i,165,124,42,i===1?'#e3f2eb':paper,9,i===1?'#297859':line)+centered(169+136*i,192,['18:00','18:30','19:00'][i],16,i===1?'#176047':ink))+
   (n===2?g(box(101,235,408,64,'none',14,blue)+box(99,233,412,68,'none',16,blue),2,'pop'):'')+
   g(box(107,241,396,52,'#135e46',10)+centered(305,273,t('Xác nhận đặt bàn','Book a table'),17,'#fff'),0)+
   (n===1?trace('M511 241h14m-7 0v52m-7 0h14',amber)+txt(530,272,'52 px',13,amber):n===0?g(box(334,98,167,39,'#135e46',8)+centered(417,123,t('Chữ trắng trên xanh','White on green'),14,'white'),2):g(txt(110,322,t('Tab  →  Enter để xác nhận','Tab  →  Enter to confirm'),14,blue),3));
  summary=t('Ví dụ kiểm tra một màn hình đặt bàn theo các tiêu chí trong tài liệu thiết kế.','A booking screen checked against the design guidelines.');
  result=t(['Đọc được chữ trên nút','Vùng bấm cao 52 px','Nhìn thấy vị trí đang chọn'],['Readable button text','52 px tall target','Visible focus'])[n];
  note=t(['Nền xanh đậm và chữ trắng giúp phân biệt nút chính. Tài liệu yêu cầu chữ thường đạt độ tương phản ít nhất 4,5 trên 1.','Nút cao hơn mốc 44 px mà tài liệu đề xuất, giúp người dùng dễ bấm trúng.','Viền xanh cho biết nút nào đang được chọn khi di chuyển bằng phím Tab.'],['The white text stands out against deep green. The guide requires at least 4.5 to 1 for normal text.','The target exceeds the guide’s 44 px minimum height.','The blue outline shows which control is selected when using Tab.'])[n];
  lineNo=d.lines.findIndex(l=>l.includes(['color-contrast','touch-target-size','focus-states'][n]))+1;
 }else if(scene==='grill-me'){
  lead=t('Đặt câu hỏi để tìm điểm chưa rõ trong kế hoạch','Question a plan to uncover gaps');
  options=t(['Mở quán','Làm ứng dụng','Tổ chức sự kiện'],['Open a café','Build an app','Plan an event']);
  prompt=t('Bạn đang cân nhắc việc gì?','What are you planning?');
  const q=t(['Khách đầu tiên của quán là ai?','Ai sẽ dùng ứng dụng mỗi ngày?','Sự kiện dành cho nhóm nào?'],['Who are your first customers?','Who will use it daily?','Who is this event for?'])[n];
  art=box(58,42,502,291,paper,19,line)+txt(85,79,'grill-me',22,ink,650)+path('M58 95H560',line)+g(box(272,117,260,55,blue,18)+centered(402,151,options[n],18,'white'),1)+trace('M403 173v18q0 12-12 12H120',violet,2,2)+g(dot(98,204,11,violet)+txt(121,226,'grilling',14,muted)+box(84,237,427,60,'var(--surface-control)',16)+txt(101,273,q,18),5);
  result=t('Chuyển sang grilling','Handoff to grilling');note=t('grill-me chỉ chuyển lời. Câu hỏi trên minh họa cuộc phỏng vấn do grilling tiếp nhận.','grill-me delegates. The question illustrates the interview handled by grilling.');lineNo=nodes[1].line;
 }else return null;
 return {art,options,lead,result,note,lineNo,kicker,prompt,summary,methods};
}
// Build a reading aid only from visible Markdown. Ignore code examples, metadata and external URLs.
function sourceObjects(d,v=(vi,en)=>en){
 const local=text=>v(window.anatomyVI?.(text,d.name)??text,text);
 const out=[],rows=[];let fence='';
 d.lines.forEach((l,i)=>{
  if(i<=d.end)return;
  const f=l.match(/^\s{0,3}(`{3,}|~{3,})/);
  if(f){if(!fence)fence=f[1];else if(f[1].startsWith(fence))fence='';return}
  if(fence||!l.trim()||l.length>1400)return;
  rows.push({s:l.trim(),n:i+1});
 });
 const nameAt=n=>d.sections.filter(([i])=>i<n).at(-1)?.[1]||d.name;
 const add=(kind,items)=>{if(items.length>=2)out.push({kind,items:items.slice(0,24),n:items[0].n,title:local(nameAt(items[0].n))})};
 const colors=[],checks=[],conditions=[],pairs=[],files=[],actions=[];let active=false;
 const cell=l=>l.replace(/^\||\|$/g,'').split('|').map(clean);
 const listed=new Set();
 for(let i=0;i<rows.length;i++){
  const {s,n}=rows[i];
  if(s.startsWith('|')&&/^\|?\s*:?-{2,}/.test(rows[i+1]?.s||'')){
   const head=cell(s).map(local),items=[];let j=i+2;
   while(rows[j]?.s.startsWith('|')&&rows[j].n===rows[j-1].n+1){
    const cells=cell(rows[j].s);
    if(cells.length===head.length&&head.length>=2&&cells[0]&&cells[1])items.push({n:rows[j].n,cells:cells.map((value,k)=>k===0||d.name==='gemini-api'&&k===2?local(value):value),head});
    j++;
   }
   add('matrix',items);i=j-1;continue;
  }
  if(/^#/.test(s))active=/^#+\s*(?:capabilities|what (?:this|it|you)|features|use cases|supported|when to use|what i do|available tools|how it works|workflow|outputs?\b|triggers?\b|key functions)/i.test(s);
  if(active&&/^(?:[-*]|\d+[.)])\s+/.test(s)&&s.length<320)actions.push({n,label:clean(s).replace(/^\d+[.)]\s+/,'')});
  const box=s.match(/^[-*] \[[ xX]\]\s+(.+)/);
  if(box){checks.push({n,label:clean(box[1])});continue}
  const cond=s.match(/^(?:[-*]\s*)?\*{0,2}(?:if|when|unless|nếu|khi)\s+(.{3,85}?)(?:, | → | => |: | — )(.{3,230})$/i);
  if(cond)conditions.push({n,label:clean(s.slice(0,s.indexOf(cond[2]))).replace(/[, :→—]+$/g,''),value:clean(cond[2])});
  const pair=s.match(/^[-*]\s+\*\*([^*]{2,65})\*\*\s*[:—–-]?\s*(.{6,280})$/);
  if(pair)pairs.push({n,label:clean(pair[1]),value:clean(pair[2])});
  for(const match of s.matchAll(/#[0-9a-f]{6}\b/gi)){
   if(!listed.has(match[0]))colors.push({n,label:match[0],value:clean(s)});
   listed.add(match[0]);
  }
  for(const match of s.matchAll(/\b(?:references|templates|scripts|assets)\/[\w./-]+/g)){
   if(!listed.has(match[0]))files.push({n,label:match[0],value:clean(s)});
   listed.add(match[0]);
  }
 }
 add('checks',checks);add('conditions',conditions);add('colors',colors);add('files',files);add('pairs',pairs);if(!out.length)add('actions',actions);
 const order=['colors','conditions','checks','matrix','files','pairs'];
 return out.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)).slice(0,12);
}
function showObjects(root,d,model,v,esc,source,objects,selection={}){
 const names={actions:v('Tác vụ','Tasks'),colors:v('Bảng màu','Palette'),checks:v('Tự kiểm tra','Checklist'),matrix:v('So sánh','Compare'),conditions:v('Nếu… thì…','Decisions'),files:v('Tệp đi kèm','Files'),pairs:v('Tra cứu','Explore')};
 const intro={actions:v('Chọn một tác vụ trong tài liệu','Explore the supported actions'),colors:v('Chọn màu để xem tác giả dùng ở đâu.','Choose a color to see its use.'),checks:v('Đánh dấu những việc bạn đã kiểm tra.','Mark the items you have checked.'),matrix:v('Chọn một dòng để đọc các tiêu chí liên quan.','Select an entry to see its details.'),conditions:v('Chọn tình huống để xem hướng xử lý.','Choose a situation to see the guidance.'),files:v('Chọn tệp để xem vai trò của nó.','Select a file to see its purpose.'),pairs:v('Chọn một mục để đọc giải thích của tác giả.','Choose a topic to see the author’s explanation.')};
 const done=new Set();
 root.innerHTML='<div class="ex-top"><small>'+v('Từ tài liệu gốc','From the source')+'</small><h2>'+esc(model.title||d.name)+'</h2></div><div class="ex-tabs"></div><div class="ex-workbench"></div>';
 const tabs=root.querySelector('.ex-tabs'),stage=root.querySelector('.ex-workbench');
 const distinct=[...new Set(objects.map(o=>o.kind))];
 tabs.innerHTML=distinct.map(k=>'<button type="button">'+names[k]+'</button>').join('');
 function switchTo(o){
  const {kind,items,title}=o;
  selection.table=objects.indexOf(o);
  const similar=objects.filter(q=>q.kind===kind);
  [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(distinct[i]===kind)));
  stage.innerHTML=(similar.length>1?'<select aria-label="'+v('Bảng trong tệp','Source tables')+'">'+similar.map((q,i)=>'<option '+(q===o?'selected':'')+'>'+esc(short(clean(q.title),50))+' · '+(i+1)+'</option>').join('')+'</select>':'')+'<div class="ex-work ex-read"><div><h3>'+intro[kind]+'</h3><div class="ex-select ex-'+kind+'"></div></div><div class="ex-panel" aria-live="polite"></div></div>';
  const select=stage.querySelector('select');if(select)select.onchange=()=>switchTo(similar[select.selectedIndex]);
  const list=stage.querySelector('.ex-select'),panel=stage.querySelector('.ex-panel');
  list.innerHTML=items.map((a,i)=>'<button type="button" style="--i:'+Math.min(i,8)+'">'+(kind==='colors'?'<i style="background:'+a.label+'"></i>':kind==='checks'?'<i></i>':kind==='conditions'?'<i>?</i>':kind==='files'?'<i>↳</i>':'')+esc(short(a.label||a.cells[0],95))+'</button>').join('');
  function choose(i,clicked){
   const a=items[i];
   selection.row=i;
   if(clicked&&kind==='checks'){if(done.has(a.n))done.delete(a.n);else done.add(a.n)}
   [...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(kind==='checks'?done.has(items[j].n):j===i)));
   let art='';
   if(kind==='actions')art='<small>'+esc(clean(title))+'</small><h3>'+esc(a.label)+'</h3>';
   if(kind==='matrix')art='<h3>'+esc(a.cells[0])+'</h3>'+a.cells.slice(1).map((val,k)=>'<div class="ex-value" style="--i:'+k+'"><small>'+esc(a.head[k+1])+'</small><p>'+esc(val)+'</p></div>').join('');
   if(kind==='conditions')art='<div class="ex-branch">'+esc(a.label)+'</div><div class="ex-arrow">↓</div>';
   if(kind==='colors')art='<div class="ex-swatch" style="background:'+a.label+'"></div><h3>'+esc(a.label)+'</h3>';
   if(kind==='checks'){
    const amount=done.size/items.length*100;
    art='<div class="ex-dial" style="--done:'+amount+'%"><strong>'+done.size+' / '+items.length+'</strong></div><p>'+v('Mục bạn đã kiểm tra trong danh sách này.','Items you checked in this list.')+'</p>';
   }
   if(kind==='files'||kind==='pairs')art='<h3>'+esc(a.label)+'</h3>';
   panel.innerHTML=art+(a.value?'<p>'+esc(a.value)+'</p>':'')+source(a.n);
  }
  [...list.children].forEach((b,i)=>b.onclick=()=>choose(i,true));choose(items[selection.row]?selection.row:0,false);
 }
 [...tabs.children].forEach((b,i)=>b.onclick=()=>switchTo(objects.find(o=>o.kind===distinct[i])));
 switchTo(objects[selection.table]||objects[0]);
}
// Draw a document-specific outline. A group means a shared heading, never an inferred dependency.
function outlineMap(excerpts,d,parallel,v,esc,translate){
 const groups=new Map(),pos=new Map(d.sections.map(([n],j)=>[n,j]));
 excerpts.forEach((a,i)=>{
  const j=pos.get(a.line);
  let parent='';
  if(parallel&&j!=null){
   const level=d.lines[a.line-1].match(/^#+/)?.[0].length||0;
   for(let k=j-1;k>=0;k--){
    const [p,h]=d.sections[k];
    const depth=d.lines[p-1].match(/^#+/)?.[0].length;
    if(depth<level){if(depth>1)parent=translate?translate(clean(h),'Đề mục ở dòng '+p):clean(h);break}
   }
  }
  if(!groups.has(parent))groups.set(parent,[]);
  groups.get(parent).push([a,i]);
 });
 const branch=(a,i)=>{
  const size=Math.max(1,a.stop-a.line+1);
  const units=a.text.split('\n').slice(0,33).map(l=>l.trim().length);
  const pattern=units.map((u,j)=>'<i style="--u:'+Math.min(100,Math.max(8,u))+'%;--j:'+j+'"></i>').join('');
  return '<button type="button" data-row="'+i+'" style="--i:'+Math.min(i,7)+'"><span class="ex-strip" aria-hidden="true">'+pattern+'</span><span><b>'+esc(a.label)+'</b><small>'+v('Dòng ','Line ')+a.line+(size>1?'–'+a.stop:'')+'</small></span></button>';
 };
 return '<div class="ex-branches '+(parallel?'ex-sections':'ex-order')+'">'+[...groups].map(([k,items])=>'<div>'+(k?'<h4>'+esc(short(k,62))+'</h4>':'')+items.map(([a,i])=>branch(a,i)).join('')+'</div>').join('')+'</div>';
}
function mountReader(root,d,model,v,esc,translate){
 const {nodes,parallel,scene,title}=model;
 const first=exhibit(d,model,0,v,esc);
 const source=(n)=>{
  const end=Math.min(d.lines.length,n+8,d.sections.find(([k])=>k>n)?.[0]-1||Infinity);
  return '<details class="ex-origin"><summary>SKILL.md · '+v('Dòng ','Line ')+n+'</summary><pre tabindex="0">'+esc(d.lines.slice(n-1,end).join('\n'))+'</pre></details>';
 };
 root.classList.remove('sr-expanded');
 if(first){
  root.innerHTML='<div class="ex-top"><small>'+first.kicker+'</small><h2>'+esc(first.lead)+'</h2></div><div class="ex-work"><div class="ex-picture"></div><div class="ex-panel"><h3>'+esc(first.prompt)+'</h3><div class="ex-options">'+first.options.map((o,i)=>'<button type="button" data-pick="'+i+'">'+esc(o)+'</button>').join('')+'</div><div class="ex-answer" aria-live="polite"></div></div></div>';
  const picture=root.querySelector('.ex-picture'),answer=root.querySelector('.ex-answer'),buttons=[...root.querySelectorAll('[data-pick]')];
  const cabinet=scene==='ponytail';
  if(cabinet){
   picture.parentElement.classList.add('ex-cabinet');
   answer.parentElement.replaceChildren(answer);
   picture.onclick=e=>{
    const drawer=e.target.closest('[data-task]');
    if(drawer)choose(Number(drawer.dataset.task));
   };
   picture.onkeydown=e=>{
    const drawer=e.target.closest('[data-task]');
    if(!drawer)return;
    const j=Number(drawer.dataset.drawer);
    if(['Enter',' '].includes(e.key)){
     e.preventDefault();choose(Number(drawer.dataset.task));
     picture.querySelector('[data-drawer="'+j+'"]').focus({preventScroll:true});
    }else if(['ArrowUp','ArrowDown'].includes(e.key)){
     e.preventDefault();
     picture.querySelector('[data-drawer="'+((j+(e.key==='ArrowUp'?5:1))%6)+'"]').focus();
    }
   };
  }
  let active=0,state={},methodButtons=[],approve;
  if(first.methods){
   answer.insertAdjacentHTML('beforebegin','<h3 class="ex-method-heading">'+v('Bạn muốn thử cách nào?','Which approach would you try?')+'</h3><div class="ex-options">'+first.methods.map((label,j)=>'<button type="button" data-method="'+j+'">'+esc(label)+'</button>').join('')+'</div>');
   methodButtons=[...root.querySelectorAll('[data-method]')];
   methodButtons.forEach((button,method)=>button.onclick=()=>choose(active,{method}));
   answer.insertAdjacentHTML('afterend','<div class="ex-options"><button type="button" data-approve></button></div>');
   approve=root.querySelector('[data-approve]');
   approve.onclick=()=>choose(active,{...state,approved:!state.approved});
  }
  function choose(i,next={}){
   active=i;state=next;
   const a=exhibit(d,model,i,v,esc,state);
   methodButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===(state.method??i))));
   if(approve)approve.textContent=state.approved?v('Sửa bản nháp','Edit draft'):v('Duyệt bản nháp','Approve draft');
   const prevSlider=picture.querySelector('[data-slider]')?.dataset.slider;
   const old=new Map([...picture.querySelectorAll('.ex-drawer')].map(el=>[el.dataset.drawer,getComputedStyle(el).transform]));
   picture.innerHTML='<svg role="img" viewBox="0 0 620 380" aria-label="'+esc(a.result)+'">'+a.art+'</svg>'+(a.summary?'<p>'+esc(a.summary)+'</p>':'');
   if(cabinet){
    const svg=picture.querySelector('svg');
    svg.setAttribute('role','group');
    svg.setAttribute('viewBox','50 8 524 372');
    svg.setAttribute('aria-label',v('Chọn một ngăn kéo','Choose a drawer'));
    picture.querySelector('p').textContent=v('Bấm vào một ngăn để xem khi nào nên dùng cách đó.','Open a drawer to see when that approach fits.');
   }
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const slider=picture.querySelector('[data-slider]');
    if(slider&&prevSlider)slider.animate([{transform:'translateX('+prevSlider+'px)'},{transform:slider.style.transform}],{duration:470,easing:'cubic-bezier(.22,.76,.28,1)'});
    picture.querySelectorAll('.ex-drawer').forEach((el,j)=>{
     const prior=old.get(el.dataset.drawer)||'none',target=getComputedStyle(el).transform;
     if(prior!==target)el.animate([{transform:prior},{transform:target}],{duration:540,delay:target.includes('-32')?170:0,easing:'cubic-bezier(.22,.8,.25,1)',fill:'backwards'});
    });
   }
   answer.innerHTML=(cabinet?'<small>'+esc(a.options[i])+'</small>':'')+'<strong>'+esc(a.result)+'</strong><p>'+esc(a.note)+'</p>'+source(a.lineNo);
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);return;
 }
 // Preserve source order only for explicit steps. Otherwise show a document map.
 const excerpts=nodes.map((a,i)=>{
  const stop=Math.min(d.lines.length,nodes[i+1]?.line>a.line?nodes[i+1].line-1:Infinity,d.sections.find(([k])=>k>a.line)?.[0]-1||Infinity);
  const text=d.lines.slice(a.line-1,stop).join('\n');
  const files=[...new Set(text.match(/(?:scripts|assets|templates|references)\/[\w./-]+|\b[\w.-]+\.(?:pdf|docx|csv|png|mp4|pptx|xlsx|json|html|md)\b/gi)||[])];
  const rules=text.split('\n').filter(l=>/^\s*(?:[-*]\s*)?(?:if |when |unless |only if |nếu |khi )/i.test(l));
  return {...a,stop,text,files,rules};
 });
 const objects=sourceObjects(d,v);
 if(translate)for(const o of objects){
  o.title=translate(o.title,o.title);
  for(const a of o.items){
   if(a.cells){
    a.head=a.head.map(h=>translate(h,h));
    a.cells=a.cells.map(c=>!c?'':translate(c,c));
   }
   if(a.label&&!['files','colors'].includes(o.kind))a.label=translate(a.label,a.label);
   if(a.value)a.value=translate(a.value,a.value);
  }
 }
 root.innerHTML='<div class="ex-top"><small>'+v('Đọc theo tài liệu gốc','From the original instructions')+'</small><h2>'+esc(title||d.name||'SKILL.md')+'</h2></div><div class="ex-work ex-read"><div><h3>'+ (parallel?v('Các phần trong tệp','Inside the file'):v('Thứ tự trong hướng dẫn','Instruction order'))+'</h3>'+outlineMap(excerpts,d,parallel,v,esc,translate)+'</div><div class="ex-panel" aria-live="polite"></div></div>';
 const btn=[...root.querySelectorAll('[data-row]')].sort((a,b)=>Number(a.dataset.row)-Number(b.dataset.row)),panel=root.querySelector('.ex-panel');
 function reveal(i){
  const a=excerpts[i];
  const body=a.text.split('\n').slice(1).map(clean).filter(l=>l&&!l.startsWith('|')&&!l.startsWith('http')).join(' ');
  const explanation=a.note||(translate?translate(short(body,260),short(body,260)):short(body,260));
  const bullets=(a.rules.length?a.rules:a.text.split('\n').slice(1).filter(l=>/^(?:[-*] |\d+[.)] )/.test(l))).slice(0,4)
   .map(l=>short(clean(l),a.rules.length?140:130)).map(l=>translate?translate(l,l):l).filter(Boolean);
  btn.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  panel.innerHTML='<h3>'+esc(a.label)+'</h3>'+(explanation?'<p>'+esc(explanation)+'</p>':'')+
   (bullets.length?(a.rules.length?'<div class="ex-rules"><small>'+v('Điều kiện','Conditions')+'</small>'+bullets.map(l=>'<p>'+esc(l)+'</p>').join('')+'</div>':'<ul>'+bullets.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul>'):'')+
   (a.files.length?'<div class="ex-files">'+a.files.slice(0,6).map(f=>'<span>'+esc(f)+'</span>').join('')+'</div>':'')+source(a.line);
 }
 btn.forEach((b,i)=>b.onclick=()=>reveal(i));reveal(0);
 if(objects.length){
  const outline=document.createElement('details'),label=document.createElement('summary');
  label.textContent=parallel?v('Đọc theo từng phần','Read by section'):v('Xem các bước trong hướng dẫn','Read the steps in order');
  outline.className='ex-origin ex-outline';outline.append(label,root.querySelector('.ex-work'));
  if(parallel)showObjects(root,d,model,v,esc,source,objects);
  else{
   root.append(outline);
   const aids=document.createElement('div');
   showObjects(aids,d,model,v,esc,source,objects);
   aids.querySelector('.ex-top').remove();
   root.append(aids);outline.open=true;return;
  }
  root.append(outline);
 }
}
let curatedExamples;
// A single hub for concurrent agents, shared by the overview and orchestration.
function orcaOverview(root,v,logos){
 const gemini='<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="oc-star" x2=".9" y2="1"><stop stop-color="#ef9586"/><stop offset=".48" stop-color="#a295ff"/><stop offset="1" stop-color="#459afa"/></linearGradient></defs><path fill="url(#oc-star)" d="M24 0Q27 21 48 24Q27 27 24 48Q21 27 0 24Q21 21 24 0"/></svg>';
 const slack='<svg aria-hidden="true" viewBox="0 0 24 24">'+['#36c5f0','#2eb67d','#ecb22e','#e01e5a'].map((color,i)=>'<g fill="'+color+'" transform="rotate('+i*90+' 12 12)"><rect x="1" y="7" width="10" height="4.5" rx="2.25"/><path d="M11 6H8.75A2.25 2.25 0 1 1 11 3.75Z"/></g>').join('')+'</svg>';
 const linear='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#9399ff"/><path d="M0 5L19 24M0 10L14 24M0 15L9 24" stroke="#121820" stroke-width="1.6"/></svg>';
 const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+d+'"/></svg>';
 // Brand silhouettes from Simple Icons (CC0), embedded for offline use.
 const apps=[
  ['Slack',slack,'#63d5ba'],['Linear',linear,'#a2abff'],['GitHub',logos.github,'#edf2ff'],
  ['Gmail',icon('M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z'),'#ff887c'],['Calendar',icon('M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z'),'#88baff'],
  ['Sentry',icon('M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z'),'#baaaff'],['Vercel',icon('M12 2 24 22H0Z'),'#fafafa'],
  ['Notion',icon('M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z'),'#e8eef7'],['Webhooks','<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M16 6a4 4 0 1 0-6 3.46L6 17m-3-3a4 4 0 1 0 7 3h8m-2 3.46A4 4 0 1 0 16 13.54L12 6"/><circle cx="12" cy="6" r="1"/><circle cx="6" cy="17" r="1"/><circle cx="18" cy="17" r="1"/></svg>','#86ddf7']
 ];
 const agents=[
  ['Claude Code',logos.claude,'#ff956d'],['Codex',logos.codex,'#65acff'],['Gemini',gemini,'#ae9eff'],
  ['Cursor',logos.cursor,'#e4f1ff'],['Copilot',icon('M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z'),'#bdacff'],
  ['OpenCode',icon('M22 24H2V0h20zM17 4.8H7v14.4h10z'),'#e6ebef'],['Antigravity',logos.antigravity,'#77baff'],
  ['Mistral Vibe',icon('M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z'),'#ffa648'],['Grok',icon('M22 1 9 14l5-1zM2 23 15 10l-5 1zM17 3A10 10 0 0 0 3 17l2-2A7.5 7.5 0 0 1 15 5ZM7 21A10 10 0 0 0 21 7l-2 2A7.5 7.5 0 0 1 9 19Z'),'#e5efff']
 ];
 const all=apps.concat(agents);
 // Irregular orbits. Wires and buttons share coordinates so they stay aligned.
 const positions=[
  [110,144,.94],[353,67,.8],[705,96,1],[884,206,.79],[577,52,.83],
  [176,405,.77],[794,437,.84],[908,346,.91],[335,503,.72],
  [339,199,1.14],[649,272,1.17],[490,445,1.07],[242,300,.98],[773,193,.89],
  [66,285,.74],[625,489,.91],[242,112,.75],[333,398,.83]
 ];
 const stars=Array.from({length:255},(_,i)=>{
  const x=1000*((i*0.61803399)%1),y=580*((i*i*.173205+i*.317)%1);
  return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(i%17? .55+i%4*.17:1.6)+'" opacity="'+(.14+i%7*.093)+'"/>';
 }).join('');
 const sky='<svg class="oc-sky" viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true"><g fill="#bfdcff">'+stars+'</g><g fill="none" stroke="#88baf5" stroke-width=".9"><ellipse cx="500" cy="290" rx="456" ry="166" transform="rotate(-14 500 290)" opacity=".16"/><ellipse cx="500" cy="290" rx="360" ry="191" transform="rotate(22 500 290)" opacity=".13"/><ellipse cx="500" cy="290" rx="207" ry="130" transform="rotate(-33 500 290)" opacity=".18" stroke-dasharray="3 6"/></g></svg>';
 const routes=all.map(([, ,color],i)=>{
  const [x,y]=positions[i],bend=i%3===0?-.13:.16;
  const d='M'+x+' '+y+' Q'+((x+500)/2+(290-y)*bend)+' '+((y+290)/2+(x-500)*bend)+' 500 290';
  return '<g style="--light:'+color+';--delay:-'+((i*1.37)%3.4)+'s"><path d="'+d+'"/><path class="oc-flow" pathLength="100" d="'+d+'"/></g>';
 }).join('');
 const nodes=all.map(([name,icon,color],i)=>{
  const [x,y,size]=positions[i];
  return '<button type="button" class="oc-node" style="--light:'+color+';left:'+x/10+'%;top:'+y/5.8+'%;--size:'+size+';--drift:'+(5+i%5)+'s;--lag:-'+i*1.37+'s" aria-pressed="false"><span>'+icon+'</span><b>'+name+'</b></button>';
 }).join('');
 root.classList.remove('sr-expanded');
 root.innerHTML='<section class="oc-stage"><h2>'+v('Orca kết nối ứng dụng và trợ lý AI','Orca connects your apps and AI agents')+'</h2><div class="oc-network">'+sky+'<svg class="oc-links" viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true">'+routes+'</svg><div class="oc-core"><img src="skill-icons/art-stablyai__orca.png" alt=""><b>Orca</b></div>'+nodes+'</div><div class="oc-foot"><a href="https://orca.dev/" target="_blank" rel="noopener">orca.dev ↗</a><button type="button" class="oc-pause"></button></div></section>';
 const stage=root.querySelector('.oc-stage'),pause=stage.querySelector('.oc-pause');
 const buttons=[...stage.querySelectorAll('.oc-node')],wires=stage.querySelectorAll('.oc-links g');
 buttons.forEach((button,i)=>button.onclick=()=>{
  const selected=button.getAttribute('aria-pressed')==='true'?-1:i;
  buttons.forEach((b,j)=>{
   if((i<9)!==(j<9))return;
   b.setAttribute('aria-pressed',String(selected===j));
   wires[j].classList.toggle('oc-bright',selected===j);
   wires[j].classList.toggle('oc-fade',selected!==-1&&selected!==j);
  });
 });
 pause.textContent=v('Ⅱ Tạm dừng','Ⅱ Pause');
 pause.onclick=()=>{pause.textContent=stage.toggleAttribute('data-paused')?v('▶ Tiếp tục','▶ Resume'):v('Ⅱ Tạm dừng','Ⅱ Pause')};
}

window.structureReader=function(root,d,v,heading,remote,esc,listing,data,logos){
 const version=root.renderVersion=(root.renderVersion||0)+1;
 if(remote?.id==='community:gh:walidboulanouar/freefall'&&window.freefallAnatomy){window.freefallAnatomy(root,v,esc);return}
 if(remote?.id==='community:gh:RinNguyens/vnlogos/vnlogos'&&window.vnlogosAnatomy){window.vnlogosAnatomy(root,v,esc);return}
 // A pasted file gets a ready-made picture only when Community has that same skill, not just the same name.
 const pasted=listing.raw&&!remote&&!listing.localScene;
 // One file inside a collection is not the collection: it gets its own drawing, not the collection's.
 const flat=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-'),inside=remote&&listing.path&&listing.tree?.files.length>1&&flat(listing.path.split('/').at(-2))!==flat(remote.name);
 listing.inside=!!inside;
 const own=h=>v(window.anatomyHeading?.(h),'')||h; // only headings translated by hand, anything else keeps the author's words
 const waiting=()=>{const status=document.createElement('p');status.textContent='Đang tải bản tiếng Việt…';root.replaceChildren(status)};
 if(d&&inside&&v(true,false)&&listing.viRequested&&!('viPack' in listing)){waiting();return}
 if(d&&(inside||pasted&&!listing.twin)&&window.autoAnatomy?.(root,d,v,esc,listing,own,inside&&v(listing.viPack?.[remote.id+'#'+listing.path],'')))return;
 if(d&&!inside&&window.interactiveAnatomy?.(root,d,v,esc,pasted?{...listing,remote:listing.twin}:listing))return;
 if(d&&window.workflowAnatomy?.(root,d,v,esc,listing,remote))return;
 if(!remote&&listing.localScene){
  const [id,path]=listing.localScene,matched={id,name:d.name},source={...listing,path};
  if(window.studioExample?.(root,matched,source,v)||window.eccExample?.(root,matched,source,v))return;
  if(id==='community:gh:stablyai/orca'&&logos){orcaOverview(root,v,logos);return}
 }
 if(window.studioExample?.(root,remote,listing,v)){
  // Keep the source lookup alongside the live example, even when the source arrives later.
  if(remote.id==='community:gh:google/skills/gemini-api'&&d&&!root.querySelector('.gemini-reference')){
   const matrices=sourceObjects(d,v).filter(o=>o.kind==='matrix');
   if(matrices.length){
    const block=document.createElement('details'),caption=document.createElement('summary'),body=document.createElement('div');
    const selection=listing.geminiSelection??={};
    block.className='gemini-reference ex-origin ex-outline';
    caption.textContent=v('Tra cứu mô hình và tài liệu Gemini','Explore Gemini models and references');
    block.append(caption,body);root.append(block);
    block.open=!!selection.open;
    block.ontoggle=()=>{selection.open=block.open};
    const source=n=>'<details class="ex-origin"><summary>'+v('Xem dòng gốc','Original line')+' · '+n+'</summary><pre tabindex="0">'+esc(d.lines[n-1])+'</pre></details>';
    showObjects(body,d,{title:d.name},v,esc,source,matrices,selection);
    body.querySelector('.ex-top').remove();
    body.querySelector('.ex-tabs').remove();
   }
  }
  return;
 }
 if(window.eccExample?.(root,remote,listing,v))return;
 if(remote?.id==='community:gh:stablyai/orca'&&logos&&(!listing.path||listing.path==='skills/orchestration/SKILL.md')){
  orcaOverview(root,v,logos);
  return;
 }
 if(!d){
  root.classList.remove('sr-expanded');root.replaceChildren();

  if(!listing?.skill||listing.pending||!data)return;
  // A whole collection has no single SKILL.md, but it can still have its own picture.
  // An installed skill borrows the picture of the same skill in Community; nothing is requested for it.
  const own=remote||listing.twin;
  if(window.officialPicture?.(own)&&window.interactiveAnatomy?.(root,{name:own.name,lines:['description:'],whole:true},v,esc,remote?listing:{...listing,remote:own}))return;
  const labels=[['file',v('Chức năng','Purpose'),data.layers[0][2]],['input',v('Khi sử dụng','When to use'),data.layers[1][2]],['files','SKILL.md',v('Mở tệp gốc để xem cách xử lý và đầu ra.','Open the source file to inspect its actions and outputs.')]];
  const twin=listing.twin?'<p><a class="btn btn-sm" href="#anatomy/'+encodeURIComponent(own.id)+'">'+v('Xem hình minh họa đầy đủ','See the full picture')+' →</a></p>':'';
  // A skill of your own that Community does not have: draw it from its description.
  const mine=remote?null:listing.skill;
  if(mine?.description&&window.autoAnatomy?.(root,{name:mine.name,fields:{description:v(mine.whatVi,'')||mine.description},ask:mine.when||mine.description},v,esc,listing)){root.insertAdjacentHTML('beforeend',twin);return}
  root.innerHTML='<div class="sr-intro"><div><small>'+v('Tóm tắt từ danh mục','Catalog summary')+'</small><h2>'+esc(data.name)+'</h2></div></div><div class="sr-nodes sr-free" style="--cols:3">'+labels.map(([icon,label,note])=>'<div class="sr-node"><svg aria-hidden="true" viewBox="0 0 120 72">'+glyphs[icon]+'</svg><strong>'+label+'</strong><span class="sr-note">'+esc(short(clean(note),190))+'</span></div>').join('')+'</div>'+twin;
  return;
 }
 // Nothing was drawn by hand for it: the page draws one from the file.
 if(!build(d,v,heading,remote).scene&&window.autoAnatomy?.(root,d,v,esc,listing,own,remote?.whatVi&&v(remote.whatVi,'')))return;
 const translate=remote&&v(true,false)&&window.anatomyText
  ?(text,fallback)=>window.anatomyText(listing,text,fallback):null;
 if(translate&&listing.viRequested&&!('viPack' in listing)){
  waiting();return;
 }
 const local=!remote&&listing.raw;
 const model=build(d,v,local||translate?x=>x:heading,remote);
 if(translate&&!model.scene){
  const name=d.name||remote.name;
  const summary=(listing.tree&&listing.path&&listing.viPack?.[remote.id+'#'+listing.path])||remote.whatVi||'';
  model.title=summary||translate(model.title,name);
  for(const a of model.nodes){
   if(a.label!==name){
    const full=d.sections.find(([line])=>line===a.line)?.[1];
    a.label=translate(a.label,'')||translate(full,'')||a.label;
   }
   if(a.note)a.note=translate(a.note,a.icon==='input'?(remote.useVi||summary):'');
  }
 }
 if(!model.nodes.length){root.replaceChildren();return}
 mountReader(root,d,model,v,esc,translate);
 if(model.scene||!remote?.id)return;
 const key=remote.id+(listing.tree&&listing.path?'#'+listing.path:'');
 curatedExamples??=fetch('anatomy-examples.json?v=vi12').then(r=>r.ok?r.json():{}).catch(()=>({}));
 curatedExamples.then(index=>{
  if(version!==root.renderVersion)return;
  const record=index[key]||index[remote.id];if(!record?.refs)return;
  const item=record[v('vi','en')];
  const anchors=record.refs.map(([line,part])=>d.lines[line-1]?.trim().startsWith(part)?line:d.lines.findIndex(l=>l.trim().startsWith(part))+1);
  if(!anchors.length||anchors.some(n=>!n))return;
  const block=document.createElement('div');
  block.className='ex-work ex-illustration';
  block.innerHTML='<div class="atelier"><div class="av-art">'+item.art+'</div></div><div class="ex-panel"><small>'+v('Ví dụ minh họa','Illustrative example')+'</small><h3>'+esc(item.question)+'</h3><p>'+esc(item.answer)+'</p></div>';
  const original=root.querySelector('.ex-top');
  if(!original)return;
  const detail=root.querySelector('.ex-read');
  if(detail&&!detail.closest('details')&&!root.querySelector('.ex-workbench')){
   const fold=document.createElement('details'),label=document.createElement('summary');
   fold.className='ex-origin ex-outline';label.textContent=v('Xem các phần trong tài liệu','Explore source sections');
   detail.replaceWith(fold);fold.append(label,detail);
  }
  original.after(block);
 });
};
})();
