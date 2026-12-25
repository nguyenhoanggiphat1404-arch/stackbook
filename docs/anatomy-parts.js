// The list under an Anatomy picture: SKILL.md cut into its main parts, in the file's own order.
(() => {
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';').replace(/&#60;/g,'&lt;').replace(/&#62;/g,'&gt;');

// One part per main heading. Smaller headings stay inside the part they belong to; a lone title only opens the introduction.
window.skillParts=d=>{
 const last=d.lines.length+1,cut=(a,b)=>d.lines.slice(a-1,b-1).join('\n').trim();
 const all=d.sections.map(([line,heading])=>({line,heading,level:d.lines[line-1].match(/^#+/)[0].length}));
 const levels=[...new Set(all.map(s=>s.level))].sort(),title=levels.length>1&&all.filter(s=>s.level===levels[0]).length===1;
 const rows=all.filter(s=>s.level<=levels[title?1:0]);
 const first=title&&rows[0].level===levels[0]?rows.shift():null,next=i=>rows[i]?.line??last;
 const intro=[cut(d.end+2,first?first.line:next(0)),first&&cut(first.line+1,next(0))].filter(Boolean).join('\n\n');
 return [{heading:'',text:intro},...rows.map((r,i)=>({heading:r.heading,text:cut(r.line+1,next(i+1))}))].filter(p=>/[^\s*_-]/.test(p.text));
};

// Markdown to plain reading text. Everything is escaped first, links become words, nothing is loaded or run.
const inline=s=>esc(s.replace(/!?\[([^\]]+)\]\([^)]*\)/g,'$1')).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
window.partHtml=text=>{
 let out='',words=[],block=[],fence='';
 const say=()=>{if(words.length)out+='<p>'+inline(words.join(' '))+'</p>';words=[]};
 const show=()=>{if(block.length)out+='<pre tabindex="0">'+esc(block.join('\n'))+'</pre>';block=[]};
 for(const line of text.split('\n')){
  const mark=line.match(/^\s*(`{3,}|~{3,})/)?.[1];
  if(fence){if(mark?.startsWith(fence)){fence='';show()}else block.push(line);continue}
  if(mark){say();show();fence=mark;continue}
  if(/^\s*\|/.test(line)){say();block.push(line.trim());continue}
  show();
  const head=line.match(/^#{1,6}\s+(.*)/),item=line.match(/^(\s*)(?:[-*+]|(\d+[.)]))\s+(.*)/);
  if(!line.trim()||/^\s*([-*_])(\s*\1){2,}\s*$/.test(line))say();
  else if(head){say();out+='<h4>'+inline(head[1])+'</h4>'}
  else if(item){say();out+='<p class="li'+(item[2]?' num':'')+'" style="--in:'+Math.min(4,item[1].length>>1)+'">'+(item[2]?esc(item[2])+' ':'')+inline(item[3])+'</p>'}
  else words.push(line.trim());
 }
 say();show();
 return out;
};

// Vietnamese titles written by hand for the headings authors use most. Anything else keeps the author's own words.
const HEADINGS=`
workflow|the workflow|core workflow|default workflow|working pattern=Quy trình
core workflows|common workflows|typical workflows|relevant workflows=Các quy trình thường dùng
workflow decision tree|decision tree|decision flow=Cây quyết định: chọn hướng làm
implementation workflow|required workflow|build workflow|preferred workflow|development workflow=Quy trình thực hiện
analysis workflow=Quy trình phân tích
quick start workflow|quick start|quickstart|quick start guide|start here|getting started|quick start examples=Bắt đầu nhanh
overview|overview of the workflow=Tổng quan
introduction=Giới thiệu
when to use this skill|when to use|use this skill when|use when|when to apply|use this when|when to use this workflow|when this skill activates=Khi nào nên dùng
do not use this skill when|when not to use|when not to use this skill|do not use|do not use when=Khi nào không nên dùng
when to use vs alternatives|when to pick this model (vs siblings)|comparison to alternatives=Dùng khi nào, so với lựa chọn khác
when invoked=Khi được gọi
trigger|triggers|keywords=Từ khóa kích hoạt
invocation|how to invoke=Cách gọi
what this skill does|what it does=Skill này làm gì
what this skill does not do|what this skill is not|boundaries|skill boundaries=Skill này không làm gì
how it works|how this skill works=Cách hoạt động
how to use this skill|usage|usage instructions|working with this skill|how to use=Cách dùng
advanced usage=Cách dùng nâng cao
usage examples|examples|quick examples|sample prompts|example=Ví dụ
complete example|complete examples=Ví dụ đầy đủ
sample prompts (verified to produce strong results)|representative prompts=Câu lệnh mẫu
prompting — what actually works=Viết câu lệnh thế nào cho hiệu quả
common use cases|use cases|related use cases=Tình huống thường gặp
output|outputs|deliverables|outputs and deliverables|outputs / deliverables|outputs/deliverables=Kết quả nhận được
output format|output formats|report format|response format|format|output structure|output shape|final response=Kết quả trình bày thế nào
output contract|output expectations|result contract=Yêu cầu với kết quả
output modes=Các dạng kết quả
output location|file output=Nơi lưu kết quả
output guidelines|output conventions=Quy ước cho kết quả
output checklist|final checklist|checklist before finishing|quality checks before delivering=Kiểm tra trước khi giao
input|inputs|inputs to collect|required inputs|essential inputs|input requirements|required data|inputs / prerequisites|inputs/prerequisites|inputs and prerequisites|deliverable intake|intake|what i need from you|inputs accepted=Thông tin cần cung cấp
questions to ask|task-specific questions|clarifying questions=Câu hỏi cần hỏi trước
instructions=Hướng dẫn
steps|execution steps|step-by-step guide=Các bước
process|the process=Cách làm
execution|execute|execution flow=Thực hiện
execution behavior=Cách AI thực hiện
approach|response approach|the approach=Cách tiếp cận
initial assessment|initial response=Đánh giá ban đầu
before starting|before you start|before you begin|before planning|preflight|pre-flight=Trước khi bắt đầu
before writing|before you write=Trước khi viết
before any command=Trước khi chạy lệnh
load context|gather context|context gathering|user context|context=Nắm bối cảnh
ground=Bám vào dữ liệu thật
then=Tiếp theo
after the run=Sau khi chạy xong
closing offer=Gợi ý cuối
next steps|recommended next steps|follow-up=Bước tiếp theo
handoff|handoffs|hand off|the handoff=Bàn giao
delivery|deliver=Giao kết quả
core capabilities|capabilities|key capabilities=Khả năng chính
key features|features=Tính năng chính
advanced features=Tính năng nâng cao
advanced topics=Phần nâng cao
advanced patterns=Mẫu nâng cao
core concepts|key concepts=Khái niệm chính
core principles|key principles|principles|core principle|operating principles|philosophy|core philosophy=Nguyên tắc chính
design principles=Nguyên tắc thiết kế
testing principles=Nguyên tắc kiểm thử
performance principles=Nguyên tắc về hiệu năng
rules|core rules|operating rules|hard rules|general rules|ground rules|critical rules|ground rules (non-negotiable)|non-negotiables|the rule|the rules|key rules=Quy tắc
the iron law=Quy tắc bắt buộc
guardrails|safety|constraints and guardrails=Giới hạn an toàn
guidelines|core guidelines|key guidelines=Hướng dẫn chung
best practices|best practices summary=Cách làm nên theo
security best practices|security and privacy|security notes|security and safety notes=Lưu ý bảo mật
security checklist=Danh sách kiểm tra bảo mật
anti-patterns|antipatterns|common mistakes|common mistakes to avoid|mistakes to avoid|common pitfalls|common pitfalls to avoid|pitfalls|known pitfalls|common gotchas|critical gotchas|pitfalls to check explicitly|common failures=Lỗi hay gặp
what not to do|do not|don'ts=Điều không nên làm
sharp edges=Chỗ dễ sai
red flags=Dấu hiệu cần dừng lại
common rationalizations=Những lý do hay viện ra để bỏ bước
limitations|constraints and limitations|constraints|honest limits|limitations and considerations=Giới hạn
edge cases|edge cases and failure modes|failure modes|edge cases and pushback=Trường hợp đặc biệt
important notes|notes|implementation notes|important|remember|key reminders=Lưu ý
tips|tips for success|performance tips|pro tips=Mẹo
quick reference|reference=Tra cứu nhanh
cheat sheet=Bảng tóm tắt
patterns|common patterns|key patterns|implementation patterns|common patterns and best practices=Các mẫu thường dùng
common tasks|common operations|core operations=Việc thường làm
files in this skill|references|reference docs|reference material|reference documents|references and resources|references and examples|official documentation|reference guide|links|further reading|external documentation|resources and references=Tài liệu tham khảo
reference map|index|selective reading rule=Cần gì thì đọc tệp nào
api reference|api resources=Tra cứu API
cli reference|command syntax and reference|full command surface|cli options=Tra cứu lệnh
see also|related skills|related|related workflow bundles=Skill liên quan
integration with other skills|composability|chain position|works with=Kết hợp với skill khác
integration|integration points|integration patterns|tool integrations|integration with other tools|integration examples=Kết nối với công cụ khác
prerequisites|requirements|installation requirements|hardware requirements=Cần có trước
prerequisites and setup|prerequisites and environment setup|setup (once)=Chuẩn bị trước khi dùng
setup|installation|installation and setup|project setup|environment setup|initial setup|install|environment check=Cài đặt
configuration|skill configuration|configuration reference=Cấu hình
customization=Tùy chỉnh
environment|environment variables=Biến môi trường
dependencies|dependencies (install if missing)=Thành phần cần cài thêm
commands|core commands|essential commands=Các lệnh
flags|global flags=Tùy chọn của lệnh
exit codes|exit codes to branch on here=Mã kết quả khi chạy lệnh
scripts|script|key scripts|helper scripts|available scripts=Các script đi kèm
tools|tools used|available tools|essential tools=Công cụ sử dụng
using a tool that isn't listed=Khi cần công cụ không có trong danh sách
tool selection=Chọn công cụ
if connectors available|works better connected=Khi có kết nối thêm ứng dụng
templates=Mẫu có sẵn
assets=Tệp kèm theo
checklist|checklists|decision checklist=Danh sách kiểm tra
quality checklist|quality standards|quality bar|quality gates|quality checks=Tiêu chuẩn chất lượng
review checklist|code review checklist=Danh sách khi review
verification checklist|testing checklist|implementation checklist|pre-deployment checklist=Danh sách kiểm tra
verify|validation|validation rules|self-check=Kiểm tra lại
definition of done|done criteria|success criteria|acceptance criteria=Khi nào được coi là xong
success metrics|measuring success|measurement=Đo kết quả
approval gates|approval gates (must hold)=Chỗ phải chờ bạn duyệt
troubleshooting|common issues|common issues and solutions|troubleshooting common issues=Xử lý lỗi
error handling|errors=Xử lý khi có lỗi
degradation|config-dependent fallbacks|connector failures=Khi thiếu dữ liệu hoặc kết nối
performance|performance optimization|performance considerations|performance notes=Hiệu năng
performance benchmarks|performance characteristics=Số đo hiệu năng
modes|operating modes=Các chế độ
levels|intensity=Các mức
the ladder=Thứ tự ưu tiên
persistence=Giữ cách làm này suốt cuộc trò chuyện
routing|route|model routing|routing rules=Chọn hướng xử lý
available models|supported models=Các mô hình có sẵn
model selection|model selection guide=Chọn mô hình
the goal|goal|goals|objective|purpose|why this exists|why this matters=Mục tiêu
scope=Phạm vi
role=Vai trò
persona=Tính cách
focus areas=Trọng tâm
behavioral traits=Cách ứng xử
knowledge base=Kiến thức nền
tone|voice=Giọng điệu
defaults|default recommendations|public defaults|public default=Lựa chọn mặc định
decision points=Chỗ cần quyết định
confidence discipline=Nói rõ mức chắc chắn
sources|retrieval sources|citations|citation=Nguồn dẫn
report|the summary=Báo cáo
architecture|architecture overview|solution architecture=Kiến trúc
file structure|directory structure|structure|folder structure=Cách sắp xếp tệp
file format=Định dạng tệp
implementation=Triển khai
production deployment|deployment=Đưa vào sử dụng thật
testing=Kiểm thử
research=Nghiên cứu
research process=Cách nghiên cứu
analysis=Phân tích
planning=Lên kế hoạch
discovery|requirements discovery=Tìm hiểu nhu cầu
design=Thiết kế
review|review process=Rà soát
build=Dựng
export=Xuất tệp
batch processing=Xử lý hàng loạt
cleanup|clean up|resource cleanup|resource cleanup and teardown=Dọn dẹp
update|updating=Cập nhật
migration=Chuyển đổi
version history=Lịch sử phiên bản
glossary=Thuật ngữ
credits|about the author=Tác giả
skill feedback|feedback|feedback and contributions=Góp ý
getting help|internal support|when to invoke support=Khi cần trợ giúp
experiment ideas=Ý tưởng để thử
visual enhancement with scientific schematics=Thêm hình minh họa khoa học
jurisdiction assumption=Giả định về luật áp dụng
non-lawyer gate=Lưu ý cho người không phải luật sư
destination check=Kiểm tra nơi nhận
redline granularity=Sửa hợp đồng chi tiết đến đâu
load the practice profile first=Đọc hồ sơ hành nghề trước
key takeaways|the bottom line|summary=Tóm lại
frequently asked questions|faq=Câu hỏi thường gặp
the loop=Vòng lặp
frames=Các góc nhìn
cost=Chi phí
authentication=Đăng nhập
authentication and setup=Đăng nhập và cài đặt
authorization=Cấp quyền
resources=Tài nguyên
additional resources=Tài nguyên thêm
external resources=Tài nguyên bên ngoài
bundled resources=Tài nguyên kèm theo
more sources=Thêm nguồn
reference files=Tệp tham khảo
documentation=Tài liệu
detailed documentation=Tài liệu chi tiết
detailed references|detailed reference=Tham khảo chi tiết
when to activate=Khi nào bật skill
matter context=Bối cảnh vụ việc
discovering commands=Tìm các lệnh
helper commands=Lệnh hỗ trợ
verification=Kiểm chứng
anti-patterns to avoid=Điều nên tránh
gotchas=Chỗ dễ sai
debugging=Gỡ lỗi
file organization=Tổ chức tệp
close with the next-steps decision tree=Kết thúc bằng cây quyết định bước tiếp
reference materials=Tư liệu tham khảo
reference guides=Hướng dẫn tham khảo
reference documentation=Tài liệu tham khảo
`;
const known=new Map(HEADINGS.trim().split('\n').flatMap(l=>{const i=l.lastIndexOf('=');return l.slice(0,i).split('|').map(k=>[k,l.slice(i+1)])}));
const COUNT={step:'Bước',phase:'Giai đoạn',stage:'Giai đoạn',part:'Phần',example:'Ví dụ',option:'Cách',rule:'Quy tắc',workflow:'Quy trình',level:'Mức',tip:'Mẹo',principle:'Nguyên tắc'};
window.anatomyHeading=text=>{
 const h=text.replace(/!?\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`]/g,'').replace(/^[^\p{L}\p{N}(]+|:\s*$/gu,'').replace(/\s+/g,' ').trim();
 const find=s=>{
  const key=s.toLowerCase().replace(/ & /g,' and ').replace(/’/g,"'"),more=window.anatomyHeads||{},vi=window.anatomyVI?.(s);
  return known.get(key)||(Object.hasOwn(more,key)&&more[key])||(vi!==s&&vi)||'';
 };
 const step=h.match(/^(\p{L}+)\s+(\d[\d.]*|[A-Z])(?:\s*[:.—–-]+\s*(.+))?$/u),word=step&&COUNT[step[1].toLowerCase()];
 if(word)return word+' '+step[2]+(step[3]?': '+(find(step[3])||step[3]):'');
 const list=h.match(/^(\d[\d.]*\)?)\s+(.+)/),rest=list&&find(list[2]);
 return list?(rest&&list[1]+' '+rest):find(h);
};
})();
