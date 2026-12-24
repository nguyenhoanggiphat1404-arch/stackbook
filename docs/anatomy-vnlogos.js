// vnlogos is a library, not a workflow, so its Anatomy page is the library itself: search, look, take.
// Names come from vnlogos-index.json; pictures load from the project's own npm package on jsDelivr.
(function(){
const PAGE=48,ORDER=['banks','brands','dishes','lines','tech'];
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
let index; // fetched once per visit

window.vnlogosAnatomy=function(root,v,esc){
 const lang=v('vi','en'),old=root.querySelector(':scope>.vl-stage');
 if(old?.dataset.lang===lang)return; // the page re-renders while loading: keep what the person is looking at
 const state=old?.vlState||{kind:'banks',query:'',limit:PAGE,pick:''};
 const label={banks:v('Ngân hàng','Banks'),brands:v('Thương hiệu','Brands'),dishes:v('Món ăn','Dishes'),lines:v('Icon tỉnh thành','Province icons'),tech:v('Công nghệ','Tech')};
 const num=n=>n.toLocaleString(v('vi-VN','en-US'));
 root.classList.remove('sr-expanded');
 root.innerHTML='<section class="vl-stage" data-lang="'+lang+'">'+
  '<h2>'+v('Kho logo và icon Việt Nam, tìm là lấy được','Vietnamese logos and icons, ready to take')+'</h2>'+
  '<p class="vl-lead"></p>'+
  '<input type="search" class="vl-search" aria-label="'+v('Tìm logo','Search logos')+'" placeholder="'+v('Tìm: Vietcombank, phở, Hà Nội, Python…','Search: Vietcombank, pho, Ha Noi, Python…')+'" autocomplete="off" spellcheck="false">'+
  '<div class="vl-tabs" role="group" aria-label="'+v('Loại logo','Kind of logo')+'">'+ORDER.map(k=>'<button type="button" data-kind="'+k+'">'+label[k]+' <span></span></button>').join('')+'</div>'+
  '<div class="vl-body"><div><div class="vl-grid"></div><button type="button" class="vl-more" hidden></button></div><aside class="vl-pick" aria-live="polite"></aside></div>'+
  '<p class="vl-note">'+v('Logo ngân hàng, thương hiệu và công nghệ thuộc về chủ sở hữu: chỉ dùng để chỉ đúng nơi đó, không sửa hình. Hình món ăn và icon tỉnh thành dùng tự do theo giấy phép MIT.','Bank, brand and tech logos belong to their owners: use them only to point to that company, unchanged. Dish and province icons are free to use under MIT.')+
  ' <a href="https://github.com/RinNguyens/vnlogos/blob/main/TRADEMARKS.md" target="_blank" rel="noopener noreferrer">'+v('Quy định','Rules')+' ↗</a></p></section>';
 const stage=root.firstElementChild,$=s=>stage.querySelector(s),search=$('.vl-search'),grid=$('.vl-grid'),more=$('.vl-more'),pick=$('.vl-pick'),lead=$('.vl-lead');
 stage.vlState=state;search.value=state.query;
 const url=(kind,x)=>'https://cdn.jsdelivr.net/npm/vnlogos@'+index.version+'/logos/'+kind+'/'+x[0]+'.'+x[4];
 const img=(kind,x)=>'<img src="'+esc(url(kind,x))+'" alt="" loading="lazy" decoding="async">';
 // 0: the name begins with exactly these words, 1: begins with these letters, 2: the place does, 3: matched elsewhere.
 const rank=x=>{const q=fold(state.query).trim(),name=fold(x[1]);return x[0]===q||(name+' ').startsWith(q+' ')?0:name.startsWith(q)?1:fold(x[2]).startsWith(q)?2:3};
 const hits=kind=>{
  const words=fold(state.query).split(/\s+/).filter(Boolean);
  const all=index.kinds[kind];
  if(!words.length)return all;
  const text=x=>x.fold??=fold([x[1],x[0],x[2],x[3]].join(' ')); // one search text per logo, built on first use
  return all.filter(x=>words.every(w=>text(x).includes(w))).sort((a,b)=>rank(a)-rank(b));
 };
 function show(typed){
  const found=Object.fromEntries(ORDER.map(k=>[k,hits(k)]));
  if(typed&&state.query.trim()){ // open the kind that answers best, staying put on a tie
   const best=k=>found[k].length?rank(found[k][0]):9;
   for(const k of ORDER)if(best(k)<best(state.kind))state.kind=k;
  }
  const list=found[state.kind],kind=state.kind;
  stage.querySelectorAll('[data-kind]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.kind===kind));b.lastElementChild.textContent=num(found[b.dataset.kind].length);b.disabled=!found[b.dataset.kind].length});
  if(!list.some(x=>x[0]===state.pick))state.pick=list[0]?.[0]||'';
  grid.dataset.kind=kind;
  grid.innerHTML=list.slice(0,state.limit).map(x=>'<button type="button" data-id="'+esc(x[0])+'" aria-pressed="'+(x[0]===state.pick)+'"><i>'+img(kind,x)+'</i><span>'+esc(x[1])+'</span></button>').join('')||
   '<p>'+v('Không có logo nào khớp. ','No logo matches. ')+'<a href="https://vnlogos.com/request/" target="_blank" rel="noopener noreferrer">'+v('Xin thêm logo ở vnlogos','Ask vnlogos to add it')+' ↗</a></p>';
  more.hidden=list.length<=state.limit;
  more.textContent=v('Xem thêm ','Show ')+num(Math.min(PAGE,list.length-state.limit))+v('',' more');
  detail();
 }
 function detail(){
  const kind=state.kind,x=index.kinds[kind].find(x=>x[0]===state.pick);
  pick.hidden=!x;
  if(!x)return;
  const cmd='npx vnlogos add '+x[0]+(kind==='lines'?' --lines':'');
  pick.innerHTML='<i>'+img(kind,x)+'</i><h3>'+esc(x[1])+'</h3><p>'+esc([x[2],label[kind],x[4].toUpperCase()].filter(Boolean).join(' · '))+'</p>'+
   '<a class="btn btn-sm" href="'+esc(url(kind,x))+'" target="_blank" rel="noopener noreferrer">'+v('Mở file ','Open ')+x[4].toUpperCase()+' ↗</a>'+
   '<button type="button" class="btn btn-sm" data-copy="'+esc(url(kind,x))+'">'+v('Copy link ảnh','Copy image link')+'</button>'+
   '<details><summary>'+v('Dùng trong code','Use in code')+'</summary><code>'+esc(cmd)+'</code><button type="button" class="btn btn-sm" data-copy="'+esc(cmd)+'">'+v('Copy lệnh','Copy command')+'</button></details>';
 }
 stage.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.kind){state.kind=b.dataset.kind;state.limit=PAGE;show()}
  else if(b.dataset.id){
   state.pick=b.dataset.id;
   grid.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   detail();
   if(getComputedStyle(pick).position==='static')pick.scrollIntoView({block:'nearest'}); // on a phone the details sit above the grid
  }
  else if(b===more){const n=state.limit;state.limit+=PAGE;show();grid.children[n]?.focus({preventScroll:true})}
  else if(b.dataset.copy){
   const text=b.textContent;
   try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent=v('Đã copy','Copied')}catch{b.textContent=v('Không copy được','Could not copy')}
   setTimeout(()=>{b.textContent=text},1400);
  }
 });
 search.addEventListener('input',()=>{state.query=search.value;state.limit=PAGE;show(true)});
 const start=()=>{
  if(!stage.isConnected)return;
  lead.textContent=v('Có ','There are ')+num(ORDER.reduce((n,k)=>n+index.kinds[k].length,0))+v(' hình. Đa số là SVG, riêng logo thương hiệu là PNG.',' pictures. Most are SVG; brand logos are PNG.');
  show();
 };
 if(index)start();
 else{
  lead.textContent=v('Đang mở kho…','Opening the library…');
  fetch('vnlogos-index.json').then(r=>{if(!r.ok)throw r;return r.json()}).then(d=>{index=d;start()})
   .catch(()=>{lead.innerHTML=v('Chưa mở được kho. Xem trên ','Could not open the library. See it on ')+'<a href="https://vnlogos.com" target="_blank" rel="noopener noreferrer">vnlogos.com ↗</a>'});
 }
};
})();
