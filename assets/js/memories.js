const D=window.NEST_DATA,$=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400)};
const logo=`<svg viewBox="0 0 40 40"><path d="M5 20 20 7l15 13v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="#E8DDCC" stroke="#B49A80" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 31v-8l3 2h8l3-2v8z" fill="#B49A80"/><path d="M13 23v-4l3 2zM27 23v-4l-3 2z" fill="#B49A80"/><circle cx="17.5" cy="27" r=".9" fill="#F8F5EF"/><circle cx="22.5" cy="27" r=".9" fill="#F8F5EF"/></svg>`;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=logo);
document.querySelectorAll('a.discord').forEach(a=>a.href=D.discordUrl);
$('.burger').onclick=()=>{const o=$('nav').classList.toggle('open');$('.burger').setAttribute('aria-expanded',o)};

const E=D.events;$('#total').textContent=E.length;
const years=[...new Set(E.map(e=>e.year))].sort((a,b)=>b-a);
let first=true;
$('#list').innerHTML=years.map(y=>{const L=E.filter(e=>e.year===y);return `<div class="yr"><b>${y}</b><i></i><span>${L.length} 場</span></div><div class="mlist">${L.map(e=>{const f=first;first=false;return `<button class="card mc${f?' feat':''}" data-id="${e.id}"><div class="ph"><div class="im"><img src="${e.cover}" alt="${e.title}封面"><span class="n">${e.photos.length?e.photos.length+' 張精選':'照片整理中'}</span></div></div><div class="tx"><time>${e.date}</time><h3>${e.title}</h3><p>${e.intro}</p><span class="go">翻開這一頁 →</span></div></button>`}).join('')}</div>`}).join('');
$('#list').onclick=e=>{const c=e.target.closest('.mc');if(c)openEv(c.dataset.id)};

const dlg=$('#dlg'),lb=$('#lb'),lbImg=lb.querySelector('img');
let lbShot=null;
const SLOTS=6;
function openEv(id){
 const i=E.findIndex(e=>e.id===id),v=E[i];if(!v)return;
 if(lb.open)closeLightbox(false);
 const shots=Array.from({length:SLOTS},(_,k)=>{const p=v.photos[k];return p?`<button class="shot" data-src="${p.src}" aria-label="放大照片 ${k+1}"><img src="${p.src}" alt="${p.alt||v.title}"></button>`:`<div class="shot empty"><div>放入精選照片<span>${k===0?'主視覺・橫向':'4:3'}</span></div></div>`}).join('');
 const link=v.link?`<a class="btn pri" href="${v.link}" target="_blank" rel="noopener">查看完整活動回顧 ↗</a>`:`<span class="btn dis">完整回顧準備中</span>`;
 dlg.innerHTML=`<div class="md"><button class="x" aria-label="關閉">✕</button>
 <div class="hero"><img src="${v.cover}" alt="${v.title}封面"><div class="t"><time>${v.date}</time><h2>${v.title}</h2></div></div>
 <div class="body"><div class="intro"><p>${v.intro}</p>${link}</div>
 <div class="sec-t">精選照片</div><div class="shots">${shots}</div>
 <div class="nav2"><button class="btn" data-go="${(i-1+E.length)%E.length}">← 上一場</button><button class="btn" data-go="${(i+1)%E.length}">下一場 →</button></div></div></div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,'','#'+id);
}
dlg.addEventListener('click',e=>{
 if(e.target===dlg||e.target.closest('.x'))return dlg.close();
 const g=e.target.closest('[data-go]');if(g)return openEv(E[g.dataset.go].id);
 const s=e.target.closest('.shot[data-src]');if(s)openLightbox(s);
});
function openLightbox(shot){
 lbShot=shot;
 const thumb=shot.querySelector('img');
 lbImg.src=shot.dataset.src;
 lbImg.alt=thumb?thumb.alt:'';
 if(!lb.open)lb.showModal();
 lb.classList.add('on');
 const close=lb.querySelector('button');
 if(close)close.focus();
}
function closeLightbox(restoreFocus=true){
 lb.classList.remove('on');
 if(lb.open)lb.close();
 lbImg.removeAttribute('src');
 lbImg.alt='';
 const shot=lbShot;lbShot=null;
 if(restoreFocus&&shot&&shot.isConnected)shot.focus();
}
lb.addEventListener('click',()=>closeLightbox());
lb.addEventListener('cancel',e=>{e.preventDefault();closeLightbox()});
lb.addEventListener('close',()=>{if(!lb.open)lb.classList.remove('on')});
dlg.addEventListener('close',()=>{if(lb.open||lb.classList.contains('on'))closeLightbox(false);history.replaceState(null,'',location.href.split('#')[0])});
if(location.hash.length>1)openEv(location.hash.slice(1));
