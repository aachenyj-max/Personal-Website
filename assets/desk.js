const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const article = $('article');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let page = 0;
function animate(element, frames) {
  if (!reduced.matches) element.animate(frames, {duration:410,easing:'cubic-bezier(.2,.8,.3,1)'});
}
function openSheet(html, journey=false) {
  article.innerHTML = html;
  $('footer').hidden = !journey;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  animate(article,[{transform:'perspective(850px) rotateY(-32deg)',opacity:0},{transform:'none',opacity:1}]);
}
function showStop(index) {
  if (!stops[index]) return;
  page = index;
  const s = stops[index];
  openSheet(`<small>My Journey</small><h2>${s.name}</h2><p>${s.time}</p><b>${s.role} · ${s.title}</b><p>${s.intro}</p><p>${s.detail}</p><b>${s.result}</b><p>${s.note}</p>`,true);
  $('#prev').disabled = !page;
  $('#next').disabled = page === stops.length-1;
  $('footer span').textContent = (page+1)+' / '+stops.length;
}
document.querySelectorAll('[data-stop]').forEach(btn => btn.onclick=()=>showStop(+btn.dataset.stop));
$('#prev').onclick=()=>showStop(page-1);
$('#next').onclick=()=>showStop(page+1);
dialog.onkeydown=e=>{
  if ($('footer').hidden) return;
  if(e.key==='ArrowRight') showStop(page+1);
  if(e.key==='ArrowLeft') showStop(page-1);
};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
};
const contact='<a href="https://github.com/xswdd666" target="_blank" rel="noopener">GitHub · @xswdd666 ↗</a>';
document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>openSheet(btn.dataset.open==='contact'?
  `<h2>Get in touch</h2>${contact}`:
  `<h2>Hi, I’m Nean!</h2><p>我在深圳大学读建筑硕士，关注人因工程与人工智能，也做过施工质检和 AI 语音产品。</p>
  <div>UI / UX Design <b>95%</b></div><div>Web Development <b>90%</b></div>
  <div>Interaction Design <b>85%</b></div><div>Illustration <b>75%</b></div><p>${contact}</p>`));
$('.fi').onclick=e=>{
  e.currentTarget.classList.add('wave');
  setTimeout(()=>$('.fi').classList.remove('wave'),700);
};
const finder=$('.finder');
function openWindow(open) {
  finder.hidden=!open;
  $('#restore').hidden=open;
  if(open) animate(finder,[{scale:.9},{scale:1}]);
}
$('#hide').onclick=$('#small').onclick=()=>openWindow(false);
$('#restore').onclick=$('.files').onclick=()=>openWindow(true);
$('.home').onclick=()=>location.hash='about';
$('#large').onclick=()=>$('#works').classList.toggle('expanded');
const filters=[...document.querySelectorAll('[data-filter]')];
function selectWork(category, initial=false){
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===category)));
  $('.folders').innerHTML=works.map((w,i)=>category==='all'||w.category===category?
    `<a href="project.html?id=${w.id}&amp;from=${category}" aria-label="${w.title}"><img src="assets/desk/${['mountain','folder1','folder2'][i]}.webp" alt="">${['HyperShell','建筑质检助手','AI 外呼工作台'][i]}</a>`:'').join('');
  if(!initial) openWindow(true);
}
const initialFilter=new URLSearchParams(location.search).get('filter');
selectWork(filters.some(btn=>btn.dataset.filter===initialFilter)?initialFilter:'all',true);
filters.forEach(btn=>btn.onclick=()=>selectWork(btn.dataset.filter));
const table = $('.table');
const origins = {'#journey':'25% 55%', '#works':'74% 44%', '#info':'93% 83%'};
document.querySelectorAll('.table a').forEach(link=>link.onclick=()=>{
  if (reduced.matches) return;
  table.style.transformOrigin = origins[link.hash];
  table.animate([{scale:1},{scale:1.16,offset:.55},{scale:1}],{duration:730,easing:'ease-in-out'});
});
let start;
dialog.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
dialog.addEventListener('touchend',e=>{
  if (!start || $('footer').hidden) return;
  const dx=e.changedTouches[0].clientX-start.clientX;
  const dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>65 && Math.abs(dx)>2*Math.abs(dy)) showStop(page-Math.sign(dx));
  start=null;
});


