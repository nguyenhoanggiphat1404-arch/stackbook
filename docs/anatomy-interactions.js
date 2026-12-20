// Local illustrations only. Nothing in a source document is executed.
(()=>{
const scenes=new Map();
const add=(key,anchor,render)=>scenes.set(key,{anchor,render});
const button=(key,label,cls='')=>'<button type="button" class="'+cls+'" data-act="'+key+'">'+label+'</button>';
const select=(label,key,choices,value)=>'<label>'+label+' <select data-field="'+key+'">'+choices.map((x,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
const platform=(t,s)=>select(t('Nền tảng','Platform'),'os',['Android','iOS','Unity'],s.os);
const landscape='<svg aria-hidden="true" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice"><rect width="600" height="240" fill="#9fdedb"/><circle cx="425" cy="85" r="46" fill="#fff2bf"/><path fill="#62aea5" d="M0 135Q70 38 184 115T420 123T600 75V240H0Z"/><path fill="#226d71" d="M0 100Q120 94 220 159T445 162T600 128V240H0Z"/><path fill="#154752" d="M0 175Q120 230 260 181T600 190V240H0Z"/><path class="ai-birds" d="M188 63q7-3 11 5q5-8 12-5m15-10q5-3 9 3q4-6 10-3" stroke="#214b54" stroke-width="3" fill="none"/></svg>';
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
window.interactiveAnatomy=(root,d,t,esc,listing)=>{
 const spec=scenes.get(d.name);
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
