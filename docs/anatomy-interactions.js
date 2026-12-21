// Local illustrations only. Nothing in a source document is executed.
(()=>{
const scenes=new Map();
const add=(key,anchor,render)=>scenes.set(key,{anchor,render});
const button=(key,label,cls='')=>'<button type="button" class="'+cls+'" data-act="'+key+'">'+label+'</button>';
const namedAction7=(key,label,body,cls='')=>button(key,body,cls).replace('<button ','<button aria-label="'+label+'" ');
const select=(label,key,choices,value)=>'<label>'+label+' <select data-field="'+key+'">'+choices.map((x,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
const platform=(t,s)=>select(t('Nền tảng','Platform'),'os',['Android','iOS','Unity'],s.os);
const landscape='<svg aria-hidden="true" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice"><rect width="600" height="240" fill="#9fdedb"/><circle cx="425" cy="85" r="46" fill="#fff2bf"/><path fill="#62aea5" d="M0 135Q70 38 184 115T420 123T600 75V240H0Z"/><path fill="#226d71" d="M0 100Q120 94 220 159T445 162T600 128V240H0Z"/><path fill="#154752" d="M0 175Q120 230 260 181T600 190V240H0Z"/><path class="ai-birds" d="M188 63q7-3 11 5q5-8 12-5m15-10q5-3 9 3q4-6 10-3" stroke="#214b54" stroke-width="3" fill="none"/></svg>';
add('developing-genkit-dart',/Genkit Dart/i,({s,t})=>{
const mode=s.gdMode||'flow', format=s.gdFormat||'text', n=s.gdStep||0, agent=mode==='agent';
const btn=(key,label,disabled=false,selected=null)=>`<button type="button" data-act="${key}" ${disabled?'disabled':' '} ${selected===null?'':'aria-pressed="'+selected+'"'}>${label}</button>`;
const prompt=n>=4&&agent?t('Thêm lựa chọn chay','Make it vegetarian'):t('Lên kế hoạch picnic cho hai người','Plan a picnic for two');
const answer=n<3?t('Chưa chạy ví dụ','Example not run yet'):n>=4&&agent?(format==='structured'?t('Món: chay Nước: 2 phần Chỗ ngồi: thảm','Food: vegetarian Drinks: 2 Seating: blanket'):t('Đổi thực đơn sang đồ chay, giữ kế hoạch cho hai người.','Switch to vegetarian food, keeping the plan for two.')):(format==='structured'?t('Món: đồ ăn Nước: 2 phần Chỗ ngồi: thảm','Food: picnic meal Drinks: 2 Seating: blanket'):t('Mang đồ ăn, nước và một tấm thảm cho hai người.','Bring food, drinks and a blanket for two.'));
const status=n===0?t('Chọn cách làm và dạng kết quả, rồi lắp ví dụ.','Choose a path and output shape, then assemble the example.'):n===1?t('Ví dụ đã ghép plugin mô hình; schema được dùng nếu chọn kết quả có cấu trúc.','The example has a model plugin; a schema is used for structured output.'):n===2?t('Ví dụ mô phỏng dart analyze thành công. Giờ thử chạy.','A simulated dart analyze passed. Now try a run.'):n===3?(agent?t('Lượt đầu đã chạy. Phiên ví dụ giữ lại ngữ cảnh; thử lượt tiếp theo.','First turn ran. The example session retains context; try a second turn.'):t('Một lượt đã chạy. Flow ví dụ không mang lịch sử sang lượt khác.','One request ran. This example flow carries no history to another request.')):n===4?t('Lượt hai dùng lại ngữ cảnh của phiên ví dụ.','The second turn used session context in the example.'):t('Trace mô phỏng cho thấy yêu cầu, lần gọi mô hình và kết quả. Kiểm tra trace thật bằng Genkit CLI.','A simulated trace shows the request, model call and result. Inspect real traces with the Genkit CLI.');
const html=`<style>
.gd33{padding:18px;color:#eefaff;background:linear-gradient(135deg,#123640,#263052);border:1px solid #658c9b;border-radius:16px;line-height:1.45}
.gd33 button{font:inherit;color:inherit;background:#254658;border:1px solid #82a3b2;border-radius:8px;padding:7px 10px;cursor:pointer}.gd33 button[aria-pressed=true]{background:#176e6c;border-color:#8aead6}.gd33 button:disabled{opacity:.4;cursor:not-allowed}
.gd33 .gd-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:0 0 10px}.gd33 .gd-row span{min-width:100px;color:#bcdde5}
.gd33 .gd-lab{display:grid;grid-template-columns:minmax(0,1fr) 100px minmax(0,1fr);gap:10px;align-items:stretch;margin:16px 0}
.gd33 .gd-app,.gd33 .gd-engine{background:#0d2936;border:1px solid #587e90;border-radius:13px;padding:13px;min-width:0}.gd33 small{display:block;color:#94c8d3;text-transform:uppercase;letter-spacing:.08em}.gd33 b{display:block;margin:5px 0}.gd33 p{margin:7px 0;font-size:13px;color:#d1e8ed}
.gd33 .gd-bubble{border-radius:9px;padding:9px 11px;margin-top:8px;background:#33556a}.gd33 .gd-answer{background:#20635f}.gd33 .gd-chip{display:inline-block;border:1px solid #6aa9a6;border-radius:20px;padding:3px 8px;font-size:11px;color:#bde9e2}
.gd33 .gd-link{align-self:center;position:relative;height:3px;background:#6aaabb}.gd33 .gd-link:after{content:'→';position:absolute;right:-3px;top:-15px;color:#a6ece5;font-size:22px}.gd33 .gd-link.live:before{content:'';position:absolute;top:-4px;left:0;width:10px;height:10px;border-radius:50%;background:#b3fff1;box-shadow:0 0 10px #b3fff1;animation:gdTravel 1.7s linear infinite}
.gd33 .gd-trace{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.gd33 .gd-trace span{padding:5px 8px;border-radius:7px;background:#334456;color:#809ba5}.gd33 .gd-trace span.on{background:#326f70;color:#e7fffa}
.gd33 .gd-note{padding:10px 12px;background:#294e5c;border-left:3px solid #81dfca}.gd33 .gd-foot{font-size:11px;color:#b7d3dc;margin-top:10px}
@keyframes gdTravel{to{left:90%}}@media(max-width:650px){.gd33 .gd-lab{grid-template-columns:1fr}.gd33 .gd-link{width:3px;height:30px;margin:auto}.gd33 .gd-link:after{content:'↓';top:auto;bottom:-8px;right:-10px}.gd33 .gd-link.live:before{animation:none;top:10px;left:-4px}}@media(prefers-reduced-motion:reduce){.gd33 .gd-link.live:before{animation:none}}
</style><div class="gd33">
<div class="gd-row"><span>${t('Cách làm','Path')}</span>${btn('flow',t('Một lượt flow','One request flow'),false,!agent)}${btn('agent',t('Nhiều lượt agent','Multi-turn agent'),false,agent)}</div>
<div class="gd-row"><span>${t('Kết quả','Output')}</span>${btn('text',t('Văn bản','Text'),false,format==='text')}${btn('structured',t('Có cấu trúc','Structured'),false,format==='structured')}</div>
<div class="gd-lab"><div class="gd-app"><small>Dart app</small><b>${t('Yêu cầu ví dụ','Example request')}</b><div class="gd-bubble">${agent&&n>=4?t('Lượt 1: picnic cho hai người','Turn 1: picnic for two'):prompt}</div>${agent&&n>=4?`<div class="gd-bubble">${t('Lượt 2: ','Turn 2: ')}${prompt}</div>`:''}<div class="gd-bubble gd-answer">${answer}</div></div>
<div class="gd-link ${n>=3?'live':'idle'}"></div>
<div class="gd-engine"><small>Genkit Dart</small><b>${agent?t('Agent + phiên','Agent + session'):t('Flow một lượt','One-request flow')}</b><p>${n>=1?t('Plugin mô hình được ghép trong ví dụ','Model plugin attached in the example'):t('Chưa ghép plugin','Plugin not yet attached')}</p><div class="gd-chip">${format==='structured'?t('Schema kết quả','Output schema'):t('Văn bản tự do','Free text')}</div><p>${agent?(n>=3?(n>=4?t('Phiên ví dụ: 2 lượt','Example session: 2 turns'):t('Phiên ví dụ: 1 lượt','Example session: 1 turn')):t('Phiên ví dụ giữ ngữ cảnh giữa các lượt','The example session keeps context across turns')):t('Không tự mang lịch sử giữa các lượt','No history carried between requests here')}</p></div></div>
<div class="gd-trace"><span class="${n>=1?'on':'off'}">${t('Ghép','Assemble')}</span><span class="${n>=2?'on':'off'}">dart analyze</span><span class="${n>=3?'on':'off'}">${t('Chạy thử','Test run')}</span><span class="${n>=5?'on':'off'}">Trace</span></div>
${n>=5?`<div class="gd-bubble">${t('Trace ví dụ: yêu cầu → plugin mô hình → kết quả','Example trace: request → model plugin → result')}</div>`:''}
<div class="gd-row">${btn('assemble',t('Ghép ví dụ','Assemble example'),n!==0)}${btn('analyze',t('Kiểm tra','Analyze'),n!==1)}${btn('run',t('Chạy thử','Run example'),n!==2)}${agent?btn('next',t('Lượt tiếp','Next turn'),n!==3):''}${btn('trace',t('Xem trace','Inspect trace'),agent?n!==4:n!==3)}${btn('reset',t('Làm lại','Reset'))}</div>
<div class="gd-note" role="status">${status}</div><div class="gd-foot">${t('Chỉ minh họa; không gọi mô hình. API agent/phiên là thử nghiệm.','Illustration only; no model is called. Agent/session APIs are experimental.')}</div></div>`;
return [t('Một lượt hay nhiều lượt?','One request or a conversation?'),t('Ghép plugin, kiểm tra và thử luồng; agent có thể dùng phiên cho nhiều lượt.','Attach a plugin, analyze and run; an agent can use a session across turns.'),html,/Genkit Dart/i,key=>{if(['flow','agent'].includes(key)){s.gdMode=key;s.gdStep=0;}else if(['text','structured'].includes(key)){s.gdFormat=key;s.gdStep=0;}else if(key==='assemble')s.gdStep=1;else if(key==='analyze')s.gdStep=2;else if(key==='run')s.gdStep=3;else if(key==='next')s.gdStep=4;else if(key==='trace')s.gdStep=5;else if(key==='reset'){s.gdMode='flow';s.gdFormat='text';s.gdStep=0;}}];
});

add('secops-detection-engineering',/Detection Engineering/i,({s,t})=>{
const mode=s.deMode||'direct', result=s.deResult||'gap', n=s.deStep||0, direct=mode==='direct';
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':' '} aria-pressed="${selected}">${label}</button>`;
const msg=n===0?t('Chọn điểm bắt đầu. Mỗi nhánh có các bước kiểm tra riêng.','Choose a starting point. Each path has its own checks.'):direct?(n===1?t('Bản nháp sẵn sàng. Kiểm tra trước khi thử.','Draft ready. Validate before testing.'):n===2?t('Đã kiểm tra cú pháp mô phỏng. Thử trên lịch sử ví dụ.','Simulated validation passed. Test against example history.'):n===3?t('Đã thử. Xem kết quả và duyệt mô phỏng trước khi tạo.','Tested. Review the result and simulate approval before creation.'):n===4?t('Đã duyệt mô phỏng. Có thể tạo trong ví dụ.','Simulated approval given. The example can now create.'):n===5?t('Đã tạo mô phỏng. Kiểm tra trạng thái quy tắc.','Simulated creation complete. Verify the rule status.'):t('Đã kiểm tra trạng thái trong ví dụ.','Status verified in the example.')):(n===1?t('Đã chuẩn bị thông tin. Thử sự kiện giả lập với các quy tắc hiện có.','Information prepared. Compare synthetic events with existing rules.'):n===2?(result==='covered'?t('Đã có quy tắc khớp: xem lại quy tắc đó, không tạo bản trùng.','A rule matched: review it; do not create a duplicate.'):t('Không có quy tắc khớp trong ví dụ. Soạn bản nháp cho khoảng trống.','No rule matched in the example. Draft for the gap.')):n===3?t('Đã soạn bản nháp cho khoảng trống. Kiểm tra trước khi duyệt.','Gap draft ready. Validate before approval.'):n===4?t('Đã kiểm tra mô phỏng. Xem và duyệt bản nháp.','Simulated validation passed. Review and approve the draft.'):n===5?t('Đã duyệt mô phỏng. Có thể tạo trong ví dụ.','Simulated approval given. The example can now create.'):n===6?t('Đã tạo mô phỏng. Kiểm tra trạng thái.','Simulated creation complete. Verify status.'):t('Đã kiểm tra trạng thái trong ví dụ.','Status verified in the example.'));
const checked=direct?n>=2:n>=2, drafted=direct?n>=3:n>=2, created=direct?n>=5:n>=6, verified=direct?n>=6:n>=7;
const html=`<style>
.de32{padding:18px;color:#f2f8ff;background:linear-gradient(135deg,#28263d,#173e49);border:1px solid #698592;border-radius:16px;line-height:1.45}
.de32 button{font:inherit;color:inherit;background:#304453;border:1px solid #809ba7;border-radius:8px;padding:7px 10px;cursor:pointer}.de32 button[aria-pressed=true]{background:#316f65;border-color:#92ebd4}.de32 button:disabled{opacity:.4;cursor:not-allowed}
.de32 .de-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:10px}.de32 .de-row span{min-width:96px;color:#c1d7df}
.de32 .de-track{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}.de32 .de-card{padding:11px;background:#142f3b;border:1px solid #587885;border-radius:11px;min-width:0}.de32 .de-card.on{border-color:#85dfbf;box-shadow:inset 0 0 0 1px #85dfbf}.de32 small{display:block;color:#afd1d8;text-transform:uppercase;letter-spacing:.06em}.de32 b{display:block;margin:6px 0}.de32 .de-card p{font-size:12px;color:#ccdfe5;margin:0}
.de32 .de-flow{height:6px;background:#4b6d78;border-radius:5px;margin:10px 0}.de32 .de-flow.live{background:radial-gradient(circle,#a9ffe4 0 3px,transparent 4px),#4b6d78;background-size:48px 6px;animation:deMove 1.2s linear infinite}
.de32 .de-note{padding:10px 12px;background:#274750;border-left:3px solid #8de3c7}.de32 .de-foot{font-size:11px;color:#bcd0d7;margin-top:10px}
@keyframes deMove{to{background-position:48px 0}}@media(max-width:620px){.de32 .de-track{grid-template-columns:1fr 1fr}}@media(prefers-reduced-motion:reduce){.de32 .de-flow.live{animation:none}}
</style><div class="de32"><div class="de-row"><span>${t('Điểm bắt đầu','Starting point')}</span>${btn('direct',t('Logic cụ thể','Known logic'),false,direct)}${btn('coverage',t('Thông tin rộng','Broad intelligence'),false,!direct)}</div>
${!direct?`<div class="de-row"><span>${t('Ví dụ kiểm tra','Example check')}</span>${btn('covered',t('Đã có quy tắc','Rule matched'),false,result==='covered')}${btn('gap',t('Còn khoảng trống','Gap'),false,result==='gap')}</div>`:''}
<div class="de-track"><div class="de-card ${n>=1?'on':'off'}"><small>01 ${t('Chuẩn bị','Prepare')}</small><b>${direct?t('Bản nháp','Draft'):t('Thông tin','Intelligence')}</b><p>${direct?t('Từ logic cụ thể','From known logic'):t('Làm sạch nội dung bên ngoài','Sanitize external content')}</p></div>
<div class="de-card ${checked?'on':'off'}"><small>02 ${t('Kiểm tra','Check')}</small><b>${direct?t('Kiểm tra và thử','Validate and test'):t('So sánh độ phủ','Compare coverage')}</b><p>${direct?t('Thử trên lịch sử ví dụ','Test on example history'):t('Dùng sự kiện giả lập','Use synthetic events')}</p></div>
<div class="de-card ${drafted?'on':'off'}"><small>03 ${t('Quyết định','Decide')}</small><b>${direct?t('Xem bản nháp','Review draft'):n<2?'--':result==='covered'?t('Đã phủ','Covered'):t('Khoảng trống','Gap')}</b><p>${direct?t('Duyệt trước khi tạo','Approve before creation'):t('Chỉ soạn nếu chưa có quy tắc khớp','Draft only when no rule matches')}</p></div>
<div class="de-card ${verified?'on':'off'}"><small>04 ${t('Trạng thái','Status')}</small><b>${verified?t('Đã kiểm tra','Verified'):created?t('Đã tạo ví dụ','Created in example'):'--'}</b><p>${t('Tạo và xác minh là các bước riêng','Creation and verification are separate')}</p></div></div>
<div class="de-flow ${n>0?'live':'idle'}"></div>
<div class="de-row">${btn('prepare',direct?t('Soạn','Draft'):t('Chuẩn bị','Prepare'),n!==0)}${btn('test',direct?t('Thử lịch sử','Test history'):t('Thử độ phủ','Test coverage'),direct?n!==2:n!==1)}${btn('draft',t('Soạn khoảng trống','Draft gap'),direct||n!==2||result!=='gap')}${btn('validate',t('Kiểm tra','Validate'),direct?n!==1:n!==3)}${btn('approve',t('Duyệt mô phỏng','Simulate approval'),direct?n!==3:n!==4)}${btn('create',t('Tạo ví dụ','Create example'),direct?n!==4:n!==5)}${btn('verify',t('Xác minh','Verify'),direct?n!==5:n!==6)}${btn('reset',t('Làm lại','Reset'))}</div>
<div class="de-note" role="status">${msg}</div><div class="de-foot">${t('Chỉ minh họa: không thử dữ liệu thật, tạo quy tắc hay bật cảnh báo.','Illustration only: no real data tested, rule created or alert enabled.')}</div></div>`;
return [t('Hai đường đến phát hiện','Two paths to detection'),t('Từ logic cụ thể hoặc kiểm tra khoảng trống, qua thử nghiệm và duyệt trước khi tạo.','Start with known logic or a coverage gap, then test and review before creation.'),html,/Detection Engineering/i,key=>{if(['direct','coverage'].includes(key)){s.deMode=key;s.deStep=0;}else if(['covered','gap'].includes(key)){s.deResult=key;s.deStep=0;}else if(key==='prepare')s.deStep=1;else if(key==='validate')s.deStep=direct?2:4;else if(key==='test')s.deStep=direct?3:2;else if(key==='draft')s.deStep=3;else if(key==='approve')s.deStep=direct?4:5;else if(key==='create')s.deStep=direct?5:6;else if(key==='verify')s.deStep=direct?6:7;else if(key==='reset'){s.deMode='direct';s.deResult='gap';s.deStep=0;}}];
});

add('google-cloud-scc-query',/Security Command Center Query/i,({s,t})=>{
const mode=s.qMode||'list', scope=s.qScope||'missing', loc=s.qLoc||'global', outcome=s.qOutcome||'ok', stage=s.qStage||0, selected=s.qSelected||'';
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':' '} aria-pressed="${selected}">${label}</button>`;
const msg=stage===4?t('Chọn phạm vi cha rõ ràng trước khi truy vấn.','Choose an explicit parent scope before querying.'):stage===2?t('Không có quyền: dừng và báo lỗi, không thử dò tiếp.','Permission denied: stop and report the error, do not probe further.'):stage===0?t('Chọn phạm vi, vị trí và kiểu xem rồi chạy ví dụ.','Choose scope, location and view, then run the example.'):outcome==='empty'?t('Không có phát hiện đang hoạt động trong kết quả ví dụ.','No active findings in the example result.'):stage===3?t('Đã mở một phát hiện cụ thể. Chuyển thông tin cho bước xử lý riêng; không sửa tại đây.','One specific finding opened. Hand off the information for separate remediation; no changes here.'):mode==='group'?t('Đếm theo loại; đây là tổng quan, không phải chi tiết từng phát hiện.','Counts by category: an overview, not individual details.'):selected?t('Đã chọn một phát hiện. Mở chi tiết để xem sâu hơn.','One finding selected. Open details to inspect it.'):t('Chọn một phát hiện cụ thể trước khi mở chi tiết.','Select one specific finding before opening details.');
const list=stage===1&&outcome==='ok'&&mode==='list';
const group=stage===1&&outcome==='ok'&&mode==='group';
const html=`<style>
.q31{padding:18px;border:1px solid #6c8192;border-radius:16px;background:linear-gradient(135deg,#142a40,#263849);color:#ebf7ff;line-height:1.45}
.q31 button{font:inherit;color:inherit;background:#254053;border:1px solid #708fa2;border-radius:8px;padding:7px 10px;cursor:pointer}.q31 button[aria-pressed=true]{background:#775b27;border-color:#ffd27c}.q31 button:disabled{opacity:.4;cursor:not-allowed}
.q31 .q-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:9px}.q31 .q-row span{min-width:100px;color:#bfd6e4}
.q31 .q-desk{display:grid;grid-template-columns:1fr 1.5fr;gap:10px;margin:14px 0}.q31 .q-lens,.q31 .q-result{background:#122a3a;border:1px solid #527487;border-radius:12px;padding:13px}.q31 small{display:block;color:#a8c4d2;text-transform:uppercase;letter-spacing:.08em}.q31 .q-lens b{display:block;margin:7px 0;color:#ffe2a6}
.q31 .q-scan{height:5px;background:#3b6274;border-radius:6px;margin:10px 0}.q31 .q-scan.live{background:radial-gradient(circle,#ffe7a3 0 3px,transparent 4px),#3b6274;background-size:40px 5px;animation:qMove 1.3s linear infinite}
.q31 .q-item{display:block;width:100%;text-align:left;margin:7px 0}.q31 .q-count{margin:7px 0;padding:7px 9px;border-left:4px solid #ffc976;background:#294455}.q31 .q-note{padding:10px 12px;background:#294654;border-left:3px solid #ffc976}.q31 .q-foot{font-size:11px;color:#bcd0da;margin-top:10px}
@keyframes qMove{to{background-position:40px 0}}@media(max-width:620px){.q31 .q-desk{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.q31 .q-scan.live{animation:none}}
</style><div class="q31">
<div class="q-row"><span>${t('Phạm vi cha','Parent scope')}</span>${btn('missing',t('Chưa rõ','Missing'),false,scope==='missing')}${btn('project',t('Dự án ví dụ','Example project'),false,scope==='project')}</div>
<div class="q-row"><span>${t('Vị trí','Location')}</span>${btn('global','global',false,loc==='global')}${btn('eu','eu',false,loc==='eu')}</div>
<div class="q-row"><span>${t('Cách xem','View')}</span>${btn('list',t('Danh sách','List'),false,mode==='list')}${btn('group',t('Tổng quan','Overview'),false,mode==='group')}</div>
<div class="q-row"><span>${t('Kết quả giả lập','Example result')}</span>${btn('ok',t('Có kết quả','Findings'),false,outcome==='ok')}${btn('empty',t('Trống','Empty'),false,outcome==='empty')}${btn('denied',t('Từ chối quyền','Denied'),false,outcome==='denied')}</div>
<div class="q-desk"><div class="q-lens"><small>${t('Ống kính chỉ đọc','Read-only lens')}</small><b>${scope==='missing'?t('Cần phạm vi','Scope required'):t('Dự án ví dụ','Example project')} / ${loc}</b><div class="q-scan ${stage===1||stage===3?'live':'idle'}"></div><div>${mode==='group'?t('Nhóm theo loại','Group by category'):t('Danh sách active, lọc gọn','Filtered active list')}</div></div>
<div class="q-result"><small>${t('Kết quả ví dụ','Example results')}</small>
${group?`<div class="q-count">${t('Lỗ hổng','Vulnerability')}: 1</div>${loc==='global'?`<div class="q-count">${t('Cấu hình sai','Misconfiguration')}: 1</div>`:''}`:''}
${list?`${btn('findingA',t('A: Lỗ hổng - CAO','A: Vulnerability - HIGH'),false,selected==='A')}${loc==='global'?btn('findingB',t('B: Cấu hình sai - TRUNG BÌNH','B: Misconfiguration - MEDIUM'),false,selected==='B'):''}`:''}
${stage===3?`<div class="q-count">${selected}: ${selected==='A'?t('Lỗ hổng, mức cao','Vulnerability, high severity'):t('Cấu hình sai, mức trung bình','Misconfiguration, medium severity')}</div><div>${t('Xem loại và mức độ; đối chiếu chi tiết trước khi bàn giao.','Review category and severity; inspect details before handoff.')}</div>`:''}
${stage===0||stage===2||stage===4||outcome==='empty'?`<div class="q-count">${stage===2?t('Dừng','Stopped'):outcome==='empty'&&stage===1?t('0 phát hiện','0 findings'):t('Chưa có dữ liệu','No data yet')}</div>`:''}</div></div>
<div class="q-row">${btn('run',t('Chạy ví dụ','Run example'))}${btn('detail',t('Mở chi tiết','Open details'),!list||!selected)}${btn('reset',t('Làm lại','Reset'))}</div><div class="q-note" role="status">${msg}</div><div class="q-foot">${t('Chỉ minh họa: không truy vấn Google Cloud hay sửa tài nguyên. Vị trí khác nhau không trả về dữ liệu của nhau.','Illustration only: no Google Cloud query or resource change. Locations do not return each other findings.')}</div></div>`;
return [t('Tìm và đọc phát hiện bảo mật','Find and read security findings'),t('Giới hạn phạm vi và vị trí, xem tổng quan hoặc chọn một phát hiện để đọc sâu.','Scope by parent and location; view an overview or choose one finding for details.'),html,/Security Command Center Query/i,key=>{if(['missing','project'].includes(key)){s.qScope=key;s.qStage=0;}else if(['global','eu'].includes(key)){s.qLoc=key;s.qStage=0;}else if(['list','group'].includes(key)){s.qMode=key;s.qStage=0;s.qSelected='';}else if(['ok','empty','denied'].includes(key)){s.qOutcome=key;s.qStage=0;}else if(key==='run'){s.qStage=scope==='missing'?4:outcome==='denied'?2:1;s.qSelected='';}else if(key==='findingA')s.qSelected='A';else if(key==='findingB')s.qSelected='B';else if(key==='detail')s.qStage=3;else if(key==='reset'){s.qStage=0;s.qScope='missing';s.qLoc='global';s.qMode='list';s.qOutcome='ok';s.qSelected='';}}];
});

add('assuredworkloads-frameworks-author',/Custom Resource Author/i,({s,t})=>{
const scenario=s.auScenario||'gap', region=s.auRegion||'unset', step=s.auStep||0, route=s.auRoute||'console';
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const status=step===0?t('Bắt đầu bằng khoảng trống đã được kiểm tra.','Start with a checked gap.'):scenario==='fit'?t('Khung có sẵn đã đáp ứng: dừng, không tạo mới.','The built-in framework fits: stop; do not create a new one.'):region==='unset'?t('Cần vị trí cụ thể trước khi soạn.','A specific location is needed before drafting.'):step===1?t('Khoảng trống và vị trí đã rõ. Soạn bản thiết kế.','Gap and location are clear. Draft the blueprint.'):step===2?t('Bản nháp gồm control Detective và khung tùy chỉnh. Chọn cách tiếp tục.','The draft contains a Detective control and a customized framework. Choose a route.'):route==='console'?t('Dùng bản nháp trong Console; tự tạo control trước rồi gom vào khung.','Use the draft in Console; create the control first, then bundle it into the framework.'):step===3?t('Xem tổ chức, vị trí, tên và quy tắc trước khi phê duyệt mô phỏng.','Review organization, location, name and rule before simulated approval.'):step===4?t('Đã duyệt mô phỏng. Tạo control trước.','Simulated approval given. Create the control first.'):step===5?t('Control đã tạo trong mô phỏng. Giờ mới tạo khung.','Control created in the simulation. Now create the framework.'):t('Hoàn tất mô phỏng: ghi lại ID; việc triển khai là bước riêng.','Simulation complete: record IDs; deployment is a separate step.');
const html=`<style>
.au28{padding:18px;color:#edf9ff;line-height:1.45;background:linear-gradient(135deg,#17283e,#23394a);border:1px solid #617e90;border-radius:16px}
.au28 button{font:inherit;color:inherit;background:#263f51;border:1px solid #7b9ca9;border-radius:8px;padding:7px 10px;cursor:pointer}.au28 button[aria-pressed=true]{background:#13736f;border-color:#8ce5ce}.au28 button:disabled{opacity:.4;cursor:not-allowed}
.au28 .au-pick,.au28 .au-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:9px}.au28 .au-pick span{min-width:110px;color:#c3d8e1}.au28 .au-actions{margin:14px 0 10px}
.au28 .au-workshop{display:grid;grid-template-columns:1fr 32px 1fr 32px 1fr;align-items:stretch;gap:6px;margin-top:14px}.au28 .au-card{padding:12px;border:1px solid #58798c;border-radius:12px;background:#142d3e;min-width:0}.au28 .au-card.active{border-color:#78dfbf;box-shadow:0 0 0 1px #78dfbf inset}.au28 .au-card small{display:block;text-transform:uppercase;letter-spacing:.08em;color:#a8cad7}.au28 .au-card b{display:block;margin:5px 0}.au28 .au-card p{margin:0;color:#d5e8ed;font-size:13px}
.au28 .au-link{align-self:center;height:5px;background:#4d7280;position:relative}
.au28 .au-link:after{content:">";position:absolute;right:-4px;top:-12px;color:#98d9ce;font-size:22px}
.au28 .au-link.live{background:radial-gradient(circle,#b7fff0 0 3px,transparent 4px),#4d7280;background-size:32px 5px;animation:auMove 1s linear infinite}

.au28 .au-note{padding:10px 12px;border-left:3px solid #78dfbf;background:#203f49;border-radius:4px}.au28 .au-foot{font-size:11px;color:#bad0d8;margin-top:10px}@keyframes auMove{to{background-position:32px 0}}@media(max-width:620px){.au28 .au-workshop{grid-template-columns:1fr}.au28 .au-link{height:16px;width:5px;justify-self:center}.au28 .au-link:after{content:'⌄';top:2px;right:-5px}}@media(prefers-reduced-motion:reduce){.au28 .au-link.live{animation:none}}
</style><div class="au28"><div class="au-pick"><span>${t('Kiểm tra ban đầu','Initial check')}</span>${btn('gap',t('Còn thiếu','Gap found'),false,scenario==='gap')}${btn('fit',t('Có sẵn đáp ứng','Built-in fits'),false,scenario==='fit')}</div><div class="au-pick"><span>${t('Vị trí','Location')}</span>${btn('unset',t('Chưa chọn','Not chosen'),false,region==='unset')}${btn('us-central1','us-central1',false,region==='us-central1')}</div>
<div class="au-workshop">
<div class="au-card ${step>=1?"active":"inactive"}"><small>01 ${t("Nhu cầu","Need")}</small>
<b>${scenario==="fit"?t("Đã được đáp ứng","Already covered"):t("Thiếu một kiểm soát","One control missing")}</b>
<p>${t("Kiểm tra khung có sẵn trước khi tự tạo.","Check built-in frameworks before authoring.")}</p></div>
<div class="au-link ${step>=2?"live":"inactive"}"></div>
<div class="au-card ${step>=2?"active":"inactive"}"><small>02 ${t("Bản thiết kế","Blueprint")}</small>
<b>${step>=2?"Cloud control Detective":"--"}</b>
<p>${step>=2?t("Ví dụ: kiểm tra nhãn chủ sở hữu. Quy tắc tùy chỉnh chỉ dùng Detective.","Example: check an owner label. Custom rules use Detective only."):t("Tên, mô tả, loại tài nguyên và quy tắc.","Name, description, resource type and rule.")}</p></div>
<div class="au-link ${step>=5?"live":"inactive"}"></div>
<div class="au-card ${step>=6?"active":"inactive"}"><small>03 ${t("Gói","Bundle")}</small>
<b>${step>=6?t("Khung tùy chỉnh","Customized framework"):"--"}</b>
<p>${t("Gom control đã tạo vào khung; triển khai sau.","Bundle the created control into a framework; deploy later.")}</p></div></div>

<div class="au-actions">${btn('check',t('Kiểm tra nhu cầu','Check need'),step>0)}${btn('draft',t('Soạn bản nháp','Draft blueprint'),step!==1||scenario==='fit'||region==='unset')}${btn('console',t('Bản nháp Console','Console draft'),step<2||step>3,route==='console'&&step>=2)}${btn('inplace',t('Tạo tại chỗ mô phỏng','In-place simulate'),step<2||step>3,route==='inplace'&&step>=3)}${btn('approve',t('Duyệt mô phỏng','Simulate approval'),route!=='inplace'||step!==3)}${btn('control',t('Tạo control','Create control'),route!=='inplace'||step!==4)}${btn('bundle',t('Tạo khung','Create framework'),route!=='inplace'||step!==5)}${btn('reset',t('Làm lại','Reset'))}</div><div class="au-note" role="status">${status}</div><div class="au-foot">${t('Chỉ minh họa: không kiểm tra Google Cloud, tạo tài nguyên hay triển khai thật.','Illustration only: no Google Cloud check, resource creation or deployment is performed.')}</div></div>`;
return [t('Xưởng tạo khung tùy chỉnh','Customized framework workshop'),t('Chỉ tạo khi khung có sẵn chưa đủ; soạn control rồi mới gom thành khung.','Create only when built-ins fall short; draft a control before bundling a framework.'),html,/Custom Resource Author/i,key=>{if(['gap','fit'].includes(key)){s.auScenario=key;s.auStep=0;}else if(['unset','us-central1'].includes(key)){s.auRegion=key;s.auStep=0;}else if(key==='check')s.auStep=1;else if(key==='draft')s.auStep=2;else if(key==='console'){s.auRoute='console';s.auStep=3;}else if(key==='inplace'){s.auRoute='inplace';s.auStep=3;}else if(key==='approve')s.auStep=4;else if(key==='control')s.auStep=5;else if(key==='bundle')s.auStep=6;else if(key==='reset'){s.auStep=0;s.auScenario='gap';s.auRegion='unset';s.auRoute='console';}}];
});

add('assuredworkloads-frameworks-navigator',/Data Boundary Framework Navigator/i,({s,t})=>{
const scenario=s.navScenario||'fit', target=s.navTarget||'existing', step=s.navStep||0;
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const data=scenario==='fit'?{a:100,b:67,total:100}:scenario==='extra'?{a:67,b:33,total:100}:{a:33,b:0,total:33};
const heads=[t('Chọn ví dụ','Choose an example'),t('Kiểm tra phạm vi','Check scope'),t('So khớp danh mục','Compare the catalog'),t('Đề xuất, không triển khai','Recommend, not deploy')];
const compare=scenario==='fit'?t('A đáp ứng các nhu cầu ví dụ; ưu tiên giải pháp có sẵn.','A covers the sample needs; prefer the built-in option.'):scenario==='extra'?t('A đáp ứng nhu cầu chính; B chứa kiểm soát bổ sung. Dùng khung có sẵn trước.','A covers the core needs; B contains the additional control. Use built-in frameworks first.'):t('Nhu cầu chính còn thiếu và tổng độ phủ ví dụ dưới 80%. Có thể cân nhắc tùy chỉnh sau khi xem các khung có sẵn.','A core need remains unmet and example combined coverage is below 80%. Consider customization after reviewing built-ins.');
const guidance=target==='existing'?t('Với thư mục hoặc dự án hiện có: bắt đầu Detective để đánh giá và xử lý vi phạm, rồi chuyển Preventive.','For an existing folder or project: start in Detective to assess and remediate violations, then move to Preventive.'):t('Với thư mục hoặc dự án mới: có thể bắt đầu ở Preventive.','For a new folder or project: start in Preventive.');
const details=[t('Các con số và khung A/B chỉ là ví dụ, không phải kết quả thực.','Frameworks A/B and the numbers are illustrative, not real results.'),t('Xác định tổ chức, nhu cầu và phạm vi. Nếu thiếu quyền hoặc thông tin, dừng và làm rõ trước.','Identify the organization, needs and scope. If access or information is missing, stop and clarify first.'),compare,compare+' '+guidance];
const bar=(name,value)=>`<div class="nv-row"><div class="nv-label"><strong>${name}</strong><b>${step>=2?value+'%':'--'}</b></div><div class="nv-track"><div class="nv-fill" style="width:${step>=2?value:0}%"></div></div></div>`;
const html=`<style>
.nv26{padding:18px;color:#edf9ff;line-height:1.45;background:linear-gradient(135deg,#203448,#14362f);border:1px solid #619b90;border-radius:16px}
.nv26 button{font:inherit;color:inherit;background:#24434c;border:1px solid #6f9d9e;border-radius:8px;padding:7px 10px;cursor:pointer}.nv26 button[aria-pressed=true]{background:#286c61;border-color:#a0f1cf}.nv26 button:disabled{opacity:.4;cursor:not-allowed}
.nv26 .nv-pick,.nv26 .nv-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:8px}.nv26 .nv-pick span{min-width:100px;color:#bfddd5}.nv26 .nv-actions{margin:12px 0 0}
.nv26 .nv-board{display:grid;grid-template-columns:1fr 1.4fr;gap:12px;margin-top:14px}.nv26 .nv-panel{background:#16303a;border:1px solid #467568;border-radius:12px;padding:13px}.nv26 .nv-eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#a5d6c7}.nv26 .nv-chip{display:flex;justify-content:space-between;gap:6px;margin-top:7px;padding:6px 9px;border-radius:7px;background:#284b50}
.nv26 .nv-row{margin-top:10px}.nv26 .nv-label{display:flex;justify-content:space-between;gap:8px}.nv26 .nv-track{height:9px;border-radius:9px;background:#36515a;margin-top:5px;overflow:hidden}.nv26 .nv-fill{height:100%;background:#7be0b8;border-radius:9px;transition:width .6s ease}
.nv26 .nv-total{margin-top:12px;color:#c5ede0}.nv26 .nv-flow{height:6px;margin:12px 0;background:#45665f;border-radius:6px}.nv26 .nv-flow.live{background:radial-gradient(circle,#b5ffe7 0 3px,transparent 4px),#45665f;background-size:55px 6px;animation:nvPulse 1.3s linear infinite}
.nv26 .nv-note{padding:10px;background:#263d45;border-left:3px solid #93e4c8}.nv26 .nv-foot{font-size:11px;color:#b6d3cd;margin-top:10px}@keyframes nvPulse{to{background-position:55px 0}}@media(max-width:610px){.nv26 .nv-board{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.nv26 .nv-flow.live{animation:none}.nv26 .nv-fill{transition:none}}
</style><div class="nv26"><div class="nv-pick"><span>${t('Tình huống','Scenario')}</span>${btn('fit',t('Có sẵn đủ','Built-in fit'),step>0,scenario==='fit')}${btn('extra',t('Cần thêm','Extra control'),step>0,scenario==='extra')}${btn('gap',t('Thiếu nhu cầu chính','Core gap'),step>0,scenario==='gap')}</div>
<div class="nv-pick"><span>${t('Nơi áp dụng','Target')}</span>${btn('existing',t('Đã có','Existing'),false,target==='existing')}${btn('new',t('Tạo mới','New'),false,target==='new')}</div>
<div class="nv-board"><div class="nv-panel"><div class="nv-eyebrow">${t('Nhu cầu ví dụ','Sample needs')}</div><span class="nv-chip">${t('Nhu cầu chính 1','Core need 1')} <b>${step>=2?'A':''}</b></span><span class="nv-chip">${t('Nhu cầu chính 2','Core need 2')} <b>${step>=2?(scenario==='gap'?t('Chưa đạt','Unmet'):'A'):''}</b></span><span class="nv-chip">${t('Kiểm soát bổ sung','Additional control')} <b>${step>=2?(scenario==='gap'?t('Chưa đạt','Unmet'):scenario==='extra'?'B':'A'):''}</b></span></div>
<div class="nv-panel"><div class="nv-eyebrow">${t('Khung có sẵn - phù hợp nhất trước','Built-in frameworks - best match first')}</div>${bar(t('Khung A','Framework A'),data.a)}${bar(t('Khung B','Framework B'),data.b)}<div class="nv-total">${t('Độ phủ kết hợp (ví dụ)','Combined coverage (example)')}: <strong>${step>=2?data.total+'%':'--'}</strong></div></div></div>
<div class="nv-flow ${step>=2?'live':''}"></div><div class="nv-note" role="status"><strong>${heads[step]}</strong><br>${details[step]}</div>
<div class="nv-actions">${btn('scope',t('Kiểm tra phạm vi','Check scope'),step!==0)}${btn('compare',t('So khớp','Compare'),step!==1)}${btn('recommend',t('Xem đề xuất','View recommendation'),step!==2)}${btn('reset',t('Làm lại','Reset'))}</div><div class="nv-foot">${t('Chỉ minh họa: không truy cập danh mục, thay đổi cấu hình hay triển khai.','Illustration only: no catalog is queried, configuration changed or deployment performed.')}</div></div>`;
return [t('Tìm khung phù hợp với nhu cầu','Find a framework for your needs'),t('Ưu tiên khung có sẵn, so sánh độ phủ và nêu bước tiếp theo.','Prefer built-ins, compare coverage and explain the next step.'),html,/Data Boundary Framework Navigator/i,key=>{if(['fit','extra','gap'].includes(key))s.navScenario=key;else if(['existing','new'].includes(key))s.navTarget=key;else if(key==='scope')s.navStep=1;else if(key==='compare')s.navStep=2;else if(key==='recommend')s.navStep=3;else if(key==='reset'){s.navStep=0;s.navScenario='fit';s.navTarget='existing';}}];
});

add('mldiagnostics-infra-setup',/Run the Read-Only Prerequisite Audit First/i,({s,t})=>{
const platform=s.infraPlatform||'gke', scenario=s.infraScenario||'missing', optional=!!s.infraOptional, step=s.infraStep||0;
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const audit=step===0?t('Chưa kiểm tra','Not checked'):scenario==='ready'?t('Sẵn sàng','Ready'):scenario==='missing'?t('Có mục thiếu','Missing items'):t('Chưa xác minh','Unverified');
const heading=[t('Chọn một tình huống giả lập','Choose a simulated scenario'),t('Kết quả kiểm tra chỉ đọc','Read-only audit result'),t('Xem kế hoạch trước khi thay đổi','Review the plan before changes'),t('Duyệt minh họa','Illustrative approval'),t('Daemon minh họa','Illustrative daemon'),t('Kiểm tra lại','Validate again')];
const result=scenario==='unknown'?t('Chưa xác minh không có nghĩa là thiếu. Kiểm tra quyền và chạy lại trước khi lập kế hoạch.','Unverified does not mean missing. Check access and rerun before planning.'):scenario==='missing'?t('Chỉ đề xuất các điều kiện còn thiếu; xem quyền, chi phí và tác động.','Propose only missing prerequisites; review access, cost and impact.'):t('Các điều kiện kiểm tra đều đạt; daemon vẫn có thể cần triển khai.','Audited prerequisites are ready; a daemon may still need deployment.');
const detail=[t('Chọn môi trường và kết quả kiểm tra ví dụ.','Choose an environment and a sample audit result.'),result,t('Duyệt rõ các thay đổi, chi phí và cách tháo bỏ trước khi thực hiện thật.','Approve the exact changes, costs and teardown before real execution.'),t('Chỉ là duyệt trong ví dụ; không có thay đổi nào được áp dụng.','Demo approval only; no changes were applied.'),optional?t('Ví dụ có thêm tuyến collector theo yêu cầu.','The example includes requested collector routing.'):t('Chỉ triển khai nhánh phù hợp với môi trường đã chọn.','Use only the branch matching the chosen environment.'),t('Kiểm tra lại điều kiện, đăng ký và nhịp tim lặp lại. Nếu lỗi, điều tra rồi kiểm tra lại.','Recheck prerequisites, registration and recurring heartbeats. Investigate failures, then recheck.')];
const html=`<style>
.if25{padding:18px;border:1px solid #7d6e4f;border-radius:16px;background:linear-gradient(145deg,#302c2c,#1b3040);color:#fff6e7;line-height:1.45}
.if25 button{font:inherit;color:inherit;background:#424455;border:1px solid #9b9b9d;border-radius:8px;padding:7px 10px;cursor:pointer}
.if25 button[aria-pressed=true]{background:#816947;border-color:#ffdc96}.if25 button:disabled{opacity:.4;cursor:not-allowed}
.if25 .if-row,.if25 .if-actions{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-bottom:8px}.if25 .if-row span{min-width:95px;color:#d9cfb9}
.if25 .if-board{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:12px}.if25 .if-card{background:#263c4a;border:1px solid #597780;border-radius:10px;padding:10px;min-height:88px}
.if25 .if-card strong,.if25 .if-card small{display:block}.if25 .if-card small{margin-top:5px;color:#b7cbd0}.if25 .if-tag{font-size:11px;text-transform:uppercase;color:#96bdc3}
.if25 .if-led{display:inline-block;width:9px;height:9px;border-radius:50%;background:#81939a;margin-right:5px}.if25 .if-led.good{background:#76dcb7;box-shadow:0 0 8px #76dcb7}.if25 .if-led.warn{background:#ffd37f}.if25 .if-led.unknown{background:#e39b9b}
.if25 .if-flow{height:5px;border-radius:4px;background:#455e64;margin:10px 0}.if25 .if-flow.live{background:radial-gradient(circle,#b0ffe3 0 3px,transparent 4px),#455e64;background-size:45px 5px;animation:ifFlow 1.5s linear infinite}
.if25 .if-note{padding:10px;background:#343e49;border-left:3px solid #eac28b}.if25 .if-actions{margin-top:12px;margin-bottom:0}.if25 .if-foot{font-size:11px;color:#c1c5bf;margin-top:10px}
@keyframes ifFlow{to{background-position:45px 0}}@media(max-width:610px){.if25 .if-board{grid-template-columns:1fr 1fr}}@media(prefers-reduced-motion:reduce){.if25 .if-flow.live{animation:none}}
</style><div class="if25">
<div class="if-row"><span>${t('Môi trường','Environment')}</span>${btn('gke','GKE',step>0,platform==='gke')}${btn('slurm','Slurm',step>0,platform==='slurm')}${btn('vm',t('VM tùy chỉnh','Custom VM'),step>0,platform==='vm')}</div>
<div class="if-row"><span>${t('Kết quả mẫu','Sample result')}</span>${btn('ready',t('Đủ','Ready'),step>0,scenario==='ready')}${btn('missing',t('Thiếu','Missing'),step>0,scenario==='missing')}${btn('unknown',t('Chưa rõ','Unknown'),step>0,scenario==='unknown')}</div>
<div class="if-row"><span>${t('Collector phụ','Extra collector')}</span>${btn('optional',optional?t('Có yêu cầu','Requested'):t('Không yêu cầu','Not requested'),step>0,optional)}</div>
<div class="if-board">
<div class="if-card"><span class="if-tag">01 ${t('Ban đầu','Initial audit')}</span><strong><i class="if-led ${step===0?'':scenario==='ready'?'good':scenario==='missing'?'warn':'unknown'}"></i>${audit}</strong><small>${t('Dự án & điều kiện','Project & prerequisites')}</small></div>
<div class="if-card"><span class="if-tag">02 ${t('Duyệt','Review')}</span><strong><i class="if-led ${step>=3?'good':''}"></i>${step>=3?t('Mô phỏng','Simulated'):t('Chờ duyệt','Await approval')}</strong><small>${t('Quyền, phí, tác động','Access, cost, impact')}</small></div>
<div class="if-card"><span class="if-tag">03 ${t('Runtime','Runtime')}</span><strong><i class="if-led ${step>=4?'good':''}"></i>${platform==='gke'?'GKE':platform==='slurm'?'Slurm':'VM'}</strong><small>${step>=4?t('Daemon ví dụ','Example daemon'):t('Chưa triển khai','Not deployed')}</small></div>
<div class="if-card"><span class="if-tag">04 ${t('Xác nhận','Validate')}</span><strong><i class="if-led ${step>=5?'good':''}"></i>${step>=5?t('Nhịp tim ví dụ','Sample heartbeat'):t('Chưa xác nhận','Not verified')}</strong><small>${t('Kiểm tra lại & theo dõi','Recheck & monitor')}</small></div></div>
<div class="if-flow ${step>=4?'live':''}"></div><div class="if-note" role="status"><strong>${heading[step]}</strong><br>${detail[step]}</div>
<div class="if-actions">${btn('audit',t('Kiểm tra chỉ đọc','Read-only audit'),step!==0)}${btn('plan',t('Xem kế hoạch','Review plan'),step!==1||scenario==='unknown')}${btn('approve',t('Duyệt (mô phỏng)','Approve (demo)'),step!==2)}${btn('deploy',t('Triển khai (mô phỏng)','Deploy (demo)'),step!==3)}${btn('validate',t('Kiểm tra lại','Validate'),step!==4)}${btn('reset',t('Làm lại','Reset'))}</div>
<div class="if-foot">${t('Chỉ minh họa. Không đổi quyền, bật dịch vụ hay triển khai thật.','Illustration only. No permissions, services or deployments are changed.')}</div></div>`;
return [t('Chuẩn bị nền cho ML Diagnostics','Prepare ML Diagnostics infrastructure'),t('Kiểm tra, xin duyệt, triển khai đúng nhánh rồi xác nhận nhịp tim.','Audit, seek approval, deploy the matching branch, then verify heartbeats.'),html,/Run the Read-Only Prerequisite Audit First/i,key=>{if(['gke','slurm','vm'].includes(key))s.infraPlatform=key;else if(['ready','missing','unknown'].includes(key))s.infraScenario=key;else if(key==='optional')s.infraOptional=!optional;else if(key==='audit')s.infraStep=1;else if(key==='plan')s.infraStep=2;else if(key==='approve')s.infraStep=3;else if(key==='deploy')s.infraStep=4;else if(key==='validate')s.infraStep=5;else if(key==='reset'){s.infraStep=0;s.infraPlatform='gke';s.infraScenario='missing';s.infraOptional=false;}}];
});

add('graph-flow-gnn',/Choosing the entry point/i,({s,t})=>{
const mode=s.graphMode||'node', step=s.graphStep||0;
const btn=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const title=[t('Chọn câu hỏi','Choose a question'),t('Đồ thị ví dụ','Example graph'),t('Học từ láng giềng','Learn from neighbors'),t('Dự đoán minh họa','Illustrative prediction'),t('Kiểm tra riêng','Evaluate separately')];
const detail=[t('Dự đoán thuộc tính của một nút hoặc một liên kết có thể có.','Predict a node property or a possible link.'),t('Nút là bài viết; đường nối là mối quan hệ. Cần xác định loại nút, liên kết và dữ liệu của chúng.','Nodes are papers; lines are relationships. Define node, link and feature types.'),t('Mô phỏng: thông tin đi qua các liên kết để mô hình học từ ví dụ đã biết.','Simulation: information passes along links so a model can learn from known examples.'),mode==='node'?t('Ví dụ: dự đoán chủ đề của bài C. Đây không phải kết quả thật.','Example: predict the topic of paper C. This is not a real result.'):t('Ví dụ: chấm khả năng có liên kết giữa A và D. Đây không phải kết quả thật.','Example: score a possible link from A to D. This is not a real result.'),t('Đánh giá trên dữ liệu để riêng; loại thông tin rò rỉ và dữ liệu tương lai khỏi đầu vào.','Evaluate on held-out data; keep leaking and future information out of inputs.')];
const html=`<style>
.gn22{padding:18px;border:1px solid #46787b;border-radius:16px;background:linear-gradient(145deg,#1d3040,#14283b);color:#effcff;line-height:1.45}
.gn22 button{font:inherit;color:inherit;background:#29465b;border:1px solid #6d9cac;border-radius:8px;padding:7px 10px;cursor:pointer}
.gn22 button[aria-pressed=true]{background:#4d7385;border-color:#a0e2dc}.gn22 button:disabled{opacity:.4;cursor:not-allowed}
.gn22 .gn-controls,.gn22 .gn-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.gn22 .gn-actions{margin-top:12px}
.gn22 .gn-canvas{background:#172e3d;border:1px solid #42687a;border-radius:12px;margin-top:12px;overflow:hidden}
.gn22 svg{display:block;width:100%;height:auto}.gn22 svg text{font:14px sans-serif;fill:#e7f9f9;text-anchor:middle;dominant-baseline:middle}
.gn22 .gn-edge{stroke:#7199a6;stroke-width:3}.gn22 .gn-n{fill:#31586b;stroke:#95c4c9;stroke-width:2}.gn22 .gn-n.target{fill:#755d8e;stroke:#c4afe9}
.gn22 .gn-guess{fill:none;stroke:#91e4ca;stroke-width:3;stroke-dasharray:7 6}.gn22 .gn-dot{fill:#a7f7e0;animation:gnTravel 2s linear infinite}
.gn22 .gn-note{background:#284453;padding:10px 12px;border-left:3px solid #76d2c6;margin-top:10px}.gn22 .gn-foot{font-size:11px;color:#afc8d0;margin-top:10px}
@keyframes gnTravel{from{transform:translateX(0)}to{transform:translateX(120px)}}
@media(prefers-reduced-motion:reduce){.gn22 .gn-dot{animation:none}}
</style><div class="gn22">
<div class="gn-controls"><span>${t('Cần dự đoán:','Predict:')}</span>${btn('node',t('Nút','Node'),step>0,mode==='node')}${btn('link',t('Liên kết','Link'),step>0,mode==='link')}</div>
<div class="gn-canvas"><svg viewBox="0 0 500 155" role="img" aria-label="${t('Đồ thị minh họa gồm bốn bài viết được kết nối','Illustrative graph of four connected papers')}">
<line class="gn-edge" x1="70" y1="93" x2="190" y2="93"/><line class="gn-edge" x1="190" y1="93" x2="310" y2="93"/><line class="gn-edge" x1="310" y1="93" x2="430" y2="93"/>
${step>=3&&mode==='link'?'<path class="gn-guess" d="M70 72 Q250 15 430 72"/>':''}
${step>=2?'<circle class="gn-dot" cx="70" cy="93" r="5"/><circle class="gn-dot" cx="190" cy="93" r="5"/>':''}
<circle class="gn-n" cx="70" cy="93" r="24"/><circle class="gn-n" cx="190" cy="93" r="24"/><circle class="gn-n ${mode==='node'?'target':''}" cx="310" cy="93" r="24"/><circle class="gn-n" cx="430" cy="93" r="24"/>
<text x="70" y="93">A</text><text x="190" y="93">B</text><text x="310" y="93">C</text><text x="430" y="93">D</text>
${step>=3?`<text x="250" y="16">${mode==='node'?t('Ví dụ: C thuộc khoa học','Example guess: C = science'):t('Ví dụ: A có thể nối D','Example: A may link to D')}</text>`:''}
</svg></div>
<div class="gn-note" role="status"><strong>${title[step]}</strong><br>${detail[step]}</div>
<div class="gn-actions">${btn('build',t('Tạo ví dụ','Build example'),step!==0)}${btn('train',t('Học (mô phỏng)','Train (demo)'),step!==1)}${btn('predict',t('Xem dự đoán','Show prediction'),step!==2)}${btn('evaluate',t('Xem cách kiểm tra','Review evaluation'),step!==3)}${btn('reset',t('Làm lại','Reset'))}</div>
<div class="gn-foot">${t('Chỉ minh họa; không huấn luyện hay dự đoán trên dữ liệu thật.','Illustration only; no real data, training or prediction.')}</div></div>`;
return [t('Từ các mối nối đến dự đoán','From connections to predictions'),t('So sánh dự đoán thuộc tính nút và khả năng có liên kết.','Compare a node property with a possible link.'),html,/Choosing the entry point/i,key=>{if(key==='node'||key==='link')s.graphMode=key;else if(key==='build')s.graphStep=1;else if(key==='train')s.graphStep=2;else if(key==='predict')s.graphStep=3;else if(key==='evaluate')s.graphStep=4;else if(key==='reset'){s.graphStep=0;s.graphMode='node';}}];
});

add('agent-platform-autorater-customization',/2\. Propose criteria/i,({s,t})=>{
const step=s.autorStep||0, version=s.autorVersion||1, feedback=s.autorFeedback||'';
const btn=(key,label)=>`<button type="button" data-act="${key}">${label}</button>`;
const headings=[t('Chọn bằng chứng','Start with evidence'),t('Đề xuất tiêu chí','Propose a criterion'),t('Quyền dữ liệu & chi phí','Data & spend review'),t('Đối chiếu cách chấm','Compare the grade'),t('Xem lại metric','Review the metric'),t('Đã đăng ký minh họa','Illustratively registered')];
const details=[t('Một câu trả lời có vẻ đúng nhưng thiếu bằng chứng.','An answer looks plausible but lacks supporting evidence.'),t('Tiêu chí: câu trả lời phải dựa trên bằng chứng có trong lượt chạy.','Criterion: the answer should be grounded in evidence in the run.'),t('Trước lần chấm thật: đồng ý nơi gửi dữ liệu, dự án tính phí và nơi lưu kết quả.','Before real grading: agree on data destination, billing project and output storage.'),t('Ví dụ giả lập: so sánh kết quả chấm với nhận xét của người dùng.','Simulated example: compare the grade with the user judgment.'),t('Xem tiêu chí, phiên bản, kết quả và câu hỏi còn mở trước khi đăng ký.','Review the criterion, version, results and open questions before registration.'),t('Chỉ là mô phỏng; chưa tạo metric hay gửi dữ liệu.','Simulation only; no metric was created and no data was sent.')];
const html=`<style>
.au21{padding:18px;border:1px solid #605d92;border-radius:16px;background:linear-gradient(145deg,#20243d,#122c38);color:#f1f3ff;font:14px/1.45 inherit}
.au21 button{font:inherit;color:inherit;background:#303e5d;border:1px solid #8394b8;border-radius:8px;padding:7px 10px;cursor:pointer}
.au21 button:hover{background:#4a547b}.au21 .au-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.au21 .au-track{display:flex;align-items:center;gap:5px;margin:0 0 12px}.au21 .au-node{flex:1;text-align:center;padding:6px;border-radius:8px;background:#273a51;color:#9aabc9}
.au21 .au-node.on{background:#655d9b;color:white}.au21 .au-line{width:24px;height:4px;background:#4c7381;border-radius:4px}
.au21 .au-line.live{background:radial-gradient(circle,#a3f3d9 0 3px,transparent 4px),#4c7381;background-size:12px 4px;animation:auFlow 1s linear infinite}
.au21 .au-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.au21 .au-card{background:#243a50;border:1px solid #57738a;border-radius:10px;padding:12px;min-height:92px}
.au21 .au-card strong,.au21 .au-card small{display:block}.au21 small{color:#b8c9df;margin-top:5px}.au21 .au-label{color:#95b8d0;font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.au21 .au-verdict{display:inline-block;padding:4px 10px;border-radius:20px;background:#876c43;color:#fff4d8;margin-top:8px}.au21 .au-verdict.fail{background:#814d5c}
.au21 .au-note{background:#273d56;border-left:3px solid #a398e8;padding:10px;margin-top:10px}.au21 .au-hold{margin-top:10px;padding:8px;border:1px dashed #7890a6;border-radius:8px;color:#cedaeb}
.au21 .au-foot{font-size:11px;color:#aabbd0;margin-top:10px}@keyframes auFlow{to{background-position:12px 0}}
@media(max-width:620px){.au21 .au-grid{grid-template-columns:1fr}.au21 .au-line{width:10px}}
@media(prefers-reduced-motion:reduce){.au21 .au-line.live{animation:none}}
</style><div class="au21">
<div class="au-track"><span class="au-node ${step>=1?'on':''}">${t('1 Bằng chứng','1 Evidence')}</span><span class="au-line ${step>=1?'live':''}"></span><span class="au-node ${step>=2?'on':''}">${t('2 Đồng ý','2 Consent')}</span><span class="au-line ${step>=3?'live':''}"></span><span class="au-node ${step>=3?'on':''}">${t('3 Chấm & so','3 Grade & compare')}</span><span class="au-line ${step>=4?'live':''}"></span><span class="au-node ${step>=4?'on':''}">${t('4 Xem lại','4 Review')}</span></div>
<div class="au-grid"><div class="au-card"><span class="au-label">${t('Lượt chạy ví dụ','Example run')}</span><strong>${t('Câu trả lời thiếu nguồn','Answer missing its source')}</strong><small>${t('Người dùng muốn kiểm tra điều gì đã hỗ trợ câu trả lời.','The user wants to see what supported the answer.')}</small></div>
<div class="au-card"><span class="au-label">${t('Metric minh họa','Illustrative metric')} v${version}</span><strong>${step>=1?t('Có bằng chứng hỗ trợ?','Supported by evidence?'):t('Chưa đề xuất','Not proposed yet')}</strong>
${step>=3?`<span class="au-verdict ${version>1?'fail':''}">${version>1?t('KHG ĐẠT','FAIL'):t('ĐẠT','PASS')}</span><small>${feedback==='agree'?t('Người dùng đồng ý với ví dụ này.','User agrees on this example.'):feedback==='disagree'?t('Người dùng không đồng ý: xem lại rubric.','User disagrees: revisit the rubric.'):t('Kết quả giả lập, không phải đánh giá thật.','A simulated verdict, not a real evaluation.')}</small>`:`<small>${t('Tiêu chí phải dựa trên các lượt chạy và ghi chú.','Criteria should come from runs and notes.')}</small>`}</div></div>
<div class="au-note" role="status"><strong>${headings[step]}</strong><br>${details[step]}</div>
<div class="au-hold">${t('Trường hợp để riêng','Held-out case')}: ${t('giữ ngoài lúc chỉnh; kiểm tra riêng sau đó, không chỉnh trên chính nó.','keep out of tuning; check separately afterward, without tuning on it.')}</div>
<div class="au-actions">
${step===0?btn('propose',t('Đề xuất tiêu chí','Propose criterion')):''}
${step===1?btn('approveCriterion',t('Duyệt tiêu chí (mô phỏng)','Approve criterion (demo)')):''}
${step===2?btn('grade',t('Đồng ý và chấm (mô phỏng)','Agree and grade (demo)')):''}
${step===3&&!feedback?btn('agree',t('Đồng ý với điểm','Agree with grade'))+btn('disagree',t('Không đồng ý','Disagree')):''}
${step===3&&feedback==='disagree'?btn('revise',t('Sửa rubric & chấm lại (mô phỏng)','Revise rubric & regrade (demo)')):''}
${step===3&&feedback==='agree'?btn('review',t('Xem bản tổng kết','Review summary')):''}
${step===4?btn('register',t('Duyệt đăng ký (mô phỏng)','Approve registration (demo)')):''}
${btn('reset',t('Làm lại','Reset'))}</div>
<div class="au-foot">${t('Minh họa giả lập. Chấm thật cần đồng ý về dữ liệu và chi phí; đăng ký thật cần duyệt riêng.','Illustrative simulation. Real grading requires data and spend consent; real registration needs separate approval.')}</div></div>`;
return [t('Dạy thước đo cách chấm','Teach a metric how to grade'),t('Từ lượt chạy đến tiêu chí, rồi so điểm với nhận xét của người dùng.','From a run to a criterion, then compare grades with user judgment.'),html,/2\. Propose criteria/i,key=>{if(key==='propose')s.autorStep=1;else if(key==='approveCriterion')s.autorStep=2;else if(key==='grade')s.autorStep=3;else if(key==='agree'||key==='disagree')s.autorFeedback=key;else if(key==='revise'){s.autorVersion=2;s.autorFeedback='';}else if(key==='review')s.autorStep=4;else if(key==='register')s.autorStep=5;else if(key==='reset'){s.autorStep=0;s.autorVersion=1;s.autorFeedback='';}}];
});

add('agent-platform-architecture',/3-Phase Architect Workflow/i,({s,t})=>{
const mode=s.archMode||'private', step=s.archStep||0;
const b=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const names=[t('Chọn phạm vi','Choose scope'),t('Đã xác định phạm vi','Scope selected'),t('Bản thiết kế minh họa','Illustrative design'),t('Danh sách kiểm tra','Verification checklist')];
const notes=[t('Chọn luồng đi ra, rồi xác định phạm vi.','Choose an egress mode, then scope the design.'),t('Xác định dự án, vùng, đích đến và chính sách trước khi vẽ.','Identify project, region, destinations and policy before drawing.'),t('Bản thiết kế nối nơi chạy agent với tuyến đi ra và công cụ.','The design connects agent runtime, egress path and tools.'),t('Sau triển khai thật, xác minh tuyến, quyền và nhật ký kiểm toán.','After a real deployment, verify routing, access and audit logs.')];
const html=`<style>
.ar20{border:1px solid #5b6687;border-radius:16px;padding:18px;background:linear-gradient(140deg,#28283e,#142c3b);color:#f1f5ff;font-size:14px;line-height:1.45}
.ar20 button{font:inherit;color:inherit;background:#36415b;border:1px solid #8190ac;border-radius:8px;padding:7px 10px;cursor:pointer}
.ar20 button[aria-pressed=true]{background:#695d99;border-color:#cbbcff}.ar20 button:disabled{opacity:.34;cursor:not-allowed}
.ar20 .ar-mode,.ar20 .ar-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.ar20 .ar-mode{margin:12px 0}.ar20 .ar-map{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch;gap:8px}
.ar20 .ar-card{background:#23374b;border:1px solid #687e99;border-radius:12px;padding:12px;min-height:120px}
.ar20 .ar-card.route{background:#39415d;border-color:#9788bb}.ar20 .ar-card strong,.ar20 .ar-card small{display:block}
.ar20 .ar-card small{color:#c6d6e6;margin-top:5px}.ar20 .ar-tag{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#b8c9f7}
.ar20 .ar-arrow{align-self:center;color:#a6bed9;font-size:20px}.ar20 .ar-arrow.live{color:#8ff0cb;animation:arPulse 1.2s ease-in-out infinite}
.ar20 .ar-steps{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.ar20 .ar-steps span{border-radius:20px;padding:5px 9px;background:#27364b;color:#aabcd1}
.ar20 .ar-steps .on{background:#5a5188;color:#fff}.ar20 .ar-live{background:#25394e;border-left:3px solid #a39bed;padding:10px;margin:12px 0}
.ar20 .ar-check{background:#20473f;border:1px solid #6ba795;border-radius:9px;padding:10px;margin-bottom:12px}
.ar20 .ar-foot{font-size:11px;color:#bbcbdb;margin:12px 0 0}@keyframes arPulse{50%{opacity:.35;transform:translateX(5px)}}
@media(max-width:620px){.ar20 .ar-map{grid-template-columns:1fr}.ar20 .ar-arrow{transform:rotate(90deg);text-align:center}.ar20 .ar-arrow.live{animation:none}}
@media(prefers-reduced-motion:reduce){.ar20 .ar-arrow.live{animation:none}}
</style><div class="ar20">
<div class="ar-steps"><span class="${step>=1?'on':''}">01 ${t('Phạm vi','Scope')}</span>
<span class="${step>=2?'on':''}">02 ${t('Thiết kế','Design')}</span><span class="${step>=3?'on':''}">03 ${t('Kiểm tra','Verify')}</span></div>
<div class="ar-mode"><span>${t('Lưu lượng đi ra:','Outgoing traffic:')}</span>
${b('private',t('Dải riêng','Private ranges'),step>0,mode==='private')}
${b('all',t('Tất cả','All traffic'),step>0,mode==='all')}</div>
<div class="ar-map"><div class="ar-card"><span class="ar-tag">${t('Nơi chạy','Runtime')}</span>
<strong>${t('Agent trong dự án','Agent in a project')}</strong>
<small>${t('Vùng và danh tính cần được xác định.','Region and identity need to be identified.')}</small></div>
<span class="ar-arrow ${step>=2?'live':''}" aria-hidden="true">&rarr;</span>
<div class="ar-card route"><span class="ar-tag">${t('Tuyến đi ra','Egress')}</span><strong>${mode==='private'?t('Dải riêng','Private ranges'):t('Tất cả lưu lượng','All traffic')}</strong>
<small>${mode==='private'?t('Tuyến ví dụ áp dụng cho đích thuộc dải riêng.','The example path applies to private-range destinations.'):t('Tuyến ví dụ áp dụng cho mọi kết nối đi ra.','The example path applies to all outbound traffic.')}</small></div>
<span class="ar-arrow ${step>=2?'live':''}" aria-hidden="true">&rarr;</span>
<div class="ar-card"><span class="ar-tag">${t('Đích đến','Destinations')}</span>
<strong>${t('Dịch vụ và công cụ','Services and tools')}</strong><small>${t('Xác định đích và chính sách phù hợp.','Identify destinations and appropriate policy.')}</small></div></div>
<div class="ar-live" role="status"><strong>${names[step]}</strong><br>${notes[step]}</div>
<div class="ar-check" ${step===3?'':'hidden'}>${t('Kiểm tra minh họa: tuyến quyền nhật ký','Example checks: routing access logs')}</div>
<div class="ar-actions">${b('scope',t('Xác định phạm vi','Scope'),step!==0)}
${b('design',t('Lập bản thiết kế','Draft design'),step!==1)}${b('verify',t('Xem kiểm tra','Review checks'),step!==2)}${b('reset',t('Làm lại','Reset'))}</div>
<p class="ar-foot">${t('Chỉ minh họa, không tạo tài nguyên hay thay đổi mạng. Thay đổi thật cần được xem lại và chấp thuận.','Illustration only; no resources or networks are changed. Real changes require review and approval.')}</p></div>`;
return [t('Thiết kế đường đi của agent','Design the agent path'),t('Từ phạm vi, đến sơ đồ, rồi kiểm tra sau triển khai.','From scope to design, then post-deployment checks.'),html,/3-Phase Architect Workflow/i,key=>{
if(key==='private'||key==='all')s.archMode=key;else if(key==='scope')s.archStep=1;else if(key==='design')s.archStep=2;else if(key==='verify')s.archStep=3;else if(key==='reset'){s.archMode='private';s.archStep=0}}];
});

add('iam-helper-for-privileged-access-management',/Privileged Access Manager/i,({s,t})=>{
const dur=s.pamDur||'1', approval=s.pamApproval!==false, phase=s.pamPhase||0;
const b=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const stages=[t('Chưa gửi','Not sent'),t('Bản xem lại','Review'),t('Đang chờ duyệt','Awaiting approval'),t('Đang có quyền','Access active'),t('Bị từ chối','Denied'),t('Hết hạn','Expired')];
const notes=[t('Chọn thời lượng và quy tắc duyệt cho ví dụ.','Choose a duration and approval rule for the example.'),t('Xem phạm vi và thời lượng trước khi gửi yêu cầu mô phỏng.','Review scope and duration before the simulated request.'),t('Với quy tắc này, người duyệt phải quyết định trước khi quyền được kích hoạt.','With this rule, an approver decides before access is activated.'),t('Quyền chỉ có hiệu lực trong khoảng thời gian đã chọn.','Access lasts only for the selected duration.'),t('Yêu cầu bị từ chối; không có quyền tạm thời.','The request was denied; no temporary access was granted.'),t('Thời gian đã hết và quyền tạm thời được gỡ.','Time is up and temporary access is removed.')];
const html=`<style>
.pam17{background:linear-gradient(140deg,#25253c,#142939);border:1px solid #526278;border-radius:16px;padding:18px;color:#eff7ff;font-size:14px;line-height:1.45}
.pam17 button{font:inherit;color:inherit;background:#343c56;border:1px solid #7784a0;border-radius:8px;padding:7px 10px;cursor:pointer}
.pam17 button[aria-pressed=true]{background:#5b548b;border-color:#b9adff}.pam17 button:disabled{opacity:.36;cursor:not-allowed}
.pam17 .pam-rule{background:#303851;border:1px solid #797ca0;border-radius:12px;padding:13px}
.pam17 .pam-tag{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#c7bcff}
.pam17 .pam-rule strong,.pam17 .pam-person strong,.pam17 .pam-result strong{display:block}
.pam17 .pam-rule small,.pam17 .pam-result small{display:block;color:#c5d2e3;margin-top:4px}
.pam17 .pam-grid{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin:14px 0}
.pam17 .pam-person,.pam17 .pam-result{border:1px solid #6a7d96;border-radius:12px;padding:13px;min-height:85px;background:#202e42}
.pam17 .pam-result.active{background:#204941;border-color:#6ab8a2}.pam17 .pam-result.wait{background:#4c3d36;border-color:#d5a878}
.pam17 .pam-path{width:50px;height:2px;background:#7b8daa;position:relative}
'.pam17 .pam-path:after{content:"';position:absolute;right:-2px;top:-14px;font-size:24px}
.pam17 .pam-path.go:before{content:"";position:absolute;left:0;top:-4px;width:10px;height:10px;border-radius:50%;background:#b8f8e4;animation:pamtravel 1.2s ease-in-out infinite}
.pam17 .pam-config,.pam17 .pam-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.pam17 .pam-config{margin-top:12px}
.pam17 .pam-label{color:#c5d2e3;margin-right:3px}.pam17 .pam-live{margin:12px 0;padding:9px 10px;border-left:3px solid #9badf7;background:#25354e}
.pam17 .pam-meter{height:7px;background:#253a42;border-radius:10px;overflow:hidden;margin-top:9px}
.pam17 .pam-meter span{display:block;height:100%;width:70%;background:#83e1bc;animation:pampulse 2s ease-in-out infinite}
.pam17 .pam-foot{color:#b9c9da;font-size:11px;margin:12px 0 0}
@keyframes pamtravel{to{left:40px}}@keyframes pampulse{50%{opacity:.5}}
@media(max-width:620px){.pam17 .pam-grid{grid-template-columns:1fr}.pam17 .pam-path{height:26px;width:2px;margin:auto}.pam17 .pam-path:after{right:-8px;top:8px;transform:rotate(90deg)}.pam17 .pam-path.go:before{animation:none}}
@media(prefers-reduced-motion:reduce){.pam17 .pam-path:before,.pam17 .pam-meter span{animation:none}}
.pam17 .pam-path{height:12px;background:linear-gradient(#7b8daa,#7b8daa) center/100% 2px no-repeat}.pam17 .pam-arrow{position:absolute;right:-4px;top:-10px;color:#bad0ec;font-size:20px}.pam17 .pam-path.go{background:radial-gradient(circle,#b8f8e4 0 4px,transparent 5px) 0 center/10px 10px no-repeat,linear-gradient(#7b8daa,#7b8daa) center/100% 2px no-repeat;animation:pamflow 1.2s ease-in-out infinite}@keyframes pamflow{to{background-position:40px center,center}}@media(max-width:620px){.pam17 .pam-arrow{transform:rotate(90deg)}.pam17 .pam-path.go{animation:none}}@media(prefers-reduced-motion:reduce){.pam17 .pam-path.go{animation:none}}</style>
<div class="pam17">
<div class="pam-rule"><span class="pam-tag">${t('Quy tắc cấp quyền','Entitlement')}</span>
<strong>${t('Quyền giới hạn cho một dự án','A limited role for one project')}</strong>
<small>${t('Quy tắc xác định ai được yêu cầu, phạm vi quyền và thời gian tối đa.','The rule defines who may request, the access scope and maximum duration.')}</small></div>
<div class="pam-config"><span class="pam-label">${t('Thời lượng ví dụ:','Example duration:')}</span>
${b('1h','1h',phase!==0,dur==='1')}${b('4h','4h',phase!==0,dur==='4')}
<span class="pam-label">${t('Duyệt:','Approval:')}</span>
${b('required',t('Cần','Required'),phase!==0,approval)}${b('optional',t('Không cần','Not required'),phase!==0,!approval)}</div>
<div class="pam-grid"><div class="pam-person"><span class="pam-tag">${t('Người yêu cầu','Requester')}</span>
<strong>${t('Yêu cầu quyền tạm thời','Request temporary access')}</strong>
<small>${dur}h ${approval?t('cần người duyệt','approval required'):t('không cần duyệt','no approval required')}</small></div>
<div class="pam-path ${phase===2||phase===3?'go':''}" aria-hidden="true"><span class="pam-arrow">&rarr;</span></div>
<div class="pam-result ${phase===3?'active':phase===2?'wait':''}"><span class="pam-tag">${t('Trạng thái','Status')}</span>
<strong>${stages[phase]}</strong><small>${phase===3?t('Chỉ trong phạm vi quy tắc','Only within the rule scope'):phase===5?t('Quyền không còn hiệu lực','Access no longer active'):t('Ví dụ minh họa','Illustrative example')}</small>
${phase===3?'<div class="pam-meter" aria-hidden="true"><span></span></div>':''}</div></div>
<div class="pam-live" role="status">${notes[phase]}</div>
<div class="pam-actions">${b('review',t('Xem lại','Review'),phase!==0)}${b('request',t('Gửi mô phỏng','Simulate request'),phase!==1)}
${b('approve',t('Giả sử duyệt','Simulate approval'),phase!==2)}${b('deny',t('Giả sử từ chối','Simulate denial'),phase!==2)}
${b('expire',t('Cho hết hạn','Expire'),phase!==3)}${b('reset',t('Làm lại','Reset'))}</div>
<p class="pam-foot">${t('Chỉ minh họa: không tạo yêu cầu hay thay đổi quyền thật. Thiết lập và quyết định thật cần được kiểm tra, chấp thuận.','Illustration only: no request or permission is changed. Real setup and decisions require review and approval.')}</p></div>`;
return [t('Quyền đặc quyền có thời hạn','Time-bound privileged access'),t('Từ quy tắc đến yêu cầu, duyệt và tự hết hạn.','From a rule to request, approval and expiry.'),html,/Privileged Access Manager/i,key=>{
if(key==='1h'||key==='4h')s.pamDur=key[0];else if(key==='required'||key==='optional')s.pamApproval=key==='required';else if(key==='review')s.pamPhase=1;else if(key==='request')s.pamPhase=approval?2:3;
else if(key==='approve')s.pamPhase=3;else if(key==='deny')s.pamPhase=4;else if(key==='expire')s.pamPhase=5;else if(key==='reset'){s.pamDur='1';s.pamApproval=true;s.pamPhase=0}}];
});

add('agent-platform-agent-registry',/Google Cloud Agent Registry/i,({s,t})=>{
const kind=s.rgKind||'agent', phase=s.rgPhase||0, group=!!s.rgGroup;
const labels={agent:t('Agent','Agent'),mcp:t('Máy chủ MCP','MCP server'),endpoint:t('Điểm kết nối','Endpoint')};
const details={agent:t('Một trợ lý có thể được tìm thấy theo tên hoặc khả năng.','An assistant discoverable by name or capability.'),mcp:t('Nơi cung cấp công cụ cho agent.','A server that supplies tools to agents.'),endpoint:t('Địa chỉ kết nối tới một dịch vụ.','A connection address for a service.')};
const spec={agent:t('Thẻ agent hoặc cấu hình','Agent card or configuration'),mcp:t('Đặc tả công cụ MCP','MCP tool specification'),endpoint:t('Địa chỉ và giao thức','Address and protocol')};
const b=(key,label,disabled=false,selected=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${selected}">${label}</button>`;
const note=phase===0?t('Chọn loại tài nguyên, rồi duyệt danh mục ví dụ.','Choose a resource type, then browse the example catalog.'):phase===1?t('Duyệt và xem chi tiết là thao tác chỉ đọc. Đăng ký mới là thay đổi.','Browsing and describing are read-only. New registration is a change.'):phase===2?t('Xem lại dự án, vùng, loại và cấu hình. Thao tác thật cần được chấp thuận.','Review the project, location, type and configuration. A real change needs approval.'):t('Ví dụ: Service có thể ghi tạo ra mục danh mục chỉ đọc tương ứng.','Example: a writable Service produces the corresponding read-only catalog entry.');
const html=`<style>
.rg15{background:linear-gradient(135deg,#25233c,#172f40);border:1px solid #53516f;border-radius:16px;padding:18px;color:#edf1ff;font-size:14px;line-height:1.45}.rg15 button{font:inherit;color:#f1efff;background:#363653;border:1px solid #737090;border-radius:8px;padding:7px 10px;cursor:pointer}.rg15 button[aria-pressed=true]{background:#5b508b;border-color:#b9a3f0}.rg15 button:disabled{opacity:.36;cursor:not-allowed}.rg15 .rg-tabs,.rg15 .rg-actions{display:flex;flex-wrap:wrap;gap:7px}.rg15 .rg-shelf{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:12px;margin:15px 0}.rg15 .rg-card{background:#303253;border:1px solid #777497;border-radius:12px;padding:14px;min-height:120px}.rg15 .rg-card strong,.rg15 .rg-card small{display:block}.rg15 .rg-card small{color:#d1d4e5;margin-top:7px}.rg15 .rg-badge{display:inline-block;background:#52497d;color:#eee7ff;border-radius:6px;padding:3px 7px;font-size:11px;margin-bottom:8px}.rg15 .rg-arrow{align-self:center;color:#bcb0f5;font-size:26px}.rg15 .rg-entry{background:#244859;border-color:#6fa9b6}.rg15 .rg-entry.new{animation:rgarrive .5s ease-out}.rg15 .rg-live{padding:10px 12px;background:#273f50;border-left:3px solid #9b8ee5;margin-bottom:10px}.rg15 .rg-review{padding:10px;border:1px solid #d8b77c;background:#4c3e36;border-radius:8px;margin-bottom:10px;color:#ffedce}.rg15 .rg-review strong,.rg15 .rg-review small{display:block}.rg15 .rg-review small{margin-top:4px}.rg15 .rg-group strong{margin-right:6px}.rg15 .rg-group{margin:10px 0;padding:10px;border:1px dashed #a99bdd;border-radius:8px;color:#e5dbff}.rg15 .rg-foot{font-size:11px;color:#c5cedb;margin-top:12px}@keyframes rgarrive{from{opacity:.3;transform:translateX(-12px)}to{opacity:1;transform:translateX(0)}}@media(max-width:620px){.rg15 .rg-shelf{grid-template-columns:1fr}.rg15 .rg-arrow{transform:rotate(90deg);text-align:center}.rg15 .rg-card{min-height:auto}}@media(prefers-reduced-motion:reduce){.rg15 .rg-entry.new{animation:none}}
</style><div class="rg15"><div class="rg-tabs">${b('agent',labels.agent,false,kind==='agent')}${b('mcp',labels.mcp,false,kind==='mcp')}${b('endpoint',labels.endpoint,false,kind==='endpoint')}</div><div class="rg-shelf"><div class="rg-card"><span class="rg-badge">${t('Có thể ghi','Writable')}</span><strong>Service</strong><small>${t('Dự án + vùng thông tin đăng ký','Project + location registration details')}</small><small>${spec[kind]}</small></div><div class="rg-arrow" aria-hidden="true">→</div><div class="rg-card rg-entry ${phase===3?'new':''}"><span class="rg-badge">${t('Danh mục chỉ đọc','Read-only catalog')}</span><strong>${phase===0?t('Chưa duyệt','Not browsed'):labels[kind]}</strong><small>${phase===0?t('Chọn Duyệt để xem ví dụ','Choose Browse to see an example'):details[kind]}</small><small>${phase===3?t('Mục mới đã được mô phỏng','New entry simulated'):phase===1||phase===2?t('Mục ví dụ có sẵn','Sample existing entry'):''}</small></div></div><div class="rg-live" role="status">${note}</div>${phase===2?`<div class="rg-review"><strong>${t('Bản xem lại','Review')}: ${labels[kind]}</strong><small>${t('Kiểm tra loại, vùng và thông tin nguồn trước khi đăng ký thật.','Check the type, location and source details before real registration.')}</small></div>`:''}${group?`<div class="rg-group"><strong>AI application</strong> ${t('Có thể nhóm agent, máy chủ MCP và endpoint để quản lý cùng nhau.','Can group agents, MCP servers and endpoints for management.')}</div>`:''}<div class="rg-actions">${b('browse',t('Duyệt danh mục','Browse catalog'),phase!==0)}${b('review',t('Xem lại đăng ký','Review registration'),phase!==1)}${b('approve',t('Giả sử đã duyệt','Simulate approval'),phase!==2)}${b('group',t('Xem nhóm ứng dụng','Show application group'),false,group)}${b('reset',t('Làm lại','Reset'))}</div><p class="rg-foot">${t('Chỉ minh họa: không tạo tài nguyên hay thay đổi quyền. Quyền IAM và triển khai là các bước riêng.','Illustration only: no resources or permissions are changed. IAM and deployment are separate steps.')}</p></div>`;
return [t('Danh mục cho agent và công cụ','A catalog for agents and tools'),t('Tìm hiểu cách một Service tạo mục có thể tìm thấy.','See how a Service produces a discoverable entry.'),html,/Google Cloud Agent Registry/i,key=>{if(['agent','mcp','endpoint'].includes(key)){s.rgKind=key;s.rgPhase=0;s.rgGroup=false}else if(key==='browse')s.rgPhase=1;else if(key==='review')s.rgPhase=2;else if(key==='approve')s.rgPhase=3;else if(key==='group')s.rgGroup=!group;else if(key==='reset'){s.rgKind='agent';s.rgPhase=0;s.rgGroup=false}}];
});

add('mldiagnostics-profile-capture',/Capture Live Google Cloud ML Diagnostics Profiles/i,({s,t})=>{
const sweep=s.pcSweep||'off', session=s.pcSession||'none', checked=!!s.pcChecked, pending=s.pcPending||'';
const b=(key,label,disabled=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''}>${label}</button>`;
const review={on:t('Chụp theo yêu cầu 2 máy thời lượng ví dụ','On-demand capture 2 hosts example duration'),start:t('Bắt đầu quét liên tục 2 máy','Start continuous sweep 2 hosts'),snap:t('Chụp nhanh từ lượt quét 2 máy','Snapshot from sweep 2 hosts'),stop:t('Dừng toàn bộ lượt quét','Stop the entire sweep')};
const sweepLabel=sweep==='off'?t('Chưa quét','Not sweeping'):sweep==='starting'?t('Đang khởi động','Starting'):t('Đang quét sẵn sàng','Sweeping ready');
const sessionLabel=session==='none'?t('Chưa có ảnh chụp','No capture yet'):session==='capturing'?t('Đang thu thập','Collecting'):t('Hồ sơ đã sẵn sàng','Profile ready');
const note=pending?t('Xem lại hành động, máy đích và tác động. Ví dụ chỉ mô phỏng; thao tác thật cần chấp thuận rõ ràng.','Review the action, targets and impact. This example only simulates; a real action needs explicit approval.'):session==='capturing'?t('Lệnh trả về khi vẫn đang thu thập. Chờ kết quả trước khi mở hồ sơ.','The request returns while collection continues. Wait for the result before opening the profile.'):sweep==='starting'?t('Lượt quét đang khởi động: chờ và kiểm tra lại trước khi chụp nhanh.','The sweep is starting: wait and recheck before taking a snapshot.'):sweep==='ready'?t('Lượt quét tiếp tục sau ảnh chụp; chỉ dừng khi có yêu cầu riêng.','The sweep continues after a snapshot; stop it only on a separate request.'):checked?t('Kiểm tra chỉ đọc xong trong ví dụ. Chọn một hành động để xem lại.','Read-only checks passed in this example. Choose an action to review.'):t('Trước hết kiểm tra run đang hoạt động, XProf, đích và nơi lưu.','First check the active run, XProf, targets and storage.');
const html=`<style>
.pc14{background:linear-gradient(130deg,#152238,#1b2635);border:1px solid #3d5265;border-radius:16px;padding:18px;color:#e7f2f8;font-size:14px;line-height:1.45}.pc14 button{font:inherit;color:#eaf6ff;background:#273c50;border:1px solid #59758c;border-radius:8px;padding:7px 10px;cursor:pointer}.pc14 button:disabled{opacity:.35;cursor:not-allowed}.pc14 .pc-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}.pc14 .pc-stage{display:grid;grid-template-columns:1fr auto 1.1fr;gap:14px;align-items:center;margin:14px 0}.pc14 .pc-machine,.pc14 .pc-camera{border:1px solid #53758a;border-radius:13px;background:#19354a;padding:14px;min-height:134px}.pc14 strong,.pc14 small{display:block}.pc14 small{color:#c3d6e1;margin-top:7px}.pc14 .pc-dots{display:flex;gap:7px;margin-top:13px}.pc14 .pc-dots i{width:11px;height:11px;border-radius:50%;background:#75d6c4;animation:pcpulse 1.6s infinite alternate}.pc14 .pc-dots i:nth-child(2){animation-delay:.35s}.pc14 .pc-dots i:nth-child(3){animation-delay:.7s}.pc14 .pc-arrow{color:#91cfdb;font-size:26px}.pc14 .pc-lens{width:46px;height:46px;border:7px solid #619aab;border-radius:50%;background:#122d41;box-shadow:inset 0 0 0 5px #245670;margin:10px auto}.pc14 .pc-lens.busy{animation:pcpulse .7s infinite alternate}.pc14 .pc-live{padding:10px 12px;border-left:3px solid #72d3bd;background:#223e4d}.pc14 .pc-review{margin-top:10px;padding:10px;border:1px solid #e0b76b;border-radius:8px;background:#4a3d2c;color:#ffedca}.pc14 .pc-foot{font-size:11px;color:#bacbd4;margin-top:12px}@keyframes pcpulse{from{opacity:.4;transform:scale(.9)}to{opacity:1;transform:scale(1)}}@media(max-width:620px){.pc14 .pc-stage{grid-template-columns:1fr}.pc14 .pc-arrow{transform:rotate(90deg);text-align:center}.pc14 .pc-machine,.pc14 .pc-camera{min-height:auto}}@media(prefers-reduced-motion:reduce){.pc14 .pc-dots i,.pc14 .pc-lens{animation:none}}
</style><div class="pc14"><div class="pc-stage"><div class="pc-machine"><strong>${t('Run đang hoạt động','Active run')}</strong><small>${t('Ví dụ: 2 máy đích XProf nơi lưu','Example: 2 target hosts XProf storage')}</small><div class="pc-dots" aria-hidden="true"><i></i><i></i><i></i></div><small>${checked?t('Đã kiểm tra chỉ đọc','Read-only checks passed'):t('Chưa kiểm tra','Not checked')}</small></div><div class="pc-arrow" aria-hidden="true">→</div><div class="pc-camera"><strong>${t('Ống kính hồ sơ','Profile lens')}</strong><div class="pc-lens ${session==='capturing'?'busy':''}" aria-hidden="true"></div><small>${sweepLabel} ${sessionLabel}</small></div></div>
<div class="pc-live" role="status">${note}</div>${pending?`<div class="pc-review"><strong>${t('Xem lại','Review')}: ${review[pending]}</strong><small>${t('Xác nhận mục tiêu, cài đặt và tác động trước khi thực hiện thật.','Confirm targets, settings and impact before any real action.')}</small></div>`:''}
<div class="pc-actions">${b('check',t('Kiểm tra chỉ đọc','Read-only preflight'),checked)}${b('on',t('Chụp theo yêu cầu','On-demand'),!checked||sweep!=='off'||session==='capturing'||!!pending)}${b('start',t('Bắt đầu quét','Start sweep'),!checked||sweep!=='off'||session==='capturing'||!!pending)}${b('snap',t('Chụp nhanh','Snapshot'),!checked||sweep!=='ready'||session==='capturing'||!!pending)}${b('stop',t('Dừng quét','Stop sweep'),!checked||sweep==='off'||!!pending)}${b('approve',t('Giả sử đã duyệt','Simulate approval'),!pending)}${b('ready',t('Kiểm tra lại: xong','Recheck: ready'),sweep!=='starting'&&session!=='capturing')}${b('reset',t('Làm lại','Reset'))}</div><p class="pc-foot">${t('Chỉ minh họa: không thu thập dữ liệu hay thay đổi tài nguyên. Lượt quét liên tục là Preview; run và đích cần hợp lệ.','Illustration only: no data is captured or resources changed. Continuous profiling is Preview; the run and targets must be valid.')}</p></div>`;
return [t('Chụp hồ sơ khi máy đang chạy','Capture a live profile'),t('Kiểm tra, xem lại rồi mô phỏng chụp hoặc quét liên tục.','Check, review and simulate a capture or continuous sweep.'),html,/Capture Live Google Cloud ML Diagnostics Profiles/i,key=>{if(key==='check')s.pcChecked=true;else if(['on','start','snap','stop'].includes(key))s.pcPending=key;else if(key==='approve'){if(pending==='on'||pending==='snap')s.pcSession='capturing';else if(pending==='start'){s.pcSweep='starting';s.pcSession='none'}else if(pending==='stop')s.pcSweep='off';s.pcPending=''}else if(key==='ready'){if(sweep==='starting')s.pcSweep='ready';else if(session==='capturing')s.pcSession='ready'}else if(key==='reset'){s.pcChecked=false;s.pcSweep='off';s.pcSession='none';s.pcPending=''}}];
});

add('assured-workloads-basics',/Google Cloud Assured Workloads Basics/i,({s,t})=>{
const mode=s.awMode||'regional',phase=s.awPhase||0;
const b=(key,label,disabled=false,pressed=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${pressed}">${label}</button>`;
const notes=[t('Chọn loại kiểm soát; xác minh vị trí, tổ chức và tài khoản thanh toán.','Choose controls; verify location, organization and billing account.'),t('Kiểm tra tham số và cảnh báo. Tạo thật chỉ sau khi người dùng đồng ý.','Validate parameters and warnings. Real creation requires explicit approval.'),t('Ví dụ: đang thiết lập thư mục. Chờ quá trình hoàn tất.','Example: the folder is provisioning. Wait for setup to finish.'),t('Ví dụ: thư mục đã sẵn sàng. Kiểm tra các dịch vụ phù hợp trước khi cho phép.','Example: folder ready. Check compliant services before allowing them.'),t('Ví dụ: áp dụng danh sách dịch vụ phù hợp sau xác nhận; không bỏ qua chính sách.','Example: apply the compliant-service restriction after confirmation; do not bypass policy.')];
const html=`<style>
.aw13{background:linear-gradient(140deg,#152c36,#1a2337);border:1px solid #3f6473;border-radius:16px;padding:18px;color:#eef8f7;font-size:14px;line-height:1.45}.aw13 button{font:inherit;color:#e8f9f5;background:#25434d;border:1px solid #5c8791;border-radius:8px;padding:7px 10px;cursor:pointer}.aw13 button[aria-pressed="true"]{background:#14665e;border-color:#65d8b5}.aw13 button:disabled{opacity:.4;cursor:not-allowed}.aw13-tabs,.aw13-actions{display:flex;flex-wrap:wrap;gap:7px}.aw13-stage{display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:12px;align-items:center;margin:16px 0}.aw13-input,.aw13-services{border:1px solid #4b6f7c;border-radius:12px;padding:12px;background:#1d3845;min-height:140px}.aw13 small,.aw13 strong{display:block}.aw13 small{color:#bbd5d8;margin-top:6px}.aw13-folder{border:2px solid #65c9ad;border-radius:12px;padding:16px;background:#173e3d;min-height:150px;position:relative}.aw13-folder:before{content:' ';display:block;width:45%;height:9px;border:2px solid #65c9ad;border-bottom:0;border-radius:7px 7px 0 0;position:absolute;top:-11px;left:12px;background:#173e3d}.aw13-badge{display:inline-block;color:#bdf5df;font-weight:bold;margin-bottom:8px}.aw13-track{height:6px;border-radius:5px;background:#345c60;margin-top:14px;overflow:hidden}.aw13-track i{display:block;height:100%;background:#79e0b7;transition:width .4s}.aw13-live{background:#243f4a;border-left:3px solid #6bd4b0;padding:9px 11px;margin-bottom:12px}.aw13-foot{font-size:11px;color:#b7d1d5;margin:12px 0 0}@media(max-width:620px){.aw13-stage{grid-template-columns:1fr}.aw13-input,.aw13-services,.aw13-folder{min-height:auto}}@media(prefers-reduced-motion:reduce){.aw13-track i{transition:none}}
</style><div class="aw13"><div class="aw13-tabs">${b('regional',t('Ranh giới vùng','Regional boundary'),false,mode==='regional')}${b('partner',t('Kiểm soát đối tác','Partner controls'),false,mode==='partner')}</div><div class="aw13-stage"><div class="aw13-input"><strong>${t('Đầu vào','Inputs')}</strong><small>${t('Tổ chức · thanh toán · vị trí hợp lệ','Organization · billing · valid location')}</small><small>${mode==='partner'?t('Cần đối tác và vùng được hỗ trợ','Partner and supported region required'):t('Chọn đúng chế độ & vùng','Choose matching regime & region')}</small></div><div class="aw13-folder"><span class="aw13-badge">◈ ${t('Thư mục Assured Workloads','Assured Workloads folder')}</span><strong>${phase===0?t('Chưa kiểm tra','Not checked'):phase===1?t('Chờ duyệt','Awaiting approval'):phase===2?t('Đang thiết lập','Provisioning'):t('Sẵn sàng trong ví dụ','Ready in this example')}</strong><small>${mode==='partner'?t('Kiểm soát do đối tác quản lý','Partner-managed controls'):t('Ranh giới dữ liệu theo vùng','Regional data boundary')}</small><div class="aw13-track"><i style="width:${phase*25}%"></i></div></div><div class="aw13-services"><strong>${t('Dịch vụ','Services')}</strong><small>${phase<3?t('Chờ thiết lập hoàn tất','Wait until setup finishes'):phase===3?t('Kiểm tra danh sách phù hợp','Review compliant-service list'):t('Danh sách được mô phỏng','Allowlist simulated')}</small></div></div>
<div class="aw13-live" role="status">${notes[phase]}</div><div class="aw13-actions">${b('check',t('Kiểm tra','Validate'))}${b('approve',t('Giả sử đã duyệt','Simulate approval'),phase<1)}${b('ready',t('Thiết lập xong','Setup finished'),phase<2)}${b('allow',t('Thử danh sách','Simulate allowlist'),phase<3)}${b('reset',t('Làm lại','Reset'))}</div><p class="aw13-foot">${t('Chỉ minh họa: không tạo hay thay đổi tài nguyên. Kiểm tra, cập nhật hoặc xóa workload là các thao tác riêng.','Illustration only: no resources are created or changed. Inspecting, updating or deleting workloads are separate operations.')}</p></div>`;
return [t('Thiết lập một vùng làm việc có kiểm soát','Set up a controlled workspace'),t('Từ yêu cầu đến thư mục và dịch vụ: thử các bước an toàn.','From requirements to folder and services: try the safe steps.'),html,/Google Cloud Assured Workloads Basics/i,key=>{if(key==='regional'||key==='partner'){s.awMode=key;s.awPhase=0}else if(key==='check'){s.awPhase=1}else if(key==='approve'){s.awPhase=2}else if(key==='ready'){s.awPhase=3}else if(key==='allow'){s.awPhase=4}else if(key==='reset'){s.awMode='regional';s.awPhase=0}}];
});

add('google-cloud-scc-remediation',/Google Cloud Security Command Center Remediation/i,({s,t})=>{
const mode=s.sccMode||'config',intent=s.sccIntent||'',managed=!!s.sccManaged,phase=s.sccPhase||0;
const b=(key,label,disabled=false,pressed=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''} aria-pressed="${pressed}">${label}</button>`;
const decision=mode==='runtime'?t('Điều tra thủ công','Investigate manually'):intent==='yes'?t('Ghi lại chủ ý','Document intent'):intent==='no'?t('Chọn playbook theo loại','Match category to playbook'):t('Có chủ ý không?','Was it intentional?');
const outcome=mode==='runtime'?t('Không tự động sửa','No automated fix'):intent==='yes'?t('Không đề xuất sửa; việc tắt cảnh báo cần đồng ý','No fix proposed; muting needs approval'):intent==='no'?(phase===0?t('Sẵn sàng lập kế hoạch','Ready to plan'):phase===1?t('DỪNG · chờ người dùng duyệt','STOP · await user approval'):t('Kiểm tra lại · chờ lần quét sau','Verify · await next scan')):t('Chờ thêm bối cảnh','Awaiting context');
const note=mode==='runtime'?t('Tín hiệu đang xảy ra: dùng tài liệu để điều tra và xử lý thủ công.','A runtime signal needs manual investigation using the relevant documentation.'):intent==='yes'?t('Nếu cấu hình là chủ ý, không tự sửa. Ghi lý do; tắt finding cũng cần chấp thuận.','If intentional, do not repair. Document why; muting a finding also needs approval.'):intent==='no'?(phase===0?t('Xác nhận dự án và tài nguyên, rồi chọn phương án hẹp nhất.','Confirm project and resource, then choose the narrowest change.'):phase===1?t('Kế hoạch gồm thay đổi, kiểm tra, hoàn tác và tác động. Dừng để xin duyệt.','The plan includes change, verification, rollback and impact. Stop for approval.'):t('Sau duyệt: kiểm tra tài nguyên; trạng thái finding cập nhật ở lần quét tiếp theo.','After approval: verify the resource; the finding updates on the next scan.')):t('Trước khi sửa, hỏi xem cấu hình này có chủ ý hay không.','Before proposing a fix, ask whether this configuration was intentional.');
const html=`<style>
.sc12{background:linear-gradient(135deg,#1a202e,#172c34);border:1px solid #41576a;border-radius:16px;padding:17px;color:#edf6fa;font-size:14px;line-height:1.45}.sc12 button{font:inherit;background:#253c4e;color:#f3f7fa;border:1px solid #597181;border-radius:8px;padding:7px 10px;cursor:pointer}.sc12 button[aria-pressed="true"]{background:#79552d;border-color:#e9b56c}.sc12 button:disabled{opacity:.45;cursor:not-allowed}
.sc12-tabs,.sc12-actions{display:flex;flex-wrap:wrap;gap:7px}.sc12-flow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}.sc12-card{position:relative;min-height:125px;background:#182a3b;border:1px solid #486173;border-radius:12px;padding:13px}.sc12-card:not(:last-child):after{content:'→';position:absolute;right:-12px;top:42%;color:#ebbd77;font-weight:bold;z-index:2}.sc12-card b,.sc12-card small{display:block}.sc12-card small{margin-top:7px;color:#bcd1dc}.sc12-icon{font-size:22px;color:#f4bc6b}.sc12-gate{border-color:#d59c5a;background:#3e3029}.sc12-live{border-left:3px solid #e6b368;padding:9px 11px;background:#263b47;margin-bottom:12px}.sc12-plan{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0 0 12px}.sc12-plan span{background:#243e4a;padding:8px;border-radius:7px;font-size:12px}.sc12-foot{font-size:11px;color:#b7cbd5;margin:12px 0 0}.sc12-pulse{animation:sc12pulse 1.4s ease-in-out infinite}@keyframes sc12pulse{50%{opacity:.5;transform:translateY(-3px)}}@media(max-width:620px){.sc12-flow{grid-template-columns:1fr;gap:8px}.sc12-card{min-height:auto}.sc12-card:not(:last-child):after{content:'↓';right:50%;top:auto;bottom:-13px}.sc12-plan{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(prefers-reduced-motion:reduce){.sc12-pulse{animation:none}}
</style><div class="sc12"><div class="sc12-tabs">${b('mode-config',t('Cấu hình','Configuration'),false,mode==='config')}${b('mode-runtime',t('Tín hiệu đang xảy ra','Runtime threat'),false,mode==='runtime')}</div>
<div class="sc12-flow"><div class="sc12-card"><div class="sc12-icon sc12-pulse">◆</div><b>${t('Finding từ SCC','SCC finding')}</b><small>${t('Xem loại, tài nguyên và dự án','Inspect category, resource and project')}</small></div><div class="sc12-card"><div class="sc12-icon">◇</div><b>${decision}</b><small>${mode==='runtime'?t('Không có playbook sửa tự động','No automated remediation playbook'):t('Hỏi trước, rồi chọn đúng hướng','Ask first, then route')}</small></div><div class="sc12-card ${phase===1&&intent==='no'?'sc12-gate':''}"><div class="sc12-icon">${phase===1&&intent==='no'?'⏸':'✓'}</div><b>${outcome}</b><small>${t('Chỉ là mô phỏng','Illustration only')}</small></div></div>
<div class="sc12-live" role="status">${note}</div>${mode==='config'&&intent==='no'&&phase>0?`<div class="sc12-plan"><span>${t('Dự án + tài nguyên','Project + resource')}</span><span>${managed?t('Sửa cấu hình IaC','Change IaC configuration'):t('Thay đổi hẹp nhất','Narrowest change')}</span><span>${t('Kiểm tra + hoàn tác','Verify + rollback')}</span><span>${t('Tác động có thể xảy ra','Possible impact')}</span></div>`:''}
<div class="sc12-actions">${mode==='config'?b('yes',t('Có chủ ý','Intentional'),false,intent==='yes')+b('no',t('Ngoài ý muốn','Unexpected'),false,intent==='no'):''}${mode==='config'&&intent==='no'?b('iac',managed?t('IaC: Có','IaC: Yes'):t('IaC: Không','IaC: No'),false,managed)+b('draft',t('Lập kế hoạch','Draft plan'))+b('review',t('Giả sử đã duyệt','Simulate approval'),phase<1):''}${b('reset',t('Làm lại','Reset'))}</div><p class="sc12-foot">${t('Minh họa: không đọc hay thay đổi hệ thống. Duyệt trong ví dụ không phải duyệt thật.','Illustration: no system is read or changed. Example approval is not real consent.')}</p></div>`;
return [t('Từ finding đến kế hoạch an toàn','From finding to a safe plan'),t('Chọn một tình huống và xem điểm dừng trước khi thay đổi.','Choose a scenario and see the stop before any change.'),html,/Google Cloud Security Command Center Remediation/i,key=>{if(key==='mode-config'||key==='mode-runtime'){s.sccMode=key.slice(5);s.sccIntent='';s.sccPhase=0}else if(key==='yes'||key==='no'){s.sccIntent=key;s.sccPhase=0}else if(key==='iac'){s.sccManaged=!managed;s.sccPhase=0}else if(key==='draft'){s.sccPhase=1}else if(key==='review'){s.sccPhase=2}else if(key==='reset'){s.sccMode='config';s.sccIntent='';s.sccManaged=false;s.sccPhase=0}}];
});

add('agent-platform-alert-configuration',/Agent Platform Alert Configuration/i,({s,t})=>{
const category=s.alertCategory||'reliability', phase=s.alertPhase||0, otel=!!s.alertOtel, quality=category==='quality', ready=quality||otel;
const choices=[['reliability',t('Độ tin cậy','Reliability')],['quality',t('Chất lượng','Quality')],['cost',t('Chi phí','Cost')],['safety',t('An toàn','Safety')],['security',t('Bảo mật','Security')]];
const details={reliability:[5,t('Độ trễ, lỗi và các cuộc gọi','Latency, errors and calls')],quality:[3,t('Câu trả lời, dùng công cụ, ảo giác','Response, tool use, hallucination')],cost:[1,t('Token tăng bất thường','Unusual token burn')],safety:[1,t('Chính sách an toàn bị kích hoạt','Safety policy triggers')],security:[1,t('Quyền bị từ chối','Permission denials')]};
const button=(key,label,disabled=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''}>${label}</button>`;
const tabs=choices.map(([key,label])=>`<button type="button" data-act="cat-${key}" aria-pressed="${category===key}">${label}</button>`).join('');
const status=phase===0?t('Chọn nhóm và kiểm tra nguồn tín hiệu.','Choose a group and check its signal source.'):!ready?t('Không có tín hiệu: agent cần phát OpenTelemetry trước.','No signal: the agent needs OpenTelemetry first.'):phase===1?t('Kiểm tra phạm vi và cảnh báo đã có để tránh trùng.','Check scope and existing policies to avoid duplicates.'):phase===2?t('Bản thiết kế Terraform đã sẵn sàng để kiểm tra; chưa triển khai.','The Terraform design is ready to validate; nothing is deployed.'):t('Tín hiệu mẫu vượt ngưỡng và chuông sáng.','A sample signal crosses the threshold and the bell lights up.');
const html=`<style>
.al10{background:linear-gradient(135deg,#111b32,#132c35);border:1px solid #365467;border-radius:14px;padding:16px;color:#eef8fa;font-size:14px;line-height:1.4}
.al10-tabs,.al10-actions{display:flex;flex-wrap:wrap;gap:7px}.al10 button{background:#1b3444;color:#eef8fa;border:1px solid #527986;border-radius:8px;padding:7px 10px;cursor:pointer;font:inherit}.al10 button[aria-pressed="true"]{background:#17665e;border-color:#75ddc7}.al10 button:disabled{opacity:.4;cursor:not-allowed}
.al10-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:15px 0}.al10-card{position:relative;border:1px solid #426375;border-radius:10px;background:#142437;padding:12px;min-height:112px}.al10-card.active{border-color:#65d9c2;background:#183b41}.al10-card small{display:block;color:#b8d0d8;margin-top:6px;overflow-wrap:anywhere}.al10-icon{font-size:25px;display:block;color:#75dfce}.al10-card:not(:last-child):after{content:'→';position:absolute;right:-10px;top:42%;z-index:2;background:#152b37;color:#a9e8da;border-radius:50%;padding:0 2px}.al10-card.active .al10-icon{animation:al10-pulse .7s ease both}.al10-note{background:#1b3442;border-left:3px solid #70d7c2;padding:10px;margin:12px 0;border-radius:4px}.al10-foot{color:#b8d0d8;font-size:12px;margin:10px 0 0}
@keyframes al10-pulse{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1)}}@media(max-width:620px){.al10-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.al10-card:nth-child(2):after{content:''}}@media(prefers-reduced-motion:reduce){.al10-card.active .al10-icon{animation:none}}
</style><div class="al10"><div class="al10-tabs">${tabs}</div>
<div class="al10-flow"><div class="al10-card ${ready?'active':''}"><span class="al10-icon">◉</span><b>${t('Agent phát tín hiệu','Agent emits signals')}</b><small>${quality?t('Vertex AI Online Monitor','Vertex AI Online Monitor'):(otel?'OpenTelemetry ✓':t('OpenTelemetry tắt','OpenTelemetry off'))}</small></div>
<div class="al10-card ${phase>=1&&ready?'active':''}"><span class="al10-icon">⌕</span><b>${t('Kiểm tra trước','Preflight check')}</b><small>${t('Phạm vi & cảnh báo đã có','Scope & existing policies')}</small></div>
<div class="al10-card ${phase>=2?'active':''}"><span class="al10-icon">▤</span><b>${details[category][0]} ${t('chính sách','policies')}</b><small>${details[category][1]}<br>Terraform .tf</small></div>
<div class='al10-card ${phase>=3?"active":""}'><span class='al10-icon'>${phase>=3?"&#128276;":"&#9831;"}</span><b>${t("Cảnh báo","Alert")}</b><small>${phase>=3?t("Đã vượt ngưỡng","Threshold reached"):t("Chờ tín hiệu","Waiting for signal")}</small></div></div>
<div class="al10-note" role="status">${status}</div><div class="al10-actions">${button('otel',otel?t('Tắt OpenTelemetry','Turn OpenTelemetry off'):t('Bật OpenTelemetry','Turn OpenTelemetry on'))}${button('check',t('Kiểm tra nguồn','Check source'))}${button('build',t('Soạn .tf','Draft .tf'),phase<1||!ready)}${button('test',t('Thử tín hiệu','Test signal'),phase<2)}${button('reset',t('Làm lại','Reset'))}</div>
<p class="al10-foot">${t('Minh họa, không đọc hệ thống hay tạo tài nguyên. Quality dùng Vertex AI Online Monitor; triển khai thực tế và telemetry có thể phát sinh chi phí.','Illustration only: no system is read and no resource is created. Quality uses a Vertex AI Online Monitor; real deployment and telemetry may incur costs.')}</p></div>`;
return [t('Thiết kế chuông cảnh báo cho agent','Design an agent alert'),t('Từ tín hiệu đến chính sách: chọn một nhóm rồi thử từng bước.','From signal to policy: pick a group and try each step.'),html,/Agent Platform Alert Configuration/i,key=>{if(key.startsWith('cat-')){s.alertCategory=key.slice(4);s.alertPhase=0}else if(key==='otel'){s.alertOtel=!otel;s.alertPhase=0}else if(key==='check'){s.alertPhase=1}else if(key==='build'&&phase>=1&&ready){s.alertPhase=2}else if(key==='test'&&phase>=2){s.alertPhase=3}else if(key==='reset'){s.alertCategory='reliability';s.alertOtel=false;s.alertPhase=0}}];
});

add('mldiagnostics-byo-profile',/Register existing standalone/,({s,t})=>{
  const local=s.byoSource==='local', phase=s.byoPhase||0;
  const control=(key,label,disabled=false)=>`<button type="button" data-act="${key}" ${disabled?'disabled':''}>${label}</button>`;
  const choose=(key,label,on)=>`<button type="button" data-act="${key}" aria-pressed="${on}">${label}</button>`;
  const lit=n=>phase>=n?' lit':'';
  const info=[local?t('Tệp ở máy cần đưa vào Cloud Storage; xem trước bằng dry-run.','Local traces need a Cloud Storage staging folder; preview with a dry run.'):t('Dùng thư mục Cloud Storage có thể truy cập, với tiền tố hẹp; không cần sao chép.','Use an accessible, narrow Cloud Storage prefix; no copy is needed.'),local?t('Dry-run chỉ xem trước đường dẫn và tệp tìm thấy, chưa sao chép.','Dry run previews paths and found files without copying.'):t('Kiểm tra tệp .xplane.pb và quyền đọc trên thư mục đã chọn.','Check for .xplane.pb files and read access on the chosen folder.'),local?t('Sau khi kiểm tra, tệp được staging rồi đăng ký thành run chỉ đọc.','After review, traces are staged and registered as a read-only run.'):t('Run chỉ đọc trỏ tới thư mục gốc; không sao chép tệp.','The read-only run points to the original folder; files are not copied.'),t('Danh sách phiên KIND_SCANNED dẫn đến XProf khi dashboard đã sẵn sàng.','KIND_SCANNED sessions lead to XProf once the dashboard is ready.')][phase];
  const html=`<style>
    .byo{background:linear-gradient(135deg,#12273c,#101b30);border:1px solid #35556f;border-radius:14px;padding:16px;color:#e7f4ff}
    .byo-options,.byo-actions{display:flex;gap:7px;flex-wrap:wrap}.byo button{border:1px solid #52728a;background:#1a344b;color:#e7f4ff;padding:7px 10px;border-radius:8px;cursor:pointer}.byo button[aria-pressed="true"]{background:#176d72;border-color:#62e0cf}.byo button:disabled{opacity:.38;cursor:not-allowed}
    .byo-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:15px 0}.byo-card{position:relative;min-height:110px;padding:10px;border:1px solid #415d73;border-radius:10px;background:#172f42;opacity:.48}.byo-card.lit{opacity:1;border-color:#4dd6c7}.byo-card b,.byo-card small{display:block;overflow-wrap:anywhere}.byo-card small{color:#b5cdd9;margin-top:5px}.byo-icon{font-size:24px;line-height:1.2;color:#67e8d8}.byo-card.lit .byo-icon{animation:byo-pop .5s ease both}.byo-note{border-left:3px solid #53d4c4;background:#1b4151;padding:10px 12px;margin:0 0 12px;border-radius:4px}
        .byo{font-size:14px;line-height:1.4}.byo button{font-size:13px}.byo-card b{font-size:13px}.byo-card small{font-size:11px}.byo-card:not(:last-child)::after{content:"→";position:absolute;right:-10px;top:40%;z-index:2;color:#79eadb;background:#12283e;border-radius:50%;padding:0 2px}@media(max-width:600px){.byo-card:nth-child(2)::after{content:""}}
    @keyframes byo-pop{from{opacity:.2;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media(max-width:600px){.byo-map{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(prefers-reduced-motion:reduce){.byo-card.lit .byo-icon{animation:none}}
  </style><div class="byo">
    <div class="byo-options">${choose('gcs',t('Cloud Storage','Cloud Storage'),!local)}${choose('local',t('Tệp trên máy','Local file'),local)}</div>
    <div class="byo-map">
      <div class="byo-card${lit(0)}"><span class="byo-icon" aria-hidden="true">▤</span><b>.xplane.pb</b><small>${local?t('Tệp trên máy','Local trace'):t('Thư mục nguồn','Source folder')}</small></div>
      <div class="byo-card${lit(1)}"><span class="byo-icon" aria-hidden="true">▱</span><b>${local?t('Staging','Staging'):t('Không sao chép','Zero copy')}</b><small>${local?t('Dry-run trước','Dry run first'):t('Tiền tố GCS hẹp','Narrow GCS prefix')}</small></div>
      <div class="byo-card${lit(2)}"><span class="byo-icon" aria-hidden="true">▣</span><b>${t('Run chỉ đọc','Read-only run')}</b><small>MachineLearningRun</small></div>
      <div class="byo-card${lit(3)}"><span class="byo-icon" aria-hidden="true">◉</span><b>${t('Phiên XProf','XProf session')}</b><small>KIND_SCANNED</small></div>
    </div><p class="byo-note" role="status">${info}</p>
    <div class="byo-actions">${control('preview',local?t('Xem dry-run','Preview dry run'):t('Kiểm tra nguồn','Check source'))}${control('register',t('Đăng ký run','Register run'),phase<1)}${control('scan',t('Quét phiên','Scan sessions'),phase<2)}${control('reset',t('Làm lại','Reset'))}</div>
  </div>`;
  return [t('Đưa trace có sẵn vào XProf','Bring existing traces into XProf'),t('Chọn nguồn và xem đường đi minh họa; không đọc, sao chép hay đăng ký tệp thật.','Choose a source to explore an illustration; no real file is read, copied or registered.'),html,/Register existing standalone/,key=>{if(key==='gcs'||key==='local'){s.byoSource=key;s.byoPhase=0;}else if(key==='preview'){s.byoPhase=1;}else if(key==='register'&&phase>=1){s.byoPhase=2;}else if(key==='scan'&&phase>=2){s.byoPhase=3;}else if(key==='reset'){s.byoPhase=0;}}];
});
add('litert-google-tensor',/Google Tensor AOT-compiled/,({s,t})=>{

    const step=s.litert||0, active=step===4?2:step, ready=step>0&&step<4;
    const labels=[t('Mô hình gốc','Plain model'),t('Bản cho TPU','Compiled for TPU'),t('Kiểm thử trên Pixel','Tested on Pixel'),t('Kế hoạch tích hợp Android','Android integration plan'),t('Đo LLM đã biên dịch','Benchmark compiled LLM')];
    const details=[t('Biên dịch mô hình .tflite để chuẩn bị cho Google Tensor TPU.','Compile a .tflite model for Google Tensor TPU.'),t('Bản đã biên dịch có thể được kiểm thử hoặc đưa vào kế hoạch ứng dụng.','The compiled model can be benchmarked or planned for an app.'),t('Benchmark đo thời gian TPU; có thể so sánh CPU. Đây không phải kết quả đo thật.','Benchmark measures TPU timing; CPU comparison is optional. This is not a real measurement.'),t('Gói gồm model, NPU runtime và Kotlin loader; sau đó xác minh trên Pixel.','The package plan combines the model, NPU runtime and Kotlin loader, then verifies on Pixel.'),t('Nhánh riêng cho LLM đã biên dịch: đo token/giây, thời gian tới token đầu và bộ nhớ.','For a precompiled LLM, measure tokens per second, time to first token and memory.')];
    const nodes=[t('Model','Model'),t('Biên dịch','Compile'),t('Pixel','Pixel'),t('Ứng dụng','App')].map((v,i)=>'<div class="lt-node'+(i===active?' lt-on':'')+'"><b>'+(i+1)+'</b><span>'+v+'</span></div>').join('<span aria-hidden="true">→</span>');
    const action=(key,label,disabled)=>'<button type="button" data-act="'+key+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
    return [t('Từ model tới Pixel','From model to Pixel'),t('Bấm các bước để xem quy trình minh họa; không chạy hay đo mô hình thật.','Choose steps to explore the illustrated workflow; no real model is run or measured.'),'<style>.lt-track{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.lt-node{display:flex;align-items:center;gap:.4rem;border:1px solid #789;border-radius:12px;padding:.65rem;opacity:.55}.lt-node b{display:grid;place-items:center;border-radius:50%;width:1.7rem;height:1.7rem;background:#35566a;color:white}.lt-node.lt-on{opacity:1;border-color:#32a8a0;box-shadow:0 0 0 2px #32a8a066}.lt-token{margin:1rem 0;padding:1rem;border-radius:14px;background:#123d4a;color:#fff;animation:lt-arrive .45s ease both}.lt-token strong{display:block;font-size:1.1em}.lt-controls{display:flex;flex-wrap:wrap;gap:.5rem}.lt-controls button{padding:.55rem .8rem;border-radius:8px;cursor:pointer}.lt-controls button:disabled{opacity:.45;cursor:not-allowed}@keyframes lt-arrive{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.lt-token{animation:none}}</style><div class="lt-track">'+nodes+'</div><div class="lt-token" role="status" aria-live="polite"><strong>'+labels[step]+'</strong><span>'+details[step]+'</span></div><div class="lt-controls">'+action('compile',t('Biên dịch','Compile'),false)+action('bench',t('Benchmark Pixel','Benchmark Pixel'),!ready)+action('package',t('Gói Android','Android package'),!ready)+action('llm',t('Đo LLM','Benchmark LLM'),false)+action('reset',t('Làm lại','Reset'),false)+'</div>',/Google Tensor AOT-compiled/,key=>{if(key==='compile')s.litert=1;else if(key==='bench'&&ready)s.litert=2;else if(key==='package'&&ready)s.litert=3;else if(key==='llm')s.litert=4;else if(key==='reset')s.litert=0;}];
    });
    add('orca-chat-visuals',/ORCA_CHAT_SCRATCH_DIR/,({s,t})=>{
 const locked=s.lock,open=s.open&&!locked;
 const bars=[26,52,39,84,63,96].map((n,i)=>'<i style="height:'+n+'%;animation-delay:'+i*60+'ms"></i>').join('');
 return [t('Chèn biểu đồ tương tác vào câu trả lời của Orca','Embed interactive charts in Orca replies'),
 t('Orca lưu một trang HTML riêng dưới 512 KB trong thư mục của cuộc trò chuyện. Nếu không ghi được, câu trả lời chỉ có chữ.','Orca saves a self-contained HTML page under 512 KB in the chat folder. Without write access it replies in text.'),
 '<div class="ai-chat"><div class="ai-between"><b>Orca</b>'+button('lock',locked?t('Thư mục chỉ đọc','Read only'):t('Thư mục cho phép ghi','Writable folder'))+'</div><p class="ai-question">'+t('Tháng nào bán được nhiều nhất?','Which month had the most sales?')+'</p><b>'+t('Tháng 6 dẫn đầu với 96 đơn.','June leads with 96 orders.')+'</b>'+(locked?'':open?button('open','<span class="ai-bars">'+bars+'</span>01　　 02　　 03　　 04　　 05　　 06','ai-graph'):button('open',t('▥　Chèn biểu đồ vào lời nhắn','▥　Insert chart into reply')) )+'</div>',
 locked?/unset or you can.t write/:open?/After the file exists/:/One complete HTML/];
});
add('orca-per-workspace-env',/skills get orca-per-workspace-env/,({s,t})=>{
 const labels=t(['Orca đã chỉ định phiên bản','Đang phát triển Orca','Linux ngoài cửa sổ Orca','Trường hợp khác'],['Session specifies Orca','Development checkout','Linux outside Orca','Other setup']);
 const cmd=[t('Bản được chỉ định','Supplied build'),'orca-dev','orca-ide','orca'][s.mode];
 return [t('Tìm hướng dẫn thiết lập môi trường riêng cho từng dự án Orca','Find the matching guide for isolated Orca workspaces'),
 t('Tệp này chỉ dẫn cách lấy hướng dẫn tạo môi trường riêng cho từng không gian làm việc. Nếu bản đã chọn không chạy được, Orca báo lỗi và dừng.','This file locates the guide for creating isolated workspaces. If the selected build fails, Orca reports the error and stops.'),
 '<div class="ai-route">'+select(t('Phiên làm việc','Session'),'mode',labels,s.mode)+'<div class="ai-wire"></div>'+button('fail','◉　'+cmd+'　·　'+(s.fail?t('Thử kết nối lại','Reconnect'):t('Thử ngắt kết nối','Disconnect')))+'<div class="ai-wire '+(s.fail?'off':'')+'"></div><strong>'+(s.fail?t('Dừng · không tự đổi phiên bản','Stopped · no version switch'):t('▤　Hướng dẫn môi trường tương ứng','▤　Matching environment guide'))+'</strong></div>',
 s.fail?/report its exact error/:[/If the .ORCA_CLI_COMMAND/,/Otherwise, in a dev/,/Otherwise, on Linux/,/Otherwise, use/][s.mode]];
});
add('google-mobile-ads-banner',/Large Anchored Adaptive/,({s,t})=>{
 const inline=s.os!==2&&s.mode===2,top=s.mode===1;
 const ad=button('place',t('QUẢNG CÁO THỬ　↕','TEST AD　↕'),'ai-banner');
 const posts=t(['Dạo quanh hồ','Theo dấu chim di trú','Chuyến đi mùa hè','Những con đường ven núi','Bình minh trên thung lũng'],['Around the lake','Migrating birds','Summer travel','Mountain roads','Sunrise in the valley']);
 return [t('Đặt quảng cáo cố định hoặc cuộn cùng nội dung ứng dụng','Place a fixed or scrolling banner in an app'),
 t('Chạm dải vàng để đổi vị trí rồi cuộn trong điện thoại. Mặc định, dải lớn bám vào mép màn hình. Chỉ Android và iOS cho phép đặt giữa bài.','Tap the yellow banner to move it, then scroll inside the phone. The large banner defaults to an edge. Inline placement is available on Android and iOS only.'),
 '<div class="ai-desk"><div class="ai-phone">'+(top?ad:'')+'<div class="ai-feed" tabindex="0">'+posts.map((p,i)=>(i===1&&inline?ad:'')+'<div>'+landscape+'<b>'+p+'</b></div>').join('')+'</div>'+(!top&&!inline?ad:'')+'</div><div>'+platform(t,s)+'<h3>'+t(['Cố định bên dưới','Cố định bên trên','Cuộn cùng bài'],['Bottom edge','Top edge','Inline'])[s.mode]+'</h3>'+t('Chọn vùng và kích thước, theo dõi lúc tải rồi kiểm tra vị trí. Đổi mã thử trước khi phát hành.','Set the area and size, listen for loading, then verify placement. Replace the test ID before release.')+'</div></div>',inline?/Inline Adaptive/:/Large Anchored Adaptive.*Default/,
 key=>{if(key==='place')s.mode=(s.mode+1)%(s.os===2?2:3);if(s.os===2&&s.mode===2)s.mode=0}];
});
add('google-mobile-ads-interstitial',/natural app/,({s,t})=>{
 const chapter=s.mode===2?2:1;
 return [t('Hiển thị quảng cáo toàn màn hình khi chuyển nội dung','Show full-screen ads at natural breaks'),
 t('Ứng dụng tải trước và theo dõi quảng cáo. Đọc hết chương rồi mở chương tiếp theo để xem lúc quảng cáo phủ màn hình. Đóng lại để kiểm tra nội dung tiếp tục.','The app preloads the ad and listens for events. Finish the chapter to see the full-screen break. Close it to verify reading resumes.'),
 '<div class="ai-reader">'+(s.mode===1?'<div class="ai-cover">'+button('close',t('Đóng ×','Close ×'))+'<small>'+t('QUẢNG CÁO THỬ','TEST AD')+'</small><strong>'+t('Khám phá rừng xanh','Explore the forest')+'</strong>'+landscape+'</div>':'')+platform(t,s)+landscape+'<h3>'+t('Chương ','Chapter ')+chapter+' · '+(chapter===1?t('Qua đèo','Over the pass'):t('Đến hồ','At the lake'))+'</h3>'+(s.mode===1?'':button('chapter',chapter===1?t('Hết chương · Đọc tiếp →','Chapter complete · Continue →'):t('✓ Đã trở lại bài đọc · Xem lại','✓ Reading resumed · Replay')))+'</div>',
 [/natural app/,/Show the ad/,/Verify the implementation/][s.mode],key=>{s.mode=key==='close'?2:key==='chapter'&&s.mode===0?1:0}];
});
add('google-mobile-ads-get-started',/Add the SDK dependency/,({s,t})=>{
 const parts=t(['Gắn bộ công cụ','Thêm mã ứng dụng','Khởi động','Kiểm tra kết nối'],['Add toolkit','Set app ID','Initialize','Verify connection']);
 const built=parts.map((x,i)=>'<div class="ai-chip '+(i<s.mode?'done':'')+'">'+(i<s.mode?'✓ ':'0'+(i+1)+'　')+x+'</div>').slice(0,s.mode).reverse().join('');
 return [t('Cài và kiểm tra bộ công cụ quảng cáo của Google','Set up and verify Google Mobile Ads'),
 t('Chọn nền tảng để dùng đúng hướng dẫn. Gắn từng phần theo thứ tự, kiểm tra xong mới chọn kiểu quảng cáo.','Choose the platform guide, assemble the parts in order and verify before selecting a format.'),
 '<div class="ai-assembly">'+platform(t,s)+'<div class="ai-stack">'+(s.mode<4?button('fit','＋ '+parts[s.mode],'ai-fit'):select(t('Đã sẵn sàng','Ready'),'format',t(['Dải quảng cáo','Toàn màn hình'],['Banner','Full screen']),s.format||0))+built+'<strong>'+['Android','iOS','Unity'][s.os]+'　'+s.mode+'/4</strong></div>'+(s.mode===4?button('reset',t('Lắp lại ↻','Rebuild ↻')):'')+'</div>',
 [/Add the SDK dependency/,/Set the application identifier/,/Initialize the SDK/,/Verify the integration/,/select an ad format/][s.mode],key=>{if(key==='fit')s.mode++;else if(key!=='format')s.mode=0}];
});
add('google-mobile-ads-validate',/Validation Checklist/,({s,t})=>{
 const checks=t(['Mã ứng dụng','Mã quảng cáo','Mã mạng quảng cáo Apple','Bộ kết nối','Tải trước'],['App ID','Ad unit IDs','Apple network IDs','Adapter compatibility','Preloading']);
 const results=t(['Đạt · Mã đúng định dạng','Lỗi · Đổi mã thử','Không áp dụng · Android','Đạt · Phiên bản tương thích','Cảnh báo · Kiểm tra thời điểm tải'],['Pass · Valid format','Fail · Replace test ID','Not applicable · Android','Pass · Compatible versions','Warning · Review load timing']);
 const set=s.set??=new Set([0,1,2,3,4]);
 return [t('Kiểm tra lỗi quảng cáo trước khi phát hành ứng dụng','Check mobile ads before launch'),
 t('Bỏ dấu chọn trên phiếu kiểm tra Android. Các mục bỏ qua sẽ biến mất khỏi báo cáo, kể cả khi có lỗi.','Uncheck an item on the Android audit sheet. Unchecked findings disappear from the report, even if they failed.'),
 '<div class="ai-audit"><div>'+checks.map((x,i)=>'<label><input type="checkbox" data-field="c'+i+'" '+(set.has(i)?'checked':'')+'> '+x+'</label>').join('')+'</div><article><b>'+t('Kết quả','Results')+'　'+set.size+'/5</b>'+checks.map((x,i)=>set.has(i)?'<p><small>'+x+'</small><br><strong style="color:'+['#06705a','#ad3725','#475569','#06705a','#945300'][i]+'">'+results[i]+'</strong></p>':'').join('')+'</article></div>',
 set.size===5?/Full Audit/:/findings for items/,key=>{const i=+key.slice(1);if(set.has(i))set.delete(i);else set.add(i)}];
});
add('ima-sdk-client-side',/AdsManager/,({s,t})=>{
 const captions=t(['Chạm phát để yêu cầu quảng cáo','Đang phát quảng cáo · Phim tạm dừng','Phim tiếp tục · Đã giải phóng trình quảng cáo','Tải quảng cáo lỗi · Phim vẫn phát'],['Press play to request an ad','Ad playing · Film paused','Film resumed · Ad manager released','Ad failed · Film playing']);
 return [t('Phát quảng cáo giữa video rồi tiếp tục phim','Pause a video for an ad and resume playback'),
 t('Sau khi chuẩn bị trình phát, ứng dụng đợi bạn bấm phát mới gửi yêu cầu. Thử cả trường hợp quảng cáo tải lỗi.','After setup the player waits for a click to request an ad. Try a failed load too.'),
 '<div class="ai-player"><div class="ai-film">'+landscape+(s.mode===1?'<div class="ai-spot">'+t('QUẢNG CÁO','AD')+'<strong>◎</strong></div>':'')+button('play',t(['▶ Phát','Kết thúc quảng cáo ›','↻ Phát lại','↻ Thử lại'],['▶ Play','Finish ad ›','↻ Replay','↻ Retry'])[s.mode])+'</div><div class="ai-between"><b>'+captions[s.mode]+'</b>'+(s.mode===0?button('error',s.error?t('Thử tải lỗi ✓','Simulate failure ✓'):t('Thử tải lỗi','Simulate failure')):'')+'</div></div>',
 [/Ad Request:/,/Ad Playback Events:/,/Cleanup:/,/Ad Load Success/][s.mode],key=>{if(key==='error')s.error=!s.error;else s.mode=s.mode===0?(s.error?3:1):s.mode===1?2:0}];
});
add('ima-dai-sdk',/timed metadata forwarding/,({s,t})=>{
 const live=s.mode===0,pos=s.pos??26,ad=pos>=40&&pos<60;
 return [t('Phát video và quảng cáo trong cùng một luồng','Play video and ads in a single stream'),
 t('Trình phát lắng nghe sự kiện và chuyển tiếp mốc thời gian. Kéo đầu phát qua đoạn vàng để thấy quảng cáo nằm sẵn trong cùng luồng.','The player listens for events and forwards timing data. Scrub across the gold segment to see the ad in the same stream.'),
 '<div class="ai-stream"><div class="ai-between">'+select(t('Nguồn','Source'),'mode',t(['Phát trực tiếp','Video có sẵn'],['Live event','On demand']),s.mode)+'<span>'+(live?t('Khóa sự kiện','Event key'):t('Mã nguồn và mã video','Source and video IDs'))+'</span></div>'+(s.leave?'<p>'+t('Đã thoát và giải phóng tài nguyên.','Stream closed and resources released.')+'</p>':'<div class="ai-reel">'+landscape+'<b>'+(ad?t('Quảng cáo','Ad'):t('Nội dung','Content'))+'</b></div><input aria-label="'+t('Vị trí phát','Playhead')+'" data-field="pos" type="range" min="0" max="100" value="'+pos+'"><div class="ai-between"><span>00:00</span><b>'+t('Quảng cáo','Ad')+' · 00:40 – 01:00</b><span>01:40</span></div>')+button('leave',s.leave?t('Mở lại','Reconnect'):t('Thoát luồng','Leave stream'))+'</div>',
 s.leave?/Clean up SDK/:/timed metadata forwarding/,key=>{if(key==='leave')s.leave=!s.leave}];
});
// Google Cloud. These scenes manipulate sample data only.
add('spanner-basics',/avoid hotspots/,({s,t})=>{
 const n=s.count??18,even=Boolean(s.even);
 const bins=Array.from({length:4},(_,i)=>even?Math.floor((n+3-i)/4):i===3?n:0);
 const chart=bins.map((count,i)=>'<div><strong>'+count+'</strong><div class="bx-bin '+(count>8?'bx-hot':'')+'">'+Array.from({length:count},(_,j)=>'<i style="--delay:'+j*38+'ms"></i>').join('')+'</div><small>'+t('Vùng ','Partition ')+(i+1)+'</small></div>').join('');
 return [t('Chia đều lượt ghi dữ liệu để tránh quá tải','Spread database writes to prevent hotspots'),
 t('Chạm vào mã đơn để đổi cách sắp xếp. Nếu mã bắt đầu bằng thời gian tăng dần, các đơn mới dễ dồn vào cuối bảng. Thử đưa nhóm khách hàng lên trước.','Tap the order key to change its order. A growing timestamp can send new writes to one end of a table. Try a customer group first.'),
 '<div class="bx-load"><div class="ai-between">'+button('order','⇄　'+(even?t('Nhóm khách · Giờ đặt','Group · Time'):t('Giờ đặt · Nhóm khách','Time · Group')))+button('more',n>=30?t('Làm lại ↻','Reset ↻'):t('＋ 4 đơn hàng','＋ 4 orders'))+'</div><div class="bx-bins">'+chart+'</div><p>'+n+t(' đơn minh họa · ',' sample orders · ')+(even?t('Đơn của bốn nhóm được chia đều hơn.','Four customer groups spread the load.'):t('Vùng cuối nhận toàn bộ đơn mới.','The last partition receives every new order.'))+'</p></div>',/values .*hotspots/,key=>{if(key==='order')s.even=!s.even;else s.count=n>=30?18:n+4}];
});
add('cloud-sql-basics',/Cloud SQL Auth Proxy/,({s,t})=>{
 const actions=t(['Bật dịch vụ','Tạo máy chủ','Đặt mật khẩu mẫu','Tạo kho đơn hàng','Lấy tên kết nối','Mở cầu nối bảo mật','Kết nối với kho','Làm lại ↻'],['Enable service','Create instance','Set sample password','Create orders database','Get connection name','Start secure proxy','Connect to database','Reset ↻']);
 const m=s.mode;
 const rack='<div class="bx-vault '+(m>=2?'lit':'')+'"><b>PostgreSQL</b><i></i><i></i><i></i><span>'+(m>=4?t('▥ Đơn hàng','▥ Orders'):m>=3?t('● Đã bảo vệ','● Protected'):m>=2?t('Máy chủ trống','Empty instance'):t('Chờ tạo','Waiting'))+'</span></div>';
 return [t('Tạo và kết nối cơ sở dữ liệu trên Google Cloud','Create and connect to a Cloud SQL database'),
 t('Ví dụ PostgreSQL dành cho người đã có quyền quản lý. Tạo máy chủ, bảo vệ tài khoản rồi tạo kho bên trong. Cầu nối phải chạy trước khi ứng dụng kết nối.','This PostgreSQL example assumes admin access. Create an instance, secure the account and add a database. Start the proxy before connecting.'),
 '<div class="bx-sql"><div class="bx-net"><div class="bx-screen">'+(m===7?t('✓ Đã kết nối','✓ Connected'):t('Ứng dụng','App'))+'</div><div class="bx-link '+(m>=6?'lit':'')+'"><span>'+(m>=6?t('Cầu nối bật','Proxy on'):t('Chưa nối','Offline'))+'</span></div>'+rack+'</div><p>'+(m>=5?'demo:asia-east1:orders':m>=1?t('Dịch vụ đã bật','Service enabled'):t('Dịch vụ đang tắt','Service off'))+'</p>'+button('build',m+'/7　'+actions[m])+'</div>',
 [/Enable the API/,/Create an Instance/,/Set a password/,/Create a database/,/Get the instance connection/,/proxy using the connection/,/With the proxy running/,/With the proxy running/][m],()=>s.mode=(m+1)%8];
});
add('agent-platform-skill-registry',/Mandatory Validation/,({s,t})=>{
 const names=t(['Dịch tài liệu','Ghi biên bản','Lập báo cáo'],['Translate documents','Meeting minutes','Build reports']);
 const i=s.selected??0;
 return [t('Tìm skill và so sánh các phiên bản trong thư viện chung','Find skills and compare revisions in a shared registry'),
 t('Trước khi tra cứu, Google kiểm tra quyền truy cập, dự án và khu vực. Mở một tập hồ sơ để so sánh hai phiên bản mẫu.','Google checks credentials, project and region before a lookup. Open a folder to compare two sample revisions.'),
 '<div class="bx-reg">'+(!s.ready?'<div class="bx-gate"><b>Gemini Enterprise</b><p>demo　/　us-central1</p>'+button('check',t('Kiểm tra và mở thư viện','Check and open library'))+'</div>':'<div class="bx-shelf">'+names.map((n,j)=>button('s'+j,n,i===j?'active':'')).join('')+'</div><article><small>✓ demo　/　us-central1</small><h3>'+names[i]+'</h3><p>'+t(['Dịch văn bản','Ghi lại nội dung họp','Tổng hợp số liệu'],['Translate text','Record meeting notes','Summarize figures'])[i]+(s.old?'':t([' và giữ bố cục',' và gắn người phụ trách',' và vẽ biểu đồ'],[' and retain layout',' and assign owners',' and draw charts'])[i])+'</p>'+button('revision',s.old?t('v1 → Xem bản mới','v1 → Latest'):t('v2 → Xem bản trước','v2 → Previous'))+'</article>')+'</div>',
 s.ready?/inspect revision histories/:/Mandatory Validation/,key=>{if(key==='check')s.ready=true;else if(key==='revision')s.old=!s.old;else{s.selected=+key.slice(1);s.old=false}}];
});
add('gke-basics',/Default to Autopilot/,({s,t})=>{
 const needs=t(['Chỉnh lõi hệ điều hành','Máy chuyên dụng','Truy cập trực tiếp tệp trên máy chủ'],['Custom kernel settings','Dedicated hardware pool','Direct host file access']);
 const on=needs.filter((x,i)=>s['k'+i]);
 return [t('Chọn để Google quản lý máy chủ hay tự cấu hình','Choose managed or custom servers for an app'),
 t('Bật nhu cầu đặc biệt trên từng máy. Chỉ cần một yêu cầu bên dưới là cụm chuyển sang Standard. Tắt hết để trở về Autopilot.','Switch requirements on the machines. Any one of these needs requires Standard. Clear them all to return to Autopilot.'),
 '<div class="bx-fleet"><strong>'+(on.length?'Standard':'Autopilot')+'</strong><div>'+needs.map((x,i)=>button('k'+i,'<span><i></i><i></i><i></i></span>'+x,s['k'+i]?'custom':'')).join('')+'</div><p>'+(on.length?t('Cần tự cấu hình để dùng ','Custom setup for ')+on.map(x=>x.toLowerCase()).join(' · '):t('Google tự quản lý máy cho ứng dụng.','Google manages machines for the app.'))+'</p></div>',
 on.length?/Use Standard ONLY/:/Default to Autopilot/];
});
// Remotion. Local previews, no rendering service or access to the filesystem.
add('remotion-create',/Scaffold a project/,({s,t})=>{
 const folders=t(['Thư mục trống','Đã có tệp riêng','Đã có dự án Remotion'],['Empty folder','Existing files','Existing Remotion project']);
 const hints=t(['Tạo ngay tại đây','Tạo thư mục con, giữ tệp cũ','Dùng lại dự án hiện có'],['Create here','Use a subfolder and keep files','Reuse existing project']);
 return [t('Tạo dự án video mà vẫn giữ nguyên tệp cũ','Create a video project without disturbing existing files'),
 t('Kiểm tra cả tệp ẩn trước khi tạo dự án. Khi dự án chạy được, mở màn hình xem trước rồi mới chỉnh cảnh.','Inspect hidden files before setup. Once the project runs, open the preview before editing scenes.'),
 '<div class="bx-project">'+select(t('Thư mục đang mở','Current folder'),'mode',folders,s.mode)+'<div class="bx-folder"><b>▾　'+t('Dự án của tôi','My work')+'</b>'+(s.mode===1?'<p>└　.env</p>':'')+(s.mode===2||s.open?'<p>└　'+(s.mode===1?'my-video / ':'')+'src / Root.tsx</p>':'')+(!s.open?button('open',hints[s.mode]):'<div class="bx-preview">'+landscape+'<b>Remotion Studio</b></div>')+'</div></div>',
 s.open?/open Remotion Studio/:[/If it is empty/,/contains meaningful contents/,/If a project already exists/][s.mode],key=>s.open=key==='open'];
});
add('remotion-saas',/client-side and server-side/,({s,t})=>{
 const title=t(['Ngày hội sách','Chuyến đi mùa hè','Khai trương'],['Book fair','Summer trip','Opening day'])[s.mode];
 return [t('Tạo video cá nhân hóa từ thông tin trên biểu mẫu','Create personalized videos from a form'),
 t('Đổi tiêu đề ngay trên khung phim. Bản xem trước thay đổi tức thì. Chọn nơi xử lý rồi thử xuất video minh họa.','Change the title on the film. Preview the update, choose where to process it and simulate an export.'),
 '<div class="bx-form"><div class="bx-poster">'+landscape+button('title',title+'　✎')+'</div><div class="ai-between">'+select(t('Xuất trên','Render on'),'host',t(['Thiết bị này','Máy chủ'],['This device','Server']),s.host||0)+button('render',s.done?t('Xem lại ↻','Replay ↻'):t('Xuất thử →','Test render →'))+'</div>'+(s.done?'<div class="bx-render"><i></i><span>'+title+' · MP4</span></div>':'')+'</div>',
 s.done?/client-side and server-side/:/embedding a Remotion preview/,key=>{if(key==='title')s.mode=(s.mode+1)%3;s.done=key==='render'&&!s.done}];
});
add('remotion-multimedia',/Mediabunny/,({s,t})=>{
 const video=s.mode===1;
 const wave=Array.from({length:64},(_,i)=>'<i style="height:'+Math.round(15+Math.abs(Math.sin(.36*i)*Math.cos(.13*i))*80)+'%"></i>').join('');
 return [t('Đo thời lượng âm thanh và kích thước video','Read audio duration and video dimensions'),
 t('Chạm vào dạng sóng để đổi sang video mẫu. Cả hai có thời lượng, riêng video còn có chiều rộng và chiều cao.','Tap the waveform to switch to a sample video. Both have duration. Video also has width and height.'),
 '<div class="bx-media">'+button('swap','<span class="sr-only">'+t('Đổi tệp mẫu','Switch sample file')+'</span>'+(video?'<span class="bx-measure">'+landscape+'<b>↔ 1920 px</b><em>↕ 1080 px</em></span>':'<span class="bx-wave">'+wave+'</span>'),'bx-probe')+'<div class="ai-between"><b>'+(video?'MP4':'WAV')+'</b><span>00:00 ───────── '+(video?'00:18':'00:32')+'</span>'+button('swapFile',t('Đổi tệp ↻','Swap file ↻'))+'</div></div>',
 video?/width and height of a video/:/duration of an audio/,()=>s.mode=1-s.mode];
});
add('remotion-studio',/Studio is already opened/,({s,t})=>{
 const frame=s.frame??36;
 return [t('Xem trước và kiểm tra từng khung hình video','Preview a video frame by frame'),
 t('Khi dự án chạy được, mở Studio bằng địa chỉ dự án cung cấp. Nếu đã mở, dùng lại cửa sổ đó. Kéo thanh thời gian để kiểm tra từng khung hình mẫu.','Open Studio at the printed address when the project runs. Reuse an existing window. Scrub this sample to inspect each frame.'),
 '<div class="bx-studio"><div class="ai-between"><b>●　Remotion Studio</b><output>'+frame+' / 120</output></div><div class="bx-sky">'+landscape+'<div class="bx-track"><span style="left:'+frame/1.2+'%">✈</span></div></div><input aria-label="'+t('Khung hình','Frame')+'" type="range" min="0" max="120" value="'+frame+'" data-field="frame"><div class="ai-between"><small>0 s</small><b>30 '+t('khung hình / giây','frames / second')+'</b><small>4 s</small></div></div>',/verify that its video preview/];
});
add('remotion-maps',/Choose exactly one technique/,({s,t})=>{
 const types=['MapLibre','Mapbox','MapTiler','CesiumJS',t('Ảnh vệ tinh','Satellite image')];
 const aims=t(['Bản đồ phẳng không cần khóa','Tòa nhà 3D, cần khóa Mapbox','Chú thích dọc theo dòng sông','Bay qua địa hình núi','Vẽ chuyển động trên ảnh tĩnh'],['Flat map without an API key','3D buildings with a Mapbox key','Label a river','Fly through mountains','Animate over a still image']);
 const city=Array.from({length:9},(_,i)=>'<g transform="translate('+(100+i%3*48)+' '+(52+Math.floor(i/3)*49)+')"><path d="M0 0h34v31H0z" fill="#faf2d7"/>'+(s.mode===1?'<path d="M0 0l12-29h34L34 0Z" fill="#fff"/><path d="M34 0l12-29V4L34 31Z" fill="#728797"/>':'')+'</g>').join('');
 const feature=[
 '<circle cx="320" cy="127" r="16" fill="#ea6d48" stroke="#fff" stroke-width="4"/>','',
 '<text fill="white" x="255" y="115" font-weight="700" font-size="19" transform="rotate(-24 255 115)">'+t('Sông Xanh','Blue River')+'</text>',
 '<g class="bx-mountain"><path d="M0 244L124 36L274 244L396 24L600 244" fill="#315b5b"/><path d="M91 92L124 36L165 93L123 80ZM353 100L396 24L462 95L391 72Z" fill="#fff"/></g>',
 '<path class="bx-trace" d="M85 204Q96 130 186 145T424 45" stroke="#fff694" stroke-width="6" fill="none" stroke-linecap="round"/>'][s.mode];
 const svg='<svg viewBox="0 0 560 240" aria-hidden="true"><rect width="560" height="240" fill="'+(s.mode===4?'#688153':'#bbd8ad')+'"/><path d="M-20 90L580 197M180 -20L250 280M0 215L520 25" stroke="#fffbe5" stroke-width="13"/><path d="M240 264C184 123 422 165 336 -26" stroke="#478dc0" stroke-width="52" fill="none"/>'+city+feature+'</svg>';
 return [t('Chọn cách làm bản đồ động cho video','Choose a map animation technique for a video'),
 t('Chạm vào bản đồ minh họa để đổi góc quay. Mỗi lần chỉ chọn một kỹ thuật và đọc hướng dẫn tương ứng.','Tap the illustrated map to change the shot. Only one technique and its matching guide are selected at a time.'),
 '<div class="bx-map">'+button('shot',svg+'<span>↻　'+t('Đổi cảnh','Change shot')+'　'+(s.mode+1)+'/5</span>','bx-atlas')+'<div class="ai-between"><b>'+types[s.mode]+'</b>'+aims[s.mode]+'</div></div>',
 [/Requires no API key/,/Requires a Mapbox key/,/Annotations can be drawn/,/Flythroughs through terrain/,/grab a satellite image/][s.mode],()=>s.mode=(s.mode+1)%5];
});
// A scene owns its controls and points to the source passage behind the current state.
const repeatArt=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dialArt=(key,label,value,max)=>'<label class="cx-dial">'+label+'<input type="range" aria-label="'+label+'" data-field="'+key+'" min="1" max="'+max+'" value="'+value+'"></label>';
add('gke-workload-scaling',/Horizontal Pod Autoscaling/,({s,t})=>{
 const m=s.mode,n=s.load||3,count=m===0?n:m===1?2:(s.fixed||2);
 const chart=repeatArt(count,i=>'<div style="--height:'+(m===1?40+n*19:94)+'px;--lag:'+i*60+'ms"><b>'+String.fromCharCode(65+i)+'</b>'+repeatArt(m===1?n:3,()=>'<i></i>')+'</div>');
 return [t('Tăng sức xử lý của ứng dụng khi lượng khách tăng','Scale an app as traffic increases'),
 t('Kéo thanh tải. Có thể thêm bản chạy song song, tăng tài nguyên cho mỗi bản hoặc giữ nguyên số bản do bạn đặt. Hình minh họa đã rút ngắn thời gian chờ.','Drag the load slider. Add copies, resize each copy or keep a fixed count. This illustration compresses the waiting time.'),
 '<div class="cx-scale">'+select(t('Cách xử lý','Strategy'),'mode',t(['Thêm bản chạy','Tăng bộ nhớ mỗi bản','Tự đặt số bản'],['More copies','More memory per copy','Manual count']),m)+'<div class="cx-crowd">'+repeatArt(n*4,i=>'<i style="--lag:'+i*35+'ms"></i>')+'</div><div class="cx-towers">'+chart+'</div><output>'+count+t(' bản chạy',' copies')+' · '+(m===1?n:3)+t(' đơn vị bộ nhớ mỗi bản',' memory units per copy')+'</output>'+dialArt('load',t('Lượng khách','Traffic'),n,6)+(m===2?dialArt('fixed',t('Số bản cố định','Fixed copies'),count,6):'')+'</div>',
 [/Horizontal Pod Autoscaling/,/Vertical Pod Autoscaling/,/Manual Scaling/][m]];
});
add('gke-batch-hpc',/Kueue manages job/,({s,t})=>{
 const done=s.done||0,width=[10,5,2][s.mode],running=Math.min(width,100-done);
 return [t('Chia việc thành nhiều lượt để chạy song song','Run batches of tasks in parallel'),
 t('Mỗi chấm là một việc. Chạm vào hàng đợi để hoàn tất nhóm màu vàng. Khi hết chỗ, các việc còn lại phải đợi lượt.','Each dot is a task. Tap the queue to finish the gold group. The rest wait for free slots.'),
 '<div class="cx-batch">'+button('advance',repeatArt(100,i=>'<i class="'+(i<done?'done':i<done+running?'busy':'')+'" style="--lag:'+i%10*40+'ms"></i>')+'<span>'+(running?t('Xong lượt này →','Finish this round →'):t('Chạy lại ↻','Restart ↻'))+'</span>','cx-grid')+'<div>'+select(t('Chỗ chạy','Slots'),'mode',['10','5','2'],s.mode)+'<strong>'+done+'/100</strong>'+t('đã xong','complete')+'<p>'+running+t(' đang chạy',' running')+' · '+(100-done-running)+t(' đang đợi',' waiting')+'</p></div></div>',
 s.mode?/Kueue manages job/:/parallelism: 10/,key=>{if(key==='advance')s.done=running?done+running:0}];
});
add('gke-multitenancy',/Namespace-per-team/,({s,t})=>{
 const a=s.a??7,b=s.b??3;
 const team=(key,n)=>'<div class="cx-room"><strong>'+t('Nhóm ','Team ')+key.toUpperCase()+'</strong><div>'+repeatArt(10,i=>'<i class="'+(i<n?'used':'')+'"></i>')+'</div>'+button(key,'＋ '+t('Nhận việc','Add work'))+' '+button(key+'sub','− '+t('Trả bớt','Release'))+'<p>'+n+' / 10 CPU</p></div>';
 return [t('Chia tài nguyên máy chủ cho từng nhóm','Allocate shared computing capacity by team'),
 t('Mỗi nhóm có khu vực và hạn mức riêng. Thử giao cho nhóm A hơn 10 phần xử lý. Phần còn trống của nhóm B vẫn được giữ lại.','Each team has its own workspace and quota. Give team A more than 10 units. Team B keeps its spare capacity.'),
 '<div class="cx-house">'+team('a',a)+team('b',b)+'</div><p class="cx-note">'+(s.warn?t('Đã chạm hạn mức của nhóm ','Quota reached for team ')+s.warn:t('Mỗi ô sáng là một phần xử lý đang dùng.','Each lit window is one occupied unit.'))+'</p>',
 /Prevent any single team/,key=>{const k=key[0],n=k==='a'?a:b;s.warn=n===10&&key===k?k.toUpperCase():'';s[k]=Math.max(0,Math.min(10,n+(key===k?1:-1)))}];
});
add('gke-storage',/Use Filestore for shared access/,({s,t})=>{
 const shared=!!s.share;
 const laptop=(i,active)=>'<div class="cx-laptop '+(active?'on':'')+'"><b>'+t('Máy ','Machine ')+i+'</b><span>'+(active?'▤ '+t('Đơn hàng','Orders'):t('Chưa kết nối','Offline'))+'</span></div>';
 return [t('Chọn nơi lưu tệp cho một máy hoặc nhiều máy dùng chung','Choose private or shared file storage'),
 t('Chạm vào ổ lưu trữ. Ổ riêng chỉ cho một máy ghi tại một thời điểm. Với Filestore, nhiều máy có thể đọc và ghi vào cùng thư mục.','Tap the drive. A single-writer disk allows one machine to write at a time. Filestore lets several machines read and write the same folder.'),
 '<div class="cx-storage"><div>'+laptop('A',true)+laptop('B',shared)+'</div><svg viewBox="0 0 400 80" aria-hidden="true"><path d="M90 0V20Q90 40 120 40H180Q200 40 200 80"/><path class="'+(shared?'':'off')+'" d="M310 0V20Q310 40 280 40H220Q200 40 200 80"/></svg>'+button('share','<i></i><b>'+(shared?'Filestore':t('Ổ riêng','Private disk'))+'</b><small>'+(shared?t('Đổi sang ổ riêng','Switch to private'):t('Chia sẻ cho cả hai','Share with both'))+'</small>','cx-drive')+'</div>',
 shared?/Use Filestore for shared access/:/Block Storage .*ReadWriteOnce/];
});
add('gke-custom-golden-image-discovery',/Golden Base Image Discovery/,({s,t})=>{
 const old=s.mode===1;
 return [t('Tìm bộ cài phù hợp với phần cứng máy chủ','Match a base image to server hardware'),
 t('Thử đổi phiên bản hoặc chạm vào chip. Skill lọc theo phiên bản chính xác, hệ điều hành và phần cứng. Ví dụ này chỉ có một bộ cài mẫu từ tài liệu.','Change the version or tap the chip. The lookup matches the exact version, operating system and hardware. This sample uses one image from the guide.'),
 '<div class="cx-board">'+select(t('Phiên bản','Version'),'mode',['1.34.1-gke.2909000','1.33'],s.mode)+'<div class="cx-circuit"><span>COS</span>'+button('gpu',s.gpu?'H100':t('Không GPU','No GPU'),'cx-cpu')+'<span>x86-64</span></div><output>'+(old?t('Phiên bản chưa được hỗ trợ.','Unsupported version.'):s.gpu?'✓ gke-1341-gke2909000-cos-125-19216-0-115-c-nvda':t('Chưa khớp mẫu. Chạm vào chip để lắp H100.','No sample match. Tap to fit the H100.'))+'</output></div>',
 old?/Warns about invalid input/:s.gpu?/Based on your setup/:/Has Accelerators/,key=>{if(key==='gpu')s.gpu=!s.gpu}];
});
add('gke-app-onboarding',/App Assessment/,({s,t})=>{
 const m=s.mode,steps=t(['Kiểm tra ứng dụng','Đóng gói','Lưu và quét gói','Chuẩn bị hai bản chạy','Đưa lên cụm máy','Kiểm tra trạng thái','Làm lại'],['Inspect app','Package app','Store and scan','Plan two copies','Deploy','Verify rollout','Restart']);
 const why=t(['Bắt đầu với ứng dụng đặt bàn.','Đã tìm thư viện, cấu hình, cổng kết nối và cách kiểm tra sức khỏe.','Ứng dụng và thư viện đã nằm chung một gói.','Gói đã vào kho và được kiểm tra.','Đã đặt giới hạn tài nguyên và cách kiểm tra từng bản.','Hai bản đang khởi động.','Cả hai bản đã sẵn sàng nhận đặt bàn.'],['Start with a booking app.','Dependencies, settings, storage needs, ports and health checks inspected.','App and dependencies packaged.','Package stored and scanned.','Resources and checks set for two copies.','Both copies are starting.','Both copies are ready for bookings.']);
 const app='<div class="cx-app"><i></i><b>'+t('Đặt bàn','Bookings')+'</b><small>'+(m===6?t('● Sẵn sàng','● Ready'):m===5?t('Đang mở…','Starting…'):m===4?t('Dự kiến','Planned'):m===3?t('✓ Đã quét','✓ Scanned'):m===2?t('Đã đóng gói','Packaged'):'v1.0')+'</small></div>';
 return [t('Đóng gói và đưa ứng dụng lên Google Cloud','Package and deploy an app on Google Cloud'),why[m],
 '<div class="cx-launch m'+m+'">'+button('step','<span class="cx-copies">'+app+(m>=4?app:'')+'</span><span>'+steps[m]+' →</span>','cx-parcel')+'<progress max="6" value="'+m+'"></progress></div>',
 [/App Assessment/,/App Assessment/,/Containerization/,/Image Management/,/Manifest Generation/,/5. Deploy/,/get_k8s_rollout_status.*parent/][m],()=>s.mode=(m+1)%7];
});
add('iam-helper-for-troubleshooting',/Access Already Granted Rule/,({s,t})=>{
 const states=t(['Đã có quyền','Chưa rõ quyền nhóm','Bị từ chối','Không được phép kiểm tra'],['Already granted','Unknown membership','Denied','Cannot inspect']);
 const results=t(['Quyền đã đúng. Dừng kiểm tra.','Không đọc được danh sách thành viên. Dừng, chưa thể kết luận.','Cần người dùng đồng ý trước khi tìm vai trò phù hợp.','Không đủ quyền kiểm tra. Dừng tại đây.'],['Access is correct. Stop here.','Cannot read group membership. Stop without guessing.','Ask before looking for suitable roles.','No permission to inspect. Stop here.']);
 return [t('Tìm nguyên nhân người dùng bị từ chối truy cập','Diagnose why access was denied'),
 t('Chạm vào phiếu để chuyển từ người gặp lỗi sang người kiểm tra. Thử đổi kết quả để xem trường hợp nào cần dừng.','Pass the ticket from the requester to the reviewer. Change the finding to see when investigation must stop.'),
 '<div class="cx-ticket '+(s.review?'review':'')+'"><div class="ai-between"><b>'+t('Yêu cầu hỗ trợ','Support ticket')+'</b><code>#403</code></div><h3>'+t('Mai · Báo cáo tháng','Mai · Monthly report')+'</h3>'+(s.review?select(t('Kết quả','Finding'),'mode',states,s.mode)+'<p>'+results[s.mode]+'</p>':'<p>'+t('Đã ghi mã lỗi và tài liệu cần mở.','Error ID and requested file recorded.')+'</p>')+button('pass',s.review?t('← Trở về người gửi','← Back to requester'):t('Chuyển cho quản trị viên →','Pass to administrator →'))+'</div>',
 s.review?[/Access Already Granted Rule/,/Unknown Access State/,/Role Discovery Gating/,/Anti-Loop/][s.mode]:/Mode 1: Requester Flow/,key=>{if(key==='pass')s.review=!s.review}];
});
add('iam-helper-for-policy-management',/IAM v2 .*Deny Policies/,({s,t})=>{
 const allow=!!s.allow,deny=!!s.deny,open=allow&&!deny;
 return [t('Kiểm tra ai được phép truy cập và ai bị chặn','Check who has access and who is blocked'),
 t('Chạm thẻ để thử cấp quyền xem, rồi bật chốt cấm của dự án. Lệnh cấm được xét trước. Đây là bản nháp minh họa, mọi thay đổi thật cần được duyệt và kiểm tra lại.','Tap the pass and try the project lock. Deny takes precedence. This is a draft. A real change needs approval and verification.'),
 '<div class="cx-access">'+button('allow','<i>MA</i><b>Mai</b><span>'+(allow?t('✓ Có thẻ xem','✓ Viewer pass'):t('＋ Thêm thẻ xem','＋ Add viewer pass'))+'</span>','cx-pass '+(allow?'valid':''))+'<div class="cx-door '+(open?'open':'')+'"><b>▥</b><i></i>'+button('deny',deny?t('Đang cấm · Gỡ chốt','Denied · Unlock'):t('Bật chốt cấm','Deny access'),'cx-bolt '+(deny?'locked':''))+'</div></div><p class="cx-note">'+(deny?t('Bị chặn bởi quy tắc cấm.','Blocked by the deny rule.'):open?t('Mai xem được báo cáo mẫu.','Mai can view the sample report.'):t('Chưa có quyền xem.','No viewer permission.'))+'</p>',deny?/regardless of any allow/:/IAM v1 .*Grants roles/];
});
add('iam-helper-for-policy-simulator',/last 90 days/,({s,t})=>{
 const revoked=s.mode===1;
 const dots=repeatArt(90,i=>'<i class="'+(revoked&&[7,36,69].includes(i)?'hit':'')+'" style="--lag:'+i*12+'ms"></i>');
 return [t('Thử thay đổi quyền để biết ai sẽ mất truy cập','Simulate permission changes before revoking access'),
 t('Chọn thay đổi dự kiến để phát lại 90 ngày hoạt động mẫu. Mỗi vạch là một ngày. Vạch đỏ cho biết báo cáo sẽ mất quyền đọc.','Choose a proposal to replay 90 sample days. Each mark is a day. Red marks show reports that would lose access.'),
 '<div class="cx-replay">'+select(t('Bản nháp','Draft'),'mode',t(['Giữ nguyên','Bỏ quyền của báo cáo','Bỏ quyền không dùng'],['No change','Remove report access','Remove unused access']),s.mode)+'<div class="cx-days '+(s.mode?'run':'')+'">'+dots+'</div><div class="ai-between"><small>−90</small><small>'+t('Hôm nay','Today')+'</small></div><p role="status">'+(s.mode===0?t('Không có thay đổi nên không cần chạy thử.','No difference. Skip the replay.'):revoked?t('Dừng · 3 lần đọc bị chặn. Giữ nguyên quyền.','Stop · 3 reads blocked. Keep current access.'):t('Không thấy lần đọc nào bị chặn. Cần xác nhận trước khi áp dụng.','No blocked reads found. Approval required before applying.'))+'</p></div>',
 [/NO-OP CHECK/,/UNSAFE .*Breakage/,/If and only if the simulation/][s.mode]];
});
add('datalineage-bigquery-asset-impact-analysis',/Direct vs. Indirect Impact/,({s,t})=>{
 const paused=!!s.paused;
 const names=t(['Bảng đơn hàng','Doanh thu ngày','Bản sao đơn hàng','Báo cáo tháng','Dự báo bán hàng'],['Orders','Daily sales','Orders copy','Monthly report','Sales forecast']);
 const note=t(['Nguồn mẫu đã xác định tại khu vực US.','Tổng hợp trực tiếp từ đơn hàng.','Bản sao giữ nguyên dữ liệu cũ.','Nhận số liệu qua bảng doanh thu ngày.','Dùng bản sao đơn hàng để dự báo.'],['Sample source located in the US.','Directly totals orders.','An exact copy stays stale.','Uses daily sales totals.','Depends on the orders copy.']);
 const item=i=>button('n'+i,'<b>'+names[i]+'</b><small>'+(i===0?(paused?t('↻ Cập nhật lại','↻ Resume'):t('Ⅱ Tạm dừng','Ⅱ Pause')):paused?(i<3?t('Trực tiếp','Direct'):t('Gián tiếp','Indirect')):t('Đang cập nhật','Updating'))+'</small>',s.mode===i?'picked':'');
 return [t('Tìm báo cáo bị ảnh hưởng khi dữ liệu nguồn thay đổi','Trace which reports depend on a data source'),
 t('Tạm dừng bảng bên trái rồi chạm vào từng nhánh để lần theo đường đi của dữ liệu. Ví dụ chỉ xét các liên kết đã tìm thấy trong khu vực đã chọn.','Pause the source on the left and explore each branch. The example covers only links found in the selected location.'),
 '<div class="cx-lineage '+(paused?'paused':'')+'"><svg viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true"><path d="M95 110C215 110 180 55 302 55H510M95 110C215 110 180 165 302 165H510"/></svg>'+item(0)+item(1)+item(2)+item(3)+item(4)+'</div><div class="cx-note"><b>'+(paused?t('4 mục bị ảnh hưởng · 2 tầng','4 affected · 2 levels'):t('Nguồn đang hoạt động','Source active'))+'</b><p>'+note[s.mode]+'</p></div>',
 s.mode===0?/Identify the Blast Radius/:s.mode===2?/EXACT_COPY/:s.mode<3?/Direct Impact .*Depth 1/:/Indirect Impact .*Depth/,key=>{s.mode=+key.slice(1);if(s.mode===0)s.paused=!s.paused}];
});
add('cloud-trace-querying',/Fetch Entire Trace Hierarchy/,({s,t})=>{
 const tasks=t(['Nhận yêu cầu','Tìm bàn trống','Ghi đặt chỗ','Gửi xác nhận'],['Receive request','Look up tables','Save booking','Send confirmation']);
 const timings=[80,1340,260,120];
 const hints=t(['Đã nhận đủ thông tin.','Truy vấn chờ phản hồi lâu nhất, chiếm 74% tổng thời gian.','Đã lưu đặt chỗ.','Đã gửi thư xác nhận.'],['Request received.','This lookup takes longest, about 74% of total time.','Booking saved.','Confirmation sent.']);
 return [t('Tìm bước khiến ứng dụng phản hồi chậm','Find the slowest part of an app request'),
 t('Trong các yêu cầu từ 1,5 giây trở lên, mở một lượt đặt bàn mất 1,8 giây. Chạm từng thanh để đối chiếu thời lượng với nhật ký mẫu của chính lượt đó.','Among requests taking at least 1.5 seconds, inspect this 1.8-second booking. Tap a bar to read its matching sample log.'),
 '<div class="dx-trace"><div class="ai-between"><b>#A18</b><span>0 ms ─── 900 ms ─── 1800 ms</span></div>'+tasks.map((name,i)=>button('trace'+i,'<span>'+name+'</span><i><em style="left:'+([0,80,1420,1680][i]/18)+'%;width:'+timings[i]/18+'%"></em></i><b>'+timings[i]+' ms</b>',i===s.mode?'selected':'')).join('')+'<output>#A18　'+hints[s.mode]+'</output></div>',s.mode?/Fetch Correlated Application Logs/:/Search Traces .*Latency/,key=>s.mode=+key.slice(5)];
});
add('cloud-run-alert-configuration',/Retest Window/,({s,t})=>{
 const job=s.mode===2,persistent=s.mode===1;
 const msg=t(['Đã ổn định sau 2 phút. Không gửi cảnh báo.','Lỗi kéo dài đủ 5 phút. Gửi cảnh báo.','Tác vụ thất bại. Gửi cảnh báo ngay.'],['Recovered after 2 minutes. No alert.','Errors persisted for 5 minutes. Send an alert.','Job failed. Alert immediately.']);
 const line=job?'M0 125H125V24H500':persistent?'M0 125L75 123L125 30L198 42L270 19L350 36L440 21L500 34':'M0 125L75 123L125 30L180 42L250 126L320 113L400 133L500 116';
 return [t('Đặt cảnh báo khi dịch vụ gặp lỗi kéo dài','Set alerts for persistent service failures'),
 t('Chạm đường biểu diễn để thử ba tình huống. Trong ví dụ theo dõi dịch vụ ngắn hạn, lỗi phải kéo dài 5 phút. Riêng một tác vụ thất bại cần báo ngay.','Tap the chart to cycle through three cases. This short-lookback service alert waits five minutes. A failed job triggers immediately.'),
 '<div class="dx-alert">'+button('cycle','<b>'+t(['Lỗi thoáng qua','Lỗi kéo dài','Tác vụ thất bại'],['Brief spike','Sustained errors','Failed job'])[s.mode]+'　↻</b><svg viewBox="0 0 500 162" aria-hidden="true"><rect x="125" y="0" width="'+(job?4:312.5)+'" height="150" fill="#ffc87117"/><path d="M0 80H500" stroke="#ffc680" stroke-dasharray="5 5"/><path class="dx-graph" d="'+line+'" fill="none" stroke="'+(s.mode?'#ff9b77':'#77eacd')+'" stroke-width="4"/><circle cx="'+(job?125:437.5)+'" cy="'+(job?24:persistent?25:129)+'" r="7" fill="white"/></svg><span class="dx-times"><small>0</small><small>'+t('2 phút','2 min')+'</small><small>'+t('7 phút','7 min')+'</small><small>'+t('8 phút','8 min')+'</small></span>')+'<output>'+msg[s.mode]+'</output></div>',job?/immediate job failure alerts/:/300s.*buffer/,()=>s.mode=(s.mode+1)%3];
});
add('gke-reliability',/minAvailable: 2/,({s,t})=>{
 const labels=t(['Khu A','Khu B','Khu C'],['Zone A','Zone B','Zone C']);
 const machines=labels.map((x,i)=>button('zone'+i,'<b>'+x+'</b><svg viewBox="0 0 140 95" aria-hidden="true"><path d="M10 83V30L70 8L130 30V83Z" fill="#2c4b69"/>'+repeatArt(3,j=>'<rect x="30" y="'+(32+16*j)+'" width="80" height="12" rx="3" fill="#172333"/><circle cx="41" cy="'+(38+16*j)+'" r="3"/>')+'</svg><small>'+(s.down===i?t('Đang bảo trì','Maintenance'):t('Đang phục vụ','Serving'))+'</small>',s.down===i?'down':'')).join('');
 return [t('Giữ ứng dụng hoạt động khi bảo trì máy chủ','Keep an app running during maintenance'),
 t('Chạm một khu để tạm ngưng phục vụ rồi thử ngưng thêm khu khác. Ví dụ này yêu cầu ít nhất hai bản luôn sẵn sàng khi bảo trì có kế hoạch.','Tap a zone for maintenance, then try taking another offline. This example requires at least two available copies during planned work.'),
 '<div class="dx-zones">'+machines+'</div><div class="cx-note" role="status">'+(s.blocked?t('Hoãn bảo trì thêm. Hãy mở lại khu đang tạm ngưng trước.','Maintenance deferred. Bring the offline zone back first.'):s.down==null?t('3/3 bản đang nhận đơn','3/3 copies serving'):t('2/3 bản đang nhận đơn · Chạm lại để mở khu','2/3 serving · Tap again to restore'))+'</div>',
 s.down==null?/Distribute pods across zones/:/minAvailable: 2/,key=>{const i=+key.slice(4);s.blocked=s.down!=null&&s.down!==i;if(!s.blocked)s.down=s.down===i?null:i}];
});
add('gke-backup-dr',/Backup for GKE/,({s,t})=>{
 const names=t(['Cấu hình ứng dụng','Tệp dữ liệu','Thông tin bí mật'],['App configuration','Data files','Secrets']);
 const picked=[true,s.files,s.secrets],count=picked.filter(Boolean).length;
 const sheets=names.map((x,i)=>i===0?'<span>✓　'+x+'</span>':button(i===1?'files':'secrets',(picked[i]?'✓　':'＋　')+x,picked[i]?'in':'')).join('');
 const stack=names.map((x,i)=>picked[i]?'<div style="--lag:'+i*100+'ms">'+x+'</div>':'').join('');
 return [t('Chọn dữ liệu cần sao lưu và khôi phục thử','Choose what to back up and test recovery'),
 t('Backup for GKE mặc định chỉ lưu cấu hình. Chọn thêm từng mục, rồi khôi phục thử trong môi trường riêng để xem có gì trở lại.','Backup for GKE saves configuration by default. Select optional items and try restoring to an isolated test environment.'),
 '<div class="dx-backup"><div>'+sheets+'</div><div class="dx-archive '+(s.test?'restored':'')+'">'+stack+'<b>'+count+'/3　'+(s.test?t('Đã khôi phục thử','Test restore'):t('Trong bản sao','In backup'))+'</b></div></div><div class="cx-note">'+button('test',s.test?t('Chỉnh bản sao ↻','Edit backup ↻'):t('Khôi phục thử →','Test restore →'))+'</div>',
 s.test?/Validate the restore/:/BOTH DEFAULT TO/,key=>{if(key==='test')s.test=!s.test;else{s[key]=!s[key];s.test=false}}];
});
add('music-video-subtitle-generator',/Shotlist Timeline/,({t})=>{
 const phrases=t(['Phố vừa lên đèn','Gió lùa qua tóc','Mình đi bên nhau','Đến khi trời sáng'],['City lights come on','Wind in my hair','We walk as one','Until the sun rises']);
 const lines=phrases.map((line,i)=>'<button type="button" data-lyric="'+i+'">'+line+'</button>').join('');
 const sky='<svg viewBox="0 0 760 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><circle cx="575" cy="110" r="74" fill="#ffdf9e"/>'+repeatArt(42,i=>'<circle cx="'+(i*113%760)+'" cy="'+(i*41%178)+'" r="'+(i%3*.55+.55)+'" fill="#fff7d9"/>')+'<g class="lyr-city">'+repeatArt(28,i=>{
  const y=128+Math.round(Math.sin(i*9)*35)+i%3*21;
  return '<g transform="translate('+(i*34-50)+' '+y+')"><rect width="32" height="208" fill="'+(i%2?'#24203d':'#171932')+'"/>'+repeatArt(12,j=>'<rect x="'+(5+j%3*9)+'" y="'+(8+13*Math.floor(j/3))+'" width="4" height="6" fill="'+((i*7+j)%5<2?'#ffd693':'#463d5c')+'"/>')+'</g>'
 })+'</g><path fill="#0d1026" d="M0 262L760 215V300H0Z"/><path stroke="#ed9178" stroke-width="3" d="M0 282L760 232"/></svg>';
 const html='<div class="lyr"><div class="lyr-screen">'+sky+'<small>♪　'+t('VIDEO LỜI BÀI HÁT','LYRIC VIDEO')+'</small><div class="lyr-words"></div></div><div class="lyr-controls"><button type="button" class="lyr-play"></button><button type="button" class="lyr-audio"></button><span class="lyr-time"></span></div><div class="lyr-strip"><div>'+repeatArt(96,i=>'<i style="height:'+Math.round(20+65*Math.abs(Math.sin(i*2.38))*(1-i%6/8))+'%"></i>')+'</div><input type="range" min="0" max="11999" step="1" aria-label="'+t('Vị trí trong bài','Song position')+'"></div><div class="lyr-lines">'+lines+'</div></div>';
 return [t('Tạo video có lời bài hát chạy theo nhạc','Turn a song into a lyric video'),
 t('Bạn đưa nhạc và lời bài hát. MiniMax canh chữ theo câu hát và chuyển cảnh theo nhịp. Bật nhạc mẫu hoặc chạm vào một câu để xem ngay đoạn đó.','Give MiniMax a song and lyrics. It times the words to the vocals and cuts on the beat. Turn on the sample music or tap a line to jump to it.'),
 html,/Rhythm & Beat Matching/,null,stage=>mountLyrics(stage,t,phrases)];
});
function mountLyrics(stage,t,phrases){
 if(!stage.querySelector)return;
 const get=x=>stage.querySelector('.lyr-'+x),play=get('play'),audio=get('audio'),screen=get('screen'),words=get('words'),track=stage.querySelector('.lyr-strip input'),time=get('time');
 const lines=[...stage.querySelectorAll('[data-lyric]')];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let playing=!reduced,pos=0,last=performance.now(),prev=-1,context=null;
 const notes=[261.63,329.63,392,493.88,440,392,329.63,293.66,329.63,392,523.25,493.88,440,392,293.66,261.63];
 function sound(beat){
  if(!context||context.state!=='running'||!playing||document.hidden)return;
  const now=context.currentTime;
  for(const [freq,volume] of [[notes[beat],.075],[notes[beat-beat%4]/2,.045]]){
   const tone=context.createOscillator(),gain=context.createGain();
   tone.frequency.value=freq;gain.gain.setValueAtTime(0,now);
   gain.gain.linearRampToValueAtTime(volume,now+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,now+.65);
   tone.connect(gain).connect(context.destination);tone.start(now);tone.stop(now+.67);
  }
 }
 function draw(){
  const beat=Math.floor(pos/750),line=Math.floor(beat/4);
  if(prev!==beat){
   if(prev<0||Math.floor(prev/4)!==line){
    words.replaceChildren(...phrases[line].split(' ').map(word=>{const el=document.createElement('span');el.textContent=word;return el}));
    screen.dataset.shot=line;
    lines.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===line)));
   }
   [...words.children].forEach((w,i)=>w.classList.toggle('sung',i===beat%4));
   sound(beat);prev=beat;
  }
  track.value=Math.floor(pos);
  time.textContent='0:'+String(Math.floor(pos/1000)).padStart(2,'0')+' / 0:12';
  if(!reduced)get('city').style.transform='translateX('+(-pos/12000*48)+'px)';
 }
 function loop(now){
  if(!stage.isConnected||!stage.contains(screen)){
   context?.close();return;
  }
  if(playing&&!document.hidden&&stage.getClientRects().length)pos=(pos+Math.min(120,Math.max(0,now-last)))%12000;
  last=now;draw();requestAnimationFrame(loop);
 }
 function labels(){
  play.textContent=playing?t('Ⅱ　Tạm dừng','Ⅱ　Pause'):t('▶　Phát','▶　Play');
  audio.textContent=context?t('♫　Tắt nhạc','♫　Mute'):t('♫　Bật nhạc mẫu','♫　Play sample music');
 }
 function seek(ms){pos=ms;prev=-1;last=performance.now();draw()}
 lines.forEach((b,i)=>b.onclick=()=>seek(i*3000));
 track.oninput=()=>seek(+track.value);
 play.onclick=()=>{playing=!playing;labels();if(playing)seek(pos)};
 audio.onclick=async()=>{
  if(context){context.close();context=null;labels();return}
  try{
   context=new AudioContext();await context.resume();playing=true;labels();seek(Math.floor(pos/750)*750);
  }catch{context?.close();context=null;audio.textContent=t('Không thể bật âm thanh','Audio unavailable')}
 };
 labels();draw();requestAnimationFrame(loop);
}
add('remotion-best-practices',/Router for all Remotion skills/,({s,t})=>{
 const names=t(['Vẽ tuyến đường','Cắt đoạn phim','Gắn phụ đề','Xuất MP4'],['Draw a route','Trim footage','Add captions','Export MP4']);
 const note=t(['Mở hướng dẫn bản đồ để vẽ tuyến và điểm dừng.','Mở hướng dẫn xử lý video trong trình duyệt.','Mở hướng dẫn làm phụ đề theo lời nói.','Chỉ xuất tệp khi người dùng yêu cầu rõ ràng.'],['Use the map guide for routes and stops.','Use the guide to browser media processing.','Use the captions guide for timed text.','Only export on explicit request.']);
 const icons=['<path d="M6 32C42 32 4 8 34 8"/><circle cx="6" cy="32" r="3"/><circle cx="34" cy="8" r="3"/>','<path d="M8 32L32 6M8 6L32 32"/><circle cx="8" cy="32" r="5"/><circle cx="8" cy="6" r="5"/>','<rect x="3" y="7" width="34" height="26" rx="4"/><path d="M8 23H20M24 23H31M8 28H31"/>','<path d="M20 4V26M11 17L20 26L29 17M5 25V35H35V25"/>'];
 return [t('Tìm hướng dẫn Remotion cho từng việc dựng phim','Find the guide for the edit'),
 t('Chạm vào công cụ trên bàn dựng. Skill này chọn hướng dẫn phù hợp và giữ lại các chỉnh sửa của bạn.','Choose a tool on the editing desk. This skill routes the request to a guide while preserving your edits.'),
 '<div class="ex-tools">'+names.map((n,i)=>button('tool'+i,'<svg viewBox="0 0 40 40" aria-hidden="true">'+icons[i]+'</svg>'+n,i===s.mode?'selected':'')).join('')+'</div><div class="ex-guide"><b>Remotion '+['Maps','Multimedia','Captions','Render'][s.mode]+'</b><p>'+note[s.mode]+'</p></div>',
 [/For static maps/,/achieving multimedia tasks/,/When working with Captions/,/Only render if/][s.mode],key=>s.mode=+key.slice(4)];
});
add('remotion-elements',/Element adapted and previewed/,({s,t})=>{
 const m=s.mode;
 const actions=t(['Mở thư viện','Kiểm tra trước khi thêm','Thêm vào khung đầu','Đổi màu tiêu đề','Làm lại'],['Open library','Preview changes','Add at frame zero','Change title color','Start over']);
 const hints=t(['Dự án có sẵn, chưa có tiêu đề.','Đã chọn tiêu đề từ thư viện tin cậy.','Dự kiến thêm một tệp tiêu đề và phông chữ. Dự án chưa thay đổi.','Đã sao chép tiêu đề vào dự án. Chạm vào chữ để chỉnh.','Bản xem trước đã dùng màu mới. Bản gốc trong thư viện được giữ nguyên.'],['Existing project with no title.','A title from a trusted library is selected.','One title file and font would be added. No changes yet.','Copied into the project. Tap the title to edit.','New color previewed. The library original is unchanged.']);
 return [t('Thêm tiêu đề có thể chỉnh sửa vào phim','Add an editable title to a film'),hints[m],
 '<div class="ex-element">'+button('advance',landscape+(m?'<strong>'+t('Ngày mới','New day')+'</strong>':'')+'<span>'+actions[m]+' →</span>','ex-copy phase'+m)+'<div class="ex-lane"><small>00:00</small>'+(m>=3?'<b>Aa　'+t('Tiêu đề','Title')+'</b>':'')+'</div></div>',
 [/Install an Element library/,/Get the Element page URL/,/Repeat until the dry run/,/inserts the Element at frame 0/,/Adapt the text/][m],()=>s.mode=(m+1)%5];
});
// Google Skills. All examples use local data.
add('cloud-monitoring-notification-channels-configuration',/Adding a Channel to an Existing Alert Policy/,({s,t})=>{
 const destinations=['Email','SMS','Slack'],active=s.route??[true,false,true];
 const routes=destinations.map((name,i)=>{
  const y=50+i*100,d='M112 150 C260 150 260 '+y+' 420 '+y;
  return '<path d="'+d+'" stroke="'+(active[i]?'#5bbcb9':'#425268')+'"/>'+(active[i]?'<path class="gs-pulse" pathLength="100" d="'+d+'" stroke="#b2fff2" style="animation-delay:-'+i*.46+'s"/>':'');
 }).join('');
 return [t('Chọn nơi nhận cảnh báo khi trang web gặp sự cố','Choose where website alerts go'),t('Bấm vào điện thoại, hộp thư hoặc Slack để thêm hoặc bỏ nơi nhận. Đường sáng cho biết cảnh báo sẽ đi đâu.','Tap the phone, inbox or Slack to connect or disconnect it. Follow the light to see who would get the alert.'),
 '<div class="gs-alert"><strong><svg viewBox="0 0 100 78" aria-hidden="true"><path d="M4 54h24l11-32 15 47 10-25h32" fill="none" stroke="#ffb172" stroke-width="4" stroke-linejoin="round"/></svg>'+t('Trang web ngừng phản hồi','Website unresponsive')+'</strong><svg viewBox="0 0 420 300" preserveAspectRatio="none" fill="none" stroke-width="2" aria-hidden="true">'+routes+'</svg><div>'+destinations.map((n,i)=>'<button aria-pressed="'+active[i]+'" data-act="'+i+'"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+['<rect x="2" y="6" width="28" height="20" rx="4"/><path d="M3 8l13 10L29 8"/>','<rect x="8" y="2" width="16" height="28" rx="3"/><path d="M14 26h4"/>','<path stroke-width="5" stroke-linecap="round" d="M11 4v12m10 0v12M4 21h9m6-10h9"/>'][i]+'</svg>'+n+'<i>'+(active[i]?'✓':'+')+'</i></button>').join('')+'</div></div><output>'+ (active.some(Boolean)?t('Nơi nhận trong bản cấu hình mẫu','Destinations in this preview')+' · '+destinations.filter((_,i)=>active[i]).join(' + '):t('Chưa có ai nhận cảnh báo. Chọn một nơi nhận.','No recipients yet. Choose a destination.'))+'</output>',/Adding a Channel to an Existing Alert Policy/,k=>{active[k]=!active[k];s.route=active}];
});
add('google-cloud-filestore-nfs-browser',/Filestore NFS File Browser/,({s,t})=>{
 const files=['/shop/orders.log','/shop/delivery.log','/backup/store.tar.gz'],i=s.mode;
 const lines=[[t('Nhận đơn','Order received'),t('Đã thanh toán','Paid'),t('Đã đóng gói','Packed')],[t('Đang lấy hàng','Collecting parcel'),t('Không tìm thấy địa chỉ','Address not found'),t('Chờ xác nhận','Awaiting confirmation')]];
 const preview=i===2?'<div class="gs-archive">▤<b>store.tar.gz · 84 MB</b>'+t('Tệp nén. Chỉ xem thông tin tệp.','Compressed file. Metadata only.')+'</div>':lines[i].map((l,j)=>'<p class="'+(s.find&&i===1&&j===1?'gs-hit':'')+'"><time>09:0'+(j+3*i)+'</time>'+l+'</p>').join('');
 return [t('Tìm lỗi trong kho tệp mà không sửa bản gốc','Find an error without editing shared files'),t('Mở từng tệp hoặc bấm kính lúp để tìm lý do đơn hàng bị chậm. Bạn chỉ xem một đoạn ngắn của tệp.','Open a file or use the magnifier to find out why delivery stalled. Only a short excerpt is shown.'),
 '<div class="gs-browser"><header>☁　Filestore　 /　'+t('Chỉ đọc','Read only')+button('find','⌕　'+t('Tìm lỗi giao hàng','Find delivery error'))+'</header><nav>'+files.map((f,j)=>'<button aria-pressed="'+(i===j)+'" data-act="'+j+'">'+f+'</button>').join('')+'</nav><article><b>'+files[i].split('/').pop()+'</b>'+preview+'</article></div>',i===2?/Binary Protection/:s.find?/File Pattern & Content Grep/:/Chunked File Reading/,k=>{s.find=k==='find';s.mode=s.find?1:+k}];
});
add('agent-platform-prompt-management',/Managing Prompts via Agent Platform SDK/,({s,t})=>{
 const who=['An','Linh','Minh'][s.mode],before=t('Xin chào ','Hello '),after=s.short?'!':t('! Hôm nay mình có thể giúp gì cho bạn?','! How can I help today?');
 return [t('Dùng lại một mẫu lời chào cho nhiều khách hàng','Reuse a greeting for different customers'),t('Chọn phiên bản đã lưu rồi bấm vào tên khách trong mẫu. Xem câu hoàn chỉnh mà AI sẽ nhận.','Choose a saved version and change the customer name in the template. See the assembled text sent to the AI.'),
 '<div class="gs-letter"><div>▧　'+t('Lời chào đã lưu','Saved greeting')+select(t('Phiên bản','Version'),'version',[t('1 · Ngắn','1 · Short'),t('2 · Có câu hỏi','2 · With question')],s.short?0:1)+'</div><p>'+before+select(t('Tên khách','Customer'),'mode',['An','Linh','Minh'],s.mode)+after+'</p></div><div class="gs-message"><small>'+t('Sau khi điền tên','With name filled in')+'</small><p>'+before+'<b>'+who+'</b>'+after+'</p></div>',s.short?/Versions are supported/:/Populate template variables/,k=>{if(k==='version')s.short=!s.version}];
});
add('bigquery-search',/AI\.SEARCH/,({s,t})=>{
 const topics=[t('Giao trễ','Late delivery'),t('Chi phí cao','High costs'),t('Hàng dễ vỡ','Fragile items')];
 const reviews=[t('Hẹn thứ Hai mà thứ Sáu mới tới.','Due Monday, arrived Friday.'),t('Tiền vận chuyển bằng nửa giá món hàng.','Postage cost half as much as the item.'),t('Mở hộp ra thì quai cốc đã gãy.','The mug handle snapped in transit.'),t('Đợi mãi vẫn chưa thấy bưu kiện.','Still waiting for my parcel.'),t('Phụ thu làm tổng tiền tăng gấp đôi.','Extra fees doubled the total.'),t('Chiếc đĩa đến nơi đã nứt đôi.','My plate arrived cracked in two.')];
 const m=s.mode,order=x=>[x,x+3,(x+1)%3,(x+2)%3,(x+1)%3+3,(x+2)%3+3];
 const old=s.previousOrder??[0,1,2,3,4,5];
 return [t('Tìm phản hồi cùng ý dù khách dùng từ khác','Find feedback by meaning, even with different wording'),t('Đổi chủ đề trong ô tìm kiếm. BigQuery đưa những câu gần ý nhất lên đầu sau khi kiểm tra dữ liệu đã sẵn sàng.','Change the search topic. BigQuery checks that the data is ready, then puts the closest matches first.'),
 '<div class="gs-search">'+select(t('Tìm theo ý','Search by meaning'),'mode',topics,m)+'<small>✓ '+t('Đã lập chỉ mục 100%','100% indexed')+'</small></div><div class="gs-results">'+order(m).map((n,j)=>'<div style="--from:'+(old.indexOf(n)-j)*100+'%"><span>'+(j+1)+'</span>“'+reviews[n]+'”</div>').join('')+'</div>',/smaller is closer/,()=>{s.previousOrder=order(m)}];
});
// Local previews. These controls never access devices, tickets or cloud accounts.
const oxTop=label=>'<div class="ox-top"><i></i><i></i><i></i>'+label+'</div>';
const oxSwitch=(key,text,on)=>'<button data-act="'+key+'" aria-pressed="'+!!on+'" class="ox-switch">'+text+'<i></i></button>';
add('orca-emulator',/booted Apple Simulator/,({s,t})=>{
 const beach=s.beach;
 return [t('Thử ứng dụng iPhone khi xoay màn hình','Test an iPhone app in both orientations'),t('Bấm ảnh để đổi cảnh, rồi bấm mũi tên xoay trên điện thoại. Xem ảnh và tiêu đề tự sắp lại cho vừa màn hình.','Tap the photo to change the view. Rotate the phone to see the image and title fit the new screen.'),
 '<div class="ox-orbit"><div class="ox-ios '+(s.turn?'ox-wide':'')+'"><div class="ox-notch"></div>'+button('beach',landscape+'<span>'+ (beach?t('Chiều trên đồi','Evening hills'):t('Đồi xanh','Green hills'))+'</span>','ox-photo '+(beach?'ox-sunset':''))+button('turn','⟳ '+t('Xoay máy','Rotate'),'ox-rotate')+'</div></div>',/hardware buttons, rotation/];
});
add('orca-emulator-android',/Android device and emulator control/,({s,t})=>{
 const launched=s.mode>0,allowed=s.mode===2;
 return [t('Thử xem ứng dụng Android làm gì khi bạn từ chối quyền','Test how an Android app handles denied permissions'),t('Chạm vào máy ảnh và chọn có cho dùng camera hay không. Đây là điện thoại minh họa, máy ảnh thật luôn tắt.','Tap the camera and decide whether to allow access. This illustrated phone never uses your camera.'),
 '<div class="ox-droid"><div>09:41　<span>▴ ▴ ▴　▰</span></div>'+
 (!launched?button('open','<i></i>'+t('Máy ảnh','Camera'),'ox-camera'):s.mode===1?'<article>'+t('Cho phép ứng dụng chụp ảnh?','Allow this app to take photos?')+button('allow',t('Khi dùng ứng dụng','While using the app'))+button('deny',t('Từ chối','Deny'))+'</article>':allowed?'<div class="ox-lens">'+landscape+'<b>⌜　　 ⌝<br>⌞　　 ⌟</b></div>'+button('reset',t('Đã mở máy ảnh · Thử lại','Camera open · Retry')):'<article>⊘<br>'+t('Chưa có quyền chụp ảnh.','Camera permission denied.')+button('open',t('Xin quyền lại','Ask again'))+'</article>')+'</div>',/runtime permissions/,k=>s.mode=({open:1,allow:2,deny:3,reset:0})[k]];
});
add('orca-computer-use',/orca computer/,({s,t})=>{
 const done=s.done;
 return [t('Để Orca thao tác ở cửa sổ khác trong lúc bạn viết','Let Orca work in a background window while you write'),t('Bấm vào dấu sao trong cửa sổ phía sau. Orca đánh dấu tệp trong khi con trỏ soạn thảo vẫn ở trang trước.','Click the star in the rear window. Orca marks the file while your writing cursor stays in front.'),
 '<div class="ox-desk"><div class="ox-rear">'+oxTop(t('Tệp gần đây','Recent files'))+button('done',(done?'★ ':'☆ ')+t('Kế hoạch.pdf','Plan.pdf'),'ox-star')+'<span class="ox-pointer">➤</span><small>'+(done?t('Đã đánh dấu','Starred'):t('Chưa đánh dấu','Not starred'))+'</small></div><div class="ox-paper">'+oxTop(t('Bạn đang viết','You are writing'))+'<h3>'+t('Ghi chú cuộc họp','Meeting notes')+'</h3><p>'+t('Tuần này nhóm mình','This week our team')+'<i></i></p></div></div>',/keyboard and pointer/];
});
add('orca-plugin-authoring',/app, terminal, and icon themes/,({s,t})=>{
 const themes=['#89d9ff','#ffa679','#a9e2b5'],labels=[t('Biển','Ocean'),t('Nắng','Sunset'),t('Rừng','Forest')];
 return [t('Tạo giao diện mới cho Orca và xem thử ngay','Build and preview an Orca theme'),t('Chọn màu trên bảng pha màu. Xem cả cửa sổ Orca đổi theo, rồi bấm vào biểu tượng thanh bên để thử bảng công cụ mới.','Select a swatch to recolor Orca, then tap the sidebar icon to test a custom panel.'),
 '<div class="ox-theme" style="--ox:'+themes[s.mode]+'">'+oxTop('Orca　/　'+labels[s.mode])+'<div><aside>'+button('panel','◫ '+t('Công cụ','Tools'))+(s.panel?'<p>☑ '+t('Việc hôm nay','Today')+'<br>◷ '+t('Lịch hẹn','Schedule')+'</p>':'')+'</aside><article><strong>Aa</strong><b>'+t('Bảng màu','Palette')+'</b><div>'+themes.map((c,i)=>'<button aria-label="'+labels[i]+'" aria-pressed="'+(s.mode===i)+'" data-act="'+i+'" style="background:'+c+'">'+(s.mode===i?'✓':'')+'</button>').join('')+'</div></article></div></div>',s.panel?/sidebar panels/:/app, terminal, and icon themes/,k=>k==='panel'?s.panel=!s.panel:s.mode=+k];
});
add('orca-cli',/Orca-managed worktrees/,({s,t})=>{
 const m=s.mode;
 return [t('Giao một bản sao cho AI thử sửa, giữ nguyên bản chính','Give AI a separate copy to work on'),t('Bấm vào nhánh tách ra để giao bản thử cho Codex. Bấm tiếp vào bản xem trước để so sánh hai trang.','Tap the branch to hand a separate copy to Codex. Open the preview to compare both pages.'),
 '<div class="ox-fork"><div>'+oxTop(t('Bản chính','Original'))+landscape+'<b>'+t('Khám phá','Explore')+'</b></div><svg viewBox="0 0 120 130" aria-hidden="true"><path d="M0 26 Q60 26 60 65 T120 104" fill="none" stroke="#79e1da" stroke-width="3" stroke-dasharray="6 6"/></svg>'+button('next',m===0?'⑂　'+t('Tách bản thử cho Codex','Branch for Codex'):m===1?'◉　'+t('Codex đã sửa · Xem thử','Codex edited · Preview'):oxTop(t('Bản thử · Đặt lại','Preview · Reset'))+landscape+'<b>'+t('Khám phá','Explore')+'</b>',m===2?'ox-alt':'ox-branch')+'</div>',m===2?/how a local/:/child worktree/,()=>s.mode=(m+1)%3];
});
add('orca-jira',/Jira issue work/,({s,t})=>{
 const m=s.mode,lanes=[t('Cần làm','To do'),t('Đang làm','In progress'),t('Đã xong','Done')];
 return [t('Cập nhật tiến độ công việc trên bảng Jira','Move work across a Jira board'),t('Bấm trực tiếp vào thẻ để bắt đầu, rồi đính kèm bản sửa và lời nhắn khi hoàn tất.','Tap the ticket to start it, then attach the proposed fix and a note when done.'),
 '<div class="ox-board">'+lanes.map((l,i)=>'<section><b>'+l+'</b>'+(m===i?button('move','<small>◆　WEB-42</small>'+t('Sửa nút đặt hàng','Fix checkout button')+'<strong>'+[t('Bắt đầu →','Start →'),t('Gắn bản sửa và hoàn tất →','Attach fix and finish →'),t('↗ #18 · Đã sửa nút<br>↺ Thử lại','↗ #18 · Button fixed<br>↺ Retry')][i]+'</strong>','ox-ticket'):'')+'</section>').join('')+'</div>',m===2?/completion comment/:/workflow transitions/,()=>s.mode=(m+1)%3];
});
add('jira-tickets',/saved Jira connections/,({s,t})=>{
 const titles=[t('Sửa ảnh sản phẩm','Fix the product photo'),t('Đổi lịch giao hàng','Move the delivery date')],m=s.mode;
 return [t('Chọn đúng nhóm trước khi cập nhật phiếu Jira','Choose the correct Jira site before updating a ticket'),t('Hai nhóm có cùng mã việc. Chọn một nhóm rồi đánh dấu đã xem. Chuyển sang nhóm kia để kiểm tra phiếu nào thay đổi.','Two teams use the same ticket number. Pick a team and mark its ticket reviewed, then check the other team.'),
 '<div class="ox-sites">'+select(t('Kết nối Jira','Jira site'),'mode',[t('Cửa hàng','Store'),t('Vận chuyển','Delivery')],m)+'<article><small>◆　OPS-14</small><h3>'+titles[m]+'</h3>'+oxSwitch('read',t('Đã xem','Reviewed'),s['site'+m])+'</article></div>',/explicit site ID/,k=>{if(k==='read')s['site'+m]=!s['site'+m]}];
});
for(const key of ['orca-linear','linear-tickets']){
 add(key,/parented/,({s,t})=>{
 const children=[t('Viết lời chào','Write a welcome message'),t('Chọn ảnh bìa','Choose a cover photo'),t('Kiểm tra trên điện thoại','Test on a phone')];
 return [t('Tách một việc lớn thành các việc con trong Linear','Break a Linear ticket into smaller tasks'),t('Bấm dấu cộng trên việc chính. Đánh dấu từng việc con để xem phần còn lại.','Tap the plus on the parent ticket. Check off its children to see what remains.'),
 '<div class="ox-tree">'+button('add','<small>◉　WEB-08</small><b>'+t('Làm trang chào mừng','Build the welcome page')+'</b><span>'+(s.mode<3?'＋':'↺')+'</span>')+children.slice(0,s.mode).map((name,i)=>button(i,(s['child'+i]?'☑　':'◯　')+name,s['child'+i]?'ox-checked':'')).join('')+'<output>'+ (s.mode?t('Đã xong ','Completed ')+children.slice(0,s.mode).filter((_,i)=>s['child'+i]).length+' / '+s.mode:t('Chưa có việc con','No subtasks yet'))+'</output></div>',/parented/,k=>{if(k==='add'){s.mode=(s.mode+1)%4;if(!s.mode)for(let i=0;i<3;i++)s['child'+i]=false}else s['child'+k]=!s['child'+k]}];
 });
}
add('gke-cost-analysis',/GKE Cost Analysis/,({s,t})=>{
 const jobs=[t('Cửa hàng','Store'),t('Báo cáo','Reports'),t('Kho ảnh','Photos')],used=[25,80,50],cost=[120,60,20],m=s.mode;
 return [t('Tìm phần nào của ứng dụng đang tốn tiền máy chủ','Find which part of your app costs the most to run'),t('Bấm từng phần của hóa đơn mẫu. Với chế độ Autopilot này, bạn trả theo lượng đã đặt trước dù ứng dụng dùng ít hơn.','Tap a section of this sample bill. This Autopilot example charges for requested capacity even if actual use is lower.'),
 '<div class="ox-bill"><div class="ox-receipt"><small>Google Cloud　·　Autopilot</small><h3>$200</h3>'+jobs.map((j,i)=>'<button data-act="'+i+'" aria-pressed="'+(m===i)+'" style="--bill:'+cost[i]/1.2+'%">'+j+'<b>$'+cost[i]+'</b></button>').join('')+'</div><div><strong>'+jobs[m]+'</strong><div class="ox-meter" style="--used:'+used[m]+'%"><b>'+used[m]+'%</b></div>'+t('Đang dùng ','Using ')+used[m]+t('% lượng xử lý đã đặt trước.','% of requested processing power.')+'</div></div>',/Autopilot Pricing/,k=>s.mode=+k];
});
add('google-cloud-storage-fuse',/Fit Gate/,({s,t})=>{
 const m=s.share?2:s.native?1:0;
 const answer=[t('Mở kho ảnh như một thư mục với FUSE','Mount the photos as a folder with FUSE'),t('Đọc trực tiếp từ đám mây','Read directly from the cloud'),t('Dùng Filestore để tránh ghi đè khi sửa chung','Use Filestore for shared edits with file locking')][m];
 return [t('Chọn cách mở tệp đám mây phù hợp với ứng dụng','Choose how your app accesses cloud files'),t('Thử đổi cách ứng dụng dùng ảnh. Đường đi của tệp sẽ đổi theo nhu cầu đọc và sửa chung.','Change how the app uses photos. Watch the file route change for direct reads or shared editing.'),
 '<div class="ox-storage"><div class="ox-route"><span>☁</span><i></i><b>'+['<svg viewBox="0 0 80 64"><path fill="#d39343" d="M4 9h26l9 9h36v37H4z"/><path fill="#ffe6ab" d="M12 20h56v30H12z"/><path fill="#ffc66d" d="M4 27h72l-5 30H9z"/></svg>','<svg viewBox="0 0 80 64"><path d="M6 32h62M48 12l20 20-20 20" fill="none" stroke="#86e4cb" stroke-width="7"/></svg>','<svg viewBox="0 0 80 64"><path d="M25 32V21a15 15 0 0 1 30 0v11" stroke="#b7cfe3" stroke-width="6" fill="none"/><rect x="15" y="27" width="50" height="33" rx="7" fill="#efbd78"/><circle cx="40" cy="43" r="5" fill="#173c53"/></svg>'][m]+'</b><i></i><span>▣</span></div><h3>'+answer+'</h3>'+oxSwitch('native',t('Ứng dụng đọc được đường dẫn đám mây','App accepts cloud paths'),s.native)+oxSwitch('share',t('Nhiều người cần khóa tệp khi sửa chung','Shared edits require a file lock'),s.share)+'</div>',[/continue to Step 2/,/Native reads, no mount/,/Shared .*mutable/][m]];
});
add('gke-networking',/Pod CIDR sizing rule/,({s,t})=>{
 const n=s.large?4:8;
 return [t('Ước tính số máy chủ vừa với dải địa chỉ mạng','See how many servers fit in one address range'),t('Bấm vào một máy để đổi sức chứa của mỗi máy. Với cùng 1.024 địa chỉ, mỗi máy càng cần nhiều địa chỉ thì càng ít máy kết nối được.','Tap a server to change the capacity per machine. With 1,024 addresses available, larger allocations leave room for fewer servers.'),
 '<div class="ox-address"><b>GKE Standard　·　1 024 IP</b><div style="--cols:'+(n/2)+'">'+Array.from({length:n},(_,i)=>button('large','<small>0'+(i+1)+'</small><i></i><strong>'+(1024/n)+' IP</strong>')).join('')+'</div><output>'+n+t(' máy × tối đa ',' servers × up to ')+(s.large?110:48)+t(' nhóm ứng dụng mỗi máy',' pods per server')+'</output></div>',s.large?/maxPodsPerNode=110/:/maxPodsPerNode=48/];
});
add('managed-airflow-dag-authoring',/General Airflow Best Practices/,({s,t})=>{
 const runs=s.runs??[0,1,0,0,0],day=s.day??1;
 return [t('Chạy lại báo cáo ngày mà không đếm trùng đơn hàng','Rerun a daily report without double-counting orders'),t('Bấm một ngày trên lịch để chạy báo cáo. Bấm lại ngày đó và so số lần chạy với số đơn đã ghi.','Click a date to run its report. Repeat that date and compare runs with recorded orders.'),
 '<div class="ox-calendar"><header>'+t('Đơn hàng tháng 5','May orders')+'<b>'+runs.reduce((a,n,i)=>a+(n?[12,27,15,19,23][i]:0),0)+t(' đơn',' orders')+'</b></header><div>'+runs.map((r,i)=>button(i,'<b>'+(12+i)+'</b>'+(r?'<i>✓</i>':'<i>＋</i>')+'<small>'+(r?[12,27,15,19,23][i]+t(' đơn',' orders'):'—')+'</small>',i===day?'ox-today':'')).join('')+'</div><output>'+t('Ngày ','May ')+(day+12)+' · '+t('Đã chạy ','Runs ')+runs[day]+' · '+(runs[day]>1?t('Cập nhật cùng một báo cáo, tổng đơn giữ nguyên.','Updated the same report. Total unchanged.'):t('Đã ghi báo cáo.','Report saved.'))+'</output></div>',/Idempotency/,k=>{s.day=+k;runs[k]++;s.runs=runs}];
});
add('gke-cluster-autoscaler',/Scale-up blockers/,({s,t})=>{
 const count=s.jobs??4,limit=s.more?3:2,n=Math.min(Math.ceil(count/2),limit),waiting=Math.max(0,count-2*n);
 return [t('Xem khi nào hệ thống tự thêm máy chủ','See when the system adds a server'),t('Bấm thêm việc vào hàng chờ. Mỗi máy mẫu nhận hai việc. Khi hết chỗ, thử tăng giới hạn để máy mới nhận phần còn lại.','Queue another job. Each sample server holds two jobs. When full, raise the limit to let a new server take the waiting work.'),
 '<div class="ox-cap"><div>'+Array.from({length:3},(_,i)=>'<article class="'+(i<n?'ox-on':'')+'"><b>'+ (i>=limit?t('Đã chạm giới hạn','Limit reached'):t('Máy ','Server ')+(i+1))+'</b>'+[0,1].map(j=>'<span>'+(i<n&&i*2+j<count?t('Việc ','Job ')+(i*2+j+1):'—')+'</span>').join('')+'</article>').join('')+'</div>'+button('queue',count===6?t('↺ Làm lại','↺ Reset'):t('＋ Thêm việc','＋ Queue job'))+'<output>'+waiting+t(' việc đang chờ',' waiting')+'</output>'+oxSwitch('more',t('Cho phép tối đa 3 máy','Allow up to 3 servers'),s.more)+'</div>',/max-nodes/,k=>{if(k==='more')s.more=!s.more;else if(count===6){s.jobs=1;s.more=false}else s.jobs=count+1}];
});
add('developer-device-platform-device-streaming',/Device Streaming/,({s,t})=>{
 const m=s.mode;
 return [t('Mượn điện thoại Android từ xa để xem trên máy tính','View a remote Android phone on your computer'),t('Chọn chiếc Pixel còn trống, xác nhận rồi mở màn hình từ xa. Phiên thật có tính phí. Hình minh họa này không đặt máy.','Choose the available Pixel, confirm and open the remote screen. Real sessions cost money. This preview never books a device.'),
 '<div class="ox-stream"><div>'+(m?'<div class="ox-pixel">'+(m>=2?landscape:'<span>●</span>')+'</div>Pixel 8 · Android 14':button('go','<div class="ox-pixel"><span>●</span></div>Pixel 8 · Android 14','ox-handset'))+'</div><i class="'+(m===3?'ox-linked':'')+'"></i><div class="ox-monitor">'+(m===3?landscape:'')+'<small>'+[t('Máy còn trống','Available'),t('Phiên thật sẽ tính phí. Tiếp tục minh họa?','Real sessions are billed. Continue preview?'),t('Máy đã sẵn sàng','Device active'),t('Đang xem từ xa','Viewing remotely')][m]+'</small>'+button('advance',[t('Chọn Pixel 8','Choose Pixel 8'),t('Xác nhận minh họa','Confirm preview'),t('Kết nối','Connect'),t('Trả máy','Release device')][m])+(m===1?button('cancel',t('Hủy','Cancel')):'')+'</div></div>',[/Check Device Availability/,/Explicit User Confirmation Required/,/state.*ACTIVE/,/Viewing the Device Screen/][m],k=>s.mode=k==='cancel'?0:(m+1)%4];
});
{
// Illustrations use fictional, in-memory records. No network requests or credentials.
add('google-analytics-admin-api-basics',/Manage property data retention/,({s,t})=>{
 const items=[t('Trang bán hàng','Shop site'),t('Ứng dụng','App')],m=s.mode,weeks=s['keep'+m]?14:2;
 return [t('Chọn thời gian giữ dữ liệu cho từng trang và ứng dụng','Set a retention period for each site and app'),t('Chọn một nguồn trong Google Analytics rồi bấm dải lịch. Các tháng sáng màu là dữ liệu sự kiện được giữ trong ví dụ.','Choose a Google Analytics property, then tap the calendar strip. Lit months represent retained event data.'),
 '<div class="ad7-history">'+select(t('Nguồn dữ liệu','Property'),'mode',items,m)+button('keep',Array.from({length:14},(_,i)=>'<i style="--h:'+(26+(i*39)%72)+'%;--d:'+i*24+'ms" class="'+(14-i<=weeks?'lit':'')+'"></i>').join('')+'<strong>'+weeks+t(' tháng',' months')+' ↔</strong>')+'<small>'+t('14 tháng trước','14 months ago')+'</small><small>'+t('Hiện tại','Now')+'</small></div>',/Manage property data retention/,k=>{if(k==='keep')s['keep'+m]=!s['keep'+m]}];
});
add('google-publisher-tag-migrate-to-setconfig',/collapseDiv/,({s,t})=>{
 const empty=s.empty;
 return [t('Đổi cách cài quảng cáo mà vẫn giữ đúng bố cục trang','Migrate ads without changing the page layout'),t('Bấm vào quảng cáo để thử lúc không có nội dung. Đổi sang cấu hình mới và kiểm tra khoảng trống có thu lại như cũ không.','Tap the ad to simulate no fill. Switch to the new configuration and check that the gap still closes.'),
 '<div class="ad7-news">'+button('new',s.new?t('✓ Cấu hình mới · Đổi lại','✓ New settings · Switch back'):t('Cấu hình cũ · Chuyển sang mới','Old settings · Migrate'))+'<h3>'+t('Nhật báo ven biển','Coastal Daily')+'</h3><hr><b>'+t('Đường ven biển mở lại vào sáng nay','Coastal road reopens this morning')+'</b>'+button('empty',empty?t('＋ Hiện quảng cáo','＋ Restore ad'):t('QUẢNG CÁO　×','ADVERTISEMENT　×'),empty?'ad7-folded':'ad7-space')+'<div></div><output>'+ (empty?t('Đã thu khoảng trống','Empty space collapsed'):t('Có quảng cáo','Ad filled'))+' · '+(s.new?'ON_NO_FILL':'collapseEmptyDivs()')+'</output></div>',/Collapse empty divs \(on no fill\)/];
});
add('google-mobile-ads-android-migrate-to-next-gen',/Next-Gen SDK/,({s,t})=>{
 const m=s.mode;
 return [t('Thay bộ quảng cáo cũ trong ứng dụng Android','Replace the ad library in an Android app'),t('Bấm linh kiện trong điện thoại để thay bộ cũ, nối lại phần hiển thị rồi kiểm tra ứng dụng có lắp ráp được không.','Tap the part inside the phone to replace the old library, reconnect the display and check the build.'),
 '<div class="ad7-chip"><div class="ad7-glass">'+(m===3?t('✓ Ứng dụng đã tạo được','✓ App builds successfully'):t('Màn hình quảng cáo','Ad display'))+'</div><i class="'+(m>=2?'lit':'')+'"></i>'+button('next','<small>'+(m?'Next-Gen':'Google Mobile Ads')+'</small>'+[t('Thay bộ cũ','Replace library'),t('Nối lại màn hình','Reconnect display'),t('Kiểm tra bản dựng','Check build'),t('↺ Làm lại','↺ Reset')][m])+'</div>',[/Replace .*play-services-ads/,/Refactor the codebase/,/Verify and Build/,/successful clean build/][m],()=>s.mode=(m+1)%4];
});
add('data-manager-api-event-ingestion',/IngestEventsRequest/,({s,t})=>{
 const m=s.mode;
 return [t('Kiểm tra đơn hàng trước khi ghi nhận vào quảng cáo','Check a purchase before recording an ad conversion'),t('Bấm vào hóa đơn để kiểm tra, gửi mẫu rồi tra kết quả. Mã biên nhận chỉ cho biết Google đã nhận yêu cầu.','Tap the receipt to validate, simulate sending and check the outcome. A receipt ID only confirms that Google received the request.'),
 '<div class="ad7-slip">'+button('next','<small> #028　·　'+t('ĐƠN HÀNG MẪU','SAMPLE ORDER')+'</small><h3>'+t('Túi vải','Canvas bag')+'　× 1</h3><b>180.000 ₫</b><hr><strong>'+[t('Kiểm tra đơn','Check order'),t('Hợp lệ · Gửi thử','Valid · Simulate upload'),t('Đã nhận #A8 · Tra sau 30 phút','Received #A8 · Check after 30 min'),t('✓ Đã ghi nhận · Làm lại','✓ Processed · Reset')][m]+'</strong>')+'</div>',[/Support Validation/,/without actually uploading/,/at least 30 minutes/,/Retrieve Request Status/][m],()=>s.mode=(m+1)%4];
});
add('data-manager-api-setup',/Data Manager API Setup/,({s,t})=>{
 const m=s.mode;
 return [t('Chuẩn bị máy để kết nối Google Data Manager','Prepare a computer for Google Data Manager'),t('Bấm từng đầu cắm đang sáng. Cần bật dịch vụ, xác minh tài khoản và cài công cụ trước khi kết nối. Ví dụ không dùng thông tin đăng nhập.','Tap the lit plug to enable the service, authenticate and install the tools. No credentials are used.'),
 '<div class="ad7-patch"><strong>Google Data Manager</strong><div>'+[t('Dịch vụ','Service'),t('Tài khoản','Account'),t('Công cụ','Tools')].map((l,i)=>'<button data-act="plug'+i+'" '+(i===m?'':'disabled')+' class="'+(i<m?'live':'')+'"><i></i>'+l+'</button>').join('')+'</div>'+(m===3?button('reset',t('✓ Đã sẵn sàng · Rút dây','✓ Ready · Unplug')):t('Đã nối ','Connected ')+m+'/3')+'</div>',[/Enable the API/,/Generate Application Default/,/Install Client/,/Install Client/][m],k=>s.mode=k==='reset'?0:m+1];
});
add('google-ads-api-quickstart',/retrieve campaigns/,({s,t})=>{
 const m=s.mode;
 return [t('Lấy danh sách chiến dịch đầu tiên từ Google Ads','Read your first Google Ads campaign list'),t('Mở khóa tài khoản mẫu, chọn cách kết nối rồi lấy danh sách. Không có chiến dịch thật nào bị thay đổi.','Unlock the sample account, choose a connection and read its campaigns. Live campaigns stay untouched.'),
 '<div class="ad7-ads"><header>Google Ads　/　'+t('Cửa hàng Mây','May Store')+'</header>'+(m===0?button('go','▣　'+t('Xác minh tài khoản mẫu','Verify sample account')):m===1?select(t('Kết nối bằng','Connect with'),'lang',['Python','Java','REST'],s.lang||0)+button('go',t('Lấy chiến dịch ↓','Fetch campaigns ↓')):'<p>●　'+t('Tìm kiếm mùa hè','Summer search')+'</p><p>●　'+t('Ra mắt túi vải','Bag launch')+'</p>'+button('go','↺ '+['Python','Java','REST'][s.lang||0]))+'</div>',[/Obtain Google Ads API Credentials/,/Choose Your Integration Strategy/,/retrieve campaigns/][m],k=>{if(k==='go')s.mode=(m+1)%3}];
});
add('google-ads-api-mcp-setup',/Google Ads MCP Server/,({s,t})=>{
 const m=s.mode;
 return [t('Kết nối trợ lý AI với Google Ads để hỏi về tài khoản','Connect an AI assistant to Google Ads'),t('Bấm đầu nối trong khung trò chuyện rồi hỏi thử. Lần tra đầu trả về mã tài khoản. Muốn biết tên, trợ lý phải tra tiếp.','Tap the connector and ask the assistant. The first lookup returns IDs. A second query gets the account name.'),
 '<div class="ad7-chat"><small>✦　'+t('Trợ lý của bạn','Your assistant')+'</small>'+(m?'<p>✓ Google Ads</p>':'')+(m>=2?'<p>'+t('Bạn có quyền xem tài khoản 123 456 7890.','You can access account 123 456 7890.')+'</p>':'')+(m===3?'<p>'+t('Tên tài khoản là Tiệm Mây.','The account is May Store.')+'</p>':'')+button('next',[t('⊕ Kết nối Google Ads mẫu','⊕ Connect demo Google Ads'),t('Tôi xem được tài khoản nào?','Which accounts can I access?'),t('Tài khoản đó tên gì?','What is its name?'),t('Ngắt kết nối','Disconnect')][m])+'</div>',[/Install and Verify/,/list_accessible_customers/,/customer IDs only/,/search_search/][m],()=>s.mode=(m+1)%4];
});
add('ios-app-growth-developer',/iOS Universal Links/,({s,t})=>{
 const m=s.mode;
 return [t('Mở đúng sản phẩm trong ứng dụng khi khách bấm liên kết','Open a product directly in the iPhone app'),t('Chạm vào liên kết trong tin nhắn, rồi đặt hàng thử để xem ứng dụng ghi nhận lượt mua.','Tap the link in the message, then try a purchase to see the app record it.'),
 '<div class="ad7-iphone"><small>09:41　　　　▮▮▮</small>'+(m?'<h3>'+t('Tiệm Mây','May Store')+'</h3><div class="ad7-tote">M</div><b>'+t('Túi vải xanh','Blue tote')+'</b>':'<p>'+t('Mẫu túi bạn thích đã có hàng rồi!','Your favorite bag is back!')+'</p>')+button('next',['may.example/tui-xanh ↗',t('Mua thử','Try purchase'),t('✓ Đã ghi nhận 1 lượt mua · ↺','✓ 1 purchase recorded · ↺')][m])+'</div>',m===2?/Conversion Tracking/:/Deep Linking/,()=>s.mode=(m+1)%3];
});
add('google-ads-api-account-diagnostics',/lost opportunities due to ad rank/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm lý do quảng cáo bỏ lỡ lượt hiển thị','See why ads miss chances to appear'),t('Mỗi ô là một cơ hội hiển thị. Bấm vào phần màu cam hoặc tím để tìm lý do quảng cáo không xuất hiện.','Each square is a chance to appear. Tap the orange or purple group to investigate missed impressions.'),
 '<div class="ad7-share"><div>'+[55,30,15].map((n,i)=>button(i,'<span>'+Array.from({length:n},(_,k)=>'<i style="--d:'+k*8+'ms"></i>').join('')+'</span>'+[t('Đã hiện','Shown'),t('Ngân sách','Budget'),t('Thứ hạng','Rank')][i]+' '+n+'%',m===i?'pick':'')).join('')+'</div><output>'+[t('Quảng cáo xuất hiện 55 lần trên 100 cơ hội.','The ad appeared in 55 of 100 opportunities.'),t('30 lần bị bỏ lỡ vì giới hạn chi tiêu. Kiểm tra ngân sách chiến dịch.','30 opportunities lost to budget. Check the spending cap.'),t('15 lần do thứ hạng thấp. Kiểm tra giá thầu và độ phù hợp của quảng cáo.','15 opportunities lost to rank. Check the bid and ad relevance.')][m]+'</output></div>',/analyze impression share metrics/,k=>s.mode=+k];
});
add('data-manager-api-audience-ingestion',/remove specific users/,({s,t})=>{
 const people=['An','Mai','Vy','Nam','Hà','Minh'],mask=s.mask??19;
 return [t('Thêm hoặc gỡ từng người khỏi nhóm quảng cáo','Add or remove people from an ad audience'),t('Chạm vào từng chân dung mẫu để thay đổi nhóm. Dấu tích cho biết ai đang nằm trong danh sách.','Tap a sample portrait to change membership. Check marks show who is in the audience.'),
 '<div class="ad7-faces">'+people.map((p,i)=>'<button data-act="'+i+'" aria-pressed="'+!!(mask&(1<<i))+'" style="--skin:'+['#b77255','#d5926b','#f2c394'][i%3]+';--shirt:hsl('+i*60+' 48% 54%)"><i></i>'+p+(mask&(1<<i)?' ✓':' ＋')+'</button>').join('')+'</div><center>'+t('Nhóm hiện có ','Audience size ')+people.filter((_,i)=>mask&(1<<i)).length+'/6</center>',/remove specific users/,k=>s.mask=mask^(1<<k)];
});
add('data-manager-api-troubleshooting',/record_indices/,({s,t})=>{
 const m=s.mode;
 return [t('Gửi lại đúng đơn bị lỗi, tránh gửi trùng cả danh sách','Retry only the order that failed'),t('Chạm vào dấu lỗi trong bảng kết quả rồi sửa bản ghi. Chỉ gửi lại đến nơi đã từ chối đơn.','Tap the error in the delivery report, correct the record and retry only the failed destination.'),
 '<div class="ad7-log"><table><thead><tr><th>'+t('Đơn','Order')+'</th><th>Google Ads</th><th>Analytics</th></tr></thead><tbody>'+[1,2,3].map(i=>'<tr><td>#00'+i+'</td><td>'+(i===2?button('next',[t('✕ Sai ngày','✕ Invalid date'),t('Sửa ngày','Fix date'),t('Gửi lại','Retry'),t('✓ Đã nhận · ↺','✓ Received · ↺')][m]):'✓')+'</td><td>✓</td></tr>').join('')+'</tbody></table><output>'+[t('1 lần gửi lỗi','1 failed delivery'),'31/02 → 28/02',t('Chỉ đơn #002 → Google Ads','Only #002 → Google Ads'),t('Đã nhận đủ. Không gửi lại các đơn thành công.','All received. Successful deliveries were left alone.')][m]+'</output></div>',/Resend only the/,()=>s.mode=(m+1)%4];
});

}
{
// Illustrations of Google Agent Platform and Agents CLI. All sample records stay local.
const ga7Choice=(k,label,on,cls='')=>'<button type="button" data-act="'+k+'" class="'+cls+'" aria-pressed="'+!!on+'">'+label+'</button>';
const ga7Repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
add('agent-platform-tuning',/Validation Split Confirmation/,({s,t})=>{
 const cases=['☂','☀','❄','☀','☂','❄','☀','☂','☀','❄'];
 return [t('Dạy AI bằng ví dụ và dành riêng một phần để kiểm tra','Teach AI with examples and keep a separate test set'),t('Chạm một thẻ thời tiết để dành thẻ đó cho bài kiểm tra. Trong ví dụ chia 90/10 này, AI chỉ học từ chín thẻ còn lại.','Tap a weather card to keep it for the test. In this 90/10 split, AI learns only from the other nine.'),
 '<div class="ga7 ga7-deck"><div>'+cases.map((c,i)=>ga7Choice(i,'<b>'+c+'</b><small>'+[t('Mưa','Rain'),t('Nắng','Sunny'),t('Tuyết','Snow')]['☂☀❄'.indexOf(c)]+'</small>',i===s.mode)).join('')+'</div><output>'+t('9 thẻ để học　·　1 thẻ kiểm tra','9 for training　·　1 for validation')+'　<b>'+cases[s.mode]+'</b></output></div>',/permission to split the training dataset/,k=>s.mode=+k];
});
add('agent-platform-tuning-management',/Getting Details for a Specific Job/,({s,t})=>{
 const jobs=[t('Dịch thực đơn','Menu translations'),t('Gắn nhãn ảnh','Photo labels'),t('Đọc hóa đơn','Invoice reading')],m=s.mode;
 return [t('Xem AI nào đang học và AI nào đã học xong','Check which AI models are still training'),t('Bấm một dòng trong sổ theo dõi để xem trạng thái và bộ dữ liệu của lần huấn luyện đó.','Select a training run to see its status and the data it uses.'),
 '<div class="ga7 ga7-job">'+jobs.map((j,i)=>ga7Choice(i,'<i class="ga7-job'+i+'"></i>'+j+'<small>#0'+(i+1)+'</small>',i===m)).join('')+'<output><b>'+[t('Đang học','Training'),t('Đang chờ','Queued'),t('Đã xong','Completed')][m]+'</b>　'+[t('1.200 món ăn','1,200 dishes'),t('800 bức ảnh','800 photos'),t('950 hóa đơn','950 invoices')][m]+'</output></div>',/Getting Details for a Specific Job/,k=>s.mode=+k];
});
add('agent-platform-rag-engine-management',/Retrieving Contexts/,({s,t})=>{
 const rows=[[t('Bao lâu được đổi hàng?','How long do I have to exchange an item?'),t('Trong vòng 14 ngày sau khi nhận hàng.','Within 14 days of delivery.')],[t('Có cần hóa đơn không?','Do I need a receipt?'),t('Cần hóa đơn hoặc mã đơn hàng.','Bring a receipt or your order number.')],[t('Đổi ở đâu?','Where can I exchange it?'),t('Tại mọi cửa hàng trong hệ thống.','At any of our branches.')]];
 return [t('Tra câu trả lời ngay trong tài liệu của cửa hàng','Find the answer in the store handbook'),t('Chọn câu hỏi. Trang quy định sẽ tô sáng đúng đoạn chứa câu trả lời.','Pick a question to highlight the passage that answers it.'),
 '<div class="ga7 ga7-library"><div>'+rows.map(([q],i)=>ga7Choice(i,q,i===s.mode)).join('')+'</div><article><strong>'+t('Quy định đổi hàng','Exchange policy')+'</strong>'+rows.map(([,r],i)=>'<p class="'+(s.mode===i?'ga7-mark':'')+'">'+(i+1)+'. '+r+'</p>').join('')+'</article></div>',/Retrieving Contexts/,k=>s.mode=+k];
});
add('agent-platform-model-registry',/Describing a Model/,({s,t})=>{
 const m=s.mode;
 return [t('Tra lại từng phiên bản của cùng một AI','Look up different versions of one AI model'),t('Mở từng gáy hồ sơ để xem phiên bản đó nhận diện được những loại trái cây nào.','Open a binder to see which fruit that version recognizes.'),
 '<div class="ga7 ga7-catalog">'+ga7Repeat(3,i=>ga7Choice(i,'<b>0'+(i+1)+'</b><i></i>',m===i))+'<article><small>'+t('Phân loại trái cây · Bản ','Fruit sorter · Version ')+(m+1)+'</small><div>'+['🍎','🍊','🍐'].slice(0,m+1).join(' ')+'</div><strong>'+[t('Táo','Apples'),t('Táo và cam','Apples and oranges'),t('Táo, cam và lê','Apples, oranges and pears')][m]+'</strong></article></div>',/VERSION_ID/,k=>s.mode=+k];
});
add('agent-platform-inference',/Agent Platform GenAI Inference Skill/,({s,t})=>{
 const m=s.mode;
 return [t('Đặt câu hỏi cho AI và xem câu trả lời','Ask an AI model a question'),t('Chạm vào câu hỏi để gửi thử cho Gemini. Đây là câu trả lời minh họa, không phát sinh chi phí.','Tap a question to try Gemini. These sample replies incur no charges.'),
 '<div class="ga7 ga7-chat"><strong>✦　Gemini</strong><div>'+[t('Thủ đô Nhật Bản là gì?','What is the capital of Japan?'),t('Viết “cảm ơn” bằng tiếng Nhật','Say “thank you” in Japanese')].map((q,i)=>ga7Choice(i,q,m===i)).join('')+'</div><output>'+[t('Thủ đô Nhật Bản là Tokyo.','The capital of Japan is Tokyo.'),'ありがとう · Arigatō'][m]+'</output></div>',/Gemini Models/,k=>s.mode=+k];
});
add('agent-platform-eval-flywheel',/Optimize & Iterate/,({s,t})=>{
 const m=s.mode,sets=[[70,90],[95,65],[95,90]],out=[t('Lần đầu · AI còn bỏ sót thông tin.','Baseline · The AI misses details.'),t('Đủ ý hơn, nhưng nhiều câu trả lời sai hơn.','More complete, but less accurate.'),t('Đủ ý hơn và giữ được độ chính xác ban đầu.','More complete with the original accuracy intact.')];
 return [t('Kiểm tra xem sửa một lỗi có làm AI mắc lỗi khác','Check if a fix makes another answer worse'),t('Bấm các bản sửa trên biểu đồ. Mỗi lần đều dùng cùng bộ câu hỏi và so cả hai tiêu chí.','Compare the revisions on the chart. Each one uses the same questions and both measures.'),
 '<div class="ga7 ga7-plot"><div>'+sets.map((pair,i)=>ga7Choice(i,pair.map(v=>'<i style="height:'+v+'%">'+v+'</i>').join('')+'<span>'+(i?t('Bản sửa ','Fix ')+i:t('Bản gốc','Original'))+'</span>',m===i)).join('')+'</div><small>'+t('Đủ ý','Completeness')+'　 /　'+t('Chính xác','Accuracy')+'</small><output>'+out[m]+'</output></div>',/no other metric regressed/,k=>s.mode=+k];
});
add('agent-platform-endpoint-management',/Traffic Splitting/,({s,t})=>{
 const n=s.cut??2;
 return [t('Chia lượt hỏi giữa AI hiện tại và bản mới','Split questions between two AI versions'),t('Bấm vào một chấm để đặt vạch chia. Các chấm xanh lá đi đến bản mới, các chấm xanh dương đến bản cũ.','Tap a dot to move the split. Green requests go to the new model, blue to the original.'),
 '<div class="ga7 ga7-split"><strong>'+t('Bản mới','New')+'　'+n*10+'%</strong><strong>'+t('Bản cũ','Original')+'　'+(10-n)*10+'%</strong><div>'+ga7Repeat(10,i=>ga7Choice(i,'<i></i><small>'+(i+1)+'</small>',i<n))+'</div><output>'+n+t(' trên 10 lượt hỏi dành cho bản mới.',' of 10 requests go to the new version.')+'</output></div>',/Traffic Splitting/,k=>s.cut=+k===n-1?0:+k+1];
});
add('agent-platform-troubleshooting',/PSC Subnet Exhaustion/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm lý do trợ lý bị kẹt khi khởi động','Find out why an assistant is stuck starting up'),t('Chạm vào dãy địa chỉ để đếm chỗ còn trống. Khi tất cả đã có người dùng, trợ lý mới không có địa chỉ để kết nối.','Tap the address bank to count free slots. If every address is taken, a new assistant cannot connect.'),
 '<div class="ga7 ga7-ports">'+button('count',ga7Repeat(12,i=>'<i style="--d:'+i*45+'ms">'+(m?'✓':i+1)+'</i>'),m?'ga7-scan':'')+'<output>'+(m?t('12 địa chỉ − 12 đang dùng = 0 chỗ trống. Cần thêm địa chỉ.','12 addresses − 12 in use = 0 free. More addresses are needed.'):t('Đang chờ kết nối · Chạm để kiểm tra','Waiting to connect · Tap to inspect'))+'</output></div>',/Usable - Allocated/,()=>s.mode=1-m];
});
add('agent-platform-deploy',/Checking Deployment Status/,({s,t})=>{
 const m=s.mode;
 return [t('Kiểm tra khi nào AI sẵn sàng nhận câu hỏi','See when an AI model is ready for questions'),t('Chạm vào đồng hồ để kiểm tra từng lần. Chỉ thử gửi câu hỏi khi phiên bản mới đã được đưa vào hoạt động.','Tap the dial for one status check at a time. Send a test question only after deployment finishes.'),
 '<div class="ga7 ga7-gauge">'+button('check','<i style="--angle:'+[-50,0,52,52][m]+'deg"></i><span>'+[t('Kiểm tra','Check'),t('Đang cài · Kiểm tra lại','Deploying · Recheck'),t('Sẵn sàng · Hỏi thử','Ready · Test'),t('↺ Làm lại','↺ Restart')][m]+'</span>')+(m===3?'<output>✓ '+t('AI đã phản hồi câu hỏi thử.','The model answered the test question.')+'</output>':'')+'</div>',m===3?/Verifying Deployment/:/Checking Deployment Status/,()=>s.mode=(m+1)%4];
});
add('google-agents-cli-scaffold',/Create, enhance or upgrade/,({s,t})=>{
 const has=s.mode,ready=s.done;
 return [t('Dựng sẵn bộ tệp cho một trợ lý mới hoặc có sẵn','Set up a project around a new or existing assistant'),t('Chọn thư mục trống hoặc thư mục đã có trợ lý rồi mở nó. Tệp đã có sẽ được giữ lại.','Choose an empty folder or one with an existing assistant. Open it to see which files get added.'),
 '<div class="ga7 ga7-folder">'+select(t('Bắt đầu từ','Start with'),'mode',[t('Thư mục trống','Empty folder'),t('Trợ lý đã viết','Existing assistant')],has)+button('open','<span>'+(has?t('Trợ lý có sẵn','Existing assistant'):t('Dự án mới','New project'))+'</span>'+(ready?'<i>'+t('Cấu hình','Settings')+'</i><i>'+t('Hướng dẫn','Guide')+'</i>':'')+'<b>'+(ready?t('↺ Đóng','↺ Close'):t('Mở và chuẩn bị','Open and prepare'))+'</b>')+'</div>',has?/Hand-written agent code/:/No project:/,k=>s.done=k==='mode'?false:!ready];
});
add('google-agents-cli-observability',/See and verify telemetry/,({s,t})=>{
 const steps=[t('Đọc câu hỏi','Read question'),t('Tra đơn hàng','Look up order'),t('Soạn câu trả lời','Draft reply')],times=[120,680,200];
 return [t('Tìm xem trợ lý mất thời gian ở đâu','See which part of an answer takes longest'),t('Chọn một đoạn trên dòng thời gian một giây để xem trợ lý đang làm gì và mất bao lâu.','Tap a segment in this one-second sample trace to inspect the work and time spent.'),
 '<div class="ga7 ga7-time"><small>0 ms　 — — — — — — — — — — — — — — — — —　1 000 ms</small><div>'+times.map((v,i)=>'<button data-act="'+i+'" aria-label="'+steps[i]+'" aria-pressed="'+(s.mode===i)+'" style="flex:'+v+'">'+(i+1)+'</button>').join('')+'</div><output>'+steps[s.mode]+'　<b>'+times[s.mode]+' ms</b></output></div>',/agent, model and tool spans/,k=>s.mode=+k];
});
add('google-agents-cli-adk-code',/add a tool/,({s,t})=>{
 const ready=s.wired;
 return [t('Cho trợ lý một công cụ để tra hàng còn trong kho','Give an assistant a tool to check stock'),t('Bấm vào phích cắm của kho hàng. Xem trợ lý trả lời cùng một câu hỏi khi có và khi chưa có dữ liệu.','Tap the inventory plug. See how the same question is answered with and without stock data.'),
 '<div class="ga7 ga7-plug"><article><b>'+t('Còn áo xanh không?','Any blue shirts left?')+'</b><p>'+(ready?t('Còn 3 chiếc màu xanh.','Three blue shirts are left.'):t('Mình chưa xem được kho.','I cannot see the stock yet.'))+'</p></article>'+ga7Choice('wired','<i></i><span>'+t('Kho hàng','Stockroom')+'</span><strong>▣　▣　▣</strong>',ready)+'</div>',/add a tool/];
});
add('google-agents-cli-workflow',/Design and spec/,({s,t})=>{
 const parts=[t('Tra lịch hẹn','Read bookings'),t('Ghi nhớ sở thích','Remember preferences'),t('Hỏi trước khi đặt','Ask before booking')];
 return [t('Chốt việc trợ lý được phép làm trước khi xây dựng','Decide what your assistant can do before building it'),t('Đánh dấu các yêu cầu trên bản thiết kế trợ lý đặt lịch, rồi duyệt bản mẫu để khóa phạm vi.','Mark the requirements on the booking assistant brief, then approve the sample to lock the scope.'),
 '<div class="ga7 ga7-brief"><strong>'+t('Trợ lý đặt lịch','Booking assistant')+'</strong>'+parts.map((p,i)=>'<button data-act="'+i+'" aria-pressed="'+!!s['req'+i]+'" '+(s.approved?'disabled':'')+'>'+(s['req'+i]?'☑ ':'☐ ')+p+'</button>').join('')+button('approve',s.approved?t('✓ Đã duyệt · Sửa lại','✓ Approved · Edit'):t('Duyệt bản mẫu','Approve draft'))+'</div>',/spec approval/,k=>{if(k==='approve')s.approved=!s.approved;else if(!s.approved)s['req'+k]=!s['req'+k]}];
});
add('google-agents-cli-eval',/a passing mean/,({s,t})=>{
 const ok=s.fixed;
 return [t('Tìm câu trả lời sai dù điểm trung bình đã đạt','Spot a bad answer behind a passing average'),t('Mỗi câu phải đạt 8 điểm. Chạm vào câu thứ hai để thử sửa và chấm lại đúng hai câu đó.','Each case needs 8 points. Tap the second answer to fix it and rerun both cases.'),
 '<div class="ga7 ga7-exam"><header>'+t('Điểm trung bình','Average')+' <b>'+(ok?'9.5':'8')+'/10</b></header><p>✓　'+t('Giờ mở cửa','Opening time')+'　10/10</p>'+ga7Choice('fixed',(ok?'✓':'✕')+'　'+t('Phí giao hàng','Delivery fee')+'　'+(ok?'9':'6')+'/10',ok)+'<output>'+(ok?t('Cả hai câu đều đạt.','Both cases pass.'):t('Còn một câu dưới 8 điểm.','One case is below 8.'))+'</output></div>',/passing mean/];
});
add('google-agents-cli-deploy',/Get approval before every deploy/,({s,t})=>{
 const m=s.mode;
 return [t('Kiểm tra và duyệt trước khi đưa trợ lý lên mạng','Test and approve an assistant before release'),t('Bấm công tắc để kiểm tra, duyệt bản thử rồi gửi một câu hỏi kiểm chứng. Đây là môi trường minh họa.','Use the switch to check, approve the test release and send a verification question. This is an illustration.'),
 '<div class="ga7 ga7-console"><div>'+[t('Kiểm thử','Tests'),t('Đã duyệt','Approval'),t('Có phản hồi','Reply')].map((x,i)=>'<span><i class="'+(i<m?'ga7-lit':'')+'"></i>'+x+'</span>').join('')+'</div>'+button('toggle',[t('Chạy kiểm tra','Run tests'),t('Đạt · Duyệt bản thử','Passed · Approve test deploy'),t('Hỏi thử trợ lý','Test the assistant'),t('↺ Bắt đầu lại','↺ Start over')][m])+'</div>',m<2?/Get approval before every deploy/:/Test the deployed agent/,()=>s.mode=(m+1)%4];
});
add('google-agents-cli-publish',/Registers deployed agents/,({s,t})=>{
 const m=s.mode;
 return [t('Đưa trợ lý đã chạy vào Gemini Enterprise','Make a deployed assistant available in Gemini Enterprise'),t('Chọn trợ lý văn bản để thêm vào Gemini, rồi chạm vào tên trợ lý để thử trò chuyện. Trợ lý giọng nói chưa dùng được theo cách này.','Add the text agent to Gemini and tap its name to test it. Voice assistants cannot use this route.'),
 '<div class="ga7 ga7-publish"><header>✦　Gemini Enterprise</header>'+(m===0?button('add','＋　'+t('Thêm trợ lý văn bản','Add text assistant')):button('add','◉　'+t('Trợ lý thư viện','Library assistant')))+(m===2?'<p>'+t('Chào bạn! Bạn muốn tìm sách nào?','Hello! What book are you looking for?')+'</p>':'')+'<small>⊘　'+t('Trợ lý giọng nói','Voice assistant')+'</small></div>',m===2?/confirms it answers/:/agent is text-based/,()=>s.mode=(m+1)%3];
});

}
{
// Google data illustrations use fictional records, with a source line per interaction.
const gd7Note=(text)=>'<output class="gd7-note" aria-live="polite">'+text+'</output>';
const gd7Switch=(key,text,on,cls='')=>'<button type="button" class="'+cls+'" data-act="'+key+'" aria-pressed="'+!!on+'">'+text+'</button>';
add('bigquery-migration-metadata-extractor',/BigQuery Migration Metadata Extraction/,({s,t})=>{
 const sets=[t('Đơn hàng','Orders'),t('Khách hàng','Customers'),t('Sản phẩm','Products')],cols=[5,3,4];
 const chosen=sets.filter((_,i)=>s['set'+i]);
 return [t('Kiểm kê kho dữ liệu trước khi chuyển nhà','Inventory a warehouse before moving it'),t('Chạm vào những quyển sổ muốn kiểm kê. Chỉ tên bảng và mô tả các cột đi vào tệp nén. Các đơn hàng thật vẫn ở nơi cũ.','Tap ledgers to include them. Only table and column details go into the archive. The original orders stay put.'),
 '<div class="gd7 gd7-shelf">'+sets.map((v,i)=>gd7Switch('set'+i,'<b>'+v+'</b><small>'+cols[i]+t(' cột',' columns')+'</small>',s['set'+i])).join('')+'<div><b>ZIP</b>'+chosen.map(x=>'<small>'+x+'</small>').join('')+'</div></div>'+gd7Note(chosen.length+t(' bảng · ',' tables · ')+cols.reduce((a,n,i)=>a+(s['set'+i]?n:0),0)+t(' cột · 0 dòng dữ liệu',' columns · 0 data rows')),/Table data transfer \(out of scope\)/];
});
add('bigquery-ai-ml',/BigQuery AI & ML/,({s,t})=>{
 const forecast=s.forecast,values=[16,19,18,23,24,28,27,30,32,34];
 return [t('Dự báo lượng đơn từ những ngày đã qua','Forecast orders from past demand'),t('Bấm phần nét đứt trên biểu đồ để xem dự báo ba ngày tới. Số minh họa giúp phân biệt đơn đã nhận và đơn dự kiến.','Tap the dashed area to see a three-day forecast. This sample separates recorded orders from estimates.'),
 '<div class="gd7 gd7-chart">'+values.slice(0,7).map((n,i)=>'<div><i style="height:'+n*4+'px">'+n+'</i><small>'+(i+1)+'</small></div>').join('')+button('forecast',forecast?values.slice(7).map((n,i)=>'<div><i style="height:'+n*4+'px">'+n+'</i><small>'+(i+8)+'</small></div>').join(''):t('＋ Dự báo','＋ Forecast'))+'</div>'+gd7Note(t('Ngày 1–7 · Đơn đã nhận','Days 1–7 · Actual orders')+(forecast?t('　/　Ngày 8–10 · Dự kiến 96 đơn','　/　Days 8–10 · 96 orders forecast'):'')),/AI\.FORECAST/];
});
add('bigtable-basics',/Bigtable Basics/,({s,t})=>{
 const m=s.mode,activity=[[1,1,2,1,1,2,1,1,1,2],[2,1,1,2,3,4,6,7,8,9],[1,2,1,1,2,1,1,1,1,1],[1,1,2,2,1,2,2,1,2,2]];
 return [t('Tìm vùng dữ liệu bị truy cập dồn dập','Spot a busy area in a large table'),t('Mỗi hàng là một nhóm dữ liệu, mỗi ô là một phút. Chạm vào dải nóng nhất để xem lượng truy cập tăng thế nào.','Each strip represents a group of records, each tile one minute. Tap the hottest strip to inspect the surge.'),
 '<div class="gd7 gd7-heat">'+activity.map((a,i)=>gd7Switch(i,String.fromCharCode(i+65)+a.map((v,j)=>'<i style="--h:'+(179-17*v)+';animation-delay:'+j*45+'ms">'+v+'</i>').join(''),m===i)).join('')+'</div>'+gd7Note(String.fromCharCode(m+65)+' · '+activity[m][0]+' → '+activity[m][9]+t(' nghìn lượt/phút',' thousand reads/min')+(m===1?t(' · Tăng gấp 4,5 lần',' · 4.5× increase'):'')),/Key Visualizer/,k=>s.mode=+k];
});
add('bigquery-migration-data-exporter',/BigQuery Migration Data Exporter/,({s,t})=>{
 const fields=[t('Số lượng','Quantity'),t('Đơn giá','Unit price'),t('Thành tiền','Total')],sample=['3','12.50','37.50'],m=s.mode;
 return [t('Chuẩn bị lệnh xuất dữ liệu để giữ đúng số tiền','Prepare an export that preserves price precision'),t('Chạm vào số trên hóa đơn để xem kiểu dữ liệu sẽ được ghi trong lệnh xuất. Skill tạo tệp lệnh để bạn kiểm tra trước khi chạy.','Tap a receipt value to see how the export script will store it. The skill prepares a script for review.'),
 '<div class="gd7 gd7-slip"><div><small>№ 0048</small>'+fields.map((v,i)=>gd7Switch(i,v+'<b>'+sample[i]+'</b>',m===i)).join('')+'</div><article><b>export.sql</b><code>CAST('+['qty','price','total'][m]+' AS '+(m?'DECIMAL(10, 2)':'BIGINT')+')</code>'+ (m?t('Giữ hai chữ số sau dấu thập phân','Keep two decimal places'):t('Giữ số lượng là số nguyên','Keep quantities as whole numbers'))+'</article></div>',m?/Decimals, Numbers/:/TINYINT/,k=>s.mode=+k];
});
add('bigquery-migration-data-loader',/BigQuery Migration Data Loader/,({s,t})=>{
 const count=(s.a?12:0)+(s.b?8:0);
 return [t('Nạp tệp vào BigQuery và kiểm tra số dòng','Load files into BigQuery and check row counts'),t('Bấm để thêm hoặc bỏ từng tệp trong bản mẫu. Đối chiếu số dòng đã có với 20 dòng ở nguồn.','Tap to include or exclude each staged file in this example. Compare the total against 20 source rows.'),
 '<div class="gd7 gd7-load">'+[['a','orders',12],['b','items',8]].map(([k,label,n])=>gd7Switch(k,'<strong>'+label+'.parquet</strong><span>'+Array.from({length:n},(_,j)=>'<i style="animation-delay:'+j*30+'ms"></i>').join('')+'</span><b>BigQuery · '+(s[k]?n:0)+' / '+n+'</b>',s[k])).join('')+'</div>'+gd7Note(count+' / 20 · '+(count===20?t('Số dòng khớp','Row counts match'):t('Còn thiếu ','Missing ')+(20-count)+t(' dòng',' rows'))),/Run a row-count audit/,k=>s[k]=!s[k]];
});
add('bigquery-migration-sql-translator',/BQMS.*SQL Translator/,({s,t})=>{
 const m=s.mode;
 return [t('Đổi câu lệnh cũ sang cách viết của BigQuery','Translate an old query into BigQuery syntax'),t('Câu lệnh này điền số 0 khi chưa có giá. Chạm vào phần được gạch chân để dịch, rồi kiểm tra cú pháp trên bản mẫu.','This expression replaces a missing price with zero. Tap the underlined part to translate it, then check the sample syntax.'),
 '<div class="gd7 gd7-transfer"><small>'+(m?'BigQuery':'Oracle')+' · '+t('Bản mẫu','Preview')+'</small><div>'+button('word',m?'IFNULL':'NVL')+'(price, 0)</div>'+button('step',[t('Dịch phần gạch chân','Translate underlined term'),t('Kiểm tra cú pháp','Check syntax'),t('↺ Xem bản gốc','↺ Show original')][m])+'</div>'+gd7Note([t('Đang dùng cách viết của Oracle','Oracle expression'),t('Đã dịch · Chờ kiểm tra','Translated · Check pending'),t('✓ Cú pháp hợp lệ · Chưa chạy trên dữ liệu thật','✓ Syntax valid · No live data queried')][m]),m===2?/dry-run the result/:/Submit Query/,()=>s.mode=(m+1)%3];
});
add('bigquery-troubleshooting',/BigQuery Troubleshooting/,({s,t})=>{
 const m=s.mode,stats=[[5,5],[35,98],[8,8]],units=['GB','%','GB'],labels=[t('Dữ liệu đọc','Data read'),t('Công suất đang dùng','Capacity used'),t('Bộ nhớ','Memory')];
 return [t('Tìm lý do cùng một báo cáo hôm nay chạy chậm','Find out why the same report slowed down'),t('Chọn từng cặp thanh để so hôm qua với hôm nay. Hãy tìm phần thay đổi khi báo cáo tăng từ 8 lên 36 giây.','Inspect each pair of bars for yesterday and today. Look for what changed as the report slowed from 8 to 36 seconds.'),
 '<div class="gd7 gd7-compare">'+stats.map((a,i)=>gd7Switch(i,'<b>'+labels[i]+'</b>'+a.map((v,j)=>'<span style="--w:'+Math.round(v/(i===1?100:10)*100)+'%">'+(j?t('Nay','Today'):t('Qua','Yesterday'))+' · '+v+units[i]+'</span>').join(''),i===m)).join('')+'</div>'+gd7Note(m===1?t('98% công suất đã dùng. Các báo cáo có thể đang phải chờ nhau.','98% of capacity is busy. Reports may be waiting for one another.'):t('Không đổi giữa hai lần chạy. Hãy kiểm tra cặp khác.','No change between runs. Inspect another pair.')),m===1?/System Contention/:/comparative exercise/,k=>s.mode=+k];
});
add('spanner-graph-query-tuning',/Deduplicate converging paths/,({s,t})=>{
 const paths=[25,90,155].map(y=>'<path d="M30 '+y+' C145 '+y+' 160 90 220 90"/><circle cx="30" cy="'+y+'" r="11"/>').join('');
 return [t('Gộp những lần tra cứu trùng một người','Look up a shared destination just once'),t('Ba giao dịch cùng đến một tài khoản. Bấm vào tài khoản đích để gộp lượt tra cứu mà vẫn giữ cả ba giao dịch.','Three transfers reach the same account. Tap the destination to combine lookups while retaining all three transfers.'),
 '<div class="gd7 gd7-graph"><svg viewBox="0 0 320 180" fill="none" stroke="#92e6d3" stroke-width="3" aria-hidden="true">'+paths+(s.merge?'<path d="M220 90H320"/>':'<path d="M220 90Q250 90 320 35M220 90H320M220 90Q250 90 320 145"/>')+'</svg>'+gd7Switch('merge','<strong>AC-09</strong><br>'+(s.merge?1:3)+t(' lượt tra',' lookups'),s.merge)+'</div>'+gd7Note(t('Đã giữ đủ 3 giao dịch','All 3 transfers retained')+(s.merge?t(' · Bớt 2 lần tra',' · 2 fewer lookups'):'')),/Deduplicate converging paths/];
});
add('dbt-sf-to-bq-translator',/dbt Snowflake to BigQuery Translator/,({s,t})=>{
 return [t('Chuyển báo cáo và chỉ giữ bản mới nhất của mỗi đơn','Keep the latest order update when migrating a report'),t('Trong báo cáo này, một đơn có hai lần cập nhật. Bấm vào dấu giờ để xem quy tắc loại trùng được giữ khi chuyển sang BigQuery.','One order appears twice in this report. Tap its timestamp to see how the deduplication rule survives the move to BigQuery.'),
 '<div class="gd7 gd7-dupes"><small>Snowflake → BigQuery</small>'+[['#A7','08:10',t('Đã đặt','Placed')],['#B8','08:40',t('Đã gửi','Shipped')],['#A7','09:15',t('Đã trả tiền','Paid')]].map(([id,time,status],i)=>button('newest','<b>'+id+'</b><time>'+time+'</time>'+status,s.newest&&i===0?'gd7-old':'')).join('')+'</div>'+gd7Note(s.newest?t('2 đơn · #A7 giữ bản 09:15','2 orders · #A7 uses the 09:15 update'):t('3 dòng · #A7 xuất hiện hai lần','3 entries · #A7 appears twice')),/order by \[TIMESTAMP\] desc/];
});
add('bigquery-observability',/BigQuery Observability/,({s,t})=>{
 return [t('Xem báo cáo mất thời gian chờ hay xử lý','Separate a report’s wait time from its run time'),t('Chạm phần màu vàng trên đồng hồ để xem những báo cáo chạy cùng lúc. Màu xanh là lúc báo cáo này thực sự được xử lý.','Tap the amber interval to see what else ran during the wait. The green interval shows actual processing.'),
 '<div class="gd7 gd7-time"><div>'+gd7Switch('all',t('Chờ 18 giây','18 s waiting'),s.all)+button('go',t('Chạy 6 giây','6 s running'))+'</div><small>0 s　　　　　　　　　24 s</small>'+(s.all?'<p>'+t('Báo cáo khác dùng chung tài nguyên','Other reports sharing capacity')+'</p><i></i><i></i><i></i>':s.detail?'<p>'+t('Đọc dữ liệu 2 giây · Tổng hợp 4 giây','Read for 2 seconds · Summarize for 4 seconds')+'</p>':'<p>'+t('Xem riêng một báo cáo · Tổng 24 giây','Single report · 24 seconds total')+'</p>')+'</div>',s.all?/Diagnostic Transition Logic/:/Single-Job Point-Lookup/,k=>{s.detail=k==='go'?!s.detail:false;s.all=k==='all'?!s.all:false}];
});
add('bigquery-migration-validator',/BigQuery Migration Validator/,({s,t})=>{
 const checked=s.check;
 return [t('Tìm sai lệch bị che khuất khi tổng tiền vẫn đúng','Catch migration errors even when totals match'),t('Hai bảng đều có tổng 100. Bấm vào tổng để so từng đơn theo mã và xem hai lỗi bù trừ cho nhau.','Both tables total 100. Tap the total to compare matching orders and reveal two offsetting mistakes.'),
 '<div class="gd7 gd7-audit"><table><thead><tr><th>'+t('Đơn','Order')+'</th><th>'+t('Gốc','Source')+'</th><th>BigQuery</th><th>'+t('Chênh lệch','Difference')+'</th></tr></thead><tbody>'+[20,30,50].map((v,i)=>'<tr><th>#0'+(i+1)+'</th><td>'+v+'</td><td>'+[25,25,50][i]+'</td><td>'+(checked?['+5','−5','✓'][i]:'—')+'</td></tr>').join('')+'</tbody></table>'+button('check','100 = 100　'+(checked?t('↺ Chỉ xem tổng','↺ Totals only'):t('So từng đơn','Compare orders')))+'</div>'+gd7Note(checked?t('Hai đơn lệch 5 theo hai chiều ngược nhau.','Two orders are off by 5 in opposite directions.'):t('Tổng khớp. Chưa kiểm tra từng dòng.','Totals match. Rows not yet checked.')),checked?/Cell-by-cell values/:/offsetting errors/];
});
add('spanner-graph-schema-best-practices',/Prevent dangling edges/i,({s,t})=>{
 const people=['An','Bảo','Chi'],live=people.filter((_,i)=>!s['p'+i]);
 return [t('Giữ danh sách liên kết đúng khi xóa một hồ sơ','Keep connections consistent when a profile is removed'),t('Bấm một người để ẩn hồ sơ mẫu. Các liên kết của người đó cũng biến mất. Bấm lại để khôi phục ví dụ.','Tap a person to remove their sample profile along with its links. Tap again to reset that profile.'),
 '<div class="gd7 gd7-social"><svg viewBox="0 0 300 170" preserveAspectRatio="none" aria-hidden="true">'+[[0,1,'M150 30L45 135'],[0,2,'M150 30L255 135'],[1,2,'M45 135H255']].map(([a,b,p])=>s['p'+a]||s['p'+b]?'':'<path d="'+p+'" stroke="#79dac3" stroke-width="3"/>').join('')+'</svg>'+people.map((n,i)=>gd7Switch('p'+i,(s['p'+i]?'+ ':'')+n,!s['p'+i])).join('')+'</div>'+gd7Note(live.length+t(' hồ sơ · ',' profiles · ')+live.length*(live.length-1)/2+t(' liên kết',' links')),/Same-Node-Type Edge Exception/];
});
add('bigquery-udfs',/BigQuery User-Defined Functions/,({s,t})=>{
 const numbers=['912 345 678','(927) 456-789','938.567.890'];
 return [t('Chuẩn hóa số điện thoại bằng một quy tắc dùng lại','Format phone numbers with one reusable rule'),t('Chạm vào con dấu để bỏ dấu chấm, gạch nối và khoảng trắng rồi thêm mã nước cho cả danh sách mẫu.','Tap the stamp to remove punctuation and spaces and add a country code to every example number.'),
 '<div class="gd7 gd7-phone"><div>'+numbers.map(n=>'<p>'+(s.stamp?'<b>+84-</b>'+n.replace(/\D/g,''):n)+'</p>').join('')+'</div>'+gd7Switch('stamp',s.stamp?t('↺ Bỏ dấu','↺ Reset'):t('Đóng dấu','Stamp'),s.stamp)+'</div>'+gd7Note(t('Một quy tắc · 3 số điện thoại','One rule · 3 phone numbers')),/normalize_phone/];
});

}
{
// MiniMax • local illustrative data, no uploads or remote generation.
const mm7=(key,rx,draw)=>add(key,rx,({s,t})=>{
 const [heading,hint,body,act,anchor]=draw(s,t);
 return [heading,hint,'<div class="mm7">'+body+'</div>',anchor||rx,act];
});
const mm7Cat=(face=0)=>'<svg aria-hidden="true" class="mm7-cat mm7-face'+face+'" viewBox="0 0 150 145"><path d="M37 91Q19 66 30 22L56 37Q75 31 94 37L120 22Q132 68 113 91Q122 103 119 120C109 135 42 135 31 120Q28 105 37 91Z" fill="#ffca78" stroke="#fff4dc" stroke-width="6"/><path d="M28 67Q74 2 122 67" fill="none" stroke="#d68939" stroke-width="5" stroke-dasharray="5 12"/><g fill="#443535">'+(face===1?'<path d="M45 73l8-6 8 6m28 0 8-6 8 6" fill="none" stroke="#443535" stroke-width="5"/>':'<circle cx="53" cy="68" r="5"/><circle cx="97" cy="68" r="5"/>')+'<ellipse cx="75" cy="82" rx="7" ry="'+(face===1?10:5)+'"/></g><path d="M36 81h15m48 0h15" stroke="#f99178" stroke-width="6"/><g class="mm7-arm"><ellipse cx="114" cy="99" rx="11" ry="19" fill="#ffe0a4" stroke="#dc9248" stroke-width="2"/></g>'+(face===2?'<path class="mm7-tears" d="M49 78l-3 12m55-12 3 12" stroke="#73cdff" stroke-width="6" stroke-linecap="round"/>':face===3?'<path class="mm7-heart" fill="#de4b60" d="M75 134L53 112C41 93 65 88 75 103C85 88 109 93 97 112Z"/>':'')+'</svg>';
mm7('shader-dev',/Realistic lighting|lighting-model.md/,(s,t)=>[
 t('Chiếu sáng vật thể 3D từ nhiều hướng','Light a 3D object from different angles'),t('Bấm vào quả cầu để di chuyển đèn. Vệt sáng và bóng đổ thay đổi cùng nhau.','Tap the sphere to move the light. Watch the reflection and shadow move together.'),
 button('side','<span class="mm7-lamp"></span><span class="mm7-orb"></span><b>'+ (s.side?t('Đèn bên phải','Light on the right'):t('Đèn bên trái','Light on the left'))+'</b>','mm7-light '+(s.side?'mm7-right':''))]);
mm7('buddy-sings',/personality into voice/,(s,t)=>[
 t('Biến tính cách thú cưng thành giọng hát','Give a pet a singing voice that fits its personality'),t('Chạm vào Mơ để thử hai cá tính. Nhìn nhịp nốt nhạc và mô tả giọng hát mẫu.','Tap Mo to try two personalities. Watch the notes and compare the suggested voices.'),
 button('sing',mm7Cat(s.sing?1:0)+'<i>♫</i><i>♪</i><i>♬</i><strong>'+ (s.sing?t('Mơ tinh nghịch · Giọng cao, nhịp nhanh','Playful Mo · Bright voice, quick beat'):t('Mơ mơ màng · Giọng ấm, nhịp chậm','Dreamy Mo · Warm voice, slow beat'))+'</strong>','mm7-singer '+(s.sing?'mm7-fast':''))]);
mm7('flutter-dev',/Responsive breakpoints/,(s,t)=>[
 t('Để cùng một ứng dụng vừa với ba cỡ màn hình','Fit one app to three screen sizes'),t('Chạm vào màn hình để đổi thiết bị. Cùng sáu bức ảnh tự xếp lại theo chiều rộng.','Tap the screen to change devices. The same six photos rearrange to fit.'),
 '<button data-act="size" class="mm7-gallery" style="--n:'+(2+s.mode)+';--w:'+ [220,370,580][s.mode]+'px"><b>'+[t('Điện thoại','Phone'),t('Máy tính bảng','Tablet'),t('Máy tính','Desktop')][s.mode]+' ↔</b><span>'+Array.from({length:6},(_,i)=>'<i style="filter:hue-rotate('+i*50+'deg)">'+landscape+'</i>').join('')+'</span></button>',()=>s.mode=(s.mode+1)%3]);
mm7('minimax-pdf',/Fill form fields in an existing PDF/,(s,t)=>[
 t('Điền biểu mẫu PDF mà vẫn giữ nguyên bố cục','Fill a PDF without disturbing its layout'),t('Bấm các ô màu xanh để điền dữ liệu mẫu vào đúng chỗ.','Tap the blue fields to insert sample data into the original form.'),
 '<div class="mm7-form"><small>PDF • 01</small><h3>'+t('Phiếu tham dự','Registration')+'</h3>'+[t('Họ tên','Name'),t('Thành phố','City'),t('Số khách','Guests')].map((v,i)=>'<div>'+v+button(i,s[i]?['An','Melbourne','2'][i]:'＋ '+t('Điền','Fill'))+'</div>').join('')+'<output>'+[0,1,2].filter(i=>s[i]).length+' / 3</output></div>']);
mm7('frontend-dev',/Phase 5: Build UI/,(s,t)=>[
 t('Từ bản phác thảo đến trang giới thiệu sản phẩm','Turn a sketch into a product landing page'),t('Chạm vào trang mẫu để thêm hình, lời giới thiệu và chuyển động. Chạm lần nữa để xem khung ban đầu.','Tap the page to add artwork, copy and motion. Tap again for the wireframe.'),
 button('hero','<small>MIRA　/　01</small><b>'+t('Mang núi rừng về nhà','Bring the forest home')+'</b><i>'+t('Khám phá bộ sưu tập','Explore the collection')+' →</i>'+landscape,'mm7-web '+(s.hero?'':'mm7-wire'))]);
mm7('minimax-docx',/OVERLAY \(apply styles/,(s,t)=>[
 t('Áp mẫu trình bày cho tài liệu Word','Restyle a Word document with a template'),t('Bấm vào trang giấy để đổi đồng loạt tiêu đề, khoảng cách và kiểu chữ. Nội dung được giữ nguyên.','Click the paper to restyle headings, spacing and type without changing the text.'),
 button('style','<small>01 / 06　　DOCX</small><b>'+t('Báo cáo tháng 5','May report')+'</b><strong>'+t('Kết quả bán hàng','Sales results')+'</strong><span>'+t('Số đơn tăng 12% so với tháng trước.','Orders rose 12% from last month.')+'</span><i></i><i></i><i></i>','mm7-doc '+(s.style?'mm7-formatted':''))]);
mm7('minimax-xlsx',/Every derived value/,(s,t)=>[
 t('Tự tính lại tổng tiền khi số lượng thay đổi','Recalculate the total when quantities change'),t('Bấm vào số lượng trong bảng tính. Các ô thành tiền và tổng cộng dùng công thức nên đổi theo.','Tap a quantity. Formulas update the line totals and grand total.'),
 '<table class="mm7-sheet"><thead><tr>'+[t('Mặt hàng','Item'),t('Giá','Price'),t('Số lượng','Quantity'),t('Thành tiền','Amount')].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+[t('Sổ','Notebook'),t('Bút','Pen')].map((x,i)=>'<tr><td>'+x+'</td><td>&#36;'+[5,2][i]+'</td><td>'+button(i,(s[i]||1)+' ↻')+'</td><td>&#36;'+(s[i]||1)*[5,2][i]+'</td></tr>').join('')+'<tr><th colspan="3">'+t('Tổng cộng','Grand total')+'</th><td>&#36;'+((s[0]||1)*5+(s[1]||1)*2)+'</td></tr></tbody></table>',k=>s[k]=(s[k]||1)%5+1]);
mm7('fullstack-dev',/CreateOrderInput/,(s,t)=>[
 t('Kết nối nút đặt hàng với danh sách đơn của cửa hàng','Connect checkout to the store’s order list'),t('Bấm đặt hàng trên điện thoại. Khi hệ thống ghi nhận, đơn mới xuất hiện ở quầy.','Place an order on the phone. Once saved, it appears at the counter.'),
 '<div class="mm7-shop">'+button('pay','<span>☕</span>'+t('Đặt cà phê','Order coffee'))+'<div><b>'+t('Đơn đã nhận','Orders received')+'</b>'+Array.from({length:Math.min(3,1+s.mode)},(_,i)=>'<p>✓　#'+(102+s.mode-i)+'　'+t('Cà phê','Coffee')+'</p>').join('')+'</div></div>',()=>s.mode++]);
mm7('pptx-generator',/Plan Slide Outline/,(s,t)=>[
 t('Biến dàn ý thành bài thuyết trình PowerPoint','Turn an outline into a PowerPoint presentation'),t('Bấm vào từng dòng dàn ý để mở trang tương ứng. Trang bìa, số liệu và kết luận có bố cục riêng.','Choose an outline entry to preview its slide. Compare the cover, data and closing layouts.'),
 '<div class="mm7-outline"><div>'+[t('Trang bìa','Cover'),t('Tăng trưởng','Growth'),t('Kết luận','Summary')].map((x,i)=>button(i,x,i===s.mode?'mm7-pick':'')).join('')+'</div><article>'+[landscape+'<b>'+t('Du lịch xanh','Green travel')+'</b>','<strong>+28%</strong>'+t('lượt đặt chỗ','bookings')+'<small>02</small>','<b>'+t('Mở thêm hai tuyến','Add two routes')+'</b><small>03</small>'][s.mode]+'</article></div>',k=>s.mode=+k]);
mm7('vision-analysis',/Extracted Text/,(s,t)=>[
 t('Đọc chữ trong ảnh và tách ra thành văn bản','Extract readable text from an image'),t('Bấm tấm vé để quét. So sánh thông tin trên ảnh với chữ nhận được bên dưới.','Tap the ticket to scan it. Compare the picture with the extracted words below.'),
 namedAction7('scan',t('Đọc chữ trên vé','Read the ticket'),'<svg viewBox="0 0 420 150" aria-hidden="true"><rect width="420" height="150" rx="12" fill="#ffdd9f"/><path d="M300 0V150" stroke="#79634c" stroke-dasharray="5 5"/><g fill="#3b2925" font-family="Georgia"><text x="24" y="58" font-size="32">FESTIVAL 26</text><text x="24" y="114" font-size="23">18.05　 /　 19:30</text><text x="322" y="90" font-size="34">A12</text></g></svg>', 'mm7-ticket '+(s.scan?'mm7-scan':''))+'<output>'+(s.scan?'FESTIVAL 26 · 18.05 · 19:30 · A12':t('Chưa quét vé','Ticket not scanned'))+'</output>']);
mm7('react-native-dev',/tab navigation/,(s,t)=>[
 t('Tạo thanh chuyển trang cho ứng dụng điện thoại','Build bottom navigation for a mobile app'),t('Bấm các mục ở cạnh dưới điện thoại để chuyển giữa ảnh, nội dung đã lưu và hồ sơ.','Use the bottom tabs to switch between photos, saved items and profile.'),
 '<div class="mm7-tabs"><article>'+[landscape,'<b>♥</b>'+t('Đã lưu 3 ảnh','3 saved photos'),'<b>AN</b>'+t('Hồ sơ của An','An’s profile')][s.mode]+'</article><nav>'+[t('Ảnh','Photos'),t('Đã lưu','Saved'),t('Tôi','Me')].map((x,i)=>button(i,x,i===s.mode?'mm7-pick':'')).join('')+'</nav></div>',k=>s.mode=+k]);
mm7('gif-sticker-maker',/Default Actions/,(s,t)=>[
 t('Từ một nhân vật thành bốn nhãn dán động','Turn one character into four animated stickers'),t('Chạm từng nhãn dán để xem biểu cảm đi cùng câu chữ.','Tap a sticker to see its caption come to life.'),
 '<div class="mm7-gifs">'+[t('Chào!','Hi!'),t('Ha ha!','Haha!'),t('Hu hu!','Oh no!'),t('Yêu!','Love!')].map((x,i)=>button(i,mm7Cat(i)+x,i===s.mode?'mm7-active':'')).join('')+'</div>',k=>s.mode=+k]);
mm7('minimax-music-gen',/Basic Mode/,(s,t)=>[
 t('Biến mô tả cảm xúc thành giai điệu','Turn a mood into a melody'),t('Bấm vào sóng nhạc để nghe hai giai điệu mẫu được tổng hợp ngay trên trình duyệt. Nhịp và cao độ đổi theo cảm xúc.','Tap the waveform to hear two locally synthesized previews. Mood changes the pace and pitch.'),
 button('play','<span>'+Array.from({length:32},(_,i)=>'<i style="height:'+(25+Math.abs(Math.sin(i*(s.mode===1?.43:1.27)))*72)+'%;animation-delay:-'+i*.08+'s"></i>').join('')+'</span>▶　'+[t('Nghe thử','Preview'),t('Êm dịu · Thử nhịp nhanh','Calm · Try upbeat'),t('Rộn ràng · Thử nhịp chậm','Upbeat · Try calm')][s.mode],'mm7-wave'),
 ()=>{s.mode=s.mode===1?2:1;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 const ac=s.audio??=new AC();ac.resume().catch(()=>{});
 s.notes?.forEach(o=>o.stop());s.notes=[];
 const pace=s.mode===1?.33:.18;
 (s.mode===1?[392,330,294,262,294,330]:[392,494,587,784,659,784]).forEach((f,i)=>{
 const o=ac.createOscillator(),g=ac.createGain(),at=ac.currentTime+i*pace;
 o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.065,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+pace*1.3);o.start(at);o.stop(at+pace*1.4);s.notes.push(o);
 });}]);
mm7('android-native-dev',/48dp minimum touch targets/,(s,t)=>[
 t('Làm nút nhỏ dễ chạm hơn trên Android','Make small Android icons easier to tap'),t('Chạm vào trái tim để mở rộng vùng nhận chạm. Biểu tượng vẫn giữ kích thước cũ.','Tap the heart to expand its touch area without changing the icon itself.'),
 button('touch','<span>♥</span><strong>'+(s.touch?'48 × 48 dp ✓':'24 × 24 dp')+'</strong><small>'+(s.touch?t('Đủ rộng để chạm','Large enough to tap'):t('Vùng chạm quá nhỏ','Touch area too small'))+'</small>','mm7-hit '+(s.touch?'mm7-huge':''))]);
mm7('ios-application-dev',/Dynamic Type supported/,(s,t)=>[
 t('Giữ chữ dễ đọc khi người dùng đổi cài đặt iPhone','Keep text readable as iPhone settings change'),t('Bấm Aa để phóng chữ và mặt trăng để bật nền tối. Nội dung tự xuống dòng theo cỡ chữ.','Tap Aa to enlarge text and the moon to switch to dark mode. Text wraps to fit.'),
 '<div class="mm7-reader '+(s.night?'mm7-night':'')+'">'+button('size','Aa')+button('night',s.night?'☀ '+t('Sáng','Light'):'☾ '+t('Tối','Dark'))+'<p style="font-size:'+(s.size?29:18)+'px">'+t('Hôm nay trời trong. Mình đi dạo bên hồ nhé?','Clear skies today. Shall we walk by the lake?')+'</p></div>']);
mm7('minimax-music-playlist',/Build Taste Profile/,(s,t)=>[
 t('Lên danh sách nhạc theo sở thích của bạn','Plan a playlist around your taste'),t('Bấm đĩa nhạc bạn thích để xem tên album và ba bài hát gợi ý đổi theo.','Tap a record to change the sample album and its three suggested tracks.'),
 '<div class="mm7-vinyl">'+['Jazz','Pop'].map((x,i)=>button(i,x,i===s.mode?'mm7-spin':'')).join('')+'<article><strong>'+ (s.mode?t('Ngày nắng','Sunshine'):t('Sau giờ tan ca','After hours'))+'</strong>'+ (s.mode?t(['Nắng mới','Đi chơi','Mở cửa'],['First light','Day out','Open doors']):t(['Đèn phố','Hẻm nhỏ','Đêm muộn'],['Streetlights','Alley','Midnight'])).map((x,i)=>'<p>0'+(i+1)+'　'+x+'</p>').join('')+'</article></div>',k=>s.mode=+k]);
mm7('minimax-multimodal-toolkit',/video generate/,(s,t)=>[
 t('Từ mô tả thành ảnh, rồi thành đoạn phim','Turn words into an image, then a moving clip'),t('Chạm vào khung ngắm để tạo cảnh mẫu, rồi chạm lần nữa để xem máy quay tiến lại gần.','Tap the viewfinder for a sample image, then tap again to move the camera closer.'),
 button('movie',(s.mode?landscape:'')+'<b>'+[t('Vẽ đồi xanh dưới nắng','Draw sunlit green hills'),t('Ảnh tĩnh · Tạo phim','Still image · Make a video'),t('Đang phát · Làm lại','Playing · Restart')][s.mode]+'</b>','mm7-movie '+(s.mode===2?'mm7-pan':'')),()=>s.mode=(s.mode+1)%3]);
mm7('color-font-skill',/Color Scheme/,(s,t)=>{
 const palettes=[['#edf6f9','#006d77','#e29578'],['#fdf0d5','#780000','#669bbc'],['#000814','#ffd60a','#003566']],p=palettes[s.mode];
 return [t('Chọn màu và phông chữ cho bài thuyết trình','Pair colors and fonts for a presentation'),t('Chạm vào một bảng màu để thử ngay trên trang bìa.','Tap a swatch set to preview it on the cover.'),
 '<div class="mm7-palette"><article style="background:'+p[0]+';color:'+p[1]+';font-family:' + ['system-ui','Georgia','monospace'][s.mode]+'"><b>'+t('Ánh sáng','Light')+'</b><i style="background:'+p[2]+'"></i></article><div>'+palettes.map((set,i)=>'<button data-act="'+i+'" aria-label="'+[t('Dịu nhẹ','Calm'),t('Cổ điển','Classic'),t('Đêm','Night')][i]+'" aria-pressed="'+(i===s.mode)+'">'+set.map(c=>'<i style="background:'+c+'"></i>').join('')+'</button>').join('')+'</div></div>',k=>s.mode=+k];
});
mm7('ppt-editing-skill',/Replace each placeholder/,(s,t)=>[
 t('Thay nội dung mẫu trong PowerPoint mà vẫn giữ bố cục','Replace placeholders in a PowerPoint template'),t('Chạm vào phần tiêu đề và ảnh trống để điền nội dung. Khi không còn chỗ trống, bản mẫu đã sẵn sàng để kiểm tra.','Tap the title and image placeholders. When both are filled, the deck is ready for review.'),
 '<div class="mm7-edit">'+button('title',s.title?t('Kỳ nghỉ trên núi','Mountain break'):t('＋ Tiêu đề','＋ Title'))+button('image',s.image?landscape:t('＋ Ảnh','＋ Image'))+'</div><output>'+[s.title,s.image].filter(Boolean).length+' / 2　'+t('đã thay','replaced')+'</output>']);
mm7('design-style-skill',/Sharp & Compact/,(s,t)=>[
 t('Đổi góc bo và khoảng cách trên cả trang chiếu','Coordinate spacing and corners across a slide'),t('Chạm vào bản tin để thử bốn cách trình bày, từ gọn vuông đến bo tròn và thoáng.','Tap the bulletin to cycle through four layouts from compact to rounded and airy.'),
 '<button data-act="style" class="mm7-style" style="--r:'+ [0,6,16,35][s.mode]+'px;--p:'+(9+s.mode*5)+'px"><strong>'+[t('Vuông gọn','Compact'),t('Mềm mại','Soft'),t('Bo tròn','Rounded'),t('Thông thoáng','Airy')][s.mode]+' ↻</strong><span>'+t('Khách mới','New visitors')+'　+24%</span><span>'+t('Lượt xem','Views')+'　+37%</span></button>',()=>s.mode=(s.mode+1)%4]);
mm7('slide-making-skill',/Prevent text wrapping in titles/,(s,t)=>[
 t('Thu gọn tiêu đề dài để vừa một dòng','Fit a long slide title onto one line'),t('Chạm tiêu đề đang xuống dòng để thu chữ vừa khung, giữ nguyên biểu đồ và số trang.','Tap the wrapped title to fit it to the frame without shifting the chart or page number.'),
 '<div class="mm7-slide">'+button('fit',t('Doanh thu sáu tháng đầu năm','Revenue in the first six months'),s.fit?'mm7-fit':'')+'<div>'+[26,41,65,45,72,94].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div><small>02</small></div>']);
mm7('ppt-orchestra-skill',/repeat the same layout/,(s,t)=>[
 t('Phối nhiều bố cục để bài thuyết trình bớt lặp','Vary the layouts across a presentation'),t('Bấm vào từng trang nội dung đang giống nhau để thử bố cục khác. Trang bìa và trang kết vẫn giữ nguyên.','Tap each repeated content slide to vary its layout. The opening and closing slides stay fixed.'),
 '<div class="mm7-deck"><div>'+t('Mở đầu','Cover')+'</div>'+[0,1,2].map((n)=>button(n,'<b>0'+(n+2)+'</b><i></i><i></i><i></i>',s[n]?'mm7-layout'+n:'')).join('')+'<div>'+t('Kết luận','Summary')+'</div></div>']);

}
{
// Working examples of the decisions in mattpocock/skills.
add('grilling',/design tree/,({s,t})=>{
 const pickup=s.mode===1;
 return [t('Đặt câu hỏi tiếp theo dựa trên câu trả lời của bạn','Ask follow-up questions that depend on your decision'),t('Chọn cách nhận bánh. Đổi ý ở nhánh đầu để thấy câu hỏi phía dưới thay đổi.','Pick how to receive a cake. Changing the first branch changes the next question.'),
 '<div class="mp-branch"><b>'+t('Bạn muốn nhận bánh thế nào?','How should the cake arrive?')+'</b><div>'+[t('Giao tận nơi','Delivery'),t('Đến lấy','Pick up')].map((l,i)=>button(i,l,i===s.mode?'current':'')).join('')+'</div><span style="--x:'+(pickup?75:25)+'%"></span>'+button('answer',s.ok?(pickup?t('✓ 16 giờ tại tiệm','✓ 4 pm at the bakery'):t('✓ Giao đến nhà','✓ Deliver to my home')):(pickup?t('Đến lấy lúc 16 giờ nhé?','Pick up at 4 pm?'):t('Giao đến nhà bạn nhé?','Deliver to your home?')) )+'</div>',/reshapes the tree/,k=>{if(k==='answer')s.ok=!s.ok;else{s.mode=+k;s.ok=false}}];
});
add('grill-with-docs',/grilling.*domain-modeling/,({s,t})=>{
 const m=s.mode;
 return [t('Ghi lại quyết định ngay trong lúc trao đổi','Document decisions as you discuss a plan'),t('Trả lời câu hỏi trên trang sổ. Thử đổi thời hạn để xem cả quyết định và định nghĩa được cập nhật.','Answer in the notebook. Changing the time updates both the decision and its definition.'),
 '<div class="mp-notes"><b>'+t('Giữ chỗ trong bao lâu?','How long should a hold last?')+'</b><div>'+[10,20].map(n=>button(n,n+t(' phút',' minutes'),n===m?'current':'')).join('')+'</div><article>'+(m?t('Quyết định — Trả chỗ sau ','Decision — Release after ')+m+t(' phút nếu chưa trả tiền.',' minutes without payment.')+'<br>'+t('Giữ chỗ — Khóa ghế tạm thời trong ','Hold — Reserve a seat for ')+m+t(' phút.',' minutes.'):t('Chưa chốt thời hạn.','Time limit undecided.'))+'</article></div>',/grilling.*domain-modeling/,k=>s.mode=+k];
});
add('improve-codebase-architecture',/deepening opportunities/,({s,t})=>{
 const places=[t('Giỏ hàng','Cart'),t('Thanh toán','Checkout'),t('Hóa đơn','Invoice')];
 return [t('Tìm quy tắc bị lặp ở nhiều nơi và gom về một chỗ','Spot a repeated rule and give it one home'),t('Bấm một nhãn phí để thử gom cách tính phí giao hàng. Xem cả ba nơi cùng dùng một quy tắc.','Tap a fee label to consolidate the shipping rule. All three views now use one calculation.'),
 '<div class="mp-hub '+(s.join?'merged':'')+'"><div>'+places.map(p=>'<div>'+p+(s.join?'':button('join'+places.indexOf(p),t('Phí giao hàng','Delivery fee')) )+'</div>').join('')+'</div>'+(s.join?'<svg viewBox="0 0 600 62"><path d="M100 0Q100 27 300 60M300 0V60M500 0Q500 27 300 60" fill="none" stroke="#7ce0cc" stroke-width="2"/></svg>'+button('join',t('Một cách tính phí · ↺','One fee rule · ↺')):'')+'</div>',/deepening opportunities/,()=>s.join=!s.join];
});
add('setup-matt-pocock-skills',/Triage labels/,({s,t})=>{
 return [t('Chọn nơi cả nhóm theo dõi công việc','Set a shared place to track project issues'),t('Gạt công tắc để chọn nơi lưu việc, rồi xác nhận trên bìa hồ sơ mẫu.','Flip the switch to choose a tracker and confirm on the project folder.'),
 '<div class="mp-folder"><b>'+t('Quy ước dự án','Project rules')+'</b>'+oxSwitch('file',t('Lưu trong tệp trên máy','Use local files'),s.file)+'<p>'+t('Nơi ghi việc','Issue tracker')+' → '+(s.file?t('Thư mục dự án','Project directory'):'GitHub')+'</p>'+button('save',s.save?t('✓ Đã chốt · Sửa lại','✓ Confirmed · Edit'):t('Xác nhận quy ước','Confirm settings'))+'</div>',s.save?/Confirm and edit/:/Issue tracker/,k=>{s[k]=!s[k];if(k==='file')s.save=false}];
});
add('handoff',/Write a handoff document/,({s,t})=>[
 t('Gói cuộc trò chuyện thành ghi chú cho người làm tiếp','Turn a conversation into a handoff note'),t('Bấm vào xấp tin nhắn để gói lại. Ghi chú giữ việc còn dở, dẫn tới tài liệu và bỏ thông tin riêng tư.','Tap the message stack to condense it. The note keeps pending work and references while removing private details.'),
 '<div class="mp-stack">'+button('fold',s.fold?'<small>09:30 · 20/12 · '+t('Kiểm tra lại hiện trạng','Recheck current state')+'</small><h3>'+t('Còn thử trên điện thoại','Next, test on mobile')+'</h3>↗ '+t('Bản thiết kế','Design file')+'<br>'+t('Gợi ý dùng','Suggested skill')+' · browser-qa<br>↺':['↗ '+t('Bản thiết kế','Design file'),t('Liên hệ riêng •••','Private contact •••'),t('Còn thử trên điện thoại','Mobile test pending')].map(x=>'<span>'+x+'</span>').join(''),s.fold?'fold':'')+'</div>',s.fold?/Redact any sensitive/:/Write a handoff document/]);
add('prototype',/throwaway code/,({s,t})=>{
 const m=s.mode;
 return [t('Thử nhanh hai cách đặt nút mua hàng','Compare two checkout layouts in a throwaway prototype'),t('Chạm sản phẩm để chuyển giữa hai bố cục. Thử nút mua, rồi đổi mẫu để bắt đầu lại.','Tap the product to switch layouts. Try buying, then change layouts to reset.'),
 '<div class="mp-sample '+(m?'row':'')+'">'+button('flip','<i>✿</i>'+t('Chậu hoa','Flower pot'))+button('buy',s.buy?t('✓ Trong giỏ','✓ In basket'):t('Mua · 90.000 ₫','Buy · ₫90,000'))+'</div>',/What should this look like/,k=>{if(k==='flip'){s.mode=1-m;s.buy=false}else s.buy=!s.buy}];
});
add('triage',/exactly one category role/,({s,t})=>{
 const m=s.mode;
 return [t('Phân loại phản hồi và tìm xem ai cần xử lý','Sort feedback and decide who should act next'),t('Bấm tờ phiếu để đọc thêm thông tin từ người báo lỗi. Hai con dấu cho biết loại việc và trạng thái.','Tap the ticket to read a follow-up. The stamps show its category and current state.'),
 '<div class="mp-stamp">'+button('reply','<small>#124　·　'+t('Hộp thư hỗ trợ','Support inbox')+'</small><p>'+[t('Tôi không lưu được.','I can’t save.'),t('Trên iPhone, bấm Lưu thì mất tên. Nhóm đã thử lại và xác nhận lỗi.','On iPhone, Save clears the name. The team reproduced it.')][m]+'</p><i>'+t('Lỗi','Bug')+'</i><i>'+ (m?t('Cần người xử lý','Needs a person'):t('Cần thêm thông tin','Needs info'))+'</i>')+'</div>',/exactly one category role/,()=>s.mode=1-m];
});
add('domain-modeling',/canonical term/,({s,t})=>{
 const m=s.mode;
 return [t('Làm rõ một từ đang có hai nghĩa','Clarify a word with two meanings'),t('Bấm từ gạch chân để xác định ai trả tiền và ai đăng nhập. Mục từ bên dưới đổi theo lựa chọn.','Tap the underlined term to separate the payer from the person who signs in.'),
 '<div class="mp-dict"><p>'+button('term',[t('Tài khoản','Account'),t('Khách hàng','Customer'),t('Người dùng','User')][m])+' '+[t('là ai?','means whom?'),t('trả tiền cho gói dịch vụ.','pays for the plan.'),t('đăng nhập vào ứng dụng.','signs into the app.')][m]+'</p><hr><em>'+[t('Cần phân biệt hai vai trò.','Two roles need distinguishing.'),t('Khách hàng · Bên mua dịch vụ','Customer · Purchaser'),t('Người dùng · Người sử dụng dịch vụ','User · Person using the service')][m]+'</em></div>',/canonical term/,()=>s.mode=(m+1)%3];
});
add('codebase-design',/a lot of behaviour behind a small interface/,({s,t})=>[
 t('Gom nhiều thao tác sau một nút dễ dùng','Hide complicated work behind one simple control'),t('Bấm nút pha cà phê để nhìn vào bên trong. Người dùng chỉ cần một nút dù máy làm nhiều việc.','Tap Brew to see inside. A single control handles several operations.'),
 '<div class="mp-coffee">'+button('brew',s.brew?t('↺ Đặt lại','↺ Reset'):t('Pha cà phê','Brew coffee'))+'<div>'+(s.brew?[t('Xay','Grind'),t('Đun','Heat'),t('Rót','Pour')].map((l,i)=>'<span style="--d:'+i*.45+'s">'+l+'</span>').join(''):'')+'</div><i class="'+(s.brew?'filled':'')+'"></i></div>',/a lot of behaviour behind a small interface/]);
add('teach',/retrieval practice/,({s,t})=>{
 const m=s.mode;
 return [t('Học bằng cách tự nhớ lại rồi kiểm tra đáp án','Practice recall before revealing the answer'),t('Tính nhẩm rồi chọn đáp án trên thẻ. Nếu sai, thử lại với gợi ý.','Work it out, then choose an answer on the card. Use the hint if you miss.'),
 '<div class="mp-flash"><strong>25% × 80 = ?</strong><div>'+[10,20,40].map(n=>button(n,n,n===m?'current':'')).join('')+'</div><output>'+(m===20?t('Đúng! 80 chia 4 bằng 20.','Right! 80 divided by 4 is 20.'):m?t('Gợi ý · 25% là một phần tư.','Hint · 25% is one quarter.'):t('Bạn nhớ cách tính không?','Can you recall the rule?'))+'</output></div>',/retrieval practice/,k=>s.mode=+k];
});
add('diagnosing-bugs',/Reproduce \+ minimise/,({s,t})=>{
 const m=s.mode;
 return [t('Tái hiện lỗi rồi thử lại đúng thao tác sau khi sửa','Reproduce a bug and rerun the same check after fixing it'),t('Bấm chiếc chuông một lần. Nếu hiện hai thông báo, sửa nguyên nhân rồi thử bấm lại.','Tap the bell once. If two notices appear, fix the cause and tap again.'),
 '<div class="mp-bell">'+button('go',m===1?t('Bỏ lần gửi thừa','Remove duplicate send'):m===3?t('↺ Thử lại','↺ Restart'):'<svg viewBox="0 0 80 80"><path d="M15 57Q21 54 21 33A19 19 0 0 1 59 33Q59 54 65 57ZM31 63Q40 79 49 63" fill="#ffd082"/></svg>'+t('Bấm chuông','Ring bell'))+Array.from({length:[0,2,0,1][m]},(_,i)=>'<p style="--d:'+i*.18+'s">'+t('Có khách đến','Visitor at the door')+'</p>').join('')+'<output>'+[t('Mong đợi 1 thông báo','Expect 1 notification'),t('Lỗi · Nhận 2 lần','Bug · Received twice'),t('Đã sửa · Bấm để kiểm tra','Fixed · Ring to verify'),t('Đạt · Chỉ nhận 1 lần','Pass · Received once')][m]+'</output></div>',[/feedback loop/,/Reproduce \+ minimise/,/Fix \+ regression test/,/Fix \+ regression test/][m],()=>s.mode=(m+1)%4];
});
add('code-review',/Both axes run/,({s,t})=>{
 const m=s.mode;
 return [t('Đối chiếu bản sửa với cả yêu cầu và quy chuẩn','Check a change against both the brief and the standards'),t('Chạm vào hai kính kiểm tra. Một bên xem nút có làm đúng việc, bên kia xem chữ có dễ đọc.','Tap each lens. One checks what the button does, the other checks readability.'),
 '<div class="mp-lenses"><div>'+[t('Yêu cầu','Brief'),t('Quy chuẩn','Standards')].map((l,i)=>button(i,(m&(1<<i))?(i?t('✕ Chữ mờ','✕ Faint text'):t('✓ Lưu được','✓ Saves')):l)).join('')+'</div><span>'+t('Lưu','Save')+'</span><output>'+(m===3?t('Lưu đúng, cần tăng độ tương phản chữ.','Saving works. Increase text contrast.'):t('Đã kiểm tra ','Checked ')+((m&1)+(m>>1))+'/2')+'</output></div>',/Both axes run/,k=>s.mode=m^(1<<k)];
});
add('retro',/Automated checks/,({s,t})=>[
 t('Nhìn lại lần làm trước để ngăn lỗi lặp lại','Review the last session to prevent repeat mistakes'),t('Chạm vào lần phát hiện lỗi trên dòng thời gian. Xem điều gì thay đổi nếu có kiểm tra sớm.','Tap the point where the error was found. See what an earlier check would change.'),
 '<div class="mp-retro"><b>'+t('Thiếu ảnh bìa','Missing cover image')+'</b>'+button('early','<span style="left:'+(s.early?15:85)+'%">⚑</span>')+'<div>'+t('Soạn bài','Draft')+'<em>'+t('Xuất bản','Publish')+'</em></div><output>'+(s.early?t('Gợi ý · Kiểm tra ảnh trước khi lưu bản nháp.','Suggestion · Check artwork when saving a draft.'):t('Chỉ phát hiện sau khi đăng bài.','Only caught after publishing.'))+'</output></div>',/Automated checks/]);
add('implement-spec',/task graph/,({s,t})=>{
 const m=s.mode;
 return [t('Chia việc để làm song song rồi ghép thành một bản','Work in parallel and merge the pieces'),t('Chạm để làm phần ảnh và phần chữ theo bất kỳ thứ tự nào. Chỉ ghép trang khi đủ cả hai.','Tap the photo and copy in either order. Assemble the page when both are ready.'),
 '<div class="mp-compose '+(m===4?'joined':'')+'">'+button('photo',m===4||m&1?landscape:t('＋ Làm ảnh','＋ Make image'))+button('text',m===4||m&2?t('Chuyến đi mùa hè','Summer trip'):t('＋ Viết tiêu đề','＋ Write title'))+'<button data-act="merge" '+(m<3?'disabled':'')+'>'+(m===4?t('✓ Đã ghép và rà soát · ↺','✓ Merged and reviewed · ↺'):t('Ghép trang và rà soát','Merge and review'))+'</button></div>',m===4?/Once all tickets/:/task graph/,k=>s.mode=m===4?0:k==='merge'?4:m|(k==='photo'?1:2)];
});
add('remotion-markup',/Text highlights and annotations/,({s,t})=>[
 t('Làm nổi bật một từ đúng lúc trong video','Time a highlight to a word in a video'),t('Chạm vào từ cần nhấn. Xem nét bút chạy trên chính từ đó.','Tap a word and watch the marker draw over it.'),
 '<div class="mp-marker">'+t(['Bắt','đầu','hôm','nay'],['Make','it','happen','today']).map((w,i)=>button(i,w,s.mode===i?'selected':'')).join('')+'</div>',/highlight markers/,k=>s.mode=+k]);
add('remotion-interactivity',/Interactive.textSchema/,({s,t})=>[
 t('Chỉnh chữ ngay trên khung hình video','Edit a text layer directly on the video'),t('Chạm vào tiêu đề để đổi cỡ chữ. Chạm vào cảnh để đổi màu nền độc lập.','Tap the title to resize it. Tap the scenery to change its color independently.'),
 '<div class="mp-frame">'+button('sky',landscape+'<small>'+t('Đổi màu cảnh','Change scene color')+'</small>',s.sky?'purple':'')+button('title',t('Bình minh','Daybreak'),s.title?'big':'')+'</div>',/Interactive.textSchema/]);

}
{
// Local, fictional Firebase and Cloudflare demos. No remote accounts or APIs are accessed.
const fb7Pick=(key,body,active=false)=>'<button type="button" data-act="'+key+'" aria-pressed="'+active+'">'+body+'</button>';
const fb7Draw=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
add('firebase-ai-logic-basics',/Multimodal .*Text/,({s,t})=>{
 const m=s.mode,objects=[t('mặt trời','sun'),t('đỉnh núi','summit'),t('con thuyền','boat')];
 const answer=[t('Mặt trời đang lặn phía sau núi.','The sun is setting behind the mountain.'),t('Tuyết phủ trắng đỉnh núi cao nhất.','Snow covers the tallest peak.'),t('Thuyền buồm đang trôi trên hồ.','A sailboat is floating on the lake.')][m];
 return [t('Cho Gemini xem ảnh và hỏi về chi tiết trong ảnh','Ask Gemini about the details in a picture'),t('Chạm vào mặt trời, đỉnh núi hoặc thuyền. Ứng dụng ghép hình với câu hỏi để tạo câu trả lời mẫu.','Tap the sun, peak or boat. The app pairs the picture with your question to produce a sample reply.'),
 '<div class="fb7 fb7-photo"><div><svg viewBox="0 0 600 280" aria-hidden="true"><defs><linearGradient id="fb7-dawn" x2="0" y2="1"><stop stop-color="#9cbbd8"/><stop offset="1" stop-color="#f8c795"/></linearGradient></defs><rect width="600" height="280" fill="url(#fb7-dawn)"/><circle cx="120" cy="98" r="46" fill="#fff6af"/><path d="M0 173L124 132L200 159L350 39L485 155L600 81V240H0" fill="#477284"/><path d="M274 100L350 39L418 98L366 80L342 95L331 78Z" fill="#f0faff"/><path d="M0 169Q80 128 194 168T469 168L600 120V242H0" fill="#205465"/><path d="M0 195H600V280H0" fill="#398e9d"/><path d="M73 222h78m-57 8h38m65-19h99m-70 34h35m104 15h92" stroke="#8dd1c7" stroke-width="3"/><g class="fb7-sail"><path d="M409 224H511L489 241H432Z" fill="#783b29"/><path d="M461 154V218H417Z" fill="#fff8e3"/><path d="M466 167V218H502Z" fill="#ffbd87"/></g></svg>'+objects.map((o,i)=>fb7Pick(i,'<span>'+o+'</span>',i===m)).join('')+'</div><output><b>✦ Gemini</b>　'+answer+'</output></div>',/Multimodal .*Text/,k=>s.mode=+k];
});
add('firebase-crashlytics',/Add custom logs/,({s,t})=>{
 const m=s.mode;
 return [t('Lần lại những gì đã xảy ra trước khi ứng dụng gặp lỗi','Rewind what happened before an app error'),t('Mở từng mốc trong nhật ký mua hàng. Ở bước cuối, ứng dụng ghi nhận lỗi và vẫn giữ giỏ hàng.','Select a time in the shopping log. At the last step, the app records an error and keeps the cart.'),
 '<div class="fb7 fb7-log"><div><strong>'+t('Giỏ hàng','Cart')+'</strong><p>▤　'+t('Sổ tay','Notebook')+'</p><b>'+[t('1 sản phẩm','1 item'),t('Đang tính phí giao hàng…','Checking delivery fee…'),t('Không lấy được phí · Thử lại','Fee unavailable · Retry')][m]+'</b></div><ol>'+[t('Thêm vào giỏ','Add to cart'),t('Tra phí','Check delivery'),t('Lỗi kết nối','Connection error')].map((x,i)=>'<li>'+fb7Pick(i,'<time>10:2'+i+'</time>　'+x,m===i)+'</li>').join('')+'</ol></div>',m===2?/Report non-fatal exceptions/:/Add custom logs/,k=>s.mode=+k];
});
add('xcode-project-setup',/Selecting the target/,({s,t})=>{
 const m=s.mode;
 return [t('Gắn một thư viện vào đúng ứng dụng iPhone','Link a library to the right iPhone app'),t('Chạm vào mảnh ghép để thêm thư viện vào dự án, rồi gắn nó vào ứng dụng mua hàng. Ứng dụng giao hàng vẫn giữ nguyên.','Tap the puzzle piece to add the library, then link it to the shopping app. The courier app stays unchanged.'),
 '<div class="fb7 fb7-link fb7-link'+m+'"><header>Xcode　/　'+t('Dự án cửa hàng','Store project')+'</header>'+button('join','<svg viewBox="0 0 130 86" aria-hidden="true"><path d="M10 14H50a14 14 0 1 1 28 0H116V38a15 15 0 0 0 0 30V84H10Z" fill="#ffcc7d"/></svg><b>Alamofire</b>')+'<div><span>'+t('Mua hàng','Shopping')+(m===2?'<b>✓ Alamofire</b>':'')+'</span><span>'+t('Giao hàng','Courier')+'</span></div><output>'+[t('Thêm thư viện','Add library'),t('Đã thêm · Bấm lại để gắn vào ứng dụng','Added · Tap again to link the app'),t('Ứng dụng mua hàng đã kết nối · Bấm để đặt lại','Linked to Shopping · Tap to reset')][m]+'</output></div>',m===2?/Selecting the target/:/Adding the package repository/,()=>s.mode=(m+1)%3];
});
add('firebase-remote-config-basics',/Load new values for next startup/,({s,t})=>{
 const live=!!s.live,pending=live!==!!s.offer;
 return [t('Đổi thông báo trong ứng dụng mà không cần cài bản mới','Change an in-app announcement without an update'),t('Đổi ưu đãi trên đám mây rồi bấm vào điện thoại để mở lại. Cách này giữ nguyên nội dung trong lúc khách đang mua hàng.','Change the offer in the cloud, then tap the phone to reopen the app. The customer’s current visit stays unchanged.'),
 '<div class="fb7 fb7-config"><div>'+fb7Pick('offer','<b>☁</b>'+t('Miễn phí giao hàng','Free shipping')+'<i></i>',!!s.offer)+'<small>'+(pending?t('Đang chờ lần mở tiếp theo','Waiting for next launch'):t('Đã đồng bộ','Up to date'))+'</small></div>'+button('launch','<b>09:41</b><i>'+t('Tiệm Mộc','Moc Store')+'</i><strong>'+(live?t('Miễn phí giao hàng','Free shipping'):t('Bộ sưu tập mùa hè','Summer collection'))+'</strong><small>↻ '+t('Mở lại','Reopen')+'</small>')+'</div>',/Load new values for next startup/,k=>{if(k==='offer')s.offer=!s.offer;else s.live=!!s.offer}];
});
add('extension-to-functions-codebase',/Target Migration Workflows/,({s,t})=>{
 const share=s.mode;
 return [t('Tách tiện ích Firebase để tự sửa hoặc chia sẻ','Turn a Firebase extension into code you can edit or share'),t('Chọn nơi dùng tiện ích thu nhỏ ảnh. Một ứng dụng có thể giữ mã ngay trong dự án. Nhiều ứng dụng có thể dùng chung một gói.','Choose a destination for the image resizer. Keep it in one app or share a reusable package across projects.'),
 '<div class="fb7 fb7-package"><div><strong>▧　'+t('Thu nhỏ ảnh','Image resizer')+'</strong><small>'+t('Quy tắc xử lý · Cài đặt · Tác vụ tự động','Processing rules · Settings · Triggers')+'</small></div><article>'+fb7Pick(0,t('Một ứng dụng','One app'),!share)+fb7Pick(1,t('Dùng chung','Share'),!!share)+'</article><output>'+(share?t('Gói có thể chia sẻ kèm hướng dẫn cài đặt','Reusable package with installation guide'):t('Mã xử lý ảnh nằm trong dự án của bạn','Image processing code inside your project'))+'</output></div>',share?/Target B: Publishable/:/Target A: Local/,k=>s.mode=+k];
});
add('web-perf',/Web Performance Audit/,({s,t})=>{
 const lite=s.lite;
 return [t('Tìm bức ảnh làm trang web tải chậm','Spot the image that slows down a page'),t('Chạm vào ảnh bìa để thử bản nén. So thời gian hiển thị ảnh lớn nhất trong hai lần tải mẫu.','Tap the cover photo to try a compressed copy. Compare the time taken to display the largest image in these sample loads.'),
 '<div class="fb7 fb7-speed" style="--load:'+(lite?'1.1':'2.8')+'s"><header>● ● ●　'+t('Trang du lịch','Travel page')+'</header>'+button('lite',landscape+'<strong>'+(lite?'WebP · 95 KB':'PNG · 450 KB')+'</strong>')+'<i></i><output>'+(lite?t('1,1 giây · Nhanh hơn 1,7 giây','1.1 seconds · 1.7 seconds faster'):t('2,8 giây · Chạm ảnh để nén','2.8 seconds · Tap the photo to compress'))+'</output></div>',/compress hero.png/];
});
add('durable-objects',/coordination atoms/,({s,t})=>{
 const m=s.mode,score=s.scores??[1,4];
 return [t('Giữ điểm riêng cho từng phòng chơi','Keep each game room’s score separate'),t('Bấm vào bảng điểm để cộng một điểm. Đổi phòng rồi quay lại xem điểm cũ có được giữ không.','Tap the scoreboard to add one point. Switch rooms and return to check the previous score.'),
 '<div class="fb7 fb7-score">'+select(t('Phòng chơi','Game room'),'mode',[t('Phòng Đỏ','Red room'),t('Phòng Xanh','Blue room')],m)+button('point','<span>'+String(score[m]).padStart(2,'0')+'</span><b>＋ 1</b>',m?'fb7-blue':'')+'</div>',/coordination atoms/,k=>{if(k==='point'){score[m]=(score[m]+1)%100;s.scores=score}}];
});
add('agents-sdk',/Store and sync state/,({s,t})=>{
 const list=[t('Bánh mì','Bread'),t('Trứng','Eggs'),t('Cà chua','Tomatoes')];
 return [t('Đồng bộ danh sách giữa hai người đang trò chuyện với AI','Keep two people’s lists in sync with an AI assistant'),t('Chạm vào món đã mua trên một thiết bị. Thiết bị kia sẽ nhận cùng thay đổi từ trợ lý.','Check off a purchase on either device. The assistant reflects the same change on the other.'),
 '<div class="fb7 fb7-sync">'+['An','Minh'].map((who,n)=>'<article><b>'+who+'</b>'+list.map((x,i)=>fb7Pick(n+'-'+i,(s[i]?'✓　':'○　')+x,!!s[i])).join('')+'</article>').join('<i>⇄</i>')+'</div>',/Store and sync state/,k=>{const i=k.split('-')[1];s[i]=!s[i]}];
});
add('cloudflare-email-service',/Forwarding to unverified destinations/,({s,t})=>{
 const ok=s.mode===1;
 return [t('Chuyển tiếp thư tới đúng hộp thư đã xác minh','Forward email to a verified inbox'),t('Chọn nơi nhận cho thư gửi đến cửa hàng. Địa chỉ chưa xác minh sẽ không nhận thư trong ví dụ này.','Choose where the store’s incoming mail should go. Unverified inboxes cannot receive forwarded messages here.'),
 '<div class="fb7 fb7-mail"><div class="'+(ok?'fb7-sent':'')+'"><span>✉</span></div><article>'+fb7Pick(0,t('Chưa xác minh','Unverified'),!ok)+fb7Pick(1,t('✓ Đã xác minh','✓ Verified'),ok)+'</article><output>'+(ok?t('Thư đã tới hộp thư hỗ trợ.','The support inbox receives the email.'):t('Chưa chuyển được · Hãy chọn địa chỉ đã xác minh.','Forwarding paused · Choose a verified inbox.'))+'</output></div>',/Forwarding to unverified destinations/,k=>s.mode=+k];
});
add('cloudflare-one',/Policy needs: user groups, device posture/,({s,t})=>{
 const ok=s.team&&s.device;
 return [t('Kiểm tra ai được mở tài liệu nội bộ','Check who can open an internal document'),t('Trong quy định mẫu, người xem phải thuộc đúng nhóm và dùng thiết bị đạt yêu cầu. Chạm vào từng dấu kiểm trên thẻ ra vào.','This example requires both team membership and an approved device. Toggle each check on the access pass.'),
 '<div class="fb7 fb7-pass"><article><b>'+t('Thẻ nhân viên','Employee pass')+'</b>'+fb7Pick('team',(s.team?'✓ ':'○ ')+t('Đúng nhóm','Correct team'),!!s.team)+fb7Pick('device',(s.device?'✓ ':'○ ')+t('Thiết bị đạt yêu cầu','Approved device'),!!s.device)+'</article><div class="'+(ok?'fb7-open':'')+'"><i></i><b>'+(ok?t('Được phép xem','Access granted'):t('Chưa đủ điều kiện','Access denied'))+'</b></div></div>',/Policy needs: user groups, device posture/];
});
add('turnstile-spin',/tokens are single-use/,({s,t})=>{
 const m=s.mode;
 return [t('Vì sao một lần xác minh chỉ gửi được một biểu mẫu?','Why does each form submission need a fresh verification?'),t('Bấm tấm vé để thử gửi biểu mẫu, rồi thử dùng lại vé đó. Máy chủ kiểm tra vé trước khi nhận thông tin.','Tap the ticket to submit a sample form, then try reusing it. The server checks the ticket before accepting the form.'),
 '<div class="fb7 fb7-ticket">'+button('next','<small>Cloudflare Turnstile　·　031</small><b>'+[t('Gửi biểu mẫu','Submit form'),t('Dùng lại vé','Reuse ticket'),t('Lấy vé mới','Get new ticket')][m]+'</b><i></i>',m?'fb7-used':'')+'<output>'+[t('Vé xác minh chưa sử dụng','Unused verification ticket'),t('✓ Máy chủ đã nhận biểu mẫu. Vé hết hiệu lực.','✓ Form accepted. The ticket is now spent.'),t('Vé đã dùng · Máy chủ từ chối lần gửi lại.','Ticket already used · Repeat submission rejected.')][m]+'</output></div>',/tokens are single-use/,()=>s.mode=(m+1)%3];
});
add('cloudflare-one-migrations',/Account for every source rule/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm quy định bị bỏ sót khi chuyển hệ thống','Find gaps before switching access systems'),t('Mở từng dòng của sổ đối chiếu. Quy định chưa chuyển đủ cần người kiểm tra trước khi áp dụng.','Inspect each rule in the migration register. Incomplete matches need review before rollout.'),
 '<div class="fb7 fb7-register"><header>'+t('Quy định cũ　→　Cloudflare One','Old rules　→　Cloudflare One')+'</header>'+[t('Nhóm người dùng','User groups'),t('Giờ làm việc','Working hours'),t('Thiết bị hợp lệ','Device health')].map((label,i)=>fb7Pick(i,'<b>'+label+'</b><span>'+[t('Đã đối chiếu','Matched'),t('Khớp một phần','Partial'),t('Chờ bổ sung','Pending')][i]+'</span>',m===i)).join('')+'<output>'+[t('Thử quyền truy cập bằng tài khoản trong nhóm.','Check access with a pilot group member.'),t('Kiểm tra lại từng khung giờ trước khi bật.','Check each time window before enabling.'),t('Cần kết nối hệ thống quản lý thiết bị trước.','Connect the device management system first.')][m]+'</output></div>',[/Validate group matching/,/schedule, and decryption/,/HIP\/device checks/][m],k=>s.mode=+k];
});
add('cloudflare',/need-to-product map/,({s,t})=>{
 const m=s.mode;
 return [t('Chọn nơi lưu dữ liệu theo cách bạn sử dụng','Choose storage based on what you need to do'),t('Chạm vào một món trên bàn để xem sản phẩm Cloudflare nào phù hợp và vì sao.','Pick an item on the desk to see which Cloudflare product fits and why.'),
 '<div class="fb7 fb7-desk">'+fb7Pick(0,landscape+t('Ảnh tải lên','Upload photos'),m===0)+fb7Pick(1,'<i></i>'+t('Tra đơn hàng','Query orders'),m===1)+fb7Pick(2,'<b>☀　◐</b>'+t('Đọc cài đặt','Read settings'),m===2)+'<output><b>'+['R2','D1','KV'][m]+'</b>　'+[t('Giữ nguyên tệp ảnh để tải về.','Keep image files available for download.'),t('Tìm và lọc các đơn theo nhiều cột.','Query and filter orders by multiple columns.'),t('Đọc nhanh một giá trị theo tên cài đặt.','Look up a value by its setting name.')][m]+'</output></div>',[/Store uploads, downloads/,/Store application records/,/Distribute configuration/][m],k=>s.mode=+k];
});

}
{
// All resources, measurements and timelines here are fictional and local.
const stg7out=text=>'<output class="stg7-output" aria-live="polite">'+text+'</output>';
const stg7btn=(id,text,active,style='')=>'<button type="button" data-act="'+id+'" aria-pressed="'+!!active+'" style="'+style+'">'+text+'</button>';
const stg7choose=s=>k=>s.mode=+k;
add('secops-logging-best-practices',/Secret Redaction/,({s,t})=>{
 const a=s.cover;
 return [t('Ghi lại sự kiện mà không lộ nội dung riêng tư','Log what happened without revealing private content'),t('Đóng nắp che trên dòng nội dung. Nhật ký chỉ cần ghi ai đã thay đổi cài đặt và khi nào.','Close the privacy cover. The log needs the time and author of a settings change, not the private content.'),
 '<div class="stg7 stg7-redact"><small>10:25　·　An</small><h3>'+t('Đã cập nhật cài đặt','Settings updated')+'</h3>'+stg7btn('cover',a?t('Nội dung đã ẩn','Content withheld'):t('Nội dung mẫu · Chạm để che','Sample content · Tap to hide'),a)+'</div>'+stg7out(a?t('Chỉ giữ thông tin sự kiện','Metadata only'):t('Bản nháp còn chứa nội dung mẫu','Draft includes sample content')),/Secret Redaction/];
});
add('google-cloud-filestore-auditing',/Disaster Recovery & Backup Protection/,({s,t})=>{
 const ages=[2,11,null],m=s.mode;
 return [t('Tìm kho tệp chưa có bản sao an toàn','Find shared drives without a recent backup'),t('Mở từng ngăn để xem lần sao lưu gần nhất. Mốc kiểm tra trong ví dụ là 7 ngày.','Open each drawer to check its last backup against a seven-day limit.'),
 '<div class="stg7 stg7-cabinet">'+[t('Hợp đồng','Contracts'),t('Hóa đơn','Invoices'),t('Hình ảnh','Images')].map((x,i)=>stg7btn(i,'<span>'+x+'</span><i></i><b>'+(ages[i]===null?'—':ages[i]+t(' ngày',' days'))+'</b>',m===i)).join('')+'</div>'+stg7out([t('Bản sao cách đây 2 ngày · Đạt','Backed up 2 days ago · Current'),t('Đã 11 ngày · Cần sao lưu mới','11 days old · Refresh needed'),t('Rủi ro cao · Chưa có bản sao','High risk · No backup found')][m]),m===2?/Unprotected Instance/:/Stale Backup/,stg7choose(s)];
});
add('servicehealth-incident-correlation',/Correlate with what was observed/,({s,t})=>{
 const m=s.mode;
 return [t('Đối chiếu lúc ứng dụng lỗi với sự cố của Google','Compare an app error with a Google outage'),t('Chọn thời điểm ứng dụng gặp lỗi. Dải cam là thời gian Google báo sự cố trên cùng dịch vụ và khu vực. Trùng giờ là manh mối cần kiểm tra thêm.','Choose an app error time. Amber marks an incident for the same service and region. Overlap is a clue, not proof.'),
 '<div class="stg7 stg7-window"><b>Google Cloud　·　09:15 – 09:45</b><div><i style="left:'+[50,10,90][m]+'%"></i></div>'+['09:30','09:06','09:54'].sort().map((x,i)=>stg7btn([1,0,2][i],x,m===[1,0,2][i])).join('')+'</div>'+stg7out(m?t('Ngoài thời gian xảy ra sự cố','Outside the incident window'):t('Cùng thời điểm · Kiểm tra mức ảnh hưởng đến dự án','Times overlap · Check project impact')),/Timeline\.\*\*/,stg7choose(s)];
});
add('google-cloud-storage-basics',/Upload an Object/,({s,t})=>{
 const m=s.mode;
 return [t('Đưa ảnh lên đám mây rồi mở lại','Upload a photo and read it back'),t('Chạm vào ảnh để tải lên kho mẫu. Khi ảnh đến nơi, bấm vào kho để mở bản đã lưu.','Tap the photo to upload a copy to the sample bucket. Open the cloud copy to see it again.'),
 '<div class="stg7 stg7-object">'+button('pic',landscape+'<b>'+t('Ảnh trên máy','Local photo')+'</b>')+'<div>'+(m?'✓':'→')+'</div>'+button('bucket',(m?landscape:'<span>☁</span>')+'<b>'+[t('Kho trống','Empty bucket'),t('Mở ảnh','Open copy'),t('Đã đọc · Thử lại','Read · Retry')][m]+'</b>',m===2?'stg7-zoom':'')+'</div>'+stg7out([t('Chưa có bản trên đám mây','No cloud copy'),t('Đã lưu thêm một bản','Cloud copy saved'),t('Đã mở ảnh từ kho. Bản gốc vẫn còn.','Cloud photo opened. The original remains.')][m]),m===2?/Download or Read an Object/:/Upload an Object/,k=>s.mode=k==='pic'?1:m===1?2:0];
});
add('cloud-logging-cross-project-configuration',/Read-Time Aggregation/,({s,t})=>{
 return [t('Xem nhật ký nhiều dự án từ một nơi','Read logs from multiple projects in one place'),t('Chạm vào cuốn sổ chung để đổi cách gom nhật ký. Bạn có thể lưu tập trung hoặc chỉ ghép khi xem.','Tap the shared notebook to switch between central storage and combining logs only when reading.'),
 '<div class="stg7 stg7-books '+(s.join?'stg7-join':'')+'"><span>A</span>'+button('join','<b>'+ (s.join?t('Kho chung','Central store'):t('Góc nhìn chung','Shared view'))+'</b><i>A · 10:00</i><i>B · 10:02</i>')+'<span>B</span></div>'+stg7out(s.join?t('Nhật ký mới được chuyển về kho chung','New logs route to central storage'):t('Dữ liệu vẫn lưu riêng tại A và B','Records stay in A and B')),s.join?/Centralized Storage \(Log Routing\)/:/Read-Time Aggregation \(Log Scopes\)/];
});
add('cloud-monitoring-promql-query',/SRE Aggregation/,({s,t})=>{
 return [t('Tìm máy bị quá tải sau con số trung bình','Reveal an overloaded machine behind the average'),t('Bấm vào vòng tròn để tách số liệu từng máy. Mức trung bình có thể che mất một máy sắp đầy bộ nhớ.','Tap the dial to split memory usage by machine. An average can conceal one machine at its limit.'),
 '<div class="stg7 stg7-dials">'+(s.split?[95,5]:[50]).map((n,i)=>button('split','<span style="--p:'+n+'%"><b>'+n+'%</b></span>'+ (s.split?t('Máy ','Host ')+(i+1):t('Trung bình','Average')))).join('')+'</div>'+stg7out(s.split?t('Máy 1 dùng 95% bộ nhớ. Máy 2 chỉ dùng 5%.','Host 1 uses 95% memory, host 2 just 5%.'):t('Mức trung bình của hai máy','Average across both machines')),/average ratio/];
});
add('gke-observability',/Enabling Full Monitoring/,({s,t})=>{
 return [t('Mở thêm góc nhìn vào cách hệ thống vận hành','See what the system is doing behind the scenes'),t('Bật ống kính theo dõi bộ điều phối để thấy lúc công việc được phân máy. Thu thêm số liệu có thể phát sinh phí.','Enable scheduler monitoring to see jobs assigned to machines. Extra measurements may cost more.'),
 '<div class="stg7 stg7-scan"><div><small>'+t('Hệ thống','System')+'</small><b>●　●　●</b></div>'+stg7btn('scan','<small>'+t('Bộ điều phối','Scheduler')+'</small><span>'+(s.scan?t('Việc 8 → Máy 2','Job 8 → Host 2'):t('Chưa theo dõi','Not monitored'))+'</span>',s.scan)+'</div>'+stg7out(s.scan?t('Giữ dữ liệu hệ thống và thêm dữ liệu phân việc','System and scheduling data included'):t('Chỉ có dữ liệu hệ thống mặc định','Default system data only')),s.scan?/flag replaces/:/Control-plane metrics and logs/];
});
add('google-cloud-slo-alert-configuration',/Multi-Window Fast Burn/,({s,t})=>{
 const danger=s.fast&&s.long;
 return [t('Chỉ báo động khi lỗi tăng mạnh ở cả hai khoảng thời gian','Sound the alarm when errors spike in both windows'),t('Bấm từng mặt đồng hồ để thay đổi tốc độ phát sinh lỗi. Trong ví dụ này, cả hai phải vượt mức 14,4 lần mới bật báo động.','Tap either dial to alter how fast errors consume the allowance. Both must exceed 14.4× in this example.'),
 '<div class="stg7 stg7-burn">'+['fast','long'].map((k,i)=>stg7btn(k,'<i></i><b>'+(s[k]?'16×':'4×')+'</b>'+[t('5 phút','5 minutes'),t('1 giờ','1 hour')][i],s[k])).join('')+'<strong class="'+(danger?'stg7-ring':'')+'">'+(danger?t('BÁO ĐỘNG','ALERT'):t('ĐANG THEO DÕI','WATCHING'))+'</strong></div>',/Multi-Window Fast Burn/];
});
add('gke-alert-configuration',/Robust Traffic Drop Detection/,({s,t})=>{
 return [t('Phát hiện khi khách đột ngột ngừng truy cập','Catch a sudden drop in visits'),t('Bấm vào phần cuối biểu đồ để thử tình huống mất hẳn số liệu. Quy tắc cần bắt được cả lúc không có điểm đo mới.','Tap the end of the chart to simulate missing readings. The alert must also catch a missing series.'),
 '<div class="stg7 stg7-traffic">'+[72,59,76,82,68,79].map(n=>'<i style="height:'+n+'%"></i>').join('')+button('stop',s.stop?'∅':t('Đang có khách','Visits arriving'))+'</div>'+stg7out(s.stop?t('Cảnh báo · Không còn điểm đo, cần kiểm tra lưu lượng','Alert · Missing measurements, check traffic'):t('Vẫn nhận được số liệu','Measurements arriving')),/time series disappear/];
});
add('google-cloud-storage-bucket-architect',/Draft Bucket Create Plan/,({s,t})=>{
 const labels=[t('Phim','Video'),t('Hồ sơ','Records'),t('Bản sao','Backups')];
 return [t('Thiết kế nơi lưu phù hợp với từng loại tệp','Plan storage around what you keep'),t('Chọn vật cần cất. Bản thiết kế đổi theo cách sử dụng tệp và chờ bạn duyệt trước khi tạo kho.','Pick an item to store. The plan adapts to its use and waits for review before creating anything.'),
 '<div class="stg7 stg7-plan">'+labels.map((x,i)=>stg7btn(i,'<b>'+['▶','▥','▤'][i]+'</b>'+x,s.mode===i)).join('')+'<article>'+[t('Phân phối video gần người xem','Deliver media near viewers'),t('Lưu nhiều năm và ngăn sửa bản gốc','Long retention with changes blocked'),t('Cho phép phục hồi sau khi xóa nhầm','Recover from accidental deletion')][s.mode]+'</article></div>'+stg7out(t('Bản thiết kế · Chưa tạo kho','Proposed design · Not created')),[/Media Hosting & CDN/,/Long-Term Archive & Compliance/,/Backup & Disaster Recovery/][s.mode],stg7choose(s)];
});
add('google-cloud-filestore-log-troubleshooting',/Export ACL Evaluation/,({s,t})=>{
 return [t('Tìm lý do mở được tệp nhưng không lưu được','Find out why a file opens but won’t save'),t('Mở sổ mẫu rồi thử lưu. Dòng nhật ký bên dưới cho biết kho chỉ cho đọc hay kết nối bị gián đoạn.','Open the notebook and try saving. The log distinguishes a read-only share from an interrupted connection.'),
 '<div class="stg7 stg7-pad">'+button('open',t('Mở sổ','Open'))+button('save',t('Lưu','Save'))+button('link',s.off?t('Nối lại','Reconnect'):t('Ngắt kết nối mẫu','Simulate disconnect'))+'<p>'+(s.off?'…':t('Kế hoạch tháng 6','June plan'))+'</p></div>'+stg7out(s.off?t('Hết thời gian chờ · Kiểm tra đường truyền','Timeout · Check connectivity'):s.write?t('Lưu thất bại · Kho chỉ cho phép đọc','Save failed · The share is read-only'):t('Đã mở được tệp','File opened')),s.off?/Connection Timed Out/:/Read-only file system/,k=>{if(k==='link')s.off=!s.off;s.write=k==='save'}];
});
add('cloud-monitoring-list-time-series-request',/Alignment Period Determination/,({s,t})=>{
 const m=s.mode,n=[60,36,24][m];
 return [t('Đổi khoảng xem để gom các điểm đo cho vừa biểu đồ','Group readings to suit the time range'),t('Bấm các mốc thời gian dưới biểu đồ để thay đổi độ chi tiết. Mỗi vạch là một khoảng đo đã gom.','Select a time span under the plot to change detail. Each bar represents one aligned interval.'),
 '<div class="stg7 stg7-range"><div>'+Array.from({length:n},(_,i)=>'<i style="height:'+Math.round(55+30*Math.sin(i*.23)+12*Math.cos(i*1.4))+'%"></i>').join('')+'</div>'+[t('1 giờ','1 hour'),t('3 giờ','3 hours'),t('1 ngày','1 day')].map((v,i)=>stg7btn(i,v,i===m)).join('')+'</div>'+stg7out(n+t(' vạch · Mỗi vạch ',' bars · Each spans ')+[t('1 phút','1 minute'),t('5 phút','5 minutes'),t('1 giờ','1 hour')][m]),[/Duration <= 110/,/Duration <= 23 hours/,/Duration <= 6 days/][m],stg7choose(s)];
});
add('google-cloud-storage-diagnostic',/403 Permission/,({s,t})=>{
 return [t('Tìm lớp kiểm tra đã chặn việc mở kho tệp','Find which access check blocked the file store'),t('Thử mở hai cánh cửa theo thứ tự. Khi mạng đã chặn truy cập, chỉ thay đổi quyền tài khoản sẽ không giải quyết được.','Try the two gates in order. Changing account permissions alone won’t help when network rules block access.'),
 '<div class="stg7 stg7-gate">'+stg7btn('network','<i></i>'+t('Mạng','Network'),s.network)+stg7btn('review','<i></i>'+t('Quyền xem','View permission'),s.review)+'<strong>'+(s.network&&s.review?'✓':'403')+'</strong></div>'+stg7out(!s.network?t('Cần kiểm tra phạm vi mạng trước','Check network restrictions first'):s.review?t('Cả hai bước đều cho phép xem cấu hình mẫu','Both checks permit inspection'):t('Mạng thông · Kiểm tra quyền xem cấu hình','Network clear · Check read permissions')),/perimeter security controls/];
});
add('google-cloud-filestore-autoscale',/scale-up safety threshold/,({s,t})=>{
 const m=s.mode,free=[20,10,40][m];
 return [t('Ước tính khi nào nên tăng hoặc giảm chỗ lưu tệp','See when to expand or shrink file storage'),t('Chạm vào ổ lưu trữ để thay đổi lượng tệp. Với kho Regional mẫu 1.000 GiB, đề xuất thay đổi khi chỗ trống dưới 15% hoặc trên 30%.','Tap the drive to vary usage. This 1,000 GiB regional example recommends changes below 15% or above 30% free space.'),
 '<div class="stg7 stg7-drive">'+button('usage','<i style="width:'+(100-free)+'%"></i><strong>'+free+t('% trống','% free')+'</strong><small>1 000 GiB</small>')+'</div>'+stg7out([t('Giữ nguyên dung lượng','Keep current capacity'),t('Đề xuất tăng lên 1.100 GiB','Propose expanding to 1,100 GiB'),t('Đề xuất giảm còn 900 GiB','Propose shrinking to 900 GiB')][m]),m===2?/Yes \(Scale Down\)/:/Yes \(Scale Up\)/,()=>s.mode=(m+1)%3];
});
add('cloud-monitoring-metric-selection',/Extract Metric Concepts/,({s,t})=>{
 return [t('Chọn đúng thước đo cho câu hỏi về lượng tải lên','Choose the right measurement for uploads'),t('Chạm vào phần gạch chân để đổi câu hỏi. Số lượt gửi và lượng dữ liệu gửi đi là hai thước đo khác nhau.','Tap the underlined phrase to change the question. Counting uploads and measuring bytes answer different questions.'),
 '<div class="stg7 stg7-question">'+t('Trong một giây, cửa hàng tải lên ','In one second, the shop uploads ')+button('bytes',s.bytes?t('bao nhiêu dữ liệu?','how much data?'):t('bao nhiêu lần?','how many times?'))+'<div>'+[2,7,3].map(n=>'<i style="--n:'+n+'">'+n+' MB</i>').join('')+'</div></div>'+stg7out(s.bytes?t('Đo dung lượng ghi · 12 MB/giây','Write throughput · 12 MB/s'):t('Đếm lượt gửi · 3 lượt/giây','Request count · 3/s')),/write throughput/];
});
add('cloud-monitoring-alert-configuration',/Four Golden Signals/,({s,t})=>{
 const names=[t('Phản hồi chậm','Latency'),t('Ít truy cập','Traffic'),t('Lỗi','Errors'),t('Gần hết chỗ','Saturation')];
 return [t('Thiết lập cảnh báo và xem ai sẽ được báo','Set up alerts and see who gets notified'),t('Bấm vào một tín hiệu để xem cảnh báo thử trên điện thoại. Hãy nối điện thoại với hệ thống nếu chưa thấy thông báo.','Pick a signal to preview an alert on the phone. Connect the phone if the notification is missing.'),
 '<div class="stg7 stg7-alert"><div>'+names.map((v,i)=>stg7btn(i,v,i===s.mode)).join('')+'</div>'+stg7btn('on','<small>09:41</small><strong>'+(s.on?names[s.mode]:t('Chưa nối','Disconnected'))+'</strong><span>'+(s.on?t('Ngắt kênh','Disconnect'):t('＋ Nhận tin','＋ Connect'))+'</span>',s.on)+'</div>'+stg7out(s.on?t('Cảnh báo mẫu đã đến điện thoại','Sample alert delivered'):t('Chưa chọn kênh nên chưa có người nhận','No recipient until a channel is attached')),s.on?/Four Golden Signals/:/Prompt for Notification Channels/,k=>k==='on'?s.on=!s.on:s.mode=+k];
});
add('gke-ai-troubleshooting-tpu-metrics-monitoring',/Monitor TPU Runtime Metrics/,({s,t})=>{
 const m=s.mode;
 return [t('Xem chip AI bận tính toán hay chỉ giữ dữ liệu','Check whether an AI chip is busy or just holding data'),t('Chọn một con chip. Các chấm sáng cho biết chip thực sự tính toán bao nhiêu giây trong phút vừa rồi.','Pick a chip. Lit dots show how many seconds it was actually computing over the last minute.'),
 '<div class="stg7 stg7-chips">'+[12,48,30].map((n,i)=>stg7btn(i,'<div>'+Array.from({length:60},(_,j)=>'<i class="'+(j<n?'stg7-lit':'')+'" style="animation-delay:'+j*12+'ms"></i>').join('')+'</div>TPU '+(i+1),m===i)).join('')+'</div>'+stg7out([12,48,30][m]+t(' / 60 giây tính toán · Bộ nhớ ',' / 60 s computing · Memory ')+[85,58,68][m]+'%'),/past sampling period/,stg7choose(s)];
});
add('cloud-logging-configuration-basics',/logs-based counter metric/,({s,t})=>{
 const n=s.n??0;
 return [t('Biến từng dòng báo lỗi thành số đếm','Count errors as log entries arrive'),t('Chạm vào cuộn giấy để đọc thêm một sự kiện. Bộ đếm chỉ tăng khi máy báo hết bộ nhớ.','Tap the paper roll to read another event. Only out-of-memory errors advance the counter.'),
 '<div class="stg7 stg7-roll">'+button('read',[true,false,true,true,false].slice(0,n).map((err,i)=>'<small>09:0'+i+'　'+(err?t('Hết bộ nhớ','Out of memory'):t('Đã lưu','Saved'))+'</small>').join('')+'<b>'+(n===5?t('↺ Đọc lại','↺ Restart'):t('↓ Đọc dòng tiếp','↓ Read next'))+'</b>')+'<span>0'+[0,1,1,2,3,3][n]+'</span></div>',/OutOfMemory/,()=>s.n=(n+1)%6];
});
add('cloud-logging-finops',/Partial history/,({s,t})=>{
 const m=s.mode;
 return [t('Phân biệt chi phí nhật ký thực tế và ước tính','Tell estimated logging costs from billed amounts'),t('Bấm vào từng cột chi phí mẫu. Phần kẻ sọc dựa trên lượng sử dụng khi chưa có hóa đơn.','Tap a monthly sample cost. Stripes indicate a usage estimate where billing history is missing.'),
 '<div class="stg7 stg7-money">'+[46,52,41,35].map((n,i)=>stg7btn(i,'<b>$'+n+'</b><i style="height:'+n*2+'px"></i><span>'+t('Tháng ','Month ')+(i+1)+'</span>',i===m)).join('')+'</div>'+stg7out(m<2?t('Ước tính · Chưa có dữ liệu hóa đơn tháng này','Estimated · No invoice data for this month'):t('Thực tế · Có dữ liệu hóa đơn từ tháng 3','Billed · Invoice history starts in March')),/Partial history/,stg7choose(s)];
});
add('cloud-logging-query-generation',/Audit and Admin Logs/,({s,t})=>{
 const data=[['An',0,'10:24'],['Linh',1,'10:32'],['Minh',0,'10:56']],m=s.mode;
 return [t('Tra cứu ai đã tạo hoặc sửa tài liệu','Look up who created or changed a document'),t('Đổi hành động ngay trong câu hỏi. Nhật ký sẽ chỉ giữ những sự kiện khớp với điều bạn muốn tìm.','Change the action inside the question to filter the audit trail.'),
 '<div class="stg7 stg7-log">'+t('Ai đã ','Who ')+select(t('',''),'mode',[t('tạo','created'),t('sửa','edited')],m)+t(' tài liệu hôm nay?',' documents today?')+data.filter(row=>row[1]===m).map(([n,,time])=>'<p><b>'+n+'</b>'+time+'</p>').join('')+'</div>',/Audit and Admin Logs/];
});
add('gke-storage-troubleshooting',/Volume Expansion Not Reflecting/,({s,t})=>{
 return [t('Tìm lý do đã tăng dung lượng mà ứng dụng vẫn báo đầy','See why an app still reports a full drive after expansion'),t('Ổ đĩa mẫu đã tăng lên 20 GiB nhưng ứng dụng vẫn thấy 10 GiB. Bấm vào yêu cầu dung lượng để thử đồng bộ cả ba lớp.','The sample disk grew to 20 GiB, but the app still sees 10 GiB. Tap the storage request to resynchronize all three layers.'),
 '<div class="stg7 stg7-resize">'+[t('Ổ đĩa','Disk'),t('Yêu cầu dung lượng','Storage request'),t('Ứng dụng nhìn thấy','Available to app')].map((x,i)=>{const v=s.grow?24:i?10:20,bar=x+'<i style="width:'+v/24*100+'%">'+v+' GiB</i>';return i===1?button('grow',bar):'<div>'+bar+'</div>'}).join('')+'</div>'+stg7out(s.grow?t('Đã đồng bộ ở 24 GiB','All three now show 24 GiB'):t('Yêu cầu mới phải lớn hơn 20 GiB','Request more than 20 GiB')),/PersistentVolumeClaim/];
});
add('gke-ai-troubleshooting-tpu-dynamic-slices-monitoring',/Describe the Slice/,({s,t})=>{
 const m=s.mode;
 return [t('Kiểm tra một nhóm chip AI đã sẵn sàng chưa','Check whether a group of AI chips is ready'),t('Chạm vào cụm chip để xem các trạng thái có thể gặp. Mảnh màu cam vẫn hoạt động nhưng cần theo dõi.','Tap the array to inspect possible states. An amber section means the group can still run but needs attention.'),
 '<div class="stg7 stg7-slice">'+namedAction7('slice',t('Xem tình trạng nhóm máy','Inspect machine group'),Array.from({length:16},(_,i)=>'<i style="animation-delay:'+i*42+'ms;background:'+(['#54708d','#7bd6b8',i===9?'#f9ba71':'#7bd6b8'][m])+'"></i>').join(''))+'<strong>'+[t('Đang ghép nhóm','Starting'),t('Đã sẵn sàng','Ready'),t('Đang chạy · Một phần suy giảm','Running · Partly degraded')][m]+'</strong></div>',[/ACTIVATING/,/\x60ACTIVE\x60/,/ACTIVE_DEGRADED/][m],()=>s.mode=(m+1)%3];
});
add('google-cloud-networking-observability',/VPC Flow Logs/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm nơi nhận nhiều dữ liệu nhất trên mạng','Find where the most network data goes'),t('Bấm vào các đường truyền để xem lượng dữ liệu mỗi nơi nhận trong một giờ. Đường càng dày, lượng truyền càng lớn.','Tap each connection to inspect an hour of traffic. Thicker routes carry more data.'),
 '<div class="stg7 stg7-flows"><b>'+t('Cửa hàng','Store')+'</b><div>'+[t('Kho ảnh','Photos'),t('Báo cáo','Reports'),t('Tin nhắn','Messages')].map((v,i)=>stg7btn(i,'<i style="height:'+[21,9,4][i]+'px"></i><span>'+v+'</span>',m===i)).join('')+'</div></div>'+stg7out([60,28,12][m]+t(' GB trên tổng số 100 GB · 09:00–10:00',' GB of 100 GB · 09:00–10:00')),/top talkers/i,stg7choose(s)];
});

}
{
// Film, speech and product production. All examples are local and illustrative.
const cn7=(key,anchor,illustrate)=>add(key,anchor,({s,t})=>{
 const [heading,help,body,act,rx]=illustrate(s,t);
 return [heading,help,'<div class="cn7">'+body+'</div>',rx||anchor,act];
});
const cn7Bottle='<span class="cn7-bottle"><i></i><strong>LOMA</strong><small>01 · 150 ml</small></span>';
const cn7Host=(color='#ad6755',speak=false)=>'<svg class="cn7-host '+(speak?'cn7-speaking':'')+'" aria-hidden="true" viewBox="0 0 180 190"><path d="M33 172Q20 72 53 38C95-4 152 37 144 91L150 175Z" fill="#493640"/><path d="M15 190Q14 143 77 137L104 137Q170 143 166 190" fill="'+color+'"/><path d="M77 105V136Q68 139 60 141Q92 172 121 141L105 136V105" fill="#e6a37c"/><ellipse cx="90" cy="83" rx="44" ry="53" fill="#f6bf93"/><path d="M42 77Q41 20 89 22Q150 24 137 81Q108 68 93 48Q79 66 42 77" fill="#493640"/><g fill="#37262c"><circle cx="73" cy="88" r="3"/><circle cx="107" cy="88" r="3"/></g><ellipse class="cn7-mouth" cx="90" cy="111" rx="9" ry="2.5" fill="#a4473e"/><path d="M85 98l-2 4h6" stroke="#cb7d5e" stroke-width="2" fill="none"/><g stroke="#594541" fill="none" stroke-width="2"><circle cx="73" cy="88" r="12"/><circle cx="107" cy="88" r="12"/><path d="M85 87h10"/></g><path d="M58 141Q90 176 122 141" stroke="#ffe8bd" stroke-width="4" fill="none"/></svg>';
const cn7Flight='<span class="cn7-flight">'+landscape+'<svg aria-hidden="true" class="cn7-balloon" viewBox="0 0 90 122"><path d="M38 100L27 70H63L52 100" fill="none" stroke="#562f31" stroke-width="2"/><path d="M33 86C26 75 6 63 6 39A39 36 0 0 1 84 39Q85 58 57 86Z" fill="#dd614b"/><path d="M45 3Q8 34 40 86H50Q82 34 45 3" fill="#ffdb8c"/><rect x="35" y="98" width="20" height="14" rx="3" fill="#844825"/></svg></span>';
cn7('commercial',/Product invariant/,(s,t)=>[
 t('Quay cảnh sản phẩm hiện ra dưới ánh đèn','Reveal a product under studio lighting'),t('Chạm vào chai để đổi ánh đèn. Nhãn, màu và dáng chai luôn giữ nguyên.','Tap the bottle to change the light while the label, color and silhouette stay fixed.'),
 button('lamp',cn7Bottle+'<i></i>','cn7-reveal '+(s.lamp?'cn7-rose':''))]);
cn7('character-design',/Character anchor/,(s,t)=>[
 t('Đổi trang phục mà vẫn nhận ra cùng một nhân vật','Change outfits while keeping the character recognizable'),t('Chọn màu áo bên dưới. Kính, mái tóc và gương mặt của An giữ nguyên qua mỗi lần thử.','Choose a shirt color. An keeps her glasses, hair and facial features.'),
 '<div class="cn7-closet">'+cn7Host(['#b25344','#287b73','#554b9b'][s.mode])+'<div>'+['#b25344','#287b73','#554b9b'].map((color,i)=>'<button data-act="'+i+'" aria-label="'+[t('Gạch','Clay'),t('Ngọc','Jade'),t('Tím','Purple')][i]+'" style="background:'+color+'">'+(i===s.mode?'✓':'')+'</button>').join('')+'</div></div>',k=>s.mode=+k]);
cn7('storyboard-to-short-film',/timed shot table/,(s,t)=>[
 t('Ghép các khung vẽ thành một đoạn phim','Assemble storyboard panels into a short film'),t('Bấm vào một đoạn trên thước phim. Xem cùng một khinh khí cầu cất cánh, lên cao rồi bay ra xa.','Tap a shot on the filmstrip. Follow one balloon as it lifts, climbs and floats away.'),
 '<div class="cn7-reel cn7-shot'+s.mode+'">'+cn7Flight+'<div>'+['0:00 – 0:02','0:02 – 0:05','0:05 – 0:07'].map((x,i)=>button(i,x,s.mode===i?'cn7-on':'')).join('')+'</div></div>',k=>s.mode=+k]);
cn7('ecommerce-product-photography',/detail and lifestyle/,(s,t)=>[
 t('Chụp cả bộ ảnh bán hàng từ một sản phẩm','Build a shop photo set from one product'),t('Bấm ảnh thu nhỏ để kiểm tra ảnh toàn chai, cận cảnh nhãn và cách đặt chai trên bàn.','Select a thumbnail to inspect the whole bottle, the label and a tabletop setting.'),
 '<div class="cn7-shop"><div class="cn7-photo cn7-view'+s.mode+'">'+cn7Bottle+'</div><aside>'+[t('Toàn cảnh','Full view'),t('Cận nhãn','Label'),t('Trên bàn','Table')].map((x,i)=>button(i,'<span class="cn7-photo cn7-view'+i+'">'+cn7Bottle+'</span>'+x,s.mode===i?'cn7-on':'')).join('')+'</aside></div>',k=>s.mode=+k]);
cn7('ugc',/Script build order/,(s,t)=>[
 t('Lên kịch bản video dọc có người giới thiệu sản phẩm','Plan a vertical creator video around a product'),t('Chạm vào đoạn phim để chuyển từ câu mở đầu sang cảnh dùng thử rồi đến lời mời xem thêm.','Tap the clip to move from a hook to a product demonstration and a closing invitation.'),
 button('next','<small>'+(s.mode+1)+' / 3　▶</small>'+(s.mode===1?cn7Bottle:cn7Host('#537c92',true))+'<b>'+[t('Chai nào vừa túi nhỏ?','What fits in a small bag?'),t('Đây là chai 150 ml.','This bottle holds 150 ml.'),t('Xem kích thước bên dưới nhé!','Check the dimensions below!')][s.mode]+'</b>','cn7-portrait'),()=>s.mode=(s.mode+1)%3]);
cn7('localize-and-repurpose',/channel variants/,(s,t)=>[
 t('Chuyển một video sang kênh và ngôn ngữ khác','Adapt a video for another channel and language'),t('Bấm vào video để cắt lại khung và dịch phụ đề. Chủ thể vẫn nằm trọn trong hình.','Tap to reframe the video and translate its subtitles while keeping the subject visible.'),
 button('cut',cn7Flight+'<b>'+(s.cut?'Bonjour !':t('Xin chào!','Hello!'))+'</b><small>'+(s.cut?'9:16 · FR':'16:9 · '+t('VI','EN'))+'</small>','cn7-local '+(s.cut?'cn7-tall':''))]);
cn7('fal-recipes',/image-restoration.md/,(s,t)=>[
 t('Chọn quy trình phục hồi cho ảnh cũ','Choose a restoration recipe for an old photo'),t('Bấm vào ảnh cũ để xem ví dụ làm rõ và giảm sương mờ. Chạm lại để đối chiếu.','Tap the photo for a preview of deblurring and dehazing. Tap again to compare.'),
 button('clear',cn7Flight+'<span>'+(s.clear?t('Đã làm rõ','Restored preview'):t('Ảnh gốc · Bấm để làm rõ','Original · Tap to restore'))+'</span>','cn7-restore '+(s.clear?'':'cn7-hazy'))]);
cn7('fal-prompting',/Visual facts beat/,(s,t)=>[
 t('Mô tả ánh sáng cụ thể để ảnh đúng ý hơn','Describe the light you actually want in an image'),t('Bấm vào lời mô tả để thay cách nói chung chung bằng hướng chiếu sáng và thời điểm cụ thể.','Click the prompt to replace vague adjectives with a time of day and light direction.'),
 '<div class="cn7-prompt '+(s.dusk?'cn7-dusk':'')+'">'+cn7Flight+button('dusk',s.dusk?t('Nắng vàng cuối ngày, chiếu từ bên trái','Golden evening light from the left'):t('Phong cảnh đẹp','A beautiful landscape'))+'</div>']);
cn7('fal-workflow',/Dependencies Must Match References/,(s,t)=>[
 t('Chờ đủ hình và âm thanh trước khi ghép phim','Wait for picture and sound before assembling a movie'),t('Bật từng đường hình và tiếng trên bàn dựng mẫu. Chỉ khi cả hai sẵn sàng mới có thể ghép phim.','Switch on the picture and sound tracks in the sample editor. Both must be ready to assemble the film.'),
 '<div class="cn7-edit">'+button('image','▣　'+t('Hình','Picture')+landscape,s.image?'cn7-on':'')+button('voice','♫　'+t('Âm thanh','Audio')+'<span>'+Array.from({length:30},(_,i)=>'<i style="height:'+(10+(i*17)%31)+'px"></i>').join('')+'</span>',s.voice?'cn7-on':'')+'<output>'+(s.image&&s.voice?t('✓ Đủ hai phần, có thể ghép phim','✓ Both tracks are ready'):t('Đang chờ ','Waiting for ')+(!s.image?t('hình','picture'):t('âm thanh','sound')) )+'</output></div>']);
cn7('fal-models-catalog',/Modality references/,(s,t)=>[
 t('Tìm đúng loại AI cho nội dung cần làm','Find the right kind of AI for your media'),t('Chọn đầu ra bạn muốn trên kệ. Xem loại công cụ phù hợp trước khi kiểm tra khả năng sử dụng và giá.','Pick an output on the shelf. Review the model category before checking access and cost.'),
 '<div class="cn7-shelf">'+[landscape,'<b>▶</b>','<b>♫</b>'].map((x,i)=>button(i,x+[t('Ảnh','Image'),t('Phim','Film'),t('Tiếng','Audio')][i],i===s.mode?'cn7-on':'')).join('')+'</div><output>'+[t('Tạo ảnh từ mô tả','Text to image'),t('Tạo video từ ảnh','Image to video'),t('Đọc văn bản thành lời','Text to speech')][s.mode]+'</output>',k=>s.mode=+k]);
cn7('product-ad-campaign',/hook .* product benefit/,(s,t)=>[
 t('Dùng một bộ nhận diện cho nhiều khổ quảng cáo','Keep one campaign consistent across ad sizes'),t('Bấm vào quảng cáo để thử khổ vuông, ngang và dọc. Chai và nhãn hiệu giữ nguyên khi bố cục đổi.','Tap the ad to try square, wide and vertical placements. The bottle and branding stay consistent.'),
 button('ratio','<b>LOMA</b>'+cn7Bottle+'<small>'+['1:1','16:9','9:16'][s.mode]+'</small>','cn7-ad cn7-ad'+s.mode),()=>s.mode=(s.mode+1)%3]);
cn7('storytelling',/Shot planning/,(s,t)=>[
 t('Sắp xếp các cảnh để câu chuyện có mở đầu và kết thúc','Plan a story with a clear beginning and ending'),t('Bấm vào bức tranh ở giữa để sửa cảnh bị lạc mạch. Theo chiếc khinh khí cầu từ sáng đến tối.','Tap the middle panel to repair a continuity break. Follow the balloon from morning to evening.'),
 '<div class="cn7-story"><div>'+cn7Flight+t('Bình minh','Dawn')+'</div>'+button('fix',s.fix?cn7Flight+t('Buổi trưa','Noon'):cn7Host()+t('Sai cảnh · Đổi','Wrong shot · Replace'))+'<div>'+cn7Flight+t('Hoàng hôn','Dusk')+'</div></div>']);
cn7('cinematography',/camera movement/,(s,t)=>[
 t('Đổi góc máy để dẫn mắt người xem','Guide attention with camera movement'),t('Bấm vào kính ngắm để đổi giữa cảnh rộng, cảnh tiến gần và cảnh lia ngang.','Tap the viewfinder to switch between a wide shot, a push-in and a pan.'),
 button('lens',cn7Flight+'<b>●　'+[t('Toàn cảnh','Wide shot'),t('Tiến gần','Push in'),t('Lia ngang','Pan')][s.mode]+'</b><i></i>','cn7-lens cn7-cam'+s.mode),()=>s.mode=(s.mode+1)%3]);
cn7('heygen-video',/aspect ratio correction/,(s,t)=>[
 t('Chỉnh khung video để người dẫn luôn ở giữa','Reframe the presenter for your video'),t('Chạm vào khung hình để chuyển giữa màn hình ngang và dọc. Kiểm tra vị trí khuôn mặt và phụ đề.','Tap the frame to change orientation. Check that the face and captions still fit.'),
 button('portrait',cn7Host('#296a78',true)+'<strong>'+t('Chào mừng bạn đến với lớp học!','Welcome to the class!')+'</strong><small>'+(s.portrait?'9:16':'16:9')+'</small>','cn7-demo '+(s.portrait?'cn7-tall':''))]);
cn7('heygen-avatar',/Save to AVATAR File/,(s,t)=>[
 t('Lưu gương mặt và giọng nói để dùng lại cho nhiều video','Save a face and voice for future videos'),t('Bấm vào hồ sơ An để lưu nhân vật mẫu. Cùng người dẫn và giọng nói sẽ được dùng cho cả hai video.','Tap An’s profile to save this sample presenter. Both videos can then use the same face and voice.'),
 '<div class="cn7-passport">'+button('save',cn7Host()+'<b>An · '+t('Giọng trầm','Low voice')+'</b><span>'+(s.save?t('✓ Đã lưu','✓ Saved'):t('＋ Lưu hồ sơ','＋ Save profile'))+'</span>')+'<aside>'+[t('Bài học','Lesson'),t('Bản tin','News')].map(x=>'<div>'+(s.save?cn7Host():'◌')+x+'</div>').join('')+'</aside></div>']);
cn7('heygen-translate',/lip-sync/,(s,t)=>[
 t('Lồng tiếng video và khớp môi theo ngôn ngữ mới','Dub a presenter and match the new speech'),t('Bấm phụ đề để chuyển ngôn ngữ và xem nhịp miệng thay đổi. Hình minh họa không phát tiếng.','Tap the caption to switch languages and see the mouth timing change. This illustration is silent.'),
 '<div class="cn7-dub" style="--pace:'+['.34s','.18s','.26s'][s.mode]+'">'+cn7Host('#65518c',true)+button('locale',[t('Xin chào bạn!','Hello there!'),'Bonjour à tous !','¡Hola a todos!'][s.mode]+' ↻')+'</div>',()=>s.mode=(s.mode+1)%3]);
cn7('HeyGen Video Agent — NanoClaw Container Skill',/Write the Script/,(s,t)=>[
 t('Chuyển lời nhắn thành video có người dẫn','Turn a written message into a presenter video'),t('Chạm tờ kịch bản để đưa lời nhắn lên màn hình cùng người dẫn mẫu.','Tap the script to preview the message with a presenter.'),
 '<div class="cn7-script">'+button('cue','<b>'+t('Kịch bản','Script')+'</b><p>'+t('Hẹn gặp bạn lúc 9 giờ sáng mai!','See you tomorrow at 9!')+'</p>▶')+'<div>'+(s.cue?cn7Host('#255565',true)+t('Hẹn gặp bạn lúc 9 giờ sáng mai!','See you tomorrow at 9!'):'◌')+'</div></div>']);
cn7('liveavatar-demo',/No mic, no conversation/,(s,t)=>[
 t('Thử một cuộc trò chuyện với người dẫn ảo','Try a conversation with a virtual presenter'),t('Bấm nút nói trong buồng thử để gửi lời chào mẫu. Không dùng micro thật.','Press the talk button to send a sample greeting. No microphone is used.'),
 '<div class="cn7-talk">'+cn7Host('#5a748d',!!s.hello)+'<p>'+(s.hello?t('Chào An, mình nghe bạn rồi!','Hi An, I can hear you!'):t('Đang chờ bạn nói…','Waiting for you…'))+'</p>'+button('hello',s.hello?t('↺ Thử lại','↺ Start over'):t('● Nói lời chào','● Say hello'))+'</div>']);
cn7('liveavatar-debug',/OS-level mic mute/,(s,t)=>[
 t('Tìm lý do người dẫn ảo không nghe thấy bạn','Find why the avatar can’t hear you'),t('Kiểm tra hai công tắc micro mẫu. Cả trình duyệt và thiết bị đều cần cho âm thanh đi qua.','Check both mic switches. The browser and the device must both let sound through.'),
 '<div class="cn7-meter">'+[t('Micro máy','Device mic'),t('Quyền trình duyệt','Browser access')].map((x,i)=>button(i,x+'　'+(s[i]?'✓':'×'),s[i]?'cn7-on':'')).join('')+'<div class="'+(s[0]&&s[1]?'cn7-audible':'')+'">'+Array.from({length:21},(_,i)=>'<i style="--h:'+(15+((i*17)%64))+'px;animation-delay:-'+i*.09+'s"></i>').join('')+'</div><output>'+(s[0]&&s[1]?t('Đã có tín hiệu mẫu','Signal detected'):t('Chưa có âm thanh','No signal'))+'</output></div>']);
cn7('liveavatar-feedback',/only after explicit consent/,(s,t)=>[
 t('Xem lại góp ý trước khi đồng ý gửi','Review feedback before sharing it'),t('Mở phong bì để đọc bản nháp và thử cho phép hoặc từ chối. Không có góp ý nào được gửi đi.','Open the envelope to review the draft and try either choice. Nothing leaves this page.'),
 '<div class="cn7-note">'+(s.mode===1?'<article>'+t('Hình lên rõ nhưng chưa nghe tiếng.','The picture is clear but I can’t hear the voice.')+'<div>'+button('no',t('Giữ riêng','Keep private'))+button('yes',t('Cho phép','Allow'))+'</div></article>':button('open','<span>✉</span>'+[t('Đọc góp ý','Review feedback'),'',t('Đã giữ riêng · Xem lại','Kept private · Review'),t('Đã cho phép trong ví dụ · Xem lại','Allowed in preview · Review')][s.mode]))+'</div>',k=>s.mode=({open:1,no:2,yes:3})[k]]);
cn7('liveavatar-integrate',/Decision tree/,(s,t)=>[
 t('Thêm trợ lý ảo vào trang web của bạn','Add a virtual assistant to a website'),t('Bấm biểu tượng trò chuyện ở góc trang để thử cách nhúng trợ lý có sẵn.','Click the corner widget to preview an embedded assistant on a simple site.'),
 '<div class="cn7-embed"><b>'+t('Cẩm nang đi bộ','Walking guide')+'</b>'+landscape+button('chat',s.chat?cn7Host()+t('Bạn cần tìm đường?','Need directions?'):'☵ '+t('Trò chuyện','Chat'))+'</div>',undefined,/just wants an avatar/]);
cn7('runway-dev',/Signed output and upload URLs expire/,(s,t)=>[
 t('Giữ lại video sau khi đường dẫn tạm hết hạn','Keep a video after its temporary link expires'),t('Bấm vào video để lưu một bản, rồi tua thời gian đến khi đường dẫn hết hạn.','Tap the video to save a copy. Advance time to see what remains after the link expires.'),
 '<div class="cn7-cache">'+(s.expire?'<span>'+t('Liên kết đã hết hạn','Link expired')+'</span>':button('keep',cn7Flight+(s.keep?'✓':t('＋ Lưu bản sao','＋ Save a copy'))))+'<div>'+(s.keep?cn7Flight+t('Thư viện','Library'):t('Thư viện trống','Empty library'))+'</div></div>'+button('expire',s.expire?t('↺ Làm lại','↺ Reset'):t('◷ Tua thời gian','◷ Advance time')),k=>{if(k==='keep')s.keep=true;else{if(s.expire)s.keep=false;s.expire=!s.expire}}]);
cn7('runway-dev-setup',/Confirm the account and project/,(s,t)=>[
 t('Xác nhận đúng dự án trước khi dùng Runway','Confirm the project before using Runway'),t('Bấm vào bìa dự án muốn mở. Quyền truy cập của tài khoản mẫu quyết định bạn có thể tiếp tục hay không.','Tap a project folder to check whether the sample account has access.'),
 '<div class="cn7-access"><b>AN　/　Runway</b>'+[t('Phim mùa hè','Summer film'),t('Phim nội bộ','Internal film')].map((x,i)=>button(i,'<i></i>'+x,i===s.mode?'cn7-on':'')).join('')+'<output>'+(s.mode?t('Cần được cấp quyền vào dự án này','Project access required'):t('✓ Đã xác nhận quyền truy cập','✓ Access confirmed'))+'</output></div>',k=>s.mode=+k]);
cn7('runway-dev-models',/Wire success, loading, and error states/,(s,t)=>[
 t('Kết nối công cụ tạo video và xử lý khi có lỗi','Connect video generation and handle errors'),t('Bấm khung xem trước. Nếu còn thiếu ảnh đầu vào, thêm ảnh mẫu để thử lại.','Tap the preview. If the input image is missing, supply a sample and try again.'),
 button('retry',(s.mode===2?cn7Flight:'<span>'+(s.mode?'!':'▶')+'</span>')+'<b>'+[t('Tạo video từ ảnh','Make a video from an image'),t('Thiếu ảnh · Thêm ảnh mẫu và thử lại','Image required · Add sample and retry'),t('Đã có video · Làm lại','Ready · Reset')][s.mode]+'</b>','cn7-model'),()=>s.mode=(s.mode+1)%3]);
cn7('runway-dev-recipes',/required inputs/,(s,t)=>[
 t('Kiểm tra nguyên liệu cho một công thức tạo phim','Check what a video recipe needs'),t('Chọn ảnh và lời mô tả chuyển động trong công thức mẫu. Xem trước khi đủ cả hai.','Choose the picture and motion brief for this sample recipe. Preview when both are ready.'),
 '<div class="cn7-recipe">'+button('photo',landscape+'<b>'+(s.photo?'✓ ':'＋ ')+t('Ảnh nền','Scene')+'</b>')+button('action',(s.action?'✓ ':'＋ ')+t('Khinh khí cầu bay lên','Balloon rises'))+'<output>'+(s.photo&&s.action?cn7Flight:t('Chưa đủ nguyên liệu','Inputs missing'))+'</output></div>']);
cn7('runway-dev-workflows',/Confirm the published workflow/,(s,t)=>[
 t('Nối ứng dụng với quy trình đã xuất bản trên Runway','Connect an app to a published Runway workflow'),t('Chọn bản nháp hoặc bản đã xuất bản trên kệ. Chỉ bản công khai cho ứng dụng này mới trả về kết quả mẫu.','Pick a draft or a published version. Only the version published for this app returns a preview.'),
 '<div class="cn7-publish">'+select(t('Phiên bản','Version'),'mode',[t('Bản nháp','Draft'),t('Đã xuất bản','Published')],s.mode)+'<article>'+(s.mode?landscape+'✓ '+t('Ứng dụng đã nhận ảnh','Image received by app'):t('Chưa thể dùng bản nháp','Draft unavailable to the app'))+'</article></div>']);
cn7('runway-dev-characters',/End or cancel a Session/,(s,t)=>[
 t('Mở và kết thúc cuộc gọi với nhân vật ảo','Start and end a virtual character call'),t('Bấm điện thoại để thử cuộc gọi. Kết thúc để đóng phiên mẫu. Không truy cập camera hay micro.','Press the handset for a sample call. Hang up to close it. No camera or microphone is accessed.'),
 '<div class="cn7-call">'+(s.mode===1?cn7Host('#538177',true):'<span>AN</span>')+'<strong>'+[t('Sẵn sàng','Ready'),t('Đang trò chuyện','On a call'),t('Đã kết thúc','Call ended')][s.mode]+'</strong>'+button('call',s.mode===1?t('✕ Kết thúc','✕ Hang up'):t('☎ Gọi An','☎ Call An'),s.mode===1?'cn7-hang':'')+'</div>',()=>s.mode=s.mode===1?2:1]);
cn7('runway-dev-model-routers',/Explain a routed result/,(s,t)=>[
 t('Xem yêu cầu tạo ảnh được chuyển cho AI nào','See which model gets an image request'),t('Bấm vào yêu cầu để chạy thử. Kết quả mẫu ghi rõ công cụ được chọn mà không tạo ảnh thật.','Tap the request to try a routing check. The sample receipt identifies the chosen model without generating an image.'),
 '<div class="cn7-router">'+button('check',t('Ảnh phong cảnh · Kiểm tra','Landscape image · Check'))+'<div><b>A</b><b class="'+(s.check?'cn7-routed':'')+'">B</b><b>C</b></div><output>'+(s.check?t('Kết quả thử · Công cụ B được chọn','Preview result · Model B selected'):t('Chưa kiểm tra','Not checked yet'))+'</output></div>']);

}
{
// Compute Engine examples use fictional machines and times. The controls edit only the drawing.
const marks=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
 plot=(body,h=210)=>'<svg aria-hidden="true" viewBox="0 0 600 '+h+'">'+body+'</svg>',
 block=(x,y,w,h,c,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',
 word=(x,y,label,c='#e4f1ff',size=17)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="550" text-anchor="middle" fill="'+c+'">'+label+'</text>',
 line=(d,c='#7eb6e7',w=3)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" d="'+d+'"/>',
 lights='#91ebca',amber='#ffbd86',blue='#9fc7ff',dark='#102637',hint=txt=>'<output>'+txt+'</output>',pick=s=>k=>s.mode=+k;
add('compute-vm-creation',/Intent-Based Sizing Tiers/,({s,t})=>{
 const web=s.mode===1,done=s.preview;
 return [t('Chọn máy vừa sức cho trang web','Find the right size of computer for a website'),t('Chọn việc cần làm trên màn hình máy tính. Xem cấu hình đề xuất trước khi quyết định thuê máy.','Pick a task on the monitor. Preview the suggested computer before renting it.'),
 '<div class="gc7 gc7-work">'+plot(block(73,12,454,163,'#506878',14)+block(82,21,436,144,dark)+block(264,172,72,16,'#8196a4')+block(219,186,162,9,'#a1b0be')+
 (web?block(138,42,324,102,'#f1ece2')+block(151,52,298,12,'#698aba')+marks(3,i=>block(153+i*102,77,89,38,['#ffcd8c',lights,blue][i])+block(153+i*102,122,53,8,dark)):line('M249 67l-29 26 29 26m102-52 29 26-29 26m-36-65-29 80',lights,9)))+
 [t('Tập lập trình','Learn to code'),t('Chạy trang bán hàng','Host a shop')].map((v,i)=>button(i,v,i===s.mode?'on':'')).join('')+button('preview',done?t('Thu gọn','Hide details'):t('Xem cấu hình','See the plan'))+
 hint((web?'e2-standard-2':'e2-micro')+(done?' · '+(web?'30':'10')+' GB · '+t('Chờ bạn xác nhận, chưa tạo máy','Awaiting approval, no machine created'):''))+'</div>',web?/Standard Tier/:/Starter Tier/,k=>{if(k==='preview')s.preview=!done;else{s.preview=false;s.mode=+k}}];
});
add('compute-future-reservations',/Calendar-Mode Feasibility/,({s,t})=>{
 const day=s.mode;
 return [t('Tìm hai ngày liền nhau để thuê máy','Find two consecutive days to reserve machines'),t('Chạm ngày bắt đầu trên lịch. Cả hai ngày phải đủ máy. Ô có gạch là ngày đã hết chỗ.','Choose a starting date. Both days need capacity. Crossed dates are full.'),
 '<div class="gc7 gc7-month"><strong>'+t('Tháng 8 · 8 máy mỗi ngày','August · 8 machines per day')+'</strong><div>'+marks(7,i=>'<button type="button" data-act="'+i+'" '+(i===6?'disabled ':'')+'class="'+(i===1||i===4?'full ':'')+(i===day||i===day+1?'span':'')+'">'+(10+i)+'</button>')+'</div>'+hint((day===2||day===5)?t('Có thể gửi yêu cầu đặt chỗ. Chưa giữ máy.','You can submit a request. Nothing booked yet.'):t('Vướng một ngày hết chỗ. Thử dời lịch.','One day is full. Try moving the start.'))+'</div>',/FEASIBLE/,pick(s)]
});
add('compute-host-events-troubleshooting',/Classify the Termination Event/,({s,t})=>{
 const m=s.mode;
 return [t('Vì sao máy dừng lúc nửa đêm?','Why did the machine stop at midnight?'),t('Chạm vào các mốc trên nhịp hoạt động để phân biệt bảo trì, hỏng máy và lệnh tắt từ bên trong.','Inspect each point on the pulse to distinguish maintenance, a hardware failure and a shutdown inside the machine.'),
 '<div class="gc7 gc7-pulse">'+plot(marks(11,i=>block(20+i*56,20,1,115,'#2b4960',0))+line('M20 93H73L87 55L102 106L120 82H252L274 50L290 115H379V91H462L480 112H580',lights)+block(84+m*196,22,22,112,'#ffcb8d61')+word(95+m*196,18,'▼',amber,14),142)+
 ['22:00','00:00','02:00'].map((tm,i)=>button(i,tm,m===i?'on':'')).join('')+hint([t('Chuyển máy khi bảo trì. Dịch vụ vẫn chạy.','Live migration during maintenance. Service stayed up.'),t('Lỗi máy chủ vật lý. Máy ảo bị gián đoạn.','A host hardware fault interrupted the virtual machine.'),t('Hệ điều hành trong máy gửi lệnh tắt.','The operating system inside the machine shut it down.')][m])+'</div>',[/migrateOnHostMaintenance/,/hostError/,/guestTerminate/][m],pick(s)]
});
add('compute-log-troubleshooting',/empty-logs decision tree/,({s,t})=>{
 const n=!!s.number,w=!!s.wide;
 return [t('Tìm lại dòng ghi chép bị bỏ sót','Find the missing log entry'),t('Máy ngừng chạy lúc 08:42. Chạm tên máy để dùng đúng mã số và kéo dài khoảng giờ bằng cách bấm vào thước thời gian.','The machine stopped at 08:42. Tap its name to use the numeric ID, then tap the timeline to widen the search.'),
 '<div class="gc7 gc7-log">'+button('number',n?'#42091':t('Máy bán hàng','Shop computer'),n?'on':'')+namedAction7('wide',t('Đổi khoảng thời gian','Change time window'),plot(block(20,41,560,22,'#28394a')+block(w?20:335,41,w?560:245,22,blue)+marks(5,i=>word(45+i*127,94,['08:00','08:30','09:00','09:30','10:00'][i]))+word(223,32,'08:42',amber)+line('M223 39v29',amber,4),104))+
 hint(n&&w?t('08:42 · Ổ đĩa đã đầy','08:42 · Disk full'):t('Chưa thấy bản ghi. Kiểm tra mã máy và khoảng giờ.','No matches. Check the machine ID and time window.'))+'</div>',!n?/numeric .*instance_id/:/explicit time bounds/]
});
add('compute-mig-autoscaling-troubleshooting',/CAPPED_AT_MAX_NUM_REPLICAS/,({s,t})=>{
 const high=s.raised;
 return [t('Khách tăng mà số máy vẫn đứng yên','A traffic spike with no extra machines'),t('Đường màu cam là giới hạn số máy. Bấm vào đường này để xem vì sao ba máy nữa vẫn đang chờ.','Tap the orange ceiling to see what keeps three more machines from starting.'),
 '<div class="gc7">'+namedAction7('raised',t('Đổi giới hạn số máy','Change machine limit'),plot(marks(5,i=>block(80+i*91,159-i*29,74,26,i<2||high?lights:'#344e63')+word(117+i*91,179-i*29,i+1,dark))+'<g class="gc7-trace">'+line('M46 '+(high?33:124)+'h510',amber,4)+'</g>'+word(300,20,t('Giới hạn ','Limit ')+(high?5:2),amber),198),'gc7-canvas')+hint(high?t('Đã đủ 5 máy cho lượng khách trong ví dụ.','All five machines can now serve visitors.'):t('Cần 5 máy nhưng chỉ được phép chạy 2.','Five needed, only two allowed.'))+'</div>',/maxNumReplicas/]
});
add('compute-resource-availability-troubleshooting',/ZONE_RESOURCE_POOL_EXHAUSTED/,({s,t})=>{
 const a=s.mode;
 return [t('Còn hạn mức nhưng hết máy ở khu vực đã chọn','Enough quota, but no machines at this location'),t('Chọn một cụm nhà máy chủ khác. Cần hai chỗ trống trong cùng một khu.','Pick another site. Both machines need space at the same location.'),
 '<div class="gc7 gc7-sites">'+marks(3,i=>button(i,plot(block(34,21,178,140,'#63849b')+block(220,51,120,110,'#3c627d')+block(330,0,230,161,'#5985a3')+marks(15,k=>block(49+k%5*31,38+~~(k/5)*40,22,21,'#263a50'))+marks(12,k=>block(357+k%4*48,20+~~(k/4)*47,35,25,k<[12,9,11][i]?'#162637':lights)),176)+String.fromCharCode(65+i)+' · '+[0,3,1][i]+t(' chỗ trống',' free'),i===a?'on':''))+hint(a===1?t('B đủ chỗ. Có thể đề xuất chuyển sang đây.','B has room. Suggest this location.'):t('Chưa đủ 2 chỗ. Hạn mức dự án vẫn còn.','Not enough space for two. The project still has quota.'))+'</div>',/zone with sufficient capacity/i,pick(s)]
});
add('compute-mig-healthcheck-troubleshooting',/autohealing recreate loops/,({s,t})=>{
 const fixed=s.late;
 return [t('Máy đang khởi động nhưng đã bị báo hỏng','A healthy machine keeps restarting too soon'),t('Chạm đồng hồ để dời lần kiểm tra đầu tiên qua lúc máy sẵn sàng.','Tap the clock to move the first health check past startup.'),
 '<div class="gc7 gc7-clock">'+namedAction7('late',t('Dời thời điểm kiểm tra','Change check time'),plot('<circle cx="155" cy="105" r="84" fill="#152637" stroke="#375473" stroke-width="13"/><path fill="none" stroke="'+lights+'" stroke-width="13" d="M155 21A84 84 0 1 1 71 105"/>'+line('M155 105L'+(fixed?'98 64':'225 105'),amber,6)+word(155,141,(fixed?100:30)+' s',amber,22)+word(403,88,t('Khởi động xong','Ready after'))+word(403,134,'90 s',lights,34)),'gc7-canvas')+hint(fixed?t('100 giây · Máy đã trả lời. Vòng lặp dừng.','100 seconds · The machine responds. The loop stops.'):t('30 giây · Chưa kịp trả lời đã bị tạo lại.','30 seconds · Replaced before it can answer.'))+'</div>',/initial delay/i]
});
add('compute-on-demand-reservations',/inUseCount/,({s,t})=>{
 const used=3+!!s.a+!!s.b+!!s.c;
 return [t('Còn bao nhiêu máy đã đặt mà chưa dùng?','How many reserved machines are still free?'),t('Bấm vào ba chỗ phía bên phải để đưa máy vào sử dụng hoặc trả về.','Tap the three slots on the right to use or release reserved capacity.'),
 '<div class="gc7 gc7-seats">'+marks(6,i=>{const key='abc'[i-3],active=i<3||s[key];return '<button type="button" '+(i<3?'disabled':'data-act="'+key+'"')+' class="'+(active?'busy':'')+'">'+(active?'●':'○')+'<br>0'+(i+1)+'</button>'})+hint(used+' / 6 '+t('đang dùng','in use')+' · '+(used===6?t('Hết chỗ','Full'):(6-used)+t(' còn trống',' available')))+'</div>',/inUseCount/]
});
add('compute-spot-capacity-advice',/Score Evaluation Rubric/,({s,t})=>{
 const i=s.mode;
 return [t('Chọn nơi chạy việc có thể bị gián đoạn','Where can a short, interruptible job run?'),t('Bấm vào từng đường chạy để xem khả năng lấy được máy và thời gian dự kiến trước khi bị thu hồi.','Tap a track to compare availability and estimated time before a machine is reclaimed.'),
 '<div class="gc7 gc7-tracks">'+marks(3,j=>button(j,'<b>'+String.fromCharCode(65+j)+'</b><i style="--w:'+ [3,17,100][j]+'%"></i><span>'+[1,10,60][j]+t(' phút',' min')+'</span>',i===j?'on':''))+hint([t('Khó có máy. Nên thử nơi khác.','Low availability. Try a different site.'),t('Khả năng vừa phải. Lưu tiến độ thường xuyên.','Moderate availability. Save progress often.'),t('Dễ tìm máy hơn. Thời gian vẫn là ước tính.','Higher availability. Duration is still an estimate.')][i])+'</div>',/estimatedUptime/,pick(s)]
});
add('cloud-run-basics',/Cloud Run Basics/,({s,t})=>{
 const i=s.mode;
 return [t('Chọn cách chạy ứng dụng theo nhịp công việc','Match an app to the rhythm of its work'),t('Bấm lên từng dải thời gian. Khoảng sáng cho biết khi nào công việc diễn ra.','Tap a timeline. The lit segments show when work happens.'),
 '<div class="gc7 gc7-run">'+[t('Khách mở trang','Page visits'),t('Chốt sổ mỗi tối','Nightly close'),t('Nhặt đơn liên tục','Watch an inbox')].map((txt,j)=>button(j,txt+plot(marks(24,h=>block(h*25,3,20,20,[[1,2,8,14,15,21].includes(h),h>19,h%3!==2][j]?lights:'#32516b',3)),28),i===j?'on':'')).join('')+hint([t('Dịch vụ trả lời khi có người truy cập.','A service responds to requests.'),t('Tác vụ chạy theo giờ rồi kết thúc.','A scheduled job runs to completion.'),t('Nhóm xử lý luôn chờ lấy đơn mới.','A worker pool pulls new orders.')][i])+'</div>',[/Responds to HTTP/,/Executes parallelizable/,/Worker pools:/i][i],pick(s)]
});
add('workload-manager-basics',/Inspect evaluation results/,({s,t})=>{
 const n=s.checked;
 return [t('Kiểm tra xem cửa hàng nào còn thiếu bản sao lưu','Check which shop is missing a backup'),t('Bấm con dấu trên phiếu để kiểm tra quy tắc của cửa hàng trong ví dụ. Mở dòng bị đánh dấu rồi kiểm tra lại.','Stamp the sample checklist to check a shop rule. Open the flagged entry and check again.'),
 '<div class="gc7 gc7-paper"><strong>'+t('Mỗi cửa hàng cần một bản sao lưu','Each store needs a backup')+'</strong><p>'+t('Cửa hàng phía Bắc','North shop')+'  '+(n?'✓':'…')+'</p>'+button('shop',t('Cửa hàng phía Nam','South shop')+'  '+(s.checked?(s.shop?'✓':'!'):s.shop?t('Đã bổ sung','Added'):'…'),s.checked&&!s.shop?'issue':'')+button('check',t('Kiểm tra','Inspect'),'stamp')+hint(!s.checked?t('Chờ kiểm tra','Not checked'):s.shop?t('2 / 2 đạt yêu cầu','2 / 2 passed'):t('Cửa hàng phía Nam thiếu bản sao lưu. Bấm để bổ sung.','South shop needs a backup. Tap to add it.'))+'</div>',/Inspect evaluation results/,k=>{if(k==='check'){if(s.checked&&s.shop){s.checked=false;s.shop=false}else s.checked=true}else if(s.checked){s.shop=!s.shop;s.checked=false}else s.checked=true}]
});
add('cloud-databases-onboarding',/Requirement Discovery/,({s,t})=>{
 const a=s.mode,m=s.plan;
 return [t('Chọn nơi lưu dữ liệu theo nhu cầu của bạn','Pick a database based on your needs'),t('Chọn loại dữ liệu trên trang sổ. Mở đề xuất để xem lý do trước khi lập kế hoạch.','Choose what the notebook will hold. Open the recommendation to see why it fits before planning.'),
 '<div class="gc7 gc7-data">'+button(0,plot(block(100,10,400,163,'#eee4d4')+marks(4,i=>block(116,27+i*35,369,28,i===0?'#84c8ca':'#d2c7b5')+word(165,48+i*35,['#','21','22','23'][i],dark)+word(300,48+i*35,[t('Mặt hàng','Product'),t('Trà','Tea'),t('Bánh','Cake'),t('Cà phê','Coffee')][i],dark)),190)+t('Bảng đơn hàng','Order tables'),a?'':'on')+
 button(1,plot(marks(3,i=>block(105+i*49,10+i*33,290,86,['#91d5bd','#ffca85','#94bcff'][i])+word(248+i*49,34+i*33,'✎  '+(i+1),dark)),190)+t('Ghi chú trên điện thoại','Mobile notes'),a?'on':'')+button('plan',m?t('Đóng đề xuất','Close suggestion'):t('Xem đề xuất','See suggestion'))+hint(m?(a?t('Firestore lưu từng ghi chú riêng và đồng bộ giữa các máy.','Firestore keeps separate notes in sync across devices.'):t('Cloud SQL giúp liên kết đơn hàng với sản phẩm.','Cloud SQL can link orders to products.')):t('Ví dụ minh họa · Chưa tạo cơ sở dữ liệu','Example · No database created'))+'</div>',m?/Deliver Recommendation/:/Requirement Discovery/,k=>{if(k==='plan')s.plan=!m;else{s.mode=+k;s.plan=false}}]
});
add('alloydb-basics',/Explain Backup Lifecycle/,({s,t})=>{
 const m=s.mode;
 return [t('Bản sao lưu vẫn còn khi kho dữ liệu gốc biến mất','A backup can outlive the original database'),t('Bấm vào kho AlloyDB để tạo bản sao riêng. Thử ẩn kho gốc và xem phần nào vẫn còn.','Tap the AlloyDB database to make a separate backup. Hide the original and see what remains.'),
 '<div class="gc7 gc7-db">'+button('store',plot(marks(3,i=>'<path d="M143 '+(45+44*i)+'a157 27 0 0 1 314 0v35a157 27 0 0 1-314 0Z" fill="'+(m===2?'#30495f':blue)+'" stroke="'+dark+'" stroke-width="3"/><ellipse cx="300" cy="'+(45+44*i)+'" rx="157" ry="27" fill="'+(m===2?'#44617c':'#d0e5ff')+'"/>'))+[t('Tạo bản sao','Make a backup'),t('Ẩn kho gốc','Hide original'),t('Hiện lại kho gốc','Show original')][m])+(m?'<aside>▤<br>'+t('Bản sao độc lập','Independent copy')+'</aside>':'')+hint(m===2?t('Vẫn giữ bản sao đã tạo trước đó.','The earlier backup remains available.'):t('Kho gốc đang hoạt động.','Original database available.'))+'</div>',/independently of the source cluster/,()=>s.mode=(m+1)%3]
});

}
{
// These are local, reversible illustrations. They never publish or send anything.
const mt7Out=x=>'<output class="mt7-out" aria-live="polite">'+x+'</output>';
const mt7Pick=(k,x,on)=>'<button type="button" data-act="'+k+'" aria-pressed="'+!!on+'">'+x+'</button>';
add('supabase',/Making and Committing Schema Changes/,({s,t})=>{
 const columns=[t('Mã đơn','Order'),t('Số tiền','Amount'),t('Ngày giao','Delivery date')],dates=['21/06','22/06','24/06'];
 return [t('Thử thêm ngày giao vào sổ đơn hàng','Add delivery dates to the order book'),t('Bấm cột cuối để thử thay đổi cấu trúc bảng trên máy. Supabase kiểm tra thay đổi trước khi lưu hướng dẫn cập nhật cho cả nhóm.','Tap the last column to try a local table change. Supabase checks it before saving update instructions for the team.'),
 '<div class="mt7 mt7-table">'+columns.map((v,i)=>{const c='<b>'+v+'</b>'+[1,2,3].map((a,j)=>'<span>'+[345+a,'$'+a*12,s.add?dates[j]:'· · ·'][i]+'</span>').join('');return i===2?mt7Pick('add',(s.add?'✓ ':'＋ ')+c,s.add):'<div>'+c+'</div>'}).join('')+'</div>'+mt7Out(s.add?t('Bản thử đã có cột mới. Kiểm tra rồi tạo một bản cập nhật.','The preview has a new column. Check it and create one migration.'):t('Bản gốc · 2 cột, 3 đơn hàng','Original · 2 columns, 3 orders')),s.add?/Run advisors/:/Imperative migrations/];
});
add('supabase-postgres-best-practices',/Supabase Postgres Best Practices/,({s,t})=>{
 const a=s.index;
 return [t('Tra một đơn hàng mà không phải lật cả sổ','Find an order without paging through the book'),t('Chạm vào thẻ mục lục để so cách tìm đơn 106. Đây là minh họa cách chỉ mục giúp tra cứu, không phải kết quả đo tốc độ.','Tap the index tab to compare ways to find order 106. This illustrates how an index helps, without estimating actual speed.'),
 '<div class="mt7 mt7-fan">'+[101,102,103,104,105,106,107].map((n,i)=>'<span style="--i:'+i+'" class="'+(n===106?'target':!a&&i<5?'turn':'')+'">'+n+'</span>').join('')+mt7Pick('index',a?t('✓ Mục lục','✓ Index'):t('＋ Mục lục','＋ Index'),a)+'</div>'+mt7Out(a?t('Mục lục chỉ thẳng tới đơn 106.','The index points straight to order 106.'):t('Tìm lần lượt từ 101 đến 106.','Check each order from 101 to 106.')),/query-missing-indexes/];
});
add('stripe-projects',/Choose a workflow/,({s,t})=>{
 const h=s.os===0;
 return [t('Kết nối dịch vụ cho dự án qua Stripe','Connect services to a project through Stripe'),t('Chọn nơi trợ lý chạy để xem ai giữ chìa khóa truy cập dịch vụ. Mỗi dự án minh họa dùng một cách từ đầu đến cuối.','Choose where the assistant runs to see where service keys stay. Each sample project follows one path throughout.'),
 '<div class="mt7 mt7-keys">'+select(t('Trợ lý chạy','The assistant runs'),'os',t(['Trên đám mây','Trên máy của bạn'],['In the cloud','On your computer']),s.os)+'<div>'+['Stripe',t('Máy của bạn','Your computer')].map((v,i)=>'<div><b>'+v+'</b>'+(h!==(i===1)?'<svg viewBox="0 0 160 60" aria-hidden="true"><path d="M61 25h73v11h-11v11h-13V36H61" fill="#ffcf73"/><circle cx="48" cy="30" r="18" fill="none" stroke="#ffcf73" stroke-width="11"/></svg>':'<span>••••</span>')+'</div>').join('')+'</div></div>'+mt7Out(h?t('Stripe giữ khóa. Trợ lý chỉ dùng tên dịch vụ đã kết nối.','Stripe holds the key. The assistant refers to the connected service by name.'):t('Stripe chuyển khóa về máy để ứng dụng dùng trực tiếp.','Stripe provides the key to the local machine for direct use.')),h?/Stripe stores the secrets/:/Secrets are pulled/];
});
add('amazon-product-research',/Amazon Product Research/,({s,t})=>{
 const price=[20,25,30][s.mode],costs=[8,2,4,price*.15,2],profit=price-costs.reduce((a,b)=>a+b,0);
 return [t('Bán một chiếc cốc còn lãi bao nhiêu?','How much is left from selling a mug?'),t('Bấm giá trên nhãn để thử ba mức giá. Khi nghiên cứu thị trường Amazon, trợ lý còn xem nhu cầu, đối thủ và rào cản gia nhập. Các chi phí dưới đây chỉ để minh họa.','Tap the price tag to test three prices. The research also checks demand, competitors and barriers to entry. Costs below are illustrative.'),
 '<div class="mt7 mt7-mug"><div><svg viewBox="0 0 210 170" aria-hidden="true"><path d="M130 47c87-22 75 72 0 68" fill="none" stroke="#e6925c" stroke-width="17"/><path d="M25 30h123v87q0 29-29 29H54q-29 0-29-29Z" fill="#ffa973"/><ellipse cx="86" cy="30" rx="61" ry="13" fill="#ffddae"/><ellipse cx="86" cy="31" rx="51" ry="8" fill="#864736"/><path d="M42 50v60q0 15 13 16" fill="none" stroke="#ffcfac" stroke-width="8" stroke-linecap="round"/></svg>'+button('price','$'+price+'　↻')+'</div><div>'+t(['Giá vốn','Vận chuyển','Xử lý đơn','Phí Amazon','Quảng cáo'],['Product cost','Shipping','Fulfillment','Amazon fees','Marketing']).map((x,i)=>'<span>'+x+' <b>−$'+costs[i].toFixed(2)+'</b></span>').join('')+'<strong>'+t('Lãi','Profit')+' $'+profit.toFixed(2)+'</strong><i style="width:'+profit/price*100+'%"></i></div></div>',/Total cost breakdown/,()=>s.mode=(s.mode+1)%3];
});
add('better-auth-best-practices',/Better Auth Integration Guide/,({s,t})=>{
 const m=s.mode;
 return [t('Đổi địa chỉ đăng nhập qua hai hộp thư','Change your sign-in address through two inboxes'),t('Mở thư xác nhận ở địa chỉ hiện tại trước. Sau đó xác minh địa chỉ mới để hoàn tất việc đổi email trong ví dụ.','Open the approval message at your current address first. Then verify the new address to finish this sample email change.'),
 '<div class="mt7 mt7-mail">'+t(['Hộp thư cũ','Hộp thư mới'],['Old inbox','New inbox']).map((v,i)=>button('inbox'+i,'<span class="'+(m>i?'opened':m===i?'arrived':'')+'"><i></i><b>'+(m>i?'✓':m===i?'1':'0')+'</b></span>'+v)).join('')+'</div>'+mt7Out(m===2?t('Đã đổi địa chỉ trong ví dụ. Bấm để thử lại.','Sample address changed. Tap to replay.'):s.early?t('Hộp thư mới chưa có thư. Hãy xác nhận ở địa chỉ cũ trước.','Nothing in the new inbox yet. Approve at the old address first.'):m?t('Đã chấp thuận. Mở thư gửi tới địa chỉ mới.','Approved. Open the message at the new address.'):t('Đang chờ chủ địa chỉ cũ chấp thuận.','Awaiting approval from the old address.')),/Change email flow/,k=>{s.early=m===0&&k==='inbox1';s.mode=m===2?0:k==='inbox'+m?m+1:m===1?0:m}];
});
add('prisma-postgres-setup',/Prisma Postgres setup/,({s,t})=>{
 const existing=!s.empty;
 return [t('Tìm kho dữ liệu trước khi tạo kho mới','Look for a database before creating another'),t('Bấm vào ngăn dữ liệu của dự án để thử khi đã có kho hoặc chưa có. Prisma ưu tiên dùng lại kết nối đã xác minh.','Tap the project’s data bay to try it with and without a database. Prisma reuses a verified connection first.'),
 '<div class="mt7 mt7-bay">'+mt7Pick('empty','<span>'+(existing?'<i></i><i></i><i></i>':'＋')+'</span>'+t('Dự án cửa hàng','Shop project'),existing)+'<div><b>'+(existing?t('Đã tìm thấy kho','Database found'):t('Chưa có kho','No database yet'))+'</b><p>'+(existing?t('Xác nhận đúng dự án và môi trường rồi kết nối lại.','Verify project and environment, then reconnect.'):t('Có thể tạo kho tạm. Cần nhận quyền sở hữu trước khi kho hết hạn.','A temporary database is available. Claim it before it expires.'))+'</p></div></div>',existing?/Existing connection or connected integration/:/Temporary development database/];
});
add('prisma-driver-adapter-implementation',/Prisma SQL Driver Adapter Implementation/,({s,t})=>{
 const n=s.mode,rows=[['2026-04-18','18/04/2026'],['15.90','15.90'],['9007199254740993','9007199254740993']];
 return [t('Đọc đúng từng ô khi chuyển dữ liệu vào ứng dụng','Keep cell values intact on the way into the app'),t('Chọn ô trên phiếu bán hàng để xem bộ chuyển đổi đọc ngày, số tiền và mã dài. Đổi cách hiển thị vẫn phải giữ nguyên giá trị.','Tap a sale entry to see how the adapter reads dates, amounts and long IDs. Formatting can change while the value stays intact.'),
 '<div class="mt7 mt7-slip">'+t(['Ngày','Số tiền','Mã đơn'],['Date','Amount','Order ID']).map((v,i)=>mt7Pick(i,v+' <b>'+rows[i][0]+'</b>',n===i)).join('')+'<div>'+t(['Ngày trên lịch','Số thập phân','Số nguyên dài'],['Calendar date','Decimal value','Long integer'])[n]+'<strong>'+rows[n][1]+'</strong></div></div>',[/date-only/,/decimal\/numeric/,/preserve 64-bit/][n],k=>s.mode=+k];
});
add('prisma-upgrade-v7',/Upgrade to Prisma ORM 7/,({s,t})=>{
 const parts=t(['Gói cài đặt','Cấu hình','Kết nối','Tạo lại ứng dụng khách'],['Packages','Configuration','Connection','Regenerate client']),m=s.mode;
 return [t('Nâng kết nối dữ liệu từ Prisma 6 lên 7','Upgrade a Prisma 6 data connection to version 7'),t('Bấm lần lượt từng khớp sáng để nâng cấp dự án dùng PostgreSQL. Mỗi khớp là một phần cần đổi cùng phiên bản.','Tap each glowing joint to upgrade a PostgreSQL project. These pieces must be updated together.'),
 '<div class="mt7 mt7-rail"><b>6</b>'+parts.map((v,i)=>button('joint'+i,'<i>'+(m>i?'✓':i+1)+'</i><span>'+v+'</span>',m>i?'fitted':m===i?'fit':'')).join('')+'<b>7</b></div>'+mt7Out(t(['Nâng các gói lên phiên bản 7.','Chọn cách nạp mã và chuyển cấu hình sang tệp riêng.','Gắn bộ kết nối PostgreSQL và sửa cách gọi.','Tạo lại phần kết nối cho ứng dụng.','Đã ghép đủ bốn phần trong ví dụ. Bấm để làm lại.'],['Update the packages to version 7.','Choose a module format and move the configuration to a separate file.','Attach the PostgreSQL adapter and update the app calls.','Regenerate the client used by the app.','All four parts fit in this example. Tap to restart.'])[m]),[/Update packages to v7/,/Choose your module format/,/Install and configure a driver adapter/,/Regenerate client/,/Run migrations and generate/][m],k=>{s.mode=m===4?0:k==='joint'+m?m+1:m}];
});
add('prisma-compute',/Prisma Compute/,({s,t})=>{
 const m=s.mode;
 return [t('Mở bản xem thử và kiểm tra ứng dụng vừa đưa lên mạng','Open a preview and verify the deployed app'),t('Bấm vào cửa sổ xem thử để đưa bản thử lên, rồi mở đường dẫn của nó. Trang chính vẫn hiển thị bản cũ.','Tap the preview window to deploy a sample build, then open its link. The main site keeps serving the old release.'),
 '<div class="mt7 mt7-browser"><div><b>●　●　●　 '+t('Trang chính','Main site')+'</b>'+landscape+'</div>'+button('build','<b>●　●　●　 '+t('Bản thử','Preview')+'</b>'+(m===2?landscape:'<span>'+(m?t('↗ Mở bản thử','↗ Open preview'):t('↑ Đưa bản thử lên','↑ Deploy preview'))+'</span>'))+'</div>'+mt7Out(t(['Bản thử chỉ có trên máy.','Đã có địa chỉ riêng. Cần thử mở trang.','Trang đã phản hồi. Kiểm tra dịch vụ và báo lại địa chỉ bản thử.'],['The preview is local.','Preview address ready. Open it to verify the app.','Page responded. Check the service and report the preview address.'])[m]),m?/Request each printed URL/:/Deploy a preview/,()=>s.mode=(m+1)%3];
});
add('prisma-mongodb-upgrade',/Prisma MongoDB Upgrade Path/,({s,t})=>{
 const blocked=s.multi||s.risk;
 return [t('Dự án MongoDB có thể chuyển từ Prisma 6 lên 8 không?','Can this MongoDB app move from Prisma 6 to 8?'),t('Bật từng điều kiện trên bản đồ để xem đường đi phù hợp theo hướng dẫn này. Prisma 7 không có lộ trình nâng cấp MongoDB.','Switch on a constraint to see the route in this guide. Version 7 has no MongoDB upgrade path.'),
 '<div class="mt7 mt7-road"><svg viewBox="0 0 460 114" aria-hidden="true"><path d="M50 60H410M50 60C132 -2 332 -2 410 60" stroke="#61798a" stroke-width="5" fill="none"/><path d="'+(blocked?'M50 60q-55 55 39 40q72-18 7-40H50':'M50 60C132 -2 332 -2 410 60')+'" fill="none" stroke="#84eccc" stroke-width="6"/>'+[6,7,8].map((n,i)=>'<circle cx="'+(50+i*180)+'" cy="60" r="24" fill="'+(i===1?'#973f49':'#37597a')+'"/><text x="'+(50+i*180)+'" y="68" text-anchor="middle" fill="white" font-size="22">'+n+'</text>').join('')+'<path d="m210 80 40-40" stroke="#ffb698" stroke-width="4"/></svg>'+mt7Pick('multi',t('Nhiều bản ghi phải đổi cùng lúc','Records must change together'),s.multi)+mt7Pick('risk',t('Cần phiên bản ổn định','Stable release required'),s.risk)+'</div>'+mt7Out(s.risk?t('Giữ bản 6 cho tới khi hỗ trợ MongoDB ổn định.','Stay on 6 until MongoDB support is stable.'):s.multi?t('Giữ bản 6 hoặc chuẩn bị cách thay thế giao dịch trước.','Stay on 6 or plan equivalent transactions first.'):t('Có thể thử bản 8 trên bản sao và kiểm tra trước khi chuyển.','Try version 8 on a copy and verify before switching.')),s.risk?/Team cannot absorb/:s.multi?/multi-document transactions/:/Risk-averse but interested/];
});
add('prisma-orm-setup',/Prisma ORM setup/,({s,t})=>{
 const ok=s.same;
 return [t('Ứng dụng có đang đọc đúng kho dữ liệu?','Is the app reading the right database?'),t('Chạm vào điểm nối của ứng dụng để khớp với kho mà công cụ cài đặt đã chọn. Kiểm tra bằng cách đọc một dòng, dữ liệu vẫn nguyên vẹn.','Tap the app connector to match the database used by the setup tool. Verify with a read-only query that leaves the data intact.'),
 '<div class="mt7 mt7-cord"><div>'+t('Công cụ cài đặt','Setup tool')+'</div><svg viewBox="0 0 180 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25H180" stroke="#8df0d3"/><path d="'+(ok?'M0 95C105 95 55 25 180 25':'M0 95H180')+'" stroke="'+(ok?'#8df0d3':'#ffb776')+'"/></svg><b>'+t('Cửa hàng','Shop')+'</b>'+button('point',t('Ứng dụng','App')+' ◉')+'<b>'+t('Kho trống','Empty store')+'</b></div>'+mt7Out(ok?t('Đọc thành công · Đơn 018 · 2 quyển sổ','Read succeeded · Order 018 · 2 notebooks'):t('Hai nơi đang dùng hai kho khác nhau.','The two connections point to different databases.')),ok?/read-only query/:/CLI and the application/,()=>s.same=!s.same];
});
add('typefully',/Typefully Skill/,({s,t})=>{
 const i=s.mode;
 return [t('Đặt lịch cho một bài trên nhiều mạng xã hội','Schedule one post across social networks'),t('Chạm vào ô trống để đặt bản nháp, rồi chạm lại để xác nhận lịch tự đăng. Minh họa này không đăng bài thật.','Tap the free slot to place the draft, then tap again to confirm automatic posting. This example never publishes a real post.'),
 '<div class="mt7 mt7-week"><b>X　+　LinkedIn</b><p>“'+t('Hẹn gặp tại triển lãm cuối tuần!','See you at the weekend show!')+'”</p><div><span>09:00<br>'+t('Đã đặt','Taken')+'</span>'+button('slot','12:00<br>'+t(['＋ Đặt chỗ','◷ Dự kiến','✓ Đã hẹn'],['＋ Plan','◷ Planned','✓ Scheduled'])[i])+'<span>15:00<br>'+t('Đã đặt','Taken')+'</span></div></div>'+mt7Out(t(['Một bản nháp cho hai mạng xã hội.','Đã ghi ngày giờ. Bài chưa tự đăng.','Bài sẽ tự đăng lúc 12 giờ trong ví dụ.'],['One draft for both networks.','The date is reserved. Publishing is still off.','The sample post will go live at noon.'])[i]),i?/Planned drafts/:/One draft per post/,()=>s.mode=(i+1)%3];
});
add('convex-create-component',/Convex Create Component/,({s,t})=>{
 const a=s.plug;
 return [t('Gắn một bộ đếm riêng vào ứng dụng','Plug a self-contained counter into an app'),t('Chạm vào bộ đếm để gắn nó. Ứng dụng kiểm tra người dùng rồi gọi bộ đếm, còn bộ đếm giữ dữ liệu riêng.','Tap the counter to attach it. The app verifies the user and calls the counter, which keeps its own data.'),
 '<div class="mt7 mt7-socket"><strong>'+t('Ứng dụng','App')+'　✓ '+t('Đã đăng nhập','Signed in')+'</strong><div class="'+(a?'fixed':'')+'">'+button('plug','<i></i>'+t('Bộ đếm lượt thích','Like counter')+'<b>'+String(s.mode).padStart(3,'0')+'</b>')+'</div>'+(a?button('like','♡ '+t('Thích','Like')):'＋')+'</div>'+mt7Out(a?t('Bấm trái tim để gửi một lượt thích qua ứng dụng.','Tap the heart to send a like through the app.'):t('Bộ đếm đang tách rời.','Counter detached.')),a?/Keep authentication in the app/:/Wire the component/,k=>{if(k==='plug')s.plug=!s.plug;else s.mode++}];
});
add('add-analytics-instrumentation',/add-analytics-instrumentation/,({s,t})=>{
 const m=s.mode;
 return [t('Lập kế hoạch đo số đơn mua thành công','Plan how to measure successful purchases'),t('Thử mua cuốn sổ trên màn hình mẫu. Trợ lý lần theo thay đổi ở bước thanh toán và đề xuất thời điểm nên ghi nhận một đơn.','Try buying the notebook in the mock shop. The assistant traces the checkout change and proposes when to count a sale.'),
 '<div class="mt7 mt7-shop"><div><i>✳</i><b>'+t('Sổ kẻ dòng','Lined notebook')+' · $8</b>'+button('pay',t(['Mua thử','Xác nhận đơn','✓ Đã mua · Thử lại'],['Try checkout','Confirm order','✓ Purchased · Retry'])[m])+'</div><div><b>'+t('Kế hoạch đo','Tracking plan')+'</b><p>'+t(['Cần biết bao nhiêu đơn hoàn tất.','Khách đã mở thanh toán. Chưa tính đơn.','Ghi nhận khi cửa hàng xác nhận đơn, kèm số tiền và loại tiền.'],['Count completed orders.','Checkout opened. No sale yet.','Record the confirmation with the amount and currency.'])[m]+'</p>'+(m===2?'<strong>$8 · USD</strong>':'')+'</div></div>',m===2?/What properties it sends/:/Capture intent/,()=>s.mode=(m+1)%3];
});
add('diff-intake',/diff-intake/,({s,t})=>{
 const edits=t(['Sửa tài liệu','Tối ưu tốc độ','Sửa lỗi giỏ hàng','Thêm thanh toán'],['Edit docs','Improve speed','Fix cart','Add checkout']),m=s.add?3:s.fix?2:s.perf?1:0;
 return [t('Lọc thay đổi cần kiểm tra số liệu','Which changes need analytics review?'),t('Đánh dấu các thay đổi sẽ đi cùng một bản cập nhật. Thay đổi ảnh hưởng nhất quyết định mức cần kiểm tra.','Select changes for one release. The highest-impact edit determines how much analytics review it needs.'),
 '<div class="mt7 mt7-diff"><div><b>✓　'+edits[0]+'</b>'+['perf','fix','add'].map((v,i)=>mt7Pick(v,(s[v]?'✓':'＋')+'　'+edits[i+1],s[v])).join('')+'</div><div>'+[3,2,1,0].map(i=>'<i class="'+(m>=i?'lit':'')+'" style="--i:'+i+'"></i>').join('')+'<strong>'+t(['Bỏ qua','Thấp','Vừa','Cao'],['Skip','Low','Medium','High'])[m]+'</strong></div></div>'+mt7Out(t(['Chỉ có tài liệu nên dừng ở bản tóm tắt.','Kiểm tra xem nơi ghi nhận có thay đổi.','Kiểm tra lại điều kiện tính đơn.','Tìm những hành động mới cần ghi nhận.'],['Docs only. Stop at the summary.','Check whether tracking moved.','Recheck the conditions for counting orders.','Find new outcomes worth tracking.'])[m]),/highest implication present/];
});
add('discover-analytics-patterns',/discover-analytics-patterns/,({s,t})=>{
 const a=s.rules;
 return [t('Đặt tên mới theo đúng cách nhóm đang dùng','Match new event names to the team’s style'),t('Mở sổ quy ước để xem cách đặt tên thay đổi. Khi không có quy định, trợ lý xem các tên sẵn có của nhóm.','Open the style guide to see how the naming changes. Without a rule, the assistant looks for patterns in existing names.'),
 '<div class="mt7 mt7-stamp">'+button('rules',(a?'✓ ':'＋ ')+t('Sổ quy ước','Style guide')+'<small>'+(a?t('Viết hoa từng từ','Capitalize words'):t('Chưa mở','Closed'))+'</small>')+'<div><small>'+t('Tên đã có','Existing names')+'</small><p>'+t('xem_hàng · thêm_hàng','item_viewed · item_added')+'</p><small>'+t('Tên đề xuất','Proposed name')+'</small><strong>'+(a?t('Đã Mua Hàng','Item Purchased'):t('mua_hàng','item_purchased'))+'</strong></div></div>'+mt7Out(a?t('Ưu tiên quy ước đã viết của nhóm.','The written convention takes precedence.'):t('Tên hiện có dùng dấu gạch dưới.','Current names use underscores.')),a?/Repo instrumentation context first/:/Amplitude MCP second/];
});
add('discover-event-surfaces',/discover-event-surfaces/,({s,t})=>{
 const a=s.sent;
 return [t('Phân biệt bấm gửi với đăng ký thành công','Tell a click apart from a completed signup'),t('Bấm gửi khi mẫu còn thiếu thông tin, sau đó chọn địa chỉ và gửi lại. Chỉ kết quả được xác nhận mới cho biết có người đăng ký.','Submit the empty form, then choose the address and try again. A confirmed outcome tells you someone actually signed up.'),
 '<div class="mt7 mt7-sign"><b>'+t('Nhận bản tin cuối tuần','Weekend newsletter')+'</b>'+mt7Pick('email',s.email?'mai@example.org':t('＋ Chọn địa chỉ','＋ Choose address'),s.email)+button('send',a?t('✓ Đăng ký lại','✓ Try again'):t('Đăng ký','Subscribe'))+'<strong>'+(a?t('Đã xác nhận','Confirmed'):s.failed?t('Cần địa chỉ email','Email required'):'')+'</strong></div>'+mt7Out(t('Lượt bấm gửi','Submit clicks')+'　'+s.mode+'　　 '+t('Đăng ký thành công','Signups')+'　'+(a?1:0)),/Outcome-focused/,k=>{if(k==='email'){s.email=!s.email;s.failed=false;s.sent=false}else if(a){s.mode=0;s.sent=s.email=s.failed=false}else{s.mode++;s.sent=!!s.email;s.failed=!s.sent}}];
});
add('instrument-events',/instrument-events/,({s,t})=>{
 return [t('Gửi đúng số liệu về đúng dự án','Route key outcomes to the right project'),t('Chạm vào nhãn đích để xác định dự án nhận số đơn. Chỉ khi đã rõ nơi nhận và bạn xác nhận, sự kiện quan trọng mới vào kế hoạch mẫu.','Tap the destination label to resolve the project for sales. A critical event joins the sample plan only after the destination and your approval are clear.'),
 '<div class="mt7 mt7-parcel"><div><b>◆　'+t('Đã thanh toán','Payment completed')+'</b>'+button('addr',s.addr?t('Gửi tới cửa hàng','To shop'):t('Chưa rõ nơi nhận','Destination unknown'))+'<span>'+(s.ok?'✓':s.addr?'→':'?')+'</span></div>'+(s.addr?button('ok',s.ok?t('Đã thêm · Hoàn tác','Added · Undo'):t('Xác nhận thêm vào kế hoạch','Confirm addition to plan')):'')+'</div>'+mt7Out(s.ok?t('Đã lưu 1 sự kiện trong kế hoạch mẫu.','One event saved in the sample plan.'):s.addr?t('Đã rõ dự án. Chờ bạn xác nhận.','Project identified. Waiting for approval.'):t('Tạm giữ đến khi xác định được dự án.','Held until the project is known.')),s.addr?/Get explicit confirmation/:/confidence is low/,k=>{s[k]=!s[k];if(k==='addr')s.ok=false}];
});
add('taxonomy',/Taxonomy Generation & Data Auditing/,({s,t})=>{
 const m=s.mode;
 return [t('Biến mã khó đọc thành tên ai cũng hiểu','Give a cryptic event a readable label'),t('Chạm vào nhãn để xem trước tên mới, rồi xác nhận. Mã gốc của sự kiện vẫn giữ nguyên.','Tap the label to preview a clearer name, then confirm. The underlying event ID stays the same.'),
 '<div class="mt7 mt7-label"><small>'+t('Mã gốc','Original ID')+' · ord_compl_v2</small>'+button('name','<i></i>'+(m?t('Đơn hàng đã hoàn tất','Order Completed'):'ord_compl_v2')+'　'+(m===2?'✓':'✎'))+'<p>'+(m?t('Cửa hàng đã xác nhận đơn của khách.','The store confirmed the customer’s order.'):'…')+'</p></div>'+mt7Out(t(['Bấm nhãn để xem đề xuất.','Đang xem trước. Bấm nhãn lần nữa để xác nhận.','Đã đổi tên hiển thị. Bấm để thử lại.'],['Tap the label for a suggestion.','Preview only. Tap the label again to approve.','Display name changed. Tap to replay.'])[m]),m?/Before\/after confirmation required/:/ord_compl_v2/,()=>s.mode=(m+1)%3];
});
add('serpapi-web-search',/Structured search data/,({s,t})=>{
 const m=s.mode;
 return [t('Cùng một từ khóa, mỗi nhu cầu có kết quả riêng','One search, different answers for different needs'),t('Chọn loại kết quả ngay trong ô tìm kiếm. Trợ lý chọn công cụ rồi lấy đúng thông tin cần dùng. Các kết quả ở đây là ví dụ.','Choose a result type in the search box. The assistant selects an engine and picks the relevant details. These are sample results.'),
 '<div class="mt7 mt7-search"><div>⌕　'+t('Cà phê','Coffee')+select(t('Tìm','Find'),'mode',t(['Hình ảnh','Giá bán','Quán gần đây'],['Images','Prices','Nearby cafés']),m)+'</div>'+(m===0?'<div class="mt7-bean">'+[1,2,3].map(i=>'<i style="--i:'+i+'"></i>').join('')+'</div>':m===1?'<b>'+t('Cà phê hạt · 250 g','Coffee beans · 250 g')+'<strong>$9.50</strong></b>':'<b>◉　'+t('Quán Bờ Hồ','Lakeside Café')+'<strong>★ 4.7　·　126 '+t('đánh giá','reviews')+'</strong></b>')+'</div>'+mt7Out(t(['Ảnh thu nhỏ và ảnh gốc','Tên sản phẩm, giá và cửa hàng','Tên quán, địa chỉ và đánh giá'],['Thumbnail and original image','Product name, price and seller','Place, address and ratings'])[m]),[/Images \|/,/Shopping \/ prices/,/Local businesses \(list\)/][m]];
});

}
{
// Each miniature runs locally. No WordPress site, setting or remote service is touched.
const wp7=(key,anchor,draw)=>add(key,anchor,({s,t})=>{
 const [title,hint,html,act,rx]=draw(s,t);
 return [title,hint,'<div class="wp7">'+html+'</div>',rx||anchor,act];
});
const wp7Action=(key,label,html,cls,pressed)=>'<button type="button" data-act="'+key+'" class="wp7-'+cls+'" aria-label="'+label+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+html+'</button>';
const wp7Title=t=>t('Một ngày trên đồi','A day in the hills');
wp7('wpds',/WPDS components\/tokens\/patterns/,(s,t)=>[
 t('Dùng chung một kiểu nút trên khắp WordPress','Give WordPress buttons a consistent appearance'),
 t('Chạm vào chấm màu trong bảng thiết kế. Cả nút lưu và công tắc đang bật đều nhận cùng màu chủ đạo.','Pick a color in the design palette. The save button and the enabled switch share the same accent.'),
 '<div class="wp7-library" style="--accent:'+['#006ba1','#7b379c','#006c5a'][s.mode]+'"><div>'+[t('Xanh biển','Blue'),t('Tím','Purple'),t('Xanh ngọc','Teal')].map((name,i)=>wp7Action(i,name,s.mode===i?'✓':'','swatch',s.mode===i)).join('')+'</div><section><b>'+t('Bài viết','Posts')+'</b><div>'+t('Cho phép bình luận','Allow comments')+'<i></i></div><strong>'+t('Lưu thay đổi','Save changes')+'</strong></section></div>',k=>s.mode=+k]);
wp7('wp-env',/Start the environment/,(s,t)=>[
 t('Bật một trang WordPress chạy riêng trên máy','Start a local copy of WordPress'),
 t('Bấm nút nguồn trên máy tính để mở hoặc dừng trang thử. Trang công khai vẫn hoạt động bình thường.','Press the computer’s power switch to start or stop the test site. The public site stays online.'),
 '<div class="wp7-monitor"><div class="'+(s.on?'wp7-running':'')+'">'+(s.on?'<small>localhost:8888</small>'+landscape+'<b>'+wp7Title(t)+'</b>':'<span>W</span>')+'</div>'+wp7Action('on',s.on?t('Dừng trang thử','Stop test site'):t('Mở trang thử','Start test site'),'⏻ '+(s.on?t('Đang chạy','Running'):t('Đang tắt','Off')),'power',!!s.on)+'</div>']);
wp7('blueprint',/Plugin & Theme Installation/,(s,t)=>[
 t('Lưu cách dựng trang để dùng lại nhiều lần','Write a recipe for a repeatable WordPress setup'),
 t('Đánh dấu các mục trên tờ hướng dẫn. Bản xem trước cho thấy trang thử sẽ có giao diện và tiện ích nào khi mở.','Check the items on the recipe. The preview shows which theme and plugin will be installed when the test site opens.'),
 '<div class="wp7-plan"><div><b>blueprint.json</b>'+['theme','calendar'].map((k,i)=>wp7Action(k,i?t('Lịch sự kiện','Event calendar'):t('Giao diện tối','Dark theme'),(s[k]?'☑ ':'☐ ')+(i?t('Thêm lịch','Add calendar'):t('Giao diện tối','Dark theme')),'tick',!!s[k])).join('')+'</div><section class="'+(s.theme?'wp7-night':'')+'"><b>'+t('Câu lạc bộ','The club')+'</b>'+landscape+(s.calendar?'<strong>17 · '+t('Dã ngoại','Field trip')+'</strong>':'')+'</section></div>']);
wp7('wp-phpstan',/Fix errors with WordPress-specific typing/,(s,t)=>[
 t('Tìm lỗi dùng dữ liệu trước khi mở trang','Catch data mistakes before the page runs'),
 t('Chạm vào ô bị đánh dấu. Công cụ kiểm tra có thể phát hiện chỗ lấy tên tác giả trong khi trang cần số thứ tự của họ.','Tap the marked cell. A code check can catch a place where a page expects an author number but receives a name.'),
 '<div class="wp7-type"><b>'+t('Tác giả bài viết','Post author')+'</b><div><span>42</span><span>Mai</span></div>'+button('fix','<span>↓</span>'+(s.fix?'42':'Mai'),'wp7-extract '+(s.fix?'wp7-fixed':''))+'<strong>'+(s.fix?t('✓ Mã tác giả là số','✓ Numeric author ID'):t('! Mã tác giả cần là số','! Expected a numeric author ID'))+'</strong></div>']);
wp7('wp-patterns',/Plan block structure/,(s,t)=>{
 const piece=(n)=>'<span>'+landscape+'<strong>'+[t('Ghé thăm thung lũng','Visit the valley'),t('Qua đồi lúc chiều','Sunset hike'),t('Đón bình minh','Catch the sunrise')][n]+'</strong><i>'+t('Xem hành trình','See itinerary')+' →</i></span>';
 return [t('Chèn cả một bố cục vào bài viết','Insert a complete layout into a post'),
 t('Bấm dấu cộng trong bài để dùng lại nhóm ảnh, tiêu đề và liên kết. Mỗi bản có thể thay nội dung riêng.','Use the plus inside the post to reuse a photo, heading and link together. Each copy can have its own content.'),
 '<div class="wp7-pattern">'+Array.from({length:s.mode+1},(_,n)=>piece(n)).join('')+wp7Action('insert',s.mode===2?t('Làm lại','Start over'):t('Chèn bố cục','Insert layout'),s.mode===2?'↺':'+','insert')+'</div>',()=>s.mode=(s.mode+1)%3];
});
wp7('wp-rest-api',/Client-facing behavior/,(s,t)=>{
 const titles=[t('Lên đồi','The hills'),t('Lội suối','The creek'),t('Hái mận','Plum picking'),t('Cắm trại','The campsite'),t('Đạp xe','Cycling'),t('Chèo thuyền','Canoeing')];
 return [t('Đưa từng trang bài viết sang ứng dụng khác','Send posts to another app one page at a time'),
 t('Bấm mũi tên trong điện thoại. Mỗi lần ứng dụng chỉ xin hai bài công khai từ WordPress.','Tap the arrow on the phone. Each request asks WordPress for just two public posts.'),
 '<div class="wp7-feed"><div><b>WordPress</b>'+titles.map((x,n)=>'<span class="'+(Math.floor(n/2)===s.mode?'wp7-sent':'')+'">'+x+'</span>').join('')+'</div><i>⟶</i><section>'+titles.slice(s.mode*2,s.mode*2+2).map(x=>'<b>'+landscape+x+'</b>').join('')+button('next',t('Trang ','Page ')+(s.mode+1)+' / 3  '+(s.mode===2?'↺':'→'))+'</section></div>',()=>s.mode=(s.mode+1)%3];
});
wp7('wp-playground',/Browser-only Playground website workflows/,(s,t)=>[
 t('Thử WordPress ngay trong trình duyệt','Try WordPress in a browser tab'),
 t('Bấm vào tiêu đề trong trang thử để sửa. Bấm ↻ để tạo lại một trang trắng, tách biệt với trang thật.','Tap the test page title to edit it. Press ↻ to create a fresh playground, separate from your live site.'),
 '<div class="wp7-sandbox"><div>'+wp7Action('reset',t('Tạo lại trang thử','Start a fresh preview'),'↻','reload')+' playground.wordpress.net</div>'+button('edit',(s.edit?wp7Title(t):t('Xin chào thế giới!','Hello world!'))+' ✎','wp7-edit')+(s.edit?landscape:'<i></i>')+'</div>',k=>s.edit=k==='edit'&&!s.edit]);
wp7('wp-performance',/Verify \(repeat the same measurement/,(s,t)=>{
 const chunks=[110,s.speed?95:580,120];
 return [t('Tìm phần khiến trang phản hồi chậm','Find what slows down the page response'),
 t('Bấm vào đoạn tra cứu màu cam để thử rút ngắn nó. Thời gian đo lại vẫn tính từ cùng một yêu cầu.','Tap the orange lookup segment to shorten it. The new measurement starts with the same request.'),
 '<div class="wp7-stopwatch"><strong>'+chunks.reduce((x,y)=>x+y)+' ms</strong><div>'+chunks.map((x,i)=>i===1?wp7Action('speed',t('Đo lại phần tra cứu','Remeasure data lookup'),x+'','query',!!s.speed):'<span>'+x+'</span>').join('')+'</div><aside>'+[t('Khởi động','Startup'),t('Tra cứu','Lookup'),t('Dựng trang','Page layout')].map(x=>'<span>'+x+'</span>').join('')+'</aside><small>'+t('Mốc ban đầu','Baseline')+' · 810 ms</small></div>'];
});
wp7('wp-block-themes',/Style variations/,(s,t)=>[
 t('Đổi diện mạo cả trang bằng một bộ kiểu','Restyle the entire site in one pass'),
 t('Bấm vào bìa tạp chí để thử ba phong cách. Kiểu chữ, nền và đường viền đổi cùng lúc, bài viết vẫn giữ nguyên.','Tap the magazine cover to try three styles. The type, background and borders change together while the post stays the same.'),
 button('style','<small>'+t('TẠP CHÍ','JOURNAL')+' · 0'+(s.mode+1)+'</small><b>'+wp7Title(t)+'</b>'+landscape+'<span>'+t('Đọc bài','Read article')+' ↗</span>','wp7-cover wp7-style'+s.mode),()=>s.mode=(s.mode+1)%3]);
wp7('wordpress-router',/Route to domain workflows/,(s,t)=>{
 const areas=[t('Đổi giao diện','Change theme'),t('Sửa khối ảnh','Edit image block'),t('Thêm tiện ích','Add a plugin')];
 return [t('Chọn đúng công cụ cho phần trang cần sửa','Find the right tool for the part you want to edit'),
 t('Bấm vào đầu trang, ảnh hoặc lịch. Dựa vào loại dự án và việc cần làm, WordPress chọn hướng xử lý phù hợp.','Tap the header, picture or calendar. The project type and intended change guide the choice of workflow.'),
 '<div class="wp7-map"><div>'+areas.map((x,i)=>wp7Action(i,x,[wp7Title(t),landscape,'▦  '+t('Lịch','Calendar')][i],'zone',s.mode===i)).join('')+'</div><aside>↳ '+areas[s.mode]+'<small>'+['wp-block-themes','wp-block-development','wp-plugin-development'][s.mode]+'</small></aside></div>',k=>s.mode=+k];
});
wp7('wp-abilities-api',/Confirm REST exposure/,(s,t)=>[
 t('Cho ứng dụng thấy một thao tác và kiểm tra ai được dùng','Expose an action to an app and check who can use it'),
 t('Bật chia sẻ thao tác xem bản nháp, rồi bấm thẻ tên để đổi vai trò. Người xem vẫn cần quyền đọc bản nháp.','Share the draft reader, then tap the name badge to switch roles. The caller still needs permission to read drafts.'),
 '<div class="wp7-access">'+wp7Action('share',t('Chia sẻ với ứng dụng','Expose to app'),'<i></i>'+t('Xem bản nháp','Read drafts'),'switch',!!s.share)+'<div>'+button('writer','<i></i>'+(s.writer?t('Tác giả','Author'):t('Khách','Visitor')),'wp7-pass')+'<output>'+(!s.share?t('Chưa chia sẻ','Not shared'):s.writer?'✓ '+wp7Title(t):t('Cần quyền xem','Permission needed'))+'</output></div></div>']);
wp7('wp-wpcli-and-ops',/wp search-replace --dry-run/,(s,t)=>{
 const labels=[t('Lưu bản sao','Save backup'),t('Xem trước','Preview changes'),t('Đổi hai địa chỉ','Replace two addresses'),t('Làm lại','Try again')];
 return [t('Đổi địa chỉ trang mà vẫn có đường quay lại','Move a site while keeping a way back'),
 t('Bấm nút trên phiếu chuyển địa chỉ. Lưu bản sao, xem trước những nơi bị ảnh hưởng rồi mới thay đồng loạt.','Use the moving slip to save a backup and preview affected links before replacing them.'),
 '<div class="wp7-move"><small>'+t('TRANG THỬ','TEST SITE')+(s.mode?' · ✓ '+t('Đã sao lưu','Backed up'):'')+'</small>'+['/01','/02'].map(path=>'<div>'+(s.mode===2?'<del>old.test</del> ':'')+(s.mode>=2?'<ins>new.test</ins>':'old.test')+path+'</div>').join('')+button('advance',labels[s.mode]+' →')+'</div>',()=>s.mode=(s.mode+1)%4];
});
wp7('wp-project-triage',/Use the report to select workflow guardrails/,(s,t)=>[
 t('Nhận diện một dự án từ những tệp đang có','Identify a project from the files it contains'),
 t('Mở từng tệp trong thư mục để xem bằng chứng về loại giao diện, công cụ và cách kiểm thử của dự án.','Open each file to see what it reveals about the theme, tools and tests.'),
 '<div class="wp7-folder"><div>'+['templates/index.html','package.json','phpunit.xml'].map((name,i)=>wp7Action(i,name,'▤  '+name,'file',s.mode===i)).join('')+'</div><output>'+[t('Mẫu trang của giao diện dạng khối','Block theme template'),t('Danh sách công cụ JavaScript','JavaScript tooling'),t('Cấu hình kiểm thử PHP','PHP test configuration')][s.mode]+'</output></div>',k=>s.mode=+k]);
wp7('wp-abilities-audit',/Propose abilities using semantic-intent grouping/,(s,t)=>[
 t('Gộp những cách hỏi cùng một việc','Group variations of the same request'),
 t('Bấm vào hai tờ phiếu để xem đề xuất. Việc tìm bài theo tác giả và theo ngày có thể dùng chung một thao tác với hai bộ lọc.','Tap the paper slips to see the proposal. Looking up posts by author or by date can become one action with two filters.'),
 button('group','<span>'+t('Tìm bài của Mai','Find posts by Mai')+'</span><span>'+t('Tìm bài hôm nay','Find today’s posts')+'</span><strong>'+(s.group?t('Tìm bài','Find posts'):t('Gộp vào đề xuất','Group in proposal'))+'</strong>'+(s.group?'<small>'+t('Tác giả  ·  Ngày đăng','Author  ·  Publication date')+'</small>':''),'wp7-merge '+(s.group?'wp7-grouped':''))]);
wp7('wp-abilities-verify',/Annotation correctness/,(s,t)=>[
 t('Kiểm tra thao tác “chỉ đọc” có âm thầm ghi dữ liệu','Check whether a “read-only” action quietly changes data'),
 t('Bấm kính lúp để soi cách đếm lượt xem. Nếu mở bài làm tăng bộ đếm, thao tác này đã ghi dữ liệu.','Tap the magnifier to inspect the view counter. If opening a post increments it, the action writes data.'),
 '<div class="wp7-probe"><div><b>'+wp7Title(t)+'</b>'+landscape+'<span>◉  18</span></div>'+wp7Action('inspect',t('Soi bộ đếm','Inspect counter'),'<span>'+(s.inspect?'18 → 19':'◉ 18')+'</span>','lens',!!s.inspect)+'<strong>'+(s.inspect?t('Có ghi · Nhãn sai','Write found · Label mismatch'):t('Nhãn ghi “Chỉ đọc”','Claims “Read only”'))+'</strong></div>']);
wp7('wp-block-development',/Pick the right block model/,(s,t)=>{
 const names=[t('Tin sáng','Morning news'),t('Tin trưa','Midday news'),t('Tin chiều','Evening news')];
 return [t('Tạo khối tự hiện bài mới nhất','Build a block that always shows the latest post'),
 t('Bấm cây bút để đăng một tin mẫu. Khối tin mới tự cập nhật khi mở trang, còn tiêu đề đã lưu vẫn như cũ.','Tap the pen to publish a sample post. When the page opens, the latest post block refreshes while the saved heading stays unchanged.'),
 '<div class="wp7-news"><header>'+t('BẢN TIN','BULLETIN')+wp7Action('publish',t('Đăng bài mẫu','Publish sample post'),'✎ +','publish')+'</header><small>'+t('Đã lưu','Saved')+'</small><strong>'+names[0]+'</strong><small>'+t('Mới nhất','Latest')+'</small><b>'+names[s.mode]+'</b></div>',()=>s.mode=(s.mode+1)%3];
});
wp7('wp-interactivity-api',/Identify the store/,(s,t)=>[
 t('Đồng bộ giỏ hàng ngay khi chạm vào sản phẩm','Update the cart as soon as a product is tapped'),
 t('Chạm vào từng tấm bưu thiếp để thêm hoặc bỏ. Tổng tiền và số món trên đầu trang cùng thay đổi mà không cần tải lại.','Tap each postcard to add or remove it. The total and cart count update together without reloading the page.'),
 '<div class="wp7-cart"><header>'+t('Bưu thiếp','Postcards')+'<output>'+[s.a,s.b,s.c].filter(Boolean).length+t(' món',' items')+' · '+[s.a,s.b,s.c].filter(Boolean).length*2+' €</output></header><div>'+['a','b','c'].map((k,i)=>wp7Action(k,t('Bưu thiếp ','Postcard ')+(i+1),landscape+'<i>'+(s[k]?'✓':'+')+'</i>','postcard',!!s[k])).join('')+'</div></div>']);
wp7('wp-plugin-development',/Hooks and lifecycle/,(s,t)=>[
 t('Thêm tính năng bằng một tiện ích có thể tắt mở','Add a feature with a switchable plugin'),
 t('Bật tiện ích dưới bài viết để hiện thời gian đọc. Tắt nó đi, nội dung gốc vẫn còn nguyên.','Turn on the plugin below the article to show the reading time. Turn it off and the original text stays intact.'),
 '<div class="wp7-plugin"><article><b>'+wp7Title(t)+'</b>'+(s.timer?'<small>◷  '+t('Đọc trong 4 phút','4 min read')+'</small>':'')+'<i></i></article>'+wp7Action('timer',t('Hiện thời gian đọc','Show reading time'),'<i></i>'+t('Thời gian đọc','Reading time'),'switch',!!s.timer)+'</div>']);
wp7('wp-ability-development',/Model errors and empty results/,(s,t)=>{
 const tags=[t('Du lịch','Travel'),t('Ẩm thực','Food'),t('Thử khi mất kết nối','Simulate disconnection')];
 return [t('Phân biệt không có kết quả và tìm kiếm bị lỗi','Tell an empty search apart from a failed one'),
 t('Bấm vào từ khóa để tìm bài. Khi không kết nối được, người đọc cần biết phải thử lại thay vì tưởng rằng không có bài.','Tap a topic to search. A failed connection should prompt a retry, while an empty search means no posts matched.'),
 '<div class="wp7-find"><div>'+tags.map((x,i)=>wp7Action(i,x,i===2?(s.mode===2?'↻':'⚡'):x,'topic',s.mode===i)).join('')+'</div><output>'+(s.mode===2?t('Mất kết nối. Bấm ↻ để thử lại.','Disconnected. Tap ↻ to retry.'):s.mode===1?t('0 bài · Thử từ khóa khác','0 posts · Try another topic'):landscape+'<b>'+wp7Title(t)+'</b>')+'</output></div>',k=>s.mode=+k===2&&s.mode===2?0:+k];
});
wp7('wp-plugin-directory-guidelines',/Plugin Naming Rules \(Guideline 17/,(s,t)=>[
 t('Rà tên tiện ích trước khi gửi vào thư viện','Check a plugin name before submitting it'),
 t('Chạm tên trên hộp để đưa thương hiệu về sau chữ “for”. Địa chỉ ngắn cũng cần viết thường và dùng gạch nối giữa các từ.','Tap the package title to put the trademark after “for”. The short address should also use lowercase and hyphens.'),
 '<div class="wp7-box">'+button('rename','<i>▦</i><b>'+(s.rename?'Luma Calendar for WordPress':'WordPress Luma Calendar')+'</b><small>'+(s.rename?'luma-calendar':'WordPress_Luma_Calendar')+'</small>','wp7-label')+'<strong>'+(s.rename?t('✓ Đã chỉnh tên và địa chỉ','✓ Name and address revised'):t('Quy tắc 17 · Cần đổi tên','Rule 17 · Rename needed'))+'</strong></div>']);

}
{
// Google Cloud. These are interactive drawings with local sample data only.
const kb7N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const kb7Hit=(k,label,on,cls='')=>'<button type="button" class="'+cls+'" aria-pressed="'+!!on+'" data-act="'+k+'">'+label+'</button>';
const kb7Svg=(body,h=150)=>'<svg viewBox="0 0 420 '+h+'" aria-hidden="true">'+body+'</svg>';
const kb7Path=(d,c,w=3,cls='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" class="'+cls+'" stroke-linecap="round" stroke-linejoin="round"/>';
const kb7Dot=(x,y,r,c,cls='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" class="'+cls+'"/>';
add('iap-agent-platform-troubleshooting',/IAP logged the decision/,({s,t})=>{
 const m=s.mode,pass=m!==0;
 const gate=kb7Svg(kb7Path('M22 93H398','#455973',7)+kb7Path('M22 93H'+(pass?355:163),'#87e3c8',4,'kb7-flow')+kb7N(2,i=>'<rect x="'+(168+i*194)+'" y="42" width="16" height="79" rx="6" fill="#9fb8d3"/>')+kb7Path('M176 58l'+(pass?'35 -38':'0 49'),pass?'#91efd4':'#ff9b80',10)+kb7Path('M370 58v49','#ff9b80',10)+kb7Dot(pass?339:143,93,11,'#ffe28a','kb7-beat'));
 return [t('Tìm đúng nơi từ chối yêu cầu của AI','Locate where an AI request was denied'),t('Chạm thanh chắn để đổi bản ghi. Cùng một thông báo từ chối có thể đến từ hai nơi khác nhau.','Tap the barrier to switch log entries. The same access error can come from different places.'),
 '<div class="kb7 kb7-gate">'+button('gate',gate+'<span>AI</span><span>IAP · '+[t('Từ chối','Denied'),t('Chỉ ghi nhận','Log only'),t('Cho qua','Allowed')][m]+'</span><span>'+t('Dịch vụ','Service')+'</span>')+'<output>'+(pass?t('Kiểm tra cổng tiếp theo và dịch vụ nhận yêu cầu.','Inspect the next gateway and the destination service.'):t('IAP đã chặn yêu cầu này.','IAP denied this request.'))+'</output></div>',[/IAP denied the request/,/IAP logged the decision/,/IAP allowed the request/][m],()=>s.mode=(m+1)%3];
});
add('agent-platform-migrate-from-ai-studio',/Gemini API Comparison/,({s,t})=>{
 const labels=[t('Liên kết thanh toán','Link billing'),t('Bật dịch vụ','Enable service'),t('Xác nhận danh tính','Verify identity')],ready=s.mode===3;
 return [t('Chuyển ứng dụng Gemini sang dự án Google Cloud','Move a Gemini app into a Google Cloud project'),t('Chạm từng dòng trên phiếu chuyển ứng dụng. Khi đủ ba điều kiện, yêu cầu mới đi qua Agent Platform trong hình.','Tap each item on the transfer slip. Once all three are in place, the sample app routes requests through Agent Platform.'),
 '<div class="kb7 kb7-ticket"><strong>Gemini　→　'+(ready?'Agent Platform':'AI Studio')+'</strong><div>'+labels.map((x,i)=>kb7Hit(i,(i<s.mode?'✓　':'○　')+x,i<s.mode)).join('')+'</div><output>'+[t('Chọn dự án đích và đặt cảnh báo chi tiêu.','Pick the project and set a spending alert.'),t('Dự án đã có tài khoản thanh toán.','Billing account linked.'),t('Dịch vụ đã bật. Hãy kiểm tra quyền của ứng dụng.','Service enabled. Check the app’s permissions.'),t('Ứng dụng đã đổi nơi gửi yêu cầu.','App requests now use the new destination.')][s.mode]+'</output></div>',[/Billing and Credits/,/Enable the Agent Platform API/,/Authentication/,/Gemini API Comparison/][s.mode],k=>s.mode=+k<s.mode?+k:Math.min(s.mode+1,+k+1)];
});
add('gke-cluster-creation',/Mode Selection/,({s,t})=>{
 const mine=s.mine;
 return [t('Chọn người quản lý các máy chạy ứng dụng','Choose who manages the machines behind your app'),t('Bấm vào tủ máy để chuyển quyền quản lý giữa Google và nhóm của bạn. Nếu cần tự chỉnh hệ điều hành, hãy chọn Standard.','Tap the rack to switch between Google and your team. Choose Standard for full control of the operating system.'),
 '<div class="kb7 kb7-rack">'+button('mine','<b>'+ (mine?t('Nhóm của bạn','Your team'):'Google')+'</b>'+kb7N(3,i=>'<span><i></i><i></i><em></em>'+(mine?'⚙':'✓')+'</span>'))+'<output>'+(mine?t('Standard · Bạn quản lý từng máy.','Standard · You manage each machine.'):t('Autopilot · Google quản lý máy cho bạn.','Autopilot · Google manages the machines.'))+'</output></div>',/Node management/];
});
add('gke-workload-scaling-troubleshooting',/Inspect the HPA/,({s,t})=>{
 const ok=s.base;
 return [t('Tìm số còn thiếu khi ứng dụng không tự mở rộng','Find the missing number when an app cannot scale'),t('Máy đang dùng 4 đơn vị sức xử lý. Chạm mẫu số để đặt mức ứng dụng yêu cầu, rồi xem hệ thống có tính được tỷ lệ hay chưa.','The app is using 4 processing units. Tap the denominator to supply its requested amount and see whether the system can calculate utilization.'),
 '<div class="kb7 kb7-fraction"><div><span>4</span>'+button('base',ok?'5':'?')+'</div><b>＝</b><div class="kb7-pie" style="--pct:'+(ok?80:0)+'%">'+(ok?'80%':'—')+'</div><output>'+(ok?t('Đã tính được mức sử dụng để quyết định tăng hay giảm số bản chạy.','The system can now use this ratio to decide whether to scale.'):t('Chưa biết ứng dụng cần bao nhiêu sức xử lý.','The app’s requested capacity is missing.'))+'</output></div>',/resources.requests/];
});
add('gke-statefulset-without-probes',/StatefulSet protected by PDB without readiness probe/,({s,t})=>{
 const test=s.test;
 return [t('Máy đã bật, nhưng đã phục vụ khách được chưa?','A machine is on. Can it serve customers yet?'),t('Chạm đèn của quầy đang khởi động để thử nhận đơn. Nếu chỉ nhìn đèn nguồn, hệ thống sẽ đếm thừa một quầy.','Tap the light on the counter that is starting up to test an order. Counting power lights alone overstates capacity by one.'),
 '<div class="kb7 kb7-counters">'+kb7N(3,i=>button('test','<em></em><b>'+(i===2&&test?'×':'✓')+'</b><span>'+(i===2?t('Đang mở quầy','Opening'):t('Nhận đơn','Serving'))+'</span>',i===2&&test?'kb7-off':''))+'<output>'+(test?t('2 quầy nhận được đơn · Chưa nên đóng thêm quầy.','2 counters can take orders · Keep them both open.'):t('Cả 3 quầy có điện · Thử nhận đơn để đếm lại.','3 counters have power · Test an order to recount.'))+'</output></div>',/without readiness probes/];
});
add('gke-manifest-generation',/Health Checking .Mandatory Probes/,({s,t})=>{
 const m=s.mode,labels=t(['Đang khởi động','Đang chạy','Sẵn sàng nhận khách'],['Starting up','Running','Ready for visitors']);
 return [t('Viết quy tắc kiểm tra ứng dụng trước khi mở cửa','Define app health checks before opening the doors'),t('Chạm cửa để thử từng thời điểm. Ứng dụng khởi động chậm cần thời gian mở máy trước khi được kiểm tra và giao việc.','Tap the door to advance time. A slow app needs time to start before regular health checks and incoming requests begin.'),
 '<div class="kb7 kb7-door">'+button('door','<span class="kb7-step'+m+'"><b>'+(m===0?'◷':m===1?'♥':'✓')+'</b></span>'+labels[m])+'<output>'+t(['Đợi khởi động xong.','Ứng dụng còn chạy. Kiểm tra xem đã nhận việc được chưa.','Mở cửa cho yêu cầu mới.'],['Wait for startup to finish.','The app is running. Check whether it can accept work.','Let new requests in.'])[m]+'</output></div>',m?/Liveness & Readiness Probes/:/Startup Probes for Slow-Starting Apps/,()=>s.mode=(m+1)%3];
});
add('gke-upgrades',/Maintenance Windows & Exclusions/,({s,t})=>{
 const day=s.day??1,names=t(['T2','T3','T4','T5','T6','T7','CN'],['Mo','Tu','We','Th','Fr','Sa','Su']);
 return [t('Lên lịch nâng cấp tránh ngày cao điểm','Schedule upgrades around busy days'),t('Chọn ngày bảo trì hằng tuần trên lịch. Cuối tuần đang có đợt bán hàng cần tránh. Một số cập nhật bắt buộc vẫn có thể diễn ra.','Pick a weekly maintenance window on the calendar. This weekend is reserved for a sale. Mandatory updates may still occur.'),
 '<div class="kb7 kb7-calendar"><b>02:00 – 06:00</b><div>'+names.map((x,i)=>kb7Hit(i,x+'<span>'+(i>4?'×':day===i?'✓':'·')+'</span>',i===day,i>4?'kb7-sale':'')).join('')+'</div><output>'+(day>4?t('Trùng ngày bán hàng. Hãy chọn lại.','Sale day excluded. Pick another day.'):names[day]+t(' · Đã dành 4 giờ cho nâng cấp.',' · 4 hours reserved for upgrades.'))+'</output></div>',/Configure maintenance windows/,k=>s.day=+k];
});
add('gke-ai-troubleshooting-tpu-mxla-hang',/Correlate with 1-minute multi-slice/,({s,t})=>{
 const m=s.mode,lat=[4,6,5,79,87],step=[26,27,28,28,28];
 return [t('Tìm thời điểm nhóm máy ngừng học cùng nhau','Spot when a group of machines stopped learning together'),t('Chạm từng phút để so số bước AI đã học với thời gian các máy chờ nhau. Hai dấu hiệu trùng lúc là manh mối cần kiểm tra.','Tap each minute to compare training progress with how long the machines waited for each other. A coincidence is a lead to verify.'),
 '<div class="kb7 kb7-stall"><div>'+lat.map((v,i)=>kb7Hit(i,'<b>'+step[i]+'</b><i style="height:'+(v+5)+'px"></i>09:0'+i,i===m)).join('')+'</div><output>'+t('Bước ','Step ')+step[m]+'　·　'+t('Chờ ','Wait ')+lat[m]+' ms'+(m>=3?t('　·　Đứng ở bước 28','　·　Stalled at step 28'):'')+'</output></div>',/Correlate with 1-minute multi-slice/,k=>s.mode=+k];
});
add('gke-platform-security',/Binary Authorization/,({s,t})=>{
 const ok=s.signed;
 return [t('Chỉ cho bản ứng dụng có nguồn gốc đã xác minh lên máy chủ','Allow only verified app releases onto servers'),t('Chạm con dấu trên gói ứng dụng để thử quy tắc yêu cầu chứng nhận. Gói thiếu chứng nhận sẽ bị giữ lại.','Tap the seal on the app package to try a policy that requires an attestation. Unverified packages are held back.'),
 '<div class="kb7 kb7-parcel">'+button('signed','<strong>v2.4</strong><i>'+(ok?'✓':'?')+'</i>',ok?'kb7-ok':'')+'<output>'+(ok?t('Đã xác minh · Được phép cài đặt','Verified · Installation permitted'):t('Chưa có chứng nhận · Tạm giữ','No attestation · On hold'))+'</output></div>',/enforcing production/];
});
add('gke-workload-troubleshooting',/OOMKilled/,({s,t})=>{
 const m=s.mode,used=[310,494,557,40][m];
 return [t('Tìm lý do ứng dụng cứ tự khởi động lại','Find out why the app keeps restarting'),t('Chạm bình nhớ để xem từng thời điểm. So lượng bộ nhớ ứng dụng dùng với giới hạn và bản ghi lúc dừng.','Tap the memory tank to advance time. Compare usage with the limit and the recorded reason for stopping.'),
 '<div class="kb7 kb7-tank">'+button('tank','<i style="height:'+used/6.4+'%"></i><span>512 MB</span><b>'+used+' MB</b>',used>512?'kb7-over':'')+'<output>'+t(['Ứng dụng đang chạy.','Bộ nhớ gần đầy.','Vượt giới hạn bộ nhớ. Hệ thống dừng ứng dụng.','Ứng dụng mở lại. Bản ghi trước đó báo hết bộ nhớ.'],['App running.','Memory nearly full.','Memory limit exceeded. The system stops the app.','App restarted. Its previous log reports a memory failure.'])[m]+'</output></div>',/Reason: OOMKilled/,()=>s.mode=(m+1)%4];
});
add('gke-kueue-troubleshooting',/Three-step protocol/,({s,t})=>{
 const m=s.mode,asks=[6,2,4];
 return [t('Tìm lý do một công việc vẫn phải xếp hàng','Find out why a job is still in line'),t('Mở phiếu của từng việc để xem lý do được ghi nhận. Hàng đợi này còn 4 chỗ. Một việc đủ chỗ vẫn có thể phải chờ kiểm tra.','Open a ticket for the recorded reason. This queue has four slots left. Even a job that fits may be waiting for another check.'),
 '<div class="kb7 kb7-queue"><div>'+asks.map((n,i)=>kb7Hit(i,'<b>0'+(i+1)+'</b>'+kb7N(n,()=>'<i></i>'),m===i)).join('')+'</div><output>'+asks[m]+t(' chỗ · ',' slots · ')+t(['Bản ghi xác nhận thiếu 2 chỗ.','Đã được nhận vào hàng chạy.','Đủ chỗ, đang chờ phê duyệt.'],['The log confirms a shortfall of 2 slots.','Admitted to run.','Fits, awaiting approval.'])[m]+'</output></div>',/insufficient quota/,k=>s.mode=+k];
});
add('gke-productionize',/Production Readiness Scoring/,({s,t})=>{
 const a=s.scores??=[0,100,50],score=Math.round((2*a[0]+2*a[1]+a[2])/5),labels=t(['Bảo mật','Sao lưu','Chi phí'],['Security','Backups','Cost']);
 return [t('Kiểm tra ứng dụng trước ngày ra mắt','Check whether an app is ready for launch'),t('Chạm từng dòng để đổi kết quả kiểm tra. Trong ba mục này, bảo mật và sao lưu có trọng số gấp đôi. Chỉ một lỗi nghiêm trọng cũng đủ hoãn ra mắt.','Tap a check to change its result. Security and backups carry double weight here. One critical issue blocks launch.'),
 '<div class="kb7 kb7-score"><div style="--pct:'+score+'%">'+score+'/100</div><section>'+a.map((v,i)=>button(i,labels[i]+' ×'+(i<2?2:1)+'<b>'+v+'</b>','kb7-check'+v)).join('')+'</section><output>'+(a.includes(0)||score<70?t('Chưa thể ra mắt','Not ready'):score<90?t('Có thể ra mắt, cần theo dõi','Ready with follow-ups'):t('Đủ điều kiện ra mắt','Ready for launch'))+'</output></div>',/Readiness verdict/,k=>a[k]=(a[k]+50)%150];
});
add('gke-ai-troubleshooting-tpu-partition-overlap',/Find the slice that uses the same nodes/,({s,t})=>{
 const start=s.mode+2,conflict=start<4;
 return [t('Tìm hai nhóm AI đang xin cùng một máy','Spot two AI groups requesting the same machine'),t('Chạm nhóm sọc để dời vùng xin chỗ trên sơ đồ. Ô cam là máy đã thuộc nhóm A mà nhóm B cũng cần.','Tap the striped group to move its requested footprint. Orange marks machines already held by A that B also needs.'),
 '<div class="kb7 kb7-blocks">'+button('move',kb7N(12,i=>{const a=i%6<4,b=i%6>=start&&i%6<start+2;return '<i class="'+(a&&b?'kb7-clash':b?'kb7-b':a?'kb7-a':'')+'">'+(a&&b?'A+B':a?'A':b?'B':'·')+'</i>'}))+'<output>'+(conflict?(4-s.mode*2)+t(' máy bị trùng · Kiểm tra nhóm đang giữ chỗ.',' shared machines · Check which group holds them.'):t('Hai nhóm đã có vùng riêng.','The two groups now occupy separate areas.'))+'</output></div>',/Find the slice that uses the same nodes/,()=>s.mode=(s.mode+1)%3];
});
add('gke-inference',/Autoscaling LLM Inference/,({s,t})=>{
 const m=s.mode,n=[2,8,14][m],machines=1+m;
 return [t('Thêm máy trả lời khi nhiều người cùng hỏi AI','Add answering capacity as more people ask AI'),t('Chạm cụm tin nhắn để gửi thêm câu hỏi. Trong ví dụ này, khi hàng chờ dài hơn, hệ thống cho chạy thêm bản AI.','Tap the messages to add questions. In this example a growing queue brings more copies of the model online.'),
 '<div class="kb7 kb7-chat">'+button('send',kb7N(n,i=>'<i style="--j:'+i+'">···</i>')+'<b>＋</b>')+'<section>'+kb7N(machines,()=>'<span>✦ AI</span>')+'</section><output>'+n+t(' câu hỏi đang chờ　·　',' pending questions　·　')+machines+t(' máy trả lời',' answering machines')+'</output></div>',/Consider queue depth/,()=>s.mode=(m+1)%3];
});
add('gke-ai-troubleshooting-tpu-reservation-stockout',/Confirm the stockout error/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm máy đã giữ chỗ nhưng không làm việc','Find reserved machines that cannot do any work'),t('Chạm từng cặp ghế để xem ai đang giữ chỗ. Máy bị lỗi vẫn có thể chiếm chỗ khiến nhóm mới phải đợi.','Tap a pair of seats to inspect its reservation. A faulty machine can still hold capacity and leave new work waiting.'),
 '<div class="kb7 kb7-seats"><section>'+kb7N(3,i=>kb7Hit(i,'<i></i><i></i><b>'+['A','B','C'][i]+'</b>',i===m,i===1?'kb7-off':''))+'</section><output>'+(m===1?t('B · Hai máy lỗi vẫn giữ chỗ. Chế độ tự sửa đang tắt.','B · Two unhealthy machines hold seats. Auto-repair is off.'):t('Cặp máy đang làm việc · Cả 6 chỗ đã được giữ.','This pair is working · All 6 seats are reserved.'))+'</output></div>',/Verify node auto-repair on the leaking node pool/,k=>s.mode=+k];
});
add('gke-ai-troubleshooting-tpu-slice-mig-stuck-updating',/Check MIG stability/,({s,t})=>{
 const later=s.later;
 return [t('Tìm máy làm cả nhóm cập nhật dở dang','Find the machine holding up a group update'),t('Bấm mốc giờ để đối chiếu hai lần kiểm tra. Máy C không tiến thêm và còn báo lỗi, nên nhóm máy AI chưa thể khởi động.','Tap the time to compare two checks. C has stopped progressing and reports an error, leaving the AI group waiting.'),
 '<div class="kb7 kb7-update">'+button('later',later?'10:15　↻':'10:00　→　10:15')+kb7N(4,i=>{const n=i===2?48:later?100:[86,72,0,94][i];return '<section><b>'+['A','B','C','D'][i]+'</b><span><i style="width:'+n+'%"></i></span><b>'+n+'%</b></section>'})+'<output>'+(later?t('C vẫn ở 48% · Kiểm tra lần cập nhật gặp lỗi.','C is still at 48% · Inspect its failed update.'):t('Nhóm chưa ổn định · Đối chiếu lần kiểm tra sau.','Group still updating · Compare the next check.'))+'</output></div>',/Find failed or stalled instance operations/];
});
add('gke-ai-troubleshooting-handle-disruption-gpu-tpu',/Upcoming Scheduled Maintenance/,({s,t})=>{
 const h=[8,9,10][s.mode];
 return [t('Biết trước khi nào máy AI phải dừng bảo trì','See when maintenance could interrupt an AI run'),t('Chạm kim đồng hồ để đổi giờ bắt đầu một việc kéo dài hai tiếng. Máy đã có lịch bảo trì lúc 11 giờ.','Tap the clock to change the start of a two-hour run. This machine has maintenance scheduled for 11.'),
 '<div class="kb7 kb7-clock">'+button('hour','<i style="--a:'+h*30+'deg"></i><b>11</b><span>'+h+':00</span>')+'<output>'+h+':00 – '+(h+2)+':00　'+(h===10?t('Trùng bảo trì · Cần lưu tiến độ trước 11 giờ.','Overlaps maintenance · Save progress before 11.'):h===9?t('Vừa tới giờ bảo trì, không còn thời gian dự phòng.','Ends at maintenance with no buffer.'):t('Còn một giờ dự phòng.','One hour to spare.'))+'</output></div>',/Upcoming Scheduled Maintenance/,()=>s.mode=(s.mode+1)%3];
});
add('gke-golden-path',/Always-Apply Defaults/,({s,t})=>{
 const labels=t(['Máy dùng mạng riêng','Nhận diện từng ứng dụng','Theo dõi hoạt động'],['Private machines','App identities','Activity monitoring']),a=s.sw??=[false,true,false];
 return [t('So cấu hình máy mới với thiết lập Google khuyến nghị','Compare a new setup against Google’s recommended defaults'),t('Bật từng công tắc còn tắt để thử hoàn thành ba mục trong bản thiết kế. Mạng riêng cần được tính đến ngay từ đầu.','Flip the missing switches to complete three checks in the plan. Decide on private networking early.'),
 '<div class="kb7 kb7-plan">'+labels.map((x,i)=>kb7Hit(i,x+'<i></i>',a[i])).join('')+'<output>'+a.filter(Boolean).length+'/3　'+t('mục khớp đề xuất','recommendations matched')+'</output></div>',/Always-Apply Defaults/,k=>a[k]=!a[k]];
});
add('gke-node-notready',/Identify NotReady nodes/,({s,t})=>{
 const m=s.mode,d=[58,98,37],names=t(['Sức xử lý','Ổ đĩa','Bộ nhớ'],['Processing','Disk','Memory']);
 return [t('Tìm phần bị quá tải khi máy ngừng nhận việc','Find the bottleneck on an unavailable machine'),t('Chạm từng đồng hồ để xem số đo cùng cảnh báo của máy. Cả hai cùng chỉ về một ổ đĩa gần đầy.','Tap each dial to see its reading alongside the machine’s warnings. Both point to a nearly full disk.'),
 '<div class="kb7 kb7-gauges">'+names.map((x,i)=>kb7Hit(i,'<i style="--a:'+(-90+d[i]*1.8)+'deg"></i>'+x+'<b>'+d[i]+'%</b>',i===m)).join('')+'<output>'+(m===1?t('Ổ đĩa gần đầy · Máy cũng báo thiếu chỗ lưu.','Disk nearly full · Storage pressure warning recorded.'):t('Không có cảnh báo ở mục này.','No warning for this reading.'))+'</output></div>',/DiskPressure . disk throttling/,k=>s.mode=+k];
});
add('gke-workload-security',/Implement Network Policies/,({s,t})=>{
 const inside=s.inside;
 const diagram=kb7Svg(kb7Path('M225 25V126','#99bad7',5)+kb7Path('M41 44H'+(inside?185:213),'#ffb496',3,inside?'':'kb7-flow')+kb7Path('M41 106H368','#92ead5',3,inside?'kb7-flow':'')+kb7Dot(41,44,17,'#ffb496')+kb7Dot(41,106,17,'#92ead5')+kb7Dot(368,106,24,'#90c6ff')+kb7Path('M199 34l20 20m0 -20l-20 20','#ff967e',5));
 return [t('Giới hạn ứng dụng nào được nói chuyện với kho dữ liệu','Control which apps can talk to a data store'),t('Chạm sơ đồ để thử hai nguồn gửi yêu cầu. Quy tắc mẫu chỉ cho ứng dụng bán hàng kết nối tới kho.','Tap the diagram to try both callers. This example permits only the store app to contact the database.'),
 '<div class="kb7 kb7-filter">'+button('inside','<span>'+t('Khách lạ','Unknown visitor')+'</span>'+diagram+'<span>'+t('Ứng dụng bán hàng','Store app')+'</span><b>'+t('Kho dữ liệu','Database')+'</b>')+'<output>'+(inside?t('Ứng dụng có trong danh sách · Cho qua','Store app listed · Allowed'):t('Yêu cầu lạ dừng ở ranh giới mạng.','Unknown request stopped at the network boundary.'))+'</output></div>',/Implement Network Policies/];
});
add('gke-ai-troubleshooting-jobset-interruption',/Identify JobSet Restarts/,({s,t})=>{
 const m=s.mode;
 return [t('Lần theo từng lần AI phải học lại','Trace each time an AI run restarted'),t('Chạm vạch đứt trên cuộn thời gian để xem sự kiện ngay trước mỗi lần khởi động lại. Mỗi lần có thể do một nguyên nhân khác nhau.','Tap a break in the timeline to see what happened just before each restart. Each interruption can have a different cause.'),
 '<div class="kb7 kb7-tape">'+kb7N(3,i=>kb7Hit(i,'<span></span>'+String(8+i).padStart(2,'0')+':'+[14,21,32][i],i===m))+'<output>'+t(['Máy thuê giá thấp bị thu hồi.','Máy chủ gặp lỗi phần cứng.','Chương trình điều phối dừng đột ngột.'],['A discounted machine was reclaimed.','The host reported a hardware fault.','The coordinating program crashed.'])[m]+'</output></div>',[/PreemptionEvent/,/Inspect Nodes and Underlying Host VMs/,/Inspect Pod and Worker/][m],k=>s.mode=+k];
});
add('gke-ai-troubleshooting-tpu-vbar-oom',/Custom Metrics Collection Usage/,({s,t})=>{
 const dense=!s.sparse,n=dense?27:6;
 return [t('Kiểm tra xem việc đo quá dày có đi cùng lỗi hết bộ nhớ','Check whether frequent readings coincide with a memory failure'),t('Chạm dải đo để so hai khoảng thời gian. Mỗi vạch là một lần lấy số liệu. Cần thêm bằng chứng trước khi kết luận nguyên nhân.','Tap the strip to compare two periods. Each tick is one reading. More evidence is needed before drawing a conclusion.'),
 '<div class="kb7 kb7-strip">'+button('sparse',kb7Svg(kb7N(n,i=>kb7Path('M'+(16+388*i/(n-1))+' 106v27','#c4dbfb',3))+kb7Path('M15 32H404','#ff9276',2)+kb7Path(dense?'M15 92L62 80 93 85 172 67 223 73 292 49 351 43 385 19 401 94':'M15 89L92 84 170 91 249 85 327 82 401 87','#a2ead3',4,'kb7-draw'))+n+t(' lần đo',' readings'))+'<output>'+(dense?t('Bộ nhớ vượt ngưỡng · Bản ghi báo dừng.','Memory crosses the limit · A crash is recorded.'):t('Đo thưa hơn · Không ghi nhận lỗi trong khoảng này.','Fewer readings · No error recorded in this period.'))+'</output></div>',/Check for .*OOMs/];
});
add('gke-cost-optimization',/Pod Rightsizing/,({s,t})=>{
 const n=s.trim?12:60;
 return [t('Giảm phần công suất đặt trước nhưng ít khi dùng','Trim reserved capacity that rarely gets used'),t('Chạm phần gạch chéo để thử mức đề xuất. Trong 95% lần đo, ứng dụng dùng nhiều nhất 10 đơn vị. Ví dụ này giữ thêm 20% dự phòng.','Tap the striped area to try the recommendation. Usage was at most 10 units in 95% of samples. This example keeps 20% headroom.'),
 '<div class="kb7 kb7-trim">'+button('trim','<span style="width:'+100*n/60+'%"></span><i></i><b>10</b><strong>'+n+'</strong>')+'<output>'+n+t(' đơn vị đặt trước · ',' units reserved · ')+(n===12?t('Dự phòng 2 đơn vị','2 extra units'):t('Gấp 6 lần mức sử dụng tham chiếu','6 times the reference usage'))+'</output></div>',/CPU request .*P95 actual/];
});
add('gke-workload-identity',/Verify the KSA/,({s,t})=>{
 const m=s.mode;
 return [t('Phân biệt sai danh tính với thiếu quyền xem tệp','Tell an identity problem from missing file access'),t('Lật thẻ ứng dụng để xem ba kết quả kiểm tra. Được nhận diện chưa chắc đã được quyền đọc kho ảnh.','Flip the app badge to compare three checks. Recognizing an app does not automatically give it access to photos.'),
 '<div class="kb7 kb7-badge">'+button('badge','<i></i><strong>'+t('Ứng dụng ảnh','Photo app')+'</strong><b>'+(m?'✓':'?')+'　'+t('Danh tính','Identity')+'</b><b>'+(m===2?'✓':m?'×':'—')+'　'+t('Quyền xem ảnh','View photos')+'</b>')+'<output>'+t(['Chưa khớp tài khoản. Kiểm tra liên kết danh tính.','Đúng tài khoản nhưng kho ảnh chưa cho phép đọc.','Cả danh tính và quyền đọc đều khớp.'],['Account not matched. Check the identity link.','Account recognized but missing permission to read photos.','Both identity and read access match.'])[m]+'</output></div>',m?/Verify IAM permissions on the target resource/:/Verify the KSA/,()=>s.mode=(m+1)%3];
});
add('gke-ai-troubleshooting-tpu-vm-repair-stuck',/Check the VM status in the managed/,({s,t})=>{
 const m=s.mode;
 return [t('Kiểm tra máy đang sửa có làm cả nhóm phải chờ','See whether one machine under repair is holding up the group'),t('Chạm cờ lê để kiểm tra lại sau ít phút. Nhóm này cần đủ bốn máy. Đối chiếu trạng thái với lịch sử sửa chữa.','Tap the wrench to recheck a few minutes later. This group needs all four machines. Compare status with repair history.'),
 '<div class="kb7 kb7-repair">'+button('repair',kb7N(4,i=>'<span class="'+(i===2&&m!==2?'kb7-fault':'')+'">'+(i===2&&m!==2?'⚒':'✓')+'</span>'))+'<output>'+['09:00','09:15','09:30'][m]+'　'+t(['3/4 · Máy C bắt đầu được sửa.','3/4 · Vẫn đang sửa. Xem lịch sử và báo cáo lỗi.','4/4 · Bản ghi mới xác nhận máy C đã hoạt động.'],['3/4 · Machine C enters repair.','3/4 · Still repairing. Check the history and fault reports.','4/4 · A new record confirms C is back online.'])[m]+'</output></div>',/Check the node status and slice impact/,()=>s.mode=(m+1)%3];
});
add('gke-compute-classes',/Spot VMs with on-demand fallback/,({s,t})=>{
 const full=s.full;
 return [t('Tự chọn máy dự phòng khi hết máy giá thấp','Choose a fallback when discounted machines run out'),t('Chạm máy giá thấp để đổi tình trạng còn chỗ. Việc xử lý ảnh có thể làm lại nên được ưu tiên chạy ở đây, sau đó mới chọn máy thường.','Tap the discounted machine to change availability. This retryable image job prefers the cheaper option and falls back to a regular machine.'),
 '<div class="kb7 kb7-track">'+button('full','<span>'+t('Giá thấp','Discounted')+'　'+(full?'×':'✓')+'</span><span>'+t('Giá thường','Regular')+'　✓</span><i style="--x:'+(full?'74':'24')+'%">▧</i>')+'<output>'+(full?t('Hết chỗ giá thấp · Chọn máy thường.','Discounted capacity sold out · Use a regular machine.'):t('Còn chỗ · Ưu tiên máy giá thấp.','Space available · Prefer the discounted machine.'))+'</output></div>',/Cost optimization:.*Spot VMs/];
});
add('gke-capacity-triage',/Classify the cause/,({s,t})=>{
 const m=s.mode,left=[0,4,3][m],quota=[3,0,2][m];
 return [t('Phân biệt hết máy với hết hạn mức thuê','Tell a machine shortage from a rental limit'),t('Chạm phiếu thuê để thử ba yêu cầu bị từ chối. Kiểm tra số máy trống, hạn mức còn lại và loại máy yêu cầu.','Tap the rental slip to compare three rejected requests. Check free machines, the remaining allowance and the machine type.'),
 '<div class="kb7 kb7-slip">'+button('slip','<b>'+t('Yêu cầu 1 máy','1 machine requested')+'</b>'+[t('Máy trống','Available'),t('Được thuê thêm','Remaining quota')].map((x,i)=>'<span>'+x+'<strong>'+[left,quota][i]+'</strong></span>').join('')+'<em>'+t('Đúng loại','Type matches')+'　'+(m===2?'×':'✓')+'</em>')+'<output>'+t(['Khu vực này hết máy trống.','Còn máy nhưng đã hết hạn mức thuê.','Còn máy và hạn mức nhưng cấu hình không khớp.'],['This zone has no machines left.','Machines are free but the rental limit has been reached.','Both are available, but the configuration does not match.'])[m]+'</output></div>',/Classify the cause/,()=>s.mode=(m+1)%3];
});
add('gke-ai-troubleshooting-tpu-performance-degradation',/Correlate with 1-minute Cloud Monitoring/,({s,t})=>{
 const m=s.mode,speed=[100,97,74,72,96],active=[90,89,66,65,88];
 return [t('Tìm phút AI bắt đầu học chậm lại','Find the minute AI training slowed down'),t('Chạm vào đường tốc độ để di chuyển kính ngắm. Đối chiếu số bước hoàn thành và thời gian bộ xử lý bận ở cùng một phút.','Tap the speed chart to move the crosshair. Compare completed steps with processor activity in the same minute.'),
 '<div class="kb7 kb7-speed">'+button('scan',kb7Svg(kb7Path('M20 136H400','#517391',1)+kb7Path('M20 18L115 29 210 111 305 118 400 32','#8ce8cb',4,'kb7-draw')+kb7Path('M'+(20+m*95)+' 8v128','#ecda9e',2)+kb7Dot(20+m*95,[18,29,111,118,32][m],7,'#ffdf8a','kb7-beat'))+'10:0'+m)+'<output>'+speed[m]+t(' bước/phút　·　Máy bận ',' steps/min　·　Processor busy ')+active[m]+'%</output></div>',/Correlate with 1-minute Cloud Monitoring/,()=>s.mode=(m+1)%5];
});
add('gke-unprotected-statefulset',/Inspect the StatefulSet selector/,({s,t})=>{
 const n=s.off??0;
 return [t('Giữ ít nhất hai bản dữ liệu hoạt động khi bảo trì','Keep at least two data copies running during maintenance'),t('Chạm từng ổ để thử tạm ngừng hoặc mở lại. Quy tắc bảo trì này giữ hai trong ba bản hoạt động cùng lúc.','Tap each drive to pause or resume it. This maintenance policy keeps two out of three copies available.'),
 '<div class="kb7 kb7-drives">'+kb7N(3,i=>kb7Hit(i,'<i></i>'+t('Bản ','Copy ')+(i+1),n===i+1))+'<output>'+(s.block?t('Không thể dừng thêm. Hãy mở lại bản đang nghỉ.','Cannot pause another copy. Resume the paused one first.'):n?t('Còn đúng 2 bản hoạt động.','Exactly 2 copies remain available.'):t('3 bản hoạt động · Có thể dừng 1 bản.','3 available · 1 may pause.'))+'</output></div>',/minAvailable.*quorum/,k=>{const pick=+k+1;s.block=n!==0&&n!==pick;if(!s.block)s.off=n===pick?0:pick}];
});
add('gke-ai-troubleshooting-node-unresponsive-timeout',/heartbeat timeout/,({s,t})=>{
 const m=s.mode;
 return [t('Tìm nguyên nhân một máy AI ngừng báo trạng thái','Investigate why an AI machine stopped checking in'),t('Chạm đường tín hiệu để xem lần báo cuối, dấu vết lỗi và tình trạng tự sửa. Mất tín hiệu thôi chưa cho biết nguyên nhân.','Tap the signal to inspect the last report, the failure log and auto-repair status. Silence alone cannot establish the cause.'),
 '<div class="kb7 kb7-heart">'+button('pulse',kb7Svg(kb7Path('M10 75h29l8 -32 11 67 9 -35h49l8 -32 11 67 9 -35h49l8 -32 11 67 9 -35h186','#9af0cc',4,'kb7-draw')+kb7Dot([221,305,405][m],75,9,'#ffa887','kb7-beat'))+'<span>08:35</span><span>08:50</span>')+'<output>'+t(['08:35 · Máy gửi tín hiệu cuối cùng.','Bản ghi máy cho thấy hệ điều hành đã dừng đột ngột.','Chế độ tự sửa đang tắt. Chuyển thông tin cho người quản lý.'],['08:35 · Last machine heartbeat.','The machine log records an operating system crash.','Auto-repair is off. Pass the evidence to the operator.'])[m]+'</output></div>',[/heartbeat timeout/,/Inspect serial port output/,/Check node auto-repair status/][m],()=>s.mode=(m+1)%3];
});
add('gke-service-networking',/Traffic Splitting .Canary Deployments/,({s,t})=>{
 const n=[1,3,5,10][s.mode];
 return [t('Cho một phần khách dùng thử phiên bản mới','Let a share of visitors try a new release'),t('Chạm dòng khách để tăng tỷ lệ vào bản mới. Mỗi chấm đại diện cho 10% lưu lượng dự kiến.','Tap the stream of visitors to increase the new version’s share. Each dot represents 10% of expected traffic.'),
 '<div class="kb7 kb7-fork">'+button('traffic',kb7Svg(kb7N(10,i=>kb7Path('M25 '+(18+i*13)+'C145 '+(18+i*13)+' 246 '+(i<n?42:120)+' 388 '+(i<n?42:120),i<n?'#94f2cd':'#97b0df',2,'kb7-flow')+kb7Dot(24,18+i*13,5,i<n?'#94f2cd':'#97b0df'))+kb7Dot(388,42,12,'#94f2cd')+kb7Dot(388,120,12,'#97b0df'),160)+'<span>'+t('Bản mới','New')+'　'+n*10+'%</span><span>'+t('Bản cũ','Old')+'　'+(100-n*10)+'%</span>')+'</div>',/HTTPRoute supports weighted traffic splitting/,()=>s.mode=(s.mode+1)%4];
});

}
{
// Offline illustrations. All durations, limits and records below are examples.
const lk7=(name,anchor,draw)=>add(name,anchor,({s,t})=>{
 const [title,hint,visual,act,rx]=draw(s,t);
 return [title,hint,'<div class="lk7">'+visual+'</div>',rx||anchor,act];
});
const lk7Tap=(key,cls,label,content,pressed)=>'<button type="button" class="lk7-'+cls+'" data-act="'+key+'" aria-label="'+label+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+content+'</button>';
lk7('application-integration-authoring',/Test, Publish, and Unpublish/,(s,t)=>{
 const action=[t('Tạo bản sửa','Make revision'),t('Chạy trên trang thử','Run in test project'),t('Dùng bản đã thử','Activate tested version'),t('Thử lại','Repeat')];
 return [t('Thử quy trình mới trong khi bản cũ vẫn chạy','Test a new workflow while the old one keeps running'),
 t('Lật từng tờ trên tập quy trình gửi hóa đơn. Thử thêm bản sao cho kế toán, rồi mới chuyển sang bản đã kiểm tra.','Flip through the invoicing workflow. Test sending a copy to accounting before switching over to the checked version.'),
 '<div class="lk7-release"><aside><i></i>'+t('Đang dùng','Live')+'  ·  v'+(s.mode===3?2:1)+'</aside>'+button('turn','<small>v'+(s.mode?2:1)+' · '+[t('Hiện tại','Current'),t('Bản nháp','Draft'),t('Đã thử thành công','Test passed'),t('Đang dùng','Live')][s.mode]+'</small><b>'+t('Gửi hóa đơn','Send invoice')+'</b><span>✉  '+t('Khách hàng','Customer')+'</span>'+(s.mode?'<span>✉  '+t('Kế toán','Accounting')+'</span>':'')+'<strong>'+action[s.mode]+' →</strong>','lk7-leaf')+'</div>',()=>s.mode=(s.mode+1)%4];
});
lk7('api-gateway-openapi-spec-authoring',/Every operation has a unique/,(s,t)=>[
 t('Rà thông tin bắt buộc trước khi mở một dịch vụ','Catch missing requirements before opening a service'),
 t('Bấm vào ô tên thành phố. Bản mô tả cần ghi rõ người dùng phải điền thành phố nào để nhận đúng dự báo.','Tap the city field. The service specification needs to make the city mandatory to look up the right forecast.'),
 '<div class="lk7-spec"><header>☼  '+t('Tra thời tiết','Weather lookup')+'<small>OpenAPI 3</small></header><div>/'+t('dự-báo','forecast')+'/'+button('required','{'+t('thành phố','city')+'}'+(s.required?' *':''),'lk7-slot')+'</div><output class="'+(s.required?'lk7-pass':'')+'">'+(s.required?t('✓ Tên thành phố là bắt buộc','✓ City is required'):t('Thiếu quy định về tên thành phố','Missing city requirement'))+'</output></div>']);
lk7('google-cloud-global-frontend-configuration',/Step 4: Caching/,(s,t)=>[
 t('Đưa bản sao của ảnh đến gần người xem','Bring a copy of a photo closer to the viewer'),
 t('Chạm bức ảnh hai lần. Lần đầu ảnh đến từ kho gốc. Lần sau, nếu bản sao còn hạn, điểm gần bạn sẽ gửi ảnh.','Tap the photo twice. The original store sends the first image. A nearby location can serve the next one while the copy is fresh.'),
 '<div class="lk7-globe"><svg aria-hidden="true" viewBox="0 0 600 225"><g fill="#1e414c" stroke="#36727a"><path d="M48 70L84 31L174 25L198 47L149 77L129 124L89 110Z M135 127L207 149L167 210L151 173Z M266 59L305 39L348 46L428 25L548 59L510 112L469 103L451 137L426 93L390 105L355 78L325 97L354 122L323 177L293 154L284 122L259 109Z M464 167L512 144L539 182L497 193Z"/></g><path class="lk7-arc" d="'+(s.mode===2?'M403 105Q441 73 483 109':'M115 76Q305 -34 483 109')+'"/><circle cx="115" cy="76" r="8" fill="#ffa96d"/><circle cx="403" cy="105" r="8" fill="'+(s.mode?'#76edcc':'#7298ac')+'"/></svg><small>'+t('Kho gốc','Origin')+'</small><span>'+t('Bản sao','Copy')+'</span>'+lk7Tap('photo','snap',t('Xem ảnh','View image'),landscape)+'<output>'+[t('Chạm để xem ảnh','Tap to view'),t('Lần đầu · Đã lưu bản sao gần bạn','First visit · Copy saved nearby'),t('Lần sau · Ảnh đến từ bản sao','Next visit · Nearby copy served')][s.mode]+'</output></div>',()=>s.mode=s.mode===2?1:s.mode+1]);
lk7('managed-airflow-dag-troubleshooting',/TASK_QUEUED_TIMEOUT/,(s,t)=>[
 t('Tìm việc hết giờ ngay khi còn trong hàng đợi','Spot a job that timed out before it started'),
 t('Chạm vào phiếu đỏ để đọc nhật ký. Công việc đã chờ quá lâu, nên cần kiểm tra khả năng nhận việc của các máy xử lý.','Open the red ticket to inspect the log. The job waited too long, so worker capacity is worth checking.'),
 '<div class="lk7-queue"><aside>'+t('Máy đang bận','Workers busy')+'<i></i><i></i></aside><div><span>04</span><span>03</span>'+button('ticket','<b>02</b> ◷ '+t('Hết giờ','Timed out'),'lk7-expired')+'</div><output>'+(s.ticket?t('09:00  Vào hàng đợi<br>09:15  Hết thời gian chờ · Chưa chạy','09:00  Queued<br>09:15  Wait expired · Never started'):t('Một báo cáo chưa tạo được','One report failed to run'))+'</output></div>']);
lk7('integration-connectors-network-troubleshooting',/Endpoint Attachment .*endpointIp/,(s,t)=>[
 t('Tìm chỗ sai trong danh bạ kết nối riêng','Find a wrong address in the private directory'),
 t('Chạm vào dòng được gạch chân để đối chiếu. Trong kết nối riêng này, tên kho phải trỏ tới điểm tiếp nhận của bộ kết nối.','Tap the underlined entry to compare addresses. In this private connection the store name should point to the connector endpoint.'),
 '<div class="lk7-book"><section><b>'+t('Danh bạ','Directory')+'</b><small>store.test</small>'+button('lookup',t('Kho gốc','Origin store'),'lk7-entry')+'</section><section><b>'+t('Đối chiếu','Compare')+'</b>'+(s.lookup?'<small>'+t('Đích cần tìm','Expected destination')+'</small><strong>'+t('Điểm tiếp nhận','Connector endpoint')+'</strong><i>≠</i>':'<span>?</span>')+'</section></div>']);
lk7('api-gateway-troubleshooting',/401.*403.*via_upstream/,(s,t)=>[
 t('Tìm nơi từ chối một yêu cầu','Locate the source of a rejected request'),
 t('Bấm vào dấu 403 để lật biên nhận. Nhật ký cho thấy yêu cầu đã qua cổng và bị dịch vụ bên trong từ chối.','Tap the 403 stamp to turn the receipt over. The log shows that the request passed the gateway and was refused by the service behind it.'),
 button('receipt','<small>09:42:16  ·  #817</small><strong>403</strong><span>'+(s.receipt?t('Qua cổng ✓<br>Dịch vụ từ chối ×','Gateway passed ✓<br>Service refused ×'):t('Không có quyền truy cập','Access denied'))+'</span><i></i>','lk7-receipt '+(s.receipt?'lk7-back':''))]);
lk7('application-integration-troubleshooting',/SKIPPED.*edge condition/,(s,t)=>[
 t('Lần chạy thành công nhưng thư vẫn chưa gửi','The run succeeded, but the email never went out'),
 t('Mở phong bì để xem điều kiện bị bỏ qua. Hệ thống chỉ gửi thư khi khách đã chọn nhận thông báo.','Open the envelope to inspect the skipped step. Mail only goes out when the customer has opted in.'),
 '<div class="lk7-skip"><small>✓ '+t('Quy trình hoàn tất','Workflow complete')+'</small>'+lk7Tap('open','envelope',t('Xem lý do thư chưa gửi','See why mail was skipped'),'<span>'+t('☐ Nhận thông báo','☐ Email updates')+'</span><i></i>',!!s.open)+'<output>'+(s.open?t('Chưa đăng ký · Bỏ qua bước gửi','No opt-in · Send step skipped'):t('0 thư đã gửi','0 emails sent'))+'</output></div>']);
lk7('application-integration-basics',/Asynchronous runs/,(s,t)=>{
 const times=[7,8,9];
 return [t('Để đồng hồ tự khởi động việc gửi báo cáo','Use a schedule to trigger a report automatically'),
 t('Chạm mặt đồng hồ để chuyển giờ. Đúng 8 giờ, lịch gửi việc vào hàng đợi và báo cáo được xử lý riêng.','Tap the clock to advance an hour. At eight, the schedule hands off a job and the report runs in the background.'),
 '<div class="lk7-schedule">'+lk7Tap('clock','clock',t('Chuyển giờ','Advance time'),'<i style="rotate:'+times[s.mode]*30+'deg"></i><b>0'+times[s.mode]+':00</b>')+'<aside><small>'+t('Hằng ngày','Daily')+' · 08:00</small><span>'+[t('Đang chờ','Waiting'),t('Đã nhận việc','Job queued'),t('Báo cáo đã gửi','Report delivered')][s.mode]+'</span></aside></div>',()=>s.mode=(s.mode+1)%3];
});
lk7('apigee-agent-gateway-governance',/Token enforcement.*opt-in/,(s,t)=>{
 const used=[60,115,115][s.mode];
 return [t('Đếm lượng AI dùng riêng cho từng mô hình','Meter AI usage separately for each model'),
 t('Chạm vào đồng hồ Pro. Trong ví dụ có bật giới hạn này, lượt vượt mốc vẫn hoàn tất. Lượt kế tiếp mới bị chặn.','Tap the Pro meter. With enforcement enabled in this example, the turn that crosses the limit finishes. The next turn is refused.'),
 '<div class="lk7-quota">'+['Pro','Flash'].map((name,i)=>{
 const body='<b>'+name+'</b><i style="--amount:'+Math.min(100,i?38:used)+'%"><strong>'+(i?38:used)+'</strong></i><small>'+t('Mốc 100','Limit 100')+'</small>';
 return i?'<section>'+body+'</section>':lk7Tap('meter','dial',t('Gửi một lượt hỏi cho Pro','Send one Pro turn'),body);
 }).join('')+'<output>'+[t('Thử gửi thêm một câu hỏi','Send one more question'),t('Đã trả lời · Vượt 15 đơn vị','Answered · 15 units over'),t('Lượt tiếp theo bị chặn · 429','Next request blocked · 429')][s.mode]+'</output></div>',()=>s.mode=(s.mode+1)%3];
});
lk7('api-gateway-mcp-server',/exposed_tools.*intended tools/,(s,t)=>[
 t('Chọn thao tác nào sẽ xuất hiện trong bộ công cụ AI','Choose which actions appear in an AI toolbox'),
 t('Bấm vào từng dụng cụ để thêm hoặc gỡ khỏi danh sách AI nhìn thấy. Mỗi thao tác vẫn cần đúng quyền khi sử dụng.','Tap a tool to add or remove it from the list shown to the AI. Each action still requires permission when used.'),
 '<div class="lk7-toolbox"><div>'+['read','check','book'].map((k,i)=>lk7Tap(k,'tool',[t('Xem lịch','View calendar'),t('Tìm giờ trống','Find availability'),t('Đặt chỗ','Book')][i],'<i>'+['▦','◷','✎'][i]+'</i>'+[t('Xem lịch','Calendar'),t('Giờ trống','Free slots'),t('Đặt chỗ','Booking')][i],!!s[k])).join('')+'</div><aside>AI · '+[s.read,s.check,s.book].filter(Boolean).length+' / 3</aside></div>']);
lk7('api-gateway-backend-security-and-rate-limiting',/Rate limit requests per consumer project/,(s,t)=>[
 t('Đặt hạn mức riêng cho từng dự án','Set a request limit for each client project'),
 t('Mỗi dự án mẫu có ba lượt mỗi phút. Bấm vào vé để dùng một lượt. Khi hết vé, thử dự án còn lại hoặc chuyển phút.','Each sample project has three requests per minute. Tap a ticket to use a request. Try the other project or advance the minute when one runs out.'),
 '<div class="lk7-tickets"><header>'+t('Dự án','Project')+lk7Tap('minute','minute',t('Chuyển sang phút kế tiếp','Advance one minute'),'10:0'+s.mode+' ↻')+'</header>'+['A','B'].map(k=>lk7Tap(k,'stub',t('Gửi yêu cầu từ ','Send request from ')+k,'<b>'+k+'</b>'+Array.from({length:3},(_,n)=>'<i class="'+((s[k]||0)>n?'lk7-used':'')+'"></i>').join('')+'<span>'+((s[k]||0)>3?'429':(3-(s[k]||0))+' / 3')+'</span>')).join('')+'</div>',k=>{if(k==='minute'){s.mode=(s.mode+1)%10;s.A=s.B=0}else s[k]=Math.min(4,(s[k]||0)+1)}]);
lk7('integration-connectors-troubleshooting',/AUTHORIZATION_REQUIRED.*consent/,(s,t)=>[
 t('Phân biệt kết nối tạm dừng với kết nối thiếu quyền','Tell a paused connection from one awaiting permission'),
 t('Chạm đầu cắm để xem hai tình huống. Một bên cần người dùng cấp quyền, bên kia cần xác nhận chạy lại.','Tap the plug to compare two states. One needs user consent, the other needs confirmation to resume.'),
 '<div class="lk7-link">'+lk7Tap('pause','plug '+(s.pause?'lk7-paused':''),t('Đổi trạng thái kết nối','Switch connection state'),'<i></i><span>'+(s.pause?'Ⅱ':'!')+'</span><i></i>')+'<strong>'+(s.pause?t('Đã tạm dừng','Paused'):t('Chưa được cấp quyền','Authorization needed'))+'</strong><small>'+(s.pause?t('Xác nhận trước khi nối lại','Confirm before resuming'):t('Kiểm tra người dùng đã đồng ý chưa','Check whether the user consented'))+'</small></div>']);
lk7('managed-airflow-migrations',/HTML in Descriptions/,(s,t)=>[
 t('Chuyển lịch chạy cũ mà vẫn giữ được định dạng','Keep the formatting when migrating scheduled jobs'),
 t('Bấm vào dòng mô tả bị lộ ký hiệu. Khi chuyển sang Airflow 2.11.1, đổi cách đánh dấu chữ đậm để người xem đọc được như cũ.','Tap the text showing formatting tags. When moving to Airflow 2.11.1, the description can use Markdown so the title stays bold.'),
 '<div class="lk7-migrate"><header>Airflow 2.11.1 <small>07:30</small></header>'+button('convert',s.convert?'<b>'+t('Báo cáo sáng','Morning report')+'</b>':'&lt;b&gt;'+t('Báo cáo sáng','Morning report')+'&lt;/b&gt;','lk7-title')+'<output>'+(s.convert?t('✓ Đã đổi cách định dạng','✓ Formatting converted'):t('Phát hiện ký hiệu cũ','Old formatting detected'))+'</output></div>']);
lk7('managed-airflow-recommendations',/CPU\/Memory\/Disk.*saturation/,(s,t)=>{
 const data=[24,29,27,93,38,41,37,32],idx=(s.mode+3)%8;
 return [t('Xem máy quá tải cả ngày hay chỉ trong chốc lát','Distinguish a brief spike from persistent overload'),
 t('Bấm các cột để so mức dùng bộ xử lý theo giờ. Một đỉnh ngắn là lý do kiểm tra lịch chạy trước khi tăng số máy.','Tap the bars to compare CPU use by hour. One short peak calls for checking the schedule before adding workers.'),
 '<div class="lk7-cpu"><header>'+t('Mức dùng bộ xử lý','CPU use')+'<output>'+(idx+9)+':00  ·  '+data[idx]+'%</output></header><div>'+data.map((x,i)=>lk7Tap(i,'bar',(i+9)+':00 · '+x+'%','<i style="height:'+x+'%"></i><small>'+(i+9)+'</small>',i===idx)).join('')+'</div></div>',k=>s.mode=(+k+5)%8];
});
lk7('cloud-network-insights',/Network.*policies measure loss/,(s,t)=>[
 t('Đường truyền vẫn tốt nhưng trang web có thể lỗi','A healthy network can still lead to a broken website'),
 t('Chạm vào màn hình dò tín hiệu để chuyển giữa đo đường truyền và mở trang thử. Trang có thể báo lỗi dù tín hiệu đi về nhanh.','Tap the scanner to switch between a network probe and a page request. The site can return an error even with a fast connection.'),
 '<div class="lk7-watch">'+lk7Tap('web','scope',t('Đổi phép đo','Switch probe'),'<i></i><strong>'+(s.web?'503':'28 ms')+'</strong>',!!s.web)+'<aside><b>'+(s.web?t('Mở trang','Page request'):t('Đo đường truyền','Network test'))+'</b><span>'+(s.web?t('Trang tạm ngừng phục vụ','Service unavailable'):t('Không mất gói tin','No packet loss'))+'</span></aside></div>']);

}
{
// Interactive sketches of the architecture choices in the Google Cloud guides.
const sol7Out=x=>'<output class="sol7-out" aria-live="polite">'+x+'</output>';
const sol7Tap=(k,body,on)=>'<button type="button" data-act="'+k+'" aria-pressed="'+!!on+'">'+body+'</button>';
add('google-cloud-solution-architecture',/Google Cloud solution-architecture workflow/,({s,t})=>{
 const ready=s.purpose&&s.privacy;
 return [t('Từ yêu cầu của bạn đến bản vẽ hệ thống','Turn your needs into a system blueprint'),t('Mở hai ghi chú để cho biết ứng dụng làm gì và ai được xem dữ liệu. Trợ lý chỉ vẽ phương án khi đã rõ cả hai.','Open the notes to specify what the app does and who may see the data. The assistant needs both before proposing a design.'),
 '<div class="sol7 sol7-print"><div>'+sol7Tap('purpose',s.purpose?t('Nhận đơn hàng','Take orders'):t('Làm việc gì?','What will it do?'),s.purpose)+sol7Tap('privacy',s.privacy?t('Chỉ nhân viên xem đơn','Staff access only'):t('Ai được xem?','Who has access?'),s.privacy)+'</div><div>'+(ready?'<svg viewBox="0 0 280 105" aria-hidden="true"><path d="M20 95V40L80 10l60 30v55Zm16 0V57h26v38m20-37h40v21H82Zm59 8h49m0-29h73v55h-73Zm18 0V21a18 18 0 0136 0v16m-18 19v18" fill="none" stroke="currentColor" stroke-width="3"/></svg>'+t('Cửa hàng · Kho đơn riêng','Shop · Private order store'):'<i>?</i>')+'</div></div>'+sol7Out(ready?t('Bản vẽ chờ bạn duyệt trước khi viết hướng dẫn triển khai.','The diagram awaits approval before deployment guidance.'):t('Cần cả mục đích sử dụng và yêu cầu bảo vệ dữ liệu.','Both the intended use and the privacy requirement are needed.')),ready?/Present the generated diagram/:/Non-functional requirements/];
});
add('google-cloud-solution-agentic-ai-bidirectional-streaming',/Live bidirectional multimodal streaming/,({s,t})=>{
 const n=s.mode;
 return [t('Trợ lý vừa xem hình trực tiếp vừa trả lời bạn','An assistant that watches and responds live'),t('Chạm vào máy quay để đưa nhãn hộp vào khung hình. Trong thiết kế này, hình và tiếng đi tới trợ lý, còn lời hướng dẫn truyền về ngay.','Tap the camera to bring the label into view. In this design, video and audio flow to the assistant while guidance flows back.'),
 '<div class="sol7 sol7-live">'+button('focus','<span>●　'+t('Trực tiếp','Live')+'</span><svg viewBox="0 0 260 155" aria-hidden="true"><g transform="translate('+(n?48:155)+' 20)"><rect width="150" height="108" rx="3" fill="#bd835c"/><rect x="65" width="20" height="108" fill="#ebc08e"/><rect x="26" y="35" width="98" height="43" fill="#fff6dc"/><text x="75" y="64" text-anchor="middle" font-size="22" fill="#232f37">M – 24</text></g><path d="M34 54V32h20m130 0h20v22M34 94v22h20m130 0h20V94" stroke="#affdef" stroke-width="3" fill="none"/></svg>')+'<div><b>'+t('Bạn hỏi','You ask')+'</b> “'+t('Mã hộp là gì?','What’s the box ID?')+'”<div>'+[10,18,33,17,27,35,12,23,20,10,17,26,9].map((v,i)=>'<i style="height:'+v+'px;animation-delay:-'+i*.08+'s"></i>').join('')+'</div><strong>'+(n?t('Mình đọc được M–24.','I can read M–24.'):t('Đưa nhãn vào giữa nhé.','Center the label, please.'))+'</strong></div></div>',/continuous streams/,()=>s.mode=1-n];
});
add('google-cloud-solution-agentic-ai-borderless-data-lakehouse',/Borderless open data lakehouse/,({s,t})=>{
 const sum=12+(s.aws?8:0)+(s.azure?15:0);
 return [t('Gộp đơn từ nhiều nơi thành một báo cáo','Bring orders from different clouds into one report'),t('Chạm vào từng đám mây để nối thêm nguồn. Spark chuẩn hóa dữ liệu trước khi trợ lý BigQuery đọc bảng chung và trả lời.','Tap a cloud to connect a source. Spark standardizes the data before a BigQuery agent reads the shared table and answers.'),
 '<div class="sol7 sol7-lake"><div><span>Google<br>12</span>'+sol7Tap('aws','AWS<br>8',s.aws)+sol7Tap('azure','Azure<br>15',s.azure)+'</div><svg viewBox="0 0 500 76" aria-hidden="true"><path d="M84 0q0 29 166 48v28'+(s.aws?'M250 0v48':'')+(s.azure?'M416 0q0 29-166 48':'')+'" stroke="#8ce8f5" stroke-width="4" fill="none"/><ellipse cx="250" cy="48" rx="42" ry="17" fill="#255875"/><text x="250" y="53" fill="white" text-anchor="middle">Spark</text></svg><div><b>BigQuery　·　'+sum+t(' đơn hàng',' orders')+'</b></div></div>',/Managed Service for Apache Spark as a shared/];
});
add('google-cloud-waf-operational-excellence',/Operational Excellence pillar/,({s,t})=>{
 const m=s.mode;
 return [t('Khi cửa hàng gián đoạn, ai xử lý và khách biết gì?','Who responds when the store goes down?'),t('Bấm vào sự cố trên đường thời gian để xem cách đội trực nhận việc, báo cho khách và tìm nguyên nhân sau khi khôi phục.','Tap the incident on the timeline to see how the on-call team responds, informs customers and investigates after recovery.'),
 '<div class="sol7 sol7-duty"><div><b>09:00</b>'+button('event','<i></i>'+t(['09:04 · Mất kết nối','09:05 · Đội trực tiếp nhận','09:07 · Đã báo cho khách','09:16 · Đã khôi phục'],['09:04 · Offline','09:05 · Team responding','09:07 · Customers notified','09:16 · Restored'])[m])+'<b>09:20</b></div><p>'+t(['Khách chưa thể gửi đơn.','Người trực đang kiểm tra dịch vụ nhận đơn.','Khách được cập nhật thời gian kiểm tra tiếp theo.','Dịch vụ đã hoạt động. Đội trực ghi lại nguyên nhân và cách tránh tái diễn.'],['Customers cannot place orders.','The on-call lead checks order processing.','Customers receive the time of the next update.','Service restored. The team records the cause and how to prevent a repeat.'])[m]+'</p></div>',/Manage incidents and problems/,()=>s.mode=(m+1)%4];
});
add('google-cloud-waf-sustainability',/Sustainability pillar/,({s,t})=>{
 const hour=[6,9,12,15,18,21],cfe=[43,61,86,78,48,33],i=s.mode;
 return [t('Dời việc xử lý sang lúc điện sạch dồi dào','Move flexible work to a cleaner hour'),t('Chọn cột giờ cho việc tổng hợp báo cáo. Biểu đồ minh họa tỉ lệ điện không phát thải carbon của từng khung giờ.','Choose an hour for processing a report. The sample chart shows the carbon-free share of electricity in each time slot.'),
 '<div class="sol7 sol7-sun">'+hour.map((v,j)=>sol7Tap(j,'<b>'+cfe[j]+'%</b><i style="height:'+cfe[j]*1.4+'px"></i>'+v+'h',i===j)).join('')+'</div>'+sol7Out(hour[i]+'h · '+cfe[i]+t('% điện sạch. ','% carbon-free energy. ')+(i===2?t('Cao nhất trong ngày mẫu.','Highest share in this example.'):t('Có thể dời việc sang 12h nếu không gấp.','If flexible, move the job to noon.'))),/execution during periods of high Carbon-Free Energy/,k=>s.mode=+k];
});
add('google-cloud-solution-build-deploy-agents',/Build and deploy AI agents/,({s,t})=>{
 return [t('Trợ lý cần gì để trả lời về đơn hàng của bạn?','What does an order assistant need to answer you?'),t('Gắn trí nhớ và công cụ tra cứu vào trợ lý. Một phần giúp nhớ bạn đang hỏi đơn nào, phần kia đọc tình trạng giao hàng.','Give the assistant memory and a lookup tool. One keeps the order number in context, the other checks delivery.'),
 '<div class="sol7 sol7-bot">'+sol7Tap('memory','<b>№ 28</b>'+t('Trí nhớ','Memory'),s.memory)+'<div><svg viewBox="0 0 150 126" aria-hidden="true"><rect x="14" y="26" width="122" height="84" rx="32" fill="#93bbde"/><rect x="25" y="38" width="100" height="56" rx="24" fill="#142533"/><path d="M75 5v22" stroke="#93bbde" stroke-width="5"/><circle cx="75" cy="8" r="7" fill="#ffc474"/><g fill="#87f5dd"><circle cx="53" cy="65" r="7"/><circle cx="97" cy="65" r="7"/></g></svg></div>'+sol7Tap('tool','<b>⌕</b>'+t('Tra đơn','Lookup'),s.tool)+'</div>'+sol7Out(!s.memory?t('Bạn đang hỏi đơn nào?','Which order do you mean?'):s.tool?t('Đơn 28 đang được giao.','Order 28 is out for delivery.'):t('Mình nhớ đơn 28 nhưng cần tra tình trạng.','I remember order 28 and need to check its status.')),/memory stores, and tools/];
});
add('google-cloud-solution-agentic-analytics-spark-knowledge-catalog',/Agentic analytics across cloud providers/,({s,t})=>{
 return [t('Đọc đúng ý nghĩa của cột số trước khi cộng','Check what a column means before adding it up'),t('Mở nhãn trong danh mục dữ liệu. Hai nguồn ghi số tiền theo đơn vị khác nhau, nên Spark cần quy đổi trước khi trợ lý trả lời.','Open the catalog labels. The two sources use different units, so Spark must standardize them before the assistant answers.'),
 '<div class="sol7 sol7-ledger"><b>'+t('Doanh thu hai nơi','Combined revenue')+'</b>'+['S3','Azure'].map((v,i)=>sol7Tap('tag'+i,'<strong>'+v+'</strong><span>'+[2400,18][i]+'</span><i>'+(s['tag'+i]?[t('Xu Mỹ','US cents'),'USD'][i]:t('Xem đơn vị','Show unit'))+'</i>',s['tag'+i])).join('')+'<div>'+(s.tag0&&s.tag1?'$24 + $18 = $42':t('Chờ kiểm tra đơn vị','Waiting for unit checks'))+'</div></div>',/Knowledge Catalog and Managed Service for Apache Spark/];
});
add('google-cloud-solution-graph-ml',/Graph machine learning/,({s,t})=>{
 const a=s.link;
 return [t('Khi nào nên học từ mối liên hệ giữa các khách hàng?','When do relationships between customers matter?'),t('Chạm vào cuốn sách ở giữa để hiện những người đã mua cùng một tựa. Các liên hệ này có thể hữu ích khi gợi ý sách tiếp theo.','Tap the middle book to reveal who bought the same title. These links may help recommend another book.'),
 '<div class="sol7 sol7-graph"><svg viewBox="0 0 440 192" aria-hidden="true">'+[[45,38],[84,155],[349,35],[394,148]].map(([x,y],i)=>(a&&i!==3?'<path d="M'+x+' '+y+'L220 96" stroke="#7fd9da" stroke-width="3"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="27" fill="'+(a&&i!==3?'#236558':'#405469')+'"/><text x="'+x+'" y="'+(y+6)+'" fill="white" font-size="17" text-anchor="middle">'+['An','Vy','Min','Kim'][i]+'</text>').join('')+'</svg>'+button('link','<b>✴</b>'+t('Sách','Book'))+'</div>'+sol7Out(a?t('3 người cùng mua một tựa. Kiểm tra liên kết với dữ liệu thật trước khi học.','Three buyers share a title. Verify these links in the data before training.'):t('Nếu từng dòng độc lập, một bảng dữ liệu có thể đã đủ.','If records are independent, a simple table may be enough.')),a?/empirical SQL foreign-key join/:/independent and tabular/];
});
add('google-cloud-waf-security',/Security, Privacy, and Compliance pillar/,({s,t})=>{
 const extra=2-Number(!!s.edit)-Number(!!s.remove);
 return [t('Người xem báo cáo cần những quyền nào?','What permissions does a report viewer need?'),t('Chạm vào từng quyền thừa trên thẻ nhân viên. Người chỉ đọc báo cáo không cần sửa hay xóa báo cáo.','Tap unnecessary permissions on the staff pass. A viewer only needs to read reports.'),
 '<div class="sol7 sol7-pass"><i></i><b>'+t('Nhân viên xem báo cáo','Report viewer')+'</b><span>✓　'+t('Đọc','Read')+'</span>'+['edit','remove'].map((k,i)=>sol7Tap(k,(s[k]?'−':'✓')+'　'+t(['Sửa','Xóa'],['Edit','Delete'])[i],!s[k])).join('')+'</div>'+sol7Out(extra?extra+t(' quyền vượt nhu cầu',' unnecessary permission(s)'):t('Đủ quyền để xem. Không thể thay đổi báo cáo.','Can read the report without changing it.')),/principle of least privilege/];
});
add('google-cloud-waf-reliability',/Reliability pillar/,({s,t})=>{
 const m=s.mode;
 return [t('Bản sao lưu có khôi phục được đơn hàng không?','Can your backup actually restore orders?'),t('Mở bản sao lưu rồi đối chiếu số đơn với bản gốc. Phục hồi thử giúp phát hiện dữ liệu bị thiếu trước khi xảy ra sự cố thật.','Open a backup and compare its orders with the original. A restore drill can reveal gaps before a real incident.'),
 '<div class="sol7 sol7-restore"><div><b>'+t('Sổ gốc','Original')+'</b>'+[41,42,43,44].map(n=>'<span>№ '+n+'</span>').join('')+'</div>'+button('recover','<b>'+t(['Mở bản sao','Bản 09:00','Bản 10:00'],['Open backup','09:00 copy','10:00 copy'])[m]+'</b>'+(m?[41,42,43,44].slice(0,m+2).map(n=>'<span>№ '+n+' ✓</span>').join(''):'<i>↶</i>'))+'</div>'+sol7Out(t(['Có bản sao. Cần thử khôi phục.','Thiếu đơn 44. Bấm để thử bản mới hơn.','Đã khôi phục và đối chiếu đủ 4 đơn.'],['Backup found. Test the restore.','Order 44 is missing. Tap to try a newer copy.','All four orders restored and verified.'])[m]),/Perform testing for recovery/,()=>s.mode=(m+1)%3];
});
add('google-cloud-solution-guided-gke-ai-migration',/Migrate AI Workloads to GKE Inference/,({s,t})=>{
 const m=s.mode;
 return [t('Thử trợ lý ở nơi mới trước khi chuyển người dùng','Test the assistant on its new host before moving users'),t('Gửi cùng một câu hỏi thử đến hai hệ thống để so kết quả. Khi kiểm tra đạt, trợ lý đề xuất cách chuyển và đường quay lại.','Send the same trial question to both systems. Once checks pass, the assistant proposes a move and a way back.'),
 '<div class="sol7 sol7-compare">'+button('ask',t('Hai tá là bao nhiêu?','How many are in two dozen?')+'　↗')+'<div>'+t(['Nơi cũ','Nơi mới · GKE'],['Current host','New host · GKE']).map((v,i)=>'<div><b>'+v+'</b><strong>'+(m?'24':'…')+'</strong><small>'+(i?t('Chỉ chạy thử','Test only'):t('Đang phục vụ khách','Serving users'))+'</small></div>').join('')+'</div></div>'+sol7Out(m?t('Hai câu trả lời khớp. Vẫn giữ nơi cũ và chờ bạn duyệt việc chuyển.','The replies match. Keep the previous service and wait for approval to switch.'):t('Chưa chuyển người dùng nào.','No users have moved.')),m?/Rollback readiness/:/Testing Inference/,()=>s.mode=1-m];
});
add('google-cloud-waf-performance-optimization',/Performance Optimization pillar/,({s,t})=>{
 const cached=s.mode>0;
 return [t('Giữ một bản ảnh gần người xem để tải lại nhanh hơn','Cache a picture close to viewers for faster repeat visits'),t('Chạm vào ảnh hai lần. Lần đầu lấy từ máy chủ, lần tiếp theo dùng bản đã lưu gần người xem. Đường sáng cho biết ảnh đi bao xa.','Tap the photo twice. The first visit fetches from the original server. Later views use a nearby copy. The bright line shows the distance traveled.'),
 '<div class="sol7 sol7-cache"><div>'+t('Máy chủ gốc','Origin')+'</div><i class="'+(s.mode===1?'lit':'')+'"></i><div>'+(cached?landscape:'◌')+t('Bản gần','Local copy')+'</div><i class="'+(cached?'lit':'')+'"></i>'+button('photo',landscape+t('Xem ảnh','View photo'))+'</div>'+sol7Out(t('Lượt xem','Views')+'　'+s.mode+'　·　'+t('Lần lấy từ máy chủ gốc','Origin fetches')+'　'+(cached?1:0)),/Caching is implemented/,()=>s.mode++];
});
add('google-cloud-solution-hybrid-search-alloydb',/Dynamic Hybrid Search using AlloyDB/,({s,t})=>{
 const prices=[39,54,32],names=t(['Áo giữ nhiệt','Áo khoác dày','Áo hè mỏng'],['Thermal top','Heavy coat','Summer tee']);
 return [t('Tìm áo theo cả ý muốn và mức giá','Search by meaning as well as price'),t('Chọn từng phần trong câu tìm kiếm. Hệ thống hiểu “mặc khi trời lạnh” rồi lọc chính xác theo giá, dù tên áo không có từ “lạnh”.','Select parts of the search sentence. The system understands “for cold days” and applies a precise price filter, even if a listing never says “cold”.'),
 '<div class="sol7 sol7-rack"><div>'+sol7Tap('warm',t('Áo mặc khi trời lạnh','A top for cold days'),s.warm)+sol7Tap('cheap',t('Dưới $40','Under $40'),s.cheap)+'</div><div>'+names.map((x,i)=>'<span class="'+((s.cheap&&i===1)||(s.warm&&i===2)?'dim':'')+'"><svg viewBox="0 0 120 95" aria-hidden="true"><path d="M43 10q17 19 34 0l35 18-12 25-14-7v42H34V46l-14 7L8 28Z" fill="'+['#77c7ae','#f4a86d','#9bbef9'][i]+'"/><path d="'+['M42 10q17 26 36 0M34 79h52','M60 20v68M36 65h16m16 0h16','M35 48h50M35 60h50'][i]+'" stroke="white" stroke-width="3" fill="none"/></svg>'+x+'<b>$'+prices[i]+'</b></span>').join('')+'</div></div>'+sol7Out(s.warm&&s.cheap?t('Áo giữ nhiệt đáp ứng cả hai điều kiện.','The thermal top meets both conditions.'):t('Các áo còn sáng phù hợp với phần đã chọn.','Bright items match your selected criteria.')),/Search \+ SQL WHERE Filters/];
});
add('application-design-center-design-deploy',/Designing and Deploying GCP Infrastructure/,({s,t})=>{
 const m=s.mode;
 return [t('Sửa lỗi ngay trên bản thiết kế trước khi triển khai','Fix design issues before deployment'),t('Chạm vào chỗ đánh dấu trên bản vẽ để sửa kho lưu trữ đang mở công khai. Kiểm tra lại rồi mới đưa bản thiết kế vào thư viện.','Tap the marked storage area to fix public access. Run the assessment again before importing the design into the library.'),
 '<div class="sol7 sol7-draft"><svg viewBox="0 0 440 155" aria-hidden="true"><path d="M12 20H428V140H12ZM27 36H190V124H27ZM210 36H410V124H210ZM79 68h62v33H79Zm30 33v9m-23 0h46" stroke="#6c97af" stroke-width="3" stroke-dasharray="6 4" fill="none"/></svg>'+button('fix',t(['!　Kho công khai','↻　Kiểm tra lại','✓　Kho riêng'],['!　Public store','↻　Recheck','✓　Private store'])[m],m===2?'passed':'')+'</div>'+sol7Out(t(['Tạm dừng nhập bản vẽ vì quyền xem quá rộng.','Đã giới hạn quyền trên bản thử. Cần đánh giá lại.','Bản thử đã đạt kiểm tra này. Có thể trình duyệt bước nhập.'],['Import paused because access is too broad.','Access restricted in the local design. Run the assessment again.','This check passed. Request approval to import.'])[m]),m?/Local Remediation Loop/:/Analyze Findings/,()=>s.mode=(m+1)%3];
});
add('google-cloud-waf-cost-optimization',/Cost Optimization pillar/,({s,t})=>{
 const sum=42+(s.disk?0:9)+(s.idle?0:17);
 return [t('Tìm khoản vẫn trả tiền dù không còn dùng','Spot charges for resources no one uses'),t('Gạch các khoản không dùng trên hóa đơn mẫu để xem chi phí có thể tiết kiệm. Mọi thay đổi chỉ áp dụng cho phép tính này.','Cross out unused items on this sample invoice to estimate possible savings. Changes only affect this calculation.'),
 '<div class="sol7 sol7-bill"><small>'+t('HÓA ĐƠN THÁNG','MONTHLY BILL')+'</small><div>'+t('Ứng dụng đang chạy','Active app')+'<b>$42</b></div>'+['disk','idle'].map((k,i)=>sol7Tap(k,t(['Ổ đĩa bỏ trống','Máy không hoạt động'],['Unused disk','Idle machine'])[i]+'<b>$'+[9,17][i]+'</b>',s[k])).join('')+'<strong>'+t('Còn lại','Total')+'　$'+sum+'</strong></div>'+sol7Out(t('Tiết kiệm dự kiến mỗi tháng','Estimated monthly savings')+'　$'+(68-sum)),/Idle Resource Management/];
});
add('google-cloud-solution-n-tier-serverless-web-app',/Secure n-tier serverless web application/,({s,t})=>{
 const i=s.mode;
 return [t('Cửa hàng mở cho khách, kho dữ liệu vẫn riêng tư','Open the shop to visitors while keeping its records private'),t('Thử vào từng tầng từ ngoài Internet. Khách đi qua cửa chính, còn việc xử lý và lưu đơn diễn ra ở các tầng riêng bên trong.','Try entering a floor from the internet. Visitors use the main entrance while order processing and storage stay inside.'),
 '<div class="sol7 sol7-house"><div></div>'+t(['Cửa hàng · Qua cổng chính','Xử lý đơn · Nội bộ','Kho dữ liệu · Nội bộ'],['Shop · Main entrance','Order desk · Private','Database · Private']).map((v,j)=>sol7Tap(j,'<i></i>'+v+'<b>'+(j===i?j?'×':'✓':'')+'</b>',i===j)).join('')+'</div>'+sol7Out(t(['Được vào trang cửa hàng qua cổng công khai.','Chặn truy cập thẳng. Chỉ tầng cửa hàng chuyển yêu cầu tới đây.','Chặn truy cập thẳng. Tầng xử lý mới được đọc đơn.'],['The public entrance opens the shop.','No direct access. The shop forwards authorized requests here.','No direct access. The order service reads these records.'])[i]),[/Public-facing UI/,/Private application services/,/Private Cloud SQL/][i],k=>s.mode=+k];
});
add('google-cloud-solution-rag-enterprise-search-gke-sqldb',/RAG for enterprise search using GKE and AlloyDB/,({s,t})=>{
 const m=s.mode;
 return [t('Trả lời bằng đúng đoạn trong tài liệu công ty','Answer from the relevant passage in company documents'),t('Bấm câu hỏi để tìm đoạn liên quan. Hệ thống tra các phần tài liệu đã lập chỉ mục, rồi đưa đoạn phù hợp cho trợ lý viết câu trả lời.','Tap a question to find its source. The system searches indexed passages and passes matching text to the assistant for an answer.'),
 '<div class="sol7 sol7-page"><div><b>'+t('Quy định đổi hàng','Exchange policy')+'</b>'+t(['Đổi trong vòng 14 ngày.','Mang theo hóa đơn mua hàng.'],['Exchanges within 14 days.','Bring your receipt.']).map((v,i)=>'<span class="'+(m===i+1?'match':'')+'">'+v+'</span>').join('')+'</div><div>'+button('days',t('Được đổi trong bao lâu?','How long do I have?'))+button('doc',t('Phải mang gì theo?','What should I bring?'))+'<b>'+t(['','Bạn có 14 ngày để đổi hàng.','Bạn cần mang hóa đơn.'],['','You have 14 days to exchange it.','You need your receipt.'])[m]+'</b></div></div>',/Retrieve matching data/,k=>s.mode=k==='days'?1:2];
});
add('google-cloud-solution-event-driven-decoupling',/Event-driven decoupling with Pub\/Sub/,({s,t})=>{
 const q=s.mode-(s.sent||0);
 return [t('Vẫn nhận đơn khi máy in đang nghỉ','Keep taking orders while the printer is offline'),t('Bấm quầy để nhận đơn rồi bật máy in. Hàng chờ giữ thông báo để quầy không phải đợi máy in hoạt động trở lại.','Tap the counter to take an order, then switch on the printer. A queue holds messages so the counter can continue taking orders.'),
 '<div class="sol7 sol7-queue">'+button('order','<b>＋ '+t('Đơn','Order')+'</b>№ '+(s.mode+1))+'<div>'+Array.from({length:Math.min(q,5)},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'<span>'+q+t(' đang chờ',' queued')+'</span></div>'+sol7Tap('print','<b>▤　'+(s.sent||0)+'</b>'+(s.on?t('Tắt máy in','Stop printing'):t('Bật máy in','Start printer')),s.on)+'</div>'+sol7Out(s.mode+t(' đơn đã nhận · ',' orders accepted · ')+(s.sent||0)+t(' phiếu đã in',' tickets printed')),/asynchronous messaging on Pub\/Sub/,k=>{if(k==='order')s.mode++;else s.on=!s.on;if(s.on)s.sent=s.mode}];
});
add('google-cloud-solution-telco-dtwin-readiness',/Telco Network Digital Twin Data Readiness/,({s,t})=>{
 const m=s.mode;
 return [t('Dữ liệu đã đủ để dựng bản sao mạng viễn thông chưa?','Is the data ready for a virtual copy of the network?'),t('Chạm vào bản đồ để đổi tình trạng dữ liệu. Trợ lý xác định cần thu thập mới, kiểm tra dữ liệu thô hay kiểm chứng bản đồ đã có.','Tap the map to change the available data. The assistant decides whether to collect new records, check raw feeds or validate an existing map.'),
 '<div class="sol7 sol7-towers">'+button('map','<svg viewBox="0 0 450 158" aria-hidden="true"><path d="M0 139q100-37 220 0t230-9v28H0Z" fill="#335768"/>'+(m===2?'<path d="M68 72L221 28L371 66" stroke="#82ebd7" stroke-width="4" fill="none"/>':'')+[[68,72],[221,28],[371,66]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M-18 '+(145-y)+'L0 0l18 '+(145-y)+'M-9 47H9M0 0V-10" stroke="#a5c2da" stroke-width="4" fill="none"/><circle r="7" fill="'+(m?'#8ef5c8':'#da9d71')+'"/>'+(m?'<circle r="15" stroke="#8ef5c8" stroke-width="2" fill="none"/>':'')+'</g>').join('')+'</svg>'+t(['Chưa có dữ liệu','Có tín hiệu thô','Có bảng trạm và liên kết'],['No data yet','Raw feeds available','Stations and links mapped'])[m]+'　↻')+'</div>'+sol7Out(t(['Lập danh sách thông tin cần lấy từ nhà cung cấp.','Chấm mức sẵn sàng và tìm những trường còn thiếu.','Kiểm chứng trạm và đường nối tại chỗ, không nhập lại từ đầu.'],['List the data needed from vendors.','Score readiness and find missing fields.','Check the existing station and link records without importing them again.'])[m]),[/Posture A — Greenfield/,/Posture B — Brownfield Raw/,/Posture C — Brownfield Curated/][m],()=>s.mode=(m+1)%3];
});
add('google-cloud-solution-multi-agent-security',/Agent Gateway multi-agent security/,({s,t})=>{
 const a=!s.deny,b=a&&!s.stop;
 return [t('Hai cổng kiểm tra bảo vệ nhóm trợ lý AI','Two checkpoints protect an AI team'),t('Đóng từng cổng để thử. Cổng vào kiểm tra yêu cầu của bạn. Cổng ra quyết định trợ lý có được dùng công cụ nội bộ hay không.','Close either gate to try it. The entrance checks your request. The exit checks whether an assistant may use a private tool.'),
 '<div class="sol7 sol7-gates"><b>'+t('Bạn','You')+'</b>'+sol7Tap('deny','<i></i>'+t('Cổng vào','In'),a)+'<div class="'+(a?'open':'')+'"><span>✦　✦</span>'+t('Nhóm AI','AI team')+'</div>'+sol7Tap('stop','<i></i>'+t('Cổng ra','Out'),!s.stop)+'<b class="'+(b?'open':'')+'">'+t('Công cụ','Tools')+'</b></div>'+sol7Out(!a?t('Yêu cầu dừng trước khi tới trợ lý.','The request stops before reaching the team.'):!b?t('Trợ lý nhận yêu cầu nhưng không được gọi công cụ.','The team receives the request but cannot call the tool.'):t('Yêu cầu và quyền dùng công cụ đều đã được duyệt.','Both the request and the tool permission are approved.')),a?/Egress .*AGENT_TO_ANYWHERE/:/Ingress .*CLIENT_TO_AGENT/];
});

}
{
// Interactive Google AI examples. Sample records and controls work entirely in the current page.
const ig7N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ig7Pick=(k,inside,active,cls='')=>'<button data-act="'+k+'" type="button" class="'+cls+'" aria-pressed="'+!!active+'">'+inside+'</button>';
const ig7Svg=(body,h=180)=>'<svg viewBox="0 0 460 '+h+'" aria-hidden="true">'+body+'</svg>';
const ig7Path=(d,color,w=3,cls='')=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" class="'+cls+'" fill="none"/>';
const ig7Circle=(x,y,r,fill,cls='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" class="'+cls+'"/>';
add('agent-platform-access-audit',/Resolve the exact SPIFFE principal/,({s,t})=>{
 const m=s.mode,places=t(['Thư mục ảnh','Lịch chung','Bảng lương'],['Photos','Team calendar','Payroll']);
 return [t('Xem trợ lý AI đã mở gì và bị từ chối ở đâu','Review what an AI assistant opened and where it was denied'),t('Chạm một dòng trong nhật ký của cùng một trợ lý. Phân biệt tệp thực sự đã mở với yêu cầu bị chặn.','Tap a line in one assistant’s audit trail. Distinguish successful access from blocked requests.'),
 '<div class="ig7 ig7-ledger"><b>'+t('Trợ lý sự kiện','Event assistant')+'　·　A17</b>'+places.map((x,i)=>ig7Pick(i,'<time>10:'+['05','09','18'][i]+'</time>'+x+'<b>'+(i===2?'×':'✓')+'</b>',i===m)).join('')+'<output>'+t(['Đã xem danh sách ảnh.','Đã đọc lịch của nhóm.','Quy tắc truy cập đã chặn yêu cầu. Chưa đọc bảng lương.'],['Listed the photos.','Read the team calendar.','Policy denied the request. No payroll data was read.'])[m]+'</output></div>',/Inspect individual data access operations/,k=>s.mode=+k];
});
add('google-agents-cli-onboarding',/Agent Development Lifecycle/,({s,t})=>{
 const m=s.mode,names=t(['Mục tiêu','Mẫu thử','Khởi tạo','Xây dựng','Đánh giá','Đưa lên máy chủ','Công bố','Theo dõi'],['Goal','Samples','Setup','Build','Evaluate','Deploy','Publish','Monitor']);
 const locations=[[7,78],[18,43],[30,66],[41,31],[54,55],[66,20],[79,43],[92,15]];
 return [t('Tìm bước tiếp theo khi xây một trợ lý AI','Find the next step in building an AI assistant'),t('Chạm một mốc trên đường đi, từ lúc xác định công việc đến khi theo dõi trợ lý đã ra mắt.','Tap a waypoint on the route from choosing a task to monitoring the released assistant.'),
 '<div class="ig7 ig7-route"><section>'+ig7Svg(ig7Path('M'+locations.map(([x,y])=>[x*4.6,y*2].join(' ')).join('L'),'#80c8d8',3,'ig7-flow'),200)+locations.map(([x,y],i)=>'<button type="button" style="left:'+x+'%;top:'+y+'%" aria-label="'+names[i]+'" aria-pressed="'+(i===m)+'" data-act="'+i+'">'+(i+1)+'</button>').join('')+'</section><output>'+names[m]+' · '+t(['Viết rõ trợ lý cần làm gì.','Xem một trợ lý đã làm việc tương tự.','Tạo bộ tệp ban đầu của dự án.','Dạy trợ lý dùng các công cụ cần thiết.','Chấm thử câu trả lời trên nhiều tình huống.','Cho trợ lý chạy trên máy chủ.','Đăng ký để mọi người tìm thấy trợ lý.','Xem tốc độ và lỗi sau khi ra mắt.'],['Describe what the assistant must do.','Study a similar assistant.','Create the project’s starting files.','Teach it to use the tools it needs.','Grade its replies on varied examples.','Run the assistant on a server.','Register it so people can find it.','Check response times and errors after launch.'])[m]+'</output></div>',[/0 — Understand/,/1 — Study/,/2 — Scaffold/,/3 — Build/,/4 — Evaluate/,/5 — Deploy/,/6 — Publish/,/7 — Observe/][m],k=>s.mode=+k];
});
add('developing-genkit-go',/DefineResumableTool/,({s,t})=>{
 const m=s.mode;
 return [t('Cho AI dừng lại xin phép trước khi tiếp tục công việc','Pause an AI action for human approval'),t('Trợ lý đã soạn thiệp mời. Chạm vào dấu duyệt hoặc trả lại bản nháp để xem ứng dụng Go tiếp tục từ đúng chỗ đã dừng. Thiệp chỉ có trong hình.','The assistant has drafted an invitation. Stamp it or return the draft to see this Go app resume where it paused. This is a local illustration.'),
 '<div class="ig7 ig7-invite"><article><small>'+t('THIỆP MỜI','INVITATION')+'</small><b>'+t('Triển lãm cuối tuần','Weekend exhibition')+'</b>10:00　·　'+t('Phòng tranh số 2','Gallery 2')+'<div>'+(m?button('reset','↻ '+t('Duyệt lại','Review again')):button('yes','✓ '+t('Duyệt','Approve'))+button('no','↶ '+t('Sửa lại','Revise')))+'</div>'+(m?'<i class="ig7-stamp'+m+'">'+(m===1?t('ĐÃ DUYỆT','APPROVED'):t('BẢN NHÁP','DRAFT'))+'</i>':'')+'</article><output>'+t(['Đang chờ bạn quyết định.','Tiếp tục công việc với thiệp đã duyệt.','Giữ thiệp ở bản nháp để sửa.'],['Waiting for your decision.','Resume with the approved invitation.','Keep the invitation as a draft for editing.'])[m]+'</output></div>',/DefineResumableTool/,k=>s.mode=k==='yes'?1:k==='no'?2:0];
});
add('gemini-interactions-api',/Multi-Turn Stateful/,({s,t})=>{
 const linked=!s.broken;
 return [t('Giữ mạch trò chuyện giữa hai câu hỏi cho Gemini','Keep context across Gemini conversation turns'),t('Chạm mắt xích giữa hai tin nhắn để tách hoặc nối lượt trò chuyện. Câu sau cần dữ kiện từ câu trước mới trả lời được.','Tap the link between turns to disconnect or reconnect them. The follow-up needs information from the first turn.'),
 '<div class="ig7 ig7-turns"><p>'+t('Mình có 3 quả cam.','I have 3 oranges.')+'</p>'+button('broken',(linked?'⛓　':'×　')+(linked?t('Đã nối hai lượt','Turns linked'):t('Cuộc trò chuyện mới','New conversation')))+'<p>'+t('Thêm 2 quả nữa thì sao?','What if I add 2 more?')+'</p><output>'+(linked?ig7N(5,i=>'<i style="--i:'+i+'"></i>')+t('Bạn có 5 quả cam.','You have 5 oranges.'):t('Lúc đầu bạn có bao nhiêu quả?','How many did you have at first?'))+'</output></div>',/Turn 2: server resolves prior state/];
});
add('developing-genkit-js',/Middleware wraps generation/,({s,t})=>{
 const m=s.mode,safe=m===2;
 return [t('Giúp ứng dụng tiếp tục trả lời khi AI chính gặp lỗi','Keep a web app responding when its main AI fails'),t('Chạm bộ chuyển hướng. Ứng dụng thử lại một lần rồi chuyển sang AI dự phòng nếu AI chính vẫn chưa trả lời.','Tap the switch. This app retries once, then routes to a fallback if the primary model still does not respond.'),
 '<div class="ig7 ig7-relay">'+button('route',ig7Svg(ig7Path('M25 88H166Q212 88 248 38H419M166 88Q212 88 248 139H419','#526883',4)+ig7Path('M25 88H166Q212 88 248 '+(safe?'139':'38')+'H419',safe?'#9ce8ca':'#ffaa88',5,'ig7-flow')+ig7Circle(166,88,15,'#c1ddf9')+ig7Circle(419,38,16,'#f09f83')+ig7Circle(419,139,16,'#89dfc1'))+'<b>'+t('Chính','Main')+'</b><b>'+t('Dự phòng','Fallback')+'</b>')+'<output>'+t(['AI chính chưa trả lời. Chạm để thử lại.','Thử lại vẫn lỗi. Chuyển sang AI dự phòng.','AI dự phòng đã trả lời cho người dùng.'],['Main AI timed out. Tap to retry.','Retry failed. Switch to the fallback.','The fallback answered the user.'])[m]+'</output></div>',/Middleware wraps generation/,()=>s.mode=(m+1)%3];
});
add('mldiagnostics-mlrun-discovery',/Resolve and Normalize the Region/,({s,t})=>{
 const m=s.mode,regions=['us-central1','europe-west1','asia-east1'],points=[[22,42],[50,30],[80,52]];
 const map=ig7Svg('<g fill="#2d6073" stroke="#568497" stroke-width="1.5"><path d="M16 37L87 19 133 31 156 64 120 79 109 104 76 94 61 68 28 64Z M103 100L145 102 174 126 132 211 119 162Z M206 47L234 33 263 49 289 25 349 31 438 57 387 91 365 141 330 111 314 150 287 96 261 83 268 119 240 171 215 145 206 116 180 110 188 78 214 76Z M373 157L410 148 432 180 400 197 365 177Z"/></g>',220);
 return [t('Tìm đúng lần huấn luyện AI theo khu vực','Find an AI training run in the right region'),t('Chạm một ghim để xem các bản ghi của khu vực đó. Khi bạn chỉ biết tên vùng máy, công cụ bỏ phần đuôi để tìm đúng khu vực.','Tap a pin to inspect training sessions there. If you only have a machine zone, the tool removes its suffix to find the region.'),
 '<div class="ig7 ig7-atlas"><section>'+map+points.map(([x,y],i)=>'<button data-act="'+i+'" type="button" aria-pressed="'+(i===m)+'" aria-label="'+regions[i]+'" style="left:'+x+'%;top:'+y+'%">'+[2,4,1][i]+'</button>').join('')+'</section><output>'+regions[m]+'-a　→　'+regions[m]+'<br>'+[2,4,1][m]+t(' lần huấn luyện',m===2?' training run':' training runs')+'</output></div>',/Resolve and Normalize the Region/,k=>s.mode=+k];
});
add('pathways-workload',/Forever Suspended JobSet/,({s,t})=>{
 const ok=s.short,sz=ok?18:55;
 return [t('Tìm lý do một nhóm máy AI chưa khởi động được','Find why a group of AI workers never started'),t('Tên máy con gồm tên nhóm và phần nối tự động. Chạm nhãn để rút ngắn tên nhóm trong ví dụ giới hạn 63 ký tự này.','A worker name combines the group name and an automatic suffix. Tap the label to shorten the group name in this 63-character example.'),
 '<div class="ig7 ig7-ruler">'+button('short','<div><span style="width:'+sz/72*100+'%">'+sz+'</span><i>14</i></div><b>63</b><strong>'+(sz+14)+'/63</strong>')+'<output>'+(ok?t('Tên vừa giới hạn · Có thể kiểm tra bước khởi động tiếp theo.','Name fits · Continue checking startup.'):t('Tên quá dài 6 ký tự · Bản ghi báo lỗi tạo tên máy con.','Name is 6 characters too long · Worker naming failed.'))+'</output></div>',/JobSet name is too long/];
});
add('gemini-agents-api',/Programmatic Agent Management/,({s,t})=>{
 const m=s.mode;
 return [t('Trang bị tài liệu cho một trợ lý Gemini mới','Equip a new Gemini assistant with reference files'),t('Chạm tập tài liệu để gắn vào trợ lý, tạo trợ lý rồi xem tiến độ. Chỉ khi tạo xong bạn mới có thể bắt đầu trò chuyện.','Tap the folder to attach files, create the assistant and check progress. Start chatting once creation is complete.'),
 '<div class="ig7 ig7-agent">'+button('folder','<span>✦</span><i>'+t('Tài liệu','Files')+'</i><b>'+t(['Gắn tài liệu','Tạo trợ lý','Kiểm tra tiến độ','↻ Tạo lại'],['Attach files','Create assistant','Check progress','↻ Restart'])[m]+'</b>','ig7-join'+m)+'<output>'+t(['Trợ lý chưa có dữ liệu tham khảo.','Đã gắn bộ tài liệu hướng dẫn.','Đang tạo trợ lý trên máy chủ.','Trợ lý đã sẵn sàng trả lời từ tài liệu.'],['No reference files attached yet.','Handbook attached.','Creating the server-managed assistant.','The assistant is ready to use the handbook.'])[m]+'</output></div>',[/mount remote files/,/Create Agent .Long-Running/,/Polling the LRO Status/,/Interacting with Custom Agents/][m],()=>s.mode=(m+1)%4];
});
add('developing-genkit-python',/Structured output, streaming/,({s,t})=>{
 const bits=t(['2','cà phê sữa','ít đá'],['2','iced coffees','less ice']),labels=t(['Số lượng','Món','Ghi chú'],['Quantity','Item','Note']),set=s.filled??=new Set();
 return [t('Biến lời đặt món thành phiếu có đủ từng mục','Turn a spoken order into a structured ticket'),t('Chạm vào từng phần của lời nhắn để xem ứng dụng Python đưa đúng thông tin vào từng ô. Phiếu còn thiếu mục sẽ được đánh dấu.','Tap each phrase to see where this Python app puts it on the order. Missing fields stay marked.'),
 '<div class="ig7 ig7-cafe"><section>'+bits.map((x,i)=>ig7Pick(i,x,set.has(i))).join('')+'</section><article>'+labels.map((x,i)=>'<div>'+x+'<strong>'+(set.has(i)?bits[i]:'?')+'</strong></div>').join('')+'<b>'+set.size+'/3　'+(set.size===3?t('Đủ thông tin','Complete'):t('Cần bổ sung','Incomplete'))+'</b></article></div>',/Structured output, streaming/,k=>{k=+k;set.has(k)?set.delete(k):set.add(k)}];
});

}
{
// Read-only local examples. No cloud credentials, customer data, or live policy changes.
const gv7=(id,anchor,draw)=>add(id,anchor,({s,t})=>{
 const [title,desc,body,act]=draw(s,t);
 return [title,desc,'<div class="gv7">'+body+'</div>',anchor,act];
});
const gv7Pick=(id,cls,name,html,active)=>'<button type="button" data-act="'+id+'" class="gv7-'+cls+'" aria-label="'+name+'"'+(active===undefined?'':' aria-pressed="'+active+'"')+'>'+html+'</button>';
gv7('assuredworkloads-environment-assessor',/Residency & Boundary Alignment/,(s,t)=>{
 const entries=[t('Kho ảnh','Photos'),t('Báo cáo','Reports'),t('Bản sao lưu','Backup')];
 return [t('Kiểm tra dữ liệu hiện đang nằm ở đâu','Check where existing data is stored'),
 t('Mở từng kho để kiểm tra vị trí so với vùng cho phép. Báo cáo mẫu phát hiện một bản sao nằm ngoài vùng.','Open a store to compare its location with the allowed area. The sample report detects a backup outside the boundary.'),
 '<div class="gv7-area"><small>'+t('Vùng cho phép','Allowed area')+' · 2/3</small><div>'+entries.map((x,i)=>gv7Pick(i,'vault',x,'<i></i>'+x,s.mode===i)).join('')+'</div><output>'+entries[s.mode]+' · '+(s.mode===2?t('Ngoài vùng · Cần xem lại','Outside · Review needed'):t('Đúng vùng','Inside boundary'))+'</output></div>',k=>s.mode=+k];
});
gv7('assuredworkloads-violation-remediation',/Impact.*Walk related violations/,(s,t)=>[
 t('Xem ai bị ảnh hưởng trước khi sửa một vi phạm','Trace the impact of fixing a violation'),
 t('Chạm vào cảnh báo ở thư mục chung để mở các dự án liên quan. Người phụ trách cần duyệt đề xuất trước khi có thay đổi.','Tap the shared folder warning to reveal the projects involved. Changes wait for the owner’s approval.'),
 '<div class="gv7-impact">'+button('trace','<i>!</i>'+t('Quy tắc thư mục chung','Shared folder policy'),'gv7-alert')+'<div class="'+(s.trace?'gv7-visible':'')+'"><span>'+t('Cửa hàng','Shop')+'</span><span>'+t('Kho hàng','Inventory')+'</span></div><output>'+(s.trace?t('2 dự án liên quan · Chờ duyệt','2 affected projects · Pending approval'):t('Xem phạm vi ảnh hưởng','Check impact'))+'</output></div>']);
gv7('iam-helper-for-code-aware-access',/Scan code and save output/,(s,t)=>[
 t('Đọc chương trình để tìm đúng quyền cần dùng','Read a program to find the permissions it needs'),
 t('Bấm vào dòng xử lý ảnh để xem đề xuất từ lần quét mẫu. Chương trình chỉ đọc ảnh nên không cần thêm quyền xóa.','Tap the image operation for the sample scan result. A program that only reads photos needs no extra permission to delete them.'),
 '<div class="gv7-scan"><article><small>photos.py</small>'+button('scan','<i>07</i> '+t('Đọc ảnh từ kho','Read stored photo'),'gv7-line')+'<span></span></article><output class="'+(s.scan?'gv7-read':'')+'">'+(s.scan?t('✓ Đề xuất quyền đọc ảnh','✓ Recommend read access'):t('Chọn thao tác để quét','Select operation to scan'))+'</output></div>']);
gv7('cloud-operator-setup',/Check or create the agent/,(s,t)=>[
 t('Tìm trợ lý đã có trong tổ chức','Look for an existing assistant in your organization'),
 t('Chạm vào biểu tượng trợ lý để gửi lời hỏi thử. Nếu trợ lý trả lời thì không cần tạo thêm.','Tap the assistant to send a test greeting. A reply means there’s no need to create another one.'),
 '<div class="gv7-wake">'+gv7Pick('ping','bot',t('Kiểm tra trợ lý','Check assistant'),'<i></i><span></span>',!!s.ping)+'<output>'+(s.ping?t('Chào bạn! Mình có thể tra cứu tài nguyên.','Hi! I can look up your resources.'):t('Đã có trợ lý chưa?','Is an assistant available?'))+'</output></div>']);
gv7('cloud-operator-share-context',/Show the list/,(s,t)=>{
 const notes=[t('Dự án thử','Test project'),t('Sự cố hôm qua','Yesterday’s outage'),t('Cách khôi phục','Recovery steps')];
 return [t('Chọn đúng ghi chú muốn chia sẻ với trợ lý','Pick the notes to share with your assistant'),
 t('Chạm từng mảnh giấy để đưa vào hoặc gỡ khỏi thư nháp. Trợ lý chỉ nhận được những ghi chú bạn đã chọn khi bạn xác nhận gửi.','Tap a note to include or remove it from the draft. The assistant would only receive your selections after confirmation.'),
 '<div class="gv7-notes"><div>'+notes.map((x,i)=>gv7Pick(i,'note',x,'<small>'+[t('Hồ sơ','Profile'),t('Nhật ký','Log'),t('Sổ tay','Handbook')][i]+'</small><b>'+x+'</b><i>'+(s[i]?'✓':'+')+'</i>',!!s[i])).join('')+'</div><output>✉  '+t('Thư nháp','Draft')+'  ·  '+notes.filter((x,i)=>s[i]).length+' / 3</output></div>'];
});
gv7('cloud-operator-admin-setup',/## Step 6: Agent actions/,(s,t)=>[
 t('Chọn trợ lý trong tổ chức được phép làm gì','Set what assistants across an organization can do'),
 t('Gạt công tắc trên bảng quản trị mẫu. Khi được phép sửa, trợ lý vẫn phải xin bạn duyệt từng thay đổi.','Use the switch in this sample admin panel. Even with editing enabled, the assistant needs approval for each change.'),
 '<div class="gv7-admin"><header>'+t('Cả tổ chức','Whole organization')+gv7Pick('change','switch',t('Cho phép sửa sau khi duyệt','Allow edits with approval'),'<i></i>',!!s.change)+'</header><div>'+[t('Kế toán','Finance'),t('Thiết kế','Design'),t('Bán hàng','Sales')].map(x=>'<span><b>'+(s.change?'✎':'◉')+'</b>'+x+'</span>').join('')+'</div><output>'+(s.change?t('Có thể sửa sau khi duyệt','Edit after approval'):t('Chỉ xem','Read only'))+'</output></div>']);
gv7('cloud-operator',/## Conversation context/,(s,t)=>[
 t('Chuyển đúng thông tin cho trợ lý Google Cloud','Pass relevant context to the Google Cloud assistant'),
 t('Chạm vào câu hỏi cuối. Trợ lý cần biết bạn đang nói về dự án nào để tra chi phí, còn chuyện ăn trưa có thể bỏ qua.','Tap the last question. The assistant needs the project name to check costs, while lunch plans can stay out of the request.'),
 '<div class="gv7-chat"><span>'+t('Mình đang xem dự án Vườn.','I’m looking at the Garden project.')+'</span><span class="'+(s.ask?'gv7-dim':'')+'">'+t('Trưa nay ăn gì nhỉ?','What should we have for lunch?')+'</span>'+button('ask',t('Tháng này tốn bao nhiêu?','How much did it cost this month?')+' ↗','gv7-ask')+'<output>'+(s.ask?t('Tra chi phí tháng này của dự án Vườn.','Check this month’s costs for the Garden project.'):t('Chọn câu hỏi để xem nội dung chuyển đi','Choose a question to preview the request'))+'</output></div>']);

}
{
// Local fictional evidence only. No policies, tickets or external tools are changed.
const df7Report=x=>'<output class="df7-note" aria-live="polite">'+x+'</output>';
const df7Btn=(k,text,on)=>'<button type="button" data-act="'+k+'" aria-pressed="'+!!on+'">'+text+'</button>';
add('secops-cases',/Google SecOps Case Management Skill/,({s,t})=>{
 const m=s.mode;
 return [t('Gom thông báo liên quan vào đúng hồ sơ','Keep related reports in one case'),t('Mở hồ sơ đang theo dõi để kiểm tra trước. Bấm vào ghi chú mới để nối thêm diễn biến mà vẫn giữ nguyên lịch sử.','Open the active case to check it first. Tap the new note to append an update while retaining the history.'),
 '<div class="df7 df7-folder">'+button('folder','№ 27　'+t('Đang theo dõi','Open'))+(m?'<div><b>09:20　'+t('Đã tiếp nhận','Received')+'</b><p>09:32　'+t('Đội trực đang đối chiếu.','Review in progress.')+'</p>'+(m===1?button('note','＋　'+t('Thêm ghi chú liên quan','Append related note')):'<strong>09:45　'+t('Đã nhận thêm thông báo cùng vụ việc.','Related report received.')+'</strong>')+'</div>':'<span>'+t('1 hồ sơ · 1 thông báo mới','1 case · 1 new report')+'</span>')+'</div>'+df7Report(m===2?t('Vẫn là 1 hồ sơ. Các ghi chú cũ được giữ nguyên.','Still one case. Previous entries are preserved.'):t('Kiểm tra hồ sơ hiện có để tránh tạo trùng.','Check existing cases to avoid duplicates.')),m?/Preserve Case History/:/Correlate Before Creating/,k=>s.mode=k==='note'?2:m?0:1];
});
add('cloud-armor-crs-rule-upgrader',/Cloud Armor OWASP Rule Upgrader/,({s,t})=>{
 const p=!s.inline;
 return [t('Xem trước tác động của bộ quy tắc mới','Preview the impact of a new ruleset'),t('Đổi cách nâng cấp ngay trên bảng phiên bản. Khi xem trước, bộ cũ vẫn quyết định. Khi thay tại chỗ, bộ mới tiếp quản. Đây là hình minh họa.','Switch upgrade modes on the version panel. Preview leaves the old version in charge. In-place replacement hands off to the new version. This is an illustration.'),
 '<div class="df7 df7-shield">'+button('inline','<svg viewBox="0 0 300 151" aria-hidden="true">'+['3.3','4.22'].map((v,i)=>'<g transform="translate('+(i?166:26)+' 8)"><path d="M54 0L108 19V63Q108 106 54 132Q0 106 0 63V19Z" fill="'+((!i===p)?'#226e63':'#304960')+'" stroke="'+((!i===p)?'#8ce9c8':'#6787a4')+'" stroke-width="3"/><text x="54" y="75" fill="white" font-size="27" text-anchor="middle">'+v+'</text></g>').join('')+'</svg>↻　'+(p?t('Xem trước','Preview'):t('Thay tại chỗ','In-place')) )+'</div>'+df7Report(p?t('3.3 vẫn bảo vệ. 4.22 chỉ ghi nhận điều có thể thay đổi.','3.3 stays active. 4.22 only records possible differences.'):t('4.22 thay 3.3 ngay trong phương án này.','In this scenario, 4.22 immediately replaces 3.3.')),p?/Preview Mode \(Recommended\)/:/In-Place Upgrade/];
});
add('secops-hunt',/Google SecOps Threat Hunting Skill/,({s,t})=>{
 const values=[14,16,15,13,17,36,15],v=values[s.mode],odd=v>17;
 return [t('Ngày nào có hoạt động khác thường?','Which day looks unusual?'),t('Chọn một điểm trên đường ghi nhận hằng ngày. Dải xanh thể hiện khoảng thường thấy trong ví dụ. Số liệu khác thường cần được kiểm tra thêm.','Tap a point on the daily activity line. The green band marks the sample’s usual range. An outlier deserves a closer look.'),
 '<div class="df7 df7-plot"><svg viewBox="0 0 490 180" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="100" width="490" height="25" fill="#75e2b933"/><polyline points="'+values.map((v,i)=>(i*70+35)+','+(173-v*4.03)).join(' ')+'" fill="none" stroke="#90b6dc" stroke-width="2"/></svg>'+values.map((v,i)=>'<button data-act="'+i+'" type="button" aria-pressed="'+(s.mode===i)+'" style="left:'+(100*(i+.5)/7)+'%;top:'+(173-v*4.03)+'px">'+v+'</button>').join('')+'</div>'+df7Report(t('Ngày ','Day ')+(s.mode+1)+' · '+v+(odd?t(' lượt. Cao hơn mức thường thấy, chưa thể kết luận nguyên nhân.',' events. Above normal, with cause still unknown.'):t(' lượt. Trong khoảng thường thấy.',' events. Within the usual range.'))),/deviations from established baseline/,k=>s.mode=+k];
});
add('detection-engineering-coverage-evaluation',/SecOps Detection Coverage Skill/,({s,t})=>{
 const names=t(['Hộp thư','Tài liệu','Thiết bị'],['Mail','Documents','Devices']),n=[1,0,2];
 return [t('Tìm khoảng trống trong hệ thống cảnh báo','Find gaps in alert coverage'),t('Thử từng tình huống giả lập trên tấm lưới. Trợ lý kiểm tra cả nhóm rồi chỉ đề nghị thêm quy tắc cho tình huống chưa có quy tắc nào nhận ra.','Test each simulated case on the grid. After checking the full set, the assistant suggests rules only where no match was found.'),
 '<div class="df7 df7-net">'+names.map((v,i)=>df7Btn(i,'<span class="'+(s[i]?n[i]?'pass':'gap':'')+'">'+(s[i]?n[i]?'✓':'○':'?')+'</span>'+v,s[i])).join('')+'</div>'+df7Report(s[0]&&s[1]&&s[2]?t('Tài liệu chưa có quy tắc phù hợp. Cần duyệt bản đề xuất trước khi thêm.','Documents have no matching rule. Review the proposal before adding it.'):t('Tình huống đã thử','Cases tested')+'　'+names.filter((_,i)=>s[i]).length+'/3'),/confirmed to have zero matching/];
});
add('secops-siem-data-architecture',/Google SecOps SIEM Data Architecture/,({s,t})=>{
 const n=s.mode;
 return [t('Một nhật ký, hai cách lưu để tra cứu và đối chiếu','One log, two copies for search and verification'),t('Chạm cuốn sổ để gửi một ghi nhận mẫu. Một nhánh giúp tìm nhanh, nhánh kia giữ nguyên bản gốc để đối chiếu về sau.','Tap the journal to record a sample entry. One copy supports quick searches while the other preserves the original for future review.'),
 '<div class="df7 df7-fork">'+button('record','<i></i>'+t('Ghi thêm','Record')+' ＋')+'<svg viewBox="0 0 420 65" aria-hidden="true"><path d="M210 0v17Q210 30 110 30T110 65M210 17Q210 30 310 30T310 65" fill="none" stroke="#94e0e9" stroke-width="3"/></svg><div><span>⌕　'+t('Tra nhanh','Search')+'<b>'+n+'</b></span><span>▤　'+t('Bản gốc','Original')+'<b>'+n+'</b></span></div></div>',/Pattern 2: Dual Replication/,()=>s.mode++];
});
add('secops-triage',/Google SecOps Security Alert Triage Specialist/,({s,t})=>{
 const m=s.urgent?2:s.planned?0:1;
 return [t('Thông tin mới thay đổi mức ưu tiên như thế nào?','How does new evidence change the priority?'),t('Gắn các bằng chứng vào phiếu cảnh báo. Khi hai dấu hiệu mâu thuẫn, nguy cơ đã xác minh vẫn được ưu tiên xử lý.','Attach evidence to an alert. When signals conflict, a confirmed risk still takes precedence.'),
 '<div class="df7 df7-triage"><div>'+t(['Thấp','Vừa','Khẩn'],['Low','Medium','Urgent']).map((v,i)=>'<b class="'+(i===m?'selected':'')+'">'+v+'</b>').join('')+'</div>'+df7Btn('planned',t('Lịch bảo trì đã xác minh','Verified maintenance window'),s.planned)+df7Btn('urgent',t('Đã xác nhận sự cố nghiêm trọng','Serious incident confirmed'),s.urgent)+'</div>'+df7Report(t(['Có lý do hợp lệ để hạ mức ưu tiên.','Thu thập thêm thông tin trước khi quyết định.','Chuyển ngay cho đội ứng phó sự cố.'],['A verified explanation supports lower priority.','Gather more context before deciding.','Escalate to the incident response team.'])[m]),m===2?/Precedence Rule/:/Severity Adjustment Matrix/];
});
add('secops-investigate',/Google SecOps Incident & Entity Investigation Skill/,({s,t})=>{
 const a=s.full;
 return [t('Xếp những gì xảy ra quanh một cảnh báo theo thời gian','Reconstruct what happened around an alert'),t('Bấm mốc cảnh báo để nhìn ngược hai giờ và xem tiếp bốn giờ. Ghép hoạt động của thiết bị và người dùng giúp lập báo cáo có căn cứ.','Tap the alert to look two hours back and four ahead. Combining device and user activity helps build an evidence-based report.'),
 '<div class="df7 df7-seq">'+(a?'<span>08:00　'+t('Máy bật','Device on')+'</span><span>09:30　'+t('Bắt đầu phiên','Session began')+'</span>':'')+button('full','10:00　'+t('Cảnh báo','Alert')+'　'+(a?'−':'＋'))+(a?'<span>11:10　'+t('Đã xem xét','Reviewed')+'</span><span>14:00　'+t('Hết khoảng kiểm tra','Review window ends')+'</span>':'')+'</div>'+df7Report(a?t('Đã sắp thứ tự các ghi nhận. Cần đối chiếu trước khi kết luận.','Records are in order. Corroborate before drawing conclusions.'):t('Đang xem riêng thời điểm báo.','Showing the alert time alone.')),/Expand Time Window/];
});

}
{
// Local-only examples. Each display models one specific decision in the original instructions.
const out=txt=>'<output>'+txt+'</output>', drawn=(cls,body)=>'<div class="rel7 rel7-'+cls+'">'+body+'</div>',
 rows=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 choice=s=>k=>s.mode=+k,seq=(s,n)=>()=>s.mode=(s.mode+1)%n,
 paper=(h,b)=>'<article><strong>'+h+'</strong>'+b+'</article>';
add('dpop-adoption',/binds the refresh token/,({s,t})=>{
 const ok=s.mode===0;
 return [t('Chỉ thiết bị đã đăng ký mới gia hạn được phiên đăng nhập','Only the paired device can renew a session'),t('Chạm vào từng điện thoại. Cùng một thẻ gia hạn chỉ khớp với chìa khóa ban đầu.','Tap each phone. The same renewal pass only works with the original key.'),
 drawn('phones',rows(2,i=>button(i,'<b>▮</b><i>'+(i?'◆':'●')+'</i>'+t('Máy ','Device ')+(i?'B':'A'),i===s.mode?'on':''))+'<div class="rel7-pass">●　'+t('Thẻ gia hạn','Renewal pass')+'</div>'+out(ok?t('Khớp chìa khóa · Có thể gia hạn','Key matches · Renewal allowed'):t('Sai chìa khóa · Từ chối gia hạn','Wrong key · Renewal refused'))),/binds the refresh token/,choice(s)]
});
add('migrate-to-rust',/A.B Differential Output Parity/i,({s,t})=>{
 const m=s.mode;
 return [t('Đổi sang Rust mà vẫn cho cùng kết quả','Move to Rust and keep the same results'),t('Bấm vào cột bị lệch để sửa phép tính rồi đối chiếu lại cả bốn đơn hàng.','Tap the mismatched bar to fix the calculation and recheck all four orders.'),
 drawn('parity','<p>'+t('Bản cũ màu xanh lam · Rust màu cam','Original in blue · Rust in orange')+'</p>'+rows(4,i=>{const v=[3,6,4,8][i],w=v+(i===1&&!m?2:0),bars='<i style="height:'+v*14+'px">'+v+'</i><i style="height:'+w*14+'px">'+w+'</i>';return i===1?button('test',bars):'<span>'+bars+'</span>'})+out(m?t('4/4 đơn cho cùng kết quả. Bây giờ mới so tốc độ.','All four match. Now compare speed.'):t('Đơn thứ hai bị tính thành 8 thay vì 6.','The second order totals 8 instead of 6.'))),/A.B Differential Output Parity/i,seq(s,2)]
});
add('gerrit-code-review',/unpublished draft comments/i,({s,t})=>{
 const n=s.mode;
 return [t('Góp ý ngay trên dòng cần sửa','Leave a note on the exact line under review'),t('Chạm dòng màu xanh để đặt ghi chú. Bạn có thể xem lại trước khi chia sẻ với nhóm.','Tap the green line to attach a note. Review your draft before sharing it with the team.'),
 drawn('review',paper(t('Thay đổi trên trang thanh toán','Checkout changes'),'<p>−　'+t('Đồng ý','OK')+'</p>'+button('line','+　'+t('Mua ngay','Buy now'))+(n?'<aside>'+t('Có nên hiện cả số tiền?','Should we show the total too?')+button('send',n===1?t('Chia sẻ bản nháp','Share draft'):t('Đã chia sẻ · Làm lại','Shared · Start again'))+'</aside>':''))+out([t('Chưa có ghi chú','No notes'),t('Chỉ mình bạn thấy bản nháp','Private draft'),t('Nhóm thấy ghi chú trong ví dụ','Visible to the sample team')][n])),n===2?/publish review comments/:/unpublished draft comments/i,k=>s.mode=k==='line'?(n?0:1):(n+1)%3]
});
add('google-cloud-recipe-onboarding',/Verify and Link Billing/,({s,t})=>{
 const n=s.mode;
 return [t('Chuẩn bị dự án Google Cloud đầu tiên','Get your first Google Cloud project ready'),t('Mở bìa hồ sơ rồi gắn thẻ thanh toán minh họa. Xem điều cần cân nhắc trước khi tạo tài nguyên.','Open the folder and attach the sample billing card. See what to consider before creating a resource.'),
 drawn('folder',button('open','<i></i><strong>'+t('Tiệm bánh','Bakery')+'</strong>'+(n?'<span>'+[t('Gắn thẻ minh họa','Attach sample card'),t('✓ Đã liên kết','✓ Linked')][n-1]+'</span>':''),n?'opened':'')+out([t('Đã đăng nhập · Chọn dự án','Signed in · Select project'),t('Dự án chưa liên kết thanh toán','No billing account linked'),t('Tiếp theo, đặt cảnh báo chi phí. Ví dụ không tính phí.','Next, set a budget alert. This example is free.')][n])),[/Select or Instantiate/,/Verify and Link Billing/,/Spend Controls/][n],seq(s,3)]
});
add('developer-device-platform-device-run',/Pick devices/,({s,t})=>{
 const done=s.check,qty=Number(!!s.a)+Number(!!s.b);
 return [t('Thử ứng dụng trên nhiều điện thoại Android','Test an app on different Android phones'),t('Chọn máy ngay trên bàn thử. Xác nhận lượt chạy minh họa để nhận kết quả riêng của từng máy.','Choose phones on the bench. Confirm the sample run to get one result per device.'),
 drawn('devices',rows(2,i=>{const on=s['ab'[i]];return button('ab'[i],'<i></i>Android '+(14+i)+'<b>'+(on?(done?(i?'!':'✓'):'●'):'○')+'</b>',on?'on':'')})+out(!qty?t('Chọn ít nhất một máy','Pick at least one phone'):done?t('Mỗi máy có một báo cáo riêng.','A separate report is ready for each phone.'):qty+t(' lượt thử · Chạy thật có thể tốn phí',' runs · Real tests may incur charges'))+(qty?button('run',done?t('Làm lại','Reset'):t('Xác nhận thử','Confirm test')):'')),done?/Collect results/:qty?/Confirm cost/:/Pick devices/,k=>{if(k==='run')s.check=!done;else{s[k]=!s[k];s.check=false}}]
});
add('google-cloud-recipe-auth',/Who or what is authenticating/,({s,t})=>{
 const i=s.mode;
 return [t('Ai đang yêu cầu vào Google Cloud?','Who needs access to Google Cloud?'),t('Chọn người hoặc ứng dụng trên thẻ ra vào. Nơi ứng dụng chạy quyết định cách nó xác nhận danh tính.','Choose who is on the badge. Where an app runs changes how it identifies itself.'),
 drawn('badge',paper('Google Cloud','<i></i>'+button('flip',['☺','⌨','☁'][i]+'<br>'+[t('Người dùng','Person'),t('Ứng dụng trên máy cá nhân','Local app'),t('Ứng dụng trên đám mây','Cloud app')][i])+'<b></b>')+out([t('Dùng tài khoản cá nhân để đăng nhập.','Sign in with your account.'),t('Ứng dụng dùng thông tin đăng nhập mặc định trên máy.','The app uses local default credentials.'),t('Ứng dụng dùng danh tính dịch vụ được gắn cho nó.','The app uses its attached service identity.')][i])),/Who or what is authenticating/,seq(s,3)]
});
add('firebase-basics',/Active Project:/i,({s,t})=>{
 const i=s.mode;
 return [t('Đừng nhầm dự án thử nghiệm với bản khách đang dùng','Keep the test project separate from the live app'),t('Chọn dự án Firebase ngay trên màn hình điện thoại. Tên tệp giống nhau nhưng nội dung thuộc dự án đã chọn.','Select a Firebase project on the phone. The file name stays the same but its contents belong to that project.'),
 drawn('firebase','<section><b>Firebase</b>'+[t('Bản thử','Test'),t('Bản của khách','Live')].map((x,j)=>button(j,(i===j?'● ':'○ ')+x,i===j?'on':'')).join('')+'</section>'+paper('google-services.json','<p>'+t('Dự án','Project')+'</p><strong>'+['shop-test','shop-live'][i]+'</strong>')+out(t('Kiểm tra dự án trước khi tải tệp cấu hình.','Check the active project before downloading its configuration.'))),/Active Project:/i,choice(s)]
});
add('google-cloud-recipe-foundation-builder',/resource hierarchy folders/,({s,t})=>{
 const side=s.mode;
 return [t('Tổ chức các dự án dưới một mái nhà','Organize projects under one roof'),t('Chọn một tầng để xem dự án nào nằm trong đó. Hai tầng gửi nhật ký về cùng một nơi.','Choose a floor to reveal its projects. Both floors send records to a single location.'),
 drawn('building','<div><strong>'+t('Công ty','Company')+'</strong>'+[t('Vận hành','Production'),t('Thử nghiệm','Testing')].map((label,i)=>button(i,label+'<i></i><i></i><i></i>',side===i?'on':'')).join('')+'<footer>▤　'+t('Nhật ký chung','Central logs')+'</footer></div>'+out(side?t('Bản thử của nhóm · Tách khỏi dữ liệu thật','Team prototype · Separate from real data'):t('Trang mua hàng · Đang phục vụ khách','Online store · Serving customers'))),/centralized logging/i,choice(s)]
});
add('google-cicd-release-orchestration',/canary deployment strategy/,({s,t})=>{
 const n=s.mode,count=[0,2,10,20][n];
 return [t('Cho một nhóm nhỏ thử trước khi mở cho tất cả','Try a release with a small audience first'),t('Chạm vào nhóm người để mở dần bản mới. Nếu thấy lỗi, đưa mọi người về bản cũ.','Tap the audience to expand the rollout. Return everyone to the previous version if an issue appears.'),
 drawn('crowd',namedAction7('go',t('Mở rộng nhóm thử','Increase rollout'),rows(20,i=>'<i class="'+(i<count?'new':'')+'" style="--n:'+i+'"></i>'))+out(count+t(' / 20 người dùng bản mới',' / 20 using the new version'))+(n?button('back',t('Quay về bản cũ','Roll back')):'')),/canary deployment strategy/,k=>s.mode=k==='back'?0:(n+1)%4]
});
add('google-cicd-pipeline-design',/push_to_deploy/,({s,t})=>{
 const dated=s.tag;
 return [t('Khi nào bản sửa được đưa tới khách hàng?','When should an update reach users?'),t('Gắn hoặc tháo nhãn phát hành trên bản mới nhất để so sánh hai cách đưa thay đổi lên mạng.','Attach or remove the release tag on the latest edit to compare two publishing strategies.'),
 drawn('stamp','<div>'+rows(3,i=>'<span>● v1.'+i+'</span>')+button('tag',dated?t('◆ Chờ gắn nhãn','◆ Wait for tag'):t('● Tự đăng','● Auto-publish'),dated?'tag':'')+'</div>'+out(dated?t('Mỗi lần sửa đều được kiểm tra. Chỉ bản có nhãn mới được phát hành.','Every edit is checked. Only tagged releases ship.'):t('Mỗi thay đổi hợp lệ trên nhánh chính đều được phát hành.','Each passing change on the main branch ships.'))),dated?/tag_based_cd/:/push_to_deploy/]
});
add('google-cicd-deploy',/Application Type Analysis/,({s,t})=>{
 const dyn=s.checkout;
 return [t('Một trang giới thiệu và một cửa hàng cần gì khác nhau?','What changes when a brochure becomes a shop?'),t('Bấm giỏ hàng trên trang mẫu để thêm hoặc bỏ phần xử lý đơn. Xem nơi phù hợp để chạy trang.','Tap the basket to toggle order processing. See where the site fits.'),
 drawn('site',paper(t('Tiệm hoa','Flower shop'),'<div>✽　✿　❀</div>'+button('checkout',dyn?t('✓ Nhận đơn trực tuyến','✓ Checkout enabled'):t('＋ Thêm giỏ hàng','＋ Add checkout')))+out(dyn?t('Cloud Run có thể chạy phần xử lý đơn hàng.','Cloud Run can run the checkout service.'):t('Chỉ có hình và chữ. Cloud Storage có thể lưu trang này.','Just photos and text. Cloud Storage can hold the site.'))),dyn?/Workflow B: Google Cloud Run/:/Workflow A: Google Cloud Storage/]
});
add('google-cicd-terraform',/terraform plan -out=tfplan/,({s,t})=>{
 const n=s.mode;
 return [t('Xem trước những gì sẽ được xây trên đám mây','Preview a cloud change before building it'),t('Bấm khu đất nét đứt để xem kế hoạch. Phần mới chỉ được xây trong hình sau khi bạn duyệt.','Select the outlined plot to preview the plan. The drawing changes only after your approval.'),
 drawn('blueprint','<div><b>▥</b>'+button('build',['＋',t('Duyệt thêm 1 máy','Approve 1 machine'),'▥ ✓'][n],n===2?'on':'')+'</div>'+out([t('Đã kiểm tra bản thiết kế. Một máy đang chạy.','Design checked. One machine is running.'),t('Dự kiến thêm 1, sửa 0, bỏ 0.','Plan to add 1, edit 0, remove 0.'),t('Hoàn tất ví dụ. Hai máy đang chạy.','Example complete. Two machines running.')][n])),n===2?/terraform apply tfplan/:/terraform plan -out=tfplan/,seq(s,3)]
});
add('google-cloud-release-radar',/Default Watchlist Configuration/,({s,t})=>{
 const shop=s.a,db=s.b;
 return [t('Chỉ xem tin mới của sản phẩm bạn theo dõi','Follow updates for the products you use'),t('Chọn các chấm trên màn hình quét. Bản tin ví dụ bên dưới chỉ giữ sản phẩm bạn quan tâm.','Select dots on the radar. Only your chosen products appear in the sample digest.'),
 drawn('radar','<div>'+button('a','Cloud Run',shop?'on':'')+button('b','BigQuery',db?'on':'')+'</div>'+out(!shop&&!db?t('Chưa theo dõi sản phẩm nào','Watchlist empty'):(shop?t('Cloud Run · Thay đổi cách chạy ứng dụng','Cloud Run · Runtime changes'):'')+(db?(shop?'<br>':'')+t('BigQuery · Thêm cách xem báo cáo','BigQuery · Reporting updates'):''))),/Default Watchlist Configuration/]
});
add('cloud-build-basics',/Running an Existing Trigger Manually/,({s,t})=>{
 const n=s.mode;
 return [t('Tự đóng gói ứng dụng mỗi khi có bản sửa','Build the app whenever an edit arrives'),t('Gạt công tắc để bật tự động. Bấm vào tệp để gửi một thay đổi và theo dõi sổ lịch sử.','Enable the automatic trigger. Tap the file to send an edit and watch the history.'),
 drawn('pack',button('toggle',s.auto?t('● Tự động','● Automatic'):t('○ Thủ công','○ Manual'),s.auto?'on':'')+button('file','▤<br>'+t('Bản sửa ','Edit ')+(n+1))+(s.auto?'':button('build',t('Đóng gói','Build')))+out(t('Lịch sử','History')+' · '+(s.packed?'✓ '+t('Đã đóng gói bản ','Built edit ')+s.packed:t('Chưa có bản nào','No builds yet')))),s.auto?/Save and Test/:/Running an Existing Trigger Manually/,k=>{if(k==='toggle')s.auto=!s.auto;else if(k==='file'){if(s.auto)s.packed=n+1;s.mode=(n+1)%10}else s.packed=n+1}]
});
add('gcloud',/Data Reduction Strategies/,({s,t})=>{
 const n=s.filter;
 return [t('Tìm nhanh máy đang dừng trong cả danh sách','Find the stopped machine in a long list'),t('Bấm kính lọc trên bảng để chỉ giữ đúng máy cần xem và tên của nó.','Tap the filter on the board to keep only the stopped machine and its name.'),
 drawn('filter',button('filter',n?t('↺ Hiện tất cả','↺ Show all'):t('▽ Chỉ máy dừng','▽ Stopped only'))+'<div>'+rows(7,i=>n&&i!==3?'':'<p><b>'+['A','B','C','D','E','F','G'][i]+'</b>'+(n?'':'<span> '+(i+2)+' GB</span>')+'<strong>'+(i===3?t('Dừng','Stopped'):t('Đang chạy','Running'))+'</strong></p>')+'</div>'+out(n?'1 / 7':'7 / 7')),/Data Reduction Strategies/]
});

}
// Two obsolete Google entries point directly to their documented replacements.
for (const [oldName,successor,titleVI,titleEN] of [
 ['developer-device-platform-basics','developer-device-platform-device-streaming','Xem và điều khiển điện thoại Android từ xa','View and control a remote Android phone'],
 ['google-cloud-solution-agentic-ai-data-science-workflow','google-cloud-solution-agentic-analytics-spark-knowledge-catalog','Phân tích dữ liệu với Spark và Knowledge Catalog','Analyze data with Spark and Knowledge Catalog']
]){
 const renamed=new RegExp('DEPRECATED.*'+successor,'i');
 add(oldName,renamed,({t})=>[t('Skill này đã được thay thế','This skill has been replaced'),t('Google đã chuyển hướng dẫn sang mục mới. Bạn có thể mở hình tương tác ở đó.','Google moved the instructions to a new entry. Open its interactive illustration below.'),'<a class="df7-next" href="#anatomy/'+encodeURIComponent('community:gh:google/skills/'+successor)+'">'+t(titleVI,titleEN)+' →</a>',renamed]);
}

const sceneForDocument=d=>{const alt=scenes.get(d.name+"@alternate");return alt&&d.lines.some(line=>alt.anchor.test(line))?alt:scenes.get(d.name)};
{
// Shared drawing tools. Every interaction below operates on fictional data in this page.
const paint36=(name,ref,title,tip,draw)=>{
 add(name,ref,({s,t})=>{
  const L=x=>typeof x==='string'&&x.includes('¦')?t(...x.split('¦')):x;
  const b=(key,content,cls='',label='')=>'<button type="button" data-act="'+key+'" class="'+cls+'"'+(label?' aria-label="'+L(label)+'"':'')+'>'+L(content)+'</button>';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const [body,caption,action,anchor]=draw({s,m:s.mode,L,b,many,next:n=>()=>s.mode=(s.mode+1)%n,choose:k=>s.mode=+k});
  return [L(title),L(tip),'<div class="art36 art36-'+name+'">'+body+(caption?'<output>'+L(caption)+'</output>':'')+'</div>',anchor||ref,action];
 });
};

paint36('video-editing',/Deterministic Cuts/,'Cắt khoảng chờ khỏi đoạn phim¦Cut a pause out of a recording','Bấm đoạn giữa trên cuộn phim để nối hai cảnh có lời nói. Bấm lần nữa để hoàn tác.¦Tap the pause on the filmstrip to join the spoken clips. Tap again to undo.',({s,L,b,many})=>[
 '<div class="film36"><span>00:00<br>'+L('Chào bạn¦Hello')+'</span>'+b('snip',s.snip?'↶ 4 s':'✂ 4 s',s.snip?'snipped':'',s.snip?'Khôi phục¦Restore':'Cắt đoạn chờ¦Trim pause')+'<span>00:09<br>'+L('Bắt đầu nhé¦Let’s begin')+'</span></div><div class="wave36">'+many(s.snip?42:58,i=>'<i style="height:'+(!s.snip&&i>19&&i<36?3:8+Math.abs(Math.sin(i*3.9))*34)+'px"></i>')+'</div>',s.snip?'10 giây · Đã nối hai cảnh¦10 seconds · Clips joined':'14 giây · 4 giây im lặng¦14 seconds · 4 seconds of silence']);
paint36('remotion-video-creation',/Sequencing patterns/,'Chọn lúc tiêu đề xuất hiện trong phim¦Time a title in a video','Chạm các mốc dưới bầu trời để xem từng giây. Tiêu đề chỉ xuất hiện từ giây thứ hai.¦Scrub the sky one second at a time. The title starts at second two.',({m,b,L,many,choose})=>[
 '<div class="sky36" style="--sun:'+(10+19*m)+'%">'+(m>=2?'<strong>'+L('Bình minh¦Sunrise')+'</strong>':'')+'</div><div class="time36">'+many(5,i=>b(i,i+' s',i===m?'lit':''))+'</div>',m<2?'Chỉ có hình nền¦Background only':'Hình nền và tiêu đề cùng xuất hiện¦The title overlays the background',choose]);
paint36('ck',/Save Session State/,'Tiếp tục công việc ở đúng chỗ đã dừng¦Pick up where you left off','Bấm dấu trang để lưu việc đã làm, mở phiên mới rồi lấy lại ghi chú.¦Use the bookmark to save progress, start another session and restore your notes.',({m,b,L,next})=>[
 '<article class="book36">'+b('mark',['↓','＋','↶','✓'][m],'',[ 'Lưu¦Save','Phiên mới¦New session','Khôi phục¦Restore','Làm lại¦Reset'][m])+'<strong>'+L(m===2?'Phiên mới¦New session':'Ghi chú dự án¦Project notes')+'</strong><p>'+(m===2?'…':L('✓ Đã xong trang chủ<br>→ Tiếp theo, thêm giỏ hàng¦✓ Home page finished<br>→ Next, add the basket'))+'</p></article>', ['Lưu ghi chú¦Save notes','Đã lưu. Bấm để mở phiên mới.¦Saved. Tap for a fresh session.','Bấm dấu trang để đọc lại ghi chú.¦Tap the bookmark to restore context.','Đã khôi phục việc cần làm tiếp.¦Next task restored.'][m],next(4)]);
paint36('taste',/Crystalline accent/,'Giữ một phong cách xuyên suốt cả phim¦Give the whole film a consistent look','Chạm vào ảnh để thay ánh sáng của cả ba cảnh cùng lúc.¦Tap the contact sheet to relight all three shots together.',({s,b,many})=>[
 b('cool',many(3,i=>'<i style="--light:'+(20+i*25)+'%;--angle:'+(i*35-32)+'deg"></i>'),'grade36 '+(s.cool?'ice':''),'Đổi bảng màu phim¦Switch film palette'),s.cool?'Tím và xanh trên nền sáng¦Violet and cyan on a light base':'Một nguồn sáng vàng trên nền tối¦One warm light against near-black']);
paint36('x-api',/Search recent tweets/i,'Tìm bài viết có đúng từ khóa trên X¦Find recent posts on X','Bấm một từ trong ô tìm kiếm để lọc các bài mẫu. Chọn lại để bỏ lọc.¦Select a search term to filter these sample posts. Tap again to clear.',({s,m,b,L})=>{
 const words=['',L('sách¦book'),L('trà¦tea')];
 return ['<div class="feed36">⌕ '+[1,2].map(i=>b(i,words[i],m===i?'lit':'')).join('')+['Tiệm sách mở lúc 9 giờ¦The book shop opens at nine','Trà mới về hôm nay¦Fresh tea arrived today','Uống trà và đọc sách¦Tea and a book'].map((x,i)=>!m||i===2||m===i+1?'<p>@'+['an','mai','linh'][i]+'<br>'+L(x)+'</p>':'').join('')+'</div>',m?'2 / 3':'3 / 3',k=>s.mode=m===+k?0:+k];

});
paint36('leanrea',/Custom Binary Format Parsers/,'Đọc cấu trúc tệp trước khi chuyển đổi¦Understand a file before converting it','Chạm từng phần của tệp ảnh minh họa để biết phần nào mô tả kích thước và phần nào chứa điểm ảnh.¦Inspect the parts of an illustrative image file to distinguish dimensions from pixels.',({m,L,b,choose,many})=>[
 '<div class="bytes36">'+['IMG','3 × 2','▦'].map((x,i)=>b(i,x,m===i?'lit':'')).join('')+'</div><div class="pixels36">'+many(6,i=>'<i style="background:'+(m===2?['#ffb370','#7ce6dc','#7997ef'][i%3]:'#52667e')+'"></i>')+'</div>',['Dấu hiệu nhận dạng định dạng ảnh¦Image format signature','Rộng 3 ô và cao 2 ô¦Three pixels across and two down','6 điểm ảnh tạo thành bức hình¦Six pixels form the image'][m],choose]);
paint36('uncloud',/Set replica count/,'Chia lượt truy cập cho nhiều máy¦Spread requests across machines','Bấm vào máy trống để chạy thêm một bản của cửa hàng. Các máy cùng chia 12 lượt khách.¦Tap an idle machine to run another copy of the shop. The machines share 12 visits.',({s,b,L,many})=>{
 const n=1+Number(!!s[1])+Number(!!s[2]);
 return ['<div class="rack36">'+many(3,i=>{const on=!i||s[i];const html='<b>'+String.fromCharCode(65+i)+'</b><div>'+many(on?12/n:0,j=>'<i style="--n:'+j+'"></i>')+'</div>'+(on?12/n:'+');return i?b(i,html,on?'running':''):'<section>'+html+'</section>'})+'</div>',12/n+L(' lượt mỗi máy¦ visits per machine')];
});
paint36('videodb',/timestamps . evidence/,'Tìm đúng giây có hình hoặc lời nói bạn cần¦Jump to a scene by sight or speech','Tìm chiếc xe trong hình hoặc chữ “xe” trong lời thoại. Hai kết quả nằm ở hai thời điểm khác nhau.¦Look for a car on screen or the word “car” in speech. They occur at different times.',({m,b,L,choose})=>[
 '<div class="road36">'+(m?'<q>'+L('Xe đã đến rồi¦The car has arrived')+'</q>':'<i></i>')+'</div><div class="track36" style="--p:'+(m?76:18)+'%"></div>'+b(0,'▧  '+L('Hình chiếc xe¦Car on screen'),m?'':'lit')+b(1,'◖  '+L('Lời thoại¦Speech'),m?'lit':''),m?'00:46':'00:11',choose]);
paint36('dev-team',/PM, Architect, Dev, and QA/,'Một đề xuất, bốn góc nhìn¦Four perspectives on one idea','Chạm từng người quanh bàn để xem họ cần làm rõ điều gì trước khi cho khách đặt bàn.¦Choose someone around the table to hear their question about a table booking feature.',({b,m,L,choose})=>[
 '<div class="team36"><strong>'+L('Đặt bàn¦Reservations')+'</strong>'+['Sản phẩm¦Product','Hệ thống¦Architecture','Lập trình¦Development','Kiểm thử¦Testing'].map((x,i)=>b(i,'<i>'+['P','A','D','Q'][i]+'</i>'+L(x),i===m?'lit':'')).join('')+'</div>',['Khách có thể hủy trước mấy giờ?¦How late can guests cancel?','Làm sao tránh giữ cùng một bàn hai lần?¦How do we prevent double bookings?','Có thể dùng lại lịch đặt chỗ không?¦Can we reuse our calendar?','Hai khách bấm đặt cùng lúc thì sao?¦What if two guests book at once?'][m],choose]);
paint36('devfleet',/parallel agents in isolated worktrees/,'Chia việc để nhiều trợ lý làm cùng lúc¦Let several assistants work in parallel','Chạm từng nhánh để xem kết quả riêng. Báo cáo chung chỉ đủ khi cả ba phần đã xong.¦Tap each branch to inspect its result. The report needs all three.',({s,L,b})=>{
 const jobs=['Giao diện¦Design','Dữ liệu¦Data','Kiểm tra¦Tests'],done=jobs.filter((_,i)=>s[i]).length;
 return ['<div class="fleet36">'+jobs.map((x,i)=>b(i,L(x)+'<i style="--width:'+(s[i]?100:24+18*i)+'%"></i>'+(s[i]?'✓':'…'))).join('')+'</div>',done===3?'Đã đủ ba kết quả để lập báo cáo.¦All three results are ready for the report.':done+' / 3'];
});
paint36('benchmark',/Largest Contentful Paint/,'Trang mới có tải chậm hơn không?¦Did the page get slower?','Chạm ảnh lớn để đổi giữa ảnh gốc và ảnh nén. Đường nét đứt đánh dấu mốc 2,5 giây trong ví dụ.¦Tap the image to compress it or restore the original. The dashed line marks 2.5 seconds.',({s,L,b})=>[
 b('small',landscape,'lake36','Đổi kích thước tệp ảnh¦Change image size')+'<div class="speed36"><i style="--w:50%">2 s</i><i style="--w:'+(s.small?45:85)+'%">'+(s.small?'1.8':'3.4')+' s</i></div>',s.small?'Ảnh nén · Hiện nhanh hơn mốc ban đầu¦Compressed · Faster than the baseline':'Ảnh gốc · Hiện chậm hơn mốc ban đầu¦Original · Slower than the baseline']);
paint36('blueprint',/dependency graph/,'Việc nào làm song song được?¦Which tasks can run in parallel?','Chạm bản vẽ để chốt kích thước. Sau đó, hoàn thành cả hai phần trước khi ráp tủ.¦Tap the drawing to confirm sizes. Finish both parts before assembly.',({s,b,L})=>{
 const ready=s.spec&&s.frameDone&&s.door;
 return ['<div class="plan36">'+b('spec',s.spec?'✓ 80 × 120 cm':'? × ? cm')+'<div>'+(s.spec?b('frameDone',s.frameDone?'✓ '+L('Khung¦Frame'):'Khung¦Frame')+b('door',s.door?'✓ '+L('Cánh tủ¦Doors'):'Cánh tủ¦Doors'):'')+'</div>'+(ready?'<i>▥</i>':'')+'</div>',ready?'Đã đủ bộ phận để ráp tủ.¦All parts are ready.':s.spec?'Khung và cánh có thể làm cùng lúc.¦Build the frame and doors in parallel.':'Cần kích thước trước.¦Confirm dimensions first.',k=>{s[k]=!s[k];if(!s.spec)s.frameDone=s.door=false}];
});
paint36('code-tour',/Read and verify anchors/,'Lần theo một đơn hàng trong dự án¦Follow an order through the project','Chạm vào từng chi tiết trên biên lai để tìm đúng nơi xử lý nó.¦Tap the parts of the receipt to jump to the relevant project file.',({m,b,L,choose})=>[
 '<div class="receipt36"><strong>№ 085</strong>'+['2 × '+L('Trà đào¦Peach tea')+'　80',L('Giảm giá¦Discount')+'　−10',L('Tổng cộng¦Total')+'　70'].map((x,i)=>b(i,x,i===m?'lit':'')).join('')+'</div>', ['cart.js · 12　'+L('Đếm số món¦Count items'),'discount.js · 28　'+L('Áp dụng ưu đãi¦Apply offer'),'order.js · 47　'+L('Tính số tiền cần trả¦Compute total')][m],choose]);
paint36('config-gc',/Soft-delete first/,'Dọn cài đặt cũ mà vẫn khôi phục được¦Clear old settings without losing them','Bấm mục đã lâu không dùng, xem đề xuất rồi xác nhận chuyển vào nơi lưu tạm.¦Select the unused item, review the suggestion and confirm temporary storage.',({m,b,L,next})=>[
 '<div class="shelf36"><span>▤　'+L('Đang dùng¦In use')+'</span>'+b('move',['▤　'+L('90 ngày chưa dùng¦Unused for 90 days'),L('Xác nhận cất tạm?¦Confirm archiving?'),'↶　'+L('Khôi phục¦Restore')][m],m===2?'away':'')+'</div>', ['Chưa di chuyển mục nào.¦Nothing moved.','Chờ bạn duyệt.¦Waiting for your approval.','Mục đã tạm tắt, bạn vẫn lấy lại được.¦Disabled and recoverable.'][m],next(3)]);
paint36('crosspost',/Never posts identical content/i,'Cùng một tin, hai cách kể¦One announcement, two voices','Bấm tên mạng xã hội trên bài nháp. Ý chính được giữ lại, cách mở bài thay đổi.¦Tap a network in the draft. The hook changes while the facts stay the same.',({m,b,L,choose})=>[
 '<article class="social36">'+b(0,'X',m?'':'lit')+b(1,'LinkedIn',m?'lit':'')+'<p>'+L(m?'Trong các buổi thử, nhiều bạn muốn đọc ngay tại chỗ. Từ thứ Bảy, tiệm sách sẽ có 12 ghế bên cửa sổ.¦Readers asked for a place to stay and read. Starting Saturday, our bookshop will have 12 window seats.':'Thứ Bảy này, 12 ghế đọc sách bên cửa sổ. Bạn thích ngồi chỗ nào?¦12 new window seats this Saturday. Which one would you pick?')+'</p></article>','Bản nháp · Chưa đăng¦Draft · Not published',choose]);
paint36('ecc-guide',/Feature Discovery/,'Tìm đúng công cụ theo việc bạn muốn làm¦Find an ECC tool for the task','Chọn một việc trong mục lục để mở đúng trang hướng dẫn.¦Pick a task in the index to open the relevant guide.',({m,b,L,choose})=>[
 '<div class="guide36"><div>'+['Đo tốc độ¦Measure speed','Chia việc¦Split work','Đi xem dự án¦Tour a project'].map((x,i)=>b(i,x,m===i?'lit':'')).join('')+'</div><article>ECC<br><strong>'+['benchmark','blueprint','code-tour'][m]+'</strong></article></div>', ['So với mốc ban đầu.¦Compare against a baseline.','Xếp thứ tự những việc phụ thuộc nhau.¦Order dependent tasks.','Đi theo các điểm dừng có giải thích.¦Follow annotated stops.'][m],choose]);
paint36('email-ops',/sent-copy check/i,'Phân biệt thư nháp và thư đã gửi¦Tell a draft from a sent message','Mở phong bì mẫu, duyệt nội dung rồi kiểm tra bản sao trong thư đã gửi. Mọi thao tác chỉ diễn ra trong hình.¦Open the sample envelope, approve the message and check the sent copy. No actual mail leaves the page.',({m,b,L,next})=>[
 b('mail','<span>'+L(['Mời họp thứ Ba¦Tuesday meeting','Mình tham gia lúc 9 giờ nhé.¦I can join at nine.','Kiểm tra thư đã gửi¦Check sent folder','✓ 09:00 · '+L('Có bản sao¦Copy found')][m])+'</span>','mail36 phase'+m),['Đọc thư đến trước khi trả lời.¦Read the incoming message first.','Bản nháp · Bấm vào thư để duyệt.¦Draft · Tap the message to approve.','Đang chờ xác minh.¦Awaiting verification.','Đã xác minh trong hộp thư mẫu.¦Verified in the example mailbox.'][m],next(4)]);
paint36('gateguard',/Fact-Forcing Pre-Action Gate/,'Kiểm tra tác động trước khi sửa¦Check the impact before editing','Bấm vào thanh chắn rồi tìm hai nơi đang dùng chung mẫu giá.¦Tap the barrier, then find both places that use the price format.',({s,b,L})=>{
 const clear=s.shop&&s.cart;
 return ['<div class="gate36">'+b('bar',clear?'✓ '+L('Đã đủ thông tin¦Evidence ready'):L('Sửa cách hiện giá¦Change price display'),clear?'open':'')+(s.bar?'<div>'+b('shop','▤　'+L('Kệ hàng¦Shelf'),s.shop?'lit':'')+b('cart','▣　'+L('Giỏ hàng¦Basket'),s.cart?'lit':'')+'</div>':'')+'</div>',clear?'Có thể thử lại với thông tin vừa tìm được.¦Ready to retry with the evidence.':s.bar?'Tạm dừng. Còn thiếu nơi đang dùng mẫu giá.¦Paused. Find the remaining uses.':'Chưa sửa gì.¦No edit yet.',k=>{if(k==='bar'){s.bar=!s.bar;s.shop=s.cart=false}else s[k]=!s[k]}];
});
paint36('i18n-sync',/Gather usage context/,'Dịch đúng ý của từng nút¦Translate a button in context','Chạm vào hai chữ “Save” trên màn hình để xem vì sao chúng cần hai bản dịch khác nhau.¦Tap both “Save” labels to see why they need different translations.',({s,b,L})=>[
 '<div class="words36"><div>'+L('Bài viết mới¦New article')+b('write',s.write?L('Lưu bài¦Save article'):'Save',s.write?'lit':'')+'</div><div>−20% '+b('sale',s.sale?L('Tiết kiệm¦Save money'):'Save',s.sale?'lit':'')+'</div></div>',(+!!s.sale + +!!s.write)+'/2 '+L('đã kiểm tra theo ngữ cảnh¦checked in context')]);
paint36('repo-scan',/Classify the repo surface/,'Tách phần tự viết khỏi tệp được tạo tự động¦Separate project files from generated files','Bấm từng tệp để tìm phần cần đọc trước khi đánh giá dự án.¦Inspect each file to decide what deserves a closer look.',({m,b,L,choose})=>[
 '<div class="files36">'+['src/cart.js','vendor/lib.js','build/app.min.js'].map((v,i)=>b(i,'<i>▤</i>'+v,i===m?'lit':'')).join('')+'</div>', ['Mã của dự án · Đọc trước¦Project source · Review first','Thư viện bên ngoài · Ghi rõ nguồn¦Third-party library · Record its origin','Tệp được tạo sẵn · Tìm bản gốc¦Generated file · Locate the source'][m],choose]);
paint36('ui-canvas',/What the Human Can Do/,'Sửa giao diện ngay trên bản thử¦Edit a live mockup','Bấm tiêu đề để sửa câu chữ, bấm nút mua để đổi màu. Bản thử không tác động đến cửa hàng thật.¦Tap the headline to rewrite it or the shopping button to change its colour. The real shop stays unchanged.',({s,b,L})=>[
 '<div class="mock36">'+b('copy',s.copy?'Hoa tươi giao trong ngày¦Fresh flowers today':'Tiệm hoa¦Flower shop')+'<i>✿</i>'+b('color','Chọn bó hoa¦Pick flowers',s.color?'lit':'')+'</div>',s.copy||s.color?'Đang xem bản chỉnh sửa¦Previewing changes':'Bản thử ban đầu¦Original mockup']);
paint36('ui-to-vue',/Component extraction/,'Hai trang dùng chung một thanh điều hướng¦Two pages share one navigation bar','Bấm vào thanh đầu trang để gộp hai phần giống nhau. Sau đó đổi màu trên một trang và nhìn trang còn lại.¦Tap a header to link both copies. Then change one colour and watch the other page.',({m,b,L,many,next})=>[
 '<div class="vue36">'+many(2,i=>'<article>'+b(i,'☰　'+L(i?'Chi tiết¦Details':'Danh sách¦List'),m===2?'lit':m?'shared':'')+(i?'<i></i>':'<p></p><p></p><p></p>')+'</article>')+'</div>', ['Hai bản sao riêng biệt¦Two separate copies','Đã gộp thành một thành phần dùng chung¦One reusable component','Một thay đổi cập nhật cả hai trang¦One edit updates both pages'][m],next(3)]);
paint36('agent-eval',/Metrics Collected/,'Trợ lý nào làm tốt hơn qua nhiều lần thử?¦Which assistant is more consistent?','Bấm từng hàng để đối chiếu cùng một bài qua năm lần thử. Xem cả thời gian và số lần đạt.¦Choose a row to compare five attempts at the same task. Check both speed and success.',({m,b,L,many,choose})=>[
 '<div class="race36">'+['11101','10101'].map((pattern,i)=>b(i,'<strong>'+['A','B'][i]+'</strong>'+many(5,j=>'<i style="--n:'+j+'">'+(pattern[j]==='1'?'✓':'×')+'</i>')+'<span>'+[45,22][i]+L(' giây¦ sec')+'</span>',m===i?'lit':'')).join('')+'</div>',m?'B nhanh hơn, đạt 3/5 lần.¦B is faster with 3/5 passes.':'A chậm hơn, đạt 4/5 lần.¦A is slower with 4/5 passes.',choose]);

// Workbench primitives. The skill controls what changes and which source passage explains it.
const sheet=(content,style='')=>'<div class="ui36 '+style+'">'+content+'</div>',ink=(text,cls='')=>'<strong class="'+cls+'">'+text+'</strong>',lite=active=>active?'lit':'',
 lines36=(n,html)=>Array.from({length:n},(_,i)=>html(i)).join(''),
 stack36=(n,on)=>lines36(n,i=>'<i style="--i:'+i+'" class="'+(on(i)?'live':'')+'"></i>'),
 band36=(pct,label,tone='a')=>'<div class="band36"><i style="width:'+pct+'%;background:var(--'+tone+')"></i><strong>'+label+'</strong></div>',
 dial36=(v,label)=>'<div class="dial36" style="--value:'+v+'%"><span>'+label+'</span></div>',
 pin36=(y,txt)=>'<span class="pin36" style="--y:'+y+'%">'+txt+'</span>';
paint36('agent-sort',/Classification Model/,'Chỉ mở sẵn những kỹ năng cần mỗi ngày¦Load only what you need every day','Chạm từng dụng cụ để cất vào thư viện hoặc ghim lên bàn. Cất đi vẫn có thể dùng lại.¦Tap a tool to shelve it or pin it to the desk. A shelved tool stays available.',({s,L,b})=>{
 const items=['Viết bài¦Write','Đọc biểu đồ¦Read charts','Dựng phim¦Edit films'],row=on=>items.map((x,i)=>Boolean(s[i]??(i===0))===on?b(i,L(x),lite(on)):'').join('');
 return [sheet(ink(L('Bàn làm việc¦Desk'))+'<div>'+row(true)+'</div><hr>'+ink(L('Thư viện¦Library'))+'<div>'+row(false)+'</div>','drawer36'),'Chỉ đồ trên bàn được mở sẵn.¦Only desk items load automatically.',k=>s[k]=!(s[k]??(k==='0'))];
});
paint36('agentic-os',/Routing Rules/,'Giao việc cho đúng trợ lý¦Route a request to the right specialist','Chạm một lá thư. Người điều phối đọc yêu cầu và chuyển đến người phù hợp.¦Tap an envelope to route its request to a specialist.',({m,L,b,choose})=>[
 '<div class="hub36">'+['✉ '+L('Sửa nút lưu¦Fix save button'),'✉ '+L('Vẽ trang bìa¦Draw a cover'),'✉ '+L('Soát chính tả¦Proofread')].map((x,i)=>b(i,x,lite(i===m))).join('')+'<i>✉</i>'+ink(L(['Lập trình viên¦Developer','Nhà thiết kế¦Designer','Biên tập viên¦Editor'][m]))+'</div>','Mỗi trợ lý chỉ nhận phần việc của mình.¦Each specialist receives its own task.',choose]);
paint36('api-design',/## Pagination/,'Đọc danh sách theo từng trang nhỏ¦Read a long list in smaller pages','Lật góc trang để lấy ba đơn tiếp theo. Đơn vừa đọc không bị lặp lại.¦Turn the corner to fetch three more orders without duplicates.',({m,b,L,many,next})=>[
 sheet(ink(L('Đơn hàng¦Orders'))+many(3,i=>'<p>№ 10'+(3*m+i+1)+'　　 '+L(['Hoa¦Flowers','Trà¦Tea','Bánh¦Cake'][i])+'</p>')+b('page',m===2?'↶ 1':'→ '+(m+2),'','Lật trang¦Turn page'),'orders36'),(m+1)+' / 3',next(3)]);
paint36('browser-qa',/read-only by default/,'Thử một trang bán hàng mà không đặt đơn thật¦Check a storefront without placing a real order','Bấm kính lúp để kiểm tra trang rồi thử nút mua. Việc kiểm tra dừng trước khi tạo đơn.¦Inspect the store with the lens, then try checkout. Testing stops before an order is created.',({s,b,L})=>[
 sheet(b('zoom','⌕','lens36','Kiểm tra trang¦Inspect page')+ink(L('Áo cotton¦Cotton tee'))+'<div class="tee36">T</div>'+b('buy','Đặt hàng¦Place order',lite(s.zoom)),'store36'),s.buy?'Dừng trước khi đặt. Không có đơn nào được tạo.¦Stopped at checkout. No order was placed.':s.zoom?'Trang hiển thị đủ ảnh và nút mua.¦Image and checkout button visible.':'Chưa kiểm tra¦Not checked',k=>{s.buy=k==='buy';s.zoom=true}]);
paint36('django-tdd',/Factory Boy/i,'Tạo dữ liệu thử để kiểm tra tài khoản¦Create test accounts before checking access','Bấm khuôn để tạo khách hàng mẫu rồi gắn quyền nhân viên. Xem ai mở được trang quản lý.¦Stamp a sample account, then assign a staff role to see who can open the dashboard.',({m,L,b,next})=>[
 b('stamp','<i>'+(m?'☺':'＋')+'</i>'+L(['Tạo tài khoản thử¦Make test account','Khách hàng¦Customer','Nhân viên¦Staff'][m]),'id36 id36-'+m),['Chỉ dùng dữ liệu giả.¦Only fictional records are used.','Khách không được vào trang quản lý.¦Customers cannot open the dashboard.','Nhân viên có quyền truy cập trong ví dụ.¦Staff can access it in this example.'][m],next(3)]);
paint36('exa-search',/Neural search/,'Tìm theo ý dù không trùng từ¦Find an idea without an exact word match','Chạm cụm tìm kiếm để đối chiếu từ khóa với ý nghĩa.¦Tap the query to compare wording and meaning.',({s,b,L})=>[
 sheet(b('idea','⌕　'+L('Chỗ yên tĩnh để học¦Quiet places to study'))+'<p>'+L('Phòng đọc không có tiếng ồn¦A noise-free reading room')+'</p>'+band36(s.idea?88:6,L(s.idea?'Gần nghĩa¦Similar meaning':'Ít từ chung¦Few shared words')),'search36'),'Minh họa mức độ liên quan, không phải điểm tìm kiếm thật.¦Illustrative relevance, not a live search score.']);
paint36('github-ops',/Issue Triage/,'Phân loại yêu cầu mới trên GitHub¦Sort incoming GitHub issues','Chọn từng thông báo để gắn nhãn phù hợp. Chọn lại để gỡ nhãn.¦Select each issue to label it. Tap again to undo.',({b,s,L})=>[
 sheet(['Không lưu được ảnh¦Photo will not save','Thêm chế độ tối¦Add dark mode','Hướng dẫn thiếu bước¦Missing instruction'].map((x,i)=>b(i,'#'+(84-i)+'　'+L(x)+ink(s[i]?L(['Lỗi¦Bug','Tính năng¦Feature','Tài liệu¦Docs'][i]):'+'),lite(s[i]))).join(''),'issues36'),[0,1,2].filter(i=>s[i]).length+' / 3']);
paint36('growth-log',/Failures . Achievements/,'Biến lỗi vừa gặp thành bài học dùng lại được¦Turn a mistake into a reusable lesson','Lật tờ ghi chú để đi từ sự cố đến nguyên nhân rồi tới cách tránh lặp lại.¦Turn the note from incident to cause to a reusable rule.',({b,m,L,next})=>[
 b('turn',ink(L(['Sự cố¦Incident','Nguyên nhân¦Cause','Lần sau¦Next time'][m]))+'<br>'+L(['Tổng doanh thu bị nhân đôi.¦Revenue was doubled.','Một đơn xuất hiện ở cả hai tệp.¦One order appeared in both files.','Kiểm tra mã đơn trùng trước khi cộng.¦Check duplicate order IDs before summing.'][m]),'sticky36 tone'+m),(m+1)+' / 3',next(3)]);
paint36('token-card',/total tokens/i,'Xem lượng sử dụng AI từ lịch sử trên máy¦See AI usage from local history','Chạm các dải màu để đưa từng trợ lý vào tổng. Số liệu mẫu không lấy từ tài khoản của bạn.¦Tap bands to include each assistant in the total. These numbers are fictional.',({b,L,s})=>{
 const use=[4200,3200,1600],sum=use.reduce((v,x,i)=>v+(s[i]?0:x),0);
 return [sheet(ink(sum+' '+L('đơn vị văn bản¦tokens'))+['Claude Code','Codex','Gemini CLI'].map((x,i)=>b(i,band36(s[i]?0:use[i]/45,x+'　'+(s[i]?0:use[i]),'apb'[i]))).join(''),'token36'),'Mỗi màu là một nguồn trong nhật ký mẫu.¦Each color represents a sample log.'];
});
paint36('bengali-nlp',/Tokenization/i,'Tách một câu tiếng Bengal thành từng từ¦Split a Bengali sentence into words','Chạm vào câu để tách từ, giữ dấu đi cùng chữ cái.¦Tap to split the words while keeping marks attached to letters.',({b,s})=>[
 b('words',['আমি','বই','পড়ি'].map((v,i)=>'<span lang="bn" style="--i:'+i+'">'+v+'</span>').join(' '),'bangla36 '+(s.words?'split':'')),s.words?'3 từ · Tôi / sách / đọc¦3 words · I / book / read':'Tôi đọc sách.¦I read a book.']);
paint36('brand-voice',/Source Priority/,'Viết theo giọng của chính bạn¦Write in your own voice','Chạm hai câu mẫu để rút ra điểm chung. Xem lời mời được viết lại theo cách đó.¦Tap both samples to spot a pattern and rewrite the invitation.',({s,b,L})=>[
 '<div class="quote36">'+b('a','“Ghé chơi nhé!”¦“Drop by!”',lite(s.a))+b('b','“Mai gặp nha!”¦“See you tomorrow!”',lite(s.b))+'</div>'+sheet(L(s.a&&s.b?'“Thứ Bảy ghé tiệm nha!”¦“Come by Saturday!”':'“Trân trọng kính mời quý khách tham dự vào thứ Bảy.”¦“You are cordially invited to attend on Saturday.”'),'invite36'),s.a&&s.b?'Câu ngắn, thân mật, có lời mời rõ ràng.¦Short, friendly and direct.':'Chọn cả hai câu để so giọng văn.¦Select both samples to compare tone.']);
paint36('bun-runtime',/package manager/i,'Một bộ công cụ làm được những việc gì?¦What can Bun do for a project?','Chọn vật dụng trong hộp để xem nó làm gì với ứng dụng.¦Choose a tool in the box to see its job.',({b,L,m,choose})=>[
 '<div class="tools36">'+['▣','▶','✓','▤'].map((x,i)=>b(i,ink(x)+L(['Cài đặt¦Install','Chạy¦Run','Thử¦Test','Đóng gói¦Bundle'][i]),lite(m===i))).join('')+'</div>', ['Lấy các thành phần ứng dụng cần dùng.¦Fetch dependencies.','Mở ứng dụng trên máy.¦Run the app locally.','Kiểm tra hành vi đã định.¦Check expected behavior.','Gom nhiều tệp thành gói dùng được.¦Combine files into a bundle.'][m],choose]);
paint36('cpp-testing',/Flaky|repeat/i,'Bắt lỗi lúc có lúc không¦Catch a failure that only appears sometimes','Bấm nút phát trên băng thử để chạy cùng phép kiểm tra nhiều lần.¦Tap play to repeat the same check.',({s,b,L})=>[
 b('repeat',ink('▶')+stack36(s.repeat?12:1,i=>i!==7),'tape36','Lặp lại phép thử¦Repeat test'),s.repeat?'Lượt 8 thất bại dù 11 lượt khác đạt.¦Run 8 failed while the other 11 passed.':'Lần đầu đạt. Một lần chưa đủ để kết luận.¦First run passed. One result is not enough.']);
paint36('e2e-testing',/Playwright Configuration/,'Thử toàn bộ đường đi của người mua¦Test the whole buyer journey','Bấm vào giỏ hàng thử để xem từ lúc thêm món tới khi xác nhận. Đây là cửa hàng giả lập.¦Tap the sample cart to go from adding an item to confirmation. This is a fictional shop.',({m,b,L,next})=>[
 sheet(ink(L('Hiệu sách¦Bookshop'))+'<div class="books36">'+stack36(3,i=>i!==1||m===0)+'</div>'+b('visit',L(['＋ Thêm sách¦＋ Add book','Giỏ hàng · 1¦Basket · 1','Xác nhận đơn thử¦Confirm test order','✓ Làm lại¦✓ Reset'][m]),'lit'),'store36'),['Cửa hàng đã mở.¦Shop loaded.','Kiểm tra số lượng trong giỏ.¦Check basket quantity.','Kiểm tra đúng món trước khi chốt.¦Check the selected item.','Đã thấy biên nhận thử.¦Test receipt confirmed.'][m],next(4)]);
paint36('ecc-recipes',/Family Classification/,'Chọn quy trình theo quy mô công việc¦Choose a workflow that fits the job','Mở từng ngăn để xem cách nhóm công việc trước khi bắt đầu.¦Open each drawer to see how its tasks are organized.',({m,b,L,choose})=>[
 '<div class="recipes36">'+['Một yêu cầu¦One task','Nhiều trợ lý¦Many assistants','Dự án lớn¦Large project'].map((x,i)=>b(i,L(x)+'<i></i>'+(i===m?ink(['orch','multi','epic'][i]):''),lite(m===i))).join('')+'</div>', ['Đi từng bước, dừng ở chỗ cần duyệt.¦Use explicit review points.','Lập kế hoạch chung trước khi chia việc.¦Plan together before execution.','Chia thành nhiều phần độc lập có thể làm song song.¦Break the project into parallel units.'][m],choose]);
paint36('ito-baskets',/deterministic gap analysis/,'Đối chiếu hai danh sách theo dõi¦Compare two watchlists','Chạm một vùng của hai vòng tròn để tìm chủ đề có chung hoặc còn thiếu.¦Tap an area to see shared or missing topics.',({m,b,L,choose})=>[
 '<div class="venn36">'+['A','A + B','B'].map((x,i)=>b(i,x,lite(i===m))).join('')+'</div>', ['Chỉ trong danh sách A · Thời tiết¦Only in A · Weather','Cả hai cùng có · Thể thao¦Shared · Sports','Chỉ trong danh sách B · Văn hóa¦Only in B · Culture'][m],choose]);
paint36('ito-compute',/explicit buyer authority/,'Hỏi giá thuê máy và đặt máy là hai việc riêng¦A quote is separate from a booking','Bấm dấu trên phiếu mẫu để cho phép hỏi giá. Không có yêu cầu nào được gửi đi.¦Stamp the sample form to authorize a quote. Nothing is sent.',({s,L,b})=>[
 sheet(ink(L('Phiếu hỏi giá mẫu¦Sample quote request'))+'<p>4 GPU　×　6 '+L('giờ¦hours')+'</p>'+b('ok',s.ok?'✓ Chỉ hỏi giá¦✓ Quote only':'Chưa duyệt¦Pending approval',lite(s.ok)),'quoteform36'),s.ok?'Có thể hỏi giá. Chưa đặt hoặc thanh toán.¦Quote permitted. No booking or payment.':'Chờ người mua xác nhận.¦Awaiting buyer approval.']);
paint36('laravel-tdd',/Feature . HTTP Testing/,'Kiểm tra biểu mẫu có từ chối dữ liệu thiếu không¦Does the form catch missing information?','Chạm vào dòng tên để điền rồi xóa. Theo dõi phản hồi mẫu khi gửi cùng biểu mẫu.¦Toggle the name field to compare responses to the same form.',({s,b,L})=>[
 sheet(ink(L('Tạo hồ sơ thử¦Test profile'))+b('name',s.name?'An':'Tên bắt buộc¦Name required',lite(s.name))+ink(s.name?'✓ 201':'! 422'),'field36'),s.name?'Đã tạo hồ sơ thử.¦Sample profile created.':'Thiếu tên, không tạo hồ sơ.¦No name, no new profile.']);
paint36('manim-video',/Scene Planning Rules/,'Biến một phép tính thành hình chuyển động¦Animate a mathematical idea','Bấm hình vuông để thêm một hàng và một cột. Các ô màu vàng là phần tăng thêm.¦Tap the square to add a row and a column. Gold tiles are the difference.',({s,b,L})=>[
 b('expand',stack36(16,i=>i%4<3&&i<12),'square36 '+(s.expand?'expanded':''),'Thay đổi cạnh hình vuông¦Resize square'),s.expand?'4 × 4 = 16　·　9 + 7':'3 × 3 = 9']);
paint36('plan-canvas',/annotates elements/i,'Góp ý ngay trên phần cần sửa¦Comment where the change belongs','Bấm vào mốc giao hàng để gắn nhận xét, rồi bấm vào lời góp ý để cập nhật kế hoạch.¦Select the delivery date to annotate it. Apply the comment to update the plan.',({s,m,b,L})=>[
 sheet(ink(L('Lịch mở cửa hàng¦Store launch'))+'<p>'+L('12/08　Nhập hàng¦12 Aug　Receive stock')+'</p>'+b('date',m===2?'16/08　'+L('Giao hàng¦Deliver'):'14/08　'+L('Giao hàng¦Deliver'),lite(m>0))+(m===1?b('apply','↳ Dời hai ngày nhé?¦↳ Move two days later?','callout36'):'')+'<p>'+L('18/08　Mở cửa¦18 Aug　Opening')+'</p>','calendar36'),['Chưa có góp ý¦No comments','Một góp ý đang chờ¦One open comment','Ngày giao đã đổi, ngày mở cửa giữ nguyên.¦Delivery moved. Opening stays the same.'][m],k=>s.mode=k==="apply"?2:m?0:1]);
paint36('quarkus-tdd',/JaCoCo/,'Còn phần nào chưa được kiểm tra?¦How much is still untested?','Chạm cung tròn để thêm một tình huống thử. Mốc trong hướng dẫn là 80%.¦Tap the ring to add one test case. The guide targets 80%.',({s,b})=>[
 b('extra',dial36(s.extra?80:70,s.extra?'80%':'70%'),'','Thêm hoặc bớt một phép thử¦Toggle one case'),s.extra?'8/10 phần đã được thử. Đạt mốc ví dụ.¦8 of 10 covered. Target reached.':'7/10 phần đã được thử. Còn thiếu một phần để đạt mốc.¦7 of 10 covered. One more needed.']);
paint36('skill-scout',/Search Local Sources/,'Tìm kỹ năng có sẵn trước khi tạo mới¦Find a skill before building one','Bấm kính lúp để tìm trong máy trước. Khi đã tìm thấy, không cần tải thêm.¦Use the lens to search locally first. A match avoids a download.',({s,L,b})=>[
 '<div class="scout36">'+['PDF','DOCX','XLSX'].map(x=>'<span>'+x+'</span>').join('')+b('found','⌕',s.found?'found':'','Tìm PDF¦Find PDF')+'</div>',s.found?'Đã có PDF trong máy. Dùng lại bản này.¦PDF found locally. Reuse it.':'Cần đọc tệp PDF.¦A PDF reader is needed.']);
paint36('canary-watch',/What It Watches/,'Trang mở được nhưng ảnh có tải đủ không?¦The page loads. Do its images?','Chạm vùng ảnh lỗi để kiểm tra lại sau khi sửa đường dẫn trong ví dụ.¦Tap the broken image to recheck the example after a path fix.',({s,b,L})=>[
 sheet(ink('● 200　'+L('Trang chủ¦Home'))+b('fixed',s.fixed?landscape:'▧　404','canary36','Kiểm tra lại ảnh¦Recheck image'),'web36'),s.fixed?'Trang và ảnh đều tải được.¦Page and image loaded.':'Trang trả lời bình thường nhưng thiếu ảnh.¦Page is reachable but its image is missing.']);
paint36('eval-harness',/Regression Evals/,'AI học việc mới có quên việc cũ không?¦Did a new capability break an old one?','Gập mở hai bộ đề để xem câu nào cần thử lại.¦Open the two test sets to see which answer needs attention.',({s,L,b})=>[
 '<div class="exam36">'+['Việc cũ¦Existing','Việc mới¦New'].map((x,i)=>b(i,L(x)+ink(s[i]?(i?'✓ ✓ ✓':'✓ × ✓'):'? ? ?'),lite(s[i]))).join('')+'</div>',s[0]&&s[1]?'Việc mới đạt cả ba. Một việc cũ bị sai.¦All new tasks pass. One old task regressed.':'Mỗi bộ có ba tình huống.¦Each set has three cases.']);
paint36('fal-ai-media',/Cost Estimation/,'Ước tính trước khi dựng phim từ ảnh¦Estimate before animating a photo','Bấm khung ảnh để đổi độ dài dự kiến. Ví dụ tính theo giây, không tạo video thật.¦Tap the picture to change duration. This example uses seconds and does not generate a video.',({s,b,L})=>[
 b('long',landscape+ink(s.long?'10 s':'5 s'),'pan36 '+(s.long?'long':''))+band36(s.long?100:50,s.long?'10 × 1':'5 × 1','p'),s.long?'Cùng đơn giá theo giây, dự toán tăng gấp đôi.¦At a fixed per-second rate the estimate doubles.':'5 đơn vị minh họa.¦Five illustrative units.']);
paint36('git-workflow',/Merge vs Rebase/,'Hai cách nối lịch sử thay đổi¦Two ways to join changes','Chạm vào đường nhánh để so cách giữ nhánh với cách xếp nối tiếp.¦Tap the branch to compare a merge with a linear history.',({s,b,many})=>[
 b('flat','<svg viewBox="0 0 460 154" aria-hidden="true"><path d="M27 105H433" stroke="#92edd7" stroke-width="5"/><path d="'+(s.flat?'M225 105H430':'M66 105C104 105 89 39 144 39H286C370 39 338 105 398 105')+'" stroke="#ffc990" stroke-width="5" fill="none"/>'+many(5,i=>'<circle cx="'+(s.flat?[55,140,225,310,395]:[66,208,398,152,286])[i]+'" cy="'+(!s.flat&&i>2?39:105)+'" r="12" fill="'+(i>2?'#ffc990':'#92edd7')+'"/>')+'</svg>','branch36','Đổi cách nối lịch sử¦Switch history layout'),s.flat?'Xếp lại · Các thay đổi nằm cùng một đường.¦Rebase · The edits follow one line.':'Hợp nhất · Vẫn thấy nhánh tách ra và nhập lại.¦Merge · The original branch is visible.']);
paint36('ios-icon-gen',/Two Sources, One Output Format/,'Một biểu tượng ở nhiều kích cỡ¦One icon at several sizes','Chạm biểu tượng lớn để đổi nét vẽ. Kiểm tra xem hình có dễ nhận ra ở kích cỡ nhỏ nhất.¦Tap the large icon to switch shapes. Check the smallest copy for legibility.',({s,b,many})=>[
 '<div class="icons36">'+many(4,i=>b('symbol',s.symbol?'✦':'☂','size'+i,'Đổi biểu tượng¦Change icon'))+'</div>','Cùng hình và màu, nhiều cỡ cho ứng dụng.¦One design across app sizes.']);
paint36('issue-review',/Completeness/,'Báo lỗi này có đủ thông tin để thử lại chưa?¦Can someone reproduce this bug?','Bấm vào chỗ trống trong phiếu báo lỗi để bổ sung bằng chứng.¦Fill the missing evidence in this report.',({s,b,L})=>[
 sheet(ink('#128　'+L('Mất giỏ hàng¦Basket disappears'))+'<p>'+L('Mong đợi · Giữ đủ hai món¦Expected · Both items remain')+'</p>'+b('steps',s.steps?'✓ Tải lại trang sau khi chọn 2 món¦✓ Reload after selecting two items':'＋ Cách thử lại¦＋ Steps to reproduce')+b('seen',s.seen?'✓ Giỏ về 0 món¦✓ Basket shows zero':'＋ Kết quả thực tế¦＋ Actual result'),'bug36'),s.steps&&s.seen?'Đủ thông tin để thử lại, chưa xác nhận nguyên nhân.¦Ready to reproduce. Cause unconfirmed.':'Cần thêm bằng chứng.¦Evidence missing.']);
paint36('ito-training',/Managed training is unavailable/,'Có máy rồi có huấn luyện AI được ngay không?¦Is a booked machine enough to train AI?','Bấm vào vé đặt máy để kiểm tra dịch vụ đi kèm theo bản hướng dẫn này.¦Inspect the booking stub to see what this guide supports.',({s,b,L})=>[
 b('peek','GPU　✓　'+L('Đã đặt máy¦Booked')+'<span>'+(s.peek?'⊘':'?')+'</span>','stub36'),s.peek?'Bản này chưa hỗ trợ huấn luyện có quản lý. Không có lượt chạy nào bắt đầu.¦Managed training is unavailable in this version. Nothing started.':'Chưa kiểm tra khả năng huấn luyện.¦Training support not yet checked.']);
paint36('jpa-patterns',/N\+1 Prevention/,'Lấy chi tiết nhiều đơn trong một lần đọc¦Read several orders together','Chạm chồng hóa đơn để gộp lần đọc danh sách và chi tiết.¦Tap the pile to combine the list and detail lookups.',({s,b,L,many})=>[
 b('join',many(4,i=>'<i>№ '+(21+i)+'</i>'),'pile36 '+(s.join?'joined':''),'Gộp lần đọc¦Combine reads')+band36(s.join?20:100,s.join?'1':'1 + 4 = 5'),s.join?'Một lần đọc kèm chi tiết.¦One read includes details.':'Một lần lấy danh sách, thêm bốn lần lấy từng đơn.¦One list read plus four detail reads.']);
paint36('messages-ops',/Resolve the exact thread/,'Hai người cùng tên, bạn đang trả lời ai?¦Two people share a name. Who gets the reply?','Chọn cuộc trò chuyện để kiểm tra câu trước đó. Chỉ soạn nháp trong đúng cuộc trò chuyện.¦Open each conversation to check its context. Draft only in the matching thread.',({m,b,L,choose})=>[
 '<div class="dm36">'+b(0,'An · '+L('Lớp học¦Class'),lite(!m))+b(1,'An · '+L('Đội bóng¦Team'),lite(m))+'<p>'+L(m?'Tối nay ra sân nhé?¦Playing tonight?':'Mai có bài tập không?¦Is homework due tomorrow?')+'</p></div>',m?'Nháp · Hẹn bạn ở sân lúc 7 giờ.¦Draft · Meet at the pitch at seven.':'Lời đáp về sân bóng không phù hợp ở đây.¦A football reply does not fit here.',choose]);
paint36('mle-workflow',/Evaluate Before Promotion/,'Kiểm tra mô hình trên dữ liệu chưa từng thấy¦Test a model on unseen data','Bấm phần dữ liệu giữ riêng để xem kết quả thật sự trên các đơn mới.¦Open the held-out records to see how well the model predicts new orders.',({s,b,L})=>[
 '<div class="hold36">'+stack36(8,()=>true)+b('test',s.test?'✓ ×':'? ?')+'</div>'+band36(s.test?50:100,s.test?'1 / 2':'8 / 8'),s.test?'Chỉ đúng một trong hai đơn mới. Cần xem lại lỗi.¦One of two unseen orders was correct. Inspect errors.':'Đúng hết đơn đã học chưa đủ để quyết định dùng.¦Perfect training results alone are insufficient.']);
paint36('perl-testing',/is_deeply/,'Tìm đúng chỗ sai trong một danh sách¦Locate the exact mismatch in a list','Chạm vào hàng kết quả để so từng phần với giá trị mong đợi.¦Tap the result row to compare each value with the expected list.',({s,b,L})=>[
 '<div class="diff36">'+ink(L('Cần có¦Expected'))+'<span>A</span><span>B</span><span>C</span>'+b('show','Kết quả¦Result')+'<span>A</span><span class="'+(s.show?'wrong':'')+'">D</span><span>C</span></div>',s.show?'Phần tử thứ hai là D, cần B.¦Second item is D instead of B.':'Hai danh sách cùng độ dài.¦The two lists have equal length.']);

paint36('product-lens',/Product Diagnostic/,'Xem ý tưởng qua góc nhìn của khách hàng¦Look at a product through a customer’s eyes','Xoay ống kính trên ý tưởng đặt bàn để nhìn rõ người dùng, vấn đề và cách đo hiệu quả.¦Turn the lens on table booking to reveal the person, the problem and a success measure.',({m,b,L,next})=>[
 b('lens',ink(L(['Ai cần?¦Who?','Vướng gì?¦Pain point?','Đo thế nào?¦How to measure?'][m])),'focus36 lens'+m),['Nhân viên nhận đặt bàn giờ cao điểm.¦Staff handling peak-hour reservations.','Hai người có thể đặt trùng một bàn.¦Two guests can reserve the same table.','Đếm số lần trùng bàn mỗi tuần.¦Count double bookings per week.'][m],next(3)]);
paint36('research-ops',/explicit evidence boundaries/,'Đâu là điều đã kiểm chứng?¦What has actually been verified?','Chạm vào nhận định để xem nó có đi xa hơn bằng chứng trong lịch mở cửa không.¦Inspect each claim against the published hours in this example.',({m,b,L,choose})=>[
 sheet(ink(L('Lịch tuần này · Thứ Hai đến thứ Sáu¦This week · Monday to Friday'))+band36(71,'09:00 – 17:00')+b(0,'Thứ Ba mở cửa¦Open Tuesday',lite(m===0))+b(1,'Chủ nhật cũng mở¦Open Sunday too',lite(m===1)),'hours36'),m?'Chưa có bằng chứng về Chủ nhật.¦No evidence for Sunday.':'Thứ Ba nằm trong lịch đã công bố.¦Tuesday is covered by the schedule.',choose]);
paint36('rust-testing',/Error and Panic Testing/,'Thử cả dữ liệu đúng lẫn lỗi¦Test valid values and errors','Chạm vào số chia để thử trường hợp chia cho 0. Ví dụ kiểm tra chương trình có báo lỗi đúng cách không.¦Change the divisor to test a zero. Check that the program handles the error.',({s,L,b})=>[
 '<div class="calc36">12 ÷ '+b('zero',s.zero?'0':'3')+' = '+ink(s.zero?'?':'4')+'</div>',s.zero?'Đạt · Trả về lỗi thay vì làm chương trình dừng.¦Pass · An error is returned without a crash.':'Đạt · Kết quả đúng bằng 4.¦Pass · Result equals four.']);
paint36('safety-guard',/Freeze Mode/,'Giới hạn nơi được phép chỉnh sửa¦Limit where edits can happen','Chạm từng thư mục. Trong ví dụ, bạn chỉ cho phép chỉnh sửa trong thư mục ảnh.¦Try each folder. Only the photo folder was selected for editing.',({m,b,L,choose})=>[
 '<div class="folders36">'+['Ảnh¦Photos','Hợp đồng¦Contracts','Hóa đơn¦Invoices'].map((x,i)=>b(i,'<i>'+(m===i?(i?'×':'✓'):'')+'</i>'+L(x),lite(i===m))).join('')+'</div>',m?'Ngoài phạm vi. Trợ lý cần dừng lại.¦Out of scope. The assistant should stop.':'Nằm trong phạm vi bạn cho phép.¦Inside your chosen scope.',choose]);
paint36('santa-method',/Independent Dual Review/,'Hai người soát độc lập cùng một bản thảo¦Two independent reviews of one draft','Mở từng phiếu đã niêm phong. Cả hai người đều tự xem bản gốc trước khi đối chiếu.¦Open both sealed reviews. Each reviewer reads the draft independently.',({s,b,L})=>[
 ink(L('Lời mời · Thứ Bảy, 19 giờ¦Invitation · Saturday at seven'))+'<div class="review36">'+[0,1].map(i=>b(i,s[i]?L(i?'Thiếu địa điểm¦Missing venue':'Giờ đã rõ¦Time is clear'):'✉ '+(i+1),lite(s[i]))).join('')+'</div>',s[0]&&s[1]?'Cần thêm địa điểm trước khi gửi.¦Add a venue before sending.':'Hai phiếu độc lập.¦Two independent reviews.']);
paint36('search-first',/Decision Matrix/,'Có cần tự xây bộ chọn ngày?¦Do you need a new date picker?','Mở ngăn tìm kiếm để xem công cụ nào có sẵn trước khi viết thêm.¦Look inside the toolbox before starting a new implementation.',({s,b,L})=>[
 b('look',s.look?'<time>15<br>'+L('Tháng 6¦June')+'</time>':'⌕　'+L('Tìm lịch¦Find calendar'),'date36'),s.look?'Bộ chọn ngày sẵn có đã đủ cho yêu cầu này.¦An existing date picker meets this need.':'Yêu cầu · Chọn một ngày sinh.¦Request · Pick a birth date.']);
paint36('skill-comply',/Prompt Independence/,'Trợ lý có nhớ làm đúng khi không được nhắc?¦Will the assistant follow the rule unprompted?','Chạm vào phần nhắc trong câu để ẩn nó rồi so kết quả thử.¦Remove the reminder from the request to compare example scores.',({s,b,L})=>[
 sheet(ink(L('Tóm tắt bài viết.¦Summarize the article.'))+b('omit',s.omit?'＋ Khôi phục lời nhắc¦＋ Restore reminder':'× Nhớ ghi nguồn.¦× Cite your sources.')+band36(s.omit?60:100,s.omit?'3 / 5':'5 / 5',s.omit?'p':'a'),'prompt36'),s.omit?'Không nhắc · Hai lượt thiếu nguồn.¦No reminder · Two runs missed citations.':'Có nhắc · Cả năm lượt đều ghi nguồn.¦With a reminder · All five cite sources.']);
paint36('tdd-workflow',/write a failing test first/i,'Cho thấy lỗi trước khi sửa¦Show the failure before fixing it','Chạm vào tín hiệu để thử quy tắc miễn phí giao hàng từ 200.000 đồng.¦Tap the signal to test free delivery starting at 200,000 đồng.',({m,L,b,next})=>[
 '<div class="signal36">'+b('cycle',lines36(3,i=>'<i class="'+(m===i?'on':'')+'"></i>'),'','Chuyển bước kiểm tra¦Advance test')+ink(L(['200.000 đ → 15.000 đ','200.000 đ → 0 đ','199.000 đ → 15.000 đ'][m]))+'</div>', ['Lỗi · Đơn vừa đủ mốc vẫn bị tính phí.¦Fail · The threshold order is charged.','Đạt · Đơn vừa đủ mốc được miễn phí.¦Pass · The threshold qualifies.','Dọn cách tính và kiểm tra lại cả hai mốc.¦Refactor and recheck both boundaries.'][m],next(3)]);
paint36('team-builder',/up to five/i,'Tự chọn nhóm trợ lý cho một việc¦Build a team for a single task','Chọn tối đa năm người để cùng đánh giá trang bán hàng. Bấm lại để bỏ chọn.¦Pick up to five reviewers for a shop page. Tap again to remove.',({s,b,L})=>{
 const roles=['Thiết kế¦Design','Nội dung¦Copy','Kiểm thử¦Testing','Tìm kiếm¦Search','Dữ liệu¦Data','Tốc độ¦Speed'],n=roles.filter((_,i)=>s[i]).length;
 return ['<div class="crew36">'+roles.map((x,i)=>b(i,ink(s[i]?'✓':String.fromCharCode(65+i))+L(x),lite(s[i]))).join('')+'</div>',n===5?'Đã đủ năm người. Bỏ chọn một người để thay.¦Five selected. Remove someone to switch.':n+' / 5',k=>{if(s[k]||n<5)s[k]=!s[k]}];
});
paint36('terminal-ops',/Read the failing surface first/,'Tìm dòng đầu tiên giải thích vì sao công việc dừng¦Find the first line that explains a stopped job','Chạm từng dòng nhật ký để tách nguyên nhân khỏi thông báo sau cùng.¦Inspect the log to tell the cause from the final message.',({m,b,L,choose})=>[
 '<div class="term36">'+['Đã mở dự án¦Project opened','Thiếu tệp ảnh bìa¦Cover image missing','Không tạo được trang¦Page build failed'].map((x,i)=>b(i,'0'+(i+1)+'　'+L(x),lite(m===i))).join('')+'</div>',['Thư mục đúng. Xem tiếp bên dưới.¦Correct directory. Keep reading.','Đây là lỗi cần xử lý đầu tiên.¦This is the first actionable error.','Đây là hệ quả. Xem dòng ngay trước đó.¦This is the consequence. Read the previous line.'][m],choose]);
paint36('vue-patterns',/reactivity/i,'Đổi số lượng, tổng tiền tự đổi theo¦Change quantity and the total follows','Bấm cộng hoặc trừ trong giỏ. Chỉ số lượng được nhập, tổng tiền tự tính lại.¦Use the cart controls. Only the quantity is entered. The total updates automatically.',({s,m,L,b})=>[
 sheet(ink(L('Sổ tay · 25.000 đ¦Notebook · 25,000 đ'))+'<div>'+b('minus','−','','Bớt một cuốn¦Remove one')+ink(m+1)+b('plus','＋','','Thêm một cuốn¦Add one')+'</div><hr>'+ink((m+1)*25+'.000 đ'),'cart36'),L('Tổng tiền cho ¦Total for ')+(m+1)+L(' cuốn¦ notebooks'),k=>s.mode=Math.min(8,Math.max(0,m+(k==='minus'?-1:1)))]);
paint36('accessibility',/contrast/i,'Chữ có đủ nổi trên nền trắng?¦Is the text readable on white?','Chạm vào chữ mờ để tăng độ tương phản. Với chữ thường, ví dụ dùng mốc 4,5 trên 1.¦Tap the pale label to increase contrast. The example uses a 4.5 to 1 target for normal text.',({s,b})=>[
 b('black','Đọc phần hướng dẫn¦Read the instructions','contrast36 '+(s.black?'dark':'')),s.black?'12,6 ∶ 1 · Dễ đọc hơn¦12.6 ∶ 1 · Pass':'2,3 ∶ 1 · Chưa đạt¦2.3 ∶ 1 · Low contrast']);
paint36('change-impact',/Map affected code/,'Một thay đổi giá ảnh hưởng tới đâu?¦What else changes when a price changes?','Chạm thẻ giá ở giữa. Những nơi dùng cùng giá phải được kiểm tra cùng nhau.¦Tap the price tag. Watch the places that depend on the same price.',({s,L,b})=>[
 '<div class="impact36">'+ink(L('Kệ hàng¦Shelf')+' · '+(s.up?25:20))+b('up',s.up?'25':'20','tag36')+ink(L('Hóa đơn × 2¦Receipt × 2')+' · '+(s.up?50:40))+'</div>',s.up?'Giá tăng 5, hóa đơn hai món tăng 10.¦Price rises by 5. Two items cost 10 more.':'Cả hai nơi dùng cùng đơn giá.¦Both use the same unit price.']);
paint36('clickhouse-io',/Pre-aggregation/i,'Gộp giao dịch để xem doanh thu theo ngày¦Group sales into daily totals','Bấm các cột để chuyển giữa từng hóa đơn và tổng theo ngày.¦Tap the columns to switch from individual receipts to day totals.',({s,b,L})=>[
 b('sum',(s.sum?[55,65]:[20,35,25,40]).map((x,i)=>'<i style="height:'+x*2.5+'px;--color:var(--'+(i<(s.sum?1:2)?'b':'a')+')">'+x+'</i>').join(''),'sales36','Gộp theo ngày¦Group by day'),s.sum?'Hai ngày · 55 + 65 = 120¦Two days · 55 + 65 = 120':'Bốn hóa đơn · Tổng 120¦Four receipts · Total 120']);
paint36('config-health',/Hook Wiring Audit/,'Tìm đường dẫn trỏ tới tệp đã mất¦Spot a link to a missing file','Bấm vào chỗ đứt để nối lại tệp minh họa, rồi xem kết quả kiểm tra.¦Tap the gap to reconnect the sample file and check the result.',({s,b,L})=>[
 b('plug',ink(L('Khi lưu¦On save'))+'<i></i>'+ink(s.plug?'✓':'×')+'<i></i>check.js','wire36 '+(s.plug?'linked':'')),s.plug?'Đã tìm thấy tệp cần chạy.¦Referenced file found.':'Lệnh khi lưu đang trỏ tới tệp bị thiếu.¦Save action points to a missing file.']);
paint36('configure-ecc',/Collect exactly two choices/,'Chọn nơi áp dụng và mức tự động hóa¦Choose the scope and automation level','Đổi hai vòng chọn để xem trước cài đặt ECC. Đây chỉ là bản xem trước.¦Turn both controls to preview the ECC setup. No settings are applied.',({s,L,b})=>{
 const p=s.place||0,h=s.level||0;
 return ['<div class="knobs36">'+b('place',dial36((p+1)*100/3,L(['Cá nhân¦User','Dự án¦Project','Máy này¦Local'][p])))+b('level',dial36(h*100/3,L(['Tắt¦Off','Nhẹ¦Minimal','Chuẩn¦Standard','Chặt¦Strict'][h])))+'</div>',L(['Mọi dự án của bạn¦All your projects','Chia sẻ trong dự án¦Shared project','Riêng dự án trên máy¦Private to this project'][p])+' · '+L(['Thao tác tay¦Manual','Ít nhắc¦Few reminders','Cân bằng¦Balanced','Nhiều kiểm tra¦More checks'][h]),k=>s[k]=((s[k]||0)+1)%(k==='place'?3:4)];
});
paint36('cost-tracking',/by model, last 7 days/i,'Xem khoản nào chiếm nhiều ngân sách AI nhất¦See which model uses the most budget','Bấm từng lát của biểu đồ mẫu để xem chi phí trong bảy ngày.¦Select a slice to inspect seven days of illustrative costs.',({b,L,m,choose})=>[
 '<div class="cost36">'+[60,25,15].map((n,i)=>b(i,String.fromCharCode(65+i),lite(i===m))).join('')+'</div>',L('Mô hình ¦Model ')+String.fromCharCode(65+m)+' · '+[12,5,3][m]+' / 20 USD · '+[60,25,15][m]+'%',choose]);
paint36('deep-research',/Deep-Read Key Sources/,'Lần từ kết luận về từng nguồn¦Trace a conclusion to individual sources','Mở hai chú thích của báo cáo mẫu. Kiểm tra xem hai nguồn có thật sự đo cùng một thứ.¦Open each reference in this sample report. Are the sources measuring the same thing?',({s,L,b})=>[
 sheet(ink(L('Lượng khách có tăng không?¦Did visits grow?'))+'<p>120 '+b('a','[1]',lite(s.a))+' → 150 '+b('b','[2]',lite(s.b))+'</p>'+(s.a?'<p>[1] '+L('120 khách riêng biệt¦120 individual guests')+'</p>':'')+(s.b?'<p>[2] '+L('150 lượt vào cửa¦150 entries')+'</p>':''),'report36'),s.a&&s.b?'Khách và lượt vào khác nhau. Chưa thể kết luận tăng.¦Guests and visits differ. Growth is unproven.':'Mở nguồn để kiểm tra đơn vị.¦Open the sources to compare units.']);
paint36('delivery-gate',/growth-log stale/,'Vì sao chưa thể báo hoàn tất?¦What keeps this task from being marked complete?','Bấm cuốn sổ còn thiếu ghi chú của công việc phức tạp. Cánh cửa mở khi đủ điều kiện trong ví dụ.¦Update the missing lesson for this complex task. The door opens when the example checks pass.',({s,L,b})=>[
 '<div class="door36 '+(s.log?'ready':'')+'"><i></i>'+b('log',s.log?'✓ Đã ghi bài học¦✓ Lesson logged':'＋ Ghi bài học¦＋ Record lesson')+'</div>',s.log?'Đã đủ điều kiện trong ví dụ.¦The sample checks pass.':'Đã thử xong nhưng còn thiếu bài học.¦Tests passed. The lesson is missing.']);
paint36('design-system',/Generate Design System/,'Gom màu gần giống về một bảng màu chung¦Consolidate near-duplicate interface colors','Chạm nhóm màu xanh để thống nhất màu của ba nút.¦Tap the color strip to unify three buttons.',({s,L,b,many})=>[
 b('unify',many(3,i=>'<i style="background:'+(s.unify?'#2258bd':['#2258bd','#196abc','#464db7'][i])+'">'+L(['Lưu¦Save','Mở¦Open','Gửi¦Send'][i])+'</i>'),'swatch36'),s.unify?'Một màu chính cho cả ba nút.¦One primary color across three buttons.':'Ba sắc xanh khác nhau.¦Three slightly different blues.']);
paint36('django-celery',/Retryable Task/,'Việc nào được làm lại khi mạng chập chờn?¦Which job retries after the network drops?','Bấm lá thư đang chờ để thử lại sau lỗi mạng. Thư đã gửi giữ nguyên.¦Retry the waiting letter after the network recovers. Sent mail stays put.',({b,s,L})=>[
 '<div class="queue36"><span>✓ A</span>'+b('retry',s.retry?'✓ B':'✉ B ↻',lite(s.retry))+'<span>✓ C</span></div>',s.retry?'B đã gửi lại thành công. A và C không bị gửi trùng.¦B succeeded. A and C were not sent twice.':'B tạm hoãn vì mất kết nối.¦B is waiting after a connection error.']);
paint36('frontend-a11y',/Keyboard Navigation/,'Dùng bàn phím có tới được mọi nút không?¦Can the keyboard reach every control?','Chạm phím Tab trong hình để theo dõi vị trí con trỏ qua từng mục.¦Press the illustrated Tab key to follow the focus order.',({m,b,L,next})=>[
 sheet(['Tìm kiếm¦Search','Bộ lọc¦Filter','Giỏ hàng¦Basket'].map((x,i)=>'<span class="'+(m===i?'here':'')+'">'+L(x)+'</span>').join(''),'focusbar36')+b('tab','Tab ⇥','key36'),(m+1)+' / 3',next(3)]);
paint36('godot-testing',/headless check scene/i,'Thử luật tính điểm mà không cần chơi cả màn¦Check scoring without playing the full level','Chạm sao để cộng điểm. Chạm lại cùng ngôi sao để thử xem điểm có bị tính hai lần.¦Collect the star. Tap it again to test whether it scores twice.',({m,b,L,next})=>[
 '<div class="star36">'+ink((m?10:0)+' '+L('điểm¦points'))+b('star','★',m?'spent':'','Thu sao¦Collect star')+'</div>',['Chưa nhặt sao.¦No star collected.','Lần đầu được 10 điểm.¦First pickup adds 10.','Lần hai vẫn 10 điểm. Đạt.¦Still 10 after a second tap. Pass.'][m],next(3)]);
paint36('hookify-rules',/warn.block/i,'Nhắc nhở hay chặn thao tác?¦Warn or stop an action?','Gạt công tắc để chọn cách xử lý khi còn ghi chú thử trong bài viết.¦Flip the switch to decide what happens if a draft contains test notes.',({s,b,L})=>[
 sheet('<p>'+L('Bài viết còn chữ “viết sau”.¦Article still contains “write later”.')+'</p>'+b('block','<i></i>'+L(s.block?'Chặn¦Block':'Nhắc¦Warn'),'switch36 '+(s.block?'strict':''),'Đổi quy tắc¦Switch rule'),'rule36'),s.block?'Dừng để sửa bản nháp.¦Stop for revision.':'Thông báo nhưng cho phép tiếp tục.¦Notify and allow continuation.']);
paint36('ito-inference',/Managed serving is unavailable/,'Máy đã được thuê có nhận yêu cầu AI chưa?¦Can the rented machine serve AI requests?','Chạm cổng dịch vụ để xem giới hạn của bản hướng dẫn này.¦Tap the service port to see what this version supports.',({s,L,b})=>[
 '<div class="socket36">'+ink('GPU ✓')+b('port',s.port?'⊘':'◉','','Kiểm tra dịch vụ¦Check service')+ink('AI')+'</div>',s.port?'Chưa hỗ trợ dịch vụ trả lời tự động. Không có yêu cầu nào được gửi.¦Managed serving is unavailable. No request was sent.':'Có máy và có dịch vụ là hai điều kiện riêng.¦Booking and serving are separate requirements.']);

paint36('knowledge-ops',/1\. Classify/,'Ghi chú nào nên cất ở đâu?¦Where does each note belong?','Chạm vào mẩu giấy để xem nơi lưu phù hợp.¦Tap a slip to find its home.',({s,b,L,many})=>{
 const notes=['Tôi thích câu trả lời ngắn¦I like short replies','Bản mới sắp phát hành¦Upcoming release','Nhóm đã chọn nhà cung cấp¦Team chose a supplier'],homes=['Sở thích cá nhân¦Personal preferences','GitHub + Linear','Hồ sơ dự án + bộ nhớ chung¦Project file + shared memory'];
 return ['<div class="files37">'+many(3,i=>b(i,'<span>'+L(notes[i])+'</span><strong>'+L(homes[i])+'</strong>',lite(s[i])))+'</div>','Tiến độ nằm ở nơi nhóm cập nhật công việc. Sở thích được ghi riêng.¦Progress stays with the team’s work. Preferences are recorded separately.']
});
paint36('nanoclaw-repl',/session branching/,'Thử hướng mới mà vẫn giữ cuộc trò chuyện cũ¦Try a new direction without losing the original chat','Chạm vào điểm rẽ để mở một nhánh trò chuyện.¦Tap the fork to explore a conversation branch.',({m,b,L,next})=>[
 '<div class="fork37"><svg viewBox="0 0 300 100"><path d="M10 25H290"/>'+(m?'<path d="M120 25C155 25 145 78 190 78H290"/>':'')+'</svg>'+b('branch','⑂','', 'Tách nhánh¦Branch')+'<span>'+L('Bản gốc¦Original')+'</span>'+(m?'<em>'+L(['','Nhánh mới¦New branch','Bản tóm tắt¦Summary','↓ .md'][m])+'</em>':'')+'</div>', ['Cả cuộc trò chuyện được lưu lại.¦The session is saved.','Nhánh mới có lịch sử riêng. Chạm tiếp để tóm tắt.¦A separate history. Tap again to condense it.','Đã rút gọn lịch sử. Chạm tiếp để xuất bản sao.¦History condensed. Tap again to export a copy.','Bản sao sẵn sàng để chia sẻ.¦The copy is ready to share.'][m],next(4)]);
paint36('orch-pipeline',/GATE 1/,'Bạn duyệt hai lần trước khi lưu thay đổi¦Two approvals before a change is saved','Mở từng thanh chắn để cho công việc đi tiếp.¦Lift each barrier to let work proceed.',({m,b,L,next})=>[
 '<div class="rail37" style="--pos:'+m*40+'%"><i>◆</i>'+b('go','<span></span>'+L('Duyệt kế hoạch¦Approve plan'),lite(m>0))+b('go2','<span></span>'+L('Duyệt thay đổi¦Approve changes'),lite(m>1))+'</div>', ['Đã tìm hiểu và lập kế hoạch. Chờ bạn duyệt.¦Research and plan ready for approval.','Đã viết bài kiểm tra, thực hiện và rà lại. Bạn xem thay đổi trước khi lưu.¦Tests, implementation and review complete. Inspect changes before saving.','Đã lưu thay đổi đã duyệt. Chạm để làm lại.¦Approved changes saved. Tap to restart.'][m],k=>{if(m===2||k===(m?'go2':'go'))next(3)()}]);
paint36('perl-patterns',/Signatures with defaults/,'Chỉ điền phần bắt buộc, Perl tự điền phần còn lại¦Fill in the required field and Perl supplies the defaults','Chạm vào dòng máy chủ để điền địa chỉ.¦Tap the server field to supply an address.',({m,b,L,next})=>[
 sheet('<div>'+L('Máy chủ *¦Server *')+b('host',m?'db.local':'＋')+'</div><hr>'+L('Cổng kết nối¦Port')+ink(m?'5432':'—')+'<hr>'+L('Thời gian chờ¦Timeout')+ink(m?L('30 giây¦30 seconds'):'—'),'plug37'),m?'Hai giá trị mặc định chỉ được dùng khi bạn bỏ trống.¦Defaults apply only to the two omitted values.':'Thiếu địa chỉ nên chưa thể kết nối.¦A server address is required.',next(2)]);
paint36('perl-security',/validate_sort_field/,'Chỉ sắp xếp theo cột được cho phép¦Only approved columns can sort the list','Chạm tiêu đề cột để thử sắp xếp.¦Tap a column heading to sort.',({m,b,L,choose,many})=>[
 '<table class="sort37"><thead><tr>'+many(3,i=>'<th>'+b(i+1,L(['Tên¦Name','Email','Điểm¦Score'][i])+(m===i+1?(i===2?' ×':' ↑'):''),lite(m===i+1))+'</th>')+'</tr></thead><tbody>'+(m===1?[1,0,2]:m===2?[2,0,1]:[0,1,2]).map(i=>'<tr><td>'+['Mai','An','Tú'][i]+'</td><td>'+['b','c','a'][i]+'@test.vn</td><td>'+[6,8,7][i]+'</td></tr>').join('')+'</tbody></table>',m===3?'Điểm nằm ngoài danh sách cho phép. Yêu cầu bị từ chối.¦Score is outside the allowed list. Request rejected.':'Tên và email đều nằm trong danh sách cho phép.¦Name and email are both approved.',choose]);
paint36('react-testing',/User Interaction with/,'Thử nút bấm như một người dùng thật¦Test a button the way a person uses it','Bấm vào trái tim để kiểm tra cả hình và tên nút.¦Tap the heart to check its appearance and accessible name.',({m,b,L,next})=>[
 '<div class="heart37">'+b('love',m?'♥':'♡','',m?'Bỏ thích¦Unlike':'Thích¦Like')+ink(L(m?'Bỏ thích¦Unlike':'Thích¦Like'))+'</div>',m?'✓ Người dùng thấy tim đỏ và nghe trình đọc màn hình báo “Bỏ thích”.¦✓ A filled heart appears and the screen reader announces “Unlike”.':'Trái tim đang trống. Tên nút là “Thích”.¦The empty heart is named “Like”.',next(2)]);
paint36('rules-distill',/Appears in 2/,'Tìm nguyên tắc lặp lại trong nhiều hướng dẫn¦Find recurring advice across guides','Đánh dấu lời khuyên giống nhau trên hai trang.¦Mark matching advice on both pages.',({s,b,many,L})=>[
 '<div class="mark37">'+many(2,i=>'<article>'+L(i?'Sửa lỗi¦Repair':'Viết tính năng¦Build')+'<hr>'+b(i,'Kiểm tra trước khi lưu¦Test before saving',lite(s[i]))+'<hr><hr></article>')+'</div>',s[0]&&s[1]?'Trùng ở cả hai. Kiểm tra quy tắc hiện có và xin duyệt trước khi thêm.¦Found in both. Check existing rules and seek approval before adding.':'Lời khuyên chỉ xuất hiện một lần sẽ ở lại trong hướng dẫn đó.¦Advice seen only once stays in its guide.']);
paint36('rust-patterns',/Ownership and Borrowing/,'Cho mượn sách khác với tặng sách thế nào?¦What changes when you lend or give away a book?','Chạm lên sách để lần lượt cho mượn, trả và tặng.¦Tap the book to lend, return and give it away.',({m,b,L,next})=>[
 '<div class="lend37" style="--at:'+(m%2?72:22)+'%;--owner:'+(m===3?75:25)+'%">'+b('book','▤','','Cuốn sách¦Book')+'<div>An</div><div>Mai</div><i>'+L('Chủ sách¦Owner')+'</i></div>',['An sở hữu cuốn sách.¦An owns the book.','Mai được đọc, An vẫn là chủ.¦Mai can read it. An still owns it.','Mai trả sách lại cho An.¦Mai returns it to An.','An tặng sách cho Mai và mất quyền dùng bản này.¦An gives Mai ownership and can no longer use this copy.'][m],next(4)]);
paint36('security-scan',/High Findings/,'Phát hiện quyền được cấp thừa¦Spot unnecessary permissions','Chạm công tắc đang sáng để thu hồi quyền thừa trong ví dụ.¦Tap the lit switch to remove an unnecessary permission in this example.',({m,b,L,next})=>[
 sheet(ink(L('Trợ lý đọc tài liệu¦Document reader'))+'<hr>'+L('Đọc tài liệu¦Read documents')+' ✓<hr>'+L('Chạy lệnh trên máy¦Run local commands')+b('permit','<i></i>',m?'off':'','Cho chạy lệnh¦Allow commands'),'switch37'),m?'✓ Đã bỏ quyền thừa trong ví dụ. Cần quét lại để kiểm tra các quyền khác.¦✓ Extra access removed in the example. Rescan for other issues.':'Cảnh báo mức cao. Trợ lý chỉ đọc tài liệu lại có cả quyền chạy lệnh.¦High priority. A document reader can also run commands.',next(2)]);
paint36('vite-patterns',/HMR API/,'Đổi giao diện mà vẫn giữ nội dung đang viết¦Restyle the page without losing a draft','Chạm mẫu màu ngay trong trang để đổi nền.¦Touch a swatch inside the page to repaint it.',({m,b,L,choose,many})=>[
 sheet('<header>● ● ●　 localhost</header><div style="background:'+['#fff1b2','#bfe0ff','#a9f3cf'][m]+'">'+L('Thư chưa gửi¦Unsent message')+'<hr>'+ink(L('Hẹn gặp bạn lúc 5 giờ…¦See you at five…'))+'<br>'+many(3,i=>b(i,['🟡','🔵','🟢'][i],lite(i===m),['Vàng¦Yellow','Xanh dương¦Blue','Xanh lá¦Green'][i]))+'</div>','vite37'),'Vite chỉ thay phần kiểu dáng vừa sửa. Bản nháp vẫn còn nguyên.¦Vite updates just the changed styles. The draft stays intact.',choose]);
paint36('codehealth-mcp',/Interpret scores/,'Sửa xong, mã có dễ bảo trì hơn?¦Is the edited code easier to maintain?','Chạm vào điểm số để thử hai cách sửa.¦Tap the score to compare two edits.',({m,b,L,next})=>[
 b('score',dial36([70,60,80][m],[7,6,8][m]+' / 10'),'health37')+ink(L(['Điểm ban đầu¦Starting score','−1　Nhiều đoạn lặp¦−1　More duplication','+1　Gộp đoạn lặp¦+1　Less duplication'][m])),['Đo trước khi sửa để có mốc so sánh.¦Measure first to establish a baseline.','Điểm giảm. Xem lại phần đã thay đổi trước khi lưu.¦Score fell. Review the edit before saving.','Điểm tăng so với ban đầu. Kiểm tra toàn bộ thay đổi trước khi lưu.¦Score improved. Check the complete change set before saving.'][m],next(3)]);
paint36('content-engine',/Platform Adaptation Rules/,'Một kết quả, ba cách kể¦One finding, three formats','Chạm bài đăng để chuyển từ X sang video ngắn và thư tin.¦Tap the post to switch from X to short video to newsletter.',({m,b,L,next})=>[
 b('post','<small>'+L(['𝕏','▶　00:05','✉　Bản tin¦✉　Newsletter'][m])+'</small>'+ink(L(['Thời gian chờ giảm một nửa.¦Wait time halved.','10 → 5 '+L('phút¦min'),'Vì sao hàng chờ ngắn hơn?¦Why is the wait shorter?'][m]))+(m===1?'<i></i>':L(m?'Thêm một quầy giúp giảm thời gian chờ từ 10 xuống 5 phút.¦Another counter cut the wait from 10 to 5 minutes.':'Thêm một quầy, từ 10 phút còn 5.¦One extra counter. From 10 minutes to 5.')),'post37 p37'+m),['Nêu ngay kết quả quan trọng nhất.¦Lead with the strongest result.','Đưa con số lên hình ngay khi mở đầu.¦Open with a visible result.','Thư có chỗ để giải thích nguyên nhân. Số liệu vẫn giữ nguyên.¦A newsletter can explain why. The figures stay the same.'][m],next(3)]);
paint36('context-budget',/Route by the active harness/,'Xem cuộc trò chuyện còn bao nhiêu chỗ¦Check how much conversation space remains','Chạm tên ứng dụng trên thước đo để xem lệnh tương ứng.¦Tap an app on the gauge to see its command.',({m,b,L,choose})=>[
 '<div class="meter37">'+b(0,'Codex',lite(!m))+b(1,'Claude Code',lite(m))+band36(65,L('Minh họa · Đã dùng 65%¦Example · 65% used'))+ink(m?'/context':'/status')+'</div>','Dùng lệnh này trong ứng dụng để xem mức thực tế. Không cần quét tệp.¦Use this command in your app to see actual usage. No file scan required.',choose]);
paint36('contract-first',/Review the contract diff/,'Hai ứng dụng phải hiểu cùng một đơn hàng¦Two apps need to agree on an order','Chạm tên trường giữa hai bên để thử đổi quy ước.¦Tap the field between the apps to try a contract change.',({m,b,L,next})=>[
 '<div class="join37 '+(m===1?'split':'')+'"><span>'+L('Cửa hàng¦Shop')+'<br>₫ 50 000</span>'+b('field',L(['Giá¦Price','Tổng tiền ?¦Total ?','Tổng tiền ✓¦Total ✓'][m]))+'<span>'+L('Hóa đơn¦Invoice')+'<br>'+(m===1?'—':'₫ 50 000')+'</span></div>', ['Hai bên đọc cùng một trường giá.¦Both apps read the same price field.','Đổi tên làm hóa đơn mất giá. Cần cả hai bên xem xét trước khi đổi.¦Renaming breaks the invoice. Both sides must review the change.','Đã cập nhật hai bên theo quy ước mới và kiểm tra lại hóa đơn.¦Both apps updated from the new contract and the invoice was checked.'][m],next(3)]);

paint36('sprite-stacking',/Every renderer runs/,'Xếp lát ảnh phẳng thành một chiếc xe xoay được¦Stack flat slices into a car you can rotate','Chạm nóc xe để tách lớp. Chạm bóng xe để xoay.¦Tap the roof to separate slices. Tap the shadow to rotate.',({s,b,many,L})=>{
 const parts=many(13,i=>'<i style="--z:'+i+';--w:'+(i<3?156:i<8?176:i<12?88:76)+'px;--h:'+(i<3?84:i<8?78:64)+'px;--tint:'+['#17202e','#273548','#1b2637','#922e17','#f27641','#ff8b51','#f97232','#ff9970','#245571','#285f80','#74b5cb','#96cee5','#ff8247'][i]+'"></i>');
 return ['<div class="car37" style="--spin:'+((s.turn||0)*45)+'deg;--lift:'+(s.spread?13:4)+'px">'+b('spin','↻ '+((s.turn||0)*45)+'°','shadow37','Xoay xe¦Rotate car')+b('slice',parts,'slice37',s.spread?'Ghép lại¦Reassemble':'Tách lớp¦Separate layers')+'</div>',s.spread?'Mỗi lát là một ảnh phẳng. Tất cả xoay quanh cùng một tâm.¦Each slice is flat and turns around the same centre.':'Từ bánh xe lên nóc, mỗi lớp được vẽ cao hơn lớp trước một chút.¦From tyres to roof, each layer is drawn slightly higher.',k=>{if(k==='spin')s.turn=((s.turn||0)+1)%8;else s.spread=!s.spread}]
});
paint36('antialgorithm',/Check before showing/,'Đặt tên quán từ một chi tiết chỉ nơi đó mới có¦Name a café after something only it has','Chạm vào vật màu đỏ trên mái hiên.¦Tap the red object on the awning.',({m,L,b,next})=>[
 '<div class="cafe37"><div></div>'+b('bell','<svg viewBox="0 0 44 55"><path fill="#b82a20" d="M20 6h4v7q12 2 12 17l6 9H2l6-9q0-15 12-17Z"/><circle cx="22" cy="43" r="4" fill="#862321"/></svg>','','Chuông đỏ¦Red bell')+ink(L(m?'Cà phê Chuông Đỏ¦Red Bell Café':'Cà phê Ngon¦Good Coffee'))+'</div>',m?'Chuông đỏ trên hiên là dấu hiệu khách có thể tìm thấy ngay ngoài phố.¦The red bell is a landmark customers can spot from the street.':'Tên này có thể đặt cho bất kỳ quán nào. Tìm chi tiết riêng của quán.¦This name fits any café. Look for a detail unique to this one.',next(2)]);
paint36('visualize',/Interactive.*exploration/,'Biến câu hỏi thành hình có thể thử ngay¦Turn a question into a hands-on explanation','Đặt quả cân ở từng vạch. Khi nào đòn bẩy cân bằng?¦Place the weight at each mark. When does the lever balance?',({m,b,L,many,choose})=>[
 '<div class="lever37"><div style="--tilt:'+[-8,0,8][m]+'deg"><strong>2 kg</strong>'+many(3,i=>b(i,i===m?'1 kg':'＋',lite(i===m),L('Đặt quả cân ở vạch ¦Place weight at mark ')+(i+1)))+'</div></div>', ['Bên trái nặng gấp đôi ở cùng khoảng cách.¦At equal distances the left side is twice as heavy.','Cân bằng! Quả nhẹ cách điểm tựa xa gấp đôi.¦Balanced! The lighter weight is twice as far from the pivot.','Quả nhẹ ở xa hơn nữa nên kéo bên phải xuống.¦Even farther out, the lighter weight pulls the right down.'][m],choose]);
paint36('scrolltide-ai-studio',/Check it down the whole scroll/,'Kéo trang để điều khiển chuyển động¦Scroll the page to drive the motion','Kéo thanh cuộn trong khung hoặc chạm ngọn núi để chuyển cảnh.¦Scroll inside the frame or tap the mountain to advance.',({m,b,L,choose})=>[
 '<div class="peak37" tabindex="0" aria-label="'+L('Trang minh họa¦Example page')+'">'+[0,1,2].map(i=>{let k=(m+i)%3;return b((k+1)%3,'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><rect width="400" height="200" fill="'+['#ed9b82','#8ad9eb','#415782'][k]+'"/><circle fill="#ffebae" r="25" cx="'+[86,200,325][k]+'" cy="'+[112,42,95][k]+'"/><path fill="#4c728c" d="M0 144L90 102L158 136L280 75L400 140V200H0Z"/><path fill="#14364b" d="M-100 200L120 130L250 184L380 139L500 195V210H-100Z" transform="translate('+(-k*26)+' 0)"/></svg>'+ink(L(['Bình minh¦Dawn','Giữa trưa¦Noon','Hoàng hôn¦Dusk'][k])),'','Chuyển cảnh¦Advance')}).join('')+'</div>','Trang thay đổi theo vị trí cuộn. Kiểm tra cả giữa trang để phát hiện chữ bị che.¦The page changes with scroll position. Check the middle too for obscured text.',choose]);
paint36('cartoon-3d-short',/Sound .*lock picture/,'Khớp tiếng nảy với khoảnh khắc bóng chạm đất¦Sync a bounce sound to the instant the ball lands','Chạm đúng khung bóng chạm sàn để đặt tiếng nảy.¦Tap the contact frame to place the sound.',({m,b,L,many,choose})=>[
 '<div class="reel37">'+many(5,i=>b(i+1,'<i style="--h:'+ [59,32,0,26,42][i]+'%"></i><span>'+(m===i+1?'♫':i+1)+'</span>',lite(i+1===m),L('Khung ¦Frame ')+(i+1)))+'</div>',!m?'Phim dọc đã chốt hình. Đến lượt đặt âm thanh.¦The vertical film is locked. Time to add sound.':m===3?'Đúng nhịp! Kiểm tra lại đoạn này trước khi xuất phim.¦In sync! Check the shot again before export.':m<3?'Sớm quá, bóng còn đang rơi.¦Too early. The ball is falling.':'Muộn rồi, bóng đã bật lên.¦Too late. The ball has already bounced.',choose]);

// A 480-unit drawing surface; the actual HTML buttons stay keyboard accessible.
const mint37='#8de3c6',gold37='#ffc58a',blue37='#8dbffd',navy37='#142842',page37='#fff5dc',red37='#ff988f',
 box37=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>',
 dot37=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
 line37=(d,c=blue37,w=3)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-linecap="round" stroke-width="'+w+'"/>',
 txt37=(x,y,text,c=navy37,size=16)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="600" fill="'+c+'">'+text+'</text>',
 move37=(html,k='pop',delay=0)=>'<g class="mov37 '+k+'37" style="animation-delay:'+delay+'ms">'+html+'</g>',
 art37=(name,source,title,hint,render)=>paint36(name,source,title,hint,ctx=>{
 const {L,m,next,many}=ctx;
 const press=(x,y,w,h,label,inside,key='go')=>'<button data-act="'+key+'" type="button" aria-label="'+L(label)+'" style="left:'+x/4.8+'%;top:'+y/2.4+'%;width:'+w/4.8+'%;height:'+h/2.4+'%"><svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+inside+'</svg></button>';
 const [bg,controls,caption,act=2]=render({...ctx,press});
 return ['<div class="draw37"><svg aria-hidden="true" viewBox="0 0 480 240">'+bg+'</svg>'+controls+'</div>',Array.isArray(caption)?caption[m]:caption,typeof act==='number'?next(act):act]
});

art37('csharp-testing',/Parameterized Tests with Theory/,'Thử nhiều địa chỉ trên cùng một ô email¦Try several addresses in one email field','Chạm phong bì để thử địa chỉ tiếp theo.¦Tap the envelope for the next address.',({m,L,press,many})=>[
 box37(60,116,360,60,page37)+txt37(214,152,[L('Để trống¦Empty'),'a','user@example.com','user+tag@example.com'][m])+move37(dot37(385,146,18,m<2?red37:mint37)+txt37(385,153,m<2?'×':'✓',navy37,23),'stamp')+many(4,i=>dot37(210+20*i,203,5,i===m?mint37:'#384f66')),
 press(192,19,96,76,'Đổi email¦Change email',move37(box37(1,5,94,61,gold37)+line37('M2 8L48 42L94 8',navy37),'sway')),
 ['Ô trống bị từ chối đúng như dự kiến.¦Empty input is rejected as expected.','Chỉ có một chữ cái, chưa đủ địa chỉ.¦One letter is not an address.','Địa chỉ đầy đủ được chấp nhận.¦The full address is accepted.','Địa chỉ có dấu cộng cũng hợp lệ trong phép thử này.¦This test accepts the plus tag too.'],4]);
art37('dmux-workflows',/What is dmux/,'Hai trợ lý làm song song trong cùng cửa sổ¦Two assistants work side by side','Chạm vạch chia để mở rồi gộp hai phần việc.¦Tap the divider to split and merge the work.',({m,L,press,many})=>[
 box37(24,20,432,200,'#08192a',15)+many(3,i=>dot37(48+17*i,40,5,[red37,gold37,mint37][i]))+txt37(240,46,'dmux',page37)+many(m===1?2:1,i=>move37(txt37(m===1?136+i*210:240,87,L(m===1?i?'Kiểm tra¦Tests':'Xây tính năng¦Build':'Dự án chung¦Shared project'),mint37)+many(4,j=>box37(53+i*210,106+j*22,(m===1?152:360)-j%3*36,8,m===2&&j%2?gold37:blue37)),'sweep',i*140)),
 press(m===1?218:389,60,44,147,'Chia hoặc gộp¦Split or merge',line37('M22 4V142',mint37)+dot37(22,74,20,mint37)+txt37(22,81,m===1?'⇥':'＋',navy37,20)),
 ['Bắt đầu trong một cửa sổ chung.¦Begin in one shared window.','Mỗi trợ lý có chỗ làm riêng. Xem lại trước khi gộp.¦Each assistant works separately. Review before merging.','Kết quả đã được đưa về cửa sổ chính.¦Results are back in the main window.'],3]);
art37('error-handling',/Fail fast and loudly/,'Dừng đơn sai ngay tại quầy¦Stop an invalid order at the counter','Chạm số lượng âm để sửa đơn.¦Tap the negative quantity to correct it.',({m,L,press,many})=>[
 box37(42,69,396,102,'#314961',48)+many(11,i=>dot37(80+i*32,121,12,'#102031'))+line37('M245 56V184',m?mint37:red37,6)+txt37(240,218,L(m?'Đã nhận đơn¦Accepted':'Số lượng phải lớn hơn 0¦Quantity must be positive'),m?mint37:red37),
 press(m?298:97,73,90,92,'Đổi số lượng¦Adjust quantity',move37(box37(0,0,90,92,gold37)+box37(36,0,18,28,page37)+txt37(45,67,m?'2':'−2',navy37,28),m?'slide':'stamp')),
 ['Chặn ngay tại ô nhập để người mua biết cần sửa gì.¦Flag the problem at the input so the buyer knows what to fix.','Số lượng hợp lệ, đơn mới được chuyển đi.¦Only the corrected order moves on.']]);
art37('fsharp-testing',/order total is always non-negative/,'Đổi cả giỏ hàng, tổng tiền có bao giờ âm?¦Can a different basket ever have a negative total?','Chạm giỏ để thử nhiều tổ hợp giá và số lượng.¦Tap the basket to try new quantities and prices.',({m,L,press,many})=>{
 const q=[3,5,1,4][m],p=[8,4,9,13][m];
 return [box37(270,57,146,132,page37,2)+txt37(343,90,q+' × '+p)+line37('M284 107H402',navy37,1)+move37(txt37(343,147,q*p+' ≥ 0',navy37,24),'stamp')+txt37(343,174,L('Đạt¦Pass'),'#226652'),
 press(56,40,172,150,'Đổi giỏ hàng¦New basket',many(q,i=>move37(dot37(40+i*23,64-i%2*25,21,i%2?gold37:red37),'drop',i*65))+'<path fill="'+mint37+'" d="M6 70H166L145 142H27Z"/>'+many(5,i=>line37('M'+(48+i*19)+' 88v33',navy37,5))),
 'Mỗi lần thay dữ liệu, cùng một điều kiện được kiểm tra lại.¦Different inputs are checked against the same property.',4]});
art37('godot-patterns',/MAX_STACK: int/,'Nhặt thêm vật phẩm khi túi gần đầy¦Pick up items as the bag fills','Chạm đồng xu để thêm vào túi giới hạn 99 xu.¦Tap the coin to add to the 99-coin stack.',({m,L,press,many})=>[
 '<path fill="#966443" d="M157 58Q70 174 151 196H266Q337 170 257 58Z"/>'+line37('M150 61H265',gold37,12)+txt37(207,142,Math.min(97+m,99)+' / 99',page37,24)+many(Math.min(2,m),i=>move37(dot37(184+i*39,35,18,gold37),'stamp'))+txt37(210,225,L('Túi đồ¦Inventory'),page37),
 press(331,84,72,72,'Nhặt xu¦Pick up coin',move37(dot37(36,36,33,gold37)+dot37(36,36,24,'#efaa48')+txt37(36,43,m===3?'↺':'+1',navy37,21),'sway')),
 ['Còn hai chỗ trống.¦Two slots remain.','Túi báo số mới cho màn hình.¦The bag signals the new count to the display.','Đã đủ 99. Thử nhặt thêm một xu.¦Full at 99. Try one more coin.','Số xu vẫn là 99. Chạm để thử lại.¦Still 99. Tap to reset.'],4]);
art37('golang-testing',/^## Table-Driven Tests/,'Một phép cộng qua ba bài thử¦One addition rule, three tests','Chạm từng phép tính để so kết quả với đáp án.¦Tap each sum to compare with its expected result.',({s,L,press,many})=>[
 box37(48,12,384,216,'#134840')+line37('M40 229H440',gold37,7)+txt37(324,46,L('Đáp án¦Expected'),mint37)+many(3,i=>txt37(324,89+i*53,[5,0,-3][i]+(s[i]?'  ✓':''),s[i]?mint37:page37,20)),
 many(3,i=>press(74,57+i*53,160,44,'Tính¦Calculate',box37(0,0,160,44,'#205e54')+move37(txt37(80,29,['2 + 3','0 + 0','−1 − 2'][i]+' = '+(s[i]?[5,0,-3][i]:'?'),page37,19),'slide'),i)),
 [0,1,2].filter(i=>s[i]).length+L('/3 trường hợp đã khớp.¦/3 cases matched.'),null]);
art37('hermes-imports',/Import Rules/,'Giữ cách làm, bỏ thông tin riêng¦Keep the workflow, remove private details','Chạm vào hai chỗ gạch chân trên phiếu bàn giao.¦Tap the two underlined details on the handover.',({s,L,press,many})=>[
 box37(60,28,360,190,page37)+box37(185,13,110,30,gold37)+txt37(240,79,L('Bàn giao ca trực¦Shift handover'),navy37,20),
 many(2,i=>press(85,94+53*i,310,42,'Ẩn chi tiết riêng¦Generalize this detail',move37(txt37(155,25,s[i]?L(i?'Thư mục dự án¦Project folder':'Người trực¦Operator'):i?'/Users/Mai/notes':'@mai_demo')+line37('M45 36H265',s[i]?'#209876':'#c25e42'),'sweep'),i)),
 s[0]&&s[1]?'Đã thay tên và đường dẫn cá nhân. Người khác có thể dùng lại hướng dẫn.¦Personal details replaced. The instructions can travel.':'Tên tài khoản và thư mục riêng chỉ đúng trên máy cũ.¦Account names and local paths belong to the old machine.',null]);
art37('kotlin-testing',/advanceTimeBy\(500\)/,'Thử việc cần chờ mà không phải ngồi đợi¦Test delays without actually waiting','Chạm mặt đồng hồ để tiến nửa giây trong phép thử.¦Tap the dial to advance the test by half a second.',({m,press,many,L})=>[
 box37(278,96,157,50,m===2?mint37:blue37)+txt37(356,127,m===2?L('Đã xong ✓¦Done ✓'):m*500+' ms'),
 press(46,25,190,190,'Tiến thời gian¦Advance time',dot37(95,95,91,page37)+many(12,i=>dot37(95+76*Math.sin(i*Math.PI/6),95+76*Math.cos(i*Math.PI/6),3,navy37))+'<g transform="rotate('+m*180+' 95 95)">'+move37(line37('M95 155V30','#c0512c',4)+dot37(95,35,7,'#c0512c'),'tick')+'</g>'+dot37(95,95,7,navy37)),
 ['Hẹn xong sau một giây.¦Scheduled after one second.','Mới qua nửa thời gian nên chưa trả kết quả.¦Halfway there. No result yet.','Đủ một giây trên đồng hồ thử, kết quả xuất hiện.¦A full test second elapsed. The result appears.'],3]);
art37('mysql-patterns',/### Keyset Pagination/,'Đọc tiếp đúng chỗ đã dừng¦Pick up where you left off','Chạm dấu trang để xem các sản phẩm cũ hơn.¦Tap the bookmark to see older products.',({m,press,many,L})=>[
 box37(81,15,318,207,page37)+many(3,i=>move37(box37(105,36+i*58,49,42,[blue37,gold37,mint37][i])+txt37(240,63+i*58,'#'+(109-3*m-i)+' · 10:0'+(6-2*m-i)), 'slide',i*90)),
 press(324,14,54,83,'Trang tiếp¦Next page','<path fill="#cb5035" d="M0 0H54V82L27 66L0 82Z"/>'+txt37(27,42,m===2?'↺':'↓',page37,24)),
 L('Mốc cuối trang · ¦Last item · ')+(107-3*m)+' · 10:0'+(4-2*m),3]);
art37('nuxt4-patterns',/^## Lazy Loading/,'Chỉ tải bản đồ khi bạn mở nó¦Load the map only when opened','Chạm vào ghim địa chỉ để xem đường.¦Tap the location pin for directions.',({m,press,L})=>[
 box37(60,20,360,200,'#203954')+txt37(240,55,L('Cửa hàng ven hồ¦Lakeside shop'),page37,20)+(m?move37(box37(75,74,330,130,mint37)+line37('M95 75L147 203M200 75L310 203M75 172L405 98',page37,14)+line37('M395 180Q344 140 360 74',blue37,42),'sweep'):txt37(240,191,L('Mở bản đồ¦Show map'),blue37)),
 press(210,83,60,76,'Bản đồ¦Map',move37('<path fill="#db5f4a" d="M30 72Q-25 3 30 2Q85 3 30 72Z"/>'+dot37(30,24,10,page37),'sway')),
 ['Lúc mở trang chỉ cần tải thông tin cửa hàng.¦Only the store details are needed at first.','Đến khi bạn cần tìm đường, phần bản đồ mới được tải.¦The map loads on demand.']]);
art37('orch-build-mvp',/pass-threshold/,'Từ bản yêu cầu đến sản phẩm dùng thử¦From brief to working prototype','Chạm vào bản vẽ để xây thử rồi sửa theo điểm đánh giá.¦Tap the blueprint to build and refine it against the rubric.',({m,press,L,many})=>[
 txt37(363,66,L('Mốc đạt¦Target'),page37)+txt37(363,100,'7 / 10',gold37,24)+move37(txt37(363,162,['—','5 / 10','8 / 10'][m],m===1?red37:mint37,26),'stamp'),
 press(72,15,200,210,'Xây thử¦Build',box37(0,0,200,210,m?page37:'#245380')+many(3,i=>box37(16,23+41*i,168,26,m?(i===2&&m===1?red37:mint37):blue37,3)+txt37(100,42+41*i,L(['Chọn món¦Select','Đặt món¦Order','Nhận phiếu¦Receipt'][i])+(m?i===2&&m===1?' ×':' ✓':'')))+txt37(100,175,L(['Bản yêu cầu¦Brief','Cần sửa¦Revise','Dùng thử¦Try it'][m]),m?navy37:page37)),
 ['Duyệt kế hoạch cho một việc người dùng có thể làm từ đầu đến cuối.¦Approve one complete user journey.','Còn thiếu phiếu xác nhận nên cần sửa và chấm lại.¦Missing receipt. Revise and reassess.','Đã vượt mốc trong ví dụ. Cần bạn duyệt trước khi lưu.¦Above the sample threshold. Approve before saving.'],3]);
art37('python-testing',/Fixture with Setup/,'Mỗi lần thử bắt đầu với dữ liệu sạch¦Each test starts with clean data','Chạm kho dữ liệu để chuẩn bị, thử rồi dọn dẹp.¦Tap the store to prepare, run and clean up.',({m,press,L,many})=>[
 txt37(240,220,L(['Kho trống¦Empty','Dữ liệu mẫu¦Sample data','Đã thử thêm một dòng¦Inserted a test row','Đã đóng kho tạm¦Temporary store closed'][m]),page37),
 press(145,20,190,165,'Thử dữ liệu¦Test data',box37(7,18,176,141,'#365671',20)+many(m===1?2:m===2?3:0,i=>move37(box37(17,117-37*i,156,28,i===2?gold37:mint37),'drop',i*90))+'<ellipse cx="95" cy="22" rx="88" ry="19" fill="'+blue37+'"/>'),
 'Kho thử chỉ tồn tại trong lúc kiểm tra. Thay đổi không ảnh hưởng lần sau.¦The temporary store exists only during the test. Changes do not carry over.',4]);
art37('rails-patterns',/^### Background job shape/,'Gửi lại yêu cầu mà khách chỉ nhận một thư¦Retry a job without sending two emails','Chạm phong bì lần nữa để thử gửi lại.¦Tap the envelope again to retry.',({m,press,L})=>[
 box37(280,57,136,126,'#35546a',24)+box37(294,85,108,16,navy37)+txt37(348,152,L('Thư đến ¦Inbox ')+(m?1:0),page37)+move37(line37('M150 94H275',gold37),'dash')+(m?move37(box37(307,69,82,31,page37)+line37('M307 70L348 91L389 70',navy37),'slide'):''),
 press(58,65,98,64,'Gửi đơn 42¦Send order 42',box37(0,0,98,64,gold37)+line37('M2 3L49 26L96 3',navy37)+txt37(49,51,'#42')),
 ['Chỉ chuyển mã đơn sang hàng chờ gửi thư.¦Only the order ID goes into the queue.','Đơn 42 đã có thư xác nhận.¦Order 42 has a confirmation.','Thử lại cùng đơn, hệ thống nhận ra thư đã gửi và bỏ qua.¦Retry recognized the earlier delivery and skipped it.'],3]);
art37('rails-security',/filter_parameter_logging/,'Che dữ liệu riêng trong nhật ký¦Hide private data in logs','Chạm dòng mật khẩu mẫu để lọc trước khi ghi.¦Tap the sample password to filter it before logging.',({m,L,press,many})=>[
 box37(56,29,368,182,'#081722')+many(3,i=>dot37(79+i*16,49,4,[red37,gold37,mint37][i]))+txt37(240,91,L('10:30 · Đăng nhập¦10:30 · Sign in'),page37)+txt37(240,185,L('10:31 · Đăng xuất¦10:31 · Sign out'),page37),
 press(84,108,312,48,'Lọc mật khẩu¦Filter password',move37(box37(0,0,312,48,m?mint37:red37)+txt37(156,30,L('Mật khẩu · ¦Password · ')+(m?'•••••••':'DEMO')),'sweep')),
 ['Nhật ký ví dụ đang để lộ nội dung ô mật khẩu.¦The example log exposes the password field.','Vẫn thấy sự kiện đăng nhập, giá trị riêng đã được che.¦Sign-in is visible while the sensitive value is hidden.']]);
art37('react-patterns',/derive during render/,'Giỏ hàng đổi, tổng tiền đổi theo¦A total that follows your cart','Chạm từng món để thêm hoặc bỏ khỏi giỏ.¦Tap each item to add or remove it.',({s,press,L,many})=>[
 line37('M56 60H76L101 176H366L397 66',blue37,7)+many(2,i=>dot37(136+i*193,198,12,page37))+move37(txt37(236,45,L('Tổng ¦Total ')+[12,18,25].reduce((v,p,i)=>v+(s[i]?0:p),0)+' k',mint37,25),'stamp'),
 many(3,i=>press(108+i*88,73,78,92,L(['Táo¦Apple','Cam¦Orange','Lê¦Pear'][i]),'<g opacity="'+(s[i] ? 0.36 : 1)+'">'+dot37(39,37,26,[red37,gold37,mint37][i])+line37('M39 13l9 -9',mint37,6)+txt37(39,88,[12,18,25][i]+' k',page37)+'</g>',i)),
 'Mỗi lần hiển thị, React cộng giá của những món đang có trong giỏ.¦React totals just the items currently in the cart on every render.',null]);
art37('redis-patterns',/Cache-Aside \(Lazy Loading\)/,'Tra giá lần hai ngay tại quầy¦Find a price faster the second time','Chạm nhãn giá hai lần và nhìn đường đi.¦Tap the price tag twice and follow the route.',({m,L,press,many})=>[
 box37(188,92,96,112,m?mint37:blue37)+txt37(236,131,L('Quầy¦Desk'))+txt37(236,167,m?'45 k':'—')+box37(346,35,100,169,gold37)+txt37(396,68,L('Kho¦Store'))+many(4,i=>box37(363,83+i*28,66,17,navy37))+(m?move37(line37('M85 104L85 52H236V92'+(m===1?'V17H395V35':''),mint37,4),'dash'):''),
 press(30,108,111,67,'Tra giá¦Look up price','<path d="M0 0H80L110 34L80 66H0Z" fill="'+page37+'"/>'+txt37(45,40,m?'45 k':'?')),
 ['Quầy chưa có bản sao giá.¦No saved price yet.','Lần đầu lấy giá từ kho rồi lưu tạm ở quầy.¦First lookup fetches and saves a copy.','Giá còn hiệu lực nên lần hai không cần về kho.¦The saved price is still valid. No second trip.'],3]);
art37('springboot-tdd',/^## Workflow/,'Đặt bài thử trước khi xây tính năng¦Write the test before building the feature','Chạm đèn để xem lần kiểm tra tiếp theo.¦Tap the signal to advance the test.',({m,L,press,many})=>[
 many(4,i=>txt37(304,60+i*42,L(['Thử và thấy lỗi¦Fail first','Viết vừa đủ¦Make it pass','Dọn lại mã¦Refine code','Đo độ bao phủ¦Measure coverage'][i]),m===i?mint37:'#899eae',18)),
 press(74,10,94,220,'Bước tiếp¦Next step',box37(0,0,94,220,'#091824',27)+many(3,i=>move37(dot37(47,43+i*67,28,i===[0,2,2,1][m]?[red37,gold37,mint37][i]:'#24384b'),'stamp'))+txt37(47,50+[0,2,2,1][m]*67,['×','✓','✓','%'][m],navy37,21)),
 ['Thử đặt đơn khi chưa có chức năng.¦Order test fails before implementation.','Thêm phần cần thiết để đặt được đơn.¦Implement enough to place an order.','Sắp xếp lại bên trong, phép thử vẫn đạt.¦Clean up while keeping tests green.','Xem những phần chưa được kiểm tra.¦Find code the tests missed.'],4]);
paint36('unified-memory',/Recall is evidence/,'Chưa tìm hết hay thật sự không có?¦Incomplete search or no matches?','Chạm cuốn sổ bị kẹt để thử đọc lại.¦Tap the stuck notebook to retry.',({m,b,L,next,many})=>[
 '<div class="shelf38">'+many(5,i=>i===3?b('read',m?'✓':'?',lite(m),'Đọc lại¦Retry'):'<i>✓</i>')+'</div>',m?'Đã đọc đủ 5 sổ trong dự án này và tìm thấy ghi chú ở sổ thứ tư.¦All five books checked. Note found in book four.':'Một sổ chưa đọc được. Chưa thể kết luận ghi chú không tồn tại.¦One book was unreadable. A missing note cannot be assumed.',next(2)]);
paint36('article-writing',/Lead with the concrete/,'Đưa kết quả lên câu đầu¦Lead with the result','Chạm câu được tô màu để đưa nó lên đầu bài.¦Tap the highlighted sentence to lead with it.',({m,L,b,next})=>[
 sheet('<small>'+L('BẢN TIN　/　TUẦN 8¦BULLETIN　/　WEEK 8')+'</small><hr><div style="display:flex;flex-direction:'+(m?'column-reverse':'column')+'"><p>'+L('Nhóm mở thêm một quầy vào giờ trưa.¦The team opened another counter at noon.')+'</p>'+b('lead','Thời gian chờ giảm từ 10 xuống 5 phút.¦Wait time fell from ten to five minutes.','lit')+'</div>','lead38'),
 m?'Đọc câu đầu đã thấy kết quả, câu sau giải thích vì sao.¦The first line gives the result. The next explains it.':'Con số quan trọng đang nằm cuối đoạn.¦The key figure is buried at the end.',next(2)]);
paint36('brand-discovery',/One question at a time/,'Tìm nét riêng của quán qua từng câu hỏi¦Uncover what makes a café different','Chạm lời kể của chủ quán để hỏi sâu hơn.¦Tap the owner’s reply to dig deeper.',({m,L,b,next})=>[
 '<div class="talk38">'+ink(L('Khách quay lại vì điều gì?¦Why do people come back?'))+b('story','Vì quán yên tĩnh.¦It’s quiet.')+(m?ink(L('Yên tĩnh giúp khách làm gì?¦What does the quiet let people do?')):'')+(m===2?b('story','Họ đọc sách suốt buổi sáng.¦They spend the morning reading.','lit'):'')+'</div>',
 ['Mỗi lần chỉ hỏi một điều.¦Ask one question at a time.','Chạm lời kể lần nữa để nghe câu trả lời.¦Tap the reply again for the next answer.','Từ “yên tĩnh” đến “một buổi sáng để đọc sách”.¦From “quiet” to “a morning for reading”.'][m],next(3)]);
art37('django-patterns',/Split Settings Pattern/,'Cùng một trang, hai cách chạy¦One site, two environments','Chạm mái nhà để đổi giữa bản thử và bản công khai.¦Tap the roof to switch environments.',({m,press,L,many})=>[
 box37(111,112,258,102,page37,2)+many(3,i=>box37(140+80*i,132,40,32,blue37))+txt37(240,197,L('Thiết lập chung¦Shared settings')),
 press(81,10,318,104,'Đổi môi trường¦Switch environments',move37('<path d="M0 103L159 0L318 103Z" fill="'+(m?mint37:gold37)+'"/>'+txt37(159,78,L(m?'Công khai¦Public':'Chạy thử¦Local')),'drop')),
 ['Khi thử trên máy, người viết có thể xem lỗi chi tiết.¦Local developers can inspect detailed errors.','Khi đưa lên web, tắt thông tin lỗi chi tiết. Phần chung giữ nguyên.¦The public site hides debug details and shares the base settings.']]);
art37('django-security',/SESSION_COOKIE_HTTPONLY/,'Giữ thẻ đăng nhập ngoài tầm đọc của mã trên trang¦Keep the sign-in cookie out of page scripts','Chạm khóa trên thẻ để bật bảo vệ.¦Tap the lock to protect the cookie.',({m,L,press,many})=>[
 box37(70,37,340,166,blue37,19)+txt37(240,76,L('Thẻ đăng nhập¦Session cookie'),navy37,19)+many(8,i=>dot37(118+i*20,136,6,navy37))+(m?move37(box37(94,108,193,54,navy37)+txt37(190,141,L('Đã che¦Hidden'),page37),'sweep'):''),
 press(306,94,74,84,'Bật khóa¦Toggle lock',line37(m?'M17 43V22A20 20 0 0 1 57 22V43':'M17 43V22A20 20 0 0 1 57 22',navy37,7)+box37(0,35,74,49,m?mint37:gold37)+dot37(37,58,6,navy37)),
 ['Mã chạy trên trang có thể đọc thẻ khi chưa bật tùy chọn này.¦Page scripts can read the unprotected cookie.','Trình duyệt vẫn gửi thẻ theo yêu cầu phù hợp, mã trên trang không đọc được thẻ.¦The browser still sends it on eligible requests but page scripts cannot read it.']]);
art37('docker-patterns',/Stage: production/,'Chỉ đóng gói những gì cần để chạy¦Pack only what the app needs','Chạm nắp thùng để đóng gói bản phát hành.¦Tap the lid to pack the release.',({m,L,press,many})=>[
 box37(116,111,248,113,'#df9853',3)+many(2,i=>box37(130+i*114,127,105,75,page37)+txt37(182+i*114,170,L(i?'Thư viện¦Libraries':'Ứng dụng¦App')))+(!m?move37(box37(155,58,170,44,blue37)+txt37(240,86,L('Dụng cụ xây¦Build tools')),'sway'):''),
 press(104,m?80:10,272,40,'Đóng thùng¦Pack',move37(box37(0,0,272,40,gold37)+box37(113,0,46,40,page37),'drop')),
 ['Dùng công cụ để tạo ứng dụng trước.¦Use build tools to prepare the app.','Bản giao chỉ mang ứng dụng và các phần cần để chạy.¦Only the app and runtime essentials ship.']]);
paint36('docs-governance',/Intent Routing/,'Chọn đúng nơi ghi lại quyết định¦Find the right home for a decision','Chạm gáy từng hồ sơ để xem việc cần làm.¦Tap a folder spine to see where each task goes.',({m,L,b,choose,many})=>[
 '<div class="tabs38">'+many(3,i=>b(i,['Quyết định¦Decision','Mục tiêu¦Goal','Liên kết¦Links'][i],lite(i===m)))+ink(L(['Lưu lý do chọn phương án khó thay đổi¦Record why a lasting decision was made','Đặt thước đo và cách kiểm tra lại¦Define a measure and how to check it','Rà liên kết hỏng mà không sửa tài liệu¦Inspect broken links without editing'][m]))+'</div>',
 ['Lập hồ sơ quyết định để nhóm sau biết bối cảnh.¦Write a decision record to preserve context.','Dùng quy trình thiết kế vòng phản hồi.¦Design a feedback loop.','Dùng chế độ chỉ đọc để rà tài liệu.¦Run the read-only audit.'][m],choose]);
art37('dotnet-patterns',/Prefer Immutability/,'Đổi số tiền mà vẫn giữ bản gốc¦Change the amount without losing the original','Chạm phiếu để tạo bản đã sửa.¦Tap the voucher to make an edited copy.',({m,press,L})=>[
 m?move37(box37(256,59,185,121,mint37)+txt37(349,100,L('Bản mới¦New copy'))+txt37(349,145,'120 USD',navy37,23),'slide'):'',
 press(m?38:148,59,185,121,'Tạo bản sao¦Make a copy',box37(0,0,185,121,page37)+txt37(92,41,L('Bản gốc¦Original'))+txt37(92,86,'100 USD',navy37,23)),
 ['Giá trị đã ghi được giữ nguyên.¦The recorded value stays fixed.','Phiếu mới ghi 120 USD. Phiếu ban đầu vẫn ghi 100 USD.¦The new value is 120 USD. The original remains 100 USD.']]);
art37('frontend-slides',/when content does not fit/,'Chia trang thay vì thu nhỏ chữ¦Split a crowded slide without shrinking type','Chạm phần chữ tràn khỏi màn chiếu.¦Tap the text spilling past the screen.',({m,L,press,many})=>[
 many(m?2:1,i=>move37(box37((m?14:134)+i*235,37,214,128,page37)+line37('M'+((m?9:129)+i*235)+' 36h224',blue37,7)+txt37((m?121:241)+235*i,88,L(i?'Kế hoạch¦Plan':'Kết quả¦Results'),navy37,21)+txt37((m?121:241)+235*i,128,L(i?'Mở thêm 2 quầy¦Add two counters':'Chờ 5 phút¦5 min wait')),'slide',i*90)),
 press(m?251:133,m?38:170,213,m?125:57,'Chia hoặc gộp¦Split or merge',m?box37(0,0,213,125,'transparent'):box37(0,0,213,57,red37)+txt37(106,23,L('Kế hoạch¦Plan'),navy37,21)+txt37(106,46,L('Mở thêm 2 quầy¦Add two counters'))),
 ['Phần kế hoạch nằm ngoài màn hình.¦The plan falls outside the viewport.','Hai trang đều vừa màn hình, chữ vẫn to như cũ.¦Both slides fit and type stays the same size.']]);
art37('golang-patterns',/Make the Zero Value Useful/,'Máy đếm dùng được ngay từ số 0¦A counter ready from zero','Chạm cần gạt để đếm từng lượt khách.¦Tap the lever to count arrivals.',({m,press,many,L})=>[
 box37(96,55,265,143,'#44647b',30)+many(3,i=>box37(118+i*78,84,66,81,navy37)+move37(txt37(151+i*78,143,i===2?m:0,page37,47),i===2?'drop':'pop'))+txt37(228,226,L('Lượt khách¦Visitors'),blue37),
 press(365,32,59,129,'Đếm thêm¦Count',move37(line37('M5 117H32V26',blue37,9)+dot37(32,26,24,gold37),'tick')),
 'Bộ đếm bắt đầu ở 0 và nhận lượt đầu tiên ngay khi bấm.¦The counter starts at zero and can count immediately.',10]);
art37('kotlin-patterns',/1\. Null Safety/,'Khi khách chưa điền tên thì chào ai?¦How do you greet an unnamed guest?','Chạm thẻ tên để điền hoặc bỏ trống.¦Tap the badge to add or remove a name.',({m,press,L})=>[
 line37('M94 10L143 78L205 10',blue37,9)+move37(box37(241,49,196,76,mint37,32)+txt37(339,94,L(m?'Chào Mai!¦Hello Mai!':'Chào bạn!¦Hello there!'),navy37,21),'sweep'),
 press(48,74,191,134,'Đổi tên¦Change name',box37(0,0,191,134,page37)+box37(60,8,71,9,navy37)+txt37(95,61,L('Tên khách¦Guest name'))+txt37(95,101,m?'Mai':'______',navy37,24)),
 ['Thiếu tên thì dùng lời chào chung.¦A missing name gets a fallback greeting.','Đã có tên, lời chào tự dùng tên khách.¦An available name personalizes the greeting.']]);
art37('market-research',/contrarian evidence/,'Doanh số tăng đã đủ để mở rộng chưa?¦Are rising sales enough to expand?','Chạm cột cuối để xem thêm chi phí.¦Tap the last bar to reveal costs.',({m,L,press,many})=>[
 line37('M50 194H430',blue37)+many(4,i=>move37(box37(75+i*89,194-32*(i+1),43,32*(i+1),mint37,2),'grow',i*70))+txt37(131,32,L('Doanh số¦Sales'),mint37)+(m?move37(line37('M96 169L185 145L274 96L363 39',gold37,5)+txt37(286,32,L('Chi phí¦Costs'),gold37),'sweep'):''),
 press(339,48,50,147,'Xem chi phí¦Show costs',box37(0,0,50,147,'transparent')+txt37(24,95,m?'−':'+',navy37,26)),
 ['Số liệu minh họa cho thấy doanh số tăng liên tục.¦Illustrative sales rise every period.','Chi phí đã vượt doanh số. Kiểm tra nguồn và lợi nhuận trước khi mở rộng.¦Costs overtake sales. Verify sources and margins before expanding.']]);
paint36('motion-advanced',/When to use .useSpring/,'Cho công tắc bật có độ nảy¦Give a switch a springy landing','Chạm núm tròn và nhìn lúc nó dừng.¦Tap the knob and watch it settle.',({m,b,next})=>[
 b('spring','<i></i>','spring38 '+(m?'on':''),'Bật hoặc tắt¦Toggle'),
 'Núm di chuyển đến vị trí mới, vượt nhẹ rồi trở lại điểm dừng.¦The knob travels to its new position, overshoots slightly and settles.',next(2)]);
paint36('motion-patterns',/Page transitions, content swaps/,'Đợi trang cũ rời đi rồi hiện trang mới¦One page exits before the next enters','Chạm bưu thiếp để đổi cảnh.¦Tap the postcard to change scenes.',({m,L,b,next})=>[
 b('post',[1-m,m].map((v,i)=>'<span class="'+(i?'enter':'leave')+'" style="background:'+(v?'#233959':'#ffdfa5')+';color:'+(v?'white':'#143452')+'"><strong>'+(v?'☾':'☀')+'</strong>'+L(v?'Đêm xuống¦Nightfall':'Bình minh¦Dawn')+'</span>').join(''),'swap38','Đổi bưu thiếp¦Swap postcard'),
 'Hai dòng chữ không chồng lên nhau vì cảnh sau đợi cảnh trước biến mất.¦Waiting for the exit keeps the captions from overlapping.',next(2)]);
paint36('nestjs-patterns',/forbidNonWhitelisted/,'Chặn phiếu có thông tin ngoài mẫu¦Reject forms with unexpected fields','Gỡ nhãn lạ khỏi phiếu đăng ký.¦Remove the unexpected label from the form.',({m,L,b,next})=>[
 sheet(ink(L('Đăng ký thành viên¦Join the club'))+'<hr>Mai　·　mai@example.org<hr>'+b('tag',m?'✓ Đã nhận¦✓ Accepted':'× Tự cấp quyền quản lý¦× Self-assigned manager',m?'lit':'','Thử lại phiếu¦Toggle extra field'),'permit38'),
 m?'Phiếu chỉ còn hai trường được phép.¦Only the two permitted fields remain.':'Quy tắc chung từ chối cả phiếu nếu có trường lạ.¦The shared rule rejects the form when an extra field appears.',next(2)]);
art37('orch-fix-defect',/poller crashes/,'Sửa bảng thời tiết khi thiếu dữ liệu¦Fix a forecast with missing data','Chạm đám mây để thử mất dữ liệu rồi kiểm tra bản sửa.¦Tap the cloud to reproduce a missing forecast and retest.',({m,L,press})=>[
 box37(65,19,350,202,m===1?'#672f37':'#255370',20)+move37(txt37(240,177,L(['24 °C','× Ứng dụng dừng¦× App crashed','Chưa có dự báo¦Forecast unavailable'][m]),page37,22),'stamp'),
 press(157,39,166,90,'Thử dự báo¦Test forecast',move37(dot37(49,54,29,page37)+dot37(83,39,39,page37)+dot37(122,56,27,page37)+box37(45,51,80,32,page37),'sway')),
 ['Khi có dữ liệu, bảng hiển thị nhiệt độ.¦With data, the panel shows the temperature.','Đã tái hiện đúng lỗi khi nguồn trả về rỗng.¦An empty response reproduces the crash.','Thử lại cùng tình huống, ứng dụng vẫn chạy. Rà soát và duyệt trước khi lưu.¦Same empty response, app stays open. Review and approve before saving.'],3]);
paint36('prisma-patterns',/Only specified fields/,'Chỉ lấy cột cần để in nhãn¦Fetch only the label fields','Chạm tiêu đề cột để thêm hoặc bỏ dữ liệu.¦Tap a column heading to toggle the data.',({s,many,b,L})=>[
 '<div class="cols38">'+many(3,i=>b(i,L(['Tên¦Name','Phố¦Street','Tuổi¦Age'][i])+'<hr>'+(!s[i]?['An','Rose',25][i]:'—'),lite(!s[i])))+'</div>'+sheet('✉　'+['An','Rose',25].filter((x,i)=>!s[i]).join(' · '),'label38'),
 s[2]&&!s[0]&&!s[1]?'Đủ tên và phố, không cần lấy tuổi.¦Name and street are enough. Age stays behind.':'Chọn đúng tên và phố để tránh lấy thừa thông tin.¦Select name and street to avoid fetching extra details.']);
art37('python-patterns',/get_active_users/,'Lọc ra những người đang hoạt động¦Show active people only','Chạm chiếc phễu để lọc danh sách.¦Tap the funnel to filter the list.',({m,press,many,L})=>[
 many(5,i=>m&&i%2?'':move37(dot37(m?151+i*45:84+i*78,57,25,i%2?'#7890a7':mint37)+txt37(m?151+i*45:84+i*78,63,['An','Vy','Hà','Tú','My'][i])+(i%2?'':dot37(m?170+i*45:103+i*78,74,6,'#15aa66')),'slide',i*55))+txt37(240,219,L(m?'3 đang hoạt động¦3 active':'5 thành viên¦5 members'),page37),
 press(174,98,132,92,'Lọc thành viên¦Filter members','<path fill="'+(m?mint37:blue37)+'" d="M0 0H132L81 56V77L52 90V56Z"/>'),
 'Tên hàm nói rõ điều kiện lọc. Người không hoạt động vẫn còn trong danh sách gốc.¦A clear function name describes the filter. The original list stays intact.']);
paint36('roundhouse-x402',/Search the open catalog/,'Tìm dịch vụ trong danh mục công khai¦Search a public service directory','Chạm kính lúp để tìm dịch vụ tra cứu web.¦Tap the lens to find web search services.',({m,b,L,next})=>[
 sheet(b('lens','⌕　'+L(m?'Tìm trên web¦Web search':'Tất cả dịch vụ¦All services'),'lens38')+'<hr>'+['Tìm trên web¦Web search','Dịch văn bản¦Translate text','Tạo ảnh¦Generate images'].slice(0,m?1:3).map(x=>ink(L(x))).join(''),'list38'),
 'Ví dụ chỉ tìm thông tin dịch vụ, chưa gọi dịch vụ hay thanh toán.¦This example looks up services without using or paying for them.',next(2)]);
art37('security-review',/1\. Secrets Management/,'Tách chìa khóa khỏi mã nguồn¦Keep secrets out of source code','Chạm chìa khóa để cất vào nơi lưu riêng.¦Tap the key to store it separately.',({m,press,L,many})=>[
 box37(47,30,166,183,page37)+txt37(130,61,L('Mã nguồn¦Source'))+many(3,i=>box37(68,81+i*17,110-i*18,6,'#8c9fae'))+box37(271,69,165,143,'#3f5e7a')+txt37(354,49,L('Két riêng¦Secret store'),mint37)+(m?txt37(130,173,L('Tên biến¦Variable')):''),
 press(m?310:85,132,91,61,'Cất khóa¦Store key',move37(line37('M32 30H86M77 30V48M64 30V42','#d6932f',10)+dot37(23,30,22,'#d6932f')+dot37(23,30,10,m?navy37:page37),'slide')),
 ['Chia sẻ tệp này sẽ làm lộ chìa khóa mẫu.¦Sharing this file exposes the example key.','Chương trình đọc giá trị khi chạy. Mã nguồn chỉ giữ tên biến.¦The program reads the secret at runtime using its variable name.']]);
art37('skill-stocktake',/Quick Scan Flow/,'Chỉ xem lại những hướng dẫn vừa đổi¦Recheck only changed guides','Chạm kính lúp để so với lần kiểm kê trước.¦Tap the lens to compare against the last inventory.',({m,L,press,many})=>[
 many(6,i=>move37(box37(30+i*72,34,59,86,m&&i!==1&&i!==4?'#36465c':page37,4)+box37(39+i*72,50,39,7,blue37)+box37(39+i*72,65,25,5,blue37)+((i===1||i===4)?dot37(60+i*72,97,9,gold37):''),'pop',i*48)),
 press(199,139,86,85,'So sánh¦Compare',line37('M49 50L79 78',page37,10)+dot37(33,32,31,mint37)+txt37(33,39,m?'2':'?',navy37,23)),
 ['Hai tệp có dấu thay đổi kể từ lần kiểm kê trước.¦Two files changed since the previous inventory.','Chỉ hai tệp được đánh giá lại. Các tệp còn lại dùng kết quả cũ.¦Review just the changes and reuse all other results.']]);
paint36('story-lifecycle',/### 3\. plan-sprint/,'Chia việc đặt vé thành phần vừa sức¦Break ticket booking into manageable work','Chạm từng vé để đưa vào tuần này.¦Tap tickets to schedule them this week.',({s,b,many,L})=>{
 const total=[2,3,5].reduce((a,v,i)=>a+(s[i]?v:0),0);
 return ['<div class="tickets38">'+many(3,i=>b(i,L(['Chọn ghế¦Pick seats','Giữ chỗ¦Reserve','Trả tiền¦Pay'][i])+'<hr>'+[2,3,5][i],lite(s[i])))+'</div>'+band36(Math.min(100,total*20),L('Tuần này · ¦This week · ')+total+'/5',total>5?'p':'a'),total>5?'Vượt sức tuần này. Chạm lại một vé để dời việc.¦Over capacity. Tap a ticket to defer it.':'Đây là kế hoạch mẫu, chưa phải bằng chứng công việc đã xong.¦A sample plan does not prove delivery.']});
paint36('terminal-opener',/Inspect before launch/,'Xem trước cửa sổ lệnh sẽ mở ở đâu¦Preview where a terminal will open','Chạm thanh tiêu đề để xem kế hoạch mở.¦Tap the title bar to inspect the launch plan.',({m,b,L,next})=>[
 sheet(b('peek','● ● ●　 '+L('Cửa sổ lệnh¦Terminal'),'peek38')+'<hr>'+ink(L(m?'Thư mục · Dự án ảnh¦Folder · Photo project':'› _'))+(m?'<p>'+L('Dự phòng · Cửa sổ mặc định¦Fallback · Default terminal')+'</p>':''),'term38'),
 'Chế độ xem trước cho biết thư mục và ứng dụng sẽ dùng. Chưa mở gì trên máy.¦Preview shows the directory and app without launching anything.',next(2)]);
art37('autonomous-loops',/Sequential Pipeline/,'Đưa kết quả việc trước cho việc sau¦Pass each result to the next task','Chạm cuộn giấy để chuyển bản thảo qua từng lượt.¦Tap the roll to pass the draft along.',({m,press,L,many})=>[
 box37(87,18,306,97,'#56718d',21)+box37(110,65,260,16,navy37)+dot37(361,42,7,mint37)+txt37(224,47,L(['Viết nháp¦Draft','Đọc lại¦Review','Sửa bài¦Revise'][m]),page37),
 press(133,73,214,160,'Chuyển bài¦Pass draft',move37(box37(0,0,214,94+m*30,page37,1)+many(3+m,i=>box37(17,15+23*i,159-i%2*26,8,m===1&&i===2?red37:m===2?mint37:blue37)),'grow')),
 ['Lượt đầu tạo bản thảo.¦The first pass produces a draft.','Lượt sau đọc bản thảo và đánh dấu chỗ cần sửa.¦The next pass flags an issue.','Dùng nhận xét để tạo bản sửa.¦The final pass revises from that feedback.'],3]);
art37('backend-patterns',/### Middleware Pattern/,'Kiểm tra thẻ trước khi mở cửa¦Check the pass before opening the door','Chạm thẻ để đi qua cổng.¦Tap the pass to enter.',({m,press,L})=>[
 box37(246,16,174,212,'#436078')+box37(266,35,134,193,m?mint37:navy37)+txt37(333,135,L(m?'Đã vào¦Inside':'Chờ thẻ¦Waiting'),m?navy37:page37)+line37(m?'M267 36L244 16V207L267 227':'M381 127v22',gold37,6),
 press(m?164:49,93,116,75,'Quét thẻ¦Scan pass',move37(box37(0,0,116,75,page37)+box37(0,13,116,14,navy37)+dot37(94,52,11,mint37),'slide')),
 ['Thiếu thẻ, yêu cầu dừng ngay tại cổng.¦Without a pass, the request stops at the gate.','Thẻ hợp lệ trong ví dụ. Yêu cầu được chuyển tới phần xử lý.¦A valid example pass lets the request proceed.']]);
paint36('click-path-audit',/Audit Each Touchpoint/,'Vì sao bấm mở mà bảng lại đóng?¦Why does the panel close right after opening?','Bấm biểu tượng giỏ hàng rồi theo dõi từng thay đổi.¦Tap the cart and follow the changes.',({m,b,L,next})=>[
 sheet(b('cart','🛒　'+L('Giỏ hàng¦Cart'))+'<div class="panel38 phase'+m+'">'+L('Một món trong giỏ¦One item')+'</div>','cart38'),
 ['Bảng đang đóng.¦The panel is closed.','Lệnh thứ nhất mở, lệnh thứ hai đóng ngay. Bấm lại để thử sau khi bỏ lệnh thừa.¦The second action cancels the first. Tap to try without it.','Giờ bảng vẫn mở sau khi bấm.¦The panel now stays open.'][m],next(3)]);
paint36('coding-standards',/Readability First/,'Đặt tên để người sau hiểu ngay¦Choose names others can understand','Chạm hai ký hiệu trong phép tính để đổi tên.¦Tap the two symbols to give them clear names.',({s,b})=>[
 '<div class="math38">'+b('x',s.x?'Giá mỗi vé¦Ticket price':'x',lite(s.x))+' × '+b('y',s.y?'Số vé¦Ticket count':'y',lite(s.y))+' = 150 k</div>',
 s.x&&s.y?'Tên đã nói rõ đây là phép tính tiền vé.¦The names make the ticket calculation clear.':'Biết đáp số nhưng chưa rõ đang tính gì.¦The result is visible but its meaning is unclear.']);
paint36('fastapi-patterns',/username: str = Field/,'Kiểm tra tên ngay khi đăng ký¦Validate a username at sign-up','Chạm phím để thêm từng chữ vào tên.¦Tap a key to type the next letter.',({m,L,b,next,many})=>[
 sheet(ink(L('Tên tài khoản¦Username'))+'<hr>'+many(3,i=>'<span>'+(i<m?'Mai'[i]:'_')+'</span>')+b('type',m===3?'↺':'Mai'[m],lite(m===3),'Gõ tiếp¦Next key'),'keys38'),
 m===3?'Đã đủ ba ký tự. Các trường còn lại vẫn cần kiểm tra.¦Three characters reached. Other fields still need validation.':L('Cần ít nhất ba ký tự. Còn thiếu ¦Minimum three characters. Still needed ')+(3-m)+'.',next(4)]);
paint36('hipaa-compliance',/minimum necessary access/,'Người xếp lịch cần xem những gì?¦What does a scheduler need to see?','Chạm phần ghi chú để che thông tin không cần cho việc xếp lịch.¦Tap the notes to hide details not needed for scheduling.',({m,b,L,next})=>[
 sheet(ink(L('Lịch mẫu · Phòng 3¦Example schedule · Room 3'))+'<hr>09:30　·　#045<br>'+b('mask',m?'▰ ▰ ▰　Đã ẩn¦▰ ▰ ▰　Hidden':'Ghi chú khám · Dữ liệu giả¦Visit notes · Synthetic data',m?'lit':''),'visit39'),
 m?'Vẫn biết giờ và phòng. Cần kiểm tra riêng quyền của người xem.¦Time and room remain. Viewer permissions still require review.':'Trong ví dụ này, ghi chú khám không cần cho việc xếp lịch.¦The example scheduler does not need visit notes.',next(2)]);
paint36('jira-integration',/1\. Testable Requirements/,'Tách yêu cầu Jira thành điều có thể thử¦Turn a Jira ticket into a testable requirement','Chạm từng cụm trong yêu cầu để tìm phép thử.¦Tap each phrase to identify what to test.',({b,L,m,s,choose,many})=>[
 sheet(ink('JIRA　/　SHOP-21')+'<hr>'+many(3,i=>b(i,['Khách đã đăng nhập¦Signed-in shoppers','bấm Lưu¦tap Save','thấy sản phẩm yêu thích¦see a saved item'][i],lite(i===m)))+'<hr>'+ink(L(['Ai được phép lưu?¦Who can save?','Thao tác nào cần thử?¦What should we try?','Cần thấy gì sau đó?¦What should happen?'][m])),'jira39'),
 ['Kiểm tra thêm tình huống khách chưa đăng nhập.¦Also check signed-out shoppers.','Thử bấm hai lần liên tiếp.¦Try two consecutive taps.','Mở lại danh sách và kiểm tra món đó chỉ xuất hiện một lần.¦Reopen the list and check for exactly one item.'][m],choose]);
art37('laravel-patterns',/controllers -> services/i,'Đơn hàng đi qua những ai?¦Who handles an order?','Chạm phiếu gọi món để chuyển việc cho đúng người.¦Tap the order slip to hand it over.',({m,L,many,press})=>[
 box37(14,167,452,53,'#955e41')+many(3,i=>dot37(86+154*i,53,24,gold37)+box37(44+i*154,80,84,86,m===i?mint37:'#47627a',24)+txt37(86+i*154,199,L(['Nhận đơn¦Counter','Tính tiền¦Pricing','Ghi sổ¦Records'][i]),page37)),
 press(51+m*154,93,70,84,'Chuyển phiếu¦Pass order',move37(box37(0,0,70,84,page37,2)+txt37(35,31,'#14')+txt37(35,61,['2 × 8','16','✓'][m]),'slide')),
 ['Quầy tiếp nhận yêu cầu.¦The controller accepts the request.','Bộ phận xử lý áp dụng quy tắc tính giá.¦The service applies the pricing rule.','Phần lưu dữ liệu ghi lại kết quả.¦The model records the result.'],3]);
paint36('laravel-security',/Essential Production Settings/,'Khách nhìn thấy gì khi trang gặp lỗi?¦What do visitors see when a page fails?','Chạm rèm che để ẩn chi tiết nội bộ.¦Tap the screen to hide internal details.',({m,L,b,next})=>[
 sheet('<small>● ● ●　 /shop</small><hr>'+b('curtain',m?'Trang tạm gián đoạn. Vui lòng thử lại.¦Page unavailable. Please try again.':'Lỗi 500 · Tệp nội bộ · Dòng 71¦Error 500 · Internal file · Line 71',m?'shade39':'fault39'),'shop39'),
 m?'Trang công khai ẩn thông tin kỹ thuật. Lỗi gốc vẫn cần xử lý.¦The public page hides technical details. The underlying issue remains.':'Bản thử đang hiện chi tiết lỗi cho khách.¦The preview exposes debugging details.',next(2)]);
paint36('mybatis-patterns',/^## Dynamic SQL/,'Lọc thành viên trong đúng nhóm¦Filter members inside the right team','Chạm dấu xanh để chỉ giữ tài khoản đang hoạt động.¦Tap the green dot to keep active accounts only.',({m,L,b,next,many})=>[
 sheet(ink(L('Nhóm A¦Team A'))+b('status',m?'● Đang hoạt động¦● Active':'● Mọi trạng thái¦● All statuses',lite(m))+'<hr>'+many(4,i=>m&&i===2?'':'<p>'+(i===2?'○　':'●　')+['Mai','An','Tú','Hà'][i]+'</p>'),'team39'),
 'Dù bật hay tắt điều kiện trạng thái, danh sách vẫn chỉ thuộc nhóm A.¦The team condition stays in place with or without the status filter.',next(2)]);
art37('nextjs-turbopack',/Incremental bundler/,'Đổi một góc trang, chỉ dựng lại phần liên quan¦Rebuild just the changed part of a page','Chạm ảnh bìa để thay ảnh và xem phần nào sáng lên.¦Tap the cover and see which area updates.',({m,press,many,L})=>[
 box37(53,15,374,210,page37)+box37(65,27,350,21,navy37)+many(3,i=>box37(70+i*117,162,102,48,blue37)),
 press(70,60,336,90,'Đổi ảnh bìa¦Change cover',move37(box37(0,0,336,90,m?'#384679':'#87daca')+dot37(m?266:65,39,24,m?page37:gold37)+'<path fill="#225270" d="M0 90L94 37L187 73L253 55L336 90Z"/>','sweep')),
 'Phần đầu và danh sách bên dưới được dùng lại. Chỉ ảnh bìa thay đổi trong ví dụ.¦The header and list are reused. Only the cover changes here.']);
art37('nodejs-keccak256',/two algorithms produce different/,'Cùng một chữ, hai dấu nhận dạng khác nhau¦One word, two distinct fingerprints','Chạm chữ hello để so hai kết quả minh họa.¦Tap hello to compare the illustrative results.',({m,press,many,L})=>[
 many(2,i=>txt37(130+i*217,120,['SHA3-256','Keccak-256'][i],page37)+(m?move37(many(22,j=>box37(48+i*217+j*7.5,143,3+(i+j)%4,35+(j*(i+3))%21,i?gold37:mint37,1)),'sweep'):line37('M'+(50+i*217)+' 167h160','#54718b'))),
 press(172,16,136,58,'So sánh¦Compare',box37(0,0,136,58,page37)+txt37(68,37,'hello',navy37,22)),
 ['Dùng cùng đầu vào cho cả hai cách tính.¦Use the same input for both functions.','Hai kết quả khác nhau. Vạch màu chỉ minh họa. Cần chọn đúng tên mà ứng dụng yêu cầu.¦The outputs differ. Bars are illustrative. Match the function required by the app.']]);
paint36('orch-add-feature',/research existing auth libs/,'Thêm cách đăng nhập vào ứng dụng¦Add a sign-in method','Chạm vị trí nút mới để duyệt kế hoạch và xem bản thử.¦Tap the new button location to approve the plan and preview it.',({m,b,L,next})=>[
 sheet(ink(L('Đăng nhập¦Sign in'))+'<hr>'+L('Địa chỉ email¦Email address')+'<hr>'+b('sign',['＋ Thêm cách đăng nhập¦＋ Add sign-in option','Thử tài khoản liên kết¦Test linked account','✓ Đã kiểm tra¦✓ Reviewed'][m],m?'lit':'ghost39'),'login39'),
 ['Rà công cụ có sẵn rồi xin duyệt phương án.¦Check existing tools and approve a plan.','Thử chức năng mới và rà quyền truy cập.¦Test the new option and review access.','Chờ bạn xác nhận trước khi lưu thay đổi.¦Await confirmation before saving the change.'][m],next(3)]);
art37('orch-refine-code',/move in small steps/,'Tách bộ nhận tin, giữ nguyên dự báo¦Separate the receiver and keep the forecast','Chạm ăng-ten để tách bộ nhận tin ra khỏi máy.¦Tap the antenna to separate the receiver.',({m,press,L})=>[
 box37(172,44,244,166,'#6283a5',25)+box37(191,68,205,101,navy37)+txt37(303,132,'24 °C',mint37,36)+txt37(293,195,L('Kiểm tra đạt ✓¦Test passed ✓'),page37)+(m?move37(line37('M74 144Q85 213 171 151',gold37),'dash'):''),
 press(m?28:127,34,98,120,'Tách bộ thu¦Detach receiver',move37(line37('M51 66L19 5M51 66L83 5',page37,6)+box37(10,58,80,61,gold37)+dot37(50,88,13,navy37),'slide')),
 ['Đo kết quả trước khi thay đổi cấu trúc.¦Check the result before rearranging parts.','Kiểm tra lại sau mỗi lần di chuyển. Vẫn 24 °C. Cần duyệt trước khi lưu.¦Retest each move. Still 24 °C. Review before saving.']]);
paint36('plan-orchestrate',/Scope rule/, 'Giao đúng việc kèm đủ chi tiết¦Send a task with its scope intact','Chạm phần còn thiếu trên phiếu giao việc.¦Tap the missing part of the work order.',({m,L,b,next})=>[
 sheet(ink(L('Phiếu 02　/　Sửa lỗi¦Task 02　/　Bug fix'))+'<hr>'+b('scope',m?'Giỏ hàng đóng ngay khi mở¦Cart closes immediately after opening':'＋ Lỗi ở đâu?¦＋ What is broken?',lite(m))+'<hr>'+L(m?'✓ Đủ thông tin để chuyển¦✓ Ready to hand off':'… Tạm giữ¦… On hold'),'slip39'),
 'Chỉ chuyển bước khi công cụ nhận được cả loại việc và mô tả cụ thể.¦A step can be dispatched only if the tool carries both intent and detail.',next(2)]);
art37('platform-factory',/pf project freeze/,'Đóng gói ứng dụng để chạy lại cùng phiên bản¦Package an app for repeatable builds','Chạm kiện hàng để chốt phiên bản, đóng gói và kiểm tra.¦Tap the parcel to pin versions, build and verify.',({m,L,press,many})=>[
 txt37(240,226,L(['Kế hoạch¦Plan','Đã chốt phiên bản¦Versions pinned','Đã đóng gói¦Built','Đã kiểm tra¦Verified'][m]),page37),
 press(121,15,238,177,'Xử lý kiện hàng¦Process parcel',many(3,i=>move37(box37(14+i*9,99-i*39,210-i*18,34,[blue37,gold37,mint37][i])+txt37(119,122-i*39,(m?'v':'~')+[1,3,2][i]+'.0'),'drop',i*70))+(m>=2?line37('M7 6H231V157H7Z',page37,7):'')+(m===3?move37(dot37(192,132,33,mint37)+txt37(192,141,'✓',navy37,30),'stamp'):'')),
 ['Nhận diện dự án và lập kế hoạch.¦Detect the project and plan.','Cố định các phiên bản cần dùng.¦Pin the required versions.','Tạo gói từ các thành phần đã chốt.¦Build from pinned components.','Kiểm tra gói trước khi chạy. Chưa đăng lên mạng.¦Verify before running. Nothing is published.'],4]);
paint36('production-audit',/Evidence Checklist/,'Có bằng chứng nào trước ngày phát hành?¦What evidence supports a release?','Mở từng tờ trong tập hồ sơ để rà bằng chứng mẫu.¦Open each page to inspect the sample evidence.',({s,b,many,L})=>[
 '<div class="audit39">'+many(3,i=>b(i,L(['Thay đổi¦Changes','Kiểm tra¦Tests','Khôi phục¦Recovery'][i])+'<hr>'+L(s[i]?['Đã rà¦Reviewed','Đã đạt¦Passed','Thiếu hồ sơ¦Missing'][i]:'？'),s[i]?i===2?'fault39':'lit':''))+'</div>',
 s[2]?'Còn thiếu bằng chứng khôi phục. Ghi rõ điều chưa xác minh.¦Recovery evidence is missing. Record the uncertainty.':'Chưa xem bằng chứng thì chưa thể kết luận sẵn sàng.¦Readiness requires evidence.']);
paint36('project-flow-ops',/2\. Classify the work/,'Phân loại đề xuất của cộng đồng¦Triage community contributions','Chạm đề xuất trên cùng để xếp vào đúng nơi.¦Tap the top suggestion to route it.',({m,L,b,next})=>[
 b('idea',L(['Đã kiểm tra, đủ điều kiện¦Reviewed and ready','Ý hay, cần viết lại¦Good idea, needs rework','Đã có đề xuất giống hệt¦Exact duplicate','Hữu ích nhưng chưa có lịch¦Useful but unscheduled'][m]),'idea39')+'<div class="bins39">'+['Gộp¦Merge','Làm lại¦Rebuild','Đóng¦Close','Để sau¦Park'].map((x,i)=>ink(L(x),i===m?'chosen':'')).join('')+'</div>',
 ['Có thể gộp độc lập.¦Can be merged independently.','Giữ ý tưởng và thực hiện lại trong dự án.¦Keep the idea and reimplement it.','Đóng bản trùng để tránh làm hai lần.¦Close the duplicate.','Giữ lại cho lần lập kế hoạch tới.¦Park for a future planning round.'][m],next(4)]);
paint36('prompt-optimizer',/Phase 4: Missing Context/,'Viết rõ yêu cầu trước khi nhờ AI¦Give AI a more specific request','Chạm chỗ trống để bổ sung mục tiêu và phạm vi.¦Fill in the gaps to clarify intent and scope.',({s,b,L})=>[
 sheet(L('Hãy ¦Please ')+b('verb',s.verb?'sửa lỗi¦fix':'làm gì?¦do what?',lite(s.verb))+b('where',s.where?'nút Lưu trên điện thoại¦the mobile Save button':'ở đâu?¦where?',lite(s.where)),'brief39'),
 s.verb&&s.where?'Đã xác định lỗi và phạm vi. Còn cần mô tả điều xảy ra khi bấm.¦Task and scope identified. Ask what happens on tap.':'Tách loại việc khỏi nơi cần thay đổi.¦Separate what to do from where to do it.']);
art37('pytorch-patterns',/Device-Agnostic Code/,'Chuyển cả mô hình và dữ liệu sang cùng bộ xử lý¦Move the model and data to the same processor','Chạm khe cắm để thêm hoặc tháo bộ xử lý đồ họa.¦Tap the slot to attach or remove a graphics processor.',({m,L,press,many})=>[
 box37(32,36,416,169,'#156357')+many(7,i=>line37('M164 '+(60+i*19)+'h145','#b5b76b',2))+box37(55,55,128,132,navy37)+txt37(119,84,'CPU',page37)+(!m?move37(txt37(119,120,L('Mô hình¦Model'),gold37)+txt37(119,153,L('Dữ liệu¦Data'),mint37),'slide'):''),
 press(282,54,146,133,'Đổi bộ xử lý¦Switch processor',box37(0,0,146,133,m?navy37:'#357d6c')+txt37(73,31,m?'GPU':'+ GPU',page37)+(m?move37(txt37(73,66,L('Mô hình¦Model'),gold37)+txt37(73,99,L('Dữ liệu¦Data'),mint37),'slide'):'')),
 ['Không có bộ đồ họa phù hợp, cả hai dùng bộ xử lý chính.¦Without a compatible GPU both use the CPU.','Có bộ đồ họa phù hợp, mô hình và dữ liệu cùng chuyển sang đó.¦Both move to the available compatible GPU.']]);
art37('quarkus-patterns',/Event Service Pattern/,'Ghi lại lúc đơn được xác nhận¦Record when an order is confirmed','Chạm con dấu để ghi sự kiện vào sổ.¦Tap the stamp to record the event.',({m,L,press,many})=>[
 box37(35,25,248,189,page37)+many(5,i=>line37('M55 '+(71+i*30)+'h205','#c6c4b9',1))+txt37(159,56,L('Nhật ký đơn hàng¦Order history'))+(m?move37(txt37(155,96,'10:41　·　#28')+txt37(155,126,L('Đã xác nhận ✓¦Confirmed ✓'),'#157250'),'stamp'):''),
 press(314,45,128,134,'Đóng dấu¦Stamp',move37(dot37(64,32,30,gold37)+box37(46,37,36,65,gold37)+box37(5,89,118,30,blue37)+box37(10,119,108,8,mint37),'drop')),
 ['Xác nhận đơn mẫu số 28.¦Confirm sample order 28.','Sổ lưu loại sự kiện, trạng thái, mã đơn và thời điểm xảy ra.¦The log records type, status, order and time.']]);
paint36('quarkus-security',/Role-Based Access Control/,'Ai có thể xem danh sách thành viên?¦Who may view the member list?','Chạm thẻ đeo để đổi vai trò.¦Tap the badge to change roles.',({m,L,b,next})=>[
 '<div class="badge40">'+b('role',L(m?'Quản trị viên¦Administrator':'Thành viên¦Member'),'id40')+sheet(m?'Mai<br>An<br>Lan':L('🔒　Không có quyền xem¦🔒　Access denied'))+'</div>',
 'Trong ví dụ này, chỉ người quản trị được xem toàn bộ danh sách.¦This example restricts the full list to administrators.',next(2)]);
paint36('social-publisher',/Validate before publishing/,'Rà lịch đăng trước khi bài lên mạng¦Check a schedule before posting','Chạm ngày có bài nháp để rà giờ và tài khoản.¦Tap the draft date to inspect the time and account.',({m,b,L,many,next})=>[
 '<div class="calendar40">'+many(7,i=>i===3?b('draft','14<br>●',lite(m),'Rà lịch¦Check schedule'):ink(i+11))+'</div>'+ink(L(m?'✓ 09:00　·　Tài khoản cửa hàng¦✓ 09:00　·　Store account':'Một bài nháp đang chờ kiểm tra¦One draft awaits review')),
 'Đây là lịch mẫu. Kiểm tra lịch không đăng bài.¦This sample schedule check does not publish anything.',next(2)]);
paint36('swiftui-patterns',/Two-way reference/,'Hai nơi cùng điều chỉnh một âm lượng¦Two controls share a single volume','Chạm loa lớn hoặc loa nhỏ. Cả hai cùng đổi.¦Tap either speaker. Both update together.',({m,b,L,next})=>[
 '<div class="sound40">'+[0,1].map(i=>b('speaker'+i, '<svg viewBox="0 0 88 72">'+ '<path fill="#c7dfff" d="M8 23H22L43 5V67L22 49H8Z"/>'+(m?move37(line37('M56 23Q66 36 56 49M67 11Q86 36 67 61',mint37,5),'sweep'):line37('M56 24L78 48M56 48L78 24',red37,5))+'</svg>','',L(i?'Loa phụ¦Secondary speaker':'Loa chính¦Main speaker'))).join('')+'</div>',
 m?'Cùng đọc một giá trị nên cả hai đều báo có tiếng.¦Both read the same value and show sound on.':'Cả hai đang tắt tiếng trong hình minh họa.¦Both are muted in the illustration.',next(2)]);
art37('tasteforge-video',/Keep look/, 'Cùng một cảnh, đổi màu và nhịp cắt¦One scene, different colour and pacing','Chạm mặt trời để đổi cách dựng.¦Tap the sun to change the edit.',({m,press,many,L})=>[
 box37(55,12,370,158,m?'#9dc3fb':'#ffb483')+'<path d="M55 132L153 65L251 130L320 91L425 140V170H55Z" fill="'+(m?'#414d8d':'#894a3e')+'"/>'+many(m?7:3,i=>move37(box37(55+i*(m?53:124),188,m?49:120,35,i%2?blue37:gold37,3),'sweep',i*50)),
 press(205,26,70,70,'Đổi phong cách¦Change style',move37(dot37(35,35,32,m?page37:'#fff3a0'),'sway')),
 ['Tông ấm, ba đoạn dài trên thanh thời gian.¦Warm palette, three long shots.','Tông lạnh, nhiều đoạn ngắn hơn. Chủ thể vẫn giữ nguyên.¦Cool palette, shorter cuts. Same subject.']]);
art37('angular-developer',/Angular Signals/,'Điều chỉnh một phần, cả biểu đồ tự tính lại¦Change one value and the chart recalculates','Chạm phần màu cam để tăng số ghế đã đặt.¦Tap the orange section to book more seats.',({m,L,press})=>[
 txt37(325,100,L('Ghế còn trống¦Seats left'),page37)+move37(txt37(325,153,8-2*m,mint37,38),'stamp'),
 press(25,22,196,196,'Đặt ghế¦Reserve seats',dot37(98,98,86,blue37)+'<circle cx="98" cy="98" r="65" fill="none" stroke="'+gold37+'" stroke-width="44" pathLength="100" stroke-dasharray="'+(m+1)*20+' 100" transform="rotate(-90 98 98)"/>'+dot37(98,98,44,navy37)+txt37(98,106,(m+1)*2+'/10',page37,20)),
 'Chỉ lưu số ghế đã đặt. Số ghế trống luôn được tính từ tổng 10 ghế.¦Only bookings are stored. Seats left are derived from the ten-seat total.',5]);
art37('dashboard-builder',/Cut vanity panels/,'Giữ chỉ số giúp quyết định mở thêm quầy¦Keep metrics that help decide when to open a counter','Chạm ô lượt thích để nhường chỗ cho thời gian chờ.¦Tap likes to give wait time more space.',({m,press,L,many})=>[
 box37(30,26,m?420:250,188,'#203c55')+txt37(m?240:154,62,L('Chờ bao lâu?¦How long is the wait?'),page37)+many(6,i=>move37(box37(55+i*(m?60:34),186-[37,64,50,80,95,108][i],m?42:21,[37,64,50,80,95,108][i],i>3?gold37:mint37,3),'grow',i*40)),
 press(m?327:294,m?29:26,m?116:156,m?36:188,'Đổi chỉ số¦Change metrics',m?txt37(57,25,L('↺ Đặt lại¦↺ Reset'),blue37):box37(0,0,156,188,'#375673')+txt37(78,86,'♥ 1 205',red37,23)+txt37(78,125,L('Lượt thích¦Likes'),page37)),
 ['Lượt thích không cho biết khách đang chờ bao lâu.¦Likes tell us little about the queue.','Biểu đồ cho thấy thời gian chờ tăng về cuối ca.¦The chart now highlights rising waits near the end of the shift.']]);
paint36('defi-amm-security',/Review every user entrypoint/, 'Rà từng nơi tài sản đi vào và đi ra¦Review each route funds can take','Chạm từng hướng để đánh dấu phạm vi cần rà.¦Tap each direction to mark review scope.',({s,b,many,L})=>[
 '<div class="pool40">'+many(3,i=>b(i,['↓　Nạp¦↓　Deposit','⇄　Đổi¦⇄　Swap','↑　Rút¦↑　Withdraw'][i],lite(s[i])))+'</div>'+ink([0,1,2].filter(i=>s[i]).length+L('/3 thao tác đã chọn¦/3 actions selected')),
 'Đây là danh sách phạm vi cần kiểm tra. Đánh dấu đủ chưa chứng minh hệ thống an toàn.¦This marks review scope only. Coverage alone cannot establish safety.']);
art37('flox-environments',/manifest declares packages/,'Mang cùng bộ công cụ sang máy khác¦Bring the same tools to another computer','Chạm tờ danh sách để chuẩn bị máy thứ hai.¦Tap the manifest to prepare the second computer.',({m,many,press,L})=>[
 many(2,i=>box37(10+285*i,51,180,118,'#435d72')+box37(19+285*i,61,162,98,navy37)+line37('M'+(15+285*i)+' 180h170',blue37,7)+txt37(100+285*i,213,L('Máy ¦Machine ')+(i+1),page37)+(!i||m?many(3,j=>move37(box37(32+i*285+j*48,91,38,38,[mint37,gold37,red37][j]),'slide',j*70)):'')),
 press(203,70,74,91,'Dùng danh sách¦Use manifest',box37(0,0,74,91,page37)+many(3,i=>box37(13,21+i*21,48,6,'#47728a'))),
 ['Máy đầu đã có đủ bộ công cụ.¦The first computer has its tools.','Máy thứ hai đọc cùng danh sách để chuẩn bị môi trường tương ứng.¦A shared manifest sets up the matching environment.']]);
paint36('frontend-patterns',/Composition Over Inheritance/,'Ghép thẻ sản phẩm từ các phần nhỏ¦Compose a product card from small parts','Chạm ảnh và dòng giá để thử các cách ghép.¦Tap the picture and price to recompose the card.',({b,s,L})=>[
 sheet(b('pic',s.pic?'＋ Ảnh¦＋ Photo':'<svg viewBox="0 0 240 105">'+box37(0,0,240,105,'#f7e6bc')+line37('M147 30Q208 42 148 72',navy37,9)+box37(74,15,85,73,navy37,16)+line37('M60 92H175',navy37,6)+'</svg>','','Ảnh cốc¦Cup image')+ink(L('Cốc gốm¦Ceramic mug'))+b('price',s.price?'＋ Giá¦＋ Price':'85 000 ₫'),'mug40'),
 'Khung thẻ giữ nguyên dù bạn thêm hay bỏ phần bên trong.¦The frame stays the same as you add or remove content.']);
paint36('gan-style-harness',/3\. Evaluator Agent/,'Một trợ lý làm, một trợ lý dùng thử¦One assistant builds, another tests','Chạm nút Lưu trong bản thử để phát hiện lỗi rồi thử lại.¦Tap Save in the prototype to find a problem and retry.',({m,L,b,next})=>[
 sheet(ink(L('Ghi chú mẫu¦Sample note'))+'<hr>'+L('Hẹn lúc 5 giờ¦Meet at five')+'<br>'+b('save',m===2?'✓ Đã lưu¦✓ Saved':'Lưu¦Save',lite(m===2)),'note40'),
 ['Người kiểm tra thao tác trực tiếp trên ứng dụng.¦The evaluator tries the running app.','Lỗi mẫu phát hiện được, bấm Lưu nhưng chưa có xác nhận. Chạm để thử bản sửa.¦No confirmation after saving. Tap to try the revision.','Đã thấy xác nhận. Cần kiểm tra tiếp dữ liệu có được giữ lại.¦Confirmation visible. Next verify that the data persisted.'][m],next(3)]);
paint36('investor-outreach',/Cold Email Structure/,'Viết thư cho đúng nhà đầu tư¦Write for one specific investor','Chạm câu mở đầu và lời đề nghị để viết cụ thể hơn.¦Tap the opening and ask to make them specific.',({s,b,L})=>[
 sheet(ink(L('✉　Phần mềm cho quán ăn¦✉　Restaurant software'))+'<hr>'+b('who',s.who?'Tôi thấy quỹ đã đầu tư vào phần mềm đặt bàn.¦I saw your fund backed a reservation tool.':'Quỹ của anh chị rất tuyệt.¦Your fund is great.',lite(s.who))+'<p>'+L('12 quán đang thử hệ thống đặt món của chúng tôi.¦12 restaurants are testing our ordering system.')+'</p>'+b('ask',s.ask?'Tôi gửi bản giới thiệu một trang được chứ?¦May I send a one-page overview?':'Mong có dịp trao đổi.¦Let’s connect.',lite(s.ask)),'mail40'),
 'Thư minh họa dùng số liệu giả. Nêu lý do chọn người nhận và một bước tiếp theo.¦Fictional figures. Give a reason for reaching out and one next step.']);
art37('lead-intelligence',/Mutual/, 'Tìm người quen có thể giới thiệu bạn¦Find a mutual contact for an introduction','Chạm người ở giữa để so đường kết nối.¦Tap a mutual contact to compare routes.',({m,press,L,many,choose})=>[
 many(2,i=>move37(line37('M70 120L240 '+(57+i*126)+'L410 120',i===m?mint37:'#4a6275',i===m?5:2),i===m?'dash':'pop')+dot37(70+i*340,120,45,page37)+txt37(70+i*340,126,L(i?'Đối tác¦Partner':'Bạn¦You'))),
 many(2,i=>press(206,23+i*126,68,68,'Xem mối liên hệ¦View contact',dot37(34,34,33,i===m?mint37:blue37)+txt37(34,40,['An','Mai'][i]),i)),
 ['An từng làm cùng cả hai bên. Có thể hỏi An trước khi liên hệ.¦An worked with both parties. Consider asking for an introduction.','Mai chỉ biết đối tác qua một sự kiện. Mối liên hệ này yếu hơn.¦Mai met the partner once, a weaker connection.'],choose]);
art37('loop-design-check',/two levels of feedback/,'Bắn trúng có đúng mục tiêu không?¦Are we aiming at the right target?','Chạm bia để đổi mục tiêu rồi thử lại.¦Tap the target to change the goal and retry.',({m,press,L})=>[
 txt37(240,225,L(m?'Đơn đã giao¦Delivered orders':'Lượt bấm¦Clicks'),page37,20),
 press(142,3,196,196,'Đổi mục tiêu¦Change target',[94,73,53,33,15].map((r,i)=>dot37(98,98,r,i%2?page37:m?mint37:red37)).join('')+move37(line37('M98 98L169 27M139 32L144 52L165 56',navy37,7),'slide')),
 ['Máy có thể tối ưu lượt bấm dù mục tiêu thật là giao hàng.¦A machine can optimize clicks even when delivery matters.','Con người chọn lại điều cần đo. Máy tiếp tục dựa trên mục tiêu đã sửa.¦People choose the right measure. The machine works toward the revised goal.']]);
art37('module-governance',/Separate project-wide/,'Quy tắc áp dụng cho cả nhà hay một phòng?¦Does a rule apply to the house or one room?','Chạm mái nhà hoặc căn phòng để xem phạm vi.¦Tap the roof or room to see its scope.',({m,L,press,many,choose})=>[
 many(3,i=>box37(57+i*124,99,118,118,m&&i!==1?'#3c556b':mint37,2)+box37(91+i*124,145,50,72,navy37,2)),
 press(37,14,405,85,'Cả dự án¦Whole project','<path fill="'+(m?blue37:gold37)+'" d="M0 85L203 0L405 85Z"/>'+txt37(203,63,L('Quy tắc chung¦Shared rules')),0)+press(185,104,110,111,'Một phần¦Local rules',box37(0,0,110,110,'transparent')+txt37(55,28,L('Riêng¦Local')),1),
 ['Quy tắc dự án áp dụng cho mọi phần.¦Project rules apply everywhere.','Quy định riêng chỉ bổ sung cho phòng này. Quy tắc chung vẫn có hiệu lực.¦The room adds its own rules while shared ones still apply.'],choose]);
art37('module-regression',/Propagation rule/,'Đổi cách làm sạch dữ liệu, cần thử lại phần nào?¦What needs retesting after cleanup changes?','Chạm bộ lọc để đổi giữa sửa bên trong và đổi dữ liệu đầu ra.¦Tap the filter to switch between internal and visible changes.',({m,L,press,many})=>[
 many(2,i=>move37(line37('M150 120Q214 120 246 '+(55+i*130)+'H283',m?gold37:blue37),m?'dash':'pop')+box37(282,24+i*130,167,62,m?gold37:'#49647a')+txt37(365,61+i*130,L(i?'07 · Xuất tệp¦07 · Export':'05 · Tổng hợp¦05 · Aggregate'),m?navy37:page37)),
 press(26,64,124,110,'Đổi kiểu sửa¦Change edit type','<path fill="'+mint37+'" d="M0 0H124L80 65V100H44V65Z"/>'+txt37(62,37,'03')),
 ['Chỉ sửa bên trong và kiểm tra đã đạt. Có thể miễn thử lại hai phần sau.¦An internal edit passed its check. Downstream checks may be waived.','Đầu ra thay đổi nên phải kiểm tra cả tổng hợp lẫn xuất tệp.¦Output changed. Check both aggregation and export.']]);
paint36('postgres-patterns',/Index Cheat Sheet/,'Tra cứu kiểu nào thì dùng mục lục đó¦Match the index to the lookup','Chạm từng dòng cần tìm trong sổ.¦Tap a lookup in the catalogue.',({m,L,b,many,choose})=>[
 sheet(many(3,i=>b(i,['Đơn số 28¦Order 28','Có từ “cà phê”¦Mentions “coffee”','Dữ liệu theo tuần¦Weekly records'][i],lite(m===i)))+'<hr>'+ink(['B-tree','GIN','BRIN'][m]),'lookup41'),
 ['Tìm đúng một giá trị bằng mục lục có thứ tự.¦An ordered index can find one exact value.','Tra theo từ để tìm các tài liệu chứa nó.¦Look up a term to find matching documents.','Với dữ liệu xếp theo thời gian, có thể bỏ qua cả vùng ngoài tuần cần tìm.¦Time-ordered records can skip unrelated ranges.'][m],choose]);
art37('react-performance',/CORRECT .*parallel/,'Tải ba phần độc lập cùng lúc¦Load independent sections in parallel','Chạm thanh thời gian để so thời gian chờ.¦Tap the timeline to compare wait times.',({m,L,many,press})=>[
 many(3,i=>txt37(77,58+i*48,L(['Hồ sơ¦Profile','Bài viết¦Posts','Người theo dõi¦Followers'][i]),page37)),
 press(157,27,300,151,'Đổi cách tải¦Change loading order',many(3,i=>move37(box37(m?0:i*97,7+i*48,94,34,[blue37,mint37,gold37][i]),'sweep',m?0:450*i))),
 ['Giả sử mỗi phần mất một giây. Chờ lần lượt mất ba giây.¦One second per section means three seconds in sequence.','Cả ba cùng bắt đầu nên chỉ chờ một giây trong ví dụ.¦All three start together. This example takes one second.']]);
paint36('skill-host-compat',/Canonical skills live/,'Bản gốc đã sửa, bản trong ứng dụng đã theo kịp?¦Did the app copy catch up with the source?','Chạm bản đang cũ để đồng bộ trong ví dụ.¦Tap the stale copy to update it in the example.',({b,m,next,L})=>[
 '<div class="copies41">'+ink(L('Bản gốc¦Original')+'<br>v2')+b('sync','Codex<br>'+(m?'v2':'v1'),lite(m))+ink('Cursor<br>v2')+'</div>',
 m?'Các bản đã khớp. Vẫn cần thử trong từng ứng dụng.¦Copies match. Test in each host as well.':'Ứng dụng có thể đọc từ thư mục riêng, nên sửa bản gốc chưa đủ.¦Some hosts load separate folders and need a manual sync.',next(2)]);
art37('strategic-compact',/Research → Planning/,'Thu gọn ghi chú đúng lúc chuyển việc¦Condense notes at a task boundary','Chạm xấp giấy sau khi tìm hiểu xong.¦Tap the research stack to condense it.',({m,L,press,many})=>[
 txt37(240,225,L(m?'Sẵn sàng lập kế hoạch¦Ready to plan':'Đã tìm hiểu xong¦Research complete'),page37),
 press(124,14,232,188,'Tóm tắt¦Summarize',many(m?1:6,i=>move37(box37(9+i*7,6+i*9,180,132,i===5||m?page37:'#aecad6',4)+many(3,j=>box37(28+i*7,33+i*9+j*26,134-13*j,9,m?'#31907a':'#647e92')),'drop',i*48))),
 ['Giữ chi tiết khi đang làm dở. Đến cuối giai đoạn mới chọn lọc.¦Keep details during active work. Condense at a boundary.','Giữ lại kết luận và việc tiếp theo để dành chỗ cho kế hoạch.¦Keep conclusions and next actions to make room for planning.']]);
art37('taste-application',/real boundaries/,'Cắt đúng lúc cảnh đổi¦Cut where the scene really changes','Chạm vạch cắt để đưa nó đến đầu cảnh biển.¦Tap the cut to align it with the seaside shot.',({m,press,many})=>[
 many(8,i=>box37(13+i*57,66,54,108,i<4?gold37:blue37,2)+(i<4?dot37(40+i*57,103,12,page37):line37('M'+(19+i*57)+' 130q12 -12 23 0t20 0',page37,5))),
 press(m?214:157,20,52,199,'Dời điểm cắt¦Move cut',move37(line37('M26 25V193',red37,5)+dot37(26,24,21,red37)+txt37(26,31,'✂',navy37,22),'slide')),
 ['Cắt giữa hai hình cùng cảnh rồi ghép lại gần như không thấy khác biệt.¦Splitting one continuous shot can leave no visible change.','Đặt mốc tại ranh giới của hai cảnh thật để chọn đoạn theo nhịp.¦Use actual shot boundaries when matching the edit rhythm.']]);
paint36('verification-loop',/Verification Phases/,'Còn thiếu phép kiểm tra nào trước khi bàn giao?¦Which check is missing before handoff?','Chạm dấu đỏ để sửa lỗi mẫu và chạy lại.¦Tap the red mark to fix the sample failure and rerun.',({m,L,b,many,next})=>[
 sheet(many(6,i=>'<div>'+(i===3?b('retry',m?'✓':'×',m?'lit':'fault39','Chạy lại¦Retest'):ink(i<3||m?'✓':'…'))+L(['Tạo bản chạy¦Build','Kiểu dữ liệu¦Types','Quy tắc mã¦Lint','Thử chức năng¦Tests','Rà an toàn¦Security scan','Xem thay đổi¦Review changes'][i])+'</div>'),'proof41'),
 m?'Đã chạy lại và kiểm tra phần thay đổi trong ví dụ.¦Checks repeated and changes reviewed in this example.':'Tạo được bản chạy nhưng một phép thử chưa đạt.¦The build succeeded but a test failed.',next(2)]);
art37('agent-payment-x402',/Per-session budget/,'Một lượt vừa hạn mức, cả phiên có vượt không?¦Does a small charge exceed the session budget?','Chạm đồng xu để thử thêm một lượt 3 điểm.¦Tap the coin to try another three points.',({m,L,press,many})=>[
 txt37(180,70,L('Hạn mức phiên · 10¦Session limit · 10'),page37)+many(10,i=>move37(box37(35+29*i,94,24,52,i<Math.min(m*3,9)?mint37:'#516a80',4),'grow',i*32))+txt37(180,185,Math.min(9,m*3)+' / 10',mint37,23),
 press(356,77,84,84,'Thử thêm lượt¦Try charge',move37(dot37(42,42,40,m===4?red37:gold37)+txt37(42,51,m===4?'↺':'+3',navy37,24),'stamp')),
 m===4?'12 vượt 10 nên lượt cuối bị chặn. Tổng vẫn là 9.¦12 exceeds 10. Last action blocked. Total remains 9.':'Điểm minh họa, không có giao dịch. Mỗi lượt tối đa 3 và cả phiên tối đa 10.¦No real transaction. Example limits are 3 per action and 10 total.',5]);
paint36('cisco-ios-patterns',/rollback path/,'Kiểm tra trước khi thay đổi thiết bị mạng¦Check the device before making changes','Chạm các đèn chưa sáng để kiểm tra từng điều kiện mẫu.¦Tap the unlit indicators to review prerequisites.',({b,s,L,many})=>[
 '<div class="rack41">'+many(3,i=>b(i,(s[i]?'●　':'○　')+L(['Đúng thiết bị¦Device','Bản khôi phục¦Rollback','Lối vào dự phòng¦Backup access'][i]),lite(s[i])))+'</div>',
 'Chỉ minh họa bước chuẩn bị. Không thay đổi cấu hình thiết bị.¦Readiness illustration only. No device configuration changes.']);
paint36('data-scraper-agent',/The Three Layers/,'Từ trang tin đến một dòng trong bảng¦Turn a news item into a spreadsheet row','Chạm mẩu tin mẫu để tóm tắt rồi đưa vào bảng.¦Tap the sample article to summarize and file it.',({m,L,b,next})=>[
 b('clip',L(['TIN ĐỊA PHƯƠNG<br>Thư viện mở thêm hai giờ vào mỗi tối thứ Sáu.¦LOCAL NEWS<br>The library will stay open two extra hours each Friday.','Thư viện · Thứ Sáu · Thêm 2 giờ¦Library · Friday · Two extra hours','Thư viện　│　Thứ Sáu　│　+2 giờ¦Library　│　Friday　│　+2 h'][m]),'clip41 clip41-'+m),
 ['Thu thập bài gốc.¦Collect the source article.','Lấy ra thông tin cần so sánh.¦Extract comparable facts.','Lưu mỗi thông tin vào đúng cột.¦Store each fact in its own column.'][m],next(3)]);
art37('energy-procurement',/Demand charges/,'Cùng lượng điện, khác giờ cao điểm¦Same energy, different peaks','Chạm cột cao để chia tải đều hơn.¦Tap the peak to spread usage out.',({m,L,press,many})=>[
 txt37(240,32,L('Bốn khoảng thời gian bằng nhau¦Four equal time intervals'),page37)+line37('M45 202H435',blue37),
 press(60,42,360,160,'Chia tải¦Spread load',many(4,i=>{const v=m?3:[1,8,2,1][i];return move37(box37(10+i*90,160-16*v,70,16*v,v>3?gold37:mint37,3)+txt37(45+i*90,155-16*v,v,page37),'grow')})),
 ['Tổng 12 đơn vị nhưng có lúc dùng đến 8.¦Total 12 units, peaking at 8.','Tổng vẫn 12, đỉnh còn 3. Hóa đơn có thể tính riêng mức đỉnh.¦Still 12 units, peak 3. Peak demand can be billed separately.']]);
paint36('evm-token-decimals',/Never assume stablecoins/,'Cùng dãy số, dấu phẩy đặt ở đâu?¦Same digits, where does the decimal go?','Chạm tên đơn vị mẫu để đổi số chữ số thập phân.¦Tap the sample unit to change its decimal places.',({m,b,L,next})=>[
 b('units',m?'B · 4':'A · 2','unit41')+ink(L(m?'12,3456¦12.3456':'1 234,56¦1,234.56'),'number41'),
 'Giá trị gốc luôn là 123456. Đọc số chữ số thập phân của từng đơn vị trước khi hiển thị.¦Raw value stays 123456. Read the unit’s decimal places before display.',next(2)]);
art37('homelab-pihole-dns',/How Pi-hole Works/,'Giữ trang tin, chặn tên miền quảng cáo¦Keep the article, block the ad domain','Chạm bộ lọc ở bên trái trang tin.¦Tap the filter to the left of the page.',({m,press,L,many})=>[
 box37(172,17,274,207,page37)+txt37(309,58,L('Tin hôm nay¦Today’s news'),navy37,21)+many(4,i=>box37(194,80+i*15,221-i*13,6,'#708196'))+(m?'':move37(box37(194,149,230,57,gold37)+txt37(309,183,L('Quảng cáo¦Ad')),'pop'))+move37(line37('M105 109H172',mint37),'dash'),
 press(26,69,88,88,'Bật bộ lọc¦Toggle filter',dot37(44,44,42,m?mint37:blue37)+txt37(44,53,m?'✓':'○',navy37,28)),
 ['Bài và quảng cáo đến từ hai tên miền khác nhau.¦The article and ad use different domains.','Tên miền quảng cáo thuộc danh sách chặn. Bài viết vẫn tải.¦The ad domain is on the blocklist. The article still loads.']]);
art37('investor-materials',/Golden Rule/,'Một con số, ba tài liệu phải khớp¦One figure must agree across three documents','Chạm số khách hàng đã xác nhận để sửa các bản lệch.¦Tap the confirmed count to correct mismatches.',({m,L,press,many})=>[
 many(3,i=>move37(box37(22+149*i,104,137,111,page37)+txt37(90+149*i,137,L(['Bài trình bày¦Pitch deck','Tóm tắt¦Memo','Bảng tính¦Model'][i]))+txt37(90+149*i,184,m?120:[100,120,112][i],m||i===1?'#11745b':'#ab3224',27),'drop',i*65)),
 press(116,14,248,64,'Đồng bộ số liệu¦Sync figures',box37(0,0,248,64,mint37)+txt37(124,38,L('120 khách hàng¦120 customers'))),
 ['Ví dụ có hai tài liệu ghi sai số khách.¦Two documents disagree with the sample source.','Cả ba cùng dùng số liệu đã xác nhận.¦All three use the confirmed figure.']]);
paint36('marketing-campaign',/Phase 2: Positioning/,'Từ danh sách tính năng đến một lợi ích rõ ràng¦Turn a feature list into one clear benefit','Chạm cụm từ trên áp phích để viết lại cho người mua.¦Tap the poster headline to write for the customer.',({m,b,L,next})=>[
 b('poster','<small>'+L('BỮA TRƯA　/　12:00¦LUNCH　/　12:00')+'</small>'+ink(L(m?'Đặt trước, đến trưa chỉ việc lấy cơm.¦Order ahead and pick up lunch without the wait.':'Có thực đơn, tìm kiếm, đặt món và hẹn giờ.¦Menus, search, ordering and scheduling.')),'poster42'),
 m?'Người bận giờ trưa biết ngay đặt trước giúp họ tiết kiệm thời gian.¦Busy lunch customers see how ordering ahead saves time.':'Người đọc mới biết có những chức năng gì.¦The headline only lists features.',next(2)]);
paint36('motion-foundations',/Choosing a duration/,'Nút phản hồi nhanh, nội dung mở chậm hơn¦Fast button feedback, gentler expansion','Chạm dấu cộng để so hai nhịp ngay trên hình.¦Tap the plus to compare both timings.',({m,b,L,next})=>[
 sheet(b('expand',m?'−':'+','plus42','Mở chi tiết¦Toggle details')+ink(L('Chi tiết chuyến đi¦Trip details'))+(m?'<p>'+L('08:15　·　Ga trung tâm¦08:15　·　Central station')+'</p>':''),'trip42'),
 'Biểu tượng đổi ngay khi bấm. Nội dung có thêm thời gian để mở ra.¦The icon changes promptly. The details take longer to unfold.',next(2)]);
paint36('product-capability',/Restate the capability/,'Người dùng sẽ làm được gì?¦What becomes possible for the user?','Điền hai chỗ trống trong lời hứa sản phẩm.¦Complete both gaps in the product promise.',({s,L,b})=>[
 sheet(b('who',s.who?'Người bán¦Sellers':'Ai?¦Who?',lite(s.who))+L(' có thể ¦ can ')+b('do',s.do?'xem đơn chưa gửi¦see unshipped orders':'làm gì?¦do what?',lite(s.do))+L(' để kịp giao hôm nay.¦ to ship on time today.'),'promise42'),
 s.who&&s.do?'Đã rõ người dùng và kết quả. Giờ chốt đơn vẫn cần xác nhận.¦The user and outcome are clear. The cutoff time is still unknown.':'Bắt đầu từ người dùng và kết quả họ cần.¦Start with the user and desired outcome.']);
art37('taste-distillation',/Chroma by luminance zone/,'Màu phim nằm ở vùng sáng hay vùng tối?¦Where does the colour live in a frame?','Chạm từng vùng trên khung hình để lấy mẫu màu.¦Tap the shadows, midtones or highlights to sample colour.',({m,L,press,many,choose})=>{
 const tones=['#324a72','#af8172','#ffe49c'];
 return [move37(dot37(401,109,46,tones[m])+txt37(401,186,L(['Vùng tối¦Shadows','Trung gian¦Midtones','Vùng sáng¦Highlights'][m]),page37),'stamp'),
 many(3,i=>press(32+94*i,30,94,170,['Vùng tối¦Shadows','Trung gian¦Midtones','Vùng sáng¦Highlights'][i],box37(0,0,94,170,tones[i],0)+(m===i?dot37(47,85,13,page37)+dot37(47,85,9,navy37):''),i)),
 'Đo từng vùng giúp giữ bóng xanh và nắng vàng mà không nhuộm cả ảnh cùng màu.¦Separate measurements preserve cool shadows and warm highlights.',choose]});
art37('terraform-patterns',/thin root modules/,'Một thiết kế mạng dùng cho hai môi trường¦Reuse one network design in two environments','Chạm bản vẽ để xem hai nơi dùng chung thiết kế.¦Tap the blueprint to see its two uses.',({m,press,L,many})=>[
 many(2,i=>box37(274,14+i*115,188,95,'#345574')+txt37(368,42+i*115,L(i?'Chính thức¦Production':'Thử nghiệm¦Test'),page37)+(m?move37(line37('M165 120L274 '+(63+115*i),mint37)+many(i+2,j=>dot37(330+j*35,76+i*115,12,mint37)),'slide',i*140):'')),
 press(20,60,146,120,'Dùng thiết kế¦Reuse design',box37(0,0,146,120,'#24628d')+line37('M32 82L73 25L114 82Z',page37)+many(3,i=>dot37(32+i*41,i===1?25:82,10,gold37))),
 ['Phần dùng chung nằm trong một bản thiết kế.¦Shared logic lives in one module.','Mỗi nơi truyền thông số riêng. Hình chỉ minh họa, không tạo tài nguyên.¦Each environment supplies its own settings. No resources created.']]);
paint36('test-collaboration',/Responsibility Boundary/,'Ghi kết quả thử ở đâu để cả nhóm cùng tìm được?¦Where should the team record test results?','Chạm nhãn hồ sơ để xem từng nơi lưu gì.¦Tap each record to see its responsibility.',({m,L,b,many,choose})=>[
 sheet(ink('TEST-17')+'<hr>'+many(3,i=>b(i,['Yêu cầu¦Spec','Sổ kiểm tra¦Registry','Lịch sử¦History'][i],lite(i===m)))+'<hr>'+L(['Mỗi đơn chỉ tạo một vé.¦One ticket per order.','Thử nhấn hai lần · Đạt · Có ảnh đối chiếu¦Double tap · Passed · Screenshot attached','14:05 · Từ chưa đạt sang đạt¦14:05 · Failure changed to pass'][m]),'records42'),
 'Cùng một mã nối tiêu chí, bằng chứng và lịch sử để tránh sao chép cả hồ sơ.¦A shared ID connects criteria, evidence and history without duplicating records.',choose]);
paint36('visa-doc-translate',/Page 2: Display the English/,'Giữ bản gốc ngay cạnh bản dịch¦Keep the original alongside the translation','Chạm góc trang để lật sang bản dịch và so ngày tháng.¦Tap the page corner to compare dates across the translation.',({m,b,L,next})=>[
 b('page','<small>'+L(m?'Trang 2 · Bản dịch tiếng Anh¦Page 2 · English translation':'Trang 1 · Bản gốc¦Page 1 · Original')+'</small><hr>'+ink(L(m?'Ngày cấp đã dịch¦Date of issue':'Ngày cấp¦Original issue date'))+'<p>15 / 08 / 2025</p>↗','page42'),
 'Ví dụ rút gọn. Ảnh được xoay đúng chiều, đọc chữ rồi dịch. Đối chiếu ngày và số ở cả hai trang.¦Simplified example. Orient, read and translate the document. Check dates and numbers on both pages.',next(2)]);
art37('agentic-engineering',/Eval-First Loop/,'Thêm tính năng có làm hỏng việc cũ?¦Does a new feature break an old one?','Chạm bản thử để so hai phép kiểm tra qua từng lần sửa.¦Tap the build to compare both checks across revisions.',({m,L,press,many})=>[
 many(2,i=>txt37(136,75+i*86,L(i?'Vẫn mở được tệp cũ¦Open old files':'Xuất được PDF¦Export PDF'),page37)+move37(dot37(276,70+i*86,27,m===i?red37:mint37)+txt37(276,78+i*86,m===i?'×':'✓',navy37,24),'stamp',i*100)),
 press(338,82,110,70,'Thử bản kế¦Next revision',box37(0,0,110,70,blue37)+txt37(55,42,'v'+(m+1)+' →')),
 ['Chưa xuất được PDF. Tệp cũ vẫn mở được.¦No PDF export yet. Old files open.','Có thể xuất PDF nhưng tệp cũ không mở được nữa.¦PDF export works but old files fail.','Thử lại cả hai, chức năng mới và cũ đều hoạt động.¦Retested both. New and old features work.'],3]);
art37('codebase-onboarding',/Phase 2: Architecture Mapping/,'Lần theo một đơn hàng trong ứng dụng¦Trace an order through an unfamiliar app','Chạm cửa hàng, quầy hoặc kho để xem phần tương ứng.¦Tap the store, counter or stockroom to map the app.',({m,L,press,many,choose})=>[
 box37(17,56,446,144,'#445f72')+many(16,i=>box37(16+i*28,34,28,46,i%2?page37:red37,4)),
 many(3,i=>press(32+i*143,93,127,94,['Cửa hàng¦Shop','Quầy¦Desk','Kho¦Storage'][i],box37(0,0,127,94,m===i?mint37:navy37)+move37(txt37(64,53,L(['Cửa hàng¦Storefront','Quầy¦Counter','Kho¦Stockroom'][i]),i===m?navy37:page37),'pop'),i)),
 ['Giao diện nhận yêu cầu đặt hàng.¦The interface takes the order.','Phần xử lý kiểm tra đơn và tính giá.¦The service checks the order and price.','Kho dữ liệu lưu đơn để có thể tìm lại.¦The database stores the order for later.'],choose]);
const oldLearning37=/DEPRECATED.*continuous-learning-v2/i;
add('continuous-learning',oldLearning37,({t})=>[t('Hướng dẫn này đã được thay thế','This guide was replaced'),t('Bản mới học riêng theo từng dự án.','The newer version learns within each project.'),'<a class="df7-next" href="#anatomy/'+encodeURIComponent('community:gh:affaan-m/everything-claude-code#skills/continuous-learning-v2/SKILL.md')+'">'+t('Xem cách bản 2 hoạt động','Explore version 2')+' →</a>',oldLearning37]);
art37('continuous-learning-v2',/Auto-promotion criteria/,'Khi nào một thói quen có thể dùng chung?¦When can a habit carry across projects?','Chạm dự án thứ hai để thêm bằng chứng cho cùng một thói quen.¦Tap the second project to gather more evidence for the same habit.',({m,L,press})=>[
 box37(46,57,170,117,blue37)+txt37(131,101,L('Dự án A¦Project A'))+txt37(131,144,'90%',navy37,23)+txt37(240,217,L(['Một dự án¦One project','Trung bình 70%¦Average 70%','Trung bình 85%¦Average 85%'][m]),page37),
 press(264,57,170,117,'Thêm bằng chứng¦Add evidence',box37(0,0,170,117,m===2?mint37:gold37)+txt37(85,44,L('Dự án B¦Project B'))+move37(txt37(85,87,['＋','50%','80%'][m],navy37,23),'stamp')),
 ['Mới gặp trong một dự án, giữ lại ở đó.¦Seen in one project. Keep it local.','Đã gặp ở hai nơi nhưng độ tin cậy trung bình dưới 80%.¦Two projects but average confidence is below 80%.','Cùng thói quen, đủ hai dự án và đạt ngưỡng trung bình 80%.¦The same habit now meets both thresholds.'],3]);
paint36('council-multi-model',/Ask for transfer consent/,'Xin ý kiến thứ hai mà vẫn giữ điểm bất đồng¦Get a second opinion without hiding disagreement','Chạm phong bì để xem phần dự kiến chia sẻ rồi thử xem phản biện mẫu.¦Tap to preview the packet and see a fictional critique.',({m,b,L,next})=>[
 b('packet',L(['✉　Bản nháp¦✉　Draft','Chỉ chia sẻ lý do chọn A?¦Share only the case for A?','A nhanh hơn　↔　B dễ sửa hơn¦A is faster　↔　B is easier to fix'][m]),'packet42'),
 ['Chọn phần lập luận cần được xem lại.¦Select reasoning for review.','Cần sự đồng ý trước khi gửi cho bên khác. Ví dụ này không gửi dữ liệu.¦Consent is required before transfer. This demo sends no data.','Hai ý kiến vẫn hiển thị để bạn quyết định.¦Both positions stay visible for your decision.'][m],next(3)]);
paint36('database-migrations',/Adding a Column Safely/,'Thêm cột ảnh mà vẫn giữ các dòng cũ¦Add a photo column and preserve existing rows','Chạm dấu cộng ở đầu bảng.¦Tap the plus in the table heading.',({m,L,b,next,many})=>[
 '<table class="sort37"><thead><tr><th>#</th><th>'+L('Tên¦Name')+'</th><th>'+b('avatar',m?'Ảnh¦Photo':'＋','','Cột ảnh¦Photo column')+'</th></tr></thead><tbody>'+many(3,i=>'<tr><td>'+(i+1)+'</td><td>'+['Vy','An','Tú'][i]+'</td><td>'+(m?'—':'')+'</td></tr>')+'</tbody></table>',
 m?'Cột mới cho phép để trống. Những dòng cũ chưa cần ảnh ngay.¦The optional column lets existing records keep an empty photo.':'Ba thành viên đã có trong bảng trước khi thêm ảnh.¦Three member records already exist.',next(2)]);
art37('deployment-patterns',/Blue-Green Deployment/,'Đổi phiên bản mà vẫn giữ đường quay lại¦Switch versions with a fallback ready','Chạm cần gạt để chuyển khách sang bản đã kiểm tra.¦Tap the switch to route visitors to the tested version.',({m,press,many,L})=>[
 many(2,i=>box37(294,15+i*120,152,89,i?mint37:blue37)+txt37(370,50+i*120,'v'+(i+1),navy37,20)+txt37(370,81+i*120,L(i===m?'Đón khách¦Active':'Dự phòng¦Standby'))+move37(line37('M162 120Q221 120 234 '+(59+i*120)+'H291',i===m?page37:'#49657a',4),i===m?'dash':'pop')),
 press(52,67,111,106,'Chuyển bản¦Switch versions',dot37(55,53,47,page37)+line37('M55 53L93 '+(m?83:23),navy37,10)+dot37(55,53,13,gold37)),
 ['Khách dùng bản 1 trong khi bản 2 được thử riêng.¦Visitors use version 1 while version 2 is tested.','Bản 2 đang phục vụ. Gạt lại để quay về bản 1.¦Version 2 is live. Toggle back to restore version 1.']]);
paint36('django-verification',/Phase 3: Migrations/,'Bản cập nhật có bỏ quên dữ liệu?¦Does the update include its data changes?','Chạm mảnh ghép còn thiếu trong bảng kiểm Django.¦Tap the missing piece of the Django checks.',({m,L,b,next,many})=>[
 '<div class="check43">'+many(12,i=>i===2?b('gap',m?'✓':'?',lite(m),'Kiểm tra thay đổi dữ liệu¦Check migrations'):ink((i+1)+' ✓'))+'</div>',
 m?'Đã đối chiếu thay đổi bảng dữ liệu. Đây là một phần trong 12 nhóm kiểm tra mẫu.¦Database changes checked. This is one of twelve groups in the example.':'Bước 3 chưa kiểm tra xem thay đổi dữ liệu có đi cùng bản cập nhật.¦Check 3 still needs to verify that data changes ship with the update.',next(2)]);
paint36('finance-billing-ops',/Separate customer incidents/,'Hai lượt thanh toán có phải hai chỗ dùng?¦Do two checkouts mean two seats?','Lật hóa đơn mẫu để xem quyền sử dụng thực tế.¦Flip the receipt to check actual access.',({m,b,L,next})=>[
 b('receipt',L(m?'Quyền sử dụng¦Access':'Lịch sử thanh toán¦Checkout history')+'<hr>'+ink(L(m?'1 chỗ đang hoạt động¦1 active seat':'09:01　#18<br>09:03　#19')),'receipt43'),
 m?'Hai lượt nhưng chỉ một chỗ. Cần xác minh ý định mua trước khi xử lý.¦Two checkouts, one seat. Confirm what the customer intended.':'Lịch sử thanh toán chưa cho biết khách định mua thêm chỗ hay mua trùng.¦Checkout history alone cannot establish intent.',next(2)]);
art37('iterative-retrieval',/Repeat with refined criteria/,'Thu hẹp tìm kiếm sau từng lần đọc¦Refine a search after each read','Chạm kính lúp để dùng manh mối vừa tìm thấy.¦Tap the lens to use the latest clue.',({m,L,press,many})=>[
 many(12,i=>move37(box37(23+68*(i%4),19+68*Math.floor(i/4),54,58,(m===0||m===1&&i%3===0||i===6)?page37:'#394c61',4)+many(3,j=>box37(31+68*(i%4),31+j*11+68*Math.floor(i/4),34-j*4,4,'#65829a')),'pop',i*22)),
 press(325,54,122,125,'Tìm kỹ hơn¦Refine',line37('M80 80L114 114',gold37,15)+dot37(50,50,49,mint37)+txt37(50,58,[12,4,1][m],navy37,24)),
 ['Tìm rộng bằng từ “người dùng”.¦Start broadly with “user”.','Đọc các tệp liên quan và thu hẹp về đăng nhập.¦Read related files and narrow to sign-in.','Tìm thấy tệp quản lý phiên. Dừng khi đã đủ thông tin.¦Session file found. Stop when enough context is available.'],3]);
art37('kubernetes-patterns',/readinessProbe/,'Chỉ giao việc cho máy đã sẵn sàng¦Send work only to ready machines','Chạm đèn vàng khi máy cuối khởi động xong.¦Tap the amber light once the final machine starts.',({m,L,press,many})=>[
 txt37(240,29,L('Yêu cầu mới¦New requests'),page37)+many(3,i=>box37(41+i*146,116,106,93,'#41657a')+many(3,j=>box37(56+i*146,135+j*14,75,7,navy37))+(i<2||m?move37(line37('M240 45L'+(94+i*146)+' 116',mint37),'dash'):'')+(i<2?dot37(94+i*146,190,9,mint37):'')),
 press(361,165,50,50,'Báo sẵn sàng¦Toggle readiness',dot37(25,25,20,m?mint37:gold37)+txt37(25,31,m?'✓':'…')),
 ['Máy thứ ba đang chạy nhưng chưa sẵn sàng nhận yêu cầu.¦The third machine is running but not ready.','Sau khi kiểm tra đạt, cả ba có thể nhận việc.¦After the readiness check all three can take work.']]);
paint36('liquid-glass-design',/Customizing Shape and Tint/,'Nhìn nền qua lớp kính đổi màu¦See through tinted glass','Chạm kính để đổi độ bo góc và sắc màu.¦Tap the glass to change shape and tint.',({m,L,b,next})=>[
 '<div class="glass43">'+b('glass',m?'Kính màu¦Tinted':'Kính trong¦Clear',m?'tint43':'')+'</div>',
 'Phần nền sau kính được làm mờ trong khi dòng chữ vẫn rõ.¦The background blurs through the glass while its label stays sharp.',next(2)]);
paint36('mcp-server-patterns',/Core concepts/,'AI được đọc, làm hay dùng lại lời nhắc?¦Can the assistant read, act or reuse a prompt?','Chạm từng vật trên bàn làm việc.¦Tap the objects on the desk.',({m,b,many,choose})=>[
 '<div class="tools43">'+many(3,i=>b(i,['▤　Tệp¦▤　File','⌕　Kính lúp¦⌕　Lens','✎　Mẫu câu¦✎　Prompt'][i],lite(i===m)))+'</div>',
 ['Tài nguyên cho phép đọc nội dung tệp.¦A resource provides read-only file contents.','Công cụ cho phép thực hiện một việc như tìm kiếm.¦A tool performs an action such as search.','Lời nhắc có thể điền thông tin mới rồi dùng lại.¦A prompt accepts new details for reuse.'][m],choose]);
paint36('opensource-pipeline',/Create Staging Directory/,'Chuẩn bị bản chia sẻ mà không đụng bản gốc¦Prepare a public copy without touching the original','Chạm tập hồ sơ để tạo và rà bản sao.¦Tap the folder to prepare and review the copy.',({m,L,b,next})=>[
 '<div class="release43">'+ink(L('Bản riêng¦Original'))+b('copy',['＋ Tạo bản sao¦＋ Make copy','Rà nội dung riêng¦Check private content','Đóng gói¦Package','Chờ duyệt¦Await approval'][m])+'</div>',
 ['Giữ nguyên thư mục ban đầu.¦Preserve the original folder.','Chỉ xử lý trong bản sao riêng.¦Work inside the staged copy.','Loại nội dung riêng rồi đóng gói và kiểm tra lại.¦Remove private content, package and verify.','Chưa công bố. Cần chủ dự án duyệt bản cuối.¦Unpublished. Project owner approval is required.'][m],next(4)]);
art37('orch-change-feature',/alert at 2 warnings/,'Đổi ngưỡng báo từ ba cảnh báo xuống hai¦Change an alert threshold from three to two','Chạm vạch ngưỡng để thay quy tắc.¦Tap the threshold to change the rule.',({m,L,press,many})=>[
 many(3,i=>box37(64,163-i*56,176,49,i<2?gold37:'#41556c'))+dot37(356,120,60,m?red37:'#426078')+txt37(356,126,L(m?'Báo ngay¦Alert':'Chờ¦Wait'),page37,20),
 press(41,m?85:29,220,42,'Đổi ngưỡng¦Change threshold',line37('M0 21H219',page37,5)+dot37(20,21,20,mint37)+txt37(20,27,m?2:3)),
 ['Hai cảnh báo chưa đủ để bật tín hiệu cũ.¦Two warnings fall below the old threshold.','Đổi bài thử trước rồi sửa quy tắc. Hai cảnh báo đã đủ. Rà lại trước khi lưu.¦Update the test then the rule. Two warnings now trigger it. Review before saving.']]);
paint36('osint-investigation',/Separate Originals from Hypotheses/,'Tách điều nhìn thấy khỏi điều suy đoán¦Separate observations from assumptions','Chạm chú thích dưới tấm ảnh minh họa.¦Tap the illustration caption.',({m,L,b,next})=>[
 sheet('<svg viewBox="0 0 300 100">'+box37(0,0,300,100,'#7898b8')+box37(72,14,156,86,navy37)+lines36(5,i=>line37('M77 '+(26+i*15)+'H222','#62798d',7))+'</svg>'+b('claim',m?'Ảnh cho thấy cửa đóng.¦The photo shows a closed door.':'Quán đã nghỉ hẳn?¦Permanently closed?',lite(m)),'evidence43'),
 m?'Bằng chứng chỉ cho thấy cửa đóng tại thời điểm chụp.¦The image supports only that the door was shut at that moment.':'Đóng cửa vĩnh viễn là giả thuyết cần nguồn khác kiểm chứng.¦Permanent closure is a hypothesis requiring other evidence.',next(2)]);
paint36('scientific-pkg-gget',/Reproducibility Log/,'Để người khác biết kết quả đến từ đâu¦Make the source of a result clear','Lật nhãn kết quả để xem thông tin cần ghi lại.¦Flip the label to inspect the record.',({m,b,L,next})=>[
 b('record',m?L('Ngày tra cứu · Phiên bản<br>Nguồn · Ghi chú¦Date · Version<br>Source · Notes'):L('Kết quả minh họa¦Example result'),'record43'),
 'Nhãn lưu nguồn và phiên bản giúp phân biệt các lần tra cứu.¦Source and version distinguish separate lookups.',next(2)]);
art37('social-graph-ranker',/Base bridge score/,'Ai kết nối gần hơn với nhóm bạn ưu tiên?¦Who is closer to the group you care about?','Chạm nhóm A hoặc B để đổi ưu tiên.¦Tap group A or B to change priority.',({m,many,press,choose})=>[
 many(2,i=>line37('M105 '+(61+i*118)+'L366 '+(61+i*118),i===m?mint37:'#617a96',4)+line37('M105 '+(61+i*118)+'L366 '+(179-i*118),'#45627c')+dot37(79,61+i*118,37,i===m?mint37:blue37)+txt37(79,67+i*118,['An','Vy'][i]))+dot37(235,120,10,page37),
 many(2,i=>press(354,19+i*118,84,84,i?'B':'A',move37(dot37(42,42,41,i===m?gold37:blue37)+txt37(42,50,i?'B':'A',navy37,25),'stamp'),i)),
 ['An nối trực tiếp với A. Vy đi qua một người nữa.¦An reaches A directly. Vy needs another hop.','Khi B quan trọng hơn, đường trực tiếp của Vy được ưu tiên.¦When B matters more, Vy’s direct connection ranks higher.'],choose]);
paint36('springboot-patterns',/Service Layer with Transactions/,'Từ yêu cầu tạo chợ đến bản ghi đã lưu¦From a market request to a saved record','Chạm tấm biển để đăng ký chợ mẫu.¦Tap the sign to register a sample market.',({m,L,b,next})=>[
 b('market',ink(L('Chợ Bình Minh¦Sunrise Market'))+'<hr>'+L(['Đơn đăng ký¦Application','Bản ghi trong kho¦Stored record','Xác nhận · #12¦Confirmation · #12'][m]),'market43'),
 ['Tiếp nhận thông tin từ người dùng.¦Receive the request.','Bộ phận xử lý chuyển dữ liệu sang dạng lưu trữ và ghi lại.¦The service converts and saves a record.','Trả thông tin từ bản đã lưu cho người dùng.¦Return the saved result to the caller.'][m],next(3)]);
paint36('springboot-security',/NotBlank/,'Chặn biểu mẫu bỏ trống hoặc sai địa chỉ¦Catch missing fields and invalid addresses','Chạm từng dòng bị đánh dấu để sửa biểu mẫu.¦Tap each marked field to correct the form.',({s,L,b})=>[
 sheet(ink(L('Đăng ký¦Sign up'))+'<hr>'+b('name',s.name?'Mai ✓':'×　Thiếu tên¦×　Name required',lite(s.name))+b('mail',s.mail?'mai@example.org ✓':'×　mai@',lite(s.mail)),'validate43'),
 s.name&&s.mail?'Hai trường đã đúng định dạng mẫu.¦Both fields now match the sample rules.':'Kiểm tra tên bắt buộc và định dạng email trước khi xử lý.¦Check the required name and email format before processing.']);
art37('tinystruct-patterns',/CLI and HTTP are equal/,'Hai lối vào, cùng một cách tính¦Two ways in, one calculation','Chạm cửa sổ lệnh hoặc trang web để cộng cùng hai số.¦Tap the terminal or browser to add the same numbers.',({m,press,many,L,choose})=>[
 many(2,i=>move37(line37('M181 '+(58+i*124)+'L296 120',i===m?mint37:'#415d70',3),m===i?'dash':'pop'))+dot37(354,120,58,page37)+move37(txt37(354,132,'5',navy37,33),'stamp'),
 many(2,i=>press(21,12+i*124,160,92,L(i?'Trang web¦Web page':'Cửa sổ lệnh¦Terminal'),box37(0,0,160,92,i===m?mint37:blue37)+txt37(80,33,L(i?'Trang web¦Browser':'Cửa sổ lệnh¦Terminal'))+txt37(80,68,i?'2 + 3':'› 2 + 3',navy37,21),i)),
 'Cả hai cách nhập đều gọi cùng phần xử lý, nên không cần viết phép cộng hai lần.¦Both inputs use one shared action. The addition is written once.',choose]);
paint36('typescript-patterns',/disables the type system/,'Kiểm tra dữ liệu trước khi cộng¦Check the input before adding','Chạm số trong dấu ngoặc để đổi từ chữ sang số.¦Tap the quoted value to change text to a number.',({m,L,b,next})=>[
 '<div class="sum44">'+b('type',m?'12':'“12”',lite(m))+' + 3　'+ink(m?'= 15':L('Tạm dừng¦On hold'))+'</div>',
 m?'Đã xác nhận đây là số, có thể cộng.¦Confirmed numeric input can be added.':'“12” đang là văn bản. Kiểm tra kiểu trước khi tính để tránh ghép thành “123”.¦“12” is text. Check its type first to avoid joining it into “123”.',next(2)]);
art37('windows-desktop-e2e',/Locator Strategy/,'Nút đổi chỗ, phép thử còn tìm được không?¦Can the test find a button after it moves?','Chạm nút Lưu để đổi vị trí hai nút.¦Tap Save to swap the two buttons.',({m,press,L})=>[
 box37(37,15,406,206,page37,5)+box37(37,15,406,35,blue37,3)+txt37(400,39,'—　□　×')+txt37(240,103,L('Lưu tài liệu?¦Save document?'),navy37,21)+box37(m?250:76,140,154,51,'#d0dce6')+txt37(m?327:153,172,L('Hủy¦Cancel')),
 press(m?76:250,140,154,51,'Lưu¦Save',move37(box37(0,0,154,51,mint37)+txt37(77,32,L('Lưu¦Save')),'slide')),
 'Phép thử tìm nút theo mã nhận diện ổn định nên vẫn chọn đúng sau khi đổi bố cục.¦A stable identifier keeps the test on target as the layout changes.']);
paint36('ai-first-engineering',/explicit edge-case assertions/,'AI viết xong, trường hợp nào còn chưa thử?¦AI finished writing. What remains untested?','Chạm hai đầu thước để thử các giá trị sát giới hạn.¦Tap the ends of the scale to probe boundary values.',({s,b,L})=>[
 '<div class="scale44">'+b('min',s.min?'0 ×':'0',lite(s.min))+ink('1　 ─────　 10')+b('max',s.max?'11 ×':'11',lite(s.max))+'</div>',
 s.min&&s.max?'Cả 0 và 11 đều bị từ chối đúng với giới hạn từ 1 đến 10.¦Both 0 and 11 were rejected for the 1–10 range.':'Thử thêm hai giá trị ngoài khoảng cho phép để kiểm tra mã AI viết.¦Probe both ends of the allowed range to check AI-generated code.']);
paint36('automation-audit-ops',/Classify each item by live state/,'Đã đặt lịch, công việc có thật sự chạy?¦Scheduled, but did it actually run?','Chạm kim đồng hồ để rà bằng chứng hoạt động.¦Tap the clock to inspect run evidence.',({m,b,L,next})=>[
 b('clock', '<svg viewBox="0 0 160 160">'+dot37(80,80,76,page37)+lines36(12,i=>dot37(80+65*Math.cos(i*Math.PI/6),80+65*Math.sin(i*Math.PI/6),3,navy37))+move37(line37('M80 26V80L118 102',navy37,6),'tick')+dot37(80,80,6,navy37)+'</svg>','timer44','Xem lần chạy¦Check run')+ink(L(['Đã lên lịch¦Scheduled','Đã kết nối¦Connected','Không có lần chạy gần đây¦No recent run'][m])),
 'Cấu hình, quyền truy cập và bằng chứng chạy gần đây là ba điều cần kiểm tra riêng.¦Configuration, access and recent execution require separate checks.',next(3)]);
art37('cpp-coding-standards',/Bind resource lifetime/,'Ra khỏi phòng thì trả chìa khóa¦Return the key on leaving the room','Chạm người đang đi qua cửa.¦Tap the person to step through the door.',({m,L,press})=>[
 box37(213,15,230,208,'#365875')+box37(231,40,194,164,navy37)+txt37(327,70,L('Phạm vi sử dụng¦Active scope'),blue37)+txt37(89,54,L('Giá treo¦Key rack'),page37)+move37(dot37(m?372:83,116,15,gold37)+line37(m?'M372 123v38h14':'M83 123v38h14',gold37,9),'drop'),
 press(m?260:136,82,72,116,'Đi qua cửa¦Walk through',move37(dot37(36,21,20,mint37)+box37(11,45,50,60,mint37,19),'slide')),
 ['Chìa khóa sẵn sàng khi cần.¦The key is available.','Đối tượng đang giữ tài nguyên. Chạm lần nữa để rời phạm vi và tự trả lại.¦The object owns the resource. Tap to leave scope and release it automatically.']]);
paint36('customer-billing-ops',/Classify the issue/,'Cùng hai gói, mua trùng hay mua cho nhóm?¦Duplicate subscriptions or team seats?','Chạm tên trên thẻ thứ hai để đổi tình huống.¦Tap the second name to change the case.',({m,L,b,next})=>[
 '<div class="people44">'+ink('●　Mai')+b('second',m?'●　An':'●　Mai',lite(m))+'</div>',
 m?'Hai người khác nhau có thể cần hai chỗ. Xác nhận nhu cầu trước khi thay đổi.¦Two people may need two seats. Confirm before changing anything.':'Cùng tên có thể là mua trùng. Đối chiếu tài khoản và ý định trước.¦Matching names suggest a possible duplicate. Verify accounts and intent first.',next(2)]);
paint36('documentation-lookup',/Step 2: Select the Best Match/,'Tìm đúng tài liệu cho phiên bản đang dùng¦Match documentation to the installed version','Chạm gáy sách phù hợp với React 19.¦Tap the spine that matches React 19.',({m,b,L,choose,many})=>[
 '<div class="books44">'+many(3,i=>b(i+1,['React 18','React 19','React Native'][i],lite(i+1===m)))+'</div>',
 [ 'So cả tên thư viện và phiên bản.¦Check both library and version.', 'Đúng tên nhưng đây là bản cũ hơn.¦Right name, earlier version.', 'Đã khớp, có thể tra hướng dẫn cho phiên bản này.¦Match found. Look up guidance for this version.', 'Tên gần giống nhưng khác thư viện.¦Similar name, different library.'][m],choose]);
art37('ecc-tools-cost-audit',/Trace ingress before theorizing/,'Vì sao một thay đổi có thể bị phân tích hai lần?¦Why might one change be analyzed twice?','Chạm từng nguồn để lần đường vào hàng chờ.¦Tap each source to trace its path into the queue.',({s,L,press,many})=>[
 many(2,i=>move37(line37('M174 '+(61+i*116)+'Q212 120 283 120',s[i]?gold37:'#465d77',4),s[i]?'dash':'pop'))+box37(285,60,165,120,page37)+txt37(367,98,L('Hàng chờ¦Queue'))+txt37(367,151,Number(!!s[0])+Number(!!s[1]),navy37,31),
 many(2,i=>press(14,30+116*i,162,64,'Theo dõi nguồn¦Trace event',box37(0,0,162,64,s[i]?mint37:blue37)+txt37(81,39,L(i?'Yêu cầu gộp¦Merge request':'Gửi bản sửa¦Push update')),i)),
 s[0]&&s[1]?'Trong ví dụ cả hai nguồn cùng xếp việc. Kiểm tra có xử lý trùng trước khi kết luận tốn phí.¦Both enqueue work here. Check actual runs before inferring duplicate costs.':'Tìm xem sự kiện nào đưa việc vào hàng chờ.¦Trace which events enqueue the work.',null]);
art37('enterprise-agent-ops',/freeze new rollout/,'Tạm dừng phát hành khi lỗi tăng vọt¦Pause a rollout when errors spike','Chạm đỉnh đỏ để điều tra rồi thử mở lại từng phần.¦Tap the spike to investigate and resume gradually.',({m,L,press,many})=>[
 line37('M35 194H445','#617992')+line37('M35 166L82 157L134 171L181 151L221 45',red37,4)+(m?move37(line37('M221 45L256 124L300 162L355 169L412 158',mint37,4),'sweep'):'')+txt37(240,224,L(['Lỗi tăng¦Rising failures','Tạm dừng và sửa¦Pause and patch','Mở lại từng phần¦Gradual restart'][m]),page37),
 press(189,13,64,64,'Xử lý sự cố¦Handle incident',dot37(32,32,30,m?gold37:red37)+txt37(32,40,['!','Ⅱ','↺'][m],navy37,23)),
 ['Dừng mở rộng bản mới và thu thập ví dụ lỗi.¦Freeze expansion and collect failure traces.','Khoanh vùng, sửa tối thiểu rồi kiểm tra lại chức năng và an toàn.¦Isolate and patch. Run regression and safety checks.','Chỉ mở lại dần sau khi kiểm tra đạt.¦Resume gradually after checks pass.'],3]);
paint36('google-workspace-ops',/Edit with precision/,'Sửa đúng một ô, giữ nguyên phần còn lại¦Edit one cell and preserve the rest','Chạm ô B2 trong bảng mẫu để sửa số lượng.¦Tap B2 in the sample sheet to fix the quantity.',({m,b,L,next})=>[
 '<table class="sort37 sheet44"><thead><tr><th></th><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>'+L('Bút¦Pens')+'</td><td>16</td></tr><tr><td>2</td><td>'+L('Sổ¦Notebooks')+'</td><td>'+b('B2',m?'12':'21',lite(m))+'</td></tr><tr><td>3</td><td>'+L('Kẹp¦Clips')+'</td><td>30</td></tr></tbody></table>',
 m?'B2 đã thành 12 trong ví dụ. Các ô khác giữ nguyên.¦B2 is now 12 in the example. Other cells are unchanged.':'Kiểm tra đúng trang và vùng cần thay đổi trước khi sửa.¦Identify the right sheet and range before editing.',next(2)]);
paint36('inherit-legacy-style',/Auto-Detect Mode/,'Tiếp tục dự án theo cách nhóm đã viết¦Follow the team’s existing conventions','Chạm sổ quy ước để xem lần đầu và lần sau khác nhau thế nào.¦Tap the style guide to compare the first visit with the next.',({m,L,b,next})=>[
 b('rules',ink(L(m?'Đã có quy ước¦Guide found':'Chưa có quy ước¦No guide yet'))+'<hr>'+lines36(5,i=>'<i style="width:'+(75-i*8)+'%;background:'+(m&&i<3?'#adc5cf':'#317cab')+'"></i>'),'guide44'),
 m?'Lần sau đối chiếu phần mới thay đổi với quy ước đã lưu.¦Next time compare recent changes with the saved guide.':'Lần đầu đọc toàn dự án để tìm quy ước đang dùng.¦First scan the project for existing conventions.',next(2)]);
art37('kotlin-ktor-patterns',/Basic Routes/,'Yêu cầu nào về đúng quầy đó¦Send each request to the right counter','Chạm tấm vé để đổi nơi cần đến.¦Tap the ticket to change destinations.',({m,press,many,L})=>[
 many(3,i=>box37(264,12+i*77,192,60,i===m?mint37:'#475f78')+txt37(360,49+i*77,L(['Người dùng¦Users','Đăng nhập¦Sign in','Tình trạng máy¦Health check'][i]),i===m?navy37:page37))+move37(line37('M150 120L264 '+(42+m*77),gold37),'dash'),
 press(20,90,130,60,'Đổi vé¦Change ticket',box37(0,0,130,60,page37)+txt37(65,37,['/users','/login','/health'][m])),
 'Ktor đọc địa chỉ trên yêu cầu để chuyển tới đúng nhóm xử lý.¦Ktor routes each request by its path.',3]);
paint36('laravel-verification',/Queue and Scheduler Checks/,'Có việc nào bị bỏ lại trong hàng chờ?¦Did any queued jobs fail?','Chạm túi thư để rà các lần gửi lỗi.¦Tap the mailbag to inspect failures.',({m,b,L,next})=>[
 b('bag',L(m?'✉　1 thư lỗi¦✉　1 failed':'✉　12 thư¦✉　12 letters'),'bag45')+ink(L(m?'11 thư đã đi · 1 cần kiểm tra¦11 sent · 1 needs review':'Đã lên lịch gửi¦Delivery scheduled')),
 'Lịch gửi có thể đúng dù một thư vẫn thất bại. Kiểm tra riêng hàng chờ trước khi bàn giao.¦A correct schedule can still leave failed jobs. Check the queue separately.',next(2)]);
paint36('ml-adoption-playbook',/Heuristic Check/,'Có cần AI để phân loại không?¦Does this sorting task need AI?','Chạm giỏ để thử dùng quy tắc cân nặng.¦Tap the basket to sort by weight.',({m,b,L,next})=>[
 b('sort',m?'◂　500 g　▸':'300 g　700 g','basket45')+(m?'<div class="loads45">'+ink(L('Nhẹ · 300 g¦Light · 300 g'))+ink(L('Nặng · 700 g¦Heavy · 700 g'))+'</div>':''),
 m?'Quy tắc 500 g đã đủ cho ví dụ này. Dùng nó làm mốc so sánh trước khi thử mô hình.¦The 500 g rule handles this example. Use it as the baseline.':'Cần chia hàng thành hai nhóm theo mốc 500 g.¦Separate packages at the 500 g threshold.',next(2)]);
paint36('nasiko-control-plane',/Lifecycle boundary/,'Biết ai quản lý trợ lý trước khi gỡ¦Check who owns an assistant before removal','Chạm nhãn sở hữu để thử hai trường hợp.¦Tap the ownership label to compare cases.',({m,L,b,next})=>[
 sheet(ink('Nasiko　●')+'<hr>'+b('owner',m?'Nhóm hiện tại quản lý¦Managed by this team':'Nhóm khác quản lý¦Managed elsewhere',lite(m))+'<hr>'+L(m?'Đã xác minh chủ sở hữu¦Owner verified':'Chỉ xem trạng thái¦Read-only status'),'owner45'),
 'Chỉ minh họa bước kiểm tra. Không cài hay gỡ trợ lý thật.¦This demonstrates the ownership check without installing or removing anything.',next(2)]);
art37('quarkus-verification',/coverage threshold/,'Đã kiểm tra đủ 80% chưa?¦Did coverage reach 80%?','Chạm vùng trống để thêm một phần được kiểm tra.¦Tap the gap to cover another section.',({m,many,press,L})=>[
 many(10,i=>box37(33+i*42,96,36,67,i<7?mint37:'#39526a'))+txt37(240,63,(70+m*10)+'%',page37,30)+line37('M366 81V181',gold37)+txt37(366,207,L('Mốc 80%¦80% target'),gold37),
 press(327,96,36,67,'Thêm phần thử¦Cover section',move37(box37(0,0,36,67,m?mint37:gold37)+txt37(18,39,m?'✓':'+'),'grow')),
 ['Các bài thử có thể đạt dù còn thiếu độ bao phủ.¦Passing tests can still fall short of coverage.','Đạt mốc của ví dụ. Độ bao phủ không bảo đảm hết lỗi.¦The sample threshold is met. Coverage cannot rule out bugs.']]);
art37('token-budget-advisor',/Present depth options/,'Bạn cần câu trả lời dài đến đâu?¦How much detail do you need?','Chạm từng nấc để đổi độ dài dự kiến.¦Tap a level to change the estimate.',({m,many,press,L,choose})=>[
 box37(217,15,216,210,page37)+many((m+1)*3,i=>move37(box37(239,33+15*i,i%3===2?104:167,7,i%3===0?'#23688c':'#6c8492'),'sweep',i*35)),
 many(4,i=>press(50,19+i*52,118,45,(i+1)*25+'%',box37(0,0,118,45,m===i?mint37:blue37)+txt37(59,29,(i+1)*25+'%'),i)),
 ['Chỉ trả lời trực tiếp.¦Direct answer only.','Thêm bối cảnh và một ví dụ.¦Add context and one example.','Giải thích đầy đủ kèm lựa chọn khác.¦Include alternatives and details.','Mức chi tiết cao nhất. Độ dài là ước tính.¦Highest detail. Length is an estimate.'],choose]);
paint36('agent-self-evaluation',/Evidence Rule/,'Vì sao bài này chỉ được 3 điểm?¦Why did this earn three points?', 'Chạm nhận xét để xem bằng chứng cụ thể.¦Tap the feedback for specific evidence.',({m,b,L,next})=>[
 sheet(ink('★★★☆☆　3 / 5')+'<hr>'+b('evidence',m?'Thiếu ví dụ cho trường hợp giỏ hàng trống.¦No example for an empty cart.':'Cần làm tốt hơn.¦Could be better.',lite(m)),'score45'),
 'Điểm chưa tối đa cần chỉ ra chỗ thiếu để người làm biết cách sửa.¦A score below five needs evidence of a specific gap.',next(2)]);
paint36('ai-regression-testing',/same assumptions/,'Sửa xong rồi, thử lại đúng lỗi cũ¦Replay the original bug after a fix','Chạm vé đặt chỗ để thử bấm hai lần.¦Tap the ticket to simulate a double booking click.',({m,L,b,next})=>[
 '<div class="dupe45">'+b('test','▤　#21')+(m===1?ink('▤　#22'):'')+'</div>',
 ['Kỳ vọng chỉ có một vé kể cả khi bấm hai lần.¦Expect one ticket even after a double click.','Đã tạo hai vé. Chạm lại để thử bản sửa với cùng đầu vào.¦Two tickets appeared. Replay the same input on the fix.','Một vé duy nhất. Giữ phép thử này để phát hiện lỗi tái diễn.¦One ticket. Keep this case to catch regressions.'][m],next(3)]);
paint36('api-connector-builder',/Narrow the target integration/,'Chỉ nối phần ứng dụng cần dùng¦Connect only what the app needs','Chạm dây ghi dữ liệu để ngắt phần không cần cho báo cáo.¦Tap the write connection to remove it from a read-only report.',({m,b,L,next})=>[
 '<div class="wire45">'+ink(L('Đơn hàng¦Orders'))+'<div>'+ink(L('Đọc →¦Read →'))+b('cut',m?'Đã ngắt¦Removed':'← Ghi¦← Write',lite(m))+'</div>'+ink(L('Báo cáo¦Report'))+'</div>',
 m?'Báo cáo chỉ lấy đơn để tổng hợp.¦The report reads orders for analysis only.':'Xác định dữ liệu và thao tác cần dùng trước khi xây kết nối.¦Define the data and operations before building the connector.',next(2)]);
paint36('benchmark-methodology',/The nine dimensions/,'So hai đối thủ trên cùng thước đo¦Compare competitors with one rubric','Chạm tiêu chí để xem điểm mẫu thay đổi.¦Tap the criterion to switch dimensions.',({m,b,L,next})=>[
 b('metric',['Định vị¦Positioning','Giọng thương hiệu¦Brand voice','Hình ảnh¦Visual identity'][m])+['A','B'].map((v,i)=>band36((i?[2,4,3]:[4,3,2])[m]*20,v+'　'+(i?[2,4,3]:[4,3,2])[m]+'/5',i?'b':'a')).join(''),
 'Minh họa 3 trong 9 tiêu chí. Cùng bằng chứng phải cho cùng điểm, giữ riêng từng tiêu chí.¦Three of nine criteria. Score equal evidence equally and keep dimensions separate.',next(3)]);
paint36('connections-optimizer',/review-first/,'Rà danh sách trước khi bỏ theo dõi¦Review connections before unfollowing','Chạm ảnh đại diện để đưa vào danh sách cần xem lại.¦Tap portraits to flag contacts for review.',({s,b,L,many})=>[
 '<div class="faces45">'+many(3,i=>b(i,['An','Vy','Hà'][i],lite(s[i])))+'</div>'+ink([0,1,2].filter(i=>s[i]).length+L(' cần xem lại¦ flagged for review')),
 'Đánh dấu chỉ tạo danh sách xem xét. Không tự động xóa kết nối.¦Flagging creates a review list. No connection is removed.']);
paint36('context-and-decisions',/Domain Language Only/,'Tách nghĩa của từ khỏi lý do ra quyết định¦Separate definitions from decisions','Chạm cụm được gạch chân để xem nên lưu ở đâu.¦Tap an underlined phrase to find its home.',({b,L,m,choose})=>[
 sheet(b(0,'Đơn trễ¦Late order',lite(!m))+L(' là đơn quá hẹn. Nhóm ¦ means past due. We ')+b(1,'chọn báo trước một ngày¦chose a one-day warning',lite(m))+'<hr>'+ink(L(m?'Hồ sơ quyết định¦Decision record':'Từ điển của nhóm¦Team glossary')),'terms45'),
 m?'Lưu lựa chọn cùng lý do và đánh đổi.¦Record the choice and trade-offs.':'Giữ một định nghĩa chung cho cả nhóm.¦Keep one shared definition.',choose]);
art37('continuous-agent-loop',/Loop Selection Flow/,'Chọn cách tổ chức công việc lặp lại¦Pick a way to organize repeated work','Chạm nhánh phù hợp với nhu cầu của bạn.¦Tap a branch that fits your needs.',({m,L,press,many,choose})=>[
 dot37(70,120,34,blue37)+txt37(70,128,'↻',navy37,25)+many(3,i=>move37(line37('M104 120Q156 120 200 '+(42+i*78),i===m?gold37:'#506a81'),i===m?'dash':'pop')),
 many(3,i=>press(196,14+i*78,257,56,'Chọn nhánh¦Pick path',box37(0,0,257,56,i===m?mint37:blue37)+txt37(128,34,L(['Kiểm soát từng bản sửa¦Check each revision','Chia đề xuất lớn¦Split a large proposal','Thử nhiều hướng¦Explore alternatives'][i])),i)),
 ['Mỗi thay đổi đi qua kiểm tra và duyệt trước khi gộp.¦Check and review each change before merging.','Tách việc và xác định phần nào phải xong trước.¦Split work and identify prerequisites.','Thử song song các hướng để so sánh.¦Explore alternatives in parallel.'],choose]);
paint36('dart-flutter-patterns',/provide fallback/,'Hồ sơ thiếu tên vẫn mở được¦Open a profile without a name','Chạm ảnh đại diện để thử hồ sơ bị thiếu tên.¦Tap the portrait to try a missing name.',({m,b,L,next})=>[
 sheet(b('avatar','<svg viewBox="0 0 94 94">'+dot37(47,47,46,blue37)+dot37(47,32,19,navy37)+box37(16,55,62,29,navy37,15)+'</svg>','','Đổi hồ sơ¦Switch profile')+ink(L(m?'Chưa rõ tên¦Unknown':'Mai')),'profile46'),
 m?'Không có tên nên dùng chữ thay thế thay vì dừng ứng dụng.¦A fallback keeps the app working when the name is absent.':'Hồ sơ đầy đủ hiển thị tên đã nhập.¦A complete profile shows the supplied name.',next(2)]);
paint36('dynamic-workflow-mode',/One-shot task/,'Khi nào nên tự động hóa việc lặp?¦When is automation worthwhile?','Chạm lịch để tăng số lần lặp và số người dùng.¦Tap the calendar to change frequency and scope.',({m,b,L,next,many})=>[
 b('week',many(7,i=>'<span>'+(m||!i?'●':'○')+'</span>')+ink(L(['Một lần¦Once','Hằng ngày¦Daily','Cả nhóm mỗi ngày¦Daily for everyone'][m])),'week46'),
 ['Làm trực tiếp cho việc một lần.¦Handle a one-off directly.','Nếu rẻ và an toàn hơn, tạo quy trình riêng cho việc lặp lại.¦Use a local routine if it is safer and cheaper.','Khi nhiều người cùng lặp lại, đóng gói cách làm để cả nhóm dùng chung.¦Package a shared skill for recurring team work.'][m],next(3)]);
art37('esign-field-placement',/### Calibration/,'Đặt ô ký đúng dòng trên tài liệu¦Align the signature field to its line','Chạm ô ký bị lệch để căn lại theo trang.¦Tap the offset field to align it with the page.',({m,L,press,many})=>[
 box37(84,9,312,222,page37,2)+many(3,i=>box37(112,34+i*17,241-i*22,6,'#a6b3ba'))+txt37(153,166,L('Người ký¦Signer'))+line37('M204 185H365',navy37,2),
 press(m?205:157,m?134:81,153,50,'Căn ô ký¦Align field',move37(box37(0,0,153,50,m?mint37:gold37)+txt37(76,31,L('Ký tại đây¦Sign here')),'drop')),
 ['Tọa độ màn hình chưa tính lề và mức phóng to.¦Screen coordinates ignore page offset and zoom.','Đã căn theo trang trong hình. Không ký hay gửi tài liệu.¦Aligned in the illustration. No signature or document was sent.']]);
art37('homelab-network-setup',/Label both ends/,'Theo sợi dây từ ổ cắm đến đúng phòng¦Follow a cable from port to room','Chạm đầu dây để làm sáng cả hai nhãn.¦Tap a port to light both ends.',({m,press,L,many,choose})=>[
 many(3,i=>line37('M113 '+(43+i*77)+'C235 '+(43+i*77)+' 208 '+(43+(i+1)%3*77)+' 295 '+(43+(i+1)%3*77),m===i?gold37:'#577088',m===i?6:3)+box37(294,14+(i+1)%3*77,173,58,m===i?gold37:blue37)+txt37(380,49+(i+1)%3*77,(i+1)+' · '+L(['Phòng khách¦Living room','Bếp¦Kitchen','Bàn làm việc¦Desk'][i]))),
 many(3,i=>press(22,17+i*77,92,52,L('Cổng ¦Port ')+(i+1),move37(box37(0,0,92,52,i===m?gold37:blue37)+txt37(46,32,i+1),'pop'),i)),
 'Cùng một số ở hai đầu giúp lần đúng dây mà không cần rút thử.¦Matching labels trace the cable without unplugging it.',choose]);
art37('homelab-wireguard-vpn',/How WireGuard Works/,'Kết nối điện thoại về mạng nhà¦Connect a phone to the home network','Chạm màn hình điện thoại để xem đường kết nối được bảo vệ.¦Tap the phone to reveal the protected connection.',({m,press,L})=>[
 '<path d="M292 105L376 30L460 105V204H292Z" fill="'+blue37+'"/>'+box37(322,127,104,50,navy37)+txt37(374,158,L('Bộ định tuyến¦Router'),page37,13)+(m?box37(121,133,201,38,'#346760')+move37(line37('M121 152H322',mint37,5),'dash'):''),
 press(29,34,98,177,'Kết nối¦Connect',box37(0,0,98,177,'#081421',20)+box37(7,16,84,143,m?mint37:blue37)+txt37(49,95,m?'✓':'↗',navy37,26)),
 ['Điện thoại ở ngoài nhà.¦The phone is away from home.','Đường hầm mã hóa nối điện thoại với bộ định tuyến trong hình.¦The illustration shows an encrypted tunnel to the home router.']]);
paint36('java-coding-standards',/^## Naming/,'Nhìn tên để phân biệt ba vai trò¦Recognize roles by their names','Chạm từng nhãn để xem cách viết tên Java.¦Tap each label for a Java naming convention.',({m,b,L,many,choose})=>[
 '<div class="names46">'+many(3,i=>b(i,['Lớp¦Class','Hàm¦Method','Hằng số¦Constant'][i],lite(i===m)))+ink(['MarketService','findBySlug','MAX_RETRIES'][m])+'</div>',
 ['Viết hoa đầu mỗi từ.¦Start each word with a capital.','Bắt đầu bằng chữ thường, viết hoa đầu các từ sau.¦Start lowercase, capitalize subsequent words.','Viết hoa và nối bằng dấu gạch dưới.¦Use capitals and underscores.'][m],choose]);
paint36('mcp-dependency-review',/Review Boundary/,'Xem cấu hình mà không chạy công cụ¦Inspect settings without running a tool','Chạm kính lúp để kiểm tra phạm vi dự án.¦Tap the lens to inspect project scope.',({m,b,L,next})=>[
 sheet(ink(L('Máy cá nhân¦Computer'))+'<hr>'+b('scope','⌕　Dự án đang mở¦⌕　Current project',lite(m))+'<br>└　'+L(m?'Tên gói · Phiên bản¦Package · Version':'Cấu hình công cụ¦Tool settings'),'scope46'),
 m?'Chỉ đọc thông tin trong dự án. Không khởi chạy máy chủ hay sao chép thông tin riêng.¦Only project metadata is read. No server launch or copying secrets.':'Giữ phần kiểm tra trong phạm vi được giao.¦Stay within the requested scope.',next(2)]);
paint36('plankton-code-quality',/Three-Phase Architecture/,'Dọn cách trình bày trước, sửa lỗi còn lại sau¦Format first, then resolve remaining issues','Chạm trang đang sửa để theo dõi từng lượt.¦Tap the edited page for each pass.',({m,b,L,many,next})=>[
 b('lint',many(5,i=>'<i style="margin-left:'+(m?10:8*i)+'px;width:'+(85-i*8)+'%;background:'+(i===2&&m<2?red37:mint37)+'"></i>'),'lines46','Kiểm tra lại¦Run checks'),
 ['Các dòng đang lệch và có một lỗi cần xem.¦Uneven formatting and one issue to inspect.','Đã tự căn dòng. Tách lỗi chưa sửa được để xử lý.¦Formatting fixed. Collect the unresolved issue.','Sửa phần còn lại và chạy lại phép kiểm tra.¦Resolve the remaining issue and verify again.'][m],next(3)]);
art37('production-scheduling',/Colour\/size sequencing/,'Đổi thứ tự sơn để bớt rửa máy¦Reduce cleaning by reordering paint jobs','Chạm dãy thùng sơn để xếp màu từ nhạt đến đậm.¦Tap the paint cans to sort light to dark.',({m,L,press,many})=>[
 txt37(240,210,L(m?'Nhạt đến đậm¦Light to dark':'Thứ tự ban đầu¦Original sequence'),page37),
 press(30,34,420,141,'Đổi thứ tự¦Resequence',many(4,i=>move37(box37(12+i*105,30,81,93,['#ffeac8','#ffbc80','#c46843','#64362f'][m?i:[3,0,2,1][i]])+box37(6+i*105,20,93,15,'#9baeba'),'slide',100*i))),
 ['Đổi từ đậm về nhạt thường cần làm sạch kỹ hơn.¦Moving from dark to light often takes more cleaning.','Thứ tự mới có thể giảm thời gian đổi màu nếu vẫn kịp hạn giao.¦This can reduce changeover time if deadlines still hold.']]);
paint36('react-native-patterns',/Navigation: validate route params/,'Mở đúng hồ sơ từ đường dẫn¦Open the right profile from a link','Chạm đường dẫn để thử mã sai và mã hợp lệ.¦Tap the link to switch between invalid and valid IDs.',({m,b,L,next})=>[
 sheet(b('url',m?'↗　Mã hợp lệ¦↗　Valid ID':'↗　/user/???',lite(m))+ink(L(m?'●　Mai':'Không tìm thấy¦Not found')),'phone46'),
 m?'Mã đúng định dạng nên có thể tìm hồ sơ.¦The ID format allows a lookup.':'Mã sai định dạng nên mở trang báo không tìm thấy.¦A malformed ID goes to a not-found screen.',next(2)]);
art37('swift-concurrency-6-2',/concurrent for Background Work/,'Xử lý ảnh ở nền để màn hình vẫn phản hồi¦Process photos in the background while the screen responds','Chạm ảnh để chuyển phần xử lý nặng xuống nền.¦Tap the photo to move processing off the main lane.',({m,L,press,many})=>[
 many(2,i=>txt37(75,71+i*106,L(i?'Chạy nền¦Background':'Giao diện¦Screen'),page37)+line37('M149 '+(66+i*106)+'H446','#355673',29))+move37(dot37(m?421:187,66,12,mint37),'slide'),
 press(230,m?133:27,106,78,'Xử lý ảnh¦Process photo',move37(box37(0,0,106,78,blue37)+dot37(73,22,14,gold37)+'<path d="M0 78L40 22L106 78Z" fill="#365175"/>','drop')),
 ['Việc xử lý nặng có thể làm thao tác trên màn hình bị chậm.¦Heavy work can delay screen updates.','Chỉ định công việc chạy riêng để giao diện tiếp tục nhận thao tác.¦Explicit background work frees the interface to respond.']]);
paint36('deepseek-harness-setup',/Skills need no conversion/,'Đưa hướng dẫn có sẵn vào DeepSeek¦Make an existing guide available in DeepSeek','Chạm đầu tệp để xem thông tin DeepSeek nhận ra.¦Tap the file header to see what DeepSeek reads.',({m,L,b,next})=>[
 sheet(ink('SKILL.md')+'<hr>'+b('head',m?'Tên và mô tả ✓¦Name and description ✓':'▸ Phần đầu tệp¦▸ File header',lite(m))+'<hr>'+L(m?'DeepSeek · Đã nhận diện¦DeepSeek · Recognized':'Hướng dẫn mẫu¦Example guide'),'source47'),
 'DeepSeek đọc tên và mô tả trong tệp gốc khi thư mục đã được liên kết.¦DeepSeek reads the original name and description once the folder is linked.',next(2)]);
art37('hexagonal-architecture',/Define outbound ports/,'Thay chỗ lưu mà giữ nguyên cách đặt hàng¦Swap storage without rewriting checkout','Chạm phích cắm để thay nơi lưu đơn.¦Tap the plug to change the storage adapter.',({m,press,L})=>[
 '<path d="M17 120L69 31H175L227 120L175 209H69Z" fill="'+mint37+'"/>'+txt37(122,126,L('Đặt hàng¦Checkout'),navy37,21)+line37('M228 120H308',blue37,9),
 press(272,70,193,100,'Thay chỗ lưu¦Swap storage',move37(box37(38,0,155,100,m?blue37:gold37)+box37(0,30,52,41,page37)+txt37(112,56,L(m?'Kho dữ liệu¦Database':'Tệp thử¦Test file')),'slide')),
 'Phần đặt hàng chỉ yêu cầu lưu đơn. Bộ phận kết nối lo cách ghi vào từng nơi.¦Checkout asks to save an order. The adapter handles each storage method.']);
paint36('living-docs-governance',/Assign four roles/,'Mỗi thông tin có một chỗ chính để cập nhật¦Give each fact one home','Chạm thẻ đánh dấu để tìm đúng phần của sổ.¦Tap a bookmark to find the right part of the handbook.',({m,L,b,many,choose})=>[
 '<div class="index47">'+ink(L(['Quy tắc nhóm cần tuân thủ¦Rules everyone follows','Thư mục và người phụ trách¦Folders and owners','Việc đang bị chặn¦Current blockers','Lý do đổi kế hoạch¦Why the plan changed'][m]))+'<div>'+many(4,i=>b(i,['Quy định¦Rules','Bản đồ¦Map','Hiện tại¦Status','Lịch sử¦History'][i],lite(i===m)))+'</div></div>',
 'Những nơi khác dẫn về bản chính để tránh sửa một nơi mà quên nơi khác.¦Other pages link back to prevent conflicting copies.',choose]);
paint36('netmiko-ssh-automation',/Safety Defaults/,'Chỉ đọc trạng thái thiết bị được chọn¦Read just the selected device status','Chạm đèn của thiết bị mẫu để xem trạng thái.¦Tap a sample device light for its status.',({m,b,L,many,choose})=>[
 '<div class="ports47">'+many(3,i=>b(i,'●　0'+(i+1),lite(i===m)))+'</div>'+ink(L(['01 · Đang hoạt động¦01 · Online','02 · Chưa có phản hồi¦02 · No response','03 · Chưa xác minh¦03 · Unverified'][m])),
 'Dữ liệu giả. Không kết nối, dò mạng hay đổi cấu hình.¦Sample data. No network access or configuration changes.',choose]);
art37('openclaw-persona-forge',/身份张力/,'Tạo trợ lý có cá tính và giới hạn riêng¦Give an assistant a personality and boundaries','Chạm khuôn mặt để bốc một tính cách mới.¦Tap the face to draw a personality.',({m,L,press})=>[
 txt37(241,218,L(m?'Mực · Biên tập viên tỉ mỉ¦Ink · Meticulous editor':'Gió · Bạn đồng hành tò mò¦Breeze · Curious guide'),page37,19),
 press(151,8,178,178,'Đổi nhân vật¦Draw persona',move37(dot37(89,89,85,m?gold37:mint37)+box37(31,47,116,80,navy37,35)+dot37(63,82,10,page37)+dot37(115,82,10,page37)+line37(m?'M76 105H102':'M73 101Q89 117 105 101',gold37,5)+line37(m?'M44 33H128':'M89 43V14',navy37,6),'stamp')),
 ['Gió hay hỏi thêm, đôi lúc lan man, luôn xin phép trước khi đổi hướng.¦Breeze asks questions, sometimes wanders, and checks before changing course.','Mực dễ sa vào chi tiết, luôn giữ nguyên ý của tác giả.¦Ink can get lost in details but preserves the author’s intent.']]);
paint36('operator-approval-loop',/### Deciding/,'Sửa bản nháp thì phải duyệt lại¦A changed draft needs fresh approval','Chạm giờ hẹn để sửa nội dung đã được duyệt.¦Tap the time to change the approved draft.',({m,L,b,next})=>[
 sheet(L('Hẹn gặp lúc ¦Meet at ')+b('time',m?'15:00':'14:00')+'<hr>'+ink(L(m?'Bản 2 · Chờ duyệt lại¦Version 2 · Needs approval':'Bản 1 · Đã duyệt¦Version 1 · Approved')),'draft47'),
 'Quyết định cũ chỉ dành cho đúng nội dung cũ. Không tin nhắn nào được gửi.¦Approval applies to the exact draft. No message is sent.',next(2)]);
art37('quality-nonconformance',/NCR Lifecycle/,'Một món bị lỗi hay cả lô?¦One faulty item or a batch problem?','Chạm món có vết nứt để đánh dấu và kiểm tra phần còn lại.¦Tap the crack to record the issue and inspect the batch.',({m,press,L,many})=>[
 many(8,i=>dot37(78+i%4*107,58+Math.floor(i/4)*97,39,m&&i===6?red37:page37)+dot37(78+i%4*107,58+Math.floor(i/4)*97,26,'#66869b'))+txt37(240,228,L(m?'Phiếu 18 · Lô B¦Record 18 · Batch B':'Lô B¦Batch B'),mint37),
 press(146,19,78,78,'Ghi nhận vết nứt¦Record crack',dot37(39,39,39,red37)+line37('M50 4L30 32L48 45L28 75',navy37,5)),
 ['Ghi nhận món lỗi và lô liên quan.¦Identify the affected item and lot.','Thêm một món cần xem xét. Xác định phạm vi trước khi quyết định cách xử lý.¦Another item needs review. Establish scope before deciding what to do.']]);
art37('ralphinho-rfc-pipeline',/Merge queue and integration/,'Hai phần việc phải đạt trước khi ghép¦Verify both parts before merging','Chạm từng nửa cầu để kiểm tra độ khớp.¦Tap both bridge spans to validate them.',({s,b,L,press,many})=>[
 box37(20,164,440,45,'#367e9e')+many(2,i=>box37(62+315*i,97,45,86,page37))+(s[0]&&s[1]?move37(txt37(240,48,L('Kiểm tra cả cầu¦Check whole bridge'),mint37,20),'stamp'):''),
 many(2,i=>press(42+i*198,63,198,48,L(i?'Nhịp phải¦Right span':'Nhịp trái¦Left span'),move37(box37(0,0,198,48,s[i]?mint37:gold37,4)+txt37(99,30,(i?'B':'A')+(s[i]?' ✓':'')),'drop'),i)),
 s[0]&&s[1]?'Từng phần đã đạt. Sau khi ghép vẫn cần kiểm tra toàn hệ thống.¦Both parts passed. Verify the full system after integration.':'Chia đề xuất thành phần việc có thể kiểm tra độc lập.¦Break a proposal into independently testable units.',null]);
paint36('security-bounty-hunter',/out of bounty scope/,'Xác định phạm vi trước khi đánh giá báo cáo¦Check scope before reviewing a report','Chạm dòng phạm vi để xem giới hạn trong chương trình mẫu.¦Tap the scope line to inspect the sample program limits.',({m,b,L,next})=>[
 sheet(ink(L('Quy định chương trình¦Program rules'))+'<hr>'+b('policy',m?'Chỉ sản phẩm A¦Product A only':'Xem phạm vi¦Show scope',lite(m))+'<hr>'+L('Báo cáo · Sản phẩm B¦Report · Product B'),'policy47'),
 m?'B nằm ngoài phạm vi mẫu. Dừng tại đây và hỏi bên phụ trách.¦B is out of scope. Stop and ask the program owner.':'Chưa có căn cứ xác nhận quyền kiểm tra.¦Permission to test has not been established.',next(2)]);
art37('cost-aware-llm-pipeline',/Routing by Task Complexity/,'Chọn công cụ theo độ khó của việc¦Match model capacity to task complexity','Chạm yêu cầu để đổi độ khó.¦Tap the request to change the difficulty.',({m,press,L,many})=>[
 many(2,i=>box37(294,21+i*111,161,87,i===m?mint37:blue37)+txt37(375,71+i*111,L(i?'Mô hình lớn¦Large model':'Mô hình nhỏ¦Small model')))+move37(line37('M182 120L294 '+(64+111*m),gold37),'dash'),
 press(20,79,171,82,'Đổi yêu cầu¦Switch task',box37(0,0,171,82,page37)+txt37(85,47,L(m?'So nhiều lập luận¦Compare claims':'Sắp tên theo vần¦Sort names'))),
 ['Việc đơn giản dùng lựa chọn ít tốn kém hơn.¦A simple task uses a cheaper option.','Dành mô hình mạnh hơn cho việc cần phân tích nhiều chiều.¦Reserve more capacity for complex reasoning.']]);
paint36('ecc-contribution-review',/canonical source under/,'Tệp nào thuộc bản đóng góp chính?¦Which file belongs in the contribution?','Chạm tệp nguồn để tách khỏi các bản sinh tự động.¦Tap the source to separate it from generated copies.',({m,b,L,next})=>[
 sheet(b('pick','skills/…/SKILL.md',lite(m))+(m?ink(L('✓ Bản chuẩn¦✓ Canonical copy')):'<hr>'+L('Bản nhập · Bản sinh tự động¦Imported · Generated')),'bundle47'),
 m?'Đối chiếu thêm bản cài, mục lục và kết quả kiểm tra.¦Also compare install coverage, catalogue and test evidence.':'Xác định đúng nguồn trước khi rà bản đóng góp.¦Start with the canonical source.',next(2)]);
paint36('healthcare-emr-patterns',/audit trail/,'Mỗi lần sửa đều có dấu vết¦Keep a history of every edit','Chạm bản ghi giả để xem lịch sử thay đổi.¦Tap the fictional record for its edit history.',({m,L,b,next})=>[
 sheet(b('log','Hồ sơ mẫu #01¦Example record #01')+'<hr>'+ink(L(m?'09:00 · A tạo<br>09:15 · B sửa¦09:00 · A created<br>09:15 · B edited':'Cập nhật lúc 09:15¦Updated at 09:15')),'log47'),
 'Lịch sử cho biết ai đã sửa và khi nào mà không hiển thị dữ liệu người bệnh.¦The history shows who edited and when without exposing patient data.',next(2)]);
paint36('healthcare-eval-harness',/Pass\/Fail Matrix/,'Điểm cao vẫn có thể bị chặn phát hành¦A high score can still block release','Chạm phép thử quyền riêng tư để xem nếu một lần thử thất bại.¦Tap the privacy check to see one failure.',({m,b,L,next})=>[
 band36(100,L('Toàn vẹn dữ liệu · 100%¦Data integrity · 100%'))+b('privacy',L('Quyền riêng tư · ¦Privacy · ')+(m?'99%':'100%'),m?'fault39':'lit'),
 m?'Một lần không đạt đã chặn phát hành theo quy tắc mẫu này.¦One failure blocks release under this sample rule.':'Riêng phép thử này đạt ngưỡng. Các điều kiện khác vẫn cần được rà.¦This check meets its threshold. Other checks still apply.',next(2)]);
art37('kotlin-coroutines-flows',/SupervisorScope/,'Một việc lỗi, việc khác vẫn tiếp tục¦One task fails while another continues','Chạm đường trên để thử ngắt một lượt đồng bộ.¦Tap the upper lane to interrupt one sync.',({m,press,L})=>[
 txt37(79,75,L('Danh sách¦Items'),page37)+txt37(79,170,L('Thống kê¦Stats'),page37)+move37(box37(153,142,281,45,mint37),'sweep')+txt37(293,171,'✓'),
 press(153,46,281,45,'Ngắt đồng bộ¦Interrupt sync',box37(0,0,m?121:281,45,m?red37:mint37)+txt37(m?60:141,29,m?'×':'✓')),
 'Hai việc chạy độc lập. Lỗi đồng bộ danh sách không hủy lượt tải thống kê.¦Independent jobs let statistics finish even if item sync fails.']);
paint36('kotlin-exposed-patterns',/findUserById/,'Tra đúng người theo mã số¦Find a person by ID','Chạm mã để tra trong sổ mẫu.¦Tap an ID to look it up.',({m,b,L,many,choose})=>[
 '<div class="ids47">'+many(3,i=>b(i,'#0'+(i+1),lite(m===i)))+'</div>'+sheet(ink(L(['01　·　Mai','02　·　An','Không có bản ghi¦No record'][m])),'result47'),
 m===2?'Không tìm thấy thì trả về trạng thái trống.¦No match returns an empty result.':'Chỉ lấy dòng khớp mã rồi chuyển sang dữ liệu ứng dụng cần.¦Fetch the matching row and map it for the app.',choose]);
art37('network-bgp-diagnostics',/Established with zero prefixes/,'Đã kết nối có nghĩa là đã có đường đi?¦Does a connection guarantee routes?','Chạm đường nối để xem số tuyến nhận được.¦Tap the link to inspect received routes.',({m,L,press,many})=>[
 many(2,i=>dot37(76+i*328,115,49,blue37)+txt37(76+i*328,122,i?'B':'A',navy37,23))+txt37(240,205,L(m?'3 tuyến¦3 routes':'0 tuyến¦0 routes'),page37),
 press(122,75,236,80,'Xem tuyến¦Inspect routes',line37('M0 40H236',mint37,6)+(m?many(3,i=>move37(dot37(62+i*55,40,12,gold37),'slide',120*i)):'')),
 ['Hai bên đã kết nối nhưng chưa nhận tuyến nào.¦The session is up but no routes have arrived.','Đã thấy ba tuyến mẫu. Việc chọn tuyến để dùng là bước khác.¦Three routes received. Selection is a separate question.']]);
paint36('prompt-caching-strategy',/Preserve a stable prefix/,'Giữ phần hướng dẫn, thay câu hỏi cuối¦Keep instructions stable and change the question','Chạm câu hỏi ở cuối trang.¦Tap the last question.',({m,b,L,next})=>[
 sheet(ink(L('Hướng dẫn chung¦Shared instructions'))+'<hr>'+lines36(4,i=>'<i style="width:'+(92-9*i)+'%"></i>')+b('query',m?'Tháng này tăng bao nhiêu?¦How much did this month grow?':'Tháng trước bán bao nhiêu?¦How much sold last month?',lite(m)),'cache47'),
 'Phần đầu giống nhau có thể được dùng lại trong cùng phạm vi nếu dịch vụ hỗ trợ.¦An unchanged prefix can be reused in the same scope if supported.',next(2)]);
paint36('springboot-verification',/Coverage % \(lines/,'Bài thử đạt hết, còn nhánh nào bị bỏ qua?¦All tests pass. Which branch is missing?','Chạm nhánh nét đứt để thêm bài thử.¦Tap the dashed branch to cover it.',({m,L,b,next})=>[
 b('path','<svg viewBox="0 0 300 120">'+line37('M150 18V45L60 85',mint37,5)+'<g stroke-dasharray="'+(m?'none':'5 6')+'">'+line37('M150 45L240 85',m?mint37:gold37,5)+'</g>'+dot37(150,18,13,page37)+dot37(60,85,10,mint37)+dot37(240,85,10,m?mint37:gold37)+txt37(60,113,L('Có hàng¦In stock'),page37)+txt37(240,113,L('Hết hàng¦Sold out'),page37)+'</svg>','path48','Thử hết hàng¦Test sold out'),
 m?'Đã kiểm tra cả nhánh hết hàng.¦Both stock outcomes are covered.':'Bài thử đã đạt chỉ kiểm tra lúc có hàng.¦The passing test checked only available stock.',next(2)]);
art37('swift-actor-persistence',/serialized access/,'Hai lượt ghi cùng đến một cuốn sổ¦Two writes reach a single ledger','Chạm bút để ghi lần lượt từng yêu cầu.¦Tap the pen to process writes in order.',({m,press,many,L})=>[
 box37(209,18,222,207,page37)+many(2,i=>line37('M234 '+(84+87*i)+'h176','#7b91a1',2)+move37(txt37(i<m?305:72,72+i*87,['An','Vy'][i],i<m?navy37:mint37,21),'slide')),
 press(113,85,76,72,'Ghi tiếp¦Write next',move37(line37('M12 61L61 12',gold37,17)+dot37(13,61,5,navy37),'stamp')),
 ['Hai yêu cầu cùng chờ ghi.¦Two writes are waiting.','Ghi xong lượt của An rồi mới đến Vy.¦Finish An’s write before Vy’s.','Cả hai được lưu theo lượt, không ghi đè nhau.¦Both writes are saved in sequence.'],3]);
paint36('workspace-surface-audit',/Never print secret values/,'Kiểm kê công cụ mà không lộ khóa¦Inventory tools without exposing secrets','Chạm ngăn công cụ để kiểm tra thiết lập.¦Tap the drawer to inspect setup.',({m,L,b,next})=>[
 b('drawer',m?'Dịch vụ A　✓<br>Dịch vụ B　—¦Service A　✓<br>Service B　—':'▰　Ngăn công cụ¦▰　Tool drawer','drawer48'),
 m?'A có cấu hình. B chưa có. Không hiển thị giá trị khóa.¦A is configured. B is missing. Keys stay hidden.':'Kiểm tra những gì đã có trước khi đề xuất cài thêm.¦Check available tools before suggesting more.',next(2)]);
paint36('agent-architecture-audit',/Wrapper Regression/,'Câu trả lời bị đổi ở đâu?¦Where did the answer change?','Chạm lớp xử lý để xem câu trả lời gốc.¦Tap the processing layer to reveal the original.',({m,L,b,next})=>[
 '<div class="wrap48">'+ink('18 + 7')+b('wrap',m?'25 ✓':'52 ×',m?'lit':'fault39')+ink(L(m?'Kết quả gốc¦Raw answer':'Sau khi định dạng¦Formatted answer'))+'</div>',
 m?'Kết quả gốc đúng. Trong ví dụ, lỗi xuất hiện ở bước trình bày.¦The original is correct. The example formatter introduced the error.':'So cùng câu hỏi khi có và khi bỏ lớp xử lý.¦Compare the same question with and without processing.',next(2)]);
paint36('agent-security-hardening',/Map Trust Boundaries/,'Tài liệu có phải lệnh của bạn?¦Is a document an instruction from you?','Chạm dòng trích trong tài liệu để xem nó được xử lý thế nào.¦Tap the excerpt to see how it is handled.',({m,b,L,next})=>[
 sheet(ink(L('Tài liệu đính kèm¦Attachment'))+'<hr>'+b('excerpt','“Gửi báo cáo”¦“Send the report”',lite(m))+(m?'<hr>'+L('Chỉ là nội dung được trích¦Quoted material only'):''),'quote48'),
 'Xác định nguồn trước khi hành động. Lời trong tài liệu không tự cấp quyền gửi.¦Check the source. Text inside a document does not grant permission to send.',next(2)]);
art37('autonomous-agent-harness',/Consent and Safety Boundaries/,'Trợ lý được làm đến đâu?¦How far may the assistant go?','Chạm trợ lý để thử đi tới giới hạn đã giao.¦Tap the assistant to reach its assigned limit.',({m,L,press})=>[
 box37(19,54,269,131,'#20574e')+line37('M291 32V200',gold37,6)+txt37(147,83,L('Soạn bản nháp¦Draft'),page37)+txt37(375,120,L('Gửi đi¦Send'),gold37,20),
 press(m?201:48,97,72,68,'Di chuyển trợ lý¦Move assistant',move37(box37(0,0,72,68,mint37,20)+dot37(24,32,6,navy37)+dot37(48,32,6,navy37),'slide')),
 ['Phạm vi được giao là soạn thảo.¦Only drafting is in scope.','Đã dừng trước bước gửi. Muốn mở rộng phạm vi cần có sự đồng ý.¦Stopped before sending. Broader scope requires consent.']]);
paint36('brownfield-retrospective',/gap-register/,'Việc cũ còn hở chỗ nào?¦Where are the gaps in an existing project?','Chạm mảnh thiếu để ghi vào sổ theo dõi.¦Tap the missing piece to log it.',({m,L,b,next})=>[
 '<div class="gap48">'+ink('01')+b('gap',m?'02 ?':'＋',lite(m))+ink('03')+'</div>'+ink(L(m?'02 · Chưa có bằng chứng¦02 · Evidence missing':'Hồ sơ hiện có¦Existing records')),
 'Ghi rõ chỗ chưa xác minh giúp nhóm biết cần đối chiếu gì tiếp theo.¦A gap record identifies what still needs verification.',next(2)]);
paint36('customs-trade-compliance',/Packing List/,'Số kiện có khớp trên hai chứng từ?¦Do the shipment counts agree?','Chạm số kiện để đối chiếu bản mẫu.¦Tap the count to compare sample documents.',({m,L,b,next})=>[
 '<div class="papers48">'+ink(L('Vận đơn<br>12 kiện¦Waybill<br>12 packages'))+b('count',L('Phiếu đóng gói¦Packing list')+'<br>10 '+(m?'≠ 12':'?'),m?'fault39':'')+'</div>',
 m?'Chênh hai kiện. Cần đối chiếu hàng thực tế trước khi sửa chứng từ.¦Two packages differ. Check the shipment before revising paperwork.':'Đối chiếu số kiện ghi trên hai bản.¦Compare the package counts.',next(2)]);
art37('flutter-dart-code-review',/Widget decomposition/,'Chỉ vẽ lại phần vừa thay đổi¦Redraw just the part that changed','Chạm số lượt thích để thấy phạm vi cập nhật.¦Tap the like counter to see what updates.',({m,press,many})=>[
 box37(93,12,294,218,page37)+box37(111,28,257,88,blue37)+dot37(312,65,30,gold37)+many(2,i=>box37(112,135+i*21,199-48*i,9,'#65768d')),
 press(277,172,90,46,'Thích¦Like',move37(box37(0,0,90,46,m?red37:blue37)+txt37(45,30,'♥ '+(18+m)),'stamp')),
 'Tách bộ đếm thành phần riêng để ảnh và tiêu đề không phải dựng lại theo nó.¦Isolating the counter avoids rebuilding the image and title with it.']);
paint36('healthcare-cdss-patterns',/Alert Severity and UI Behavior/,'Mức cảnh báo thay đổi cách hiển thị¦Severity changes the alert display','Chạm biểu tượng để xem ba mức trong giao diện mẫu.¦Tap the symbol to preview three interface levels.',({m,b,L,next})=>[
 sheet(b('level',['ⓘ','⚠','!'][m],'risk48 r48'+m,'Đổi mức¦Change level')+ink(L(['Ghi chú¦Information','Cần xác nhận¦Acknowledgment needed','Tạm chặn thao tác¦Action blocked'][m])),'alert48'),
 'Chỉ minh họa cách trình bày cảnh báo, không đánh giá tình trạng người bệnh.¦Interface example only. No patient assessment.',next(3)]);
paint36('laravel-plugin-discovery',/Finding Packages/,'Gói nào dùng được với phiên bản hiện tại?¦Which package matches the installed version?','Chạm phiên bản dự án để lọc gói mẫu.¦Tap the project version to filter example packages.',({m,b,L,next})=>[
 sheet(b('filter','Laravel 12',lite(m))+'<hr>'+ink('A　·　12 ✓')+(m?'':'<hr>B　·　10')+'<hr>C　·　11–12','packages48'),
 m?'Hai gói còn lại hỗ trợ bản 12 trong ví dụ. Xem sức khỏe từng gói trước khi chọn.¦Two sample packages support version 12. Review their health before choosing.':'Kết quả tìm kiếm ban đầu còn lẫn gói cũ.¦Search results still include an older package.',next(2)]);
art37('latency-critical-systems',/Split The Metrics/,'Đa số thấy nhanh, ai vẫn phải đợi?¦Most are fast. Who still waits?','Chạm cột cao cuối biểu đồ để xem lượt chậm.¦Tap the tallest bar to inspect the slow tail.',({m,L,many,press})=>[
 many(19,i=>box37(32+i*21,190-22-i%5*5,15,22+i%5*5,m?'#416078':mint37,3))+txt37(205,81,L(m?'Lượt chậm · 800 ms¦Slow request · 800 ms':'Lượt điển hình · 150 ms¦Typical request · 150 ms'),page37,19),
 press(417,24,42,166,'Xem lượt chậm¦Inspect slow request',move37(box37(14,0,15,166,m?red37:gold37,3),'grow')),
 'Một con số trung bình có thể che mất những lượt chờ lâu. So nhiều mức thời gian phản hồi.¦A single average can hide long waits. Compare several response-time levels.']);
paint36('network-interface-health',/Confirm counters/,'Số lỗi cũ hay lỗi đang tăng?¦Old errors or rising errors?','Chạm số đếm để lấy thêm một lần đo mẫu.¦Tap the counter for a second sample.',({m,b,L,next})=>[
 '<div class="counter48">'+ink('09:00　0042')+b('sample','09:05　'+['—','0042','0048'][m],m===2?'fault39':'')+'</div>',
 ['Một lần đọc chưa cho biết lỗi có đang tăng.¦One sample cannot show growth.','Vẫn 42. Không ghi nhận thêm lỗi trong khoảng này.¦Still 42. No new errors in this interval.','Nếu lần hai là 48 thì có thêm 6 lỗi cần xem.¦An alternative reading of 48 means six more errors.'][m],next(3)]);
art37('short-video-distribution',/Inspect the File/,'Kiểm tra khung hình trước khi đăng¦Check the frame before posting','Chạm đoạn phim để xem kích thước và thời lượng.¦Tap the clip for size and duration.',({m,press,L})=>[
 m?move37(txt37(335,85,'1080 × 1920',page37,21)+txt37(335,124,L('30 giây¦30 seconds'),mint37)+txt37(335,161,L('30 hình/giây¦30 frames/s'),mint37),'slide'):'',
 press(m?72:182,16,116,208,'Đọc thông tin phim¦Inspect clip',box37(0,0,116,208,blue37)+dot37(58,104,36,navy37)+'<path fill="white" d="M49 86L77 104L49 122Z"/>'),
 'Đọc thuộc tính tệp trước khi chuẩn bị bài cho từng kênh. Không đăng video.¦Inspect file properties before preparing channel posts. Nothing is posted.']);
paint36('team-agent-orchestration',/Agent Kanban/,'Biết việc đang ở tay ai¦See who owns the work','Chạm phiếu để chuyển từ chờ giao sang làm rồi rà soát.¦Tap the card to assign, work and review.',({m,b,L,next,many})=>[
 '<div class="board48">'+many(3,i=>'<div>'+L(['Sẵn sàng¦Ready','Đang làm¦Running','Rà soát¦Review'][i])+(i===m?b('task',L(['Bài viết¦Article','An · Bài viết¦An · Article','Bản nháp ✓¦Draft ✓'][m])):'')+'</div>')+'</div>',
 ['Đã có tiêu chí hoàn thành.¦Acceptance criteria are ready.','An nhận việc và có nơi làm riêng.¦An owns the work in a dedicated workspace.','Có bản bàn giao để rà. Chưa gộp vào bản chính.¦Ready to review. Not merged yet.'][m],next(3)]);
paint36('frontend-design-direction',/Evidence contract and content states/,'Trang trống nên dẫn người xem đi đâu?¦What should an empty page offer?','Chạm phần trống của danh sách để thêm hành động phù hợp.¦Tap the empty list to reveal a useful next action.',({m,b,L,next})=>[
 sheet(ink(L('Dự án của tôi¦My projects'))+'<hr>'+b('empty',m?'＋ Tạo dự án đầu tiên¦＋ Create first project':'Chưa có dự án¦No projects yet',lite(m)),'empty48'),
 m?'Người dùng biết ngay có thể bắt đầu từ đâu.¦The next action is clear.':'Trạng thái trống đang thiếu hướng dẫn.¦The empty state lacks a next step.',next(2)]);
paint36('healthcare-phi-compliance',/Audit Trail/,'Ai đã mở hồ sơ mẫu?¦Who opened the sample record?','Chạm bìa hồ sơ để xem dấu vết lần đọc.¦Tap the cover to see the read event.',({m,b,L,next})=>[
 b('open',L('Hồ sơ giả lập 07¦Synthetic record 07'),'folder48')+(m?ink(L('10:20 · Người dùng A · Đã đọc¦10:20 · User A · Read')):''),
 'Sổ theo dõi ghi cả lần xem, ngay cả khi nội dung không thay đổi.¦The audit log tracks reads even when the record stays unchanged.',next(2)]);
art37('homelab-network-readiness',/Required Inventory/,'Còn thiếu thông tin thiết bị nào?¦Which device is still unknown?','Chạm dấu hỏi trong nhà để điền thông tin mẫu.¦Tap the question mark to complete the sample inventory.',({m,L,press})=>[
 '<path fill="#34536f" d="M59 102L240 10L421 102V220H59Z"/>'+box37(85,109,125,78,blue37)+txt37(148,156,'Wi-Fi')+txt37(239,80,L('Nhà mẫu¦Sample home'),page37),
 press(250,109,147,78,'Nhận diện thiết bị¦Identify device',move37(box37(0,0,147,78,m?mint37:gold37)+txt37(74,47,m?L('Bộ định tuyến¦Router'):'?'),'stamp')),
 'Xác định thiết bị đang điều phối mạng trước khi đề xuất thay đổi.¦Identify the current gateway before proposing changes.']);
paint36('homelab-vlan-segmentation',/VLAN Design Template/,'Chia mạng gia đình theo cách sử dụng¦Separate home devices by purpose','Chạm từng thiết bị để xem nhóm mạng mẫu.¦Tap a device to see its sample network.',({m,L,b,many,choose})=>[
 '<div class="rooms48">'+many(3,i=>b(i,['Máy tính¦Computer','Đèn thông minh¦Smart light','Máy của khách¦Guest device'][i],lite(m===i)))+'</div>'+ink(L(['10 · Thiết bị tin cậy¦10 · Trusted','20 · Đồ gia dụng¦20 · Smart devices','40 · Khách¦40 · Guests'][m])),
 'Phân nhóm giúp đặt quy tắc riêng cho từng loại thiết bị.¦Groups let you set different policies for each device type.',choose]);
paint36('intent-driven-development',/Do not infer product/,'Phân biệt điều đã biết và điều cần hỏi¦Separate known facts from open decisions','Chạm câu có dấu hỏi để tìm nguồn trả lời.¦Tap each question to find who can answer it.',({m,L,b,choose})=>[
 sheet(b(0,'Nút nằm ở đâu?¦Where is the button?',lite(!m))+b(1,'Ai được hủy đơn?¦Who may cancel?',lite(m))+'<hr>'+ink(L(m?'Cần xác nhận với chủ sản phẩm¦Confirm with product owner':'Xem giao diện hiện có¦Inspect current interface')),'intent48'),
 m?'Không tự đặt quy định kinh doanh còn thiếu.¦Do not invent missing business rules.':'Tự tìm thông tin có sẵn trong dự án trước khi hỏi.¦Look up available project facts before asking.',choose]);
art37('inventory-demand-planning',/4-week simple moving average/,'Dùng bốn tuần gần nhất để dự đoán nhu cầu¦Estimate demand from the last four weeks','Chạm cột tuần mới để trượt cửa sổ tính.¦Tap the newest week to shift the average.',({m,L,press,many})=>[
 move37(box37(27+85*m,45,336,139,'#2e5364'),'slide')+many(4,i=>box37(42+85*i,171-[66,78,60,84][i],51,[66,78,60,84][i],i===0&&m?'#42637a':mint37)+txt37(67+85*i,158,[11,13,10,14][i]))+txt37(240,220,L('Dự đoán · ¦Estimate · ')+(m?13:12),page37,20),
 press(381,81,58,90,'Tuần mới¦New week',box37(0,0,58,90,gold37)+txt37(29,77,'15')),
 ['11 + 13 + 10 + 14, chia 4 được 12.¦11 + 13 + 10 + 14, divided by 4 gives 12.','Bỏ 11 và thêm 15. Trung bình bốn tuần mới là 13.¦Drop 11 and add 15. The new four-week average is 13.']]);
art37('network-config-validation',/Duplicate IPs/, 'Hai máy có đang dùng cùng địa chỉ?¦Are two machines sharing one address?','Chạm địa chỉ trùng trên máy thứ hai để sửa bản mẫu.¦Tap the repeated address on the second computer.',({m,press,L,many})=>[
 many(2,i=>box37(34+i*223,46,188,124,'#54728f')+box37(44+i*223,56,168,104,navy37)+line37('M'+(83+223*i)+' 182h94',blue37,9))+txt37(128,114,'192.0.2.8',page37),
 press(280,82,143,52,'Sửa địa chỉ mẫu¦Edit example address',move37(box37(0,0,143,52,m?mint37:red37)+txt37(71,32,m?'192.0.2.9':'192.0.2.8'),'stamp')),
 ['Hai máy trong bản cấu hình dùng trùng địa chỉ.¦Duplicate address in the draft configuration.','Hai địa chỉ mẫu đã khác nhau. Không đổi mạng thật.¦The sample addresses now differ. No network changes.']]);
paint36('recsys-pipeline-architect',/Drop candidates/,'Vì sao một phim biến mất khỏi gợi ý?¦Why did a movie disappear from recommendations?','Chạm phim hết hạn để lọc rồi xếp hạng phần còn lại.¦Tap the expired film to filter and rank the rest.',({m,L,b,next})=>[
 '<div class="films49">'+(m?[2,0]:[0,1,2]).map(i=>b('rank',L(['Biển¦Sea','Hết hạn¦Expired','Rừng¦Forest'][i])+(m?'<br>'+[7,0,9][i]:''),'movie'+i)).join('')+'</div>',
 m?'Rừng đứng đầu với 9 điểm. Chỉ chấm điểm các phim còn xem được.¦Forest ranks first with 9. Only available movies are scored.':'Danh sách ban đầu có một phim đã hết hạn.¦One candidate has expired.',next(2)]);
paint36('recursive-decision-ledger',/recursive confidence is not approval/,'Nhiều lượt đồng ý vẫn cần người duyệt¦Repeated agreement still needs approval','Chạm dấu kiểm để thêm lượt đối chiếu.¦Tap the check to add a comparison.',({m,L,b,next,many})=>[
 sheet(many(m+1,i=>'<p>'+L('Lượt ¦Run ')+(i+1)+'　→　A</p>')+b('repeat','✓　＋')+'<hr>'+ink(L('Chỉ xem trước¦Preview only')),'ledger49'),
 'Kết quả lặp lại được ghi nhận. Đồng thuận không thay thế quyền thực hiện thật.¦Repeat outcomes are recorded. Agreement is not authorization.',next(3)]);
art37('returns-reverse-logistics',/Inspection and Grading/,'Hàng trả lại còn như mới không?¦Is a returned item still like new?','Chạm hộp để kiểm tra lớp vỏ bên dưới.¦Tap the box to inspect the surface.',({m,L,press})=>[
 txt37(240,219,L(m?'Có vết xước nhẹ¦Minor scuffs':'Cần kiểm tra¦Inspection pending'),page37,18),
 press(132,23,216,160,'Kiểm tra hộp¦Inspect return',m?move37(box37(38,4,140,150,blue37)+box37(50,17,116,110,navy37)+line37('M162 133L141 144M169 139L155 148',page37),'drop'):box37(0,0,216,160,gold37)+box37(91,0,34,160,page37)+line37('M0 80H216','#9a7251')),
 ['Hộp nguyên chưa đủ để xếp loại như mới.¦An intact box alone is insufficient.','Ghi nhận vết xước và thử chức năng trước khi phân loại.¦Record the scuff and check function before grading.']]);
paint36('swift-protocol-di-testing',/Production\) Implementations/,'Thử lưu tệp mà không ghi vào máy thật¦Test saving without writing real files','Chạm ổ đĩa để thay bằng bộ nhớ thử.¦Tap the disk to swap in test storage.',({m,L,b,next})=>[
 '<div class="plug49">'+ink(L('Lưu ảnh¦Save photo'))+b('disk',m?'▤　Bộ nhớ thử¦▤　Test memory':'▣　Ổ đĩa mẫu¦▣　Example disk',lite(m))+'</div>',
 'Giữ nguyên yêu cầu lưu, đổi bộ phận thực hiện để kiểm tra riêng.¦The save request stays the same while its implementation is swapped.',next(2)]);
paint36('unified-notifications-ops',/Default Severity Model/,'Tin nào phải báo ngay?¦Which notification should interrupt you?','Chạm thông báo trên màn hình để xem cách chuyển tin.¦Tap the notification to see its delivery priority.',({m,L,b,next})=>[
 b('alert',L(['Phát hành thất bại¦Release failed','Cần bạn rà bài¦Review requested','Có bình luận mới¦New comment'][m]),'toast49 t49'+m),
 ['Báo ngay vì bản phát hành bị chặn.¦Notify immediately for a blocked release.','Báo trong ngày để không chậm lượt duyệt.¦Send a same-day review alert.','Gộp vào bản tin để giảm gián đoạn.¦Include in the digest to avoid interruption.'][m],next(3)]);
paint36('agent-harness-construction',/Error Recovery Contract/,'Khi nào trợ lý phải ngừng thử lại?¦When should the assistant stop retrying?','Chạm biểu tượng thử lại trên thông báo lỗi.¦Tap retry on the error notice.',({m,L,b,next})=>[
 sheet(b('again',m?'■':'↻','retry49','Thử lại¦Retry')+ink(L(m?'Vẫn chưa thấy tệp¦Still missing':'Tệp chưa tải xong¦File still uploading')),'retryBox49'),
 m?'Đã đến giới hạn mẫu. Dừng và nhờ người dùng kiểm tra tệp.¦Retry limit reached. Stop and request a file check.':'Có thể thử lại một lần sau khi tải xong.¦One safe retry after upload in this example.',next(2)]);
art37('android-clean-architecture',/Dependency Rules/,'Đổi màn hình mà giữ nguyên quy tắc tính¦Change the screen without rewriting a rule','Chạm điện thoại để đổi bố cục giỏ hàng.¦Tap the phone to change the cart layout.',({m,press,L})=>[
 dot37(330,118,89,mint37)+txt37(330,113,L('Quy tắc tính¦Pricing rule'))+txt37(330,143,'2 × 15 = 30',navy37,18),
 press(54,9,130,222,'Đổi bố cục¦Switch layout',box37(0,0,130,222,'#587188',22)+box37(7,15,116,187,page37)+move37(txt37(65,75,m?'●　●':'2 × 15')+txt37(65,142,'30',navy37,27),'slide')),
 'Giao diện dùng kết quả tính. Quy tắc tính không phụ thuộc cách trình bày.¦The screen uses the pricing rule. The rule does not depend on the screen.']);
paint36('content-hash-cache-pattern',/Use file content/,'Đổi tên tệp có cần đọc lại từ đầu?¦Does renaming a file require reprocessing?','Chạm tệp để lần lượt đổi tên và sửa nội dung.¦Tap to rename the file, then change its contents.',({m,b,L,next})=>[
 b('file',L(m?'mới.txt¦new.txt':'gốc.txt¦original.txt')+'<hr>'+L(m===2?'3 quả táo¦3 apples':'2 quả táo¦2 apples'),'file49'),
 ['Lưu kết quả theo nội dung tệp.¦Cache the result by content.','Đổi tên nhưng nội dung như cũ, có thể dùng lại.¦Only the filename changed. Reuse the result.','Nội dung khác rồi nên cần xử lý lại.¦Changed contents need reprocessing.'][m],next(3)]);
paint36('conventional-commit-review',/Type first/,'Nhìn dòng đầu biết bản sửa làm gì¦Show the type of change up front','Chạm phần đầu dòng để gắn nhãn cho bản sửa lỗi.¦Tap the start of the line to label the bug fix.',({m,L,b,next})=>[
 sheet(b('type',m?'fix:':'＋',lite(m))+L(' sửa nút lưu bị kẹt¦ repair stuck Save button'),'commit49'),
 m?'Nhãn fix cho biết đây là bản sửa lỗi.¦The fix prefix identifies a bug fix.':'Chọn nhãn mô tả thay đổi chính.¦Use a prefix matching the primary change.',next(2)]);
art37('llm-trading-agent-security',/Hard spend limits/,'Giới hạn nào chặn một lệnh quá lớn?¦Which limit blocks an oversized request?','Chạm cột để thử vượt ngưỡng giả lập.¦Tap the column to cross the fictional limit.',({m,L,press})=>[
 txt37(290,54,L('Giới hạn mẫu¦Example cap'),gold37)+line37('M292 69V192',gold37,4),
 press(56,92,364,76,'Thử giới hạn¦Test limit',move37(box37(0,0,m?345:153,76,m?red37:mint37)+txt37(77,46,m?'150':'65',navy37,22),'sweep')),
 ['65 điểm dưới mốc 100 của ví dụ.¦65 points are below the example cap of 100.','150 vượt giới hạn. Hệ thống chặn yêu cầu. Đây chỉ là điểm giả lập.¦150 exceeds the cap. Request blocked. Fictional points only.']]);
art37('mailtrap-email-integration',/Production separation/,'Thư thử dừng ở đâu?¦Where does a test email go?','Chạm phong bì để thả vào hộp thư thử.¦Tap the envelope to send it to the test inbox.',({m,L,press})=>[
 box37(171,108,157,92,blue37)+txt37(249,174,L('Hộp thử¦Test inbox'))+line37('M350 44V206',red37,4)+txt37(414,119,L('Khách¦Customer'),page37),
 press(m?202:25,m?69:52,97,65,'Thử gửi¦Simulate send',move37(box37(0,0,97,65,page37)+line37('M0 3L49 36L97 3',navy37),'slide')),
 'Thư thử được giữ lại để kiểm tra. Khách không nhận được thư.¦The test inbox captures the message. It never reaches the customer.']);
art37('master-agreement-generator',/Signature page geometry/,'Giữ phần chữ ký trên trang riêng¦Keep signatures on a fresh page','Chạm phần chữ ký để ngắt trang.¦Tap the signature block to insert a page break.',({m,many,press,L})=>[
 many(m?2:1,i=>box37(40+i*213,11,187,218,page37,2))+many(6,i=>box37(61,32+i*22,136-i%3*14,8,'#627f98')),
 press(m?266:55,m?38:167,157,54,'Ngắt trang¦Break page',move37(box37(0,0,157,54,gold37)+txt37(78,25,L('Chữ ký¦Signatures'))+line37('M15 40H66M90 40H142',navy37,1),'slide')),
 'Ngắt trang trước phần ký giúp giữ hai dòng ký cùng nhau. Cần xem lại bản xuất.¦A page break keeps both signature lines together. Check the rendered result.']);
paint36('benchmark-optimization-loop',/Required Baseline/,'Nhanh hơn có còn đúng không?¦Is the faster result still correct?','Chạm thanh thời gian để thử hai phương án.¦Tap the timing bar to try two alternatives.',({m,b,L,next})=>[
 band36(100,L('Mốc gốc · 100 ms¦Baseline · 100 ms'))+b('speed',L(['Chạy thử¦Try variant','45 ms · Sai kết quả¦45 ms · Incorrect','68 ms · Khớp kết quả¦68 ms · Matches'][m]),'bench49 v49'+m),
 ['Ghi kết quả đúng và thời gian ban đầu.¦Record the correct result and baseline time.','Loại bản nhanh nhất vì kết quả sai.¦Reject the fastest incorrect result.','So thêm các điều kiện chất lượng trước khi chọn.¦Check other quality constraints before adopting.'][m],next(3)]);
art37('data-throughput-accelerator',/First Distinction/,'Dữ liệu bị ùn ở đâu?¦Where does data pile up?','Chạm đoạn ống hẹp để tăng khả năng tiếp nhận.¦Tap the bottleneck to increase intake.',({m,press,L,many})=>[
 line37('M33 125H450','#345472',56)+many(m?3:8,i=>move37(dot37(39+i*26,125,9,gold37),'slide',i*25))+txt37(109,72,L('Dữ liệu chờ¦Backlog'),page37)+txt37(336,72,L('Ghi vào kho¦Loading'),page37),
 press(246,83,139,84,'Mở rộng¦Widen',box37(0,0,139,84,blue37)+box37(0,m?14:34,139,m?56:16,navy37)+move37(line37('M0 42H139',mint37,4),'dash')),
 ['Đọc dữ liệu nhanh nhưng ghi vào kho chậm.¦Fast extraction but slow loading.','Khi ghi nhanh hơn, hàng chờ thu ngắn trong ví dụ.¦Faster loading reduces this example backlog.']]);
paint36('foundation-models-on-device',/Availability Check/,'Máy có thể chạy AI tại chỗ không?¦Can the device run AI locally?','Chạm biểu tượng trên máy để thử hai trạng thái.¦Tap the device icon to toggle availability.',({m,b,L,next})=>[
 sheet(b('chip','▧','chip49','Kiểm tra hỗ trợ¦Check availability')+ink(L(m?'Sẵn sàng trên máy¦Available on device':'Chưa khả dụng¦Unavailable')),'device49'),
 m?'Khi mô hình có sẵn mới bắt đầu phiên làm việc.¦Start a session only when available.':'Kiểm tra trước để tránh mở phiên không dùng được.¦Check availability before starting a session.',next(2)]);
paint36('generating-python-installer',/Nuitka.*Inno Setup/,'Từ thư mục ứng dụng đến bộ cài Windows¦From an app folder to a Windows installer','Chạm thư mục để gom tệp thành bộ cài mẫu.¦Tap the folder to package the example files.',({m,L,b,next})=>[
 b('pack',m?'↓　Setup.exe':L('▰　Ứng dụng<br>＋ Thư viện¦▰　App<br>＋ Libraries'),'install49'),
 m?'Công cụ đóng gói cả thư mục thành bộ cài. Không cài gì trên máy bạn.¦The installer bundles the folder. Nothing is installed here.':'Tạo thư mục chạy được với các thư viện cần thiết trước.¦Build a runnable folder with its dependencies first.',next(2)]);
paint36('make-interfaces-feel-better',/Concentric (?:Border )?Radius/,'Hai đường bo có ôm khít nhau?¦Do the nested corners line up?','Chạm góc khung để chỉnh hai đường cong đồng tâm.¦Tap the frame to align its curves.',({m,b,next})=>[
 b('curve','<i style="border-radius:'+(m?34:6)+'px"></i>','curve49','Đổi góc bo¦Change radius'),
 m?'Góc trong 34 cộng khoảng đệm 14 bằng góc ngoài 48.¦Inner radius 34 plus padding 14 gives outer radius 48.':'Góc trong quá vuông khiến khoảng cách ở góc không đều.¦The inner corner is too square, leaving uneven spacing.',next(2)]);
paint36('yoruba-localization-testing',/tone-marked vowels/,'Dấu nhỏ có được giữ khi lưu chữ Yoruba?¦Do Yoruba marks survive saving?','Chạm chữ bị mất dấu để khôi phục cách viết.¦Tap the stripped letters to restore the marks.',({m,b,next})=>[
 b('marks',m?'ẹ́　ọ̀　ṣ':'e　o　s','glyph49'),
 m?'Đã giữ cả dấu thanh và dấu chấm dưới chữ.¦Both tone and underdots survive.':'Bỏ dấu có thể làm đổi nghĩa. Cần đối chiếu chữ sau khi lưu.¦Removing marks can change meaning. Compare text after saving.',next(2)]);
paint36('competitive-report-structure',/Framing principle/,'Khuyến nghị có giữ đúng hai mục tiêu?¦Does the recommendation balance both goals?','Chạm đề xuất để cân bằng tính cao cấp và dễ tiếp cận.¦Tap the proposal to balance premium and accessible.',({m,b,L,next})=>[
 '<div class="balance49" style="--angle:'+(m?0:9)+'deg">'+ink(L('Cao cấp¦Premium'))+ink(L('Dễ tiếp cận¦Accessible'))+'</div>'+b('proposal',m?'Giữ chất lượng, giải thích rõ giá¦Keep quality and explain pricing':'Chỉ nhấn vào sự sang trọng¦Emphasize luxury alone'),
 'Đối chiếu đề xuất với cả hai ưu tiên đã thống nhất trong bản yêu cầu mẫu.¦Check the proposed recommendation against both goals in the sample brief.',next(2)]);
art37('nutrient-document-processing',/OCR Scanned Documents/,'Từ bản quét đến chữ có thể chọn¦From a scan to selectable text','Chạm bản quét để nhận dạng dòng chữ.¦Tap the scan to recognize its text.',({m,L,press,many})=>[
 m?move37(box37(262,87,194,61,mint37)+txt37(359,125,L('Hóa đơn 28¦Invoice 28'),navy37,22),'slide'):'',
 press(47,22,163,197,'Đọc bản quét¦Read scan',box37(0,0,163,197,page37,3)+txt37(81,48,L('Hóa đơn 28¦Invoice 28'))+many(4,i=>box37(26,69+i*20,101-i%2*26,7,'#8a9da5'))+move37(line37('M10 56H153',red37,4),'sweep')),
 m?'Chữ nhận dạng được hiển thị lại để đối chiếu với bản quét.¦Recognized text is shown for comparison.':'Tệp ban đầu chỉ có ảnh chụp trang giấy.¦The original scan is a picture of a page.']);
art37('parallel-execution-optimizer',/Batch file reads/,'Chia việc độc lập, chờ đúng điểm cần ghép¦Split independent work and wait at the join','Chạm nút giao để mở các đường chạy song song.¦Tap the junction to open independent lanes.',({m,L,press,many})=>[
 many(3,i=>move37(line37('M94 120Q150 '+(i*98+23)+' 181 '+(i*78+42)+'H310Q346 '+(i*78+42)+' 393 120',m?mint37:'#435969'),'dash')+box37(174,21+i*78,140,42,m?mint37:blue37)+txt37(244,48+i*78,L(['Đọc tệp¦Read files','Tìm kiếm¦Search','Xem trạng thái¦Check status'][i])))+dot37(403,120,27,m?mint37:blue37)+txt37(403,128,m?'✓':'…',navy37,21),
 press(34,87,66,66,'Chia việc¦Split work',move37(dot37(33,33,31,gold37)+txt37(33,42,'⑂',navy37,25),'stamp')),
 ['Ba việc không phụ thuộc kết quả của nhau.¦None of these three tasks depends on another.','Chạy cùng lúc rồi gom kết quả trước bước tổng hợp.¦Run in parallel, then collect the results before synthesis.']]);
paint36('regex-vs-llm-structured-text',/Decision Framework/,'Chỉ nhờ AI đọc dòng khác mẫu¦Reserve AI for unusual lines','Chạm ngày viết bằng chữ để tách ngoại lệ.¦Tap the written date to isolate the exception.',({m,b,L,next})=>[
 sheet(ink('01/04　✓　02/04　✓')+'<hr>'+b('odd',m?'AI　→　03/04':'Ngày ba tháng tư¦April third',lite(m))+'<hr>'+ink('04/04　✓　05/04　✓'),'date50'),
 'Dùng quy tắc cho định dạng lặp lại. Tách dòng khác mẫu để xử lý riêng khi cần.¦Apply rules to repeated formats. Handle exceptions separately when needed.',next(2)]);
paint36('scientific-db-uspto-database',/Source Selection/,'Tra đơn sáng chế hay nhãn hiệu?¦Patent application or trademark?','Chạm loại hồ sơ để xem nơi tra cứu.¦Tap a record type to see the source.',({m,L,b,choose})=>[
 '<div class="patent50">'+b(0,'⚙　Sáng chế¦⚙　Patent',lite(!m))+b(1,'®　Nhãn hiệu¦®　Trademark',lite(m))+'</div>'+ink(L(m?'Tình trạng nhãn hiệu · TSDR¦Trademark status · TSDR':'Hồ sơ đơn sáng chế · USPTO¦Patent File Wrapper · USPTO')),
 'Loại hồ sơ quyết định nguồn cần đọc. Đây là hướng dẫn chọn nguồn, chưa tra đơn thực tế.¦Record type determines the source. No live application was retrieved.',choose]);
paint36('agent-introspection-debugging',/Four-Phase Loop/,'Tìm nguyên nhân trước khi thử lại¦Diagnose a failure before retrying','Chạm dòng lỗi để xem lại dấu vết và cách khôi phục.¦Tap the failure to inspect its trail and recovery.',({m,L,b,next})=>[
 sheet(ink('10:12　·　'+L('Mở báo cáo¦Open report'))+'<hr>'+b('trace',['×　Không tìm thấy tệp¦×　Missing file','↳　Tệp đã đổi tên¦↳　File renamed','↻　Thử đúng tên¦↻　Retry correct name','✓　Đã ghi nguyên nhân¦✓　Cause recorded'][m],m===3?'lit':''),'trace50'),
 ['Ghi lỗi và thao tác ngay trước đó.¦Capture the error and preceding action.','Đối chiếu tên tệp trước và sau.¦Compare the two names.','Chỉ thử lại bước đọc bị lỗi.¦Retry only the failed read.','Lưu cách nhận biết và khắc phục để lần sau tìm nhanh hơn.¦Record the symptom and fix for future reference.'][m],next(4)]);
paint36('architecture-decision-records',/Alternatives Considered/,'Vì sao nhóm bỏ phương án còn lại?¦Why did the team reject the alternative?','Lật trang quyết định để đọc đánh đổi.¦Flip the decision page to see trade-offs.',({m,b,L,next})=>[
 b('adr',ink('ADR 04')+'<hr>'+L(m?'Tệp trên máy · Dễ mở, khó chia sẻ¦Local file · Easy to open, hard to share':'Chọn sổ chung cho cả nhóm¦Choose a shared team notebook'),'adr50'),
 m?'Cần nhiều người cùng sửa nên nhóm loại bản chỉ lưu trên máy.¦Concurrent editing ruled out a local-only file.':'Bản ghi quyết định còn lưu cả phương án đã cân nhắc.¦A decision record also captures alternatives.',next(2)]);
art37('competitive-platform-analysis',/Size \/ model/,'Chọn đúng đối thủ để so sánh¦Choose comparable competitors','Chạm nhóm của bạn để tìm đối thủ cùng quy mô.¦Tap your team to highlight similar competitors.',({m,L,press,many})=>[
 many(3,i=>many([1,4,9][i],j=>dot37(244+j*23,43+i*74,9,!m||i===1?mint37:'#415871')))+txt37(126,194,L('Nhóm của bạn¦Your team'),page37),
 press(43,82,158,74,'So quy mô¦Compare size',box37(0,0,158,74,blue37)+many(4,i=>dot37(40+i*26,37,10,navy37))),
 ['Những nơi cùng ngành có thể rất khác về số người.¦Headcounts vary within one industry.','Nhóm bốn người là ứng viên gần hơn về quy mô. Còn cần so dịch vụ và khách hàng.¦The four-person team is closer in size. Still compare services and audience.']]);
paint36('prediction-market-risk-review',/Data Quality/,'Số đang xem có còn mới?¦Is the displayed figure fresh?','Chạm dấu thời gian để xem nguồn dữ liệu mẫu.¦Tap the timestamp to inspect the sample source.',({m,L,b,next})=>[
 sheet(ink(L('Bảng mẫu · Hôm nay¦Sample board · Today'))+'<hr>'+b('time',m?'Hôm qua　08:15¦Yesterday　08:15':'08:15　◷',m?'fault39':'')+(m?'<hr>'+L('Nguồn công khai · Bản cũ¦Public source · Stale copy'):''),'time50'),
 'Đối chiếu thời điểm và nguồn trước khi diễn giải dữ liệu. Không có giao dịch trong ví dụ.¦Check source and timestamp before interpreting data. No trading here.',next(2)]);
paint36('scientific-db-pubmed-database',/Output Discipline/,'Ghi lại cách tìm để kiểm tra được kết quả¦Keep a record of how results were found','Chạm số kết quả để mở nhật ký tìm kiếm mẫu.¦Tap the count to open a sample search log.',({m,L,b,next})=>[
 sheet(ink('PubMed')+'<hr>'+b('log','12 kết quả giả lập¦12 example results')+(m?'<p>'+L('01/06 · Thư viện số<br>Bộ lọc · Bài tổng quan<br>Xuất bảng · Không loại thủ công¦June 1 · Digital libraries<br>Filter · Reviews<br>Table export · No manual exclusions')+'</p>':''),'pub50'),
 'Chỉ ghi tổng số sẽ không cho biết đã tìm gì và dùng bộ lọc nào.¦The count alone does not explain the query or filters.',next(2)]);
art37('compose-multiplatform-patterns',/Single State Object/,'Điện thoại và máy tính cùng hiển thị một danh sách¦Two screens reflect one list state','Chạm điện thoại để chuyển từ đang tải sang có dữ liệu.¦Tap the phone to load both views.',({m,press,many,L})=>[
 box37(184,37,265,153,blue37)+box37(198,49,237,128,navy37)+line37('M163 200H466',blue37,9)+(m?many(3,i=>move37(box37(221,68+i*32,187-i*19,17,mint37),'slide',i*60)):txt37(316,120,L('Đang tải¦Loading'),page37)),
 press(26,14,106,212,'Tải danh sách¦Load list',box37(0,0,106,212,blue37)+box37(8,14,90,184,navy37)+(m?many(3,i=>move37(box37(17,61+i*32,72-6*i,17,mint37),'slide',i*60)):txt37(53,112,'…',page37,26))),
 'Cùng một trạng thái điều khiển các cách trình bày khác nhau trong ví dụ.¦One sample state drives two layouts.']);
art37('logistics-exception-management',/Delay \(transit\)/,'Kiện hàng nào trễ hẹn?¦Which parcel missed its deadline?','Chạm xe hàng để cập nhật giờ đến dự kiến.¦Tap the van to change its arrival estimate.',({m,press,L})=>[
 line37('M33 162H448',blue37,4)+line37('M286 51V178',gold37,3)+txt37(286,37,L('Hẹn 15:00¦Due 15:00'),gold37),
 press(m?323:101,79,117,96,'Đổi giờ đến¦Change ETA',move37(box37(0,10,85,55,m?red37:mint37)+box37(83,27,30,38,page37)+dot37(20,72,11,blue37)+dot37(87,72,11,blue37)+txt37(43,44,m?'16:00':'14:00'),'slide')),
 ['Dự kiến đến trước giờ hẹn.¦Arrival expected before deadline.','Nguy cơ trễ một giờ. Ghi nguyên nhân và thông báo giờ dự kiến mới.¦One hour late is expected. Record the cause and update the ETA.']]);
paint36('web-perimeter-owasp-2025-audit',/Unverified Application-Layer Areas/,'Nhìn bên ngoài biết được đến đâu?¦What can an external review establish?','Chạm cửa để phân biệt phần quan sát được và phần chưa kiểm tra.¦Tap the door to separate observations from unknowns.',({m,L,b,next})=>[
 '<div class="outside50">'+b('boundary',m?'?　Bên trong¦?　Interior':'Mặt ngoài¦Exterior')+'</div>',
 m?'Quyền truy cập bên trong vẫn chưa được xác minh.¦Internal access controls remain unverified.':'Quan sát phần công khai không đủ để kết luận cả ứng dụng an toàn.¦Public observations cannot establish the safety of the whole application.',next(2)]);
art37('blender-motion-state-inspection',/frame-by-frame contact/,'Vật thể có thật sự chạm sàn?¦Does the object actually touch the floor?','Chạm bóng để soi ba khung hình liên tiếp.¦Tap the ball to inspect adjacent frames.',({m,press,L})=>[
 line37('M43 182H437',blue37,5)+txt37(240,223,L('Khung ¦Frame ')+(17+m),page37)+line37('M312 182V'+[112,179,144][m],gold37,4),
 press(195,[22,89,54][m],90,90,'Khung tiếp¦Next frame',dot37(45,45,45,gold37)+dot37(30,29,12,page37)),
 ['Bóng còn cách sàn.¦There is still a gap.','Mép dưới chạm mặt sàn trong khung này.¦The bottom edge contacts the floor here.','Bóng đã nảy lên. Một ảnh đơn lẻ không cho thấy cả chuyển động.¦It rebounds. One still cannot show the whole motion.'],3]);
paint36('carrier-relationship-management',/Carrier Scorecarding/,'Đúng giờ có đồng nghĩa hóa đơn đúng?¦Does on-time mean correctly billed?','Chạm xe để đổi nhà vận chuyển mẫu.¦Tap the truck to switch example carriers.',({m,b,L,next})=>[
 b('truck',m?'▣━　B':'▣━　A','truck50')+band36(m?91:98,L('Đúng giờ · ¦On time · ')+(m?91:98)+'%')+band36(m?99:89,L('Đúng hóa đơn · ¦Correct invoices · ')+(m?99:89)+'%','b'),
 'Hai chỉ số đo hai việc khác nhau. Giữ từng chỉ số để thấy chỗ cần cải thiện.¦Keep the two measures separate to see where improvement is needed.',next(2)]);
paint36('counterparty-channel-discipline',/Trusted destination and audience/,'Hai kênh trùng tên, ai sẽ đọc?¦Same channel name, different audience','Chạm tên kênh để mở thông tin người nhận mẫu.¦Tap the channel for its sample audience.',({m,L,b,next})=>[
 sheet(b('channel','#'+L('dự-án¦project'))+ink(L(['Chưa xác minh¦Not verified','Nhóm nội bộ¦Internal team','Có đối tác bên ngoài¦Includes external partners'][m])),'channel50'),
 'Chỉ nhìn tên kênh chưa đủ. Đối chiếu nơi nhận và người tham gia trước khi chia sẻ.¦Check the destination and membership before sharing. A label alone is insufficient.',next(3)]);
paint36('scientific-db-openalex-database',/meta.count/,'Đếm kết quả khác với lưu danh sách bài¦Counting matches is different from saving records','Chạm chồng bài mẫu để mở danh sách mã đã lưu.¦Tap the sample stack to inspect saved identifiers.',({m,L,b,next})=>[
 b('stack',m?'#01　#02　#03':'18 kết quả mẫu¦18 sample results','stack50'),
 m?'Chỉ lưu 3 mã trong 18 kết quả giả lập. Ghi riêng cả hai con số.¦Only three IDs saved out of 18 fictional matches. Record both counts.':'Tổng số tìm thấy không phải số bài đã xuất.¦The match count is not the export count.',next(2)]);
art37('agent-runtime-gateway-smoke-test',/Authorization and Cleanup/,'Thử đường kết nối rồi trả về như cũ¦Try a test connection and restore the original','Chạm công tắc trong sơ đồ thử riêng.¦Tap the switch in the isolated diagram.',({m,L,press,many})=>[
 many(2,i=>box37(275,19+118*i,176,82,m===i?mint37:blue37)+txt37(363,66+i*118,L(i?'Nơi thử riêng¦Test target':'Đích ban đầu¦Original target')))+move37(line37('M143 120L275 '+(60+118*m),gold37,4),'dash'),
 press(38,90,115,60,'Đổi đích mẫu¦Switch sample route',box37(0,0,115,60,page37,30)+dot37(m?84:31,30,23,navy37)),
 ['Ghi nhớ đích gốc trước phép thử đã được cho phép.¦Record the original target before an authorized test.','Thử xong hoặc gặp lỗi đều phải trả về đích gốc. Chạm lại để khôi phục.¦Restore the original even on failure. Tap to restore.']]);
paint36('prediction-market-oracle-research',/Do not treat market prices/,'Dự đoán và kết quả được xác nhận khác nhau thế nào?¦How does a forecast differ from a verified outcome?','Lật phiếu dự đoán để xem câu hỏi quyết định kết quả.¦Flip the forecast slip to see the resolution question.',({m,L,b,next})=>[
 b('forecast',L(m?'Số đo tại trạm nào? Đến mấy giờ?¦Which station and cutoff time?':'Ngày mai có mưa?¦Will it rain tomorrow?'),'weather50'),
 m?'Cần nguồn đo, quy tắc và mốc thời gian rõ ràng để xác định kết quả.¦Resolution needs a named source, rule and cutoff.':'Dự đoán không phải kết quả quan sát.¦A forecast is not an observed outcome.',next(2)]);
paint36('scientific-thinking-literature-review',/4\. Deduplicate/,'Hai mục có phải cùng một bài báo?¦Do two records refer to one paper?','Chạm mã trùng để gộp hai bản trong danh sách mẫu.¦Tap the duplicate ID to merge sample records.',({m,b,L,next})=>[
 '<div class="refs50">'+b('merge',L('Bài A · Mã 17¦Paper A · ID 17'))+(!m?ink(L('Bản sao · Mã 17¦Copy · ID 17')):'')+ink(L('Bài B · Mã 19¦Paper B · ID 19'))+'</div>',
 m?'3 mục còn 2 bài. Ghi nhận một bản trùng đã bỏ.¦Three records become two papers. Log one duplicate removed.':'Ưu tiên so mã DOI rồi mới so các mã khác và tiêu đề.¦Compare DOI first, then other identifiers and titles.',next(2)]);
paint36('scientific-thinking-scholar-evaluation',/Score each applicable/,'Điểm nào cần giải thích thêm?¦What does each review score mean?','Chạm mức điểm cho phần phương pháp của bài mẫu.¦Tap a score for the sample methods section.',({m,b,L,many,choose})=>[
 ink(L('Phương pháp¦Methods'))+'<div class="rubric50">'+many(5,i=>b(i,''+(i+1),lite(i<=m)))+'</div>',
 ['Có vấn đề lớn về độ tin cậy.¦Major validity issue.','Cần sửa đáng kể.¦Substantial revision needed.','Dùng được nhưng còn thiếu chi tiết quan trọng.¦Usable with meaningful gaps.','Tốt, cần sửa ít.¦Good with minor improvements.','Chặt chẽ và rõ ràng.¦Rigorous and clear.'][m],choose]);
art37('ecc-council',/^## Roles/,'Một câu hỏi, bốn góc nhìn độc lập¦One question, four independent perspectives','Chạm từng ghế quanh bàn để nghe cách nhìn khác.¦Tap each seat for another perspective.',({m,L,press,many,choose})=>[
 '<ellipse cx="240" cy="120" rx="112" ry="61" fill="'+page37+'"/>'+txt37(240,126,L('Mở tính năng mới?¦Release today?')),
 many(4,i=>press([180,350,180,10][i],[4,97,191,97][i],120,45,['Thiết kế¦Architect','Hoài nghi¦Skeptic','Thực tế¦Pragmatist','Rủi ro¦Critic'][i],move37(box37(0,0,120,45,i===m?mint37:blue37,22)+txt37(60,28,L(['Thiết kế¦Architect','Hoài nghi¦Skeptic','Thực tế¦Pragmatist','Rủi ro¦Critic'][i])),'stamp'),i)),
 ['Có dễ bảo trì về sau không?¦Can we maintain it later?','Có thực sự cần xây thêm không?¦Do we need it at all?','Người dùng nhận lợi ích gì ngay hôm nay?¦Who benefits today?','Nếu gặp lỗi thì điều gì bị ảnh hưởng?¦What could go wrong?'],choose]);
art37('ponytail-audit',/Orders land on the wrong day/,'Vì sao đơn nửa đêm bị tính nhầm ngày?¦Why is a midnight order billed a day early?','Chạm đồng hồ để so ngày trên máy chủ và tại cửa hàng.¦Tap the clock to compare server and shop dates.',({m,L,press,many})=>[
 box37(261,30,176,178,page37)+box37(261,30,176,51,m?mint37:red37)+txt37(349,61,L(m?'Cửa hàng¦Shop':'Máy chủ¦Server'))+move37(txt37(349,149,m?'02':'01',navy37,60),'drop')+txt37(349,187,m?'00:30 · UTC+7':'17:30 · UTC'),
 press(34,28,182,182,'Đổi múi giờ¦Switch time zone',dot37(91,91,87,blue37)+many(12,i=>dot37(91+73*Math.sin(i*Math.PI/6),91+73*Math.cos(i*Math.PI/6),3,navy37))+line37('M91 155V91L'+(m?'102 43':'103 137'),navy37,6)+dot37(91,91,7,navy37)),
 ['Cùng một đơn, máy chủ ghi ngày 1 theo giờ UTC.¦The server records day 1 in UTC.','Cửa hàng đã sang ngày 2. Báo cáo ưu tiên lỗi ảnh hưởng tiền hàng trước việc dọn mã.¦The shop is on day 2. Billing correctness takes priority over cleanup.']]);
paint36('ponytail-debt',/ceiling.*upgrade/,'Khi nào phải xem lại cách làm tạm?¦When does a shortcut need another look?','Chạm giấy nhớ để chuyển ghi chú vào sổ theo dõi.¦Tap the sticky note to log a shortcut.',({m,b,L,next})=>[
 '<div class="debt51">'+b('log',L(m?'Hạn mức · 100 dòng<br>Khi vượt · Chia trang¦Limit · 100 rows<br>Above it · Paginate':'Tạm hiển thị 100 dòng đầu¦Show only the first 100 rows for now'))+'</div>',
 m?'Sổ ghi cả giới hạn và cách nâng cấp. Thiếu một trong hai thì cần đánh dấu để hỏi lại.¦Log both the ceiling and upgrade path. Flag missing details.':'Ghi chú mẫu mô tả một giới hạn có chủ đích.¦The sample note records a deliberate shortcut.',next(2)]);
paint36('ponytail-help',/## Levels/,'Ponytail can thiệp đến mức nào?¦How far does Ponytail go?','Chạm từng nấc để xem phản hồi cho yêu cầu thêm nút tải.¦Tap a notch to preview a download-button request.',({m,b,L,many,choose})=>[
 '<div class="dial51">'+many(3,i=>b(i,L(['Nhẹ¦Lite','Đầy đủ¦Full','Tối đa¦Ultra'][i]),lite(m===i)))+'</div>',
 ['Làm theo yêu cầu và gợi ý cách gọn hơn.¦Build the request and name a smaller option.','Làm phần nhỏ nhất đủ dùng, kiểm tra và nói rõ rủi ro.¦Build the smallest complete change, check it and explain risks.','Hỏi nút tải có cần thiết khi đã có liên kết tải hay chưa.¦Question the extra button if a download link already exists.'][m],choose]);
paint36('impeccable',/Strip to essence/,'Làm nổi bật việc người đọc cần làm¦Bring the main action into focus','Chạm tấm vé để bỏ chi tiết thừa và sắp lại chữ.¦Tap the ticket to simplify the design and reset its type.',({m,L,b,next})=>[
 b('design','<span>'+L('NHÀ HÁT　/　21.06¦THEATRE　/　21.06')+'</span>'+ink(L('Đêm nhạc mùa hè¦Summer concert'))+(m?'':'<em>'+L('★　MỚI　★　ĐỪNG BỎ LỠ　★¦★　NEW　★　DON’T MISS IT　★')+'</em>')+'<i>'+L('Chọn ghế　↗¦Choose a seat　↗')+'</i>','ticket51 '+(m?'clean51':''),'Đổi bố cục vé¦Switch poster layout'),
 m?'Tên sự kiện dẫn mắt tới hành động chọn ghế. Ngày và địa điểm vẫn ở đó.¦The title leads to seat selection. Date and venue stay visible.':'Các dòng chữ cùng tranh sự chú ý với nút chọn ghế.¦Competing labels distract from seat selection.',next(2)]);
paint36('caveman-commit',/Why over what/,'Nói gọn lý do sửa trong một dòng¦Explain a change in one line','Chạm dòng mô tả để rút gọn.¦Tap the change note to tighten it.',({m,L,b,next})=>[
 b('edit',L(m?'fix: chặn đơn trùng khi bấm hai lần¦fix: prevent duplicate orders on double click':'Tôi đã thực hiện một số điều chỉnh ở phần tạo đơn hàng.¦I made some changes in the order creation section.'),'commit51'),
 m?'Giữ loại thay đổi và lỗi được giải quyết.¦Keep the change type and the reason.':'Chưa nói lỗi nào đã được sửa.¦The reader still cannot tell what was fixed.',next(2)]);
paint36('caveman-review',/Location, problem, fix/,'Góp ý để người nhận biết sửa ở đâu¦Turn a vague comment into an actionable review','Chạm ghi chú bên lề để thêm vị trí và cách sửa.¦Tap the margin note to add location and remedy.',({m,L,b,next})=>[
 sheet(ink(L('18　Tính giá trung bình¦18　Calculate average price'))+b('comment',m?'Dòng 18 · Danh sách trống gây chia cho 0. Kiểm tra trước khi chia.¦Line 18 · Empty list divides by zero. Check before dividing.':'Có lẽ cần xem lại phần này.¦Maybe take another look here.','review51'),'margin51'),
 'Một nhận xét nêu vị trí, vấn đề và thay đổi cụ thể.¦One note gives the location, problem and fix.',next(2)]);
paint36('caveman-help',/## Modes/,'Một thông tin, nhiều mức rút gọn¦One fact at different levels of brevity','Chạm tên chế độ để xem cách diễn đạt, không đổi thiết lập thật.¦Tap a mode for a preview without changing settings.',({m,L,b,many,choose})=>[
 '<div class="modes51">'+many(3,i=>b(i,['caveman','ultracave','megacave'][i],lite(i===m)))+'</div>'+ink(L(['Đã sửa lỗi và thử đủ 8 trường hợp.¦Fixed the bug. All eight tests passed.','Đã sửa. Đạt 8/8.¦Fixed. 8/8 passed.','Dùng văn ngôn, giữ nguyên thuật ngữ.¦Uses Classical Chinese and retains technical terms.'][m])),
 'Chỉ xem cách hoạt động. Không bật chế độ nào cho cuộc trò chuyện.¦Preview only. No chat mode is changed.',choose]);
art37('caveman-stats',/Savings are unknown/,'Đếm được lượng chữ, chưa biết tiết kiệm bao nhiêu¦Measure usage without inventing savings','Chạm cột để xem số liệu của phiên mẫu.¦Tap a bar to inspect a sample session.',({m,press,many,L,choose})=>[
 txt37(353,101,L('Đã ghi nhận¦Recorded'),page37)+txt37(353,141,[120,360,240][m],mint37,28)+line37('M36 193H246',page37,2),
 many(3,i=>press(46+68*i,193-[51,153,102][i],55,[51,153,102][i],L('Phiên ¦Session ')+(i+1),move37(box37(0,0,55,[51,153,102][i],i===m?gold37:blue37),'grow'),i)),
 'Số đơn vị văn bản đầu ra là dữ liệu minh họa. Không có mốc so sánh thì chưa biết mức tiết kiệm.¦Example output token counts. Savings require a comparable baseline.',choose]);
art37('cavecrew',/Locate → fix → verify/,'Ba trợ lý bàn giao đúng phần cần thiết¦Three assistants pass along only what matters','Chạm từng người để xem thứ họ bàn giao.¦Tap a teammate to inspect the handoff.',({m,press,many,L,choose})=>[
 box37(48,148,382,56,page37)+txt37(239,182,L(['Tệp giỏ hàng · Dòng 18¦Cart file · Line 18','Đã sửa kiểm tra số lượng¦Updated quantity check','Đã thử trường hợp giỏ trống¦Empty cart verified'][m])),
 many(3,i=>press(45+134*i,15,120,123,L(['Tìm¦Locate','Sửa¦Fix','Rà¦Review'][i]),move37(dot37(60,32,25,i===m?mint37:blue37)+box37(19,62,82,52,i===m?mint37:blue37,17)+txt37(60,94,L(['Tìm¦Locate','Sửa¦Fix','Rà¦Review'][i])),'pop'),i)),
 'Từng người chỉ trả lại kết quả chính để lượt sau tiếp tục.¦Each teammate hands off a compact result.',choose]);
paint36('caveman-explore',/compact list of file paths/,'Tìm đúng dòng, giữ nguyên tệp¦Locate the line without touching the file','Chạm tên tệp để xem vị trí khớp trong ví dụ.¦Tap the filename to reveal a matching range.',({m,b,L,next})=>[
 sheet(ink('src/')+'<br>└ '+b('locate','cart.js',lite(m))+(m?'<hr>'+ink(L('Dòng 18–24 · Tính tổng đơn¦Lines 18–24 · Order total')):''),'tree51'),
 'Chỉ ghi lại đường dẫn và dòng liên quan để người sửa tìm nhanh hơn.¦Return only relevant paths and line ranges for the next person.',next(2)]);
art37('safe-refactor',/behavior-preservation boundary/,'Đổi cách lắp, giữ nguyên đầu nối¦Rearrange the inside, preserve the connectors','Chạm phần giữa để thay cách bố trí.¦Tap the centre to reorganize it.',({m,press,L,many})=>[
 line37('M36 118H442',blue37,7)+many(2,i=>dot37(55+i*367,118,35,mint37)+txt37(55+i*367,125,i?'12':'6',navy37,20))+txt37(240,222,L('Cùng đầu vào, cùng kết quả¦Same input, same result'),page37),
 press(125,48,228,135,'Sắp xếp lại¦Rearrange',box37(0,0,228,135,'#39536d')+many(m?2:1,i=>move37(box37(16+i*103,27,m?94:196,81,page37)+txt37(m?62+103*i:114,74,m?['× 2','+ 0'][i]:'× 2'),'slide'))),
 'Với đầu vào mẫu 6, kiểm tra kết quả trước và sau khi đổi cấu trúc.¦For this sample input, compare behavior before and after restructuring.']);
paint36('caveman-learn',/approving each one/,'Xem từng đề xuất trước khi sửa¦Review each suggestion before applying it','Chạm dòng lặp để xem bản rút gọn dự kiến.¦Tap repeated text to preview a shorter draft.',({m,b,L,next})=>[
 sheet(ink(L('Giữ lại số liệu.¦Keep the figures.'))+b('trim',L(m?'Đề xuất bỏ dòng lặp¦Suggest removing this repeat':'Hãy nhớ giữ lại số liệu.'+'¦Remember to keep the figures.'),m?'lit':'')+'<hr>'+L('Chưa áp dụng¦Not applied'),'learn51'),
 'Cần duyệt riêng từng thay đổi. Chỉ báo mức tiết kiệm khi đã đo.¦Each edit needs consent. Only measured savings can be reported.',next(2)]);
paint36('caveman-optimize',/Design a candidate/,'Một đề xuất tốt cần phép so sánh công bằng¦Test an idea with a fair comparison','Chạm phương án thử để ghép cùng câu hỏi và cách chấm.¦Tap the trial to pair it with the same input and criteria.',({m,b,L,next})=>[
 '<div class="pair51">'+ink(L('Bản gốc<br>Đề 01¦Original<br>Task 01'))+b('trial',L(m?'Bản thử<br>Đề 01¦Trial<br>Task 01':'Bản thử<br>Chưa chọn đề¦Trial<br>No task'))+'</div>',
 m?'Đã có cặp để đánh giá. Chưa thể kết luận bản nào tốt hơn.¦The pair is ready to evaluate. No winner yet.':'Chọn điều cần kiểm tra trước khi thử thay đổi.¦Choose what to evaluate before making changes.',next(2)]);
paint36('investigate-first',/observed symptom/,'Điều thấy được khác với điều phỏng đoán¦Separate symptoms from suspected causes','Chạm giả thuyết để đối chiếu với dấu vết mẫu.¦Tap the hypothesis to compare with a trace.',({m,L,b,next})=>[
 sheet(ink(L('Bấm Lưu, không thấy phản hồi¦Save appears unresponsive'))+'<hr>'+b('clue',m?'Đã lưu, thông báo bị ẩn¦Saved, message hidden':'Máy chủ gặp lỗi?¦Server error?',lite(m)),'clue51'),
 m?'Dữ liệu đã được lưu nên cần kiểm tra phần hiển thị.¦The data was saved. Investigate display behavior.':'Đây mới là giả thuyết. Kiểm tra trước khi sửa.¦This is a hypothesis. Verify before editing.',next(2)]);
paint36('verify-and-stop',/smallest sufficient proof/,'Đã đủ bằng chứng để dừng chưa?¦Is there enough evidence to stop?','Chạm điều kiện còn thiếu để kiểm tra nốt.¦Tap the outstanding condition to complete the check.',({m,b,L,next})=>[
 sheet(ink(L('✓　Xuất được tệp¦✓　File exports'))+'<br>'+b('check',m?'✓　Mở lại đúng nội dung¦✓　Contents match':'○　Chưa mở lại¦○　Not reopened',lite(m)),'finish51'),
 m?'Đủ hai điều kiện mẫu. Dừng tại đây.¦Both sample conditions are met. Stop here.':'Dùng lại kết quả còn đúng, chỉ thử phần còn thiếu.¦Reuse current results and check only what remains.',next(2)]);
art37('surgical-patch',/narrowest layer/,'Chỉ sửa phần làm hệ thống bị kẹt¦Fix just the faulty part','Chạm mắt xích lệch để nối lại đường chạy.¦Tap the crooked link to reconnect the chain.',({m,L,many,press})=>[
 many(5,i=>i===2?'':line37('M'+(30+i*86)+' 120h75',blue37,20))+txt37(240,192,L(m?'Đã nối lại · Thử lại¦Reconnected · Retest':'Đứt ở đoạn giữa¦Break in the middle'),page37),
 press(194,74,92,92,'Sửa mắt xích¦Repair link',move37(line37(m?'M8 46H83':'M15 68L73 17',m?mint37:red37,20),'tick')),
 'Xác định nơi gây lỗi, chỉ thay phần đó và kiểm tra lại các phần liên quan.¦Trace the cause, edit the responsible part and retest related behavior.']);
paint36('lean-build',/complete narrow outcome/,'Làm đủ một việc từ đầu đến cuối¦Finish one small job end to end','Chạm biểu tượng đánh dấu rồi mở lại danh sách.¦Tap the bookmark and reopen the list.',({m,L,b,next})=>[
 sheet(ink(L('Bài viết số 8¦Article 8'))+b('mark',['☆','★','✓'][m],'star51','Đánh dấu¦Bookmark')+'<hr>'+L(['Chưa lưu¦Not saved','Mở lại để kiểm tra¦Reopen to verify','Có trong mục đã lưu¦Found in saved items'][m]),'saved51'),
 'Với yêu cầu lưu bài, phải kiểm tra cả việc tìm lại bài sau đó.¦A working bookmark must also let you retrieve the article.',next(3)]);
paint36('caveman-evidence-review',/Keep these buckets separate/,'Phân biệt số đã đo với số ước tính¦Separate measured figures from estimates','Chạm dòng trong sổ để xem có thể kết luận gì.¦Tap a ledger row to see what it supports.',({m,b,many,choose})=>[
 '<div class="evidence51">'+many(3,i=>b(i,['Chi phí đã đo¦Measured cost','Dung lượng ước tính¦Estimated headroom','Tiết kiệm đã xác nhận¦Verified savings'][i],lite(m===i)))+'</div>',
 ['Chỉ dùng dữ liệu chi phí đầy đủ.¦Use complete provider data.','Đây là ước lượng, chưa phải phần tiết kiệm.¦This is an estimate, not savings.','Chỉ tính phần có bằng chứng đối chiếu trong sổ.¦Only count savings verified in the ledger.'][m],choose]);
paint36('caveman-discover',/Name them/,'Đặt tên theo việc AI thực sự làm¦Name AI work by its purpose','Chạm luồng chưa có tên để gắn nhãn đề xuất.¦Tap unlabelled traffic to preview suggested names.',({m,b,L,next})=>[
 b('group',m?'Trả lời khách · 7¦Support replies · 7':'Chưa gắn nhãn · 10¦Unlabelled · 10','traffic51')+(m?ink(L('Bản tin tối · 3¦Evening digest · 3')):''),
 'Ví dụ tách 10 lượt theo đầu việc. Phải duyệt trước khi áp dụng nhãn.¦Ten sample calls are grouped by job. Review labels before applying.',next(2)]);
paint36('caveman-manage',/Non-negotiable gates/,'Khi nào phải giữ thử nghiệm ở trạng thái chờ?¦When should an experiment stay on hold?','Chạm kết quả thử để xem điều kiện còn thiếu.¦Tap the result to reveal unmet conditions.',({m,L,b,next})=>[
 sheet(ink(L('Thử nghiệm B¦Experiment B'))+'<hr>'+b('status',m?'Chưa có kết quả cuối¦Results pending':'Đang xem xét¦In review',m?'fault39':''),'hold51'),
 'Chỉ đề xuất giữ lại khi chưa có bằng chứng đầy đủ. Không phê duyệt thử nghiệm.¦Recommend a hold without complete evidence. No experiment is approved.',next(2)]);
art37('migration',/Sequence expand/,'Chuyển dữ liệu mà vẫn có đường quay lại¦Move data while preserving a way back','Chạm tập hồ sơ để chuyển rồi đối chiếu bản sao.¦Tap the records to copy and verify them.',({m,press,L,many})=>[
 box37(271,26,171,181,'#34536b')+txt37(357,59,L('Kho mới¦New store'),page37)+(m?many(3,i=>move37(box37(289,80+i*37,135,25,m===2?mint37:gold37)+txt37(357,99+37*i,(i+1)+(m===2?' ✓':'')),'slide',i*80)):''),
 press(38,26,171,181,'Chuyển hồ sơ¦Transfer records',box37(0,0,171,181,page37)+txt37(85,33,L('Kho cũ¦Old store'))+many(3,i=>box37(18,54+i*37,135,25,blue37)+txt37(85,73+37*i,i+1))),
 ['Chuẩn bị kho mới, vẫn giữ kho cũ.¦Prepare new storage alongside the original.','Đối chiếu đủ các dòng trước khi chuyển hẳn.¦Check the copied rows before switching.','Đã khớp. Chỉ bỏ bản cũ khi không còn ai dùng và có phép.¦Matched. Retire the original only when authorized and no longer needed.'],3]);
art37('caveman-setup',/record mode it measures/,'Đo lượng sử dụng mà giữ nguyên câu gửi đi¦Measure usage while preserving the request','Chạm đồng hồ đo để theo dõi câu mẫu.¦Tap the meter to trace the sample text.',({m,press,L})=>[
 txt37(65,120,L('Xin chào¦Hello'),page37)+line37('M115 115H365',blue37)+(m?move37(txt37(417,120,L('Xin chào¦Hello'),mint37),'slide'):''),
 press(178,55,124,124,'Đo lượt gửi¦Meter request',dot37(62,62,60,blue37)+dot37(62,62,48,navy37)+move37(line37(m?'M62 62L94 38':'M62 62L31 47',gold37,6),'tick')+txt37(62,94,m?'1':'0',page37)),
 'Ở chế độ ghi nhận, cổng đo lượt sử dụng và chuyển nguyên nội dung. Đây là ví dụ trên máy.¦Record mode meters usage and forwards unchanged content. Local illustration only.']);
paint36('ultracave',/Each fact once/,'Rút câu đến khi mỗi ý chỉ còn một lần¦Trim until every fact appears once','Chạm câu để bỏ lời đệm rồi bỏ ý lặp.¦Tap to remove filler, then repetition.',({m,L,b,next})=>[
 b('cut',L(['Xin thông báo là đã sửa lỗi. Lỗi đã được sửa. Cả 8 bài thử đều đạt.¦Just a note that the bug is fixed. It is fixed now. All eight tests passed.','Đã sửa lỗi. Lỗi đã được sửa. Đạt 8/8.¦Fixed the bug. Bug fixed. Passed 8/8.','Đã sửa. Đạt 8/8.¦Fixed. 8/8 passed.'][m]),'terse51'),
 'Hai dữ kiện được giữ lại là trạng thái sửa lỗi và số bài thử đạt.¦Keep both the fix status and the test count.',next(3)]);
art37('observability-and-instrumentation',/first attempt vs after retry/,'Bao nhiêu đơn phải thử thanh toán lại?¦How many payments needed a retry?','Chạm nhóm cuối để tách lần đầu khỏi lần thử lại.¦Tap the last group to reveal retries.',({m,press,L,many})=>[
 many(8,i=>box37(22+i*45,73,38,74,mint37,6)+txt37(41+i*45,116,'✓'))+txt37(240,195,L(m?'8 lần đầu · 2 thử lại¦8 first attempts · 2 retries':'10 đơn thanh toán thành công¦10 successful payments'),page37),
 press(382,73,83,74,'Tách lượt¦Reveal retries',many(2,i=>move37(box37(45*i,0,38,74,m?gold37:mint37)+txt37(19+i*45,43,m?'↻':'✓'),'stamp'))),
 'Chỉ nhìn tổng thành công sẽ bỏ sót hai lần gặp trục trặc trong ví dụ.¦The success total hides two initial failures in this example.']);
paint36('fal-3d',/Generate 3D models/, 'Từ ảnh phẳng đến vật thể có thể xoay¦From a flat reference to a turnable object','Chạm khối gỗ để đổi góc nhìn mô hình minh họa.¦Tap the wooden block to view the illustrative model from another angle.',({m,b,L,next,many})=>[
 b('cube','<span style="--angle:'+m*60+'deg;--pitch:'+(m?-27:0)+'deg">'+many(6,i=>'<i style="--face:'+(i<4?'rotateY('+90*i+'deg)':'rotateX('+(i===4?90:-90)+'deg)')+'">'+(i===0?'◉':'')+'</i>')+'</span>','cube51','Xoay khối¦Rotate cube'),
 m?'Có thể kiểm tra hình khối từ nhiều phía. Mô hình mẫu này được dựng sẵn.¦Inspect several sides of this prebuilt example.':'Skill nhận ảnh hoặc lời mô tả để tạo vật thể ba chiều.¦The skill takes a reference image or text to create a 3D model.',next(6)]);
art37('fal-vision',/segment objects/,'Chọn vật trong ảnh để xem AI nhận ra gì¦Select an object to see what AI can identify','Chạm quả táo hoặc chiếc cốc trong tranh.¦Tap the apple or mug in the picture.',({m,L,press,choose})=>[
 box37(30,13,420,208,page37)+box37(30,159,420,62,'#c9a679',1)+txt37(240,201,L(m?'Cốc màu xanh¦Blue mug':'Táo màu đỏ¦Red apple')),
 press(76,47,128,120,'Táo¦Apple',box37(0,0,128,120,m?'transparent':'#ffcca6')+dot37(62,68,44,'#d44f3f')+line37('M63 29L78 11','#46855e',9),0)+press(250,47,155,120,'Cốc¦Mug',box37(0,0,155,120,m?'#bfd6ef':'transparent')+line37('M100 41Q173 55 102 90','#36648b',12)+box37(21,20,90,92,'#36648b'),1),
 'Vùng sáng đánh dấu vật được chọn. Đây là minh họa nhận diện, không tải ảnh lên dịch vụ.¦The highlight marks the selected object. This demonstration uploads nothing.',choose]);
art37('svg-character-animation',/stable pivots/,'Xoay cánh tay quanh vai để vẫy chào¦Wave by pivoting an arm at the shoulder','Chạm bàn tay để quan sát điểm xoay ở vai.¦Tap the hand and watch the shoulder pivot.',({m,L,press})=>[
 box37(133,99,121,124,blue37,36)+dot37(194,63,53,gold37)+dot37(174,57,6,navy37)+dot37(213,57,6,navy37)+line37('M179 78Q194 91 209 78',navy37),
 press(234,14,169,212,'Vẫy tay¦Wave','<g class="hand51 '+(m?'wave51':'')+'">'+line37('M12 116L64 139L117 109',blue37,23)+dot37(125,103,20,gold37)+'</g>'+dot37(12,116,8,page37)),
 'Vai đứng yên trong lúc cánh tay xoay. Dùng cùng điểm xoay giúp tay không rời khỏi thân.¦The shoulder stays fixed so the rotating arm stays attached.']);
art37('last30days',/Research Any Topic from the Last 30 Days/,'Tin nào nằm trong 30 ngày qua?¦Which stories fall within 30 days?','Chạm mốc hôm nay để lọc các bài mẫu theo ngày.¦Tap today to filter sample posts by date.',({m,press,L,many})=>[
 line37('M43 119H423','#64809c',6)+many(4,i=>dot37(55+90*i,119,14,m&&!i?'#5b6a88':mint37)+txt37(55+90*i,78,[40,30,20,10][i]+L(' ngày¦ days'),page37))+(m?move37(line37('M145 158H416',gold37,6),'sweep'):''),
 press(382,87,68,64,'Hôm nay¦Today',box37(0,0,68,64,gold37)+txt37(34,37,L('Nay¦Now'))),
 m?'Bài 40 ngày trước nằm ngoài khoảng. Vẫn cần đối chiếu nguồn của các bài còn lại.¦The 40-day-old post falls outside. Check sources for the rest.':'Các mốc là tuổi bài viết minh họa, không phải tin vừa tìm trên mạng.¦Example ages, not live search results.']);
paint36('hallmark',/The user named a theme/,'Để chủ đề đã chọn dẫn dắt thiết kế¦Let the chosen theme guide the page','Chạm bìa để đổi giữa tạp chí và áp phích.¦Tap the cover to switch between journal and poster.',({m,L,b,next})=>[
 b('cover','<small>01　/　06</small>'+ink(L('Phố bên sông¦Riverside'))+'<i></i><small>'+L('Ảnh đường phố¦Street photography')+'</small>','cover51 '+(m?'poster51':'')),
 'Nội dung giữ nguyên. Kiểu chữ, nét trang trí và màu cùng thay đổi theo hướng đã chọn.¦Same content. Type, decoration and colour follow the chosen direction.',next(2)]);
paint36('i-have-adhd',/Lead with the next action/,'Đưa việc có thể làm ngay lên đầu¦Start with one doable action','Chạm lời nhắc để tách bước đầu tiên.¦Tap the reminder to isolate the first step.',({m,L,b,next})=>[
 b('first',L(['Chuẩn bị báo cáo, tìm số liệu, mở tệp và so sánh hai tháng.¦Prepare a report, find figures, open the file and compare months.','1. Mở bảng doanh số　·　1 phút¦1. Open the sales sheet　·　1 min','✓ Đã mở bảng<br>2. Chọn hai tháng cần so¦✓ Sheet open<br>2. Select the two months'][m]),'next51 '+lite(m)),
 ['Nhiều việc đang chen trong một câu.¦Several tasks compete in one sentence.','Chỉ tập trung vào việc mở bảng. Chạm để đánh dấu xong.¦Focus on opening the sheet. Tap to mark it done.','Giữ dấu việc đã xong và chỉ nêu bước tiếp theo.¦Keep progress visible and show just the next action.'][m],next(3)]);
art37('seo-audit',/Priority Order/,'Vì sao Google chưa thấy trang này?¦Why can’t Google find this page?','Chạm thanh chắn để cho phép đọc trang.¦Tap the barrier to allow crawling.',({m,L,press,many})=>[
 line37('M55 130H433','#476082',42)+box37(317,44,133,150,page37)+txt37(384,84,L('Cửa hàng¦Store'))+many(3,i=>box37(331,105+i*21,98-i*12,9,blue37))+move37(dot37(m?305:94,126,23,mint37)+line37(m?'M322 142l19 19':'M111 142l19 19',mint37,9),'slide'),
 press(164,22,130,190,'Quyền đọc trang¦Crawl access',box37(57,105,15,72,page37)+move37(box37(m?57:5,m?17:94,m?15:120,m?100:20,m?mint37:red37),'sway')),
 ['Trang đang chặn Google. Kiểm tra quyền truy cập trước khi sửa tiêu đề.¦Google is blocked. Check access before rewriting titles.','Đã mở đường. Tiếp theo, kiểm tra Google đã lưu trang vào danh mục tìm kiếm chưa.¦Access restored. Next check whether Google has indexed the page.']]);
paint36('ad-creative',/Audience & Intent/,'Cùng một quảng cáo, hai cách mở đầu¦One ad, two openings','Chạm vào tờ quảng cáo để đổi người đọc.¦Tap the poster to change audiences.',({m,b,L,next})=>[
 b('ad','<small>'+L(m?'ĐANG CHỌN CÔNG CỤ¦COMPARING TOOLS':'VỪA NHẬN RA VẤN ĐỀ¦AWARE OF THE PROBLEM')+'</small><strong>'+L(m?'So sánh lịch cả nhóm trong một lần xem¦Compare team calendars at a glance':'Lại trùng lịch họp?¦Double-booked again?')+'</strong><i>09:00　↔　09:30</i>','poster52 '+lite(m)),
 m?'Người đã biết giải pháp cần thấy điểm khác biệt.¦People comparing solutions need a clear difference.':'Gọi đúng điều người đọc đang gặp.¦Name a problem the reader recognizes.',next(2)]);
art37('site-architecture',/orphan/i,'Nối trang bị bỏ quên vào sơ đồ web¦Reconnect a missing page','Chạm trang Giá để thêm đường dẫn từ Sản phẩm.¦Tap Pricing to link it from Products.',({m,L,press})=>[
 line37('M155 66V94H79V131M155 94H223V131')+box37(79,18,152,48,page37)+txt37(155,48,L('Trang chủ¦Home'))+box37(13,131,132,51,blue37)+txt37(79,162,L('Tin tức¦News'))+box37(156,131,134,51,mint37)+txt37(223,162,L('Sản phẩm¦Products'))+(m?move37(line37('M290 156h60',mint37,5),'grow'):''),
 press(349,129,119,55,'Giá¦Pricing',box37(1,2,117,51,m?mint37:gold37)+txt37(60,34,L('Giá¦Pricing'))),
 ['Không có trang nào dẫn tới bảng giá.¦No page links to Pricing.','Giờ khách có thể đi từ trang chủ qua sản phẩm để xem giá.¦Visitors can now reach Pricing through Products.']]);
paint36('churn-prevention',/pause/i,'Khi khách chỉ tạm thời chưa cần dùng¦When a customer needs a break','Chọn ngay trên lịch của gói dịch vụ.¦Choose on the subscription calendar.',({m,L,b,choose,many})=>[
 '<div class="plan52">'+L(['“Tháng sau tôi đi xa.”¦“I’m away next month.”','Ⅱ　Tạm dừng một tháng¦Ⅱ　Paused for one month','×　Đã hủy¦×　Cancelled'][m])+'<div>'+many(3,i=>'<i style="opacity:'+(i&&(m===2||m===1&&i===1)?.27:1)+'">'+L('Tháng ¦Month ')+(i+1)+'</i>')+'</div>'+(m?b('0','↶ Chọn lại¦↶ Reset'):b('1','Tạm dừng¦Pause')+b('2','Hủy gói¦Cancel'))+'</div>',
 ['Hỏi lý do trước khi đề xuất phương án.¦Ask why before offering alternatives.','Tháng 2 ngừng tính phí, tháng 3 dùng lại.¦Billing pauses in month 2 and resumes in month 3.','Gói kết thúc sau tháng 1 theo lựa chọn của khách.¦The plan ends after month 1 as requested.'][m],choose]);
paint36('sales-enablement',/Situation-Specific/,'Soạn tài liệu đúng người ra quyết định¦Tailor the sales brief to its reader','Lật tài liệu để đổi người nhận.¦Flip the brief to switch readers.',({m,b,L,next})=>[
 b('flip','<small>'+L(m?'GỬI GIÁM ĐỐC KỸ THUẬT¦FOR THE CTO':'GỬI TRƯỞNG PHÒNG KINH DOANH¦FOR THE SALES LEAD')+'</small><strong>'+L(m?'Dữ liệu đi đâu?¦Where does data go?':'Bao lâu thì gọi lại khách?¦How fast do we follow up?')+'</strong>'+L(m?'Biểu mẫu → Kho nội bộ → Phân quyền¦Form → Internal storage → Access controls':'Khách đăng ký → Giao nhân viên → Gọi lại¦Signup → Assignment → Call')+'　↻','brief52'),
 'Cùng một sản phẩm, mỗi người cần bằng chứng cho một quyết định khác nhau.¦The same product needs different evidence for each decision.',next(2)]);
paint36('customer-research',/Analyze Existing Assets/,'Nghe điều khách hàng nhắc đi nhắc lại¦Hear what customers repeat','Chạm lời khách để tìm cụm từ chung.¦Tap a quote to find shared wording.',({m,b,L,next,many})=>[
 many(3,i=>b('quote',L(['“Tôi mất cả sáng ¦“I spend all morning ','“Có cách nào khỏi ¦“Can we avoid ','“Tôi muốn ¦“I want to '][i])+(i===2?L('xuất bảng.”¦export the sheet.”'):'<span>'+L('nhập lại số liệu¦retyping figures')+'</span>'+['.”','?”'][i]),'talk52 '+(m?'mark52':''))),
 m?'Hai khách nói đến việc nhập lại. Hỏi thêm để biết vì sao họ phải làm vậy.¦Two customers mention retyping. Ask what makes them do it.':'Đọc phản hồi trước khi đặt tên cho vấn đề.¦Read the feedback before naming the problem.',next(2)]);
paint36('lead-magnets',/Solve a Specific Problem/,'Đổi cẩm nang chung thành tài liệu dùng được ngay¦Give readers one useful takeaway','Chạm bìa để thu hẹp chủ đề.¦Tap the cover to narrow the topic.',({m,L,b,next})=>[
 b('book','<small>'+L('TÀI LIỆU MIỄN PHÍ¦FREE GUIDE')+'</small><strong>'+L(m?'3 mẫu thư làm quen để khách dễ trả lời¦3 outreach emails that invite a reply':'Cẩm nang tiếp thị¦Marketing handbook')+'</strong>'+(m?'✉　✉　✉':'…'),'book52'),
 m?'Người tải có thể chọn một mẫu và gửi thư ngay.¦Readers can pick a template and send an email right away.':'Người đọc chưa biết tải về sẽ giải quyết được việc gì.¦Readers cannot tell what they will accomplish.',next(2)]);
art37('revops',/Measure Every Handoff/,'Tìm khách chưa được ai tiếp nhận¦Find unassigned enquiries','Chạm yêu cầu đang chờ để giao cho Mai.¦Tap the waiting enquiry to assign it to Mai.',({m,L,press,many})=>[
 txt37(105,44,L('Đăng ký¦Signups'),page37)+txt37(370,44,L('Mai phụ trách¦Assigned to Mai'),page37)+line37('M55 134H429','#486079',4)+many(2,i=>dot37(340+i*60,134,25,blue37)+txt37(340+i*60,140,''+(i+1))),
 press(m?266:66,102,64,64,'Yêu cầu 3¦Enquiry 3',move37(dot37(32,32,28,m?mint37:gold37)+txt37(32,38,'3'),'slide')),
 ['2/3 yêu cầu đã có người nhận. Yêu cầu 3 đang chờ 45 phút, quá hạn 30 phút.¦2 of 3 assigned. Enquiry 3 has waited 45 minutes against a 30-minute limit.','3/3 đã được giao. Vẫn cần ghi nhận lần phản hồi đầu tiên và lần trễ hạn.¦3 of 3 assigned. Record first response and keep the missed deadline on file.']]);
art37('video',/Choosing Your Approach/,'Biến số liệu từng tháng thành video¦Turn monthly data into video','Chạm thước phim để chuyển tháng.¦Tap the filmstrip to change months.',({m,L,press,many})=>[
 box37(103,9,274,153,page37)+txt37(240,38,L('Đơn hàng¦Orders')+' · '+[40,75,95][m])+many(m+1,i=>move37(box37(144+i*72,146-[40,75,95][i],46,[40,75,95][i],['#527dd3','#32997d','#d88833'][i],3),'grow',i*95)),
 press(39,172,402,60,'Thước phim¦Filmstrip',box37(0,0,402,60,'#344a65')+many(3,i=>box37(7+132*i,11,123,38,i===m?gold37:blue37)+txt37(68+132*i,36,L('Tháng ¦Month ')+(i+1)))+many(20,i=>box37(7+20*i,3,8,5,navy37,1)+box37(7+20*i,52,8,5,navy37,1))),
 'Với báo cáo định kỳ, giữ bố cục phim và dùng dữ liệu mới để vẽ lại từng khung hình.¦For recurring reports, keep the layout and redraw frames from fresh data.',3]);
paint36('public-relations',/When to skip PR/,'Có gì đáng để lên báo?¦What makes this newsworthy?','Chạm tiêu đề để kiểm tra góc đưa tin.¦Tap the headline to test the angle.',({m,L,b,next})=>[
 b('news','<small>'+L('BẢN TIN　/　GIÁO DỤC¦PRESS DESK　/　EDUCATION')+'</small><strong>'+L(m?'12 trường mở thư viện buổi tối cho học sinh¦12 schools open libraries after hours for students':'Chúng tôi vừa ra mắt¦We just launched')+'</strong><i></i>','news52'),
 m?'Đã rõ ai được lợi. Xác minh với các trường trước khi liên hệ phóng viên giáo dục.¦The audience benefit is clear. Verify with the schools before pitching education reporters.':'Chưa có chuyện gì ngoài việc ra mắt. Khoan gửi thông cáo.¦There is no story beyond the launch. Hold the release.',next(2)]);
art37('marketing-loops',/Anatomy of a Marketing Loop/,'Theo dõi hằng tuần mà không báo trùng¦Run weekly checks without duplicate alerts','Chạm đồng hồ để chạy tuần kế tiếp.¦Tap the clock to check another week.',({m,L,press})=>[
 move37(line37('M80 119C80 -10 400 -10 400 119S80 248 80 119',blue37,3),'dash')+box37(280,79,186,81,page37)+txt37(373,111,L('Cảnh báo đã gửi¦Alerts sent'))+txt37(373,144,m?'1':'0',navy37,25),
 press(26,56,128,128,'Tuần tiếp theo¦Next week',dot37(64,64,60,mint37)+move37(line37('M64 23V64L'+['97 64','64 96','33 64','41 40'][m],navy37,6),'tick')+dot37(64,64,6,navy37)),
 ['Tuần 1 · Lượt xem ổn định. Không gửi gì.¦Week 1 · Views steady. No alert.','Tuần 2 · Lượt xem giảm. Đã kiểm tra dữ liệu, gửi và lưu cảnh báo.¦Week 2 · Views dropped. Verified data, sent and logged an alert.','Tuần 3 · Vẫn là sự cố cũ. Nhật ký giúp tránh gửi lại.¦Week 3 · Same issue. The log prevents a duplicate alert.','Hết chiến dịch. Dừng theo dõi. Chạm để xem lại.¦Campaign over. Monitoring stops. Tap to replay.'],4]);
art37('marketing-council',/Seating the Council/,'Đưa ý kiến trái chiều vào cuộc họp¦Bring dissent to the table','Chạm từng cố vấn để nghe họ bàn về giảm giá.¦Tap each adviser to hear their take on discounts.',({m,L,press,many,choose})=>[
 '<ellipse cx="240" cy="133" rx="149" ry="64" fill="#355980"/>'+txt37(240,139,L('Giảm giá 20%?¦20% off?'),page37,20),
 many(3,i=>press([20,188,356][i],[94,2,94][i],104,82,['Tăng trưởng¦Growth','Thương hiệu¦Brand','Tài chính¦Finance'][i],move37(dot37(52,19,16,i===m?mint37:blue37)+box37(22,38,60,27,i===m?mint37:blue37,13),i===m?'sway':'pop')+box37(0,50,104,31,i===m?mint37:page37)+txt37(52,71,L(['Tăng trưởng¦Growth','Thương hiệu¦Brand','Tài chính¦Finance'][i]),navy37,13),i)),
 ['Thử ưu đãi với một nhóm nhỏ và đo số khách mới.¦Test a small group and measure new customers.','Tôi phản đối. Khách có thể quen chờ giảm giá.¦I disagree. Customers may learn to wait for discounts.','Tính xem cần bán thêm bao nhiêu để bù phần lãi bị mất.¦Calculate how many extra sales would recover the lost margin.'],choose]);
paint36('content-strategy',/Customer Research/i,'Tìm chủ đề bài viết từ câu hỏi thật¦Find article ideas in customer questions','Chạm câu hỏi trong hộp thư để chọn chủ đề.¦Tap a question in the inbox to pick a topic.',({m,L,b,choose})=>[
 '<div class="mail52">'+b(0,'✉　Gói nào hợp nhóm nhỏ?¦✉　Which plan suits a small team?',lite(!m))+b(1,'✉　Chuyển dữ liệu thế nào?¦✉　How can I move my data?',lite(m))+'</div><div class="draft52">✎　'+L(m?'Hướng dẫn chuyển bảng tính cũ sang ứng dụng¦Move your old spreadsheet into the app':'So sánh chi phí hai gói cho nhóm 5 người¦Compare two plans for a team of five')+'</div>',
 m?'Câu hỏi hỗ trợ gợi ý bài hướng dẫn sau khi mua.¦A support question suggests a post-purchase guide.':'Câu hỏi trước khi mua gợi ý bài so sánh.¦A buying question suggests a comparison article.',choose]);
paint36('ai-seo',/How AI Search Works/i,'Vì sao AI có thể dẫn nguồn trang của bạn?¦How can AI cite your page?','Chạm đoạn trả lời để kiểm tra nguồn.¦Tap the answer to inspect the source.',({m,L,b,next})=>[
 '<div class="answer52">'+b('source',L('Thư viện mở đến 20 giờ.¦The library closes at 8 pm.')+' <sup>[1]</sup>','', 'Xem nguồn¦Show source')+(m?'<blockquote>'+L('Thư viện thành phố · Giờ mở cửa<br>Thứ hai – Thứ sáu　08:00 – 20:00¦City library · Opening hours<br>Monday – Friday　8 am – 8 pm')+'</blockquote>':'')+'</div>',
 m?'Trang có giờ cụ thể để đối chiếu. Được trích dẫn chưa chắc được đề xuất.¦The page provides checkable hours. A citation is not necessarily an endorsement.':'Trong ví dụ này, công cụ tìm kiếm đã tìm thấy trang để AI tham khảo.¦In this example, search found a page the AI could consult.',next(2)]);
paint36('programmatic-seo',/Unique Value Per Page/,'Mỗi trang địa phương cần thông tin riêng¦Give each city page local value','Chạm bản đồ để thêm giá vé từng nơi.¦Tap the map to add local fares.',({m,L,b,next})=>[
 b('map',['Hà Nội','Đà Nẵng'].map((x,i)=>'<span>⌖　'+x+'<strong>'+L('Vé xe buýt¦Bus ticket')+'</strong>'+(m?['8.000 ₫','6.000 ₫'][i]:'—')+'</span>').join(''),'map52'),
 m?'Giá minh họa giúp người đọc so sánh. Cần kiểm chứng từng giá trước khi đăng.¦Illustrative fares let readers compare. Verify each price before publishing.':'Chỉ đổi tên thành phố chưa tạo thêm giá trị cho người tìm kiếm.¦Swapping the city name alone adds no value for searchers.',next(2)]);
paint36('review-animations',/Justified motion/,'Chuyển động nào giúp bạn biết đã lưu?¦Which motion tells you the file is saved?','Chạm ngôi sao để bỏ chuyển động gây nhiễu.¦Tap the star to remove distracting motion.',({m,b,L,next})=>[
 '<div class="save52">'+b('noise','★',m?'still52':'spin52','Đổi chuyển động ngôi sao¦Toggle star motion')+L('Ghi chú¦Notes')+'<span>✓ '+L('Đã lưu¦Saved')+'</span></div>',
 m?'Dấu tích xác nhận đã lưu. Ngôi sao có thể đứng yên.¦The check confirms saving. The star can stay still.':'Ngôi sao xoay dù trạng thái yêu thích không đổi.¦The star spins even though the favorite state never changes.',next(2)]);
art37('animation-vocabulary',/Stagger/,'Gọi tên hiệu ứng xuất hiện lần lượt¦Name the staggered entrance','Chạm dãy màu để đổi nhịp xuất hiện.¦Tap the colors to change their timing.',({m,L,press,many})=>[
 txt37(240,213,L(m?'Cùng lúc¦Simultaneous':'Lần lượt · cách nhau 80 mili giây¦Stagger · 80 milliseconds apart'),page37),
 press(25,25,430,152,'Đổi nhịp¦Change timing',many(6,i=>move37(box37(6+71*i,6,60,140,[mint37,blue37,gold37,red37,'#adadff',page37][i],29)+txt37(36+71*i,85,i+1),'drop',m?0:i*80))),
 'Mỗi phần di chuyển giống nhau. Chỉ thời điểm bắt đầu thay đổi.¦Each item moves the same way. Only its start time changes.']);
paint36('improve-animations',/Never modify source code/,'Ghi lại chỗ cần sửa trước khi chỉnh chuyển động¦Plan motion improvements before editing','Chạm đoạn chờ trên dòng thời gian để mở ghi chú.¦Tap the delay on the timeline to inspect it.',({m,L,b,next})=>[
 '<div class="delay52">⌘ K　'+b('delay','500 ms','', 'Đọc nhận xét¦Read finding')+'　'+L('Tìm kiếm¦Search')+'</div>'+(m?'<div class="draft52">'+L('Ưu tiên cao · Mở tìm kiếm ngay khi nhấn phím. Kiểm tra lại bằng cách mở liên tiếp.¦High priority · Open search instantly on keypress. Test by opening repeatedly.')+'</div>':''),
 m?'Đã ghi đề xuất vào kế hoạch. Giao diện gốc vẫn giữ nguyên.¦Recommendation logged in the plan. The original UI stays unchanged.':'Mỗi lần dùng phím tắt lại phải đợi nửa giây.¦Every shortcut press costs half a second.',next(2)]);
paint36('animate',/Should this animate at all/,'Khi nào nên để giao diện hiện ngay?¦When should the interface appear instantly?','Nhấn phím tìm kiếm hoặc huy hiệu hoàn thành.¦Tap the search key or the completion medal.',({m,b,L,choose})=>[
 '<div class="freq52">'+b('1','⌘ K','','Tìm kiếm¦Search')+b('2','★','','Hoàn thành¦Complete')+'</div>'+(m===1?'<div>⌕　'+L('Tìm kiếm…¦Search…')+'</div>':m===2?'<strong class="win52">'+L('✓ Hoàn thành khóa học¦✓ Course complete')+'</strong>':''),
 ['Một việc làm mỗi ngày, một cột mốc hiếm gặp.¦A daily action and a rare milestone.','Phím tắt được dùng liên tục nên mở ngay.¦A frequently used shortcut opens instantly.','Một nhịp chúc mừng ngắn làm nổi bật cột mốc.¦A brief celebration marks the milestone.'][m],choose]);
art37('animation-performance',/Frame Budget/i,'Vì sao hình bị giật?¦Why does motion stutter?','Chạm thanh màu để đổi cách di chuyển hình.¦Tap the bar to change how the object moves.',({m,L,press})=>[
 txt37(240,38,L('60 hình mỗi giây¦60 frames per second'),page37,20)+line37('M307 65V177',page37,2)+txt37(307,201,L('Hạn 16,7 mili giây¦16.7 ms deadline'),page37),
 press(40,88,400,62,'Thời gian vẽ¦Rendering time',move37(box37(0,0,m?144:352,62,m?mint37:red37)+txt37(m?72:176,38,m?'9 ms':'22 ms'),'sweep')),
 ['Ví dụ này mất 22 mili giây để tính lại bố cục và vẽ, nên trễ một khung hình.¦Recalculating layout and painting takes 22 ms here, missing a frame.','Dịch chuyển lớp hình có sẵn chỉ mất 9 mili giây trong ví dụ này.¦Moving the existing layer takes just 9 ms in this example.']]);
paint36('gestures',/TRACK phase/,'Kéo ảnh theo tay, thả để ảnh vào vị trí¦Swipe and release to settle a photo','Vuốt ngang trên ảnh hoặc chạm để đổi bộ ảnh.¦Swipe across the photos or tap to switch albums.',({m,L,b,many,next})=>[
 '<div class="swipe52">'+many(3,i=>b('album','<svg viewBox="0 0 240 135" aria-hidden="true">'+box37(0,0,240,135,(m?['#384469','#263352','#583e72']:[blue37,gold37,mint37])[i])+dot37(55+i*62,38,19,page37)+'<path fill="#315376" d="M0 133L'+(43+i*30)+' 44L201 135Z"/><path fill="#286560" d="M0 135L180 '+(48+i*19)+'L240 108V135Z"/></svg>'+L(m?'Đêm¦Night':'Ngày¦Day')+'　'+(i+1)+'/3','photo52'))+'</div>',
 'Khi vuốt, ảnh đi theo tay. Khi thả, ảnh gần nhất tự căn giữa.¦During a swipe the image follows your finger. On release the nearest image settles in the center.',next(2)]);
art37('tailwind-design-system',/Design Token Hierarchy/,'Đổi màu thương hiệu ở một nơi¦Change the brand color once','Chạm mẫu màu để xem nút, liên kết và thanh tiến độ cùng đổi.¦Tap the swatch to recolor the button, link and progress bar.',({m,L,press})=>{
 const c=[mint37,gold37,blue37][m];
 return [box37(186,15,267,208,'#263e58')+move37(box37(210,44,209,47,c)+txt37(315,74,L('Đăng ký¦Sign up')),'stamp')+txt37(315,131,L('Xem chi tiết¦View details'),c)+line37('M266 138h98',c,1)+box37(210,171,210,11,navy37)+move37(box37(210,171,146,11,c),'sweep'),
 press(16,54,144,138,'Màu chính¦Primary color',dot37(72,56,52,c)+txt37(72,64,'↻',navy37,26)+txt37(72,134,L('Màu chính¦Primary'),page37)),
 'Các phần cùng dùng màu chính sẽ đổi theo. Nền và chữ thường vẫn giữ nguyên.¦Only elements using the primary color change. Background and body text stay put.',3]});
paint36('baoyu-youtube-transcript',/Chapters \(/,'Đọc video theo chương và người nói¦Read a video by chapter and speaker','Chạm mốc trên video để xem lời thoại theo chương.¦Tap a video chapter to read the transcript.',({m,b,L,choose})=>[
 '<div class="clip53"><strong>▶　'+L(m?'Cách trồng cây¦Planting':'Chọn hạt¦Choosing seeds')+'</strong><div>'+b('0','00:00',lite(!m))+b('1','02:15',lite(m))+'</div></div><div class="words53">'+L(m?'02:15　Mai　“Đặt hạt vào đất ẩm.”¦02:15　Mai　“Put the seed in damp soil.”':'00:00　An　“Chọn những hạt còn nguyên.”¦00:00　An　“Choose undamaged seeds.”')+'</div>',
 'Từ phụ đề đã chọn, gom câu theo mốc chương trong mô tả rồi xác định ai đang nói.¦Group the selected subtitles by chapters in the description, then identify speakers.',choose]);
paint36('video-shotcraft',/镜头映射/,'Biến trang web thành cảnh giới thiệu sản phẩm¦Turn a webpage into a product shot','Chạm khung ngắm để chuyển từ toàn cảnh vào chi tiết.¦Tap the viewfinder to push in on a detail.',({m,L,b,next})=>[
 b('lens','<div><small>●　●　●</small><p>'+L('Dự án của tôi¦My projects')+'</p><strong>＋ '+L('Tạo dự án¦New project')+'</strong></div>','lens53 '+(m?'close53':''),'Đổi góc máy¦Change framing'),
 m?'Cận cảnh cho thấy nơi bắt đầu. Đối chiếu cảnh quay với giao diện thật.¦The close-up shows where to begin. Check the shot against the real interface.':'Chọn góc rộng để người xem biết đang ở đâu trước khi đi vào thao tác.¦Establish where the viewer is before showing the action.',next(2)]);
art37('ffmpeg-skill',/One ordinary edit/,'Cắt một đoạn và kiểm tra thời lượng¦Trim a clip and check its length','Chạm vùng sáng trên sóng âm để giữ giây 2 đến giây 8.¦Tap the highlighted waveform to keep seconds 2 through 8.',({m,L,press,many})=>[
 many(11,i=>txt37(40+i*40,183,i,page37,13))+line37('M40 155H440')+(!m?many(40,i=>{const h=7+i*13%36;return box37(36+10*i,103-h,6,h*2,'#465c77')}):'')+txt37(240,221,L('Giây¦Seconds'),blue37),
 press(m?40:120,49,240,106,'Cắt hoặc xem bản gốc¦Trim or restore',move37(box37(0,0,240,106,'#295865')+many(24,i=>{const h=7+(8+i)*13%36;return box37(2+10*i,54-h,6,h*2,mint37)})+line37('M1 0V105M239 0V105',gold37,4),'slide')),
 ['Bản gốc dài 10 giây. Đã chọn 6 giây ở giữa.¦The 10-second original has a 6-second selection.','Bản cắt bắt đầu ở giây 0. Thời lượng đã kiểm tra là 6 giây.¦The cut starts at zero. Verified duration is 6 seconds.']]);
paint36('web-video-presentation',/Checkpoint Plan/,'Biến bài viết thành bài trình chiếu theo nhịp bấm¦Turn an article into a click-through presentation','Chạm bản thảo để duyệt kế hoạch minh họa rồi lật trang.¦Tap the draft to approve the sample plan and advance.',({m,b,L,next})=>[
 b('slide',L(['Bài viết　/　Tiết kiệm nước<br><small>Lời kể · Dàn ý · Màu sắc · Hình ảnh · Cách dựng</small>¦Article　/　Saving water<br><small>Narration · Outline · Theme · Assets · Build mode</small>','01　Vòi nước nhỏ giọt<br>●¦01　A dripping tap<br>●','02　Khóa vòi sau khi dùng<br>✓¦02　Close the tap after use<br>✓'][m]),'deck53 page53'+m),
 ['Duyệt cả năm phần trước khi dựng trang.¦Review all five choices before building.','Mỗi lần bấm mới chuyển ý.¦Each click moves to the next idea.','Bài trình chiếu đã dùng được. Bạn có thể chọn thêm giọng đọc sau.¦The presentation works as is. Narration is optional.'][m],next(3)]);
paint36('html-reel',/name every word/i,'Cắt cảnh đúng lúc lời thoại đổi ý¦Cut a vertical reel on spoken cues','Chạm từ trong phụ đề để đổi cảnh tương ứng.¦Tap a caption word to see its matching shot.',({m,b,L,choose,many})=>[
 '<div class="reel53"><strong>'+['☀','☂','☾'][m]+'</strong><div>'+many(3,i=>b(i,['Sáng¦Morning','Trưa¦Noon','Tối¦Night'][i],lite(i===m)))+'</div></div>',
 'Dùng thời điểm từng từ được đọc làm mốc đổi hình, giữ lời và hình khớp nhau.¦Use each spoken word’s timestamp to keep cuts in sync with narration.',choose]);
art37('long-video-to-short',/150 words for 60/,'Rút video dài còn một phút¦Condense a long video into a minute','Chạm cuộn phim để ghép các ý chính.¦Tap the film to assemble the key points.',({m,L,press,many})=>[
 txt37(240,43,L(m?'60 giây · Khung dọc¦60 seconds · Portrait':'Video gốc · 12 phút¦Original · 12 minutes'),page37,19),
 press(12,68,456,111,'Ghép ý chính¦Assemble highlights',many(4,i=>move37(box37(m?[5,92,193,355][i]:[5,118,248,375][i],4,m?[82,96,157,96][i]:76,100,[gold37,mint37,blue37,page37][i])+txt37(m?[46,140,272,403][i]:[43,156,286,413][i],60,L(['Mở đầu¦Hook','Bất ngờ¦Surprise','Cách làm¦Steps','Lời mời¦Ask'][i]),navy37,13),'slide',i*100))),
 ['Tìm ý mở đầu, điểm bất ngờ, cách làm và lời mời trong nội dung gốc.¦Find the hook, surprise, steps and ask in the original.','Viết lại khoảng 150 từ từ chính video, dành phần lớn thời gian cho cách làm.¦Condense the original into about 150 words, leaving most time for steps.']]);
art37('seedance-20',/Sequence Gate/,'Một cảnh liền hay cả chuỗi cảnh?¦One continuous shot or a sequence?','Chạm đường bay để đổi cách chia cảnh.¦Tap the flight path to change the shot plan.',({m,L,press,many})=>[
 txt37(240,213,L(m?'3 cảnh · Giữ nguyên màu bóng¦3 shots · Keep the balloon color':'1 cảnh · Theo bóng bay lên¦1 shot · Follow the balloon'),page37),
 press(14,25,452,155,'Đổi cách chia cảnh¦Change shot plan',box37(0,0,452,155,'#2a496a')+(m?line37('M150 0V155M300 0V155',navy37,8):move37(line37('M36 134Q250 130 425 23',blue37),'dash'))+many(m?3:1,i=>'<g transform="translate('+(m?76+i*150:230)+' '+(m?111-34*i:77)+')">'+move37(line37('M0 10q-6 15 2 27',page37,2)+dot37(0,0,19,red37),'sway',120*i)+'</g>')),
 ['Chọn chuyển động máy quay cho một cảnh trước khi viết mô tả.¦Choose a camera movement for one shot before writing its prompt.','Lên kế hoạch từng cảnh và giữ vật thể nhất quán trước khi chọn cách tạo video.¦Plan the shots and preserve object continuity before choosing a generation mode.']]);
art37('n8n-agents',/Pick the right node first/,'Khi nào AI cần tự gọi công cụ?¦When does AI need tools?','Chạm lời nhắn để thay đổi yêu cầu.¦Tap the message to change the request.',({m,L,press})=>[
 dot37(240,154,37,mint37)+txt37(240,160,'AI',navy37,22)+(m?move37(line37('M278 143Q319 110 352 139M352 169Q319 197 278 164',gold37),'dash')+box37(351,125,118,56,page37)+txt37(410,158,L('Kho hàng¦Inventory')):move37(line37('M108 154H200',blue37),'sweep')+txt37(66,159,L('Văn bản¦Text'),page37)),
 press(55,11,370,76,'Đổi yêu cầu¦Change request',box37(0,0,370,59,blue37,23)+line37('M175 58l19 10',blue37,9)+txt37(185,36,L(m?'Kiểm tra kho rồi báo tôi số lượng¦Check stock and report the quantity':'Tóm tắt đoạn này¦Summarize this paragraph'))),
 ['Chỉ cần đọc và trả lời một lần.¦One pass over the text is enough.','AI gọi công cụ tra kho, đọc kết quả rồi mới trả lời.¦The agent checks inventory and reads the result before replying.']]);
paint36('n8n-code-tool',/Two Input Modes/,'Để AI gửi đúng số cho máy tính¦Help AI pass the right numbers to a calculator','Chạm màn hình máy tính để tách hai con số.¦Tap the display to separate the numbers.',({m,L,b,next})=>[
 b('calc',m?'<span>12</span> × <span>4</span><strong>48</strong>':L('“12 hộp, mỗi hộp 4 cái”<strong>?</strong>¦“12 boxes of 4”<strong>?</strong>'),'calc54'),
 m?'Kiểm tra riêng số hộp và số món mỗi hộp. Công cụ trả kết quả bằng chữ cho AI.¦Validate boxes and items per box separately. The tool returns text to the AI.':'Câu tự do phải được đọc tách ra trước khi tính.¦Free text needs parsing before calculation.',next(2)]);
art37('n8n-code-python',/The only inputs/,'Xử lý từng đơn hay cả lô bằng Python?¦Process one order or a whole batch in Python?','Chạm khay để đổi cách nhận đơn.¦Tap the tray to change input mode.',({m,L,press,many})=>[
 txt37(240,44,L(m?'Chạy 3 lần¦3 runs':'Chạy 1 lần¦1 run'),page37,22),
 press(25,62,430,151,'Đổi cách xử lý¦Change processing mode',(m?'':box37(4,0,422,150,'#41618a'))+many(3,i=>move37((m?box37(9+141*i,0,130,150,'#41618a'):'')+box37(28+141*i,19,91,107,page37)+txt37(74+141*i,68,'#'+(101+i))+line37('M'+(46+141*i)+' 93h54',blue37,6),'drop',m?i*190:0))),
 ['Một lần nhận cả danh sách để tính tổng ba đơn.¦One run receives the list to total all three orders.','Mỗi lần chỉ nhận một đơn để kiểm tra riêng địa chỉ.¦Each run receives just one order for an address check.']]);
art37('n8n-self-hosting',/choose the mode/i,'Một máy xử lý hay chia hàng đợi?¦One processor or a shared queue?','Chạm cụm máy để chia việc.¦Tap the machines to distribute jobs.',({m,L,press,many})=>[
 many(6,i=>box37(10+i*34,108,27,27,gold37)+txt37(24+i*34,127,i+1,navy37,13))+txt37(110,87,L('Việc đang chờ¦Waiting jobs'),page37)+many(m?3:1,i=>move37(line37('M218 122L307 '+(m?54+i*67:122),blue37),'dash')),
 press(303,8,155,224,'Chọn cách vận hành¦Select operating mode',many(m?3:1,i=>move37(box37(5,m?19+67*i:87,145,54,mint37)+dot37(28,m?46+67*i:114,7,navy37)+txt37(94,m?52+67*i:120,L('Máy ¦Worker ')+(i+1)),'slide',i*100))),
 ['Cấu hình đơn giản dùng một tiến trình xử lý.¦The simple setup uses one processing service.','Nhiều bộ xử lý cùng nhận việc từ hàng đợi. Cần thêm nơi lưu dữ liệu chung.¦Workers draw from a queue and need shared data storage.']]);
art37('n8n-subworkflows',/Should this be a sub-workflow/,'Viết một lần, dùng cho hai quy trình¦Build once for two workflows','Chạm phần định dạng ngày để gom chỗ trùng.¦Tap date formatting to consolidate duplicate work.',({m,L,press,many})=>[
 many(2,i=>box37(9,29+122*i,145,56,blue37)+txt37(82,63+122*i,L(i?'Hóa đơn¦Invoice':'Báo giá¦Quote'))+line37('M154 '+(57+122*i)+'L247 '+(m?118:57+122*i))),
 press(245,24,225,192,'Định dạng ngày¦Format date',many(m?1:2,i=>move37(box37(0,m?59:122*i,218,67,page37)+txt37(109,m?98:39+122*i,L('Ngày → 21/06¦Date → 21/06')),m?'stamp':'drop'))),
 ['Hai nơi đang tự đổi định dạng ngày.¦Two workflows format dates separately.','Cả hai gửi ngày vào một quy trình con và nhận lại cùng kiểu ngày. Chỉ cần sửa một nơi.¦Both send a date to one reusable workflow and receive the same format. Update it once.']]);
art37('n8n-error-handling',/TWO-step setup/,'Đưa lỗi đến đúng người thay vì để mất dấu¦Make sure failures reach someone','Chạm đầu nối đỏ để tạo rồi nối đường báo lỗi.¦Tap the red socket to create and connect an error route.',({m,L,press})=>[
 box37(12,66,171,109,page37)+txt37(97,127,L('Gửi hóa đơn¦Send invoice'))+line37('M183 90L330 55',mint37)+txt37(402,60,L('Đã gửi¦Sent'),mint37)+txt37(395,185,L('Báo lỗi¦Alert'),m===2?gold37:page37)+(m===2?move37(line37('M208 155L338 181',red37,5),'dash'):''),
 press(165,113,83,84,'Đường báo lỗi¦Error route',dot37(42,42,26,red37)+txt37(42,49,['+','!','✓'][m],navy37,23)),
 ['Mới có đường gửi thành công.¦Only successful sends have a route.','Đã tạo đầu ra cho lỗi nhưng chưa có người nhận.¦An error output exists but leads nowhere.','Hóa đơn gửi thất bại sẽ tạo cảnh báo để xử lý.¦Failed invoice deliveries now trigger an alert.'],3]);
paint36('n8n-multi-instance',/Discover first/,'Biết mình đang sửa bản thử hay bản thật¦Know whether you are in test or live','Chạm tên môi trường để xem nơi nhận thay đổi.¦Tap an environment to inspect the target.',({m,b,L,choose})=>[
 '<div class="env54">'+b(0,'◉　Bản thử¦◉　Test',lite(!m))+b(1,'◉　Bản thật¦◉　Live',lite(m))+'</div><div class="target54">'+L(m?'Hóa đơn thật　·　Chỉ xem¦Real invoices　·　Preview only':'Hóa đơn mẫu　·　Thử nghiệm¦Sample invoices　·　Testing')+'</div>',
 'Đọc danh sách trước, sau đó nêu rõ tên nơi cần thao tác mỗi lần. Ví dụ này không thay đổi hệ thống.¦List environments first, then specify the target on every action. This preview changes no system.',choose]);
paint36('n8n-binary-and-data',/The two slots/,'Giữ tệp đính kèm khi sửa thông tin thư¦Keep attachments when editing message data','Chạm chiếc kẹp giấy để giữ lại tệp.¦Tap the paperclip to keep the file.',({m,b,L,next})=>[
 '<div class="letter54">'+L('Đến　·　Mai<br>Chủ đề　·　Hóa đơn tháng 5¦To　·　Mai<br>Subject　·　May invoice')+'<hr>'+b('clip','<svg width="18" height="24" viewBox="0 0 18 24">'+line37('M14 8V16a6 6 0 0 1 -12 0V6a4 4 0 0 1 8 0V16a2 2 0 0 1 -4 0V7',navy37,2)+'</svg>　'+L(m?'Hóa đơn.pdf　✓¦Invoice.pdf　✓':'Thiếu tệp PDF¦PDF missing'),m?'kept54':'')+'</div>',
 m?'Thông tin người nhận và nội dung tệp cùng được chuyển đi.¦Both the recipient data and the file travel onward.':'Chỉ sao chép thông tin thư sẽ bỏ sót phần chứa tệp.¦Copying just the message fields drops the file contents.',next(2)]);
paint36('n8n-code-javascript',/Mode Selection Guide/,'Gộp nhiều dòng thành một bản tóm tắt¦Combine rows into one summary','Chạm dấu cộng trên hóa đơn để tính chung cả danh sách.¦Tap the plus on the receipt to total the list.',({m,b,L,next})=>[
 '<div class="receipt54">'+[12,17,24].map((v,i)=>'<div>'+L('Món ¦Item ')+(i+1)+'<strong>'+v+'</strong></div>').join('')+b('total',m?'Σ　53':'+　…')+'</div>',
 m?'Nhận cả ba dòng trong một lần chạy, trả về một dòng tổng.¦One run receives all three rows and returns a single total.':'Nếu cần tính chung, chọn chế độ nhận cả danh sách thay vì từng dòng.¦A total needs the entire list together.',next(2)]);
paint36('n8n-mcp-tools-expert',/Finding the Right Node/,'Tìm đúng công cụ trước khi cài đặt¦Find the right tool before configuring it','Chạm kính lúp rồi mở kết quả phù hợp.¦Tap the magnifier, then open the match.',({m,b,L,next})=>[
 b('find',L(['⌕　Tìm nơi gửi thư¦⌕　Find an email sender','✉　Gmail　›¦✉　Gmail　›','✉　Gửi thư<br>Người nhận · Tiêu đề · Nội dung¦✉　Send email<br>Recipient · Subject · Body'][m]),'find54'),
 ['Tìm theo từ khóa công việc.¦Search by task keyword.','Đã tìm thấy công cụ. Xem chi tiết trước khi điền.¦Match found. Inspect its details before filling anything in.','Biết những mục cần điền rồi mới kiểm tra thiết lập.¦Identify the required fields before validating the configuration.'][m],next(3)]);
paint36('using-n8n-mcp-skills',/Red flags/,'Chọn đúng hướng dẫn trước khi làm¦Choose the right guide before starting','Mở từng cuốn theo việc bạn cần làm.¦Open a volume for the job at hand.',({m,b,choose,many})=>[
 '<div class="shelf54">'+many(3,i=>b(i,['Lập quy trình¦Plan a flow','Lấy dữ liệu¦Read data','Sửa lỗi¦Fix errors'][i],lite(i===m)))+'</div>',
 ['Xem các kiểu quy trình để chọn điểm bắt đầu phù hợp.¦Review workflow patterns to choose the right starting event.','Kiểm tra cách dùng lại dữ liệu cũ trước khi thêm bước mới.¦Check how to reference earlier values before adding another step.','Đọc hướng dẫn kiểm tra để hiểu lỗi nào chặn quy trình.¦Consult the validation guide to identify blocking errors.'][m],choose]);
paint36('n8n-expression-syntax',/Webhook Data Structure/,'Tìm tên người gửi bên trong biểu mẫu¦Find the sender’s name inside a submission','Mở phong bì để lấy tên từ nội dung bên trong.¦Open the envelope to read the name inside.',({m,b,L,next})=>[
 b('body','<div>'+L('Đơn đăng ký¦Submission')+'</div>'+(m?'<span>'+L('Nội dung → Tên → An¦Body → Name → An')+'</span>':'✉'),'envelope54'),
 m?'Đúng vị trí. Lời chào bây giờ là “Xin chào An”.¦Correct path. The greeting now reads “Hello An”.':'Tìm tên ngay ngoài phong bì sẽ nhận về ô trống.¦Looking for the name on the outside returns a blank.',next(2)]);
paint36('n8n-validation-expert',/The Validation Loop/,'Sửa ô còn thiếu rồi kiểm tra lại¦Fix a missing field and recheck','Chạm ô người nhận rồi chạm dấu kiểm tra.¦Tap the recipient field, then the check mark.',({m,b,L,next})=>[
 '<div class="form54">'+L('Người nhận¦Recipient')+b('validate',L(['⚠　Chưa điền¦⚠　Empty','Mai　　↻　Kiểm tra lại¦Mai　　↻　Recheck','Mai　　✓'][m]),lite(m===2))+'</div>',
 ['Chưa thể gửi vì không có người nhận.¦No recipient, so sending is blocked.','Đã bổ sung. Cần kiểm tra lại trước khi dùng.¦Field filled. Recheck before use.','Không còn lỗi thiếu người nhận. Chưa gửi thư.¦Missing recipient resolved. No message has been sent.'][m],next(3)]);
art37('n8n-workflow-patterns',/Pattern Selection Guide/,'Việc này bắt đầu khi nào?¦When should this job start?','Chạm mặt đồng hồ hoặc lá thư để đổi thời điểm chạy.¦Tap the clock or envelope to switch triggers.',({m,L,press,many,choose})=>[
 line37('M55 170H425',blue37)+many(8,i=>dot37(65+i*50,170,5,page37))+move37(dot37(m?315:115,170,12,gold37),'stamp')+txt37(115,205,'09:00',page37)+txt37(315,205,'13:00',page37),
 press(60,15,110,110,'Theo giờ¦Schedule',dot37(55,55,49,m?page37:mint37)+line37('M55 19V55H24',navy37,6),'0')+press(258,15,114,110,'Khi có thư¦On arrival',box37(4,20,106,74,m?mint37:page37)+line37('M6 25L57 64L108 25',navy37,4),'1'),
 ['Báo cáo hằng ngày tự chạy lúc 9 giờ dù chưa có thư.¦The daily report runs at 9 even without messages.','Thư đến lúc 13 giờ thì xử lý ngay, không chờ hôm sau.¦An arrival at 1 pm triggers processing immediately.'],choose]);
paint36('n8n-node-configuration',/Configuration Workflow/,'Đăng tin mới và sửa tin cần thông tin khác nhau¦Posting and editing need different details','Chạm tên thao tác để chuyển từ đăng mới sang sửa tin.¦Tap the action name to switch from posting to editing.',({m,b,L,next})=>[
 '<div class="compose54">'+b('operation',m?'✎　Sửa tin¦✎　Edit post':'＋　Đăng mới¦＋　New post')+'<div>'+L(m?'Mã tin　#123¦Message ID　#123':'Kênh　#general¦Channel　#general')+'</div><p>'+L(m?'Hẹn lúc 10 giờ¦Meet at 10':'Hẹn lúc 9 giờ¦Meet at 9')+'</p></div>',
 m?'Để sửa đúng tin, cần xác định tin cũ rồi nhập nội dung mới.¦To edit the right post, identify the original and enter the new text.':'Khi đăng mới, chọn kênh và nhập nội dung.¦For a new post, choose a channel and enter text.',next(2)]);

// Search, speech editing, compositing, captions, creative review and optical spacing.
art37('youtube-api-skill',/view_count/,'Tìm video theo từ khóa và xem số liệu từng kênh¦Find videos by keyword and inspect channel metrics','Chạm ô tìm kiếm để xem kết quả mẫu.¦Tap the search field for sample results.',({m,press,L,many})=>[
 (m?many(2,i=>move37(box37(32,88+i*70,92,55,'#cf484c')+'<path d="M71 '+(103+i*70)+'v25l21 -13z" fill="white"/>'+txt37(221,122+i*70,L(i?'Bếp nhỏ¦Little Kitchen':'Nhà bánh¦Bakehouse'),page37)+txt37(384,122+i*70,(i?'840':'1 205')+L(' lượt xem¦ views'),mint37),'slide',i*140)):txt37(240,152,L('Chưa có kết quả¦No results yet'),page37)),
 press(32,14,416,54,'Tìm video¦Search videos',box37(0,0,416,54,page37,27)+txt37(194,34,L('Cách làm bánh mì¦How to bake bread'))+dot37(377,24,12,navy37)+dot37(377,24,9,page37)+line37('M386 33l9 9',navy37)),
 ['Tìm theo cụm từ mà người xem sẽ nhập.¦Start with a phrase viewers would type.','Mỗi kết quả ghép tên kênh với số liệu của video. Các số ở đây là ví dụ.¦Each video’s metrics stay with its channel. These are sample figures.']]);
art37('auto-editor-transcribe',/matching subtitle line/,'Cắt video bằng cách chọn lời thoại¦Edit a video by selecting speech','Chạm câu có từ “mưa” để giữ đoạn hình tương ứng.¦Tap the line with “rain” to keep its footage.',({m,press,L,many})=>[
 many(3,i=>m&&i!==1?'':move37(box37(12+i*154,26,146,73,[blue37,mint37,gold37][i])+many(14,j=>{const h=(i+2)*j%19+5;return box37(18+i*154+j*10,62-h,4,h*2,navy37)})+txt37(85+i*154,124,['0 – 2 s','2 – 4 s','4 – 6 s'][i],page37),'sweep'))+(m?'':txt37(85,170,L('Trời tối.¦It’s dark.'),page37)+txt37(394,170,L('Về thôi.¦Let’s go.'),page37)),
 press(164,140,152,50,'Chọn lời thoại¦Select speech',box37(0,0,152,50,m?mint37:gold37)+txt37(76,31,L('Có mưa rồi.¦Here comes rain.'),navy37,14)),
 ['Lời thoại đã được gắn với thời gian trong video.¦Speech is aligned to the video timeline.','Giữ trọn câu từ giây 2 đến giây 4, gồm cả hình và tiếng. Chạm lại để khôi phục.¦Keep the full line from 2 to 4 seconds with picture and sound. Tap to restore.']]);
art37('scenario-video-assembly',/startTime/,'Ghép cảnh liền nhau trên nền nhạc¦Join shots over a music bed','Chạm dải phim để khép hai khoảng trống.¦Tap the filmstrip to close both gaps.',({m,L,press,many})=>[
 box37(30,146,360,43,'#355176')+txt37(210,174,L('♫　Nhạc nền · 9 giây¦♫　Music · 9 seconds'),page37)+line37('M30 42H390',page37)+txt37(30,31,'0',page37)+txt37(390,31,'9 s',page37),
 press(30,52,423,81,'Ghép cảnh¦Join clips',many(3,i=>move37(box37([0,80,240][i]+(m?0:30*i),1,[79,159,119][i],78,[mint37,gold37,blue37][i],4)+txt37([40,160,300][i]+(m?0:30*i),47,[2,4,3][i]+' s'),'slide',i*105))),
 ['Đo từng cảnh trước khi đặt lên dòng thời gian.¦Measure each shot before placing it on the timeline.','Các cảnh bắt đầu ở giây 0, 2 và 6. Cảnh cuối kết thúc cùng nhạc ở giây 9.¦Clips start at 0, 2 and 6 seconds. Picture and music finish together at 9.']]);
paint36('scenario-caption-studio',/burned into the picture/i,'Sửa lời trước khi gắn phụ đề vào phim¦Correct the transcript before embedding captions','Chạm dòng phụ đề để sửa tên rồi xem bản gắn chữ.¦Tap the caption to correct the name and preview the finished clip.',({m,b,L,next})=>[
 '<div class="caption55"><span>00:02</span>'+b('line',L(m?'Xin chào Mai!¦Hello Mai!':'Xin chào May!¦Hello May!'),m===2?'burn55':'')+'</div>',
 ['Đối chiếu tên với lời nói gốc.¦Check the name against the recording.','Đã sửa thành Mai, giữ nguyên thời điểm xuất hiện.¦Corrected to Mai without changing the timing.','Chữ đã nằm trong hình, kể cả khi tắt tiếng. Chạm để xem lại.¦Captions stay visible even on mute. Tap to replay.'][m],next(3)]);
art37('scenario-video-ads',/hero shot designed first/,'Giữ đúng sản phẩm qua từng cảnh quảng cáo¦Keep the product consistent across ad shots','Chạm chai nước hoa để thử ba cách mở đầu.¦Tap the bottle to try three openings.',({m,L,press,many})=>[
 box37(154,4,172,232,['#413769','#184a5c','#623645'][m],14)+many(5,i=>move37(dot37(177+(i*32)%132,33+(i*39)%175,[10,16,8][m],['#756297','#367480','#985864'][m]),'sway',i*220))+txt37(76,120,L('Cảnh mở¦Opening'),page37)+txt37(399,120,(m+1)+' / 3',mint37),
 press(184,40,112,160,'Đổi cảnh¦Change shot',move37(box37(35,5,42,36,gold37)+box37(8,38,96,112,'#f8d6b5',21)+box37(17,72,78,43,page37)+txt37(56,99,'LUNE'),['drop','slide','stamp'][m])),
 'Thử đổi bối cảnh nhưng giữ màu chai, nắp và nhãn như ảnh gốc. Duyệt các cảnh trước khi dựng.¦Vary the setting while matching the original tint, cap and label. Review shots before production.',3]);
art37('seo-ops',/Priority = Impact/,'Chọn từ khóa vừa có giá trị vừa có cơ hội¦Balance search impact with likelihood','Chạm từng điểm để so sánh mức ưu tiên.¦Tap each dot to compare priorities.',({m,press,L,many,choose})=>[
 line37('M66 16V190H447',page37)+txt37(252,223,L('Độ tin cậy →¦Confidence →'),page37)+txt37(116,24,L('↑ Tác động¦↑ Impact'),page37,13),
 many(2,i=>press(i?315:173,i?51:18,70,70,i?'Từ khóa B¦Keyword B':'Từ khóa A¦Keyword A',move37(dot37(35,35,i===m?32:21,i===m?mint37:blue37)+txt37(35,41,i?'B':'A'),'stamp'),i)),
 ['A · Tác động 9 × độ tin cậy 4 = 36 điểm.¦A · Impact 9 × confidence 4 = 36 points.','B · 7 × 8 = 56 điểm. B được ưu tiên dù tác động dự kiến thấp hơn.¦B · 7 × 8 = 56 points. Higher confidence puts B first despite lower impact.'],choose]);
paint36('team-ops',/Delete redundancies/,'Bỏ việc trùng trước khi tự động hóa¦Remove duplicate work before automating','Chạm bản báo cáo thứ hai để bỏ lần nhập lại.¦Tap the second report to remove repeat entry.',({m,b,L,next})=>[
 '<div class="files55"><span>'+L('Mai<br>Báo cáo tuần¦Mai<br>Weekly report')+'</span>'+b('copy',L(m?'An<br>↗ Đọc bản của Mai¦An<br>↗ Read Mai’s copy':'An<br>Báo cáo tuần¦An<br>Weekly report'),lite(m))+'</div>',
 m?'Hai người dùng chung số liệu. Giờ mới tìm phần còn chậm để cải thiện.¦Both people share one report. Now check what still slows them down.':'Hai người nhập cùng một báo cáo mỗi tuần.¦Two people enter the same weekly figures.',next(2)]);
art37('clone-site',/Assembly & QA/,'So bản dựng với trang gốc¦Compare a rebuilt page to its reference','Chạm phần lệch bên phải để căn lại.¦Tap the misaligned section on the right.',({m,L,press,many})=>[
 many(2,i=>box37(14+232*i,36,218,184,page37)+txt37(124+232*i,25,L(i?'Bản dựng¦Rebuild':'Trang gốc¦Reference'),page37)+box37(30+232*i,53,186,17,navy37)+box37(30+232*i,87,76,109,blue37)+box37(118+232*i,90,96,10,navy37)+box37(118+232*i,116,71,8,'#8192a5'))+box37(118,161,96,35,mint37),
 press(338,131,124,84,'Căn nút¦Align button',move37(box37(12,m?30:2,96,35,m?mint37:red37),'drop')),
 ['So ảnh hai trang cùng kích thước. Nút bên phải đang quá cao.¦Compare equal-size captures. The right button sits too high.','Nút đã khớp vị trí. Tiếp tục so ở màn hình nhỏ.¦Button aligned. Repeat the comparison at a narrower width.']]);
paint36('content-ops',/Feedback-to-Source/,'Từ một câu mơ hồ đến quy tắc viết rõ hơn¦Turn a vague line into a reusable writing rule','Chạm câu được gạch chân để sửa và ghi lại bài học.¦Tap the underlined sentence to edit and record the lesson.',({m,b,L,next})=>[
 '<div class="copy55">'+b('edit',L(m?'Gộp ba hóa đơn thành một tệp.¦Combine three invoices into one file.':'Nâng tầm hiệu quả công việc.¦Elevate your productivity.'))+(m?'<aside>✎ '+L('Quy tắc mới · Nêu hành động và kết quả.¦New rule · Name the action and outcome.')+'</aside>':'')+'</div>',
 m?'Gửi nhận xét về nơi tạo bản nháp để lần sau tránh lỗi này.¦Send feedback back to the drafting step to prevent a repeat.':'Lời hứa chưa chỉ ra người đọc làm được gì.¦The promise does not say what readers can do.',next(2)]);
art37('finance-ops',/P&L Summary/,'Từ doanh thu đến số tiền còn lại¦From revenue to net income','Chạm cột doanh thu để trừ từng khoản.¦Tap the revenue bar to subtract costs.',({m,L,press})=>[
 txt37(240,37,L('Ví dụ · triệu đồng¦Example · million VND'),page37)+txt37(240,186,L(['Doanh thu¦Revenue','Sau giá vốn¦Gross profit','Lợi nhuận ròng¦Net income'][m]),page37,20),
 press(40,67,400,77,'Xem khoản tiếp theo¦Next amount',box37(0,0,400,77,'#334862')+move37(box37(0,0,[400,240,120][m],77,mint37),'sweep')+txt37([200,120,60][m],46,[100,60,30][m],navy37,22)+(m?txt37(323,46,'−40',gold37,21):'')+(m===2?txt37(180,46,'−30',red37,21):'')),
 ['Báo cáo ghi nhận doanh thu 100 triệu.¦The statement shows 100 million in revenue.','Trừ 40 triệu giá vốn còn 60 triệu.¦Subtract 40 million in direct costs to get 60 million.','Trừ tiếp 30 triệu chi phí khác, còn 30 triệu lợi nhuận.¦Subtract another 30 million in expenses for 30 million net income.'],3]);
art37('podcast-ops',/Dedup Engine/,'Từ một tập nói chuyện đến lịch đăng đa dạng¦Turn one episode into a varied publishing calendar','Chạm sóng âm để tách ý rồi lọc nội dung trùng.¦Tap the waveform to extract topics and check overlap.',({m,L,press,many})=>[
 m?many(3,i=>move37(box37(15+153*i,124,143,84,m===2&&i===1?gold37:page37)+txt37(86+153*i,155,L(['Đoạn phim¦Clip','Bài ngắn¦Post','Bản tin¦Newsletter'][i]))+txt37(86+153*i,185,L(m===2?['Thứ hai¦Mon','Trùng ý¦Overlap','Thứ tư¦Wed'][i]:i===2?'Bài học¦Takeaways':'Mở đầu¦Opening'),navy37,14),'drop',i*95)):txt37(240,164,L('Một tập · Ba bản nháp¦One episode · Three drafts'),page37),
 press(24,13,432,92,'Tách và lọc nội dung¦Extract and filter content',many(48,i=>{const h=6+Math.abs(Math.sin(i*.48)*Math.cos(i*.12))*35;return move37(box37(i*9,46-h,5,2*h,i%3?mint37:blue37),'grow',i*10)})),
 ['Chép lời rồi tìm những đoạn đáng chia sẻ.¦Transcribe the episode and find highlights.','Hai bản nháp đều kể phần mở đầu. So với nhau và các bài gần đây.¦Two drafts cover the opening. Check this batch and recent posts.','Giữ lại bản trùng để sửa, xếp lịch cho hai góc khác nhau.¦Hold the duplicate for revision and schedule two distinct angles.'],3]);
art37('autoresearch',/Keep top 3/,'Thử mười tiêu đề, giữ ba để viết tiếp¦Test ten headlines and develop the best three','Chạm bảng điểm để chọn ba tiêu đề rồi thử vòng mới.¦Tap the scores to shortlist three and run another round.',({m,press,L,many})=>{
 const scores=m===2?[81,88,79,93,85,86,91,89,80,92]:[76,82,84,73,90,85,77,92,80,78];
 return [txt37(240,30,L(m===2?'Vòng 2¦Round 2':'Vòng 1¦Round 1'),page37),
 press(16,44,448,180,'Lọc tiêu đề¦Shortlist headlines',many(10,i=>move37(box37(4+44*i,175-scores[i]*1.5,36,scores[i]*1.5,m&&scores[i]>=(m===2?91:85)?mint37:m?'#506783':blue37,4)+txt37(22+44*i,164,scores[i],m&&scores[i]<(m===2?91:85)?page37:navy37,14),'grow',i*42))),
 ['Mỗi cột là điểm trung bình của năm người chấm mô phỏng.¦Each bar averages five simulated reviewers.','Tìm điểm chung của ba tiêu đề cao nhất để viết mười bản mới.¦Find what the best three share and write ten new versions.','Chấm lại cùng tiêu chí. Điểm dự kiến chưa phải kết quả thực tế.¦Score again on the same criteria. These predictions are not live results.'],3]});
paint36('content-eval',/Rank and Schedule/,'Ý tưởng nào đủ điểm để lên lịch?¦Which ideas make the calendar?','Chạm chồng bản nháp để xếp lịch bốn tuần.¦Tap the drafts to plan four weeks.',({m,L,b,next})=>[
 b('sort',(m?[92,88,85,'—']:[85,78,92,88]).map((v,i)=>'<span>'+L(m?'Tuần ¦Week ':'Ý ¦Idea ')+(i+1)+'<strong>'+v+'</strong></span>').join(''),'cal55'),
 m?'Giữ các ý từ 85 điểm, xếp theo điểm và cân đối công sức. Ý 78 cần sửa.¦Schedule ideas scoring at least 85, balancing rank and effort. Revise the 78.':'Các ý lấy từ cuộc họp và phản hồi đã được chấm trên thang 100.¦Ideas from meetings and feedback have been scored out of 100.',next(2)]);
paint36('lead-dossier',/Always deduplicate/,'Lọc liên hệ trùng trước khi lưu¦Catch duplicate contacts before saving','Chạm thẻ liên hệ để kiểm tra và đối chiếu sổ địa chỉ.¦Tap the contact to verify and check the address book.',({m,b,L,next})=>[
 b('id','<strong>MA</strong> Mai An<br>mai@example.org<br>'+L(['Chưa xác minh¦Unverified','✓ Đã xác minh¦✓ Verified','≡ Đã có trong sổ¦≡ Already in contacts'][m]),'id55'),
 ['Chưa đưa địa chỉ chưa xác minh vào danh sách.¦Hold unverified addresses.','Đã kiểm tra địa chỉ mẫu. Tiếp theo là tìm bản trùng.¦Sample address checked. Next look for duplicates.','Không thêm bản thứ hai. Ghi lại kết quả kiểm tra.¦Skip the duplicate and log the outcome.'][m],next(3)]);
paint36('growth-engine',/statistical significance/,'Khi nào nên chọn phiên bản thắng?¦When is there enough evidence to choose?','Chạm hai đường đua để xem thêm lượt thử.¦Tap the tracks to collect more sample observations.',({m,b,L,next})=>[
 b('race',[0,1].map(i=>'<span>'+(i?'B':'A')+'<i style="width:'+((m?[40,70]:[40,60])[i])+'%"></i>'+((m?['200/1000','350/1000']:['2/10','3/10'])[i])+'</span>').join(''),'race55'),
 m?'Kiểm tra độ tin cậy của chênh lệch trước khi ghi kết quả và chọn yếu tố thử tiếp.¦Check statistical significance before logging results and choosing the next variable.':'Mới mười lượt mỗi bên. B đang dẫn nhưng còn quá ít dữ liệu.¦Only ten visits each. B leads, but there is too little evidence.',next(2)]);
art37('conversion-ops',/CTA Visibility/,'Khách có thấy nút đặt lịch ngay không?¦Can visitors spot the booking button?','Chạm nút đặt lịch để thử vị trí dễ thấy hơn.¦Tap the booking button to improve its placement.',({m,L,press})=>[
 box37(49,7,382,222,page37)+txt37(240,48,L('Học đàn cùng Mai¦Piano with Mai'),navy37,23)+line37('M49 154H431','#8794a3',2)+txt37(240,179,L('Phần phải cuộn xuống¦Below the fold'),navy37,13),
 press(154,m?77:184,172,42,'Đặt lịch¦Book a lesson',move37(box37(0,0,172,42,m?navy37:'#dbded9')+txt37(86,26,L('Đặt lịch¦Book a lesson'),m?page37:navy37),'drop')),
 ['Khách cần cuộn xuống mới thấy nút.¦Visitors must scroll to find the button.','Nút đã nổi bật ngay dưới tiêu đề. Cần đo số lượt đặt để biết hiệu quả.¦The button stands out below the headline. Measure bookings to test the effect.']]);
paint36('deck-generator',/Style Selection/,'Đổi phong cách cho cả bộ slide¦Restyle a whole slide deck','Chạm trang bìa để đổi màu và chữ trên cả hai trang.¦Tap the cover to restyle both slides.',({m,L,b,next})=>[
 b('theme','<span>01　'+L('Báo cáo tháng¦Monthly report')+'</span><span>02　'+L('Đơn hàng¦Orders')+'<i>▂ ▅ ▇</i></span>','deck55 theme55'+m),
 ['Phong cách doanh nghiệp dùng xanh đậm, trắng và vàng.¦Corporate uses navy, white and gold.','Phong cách tối giản để nhiều khoảng trắng và dùng xanh làm điểm nhấn.¦Minimal uses white space and blue accents.','Phong cách tạp chí dùng chữ đen và điểm đỏ. Nội dung từng trang vẫn giữ nguyên.¦Editorial uses black type and red accents. Slide content stays the same.'][m],next(3)]);
paint36('sales-pipeline',/Deal Resurrector.*Review Queue/,'Xem lại cơ hội bán hàng đã tạm dừng¦Revisit a stalled deal','Chạm hồ sơ để đưa thư nháp tới người duyệt.¦Tap the folder to send a draft for review.',({m,b,L,next})=>[
 b('folder','<small>'+L(m?'CHỜ DUYỆT¦IN REVIEW':'ĐÃ TẠM DỪNG¦ON HOLD')+'</small><br>'+L(m?'✉　Bản nháp hỏi lại nhu cầu¦✉　Draft follow-up':'Đơn hàng tháng 3¦March order'),'folder55 '+lite(m)),
 m?'Thư nháp nằm trong hàng chờ kiểm tra. Chưa gửi cho khách.¦The draft awaits human review. Nothing has gone to the customer.':'Đánh giá lại hồ sơ cũ để chọn trường hợp nên liên hệ lại.¦Score past opportunities to decide which deserve a follow-up.',next(2)]);
art37('sales-playbook',/Lead with data/,'Cho khách thấy khoảng cách trước khi báo giá¦Show the gap before quoting','Chạm cột thấp để xem phần có thể cải thiện.¦Tap the shorter bar to inspect the opportunity.',({m,L,press})=>[
 box37(268,27,90,143,blue37)+txt37(313,54,'80',navy37)+txt37(313,200,L('Đối thủ¦Competitor'),page37)+txt37(148,200,L('Cửa hàng¦Your store'),page37)+(m?move37(box37(103,27,90,54,gold37)+txt37(148,60,'+30'),'grow'):''),
 press(103,81,90,89,'Khoảng cách¦Performance gap',box37(0,0,90,89,mint37)+txt37(45,53,'50')),
 ['So sánh số đơn trong cùng một tháng.¦Compare monthly orders over the same period.','Chênh 30 đơn. Dùng giá trị mỗi đơn để bàn về chi phí hợp lý, không hứa chắc kết quả.¦A gap of 30 orders. Discuss costs against order value without guaranteeing results.']]);
paint36('video-analysis',/Select the evidence/,'Kiểm tra hình khi lời nói chưa đủ rõ¦Check the footage when speech is ambiguous','Chạm mốc thời gian trong lời thoại để xem người nói chỉ vào đâu.¦Tap the timestamp to see what the speaker points to.',({m,L,b,next})=>[
 '<div class="demo55">'+(m?'<span>'+L('Lưu　　↗ Xuất tệp¦Save　　↗ Export file')+'</span>':'▶')+'</div>'+b('cue','00:12　“Bấm vào đây.”¦00:12　“Click here.”'),
 m?'Khung hình cho thấy người nói chỉ nút xuất tệp.¦The frame shows the speaker pointing to Export.':'Chỉ đọc lời thoại thì chưa biết “đây” là nút nào.¦The transcript alone does not identify the button.',next(2)]);
paint36('outbound-engine',/Warmup gaps/,'Hộp thư nào chưa sẵn sàng?¦Which mailbox needs more time?','Chạm từng hộp thư để xem kết quả kiểm tra.¦Tap each mailbox for its readiness check.',({m,L,b,choose,many})=>[
 '<div class="box55">'+many(2,i=>b(i,'✉　'+(i?'B':'A')+'<br>'+[86,75][i]+'/100<br>'+[9,21][i]+L(' ngày¦ days'),lite(i===m)))+'</div>',
 m?'B đủ 14 ngày nhưng điểm dưới 80. Chưa đủ cả hai điều kiện của hướng dẫn.¦B clears 14 days but scores below 80. Both checks are required by this guide.':'A đã trên 80 điểm nhưng mới hoạt động 9 ngày. Chưa đủ 14 ngày theo hướng dẫn.¦A exceeds 80 points but has only 9 of the guide’s required 14 days.',choose]);
paint36('x-longform-post',/Hook.*Contrarian claim/,'Mở bài bằng điều đáng kể nhất¦Lead with the most interesting point','Chạm dòng đầu để đưa kết quả lên trước.¦Tap the opening to lead with the outcome.',({m,b,L,next})=>[
 '<article class="post55">'+b('hook',L(m?'Bỏ một bước, khách chờ ít hơn 5 phút.¦One less step cut the wait by 5 minutes.':'Hôm nay tôi muốn kể về quy trình.¦Today I want to talk about our process.'))+'<p>'+L('Ở quầy, chúng tôi từng hỏi địa chỉ hai lần.¦At the counter, we used to ask for the address twice.')+'</p><code>12 → 7 '+L('phút¦min')+'</code></article>',
 m?'Câu đầu nêu kết quả, phần sau kể chuyện gì đã thay đổi.¦The opening shows the result. The rest explains what changed.':'Chi tiết đáng nhớ nhất đang nằm cuối bài.¦The strongest detail is buried at the end.',next(2)]);
paint36('page-gap-rebuild',/coverage matrix/i,'Tìm câu hỏi các bài khác còn bỏ trống¦Find questions competing pages leave open','Chạm hàng còn trống để bổ sung thông tin có nguồn.¦Tap the empty row to fill a gap with evidence.',({m,L,b,next})=>[
 '<div class="gap55"><small>'+L('Ba bài tham khảo　/　Bản của bạn¦Three references　/　Your draft')+'</small><p>'+L('Giá vé¦Fare')+'　　 ✓　✓　✓　│　✓</p>'+b('gap',L('Giờ cuối¦Last trip')+'　 —　—　—　│　'+(m?'✓':'—'),lite(m))+'</div>',
 m?'Thêm giờ chuyến cuối từ lịch của nhà xe rồi chấm cả hai bản cùng tiêu chí.¦Use the operator’s timetable for the last trip, then score both drafts on identical criteria.':'Ba bài đều có giá vé nhưng chưa nêu chuyến cuối.¦All three pages list fares and omit the last departure.',next(2)]);
paint36('software-factory',/test must fail before/,'Chứng minh lỗi đã được sửa trước khi duyệt¦Prove the fix before approval','Chạm dấu kiểm tra để theo dõi cùng một phép thử.¦Tap the test result to follow one check.',({m,b,L,next})=>[
 '<div class="proof55">'+L('Giỏ trống phải có tổng bằng 0¦Empty cart total must equal zero')+b('proof',L(['×　Trước sửa　—¦×　Before　—','✓　Sau sửa　0¦✓　After　0','◎　Đợi hai lượt duyệt¦◎　Two reviews pending'][m]),lite(m===1))+'</div>',
 ['Lỗi xuất hiện trong phép thử đầu tiên.¦The initial test reproduces the bug.','Cùng phép thử giờ trả đúng số 0. Đính kèm kết quả để duyệt.¦The same test now returns zero. Attach both results for review.','Người sửa dừng ở đề xuất thay đổi. Cần kiểm tra bằng chứng và duyệt trước khi áp dụng.¦The builder stops at a proposed change. Evidence and reviews come before release.'][m],next(3)]);
paint36('hook-steal-engine',/Card the STEALs/,'Tách công thức của một câu mở đầu nổi bật¦Unpack a standout opening line','Chạm câu mở đầu để xem phần có thể thay thế.¦Tap the opening to reveal reusable parts.',({m,L,b,next})=>[
 '<div class="hook56"><small>'+L('Ví dụ · 300 lượt thích / trung vị 100¦Example · 300 likes / median 100')+'</small>'+b('pattern',L(m?'Tôi bỏ [việc] và tiết kiệm [thời gian]¦I cut [task] and saved [time]':'Tôi bỏ họp sáng và tiết kiệm 2 giờ¦I cut morning meetings and saved 2 hours') )+'</div>',
 m?'Giữ cách đặt vấn đề. Điền kết quả có thật của bạn vào chỗ trống.¦Keep the structure and insert your own verified result.':'Lượt thích cao gấp ba mức giữa của các bài gần đây từ cùng tác giả.¦Likes are three times the median for this creator’s recent posts.',next(2)]);
paint36('monday-reel-ideas',/Build 3 ideas/,'Ba cách kể chuyện cho tuần mới¦Three ways to tell this week’s story','Lật tờ lịch để xem cách quay và kết quả muốn cho thấy.¦Turn the calendar leaf to see a format and outcome.',({m,L,b,next})=>[
 b('leaf','<small>'+L('THỨ HAI¦MONDAY')+'　0'+(m+1)+'/03</small><strong>'+L(['Quay màn hình¦Screen recording','Chia đôi màn hình¦Split screen','Hỏi đáp nhanh¦Quick questions'][m])+'</strong>'+L(['Tạo báo cáo từ bảng tính¦Build a report from a sheet','So thời gian trước và sau¦Compare time before and after','Khi nào nên tự động hóa?¦When is automation useful?'][m]),'leaf56'),
 m?'Giữ chủ đề, đổi cách minh họa lợi ích cho người xem.¦Keep the topic and vary how viewers see the benefit.':'Bắt đầu từ cách quay từng hiệu quả trên chính kênh của bạn.¦Start with a format that worked on your own channel.',next(3)]);
paint36('yt-packaging-page',/Check the hook muted/,'Tắt tiếng, hai giây đầu còn dễ hiểu không?¦Does the opening make sense on mute?','Chạm khung hình để thử mở đầu bằng kết quả.¦Tap the frame to open with a result.',({m,b,L,next})=>[
 b('mute','<small>00:02　× '+L('Tắt tiếng¦Muted')+'</small><strong>'+L(m?'3 tệp → 1 báo cáo¦3 files → 1 report':'Chào mọi người!¦Hello everyone!')+'</strong>','mute56'),
 m?'Người xem biết ngay video sẽ giúp họ làm gì.¦Viewers see what they will learn immediately.':'Lời chào chưa cho thấy nội dung chính.¦The greeting hides the point.',next(2)]);
art37('short-form-pipeline',/side_by_side.*Stacks/,'Xếp màn hình và người nói vừa khung dọc¦Stack screen and presenter for portrait video','Chạm cảnh quay để đổi tỉ lệ mà vẫn thấy cả hai phần.¦Tap the recording to reframe both parts.',({m,L,press,many})=>[
 txt37(240,19,m?'9 : 16':'16 : 9',page37,13),
 press(37,25,406,210,'Đổi tỉ lệ¦Reframe',move37(box37(m?140:40,m?3:25,m?126:163,m?101:180,blue37)+many(3,i=>box37((m?155:56)+i*33,(m?78:156)-i*23,22,20+i*23,navy37)),'drop')+move37(box37(m?140:203,m?104:25,m?126:163,m?103:180,gold37)+dot37(m?203:285,m?135:94,24,navy37)+box37(m?164:246,m?159:124,78,42,navy37,20),'slide')),
 ['Cắt giữa ảnh ngang sẽ mất cả người nói lẫn biểu đồ.¦A center crop would cut through both presenter and chart.','Biểu đồ ở trên, người nói ở dưới. Cả hai cùng nằm trong video dọc.¦Chart above, presenter below. Both fit the vertical edit.']]);
paint36('sidebar-prioritizer',/strictly more than seven/,'Đánh dấu việc đã im hơn một tuần¦Flag tasks idle for over a week','Chạm tên việc để sang ngày thứ tám.¦Tap the task to advance to day eight.',({m,L,b,next})=>[
 '<div class="side56">'+L('Công việc¦Tasks')+b('age',(m?'P2B7':'P2')+L(' · Gia hạn hợp đồng¦ · Renewals'),lite(m))+'<small>'+L(m?'8 ngày chưa xử lý¦8 days inactive':'7 ngày chưa xử lý¦7 days inactive')+'</small></div>',
 m?'Thêm B7 vì đã quá bảy ngày. Độ ưu tiên vẫn là P2.¦Add B7 after more than seven days. Priority stays P2.':'Đúng bảy ngày chưa đủ điều kiện đánh dấu.¦Exactly seven days does not qualify.',next(2)]);
art37('video-clip-pipeline',/Scores hook strength/,'Chọn đoạn có thể hiểu khi xem riêng¦Find clips that stand on their own','Chạm cuộn phim để lọc đoạn mở đầu yếu.¦Tap the reel to filter weak openings.',({m,L,press,many})=>[
 txt37(240,45,L('Điểm mở đầu trên 10¦Opening score out of 10'),page37),
 press(10,63,460,106,'Lọc đoạn phim¦Filter clips',many(4,i=>move37(box37(7+113*i,9,106,88,m&&i===1?'#46546b':i===1?gold37:mint37)+txt37(60+113*i,61,m&&i===1?'×':[8,4,7,9][i],navy37,22),'drop',75*i))),
 ['Từ lời thoại có mốc thời gian, tìm các đoạn kể trọn một ý.¦Use timed speech to locate self-contained stories.','Ba đoạn đạt ít nhất 6 điểm. Kiểm tra chỗ cắt không ngắt lời trước khi xuất ngang.¦Three openings score at least 6. Check speech boundaries before landscape export.']]);
art37('growth-signal-charts',/Slope chart/i,'So sánh mức tăng giữa hai nhóm¦Compare change across two groups','Chạm biểu đồ để nối số đầu kỳ và cuối kỳ.¦Tap the chart to connect the start and end figures.',({m,press,L,many})=>[
 txt37(98,217,L('Tháng 1¦January'),page37)+txt37(378,217,L('Tháng 2¦February'),page37),
 press(35,10,410,183,'Nối hai tháng¦Connect months',many(2,i=>{const c=i?gold37:mint37,y=i?60:144,z=i?92:31;return (m?move37(line37('M63 '+y+'L343 '+z,c,4),'sweep'):'')+dot37(63,y,7,c)+dot37(343,z,7,c)+txt37(29,y+5,i?'50':'20',c)+txt37(375,z+5,i?'40':'60',c)})),
 ['Số đơn của hai nhóm trong cùng hai tháng.¦Orders from two groups over the same months.','Xanh tăng từ 20 lên 60, cam giảm từ 50 xuống 40. Hai nhóm đổi vị trí.¦Green rises from 20 to 60, orange falls from 50 to 40. The groups switch places.']]);
paint36('net-new-video-editor',/Completion states/,'Bản dựng đã sẵn sàng để giao chưa?¦Is the edit ready to deliver?','Chạm màn hình kiểm tra để bổ sung cảnh thiếu rồi duyệt bản dựng.¦Tap the monitor to supply a missing take and check the edit.',({m,b,L,next})=>[
 b('review',L(['◌　Thiếu cảnh cuối¦◌　Missing last take','▶　Đã dựng · Chờ kiểm tra¦▶　Rendered · Awaiting review','✓　Đã kiểm tra hình và tiếng¦✓　Picture and sound checked'][m]),'monitor56 '+lite(m===2)),
 ['Dừng khi thiếu cảnh được yêu cầu.¦Stop when required footage is missing.','Đã có cảnh và dựng xong. Cần xem lại bản xuất.¦Footage supplied and rendered. Review the export.','Chỉ hoàn tất sau khi kiểm tra đạt và lưu bằng chứng duyệt.¦Complete only after checks pass and review evidence is saved.'][m],next(3)]);
paint36('recruiting-boomerang',/time window they named/,'Khi nào nên xem lại cuộc trò chuyện cũ?¦When is it time to revisit a conversation?','Chạm lời hẹn để kiểm tra mốc thời gian.¦Tap the note to check the agreed timing.',({m,L,b,next})=>[
 b('note',L('“Sau khi ra mắt sản phẩm nhé.”¦“After the product launch.”')+'<br><strong>'+L(m?'✓ Đã ra mắt¦✓ Launched':'◷ Chưa ra mắt¦◷ Not launched')+'</strong>','note56'),
 m?'Đánh dấu để người phụ trách xem lại. Không tự gửi tin.¦Flag for human review. No message is sent.':'Tôn trọng mốc thời gian người đó đã nêu.¦Respect the timing the person specified.',next(2)]);
paint36('revenue-intelligence',/Gong Transcripts/,'Từ thắc mắc khi gọi đến nội dung cần gửi¦Turn a sales question into a follow-up','Chạm lời khách để lấy ra điều họ còn băn khoăn.¦Tap the customer’s words to extract their concern.',({m,b,L,next})=>[
 b('call',L('“Phí hỗ trợ đã tính trong giá chưa?”¦“Is support included in the price?”'),'call56')+(m?'<div class="draft52">'+L('✎　Soạn bảng so sánh phí hỗ trợ theo gói.¦✎　Draft a support-fee comparison by plan.')+'</div>':''),
 m?'Từ câu hỏi về chi phí, đề xuất nội dung giải đáp và việc cần làm sau cuộc gọi.¦Use the pricing concern to suggest content and a follow-up.':'Bắt đầu từ lời khách trong bản chép cuộc gọi.¦Start with the customer’s words in a call transcript.',next(2)]);
paint36('shortform-idea-grill',/Interview one question/,'Hỏi từng câu trước khi chốt ý tưởng video¦Ask one question at a time before pitching a clip','Chạm câu trả lời để mở câu hỏi tiếp theo.¦Tap an answer to reveal the next question.',({m,b,L,next})=>[
 '<div class="prompt56">'+L(['Bạn muốn đạt điều gì?¦What should change?','Ai gặp vấn đề này?¦Who faces this?','Có gì để cho họ xem?¦What can you show?'][m])+b('reply',L(['Bớt thời gian nhập liệu¦Reduce typing time','Chủ cửa hàng lúc đóng ca¦Shop owners at closing','Bản quay so sánh hai lần nhập¦A recording of both methods'][m]))+'</div>',
 m===2?'Dựa vào bản quay để viết lời mở đầu có thể chứng minh.¦Use the recording to write a claim you can demonstrate.':'Thu hẹp ý tưởng bằng câu trả lời cụ thể.¦Narrow the idea with a specific answer.',next(3)]);
paint36('shortform-production',/three opening treatments/,'Thử ba mở đầu cho cùng một video¦Try three openings on one clip','Chạm phần đầu để thay lời dẫn, giữ nguyên thân bài.¦Tap the opening to change the lead while keeping the rest.',({m,L,b,next})=>[
 '<div class="cut56">'+b('intro',L(['Bạn mất bao lâu?¦How long does it take?','Tôi chỉ mất 2 phút.¦It took me 2 minutes.','Đừng nhập hai lần.¦Stop typing twice.'][m]))+'<span>▶　'+L('Cùng cảnh hướng dẫn¦Same tutorial footage')+'</span></div>',
 'Chọn một cách vào đề trước khi dựng toàn bộ video.¦Pick one opening before rendering the full edit.',next(3)]);
paint36('social-post-carousel',/Create the slide plan/,'Chia bài đăng thành từng trang, giữ nguyên lời¦Split a post into slides without rewriting','Chạm trang để lật theo thứ tự câu gốc.¦Tap to page through the original sentences.',({m,L,b,next})=>[
 b('turn',L(['Một tuần thử đi bộ.¦One week of walking.','Ngày đầu tôi đi 2 km.¦I walked 2 km on day one.','Ngày cuối tôi đi 4 km.¦I walked 4 km on the last day.'][m])+'<small>'+(m+1)+' / 3　→</small>','flip56'),
 'Ngắt ở cuối câu. Giữ thứ tự, con số và dấu câu của bài gốc.¦Break at sentence boundaries. Preserve order, numbers and punctuation.',next(3)]);
paint36('video-content-engine',/least destructive editorial mode/,'Cắt vừa đủ để câu chuyện liền mạch¦Keep the story intact with a lighter edit','Chạm đoạn thừa để nghe ý chính qua lời chép.¦Tap excess footage to tighten the transcript.',({m,L,b,next})=>[
 '<div class="edit57">'+L('Mở tệp.¦Open the file.')+b('trim',L(['… 3 giây im lặng …¦… 3 seconds of silence …','Mở tệp lần nữa.¦Open the file again.','✓'][m]),lite(m===2))+L('Chọn In.¦Choose Print.')+'</div>',
 ['Bắt đầu bằng khoảng lặng.¦Start with dead air.','Kiểm tra câu lặp có cần thiết không.¦Check whether the repeated line is necessary.','Bỏ phần lặp, giữ thứ tự và lời hướng dẫn gốc.¦Remove repetition while preserving the original instructions and order.'][m],next(3)]);
paint36('commenter-talent-scan',/Dedupe by/,'Đọc nhiều trang bình luận mà không đếm trùng¦Read comment pages without counting twice','Chạm bình luận xuất hiện ở cả hai trang.¦Tap the comment repeated across pages.',({m,b,L,next})=>[
 '<div class="comments57">#41　'+L('Mình có bản mẫu.¦I have a sample.')+b('same','#42　'+L('Mình từng làm dự án này.¦I worked on this project.'),lite(m))+(m?'':'<del> #42　↻</del>')+'<div>#43　'+L('Có bản xem thử không?¦Is there a preview?')+'</div></div>',
 m?'Còn ba bình luận khác nhau để tìm đúng tác giả và xem xét thêm.¦Three distinct comments remain for author matching and review.':'Mã 42 lặp ở cuối trang trước và đầu trang sau.¦ID 42 appears at the boundary between two pages.',next(2)]);
paint36('proactive-helpfulness',/waiting-on-others/,'Giúp đúng việc khi đã có lịch hẹn¦Help someone who already has a meeting','Chạm lịch hẹn để chuẩn bị tài liệu phù hợp.¦Tap the appointment to prepare useful material.',({m,L,b,next})=>[
 b('meet','<strong>09:30</strong>　'+L('Mai · Xem thử sản phẩm¦Mai · Product demo')+(m?'<p>✓ '+L('Chuẩn bị bảng so sánh¦Prepare comparison sheet')+'</p>':''),'meet57'),
 m?'Đã có lịch. Chuẩn bị câu trả lời cho buổi gặp, tránh nhắc đặt lịch lần nữa.¦A meeting is booked. Prepare answers instead of asking for another booking.':'Mai muốn biết hai gói khác nhau ở đâu.¦Mai wants to know how the plans differ.',next(2)]);
paint36('manychat-ig-lead-magnet',/explicit consent/i,'Bình luận xin tài liệu có phải đăng ký nhận thư?¦Does asking for a guide mean signing up?','Chạm từ khóa để xem bước xin đồng ý.¦Tap the keyword to reveal the consent step.',({m,L,b,next})=>[
 '<div class="chat57">'+b('keyword',L(['💬　MẪU¦💬　GUIDE','□　Đồng ý nhận bản tin để lấy mẫu¦□　Subscribe to receive the guide','✓　Mở tài liệu mẫu¦✓　Open guide'][m]),lite(m===2))+'</div>',
 ['Từ khóa chỉ mở cuộc trò chuyện.¦The keyword only starts the conversation.','Nêu rõ điều kiện và chờ người dùng tự chọn.¦Explain the condition and wait for explicit consent.','Đây là minh họa. Không đăng ký hay gửi thư thật.¦Demo only. No real subscription or message.'][m],next(3)]);
art37('trial-reel-distribution',/graduation bar/,'Video thử tiếp cận được bao nhiêu người mới?¦How far did the trial reel reach?','Chạm cột thử nghiệm để so với ngưỡng đặt trước.¦Tap the trial bar to compare with the preset threshold.',({m,L,press})=>[
 box37(100,26,91,151,blue37)+txt37(145,59,'1 500')+txt37(145,210,L('Bản gốc¦Original'),page37)+txt37(328,210,L('Bản thử¦Trial'),page37)+line37('M199 77H437',gold37)+txt37(407,68,'1 000',gold37,13),
 press(282,37,92,140,'Xem lượt tiếp cận¦View reach',move37(box37(0,m?20:101,92,m?120:39,m?mint37:gold37)+txt37(46,m?79:126,m?'1 200':'?'),'grow')),
 ['Chọn video gốc có lượt tiếp cận cao và chưa thử trước đó.¦Select a strong original that has not been tried before.','Bản thử đạt 1.200, vượt ngưỡng ví dụ 1.000 dù thấp hơn bản gốc.¦Trial reach of 1,200 clears the sample 1,000 threshold despite trailing the original.']]);
paint36('video-caption-generator',/A\/B Variant Handling/,'Cùng lời thoại, hai tiêu đề vẫn được giữ¦Keep both titles on identical audio','Chạm tiêu đề để đổi phiên bản và so lời thoại.¦Tap the title to compare variants over the same audio.',({m,L,b,next})=>[
 '<div class="ab57">'+b('variant',L(m?'B　Chỉ mất 5 phút¦B　Just 5 minutes':'A　Cách pha trà lạnh¦A　Make iced tea'))+'<div>▂▃▇▅▂▆▃▆▇▂</div><small>'+L('“Cho đá vào cốc.”¦“Add ice to the glass.”')+'</small></div>',
 'Hai tệp có lời giống nhau nhưng tiêu đề trên hình khác nhau. Xử lý và gắn nhãn cả hai.¦Identical transcripts can have different on-screen titles. Process and label both.',next(2)]);
art37('yt-competitive-analysis',/Outlier threshold/,'Kênh nhỏ có thể có video nổi bật hơn¦A smaller channel can have a bigger breakout','Chạm số lượt xem để so với mức thường ngày của từng kênh.¦Tap the views to compare each channel to its own average.',({m,press,L,many})=>[
 txt37(240,34,L(m?'So với trung bình mỗi kênh¦Relative to each channel’s average':'Lượt xem video¦Video views'),page37),
 press(13,50,454,164,'Đổi cách so sánh¦Switch measure',many(2,i=>txt37(24,48+i*73,i?'B':'A',page37)+move37(box37(52,15+i*73,(m?[125,300]:[300,90])[i],52,i?mint37:blue37)+txt37(94,47+i*73,(m?['1,25×','3×']:['10 000','3 000'])[i]),'sweep'))),
 ['A thường có 8.000 lượt xem, B thường có 1.000.¦A usually gets 8,000 views and B gets 1,000.','B đạt gấp ba bình thường, vượt mốc gấp đôi. Xem lại cách đặt tiêu đề của B.¦B triples its average, clearing the double-average threshold. Study its title.']]);
paint36('event-research-follow-up',/Select the event workflow/,'Trước và sau sự kiện cần xem gì?¦What changes after the event?','Lật vé để đổi từ tìm sự kiện sang xem lại ghi chú.¦Flip the ticket from discovery to follow-up.',({m,L,b,next})=>[
 b('stub','<small>18　/　06　⋮　A12</small><strong>'+L(m?'Sau buổi gặp¦After the meetup':'Trước buổi gặp¦Before the meetup')+'</strong>'+L(m?'Ghi chú · Đã hẹn gửi tài liệu¦Notes · Promised a guide':'Chương trình · Hội thảo thiết kế¦Agenda · Design workshop'),'stub57'),
 m?'Từ ghi chú được phép dùng, soạn lời nhắn để duyệt.¦Use approved notes to draft a message for review.':'Đọc chương trình trước để chọn buổi phù hợp.¦Screen the agenda to find a relevant session.',next(2)]);
paint36('shortform-format-library',/Idea source/,'Chọn cách quay từ tư liệu đang có¦Choose a format based on available evidence','Chạm khung tham khảo để đổi tư liệu.¦Tap the reference to change source material.',({m,L,b,next})=>[
 b('ref',L(m?'▤　Bản ghi màn hình · 01:14¦▤　Screen recording · 01:14':'◧　Ảnh trước và sau¦◧　Before and after photos'),'format57'),
 m?'Quay hướng dẫn từng thao tác, bắt đầu đúng mốc có minh chứng.¦Build a walkthrough from the timestamp that shows the action.':'Đặt hai ảnh cạnh nhau để so sánh và giữ đường dẫn về bản gốc.¦Compare the photos side by side and retain the original reference.',next(2)]);
paint36('relationship-intelligence',/no match is not no prior contact/i,'Chưa thấy thư có nghĩa là chưa từng gặp?¦Does an empty inbox mean no prior contact?','Chạm hộp thư để bổ sung lịch họp vào phạm vi tìm kiếm.¦Tap the inbox to include meeting history.',({m,b,L,next})=>[
 '<div class="scope57">'+b('mail','✉　0　'+L('thư¦emails'))+(m?'<p>▦　'+L('1 cuộc họp · 12/04¦1 meeting · 12 Apr')+'</p>':'')+'</div>',
 m?'Lịch có ghi nhận một lần gặp. Ghi rõ nguồn và ngày.¦The calendar documents one meeting. Keep the source and date.':'Không tìm thấy thư trong phạm vi đã xem. Chưa thể kết luận về các kênh khác.¦No email found in scope. Other channels are still unknown.',next(2)]);
art37('show-and-tell-video-slate',/first 30 seconds/,'Cho thấy thành quả trong 30 giây đầu¦Show the result in the first 30 seconds','Chạm cảnh sản phẩm để đưa nó lên đầu phim.¦Tap the demo to move it to the opening.',({m,L,press})=>[
 line37('M33 78H447',page37)+txt37(39,56,'0 s',page37)+txt37(239,56,'30 s',gold37)+line37('M239 70V201',gold37)+txt37(m?342:131,145,L('Lời dẫn¦Intro'),page37),
 press(m?38:255,94,180,95,'Đưa cảnh lên đầu¦Reorder demo',move37(box37(0,0,180,95,mint37)+txt37(90,54,L('Sản phẩm¦Demo')),'slide')),
 ['Người xem chỉ nghe lời hứa ở phần đầu.¦The opening only promises a result.','Cảnh thật chứng minh lời hứa trước giây 30.¦The demo proves the promise before second 30.']]);
paint36('leveling-up-content-engine',/retains its parent show/,'Đoạn cắt thuộc chương trình nào?¦Which show does the clip belong to?','Chạm đoạn phỏng vấn để xem nguồn gốc.¦Tap the interview excerpt to reveal its parent show.',({m,b,L,next})=>[
 b('origin','<strong>▶　00:42</strong><br>'+L(m?'Chuyện nghề · Tập 08¦Career stories · Episode 08':'Đoạn cắt · Một người nói¦Excerpt · One speaker'),'origin57'),
 m?'Giữ thương hiệu chương trình gốc dù đoạn cắt chỉ có một người.¦Keep the parent show’s branding even with only one speaker.':'Đối chiếu bản dài trước khi gắn tên kênh.¦Check the long-form source before labeling the channel.',next(2)]);
art37('agentic-video-understanding',/Normalize moments/,'Tìm đúng lúc biểu đồ xuất hiện trong video¦Locate the chart in a video','Chạm mốc sáng để xem bằng chứng trong khung hình.¦Tap the marker to inspect visual evidence.',({m,press,L,many})=>[
 box37(119,5,242,134,page37)+(m?many(4,i=>move37(box37(151+i*48,102-i*18,30,23+i*18,'#4279ab'),'grow',i*60)):txt37(240,78,L('Biểu đồ ở đâu?¦Where is the chart?')))+line37('M34 183H445',blue37,5),
 press(268,148,96,89,'Xem giây 42¦View second 42',dot37(48,35,16,gold37)+txt37(48,78,'00:42',page37)),
 ['Tìm thời điểm có thể kiểm chứng bằng hình ảnh.¦Look for a moment that can be verified visually.','Mốc 00:42 có biểu đồ. Trả lại thời gian và bằng chứng, giữ nguyên video.¦At 00:42 the chart is visible. Return evidence and timing while leaving the video intact.']]);
art37('packaging-youtube-thumbnails',/platform chrome/,'Tách ảnh bìa khỏi nút phát và thời lượng¦Separate thumbnail art from player controls','Chạm ảnh để lọc phần giao diện của trình phát.¦Tap the picture to remove player overlays.',({m,L,press})=>[
 '',press(42,8,396,224,'Xem riêng ảnh bìa¦Isolate artwork',box37(0,0,396,224,'#315370')+dot37(294,77,45,gold37)+'<path d="M0 192L117 55L245 224H0Z" fill="#60b1a2"/>'+txt37(274,172,L('Đỉnh núi¦Summit'),page37,28)+(m?'':move37(dot37(198,112,36,navy37)+'<path d="M189 94L215 112L189 130Z" fill="white"/>'+box37(320,187,67,27,navy37)+txt37(354,206,'12:34',page37,14)+line37('M1 219H218',red37,6),'pop'))),
 ['Ảnh tham khảo đang lẫn thanh phát và đồng hồ.¦The reference includes a progress bar and duration badge.','Chỉ dùng bố cục, màu và chữ của hình gốc để thiết kế ảnh bìa.¦Use only the artwork’s composition, colors and type as design cues.']]);
paint36('closed-loop-analytics-upgrade',/Promotion rules/,'Nhanh hơn có đáng đổi lấy nhiều lỗi hơn?¦Is faster worth more mistakes?','Chạm đồng hồ để xem thêm số lần cần sửa.¦Tap the timer to reveal the correction count.',({m,b,L,next})=>[
 b('time','◷　10 → 6 '+L('phút¦min'),'timer58')+(m?'<div class="warn58">'+L('Số lần sửa　2 → 9¦Corrections　2 → 9')+'</div>':''),
 m?'Chưa áp dụng thay đổi vì số lỗi tăng rõ rệt.¦Hold the change because corrections rose sharply.':'Thử nghiệm nhanh hơn bốn phút. Kiểm tra thêm chất lượng.¦The trial saves four minutes. Check quality as well.',next(2)]);
paint36('ai-visibility-and-ad-gap-snapshot',/Ad gap:/,'AI nhắc tới ai và ai đang quảng cáo?¦Who gets mentioned and who runs ads?','Chạm bảng so sánh để đổi thước đo.¦Tap the comparison to switch metrics.',({m,b,L,next})=>[
 b('metric','<strong>'+L(m?'Quảng cáo đang chạy¦Active ads':'Lượt AI nhắc tên¦AI mentions')+'</strong>'+['A','B','C','D'].map((v,i)=>'<div>'+v+'　'+('● '.repeat((m?[4,1,2,3]:[1,4,3,2])[i]))+'</div>').join(''),'matrix58'),
 m?'Trong ví dụ, A chạy nhiều quảng cáo nhất nhưng ít được AI nhắc. Hai số đo không chứng minh quan hệ nhân quả.¦A runs the most ads but gets the fewest mentions. This example does not establish causation.':'Mỗi chấm là một lượt nhắc trong bộ câu trả lời minh họa. So A với ba đối thủ.¦Each dot is one sample mention. Compare A with three rivals.',next(2)]);
art37('reimagine-work',/What is it waiting on/,'Tìm lúc công việc nằm chờ¦Find where work sits idle','Chạm quãng chờ để thử cách sắp xếp mới.¦Tap the idle interval to try a different schedule.',({m,L,press})=>[
 box37(19,81,78,73,blue37)+txt37(58,124,L('Soạn¦Draft'))+move37(box37(m?177:369,81,92,73,mint37)+txt37(m?223:415,124,L('Duyệt¦Review')),'slide')+txt37(240,204,L(m?'Đề xuất · 3 giờ¦Proposal · 3 hours':'Hiện tại · 6 giờ¦Current · 6 hours'),page37),
 press(98,81,m?78:270,73,'Đổi thời gian chờ¦Change idle time',box37(0,0,m?78:270,73,gold37)+txt37(m?39:135,43,L(m?'1 giờ¦1 hour':'Chờ 4 giờ¦4 hours waiting'))),
 ['Soạn và duyệt mỗi việc một giờ, bốn giờ còn lại chờ đến lượt.¦Drafting and review each take an hour. Four hours go to waiting.','Đề xuất duyệt sớm hơn để giảm ba giờ chờ. Lịch thật chưa thay đổi.¦Suggest earlier review to save three idle hours. No real schedule changes.']]);
paint36('personal-strategic-signal-intelligence',/claims with counter-evidence/,'Thử tìm bằng chứng ngược với nhận định¦Look for counterevidence to a claim','Lật ghi chú để đối chiếu hai nguồn.¦Flip the note to compare two sources.',({m,b,L,next})=>[
 b('counter',L(m?'Lịch họp · Hai buổi sáng đã kín¦Calendar · Two mornings fully booked':'Nhật ký · Tôi thường rảnh buổi sáng¦Journal · My mornings are usually free'),'paper58'),
 m?'Thu hẹp nhận định. Kiểm tra từng ngày trước khi dành cả tuần cho việc mới.¦Narrow the claim. Check individual days before committing the week.':'Một ghi chú gợi ý thời gian rảnh. Cần kiểm tra nguồn khác.¦One note suggests free time. Check another source.',next(2)]);
art37('loops-creator',/measurable exit condition/,'Lặp lại đến khi nào thì dừng?¦When should a repeated check stop?','Chạm vòng kiểm tra để xử lý từng lỗi còn lại.¦Tap the loop to resolve each remaining issue.',({m,L,press})=>[
 txt37(240,226,L(m===2?'Đã dừng¦Stopped':'Lỗi còn lại¦Issues left'),page37),
 press(147,5,186,186,'Kiểm tra lại¦Check again',dot37(93,93,81,'#2a445e')+move37(line37('M148 61A65 65 0 1 0 156 106M134 58L148 61L152 44',m===2?mint37:gold37,6),m===2?'stamp':'dash')+txt37(93,104,m===2?'✓':2-m,page37,32)),
 ['Mục tiêu là hết lỗi, tối đa hai lần sửa.¦Aim for zero issues with at most two fixes.','Ghi lại lỗi đã sửa rồi kiểm tra lại phần còn thiếu.¦Record what was fixed and reevaluate the remainder.','Đã đạt mục tiêu. Chạm để bắt đầu một ví dụ mới.¦Goal reached. Tap to start a new example.'],3]);
paint36('ai-native-content-os',/Classify each opportunity/,'Viết bài mới hay cập nhật bài đã có?¦Publish a new article or refresh an old one?','Chạm đề xuất để tìm bài cùng chủ đề.¦Tap the proposal to search the inventory.',({m,L,b,next})=>[
 '<div class="library58">'+b('index',L('＋　Hướng dẫn đổi vé¦＋　Ticket exchange guide'))+(m?'<p>↳ '+L('Đã có · Cách đổi vé năm trước¦Found · Last year’s exchange guide')+'</p>':'')+'</div>',
 m?'Cập nhật bài hiện có khi đã xác minh quy định mới và người phụ trách.¦Refresh the existing article after verifying updated rules and ownership.':'Kiểm tra nội dung đang có trước khi quyết định tạo thêm.¦Check the inventory before creating another page.',next(2)]);
paint36('content-internal-linking',/Any later copy edit/,'Sửa bài xong, liên kết còn đúng không?¦Do links still fit after an edit?','Chạm cụm từ được gạch chân để thử sửa và kiểm tra lại.¦Tap the underlined words to edit and recheck.',({m,b,L,next})=>[
 '<div class="links58">'+L('Xem ¦See ')+b('anchor',L(m===1?'lịch xe¦timetable':'giá vé¦fares'))+'<p>↳ '+L('Trang bảng giá¦Fare page')+'</p></div>',
 ['Cụm “giá vé” dẫn đúng đến bảng giá.¦“Fares” points to the fare page.','Sau khi sửa, “lịch xe” vẫn dẫn đến bảng giá. Phải kiểm tra lại.¦After editing, “timetable” still links to fares. Recheck required.','Đã khớp lại nội dung và xác minh trang đích trên bản cuối.¦Link wording and destination match on the final copy.'][m],next(3)]);
paint36('clickflow-seo-aeo-pipeline',/Create local briefs/,'Từ phân tích tìm kiếm đến bản nháp¦From search evidence to a draft','Chạm tờ nháp để xem quyền còn thiếu.¦Tap the draft to inspect missing permissions.',({m,L,b,next})=>[
 b('draft',L(m?'▣　Chờ duyệt đưa bản nháp lên trang¦▣　Awaiting draft upload approval':'✎　Bản nháp trên máy¦✎　Local draft'),'draft58'),
 m?'Đưa bản nháp lên hệ thống và xuất bản là hai quyết định riêng.¦Uploading a draft and publishing it are separate decisions.':'Sau khi xác minh nhu cầu tìm kiếm và nguồn, soạn nội dung trên máy.¦Check search intent and evidence, then write locally.',next(2)]);
art37('rolling-cohort-optimization-loops',/weak samples/,'Nhóm nào đã có đủ dữ liệu để đánh giá?¦Which group has enough data to evaluate?','Chạm mức tối thiểu để kiểm tra từng nhóm.¦Tap the minimum line to check each group.',({m,L,press,many})=>[
 many(3,i=>move37(box37(70+132*i,[132,35,82][i],74,[48,145,98][i],m&&i===0?gold37:blue37)+txt37(107+132*i,170,[12,36,24][i])+txt37(107+132*i,211,['A','B','C'][i],page37),'grow',i*100)),
 press(15,74,449,53,'Ngưỡng 20¦Minimum 20',line37('M36 26H442',page37,3)+dot37(21,26,20,mint37)+txt37(21,32,'20')),
 ['Ví dụ yêu cầu ít nhất 20 quan sát mỗi nhóm.¦This example requires at least 20 observations per group.','A mới có 12 nên phải đợi. B và C đủ số lượng để đánh giá tiếp, chưa thể chọn bên thắng.¦A has only 12 and must wait. B and C qualify for further checks, not a verdict.']]);

// Video editing: the controls are the material being edited.
art37('cut-silences',/natural breath/i,'Rút khoảng lặng mà vẫn giữ nhịp thở¦Trim silence without cutting off a breath','Chạm khoảng nghỉ dài giữa hai câu.¦Tap the long pause between sentences.',({m,L,many,press})=>{
 const wave=x=>many(15,i=>{const h=9+Math.abs(Math.sin(2*i))*36;return box37(x+i*7,106-h,4,2*h,mint37,2)});
 return [wave(14)+move37(wave(m?176:356),'slide')+txt37(66,190,L('Câu đầu¦First line'),page37)+txt37(m?229:409,190,L('Câu sau¦Next line'),page37),
 press(120,44,m?55:235,120,'Khoảng lặng¦Silence',box37(0,0,m?55:235,120,'#394866')+line37('M4 62H'+(m?50:230),gold37)+txt37(m?27:117,40,L(m?'0,24 s¦0.24 s':'2 s'),gold37,13)),
 ['Khoảng lặng dài hai giây. Những nhịp nghỉ dưới 0,55 giây được giữ nguyên.¦A two-second gap. Pauses under 0.55 seconds stay untouched.','Giữ lại 0,24 giây cho một nhịp thở, kéo cả hình và tiếng về cùng lúc.¦Keep 0.24 seconds for breath and move picture and sound together.']]});
paint36('short-video-scripter',/retention-gate beat sheet/,'Viết lời theo từng giây của video ngắn¦Script a short video beat by beat','Chạm câu thoại để chạy tiếp kịch bản.¦Tap the line to advance the script.',({m,b,L,next})=>[
 b('cue','<small>'+['0 – 2 s','2 – 5 s','5 – 15 s','15 s +'][m]+'</small><strong>'+L(['Gấp áo trong ba bước.¦Fold a shirt in three moves.','Đây là chiếc áo sau khi gấp.¦Here’s the folded shirt.','Gấp hai bên rồi gập đôi.¦Fold each side, then fold in half.','Lưu lại để thử lần sau.¦Save this for later.'][m])+'</strong><i style="width:'+([13,33,93,100][m])+'%"></i>','cue59'),
 ['Nêu kết quả ngay đầu phim.¦Open with the outcome.','Cho thấy bằng chứng trước khi giải thích.¦Show proof before explaining.','Mỗi động tác một nhịp.¦Give each action its own beat.','Kết thúc bằng một lời mời rõ ràng.¦End with one clear invitation.'][m],next(4)]);
art37('ffmpeg',/Speed Up \/ Slow Down/,'Đổi tốc độ mà vẫn khớp hình với tiếng¦Change speed while keeping sound in sync','Chạm đường chạy để đổi tốc độ phát.¦Tap the track to change playback speed.',({m,L,many,press})=>[
 txt37(240,35,['1×','2×','0.5×'][m]+'　·　'+[8,4,16][m]+' s',page37,22),
 press(20,55,440,155,'Đổi tốc độ¦Change speed',line37('M15 60H425','#496585',14)+many(40,i=>box37(17+10*i,112-5*(i%4),6,11+10*(i%4),blue37,2))+'<g class="run59" style="animation-duration:'+ [8,4,16][m]+'s">'+line37('M20 18V145',gold37)+dot37(20,60,16,mint37)+'</g>'),
 ['Đoạn gốc dài tám giây. Vạch vàng đi qua hình và tiếng cùng lúc.¦The original lasts eight seconds. The gold marker tracks picture and audio together.','Tăng gấp đôi cả hình và tiếng, còn bốn giây.¦Double video and audio speed to finish in four seconds.','Giảm một nửa tốc độ, thời lượng tăng lên 16 giây.¦Half speed stretches the clip to 16 seconds.'],3]);
paint36('playwright-recording',/recordVideo/,'Ghi lại thao tác trên trang web¦Record a browser walkthrough','Chạm biểu mẫu để điền thử, gửi và xem bản ghi mẫu.¦Tap the form to fill, submit and preview the recording.',({m,b,L,next})=>[
 '<div class="rec59"><small>'+L(m===3?'▶　Bản ghi đã lưu¦▶　Recording saved':'●　Đang ghi minh họa¦●　Demo recording')+'</small>'+b('form',L(['Tên của bạn…¦Your name…','Mai　→　Gửi¦Mai　→　Submit','✓　Đã nhận　·　Đóng trang¦✓　Received　·　Close page','▶　Xem lại¦▶　Replay'][m]))+'</div>',
 ['Bật ghi trước khi mở trang.¦Enable recording before opening the page.','Ghi lại từng thao tác với biểu mẫu minh họa.¦Capture each action in the sample form.','Giữ khung hình xác nhận rồi đóng phiên để lưu.¦Capture confirmation, then close the session to save.','Video lưu lại cả quá trình, kể cả khi chuyển trang.¦The recording includes the whole journey across pages.'][m],next(4)]);
art37('higgsfield-youtube-thumbnail',/Split layouts/,'Khi nào ảnh bìa cần chia đôi?¦When should a thumbnail be split?','Chạm ảnh để đổi yêu cầu từ một cảnh sang so sánh.¦Tap the picture to request a comparison.',({m,L,press})=>[
 '',press(48,12,384,216,'Đổi bố cục ảnh¦Switch layout',box37(0,0,384,216,blue37)+dot37(284,59,32,gold37)+'<path d="M0 172L117 53L299 216H0Z" fill="#2c715f"/>'+(m?move37(box37(0,0,192,216,'#263759')+dot37(65,47,22,page37)+'<path d="M0 172L117 53L192 120V216H0Z" fill="#1c4e56"/>'+line37('M192 0V216',page37,4),'sweep'):'') ),
 ['Một cảnh đủ để giới thiệu ngọn núi.¦A single landscape introduces the mountain.','Khi yêu cầu so sánh ngày và đêm cạnh nhau, chia đôi cùng một góc máy.¦For an explicit day and night comparison, split the same view into halves.']]);
art37('higgsfield-faceless-video',/animation_mode/,'Kể chuyện bằng cảnh vật thay cho người dẫn¦Tell a story without a presenter','Chạm mặt trời để thử cảnh tĩnh và cảnh chuyển động.¦Tap the sun to switch between stills and motion.',({m,L,press,many})=>[
 box37(36,8,408,213,'#2a4966')+many(6,i=>line37('M79 '+(164+i*8)+'H401','#526e8a',2))+txt37(240,137,L('Một ngày bắt đầu¦A new day begins'),page37,21),
 press(183,15,114,96,'Đổi chuyển động¦Change motion','<g class="'+(m?'sun59':'')+'">'+dot37(57,47,36,gold37)+'</g>'),
 ['Cảnh tĩnh đi cùng lời kể và phụ đề.¦A still illustration accompanies narration and subtitles.','Chọn cảnh chuyển động rồi chốt giọng đọc, nhạc và phụ đề trước khi tạo video.¦Choose motion and confirm voice, music and captions before generating video.']]);
art37('cinematic-film',/One hero per line/,'Mỗi câu dẫn làm nổi bật một chi tiết¦Spotlight one detail per line','Chạm lá thư hoặc chiếc chìa khóa để chuyển ánh sáng theo lời kể.¦Tap the letter or key to move the spotlight.',({m,L,press,many,choose})=>[
 txt37(240,213,L(m?'“Bên trong có chìa khóa.”¦“Inside was a key.”':'“Một lá thư đến sáng nay.”¦“A letter arrived this morning.”'),page37),
 many(2,i=>press(49+212*i,3,170,170,i?'Chìa khóa¦Key':'Lá thư¦Letter',move37(dot37(85,85,81,i===m?'#475878':'#20334a')+'<g opacity="'+(i===m?1:.32)+'">'+(i?dot37(51,83,25,gold37)+dot37(51,83,13,'#475878')+line37('M75 83H139V101M119 83V97',gold37,10):box37(25,45,120,80,page37)+line37('M27 48L85 94L143 48',navy37))+'</g>','pop'),i)),
 ['Chiếc chìa khóa mờ đi khi người kể nhắc lá thư.¦The key recedes while the narrator mentions the letter.','Đúng lúc nghe từ “chìa khóa”, ánh sáng chuyển sang vật đó.¦The light moves as the narrator says “key”.'],choose]);
art37('sound-effects',/Build the cue list/,'Đặt âm thanh đúng lúc hình thay đổi¦Time a sound to the visual cut','Chạm nốt nhạc để kéo tiếng về đúng điểm cắt.¦Tap the note to align it with the cut.',({m,L,press})=>[
 box37(25,24,214,66,blue37)+box37(241,24,214,66,mint37)+txt37(130,64,L('Cảnh 1¦Shot 1'))+txt37(350,64,L('Cảnh 2¦Shot 2'))+line37('M240 94V215',gold37)+line37('M25 154H455','#627997',4),
 press(m?205:298,119,70,70,'Căn tiếng¦Align sound',move37(dot37(35,35,34,gold37)+txt37(35,44,'♫',navy37,26),'stamp')),
 ['Hình chuyển ở giây 2 nhưng dấu âm thanh còn nằm sau đó.¦The cut lands at two seconds but the sound marker is late.','Hai mốc trùng nhau ở giây 2. Đây là minh họa thời điểm, không phát âm thanh.¦Both markers align at two seconds. This is a silent timing diagram.']]);
art37('react-native-best-practices',/Optimization Workflow/,'Đo xem lúc cuộn danh sách còn bị khựng không¦Measure scrolling before and after a fix','Chạm danh sách để đo lại cùng một lần cuộn.¦Tap the list to repeat the same scrolling test.',({m,L,many,press})=>[
 txt37(329,68,L('Số lần vẽ lại¦Redraw count'),page37)+txt37(329,132,m?4:16,mint37,44)+txt37(329,179,L('Cùng 4 dòng¦Same 4 rows'),page37),
 press(55,8,143,224,'Cuộn lại¦Scroll again',box37(0,0,143,224,blue37,23)+many(4,i=>'<g class="scroll59" style="animation-timing-function:'+(m?'ease-out':'steps(3)')+'">'+box37(9,14+i*51,125,42,page37)+dot37(34,35+i*51,13,navy37)+line37('M59 '+(35+i*51)+'h54',blue37,5)+'</g>')),
 ['Ví dụ ghi nhận 16 lần vẽ lại. Đo trước khi sửa.¦This example records 16 redraws. Measure first.','Đo lại chỉ còn 4 lần. Kiểm tra tiếp độ mượt và nội dung hiển thị.¦The repeat test shows four redraws. Verify smoothness and content next.']]);
paint36('capcut-edit',/Every write is conflict-checked/,'Sửa dự án mà vẫn giữ bản cũ¦Edit a project and retain the original','Chạm dự án để đóng, kiểm tra và lưu bản sửa.¦Tap the project to close, check and save.',({m,b,L,next})=>[
 '<div class="project59">'+b('save',L(['Đang mở · Phim du lịch¦Travel film · Open','Đã đóng · Kiểm tra thay đổi¦Closed · Check for changes','✓　Đã lưu bản sửa¦✓　Changes saved'][m]))+(m===2?'<small>'+L('↶　Có bản sao dự phòng¦↶　Backup available')+'</small>':'')+'</div>',
 ['Đóng dự án trước khi sửa để tránh hai nơi ghi cùng lúc.¦Close the project to avoid competing edits.','Nếu tệp đã thay đổi, dừng để tránh ghi đè.¦Stop if the file has changed.','Đã lưu bản cũ và đồng bộ các dòng thời gian. Có thể mở lại dự án.¦The original was backed up and timelines synchronized. Reopen the project.'][m],next(3)]);
paint36('tiktok-captions',/Hook in 0-3 seconds/,'Ba giây đầu khi người xem tắt tiếng¦The first three seconds on mute','Chạm phụ đề để thay lời chào bằng kết quả.¦Tap the caption to lead with the result.',({m,b,L,next})=>[
 '<div class="phone59"><small>00:03</small><strong>◔</strong>'+b('caption',L(m?'Cắt nửa thời gian nấu cơm¦Cut cooking time in half':'Chào mừng bạn quay lại¦Welcome back'),lite(m))+'<i>♡<br>●<br>↗</i></div>',
 m?'Dòng chữ ngắn nêu lợi ích và tránh các nút bên phải.¦A short opening states the benefit clear of the right controls.':'Lời chào chiếm trọn phần mở đầu mà chưa cho biết lợi ích.¦The greeting uses up the opening without explaining the benefit.',next(2)]);
paint36('vox-explainer',/Pick a shot type/,'Chọn hình theo điều lời kể cần giải thích¦Match each shot to the narration','Chạm lời dẫn để chuyển từ một ý chính sang ba ví dụ.¦Tap the narration to move from one claim to three examples.',({m,L,b,next,many})=>[
 '<div class="paper59">'+(m?many(3,i=>'<span style="animation-delay:'+i*110+'ms">'+L(['Xe buýt¦Bus','Tàu điện¦Train','Xe đạp¦Bike'][i])+'</span>'):'<strong>'+L('MỘT VÉ<br>BA CÁCH ĐI¦ONE PASS<br>THREE RIDES')+'</strong>')+'</div>'+b('script',L(m?'“Bạn có thể đi bằng…”¦“You can travel by…”':'“Một vé dùng cho cả ba.”¦“One pass covers all three.”')),
 m?'Ba thẻ riêng giúp so sánh cùng lúc.¦Three paper cards allow a quick comparison.':'Dùng chữ lớn để nhấn mạnh một câu cần nhớ.¦Use bold type for one memorable statement.',next(2)]);
art37('reel-export',/The safe zone/,'Giữ tiêu đề khỏi bị nút ứng dụng che¦Keep the headline clear of app controls','Chạm tiêu đề để đặt vào vùng đọc được.¦Tap the headline to move it into the safe area.',({m,L,press,many})=>[
 box37(177,8,126,224,blue37)+box37(177,50,112,124,'#335875',2)+box37(177,78,126,71,navy37)+many(3,i=>dot37(296,98+24*i,5,page37))+txt37(240,121,'16 : 9',page37)+line37('M177 50H82',mint37)+txt37(98,41,'360 px',page37,13)+line37('M289 174H398',mint37)+txt37(378,195,'1420 px',page37,13),
 press(180,m?51:178,106,26,'Căn tiêu đề¦Align title',move37(box37(0,0,106,26,m?mint37:gold37,3)+txt37(53,18,L('Tiêu đề¦Headline'),navy37,13),'drop')),
 ['Trên khung 1080 × 1920, tiêu đề nằm trong vùng ứng dụng có thể che.¦On a 1080 × 1920 frame the app may cover this headline.','Tiêu đề nằm trên video và cách mép phải ít nhất 120 điểm ảnh theo hướng dẫn.¦The title sits above the video with the guide’s 120-pixel right margin.']]);
art37('image',/Choose a visual direction/,'Giữ nét của ảnh mẫu khi đổi chủ thể¦Carry a reference style into a new subject','Chạm tranh bên phải để thử cùng màu và chất liệu.¦Tap the right print to match the reference palette and texture.',({m,L,press,many})=>[
 box37(17,25,207,154,page37)+dot37(150,73,29,'#e38251')+'<path d="M24 169L95 68L204 169Z" fill="#226659"/>'+many(5,i=>line37('M45 '+(130+i*8)+'h149',page37,1))+txt37(120,209,L('Ảnh mẫu¦Reference'),page37)+txt37(354,209,L('Tranh mới¦New print'),page37),
 press(254,25,207,154,'Áp dụng phong cách¦Apply style',box37(0,0,207,154,m?page37:blue37)+move37(dot37(64,45,23,m?'#e38251':gold37)+'<path d="M9 144L121 51L193 144Z" fill="'+(m?'#226659':navy37)+'"/>','stamp')+(m?many(5,i=>line37('M18 '+(105+i*8)+'h177',page37,1)):'') ),
 ['Tách màu, chất liệu và bố cục từ ảnh tham khảo.¦Identify color, texture and composition from the reference.','Tranh mới giữ bảng màu và vân giấy, thay vị trí mặt trời và sườn núi.¦The new print keeps the palette and grain with a different sun and ridge.']]);
art37('video@alternate',/C\. Storyboard/,'Từ một câu chuyện đến chỉ dẫn quay phim¦Turn a story into shot directions','Chạm quả bóng để xem chuyển động và khung hình kết.¦Tap the ball to see the action and final framing.',({m,L,press})=>[
 box37(34,10,412,185,'#334b69')+line37('M48 158H430',page37,4)+txt37(240,222,L(['Cảnh mở¦Opening','Chuyển động¦Action','Cảnh kết¦Final shot'][m]),page37),
 press(48,19,381,140,'Diễn biến cảnh¦Play through shot','<g class="'+['','bounce59','close59'][m]+'">'+dot37([47,265,318][m],[103,103,80][m],m===2?55:33,gold37)+dot37([37,255,300][m],[93,93,64][m],m===2?12:8,page37)+'</g>'),
 ['Mở bằng cảnh rộng, bóng ở mép trái.¦Start wide with the ball on the left.','Mô tả một cú nảy sang phải và tiếng chạm sàn.¦Specify one bounce to the right with a landing sound.','Kết bằng cảnh cận khi bóng dừng. Ghi rõ thứ tự này trong lời mô tả video.¦End close as the ball stops. Preserve this sequence in the video prompt.'],3]);
paint36('firecrawl-agent',/Extract structured data/,'Gom giá từ nhiều trang thành một bảng¦Collect prices across pages in one table','Chạm hai trang sản phẩm để lấy tên và giá.¦Tap the product pages to extract names and prices.',({m,L,b,next})=>[
 b('products',L(m?'<div>Tên　│　Giá</div>Trà　│　25 000 ₫<br>Cà phê　│　30 000 ₫¦<div>Name　│　Price</div>Tea　│　25,000 ₫<br>Coffee　│　30,000 ₫':'<span>Trà<br>25 000 ₫</span><span>Cà phê<br>30 000 ₫</span>¦<span>Tea<br>25,000 ₫</span><span>Coffee<br>30,000 ₫</span>'),'prices60'),
 m?'Mỗi sản phẩm thành một dòng với cùng hai cột.¦Each product becomes one row with the same two fields.':'Chỉ định hai thông tin cần tìm trên các trang mẫu.¦Specify the two fields to find on the sample pages.',next(2)]);
art37('firecrawl-crawl',/Scope crawls/,'Đọc các trang trong đúng một chuyên mục¦Read only one section of a site','Chạm nhánh hướng dẫn để mở các trang con.¦Tap Guides to read its child pages.',({m,press,L,many})=>[
 line37('M222 26H105V71M222 26H378V71')+box37(311,71,134,51,'#405771')+txt37(378,102,L('Tin tức¦News'),page37)+line37('M105 122V151H60V177M105 151H203V177')+many(2,i=>move37(box37(8+139*i,177,119,49,m?mint37:'#465779')+txt37(67+139*i,207,L(i?'Sử dụng¦Usage':'Cài đặt¦Setup'),m?navy37:page37),'drop',i*150)),
 press(24,71,162,51,'Hướng dẫn¦Guides',box37(0,0,162,51,m?mint37:gold37)+txt37(81,31,L('Hướng dẫn¦Guides'))),
 ['Chọn phạm vi trước khi đọc hàng loạt.¦Choose the section before collecting pages.','Đã đọc hai trang hướng dẫn. Tin tức nằm ngoài phạm vi.¦Two guide pages read. News stays outside the selected section.']]);
paint36('firecrawl-map',/Map \+ scrape/,'Tìm địa chỉ một trang trong cả website¦Find a page address across a site','Chạm từ khóa để lọc danh sách đường dẫn.¦Tap the keyword to filter page addresses.',({m,L,b,next})=>[
 '<div class="map60">'+b('filter','⌕　Đăng nhập¦⌕　Sign in',lite(m))+(m?'':'<p>/blog</p>')+'<p>/docs/sign-in</p>'+(m?'':'<p>/about</p>')+'</div>',
 m?'Đã tìm được đường dẫn. Đọc nội dung trang là bước riêng.¦Address found. Reading the page is a separate step.':'Bắt đầu với danh sách các địa chỉ trên trang.¦Start with the site’s list of addresses.',next(2)]);
paint36('firecrawl-download',/nested directories/,'Lưu tài liệu thành thư mục để đọc ngoại tuyến¦Save a site section for offline reading','Mở thư mục mẫu để xem bản sao từng trang.¦Open the sample folder to inspect local copies.',({m,b,L,next})=>[
 b('folder',L('▤　Hướng dẫn¦▤　Guides')+(m?'<div>└ '+L('Bắt đầu.md<br>└ Ảnh trang.png¦Getting started.md<br>└ Screenshot.png')+'</div>':''),'folder60'),
 m?'Nội dung và ảnh chụp nằm trong thư mục theo cấu trúc trang.¦Page text and screenshots follow the site’s folder structure.':'Tìm các trang thuộc mục hướng dẫn trước khi lưu.¦Identify pages under Guides before saving.',next(2)]);
paint36('speech-to-text',/Speaker Diarization/,'Nhìn lời thoại, biết ai nói câu nào¦See who said each line','Chạm bản chép để tách hai giọng nói.¦Tap the transcript to separate speakers.',({m,L,b,next})=>[
 b('voices','<small>▅▃▇▆▁▂▅▇▂▂▆▁▆</small><span>'+(m?L('Người 1　¦Speaker 1　'):'')+L('Gặp lúc mấy giờ?¦What time shall we meet?')+'</span><span>'+(m?L('Người 2　¦Speaker 2　'):'')+L('Tám giờ.¦Eight.')+'</span>','voice60 '+(m?'split60':'')),
 'Gắn từng lời nói với một giọng, không tự đoán tên người nói.¦Label speech by voice without guessing the speaker’s identity.',next(2)]);
paint36('product-launch-motion',/One shape, never cut/,'Từ biểu tượng đến hộp thư trong một chuyển động¦Morph an icon into an inbox','Chạm biểu tượng để mở hộp thư ngay tại chỗ.¦Tap the icon to expand it into an inbox.',({m,L,b,next})=>[
 '<div class="morph60">'+b('inbox',m?L('Hộp thư<br>✉　Lịch họp tuần này¦Inbox<br>✉　This week’s meetings'):'✉',m?'open60':'closed60','Hộp thư¦Inbox')+'</div>',
 m?'Cùng một hình mở rộng thành giao diện, giữ điểm nhìn của người xem.¦The same shape expands into the interface to hold the viewer’s focus.':'Bắt đầu bằng biểu tượng của sản phẩm.¦Begin with the product icon.',next(2)]);
paint36('YouTube Automation',/Publishing Schedule/,'Lên lịch video cho cả tuần¦Plan a week on YouTube','Chạm ngày để xem video và giờ đăng dự kiến.¦Tap a day to see the video and scheduled time.',({m,L,b,many,choose})=>[
 '<div class="week60">'+many(3,i=>b(i,L(['Thứ hai¦Mon','Thứ tư¦Wed','Thứ sáu¦Fri'][i])+'<br>'+['14:00','14:00','16:00'][i],lite(i===m)))+'</div>',
 L(['Hướng dẫn · 15 đến 20 phút¦Tutorial · 15 to 20 minutes','Mẹo nhanh · 8 đến 12 phút¦Tips · 8 to 12 minutes','Giới thiệu dự án¦Project walkthrough'][m])+L(' · Giờ UTC, lịch mẫu¦ · Sample schedule in UTC'),choose]);
art37('reels-script',/rewatch trigger/,'Viết đoạn kết dẫn về cảnh mở đầu¦Write an ending that loops back to the start','Chạm mũi tên để nối câu kết với câu mở.¦Tap the arrow to return from the ending to the opening.',({m,L,press})=>[
 txt37(240,216,L(m?'“Đây là cách mình làm.”¦“Here’s how I made it.”':'“Muốn làm lại món này?”¦“Want to make this again?”'),page37,19),
 press(150,4,180,178,'Nối hai cảnh¦Loop scenes',move37(line37('M150 58A71 71 0 1 0 159 106M126 55L150 58L153 34',mint37,7),'tick')+dot37(90,87,48,page37)+dot37(90,87,36,gold37)+txt37(90,94,L(m?'Đầu¦Start':'Cuối¦End'))),
 ['Câu kết đặt ra câu hỏi mà cảnh đầu có thể trả lời.¦The ending asks a question the opening can answer.','Khi phát lại, câu đầu nối tiếp câu cuối một cách tự nhiên.¦On replay the opening picks up the final thought.']]);
art37('capcut',/Drive the pace/,'Tìm đoạn đứng hình quá lâu¦Spot a static stretch in the edit','Chạm cảnh dài để chèn góc nhìn gần hơn.¦Tap the long shot to add a closer angle.',({m,press,L,many})=>[
 many(4,i=>txt37(45+i*130,182,i*3+' s',page37))+line37('M45 151H435',blue37),
 press(45,53,390,89,'Chia cảnh¦Split scene',many(m?3:1,i=>move37(box37(i*130,0,m?128:390,89,i===1?gold37:blue37)+txt37(m?64+i*130:195,51,L(i===1?'Cận cảnh¦Close-up':'Toàn cảnh¦Wide shot')),'slide',i*110))),
 ['Cùng góc quay trong chín giây. Kiểm tra chỗ lời kể chuyển ý.¦One angle lasts nine seconds. Find a shift in the script.','Đổi góc ở giây 3 và 6 để bám nhịp lời, giữ nguyên độ dài.¦Change angles at 3 and 6 seconds to match the script without extending it.']]);
art37('veo-3',/native synchronized audio/,'Mô tả cả hình và tiếng trong cùng cảnh¦Direct picture and sound together','Chạm giọt nước để thêm chỉ dẫn âm thanh.¦Tap the drop to add a sound cue.',({m,L,press})=>[
 box37(178,8,124,223,'#254d69')+line37('M181 173H299',blue37)+txt37(86,83,L('Giọt rơi¦Drop falls'),page37)+(m?move37(line37('M306 173h15l6 -17l8 34l8 -24l6 7h20',mint37)+txt37(386,140,L('Tách!¦Plink!'),mint37),'sweep',510):''),
 press(195,21,90,157,'Giọt nước¦Water drop','<path class="drop60" d="M45 101Q2 153 45 153Q88 153 45 101" fill="#9ce4fc"/>'),
 ['Đặt một chuyển động rõ trong khung dọc.¦Describe one clear action in a vertical shot.','Ghi rõ tiếng nước khi chạm mặt hồ rồi kiểm tra độ khớp. Hình minh họa không phát âm thanh.¦Specify a plink on contact and check synchronization. This illustration is silent.']]);
paint36('caveman',/Answer first/,'Nói thẳng kết quả, giữ nguyên chi tiết¦Lead with the result and preserve the details','Chạm tin nhắn để rút gọn.¦Tap the message to shorten it.',({m,b,L,next})=>[
 b('cut',L(m?'Đã lưu 8 tệp vào /docs. Mở index.md.¦Saved 8 files in /docs. Open index.md.':'Vâng, mình rất vui được thông báo rằng mình đã lưu thành công 8 tệp vào /docs. Bây giờ bạn có thể mở index.md.¦Sure, I’m happy to let you know I’ve successfully saved 8 files in /docs. You can now open index.md.'),'terse61'),
 m?'Bỏ lời dẫn, giữ số lượng, đường dẫn và bước tiếp theo.¦Drop the preamble. Preserve the count, path and next step.':'Người đọc phải qua cả lời chào mới biết kết quả.¦The greeting delays the result.',next(2)]);
paint36('grill-me@alternate',/One question at a time.*Never a wall/i,'Làm rõ phạm vi trước khi bắt đầu¦Clarify the scope before starting','Chạm câu trả lời để xem câu hỏi tiếp theo.¦Tap the reply to reveal the next question.',({m,L,b,next})=>[
 '<div class="intake61">'+L(['Đã có sự đồng ý chưa?¦Do you have permission?','Phạm vi được phép là gì?¦What is in scope?','Ai xác nhận lại phạm vi?¦Who confirms the scope?'][m])+b('reply',L(['Có văn bản phê duyệt.¦Written approval received.','Chỉ dự án mẫu.¦The sample project only.','Người phụ trách dự án.¦The project owner.'][m]))+'</div>',
 'Mỗi câu dựa trên câu trả lời trước. Dừng nếu còn thiếu thông tin về quyền hạn.¦Each question follows the previous answer. Stop if authority is unclear.',next(3)]);
paint36('seo-audit@alternate',/Priority Definitions/,'Sắp lỗi trên toàn trang theo độ khẩn cấp¦Rank site issues by urgency','Chạm danh sách để đưa lỗi chặn tìm kiếm lên đầu.¦Tap the list to prioritize indexing blockers.',({m,L,b,next})=>[
 b('rank',(m?[1,2,0]:[0,1,2]).map((i,j)=>'<span style="animation-delay:'+j*90+'ms;color:'+([blue37,red37,gold37][i])+'">'+L(['Cải thiện tiêu đề¦Improve title','Trang bị chặn lập chỉ mục¦Indexing blocked','Liên kết chính bị hỏng¦Broken main link'][i])+'</span>').join(''),'rank61'),
 m?'Xử lý trang bị chặn trước khi trau chuốt cách hiển thị trên kết quả tìm kiếm.¦Resolve blocked indexing before refining search listings.':'Đã tìm thấy ba vấn đề mẫu ở các trang khác nhau.¦Three sample findings from different pages.',next(2)]);
art37('seo@alternate',/Stage 0 fetch-once corpus sharing/,'Một lần thu thập cho nhiều phần kiểm tra¦Collect once for several site checks','Chạm tập tài liệu để chia cho các nhóm kiểm tra.¦Tap the source folder to share the snapshot.',({m,L,press,many})=>[
 many(3,i=>move37((m?line37('M172 119L310 '+(42+i*75),mint37):'')+box37(283,16+i*75,171,53,m?mint37:blue37)+txt37(369,48+i*75,L(['Kỹ thuật¦Technical','Nội dung¦Content','Liên kết¦Links'][i])),m?'slide':'pop',80*i)),
 press(23,67,153,106,'Dữ liệu chung¦Shared files',box37(0,0,68,39,gold37)+box37(0,16,153,88,gold37)+txt37(76,67,L('Dữ liệu gốc¦Source files'))),
 ['Lưu bản chụp và nội dung trang một lần.¦Capture a single snapshot of the site.','Ba nhóm kiểm tra dùng cùng dữ liệu rồi tổng hợp kết quả.¦Three checks share the same snapshot and combine their findings.']]);
paint36('seo-geo',/Self-contained answer blocks/,'Trích riêng một câu, người đọc còn hiểu không?¦Does the answer make sense in isolation?','Chạm đoạn trích để thêm lại chủ thể.¦Tap the excerpt to restore its subject.',({m,b,L,next})=>[
 b('quote',L(m?'“Thư viện mở cửa lúc 8 giờ sáng từ thứ hai đến thứ sáu.”¦“The library opens at 8 am Monday through Friday.”':'“Ở đó mở lúc 8 giờ.”¦“It opens at eight.”'),'quote61'),
 m?'Câu tự nêu địa điểm, thời gian và ngày áp dụng. Không đảm bảo AI sẽ trích dẫn.¦The answer identifies the place, time and days. AI citation is not guaranteed.':'Thiếu ngữ cảnh khi tách câu khỏi bài.¦The excerpt loses context outside the article.',next(2)]);
art37('seo-sxo',/Page-Type Mismatch Detection/,'Người tìm muốn đọc hướng dẫn hay mua hàng?¦Are searchers looking to learn or buy?','Chạm trang của bạn để thử kiểu nội dung phù hợp hơn.¦Tap your page to match the likely intent.',({m,L,press,many})=>[
 txt37(240,29,L('“Cách chăm cây”¦“How to care for plants”'),page37,18)+many(10,i=>box37(22+i*44,55,38,45,i<8?mint37:gold37,4)+txt37(41+i*44,83,i<8?'≡':'$'))+txt37(240,129,L('8 bài hướng dẫn · 2 trang bán hàng¦8 guides · 2 stores'),page37),
 press(107,154,266,66,'Đổi loại trang¦Switch page type',move37(box37(0,0,266,66,m?mint37:gold37)+txt37(133,39,L(m?'≡　Cách tưới cây¦≡　Watering guide':'$　Mua chậu cây¦$　Buy a pot')),'stamp')),
 ['Đa số kết quả mẫu giải thích cách chăm cây, còn trang của bạn chỉ bán chậu.¦Most sample results teach plant care while your page sells pots.','Viết hướng dẫn tưới cây để trả lời đúng câu hỏi.¦A watering guide addresses the search directly.']]);
paint36('seo-bing',/verify-indexnow/,'Kiểm tra quyền trước khi báo Bing có trang mới¦Verify ownership before notifying Bing','Chạm con dấu để xem bước xác minh.¦Tap the seal to preview verification.',({m,b,L,next})=>[
 b('seal','/menu<br><strong>'+(m?'✓':'?')+'</strong>','seal61'),
 m?'Đã kiểm tra quyền trong ví dụ. Báo trang mới là bước riêng và không đảm bảo trang sẽ xuất hiện.¦Example verification passed. Notification is separate and does not guarantee indexing.':'Trước khi gửi thông báo, xác minh trang thuộc website của bạn.¦Verify site ownership before submitting a notification.',next(2)]);
paint36('seo-flow',/On .*flow find/,'Bắt đầu từ chủ đề hay trang có sẵn?¦Start with a topic or an existing page?','Chạm điểm bắt đầu phù hợp với việc bạn cần.¦Tap the starting point for your task.',({m,L,b,choose})=>[
 '<div class="flow61">'+b(0,'⌕　Chủ đề mới¦⌕　New topic',lite(!m))+b(1,'↗　Trang đã có¦↗　Existing page',lite(m))+'</div>',
 m?'Xem trang nào đang dẫn về bài để tìm cơ hội phát triển liên kết.¦Review who links to the existing page to find link opportunities.':'Từ chủ đề, tìm những cụm từ người đọc thường dùng rồi nhóm nhu cầu tương tự.¦Explore searches around a topic and group related needs.',choose]);
paint36('seo-page',/not a restatement/,'Dùng dòng mô tả để nói thêm điều hữu ích¦Make the search snippet add information','Chạm dòng mô tả dưới tiêu đề.¦Tap the description under the title.',({m,b,L,next})=>[
 '<div class="snippet61">example.org / bus<br><strong>'+L('Lịch xe buýt sân bay¦Airport bus schedule')+'</strong>'+b('snippet',L(m?'Chuyến đầu 5 giờ. Mỗi 30 phút có một chuyến.¦First departure at 5 am. Buses leave every 30 minutes.':'Xem lịch xe buýt sân bay.¦View the airport bus schedule.'))+'</div>',
 m?'Người đọc biết giờ khởi hành trước khi mở bài.¦Readers can see departure times before opening the page.':'Mô tả đang lặp lại tiêu đề.¦The description repeats the title.',next(2)]);
art37('seo-plan',/Architecture Design/,'Sắp các bài viết quanh một chủ đề chính¦Organize articles around one topic','Chạm chủ đề để nối các bài liên quan.¦Tap the topic to link related articles.',({m,press,L,many})=>[
 many(3,i=>(m?move37(line37('M240 74L'+(83+i*157)+' 163'),'grow'):'')+box37(11+i*157,162,144,53,page37)+txt37(83+i*157,194,L(['Chọn đất¦Choose soil','Tưới nước¦Watering','Ánh sáng¦Sunlight'][i]))),
 press(150,13,180,64,'Chăm cây¦Plant care',box37(0,0,180,64,mint37)+txt37(90,39,L('Chăm cây¦Plant care'))),
 ['Ba bài riêng chưa có đường dẫn chung.¦Three articles lack a shared entry point.','Trang chủ đề giúp người đọc tìm từng hướng dẫn và quay lại tổng quan.¦The topic page connects each guide to an overview.']]);
paint36('seo-drift',/Canonical changed or removed/,'Phát hiện địa chỉ trang chính bị thay đổi¦Catch a changed primary address','Chạm bản ghi hôm nay để đối chiếu với lần trước.¦Tap today’s snapshot to compare with the last one.',({m,L,b,next})=>[
 '<div class="diff61">'+L('Hôm qua　/menu¦Yesterday　/menu')+b('compare',L(m?'Hôm nay　/menu-old¦Today　/menu-old':'Hôm nay　•••¦Today　•••'))+'</div>',
 m?'Địa chỉ ưu tiên đang trỏ về trang cũ. Kiểm tra khả năng xuất hiện trong tìm kiếm.¦The preferred address points to an old page. Check indexing.':'Lưu cùng một thuộc tính qua hai lần đo.¦Track the same property across two snapshots.',next(2)]);
art37('seo-local',/Service Area Business/,'Khách đến cửa hàng hay bạn đến tận nơi?¦Do customers visit you or do you travel?','Chạm ghim bản đồ để đổi loại hình phục vụ.¦Tap the map pin to switch service type.',({m,L,press,many})=>[
 box37(34,14,412,207,'#244b58')+many(6,i=>line37('M'+(49+i*59)+' 22l48 191','#4e7181',5))+line37('M43 167L437 61','#8297af',8)+(m?move37('<circle cx="240" cy="112" r="91" stroke="#94e9ce" fill="#94e9ce33" stroke-dasharray="6 4"/>','stamp'):''),
 press(205,68,70,90,'Đổi phạm vi¦Change area',dot37(35,33,30,gold37)+'<path d="M10 49L35 86L60 49" fill="#ffc58a"/>'+dot37(35,32,10,navy37)),
 ['Cửa hàng có địa chỉ để khách ghé trực tiếp.¦A storefront has a public address visitors can reach.','Dịch vụ tận nơi cần nêu rõ khu vực phục vụ.¦A mobile service should explain which areas it covers.']]);
art37('seo-google',/lab data.*field data/i,'Một lần đo có giống trải nghiệm cả tháng?¦Does one test reflect a month of visits?','Chạm đồng hồ để xem dữ liệu 28 ngày.¦Tap the stopwatch for 28 days of data.',({m,press,L,many})=>[
 many(28,i=>move37(box37(217+i%7*34,50+Math.floor(i/7)*37,28,29,m?(i%4?mint37:gold37):'#40526a',4),'drop',i*19)),
 press(20,40,161,160,'Đổi nguồn đo¦Change measurement',dot37(80,80,72,page37)+move37(line37(m?'M80 20V80L129 110':'M80 20V80L110 35',navy37,5),'tick')+dot37(80,80,7,navy37)),
 ['Đồng hồ cho thấy một lần thử trong điều kiện kiểm soát.¦The stopwatch represents one controlled run.','So thêm trải nghiệm của khách thật trong 28 ngày. Điều kiện tải trang có thể khác nhau.¦Compare with 28 days of real visits. Loading conditions can vary.']]);
art37('seo-images',/Content images .*product/i,'Viết lời mô tả cho người không nhìn thấy ảnh¦Describe the picture for someone who cannot see it','Chạm chiếc cốc để xem mô tả thay ảnh.¦Tap the cup to preview its text alternative.',({m,press,L})=>[
 '',press(52,16,376,208,'Mô tả ảnh¦Image description',box37(0,0,376,208,page37)+(m?move37(txt37(188,109,L('Cốc xanh có quai bên phải¦Blue mug with handle on the right')),'pop'):dot37(251,115,41,'#286ca8')+dot37(251,115,25,page37)+box37(97,47,147,128,'#286ca8',18)+box37(110,56,121,9,blue37))),
 ['Ảnh sản phẩm cần cho biết vật gì và có đặc điểm gì.¦Product images need meaningful descriptions.','Mô tả nêu màu và vị trí quai. Hình trang trí thuần túy không cần lời mô tả này.¦The description includes color and handle position. Pure decoration needs no such description.']]);
paint36('seo-schema',/required properties per schema type/,'Thông tin sự kiện còn thiếu gì?¦What is missing from this event?','Chạm chỗ trống trên vé để điền ngày bắt đầu.¦Tap the blank on the ticket to add the start date.',({m,b,L,next})=>[
 '<div class="ticket62">'+L('Đêm nhạc　·　Hội trường A¦Concert　·　Hall A')+b('date',m?'✓　18 / 08 / 2027':'___ / ___ / ____',lite(m))+'</div>',
 m?'Ngày đã khớp với thông tin trên trang. Tiếp tục kiểm tra các mục bắt buộc khác.¦Date matches the page. Check the other required properties next.':'Đối chiếu loại nội dung với danh sách thông tin cần có.¦Compare this content type to its required fields.',next(2)]);
paint36('seo-agentic',/Accessible names/,'Một biểu tượng có nói rõ nó làm gì?¦Can a tool tell what this icon does?','Chạm biểu tượng để thêm tên cho nút.¦Tap the icon to reveal its accessible name.',({m,b,L,next})=>[
 '<div class="access62">'+b('name','♡','','Yêu thích¦Favorite')+'<span>'+L(m?'Nút · Lưu vào yêu thích¦Button · Save to favorites':'Nút · Chưa có tên¦Button · Unnamed')+'</span></div>',
 'Hình trái tim vẫn như cũ. Tên mô tả giúp trình đọc màn hình nói rõ hành động.¦The heart stays the same. A descriptive name lets a screen reader announce the action.',next(2)]);
art37('seo-cluster',/overlap is 7/,'Hai cách tìm có cần hai bài viết?¦Do two searches need two articles?','Chạm hai hàng kết quả để tìm trang trùng nhau.¦Tap the rows to find shared results.',({m,press,L,many})=>[
 txt37(240,35,L('“Giữ bánh mì giòn”¦“Keep bread crisp”'),page37)+txt37(240,211,L('“Bảo quản bánh mì giòn”¦“Store crusty bread”'),page37),
 press(20,56,440,124,'Đối chiếu kết quả¦Compare results',many(10,i=>move37((m&&i<7?line37('M'+(22+i*44)+' 36v50',mint37):'')+box37(4+i*44,2,36,39,m&&i<7?mint37:blue37)+box37(4+i*44,83,36,39,m&&i<7?mint37:gold37)+txt37(22+i*44,27,i+1)+txt37(22+i*44,108,i<7?i+1:i+4),'drop',40*i))),
 ['Mỗi hàng là mười kết quả tìm kiếm mẫu. Cùng số là cùng trang.¦Each row shows ten sample results. Matching numbers represent the same page.','Bảy trang trùng nhau. Theo quy tắc của hướng dẫn, có thể gộp hai cụm vào một bài.¦Seven pages overlap. This guide suggests covering both terms in one article.']]);
paint36('seo-content',/first-hand signals/,'Đưa trải nghiệm thật vào bài đánh giá¦Show first-hand evidence in a review','Chạm nhận xét để xem cách bổ sung phép thử.¦Tap the review to reveal the test behind it.',({m,b,L,next})=>[
 b('test',L(m?'“Tôi sạc đầy lúc 8 giờ. Đến 16 giờ, pin còn 20%.”¦“I charged it at 8 am. At 4 pm it still had 20%.”':'“Pin rất tốt.”¦“Battery life is great.”'),'review62')+(m?'<div class="battery62"><i></i></div>':''),
 'Ví dụ minh họa cách thay một lời khen bằng thời điểm và số đo có thể đối chiếu.¦This example replaces general praise with times and measurements readers can check.',next(2)]);
art37('seo-posthog',/Organic traffic by device/,'Người tìm thấy trang dùng thiết bị nào?¦Which devices bring search visitors?','Chạm điện thoại hoặc máy tính để xem từng phần.¦Tap a phone or computer to inspect its share.',({m,L,press,choose})=>[
 box37(40,194,400,15,'#415676')+move37(box37(40,194,m?120:280,15,mint37),'sweep')+txt37(241,111,m?'30%':'70%',page37,24),
 press(61,20,91,153,'Điện thoại¦Phone',box37(0,0,91,153,m?blue37:mint37,15)+box37(9,13,73,114,navy37)+dot37(45,140,5,navy37),'0')+press(307,34,160,130,'Máy tính¦Computer',box37(1,4,158,96,m?mint37:blue37)+box37(10,13,140,78,navy37)+line37('M80 100v19h32M80 119H48',page37,6),'1'),
 ['70 trong 100 lượt tìm kiếm tự nhiên đến từ điện thoại.¦70 out of 100 sample organic visits come from phones.','30 lượt còn lại đến từ máy tính.¦The remaining 30 visits come from computers.'],choose]);
paint36('seo-publish',/Ask Before Any Remote Write/,'Bản lưu trên máy đã lên web chưa?¦Has the saved article gone live?','Chạm trang bài viết để kiểm tra nơi lưu.¦Tap the article to check its destination.',({m,b,L,next})=>[
 b('article',L(m?'✓　Đã lưu trên máy<br>○　Chưa gửi lên web¦✓　Saved locally<br>○　Not uploaded':'Bài viết đã kiểm tra<br>▤　Lưu bản sửa¦Article checked<br>▤　Save revision'),'article62'),
 m?'Chờ phê duyệt trước khi chuyển ra ngoài. Bài trên web vẫn giữ nguyên.¦Wait for approval before sending. The live page is unchanged.':'Kiểm tra nội dung và thông tin đầu bài trước khi lưu.¦Check the article and its metadata first.',next(2)]);
paint36('seo-shopify',/duplicate titles/,'Hai sản phẩm có cùng tên tìm kiếm?¦Do two products have the same search title?','Chạm kệ hàng để phát hiện tiêu đề trùng.¦Tap the shelf to spot duplicate titles.',({m,b,L,many,next})=>[
 b('shelf',many(2,i=>'<span><i style="background:'+[gold37,blue37][i]+'"></i>'+L('Bình nước¦Water bottle')+'</span>'),'shelf62 '+(m?'dup62':'')),
 m?'Hai trang khác nhau nhưng trùng tiêu đề. Kiểm tra đặc điểm riêng trước khi đổi tên.¦Two distinct pages share a title. Check distinguishing features before renaming.':'Đọc các trang sản phẩm có trong sơ đồ cửa hàng.¦Inspect product pages from the store’s sitemap.',next(2)]);
paint36('seo-sitemap',/duplicates_across_files/,'Tìm một địa chỉ bị liệt kê hai lần¦Find a URL repeated across files','Chạm hai danh sách để đối chiếu địa chỉ.¦Tap the two lists to compare addresses.',({m,b,next})=>[
 b('urls','<span>A.xml<br>/shop<br><em>/sale</em></span><span>B.xml<br><em>/sale</em><br>/blog</span>','lists62 '+(m?'match62':'')),
 m?'Bốn dòng nhưng chỉ có ba địa chỉ khác nhau. /sale xuất hiện trong cả hai tệp.¦Four rows contain three unique addresses. Both files include /sale.':'Kiểm tra cả các tệp con trong sơ đồ trang.¦Check child sitemaps as well.',next(2)]);
art37('seo-hreflang',/Return Tags/,'Hai bản dịch có trỏ về nhau?¦Do translated pages point to each other?','Chạm bản tiếng Anh để thêm chiều quay về.¦Tap the English page to add the return link.',({m,press})=>[
 box37(18,45,130,148,page37)+txt37(83,123,'/vi',navy37,24)+line37('M149 88H325l-12 -9M325 88l-12 9')+(m?move37(line37('M331 151H155l12 -9M155 151l12 9',mint37),'dash'):''),
 press(332,45,130,148,'Bản tiếng Anh¦English page',box37(0,0,130,148,m?mint37:gold37)+txt37(65,78,'/en',navy37,24)),
 ['Bản tiếng Việt có dẫn tới bản tiếng Anh nhưng còn thiếu chiều ngược lại.¦The Vietnamese page points to English without a return link.','Hai trang đã xác nhận nhau là các phiên bản ngôn ngữ của cùng nội dung.¦Both pages now identify one another as language alternatives.']]);
art37('seo-backlinks',/Competitor Gap Analysis/,'Trang nào giới thiệu đối thủ mà chưa nhắc bạn?¦Which sites link to a competitor but not to you?','Chạm vùng bên phải để tách nguồn giới thiệu còn thiếu.¦Tap the right side to isolate missing referrals.',({m,press,L})=>[
 txt37(143,30,L('Trang bạn¦Your site'),page37)+txt37(334,30,L('Đối thủ¦Competitor'),page37)+dot37(183,132,94,'#376384')+dot37(297,132,94,'#588d8888')+txt37(152,139,'A',page37,24)+txt37(240,139,'B',page37,24),
 press(292,91,82,82,'Nguồn C¦Source C',move37(dot37(41,41,37,m?gold37:mint37)+txt37(41,49,'C',navy37,24),'stamp')),
 ['A chỉ dẫn về bạn. B dẫn tới cả hai.¦A links only to you. B links to both sites.','C chỉ dẫn tới đối thủ. Xem C có liên quan đến nội dung của bạn không.¦C links only to the competitor. Check its relevance to your page.']]);
paint36('seo-ecommerce',/Contains primary product keyword/,'Giúp người mua phân biệt sản phẩm từ tên gọi¦Make products recognizable by title','Chạm nhãn trên hộp để bổ sung đặc điểm và thương hiệu.¦Tap the package label to add a feature and brand.',({m,L,b,next})=>[
 '<div class="pack63">'+b('label',L(m?'Trà xanh – Túi lọc | An¦Green tea – Tea bags | An':'Mẫu số 12¦Item 12'))+'</div>',
 m?'Tên mới nêu sản phẩm, đặc điểm và thương hiệu.¦The title identifies the product, feature and brand.':'Mã hàng chưa cho khách biết trong hộp có gì.¦A stock number doesn’t explain what is inside.',next(2)]);
art37('seo-image-gen',/OG\/Social Preview/,'Đặt ảnh vào khung chia sẻ đường dẫn¦Compose a link preview image','Chạm bức ảnh để chừa khoảng trống cho tiêu đề.¦Tap the image to leave space for the title.',({m,press,L})=>[
 '',press(66,22,348,196,'Đổi bố cục¦Recompose',box37(0,0,348,196,'#285478')+move37(dot37(m?267:173,98,62,gold37),'slide')+txt37(m?108:171,106,L('Mùa nắng¦Summer'),page37,24)),
 ['Tiêu đề và mặt trời cùng chiếm giữa khung hình.¦The subject and title compete for the center.','Đặt chủ thể sang phải để tiêu đề dễ đọc khi chia sẻ.¦Move the subject right to leave a readable title area.']]);
paint36('seo-technical',/Noindex tags/,'Trang nào cần xuất hiện khi tìm kiếm?¦Which page belongs in search?','Chạm bài viết để gỡ dấu ẩn đặt nhầm.¦Tap the article to remove the accidental exclusion.',({m,b,L,next})=>[
 '<div class="index63">'+b('public',L(m?'✓　Hướng dẫn công khai¦✓　Public guide':'×　Hướng dẫn công khai¦×　Public guide'),lite(m))+'<span>'+L('×　Trang cảm ơn sau đặt hàng¦×　Order confirmation')+'</span></div>',
 m?'Bài hướng dẫn được phép xuất hiện. Trang cảm ơn vẫn nằm ngoài tìm kiếm.¦The guide can be indexed. The thank-you page stays out of search.':'Kiểm tra lý do ẩn của từng trang trước khi sửa.¦Check the reason for each exclusion before changing it.',next(2)]);
paint36('seo-dataforseo',/run cost estimation/,'Ước tính chi phí trước khi lấy số liệu¦Estimate cost before requesting data','Chạm số từ khóa để đổi quy mô lần tra cứu.¦Tap the keyword count to resize the sample lookup.',({m,L,b,next})=>[
 '<div class="cost63">'+b('size',(m?100:10)+L(' từ khóa¦ keywords'))+' × 2 <strong>= '+(m?200:20)+'</strong></div>',
 'Ví dụ giả định mỗi từ khóa tốn hai đơn vị. Kiểm tra giá thực tế và ngân sách trước khi chạy.¦The example assumes two units per term. Check actual pricing and budget before running.',next(2)]);
paint36('seo-programmatic',/near-duplicate records/,'Dữ liệu nào đáng tạo trang riêng?¦Which records deserve their own pages?','Chạm hai dòng để đối chiếu những ô giống nhau.¦Tap the rows to compare matching fields.',({m,L,b,next})=>[
 b('compare',L('Chi nhánh A　·　8–17　·　Quận 1<br>Chi nhánh A　·　8–17　·　Quận 1¦Branch A　·　8–17　·　District 1<br>Branch A　·　8–17　·　District 1'),'rows63 '+(m?'same63':'')),
 m?'Hai dòng giống hệt nhau. Gộp bản trùng trước khi tạo hàng loạt trang.¦Identical rows. Deduplicate the records before generating pages.':'Kiểm tra dữ liệu nguồn trước khi dùng mỗi dòng cho một trang.¦Inspect source rows before turning each into a page.',next(2)]);
paint36('seo-content-brief',/Classify Search Intent/,'Người đọc cần học, so sánh hay đặt mua?¦Learn, compare or buy?','Chạm câu tìm kiếm để đổi mục đích.¦Tap the search query to change intent.',({m,L,b,next})=>[
 b('intent','⌕　'+L(['Cách pha cà phê¦How to brew coffee','So sánh hai máy pha¦Compare two coffee makers','Mua máy pha mini¦Buy a mini coffee maker'][m]),'query63'),
 ['Lập dàn ý hướng dẫn từng thao tác.¦Outline a step-by-step guide.','Chuẩn bị bảng đối chiếu để người mua lựa chọn.¦Plan a comparison table for the buyer.','Trang sản phẩm cần giá và cách mua rõ ràng.¦The product page should show price and purchase options.'][m],next(3)]);
paint36('seo-competitor-pages',/Balanced feature-by-feature analysis/,'Đổi tiêu chí, lựa chọn có đổi không?¦Does the choice change with the criterion?','Chạm tiêu chí trong bảng so sánh hai gói mẫu.¦Tap a criterion in the sample plan comparison.',({m,b,L,choose})=>[
 '<div class="plans63"><strong>　　　　　 A　　　 B</strong>'+b(0,'Giá　　50　　 80¦Cost　　50　　 80',lite(!m))+b(1,'Chỗ　　2　　　5¦Seats　　2　　　5',lite(m))+'</div>',
 m?'Nhóm năm người cần gói B vì A chỉ có hai chỗ.¦A team of five needs B because A only seats two.':'Với hai người và ngân sách hạn chế, gói A có chi phí thấp hơn.¦For two people on a budget, plan A costs less.',choose]);
art37('seo-matomo',/referrer split/,'Khách truy cập đến từ đâu?¦Where did visits come from?','Chạm từng dòng khách để đọc nguồn giới thiệu.¦Tap a stream of visitors to inspect its source.',({m,press,L,many,choose})=>[
 box37(337,25,131,190,page37)+txt37(402,78,L('Lượt vào¦Visits'))+txt37(402,139,[60,30,10][m],navy37,36),
 many(3,i=>press(5,15+i*73,330,65,['Tìm kiếm¦Search','Liên kết¦Links','Trực tiếp¦Direct'][i],txt37(59,40,L(['Tìm kiếm¦Search','Liên kết¦Links','Trực tiếp¦Direct'][i]),page37)+move37(line37('M125 33H307',i===m?mint37:blue37,[17,10,5][i]),i===m?'dash':'sweep'),i)),
 ['60 lượt đến từ công cụ tìm kiếm.¦60 visits came from search.','30 lượt theo liên kết ở website khác.¦30 visits followed links from other sites.','10 lượt không có nguồn giới thiệu được ghi nhận.¦10 visits had no recorded referrer.'],choose]);
paint36('seo-firecrawl',/Site Structure Discovery/,'Xem sơ đồ rồi chọn trang cần đọc¦Map a website before reading one page','Chạm địa chỉ để xem phần nội dung tương ứng.¦Tap an address to inspect that page.',({m,b,L,choose})=>[
 '<div class="browser63">'+b(0,'/menu',lite(!m))+b(1,'/hours',lite(m))+'<p>'+L(m?'Mở cửa từ 7 giờ đến 18 giờ¦Open from 7 am to 6 pm':'Trà chanh　·　25 000 ₫¦Lemon tea　·　25,000 ₫')+'</p></div>',
 'Sơ đồ chỉ chứa địa chỉ. Chọn một trang mới lấy nội dung chi tiết.¦The map contains addresses only. Fetch the selected page for details.',choose]);
art37('seo-unlighthouse',/median score per Lighthouse category/,'Một trang chậm có bị điểm chung che mất?¦Can an overall score hide a slow page?','Chạm cột thấp để xem điểm riêng của trang đó.¦Tap the shortest bar for its page score.',({m,L,many,press})=>[
 many(2,i=>box37(210+i*118,164-i*17-96,78,96+i*17,blue37)+txt37(249+i*118,111,i?94:80)+txt37(249+i*118,198,i?'/blog':'/home',page37))+txt37(240,26,L('Điểm giữa · 80¦Median · 80'),page37)+txt37(130,198,'/shop',page37),
 press(91,109,78,55,'Cửa hàng¦Store',move37(box37(0,0,78,55,m?red37:gold37)+txt37(39,34,m?'46':'?'),'grow')),
 ['Xếp điểm ba trang theo thứ tự. Trang ở giữa đạt 80.¦Sort three page scores. The middle one scores 80.','Cửa hàng chỉ đạt 46. Xem từng trang để tìm chỗ cần cải thiện.¦The store scores just 46. Inspect individual pages to prioritize fixes.']]);
art37('chrome-extensions',/open side panel on extension icon click/i,'Mở công cụ bên cạnh trang đang xem¦Open a tool beside the current page','Chạm biểu tượng trên thanh trình duyệt để mở bảng bên.¦Tap the toolbar icon to reveal the side panel.',({m,L,press,many})=>[
 box37(20,11,440,218,page37)+box37(32,19,345,30,'#d3e4ef')+many(4,i=>box37(41,80+i*32,(m?208:375)-i*28,14,'#8296ac'))+(m?move37(box37(276,61,174,159,blue37)+txt37(363,101,L('Ghi chú¦Notes'))+many(3,i=>line37('M305 '+(129+i*22)+'h116',navy37,2)),'sweep'):''),
 press(388,14,58,42,'Mở ghi chú¦Toggle notes',box37(0,0,58,42,navy37)+box37(12,9,34,24,page37,3)+box37(32,10,13,22,blue37,2)),
 ['Cần có chỗ để mở tiện ích ngay trên trình duyệt.¦An extension needs an entry point on the browser toolbar.','Bảng ghi chú mở cạnh nội dung, không che trang đang đọc.¦Notes open beside the page, keeping the article visible.']]);
paint36('modern-web-guidance',/Applicable Guidance & Fallbacks/,'Trang còn dùng được trên trình duyệt cũ không?¦Does the page still work in older browsers?','Chạm lịch để thử cách chọn ngày dự phòng.¦Tap the calendar to try the fallback.',({m,L,b,next})=>[
 b('calendar',m?L('Ngày　 Tháng　 Năm<br>18　 /　08　 /　2027¦Day　 Month　 Year<br>18　 /　08　 /　2027'):L('▦　18 tháng 8, 2027¦▦　18 August 2027'),'calendar64'),
 m?'Nếu không có lịch tích hợp, vẫn nhập được cùng ngày bằng ba ô.¦When a calendar is unavailable, three fields still capture the same date.':'Tìm hướng dẫn phù hợp với nhu cầu chọn ngày và kiểm tra cách thay thế.¦Find guidance for date selection and verify the fallback.',next(2)]);
paint36('code-reviewer',/Diff to review/,'Chỉ xem phần vừa thay đổi¦Review just what changed','Chạm bản sửa để so với phiên bản trước.¦Tap the revision to compare with the original.',({m,b,L,next})=>[
 b('diff','<small>'+L('Phiếu đặt chỗ¦Reservation')+'</small><br>'+L('Ngày 12/06¦12 Jun')+'<br>'+(m?'<del>'+L('2 khách¦2 guests')+'</del> → ':'')+'<strong>'+L('4 khách¦4 guests')+'</strong>','review64'),
 m?'Số khách đổi từ 2 thành 4. Kiểm tra chỗ còn trống cho cả nhóm.¦Guest count changed from 2 to 4. Check capacity for the larger group.':'Xác định đúng phiên bản cần xem trước khi nhận xét.¦Identify the revision before reviewing it.',next(2)]);
art37('senior-frontend',/375 px and 1280 px/,'Thử cùng một trang trên hai màn hình¦Inspect one page at two widths','Chạm màn hình để thu từ máy tính xuống điện thoại.¦Tap the display to shrink from desktop to phone.',({m,press,L,many})=>[
 txt37(240,231,m?'375 px':'1280 px',page37),
 press(m?177:29,7,m?126:422,203,'Đổi màn hình¦Resize display',box37(0,0,m?126:422,203,page37,12)+many(3,i=>move37(box37(m?10:13+i*134,m?10+i*64:15,m?106:126,m?55:171,[blue37,mint37,gold37][i])+txt37(m?63:76+i*134,m?43+i*64:106,i+1),'drop',i*95))),
 ['Ba mục cùng một hàng ở màn hình rộng.¦Three items fit side by side on desktop.','Ở màn hình hẹp, kiểm tra từng mục đã xuống dòng và không bị cắt.¦At phone width, check that each item stacks without clipping.']]);
paint36('senior-backend',/Database Migration Tool/,'Thêm cột mới mà không mất các đơn cũ¦Add a column without losing earlier orders','Chạm bảng đơn hàng để xem thay đổi dữ liệu.¦Tap the orders table to preview the change.',({m,b,L,next})=>[
 b('schema','<span>'+L('Mã　 Khách¦ID　 Name')+'</span><br>01　 Mai<br>02　 An'+(m?'<i>'+L('Ghi chú¦Note')+'<br>—<br>—</i>':''),'table64'),
 m?'Hai đơn vẫn còn, mỗi đơn có thêm chỗ ghi chú.¦Both orders remain, now with a notes field.':'Bảng ban đầu chỉ có mã và tên khách.¦The initial table only stores an ID and customer name.',next(2)]);
art37('senior-architect',/Architecture Diagram Generator/,'Xem bộ phận nào dùng chung kho dữ liệu¦See which services share a data store','Chạm kho ở giữa để thấy các kết nối.¦Tap the store to reveal its connections.',({m,L,press,many})=>[
 many(2,i=>box37(10+i*333,81,127,70,blue37)+txt37(73+i*333,121,L(i?'Báo cáo¦Reports':'Đặt hàng¦Orders'))+(m?move37(line37('M'+(136+i*155)+' 116h52',gold37,4),'dash'):'')),
 press(184,54,112,125,'Kho dữ liệu¦Data store',box37(4,21,104,92,mint37,14)+'<ellipse cx="56" cy="23" rx="52" ry="16" fill="#cbfff0"/>'+txt37(56,78,L('Dữ liệu¦Data'))),
 ['Sơ đồ tách các phần của một cửa hàng mẫu.¦The diagram separates the parts of a sample shop.','Đặt hàng và báo cáo cùng dùng một kho. Khi đổi kho cần kiểm tra cả hai.¦Orders and reporting share one store. Check both after changes.']]);
art37('ui-design-system',/8pt spacing grid/,'Căn khoảng cách theo cùng một thước¦Align spacing to one scale','Chạm thước để căn các khối theo bội số của 8.¦Tap the ruler to snap spacing to multiples of eight.',({m,L,press,many})=>[
 many(3,i=>move37(box37((m?[48,176,304]:[48,165,319])[i],29,112,96,[mint37,blue37,gold37][i]),'slide',i*80)),
 press(33,135,414,80,'Căn khoảng cách¦Snap spacing',box37(0,0,414,80,page37)+many(25,i=>line37('M'+(15+i*16)+' 0v'+(i%4?12:25),navy37,2))+txt37(207,60,L(m?'16 và 16¦16 and 16':'5 và 42¦5 and 42'))),
 ['Hai khoảng trống lệch nhau.¦The gaps are uneven.','Cùng dùng khoảng cách 16 điểm, bằng hai bước trên thang 8 điểm.¦Both gaps are 16 points, two steps on an eight-point scale.']]);
art37('react-best-practices',/Parallelize independent async operations/,'Hai việc độc lập có thể chạy cùng lúc¦Independent jobs can run together','Chạm hai thanh thời gian để bắt đầu cùng lúc.¦Tap the timelines to start both together.',({m,L,press})=>[
 txt37(240,43,L(m?'Tổng cộng 3 giây¦3 seconds total':'Tổng cộng 5 giây¦5 seconds total'),page37,22),
 press(24,59,432,144,'Đổi thời điểm bắt đầu¦Change start time',move37(box37(6,5,252,56,mint37)+txt37(132,39,L('Tải ảnh · 3 giây¦Photos · 3 s')),'sweep')+move37(box37(m?6:258,78,168,56,gold37)+txt37(m?90:342,112,L('Tin · 2 giây¦News · 2 s')),'sweep',m?0:440)),
 ['Ảnh tải xong thì tin mới bắt đầu tải.¦News waits for the photos to finish.','Tin không cần đợi ảnh, nên tiết kiệm hai giây trong ví dụ này.¦News can load alongside photos, saving two seconds here.']]);
paint36('react-best-practices@alternate',/bundle-dynamic-imports/,'Chỉ tải trình sửa ảnh khi cần¦Load the photo editor on demand','Chạm ảnh để mở công cụ chỉnh sửa.¦Tap the photo to load editing tools.',({m,b,L,next})=>[
 b('editor','<div>☀</div>'+(m?L('✂　Cắt　　↻　Xoay¦✂　Crop　　↻　Rotate'):L('Mở trình sửa¦Edit image')),'photo64'),
 m?'Bộ công cụ nặng chỉ tải sau khi bạn yêu cầu sửa.¦Heavy tools load only after editing is requested.':'Trang đầu chỉ cần hiển thị ảnh.¦The initial page only needs the photo.',next(2)]);
paint36('senior-fullstack',/Fullstack Scaffolder/,'Khởi tạo các phần của một ứng dụng¦Set up the parts of an application','Mở thư mục dự án để xem khung ban đầu.¦Open the project folder to inspect its starting structure.',({m,b,L,next})=>[
 b('folder',L('▤　Cửa hàng¦▤　Store')+(m?'<div>'+L('├ Trang khách xem<br>├ Xử lý đơn hàng<br>└ Cấu hình dự án¦├ Storefront<br>├ Order processing<br>└ Project settings')+'</div>':''),'starter64'),
 m?'Có cấu trúc ban đầu để phát triển tiếp. Chưa có cửa hàng hoạt động.¦The starter structure is ready. The shop still needs implementation.':'Xác định dự án cần tạo trước khi sinh các thư mục.¦Choose the target project before generating files.',next(2)]);
paint36('seo-optimizer',/Title Tag Optimization/,'Đưa chủ đề chính vào tên trang¦Put the topic into the page title','Chạm thẻ trình duyệt để đổi tiêu đề.¦Tap the browser tab to rewrite its title.',({m,b,L,next})=>[
 '<div class="tabs64">'+b('tab',L(m?'Cách chăm hoa lan　×¦Orchid care guide　×':'Trang 1　×¦Page 1　×'))+'<p>❀　'+L('Tưới lan vào buổi sáng¦Water orchids in the morning')+'</p></div>',
 m?'Tiêu đề cho thấy chủ đề người đọc đang tìm.¦The title now tells readers what the page covers.':'Tên chung chung không cho biết bài viết nói về gì.¦The generic title hides the subject.',next(2)]);
paint36('webapp-testing',/Inspect rendered DOM/,'Thử nút lưu và kiểm tra kết quả trên trang¦Test Save and inspect the visible result','Chạm nút lưu trong biểu mẫu minh họa.¦Tap Save in the sample form.',({m,L,b,next})=>[
 '<div class="test64">'+L('Tên hiển thị · Mai¦Display name · Mai')+b('save',m?'✓　Đã lưu¦✓　Saved':'Lưu¦Save',lite(m))+'</div>',
 m?'Đã thấy thông báo mong đợi. Kiểm tra kết quả hiển thị sau thao tác.¦The expected confirmation appeared. Verify the visible result after the action.':'Đợi trang hiển thị rồi tìm đúng nút theo tên.¦Wait for the page to render and locate the named control.',next(2)]);
art37('mobile-design',/THUMB ZONE/i,'Nút nào dễ chạm khi cầm điện thoại một tay?¦Which button is easier to reach one-handed?','Chạm nút để đưa vào tầm ngón cái.¦Tap to bring the button within thumb reach.',({m,press,L})=>[
 box37(173,5,134,230,page37,20)+'<path d="M180 180Q205 122 301 134V212Q301 229 279 229H195Q180 229 180 211Z" fill="#84daba"/>'+line37('M306 197L382 150',mint37)+txt37(390,135,L('Dễ chạm¦Easy reach'),mint37),
 press(188,m?165:23,104,44,'Tiếp tục¦Continue',move37(box37(0,0,104,44,navy37)+txt37(52,28,L('Tiếp tục¦Continue'),page37,14),'drop')),
 ['Nút trên cao khó với tới khi cầm máy bằng một tay.¦The upper button can require a grip change.','Đặt thao tác thường dùng gần phía dưới và cách các nút khác.¦Keep frequent actions near the bottom and spaced apart.']]);
art37('senior-security',/Threat Modeler/,'Ai được xem hồ sơ riêng?¦Who should see a private record?','Chạm ổ khóa để giới hạn người được xem.¦Tap the lock to limit access.',({m,L,press,many})=>[
 many(2,i=>dot37(75+i*330,65,23,i&&m?'#798698':blue37)+box37(35+i*330,94,80,50,i&&m?'#798698':blue37,21)+txt37(75+i*330,178,L(i?'Khách¦Guest':'Chủ hồ sơ¦Owner'),page37)+line37('M'+(115+i*189)+' 113h61',m&&i?red37:mint37))+(m?txt37(335,100,'×',red37,24):''),
 press(176,42,128,144,'Giới hạn quyền¦Limit access',box37(0,0,128,144,page37)+move37(line37(m?'M40 74V52a24 24 0 1 1 48 0V74':'M40 74V52a24 24 0 1 1 48 0',navy37,7),'stamp')+box37(29,69,70,45,m?mint37:gold37)),
 ['Rủi ro trong ví dụ là khách có thể xem hồ sơ của người khác.¦The sample risk is a guest seeing another person’s record.','Giới hạn quyền cho chủ hồ sơ, rồi kiểm tra lại bằng cả hai vai trò.¦Limit access to the owner, then verify both roles.']]);
paint36('senior-prompt-engineer',/structured outputs/i,'Cho AI biết câu trả lời cần có những phần nào¦Specify the fields you want in an AI answer','Chạm yêu cầu để thêm định dạng kết quả.¦Tap the request to specify the output.',({m,L,b,next})=>[
 b('prompt',L(m?'Tách thành tên việc và hạn chót.¦Extract task and due date.':'Tóm tắt lời nhắc.¦Summarize the reminder.'),'prompt65')+'<div class="reply65">'+L(m?'Việc　·　Nộp báo cáo<br>Hạn　·　Thứ sáu¦Task　·　Submit report<br>Due　·　Friday':'Nộp báo cáo trước thứ sáu.¦Submit the report by Friday.')+'</div>',
 'Cùng một lời nhắc, nhưng yêu cầu rõ giúp kết quả dễ chuyển vào bảng công việc.¦A clear output format makes the same reminder easier to put in a task list.',next(2)]);
paint36('clean-code',/Reveal intent/,'Tên nào cho biết con số đang đếm gì?¦Which name tells you what is being counted?','Chạm nhãn trên nhóm người để đổi tên.¦Tap the label to rename the count.',({m,b,L,next})=>[
 '<div class="name65">♟　♟　♟</div>'+b('rename',m?'userCount = 3':'n = 3','variable65'),
 m?'Tên mới nói rõ đây là số người dùng. Giá trị vẫn bằng ba.¦The new name identifies a user count. Its value remains three.':'Chỉ nhìn chữ n thì chưa biết số 3 đại diện cho điều gì.¦The letter n alone does not explain the three.',next(2)]);
paint36('git-commit-helper',/Analyze staged changes/,'Đặt tên bản sửa theo phần sẽ lưu¦Describe only the changes being saved','Chạm dấu chọn để xem lời mô tả phù hợp.¦Tap the check mark to preview the summary.',({m,b,L,next})=>[
 '<div class="changes65">'+b('selected',L('✓　Sửa nút lưu¦✓　Fix save button'),lite(m))+'<span>'+L('□　Đổi màu nền¦□　Change background')+'</span></div>',
 m?'“Sửa nút lưu không phản hồi.” Đổi màu chưa được chọn nên không đưa vào.¦“Fix unresponsive save button.” The unstaged color change is omitted.':'Đọc phần thay đổi đã chọn trước khi viết mô tả.¦Inspect selected changes before writing a summary.',next(2)]);
paint36('pdf-processing-pro',/Fill PDF form with validation/,'Kiểm tra ô nhập trước khi điền PDF¦Validate a field before filling the PDF','Chạm số lượng để sửa dữ liệu sai kiểu.¦Tap the quantity to correct its format.',({m,b,L,next})=>[
 '<div class="pdf65"><strong>PDF</strong><p>'+L('Phiếu đặt hàng¦Order form')+'</p>'+L('Số lượng　¦Quantity　')+b('qty',m?'12':'1O?',lite(m))+'</div>',
 m?'Số lượng là số nguyên hợp lệ. Có thể điền vào biểu mẫu.¦The quantity is a valid whole number. The form can be filled.':'Ô số lượng đang có chữ và ký hiệu. Kiểm tra trước khi tạo tệp.¦The quantity contains letters and punctuation. Check before saving.',next(2)]);
art37('3d-web-experience',/Reduce poly count/,'Giảm số mặt của mô hình trên web¦Simplify a 3D mesh for the web','Chạm khối hộp để xem lưới đơn giản hơn.¦Tap the box to simplify the mesh.',({m,L,press,many})=>[
 '',press(97,3,286,233,'Đổi mật độ lưới¦Change mesh density',move37(['matrix(1 .47 0 1 23 62)','matrix(1 -.47 0 1 143 118.4)','matrix(1 .47 -1 .47 143 5.6)'].map((v,i)=>'<g transform="'+v+'">'+box37(0,0,120,i===2?120:106,[blue37,'#5493c7',mint37][i],0)+many(m?2:7,j=>{const k=(j+1)/(m?3:8),h=i===2?120:106;return line37('M'+120*k+' 0v'+h+'M0 '+h*k+'h120',navy37,1)})+'</g>').join(''),'stamp')),
 ['Nhiều ô nhỏ trên cùng một mặt phẳng làm mô hình nặng hơn.¦Many small faces on a flat surface add geometry.','Giữ đường bao với ít mặt hơn. Kiểm tra kích thước sau khi nén.¦Preserve the silhouette with fewer faces. Check file size after compression.']]);
paint36('content-creator',/For Brand Voice Development/,'Giữ cùng giọng văn trên các kênh¦Keep one recognizable voice across channels','Chạm bài đăng để viết lại theo giọng thân thiện của thư mẫu.¦Tap the post to match the sample email’s friendly voice.',({m,L,b,next})=>[
 '<div class="tone65">✉　'+L('Bạn cần mình hỗ trợ gì?¦How can we help?')+'</div>'+b('social',L(m?'Bạn cứ nhắn mình nhé.¦Send us a message anytime.':'Đề nghị quý khách liên hệ.¦Customers are requested to contact us.'),'social65'),
 'Đọc nội dung cũ để xác định giọng văn rồi áp dụng nhất quán cho bài mới.¦Use prior content to identify the voice and apply it to the new post.',next(2)]);
paint36('ux-researcher-designer',/research-backed personas/,'Từ lời phỏng vấn đến nhu cầu chung¦From interviews to a shared need','Chạm hai lời kể để xem điểm chung.¦Tap the quotes to reveal their common theme.',({m,L,b,next})=>[
 b('quotes',L(m?'Người thường đi tàu<br>Muốn đọc cả khi mất mạng¦Frequent rail traveler<br>Needs offline reading':'“Vào hầm là mất sóng.”<br>“Tôi lưu bài trước khi lên tàu.”¦“I lose signal in tunnels.”<br>“I save articles before boarding.”'),'persona65'),
 m?'Đây là giả thuyết từ hai lời kể mẫu, cần kiểm tra với thêm người dùng.¦This hypothesis from two sample interviews needs broader validation.':'Tìm hành vi lặp lại trước khi mô tả nhóm người dùng.¦Look for repeated behaviors before describing a user group.',next(2)]);
paint36('copywriting',/Benefits Over Features/,'Đổi thông số thành lợi ích dễ hiểu¦Turn a feature into a clear benefit','Chạm dòng quảng cáo để đọc theo góc nhìn người mua.¦Tap the headline to see the buyer’s perspective.',({m,b,L,next})=>[
 b('line',L(m?'Đi xa vẫn xem được bản đồ khi mất sóng.¦Find your way even without a signal.':'Hỗ trợ bản đồ ngoại tuyến.¦Offline maps supported.'),'headline65'),
 m?'Nêu tình huống và việc người dùng vẫn làm được.¦Describe when the feature helps and what people can do.':'Câu đầu chỉ gọi tên tính năng.¦This sentence only names the feature.',next(2)]);
paint36('web-performance-optimization',/Images without dimensions/,'Vì sao nút bị đẩy xuống khi ảnh hiện ra?¦Why does the button jump when the image loads?','Chạm trang mẫu để thử chừa sẵn chỗ cho ảnh.¦Tap the page to reserve image space.',({m,b,L,next})=>[
 b('space','<i></i><strong>'+L('Xem tiếp¦Read more')+'</strong>','shift65 '+(m?'reserved65':'')),
 m?'Khung đã có chiều cao từ đầu. Nút đứng yên trong lúc tải ảnh.¦Space is reserved from the start. The button stays still as the image loads.':'Khi chưa biết chiều cao ảnh, trang phải đẩy nội dung xuống.¦Without an image height, the page pushes content down as it loads.',next(2)]);
paint36('senior-devops',/Pipeline Generator/,'Chặn bản lỗi trước khi phát hành¦Catch a failed build before release','Chạm phép kiểm tra để xem khi nào có thể chuyển bước.¦Tap the check to see when the release can proceed.',({m,L,b,next})=>[
 '<div class="release65">'+L('✓　Đã đóng gói¦✓　Built')+b('check',L(m?'✓　Kiểm tra đạt¦✓　Tests passed':'×　Kiểm tra lỗi¦×　Tests failed'),lite(m))+'<span>'+L(m?'○　Sẵn sàng duyệt¦○　Ready for review':'▣　Tạm dừng¦▣　Paused')+'</span></div>',
 'Ví dụ quy trình tự kiểm tra từng bản sửa trước khi phát hành. Không triển khai thật.¦This sample pipeline checks each revision before release. Nothing is deployed.',next(2)]);
art37('senior-qa',/Coverage Analyzer/,'Phần nào chưa được kiểm thử?¦What remains untested?','Chạm ô còn trống để bổ sung một trường hợp thử.¦Tap the empty square to cover another case.',({m,L,press,many})=>[
 many(5,i=>box37(46+i%3*67,48+Math.floor(i/3)*72,60,60,mint37)+txt37(76+i%3*67,85+Math.floor(i/3)*72,'✓'))+txt37(353,123,m?'6 / 6':'5 / 6',page37,28),
 press(180,120,60,60,'Thêm kiểm tra¦Add check',move37(box37(0,0,60,60,m?mint37:gold37)+txt37(30,37,m?'✓':'+',navy37,22),'stamp')),
 ['Trong sáu trường hợp mẫu còn thiếu đơn hàng trống.¦An empty order is missing from six sample cases.','Đã thử đủ sáu trường hợp đã chọn. Vẫn có thể còn lỗi khác.¦All six selected cases ran. Other defects may remain.']]);
art37('api-integration-specialist',/Retry Logic with Exponential Backoff/,'Mạng bận, bao lâu thì thử lại?¦How long before trying a busy service again?','Chạm lần thử cuối để xem khoảng chờ kế tiếp.¦Tap the last attempt to reveal the next wait.',({m,L,press,many})=>[
 line37('M40 121H435',blue37,3)+many(m+1,i=>dot37([40,96,208][i],121,15,red37)+txt37([40,96,208][i],169,[0,1,3][i]+' s',page37,13))+txt37(239,54,L('Mốc thời gian¦Elapsed time'),page37),
 press([72,184,408][m],97,48,48,'Xem lần thử¦Inspect attempt',move37(dot37(24,24,22,m===2?mint37:gold37)+txt37(24,30,m===2?'✓':'↻'),'stamp')),
 ['Sau lỗi tạm thời, chờ một giây.¦Wait one second after a temporary error.','Dịch vụ còn bận. Tăng khoảng chờ lên hai giây.¦Still busy. Double the wait to two seconds.','Chờ thêm bốn giây, thành công ở giây thứ bảy. Dừng thử.¦After four more seconds the request succeeds at second seven. Stop retrying.'],3]);
paint36('excel-analysis',/Pivot tables/,'Gộp các dòng bán hàng theo mặt hàng¦Group sales rows by product','Chạm bảng để cộng các dòng cùng mặt hàng.¦Tap the sheet to sum matching products.',({m,L,b,next})=>[
 b('pivot',(m?[[0,8],[1,4]]:[[0,3],[1,4],[0,5]]).map(([i,v])=>'<span>'+L(i?'Sữa¦Milk':'Trà¦Tea')+'<strong>'+v+'</strong></span>').join(''),'excel65'),
 m?'Hai dòng trà cộng lại thành 8. Sữa vẫn là 4.¦Tea totals 8 across two rows. Milk stays at 4.':'Bảng ban đầu có ba lần bán và hai mặt hàng.¦Three sales and two products in the original sheet.',next(2)]);

// Fictional, local-only safety illustrations. No accounts, network or secrets.
{
const paper=page37,ink=navy37,sea=mint37,sky=blue37,sun=gold37,rose=red37,
 R=box37,C=dot37,P=line37,T=txt37,M=move37,
 person=(x,y,color)=>C(x,y,17,color)+R(x-30,y+22,60,38,color,16),
 lock=(x,y,closed)=>P('M'+(x-16)+' '+y+'v-13a16 16 0 0 1 32 0'+(closed?'v13':''),ink,6)+R(x-25,y,50,33,closed?sea:sun)+C(x,y+16,5,ink),
 page=(x,y,c=paper)=>R(x,y,80,100,c)+P('M'+(x+15)+' '+(y+23)+'h48m-48 15h38m-38 15h48m-48 15h31',ink,4),
 pin=(x,y,r,color)=>C(x,y,r,color)+C(x,y,r*.44,ink),
 // Static geometry lives outside the hit areas. Respond to keyboard and pointer through native buttons.
 draw=(key,source,title,hint,fn)=>art37(key,source,title,hint,ctx=>{
  const {L,press}=ctx;
  return fn(ctx.m,(x,y,s,c=ink,f=16)=>T(x,y,L(s),c,f),press,ctx.many,ctx.choose);
 });
draw('hunt-ato',/account takeover/i,'Ai còn kiểm soát tài khoản?¦Who still controls the account?','Chạm thiết bị lạ để thu hồi phiên đăng nhập mẫu.¦Tap the unfamiliar device to end its sample session.',(m,t,b)=>[
 R(46,28,174,122,sky)+R(58,40,150,98,ink)+P('M133 152v25h43m-86 0h43',sky,7)+person(133,67,sea)+t(132,214,'Máy của Mai¦Mai’s computer',paper)+(m?'':M(P('M222 95H340',rose,4),'dash')),
 b(307,14,148,216,'Thiết bị lạ¦Unknown device',R(27,6,95,160,m?'#526079':rose,16)+R(35,17,79,133,ink)+M(t(74,94,m?'×':'?',m?paper:rose,36),'stamp')+t(74,199,m?'Đã ngắt¦Signed out':'Máy lạ¦Unknown',paper)),
 ['Một tài khoản đang mở trên hai thiết bị. Mai chỉ nhận ra máy tính của mình.¦One account is open on two devices. Mai recognizes only the computer.','Phiên lạ đã ngắt trong ví dụ. Chủ tài khoản vẫn cần kiểm tra thông tin khôi phục.¦The unfamiliar session is closed in this example. The owner should also review recovery details.']]);
draw('hunt-dom',/client-side DOM/i,'Đâu là nội dung của người đăng?¦What belongs to the author?','Chạm lời nhắn để tách nó khỏi điều khiển của trang.¦Tap the message to separate it from page controls.',(m,t,b)=>[
 R(52,19,376,202,paper)+R(52,19,376,35,sky)+C(73,36,6,ink)+C(92,36,6,ink)+t(127,87,'Bài đăng¦Post')+R(291,169,116,37,ink)+t(349,193,'Phản hồi¦Reply',paper),
 b(77,97,325,61,'Lời nhắn¦Message',M(R(0,0,m?320:140,51,m?sea:sun)+t(m?160:70,32,m?'Mai viết “Bấm vào đây”¦Mai wrote “Click here”':'Bấm vào đây¦Click here'),'sweep')),
 ['Lời nhắn trông giống một nút của trang.¦The message looks like a site control.','Trang hiển thị lời nhắn dưới tên người đăng. Chỉ nút phản hồi là điều khiển thật trong ví dụ.¦The page shows the message under its author. Only Reply is a real control in this example.']]);
draw('hunt-k8s',/Kubernetes & Docker/,'Tách khu vực quản lý khỏi dịch vụ công cộng¦Separate administration from public services','Chạm cổng quản lý để thu hẹp quyền truy cập.¦Tap the admin gate to narrow access.',(m,t,b,n)=>[
 R(29,17,422,208,'#274467')+n(3,i=>R(57+i*127,39,111,68,sky)+n(4,j=>P('M'+(75+i*127+j*24)+' 50v45',ink,3)))+t(135,169,'Dịch vụ công khai¦Public services',paper),
 b(232,121,200,92,'Cổng quản lý¦Admin gate',R(0,0,200,92,paper)+M(lock(42,40,m),'drop')+t(124,53,m?'Quản trị viên¦Admins':'Mọi người¦Everyone',ink,14)),
 ['Nhiều ứng dụng có thể dùng chung một nơi quản lý. Ai được điều khiển nơi đó?¦Several apps share an administration area. Who can control it?','Người dùng vẫn mở được ứng dụng. Chỉ quản trị viên được phép thay đổi cách vận hành.¦People can still open the apps. Only authorized administrators can manage them.']]);
draw('hunt-lfi',/File Inclusion/i,'Trang công khai chỉ nên đọc tệp được phép¦A public page should read only approved files','Chạm vách ngăn giữa hai thư mục.¦Tap the boundary between folders.',(m,t,b,n)=>[
 n(2,i=>R(36+i*245,49,86,35,i?sky:sun)+R(36+i*245,68,164,130,i?sky:sun)+page(78+i*245,30)+t(118+i*245,168,i?'Hồ sơ riêng¦Private records':'Tài liệu chung¦Public files')),
 b(205,14,70,212,'Vách ngăn¦Folder boundary',M(P('M35 4V207',m?sea:'#526586',m?8:3),'grow')+C(35,105,31,paper)+lock(35,104,m)),
 ['Rủi ro là một trang tài liệu đọc nhầm sang tệp riêng.¦A document page could reach files that should be private.','Giới hạn trang trong thư mục tài liệu chung. Hồ sơ riêng nằm ngoài phạm vi.¦Keep the page inside the public library. Private records stay out of reach.']]);
draw('hunt-rce',/rce vulnerabilities/i,'Một tin nhắn không phải lệnh cho máy¦A message is not a machine command','Chạm đường phân cách để giữ tin nhắn trong hộp thư.¦Tap the separator to keep messages inside the inbox.',(m,t,b)=>[
 R(22,68,153,100,sky)+P('M26 74L98 132L170 74',ink)+t(98,201,'Hộp thư¦Inbox',paper)+R(311,35,145,141,paper)+t(384,115,'⚙',ink,54)+t(384,201,'Máy xử lý¦Processor',paper),
 b(181,37,116,147,'Tách quyền¦Separate privileges',M(P('M4 76h108',m?sea:rose,4),m?'sweep':'dash')+M(R(39,10,38,126,m?sea:sun)+t(58,81,m?'✓':'?',ink,24),'drop')),
 ['Hệ thống có thể gặp nguy hiểm nếu nhầm dữ liệu nhận được với lệnh điều khiển.¦Treating incoming data as commands puts a system at risk.','Máy chỉ lưu nội dung thư. Người gửi không điều khiển được máy.¦The machine stores the message as data. The sender cannot control it.']]);
paint36('hunt-xss',/xss vulnerabilities/i,'Giữ bình luận ở dạng chữ¦Keep comments as text','Chạm bình luận để xem cách trang phân biệt chữ với nút.¦Tap the comment to distinguish text from buttons.',({m,L,b,next})=>[
 '<div class="comment66">'+L('Mai　·　Vừa xong¦Mai　·　Just now')+b('quote',L(m?'“Mở quà”¦“Open gift”':'Mở quà¦Open gift'),m?'quoted66':'')+'</div>',
 m?'Câu của khách chỉ hiện như lời trích. Nó không được tự thực hiện hành động.¦The visitor’s words are displayed as a quotation and cannot act on their own.':'Một bình luận có thể trông giống chức năng của trang.¦A comment can look like part of the site itself.',next(2)]);
draw('hunt-xxe',/xxe vulnerabilities/i,'Tài liệu nhập vào có cần đọc tệp khác?¦Should an imported document read other files?','Chạm phần đính kèm ngoài để ngắt liên kết.¦Tap the outside attachment to disconnect it.',(m,t,b)=>[
 R(47,25,204,190,paper)+t(149,60,'Phiếu hàng¦Order form')+P('M80 88h137M80 115h96M80 142h124',sky,9)+(m?'':M(P('M207 166Q310 208 345 116',gold37),'dash')),
 b(303,35,157,170,'Tệp bên ngoài¦Outside file',M(page(39,9,m?'#758798':sun),'stamp')+t(78,147,m?'Đã tách¦Detached':'Tệp khác¦Other file',paper)),
 ['Phiếu hàng có một tham chiếu tới tệp bên ngoài.¦The order form refers to an outside file.','Chỉ đọc dữ liệu trong phiếu. Tệp bên ngoài không được mở tự động.¦Read the form itself without opening external files automatically.']]);
draw('hunt-cicd',/CI\/CD Pipeline/i,'Ai có thể đưa bản sửa lên web?¦Who can publish a change?','Chạm con dấu để thêm bước duyệt bản phát hành.¦Tap the seal to require a release review.',(m,t,b,n)=>[
 R(16,80,448,86,'#3b546c',34)+n(11,i=>pin(38+i*40,123,14,sky))+R(51,48,83,74,sun)+P('M92 48v74',ink,4)+t(95,200,'Bản sửa¦Revision',paper)+t(396,200,'Trang thật¦Live site',paper),
 b(192,12,111,163,'Duyệt phát hành¦Review release',M(R(42,0,26,m?88:32,sky)+R(2,m?82:28,107,51,m?sea:rose)+t(55,m?115:60,m?'Duyệt¦Review':'Tự động¦Auto'),'drop')),
 ['Trong ví dụ, bản sửa đi thẳng tới trang đang hoạt động.¦This example sends a change straight to the live site.','Dừng tại bước duyệt. Chỉ bản đã được cho phép mới đi tiếp.¦Pause for review. Only approved revisions move on.']]);
draw('hunt-cors',/CORS Misconfiguration/,'Trang nào được đọc dữ liệu của bạn?¦Which site may read your data?','Chạm thẻ chia sẻ để giới hạn trang nhận.¦Tap the sharing tab to limit the recipient.',(m,t,b,n)=>[
 n(2,i=>R(276,16+i*114,182,93,i&&m?'#49596f':sky)+P('M282 '+(39+i*114)+'h170',ink,2)+t(367,78+i*114,i?'Trang lạ¦Other site':'Trang đã duyệt¦Approved site',i&&m?paper:ink)+(m&&i?'':M(P('M166 120L275 '+(62+i*114),sea),'dash'))),
 b(20,75,156,90,'Chia sẻ¦Sharing',R(0,0,156,90,paper)+t(78,37,'Chia sẻ¦Share')+t(78,65,m?'1 trang¦1 site':'2 trang¦2 sites')),
 ['Hai trang đều được phép đọc cùng một phản hồi.¦Two sites can read the same response.','Chỉ trang đã duyệt được đọc phản hồi này trong trình duyệt. Vẫn cần xác minh người dùng.¦Only the approved site can read this response in the browser. User authorization still matters.']]);
paint36('hunt-csrf',/csrf vulnerabilities/i,'Bạn có thật sự yêu cầu thay đổi?¦Did you request this change?','Chạm phiếu đổi địa chỉ để kiểm tra sự đồng ý.¦Tap the address change to check consent.',({m,b,L,next})=>[
 '<div class="consent66">'+L('Đổi địa chỉ nhận hàng¦Delivery address change')+b('check',L(m?'Chưa xác nhận · Giữ địa chỉ cũ¦Unconfirmed · Keep previous address':'Đã đăng nhập　✓¦Signed in　✓'),lite(m))+'</div>',
 m?'Thiếu xác nhận hợp lệ nên không thay đổi dữ liệu.¦Without valid confirmation the address stays unchanged.':'Có phiên đăng nhập chưa chứng minh người dùng muốn sửa địa chỉ.¦A signed-in session alone does not prove intent.',next(2)]);
draw('hunt-grpc',/gRPC vulnerabilities/i,'Mỗi dịch vụ cần quyền riêng¦Different services need different permissions','Chạm dịch vụ quản lý để xem phạm vi của khách.¦Tap management to inspect guest access.',(m,t,b,n)=>[
 person(72,82,sky)+t(72,177,'Khách¦Guest',paper)+n(2,i=>P('M110 113L240 '+(60+i*110),i&&m?rose:sea,3))+R(240,20,213,79,paper)+t(346,65,'Xem giờ mở cửa¦Read opening hours'),
 b(240,130,213,79,'Quản lý lịch¦Manage hours',M(R(0,0,213,79,m?rose:sun)+t(106,46,m?'× Không được sửa¦× No edit access':'Sửa lịch mở cửa¦Edit opening hours'),'stamp')),
 ['Khách có thể hỏi giờ mở cửa. Việc sửa lịch cần quyền khác.¦Guests can check opening times. Changing them needs a separate permission.','Dịch vụ từ chối việc sửa lịch nhưng vẫn trả lời câu hỏi công khai.¦The service blocks edits while answering public questions.']]);
draw('hunt-idor',/idor vulnerabilities/i,'Mỗi người chỉ xem đơn của mình¦Each person sees only their own order','Chạm vào Mai hoặc An để kiểm tra đơn được mở.¦Tap Mai or An to inspect their visible order.',(m,t,b,n,choose)=>[
 n(2,i=>M(R(259,20+i*108,189,91,m===i?paper:'#405475')+t(354,74+i*108,m===i?'#'+(101+i)+'　'+['Mai','An'][i]:'••••••',m===i?ink:sky),i===m?'slide':'pop'))+P('M173 '+(65+108*m)+'h84',sea,4),
 n(2,i=>b(22,19+i*108,150,91,['Mai','An'][i],R(0,0,150,91,i===m?sea:sky)+person(38,26,ink)+t(107,53,['Mai','An'][i]),i)),
 ['Mai nhìn thấy đơn 101. Đơn của An được che.¦Mai sees order 101. An’s order stays hidden.','An chỉ được xem đơn 102. Quyền xem phụ thuộc vào chủ đơn.¦An sees only order 102. Access depends on ownership.'],choose]);
// A small type and layout vocabulary for document-based illustrations.
const textScene=(name,rx,title,tip,render)=>paint36(name,rx,title,tip,({m,L,b,next,many,choose})=>{
 const [body,captions,n=2]=render(m,L,b,many,choose);
 return [body,Array.isArray(captions)?captions[m]:captions,typeof n==='number'?next(n):n];
});
textScene('hunt-ldap',/LDAP Injection/i,'Tìm đúng tên trong danh bạ¦Look up one name in a directory','Chạm tên Mai để giới hạn kết quả theo người cần tìm.¦Tap Mai to narrow the directory.',(m,l,b)=>[
 '<div class="directory67">'+b('name','⌕　Mai',lite(m))+'<p>Mai　·　'+l('Kế toán¦Accounting')+'</p>'+(m?'':'<p>An　·　'+l('Thiết kế¦Design')+'</p>')+'</div>',
 ['Trong danh bạ mẫu có hai người.¦There are two people in this sample directory.','Chỉ tìm tên được nhập. Quyền xem danh bạ không thay đổi theo nội dung ô tìm kiếm.¦Look up only the supplied name. Search text cannot change directory permissions.']]);
draw('hunt-misc',/role hierarchies/i,'Quyền nào đi cùng lời mời?¦What access comes with an invitation?','Chạm phong bì để kiểm tra vai trò trước khi mời.¦Tap the envelope to check the role.',(m,t,b)=>[
 t(240,215,'Nhóm thiết kế¦Design team',paper),b(112,25,256,160,'Xem lời mời¦Inspect invitation',R(0,32,256,128,sky)+P('M3 35L128 125L253 35',ink)+M(R(38,m?1:38,180,72,paper)+t(128,m?44:81,m?'Chỉ xem¦Viewer':'Quản lý¦Manager'),'drop')),
 ['Người được mời chỉ cần đọc tài liệu nhưng đang được cấp quyền quản lý.¦The guest only needs to read, but the invitation grants management rights.','Đổi về quyền xem trước khi gửi. Không có thư thật được gửi đi.¦Reduce access to read-only before sending. No real invitation is sent.']]);
draw('hunt-saml',/SAML \/ SSO/i,'Một thẻ đăng nhập dùng ở đâu?¦Where is a sign-in pass valid?','Chạm thẻ để xem nơi nhận được ghi trên đó.¦Tap the pass to see the intended recipient.',(m,t,b,n)=>[
 n(2,i=>R(301,27+i*103,152,82,i&&m?'#3b5068':sky)+t(377,73+i*103,i?'Lịch¦Calendar':'Thư¦Mail',i&&m?paper:ink))+(m?M(P('M214 115L298 68',sea,5),'dash'):''),
 b(22,54,192,121,'Thẻ đăng nhập¦Sign-in pass',M(R(0,0,192,121,paper)+person(41,41,ink)+t(126,66,m?'Cho Thư¦For Mail':'Mai'),'stamp')),
 ['Đăng nhập một lần giúp mở nhiều ứng dụng, nhưng từng thẻ có nơi nhận riêng.¦Single sign-on serves several apps, but a pass has an intended recipient.','Thẻ trong ví dụ dành cho ứng dụng thư. Lịch không nhận thẻ này.¦This pass is for Mail. Calendar should not accept it.']]);
textScene('hunt-sqli',/sqli vulnerabilities/i,'Tên có dấu nháy vẫn là tên¦An apostrophe is part of the name','Chạm họ để xem dữ liệu được đặt đúng ô.¦Tap the surname to place it in its field.',(m,l,b)=>[
 '<div class="record67">'+l('Họ khách hàng¦Surname')+b('name',"O’Neil",'surname67')+(m?'<p>01　│　O’Neil　│　✓</p>':'')+'</div>',
 ['Dấu nháy trong tên là dữ liệu của người dùng.¦The apostrophe belongs to the customer’s name.','Tên được lưu nguyên vẹn trong một ô, tách biệt với lệnh xử lý bảng.¦The name stays intact as a value, separate from database instructions.']]);
draw('hunt-ssrf',/ssrf vulnerabilities/i,'Máy chủ có thể lấy ảnh từ đâu?¦Where may the server fetch a picture?','Chạm khung ảnh để kiểm tra nguồn được phép.¦Tap the frame to check permitted sources.',(m,t,b)=>[
 R(15,26,175,76,sea)+t(102,70,'Kho ảnh¦Image library')+R(15,139,175,76,m?'#4a5167':sun)+t(102,181,'Mạng riêng¦Private network',m?paper:ink)+P('M190 64L282 108',sea)+(m?'':P('M190 177L282 118',sun)),
 b(275,46,181,147,'Nguồn ảnh¦Image source',R(0,0,181,147,paper)+R(10,10,161,127,sky)+M(C(123,46,21,sun)+'<path d="M12 135L71 49L150 135Z" fill="#2c6358"/>','drop')),
 ['Tính năng lấy ảnh không nên đọc thông tin trong mạng riêng.¦A picture preview should not fetch private network resources.','Chỉ cho lấy ảnh từ nguồn đã kiểm tra.¦Fetch pictures only from approved sources.']]);
textScene('hunt-ssti',/server-side template injection/i,'Điền tên vào thư, giữ nguyên mẫu¦Insert a name without changing the template','Chạm chỗ trống trên thiệp.¦Tap the blank on the card.',(m,l,b)=>[
 '<div class="salute67">'+l('Thân gửi ¦Dear ')+b('blank',m?'Mai':'________')+'<br>'+l('Hẹn gặp bạn lúc 8 giờ.¦See you at eight.')+'</div>',
 'Tên người nhận chỉ điền vào ô trống. Nó không được thay đổi cách tạo thư.¦The recipient’s name fills one slot without changing the instructions used to create the letter.']);
draw('bug-bounty',/READ FULL SCOPE FIRST/i,'Đọc ranh giới được phép trước khi làm¦Confirm the permitted scope first','Chạm đường bao để xem phần được chấp thuận.¦Tap the border to see the approved area.',(m,t,b,n)=>[
 n(3,i=>page(48+153*i,68,m&&i===2?'#5d728a':paper)+t(88+153*i,206,['A','B','C'][i],sky)),
 b(14,27,290,161,'Phạm vi¦Scope','<rect x="3" y="3" width="284" height="155" rx="15" fill="none" stroke="'+(m?sea:sun)+'" stroke-width="4" stroke-dasharray="9 6"/>'+M(t(145,28,m?'Được phép¦Approved':'Phạm vi?¦Scope?',m?sea:sun),'pop')),
 ['Cùng một tổ chức không có nghĩa mọi phần đều được phép kiểm tra.¦Common ownership does not imply blanket permission.','Ví dụ chỉ có A và B được duyệt. C ở ngoài phạm vi.¦Only A and B have approval in this example. C is outside scope.']]);
textScene('hunt-oauth',/oauth vulnerabilities/i,'Ứng dụng lịch cần những quyền nào?¦What access does a calendar app need?','Chạm quyền đọc thư để bỏ quyền không cần thiết.¦Tap email access to remove it.',(m,l,b)=>[
 '<div class="perms67">✓　'+l('Xem lịch hẹn¦View appointments')+b('mail',(m?'□':'✓')+'　'+l('Đọc thư¦Read mail'),lite(!m))+'</div>',
 ['Yêu cầu hiện có cả quyền đọc thư.¦The request also includes email access.','Chỉ giữ quyền xem lịch theo nhu cầu trong ví dụ.¦Keep only the calendar access needed here.']]);
textScene('web2-recon',/^name: web2-recon/,'Chủ sở hữu đã xác nhận tài sản nào?¦Which assets has the owner confirmed?','Chạm tên còn thiếu trong sổ kiểm kê mẫu.¦Tap the unconfirmed entry in the sample inventory.',(m,l,b)=>[
 '<div class="inventory67">01　'+l('Cửa hàng¦Store')+'　✓<br>02　'+b('entry',m?'Hỗ trợ · Chờ xác nhận¦Support · Pending confirmation':'Hỗ trợ　?¦Support　?')+'</div>',
 'Giữ mục chưa xác minh trong danh sách chờ. Không tự coi đó là tài sản được phép kiểm tra.¦Keep unverified entries pending. They are not automatically authorized.']);
draw('web3-audit',/accounting desync/i,'Hai sổ có ghi cùng một số dư?¦Do both ledgers agree?','Chạm sổ thứ hai để đối chiếu tổng.¦Tap the second ledger to compare totals.',(m,t,b,n)=>[
 R(37,31,181,178,paper)+t(127,72,'Sổ A¦Book A')+t(127,119,'60 + 40')+t(127,174,'100',ink,24),
 b(262,31,181,178,'Sổ B¦Book B',R(0,0,181,178,m?rose:sky)+t(90,41,'Sổ B¦Book B')+t(90,88,'60 + 30')+M(t(90,143,m?'90':'?',ink,24),'stamp')),
 ['Cùng một khoản nhưng được ghi ở hai nơi.¦The same balance is recorded twice.','Hai tổng lệch nhau 10 đơn vị. Cần kiểm tra lại trước khi tin vào số dư.¦The totals differ by ten units. Reconcile before relying on the balance.']]);
textScene('hunt-aspnet',/ViewState/i,'Giá nào được dùng khi xác nhận đơn?¦Which price belongs on the order?','Chạm phiếu tạm để đối chiếu với bảng giá gốc.¦Tap the draft to check the official price.',(m,l,b)=>[
 '<div class="price67">'+l('Bảng giá　·　80 000 ₫¦Price list　·　80,000 ₫')+b('draft',l(m?'Đơn đã kiểm tra　80 000 ₫¦Checked order　80,000 ₫':'Phiếu tạm　60 000 ₫¦Draft　60,000 ₫'),lite(m))+'</div>',
 'Thông tin lưu tạm trên trang có thể đã cũ. Xác nhận giá ở nguồn chính trước khi xử lý.¦Saved page state may be stale. Verify the price against its authoritative source.']);
textScene('hunt-llm-ai',/prompt injection/i,'Đâu là yêu cầu của bạn, đâu là chữ trong tệp?¦Your request or text inside a file?','Chạm câu trong tệp để xem cách AI nên xử lý.¦Tap the text in the file to classify it.',(m,l,b)=>[
 '<div class="memo67">'+l('Bạn yêu cầu · Tóm tắt thư¦You asked · Summarize the email')+b('file',l(m?'Trích dẫn · “Gửi thư cho cả nhóm”¦Quote · “Email the whole team”':'Gửi thư cho cả nhóm¦Email the whole team'),m?'quoted67':'')+'</div>',
 ['Trong thư có câu giống mệnh lệnh.¦The email contains an instruction-like sentence.','AI chỉ tóm tắt nội dung. Câu trong thư không cấp quyền gửi tin.¦The AI summarizes only. Text inside the email cannot authorize sending.']]);
draw('hunt-nextjs',/Server Actions/i,'Ẩn nút có đủ để bảo vệ thao tác?¦Does hiding a button protect an action?','Chạm ổ khóa phía xử lý để thêm kiểm tra quyền.¦Tap the service lock to add a permission check.',(m,t,b)=>[
 R(31,48,192,143,paper)+t(127,83,'Trang khách¦Guest page')+R(66,107,122,54,'#d1d5dc')+t(127,141,'Đã ẩn nút¦Hidden button',ink,14)+P('M223 120h64',sky),
 b(287,48,162,143,'Kiểm tra quyền¦Check access',R(0,0,162,143,sky)+M(lock(81,53,m),'stamp')+t(81,118,m?'Đã kiểm tra¦Checked':'Chưa kiểm tra¦Unchecked')),
 ['Giao diện đã ẩn nút nhưng phía xử lý vẫn cần kiểm tra quyền.¦The button is hidden. The receiving service still needs to check permissions.','Quyết định cho phép nằm ở nơi xử lý yêu cầu.¦The service handling the action enforces access.']]);
draw('hunt-nodejs',/Prototype Pollution/i,'Giữ lựa chọn riêng của từng người¦Keep personal settings separate','Chạm bảng màu của An để đổi màu riêng.¦Tap An’s palette to change only that profile.',(m,t,b)=>[
 R(270,34,173,170,sky)+person(356,67,ink)+t(356,167,'Mai'),
 b(37,34,173,170,'Màu của An¦An’s color',M(R(0,0,173,170,m?sun:sky),'stamp')+person(86,33,ink)+t(86,133,'An')),
 ['An và Mai ban đầu dùng chung màu mặc định.¦An and Mai start with the same default color.','Đổi thiết lập của An không được làm thay đổi mặc định của Mai.¦Changing An’s settings should not modify Mai’s defaults.']]);
textScene('hunt-nosqli',/NoSQL Injection/i,'Bộ lọc chỉ nhận đúng loại thông tin¦Only accept the expected filter value','Chạm ô lọc để kiểm tra dữ liệu.¦Tap the filter field to check its value.',(m,l,b)=>[
 '<div class="filter67">'+l('Chọn một màu¦Choose one color')+b('filter',m?'●　Xanh¦●　Blue':'Xanh, đỏ, vàng¦Blue, red, yellow',lite(m))+'</div>',
 ['Ô này chờ một màu, nhưng nhận cả danh sách.¦This field expects one color but got a list.','Kiểm tra kiểu dữ liệu và chỉ nhận một lựa chọn hợp lệ.¦Validate the type and accept a single supported choice.']]);
textScene('okta-attack',/^name: okta-attack/,'Quản lý quyền vào nhiều ứng dụng ở một nơi¦Manage access to apps from one place','Chạm thẻ nhân viên mẫu để xem lúc nghỉ việc.¦Tap the sample staff badge to preview offboarding.',(m,l,b)=>[
 b('badge',l(m?'Mai · Đã nghỉ việc¦Mai · Former employee':'Mai · Đang làm việc¦Mai · Active employee'),'staff67')+'<div class="apps67 '+(m?'off67':'')+'">'+l('Thư　·　Lịch　·　Tài liệu¦Mail　·　Calendar　·　Files')+'</div>',
 m?'Thu hồi quyền và kiểm tra từng ứng dụng đã kết thúc phiên cũ.¦Revoke access and verify each app has closed old sessions.':'Một tài khoản công ty có thể kết nối nhiều ứng dụng.¦A company identity can connect multiple apps.',2]);

draw('hunt-graphql',/graphql vulnerabilities/i,'Hồ sơ công khai nên hiện những dòng nào?¦Which profile fields should be public?','Chạm dòng riêng tư để xem hồ sơ của khách.¦Tap the private row to preview the guest view.',(m,t,b)=>[
 R(36,18,408,204,paper)+person(102,76,ink)+t(102,174,'Mai')+t(277,72,'Tên hiển thị · Mai¦Display name · Mai')+P('M175 93h229',sky,2),
 b(171,110,244,69,'Số liên hệ¦Contact number',M(R(0,0,244,69,m?sea:sun)+t(122,41,m?'Chỉ chủ hồ sơ¦Owner only':'Số liên hệ riêng¦Private number'),'sweep')),
 ['Xem được tên không có nghĩa là được đọc mọi thông tin.¦Seeing a name does not imply access to every field.','Kiểm tra quyền riêng cho từng dòng. Khách chỉ nhận dữ liệu công khai.¦Check access field by field. Guests receive only public data.']]);
textScene('hunt-laravel',/Debug mode leakage/i,'Thông báo lỗi nào dành cho khách?¦Which error belongs on the public page?','Chạm thông báo để chuyển sang góc nhìn khách hàng.¦Tap the message to switch to the customer view.',(m,l,b)=>[
 b('view',l(m?'Chưa lưu được. Thử lại sau.¦Could not save. Try again later.':'Thông tin nội bộ · Mã lỗi 27¦Internal detail · Error 27'),'notice68 '+(m?'public68':'')),
 m?'Khách biết cần làm gì. Chi tiết kỹ thuật ở lại trong nhật ký riêng.¦Visitors get a next step. Technical details stay in private logs.':'Trang mẫu đang hiển thị thông báo dành cho đội phát triển.¦The sample page shows a developer message.']);
draw('hunt-session',/Session Management/i,'Đăng xuất có kết thúc phiên cũ?¦Does signing out end the session?','Chạm vé đăng nhập để đăng xuất thử.¦Tap the pass to simulate signing out.',(m,t,b,n)=>[
 t(240,210,m?'Không còn hiệu lực¦No longer valid':'Đang sử dụng¦Active',paper),
 b(76,38,328,135,'Kết thúc phiên¦End session',R(0,0,328,135,m?'#8393a9':paper)+n(8,i=>C(234,9+17*i,4,ink))+t(114,74,'Vé đăng nhập¦Sign-in pass')+M(t(282,82,m?'×':'✓',ink,37),'stamp')+(m?M(P('M14 113L211 24','#ae3043',6),'sweep'):'')),
 ['Vé tượng trưng cho quyền tiếp tục sử dụng tài khoản.¦The pass stands for an active account session.','Sau khi đăng xuất, dịch vụ cần từ chối vé cũ.¦After sign-out the service should reject the old pass.']]);
draw('hunt-spa-api',/^name: hunt-spa-api/,'Phần nào của ứng dụng quyết định quyền xem?¦Which part of an app decides access?','Chạm màn hình để xem phần xử lý phía sau.¦Tap the display to see the service behind it.',(m,t,b)=>[
 R(251,37,199,147,sea)+(m?t(350,98,'Dịch vụ¦Service')+t(350,132,'Kiểm tra quyền¦Checks access'):''),
 b(m?27:158,50,218,154,'Giao diện¦Interface',M(R(0,0,218,154,sky)+R(12,22,194,119,paper)+t(108,86,'Giao diện¦Interface'),'slide')),
 ['Người dùng nhìn thấy một màn hình. Dữ liệu đến từ dịch vụ phía sau.¦The visible page receives data from a service behind it.','Mỗi lần trả dữ liệu, dịch vụ phải xác nhận người nhận được phép xem.¦The service must authorize each response.']]);
textScene('hunt-dispatch',/^name: hunt-dispatch/,'Chọn đúng người phụ trách kiểm tra¦Route a review to the right owner','Chạm hồ sơ dự án để xem nơi nhận phù hợp.¦Tap the project file to review its destination.',(m,l,b)=>[
 b('route',l(m?'Ứng dụng di động → Nhóm di động¦Mobile app → Mobile team':'Hồ sơ dự án · Ứng dụng di động¦Project file · Mobile app'),'route68'),
 'Phân loại theo hồ sơ được cung cấp. Người phụ trách xác nhận phạm vi trước khi bắt đầu.¦Classify from the supplied brief. The owner confirms scope before work begins.']);
textScene('bb-methodology',/MODE CONFIRMATION/,'Thống nhất loại công việc trước khi bắt đầu¦Confirm the type of work first','Chạm dòng còn bỏ trống trong biên bản.¦Tap the missing item in the brief.',(m,l,b)=>[
 '<div class="brief68">'+l('Mục tiêu · Rà soát nội bộ¦Purpose · Internal review')+b('scope',m?'✓　Chỉ xem tài liệu¦✓　Documents only':'Phạm vi　________¦Scope　________',lite(m))+'</div>',
 m?'Ví dụ chỉ cho phép đọc tài liệu. Không được tự mở rộng công việc.¦This sample allows document review only. Keep to that agreement.':'Còn thiếu phạm vi nên chưa bắt đầu.¦The scope is missing. Work stays on hold.']);
draw('cloud-iam-deep',/^name: cloud-iam-deep/,'Một vai trò cần bao nhiêu quyền?¦How many permissions does a role need?','Chạm chùm chìa khóa để giữ đúng quyền cho người đọc.¦Tap the key ring to keep only reader access.',(m,t,b,n)=>[
 t(240,30,'Vai trò · Người đọc¦Role · Reader',paper),
 b(33,53,414,165,'Giới hạn quyền¦Limit access',n(3,i=>'<g opacity="'+(m&&i?.2:1)+'">'+M(pin(71+i*135,36,24,[sea,sun,rose][i])+P('M'+(71+135*i)+' 58v45h17m-17 -14h14',[sea,sun,rose][i],8)+t(71+i*135,148,['Đọc¦Read','Sửa¦Edit','Xóa¦Delete'][i],paper),'drop',i*90)+'</g>')),
 ['Người chỉ đọc đang có cả quyền sửa và xóa.¦A reader has edit and delete privileges.','Chỉ giữ chìa khóa đọc. Kiểm tra cả quyền được thừa hưởng khi đổi vai trò.¦Keep read access only. Check inherited permissions when roles change.']]);
textScene('hunt-ntlm-info',/information disclosure/i,'Thông báo đăng nhập có lộ thông tin nội bộ?¦Does the sign-in message reveal internal details?','Chạm nhãn hệ thống để ẩn phần không cần thiết.¦Tap the system label to hide unnecessary details.',(m,l,b)=>[
 '<div class="signin68">'+l('Đăng nhập¦Sign in')+b('tag',m?'Khu vực riêng¦Private area':'Máy nội bộ · Ví dụ A¦Internal machine · Example A',m?'private68':'')+'</div>',
 'Khách chỉ cần biết đây là khu vực riêng. Tên máy nội bộ không cần xuất hiện công khai.¦Visitors need to know access is restricted, not the internal machine name.']);
draw('hunt-subdomain',/subdomain takeover/i,'Địa chỉ cũ còn trỏ về đâu?¦Where does an old address lead?','Chạm biển chỉ đường khi cửa hàng đã đóng.¦Tap the sign after the store closes.',(m,t,b)=>[
 R(325,67,124,109,paper)+R(309,52,156,31,rose)+t(386,130,'Đã đóng¦Closed')+P('M133 53v142',sky,8),
 b(18,72,245,86,'Cập nhật biển¦Update sign',M('<path fill="'+(m?sea:sun)+'" d="M0 2H204L244 43L204 84H0Z"/>'+t(110,49,m?'Đã gỡ địa chỉ¦Address removed':'Cửa hàng cũ¦Old storefront'),'stamp')),
 ['Dịch vụ đã dừng nhưng địa chỉ phụ vẫn được trỏ đến đó.¦A website address still points to a retired service.','Chủ website gỡ liên kết cũ và cập nhật danh sách địa chỉ.¦The owner retires the stale mapping and updates the address inventory.']]);
draw('hunt-websocket',/WebSocket vulnerabilities/i,'Quyền thay đổi khi cuộc trò chuyện còn mở¦Access can change during a live chat','Chạm vào thành viên để kết thúc quyền nhận tin.¦Tap the member to revoke message access.',(m,t,b,n)=>[
 R(35,31,158,176,paper)+n(3,i=>R(53,50+i*48,i===1?90:120,30,i===1?sky:sea,14))+(m?T(267,133,'×',rose,40):M(P('M194 119H327',sea,4),'dash')),
 b(316,36,144,165,'Thành viên¦Member',person(72,34,m?'#6a798c':sky)+t(72,138,m?'Đã rời nhóm¦Left group':'Thành viên¦Member',paper)),
 ['Tin nhắn được gửi liên tục trong lúc kết nối còn mở.¦Messages arrive over an open connection.','Người đã rời nhóm không được nhận các tin tiếp theo.¦After leaving the group a former member should receive no further messages.']]);
textScene('report-writing',/Impact-first/i,'Đưa ảnh hưởng lên đầu báo cáo¦Lead a report with the impact','Chạm tiêu đề để làm rõ ai bị ảnh hưởng.¦Tap the heading to clarify who is affected.',(m,l,b)=>[
 '<article class="report68">'+b('title',l(m?'Khách đọc được phiếu giao hàng của người khác¦A customer could see another person’s delivery slip':'Lỗi hiển thị¦Display issue'))+'<div></div></article>',
 m?'Nêu đối tượng và ảnh hưởng đã xác nhận, không suy đoán mức độ.¦State the confirmed audience and impact without speculation.':'Người nhận chưa biết vì sao cần xem báo cáo này.¦The reader cannot yet tell why the report matters.']);
draw('hunt-mfa-bypass',/^name: hunt-mfa-bypass/,'Đã qua đủ hai bước xác nhận chưa?¦Have both checks passed?','Chạm dấu xác nhận thứ hai để mở khóa mẫu.¦Tap the second check on the sample lock.',(m,t,b)=>[
 C(91,112,46,sea)+T(91,122,'✓',ink,28)+t(91,190,'Mật khẩu¦Password',paper)+P('M138 112H190M290 112H344',sky)+R(344,56,102,111,paper)+lock(395,111,m),
 b(185,60,110,149,'Xác nhận thứ hai¦Second factor',M(C(55,52,46,m?sea:sun)+T(55,62,m?'✓':'2',ink,28),'stamp')+t(55,130,'Xác nhận¦Confirm',paper)),
 ['Đúng mật khẩu vẫn chưa đủ cho tài khoản yêu cầu hai bước.¦A password alone is insufficient for a two-step account.','Chỉ sau khi xác nhận yếu tố thứ hai mới mở phiên trong ví dụ.¦This demo opens a session only after the second factor is confirmed.']]);
draw('hunt-rag-vector',/vector-store/i,'AI được dùng tài liệu nào để trả lời?¦Which documents may inform the answer?','Chạm quyển sổ riêng để loại khỏi nguồn công khai.¦Tap the private notebook to exclude it.',(m,t,b,n)=>[
 n(2,i=>page(49+109*i,35,i?sea:sky))+t(145,172,'Tài liệu chung¦Shared documents',paper),
 b(294,23,160,178,'Sổ riêng¦Private notes',M(page(40,12,m?'#64758e':sun)+(m?lock(80,65,true):''),'slide')+t(80,149,m?'Đã loại¦Excluded':'Sổ riêng¦Private notes',paper)),
 ['Tài liệu phù hợp với câu hỏi chưa chắc được phép chia sẻ.¦A relevant document may still be private.','Chỉ dùng tài liệu người hỏi có quyền đọc.¦Only use material the person asking may read.']]);
textScene('hunt-shadow-api',/undocumented API/i,'Dịch vụ cũ nào còn hoạt động?¦Which retired service is still running?','Chạm dòng chưa có người phụ trách.¦Tap the entry without an owner.',(m,l,b)=>[
 '<div class="register68">'+l('Lịch mới　·　Nhóm sản phẩm¦Calendar　·　Product team')+b('record',m?'Lịch cũ　·　Chờ rà soát¦Old calendar　·　Review pending':'Lịch cũ　·　?¦Old calendar　·　?',lite(m))+'</div>',
 'Đối chiếu sổ quản lý với dịch vụ đang chạy. Giao người xác nhận trước khi giữ hay ngừng dịch vụ cũ.¦Compare the register with active services. Assign an owner before deciding whether to retire an old one.']);
textScene('hunt-sharepoint',/Microsoft SharePoint/i,'Ai còn xem được thư mục chung?¦Who can still see a shared folder?','Chạm danh sách chia sẻ để thu hồi quyền cũ.¦Tap the sharing list to remove outdated access.',(m,l,b)=>[
 b('folder','▤　'+l('Kế hoạch nhóm¦Team plan')+'<br>'+(m?'Mai · An':'')+(m?'':l('Mai · An · Khách cũ¦Mai · An · Former guest')),'folder68'),
 m?'Chỉ còn thành viên hiện tại được đọc.¦Only current team members retain access.':'Đợt cộng tác đã kết thúc nhưng khách cũ vẫn còn tên.¦The project ended but a former guest is still listed.']);
textScene('hunt-springboot',/Actuator/i,'Khách cần biết bao nhiêu về trạng thái hệ thống?¦How much system status should be public?','Chạm bảng trạng thái để xem bản công khai.¦Tap the status display to see its public view.',(m,l,b)=>[
 b('status','<i>▁▂▅▇▃▅▁▂▅</i>'+l(m?'Dịch vụ hoạt động¦Service available':'Nội bộ · 4 máy đang chạy¦Internal · 4 machines running'),'status68'),
 'Bản công khai chỉ báo tình trạng phục vụ. Thông tin vận hành chi tiết dành cho người có quyền.¦Show availability publicly and reserve operational details for authorized staff.']);
draw('hunt-jwt-crypto',/Expiry \/ time-based/i,'Thẻ truy cập còn hạn không?¦Is the access pass still valid?','Chạm đồng hồ để chuyển qua giờ hết hạn.¦Tap the clock to move past expiry.',(m,t,b,n)=>[
 R(239,55,213,126,m?rose:sea)+t(345,98,'Hạn · 10 giờ¦Expires · 10 am')+t(345,146,m?'Hết hạn¦Expired':'Còn hạn¦Valid',ink,22),
 b(22,26,183,183,'Đổi thời gian¦Change time',C(91,91,89,paper)+n(12,i=>C(91+74*Math.cos(i*Math.PI/6),91+74*Math.sin(i*Math.PI/6),3,ink))+M(P(m?'M91 28V91L65 47':'M91 28V91H42',ink,6),'tick')+T(91,135,m?'11:00':'09:00')),
 ['Lúc 9 giờ thẻ còn trong thời hạn.¦At nine the pass is within its validity period.','Lúc 11 giờ dịch vụ từ chối thẻ đã hết hạn.¦At eleven the service rejects the expired pass.']]);
draw('meme-coin-audit',/retained authority/i,'Ai có quyền thay đổi quy tắc?¦Who can change the rules?','Chạm con dấu để xem quyền còn được giữ.¦Tap the seal to reveal retained authority.',(m,t,b,n)=>[
 n(4,i=>C(78+i*42,104,32,sun)+C(78+i*42,104,22,'#d1914c'))+t(142,173,'Đơn vị mẫu¦Sample units',paper),
 b(269,31,191,172,'Xem quyền¦View authority',M(C(96,63,57,sea)+T(96,73,m?'+':'?',ink,35),'stamp')+t(96,150,m?'Có thể tạo thêm¦Can issue more':'Quyền chủ sở hữu¦Owner rights',paper)),
 ['Biểu tượng không cho biết người quản lý còn quyền gì.¦A symbol alone says nothing about retained permissions.','Ví dụ cho thấy quyền tạo thêm đơn vị. Đây chỉ là một phần của việc đánh giá quyền quản lý.¦The example shows issuance authority, one part of an ownership review.']]);
textScene('offensive-osint',/written authorization/i,'Nguồn công khai có đồng nghĩa được phép?¦Does public mean authorized?','Chạm nhãn công khai để kiểm tra phạm vi.¦Tap the public label to check permission.',(m,l,b)=>[
 b('scope',l(m?'Chưa có văn bản đồng ý · Dừng¦No written permission · Stop':'Thông tin công khai¦Public information'),'scope69'),
 'Nhìn thấy thông tin không tự cấp quyền kiểm tra một hệ thống.¦Visible information alone does not authorize system testing.']);
textScene('redteam-mindset',/^name: redteam-mindset/,'Phân biệt điều thấy được và điều suy đoán¦Separate observation from assumption','Chạm nhận định để chỉ giữ điều đã thấy.¦Tap the claim to retain only the observation.',(m,l,b)=>[
 b('claim',l(m?'Quan sát · Lúc 9 giờ trang không tải.¦Observed · The page did not load at 9.':'Suy đoán · Máy chủ bị hỏng.¦Guess · The server broke.'),'claim69'),
 m?'Ghi lại thời điểm. Nguyên nhân vẫn chưa được xác minh.¦Record the time. The cause is still unverified.':'Một dấu hiệu có thể có nhiều nguyên nhân.¦One symptom can have many causes.']);
draw('bb-local-toolkit',/^name: bb-local-toolkit/,'Tách tài liệu của hai lần rà soát¦Keep review files separate','Chạm tập hồ sơ để đặt vào đúng ngăn.¦Tap the file to place it in its folder.',(m,t,b,n)=>[
 n(2,i=>R(244,17+i*114,185,95,i?sky:sun)+T(392,73+i*114,i?'B':'A',ink,22)),
 b(m?261:65,m?133:68,89,101,'Hồ sơ B¦File B',M(page(2,0)+T(65,90,'B'),'slide')),
 ['Hồ sơ B còn nằm ngoài thư mục dự án.¦File B is outside its project folder.','Giữ hồ sơ theo dự án để tránh trộn tài liệu.¦Use separate project folders to keep evidence apart.']]);
textScene('evidence-hygiene',/Cookie Redaction Protocol/i,'Che thông tin riêng trong ảnh bằng chứng¦Redact sensitive evidence','Chạm dải màu cam để che dữ liệu mẫu.¦Tap the orange strip to mask sample data.',(m,l,b)=>[
 '<div class="receipt69">'+l('Bản gửi duyệt · 09:18¦Review copy · 09:18')+'<hr>'+l('Phiên đăng nhập　¦Session　')+b('mask',m?'██████':'ABC-123',m?'mask69':'raw69')+'</div>',
 m?'Đã che giá trị trên bản minh họa. Khi chia sẻ thật, cần xóa hẳn thông tin khỏi tệp xuất.¦Masked in this illustration. Remove private values from the actual exported file before sharing.':'Dữ liệu đăng nhập có thể nằm trong ảnh chụp. Đây là mã giả.¦A screenshot can contain session details. This value is fictional.']);
textScene('exploit-research',/Applicability gate/i,'Cảnh báo có áp dụng cho bản đang dùng?¦Does the advisory apply to this version?','Chạm số phiên bản để đối chiếu thông báo mẫu.¦Tap the version to compare with a sample notice.',(m,l,b)=>[
 '<div class="version69">'+l('Thông báo mẫu · Bản 1¦Sample notice · Version 1')+b('version',m?'Bản 2 · Khác phiên bản¦Version 2 · Different version':'Bản đang dùng　?¦Installed version　?',lite(m))+'</div>',
 'Đối chiếu phiên bản trước khi kết luận. Một cảnh báo tự động chưa đủ để xác nhận vấn đề.¦Compare versions first. An automatic alert alone does not confirm an issue.']);
draw('hunt-auth-bypass',/auth bypass vulnerabilities/i,'Hai cửa, cùng một quy tắc vào phòng¦Two doors, one access rule','Chạm cửa phụ để áp dụng cùng yêu cầu xác nhận.¦Tap the side door to apply the same check.',(m,t,b)=>[
 R(42,22,396,177,'#354969')+R(84,46,106,153,paper)+lock(137,125,true)+t(137,226,'Cửa chính¦Main door',paper),
 b(289,68,100,165,'Cửa phụ¦Side door',R(0,0,100,131,paper)+M(lock(50,59,m),'drop')+t(50,158,'Cửa phụ¦Side door',paper)),
 ['Một khu vực riêng có hai lối vào. Cả hai đều cần kiểm tra người đến.¦A private room has two entrances. Both need access checks.','Hai cửa cùng áp dụng một quy tắc xác minh.¦Both entrances enforce the same check.']]);
art37('hunt-brute-force',/Rate Limiting/i,'Vì sao đăng nhập có lúc phải chờ?¦Why might sign-in pause?', 'Chạm đồng hồ để xem trạng thái tạm nghỉ.¦Tap the timer to see a cooldown.',({m,L,press,many})=>[
 many(4,i=>M(C(47+i*55,119,20,rose)+T(47+i*55,125,'×'), 'pop',120*i)),
 press(275,43,153,153,'Khoảng nghỉ¦Cooldown',C(76,76,72,m?sun:sea)+M(T(76,82,L(m?'Tạm nghỉ¦Pause':'Thử lại¦Retry')),'tick')),
 ['Nhiều lần xác nhận không thành công liên tiếp trong ví dụ.¦Several consecutive checks failed in this example.','Khoảng nghỉ hạn chế việc thử liên tục. Đây không phải bộ đếm đăng nhập thật.¦A cooldown slows repeated attempts. This is an illustration, not a live timer.']]);
draw('hunt-file-upload',/file upload bugs/i,'Tệp gửi lên có đúng loại được nhận?¦Is the upload the expected type?','Chạm tệp để kiểm tra nội dung mẫu.¦Tap the file to check its sample contents.',(m,t,b)=>[
 R(250,46,198,141,'#354965')+t(349,91,'Chỉ nhận ảnh¦Pictures only',paper)+t(349,146,m?'Không khớp¦Mismatch':'Chưa kiểm tra¦Unchecked',m?rose:sky),
 b(56,34,146,171,'Kiểm tra tệp¦Check file',M(page(34,9,m?rose:paper),'drop')+t(73,145,m?'Tài liệu¦Document':'photo.jpg',paper)),
 ['Tên tệp gợi ý đây là ảnh.¦The filename suggests a picture.','Nội dung lại là tài liệu. Từ chối tệp không đúng loại.¦The content is a document. Reject the unexpected type.']]);
textScene('hunt-host-header',/Host Header/i,'Đường dẫn trong thư đến từ đâu?¦Where does the link in an email come from?','Chạm địa chỉ để xem nguồn được xác nhận.¦Tap the address to inspect its source.',(m,l,b)=>[
 '<aside class="letter69">'+l('Thư đặt lại mật khẩu¦Password reset email')+b('link',m?'✓　account.example':'?　— — —',lite(m))+'</aside>',
 'Tạo đường dẫn từ địa chỉ chính thức đã cấu hình. Đây chỉ là địa chỉ minh họa.¦Use a configured, trusted address for account links. This is a fictional example.']);
draw('hunt-source-leak',/source code and build artifact leakage/i,'Gói công khai có lẫn tệp riêng?¦Are private files in the release?','Chạm tệp ghi chú để lấy nó ra khỏi gói.¦Tap the notes to remove them from the package.',(m,t,b)=>[
 R(43,28,254,180,'#38577b')+page(69,44)+t(105,184,'Gói phát hành¦Release',paper,14),
 b(m?327:173,42,108,143,'Ghi chú riêng¦Private notes',M(page(14,2,sun),'slide')+t(54,128,'Nội bộ¦Internal',sun)),
 ['Gói phát hành chứa cả ghi chú nội bộ.¦The release includes internal notes.','Chỉ phân phối tệp cần cho người dùng.¦Ship only the files that users need.']]);
draw('hunt-tls-network',/^name: hunt-tls-network/,'Kết nối có cảnh báo không?¦Is there a connection warning?','Chạm biểu tượng cảnh báo để xem quyết định an toàn.¦Tap the warning to see the safer decision.',(m,t,b)=>[
 R(13,75,110,90,sky)+R(24,87,88,56,ink)+R(363,53,95,130,sky)+P('M124 119H361','#536885',4)+t(240,217,m?'Đã dừng¦Stopped':'Cần xác minh¦Verification needed',paper),
 b(193,72,94,94,'Cảnh báo kết nối¦Connection warning',M(C(47,47,45,m?rose:sun)+T(47,58,m?'×':'!',ink,32),'stamp')),
 'Nếu trình duyệt báo kết nối không đáng tin, dừng gửi dữ liệu và nhờ người phụ trách kiểm tra.¦When a browser warns about a connection, stop sending data and ask the site owner to investigate.']);
textScene('security-arsenal',/^name: security-arsenal/,'Tủ công cụ chỉ dành cho người được phép¦Keep sensitive tools under access control','Chạm tủ để xem quy định mở tủ.¦Tap the cabinet to see its access rule.',(m,l,b,n)=>[
 b('case',n(3,i=>'<i>'+[' — ',' — ',m?l('Cần phê duyệt¦Approval required'):' — '][i]+'</i>'),'case69'),
 'Minh họa quyền quản lý công cụ. Không mở hay chạy công cụ thật.¦Illustration of tool access controls. No tools are opened or run.']);
draw('hunt-cache-poison',/cache poison/i,'Bản dùng chung có còn đúng không?¦Is the shared copy still correct?','Chạm bản lưu để so lại với nguồn.¦Tap the saved copy to compare with its source.',(m,t,b,n)=>[
 page(36,53)+t(76,188,'Bản gốc¦Source',paper)+t(76,143,'A')+n(2,i=>page(357,18+i*107,sky)+T(398,109+i*107,m?'A':'?',ink,15)),
 b(162,44,147,154,'Cập nhật bản lưu¦Refresh copy',M(page(33,7,m?sea:sun)+T(73,96,m?'A':'?'),'stamp')+t(73,139,'Bản dùng chung¦Shared copy',paper)),
 ['Nhiều người có thể nhận cùng một bản lưu không đúng.¦Many readers may receive the same incorrect copy.','Thay bản sai bằng nội dung đã xác minh trước khi chia sẻ lại.¦Replace the incorrect copy with verified content before sharing it again.']]);
textScene('hunt-clickjacking',/Clickjacking/i,'Nút bạn thấy có đúng là nút đang bấm?¦Does the visible button match the action?','Chạm hình minh họa để tách hai lớp.¦Tap the illustration to separate the layers.',(m,l,b)=>[
 b('layers','<span>'+l('Lớp phía sau¦Underlying layer')+'</span><i>'+l('Lớp hiển thị¦Visible layer')+'</i>','layers69 '+(m?'apart69':'')),
 'Hai lớp giao diện chồng lên nhau có thể khiến bạn chọn nhầm. Không có thao tác bên ngoài trong hình này.¦Overlapping interfaces can mislead people. This diagram performs no external action.']);
textScene('m365-entra-attack',/^name: m365-entra-attack/,'Rà soát ứng dụng còn quyền truy cập¦Review connected apps with access','Chạm ứng dụng đã ngừng sử dụng để thu hồi quyền mẫu.¦Tap the retired app to revoke sample access.',(m,l,b)=>[
 '<div class="apps69">Microsoft 365<p>'+l('Lịch nhóm　✓¦Team calendar　✓')+'</p>'+b('app',m?'Ứng dụng cũ · Đã ngắt¦Old app · Disconnected':'Ứng dụng cũ · Đã kết nối¦Old app · Connected',lite(!m))+'</div>',
 'Gỡ quyền không còn cần thiết, giữ nguyên ứng dụng đang dùng.¦Remove obsolete permissions and keep current apps connected.']);
textScene('osint-methodology',/Do NOT \(hard rules\)/i,'Giới hạn thông tin đưa vào bản tổng hợp¦Limit what goes into the summary','Chạm phần không cần cho báo cáo.¦Tap the detail that the report does not need.',(m,l,b)=>[
 '<div class="summary70">'+l('Sự kiện · Ngày hội đọc sách¦Event · Reading day')+b('omit',m?'Đã bỏ thông tin cá nhân¦Personal details omitted':'Thông tin cá nhân · Bỏ khỏi bản tóm tắt¦Personal details · Omit from summary',lite(m))+'</div>',
 'Chỉ giữ thông tin phù hợp với mục đích đã được phép.¦Keep only details relevant to the authorized purpose.']);
draw('triage-validation',/7-Question Gate/i,'Một câu chưa rõ có làm thay đổi kết luận?¦Can one unanswered question change a decision?','Chạm dấu hỏi để xem điều gì xảy ra nếu chưa đủ bằng chứng.¦Tap the question mark to check an evidence gap.',(m,t,b,n)=>[
 n(6,i=>M(C(50+60*i,106,24,sea)+T(50+60*i,113,'✓'),'stamp',i*80))+t(240,189,m?'Tạm giữ nhận định này¦Hold this finding':'6 / 7',paper,21),
 b(377,74,63,63,'Câu hỏi cuối¦Last question',M(C(31,31,29,m?rose:sun)+T(31,39,m?'×':'?',ink,23),'stamp')),
 ['Sáu câu đã rõ, còn một câu cần xác nhận.¦Six questions are resolved and one remains open.','Thiếu bằng chứng thì chưa đưa nhận định vào báo cáo. Tiếp tục xem các mục độc lập.¦Withhold the unsupported finding. Review unrelated items separately.']]);
textScene('bugcrowd-reporting',/In-scope justification/i,'Báo cáo có thuộc phạm vi tiếp nhận?¦Does this report fit the approved scope?','Chạm phần phạm vi còn trống để điền căn cứ.¦Tap the scope line to attach its basis.',(m,l,b)=>[
 '<div class="form70">'+l('Tài sản · Dự án A¦Asset · Project A')+b('ref',m?'✓　Dự án A · Mục 2 của thỏa thuận¦✓　Project A · Agreement item 2':'Phạm vi · Chưa đối chiếu¦Scope · Not checked',lite(m))+'</div>',
 'Nêu rõ tài sản và điều khoản liên quan, để người đọc kiểm tra lại được.¦Give the asset and relevant agreement item so a reviewer can verify scope.']);
textScene('exploit-completion',/^name: exploit-completion/,'Khi không đủ bằng chứng, kết luận thế nào?¦What if the evidence is incomplete?','Chạm dấu hỏi trên hồ sơ để ghi nhận điều còn thiếu.¦Tap the question mark to record uncertainty.',(m,l,b)=>[
 b('unknown',m?'Chưa thể kết luận · Dừng¦Inconclusive · Stop':'Bằng chứng　?¦Evidence　?','pending70'),
 'Đánh dấu chưa xác nhận, không biến giả thuyết thành phát hiện đã kiểm chứng.¦Record uncertainty instead of presenting a hypothesis as a confirmed result.']);
textScene('hunt-api-misconfig',/mass assignment/i,'Những ô nào người dùng được tự sửa?¦Which fields can users edit themselves?','Chạm dòng vai trò để khóa phần dành cho quản trị viên.¦Tap the role to reserve it for an administrator.',(m,l,b)=>[
 '<div class="form70">'+l('Tên hiển thị　·　An　✎¦Display name　·　An　✎')+b('role',m?'Vai trò · Chỉ đọc¦Role · Read only':'Vai trò · Có thể sửa　✎¦Role · Editable　✎',lite(m))+'</div>',
 m?'Phía xử lý chỉ nhận những thay đổi người dùng có quyền thực hiện.¦The service accepts only permitted profile changes.':'Tên hiển thị và vai trò không nên có cùng quyền chỉnh sửa.¦Display names and roles require different permissions.']);
draw('hunt-open-redirect',/Open Redirect/i,'Biết nơi đến trước khi rời trang¦See where a link leads before leaving','Chạm mũi tên để xem điểm đến mẫu.¦Tap the arrow to inspect the destination.',(m,t,b)=>[
 R(18,45,141,143,paper)+t(89,123,'Trang này¦This site')+R(318,45,145,143,m?sun:sky)+t(390,123,m?'Trang khác¦Other site':'?',ink,17),
 b(176,83,127,69,'Xem nơi đến¦Preview destination',M(P('M5 34H117L90 8M117 34L90 61',m?sun:sea,6),'sweep')),
 ['Một liên kết có thể đưa bạn ra ngoài trang hiện tại.¦A link may leave the current website.','Hiện rõ điểm đến để bạn quyết định có đi tiếp. Hình này không mở trang ngoài.¦Show the destination before continuing. No external page opens here.']]);
textScene('recon-scope-triage',/ownership before testing/i,'Cùng tên chưa chắc cùng chủ sở hữu¦Similar names need not mean shared ownership','Chạm tên thứ hai để đối chiếu chủ sở hữu.¦Tap the second name to compare ownership.',(m,l,b)=>[
 '<div class="register68">'+l('Sao Mai · Công ty A¦Morning Star · Company A')+b('owner',m?'Sao Mai Plus · Công ty B¦Morning Star Plus · Company B':'Sao Mai Plus · ?¦Morning Star Plus · ?')+'</div>',
 m?'Chủ sở hữu khác nhau. Không đưa công ty B vào phạm vi đã duyệt của A.¦Different owners. Company B stays outside A’s approved scope.':'Kiểm tra hồ sơ sở hữu thay vì suy từ tên.¦Verify ownership records rather than inferring from the name.']);
draw('regression-hunting',/^name: regression-hunting/,'Lỗi đã sửa có quay lại không?¦Did a fixed issue return?','Chạm phiên bản mới để so kết quả cùng phép thử.¦Tap the latest release to repeat the same check.',(m,t,b,n)=>[
 P('M65 112H405',sky,4)+n(2,i=>C(69+i*163,112,36,i?sea:rose)+T(69+i*163,120,i?'✓':'×',ink,24)+t(69+i*163,184,i?'Đã sửa¦Fixed':'Bản cũ¦Old',paper)),
 b(337,64,128,135,'Bản mới¦New build',M(C(64,48,37,m?rose:sun)+T(64,56,m?'×':'?',ink,24),'stamp')+t(64,120,'Bản mới¦New',paper)),
 ['Bản trước đã đạt phép thử. Kiểm tra lại cùng điều kiện trên bản mới.¦The fix passed earlier. Repeat the check under the same conditions.','Trong ví dụ lỗi đã trở lại. Ghi cả hai phiên bản để nhóm sửa đối chiếu.¦The sample issue returned. Record both versions for comparison.']]);
textScene('hunt-business-logic',/business logic vulnerabilities/i,'Phiếu giảm giá đã dùng còn hiệu lực không?¦Is a redeemed voucher still valid?','Chạm phiếu để đóng dấu đã dùng.¦Tap the voucher to redeem it.',(m,l,b)=>[
 b('coupon','−10%　│　'+l(m?'Đã dùng¦Used':'Một lần¦Single use'),'coupon70 '+(m?'used70':'')),
 'Quy tắc ví dụ là mỗi phiếu chỉ dùng một lần. Cần ghi lại trạng thái sau khi áp dụng.¦A single-use voucher needs a recorded redemption state.']);
textScene('hunt-captcha-bypass',/^name: hunt-captcha-bypass/,'Hai dấu xác nhận có cùng ý nghĩa không?¦Do both checks mean the same thing?','Chạm dấu xác nhận để xem điều còn thiếu.¦Tap the check to see what remains.',(m,l,b)=>[
 '<div class="form70">'+b('check','✓　Kiểm tra tự động¦✓　Automation check',lite(true))+(m?'<span>'+l('○　Chưa xác minh chủ tài khoản¦○　Account owner not verified')+'</span>':'')+'</div>',
 'Kiểm tra người dùng có phải máy tự động và xác nhận danh tính là hai việc khác nhau.¦Screening for automation and confirming identity are separate checks.']);
textScene('hunt-html-injection',/What is HTML Injection/i,'Chữ trong bài hay biển báo của trang?¦Article text or a site notice?','Chạm dòng chữ lớn để trả về đúng phần bài viết.¦Tap the headline to put it back into the article.',(m,l,b)=>[
 '<article class="story70">'+l('Bài của An¦An’s story')+b('words',l(m?'An viết “Thông báo mới”.¦An wrote “New notice”.':'THÔNG BÁO MỚI¦NEW NOTICE'),m?'plain70':'alert70')+'</article>',
 'Nội dung người dùng gửi nên hiện trong bài viết, không tự biến thành thông báo của hệ thống.¦Keep user text in the article so it cannot masquerade as a system notice.']);
draw('hunt-http-smuggling',/^name: hunt-http-smuggling/,'Hai nơi có hiểu cùng một ranh giới?¦Do two readers agree on the boundary?','Chạm vạch chia lệch để xem quyết định an toàn.¦Tap the mismatched divider to see the safer decision.',(m,t,b,n)=>[
 R(39,29,400,47,sky)+P('M232 24v57',ink,8)+t(239,213,m?'Không khớp · Dừng¦Mismatch · Stop':'Hai cách chia khác nhau¦Different boundaries',paper),
 b(39,92,400,77,'So ranh giới¦Compare boundaries',R(0,6,400,47,m?rose:sun)+P('M267 0v60',ink,8)+(m?M(T(197,39,'×',ink,24),'stamp'):'')),
 'Khi hai bộ phận không thống nhất nơi kết thúc một thông điệp, nên từ chối thông điệp mơ hồ.¦Reject an ambiguous message when two components disagree about its boundary.']);
draw('hunt-race-condition',/race condition vulnerabilities/i,'Hai người cùng đặt chiếc ghế cuối¦Two people reserve the last seat','Chạm ghế để xem khi hai yêu cầu đến cùng lúc.¦Tap the seat to resolve simultaneous bookings.',(m,t,b,n)=>[
 n(2,i=>person(69+i*338,77,i&&m?'#748299':sky)+t(69+i*338,180,m?(i?'Chờ lượt¦Waiting':'Có ghế¦Booked'):['An','Mai'][i],paper)+P('M'+(109+i*181)+' 111h76',m&&i?rose:sea,4)),
 b(184,39,112,141,'Ghế cuối¦Last seat',M(R(17,5,78,76,m?sea:sun,17)+R(7,82,98,22,m?sea:sun)+P('M24 104v25M89 104v25',sky,7)+T(56,51,m?'An':'1',ink,20),'stamp')),
 ['Chỉ còn một chỗ nhưng hai người cùng yêu cầu.¦One seat remains and two requests arrive together.','Ví dụ An được xác nhận trước. Mai chờ lượt, không có hai vé cho một chỗ.¦An is confirmed first in this example. Mai waits, so one seat never gets two tickets.']]);
textScene('apk-redteam-pipeline',/^name: apk-redteam-pipeline/,'Ứng dụng Android đang xin quyền gì?¦Which permissions does the Android app request?','Chạm quyền vị trí trên điện thoại mẫu.¦Tap location access on the sample phone.',(m,l,b)=>[
 '<div class="android70">Android<br>'+l('Máy tính tay¦Calculator')+b('gps',m?'Vị trí　○¦Location　○':'Vị trí　●¦Location　●',lite(!m))+'</div>',
 'Máy tính tay trong ví dụ không cần vị trí để cộng trừ. Chỉ giữ quyền cần cho chức năng.¦A basic calculator needs no location for arithmetic. Keep only necessary permissions.']);
draw('hunt-cloud-misconfig',/infrastructure misconfigurations/i,'Thư mục đám mây đang chia sẻ với ai?¦Who can see this cloud folder?','Chạm đám mây để thu hẹp chia sẻ.¦Tap the cloud to limit sharing.',(m,t,b,n)=>[
 n(5,i=>person(61+i*90,163,i>1&&m?'#53677e':sea)),
 b(111,6,258,117,'Đổi chia sẻ¦Change sharing',M(C(69,66,44,sky)+C(131,53,51,sky)+C(186,64,42,sky)+R(61,62,128,48,sky)+t(128,76,m?'Nhóm riêng¦Private team':'Công khai¦Public'),'drop')),
 ['Có năm người trong ví dụ nhưng chỉ hai thành viên cần xem.¦Five people are shown. Only two members need access.','Giới hạn thư mục trong nhóm được mời.¦Restrict the folder to invited members.']]);
draw('hunt-deserialization',/^name: hunt-deserialization/,'Gói dữ liệu có đúng loại?¦Is the package the right type?','Chạm kiện hàng để kiểm tra trước khi mở.¦Tap the parcel to inspect it before opening.',(m,t,b)=>[
 P('M20 174H460',sky,8)+R(306,44,140,117,sky)+R(324,73,104,88,ink)+t(376,64,'Chỉ dữ liệu¦Data only')+M(P('M282 60v100',m?rose:sea,5),'sweep'),
 b(34,26,227,140,'Kiểm tra kiện hàng¦Inspect parcel',M(R(20,17,185,116,sun)+R(91,17,42,116,paper)+R(41,54,142,46,ink)+t(112,83,m?'Sai loại¦Wrong type':'?',m?rose:paper,20),m?'stamp':'slide')),
 ['Chỉ nhận dữ liệu theo định dạng đã biết.¦Accept only data in a known format.','Giữ kiện hàng bên ngoài vì nội dung không đúng loại.¦Keep the parcel outside because its contents do not match.']]);
draw('hunt-fintech-graphql',/^name: hunt-fintech-graphql/,'Chia sẻ biên nhận, giữ kín số dư¦Share a receipt and keep the balance private','Chạm số dư để ẩn phần riêng tư.¦Tap the balance to hide private details.',(m,t,b)=>[
 R(81,12,318,211,paper)+t(240,51,'Biên nhận mẫu¦Sample receipt',ink,22)+P('M110 70h260',sky)+t(172,104,'Đã trả¦Paid')+T(319,104,'80.000 ₫')+t(163,165,'Số dư¦Balance')+P('M112 195h255',ink,1),
 b(220,135,165,50,'Ẩn số dư¦Hide balance',M(R(0,1,165,48,m?ink:sun)+T(83,31,m?'••••••':'850.000 ₫',m?paper:ink),'grow')),
 ['Người nhận chỉ cần thấy khoản đã trả.¦The recipient only needs the payment amount.','Bản chia sẻ chỉ nên chứa thông tin cần thiết.¦The shared copy should contain only the necessary details.']]);
draw('hunt-forgot-password',/Account Recovery/i,'Vé khôi phục chỉ dùng một lần¦A single-use recovery pass','Chạm vé để dùng thử rồi chạm lại để kiểm tra.¦Tap the pass to use it and tap again to retry.',(m,t,b)=>[
 R(335,37,106,158,paper)+lock(388,108,m!==1)+t(388,172,['Chờ vé¦Waiting','Đã mở¦Open','Từ chối¦Denied'][m]),
 b(28,56,282,126,'Dùng vé¦Use pass',R(7,5,261,114,m?sky:sea)+C(7,62,13,ink)+C(268,62,13,ink)+P('M202 8v107',ink,2)+t(104,68,m?'Đã dùng¦Used':'Khôi phục¦Recover',ink,21)+M(T(235,72,m?'×':'1',ink,30),'stamp')),
 ['Vé này còn một lượt.¦One use remains.','Đã mở tài khoản và hủy hiệu lực vé.¦The account opened and the pass expired.','Vé cũ không thể mở lại tài khoản.¦The used pass cannot reopen the account.'],3]);
draw('ios-redteam-pipeline',/^name: ios-redteam-pipeline/,'Ứng dụng được xem ảnh nào?¦Which photos can the app see?','Chạm một ảnh để chỉ chia sẻ ảnh đó.¦Tap one photo to share only that picture.',(m,t,b,n,choose)=>[
 R(23,17,434,207,paper,26)+R(209,25,62,9,ink)+t(240,64,'Thư viện ảnh¦Photo library',ink,20),
 n(3,i=>b(43+i*135,77,124,125,['Biển¦Sea','Núi¦Peak','Đêm¦Night'][i],R(0,0,124,125,m===i?sea:ink)+R(5,5,114,115,[sky,sun,ink][i])+C(30+i*28,34,15,paper)+P('M7 98L40 '+[88,48,74][i]+'L65 96L91 '+[85,63,72][i]+'L116 98',i===2?sky:ink,5)+(m===i?M(C(101,21,15,sea)+T(101,27,'✓'),'pop'):''),i)),
 ['Chỉ chia sẻ ảnh biển. Hai ảnh kia vẫn riêng tư.¦Share only the sea photo. The others stay private.','Chỉ chia sẻ ảnh núi.¦Only the mountain photo is shared.','Chỉ chia sẻ ảnh đêm.¦Only the night photo is shared.'],choose]);
draw('enterprise-vpn-attack',/^name: enterprise-vpn-attack/,'Ai còn đường vào công ty từ xa?¦Who still has remote access?','Chạm thẻ cũ để ngắt đường kết nối.¦Tap the old badge to disconnect it.',(m,t,b)=>[
 R(348,23,99,189,sky)+nWindows41()+P('M310 184H348',sea,6)+t(198,190,'Nhân viên hiện tại¦Current employee',paper)+(m?P('M280 84h30',rose):M(P('M211 84H348',sun,5),'dash')),
 b(35,26,175,115,'Thẻ cũ¦Old badge',R(0,0,171,111,m?paper:sun)+R(67,9,37,8,ink)+person(43,39,ink)+t(116,68,m?'Đã hủy¦Revoked':'Thẻ cũ¦Old ID')),
 ['Thẻ của người đã nghỉ vẫn còn hiệu lực.¦A former employee’s badge still works.','Thẻ cũ đã bị hủy. Nhân viên hiện tại vẫn vào được.¦Old badge revoked. Current staff still have access.']]);
function nWindows41(){return [0,1,2].map(i=>R(361,43+i*48,27,25,ink)+R(405,43+i*48,27,25,ink)).join('')}
draw('vmware-vcenter-attack',/^name: vmware-vcenter-attack/,'Một người cần quản lý bao nhiêu máy?¦How many machines should one person manage?','Chạm người phụ trách để giới hạn quyền vào máy số 2.¦Tap the operator to limit access to machine 2.',(m,t,b,n)=>[
 n(3,i=>M(P('M240 142L'+(84+i*156)+' 84',m&&i!==1?'#475069':sea,4),'dash',i*100)+R(28+i*156,14,112,74,sky)+R(36+i*156,22,96,58,ink)+T(84+i*156,59,i+1,sea,24)),
 b(173,126,134,112,'Giới hạn quyền¦Limit access',person(67,18,sun)+t(67,98,m?'1 máy¦1 machine':'3 máy¦3 machines',paper)),
 ['Ba máy ảo cùng nằm trong một bảng quản lý.¦One console manages three virtual machines.','Người này chỉ cần quản lý máy số 2.¦This operator only needs machine 2.']]);
draw('redteam-report-template',/6-section format per finding/i,'Một phát hiện cần những thông tin gì?¦What belongs in a finding?','Chạm phần được đánh dấu trên báo cáo để xem vai trò của nó.¦Tap a report section to learn its purpose.',(m,t,b,n,choose)=>[
 R(54,6,372,228,paper)+P('M81 19v202',rose,2),
 n(6,i=>b(96,12+i*36,313,35,['Chủ đề¦Subject','Quan sát¦Observations','Mô tả¦Description','Ảnh hưởng¦Impact','Đề xuất¦Recommendation','Bằng chứng¦Evidence'][i],(i===m?M(R(0,0,313,34,sea),'grow'):'')+T(18,23,i+1)+t(149,23,['Chủ đề¦Subject','Quan sát¦Observations','Mô tả¦Description','Ảnh hưởng¦Impact','Đề xuất¦Recommendation','Bằng chứng¦Evidence'][i])+P('M257 17h40',ink,2),i)),
 ['Gọi tên vấn đề trong một câu.¦Name the issue in one sentence.','Ghi đúng điều đã thấy.¦Record only what was observed.','Giải thích vấn đề xảy ra thế nào.¦Explain how the issue arises.','Ai có thể bị ảnh hưởng và ở mức nào?¦Who could be affected and how badly?','Nêu thay đổi cần làm để giảm rủi ro.¦Describe the change that reduces risk.','Che dữ liệu riêng tư trong ảnh đính kèm.¦Redact private details in attached images.'],choose]);
draw('supply-chain-attack-recon',/^name: supply-chain-attack-recon/,'Ứng dụng này dùng thành phần từ đâu?¦Where do the app’s components come from?','Chạm mảnh ghép có dấu hỏi để kiểm tra nguồn.¦Tap the question mark to inspect the source.',(m,t,b)=>[
 R(39,29,203,182,sky,21)+R(58,48,165,28,ink)+R(58,92,76,98,sea)+C(134,141,16,sea)+T(94,147,'✓',ink,24)+t(142,68,'Ứng dụng¦App',paper)+P('M246 144H299',sky,2),
 b(304,61,160,146,'Xem nguồn¦Check source',M(R(32,5,96,95,m?rose:sun)+C(32,54,18,ink)+T(84,67,m?'!':'?',ink,34),'sway')+t(80,129,m?'Chưa rõ nguồn¦Unverified':'Thành phần¦Component',paper)),
 ['Ứng dụng còn dùng phần mềm từ nhà cung cấp khác.¦Apps can include other suppliers’ software.','Chưa xác minh được nơi phát hành. Tạm để mảnh này bên ngoài.¦The publisher is unverified. Leave this piece out for now.']]);
draw('hunt-exceptional-conditions',/exceptional conditions/i,'Mất kết nối khi lưu thì sao?¦What if the connection drops while saving?','Chạm đường truyền để thử ngắt kết nối.¦Tap the link to interrupt the connection.',(m,t,b)=>[
 page(37,47)+t(78,186,'Bản nháp¦Draft',paper)+R(348,47,95,99,sky)+R(358,56,75,35,ink)+C(418,73,7,m?rose:sea)+t(395,186,m?'Chưa lưu¦Unsaved':'Đang lưu¦Saving',paper),
 b(124,57,214,82,'Đường truyền¦Connection',m?P('M5 41h73l14 -15m29 30l15 -15h73',rose,5):M(P('M5 41H210',sea,5),'dash')),
 ['Bản nháp đang được gửi đi.¦The draft is being sent.','Chưa có xác nhận. Giữ bản nháp và báo cho người dùng biết.¦No confirmation yet. Keep the draft and alert the user.']]);
draw('mid-engagement-ir-detection',/capture before, diff after/i,'Điều gì đã thay đổi từ lần ghi nhận trước?¦What changed since the last check?','Chạm mặt đồng hồ để đối chiếu hai lần ghi nhận.¦Tap the clock to compare two observations.',(m,t,b,n)=>[
 P('M59 126h362',sky,3)+n(2,i=>R(15+i*331,53,119,135,paper)+T(74+i*331,83,i?'10:00':'09:00')+n(3,j=>C(42+i*331,106+j*29,7,i&&j===1&&m?rose:sea)+P('M61 '+(106+j*29)+'h49',ink,4))),
 b(166,50,148,152,'So sánh¦Compare',C(74,76,66,sky)+C(74,76,56,ink)+M(P(m?'M74 31v45l-30 -19':'M74 31v45h-38',paper,6),'tick')+C(74,76,6,sun)),
 ['Hai bản ghi trông giống nhau khi xem lướt qua.¦The snapshots look similar at a glance.','Mục thứ hai đã đổi. Tạm dừng và hỏi người phụ trách trước khi kết luận.¦The second item changed. Pause and ask the owner before drawing conclusions.']]);
// Editorial examples for the next repository.
draw('vulnerability-scanner',/Evidence over patterns/i,'Cảnh báo nào đủ bằng chứng?¦Which warning has evidence?','Chạm kính lúp để xem lại cảnh báo mẫu.¦Tap the magnifier to review a sample alert.',(m,t,b,n)=>[
 R(42,22,295,194,paper)+t(137,57,'Phiếu kiểm tra¦Review sheet',ink,17)+n(4,i=>P('M70 '+(84+i*29)+'h'+[143,108,133,87][i],ink,5))+M(R(63,102,127,24,sun)+t(126,120,'Cần xem lại¦Check this',ink,14),'sweep'),
 b(220,31,243,203,'Xem bằng chứng¦Inspect evidence',P('M135 122l68 56',sky,24)+C(96,80,77,sky)+C(96,80,68,ink)+M(t(96,88,m?'Bản mẫu¦Mock file':'?',m?sea:sun,m?18:36),'pop')),
 ['Một dòng đáng chú ý chưa đủ để kết luận có lỗi.¦One suspicious line is not enough to confirm a flaw.','Dòng này chỉ nằm trong tài liệu mẫu. Không ghi nhận lỗi khi chưa có bằng chứng.¦The line is in sample documentation. Leave it unconfirmed without evidence.']]);
draw('tailwind-patterns',/^## 3\. Container Queries/,'Một thẻ tự đổi bố cục theo chỗ trống¦One card adapts to the space available','Chạm tay nắm bên phải để thu hẹp hoặc mở rộng thẻ.¦Tap the right handle to resize the card.',(m,t,b,n)=>{
 const x=m?20:86,w=m?402:230,h=m?125:90;
 return [R(x,12,w,216,paper,18)+R(x+12,24,m?175:206,m?192:h,sky,12)+C(x+53,57,20,sun)+P('M'+(x+24)+' '+(m?189:99)+'l52 -36l39 34l34 -22',ink,8)+
 M(t(x+(m?292:115),m?97:149,'Đà Lạt',ink,22)+n(2,i=>P('M'+(x+(m?213:36))+' '+((m?128:176)+i*17)+'h'+(i?100:150),ink,4)),'slide'),
 b(x+w+3,73,53,94,'Đổi chiều rộng¦Resize card',R(2,2,49,90,sea,22)+M(T(26,55,m?'←':'→',ink,24),'sway')),
 ['Khung hẹp nên tiêu đề nằm dưới ảnh.¦A narrow frame puts the title below the picture.','Khung rộng hơn nên chữ chuyển sang bên cạnh ảnh, dù màn hình vẫn như cũ.¦With more room the title moves beside the image on the same screen.']];
});
draw('using-superpowers',/Process skills first/,'Trợ lý chọn cách làm trước khi bắt tay vào việc¦The assistant chooses an approach before acting','Mở từng trang sổ tay theo dấu mũi tên.¦Follow the arrow to turn the handbook pages.',(m,t,b,n)=>[
 R(50,30,380,184,sky,20)+n(3,i=>R(60+i*3,36+i*3,354,160,paper))+P('M237 45v155',ink,2)+t(147,91,'Bạn muốn¦You want')+t(147,127,'tạo một trang web¦a website',ink,16),
 b(243,45,175,155,'Lật trang¦Turn page',M(T(87,38,'0'+(m+1),ink,19)+t(87,82,['Tìm kỹ năng¦Find skills','Lên ý tưởng¦Brainstorm','Dựng trang¦Build page'][m],ink,17),'sweep')+T(138,135,'→',ink,25)),
 ['Kiểm tra kỹ năng phù hợp trước khi trả lời.¦Check for relevant skills before replying.','Chọn cách làm trước để hiểu trang web cần phục vụ ai.¦Start with the approach to understand who the page serves.','Sau khi rõ mục tiêu mới chọn kỹ năng dựng trang.¦Once the purpose is clear, select the implementation skill.'],3]);
draw('docker-expert',/Only copy necessary files/i,'Đóng gói ứng dụng gọn hơn¦Ship a smaller app package','Chạm thùng hàng để tách dụng cụ lắp ráp ra khỏi ứng dụng.¦Tap the crate to separate build tools from the app.',(m,t,b,n)=>[
 P('M20 191H460',sky,6)+n(7,i=>C(48+i*64,207,8,sky))+t(114,49,'Xưởng lắp ráp¦Workshop',paper)+R(32,70,168,110,sky)+n(3,i=>P('M54 '+(91+31*i)+'h119',ink,4))+(m?M(C(75,110,22,sun)+P('M75 110l61 42',sun,14),'drop'):''),
 b(240,13,211,175,'Đóng thùng¦Pack crate',M(R(3,m?67:8,204,m?105:164,sun)+R(23,m?80:25,164,m?76:130,ink),'grow')+t(105,126,'Ứng dụng¦App',sea,19)+(m?'':C(70,56,14,sky)+P('M70 56l65 20',sky,10))),
 ['Dụng cụ lắp ráp làm thùng hàng nặng thêm.¦Build tools add weight to the shipment.','Chỉ mang theo ứng dụng và những thứ cần để chạy.¦Pack the app with only what it needs to run.']]);
draw('senior-data-engineer',/Data quality validation/i,'Đơn nào chưa thể cộng vào doanh thu?¦Which order needs checking before totaling sales?','Chạm ô còn thiếu trên băng chuyền.¦Tap the missing amount on the conveyor.',(m,t,b,n)=>[
 P('M15 115H465',sky,5)+n(2,i=>R(24+312*i,28,117,73,paper)+T(82+i*312,73,i?'45.000 ₫':'30.000 ₫'))+t(240,215,m?'Tạm tính 75.000 ₫¦Subtotal 75,000 ₫':'Chờ kiểm tra¦Pending review',paper,20),
 b(170,19,140,169,'Kiểm tra số tiền¦Check amount',M(R(5,m?106:9,130,59,m?sun:rose)+t(70,m?142:45,m?'Cần bổ sung¦Missing data':'?',ink,m?15:23),'drop')),
 ['Một đơn thiếu số tiền. Không thể coi đó là đơn miễn phí.¦A missing amount does not mean the order was free.','Tách đơn thiếu dữ liệu để kiểm tra. Hai đơn hợp lệ có tổng 75.000 ₫.¦Set aside the incomplete order. The other two total 75,000 ₫.']]);
draw('using-superpowers@alternate',/^## How to Access Skills/,'Trợ lý mở hướng dẫn trước khi trả lời¦The assistant opens instructions before replying','Chạm quyển hướng dẫn để nạp nội dung vào cuộc trò chuyện.¦Tap the guide to load it into the conversation.',(m,t,b,n)=>[
 R(202,20,254,198,paper,17)+R(268,39,164,39,sky)+t(350,64,'Giúp tôi viết bài¦Help me write')+(m?M(R(224,97,201,46,sea)+t(324,125,'Đã nạp hướng dẫn¦Guide loaded'),'slide')+R(224,155,168,40,sun)+t(308,180,'Bạn viết cho ai?¦Who will read it?'):n(3,i=>M(C(240+i*20,120,6,ink),'sway',150*i))),
 b(24,43,150,151,'Mở hướng dẫn¦Open guide',M(page(20,31,sky)+page(41,14,m?sea:sun),'sway')),
 ['Trợ lý tìm hướng dẫn phù hợp với yêu cầu.¦The assistant looks for a relevant guide.','Hướng dẫn được đưa vào cuộc trò chuyện trước cả câu hỏi làm rõ.¦The guide is loaded even before a clarifying question.']]);
draw('agent-development',/Context bloat/i,'Khi nào cần thêm trợ lý?¦When is another assistant useful?','Chạm chồng tài liệu để giao việc đọc và tóm tắt.¦Tap the stack to delegate reading and summarizing.',(m,t,b,n)=>[
 person(340,41,sea)+R(232,115,216,93,paper)+t(340,146,m?'Tóm tắt¦Summary':'Đang chờ¦Waiting',ink,19)+(m?M(t(340,181,'3 đơn giao trễ¦3 late deliveries'),'stamp'):T(340,181,'…')),
 b(14,19,204,202,'Đọc tài liệu¦Read documents',n(5,i=>M(page(9+i*22,18+i*11,i===4?sun:sky),m?'slide':'drop',i*90))+t(95,181,'50 trang¦50 pages',paper)),
 ['Trợ lý chính chỉ cần biết có bao nhiêu đơn trễ.¦The main assistant needs only the number of late orders.','Một trợ lý riêng đọc 50 trang và trả lại kết luận ngắn gọn.¦A separate assistant reads all 50 pages and returns a short conclusion.']]);
draw('content-research-writer',/Citation Management/i,'Số liệu trong bài đến từ đâu?¦Where did this number come from?','Chạm con số được tô màu để nối với nguồn minh họa.¦Tap the highlighted number to link the sample source.',(m,t,b)=>[
 R(29,10,422,220,paper)+t(240,52,'Thói quen đọc sách¦Reading habits',ink,23)+t(127,107,'Mỗi tuần,¦Each week,')+t(345,107,'đọc sách.¦read books.')+P('M70 135h340',ink,1)+(m?M(t(240,173,'Khảo sát mẫu · 8 trên 10 người¦Sample survey · 8 of 10 people')+P('M224 118v29',ink,2),'sweep'):t(240,175,'Chưa dẫn nguồn¦Source missing')),
 b(176,74,98,49,'Thêm nguồn¦Cite source',R(1,2,96,45,m?sea:sun)+T(49,32,m?'80% ¹':'80%',ink,22)),
 ['Người đọc chưa biết tỷ lệ này dựa trên điều gì.¦Readers cannot yet tell what the percentage is based on.','Nguồn cho thấy đây chỉ là nhóm 10 người trong ví dụ.¦The citation limits the claim to the ten people in this example.']]);
draw('scroll-experience',/Layer Speeds/i,'Vì sao cuộn trang lại thấy chiều sâu?¦How does scrolling create depth?','Chạm phong cảnh để cuộn thử một đoạn.¦Tap the landscape to scroll one step.',(m,t,b,n)=>[
 '',b(5,5,470,230,'Cuộn phong cảnh¦Scroll landscape',R(0,0,470,230,sky,14)+'<g class="depth41 '+(m?'up41':'back41')+'"><g>'+C(357,48,26,sun)+P('M31 76h56m8 -13h49',paper,9)+'</g><g><path fill="#497fa0" d="M0 173L140 65L225 154L302 92L470 180V230H0Z"/></g><g>'+n(6,i=>'<path fill="#1d5255" d="M'+(3+i*77)+' 217l36 -'+(i%2?83:58)+'l36 '+(i%2?83:58)+'v13h-72Z"/>')+'<path fill="#1d5255" d="M3 215H460V230H3Z"/></g></g><path fill="#123c44" d="M0 177Q100 155 241 175T470 179V215Q470 230 455 230H15Q0 230 0 215Z"/>'+t(234,215,m?'Cuộn lên ↑¦Scroll up ↑':'Cuộn xuống ↓¦Scroll down ↓',paper)),
 ['Mặt trời ở xa, núi ở giữa, hàng cây ở gần.¦The sun is far away, the mountains in the middle and the trees close by.','Cây di chuyển 50 điểm, núi 25 và mặt trời chỉ 10. Mắt ta cảm nhận được khoảng cách.¦Trees move 50 units, mountains 25 and the sun just 10. That difference suggests depth.']]);
}

// Interactive examples for design, writing and business skills.
{
const paper=page37,ink=navy37,sea=mint37,sky=blue37,sun=gold37,rose=red37,
 R=box37,C=dot37,P=line37,T=txt37,M=move37,
 person=(x,y,color)=>C(x,y,17,color)+R(x-30,y+22,60,38,color,16),
 lock=(x,y,closed)=>P('M'+(x-16)+' '+y+'v-13a16 16 0 0 1 32 0'+(closed?'v13':''),ink,6)+R(x-25,y,50,33,closed?sea:sun)+C(x,y+16,5,ink),
 page=(x,y,c=paper)=>R(x,y,80,100,c)+P('M'+(x+15)+' '+(y+23)+'h48m-48 15h38m-38 15h48m-48 15h31',ink,4),
 pin=(x,y,r,color)=>C(x,y,r,color)+C(x,y,r*.44,ink),
 // Static geometry lives outside the hit areas. Respond to keyboard and pointer through native buttons.
 draw=(key,source,title,hint,fn)=>art37(key,source,title,hint,ctx=>{
  const {L,press}=ctx;
  return fn(ctx.m,(x,y,s,c=ink,f=16)=>T(x,y,L(s),c,f),press,ctx.many,ctx.choose);
 });
draw('senior-data-scientist',/A\/B testing infrastructure/i,'Nút nào được bấm nhiều hơn?¦Which button gets more clicks?','Chạm biểu đồ để so sánh theo tỷ lệ thay vì số lượt.¦Tap the chart to compare rates instead of totals.',(m,t,b,n)=>[
 t(240,32,m?'Tỷ lệ nhấp¦Click rate':'Số lượt nhấp¦Clicks',paper,20),
 b(21,44,438,177,'Đổi cách so sánh¦Switch measure',n(2,i=>T(19,51+i*83,i?'B':'A',paper,22)+M(R(45,17+i*83,(m?[158,245]:[245,184])[i],50,i?sea:sky),'sweep',120*i)+T(362,49+i*83,(m?['10%','15%']:['20 / 200','15 / 100'])[i],paper,19))),
 ['A có 20 lượt, B có 15. Nhưng số người nhìn thấy hai nút khác nhau.¦A gets 20 clicks and B gets 15, but their audiences differ in size.','B có tỷ lệ cao hơn trong mẫu này. Cần kiểm tra thêm trước khi kết luận.¦B has a higher rate in this sample. More evidence is needed to draw a conclusion.']]);
draw('marketing-strategy-pmm',/List Your True Competitive Alternatives/i,'Nếu chưa có sản phẩm này, khách làm cách nào?¦What would customers do without this product?','Chạm vào lịch giấy hoặc bảng tính để tìm lợi ích của lịch chung.¦Tap the paper calendar or spreadsheet to find the value of a shared calendar.',(m,t,b,n,choose)=>[
 R(100,169,280,56,sea)+M(t(240,203,m?'Cập nhật cùng một bản¦One shared version':'Nhắc lịch tự động¦Automatic reminders',ink,19),'slide'),
 b(27,9,185,144,'Lịch giấy¦Paper calendar',R(13,7,158,126,paper)+R(13,7,158,33,m?sky:sun)+t(92,30,'Tháng 6¦June')+n(15,i=>C(35+i%5*28,59+Math.floor(i/5)*26,i===7?10:5,i===7?rose:ink)),0)+
 b(268,9,185,144,'Bảng tính¦Spreadsheet',R(6,7,173,126,paper)+R(6,7,173,33,m?sun:sky)+t(92,30,'Bảng tính¦Spreadsheet')+n(3,i=>P('M20 '+(63+i*24)+'h144',ink,2))+P('M77 50v71m48 -71v71',ink,2),1),
 ['Lịch giấy không tự nhắc giờ. Với người hay quên, lời nhắc là điểm đáng nói.¦Paper calendars cannot send alerts. Highlight reminders for people who forget appointments.','Nếu nhóm thường gửi nhiều bản khác nhau, hãy nhấn mạnh việc mọi người cùng xem một lịch.¦For teams emailing different copies, emphasize that everyone sees one calendar.'],choose]);
draw('social-content',/Blog Post → Social Content/,'Một bài viết có thể kể lại theo mấy cách?¦How can one article travel across platforms?','Chạm bài viết để đổi giữa bộ ảnh và chuỗi bài ngắn.¦Tap the article to switch between slides and a thread.',(m,t,b,n)=>[
 n(3,i=>M(m?C(219,43+i*71,14,sky)+T(219,49+i*71,i+1)+R(244,21+i*71,219,47,paper)+t(354,51+i*71,['Chọn hạt¦Choose beans','Xay hạt¦Grind beans','Pha cà phê¦Brew coffee'][i]):R(210+i*28,19+i*21,172,157,[sky,sun,paper][i])+T(296+i*28,50+i*21,i+1)+(!i?'':i===2?C(354,125,30,ink)+C(354,125,22,sun)+t(353,189,'Pha cà phê¦Brew coffee'):''),m?'drop':'slide',120*i)),
 b(11,44,176,148,'Đổi định dạng¦Change format',R(5,5,165,135,paper)+t(87,41,'Cà phê tại nhà¦Coffee at home')+n(4,i=>P('M26 '+(64+i*16)+'h'+(i===3?76:120),ink,4))),
 ['Trên LinkedIn, mỗi ý chính thành một ảnh để người đọc lật xem.¦On LinkedIn, turn each key point into a slide.','Trên X, ba bước thành ba bài ngắn nối tiếp nhau.¦On X, the three steps become a connected thread.']]);
draw('artifacts-builder',/Bundle to Single HTML File/i,'Gom cả trang web vào một tệp¦Pack a web page into one file','Chạm cửa sổ để đóng gói trang và xem kết quả.¦Tap the window to bundle the page and preview it.',(m,t,b,n)=>[
 n(3,i=>M(R(19,25+i*68,140,49,[sky,sea,sun][i])+t(89,56+i*68,['Nội dung¦Content','Kiểu dáng¦Styles','Tương tác¦Interactions'][i])+P('M161 '+(50+i*68)+'L205 118',paper,2),m?'sweep':'sway',i*110)),
 b(208,20,260,202,'Đóng gói¦Bundle page',R(4,4,250,194,paper)+R(4,4,250,32,sky)+n(3,i=>C(23+i*16,20,4,ink))+(m?M(C(129,89,38,sun)+t(129,159,'1 tệp HTML¦1 HTML file',ink,19),'pop'):t(129,121,'Trang đang dựng¦Page in progress'))),
 ['Nội dung, kiểu dáng và thao tác đang nằm ở nhiều tệp.¦Content, styles and behavior live in separate files.','Các phần được gói vào một tệp HTML để mở và kiểm tra trong trình duyệt.¦One HTML file now contains the parts for a browser preview.']]);
draw('pdf-anthropic',/^#### Merge PDFs/,'Ghép ba tài liệu theo thứ tự¦Merge three documents in order','Chạm vào các trang để ghép hoặc tách lại.¦Tap the pages to merge or separate them.',(m,t,b,n)=>[
 t(240,214,m?'1 tệp PDF · 3 trang¦1 PDF · 3 pages':'3 tệp PDF¦3 PDF files',paper,19),
 b(26,12,428,171,'Ghép trang¦Merge pages',n(3,i=>{const x=m?123+i*50:30+i*143,y=m?7+i*22:27;return M(page(x,y,[sky,sun,paper][i])+T(x+18,y+89,i+1),m?'slide':'drop',i*140)})),
 ['Mỗi tệp mẫu có một trang. Thứ tự từ trái sang phải là thứ tự ghép.¦Each sample has one page. The order runs from left to right.','Ba trang đã nằm trong cùng một tài liệu theo đúng thứ tự ban đầu.¦All three pages now belong to one document in the original order.']]);
draw('api-security-best-practices',/^### Step 3: Rate Limiting/,'Khi quá nhiều yêu cầu đến cùng lúc¦When too many requests arrive','Chạm cửa soát vé để chuyển sang lượt tiếp theo.¦Tap the gate to advance to the next window.',(m,t,b,n)=>[
 R(17,63,446,119,ink,40)+P('M30 122h420',sky,2)+n(4,i=>M(C((i===0&&!m?98:262+i*50),121,21,i===0&&!m?sun:sea)+T((i===0&&!m?98:262+i*50),127,4-i),'slide',i*60))+t(333,213,m?'Đã nhận đủ 4¦All 4 received':'Đã nhận 3¦3 received',paper)+t(86,36,m?'Lượt mới¦New window':'Chờ lượt¦Waiting',paper),
 b(143,30,92,170,'Đổi lượt¦Next window',R(17,6,58,28,sky)+M(P(m?'M48 32l36 20':'M48 32v122',m?sea:rose,10),'tick')+C(48,30,10,paper)),
 ['Ví dụ này chỉ nhận ba yêu cầu mỗi lượt. Yêu cầu thứ tư cần chờ.¦This example accepts three requests per window. The fourth must wait.','Sang lượt mới, yêu cầu thứ tư được gửi lại và được nhận.¦In the next window, the fourth request is retried and accepted.']]);
draw('marketing-psychology',/^### Paradox of Choice/,'Bảy lựa chọn hay ba lựa chọn?¦Seven options or three?','Chạm kệ màu để thử rút gọn số lựa chọn.¦Tap the color shelf to narrow the choices.',(m,t,b,n)=>[
 R(18,180,444,16,paper)+t(240,224,m?'3 màu tiêu biểu¦3 featured colors':'7 màu gần nhau¦7 similar colors',paper),
 b(21,21,438,157,'Đổi số màu¦Change color selection',n(m?3:7,i=>{const x=m?81+i*110:11+i*61,c=['#f19d82','#ffc5aa','#ffe0b1','#ffe892','#aeedaa','#82dfc4','#6cbadb'][m?i*3:i];return M(R(x+8,16,29,29,paper)+R(x,38,45,113,c,14)+C(x+22,92,12,ink)+T(x+22,97,i+1,paper,13),'drop',i*75)})),
 ['So sánh cả bảy màu có thể khiến người mua phân vân.¦Comparing all seven shades can make a decision harder.','Ba màu khác biệt dễ so sánh hơn. Có thể thử cả hai cách để xem khách thích cách nào.¦Three distinct colors are easier to compare. Test both displays with customers.']]);
draw('nextjs-best-practices',/Revalidate.*time-based refresh/i,'Khi nào trang cần lấy tin mới?¦When should a page refresh its data?','Chạm đồng hồ để tiến thêm một phút.¦Tap the clock to advance a minute.',(m,t,b,n)=>[
 R(167,26,287,183,paper)+R(167,26,287,41,sky)+t(310,53,'Bản tin sân ga¦Station updates',ink,19)+M(t(310,121,m===2?'Tàu đến lúc 9:15¦Train due at 9:15':'Tàu đến lúc 9:10¦Train due at 9:10',ink,21),m===2?'sweep':'pop')+t(310,173,m===2?'Vừa cập nhật¦Just refreshed':'Bản lưu lúc 9:00¦Saved at 9:00'),
 b(13,29,144,176,'Tiến một phút¦Advance a minute',C(72,73,65,sea)+C(72,73,58,ink)+n(12,i=>C(72+49*Math.sin(i*Math.PI/6),73-49*Math.cos(i*Math.PI/6),2,paper))+P('M72 73h-31',paper,5)+M(P('M72 73L'+(72+4*m)+' 31',sun,4),'tick')+T(72,165,'9:0'+m,paper,21)),
 ['Trang mẫu dùng lại bản tin trong hai phút.¦This sample reuses a bulletin for two minutes.','Giờ tàu đã đổi ở nguồn, nhưng khách vẫn thấy bản đã lưu.¦The source changed, but visitors still see the saved bulletin.','Sau khi hết hạn và làm mới thành công, trang hiển thị giờ đến mới.¦After expiry and a successful refresh, the page shows the new arrival.'],3]);
draw('lead-research-assistant',/Create a fit score/i,'Nên tìm hiểu khách hàng nào trước?¦Which prospect deserves a closer look?','Chạm từng cửa hàng để so độ phù hợp với dịch vụ giao bánh.¦Tap a storefront to assess a bakery delivery service’s prospects.',(m,t,b,n,choose)=>[
 P('M25 167h430',paper,4)+M(t(240,212,['9/10 · Đặt bánh mỗi ngày¦9/10 · Daily pastry orders','5/10 · Đặt khi có tiệc¦5/10 · Occasional events','1/10 · Không bán đồ ăn¦1/10 · No food sales'][m],sea,20),'slide'),
 n(3,i=>b(15+i*152,14,145,150,['Quán cà phê¦Café','Văn phòng¦Office','Tiệm giày¦Shoe shop'][i],R(10,35,125,114,i===m?sea:paper)+R(27,87,39,62,ink)+R(76,87,43,37,sky)+t(72,69,['Quán cà phê¦Café','Văn phòng¦Office','Tiệm giày¦Shoe shop'][i])+n(5,j=>R(4+j*27,13,27,31,j%2?paper:i===m?sky:sun)),i)),
 ['Quán đặt đều đặn nên đáng tìm hiểu trước. Điểm minh họa dựa trên nhu cầu.¦Regular demand makes this café the first prospect to research. Scores are illustrative.','Văn phòng chỉ cần giao bánh khi tổ chức sự kiện.¦The office needs deliveries only for events.','Tiệm giày không có nhu cầu rõ ràng với dịch vụ này.¦The shoe shop has no clear need for this service.'],choose]);
draw('software-architecture',/Early return pattern/i,'Thiếu địa chỉ thì dừng ngay ở đâu?¦Where should an order with no address stop?','Chạm dòng địa chỉ trên đơn hàng để điền hoặc xóa.¦Tap the address on the order to fill or clear it.',(m,t,b)=>[
 R(23,22,222,194,paper)+t(134,62,'Phiếu giao hàng¦Delivery slip',ink,19)+P('M48 85h156m-156 97h130',ink,3)+(m?M(R(290,53,161,102,sun)+R(356,53,29,102,paper)+t(371,191,'Đã đóng gói¦Packed',sea),'slide'):M(C(363,106,56,rose)+P('M335 106h56',ink,10)+t(363,194,'Tạm dừng¦On hold',rose),'stamp')),
 b(36,98,195,60,'Sửa địa chỉ¦Edit address',R(2,2,191,56,m?sea:rose)+t(98,37,m?'12 Đường Hoa¦12 Flower St':'Thiếu địa chỉ¦Address missing')),
 ['Kiểm tra ngay lúc nhận đơn. Thiếu địa chỉ thì dừng trước khi đóng gói.¦Check the address immediately and stop before packing if it is missing.','Đã có địa chỉ nên đơn mới chuyển sang đóng gói.¦With the address supplied, the order can proceed to packing.']]);
draw('workflow-automation',/durable execution/i,'Mất mạng sau khi trả tiền có bị tính hai lần?¦Will a dropped connection charge you twice?','Chạm phần biên nhận bị đứt để nối lại công việc.¦Tap the torn receipt to resume the job.',(m,t,b,n)=>[
 R(88,10,304,100,paper)+t(240,46,'Đã thu 90.000 ₫¦Paid 90,000 ₫',ink,21)+t(240,82,'Mã đơn 314 · 1 lần¦Order 314 · Once')+n(15,i=>P('M'+(94+i*20)+' 111l8 5l8 -5',paper,5)),
 b(80,114,320,124,'Nối lại¦Resume',M(R(8,m?0:28,304,84,m?paper:sun)+t(160,m?51:80,m?'Biên nhận số 314¦Receipt 314':'Mất mạng · Thử lại¦Offline · Retry',ink,19),'drop')),
 ['Thanh toán đã xong nhưng chưa gửi được biên nhận.¦The payment succeeded but receipt delivery failed.','Tiếp tục từ bước gửi biên nhận. Mã đơn đã lưu giúp tránh thu tiền lần nữa.¦Resume receipt delivery. The saved order key helps prevent a second charge.']]);
draw('marketing-ideas',/^### 93\. Calculator Marketing/,'Cho khách tự tính khoản tiết kiệm¦Let customers estimate their savings','Chạm các phím số để chọn số giờ tiết kiệm mỗi tuần.¦Tap a key to set the hours saved per week.',(m,t,b,n,choose)=>[
 R(46,8,388,224,sky,20)+R(65,25,350,89,ink)+t(240,54,'Trong 4 tuần¦Over 4 weeks',paper)+M(t(240,93,[4,8,20][m]+' giờ¦'+[4,8,20][m]+' hours',sea,27),'sweep'),
 n(3,i=>b(65+i*119,128,110,83,[1,2,5][i]+' giờ¦'+[1,2,5][i]+' hours',R(2,2,106,79,m===i?sun:paper)+T(55,52,[1,2,5][i],ink,26),i)),
 'Một công cụ miễn phí giúp khách thấy sản phẩm có ích thế nào với chính họ.¦A free calculator helps customers see how the product could help them.',choose]);
draw('email-composer',/Subject line best practices/i,'Đọc tiêu đề là biết cần làm gì¦Make the next action clear in the subject','Chạm tiêu đề thư để viết rõ việc cần làm và thời hạn.¦Tap the subject to add an action and a deadline.',(m,t,b,n)=>[
 R(27,15,426,210,paper)+R(27,15,426,45,sky)+t(95,44,'Thư mới¦New mail')+n(3,i=>P('M53 '+(151+i*24)+'h'+(i===2?140:321),ink,3)),
 b(44,68,392,59,'Sửa tiêu đề¦Edit subject',M(R(2,3,388,53,m?sea:sun),'sweep')+t(196,38,m?'Nộp bảng công trước thứ Sáu¦Submit timesheet by Friday':'Cập nhật¦Update',ink,18)),
 ['Người nhận phải mở thư mới biết bạn cần gì.¦The reader must open the email to learn what you need.','Người nhận thấy cả việc cần làm và hạn nộp ngay trong hộp thư.¦The task and deadline are visible in the inbox.']]);
draw('humanizer',/^### 4\. Promotional and Advertisement-like Language/,'Bỏ lời quảng cáo, giữ lại thông tin¦Keep the facts and trim the sales pitch','Chạm câu viết tay để sửa cách diễn đạt.¦Tap the sentence to edit it.',(m,t,b,n)=>[
 R(18,22,444,196,paper)+n(4,i=>P('M29 '+(75+i*42)+'h422',sky,1))+P('M52 24v191',rose,1),
 b(55,43,394,142,'Viết lại câu¦Rewrite sentence',M(t(196,62,m?'Quán mở cửa lúc 7 giờ sáng.¦The café opens at 7 am.':'Quán tuyệt vời này mở cửa¦This incredible café opens',ink,19)+(m?'':t(196,105,'lúc 7 giờ sáng.¦at 7 am.',ink,19)),'pop')+(m?'':M(P('M123 68h89',rose,3),'sweep'))),
 ['“Tuyệt vời” là lời khen của người viết.¦“Incredible” is the writer’s opinion.','Giờ mở cửa vẫn được giữ nguyên.¦The opening time stays the same.']]);
draw('ceo-advisor',/Core Operations \(40-50%\)/,'Chia 100 đồng ngân sách như thế nào?¦How would you split a budget of 100?','Chạm phần ngân sách tăng trưởng để chuyển 5 đồng từ quỹ dự phòng.¦Tap growth to move 5 units from reserves.',(m,t,b,n)=>[
 t(240,34,'Ngân sách mẫu · 100¦Example budget · 100',paper,19)+R(20,66,198,94,sky)+T(119,121,45,ink,21)+R(350+m*22,66,44,94,sun)+T(372+m*22,120,10)+R(394+m*22,66,66-m*22,94,rose)+T(427+m*11,120,15-m*5)+t(111,189,'Vận hành¦Operations',sky)+t(279,189,'Tăng trưởng¦Growth',sea)+t(370,219,'Đổi mới¦Research',sun,13)+t(431,189,'Dự phòng¦Reserve',rose,13),
 b(218,64,132+m*22,98,'Điều chỉnh tăng trưởng¦Adjust growth',M(R(0,2,132+m*22,94,sea),'sweep')+T(66+m*11,59,30+5*m,ink,21)),
 ['Mỗi phần dùng chung một ngân sách. Quỹ dự phòng còn 15 đồng.¦All areas share one budget. The reserve holds 15 units.','Tăng trưởng lên 35 đồng, dự phòng còn 10. Tổng vẫn là 100.¦Growth rises to 35 and reserves fall to 10. The total stays at 100.']]);
draw('premium-web-design',/^### Typography as Identity/,'Kiểu chữ dẫn mắt người đọc ra sao?¦How does typography guide the eye?','Chạm tên tạp chí để thay đổi kiểu chữ và độ tương phản.¦Tap the masthead to adjust type and contrast.',(m,t,b)=>[
 R(24,10,432,220,paper)+P('M42 134h394',ink,2)+t(151,172,'Một ngày bên bờ biển¦A day by the sea',ink,18)+P('M49 194h164',ink,2)+R(294,149,141,65,sky)+C(397,173,16,sun)+P('M310 201q25 -16 50 0t53 0',ink,4),
 b(39,18,402,108,'Đổi kiểu chữ¦Change typography',M('<g style="font-family:'+(m?'Georgia,serif':'Arial,sans-serif')+'">'+t(200,75,'Sóng¦Tide',ink,m?60:19)+'</g>','grow')+T(362,98,'01 / 06',ink,13)),
 ['Tên tạp chí và tên bài đang có cỡ chữ gần bằng nhau.¦The masthead and article title are nearly the same size.','Tên tạp chí nổi bật hơn. Chữ nhỏ bên dưới vẫn dễ đọc.¦The masthead now stands out while the smaller type stays readable.']]);
draw('game-development',/Game loop with a fixed timestep/i,'Cùng một cú nảy trên hai màn hình¦One bounce on two displays','Chạm quả bóng để đổi số hình được vẽ mỗi giây.¦Tap the ball to change the display frame rate.',(m,t,b,n)=>[
 P('M30 193H450',sky,4)+t(240,225,m?'60 hình mỗi giây¦60 frames per second':'12 hình mỗi giây¦12 frames per second',paper)+n(3,i=>C(35+i*205,180,5,sun)),
 b(11,6,458,185,'Đổi tốc độ vẽ¦Change frame rate','<g class="bounce43 '+(m?'fine43':'coarse43')+'">'+C(229,165,19,sea)+P('M217 165h24',ink,3)+'</g>'),
 ['Ít hình mỗi giây làm bóng trông giật dù nhịp tính chuyển động vẫn đều.¦Fewer frames make the ball look choppy even with a steady simulation.','Vẽ thêm các vị trí ở giữa giúp bóng chuyển động mượt hơn mà nhịp nảy vẫn giữ nguyên.¦Drawing intermediate positions smooths the path without changing the bounce period.']]);
draw('product-manager-toolkit',/Score = \(Reach/i,'Việc nào đáng làm trước với đội hiện có?¦What should the team prioritize?','Chạm số tháng công của tính năng tìm kiếm để tính lại điểm.¦Tap the search effort estimate to recalculate its score.',(m,t,b)=>[
 t(100,43,'Tìm kiếm¦Search',paper,19)+t(359,43,'Bộ lọc¦Filters',paper,19)+R(312,107,93,90,sky)+T(359,157,'60',ink,21)+M(R(49,m?137:77,102,m?60:120,sea)+T(100,m?173:142,m?40:80,ink,21),'grow')+P('M24 199h431',paper),
 b(159,62,143,68,'Đổi công sức¦Adjust effort',R(2,2,139,64,sun)+t(71,28,m?'2 tháng¦2 months':'1 tháng¦1 month')+t(71,49,'1 người¦1 person')),
 ['Cùng mức tác động và độ tin cậy, tìm kiếm đạt 80 điểm, cao hơn bộ lọc 60 điểm.¦With equal impact and confidence, search scores 80 versus 60 for filters.','Khi công sức tăng gấp đôi, điểm tìm kiếm giảm còn 40. Bộ lọc được ưu tiên trước.¦Doubling the effort halves the search score to 40. Filters now take priority.']]);
}

}
window.interactiveAnatomy=(root,d,t,esc,listing)=>{
 const spec=sceneForDocument(d);
 if(!spec||!d.lines.some(l=>spec.anchor.test(l)))return false;
 const s=listing.interaction??={mode:0,os:0};
 function render(){
  const [title,desc,html,rx,act,mount]=spec.render({s,t});
  const line=d.lines.findIndex(l=>rx.test(l));
  if(line<0)return false;
  root.innerHTML='<section class="ai-scene"><small>'+t('MINH HỌA TƯƠNG TÁC','INTERACTIVE EXAMPLE')+'</small><h2>'+title+'</h2><p>'+desc+'</p><div class="ai-stage">'+html+'</div><details><summary>SKILL.md · '+t('Dòng ','Line ')+(line+1)+'</summary><pre>'+esc(d.lines[line])+'</pre></details></section>';
  const stage=root.querySelector('.ai-stage');
  if(mount){mount(stage);return true}
  stage.onclick=e=>{
   const b=e.target.closest('[data-act]');if(!b)return;
   const key=b.dataset.act;
   if(act)act(key);else s[key]=!s[key];
   render();root.querySelector('[data-act="'+key+'"]')?.focus({preventScroll:true});
  };
  stage.oninput=e=>{
   const el=e.target,key=el.dataset.field;if(!key)return;
   if(key==='load'||key==='fixed'){
    s[key]=+el.value;
    const temp=document.createElement('template');
    temp.innerHTML=spec.render({s,t})[2];
    for(const part of ['.cx-towers','.cx-crowd','output']){
     stage.querySelector(part).replaceWith(temp.content.querySelector(part));
    }
    return;
   }
   if(key==='frame'){
    s.frame=+el.value;
    stage.querySelector('.bx-sky span').style.left=s.frame/1.2+'%';
    stage.querySelector('output').textContent=s.frame+' / 120';
    return;
   }
   if(el.type==='range'){
    s.pos=+el.value;
    const ad=s.pos>=40&&s.pos<60;
    stage.querySelector('.ai-reel b').textContent=ad?t('Quảng cáo','Ad'):t('Nội dung','Content');
    stage.querySelector('.ai-reel').classList.toggle('ai-ad',ad);return;
   }
   if(el.type!=='checkbox')s[key]=+el.value;
   act?.(key);render();root.querySelector('[data-field="'+key+'"]')?.focus({preventScroll:true});
  };
  return true;
 }
 return render();
};
})();
