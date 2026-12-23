// StackBook's own scene, shown when Anatomy opens without a chosen skill.
(()=>{
const ink='#14263f',paper='#fff6df',sea='#8fe3c2',sky='#8fbdfd',sun='#ffc58a',rose='#ff9d9d';
const text=(x,y,s,size=17,fill=paper)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="650" text-anchor="middle">'+s+'</text>';
// One drawing per kind of skill: shape, chart, page.
const marks=[
 '<circle cx="-8" cy="-5" r="8"/><path d="M-3 13L8-6L19 13Z"/>',
 '<path d="M-15 13V1H-7V13ZM-4 13V-13H4V13ZM7 13V-5H15V13Z"/>',
 '<path d="M-14-11H14V-6H-14ZM-14-2H14V3H-14ZM-14 7H4V12H-14Z"/>'];
const tints=[sun,sky,sea];
// Each skill: group, messy spot (x, y, tilt). Two charts (3 and 6) do the same job.
const skills=[[0,92,60,-14],[1,150,44,9],[2,214,66,-7],[1,276,42,13],[0,338,68,-10],[2,392,48,8],
 [1,112,122,11],[2,176,134,-12],[0,238,120,6],[2,300,134,-9],[1,360,126,12],[0,410,116,-6]];
const seen=[0,0,0];
const tidy=skills.map(([g])=>{const n=seen[g]++;return [88+152*g+(n%2?29:-29),76+(n>1?54:0)]});
const twins=[3,6];
const card=(i,mode)=>{
 const [g,x,y,tilt]=skills[i],[hx,hy]=tidy[i],messy=mode===0,twin=mode===2&&twins.includes(i);
 const at=(a,b,r)=>'translate('+a+'px,'+b+'px) rotate('+r+'deg)';
 return '<g class="sb-card'+(mode===1?' go':'')+(twin?' twin':'')+(mode===2&&!twin?' dim':'')+'" style="--from:'+at(x,y,tilt)+';--d:'+i*35+'ms;transform:'+(messy?at(x,y,tilt):at(hx,hy,0))+'">'+
  '<rect x="-24" y="-23" width="48" height="46" rx="9" fill="'+(twin?rose:tints[g])+'"/><g fill="'+ink+'">'+marks[g]+'</g></g>';
};
window.addAnatomyScene?.('stackbook',/sorted by job, with look-alikes flagged/,({s,t})=>{
 const m=s.mode%3;
 const shelves=m?tints.map((c,g)=>'<rect x="'+(14+152*g)+'" y="8" width="148" height="164" rx="16" fill="#203a55"/>'+
   text(88+152*g,34,[t('Thiết kế','Design'),t('Dữ liệu','Data'),t('Viết','Writing')][g],18,c)).join(''):'';
 const label=['/stackbook',t('Tìm skill trùng','Find look-alikes'),t('Xáo lại','Mix them up')][m];
 const html='<div class="art36"><div class="draw37"><svg aria-hidden="true" viewBox="0 0 480 240">'+shelves+skills.map((_,i)=>card(i,m)).join('')+'</svg>'+
  '<button type="button" data-act="next" aria-label="'+label+'" style="left:28.33%;top:76.5%;width:43.33%;height:21%">'+
  '<svg viewBox="0 0 208 50"><rect y="5" width="208" height="45" rx="13" fill="#c98a4b"/><rect width="208" height="45" rx="13" fill="'+paper+'"/>'+text(104,29,label,20,ink)+'</svg></button></div>'+
  '<output>'+[t('Cài nhiều skill quá thì khó nhớ cái nào nằm ở đâu.','Install enough skills and you forget what is where.'),
   t('Mỗi skill về đúng ngăn theo đầu việc.','Every skill lands on the shelf for its job.'),
   t('Hai skill làm cùng một việc sáng lên, bạn chọn giữ cái nào.','Two skills that do the same job light up. You pick which to keep.')][m]+'</output></div>';
 return [t('Đống skill này dùng để làm gì?','What are all these skills for?'),t('Chạm phím bên dưới để xếp chúng vào từng ngăn.','Tap the key below to sort them onto shelves.'),
  html,m===2?/look-alikes/:/sorted by job/,()=>{s.mode=(m+1)%3}];
});
document.head.insertAdjacentHTML('beforeend','<style>.sb-card.go{animation:sbGo .55s cubic-bezier(.2,.75,.25,1) var(--d) backwards}.sb-card.dim{opacity:.35}.sb-card.twin rect{stroke:#fff;stroke-width:3}@keyframes sbGo{from{transform:var(--from)}}@media(prefers-reduced-motion:reduce){.sb-card.go{animation:none}}</style>');
})();
